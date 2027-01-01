/* Datenwerkstatt: Daten nach draußen geben. Das ist die Schnittstelle zu anderen Programmen.

   DATEN.csv(spalten, zeilen)          Text mit Strichpunkten, den Excel, Word und fast jedes andere Programm lesen kann
   DATEN.xlsx(name, spalten, zeilen)   Excel-Datei als Uint8Array
   DATEN.gibAus(W, sql, art, name)     führt eine Abfrage aus und lädt das Ergebnis als Datei herunter, art: "csv" oder "xlsx"
   DATEN.drucke(html, titel)           druckt nur dieses HTML, nicht die ganze Seite */
(D => {
  const { zeig } = D;

  /* ---------- CSV ---------- */
  const feld = t => (/[;"\n\r]/.test(t) ? `"${t.replace(/"/g, '""')}"` : t);
  D.csv = (spalten, zeilen) =>
    [
      spalten.map(s => feld(s.name)),
      ...zeilen.map(z =>
        z.map((w, i) => feld(zeig(spalten[i].typ == "Währung" ? "Kommazahl" : spalten[i].typ, w))),
      ),
    ]
      .map(z => z.join(";"))
      .join("\r\n") + "\r\n";

  /* ---------- ZIP ohne Komprimierung: Eine Excel-Datei ist ein ZIP-Archiv mit XML-Dateien ---------- */
  const CRC = Array.from({ length: 256 }, (_, n) => {
    for (let k = 0; k < 8; k++) n = n & 1 ? 0xedb88320 ^ (n >>> 1) : n >>> 1;
    return n >>> 0;
  });
  const crc = b => {
    let c = 0xffffffff;
    for (const x of b) c = CRC[(c ^ x) & 255] ^ (c >>> 8);
    return (c ^ 0xffffffff) >>> 0;
  };
  D.zip = dateien => {
    const T = new TextEncoder();
    const teile = [];
    const ende = [];
    let ort = 0;
    const kopf = (marke, breite, felder) => {
      const b = new Uint8Array(breite);
      const v = new DataView(b.buffer);
      v.setUint32(0, marke, true);
      felder.forEach(([o, w, n]) => (n == 4 ? v.setUint32(o, w, true) : v.setUint16(o, w, true)));
      return b;
    };
    const dazu = b => {
      teile.push(b);
      ort += b.length;
    };
    for (const [name, inhalt] of Object.entries(dateien)) {
      const n = T.encode(name);
      const d = typeof inhalt == "string" ? T.encode(inhalt) : inhalt;
      const c = crc(d);
      // 0x21 ist der 1. Januar 1980, der früheste Tag in einem ZIP-Archiv
      const gemein = o => [
        [o, 20, 2],
        [o + 2, 0x800, 2],
        [o + 4, 0, 2],
        [o + 6, 0, 2],
        [o + 8, 0x21, 2],
        [o + 10, c, 4],
        [o + 14, d.length, 4],
        [o + 18, d.length, 4],
        [o + 22, n.length, 2],
      ];
      const start = ort;
      dazu(kopf(0x04034b50, 30, gemein(4)));
      dazu(n);
      dazu(d);
      ende.push(kopf(0x02014b50, 46, [[4, 20, 2], ...gemein(6), [42, start, 4]]), n);
    }
    const von = ort;
    ende.forEach(dazu);
    const zahl = Object.keys(dateien).length;
    dazu(
      kopf(0x06054b50, 22, [
        [8, zahl, 2],
        [10, zahl, 2],
        [12, ort - von, 4],
        [16, von, 4],
      ]),
    );
    const alles = new Uint8Array(ort);
    let i = 0;
    for (const t of teile) {
      alles.set(t, i);
      i += t.length;
    }
    return alles;
  };

  /* ---------- Excel ---------- */
  const xml = t =>
    String(t)
      // eslint-disable-next-line no-control-regex
      .replace(/[\u0000-\u0008\u000b\u000c\u000e-\u001f]/g, "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  const spalte = i =>
    (i > 25 ? String.fromCharCode(64 + Math.floor(i / 26)) : "") + String.fromCharCode(65 + (i % 26));
  const tag = d => Math.round((Date.parse(d + "T00:00:00Z") - Date.UTC(1899, 11, 30)) / 864e5);
  // Nummern der Formate in styles.xml
  const STIL = { Datum: 2, Uhrzeit: 3, Währung: 4 };
  D.xlsx = (name, spalten, zeilen) => {
    const TEXTE = [];
    const nr = new Map();
    const text = t => {
      if (!nr.has(t)) {
        nr.set(t, TEXTE.length);
        TEXTE.push(t);
      }
      return nr.get(t);
    };
    let zahlDerTexte = 0;
    const zelle = (w, typ, s, z) => {
      const ort = `r="${spalte(s)}${z}"`;
      if (w === null || w === undefined) return "";
      const stil = STIL[typ] ? ` s="${STIL[typ]}"` : "";
      if (typ == "Datum" && /^\d{4}-\d\d-\d\d$/.test(w)) return `<c ${ort}${stil}><v>${tag(w)}</v></c>`;
      if (typ == "Uhrzeit" && /^\d\d:\d\d$/.test(w))
        return `<c ${ort}${stil}><v>${(+w.slice(0, 2) * 60 + +w.slice(3)) / 1440}</v></c>`;
      if (typeof w == "number") return `<c ${ort}${stil}><v>${w}</v></c>`;
      zahlDerTexte++;
      return `<c ${ort} t="s"><v>${text(zeig(typ, w))}</v></c>`;
    };
    const kopf = spalten.map((s, i) => {
      zahlDerTexte++;
      return `<c r="${spalte(i)}1" s="1" t="s"><v>${text(s.name)}</v></c>`;
    });
    const reihen = zeilen.map(
      (z, n) => `<row r="${n + 2}">${z.map((w, i) => zelle(w, spalten[i].typ, i, n + 2)).join("")}</row>`,
    );
    const breit = spalten.map((s, i) =>
      Math.min(50, Math.max(s.name.length, ...zeilen.slice(0, 300).map(z => zeig(s.typ, z[i]).length)) + 3),
    );
    const X = '<?xml version="1.0" encoding="UTF-8" standalone="yes"?>\n';
    const M = "http://schemas.openxmlformats.org/spreadsheetml/2006/main";
    const R = "http://schemas.openxmlformats.org/officeDocument/2006/relationships";
    const P = "http://schemas.openxmlformats.org/package/2006";
    const S = "application/vnd.openxmlformats-officedocument.spreadsheetml";
    const blatt = xml(name.replace(/[[\]:*?/\\]/g, " ").slice(0, 31) || "Tabelle1");
    return D.zip({
      "[Content_Types].xml": `${X}<Types xmlns="${P}/content-types"><Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/><Default Extension="xml" ContentType="application/xml"/><Override PartName="/xl/workbook.xml" ContentType="${S}.sheet.main+xml"/><Override PartName="/xl/worksheets/sheet1.xml" ContentType="${S}.worksheet+xml"/><Override PartName="/xl/styles.xml" ContentType="${S}.styles+xml"/><Override PartName="/xl/sharedStrings.xml" ContentType="${S}.sharedStrings+xml"/></Types>`,
      "_rels/.rels": `${X}<Relationships xmlns="${P}/relationships"><Relationship Id="rId1" Type="${R}/officeDocument" Target="xl/workbook.xml"/></Relationships>`,
      "xl/workbook.xml": `${X}<workbook xmlns="${M}" xmlns:r="${R}"><sheets><sheet name="${blatt}" sheetId="1" r:id="rId1"/></sheets></workbook>`,
      "xl/_rels/workbook.xml.rels": `${X}<Relationships xmlns="${P}/relationships"><Relationship Id="rId1" Type="${R}/worksheet" Target="worksheets/sheet1.xml"/><Relationship Id="rId2" Type="${R}/styles" Target="styles.xml"/><Relationship Id="rId3" Type="${R}/sharedStrings" Target="sharedStrings.xml"/></Relationships>`,
      "xl/styles.xml": `${X}<styleSheet xmlns="${M}"><numFmts count="3"><numFmt numFmtId="164" formatCode="dd\\.mm\\.yyyy"/><numFmt numFmtId="165" formatCode="hh:mm"/><numFmt numFmtId="166" formatCode="#,##0.00\\ &quot;€&quot;"/></numFmts><fonts count="2"><font><sz val="11"/><name val="Calibri"/><family val="2"/></font><font><b/><sz val="11"/><name val="Calibri"/><family val="2"/></font></fonts><fills count="2"><fill><patternFill patternType="none"/></fill><fill><patternFill patternType="gray125"/></fill></fills><borders count="1"><border><left/><right/><top/><bottom/><diagonal/></border></borders><cellStyleXfs count="1"><xf numFmtId="0" fontId="0" fillId="0" borderId="0"/></cellStyleXfs><cellXfs count="5"><xf numFmtId="0" fontId="0" fillId="0" borderId="0" xfId="0"/><xf numFmtId="0" fontId="1" fillId="0" borderId="0" xfId="0" applyFont="1"/><xf numFmtId="164" fontId="0" fillId="0" borderId="0" xfId="0" applyNumberFormat="1"/><xf numFmtId="165" fontId="0" fillId="0" borderId="0" xfId="0" applyNumberFormat="1"/><xf numFmtId="166" fontId="0" fillId="0" borderId="0" xfId="0" applyNumberFormat="1"/></cellXfs><cellStyles count="1"><cellStyle name="Standard" xfId="0" builtinId="0"/></cellStyles></styleSheet>`,
      "xl/worksheets/sheet1.xml": `${X}<worksheet xmlns="${M}"><dimension ref="A1:${spalte(Math.max(0, spalten.length - 1))}${zeilen.length + 1}"/><sheetViews><sheetView workbookViewId="0"><pane ySplit="1" topLeftCell="A2" activePane="bottomLeft" state="frozen"/></sheetView></sheetViews><cols>${breit.map((b, i) => `<col min="${i + 1}" max="${i + 1}" width="${b}" customWidth="1"/>`).join("")}</cols><sheetData><row r="1">${kopf.join("")}</row>${reihen.join("")}</sheetData></worksheet>`,
      "xl/sharedStrings.xml": `${X}<sst xmlns="${M}" count="${zahlDerTexte}" uniqueCount="${TEXTE.length}">${TEXTE.map(t => `<si><t xml:space="preserve">${xml(t)}</t></si>`).join("")}</sst>`,
    });
  };

  /* ---------- Herunterladen und drucken ---------- */
  D.ladeHerunter = (name, inhalt, art) => {
    const a = document.createElement("a");
    a.href = URL.createObjectURL(new Blob([inhalt], { type: art }));
    a.download = name;
    document.body.append(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(a.href), 20000);
  };
  const datei = t =>
    (t || "Daten")
      .replace(/[^\p{L}\p{N} ._-]/gu, "")
      .trim()
      .slice(0, 50) || "Daten";
  D.gibAus = (W, sql, art, name) => {
    const E = D.sql(W.bank.kopie(), sql);
    const n = datei(name || W.st.abfrage?.name || E.tabelle);
    if (art == "csv")
      D.ladeHerunter(n + ".csv", "\ufeff" + D.csv(E.spalten, E.zeilen), "text/csv;charset=utf-8");
    else
      D.ladeHerunter(
        n + ".xlsx",
        D.xlsx(n, E.spalten, E.zeilen),
        "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
      );
    W.antworten["aus-" + art] = true;
    W.antworten.ausgabe = { art, spalten: E.spalten.map(s => s.name), zeilen: E.zeilen.length, sql };
    W.melde(
      `${E.zeilen.length == 1 ? "Ein Datensatz liegt" : E.zeilen.length + " Datensätze liegen"} jetzt als „${n}.${art}“ bei deinen Downloads.`,
      "ja",
    );
    W.pruefe();
    W.merke();
  };

  const DRUCK = `@page{size:A4;margin:18mm 20mm}*{box-sizing:border-box}body{margin:0;font:11pt/1.4 Arial,sans-serif;color:#000}
    h3{font-size:18pt;margin:0 0 3mm}h4{font-size:13pt;margin:6mm 0 1.5mm;break-after:avoid}table{width:100%;border-collapse:collapse}
    th{text-align:left;border-bottom:1.5pt solid #000;padding:1mm 2mm 1mm 0}td{border-bottom:.5pt solid #999;padding:1mm 2mm 1mm 0;vertical-align:top}
    .zahl{text-align:right}tr{break-inside:avoid}thead{display:table-header-group}.dw-summe{margin:1.5mm 0;font-weight:700}
    .dw-gesamt{margin-top:6mm;border-top:1.5pt solid #000}article>footer{margin-top:8mm;font-size:9pt}header small{display:block;margin-bottom:4mm}
    .dw-brief{break-after:page;white-space:pre-wrap}.dw-brief:last-child{break-after:auto}.dw-brief>header{margin-bottom:22mm;padding-bottom:3mm;border-bottom:1pt solid #000;font-weight:700}mark{background:none;color:inherit}`;
  D.drucke = (html, titel) => {
    document.querySelector("iframe.dw-druck")?.remove();
    const f = document.createElement("iframe");
    f.className = "dw-druck";
    f.title = "Druckansicht";
    f.style.cssText = "position:fixed;right:0;bottom:0;width:1px;height:1px;border:0;opacity:0";
    f.srcdoc = `<!DOCTYPE html><html lang="de"><meta charset="utf-8"><title>${D.esc(titel)}</title><style>${DRUCK}</style><body>${html}`;
    f.onload = () => {
      f.contentWindow.focus();
      f.contentWindow.print();
    };
    document.body.append(f);
  };
})(typeof module != "undefined" && typeof DATEN == "undefined" ? require("./kern.js") : DATEN);
