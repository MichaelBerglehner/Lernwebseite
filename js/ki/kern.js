/* KI-Labor, Teil 1: kleine Helfer für alle acht Programme in diesem Ordner. Nichts davon braucht eine Seite, deshalb kann
   tests/ki.js alles ohne Browser nachrechnen.

   Jedes Programm besteht aus zwei Teilen: der Logik, zum Beispiel KI.Schach, und der Oberfläche KI.PROGRAMME.schach:
     name       Überschrift auf der freien Seite
     bau(raum, d, W)   zeichnet das Programm in das Element raum. d sind die daten aus dem Schritt, W ist das Labor (labor.js):
                  W.pruefe()        Aufträge prüfen, nach jeder Änderung aufrufen
                  W.melde(t, art)   Satz unten im Programm, art: "ja", "nein" oder leer
                  W.warte(ms, f)    f() nach einer Pause, aber nur, solange das Programm offen ist
                  W.takt(f)         f(t) in jedem Bild, bis f false zurückgibt oder die Seite gewechselt wird
                Zurück kommt ein Objekt w mit dem Zustand. Die Aufträge fragen ihn ab: { t: "…", wenn: w => w.siege > 0 }
                  w.stand(), w.setze(s)   zum Merken und Wiederherstellen (muss nicht sein) */
const KI = {
  PROGRAMME: {},

  esc: t => String(t).replace(/[&<>"']/g, c => "&#" + c.charCodeAt(0) + ";"),
  kopie: x => JSON.parse(JSON.stringify(x)),
  zahl: (x, n = 0) => (+x).toLocaleString("de-DE", { maximumFractionDigits: n }),
  prozent: x => Math.round(x * 100) + "\u00a0%",
  summe: a => a.reduce((s, x) => s + x, 0),
  klemme: (x, von, bis) => Math.max(von, Math.min(bis, x)),

  // Zufall mit Startzahl: Dieselbe Zahl ergibt immer dieselbe Folge. Ohne Startzahl ist es jedes Mal anders
  wuerfel(saat) {
    if (saat == null) return Math.random;
    let a = saat >>> 0;
    return () => {
      a = (a + 0x6d2b79f5) | 0;
      let t = Math.imul(a ^ (a >>> 15), 1 | a);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  },
  glocke: z => Math.sqrt(-2 * Math.log(1 - z())) * Math.cos(2 * Math.PI * z()),
  waehle: (a, z = Math.random) => a[Math.floor(z() * a.length)],
  misch(a, z = Math.random) {
    a = [...a];
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(z() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  },

  ruhig: () => typeof matchMedia != "undefined" && matchMedia("(prefers-reduced-motion: reduce)").matches,

  /* Kurve als SVG: { reihen: [{ werte: [0…1], farbe, name, breite }], x: "Partien", von: "0 %", bis: "100 %" }.
     Eine Reihe füllt die ganze Breite, egal wie viele Werte sie hat, oder den Anteil breite: 0.5 */
  kurve({ reihen, x = "", bis = "100 %", von = "0 %", marken = [] }) {
    const B = 300,
      H = 120;
    const ort = (w, i, n, breite = 1) =>
      `${((n > 1 ? i / (n - 1) : 0) * B * breite).toFixed(1)} ${(H - w * H).toFixed(1)}`;
    return `<figure class="ki-kurve${reihen.length > 1 ? " mehr" : ""}"><svg viewBox="-6 -8 312 136" preserveAspectRatio="none" aria-hidden="true"><path class="raster" d="M0 0H300M0 60H300M0 120H300M0 0V120"/>${marken
      .map(m => `<path class="marke" d="M${(m * B).toFixed(1)} 0V120"/>`)
      .join("")}${reihen
      .map(r =>
        r.werte.length
          ? `<path style="stroke:${r.farbe}" d="M${r.werte.map((w, i) => ort(KI.klemme(w, 0, 1), i, r.werte.length, r.breite)).join("L")}"/>`
          : "",
      )
      .join(
        "",
      )}</svg><figcaption><span>${bis}</span><span>${von}</span><em>${x}</em>${reihen.length > 1 ? `<b>${reihen.map(r => `<small><i style="--f:${r.farbe}"></i>${r.name}</small>`).join("")}</b>` : ""}</figcaption></figure>`;
  },
};
