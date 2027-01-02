/* Zahlen schreiben, lesen und in Worte fassen, dazu Zufallszahlen für die Übungen in Mathematik.

   MZ.de(47380)      "47 380" mit festem Leerzeichen, damit nichts umbricht. Vierstellige Zahlen bleiben zusammen,
                     wie im Schulbuch.
   MZ.lies("47 380") 47380. Leerzeichen und Tausenderpunkte sind erlaubt. NaN, wenn es keine Zahl ist.
   MZ.wort(47380)    "siebenundvierzigtausenddreihundertachtzig", bis zu den Billionen
   MZ.fest("12 + 9") hält im Text zusammen, was zusammengehört: kurze Rechnungen und Terme, große Zahlen, 100 € und 3-mal.
                     MZ.fest(text, 20) lässt auch längere Rechnungen in einer Zeile
   MZ.gleich([...])  verbindet die Schritte einer Rechnung mit =. Umgebrochen wird nur vor einem Gleichheitszeichen
   MZ.eine(e)        für ein Kästchen mit einer einzigen Ziffer: die zuletzt getippte
   MZ.figur("deka")  Bild der Figur neben einer Aufgabe. Ein Lernbereich kann eigene haben: MZ.figur.tausch["8-ii-dv8"] = { deka: "Pfad" }
   MZ.rahmen(el)     Lage auf dem Bildschirm, { left, top, width, height } passend zu e.clientX. Immer statt
                     getBoundingClientRect nehmen, denn folien.js verkleinert volle Seiten
   MZ.STELLEN        alle Stellen von den Einern bis zu den Billionen: [Abkürzung, Name, „auf Tausender“] */
const MZ = (() => {
  const z = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
  const aus = L => L[z(0, L.length - 1)];

  const misch = L => {
    L = [...L];
    for (let i = L.length - 1; i > 0; i--) {
      const j = z(0, i);
      [L[i], L[j]] = [L[j], L[i]];
    }
    return L;
  };

  // Neu ziehen, bis es passt
  const bis = (f, ok) => {
    let x = f();
    for (let n = 0; !ok(x) && n < 2000; n++) x = f();
    return x;
  };

  const de = n => {
    const s = String(Math.abs(n));
    return (n < 0 ? "−" : "") + (s.length < 5 ? s : s.replace(/\B(?=(\d{3})+$)/g, "\u00a0"));
  };

  const lies = s => {
    s = String(s).trim();
    if (/^\d{1,3}(\.\d{3})+$/.test(s)) s = s.replace(/\./g, "");
    s = s.replace(/[\s\u00a0\u202f\u2009]/g, "");
    return /^\d+$/.test(s) ? +s : NaN;
  };

  const EINER =
    " ein zwei drei vier fünf sechs sieben acht neun zehn elf zwölf dreizehn vierzehn fünfzehn sechzehn siebzehn achtzehn neunzehn".split(
      " ",
    );
  const ZEHNER = "  zwanzig dreißig vierzig fünfzig sechzig siebzig achtzig neunzig".split(" ");

  // 1 bis 999. Ganz am Ende heißt es „eins“, davor „ein“
  const dreier = (n, ende) => {
    const h = Math.floor(n / 100);
    const r = n % 100;
    const vorn = h ? EINER[h] + "hundert" : "";
    if (r < 20) return vorn + (r == 1 && ende ? "eins" : EINER[r]);
    return vorn + (r % 10 ? EINER[r % 10] + "und" : "") + ZEHNER[Math.floor(r / 10)];
  };

  function wort(n) {
    if (!n) return "null";
    const T = [];
    [
      [1e12, "Billion", "Billionen"],
      [1e9, "Milliarde", "Milliarden"],
      [1e6, "Million", "Millionen"],
    ].forEach(([w, eine, viele]) => {
      const k = Math.floor(n / w) % 1000;
      if (k) T.push(k == 1 ? "eine " + eine : dreier(k) + " " + viele);
    });
    const t = Math.floor(n / 1000) % 1000;
    const r = n % 1000;
    const s = (t ? dreier(t) + "tausend" : "") + (r ? dreier(r, true) : "");
    if (s) T.push(s);
    return T.join(" ");
  }

  const STELLEN = [
    ["E", "Einer"],
    ["Z", "Zehner"],
    ["H", "Hunderter"],
    ["T", "Tausender"],
    ["ZT", "Zehntausender"],
    ["HT", "Hunderttausender"],
    ["Mio", "Millionen"],
    ["ZMio", "Zehnmillionen"],
    ["HMio", "Hundertmillionen"],
    ["Mrd", "Milliarden"],
    ["ZMrd", "Zehnmilliarden"],
    ["HMrd", "Hundertmilliarden"],
    ["Bio", "Billionen"],
  ];

  // Was beim Umbrechen zusammenbleibt: große Zahlen wie 15 000, Zahl und Einheit wie 100 €, 3-mal, ggT(12; 18), das Gleichheitszeichen
  // mit der Zahl dahinter, Maße wie c = 5 cm und kurze Rechnungen wie 4 · 17 · 25, auch mit Hochzahlen. Längere Rechnungen dürfen umbrechen.
  // In der Frage ist mehr Platz: bis = 20. Solange gesucht wird, stehen \ue000 und \ue001 für <sup> und </sup>.
  const ZAHL = "[([]*\\d[\\d\u00a0]*(?:\ue000\\d+\ue001|[)\\]])*";
  const RECHNUNG = new RegExp(`${ZAHL}(?: [+−·:] ${ZAHL})+`, "g");
  // Terme mit Variablen: x² + 6x + 9, (x + 4)(x + 6), a · b + a · c
  const GLIED =
    "(?:\\d[\\d\u00a0]*(?:,\\d+)?[a-zα-ω]{0,2}|[a-zα-ω]{1,2})(?:[¹²³⁴-⁹]|\ue000\\d+\ue001|[)\\]}])*";
  const TEIL = `[([{]*${GLIED}(?:[([{]+${GLIED})*`;
  const TERME = new RegExp(`(^|[^\\wäöüßÄÖÜ,])(−?${TEIL}(?: [+−·:] ${TEIL})+)(?![\\wäöüß])`, "g");
  const fest = (t, bis = 12) =>
    String(t)
      .replace(/<sup>(\d+)<\/sup>/g, "\ue000$1\ue001")
      .replace(/<[^>]*>|[^<]+/g, x =>
        x[0] == "<"
          ? x
          : x
              .replace(/(\d) (?=\d{3}(?!\d))/g, "$1\u00a0")
              .replace(RECHNUNG, r =>
                r.replace(/[\ue000\ue001]/g, "").length <= bis ? r.replace(/ /g, "\u00a0") : r,
              )
              .replace(
                TERME,
                (_, vor, r) =>
                  vor +
                  (/[a-zα-ω]/.test(r) && r.replace(/[\ue000\ue001]/g, "").length <= bis + 4
                    ? r.replace(/ /g, "\u00a0")
                    : r),
              )
              .replace(/([\d\ue001]) (?=(?:€|km|cm|dm|mm|m|kg|g|l|Uhr)(?![\wäöü]))/g, "$1\u00a0")
              .replace(
                /(^|[\s(„])([a-zα-ω]|∢[A-Z]{3}) = (?=[\d−?]|[a-zα-ω](?![\wäöüα-ω]))/g,
                "$1$2\u00a0=\u00a0",
              ) // c = 5, a = b
              .replace(/ ∥ /g, "\u00a0∥\u00a0")
              .replace(/= (?=[\d([?−]|[a-zα-ω]{1,2}(?![a-zäöüß]))/g, "=\u00a0")
              .replace(/(?:ggT|kgV)\([\d; ]+\)/g, t => t.replace(/ /g, "\u00a0"))
              .replace(/\d+-mal/g, '<span class="ma-fest">$&</span>'),
      )
      .replace(/\ue000(\d+)\ue001/g, "<sup>$1</sup>");

  const gleich = L => L.map((t, i) => `<span class="ma-fest">${i ? "= " : ""}${t}</span>`).join(" ");

  // Kästchen für eine einzige Ziffer: Steht schon eine da, gewinnt die neue, egal auf welcher Seite der Cursor steht.
  // e ist das Ereignis input, heraus kommt die Ziffer oder ein leerer Text
  const eine = e => {
    const da = e.target.value.replace(/\D/g, "");
    const neu = String(e.data || "").replace(/\D/g, "");
    return da && (neu || da).slice(-1);
  };

  const ziffer = (n, s) => Math.floor(n / 10 ** s) % 10; // s = 0 sind die Einer
  const quer = n => [...String(n)].reduce((s, c) => s + +c, 0);
  const runde = (n, s) => Math.floor((n + 10 ** s / 2) / 10 ** s) * 10 ** s; // s = 2 heißt auf Hunderter

  // Die Crew aus Klasse 5. Andere Klassen tauschen sie aus
  const figur = n => {
    const ort = location.hash.slice(1);
    const T = figur.tausch[Object.keys(figur.tausch).find(k => ort.startsWith(k))];
    return T?.[n] || `bilder/mathe/figuren/${n}.svg`;
  };
  figur.tausch = {};

  // In älteren Safari-Versionen sind die Werte von getBoundingClientRect durch den zoom aller Elemente darüber geteilt, die
  // Koordinaten von Finger und Maus aber nicht. Ein Kästchen mit halbem zoom zeigt, wie dieser Browser rechnet.
  let alt = null;
  const rahmen = el => {
    if (alt == null) {
      const d = document.createElement("div");
      d.style.cssText = "position:absolute;width:100px;zoom:.5";
      document.body.append(d);
      alt = d.getBoundingClientRect().width > 75;
      d.remove();
    }
    const r = el.getBoundingClientRect();
    let k = 1;
    if (alt) for (let e = el; e; e = e.parentElement) k *= +getComputedStyle(e).zoom || 1;
    return { left: r.left * k, top: r.top * k, width: r.width * k, height: r.height * k };
  };

  return {
    rahmen,
    figur,
    z,
    aus,
    misch,
    bis,
    de,
    lies,
    wort,
    STELLEN,
    fest,
    gleich,
    eine,
    ziffer,
    quer,
    runde,
  };
})();

if (typeof module != "undefined") module.exports = MZ;
