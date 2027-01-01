/* Rechnen wie Excel, Teil 2: eine Excel-Datei (.xlsx) direkt im Browser lesen. Sie wird nirgends hochgeladen.

   Eine .xlsx-Datei ist ein ZIP-Archiv mit XML-Dateien. await EXCELDATEI.lies(datei) macht daraus eine Beschreibung:
   name        Dateiname ohne Endung
   blaetter    Liste, für jedes Tabellenblatt:
     name, sichtbar
     zellen      Map: "B2" → { w: Wert, f: Formel als Baum (siehe kern.js), stil: Nummer }
     verbunden   ["A1:C1", …]        zeilenAus, spaltenAus: Set mit ausgeblendeten Zeilen und Spalten
     bedingt     [{ bereiche: ["B2:B9"], art, op, formeln: [Baum], text, rang, prozent, unten, ueber, stil, farben, vorrang }]
     gueltig     [{ bereiche, art, op, formeln, liste, leerOk, meldung, fehler: { an, art, titel, text } }]  Datenüberprüfung
     filter      Bereich mit Filterpfeilen oder leer
     schutz      leer oder { kennwort: true/false }
     tabellen    [{ name, bereich, spalten }]
     diagramme   [{ art, titel, reihen: [{ name, werte, namen }], x, y, min, legende }]  art: saeule, balken, linie, kreis …
   stile       zu jeder Nummer: { code, fett, kursiv, farbe, groesse, fuellung, rahmen, waag, umbruch, gesperrt, versteckt }
               code: Zahlenformat, wie es in der Datei steht. Farben als "#rrggbb" oder leer
   werk        zum Nachrechnen, siehe TABELLE.Werk. Jede Zelle wird neu ausgerechnet, auch mit anderen Zahlen
   EXCELDATEI.farbe("#00b050") → "grün"     EXCELDATEI.blatt(mappe, "Zeugen")     EXCELDATEI.stil(mappe, blatt, "B2")

   Die Regeln für den Excel-Check stehen in pruefen.js. Das ZIP-Archiv öffnet js/praesentation/pptx.js. */
const EXCELDATEI = (() => {
  const T = TABELLE;
  const alle = (x, n) => (x ? [...x.getElementsByTagNameNS("*", n)] : []);
  const eins = (x, n) => (x ? x.getElementsByTagNameNS("*", n)[0] : undefined);
  const kind = (x, n) => (x ? [...x.children].find(k => k.localName == n) : undefined);
  const kinder = (x, n) => (x ? [...x.children].filter(k => k.localName == n) : []);
  const att = (x, n) => (x ? ([...x.attributes].find(a => a.localName == n)?.value ?? undefined) : undefined);
  const an = (x, n, sonst = false) => {
    const w = att(x, n);
    return w === undefined ? sonst : !/^(0|false)$/.test(w);
  };

  /* ---------- Farben ---------- */
  const hex = t => "#" + t.slice(-6).toLowerCase();
  const rgb = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16));
  const hsl = h => {
    const [r, g, b] = rgb(h).map(v => v / 255);
    const [o, u] = [Math.max(r, g, b), Math.min(r, g, b)];
    const l = (o + u) / 2;
    const d = o - u;
    if (!d) return [0, 0, l];
    const s = d / (1 - Math.abs(2 * l - 1));
    const w = o == r ? ((g - b) / d + 6) % 6 : o == g ? (b - r) / d + 2 : (r - g) / d + 4;
    return [w * 60, s, l];
  };
  const ausHsl = (h, s, l) => {
    const c = (1 - Math.abs(2 * l - 1)) * s;
    const x = c * (1 - Math.abs(((h / 60) % 2) - 1));
    const m = l - c / 2;
    const [r, g, b] = [
      [c, x, 0],
      [x, c, 0],
      [0, c, x],
      [0, x, c],
      [x, 0, c],
      [c, 0, x],
    ][Math.floor(h / 60) % 6];
    return (
      "#" +
      [r, g, b]
        .map(v =>
          Math.round((v + m) * 255)
            .toString(16)
            .padStart(2, "0"),
        )
        .join("")
    );
  };
  function farbe(h) {
    if (!h) return "";
    const [w, s, l] = hsl(h);
    if (l > 0.96) return "weiß";
    if (l < 0.08) return "schwarz";
    if (s < 0.14) return l > 0.9 ? "weiß" : "grau";
    if (w < 14 || w >= 345) return l > 0.78 ? "rosa" : "rot";
    if (w < 40) return l < 0.35 ? "braun" : "orange";
    if (w < 66) return "gelb";
    if (w < 170) return "grün";
    if (w < 255) return "blau";
    return w < 300 ? "lila" : "rosa";
  }
  // prettier-ignore
  const PALETTE = ["000000","ffffff","ff0000","00ff00","0000ff","ffff00","ff00ff","00ffff","000000","ffffff","ff0000","00ff00","0000ff","ffff00","ff00ff","00ffff","800000","008000","000080","808000","800080","008080","c0c0c0","808080","9999ff","993366","ffffcc","ccffff","660066","ff8080","0066cc","ccccff","000080","ff00ff","ffff00","00ffff","800080","800000","008080","0000ff","00ccff","ccffff","ccffcc","ffff99","99ccff","ff99cc","cc99ff","ffcc99","3366ff","33cccc","99cc00","ffcc00","ff9900","ff6600","666699","969696","003366","339966","003300","333300","993300","993366","333399","333333"];

  const ENDUNG = { xls: 1, ods: 1, csv: 1 };
  const DIAGRAMM = {
    barChart: x => (att(kind(x, "barDir"), "val") == "bar" ? "balken" : "saeule"),
    bar3DChart: x => (att(kind(x, "barDir"), "val") == "bar" ? "balken" : "saeule"),
    lineChart: () => "linie",
    line3DChart: () => "linie",
    pieChart: () => "kreis",
    pie3DChart: () => "kreis",
    ofPieChart: () => "kreis",
    doughnutChart: () => "ring",
    areaChart: () => "flaeche",
    scatterChart: () => "punkte",
    radarChart: () => "netz",
  };

  async function lies(datei) {
    const puffer = datei instanceof ArrayBuffer ? datei : await datei.arrayBuffer();
    const kopf = new Uint8Array(puffer, 0, Math.min(4, puffer.byteLength));
    if (kopf[0] == 0xd0 && kopf[1] == 0xcf)
      throw Object.assign(new Error("kennwort"), {
        hinweis:
          "Diese Datei lässt sich nur mit einem Kennwort öffnen. Nimm es für den Check heraus: {Datei > Informationen > Arbeitsmappe schützen > Mit Kennwort verschlüsseln}",
      });
    const hol = PPTX.zip(puffer);
    if (!hol) throw new Error("kein xlsx");
    const xml = async n => {
      const u = n && (await hol(n));
      return u ? new DOMParser().parseFromString(new TextDecoder().decode(u), "application/xml") : null;
    };
    const bezuege = async n => {
      const x = await xml(n.replace(/([^/]+)$/, "_rels/$1.rels"));
      const R = {};
      alle(x, "Relationship").forEach(r => {
        const aussen = r.getAttribute("TargetMode") == "External";
        const t = r.getAttribute("Target");
        R[r.getAttribute("Id")] = {
          art: r.getAttribute("Type").split("/").pop(),
          ziel: aussen ? t : new URL(t, "https://x/" + n).pathname.slice(1),
        };
      });
      return R;
    };
    const wurzel = alle(await xml("_rels/.rels"), "Relationship").find(r =>
      /\/officeDocument$/.test(r.getAttribute("Type")),
    );
    const HAUPT = wurzel?.getAttribute("Target").replace(/^\//, "") || "xl/workbook.xml";
    const X = await xml(HAUPT);
    if (!eins(X, "sheets")) throw new Error("kein xlsx");
    if (/purl\.oclc\.org/.test(X.documentElement.namespaceURI))
      throw Object.assign(new Error("strict"), {
        hinweis:
          "Diese Datei hat das Format „Strict Open XML“. Wähle beim Speichern „Excel-Arbeitsmappe (*.xlsx)“ aus.",
      });
    const R = await bezuege(HAUPT);
    const teil = art => Object.values(R).find(r => r.art == art)?.ziel;

    /* ---------- Texte, Farben und Stile ---------- */
    const ohneLautschrift = si =>
      alle(si, "t")
        .filter(t => t.parentNode.localName != "rPh")
        .map(t => t.textContent)
        .join("");
    const TEXTE = alle(await xml(teil("sharedStrings")), "si").map(ohneLautschrift);
    const thema = [];
    {
      const S = eins(await xml(teil("theme")), "clrScheme");
      const L = S
        ? [...S.children].map(
            c =>
              "#" +
              (att(kind(c, "srgbClr"), "val") || att(kind(c, "sysClr"), "lastClr") || "000000").toLowerCase(),
          )
        : [];
      // In den Zellen zählt Weiß vor Schwarz und Hellgrau vor Dunkelblau
      thema.push(L[1], L[0], L[3], L[2], ...L.slice(4));
    }
    const ton = c => {
      if (!c || att(c, "auto")) return "";
      let h = att(c, "rgb") ? hex(att(c, "rgb")) : "";
      if (!h && att(c, "theme") !== undefined) h = thema[+att(c, "theme")] || "";
      if (!h && att(c, "indexed") !== undefined)
        h = PALETTE[+att(c, "indexed")] ? "#" + PALETTE[+att(c, "indexed")] : "";
      const t = +att(c, "tint") || 0;
      if (!h || !t) return h;
      const [w, s, l] = hsl(h);
      return ausHsl(w, s, t < 0 ? l * (1 + t) : l + (1 - l) * t);
    };
    const S = await xml(teil("styles"));
    const CODES = { ...T.EINGEBAUT };
    alle(S, "numFmt").forEach(n => (CODES[att(n, "numFmtId")] = att(n, "formatCode")));
    const schrift = f => ({
      fett: !!kind(f, "b") && an(kind(f, "b"), "val", true),
      kursiv: !!kind(f, "i") && an(kind(f, "i"), "val", true),
      unter: !!kind(f, "u"),
      farbe: ton(kind(f, "color")),
      groesse: +att(kind(f, "sz"), "val") || 0,
    });
    // dxf: In bedingten Formaten steht die Füllfarbe bei bgColor
    const fuellung = (f, dxf) => {
      const p = kind(f, "patternFill");
      const g = kind(f, "gradientFill");
      if (g) return ton(eins(g, "color"));
      if (!p || (!dxf && ["none", undefined].includes(att(p, "patternType")))) return "";
      if (dxf) return ton(kind(p, "bgColor")) || ton(kind(p, "fgColor"));
      return ton(kind(p, "fgColor"));
    };
    const rahmen = b => {
      const r = {};
      for (const [k, n] of [
        ["l", "left"],
        ["r", "right"],
        ["o", "top"],
        ["u", "bottom"],
      ]) {
        const s = att(kind(b, n), "style");
        if (s && s != "none") r[k] = s;
      }
      return r;
    };
    const SCHRIFT = kinder(eins(S, "fonts"), "font").map(schrift);
    const FUELL = kinder(eins(S, "fills"), "fill").map(f => fuellung(f));
    const RAHMEN = kinder(eins(S, "borders"), "border").map(rahmen);
    const stile = kinder(eins(S, "cellXfs"), "xf").map(x => {
      const a = kind(x, "alignment");
      const p = kind(x, "protection");
      return {
        code: CODES[att(x, "numFmtId") || 0] ?? "General",
        ...(SCHRIFT[att(x, "fontId") || 0] || {}),
        fuellung: FUELL[att(x, "fillId") || 0] || "",
        rahmen: RAHMEN[att(x, "borderId") || 0] || {},
        waag: att(a, "horizontal") || "",
        senk: att(a, "vertical") || "",
        umbruch: an(a, "wrapText"),
        gesperrt: an(p, "locked", true),
        versteckt: an(p, "hidden"),
      };
    });
    if (!stile.length) stile.push({ code: "General", fuellung: "", rahmen: {}, gesperrt: true });
    const dxf = x =>
      x && {
        ...schrift(kind(x, "font")),
        fuellung: fuellung(kind(x, "fill"), true),
        rahmen: rahmen(kind(x, "border")),
        code: att(kind(x, "numFmt"), "formatCode"),
      };
    const DXF = kinder(eins(S, "dxfs"), "dxf").map(dxf);

    /* ---------- Tabellenblätter ---------- */
    const mappe = {
      name: (datei.name || "").replace(/\.xlsx$/i, ""),
      blaetter: [],
      stile,
      strukturschutz: an(eins(X, "workbookProtection"), "lockStructure"),
    };
    const BL = alle(X, "sheet").map(b => ({
      name: att(b, "name"),
      ziel: R[att(b, "id")]?.ziel,
      sichtbar: !/hidden/i.test(att(b, "state") || ""),
    }));
    const TABELLEN = {}; // Name → { blatt, s, z, s2, z2, spalten }
    const roh = [];
    for (const b of BL) {
      const x = b.ziel && (await xml(b.ziel));
      if (!eins(x, "sheetData")) continue;
      const RB = await bezuege(b.ziel);
      roh.push({ b, x, RB });
      for (const r of Object.values(RB).filter(r => r.art == "table")) {
        const t = (await xml(r.ziel))?.documentElement;
        if (!t) continue;
        const [a, e = a] = att(t, "ref").split(":").map(T.ort);
        TABELLEN[att(t, "displayName") || att(t, "name")] = {
          blatt: b.name,
          bereich: att(t, "ref"),
          s: a.s,
          z: a.z + (att(t, "headerRowCount") == "0" ? 0 : 1),
          s2: e.s,
          z2: e.z - (+att(t, "totalsRowCount") || 0),
          filter: att(kind(t, "autoFilter"), "ref") || "",
          spalten: alle(t, "tableColumn").map(c => att(c, "name")),
        };
      }
    }
    // Tabelle1[Preis] und Tabelle1[[#This Row],[Preis]] in gewöhnliche Adressen übersetzen
    const TN = Object.keys(TABELLEN)
      .map(n => n.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"))
      .join("|");
    const ausTabellen = (f, blatt, z) =>
      !TN
        ? f
        : f.replace(new RegExp(`\\b(${TN})\\[((?:\\[[^\\]]*\\]|[^\\[\\]])*)\\]`, "g"), (g, n, i) => {
            const t = TABELLEN[n];
            const q = t.blatt == blatt ? "" : `'${t.blatt.replace(/'/g, "''")}'!`;
            const S_ = [...i.matchAll(/\[([^#\]][^\]]*)\]/g)].map(m => m[1]);
            const sp = S_.length ? S_ : /^[^#@[]/.test(i) ? [i] : [];
            const nr = sp.map(s => t.s + t.spalten.findIndex(c => c.toLowerCase() == s.toLowerCase()));
            if (nr.some(s => s < t.s)) return g;
            const [s1, s2] = nr.length ? [nr[0], nr[nr.length - 1]] : [t.s, t.s2];
            if (/#This Row|^@/i.test(i))
              return s1 == s2 ? `${q}$${T.buch(s1)}${z}` : `${q}$${T.buch(s1)}${z}:$${T.buch(s2)}${z}`;
            const z1 = /#All|#Headers/i.test(i) ? t.z - 1 : t.z;
            const z2 = /#Headers/i.test(i) ? t.z - 1 : t.z2;
            return `${q}$${T.buch(s1)}$${z1}:$${T.buch(s2)}$${z2}`;
          });
    const baum = (f, blatt, z = 1) => {
      try {
        return T.lies(ausTabellen(f, blatt, z), true);
      } catch (e) {
        return { n: "name", w: "?" };
      }
    };

    for (const { b, x, RB } of roh) {
      const B = {
        name: b.name,
        sichtbar: b.sichtbar,
        zellen: new Map(),
        verbunden: alle(x, "mergeCell").map(m => att(m, "ref")),
        zeilenAus: new Set(),
        spaltenAus: new Set(),
        breiten: {},
        hoehen: {},
        bedingt: [],
        gueltig: [],
        filter: att(kind(x.documentElement, "autoFilter"), "ref") || "",
        schutz: null,
        tabellen: Object.entries(TABELLEN).flatMap(([n, t]) =>
          t.blatt == b.name ? [{ name: n, bereich: t.bereich, spalten: t.spalten }] : [],
        ),
        diagramme: [],
      };
      if (!B.filter)
        B.filter = Object.values(TABELLEN).find(t => t.blatt == b.name && t.filter)?.filter || "";
      alle(x, "col").forEach(c => {
        for (let s = +att(c, "min"); s <= Math.min(+att(c, "max"), 200); s++) {
          if (an(c, "hidden") || +att(c, "width") === 0) B.spaltenAus.add(s);
          if (att(c, "width")) B.breiten[s] = +att(c, "width");
        }
      });
      const geteilt = {};
      let z = 0;
      for (const r of alle(eins(x, "sheetData"), "row")) {
        z = +att(r, "r") || z + 1;
        if (an(r, "hidden")) B.zeilenAus.add(z);
        if (att(r, "ht")) B.hoehen[z] = +att(r, "ht");
        let s = 0;
        for (const c of kinder(r, "c")) {
          const o = att(c, "r") ? T.ort(att(c, "r")) : { s: s + 1, z };
          s = o.s;
          const art = att(c, "t") || "n";
          const v = kind(c, "v")?.textContent;
          const q = { stil: +att(c, "s") || 0 };
          if (art == "inlineStr") q.w = ohneLautschrift(kind(c, "is"));
          else if (v === undefined || (v === "" && art != "str")) q.w = null;
          else if (art == "s") q.w = TEXTE[+v] ?? "";
          else if (art == "str") q.w = v;
          else if (art == "b") q.w = v == "1";
          else if (art == "e")
            q.w = new T.Fehler(
              { "#VALUE!": "#WERT!", "#REF!": "#BEZUG!", "#N/A": "#NV", "#NUM!": "#ZAHL!" }[v] || v,
            );
          else if (art == "d")
            q.w = (Date.parse(v + (/T/.test(v) ? "Z" : "")) - Date.UTC(1899, 11, 30)) / 864e5;
          else q.w = +v;
          const f = kind(c, "f");
          if (f) {
            const si = att(f, "si");
            if (att(f, "t") == "shared" && !f.textContent) {
              const g = geteilt[si];
              if (g) q.f = T.schieb(g.f, o.s - g.s, o.z - g.z);
            } else if (f.textContent) {
              q.f = baum(f.textContent, b.name, o.z);
              if (att(f, "t") == "shared") geteilt[si] = { f: q.f, ...o };
            }
          }
          B.zellen.set(T.name(o.s, o.z), q);
        }
      }

      const sp = eins(x, "sheetProtection");
      if (sp && an(sp, "sheet")) B.schutz = { kennwort: !!(att(sp, "password") || att(sp, "hashValue")) };

      /* Bedingte Formatierung, auch die neuere Schreibweise am Ende der Datei */
      for (const g of alle(x, "conditionalFormatting")) {
        const bereiche = (att(g, "sqref") || eins(g, "sqref")?.textContent || "")
          .split(/\s+/)
          .filter(Boolean);
        for (const c of kinder(g, "cfRule")) {
          const F = [...kinder(c, "formula"), ...kinder(c, "f")].map(f => baum(f.textContent, b.name));
          const neu = {
            bereiche,
            art: att(c, "type"),
            op: att(c, "operator"),
            formeln: F,
            text: att(c, "text"),
            rang: +att(c, "rank") || 0,
            prozent: an(c, "percent"),
            unten: an(c, "bottom"),
            ueber: an(c, "aboveAverage", true),
            auch: an(c, "equalAverage"),
            vorrang: +att(c, "priority") || 999,
            halt: an(c, "stopIfTrue"),
            stil: att(c, "dxfId") !== undefined ? DXF[+att(c, "dxfId")] : dxf(kind(c, "dxf")),
            farben: alle(c, "color").map(ton),
          };
          // Datenbalken stehen doppelt in der Datei, das Gegenstück am Ende bringt nichts Neues
          if (
            neu.art == "dataBar" &&
            B.bedingt.some(r => r.art == "dataBar" && r.bereiche.join() == bereiche.join())
          )
            continue;
          if (neu.art) B.bedingt.push(neu);
        }
      }
      B.bedingt.sort((a, c) => a.vorrang - c.vorrang);

      /* Datenüberprüfung */
      for (const d of alle(x, "dataValidation")) {
        const f = n => {
          const k = kind(d, n);
          const t = (kind(k, "f") || k)?.textContent;
          return t ? [t] : [];
        };
        const F = [...f("formula1"), ...f("formula2")];
        const art = att(d, "type") || "none";
        B.gueltig.push({
          bereiche: (att(d, "sqref") || kind(d, "sqref")?.textContent || "").split(/\s+/).filter(Boolean),
          art,
          op: att(d, "operator") || "between",
          formeln: F.map(t => baum(t, b.name)),
          liste:
            art == "list" && /^"[\s\S]*"$/.test(F[0] || "")
              ? F[0]
                  .slice(1, -1)
                  .split(",")
                  .map(t => t.trim())
              : null,
          leerOk: an(d, "allowBlank"),
          pfeil: !an(d, "showDropDown"),
          meldung:
            an(d, "showInputMessage") && (att(d, "prompt") || att(d, "promptTitle"))
              ? { titel: att(d, "promptTitle") || "", text: att(d, "prompt") || "" }
              : null,
          fehler: {
            an: an(d, "showErrorMessage"),
            art: att(d, "errorStyle") || "stop",
            titel: att(d, "errorTitle") || "",
            text: att(d, "error") || "",
          },
        });
      }

      /* Diagramme */
      for (const d of Object.values(RB).filter(r => r.art == "drawing")) {
        const RD = await bezuege(d.ziel);
        for (const c of Object.values(RD).filter(r => r.art == "chart")) {
          const ch = eins(await xml(c.ziel), "chart");
          const P = eins(ch, "plotArea");
          if (!P) continue;
          const text = t =>
            t
              ? alle(t, "t")
                  .map(y => y.textContent)
                  .join("") ||
                alle(t, "v")
                  .map(y => y.textContent)
                  .join("")
              : "";
          const formel = t => eins(t, "f")?.textContent || "";
          const D = {
            art: "",
            titel: an(kind(ch, "autoTitleDeleted"), "val") ? "" : text(kind(ch, "title")),
            reihen: [],
            legende: !!kind(ch, "legend"),
          };
          const titelAuto = !!kind(ch, "title") && !D.titel;
          for (const g of P.children) {
            if (!DIAGRAMM[g.localName]) continue;
            D.art ||= DIAGRAMM[g.localName](g);
            if (DIAGRAMM[g.localName](g) != D.art) D.gemischt = true;
            for (const s of kinder(g, "ser"))
              D.reihen.push({
                name: text(kind(s, "tx")),
                namen: formel(kind(s, "cat") || kind(s, "xVal")),
                werte: formel(kind(s, "val") || kind(s, "yVal")),
              });
          }
          // Steht kein eigener Titel da, zeigt Excel bei einer einzigen Datenreihe deren Namen
          if (titelAuto && D.reihen.length == 1) D.titel = D.reihen[0].name;
          const A = [...P.children].filter(k => /^(cat|val|date)Ax$/.test(k.localName));
          const wert = A.find(a => a.localName == "valAx");
          D.x = text(
            kind(
              A.find(a => a != wert),
              "title",
            ),
          );
          D.y = text(kind(wert, "title"));
          D.min = att(eins(kind(wert, "scaling"), "min"), "val");
          D.min = D.min === undefined ? null : +D.min;
          B.diagramme.push(D);
        }
      }
      mappe.blaetter.push(B);
    }

    const namen = {};
    alle(X, "definedName").forEach(n => {
      if (!/^_xlnm/.test(att(n, "name"))) namen[att(n, "name")] = baum(n.textContent, "");
    });
    mappe.werk = new T.Werk(
      Object.fromEntries(mappe.blaetter.map(B => [B.name, { hol: (s, z) => B.zellen.get(T.name(s, z)) }])),
      { namen },
    );
    return mappe;
  }

  const blatt = (m, n) => m.blaetter.find(b => b.name.trim().toLowerCase() == String(n).trim().toLowerCase());
  const stil = (m, b, a) => m.stile[b.zellen.get(a)?.stil || 0] || m.stile[0];

  return { lies, farbe, hsl, blatt, stil, ENDUNG };
})();
