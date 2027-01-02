/* Macht aus der Filmmappe (Modul 2.8.3) eine fertige Seite: zum Abgeben, Lesen und Drucken.

   FILMDRUCK.datei(d)     HTML-Datei. Sie braucht kein Internet und kein Programm, nur einen Browser. Ganz unten stecken
                          die Daten, damit man die Mappe auf der Lernwebseite wieder öffnen kann.
   FILMDRUCK.drucken(d)   dieselbe Seite in einem neuen Tab, das Druckfenster geht von selbst auf */
const FILMDRUCK = (() => {
  const M = FILMMAPPE;
  const e = t => M.esc(t).replace(/\n/g, "<br>");
  const voll = t => String(t || "").trim();
  const STIL = `
*{box-sizing:border-box}
body{margin:0;background:#e9edef;color:#11181b;font:500 16px/1.5 Poppins,"Segoe UI",Verdana,sans-serif}
main{max-width:960px;margin:0 auto;background:#fff;padding:0 44px 40px}
header{margin:0 -44px 26px;padding:28px 44px 24px;background:#11181b;color:#fff}
header::before{content:"";display:block;height:20px;margin:-10px 0 18px;background:repeating-linear-gradient(115deg,#fff 0 34px,#11181b 34px 68px)}
h1{margin:0;font-size:38px;line-height:1.15}
header p{margin:6px 0 0;font-size:18px}
h2{margin:36px 0 12px;padding-bottom:5px;border-bottom:3px solid #11181b;font-size:24px;line-height:1.2}
h3{margin:20px 0 8px;font-size:17px}
p{margin:0 0 10px}
small{color:#59656b}
table{width:100%;border-collapse:collapse;margin:8px 0 14px;font-size:15px}
th,td{padding:6px 9px;border:1.5px solid #b9c3c8;text-align:left;vertical-align:top}
thead th{background:#cfe8f4}
.kasten{padding:12px 16px;border:2px solid #11181b;border-radius:10px;background:#fff6cf}
.buch{max-width:640px;margin:0 auto 20px}
.buch .s{margin:16px 0;text-align:center}
.buch .s b{display:block}
.buch .s span{display:inline-block;max-width:420px}
.buch .g{font-style:italic}
.board{display:grid;grid-template-columns:repeat(3,1fr);gap:16px}
.board figure{margin:0;break-inside:avoid}
.board img,.board i{display:block;width:100%;aspect-ratio:16/9;border:2px solid #11181b;background:#fff}
.board figcaption{padding-top:5px;font-size:14px;line-height:1.4}
.ja{color:#1f6b0f;font-weight:700}.nein{color:#a3180f;font-weight:700}
footer{margin-top:40px;padding-top:12px;border-top:1.5px solid #b9c3c8;color:#59656b;font-size:13px}
@media(max-width:640px){main{padding:0 18px 24px}header{margin:0 -18px 20px;padding:22px 18px}h1{font-size:28px}.board{grid-template-columns:1fr 1fr}}
@media print{@page{margin:15mm 13mm}body{background:#fff;font-size:11pt}main{max-width:none;padding:0}header{margin:0 0 18px;padding:16px 20px}header,header::before,thead th,.kasten{-webkit-print-color-adjust:exact;print-color-adjust:exact}h2,h3{break-after:avoid}table,tr,figure,.s{break-inside:avoid}}
`;
  const tabelle = (kopf, Z) =>
    Z.length
      ? `<table><thead><tr>${kopf.map(k => `<th>${k}</th>`).join("")}</tr></thead><tbody>${Z.map(z => `<tr>${z.map(c => `<td>${c}</td>`).join("")}</tr>`).join("")}</tbody></table>`
      : "<p><small>nichts eingetragen</small></p>";
  const absatz = (t, x) => (voll(x) ? `<p><b>${t}:</b> ${e(x)}</p>` : "");
  const teil = (t, i) => `<section><h2>${t}</h2>${i}</section>`;

  function inhalt(d) {
    const B = FILMBLAETTER;
    const L = B.lage(d);
    const offen = B.REIHE.filter(k => !L[k][0]);
    const n = B.REIHE.length;
    const team = M.leute(d).length > 1;
    const regieBei = i => d.bilder.flatMap((b, j) => (M.regie(b, d) && b.wer == i ? [j + 1] : [])).join(", ");
    const szene = (s, i) =>
      `<div class="buch"><h3>${i + 1}. ${e(M.ortvon(s)).toUpperCase()}</h3>${s.zeilen
        .filter(z => voll(z.t))
        .map(z =>
          z.k == "t"
            ? `<p class="s"><b>${e(z.wer).toUpperCase() || "?"}</b><span>${e(z.t)}</span></p>`
            : `<p class="${z.k}">${z.k == "g" ? "Ton: " : ""}${e(z.t)}</p>`,
        )
        .join("")}</div>`;
    const bilder = d.bilder.filter(b => b.bild || voll(b.was));
    return `<header><h1>${e(M.titel(d))}</h1><p>${[d.art && M.ARTEN[d.art][0], M.leute(d).join(", "), d.klasse && `Klasse ${d.klasse}`].filter(Boolean).map(e).join(", ")}</p></header>
<p class="kasten">${offen.length ? `<b>${n - offen.length} von ${n} Blättern sind vollständig.</b> Offen: ${offen.map(x => B[x].n).join(", ")}` : `<b>Alle ${n} Blätter sind vollständig.</b>`}</p>
${teil(
  "Idee",
  `${absatz("Darum geht es", d.thema)}${absatz("Das soll hängen bleiben", d.botschaft)}${absatz("Publikum", d.publikum)}<p><b>Geplante Länge:</b> ${M.uhr(d.laenge)} Minuten</p>${
    d.team.some((n, i) => voll(n) && M.rolle(i, d))
      ? `<p><b>Schwerpunkte:</b> ${d.team
          .map((n, i) => (voll(n) ? `${e(n)} (${M.rolle(i, d) || "offen"})` : ""))
          .filter(Boolean)
          .join(", ")}</p>`
      : ""
  }`,
)}
${teil("Drehbuch", d.szenen.some(s => s.zeilen.some(z => voll(z.t))) ? `${d.szenen.map(szene).join("")}<p><small>Geschätzte Länge: ${M.uhr(M.buchdauer(d))} Minuten</small></p>` : "<p><small>nichts eingetragen</small></p>")}
${teil(
  "Storyboard",
  bilder.length
    ? `<div class="board">${bilder
        .map(
          b =>
            `<figure>${b.bild ? `<img src="${b.bild}" alt="Bild ${d.bilder.indexOf(b) + 1}">` : "<i></i>"}<figcaption><b>${d.bilder.indexOf(b) + 1}. ${M.GROESSEN[b.g] || ""}</b>, ${M.BLICKE[b.p]}, Kamera ${M.WEGE[b.b]}, ${b.s} s${M.regie(b, d) ? `, <b>Regie: ${e(M.regie(b, d))}</b>` : ""}<br>${e(b.was)}${voll(b.ton) ? `<br><i style="all:unset;font-style:italic">Ton: ${e(b.ton)}</i>` : ""}</figcaption></figure>`,
        )
        .join("")}</div><p><small>Zusammen ${M.uhr(M.boarddauer(d))} Minuten</small></p>`
    : "<p><small>nichts eingetragen</small></p>",
)}
${teil(
  "Drehplan",
  `${tabelle(
    ["Drehtag", "Wann", "Wo"],
    d.tage.map((t, i) => [`${i + 1}.`, e(t.wann), e(t.wo)]).filter(z => z[1] || z[2]),
  )}${B.plan
    .nachOrt(d)
    .map(
      g =>
        `<h3>${e(g.ort)}</h3>${tabelle(
          ["Bild", "Einstellung", "Das passiert", ...(team ? ["Regie"] : []), "Takes", "im Kasten"],
          g.L.map(([b, i]) => [
            i + 1,
            M.GROESSEN[b.g] || "",
            e(b.was),
            ...(team ? [e(M.regie(b, d))] : []),
            b.takes || "",
            b.ok ? '<span class="ja">✓</span>' : "",
          ]),
        )}`,
    )
    .join("")}${
    d.dinge.some(z => voll(z.t))
      ? tabelle(
          ["Das muss mit", "Wer bringt es?"],
          d.dinge.filter(z => voll(z.t)).map(z => [e(z.t), e(z.wer)]),
        )
      : ""
  }`,
)}
${teil(
  "Rechte",
  `${
    d.niemand
      ? "<p>Im Film ist kein Mensch zu erkennen oder zu hören.</p>"
      : tabelle(
          ["Person", "So kommt sie vor", "Einwilligung"],
          d.personen
            .filter(p => voll(p.n))
            .map(p => [
              e(p.n),
              M.WIE[p.wie],
              p.wie == "versteckt"
                ? "nicht nötig"
                : p.ok
                  ? '<span class="ja">liegt vor</span>'
                  : '<span class="nein">fehlt</span>',
            ]),
        )
  }<p>Erlaubnis für den Drehort: ${d.ortok ? '<span class="ja">ja</span>' : '<span class="nein">noch offen</span>'}</p>${
    d.selbst
      ? "<p>Alles im Film ist vom Team selbst.</p>"
      : tabelle(
          ["Material", "Titel", "Von wem", "Erlaubt, weil"],
          d.material
            .filter(m => voll(m.t))
            .map(m => [m.art, e(m.t), e(m.von), M.LIZENZEN[m.liz]?.[0] || '<span class="nein">?</span>']),
        )
  }<p><b>Mit KI erzeugt:</b> ${d.ki == "ja" ? e(d.kiwas) : d.ki || "keine Angabe"}</p><h3>Abspann</h3><p>${M.abspann(d).map(e).join("<br>")}</p>`,
)}
${d.film ? teil("Film-Check", `<p>${e(d.film.name)}: ${M.uhr(d.film.dauer)} Minuten, ${d.film.b} × ${d.film.h} Pixel, ${FILM.megabyte(d.film.groesse)}, ${d.film.gut} von ${d.film.von} Haken</p>`) : ""}
${teil(
  "Testpublikum",
  `${tabelle(
    ["Wer", "Das war gut", "Das war unklar"],
    d.test.filter(z => voll(z.gut) || voll(z.wunsch)).map(z => [e(z.wer), e(z.gut), e(z.wunsch)]),
  )}${absatz("Das haben wir geändert", d.aendern)}`,
)}
${teil(
  "Rückblick",
  `${tabelle(
    ["Wer", "Schwerpunkt", ...(team ? ["Regie bei Bild"] : []), "Aufgaben"],
    d.team
      .map((n, i) => [e(n), M.rolle(i, d), ...(team ? [regieBei(i)] : []), e(d.wer[i])])
      .filter(z => voll(z[0])),
  )}${absatz("Darauf sind wir stolz", d.stolz)}${absatz("Das war schwer", d.schwer)}${absatz("Beim nächsten Film", d.naechstes)}`,
)}`;
  }
  const seite = (d, extra = "") => `<!doctype html>
<html lang="de">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Filmmappe ${M.esc(M.titel(d))}</title>
<style>${STIL}</style>
</head>
<body>
<main>
${inhalt(d)}
<footer>Filmmappe aus Modul 2.8.3, www.herrberglehner.de. Zum Weiterarbeiten dort „Filmmappe öffnen“ wählen.</footer>
</main>
${extra}
</body>
</html>
`;
  return {
    datei: d =>
      seite(
        d,
        `<script type="application/json" id="filmmappe">${JSON.stringify(d).replace(/</g, "\\u003c")}</script>`,
      ),
    drucken(d) {
      const f = window.open("", "_blank");
      if (!f)
        return alert("Der Browser hat das neue Fenster gesperrt. Speichert die Mappe und druckt die Datei.");
      f.document.write(seite(d));
      f.document.close();
      f.onafterprint = () => f.close();
      // Erst drucken, wenn alle Bilder da sind
      setTimeout(() => f.print(), 400);
    },
  };
})();
