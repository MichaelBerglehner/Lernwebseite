/* Macht aus der Produktakte (Modul 2.4.6) eine fertige Seite: zum Abgeben, Lesen und Drucken. Dazu das Werbeplakat.

   AKTENDRUCK.datei(d)     HTML-Datei. Sie braucht kein Internet und kein Programm, nur einen Browser. Ganz unten stecken
                           die Daten, damit man die Akte auf der Lernwebseite wieder öffnen kann.
   AKTENDRUCK.drucken(d)   dieselbe Seite in einem neuen Tab, das Druckfenster geht von selbst auf
   AKTENDRUCK.plakat(d)    HTML des Plakats in A4 (für die Vorschau), PLAKATE sind die drei Vorlagen
   AKTENDRUCK.plakatDruck(d)   druckt das Plakat */
const AKTENDRUCK = (() => {
  const e = t => AKTE.esc(t).replace(/\n/g, "<br>");
  const voll = t => String(t || "").trim();
  const { komma, euro, zahl } = AKTE;

  const STIL = `
*{box-sizing:border-box}
body{margin:0;background:#e9edef;color:#11181b;font:500 16px/1.5 Poppins,"Segoe UI",Verdana,sans-serif}
main{max-width:900px;margin:0 auto;background:#fff;padding:0 44px 40px}
header{display:flex;gap:22px;align-items:center;margin:0 -44px 26px;padding:30px 44px 26px;background:var(--f);color:var(--s)}
header svg{flex:none}
h1{margin:0;font-size:38px;line-height:1.15}
header p{margin:6px 0 0;font-size:18px}
h2{margin:38px 0 12px;padding-bottom:5px;border-bottom:3px solid #11181b;font-size:24px;line-height:1.2}
h3{margin:18px 0 6px;font-size:17px}
p{margin:0 0 10px}
small{color:#59656b}
table{width:100%;border-collapse:collapse;margin:8px 0 14px;font-size:15px}
th,td{padding:6px 9px;border:1.5px solid #b9c3c8;text-align:left;vertical-align:top}
thead th{background:var(--h)}
td.z{text-align:right;white-space:nowrap}
ul{margin:0 0 12px;padding-left:22px}
.kasten{padding:14px 18px;border-left:6px solid var(--f);background:#f3f6f7}
.bilder{display:flex;flex-wrap:wrap;gap:12px;margin:10px 0}
.bilder figure{margin:0;max-width:100%}
.bilder img{max-width:100%;max-height:280px;border:1.5px solid #b9c3c8;border-radius:6px}
figcaption{font-size:14px;color:#59656b}
.zwei{display:grid;grid-template-columns:1fr 1fr;gap:0 26px}
.ja{color:#1f6b0f;font-weight:700}.teils{color:#8a5a00;font-weight:700}.nein{color:#a3180f;font-weight:700}
footer{margin-top:40px;padding-top:12px;border-top:1.5px solid #b9c3c8;color:#59656b;font-size:13px}
@media(max-width:640px){main{padding:0 18px 24px}header{margin:0 -18px 20px;padding:22px 18px}h1{font-size:28px}.zwei{grid-template-columns:1fr}}
@media print{@page{margin:16mm 14mm}body{background:#fff;font-size:11pt}main{max-width:none;padding:0}header{margin:0 0 18px;padding:16px 20px}header,thead th,.kasten{-webkit-print-color-adjust:exact;print-color-adjust:exact}h2,h3{break-after:avoid}table,tr,figure{break-inside:avoid}}
`;
  const farben = d => {
    const [, f, h, s] = AKTE.farbe(d);
    return `:root{--f:${f};--h:${h};--s:${s}}`;
  };
  const tabelle = (kopf, Z) =>
    Z.length
      ? `<table><thead><tr>${kopf.map(k => `<th>${k}</th>`).join("")}</tr></thead><tbody>${Z.map(z => `<tr>${z.map(c => (typeof c == "object" ? `<td class="z">${c.z}</td>` : `<td>${c}</td>`)).join("")}</tr>`).join("")}</tbody></table>`
      : "<p><small>nichts eingetragen</small></p>";
  const absatz = (t, x) => (voll(x) ? `<p><b>${t}:</b> ${e(x)}</p>` : "");
  const bilder = L => {
    const B = L.filter(([b]) => b);
    return B.length
      ? `<div class="bilder">${B.map(([b, t]) => `<figure><img src="${b}" alt="${e(t)}"><figcaption>${e(t)}</figcaption></figure>`).join("")}</div>`
      : "";
  };
  // Aus dem Druck-Check darf nur Fettschrift stehen bleiben, auch wenn jemand die Datei verändert hat
  const hell = t => AKTE.esc(t).replace(/&lt;(\/?)b&gt;/g, "<$1b>");
  const urteil = n =>
    [
      "<small>nicht geprüft</small>",
      '<span class="ja">✓ bestanden</span>',
      '<span class="teils">~ teilweise</span>',
      '<span class="nein">✗ durchgefallen</span>',
    ][n];

  function inhalt(d) {
    const B = AKTENBLAETTER;
    const teil = (t, i) => `<section><h2>${t}</h2>${i}</section>`;
    const L = B.lage(d);
    const offen = B.REIHE.filter(k => !L[k][0]);
    const n = B.REIHE.length;
    const A = B.anforderungen(d);
    const S = AKTE.summen(d);
    const W = d.matrix.filter(z => voll(z.t));
    const k = d.kosten;
    const modell = (m, t) =>
      m.datei
        ? tabelle(
            [t, ""],
            [
              ["Datei", e(m.datei)],
              ["Größe", m.masse.map(x => komma(x)).join(" × ") + " mm"],
              ["Volumen", komma(m.volumen, 0) + " mm³"],
              [
                "Gewicht und Zeit, geschätzt",
                `${komma(m.gramm, 0)} g, ${m.minuten} min bei ${e(m.fuellung)} % Füllung`,
              ],
              ["Farbe", e(m.farbe)],
              ["Hinweis für den Druck", e(m.bitte) || "<small>keiner</small>"],
              [
                "Druck-Check",
                `${m.nicht.length ? `<span class="nein">${m.nicht.map(hell).join("<br>")}</span>` : '<span class="ja">✓ druckbar</span>'}${m.tipp ? `<br>${e(m.tipp)}` : ""}`,
              ],
            ],
          )
        : `<p><small>${t}: noch kein Modell</small></p>`;
    return `<header>${AKTE.logo(d, 92)}<div><h1>${e(AKTE.titel(d))}</h1><p>${[d.name, d.klasse && `Klasse ${d.klasse}`, d.firma && `Firma ${d.firma}`].filter(Boolean).map(e).join(", ")}</p></div></header>
<p class="kasten">${offen.length ? `<b>${n - offen.length} von ${n} Blättern sind vollständig.</b> Offen: ${offen.map(x => B[x].n).join(", ")}` : `<b>Alle ${n} Blätter sind vollständig.</b>`}</p>
${teil(
  "Problem und Idee",
  `${absatz("Kundschaft", d.welt && KUNDSCHAFT[d.welt].t)}${absatz("Das nervt", d.problem)}${absatz("Zielgruppe", d.wer)}${voll(d.idee) ? `<p class="kasten">${e(d.idee)}</p>` : ""}${absatz("Mitarbeiter der Firma", d.leute)}`,
)}
${teil(
  "Lastenheft",
  `${tabelle(
    ["Nr.", "Anforderung", "So wird geprüft"],
    A.map(x => [x.id, e(x.z.t), e(x.z.p)]),
  )}${
    d.masse.some(m => voll(m.t))
      ? tabelle(
          ["Gemessen", "mm"],
          d.masse.filter(m => voll(m.t)).map(m => [e(m.t), e(m.w)]),
        )
      : ""
  }`,
)}
${teil(
  "Lösungswege",
  `${tabelle(
    ["Teilaufgabe", "Lösung 1", "Lösung 2", "Lösung 3"],
    d.teile.filter(z => voll(z.t)).map(z => [z.t, ...z.l].map(e)),
  )}${bilder(d.wege.map((w, i) => [w.bild, `Weg ${AKTE.WEGE[i]}: ${w.n}${w.t ? `. ${w.t}` : ""}`]))}${d.wege
    .filter(w => !w.bild && voll(w.n))
    .map(w => absatz(`Weg ${AKTE.WEGE[d.wege.indexOf(w)]}: ${e(w.n)}`, w.t || "ohne Bild"))
    .join("")}${d.papier ? "<p>Skizzen liegen auf Papier vor.</p>" : ""}`,
)}
${teil(
  "Entscheidung",
  `${tabelle(
    ["Kriterium", "Gewicht", ...d.wege.map((w, i) => `${AKTE.WEGE[i]}: ${e(w.n) || "?"}`)],
    [
      ...W.map(z => [
        e(z.t),
        "× " + z.g,
        ...z.p.map(p => (p < 0 ? "–" : `${p} <small>(${p * z.g})</small>`)),
      ]),
      ...(W.length ? [["<b>Summe</b>", "", ...S.map(s => `<b>${s ?? "?"}</b>`)]] : []),
    ],
  )}${d.wahl ? `<p><b>Gebaut wird Weg ${d.wahl}.</b> ${e(d.darum)}</p>` : ""}`,
)}
${teil(
  "Bauplan für Onshape",
  `${absatz("Dokument", d.dokument)}<div class="zwei"><div>${tabelle(
    ["Variable", "Wert", "Wofür?"],
    d.variablen.filter(v => voll(v.n)).map(v => ["#" + e(v.n.replace(/^#/, "")), e(v.w) + " mm", e(v.t)]),
  )}</div><div>${tabelle(
    ["Schritt", "Was?", ""],
    d.schritte
      .filter(s => s.f || voll(s.t))
      .map(s => [e(s.f), e(s.t), s.ok ? '<span class="ja">✓</span>' : ""]),
  )}</div></div>${d.bank.length ? `<p>Gebaut in Filomenas Werkbank, ${d.bank.length} ${d.bank.length == 1 ? "Schritt" : "Schritte"}.</p>` : ""}`,
)}
${teil(
  "Version 1, der Prototyp",
  `<div class="zwei"><div>${modell(d.v1, "Version 1")}</div><div>${bilder([
    [d.v1.bild, "3D-Modell"],
    [d.foto1, "Prototyp"],
  ])}</div></div>`,
)}
${teil(
  "Test",
  `${tabelle(
    ["Nr.", "Anforderung", "Ergebnis", "Beobachtung"],
    A.map(x => [x.id, e(x.z.t), urteil(x.z.e), e(x.z.b)]),
  )}${voll(d.fremd.wer) ? `<p><b>Fremdtest durch ${e(d.fremd.wer)}.</b> ${[d.fremd.gut && `Gefällt: ${e(d.fremd.gut)}`, d.fremd.wunsch && `Wunsch: ${e(d.fremd.wunsch)}`].filter(Boolean).join("<br>")}</p>` : ""}`,
)}
${teil(
  "Verbesserungen",
  tabelle(
    ["Aufgefallen", "Geändert"],
    d.aendern.filter(z => voll(z.was)).map(z => [e(z.was), e(z.neu)]),
  ),
)}
${teil(
  "Version 2, das fertige Produkt",
  `<div class="zwei"><div>${modell(d.v2, "Version 2")}</div><div>${bilder([
    [d.v2.bild, "3D-Modell"],
    [d.foto2, "Fertiges Produkt"],
  ])}</div></div>${bilder([[d.zeichnung, "Zeichnung"]])}${d.pdf ? "<p>Die Zeichnung liegt als eigene PDF-Datei vor.</p>" : ""}`,
)}
${teil(
  "Abnahme",
  tabelle(
    ["Nr.", "Anforderung", "Prototyp", "Fertiges Produkt"],
    A.map(x => [x.id, e(x.z.t), urteil(x.z.e), urteil(x.z.z)]),
  ),
)}
${teil(
  "Kalkulation",
  `${tabelle(
    ["Für ein Stück", "Betrag"],
    [
      ["Material", k.material],
      ["Maschine und Strom", k.maschine],
      ["Handarbeit", k.arbeit],
      ["Verpackung", k.verpackung],
      ["<b>Selbstkosten</b>", k.selbst],
      ["Gewinnzuschlag", k.gewinn],
      ["Nettopreis", k.netto],
      ["<b>Verkaufspreis mit 19 % MwSt.</b>", k.brutto],
    ].map(([t, w]) => [
      t,
      {
        z: Number.isNaN(zahl(w)) ? "–" : t == "Gewinnzuschlag" ? komma(zahl(w)) + " %" : euro(zahl(w)) + " €",
      },
    ]),
  )}${voll(k.brutto) && B.rechne(d) ? `<p class="nein">${B.rechne(d)}</p>` : ""}`,
)}
${teil(
  "Werbung",
  `${voll(d.spruch) ? `<p class="kasten"><b>${e(AKTE.titel(d))}</b><br>${e(d.spruch)}</p>` : ""}${
    d.vorteile.some(voll)
      ? `<ul>${d.vorteile
          .filter(voll)
          .map(v => `<li>${e(v)}</li>`)
          .join("")}</ul>`
      : ""
  }${absatz("Hier gibt es das Produkt", d.ort)}${absatz("Und danach", d.ende)}${bilder([...d.werbung.map((b, i) => [b, `Werbefoto ${i + 1}`]), [d.film, "Rundum-Film"]])}`,
)}
${teil("Rückblick", `${absatz("Darauf bin ich stolz", d.stolz)}${absatz("Das war schwer. So habe ich es gelöst", d.schwer)}${absatz("Das kommt in Version 3", d.naechstes)}${absatz("Edi-Taler auf der Messe", d.taler)}${absatz("Schönstes Lob", d.lob)}`)}`;
  }

  const seite = (titel, stil, koerper, ende = "") =>
    `<!DOCTYPE html>
<html lang="de">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>${titel}</title>
<style>${stil}</style>
</head>
<body>
${koerper}
${ende}</body>
</html>
`;
  const fuss = d =>
    `<footer>Stand: ${new Date(d.zeit || Date.now()).toLocaleString("de-DE", { dateStyle: "long", timeStyle: "short" })} Uhr. Weiterarbeiten: www.herrberglehner.de, Informatik, Klasse 9, Modul 2.4.6, „Akte öffnen“.</footer>`;
  // In den Daten darf nirgends </script> stehen, deshalb wird < verschlüsselt
  const daten = d =>
    `<script type="application/json" id="produktakte">${JSON.stringify(d).replace(/</g, "\\u003c")}</script>\n`;
  const ganz = (d, ende) =>
    seite(
      `Produktakte: ${AKTE.esc(AKTE.titel(d))}`,
      farben(d) + STIL,
      `<main>${inhalt(d)}${fuss(d)}</main>`,
      ende,
    );
  const datei = d => ganz(d, daten(d));

  function neuerTab(t) {
    const u = URL.createObjectURL(new Blob([t], { type: "text/html" }));
    const w = open(u, "_blank");
    setTimeout(() => URL.revokeObjectURL(u), 60000);
    return w;
  }
  const JETZT = "<script>addEventListener('load',()=>setTimeout(print,350))</script>\n";
  const drucken = d => neuerTab(ganz(d, JETZT));

  /* ---------- Plakat, A4 hoch ---------- */
  const PLAKATE = ["Klassisch", "Großes Bild", "Bauplan"];
  const schrift = () =>
    [
      [500, "poppins"],
      [700, "poppins-fett"],
    ]
      .map(([g, n]) => {
        const u = new URL(`schriften/${n}.woff`, location.href).href;
        return `@font-face{font-family:Poppins;font-weight:${g};src:url("${u}") format("woff")}`;
      })
      .join("");
  const PLAKAT = `
@page{size:A4;margin:0}
*{box-sizing:border-box;margin:0;padding:0}
body{width:210mm;height:297mm;overflow:hidden;font:500 6mm/1.35 Poppins,"Segoe UI",Verdana,sans-serif;color:#11181b;-webkit-print-color-adjust:exact;print-color-adjust:exact}
main{position:relative;width:210mm;height:297mm;overflow:hidden}
h1{font-size:var(--g);line-height:1.02;overflow-wrap:anywhere;hyphens:auto}
.spruch{font-size:10mm;font-weight:700;line-height:1.15}
ul{list-style:none}
.preis{position:absolute;z-index:2;display:grid;place-content:center;width:52mm;height:52mm;border:1.4mm solid #11181b;border-radius:50%;background:#ffd21f;color:#11181b;font-weight:700;font-size:10.5mm;line-height:1.05;text-align:center;transform:rotate(-9deg)}
.preis small{display:block;font-size:4.4mm}
footer{display:flex;gap:5mm;align-items:center;font-weight:700}
footer span{font-weight:500}
img{display:block;object-fit:cover}
.leer{display:grid;place-content:center;background:#e6ebed;color:#59656b;font-size:7mm;text-align:center}
.p1 .oben{padding:16mm 15mm 30mm;background:var(--f);color:var(--s)}
.p1 .spruch{margin-top:5mm}
.p1 .bild{width:180mm;height:118mm;margin:-22mm 15mm 0;border:1.6mm solid #11181b;border-radius:7mm}
.p1 .preis{top:172mm;right:8mm}
.p1 ul{margin:calc(var(--v)*1.5) 15mm 0;font-size:var(--v);font-weight:700;line-height:1.3;padding-right:52mm}
.p1 li{display:grid;grid-template-columns:12mm 1fr;margin-bottom:calc(var(--v)*.5)}
.p1 li::before{content:"✓";color:var(--f)}
.p1 footer{position:absolute;left:15mm;right:15mm;bottom:12mm}
.p2 .bild{position:absolute;inset:0;width:210mm;height:297mm}
.p2 .oben{position:absolute;left:0;right:0;top:0;padding:15mm 15mm 26mm;background:linear-gradient(#fffffff0 55%,#fff0)}
.p2 .spruch{margin-top:3mm}
.p2 .unten{position:absolute;left:0;right:0;bottom:0;padding:11mm 15mm;background:var(--f);color:var(--s)}
.p2 ul{display:grid;grid-template-columns:repeat(3,1fr);gap:7mm;margin-bottom:9mm;font-weight:700;font-size:6mm;line-height:1.25}
.p2 .preis{right:10mm;bottom:82mm}
.p3{background-color:var(--h);background-image:linear-gradient(var(--l) .3mm,transparent .3mm),linear-gradient(90deg,var(--l) .3mm,transparent .3mm);background-size:10mm 10mm}
.p3 .oben{padding:16mm 15mm 0}
.p3 .spruch{margin-top:4mm}
.p3 .bild{width:128mm;height:112mm;margin:12mm 41mm 0;border:1.4mm solid #11181b;border-radius:3mm}
.p3 li{position:absolute;width:62mm;padding:4mm 5mm;border:1.1mm solid #11181b;border-radius:4mm;background:#fff;font-weight:700;font-size:5.6mm;line-height:1.25}
.p3 li:nth-child(1){left:9mm;top:118mm;transform:rotate(-2deg)}
.p3 li:nth-child(2){right:9mm;top:150mm;transform:rotate(2deg)}
.p3 li:nth-child(3){left:12mm;top:200mm;transform:rotate(1deg)}
.p3 .preis{right:24mm;bottom:45mm}
.p3 footer{position:absolute;left:0;right:0;bottom:0;padding:8mm 15mm;background:#11181b;color:#fff}
`;
  function plakat(d, ende = "") {
    const { art, bild } = d.plakat;
    const t = AKTE.titel(d);
    const b = d.werbung[bild] || d.werbung[0] || d.foto2 || d.v2.bild || d.v1.bild;
    const B = b
      ? `<img class="bild" src="${b}" alt="">`
      : '<div class="bild leer">Hier steht dein Werbefoto<br>aus Stunde 12</div>';
    const p = zahl(d.kosten.brutto);
    const preis = `<p class="preis">${p > 0 ? euro(p) + " €" : "? €"}<small>${art == 2 ? "mit MwSt." : "inkl. MwSt."}</small></p>`;
    const oben = `<div class="oben"><h1>${e(t)}</h1><p class="spruch">${e(d.spruch) || "Dein Werbespruch"}</p></div>`;
    const V = d.vorteile.map((v, i) => e(v) || `Vorteil ${i + 1}`);
    const liste = `<ul>${V.map(v => `<li>${art == 1 ? `<span>${v}</span>` : v}</li>`).join("")}</ul>`;
    const fuss = `<footer>${AKTE.logo(d, 62)}<p>${e(d.firma) || "Deine Firma"}${voll(d.ort) ? `<br><span>${e(d.ort)}</span>` : ""}</p></footer>`;
    const k =
      art == 2
        ? `${B}${oben}${preis}<div class="unten">${liste}${fuss}</div>`
        : art == 3
          ? `${oben}${B}${liste}${preis}${fuss}`
          : `${oben}${B}${preis}${liste}${fuss}`;
    const lang = Math.max(...t.split(/[\s-]+/).map(w => w.length));
    const v = Math.max(...d.vorteile.map(x => x.length)) > 28 ? 5.7 : 7.6; // Größe der Vorteile auf dem ersten Plakat
    const g = Math.min(30, 300 / Math.max(lang, 6), t.length > 16 ? 21 : 30);
    return seite(
      `Plakat: ${AKTE.esc(t)}`,
      `${schrift()}${farben(d)}:root{--g:${g.toFixed(1)}mm;--v:${v}mm;--l:${AKTE.farbe(d)[1]}40}${PLAKAT}`,
      `<main class="p${art}">${k}</main>`,
      ende,
    );
  }
  const plakatDruck = d => neuerTab(plakat(d, JETZT));

  return { datei, drucken, inhalt, plakat, plakatDruck, PLAKATE };
})();
