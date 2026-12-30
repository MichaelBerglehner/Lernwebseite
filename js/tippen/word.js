/* Tipptest in Word: baut die leere Word-Datei für die Klasse und liest die fertigen Abschriften wieder ein.

   TIPPWORD.datei(T)   Word-Datei zu einem Test als Blob: oben eine Tabelle für Name und Klasse, darunter wird getippt.
                       Die Rechtschreibprüfung ist ausgeschaltet. T ist ein Test wie in lehrkraft.js
   TIPPWORD.lies(f)    liest eine Word-Datei: { id, name, klasse, text, zeit }

   Beides läuft im Browser, nichts wird hochgeladen. Das ZIP-Archiv packt und öffnet js/werkstatt/werkstatt.js. */
const TIPPWORD = (() => {
  const W = "http://schemas.openxmlformats.org/wordprocessingml/2006/main";
  const O = "http://schemas.openxmlformats.org/officeDocument/2006/";
  const P = "http://schemas.openxmlformats.org/package/2006/";
  const KOPF = '<?xml version="1.0" encoding="UTF-8" standalone="yes"?>\n';
  const xml = t => String(t).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
  const HINWEIS = "Klicke unter diese Tabelle und tippe dort.";

  /* ---------- Datei bauen ---------- */
  const lauf = (t, art = "") =>
    `<w:r><w:rPr><w:rFonts w:ascii="Calibri" w:hAnsi="Calibri" w:cs="Calibri"/>${art}<w:sz w:val="24"/></w:rPr><w:t xml:space="preserve">${xml(t)}</w:t></w:r>`;
  const eng = '<w:pPr><w:spacing w:before="60" w:after="60" w:line="240" w:lineRule="auto"/></w:pPr>';
  const zelle = (breite, inhalt, mehr = "") =>
    `<w:tc><w:tcPr><w:tcW w:w="${breite}" w:type="dxa"/>${mehr}</w:tcPr><w:p>${eng}${inhalt}</w:p></w:tc>`;

  async function datei(T) {
    const linie = ["top", "left", "bottom", "right", "insideH", "insideV"]
      .map(k => `<w:${k} w:val="single" w:sz="6" w:space="0" w:color="7F7F7F"/>`)
      .join("");
    const B = [1000, 4872, 1100, 2100];
    const text = [
      T.m ? `Du hast ${T.m} Minuten.` : "",
      "Drücke Enter nur, wenn in der Vorlage ein neuer Absatz beginnt.",
      HINWEIS,
    ]
      .filter(Boolean)
      .join(" ");
    const tabelle = `<w:tbl><w:tblPr><w:tblW w:w="9072" w:type="dxa"/><w:tblBorders>${linie}</w:tblBorders><w:tblLayout w:type="fixed"/><w:tblCellMar><w:left w:w="108" w:type="dxa"/><w:right w:w="108" w:type="dxa"/></w:tblCellMar></w:tblPr><w:tblGrid>${B.map(b => `<w:gridCol w:w="${b}"/>`).join("")}</w:tblGrid>
<w:tr>${zelle(B[0], lauf("Name:", "<w:b/>"))}${zelle(B[1], "")}${zelle(B[2], lauf("Klasse:", "<w:b/>"))}${zelle(B[3], "")}</w:tr>
<w:tr>${zelle(9072, lauf(text), '<w:gridSpan w:val="4"/><w:shd w:val="clear" w:color="auto" w:fill="E3F0DC"/>')}</w:tr></w:tbl>`;
    const M = "application/vnd.openxmlformats-officedocument.";
    const D = {
      "[Content_Types].xml": `<Types xmlns="${P}content-types"><Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/><Default Extension="xml" ContentType="application/xml"/><Override PartName="/word/document.xml" ContentType="${M}wordprocessingml.document.main+xml"/><Override PartName="/word/styles.xml" ContentType="${M}wordprocessingml.styles+xml"/><Override PartName="/word/settings.xml" ContentType="${M}wordprocessingml.settings+xml"/><Override PartName="/word/header1.xml" ContentType="${M}wordprocessingml.header+xml"/><Override PartName="/docProps/app.xml" ContentType="${M}extended-properties+xml"/><Override PartName="/docProps/custom.xml" ContentType="${M}custom-properties+xml"/></Types>`,
      "_rels/.rels": `<Relationships xmlns="${P}relationships"><Relationship Id="rId1" Type="${O}relationships/officeDocument" Target="word/document.xml"/><Relationship Id="rId2" Type="${O}relationships/extended-properties" Target="docProps/app.xml"/><Relationship Id="rId3" Type="${O}relationships/custom-properties" Target="docProps/custom.xml"/></Relationships>`,
      "word/_rels/document.xml.rels": `<Relationships xmlns="${P}relationships"><Relationship Id="rId1" Type="${O}relationships/styles" Target="styles.xml"/><Relationship Id="rId2" Type="${O}relationships/settings" Target="settings.xml"/><Relationship Id="rId3" Type="${O}relationships/header" Target="header1.xml"/></Relationships>`,
      "word/document.xml": `<w:document xmlns:w="${W}" xmlns:r="${O}relationships"><w:body>${tabelle}<w:p><w:pPr><w:spacing w:before="240"/></w:pPr></w:p><w:sectPr><w:headerReference w:type="default" r:id="rId3"/><w:pgSz w:w="11906" w:h="16838"/><w:pgMar w:top="1417" w:right="1417" w:bottom="1134" w:left="1417" w:header="708" w:footer="708" w:gutter="0"/></w:sectPr></w:body></w:document>`,
      // noProof: keine roten Linien und keine AutoKorrektur
      "word/styles.xml": `<w:styles xmlns:w="${W}"><w:docDefaults><w:rPrDefault><w:rPr><w:rFonts w:ascii="Consolas" w:eastAsia="Calibri" w:hAnsi="Consolas" w:cs="Consolas"/><w:noProof/><w:sz w:val="28"/><w:szCs w:val="28"/><w:lang w:val="de-DE" w:eastAsia="en-US" w:bidi="ar-SA"/></w:rPr></w:rPrDefault><w:pPrDefault><w:pPr><w:spacing w:after="120" w:line="360" w:lineRule="auto"/></w:pPr></w:pPrDefault></w:docDefaults><w:style w:type="paragraph" w:default="1" w:styleId="Standard"><w:name w:val="Normal"/><w:qFormat/></w:style><w:style w:type="table" w:default="1" w:styleId="NormaleTabelle"><w:name w:val="Normal Table"/><w:uiPriority w:val="99"/><w:semiHidden/><w:unhideWhenUsed/><w:tblPr><w:tblInd w:w="0" w:type="dxa"/></w:tblPr></w:style></w:styles>`,
      "word/settings.xml": `<w:settings xmlns:w="${W}"><w:zoom w:percent="100"/><w:hideSpellingErrors/><w:hideGrammaticalErrors/><w:defaultTabStop w:val="708"/><w:compat><w:compatSetting w:name="compatibilityMode" w:uri="http://schemas.microsoft.com/office/word" w:val="15"/></w:compat><w:themeFontLang w:val="de-DE"/><w:decimalSymbol w:val=","/><w:listSeparator w:val=";"/></w:settings>`,
      "word/header1.xml": `<w:hdr xmlns:w="${W}"><w:p>${eng}${lauf(T.n)}</w:p></w:hdr>`,
      "docProps/app.xml": `<Properties xmlns="${O}extended-properties"><Application>Microsoft Office Word</Application><AppVersion>16.0000</AppVersion></Properties>`,
      "docProps/custom.xml": `<Properties xmlns="${O}custom-properties" xmlns:vt="${O}docPropsVTypes"><property fmtid="{D5CDD505-2E9C-101B-9397-08002B2CF9AE}" pid="2" name="Tipptest"><vt:lpwstr>${xml(T.id)}</vt:lpwstr></property></Properties>`,
    };
    const enc = new TextEncoder();
    return WERKSTATT.zip(
      Object.entries(D).map(([n, x]) => [n, enc.encode(KOPF + x)]),
      M + "wordprocessingml.document",
    );
  }

  /* ---------- Datei lesen ---------- */
  const alle = (x, n) => (x ? [...x.getElementsByTagNameNS("*", n)] : []);
  const in_ = (e, n) => {
    for (let k = e.parentNode; k; k = k.parentNode) if (k.localName == n) return true;
    return false;
  };
  function absatz(p) {
    let t = "";
    for (const r of alle(p, "r"))
      for (const e of r.children) {
        const n = e.localName;
        if (n == "t") t += e.textContent;
        else if (n == "tab") t += " ";
        else if (n == "noBreakHyphen") t += "-";
        else if (n == "cr" || (n == "br" && !e.attributes.length)) t += "\n";
      }
    return t;
  }

  async function lies(f) {
    const E = await WERKSTATT.entzippe(f);
    const teil = async n =>
      E[n] ? new DOMParser().parseFromString(await E[n].text(), "application/xml") : null;
    const wurzel = alle(await teil("_rels/.rels"), "Relationship").find(r =>
      /\/officeDocument$/.test(r.getAttribute("Type")),
    );
    const X = await teil((wurzel?.getAttribute("Target") || "word/document.xml").replace(/^\//, ""));
    if (!alle(X, "body").length) throw new Error("kein docx");
    // Gelöschtes aus „Änderungen nachverfolgen“ und die Fassung für alte Programme zählen nicht
    ["del", "moveFrom", "Fallback"].forEach(n => alle(X, n).forEach(e => e.remove()));
    const zellen = alle(X, "tc").map(z => alle(z, "p").map(absatz).join("\n").trim());
    // Was steht neben „Name:“ und „Klasse:“?
    const feld = wort => {
      const i = zellen.findIndex(z => z.startsWith(wort));
      if (i < 0) return "";
      return (zellen[i].slice(wort.length).replace(/^\s*:?\s*/, "") || zellen[i + 1] || "")
        .replace(/\s+/g, " ")
        .trim();
    };
    let text = alle(X, "p")
      .filter(p => !in_(p, "tbl") && !in_(p, "txbxContent"))
      .map(absatz)
      .join("\n");
    // Wer aus Versehen in der Tabelle weitergetippt hat, verliert nichts
    const drin = zellen
      .reduce((a, b) => (b.length > a.length ? b : a), "")
      .split(HINWEIS)
      .pop();
    if (text.trim().length < 20 && drin.trim().length > text.trim().length) text = drin;
    const zeit = alle(await teil("docProps/core.xml"), "modified")[0]?.textContent;
    return {
      id: alle(await teil("docProps/custom.xml"), "property")
        .find(p => p.getAttribute("name") == "Tipptest")
        ?.textContent.trim(),
      name: feld("Name"),
      klasse: feld("Klasse"),
      text: text.replace(/^\s+|\s+$/g, ""),
      zeit: zeit || new Date(f.lastModified || Date.now()).toISOString(),
    };
  }

  return { datei, lies };
})();
