/* Macht aus der Projektmappe (Modul 2.8.5) eine fertige Seite: zum Abgeben, Lesen und Drucken.

   AUSDRUCK.datei(d)     HTML-Datei. Sie braucht kein Internet und kein Programm, nur einen Browser. Ganz unten stecken
                         die Daten, damit man die Mappe auf der Lernwebseite wieder öffnen kann.
   AUSDRUCK.drucken(d)   dieselbe Seite in einem neuen Tab, das Druckfenster geht von selbst auf
   AUSDRUCK.schild(d)    Standschild für die Messe, A4 quer */
const AUSDRUCK = (() => {
  const e = t => MAPPE.esc(t).replace(/\n/g, "<br>");
  const voll = t => String(t || "").trim();
  const datum = t => {
    const m = /^(\d{4})-(\d\d)-(\d\d)$/.exec(t || "");
    return m ? `${+m[3]}.${+m[2]}.${m[1]}` : "";
  };

  const STIL = `
*{box-sizing:border-box}
body{margin:0;background:#e9edef;color:#11181b;font:500 16px/1.5 Poppins,"Segoe UI",Verdana,sans-serif}
main{max-width:900px;margin:0 auto;background:#fff;padding:0 44px 40px}
header{margin:0 -44px 26px;padding:34px 44px 26px;background:#2d7a17;color:#fff}
h1{margin:0;font-size:40px;line-height:1.15}
header p{margin:8px 0 0;font-size:18px}
h2{margin:38px 0 12px;padding-bottom:5px;border-bottom:3px solid #11181b;font-size:24px;line-height:1.2}
h3{margin:18px 0 6px;font-size:17px}
p{margin:0 0 10px}
small{color:#59656b}
table{width:100%;border-collapse:collapse;margin:8px 0 14px;font-size:15px}
th,td{padding:6px 9px;border:1.5px solid #b9c3c8;text-align:left;vertical-align:top}
thead th{background:#eef3ea}
ul{margin:0 0 12px;padding-left:22px}
.wer{display:inline-block;padding:1px 10px;border-radius:99px;border:2px solid var(--f);background:var(--h);font-weight:700;white-space:nowrap}
.kasten{padding:14px 18px;border-left:6px solid #2d7a17;background:#f2f7ee}
.fotos{display:flex;flex-wrap:wrap;gap:12px;margin:10px 0}
.fotos img{max-width:100%;max-height:300px;border:1.5px solid #b9c3c8;border-radius:6px}
.leute{display:grid;grid-template-columns:repeat(auto-fit,minmax(340px,1fr));gap:14px}
.person{padding:14px 16px;border:2px solid var(--f);border-radius:10px}
.person h3{margin-top:0;font-size:19px}
.person h3+p{color:#59656b}
.ja{color:#1f6b0f;font-weight:700}.nein{color:#a3180f;font-weight:700}
summary{cursor:pointer;font-weight:700}
footer{margin-top:40px;padding-top:12px;border-top:1.5px solid #b9c3c8;color:#59656b;font-size:13px}
@media(max-width:640px){main{padding:0 18px 24px}header{margin:0 -18px 20px;padding:24px 18px}h1{font-size:30px}}
@media print{@page{margin:16mm 14mm}body{background:#fff;font-size:11pt}main{max-width:none;padding:0}header{margin:0 0 18px;padding:18px 20px;-webkit-print-color-adjust:exact;print-color-adjust:exact}
thead th,.kasten,.wer{-webkit-print-color-adjust:exact;print-color-adjust:exact}h2,h3{break-after:avoid}table,tr,.person,.fotos img{break-inside:avoid}.leute{grid-template-columns:1fr 1fr}details:not([open]){display:none}}
`;

  const schild = id => {
    const p = MAPPE.person(id);
    return p
      ? `<span class="wer" style="--f:${MAPPE.farbe(id)};--h:${MAPPE.hell(id)}">${e(p.n)}</span>`
      : "<small>offen</small>";
  };
  const tabelle = (kopf, Z) =>
    Z.length
      ? `<table><thead><tr>${kopf.map(k => `<th>${k}</th>`).join("")}</tr></thead><tbody>${Z.map(z => `<tr>${z.map(c => `<td>${c}</td>`).join("")}</tr>`).join("")}</tbody></table>`
      : "<p><small>nichts eingetragen</small></p>";
  const absatz = (t, x) => (voll(x) ? `<p><b>${t}:</b> ${e(x)}</p>` : "");
  const fotos = (L, t) =>
    L.length ? `<div class="fotos">${L.map(b => `<img src="${b}" alt="${t}">`).join("")}</div>` : "";
  const haken = ok => (ok ? '<span class="ja">✓ geschafft</span>' : '<span class="nein">offen</span>');

  function inhalt(d) {
    const a = MAPPE.auftrag();
    const L = MAPPE.leute();
    const P = d.pakete.filter(p => voll(p.t)).sort((x, y) => (x.bis || 99) - (y.bis || 99));
    const T = Object.keys(d.tagebuch)
      .map(Number)
      .sort((x, y) => x - y)
      .filter(n => {
        const t = d.tagebuch[n];
        return Object.values(t.was).some(voll) || voll(t.gut) || voll(t.hakt);
      });
    const rolle = id =>
      BLAETTER.ROLLEN.filter(([r]) => d.rollen[r] == id)
        .map(([, n]) => n.split(" ")[1])
        .join(", ");
    const noten = ["", "gar nicht", "manchmal", "meistens", "immer"];
    const ziele = [...d.muss.map(z => [z, "Muss"]), ...d.kann.map(z => [z, "Kann"])].filter(([z]) =>
      voll(z.t),
    );
    const teil = (t, i) => `<section><h2>${t}</h2>${i}</section>`;
    // Gleich am Anfang: Wie vollständig ist die Mappe?
    const lage = BLAETTER.lage(d);
    const offen = BLAETTER.REIHE.filter(k => !lage[k][0]);
    const n = BLAETTER.REIHE.length;
    const stand = offen.length
      ? `<b>${n - offen.length} von ${n} Blättern sind vollständig.</b> Offen: ${offen.map(k => `${BLAETTER[k].n}${lage[k][1] ? ` <small>(${lage[k][1].replace(/[.]$/, "")})</small>` : ""}`).join(", ")}`
      : `<b>Alle ${n} Blätter sind vollständig.</b>`;
    return `<header><h1>${e(MAPPE.titel())}</h1><p>${[d.teamname && `Team ${e(d.teamname)}`, d.klasse && `Klasse ${e(d.klasse)}`, a && `Auftrag: ${e(a.titel)}`].filter(Boolean).join("<br>")}</p></header>
<p>${L.map(p => schild(p.id)).join(" ")}</p>
<p class="kasten">${stand}</p>
${teil(
  "Auftrag und Ziel",
  `${absatz("Kunde oder Zielgruppe", d.kunde)}${absatz("Darum dieses Projekt", d.warum)}${voll(d.ziel) ? `<p class="kasten">${e(d.ziel)}</p>` : ""}${tabelle(
    ["Ziel", "Art", "Ergebnis"],
    ziele.map(([z, k]) => [e(z.t), k, haken(z.ok)]),
  )}${absatz("Weggelassen oder geändert", d.weg)}`,
)}
${teil(
  "Team",
  `${tabelle(
    ["Wer?", "Stärke", "Aufgabe im Team"],
    L.map(p => [schild(p.id), e(p.k), rolle(p.id)]),
  )}${d.regeln.length ? `<h3>Unsere Regeln</h3><ul>${d.regeln.map(r => `<li>${e(r)}</li>`).join("")}</ul>` : ""}${d.regelnote ? `<p>Eingehalten: <b>${noten[d.regelnote]}</b></p>` : ""}`,
)}
${teil("Entwurf", `${absatz("Idee", d.idee)}${fotos(d.bilder.entwurf, "Entwurf")}${d.papier ? "<p>Der Entwurf liegt auf Papier vor.</p>" : ""}`)}
${teil(
  "Plan",
  tabelle(
    ["Arbeitspaket", "Verantwortlich", "bis Stunde", "Stand"],
    P.map(p => [
      e(p.t),
      schild(p.wer),
      p.bis || "",
      p.stand == 3 ? '<span class="ja">fertig</span>' : BLAETTER.STAND[p.stand],
    ]),
  ),
)}
${teil(
  "Wer hat was gemacht?",
  `<div class="leute">${L.map(p => {
    const meine = P.filter(q => q.wer == p.id);
    const r = d.rueck[p.id] || {};
    const tage = T.filter(n => voll(d.tagebuch[n].was[p.id]) && !d.tagebuch[n].fehlt.includes(p.id));
    const fehlt = T.filter(n => d.tagebuch[n].fehlt.includes(p.id));
    const sagt = BLAETTER.TEILE.filter(([k]) => d.vortrag[k]?.wer == p.id).map(([, t]) => t);
    return `<div class="person" style="--f:${MAPPE.farbe(p.id)}"><h3>${e(p.n)}</h3><p>${[rolle(p.id), fehlt.length && `gefehlt in Stunde ${fehlt.join(", ")}`].filter(Boolean).join("<br>")}</p>${meine.length ? `<ul>${meine.map(q => `<li>${e(q.t)} <small>(${q.stand == 3 ? "fertig" : BLAETTER.STAND[q.stand]})</small></li>`).join("")}</ul>` : "<p>Kein eigenes Paket</p>"}${sagt.length ? `<p>Vorstellung: ${sagt.join(", ")}</p>` : ""}${BLAETTER.FRAGEN.map(([k, t]) => (voll(r[k]) ? `<p><b>${t}:</b> ${e(r[k])}</p>` : "")).join("")}${tage.length ? `<details><summary>Tagebuch von ${e(p.n)} (${tage.length} ${tage.length == 1 ? "Eintrag" : "Einträge"})</summary><ul>${tage.map(n => `<li>Stunde ${n}: ${e(d.tagebuch[n].was[p.id])}</li>`).join("")}</ul></details>` : ""}</div>`;
  }).join("")}</div>`,
)}
${teil(
  "Projekttagebuch",
  T.length
    ? T.map(n => {
        const t = d.tagebuch[n];
        return `<h3>Stunde ${n}${t.tag ? `, ${datum(t.tag)}` : ""}</h3>${tabelle(
          ["Wer?", "Was?"],
          L.map(p => [
            schild(p.id),
            t.fehlt.includes(p.id)
              ? "<small>hat gefehlt</small>"
              : e(t.was[p.id]) || "<small>nichts eingetragen</small>",
          ]),
        )}${absatz("Gut geklappt", t.gut)}${absatz("Hakt noch, kommt nächstes Mal", t.hakt)}`;
      }).join("")
    : "<p><small>nichts eingetragen</small></p>",
)}
${teil(
  "Tests",
  `${fotos(d.bilder.prototyp, "Prototyp")}${tabelle(
    ["Runde", "Wer testet?", "Aufgabe", "Gesehen", "Verbesserung"],
    d.tests.map(t => [t.runde, t.wer, t.aufgabe, t.gesehen, t.idee].map(e)),
  )}`,
)}
${
  d.druck.some(t => voll(t.teil))
    ? teil(
        "Teile aus dem 3D-Drucker",
        tabelle(
          ["Teil", "Datei", "Größe in mm", "Gewicht", "Farbe", "Anzahl", "Stand"],
          d.druck
            .filter(t => voll(t.teil))
            .map(t => [t.teil, t.datei, t.masse, t.gramm && t.gramm + " g", t.farbe, t.zahl, t.stand].map(e)),
        ),
      )
    : ""
}
${teil(
  "Quellen",
  `${d.selbst ? "<p>Alles ist selbst gemacht.</p>" : ""}${
    d.quellen.some(q => voll(q.was))
      ? tabelle(
          ["Was?", "Woher?", "Warum dürfen wir das?"],
          d.quellen.filter(q => voll(q.was)).map(q => [q.was, q.woher, q.darf].map(e)),
        )
      : ""
  }${d.ki ? `<p><b>KI benutzt:</b> ${d.ki == "ja" ? `ja. ${e(d.kiwas)}` : "nein"}</p>` : ""}`,
)}
${teil("Das Ergebnis", `${fotos(d.bilder.produkt, "Ergebnis")}${absatz("So funktioniert es", d.geht)}${absatz("Das Besondere", d.besonders)}`)}
${
  BLAETTER.TEILE.some(([k]) => voll(d.vortrag[k]?.t))
    ? teil(
        "Vorstellung",
        `${tabelle(
          ["Teil", "Wer spricht?", "Stichwörter"],
          BLAETTER.TEILE.map(([k, t]) => [t, schild(d.vortrag[k]?.wer), e(d.vortrag[k]?.t)]),
        )}${absatz("Am Stand", d.material)}`,
      )
    : ""
}
${
  d.messe.length
    ? teil(
        "Unser Besucherpass",
        tabelle(
          ["Stand", "Das war gut", "Frage oder Tipp", "Sterne"],
          d.messe.map(m => [e(m.stand), e(m.gut), e(m.tipp), "★".repeat(+m.sterne || 1)]),
        ),
      )
    : ""
}`;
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
    `<footer>Stand: ${new Date(d.zeit || Date.now()).toLocaleString("de-DE", { dateStyle: "long", timeStyle: "short" })} Uhr. Weiterarbeiten: www.herrberglehner.de, Informatik, Klasse 8, Modul 2.8.5, „Mappe öffnen“.</footer>`;

  // In den Daten darf nirgends </script> stehen, deshalb wird < verschlüsselt
  const daten = d =>
    `<script type="application/json" id="projektmappe">${JSON.stringify(d).replace(/</g, "\\u003c")}</script>\n`;
  const datei = d =>
    seite(`Projektmappe: ${MAPPE.esc(MAPPE.titel())}`, STIL, `<main>${inhalt(d)}${fuss(d)}</main>`, daten(d));

  function neuerTab(t) {
    const u = URL.createObjectURL(new Blob([t], { type: "text/html" }));
    const w = open(u, "_blank");
    setTimeout(() => URL.revokeObjectURL(u), 60000);
    return w;
  }
  const JETZT = "<script>addEventListener('load',()=>setTimeout(print,250))</script>\n";
  const drucken = d =>
    neuerTab(
      seite(`Projektmappe: ${MAPPE.esc(MAPPE.titel())}`, STIL, `<main>${inhalt(d)}${fuss(d)}</main>`, JETZT),
    );

  const SCHILD = `
@page{size:A4 landscape;margin:0}
*{box-sizing:border-box}
body{margin:0;font-family:Poppins,"Segoe UI",Verdana,sans-serif;color:#11181b}
main{display:grid;grid-template-columns:1fr 1.05fr;gap:12mm;align-items:center;width:297mm;height:209mm;padding:16mm;border:5mm solid #3aa01e;-webkit-print-color-adjust:exact;print-color-adjust:exact}
h1{margin:0 0 7mm;font-size:17mm;line-height:1.08;overflow-wrap:anywhere}
h1.lang{font-size:12.5mm}
p{margin:0 0 6mm;font-size:6.8mm;line-height:1.35}
.team{font-size:5.6mm;font-weight:700}
.team span{display:inline-block;margin:0 2mm 2mm 0;padding:.8mm 4.5mm;border-radius:9mm;border:.9mm solid var(--f);background:var(--h)}
img{width:100%;border:1.1mm solid #11181b;border-radius:5mm}
`;
  const schildDruck = d => {
    const a = MAPPE.auftrag();
    const titel = MAPPE.titel();
    const bild = d.bilder.produkt[0] || (a && new URL(a.bild, location.href).href);
    return neuerTab(
      seite(
        MAPPE.esc(titel),
        SCHILD,
        `<main><div><h1${titel.length > 16 ? ' class="lang"' : ""}>${e(titel)}</h1><p>${e(d.ziel || d.warum)}</p><p class="team">${MAPPE.leute()
          .map(p => `<span style="--f:${MAPPE.farbe(p.id)};--h:${MAPPE.hell(p.id)}">${e(p.n)}</span>`)
          .join("")}</p></div>${bild ? `<img src="${bild}" alt="">` : "<div></div>"}</main>`,
        JETZT,
      ),
    );
  };

  return { datei, drucken, schild: schildDruck, inhalt };
})();
