/* Seiten der Zeichenblätter für Modul 2.4.1 als HTML. Gedruckt werden sie von zeichenblaetter-2-4-1.py.

   Aufruf (macht das Python-Programm): node erzeuger/zeichenblaetter-2-4-1.js
   Ausgabe: { blaetter: { "01": "<section>…", … }, loesungen: "<section>…" }

   Alle Maße sind Millimeter, der Ursprung einer Seite ist links oben. Die Körper kommen aus den TEILEN in
   inhalte/informatik/modul-2-4-1.js. Eine Lösung liegt genau auf derselben Stelle wie die Aufgabe: Legt man beide Blätter
   aufeinander und hält sie gegen das Licht, sieht man jeden Fehler. */
const fs = require("fs");
const path = require("path");
const SEITE = path.join(__dirname, "..") + "/";
const K = require(SEITE + "js/zeichnen/koerper.js");
const B = require(SEITE + "js/zeichnen/blatt.js");
const THEMEN = { i241: {} };
new Function("THEMEN", fs.readFileSync(SEITE + "inhalte/informatik/modul-2-4-1.js", "utf8"))(THEMEN);
const { teile: T, kapitel } = THEMEN.i241;

const TINTE = B.TINTE;
const GRAU = "#7b8a92";
const HELL = "#b9c9d3";
const bild = n => `<img src="file://${SEITE}bilder/murmelbahn/${n}.svg" alt="">`;
const figur = n => `file://${SEITE}bilder/figuren/${n}.svg`;

// Zeichnung mit dem Ursprung bei (x, y) auf dem Blatt, y zeigt darin nach oben
const an = (x, y, f) => {
  const Z = B.zeichnung();
  f(Z);
  return `<g transform="translate(${x} ${y})">${Z.inhalt()}</g>`;
};
const startpunkt = (x, y, t = "S", seite = -1) =>
  an(x, y, Z => {
    Z.linie(-2.4, 0, 2.4, 0, "duenn").linie(0, -2.4, 0, 2.4, "duenn");
    Z.kreis(0, 0, 0.8, { fuell: TINTE });
    Z.text(seite * 4.4, -4.6, t, { gross: 4.6, fett: true });
  });
const zug = (Z, P, art, o) => P.slice(1).forEach((p, i) => Z.linie(...P[i], ...p, art, o));
const kasten = (x, y, b, h, o = {}) =>
  `<rect x="${x}" y="${y}" width="${b}" height="${h}" rx="${o.rund ?? 1.5}" fill="none" stroke="${o.farbe || GRAU}" stroke-width="${o.dick || 0.35}"/>`;
const schrift = (x, y, t, o = {}) =>
  `<text x="${x}" y="${y}" font-family="Pop" font-size="${o.gross || 3.6}"${o.fett ? ' font-weight="700"' : ""} text-anchor="${o.anker || "start"}" fill="${o.farbe || TINTE}">${t}</text>`;
const karo = (x, y, b, h, e = 5) => {
  let d = "";
  for (let i = 0; i <= b; i += e) d += `M${x + i} ${y}v${h}`;
  for (let i = 0; i <= h; i += e) d += `M${x} ${y + i}h${b}`;
  return `<path d="${d}" stroke="${HELL}" stroke-width=".2" fill="none"/>`;
};
// Punkte oder Linien im Dreiecksraster rund um (x, y), a = Seitenlänge, im Kasten [links, oben, rechts, unten]
const raster = (x, y, a, [l, o, r, u], linien) => {
  const c = a * Math.cos(Math.PI / 6);
  let t = "";
  if (linien) {
    const n = Math.ceil((r - l) / c);
    const id = `r${Math.round(x)}${Math.round(y)}${a}`;
    for (let i = -n; i <= n; i++) t += `M${(x + i * c).toFixed(2)} ${o}V${u}`;
    for (let i = -80; i <= 80; i++) {
      const w = n * c;
      const h = (n * a) / 2;
      const q = y + i * a;
      t += `M${(x - w).toFixed(2)} ${(q + h).toFixed(2)}L${(x + w).toFixed(2)} ${(q - h).toFixed(2)}M${(x - w).toFixed(2)} ${(q - h).toFixed(2)}L${(x + w).toFixed(2)} ${(q + h).toFixed(2)}`;
    }
    return `<clipPath id="${id}"><rect x="${l}" y="${o}" width="${r - l}" height="${u - o}"/></clipPath><path clip-path="url(#${id})" d="${t}" stroke="${HELL}" stroke-width=".2" fill="none"/>${kasten(l, o, r - l, u - o, { farbe: HELL, dick: 0.2, rund: 0 })}`;
  }
  for (let i = -60; i <= 60; i++)
    for (let j = -80; j <= 80; j++) {
      const [px, py] = [x + i * c, y - j * a - (i * a) / 2];
      if (px >= l && px <= r && py >= o && py <= u) t += `M${px.toFixed(2)} ${py.toFixed(2)}h0`;
    }
  return `<path d="${t}" stroke="#6c7f8a" stroke-width=".65" stroke-linecap="round" fill="none"/>`;
};
const waagrechte = (x, y, l, r) => `<path d="M${x - l} ${y}H${x + r}" stroke="${GRAU}" stroke-width=".25"/>`;

/* ---------- Das Blatt: Rahmen, Schriftfeld, Kontrollstrich ---------- */
const UNTEN = 262; // hier beginnt das Schriftfeld. An dieser Linie wird die Zeichenschiene ausgerichtet.
const blaetter = {};
const loesungen = [];
function blatt(nr, o) {
  const k = kapitel[nr - 1];
  const datei = String(nr).padStart(2, "0");
  o.seiten.forEach((s, i) => {
    const feld = (x, y, b, h, t, w = "") =>
      `<rect x="${x}" y="${y}" width="${b}" height="${h}" fill="none" stroke="${TINTE}" stroke-width=".35"/>${schrift(x + 1.4, y + 3.2, t, { gross: 2.5, farbe: "#4f5c63" })}${w ? schrift(x + 2.6, y + 8.6, w, { gross: 4.2, fett: true }) : ""}`;
    const rahmen = l =>
      `<path d="M12 ${UNTEN}V10H200V${UNTEN}" fill="none" stroke="${TINTE}" stroke-width=".5"/>` +
      feld(12, UNTEN, 74, 11, "Gezeichnet von", l ? "Lösung" : "") +
      feld(86, UNTEN, 22, 11, "Klasse") +
      feld(108, UNTEN, 32, 11, "Datum") +
      feld(12, UNTEN + 11, 74, 11, "Benennung", s.name) +
      feld(86, UNTEN + 11, 22, 11, "Maßstab", s.massstab || "1 : 1") +
      feld(108, UNTEN + 11, 32, 11, "Geprüft von") +
      `<rect x="140" y="${UNTEN}" width="60" height="22" fill="none" stroke="${TINTE}" stroke-width=".35"/>` +
      schrift(142.6, UNTEN + 6.6, "Baubüro Burgi", { gross: 4.2, fett: true }) +
      schrift(142.6, UNTEN + 11.4, "Museumsinsel, München", { gross: 2.9 }) +
      schrift(
        142.6,
        UNTEN + 18.6,
        `Blatt ${nr}${o.seiten.length > 1 ? `, Seite ${i + 1} von ${o.seiten.length}` : ""}`,
        { gross: 3.3, fett: true },
      ) +
      `<image href="${figur("burgi")}" x="177" y="${UNTEN + 1}" width="22" height="19.700"/>` +
      `<path d="M12 ${UNTEN}H200" stroke="${TINTE}" stroke-width=".7"/>` +
      an(12, 289.4, Z => {
        Z.linie(0, -2, 0, 2, "duenn").linie(100, -2, 100, 2, "duenn").linie(0, 0, 100, 0, "duenn");
        Z.spitze(0, 0, [-1, 0]).spitze(100, 0, [1, 0]);
        Z.text(50, 1, "100", { gross: 3.4 });
      }) +
      schrift(116, 288, "Nachmessen: Dieser Strich ist genau 100 mm lang.", {
        gross: 2.7,
        farbe: "#4f5c63",
      }) +
      schrift(116, 291.6, "Sonst wurde das Blatt verkleinert gedruckt.", { gross: 2.7, farbe: "#4f5c63" });
    const seite = l =>
      `<section><svg viewBox="0 0 210 297">${rahmen(l)}${s.svg || ""}${l ? s.loesung : ""}</svg><div class="kopf"><p>Modul 2.4.1, Kapitel ${nr}</p><h1>${k.titel}</h1></div>${s.html || ""}</section>`;
    blaetter[datei] = (blaetter[datei] || "") + seite(false);
    if (s.loesung) loesungen.push(seite(true));
  });
}
// Aufgabe mit Nummer, Titel und Text. x, y, b in mm, bild rechts daneben
const aufgabe = (n, titel, text, { x = 16, y = 26, b = 178, extra = "" } = {}) =>
  `<div class="auf" style="left:${x}mm;top:${y}mm;width:${b}mm"><h2>${n ? `<b>${n}</b>` : ""}${titel}</h2>${text}${extra}</div>`;
// Bild neben der Aufgabe. Unter Bildern mit Maßen steht, dass man sie nicht nachmessen soll.
const dazu = (n, x, y, b, h) =>
  `<div class="bild" style="left:${x}mm;top:${y}mm;width:${b}mm;height:${h}mm">${bild(n)}</div>${/^(aufgabe|wegweiser|zaun)/.test(n) ? `<p class="masse" style="left:${x}mm;top:${y + h + 0.6}mm;width:${b}mm">Das Bild ist verkleinert. Es gelten die Zahlen.</p>` : ""}`;

// Kontrollmaß aus der Webseite für die Lösung: gestrichelte Linie von A nach B, die Länge steht links unten
const kontrolle = (nr, x, y) => {
  const d = kapitel[nr - 1].schritte.find(s => s.name == "kontrollmass").daten;
  const L = d.tafel && B.lage(d.k);
  const ort = p => {
    if (d.flach) return p;
    if (!L) return K.papier(K.BLICK[d.blick], p);
    const [a, b] = K.papier(K.BLICK[p[0]], p[1]);
    return [a + L[p[0]][0], b + L[p[0]][1]];
  };
  const [a, b] = [ort(d.a), ort(d.b)];
  const l = Math.hypot(a[0] - b[0], a[1] - b[1]);
  const v = [(b[0] - a[0]) / l, (b[1] - a[1]) / l];
  return (
    an(x, y, Z => {
      Z.linie(...a, ...b, "strich", { farbe: B.SEITE.ds.farbe });
      [
        [a, "A", [-4, 0.6]],
        [b, "B", [v[0] * 3.6, v[1] * 3.6 - 1.4]],
      ].forEach(([p, t, s]) => {
        Z.kreis(...p, 0.9, { fuell: B.SEITE.ds.farbe, farbe: "#fff", breite: 0.2 });
        Z.text(p[0] + s[0], p[1] + s[1], t, { gross: 4, fett: true, farbe: B.SEITE.ds.farbe });
      });
    }) +
    schrift(16, UNTEN - 2.6, `Kontrollmaß A bis B: ${l.toFixed(1).replace(".", ",")} mm`, {
      gross: 3.8,
      fett: true,
      farbe: B.SEITE.ds.farbe,
    })
  );
};

/* ---------- 1: Ein Bild statt tausend Worte ---------- */
{
  const paar = (x1, y1, x2, y2) =>
    `<circle cx="${x1}" cy="${y1}" r="1.200" fill="${TINTE}"/><circle cx="${x2}" cy="${y2}" r="1.300" fill="#fff" stroke="${TINTE}" stroke-width=".5"/>`;
  const quadrat = (x, y, fertig) =>
    fertig
      ? kasten(x, y, 28, 28, { rund: 0, farbe: TINTE, dick: 0.3 }) +
        [
          [14, 0],
          [28, 14],
          [14, 28],
          [0, 14],
        ]
          .map(([a, b]) => `<circle cx="${x + a}" cy="${y + b}" r=".9" fill="${TINTE}"/>`)
          .join("")
      : [
          [0, 0],
          [28, 0],
          [28, 28],
          [0, 28],
        ]
          .map(([a, b]) => `<circle cx="${x + a}" cy="${y + b}" r="1" fill="${TINTE}"/>`)
          .join("");
  // Startrampe 60 × 40 wie im Bauplan, hier um 1,1 vergrößert
  const f = 1.1;
  const h = [
    [0, 0],
    [60, 0],
    [60, 40],
    [0, 40],
    [20, 40],
    [40, 40],
    [60, 10],
    [60, 20],
    [60, 30],
  ];
  blatt(1, {
    seiten: [
      {
        name: "Startrampe (Skizze)",
        massstab: "frei",
        svg:
          paar(20, 49, 190, 49) +
          paar(20, 60, 190, 60) +
          paar(20, 71, 190, 71) +
          paar(20, 80, 100, 104) +
          paar(190, 80, 110, 104) +
          [0, 1, 2, 3, 4].map(i => quadrat(17 + i * 37.5, 114, i < 2)).join("") +
          kasten(16, 176, 88, 80) +
          kasten(108, 176, 88, 80) +
          an(27, 246, Z =>
            h.forEach(([x, y]) => Z.kreis(x * f, y * f, 0.6, { fuell: GRAU, farbe: GRAU, breite: 0 })),
          ),
        html:
          aufgabe(
            1,
            "Aufwärmen",
            "<p>Verbinde immer zwei Punkte, ohne Lineal und in einem Zug. Zeichne dann in jedes Quadrat eine Murmel, die alle vier Seiten berührt. Bei den letzten drei fehlt sogar das Quadrat.</p>",
          ) +
          aufgabe(
            2,
            "Skizziere die Startrampe",
            "<p>Links helfen dir Punkte. Rechts schaffst du es ganz allein.</p>",
            { y: 156 },
          ),
      },
      {
        name: "Traumbahn (Skizze)",
        massstab: "frei",
        svg:
          kasten(16, 56, 180, 200) +
          `<path d="M24 84V66" stroke="${TINTE}" stroke-width="1" stroke-linecap="round"/><path d="M24.500 66l10 3l-10 3.500z" fill="${TINTE}"/>` +
          schrift(24, 90, "Start", { gross: 3.4, anker: "middle" }) +
          `<path d="M168 238l3 12h16l3-12" fill="none" stroke="${TINTE}" stroke-width="1" stroke-linejoin="round" stroke-linecap="round"/>` +
          schrift(179, 235, "Ziel", { gross: 3.4, anker: "middle" }),
        html: aufgabe(
          3,
          "Deine Traumbahn",
          "<p>Entwirf eine eigene Murmelbahn mit mindestens fünf verschiedenen Teilen. Schreib zu jedem Teil ein Stichwort dazu, zum Beispiel „Tunnel“ oder „Treppe“.</p>",
        ),
      },
    ],
  });
}

/* ---------- 2: Am Zeichenbrett ---------- */
{
  const F = [
    [16, 54, "waagrecht, breit", (x, y) => [[x + 8, y + 9, x + 48, y + 9, "voll"]], i => [0, 5 * i]],
    [78, 54, "senkrecht, breit", (x, y) => [[x + 14, y + 6, x + 14, y + 36, "voll"]], i => [5 * i, 0]],
    [140, 54, "schräg, 45°, schmal", (x, y) => [[x + 5, y + 36, x + 23, y + 18, "duenn"]], i => [5 * i, 0]],
    [16, 104, "waagrecht, gestrichelt", (x, y) => [[x + 8, y + 9, x + 48, y + 9, "strich"]], i => [0, 5 * i]],
    [
      78,
      104,
      "waagrecht, Strich und Punkt",
      (x, y) => [[x + 8, y + 9, x + 48, y + 9, "punkt"]],
      i => [0, 5 * i],
    ],
  ];
  const linie = l => an(0, 0, Z => Z.linie(l[0], -l[1], l[2], -l[3], l[4]));
  const [sx, sy] = [56, 238];
  const n = 10;
  // Rahmen für das Rautenmuster: Striche alle 20 mm
  const [rx, ry, rb, rh] = [36, 62, 140, 180];
  let striche = "";
  for (let i = 0; i <= rb; i += 20) striche += `M${rx + i} ${ry - 3}v3M${rx + i} ${ry + rh}v3`;
  for (let i = 0; i <= rh; i += 20) striche += `M${rx - 3} ${ry + i}h3M${rx + rb} ${ry + i}h3`;
  let rauten = "";
  for (let i = -rh; i <= rb; i += 20) {
    const [a, b] = [Math.max(0, i), Math.min(rb, i + rh)];
    if (b > a)
      rauten += `M${rx + a} ${ry + a - i}L${rx + b} ${ry + b - i}M${rx + a} ${ry + rh - a + i}L${rx + b} ${ry + rh - b + i}`;
  }
  blatt(2, {
    seiten: [
      {
        name: "Zaun",
        svg:
          F.map(
            ([x, y, t, l]) =>
              kasten(x, y, 56, 42) +
              schrift(x + 28, y + 46.4, t, { gross: 3.3, anker: "middle" }) +
              l(x, y).map(linie).join(""),
          ).join("") + startpunkt(sx, sy),
        loesung:
          F.map(([x, y, , l, v]) =>
            [1, 2, 3, 4, 5]
              .map(i =>
                l(x, y)
                  .map(([a, b, c, d, art]) =>
                    linie([a + v(i)[0], b + v(i)[1], c + v(i)[0], d + v(i)[1], art]),
                  )
                  .join(""),
              )
              .join(""),
          ).join("") +
          an(sx, sy, Z => {
            zug(
              Z,
              [
                [0, 0],
                [100, 0],
                [100, 30],
                [0, 30],
                [0, 0],
              ],
              "voll",
            );
            for (let i = 1; i < n; i++) Z.linie(i * 10, 0, i * 10, 30, "voll");
          }) +
          kontrolle(2, sx, sy),
        html:
          aufgabe(
            1,
            "Linien üben",
            "<p>Richte das Blatt an der langen Linie unten aus. Zeichne in jedes Feld <b>fünf weitere Linien</b> im Abstand von 5 mm.</p>",
          ) +
          aufgabe(
            2,
            "Ein Zaun für die Murmelbahn",
            "<p>Zeichne ab dem Startpunkt S: 100 mm breit, 30 mm hoch, alle 10 mm ein Pfosten. Zuerst alles dünn, dann breit nachziehen.</p>",
            { y: 160, b: 112 },
          ) +
          dazu("zaun", 134, 160, 62, 34),
      },
      {
        name: "Rautenmuster",
        svg:
          kasten(rx, ry, rb, rh, { rund: 0, farbe: TINTE, dick: 0.5 }) +
          `<path d="${striche}" stroke="${TINTE}" stroke-width=".35"/>`,
        loesung: `<path d="${rauten}" stroke="${TINTE}" stroke-width=".35"/>`,
        html: aufgabe(
          3,
          "Bayerische Rauten",
          "<p>Verbinde die Striche am Rand mit Linien im Winkel von 45°, einmal nach rechts und einmal nach links. Male danach jede zweite Raute blau aus.</p>",
        ),
      },
    ],
  });
}

/* ---------- 3: Flach, aber genau ---------- */
{
  const [sx, sy] = [58, 224];
  blatt(3, {
    seiten: [
      {
        name: "Wegweiser, t = 5",
        svg: startpunkt(sx, sy),
        loesung:
          an(sx, sy, Z => {
            zug(
              Z,
              [
                [65, 0],
                [90, 0],
                [90, 50],
                [65, 50],
              ],
              "hilf",
            );
            const { form, loch } = T.wegweiser;
            [form, ...loch].forEach(P => zug(Z, [...P, P[0]], "voll"));
          }) + kontrolle(3, sx, sy),
        html:
          aufgabe(
            1,
            "Zeichne den Wegweiser",
            "<p>Zeichne ihn ab dem Startpunkt S in <b>Originalgröße</b>. Alle Maße sind Millimeter.</p><ol><li>Rechteck dünn vorzeichnen</li><li>Marken bei 65 mm und in der Mitte</li><li>Spitze verbinden</li><li>Durchbruch einzeichnen</li><li>prüfen, dann breit nachziehen</li></ol>",
            { b: 74 },
          ) + dazu("wegweiser", 96, 28, 100, 86),
      },
    ],
  });
}

/* ---------- 5: Zeichnen nach Gehör ---------- */
blatt(5, {
  seiten: [
    {
      name: "Diktat",
      svg: [52, 160]
        .map(
          y =>
            karo(26, y, 160, 90) +
            schrift(26, y + 95, "Karte Nr. ____    beschrieben von ______________________", { gross: 3.4 }) +
            schrift(186, y + 95, "Ein Kästchen = 5 mm", { gross: 3, anker: "end", farbe: "#4f5c63" }),
        )
        .join(""),
      html:
        aufgabe(
          1,
          "Zeichendiktat",
          "<p>Zeichne nur, was du hörst. Frag nach, wenn du dir nicht sicher bist. Vergleicht erst am Ende mit der Karte.</p>",
        ) +
        `<p class="klein" style="left:26mm;top:46mm">1. Runde</p><p class="klein" style="left:26mm;top:154mm">2. Runde</p>`,
    },
  ],
});

/* ---------- 6: Prisma oder Pyramide? ---------- */
{
  const [a, b] = [
    [34, 232],
    [106, 232],
  ];
  const male = (k, [x, y]) => an(x, y, Z => B.male(Z, k, { blick: "kab", verdeckt: true, farbe: "ohne" }));
  blatt(6, {
    seiten: [
      {
        name: "Säule und Dach",
        svg: startpunkt(...a, "S1") + startpunkt(...b, "S2"),
        loesung: male(T.saeule, a) + male(T.dach, b) + kontrolle(6, ...b),
        html:
          aufgabe(
            1,
            "Zeichne Säule und Dach",
            "<p>Zeichne beide Teile als <b>Schrägbild</b>, die Säule ab S1, das Dach ab S2. Die Vorderseite hat die wahre Größe. Nach hinten geht es mit 45° und halb so lang. Vergiss die verdeckten Kanten nicht.</p>",
            { b: 78 },
          ) + dazu("aufgabe-6", 98, 28, 98, 66),
      },
    ],
  });
}

/* ---------- 7: Alles gleich lang ---------- */
const iso = (k, x, y, blick = "iso", huelle = true) =>
  an(x, y, Z => {
    if (huelle) {
      const q = K.BLICK[blick];
      const [[x0, x1], [y0, y1], [z0, z1]] = B.groesse(B.hol(k));
      const e = [
        [x0, y0, z0],
        [x1, y0, z0],
        [x1, y1, z0],
        [x0, y1, z0],
        [x0, y0, z1],
        [x1, y0, z1],
        [x1, y1, z1],
        [x0, y1, z1],
      ].map(p => K.papier(q, p));
      [
        [4, 5],
        [5, 6],
        [6, 7],
        [7, 4],
        [0, 4],
        [1, 5],
        [3, 7],
        [0, 1],
        [3, 0],
      ].forEach(([i, j]) => Z.linie(...e[i], ...e[j], "hilf"));
    }
    B.male(Z, k, { blick, farbe: "ohne" });
  });
{
  const [sx, sy] = [96, 232];
  const text =
    "<p>Zeichne ihn ab S in <b>Isometrie</b>: 60 mm breit (nach rechts), 40 mm tief (nach links), 30 mm hoch. Breite und Tiefe steigen mit 30° an. Verdeckte Kanten lässt du weg.</p>";
  const u = 30 * Math.cos(Math.PI / 6);
  blatt(7, {
    seiten: [
      {
        name: "Startklotz",
        svg: waagrechte(sx, sy, 60, 76) + startpunkt(sx, sy, "S", 1),
        loesung: iso(T.startklotz, sx, sy) + kontrolle(7, sx, sy),
        html:
          aufgabe(1, "Zeichne den Startklotz", text, { b: 84 }) + dazu("winkel30-rechts", 106, 28, 90, 60),
      },
      {
        name: "Startklotz",
        svg: raster(sx, sy, 10, [30, 126, 172, 238]) + startpunkt(sx, sy, "S", 1),
        html: aufgabe(
          1,
          "Zeichne den Startklotz, mit Hilfspunkten",
          `${text}<p>Von Punkt zu Punkt sind es in jeder Richtung 10 mm.</p>`,
        ),
      },
      {
        name: "Unmögliches Dreieck",
        massstab: "frei",
        svg: raster(105, 240, 10, [22, 92, 188, 254], true),
        html:
          aufgabe(
            2,
            "Das unmögliche Dreieck",
            "<p>Zeichne das Dreieck aus drei Balken nach. Beginne mit dem kleinen Dreieck in der Mitte. Eine Seite eines Dreiecks ist 10 mm lang.</p>",
            { b: 104 },
          ) + dazu("unmoeglich", 132, 24, 62, 62),
      },
    ],
  });
}

/* ---------- 8: Mit Nut und Stufe ---------- */
{
  const [sx, sy] = [96, 236];
  const text =
    "<p>Zeichne sie ab S in <b>Isometrie</b>.</p><ol><li>Quader dünn vorzeichnen</li><li>Nut und Stufe auf die Vorderseite</li><li>neue Ecken in die Tiefe führen</li><li>hinten verbinden</li><li>sichtbare Kanten breit nachziehen</li></ol>";
  blatt(8, {
    seiten: [
      {
        name: "Weiche",
        svg: waagrechte(sx, sy, 60, 76) + startpunkt(sx, sy, "S", 1),
        loesung: iso(T.weiche, sx, sy) + kontrolle(8, sx, sy),
        html: aufgabe(1, "Zeichne die Weiche", text, { b: 78 }) + dazu("aufgabe-8", 96, 26, 100, 84),
      },
      {
        name: "Weiche",
        svg: raster(sx, sy, 5, [34, 122, 172, 242]) + startpunkt(sx, sy, "S", 1),
        html:
          aufgabe(
            1,
            "Zeichne die Weiche, mit Hilfspunkten",
            text + "<p>Von Punkt zu Punkt sind es 5 mm.</p>",
            { b: 78 },
          ) + dazu("aufgabe-8", 96, 26, 100, 84),
      },
    ],
  });
}

/* ---------- 9: Sieben und zweiundvierzig ---------- */
{
  const [sx, sy] = [74, 230];
  const text = w =>
    `<p>Zeichne sie ab S in <b>Dimetrie</b>. Die Breite steigt mit 7° an und behält ihre volle Länge. Die Tiefe steigt mit 42° an und wird halbiert: Aus 50 mm werden <b>25 mm</b>.</p>${w}`;
  blatt(9, {
    seiten: [
      {
        name: "Brücke",
        svg: waagrechte(sx, sy, 40, 106) + startpunkt(sx, sy, "S", 1),
        loesung: iso(T.bruecke, sx, sy, "dim") + kontrolle(9, sx, sy),
        html:
          aufgabe(
            1,
            "Zeichne die Brücke",
            text("<p>Das Bild rechts ist eine Isometrie. Übernimm daraus nur die Maße.</p>"),
            { b: 78 },
          ) + dazu("aufgabe-9", 96, 26, 100, 82),
      },
      {
        name: "Weiche",
        svg: waagrechte(sx, sy, 40, 106) + startpunkt(sx, sy, "S", 1),
        loesung: iso(T.weiche, sx, sy, "dim"),
        html:
          aufgabe(2, "Noch ein Plakat: die Weiche", text(""), { b: 78 }) + dazu("aufgabe-8", 96, 26, 100, 84),
      },
    ],
  });
}

/* ---------- 10: Drei Freunde, drei Meinungen ---------- */
{
  const F = [
    [26, 58, 160, 60, "von vorne (Vorderansicht)", B.SEITE.va.farbe],
    [26, 126, 160, 60, "von links (Seitenansicht)", B.SEITE.sa.farbe],
    [26, 194, 160, 60, "von oben (Draufsicht, unten ist vorne)", B.SEITE.ds.farbe],
  ];
  blatt(10, {
    seiten: [
      {
        name: "Mein Gegenstand:",
        massstab: "frei",
        svg: F.map(
          ([x, y, b, h, t, f]) =>
            karo(x, y, b, h) +
            kasten(x, y, b, h, { rund: 0, farbe: f, dick: 0.6 }) +
            schrift(x, y - 1.8, t, { gross: 3.8, fett: true, farbe: f }),
        ).join(""),
        html: aufgabe(
          1,
          "Drei Ansichten vom Pult",
          "<p>Such dir einen eckigen Gegenstand. Leg ihn vor dich und lass ihn so liegen. Skizziere, was du von vorne, von links und von oben siehst.</p>",
        ),
      },
    ],
  });
}

/* ---------- 11 und 12: Dreitafelbilder ---------- */
const tafel = (k, x, y) =>
  an(x, y, Z => {
    const L = B.lage(k);
    const [[, b], [, t], [, h]] = B.groesse(B.hol(k));
    // dünne Hilfslinien von Ansicht zu Ansicht
    const o = { farbe: GRAU, breite: 0.2 };
    [0, b].forEach(q => Z.linie(L.va[0] + q, L.va[1], L.va[0] + q, -10, "duenn", o));
    [0, h].forEach(q => Z.linie(-10, 10 + q, 10, 10 + q, "duenn", o));
    [10, 10 + t].forEach(q => Z.linie(-10, -q, q, -q, "duenn", o).linie(q, -q, q, 10, "duenn", o));
    ["va", "sa", "ds"].forEach(a => B.male(Z, k, { blick: a, ort: L[a], verdeckt: true, farbe: "ohne" }));
  });
const kreuz = (k, x, y, weit = 8) => an(x, y, Z => B.kreuz(Z, k, { weit }));
{
  const [x, y] = [116, 196];
  const n = (dx, dy, a) =>
    schrift(x + dx, y + dy, B.SEITE[a].kurz, { gross: 4.4, fett: true, farbe: B.SEITE[a].farbe });
  blatt(11, {
    seiten: [
      {
        name: "Tribüne",
        svg: kreuz(T.tribuene, x, y, 12) + n(-82, -58, "va") + n(48, -58, "sa") + n(-82, 58, "ds"),
        loesung: tafel(T.tribuene, x, y) + kontrolle(11, x, y),
        html:
          aufgabe(
            1,
            "Zeichne die Tribüne",
            "<p>Zeichne das <b>Dreitafelbild</b>. Abstand zu den Achsen: 10 mm.</p><ol><li>Vorderansicht mit beiden Stufen</li><li>Linien nach unten, Tiefe messen: Draufsicht</li><li>über die 45°-Linie nach oben: Seitenansicht</li><li>sichtbare Kanten breit nachziehen</li></ol>",
            { b: 84 },
          ) + dazu("aufgabe-11", 106, 24, 90, 92),
      },
    ],
  });
}
{
  const [x, y] = [116, 200];
  blatt(12, {
    seiten: [
      {
        name: "Bauteil mit Geheimgang",
        svg: startpunkt(x, y, "M", 1),
        loesung: kreuz(T.geheimgang, x, y) + tafel(T.geheimgang, x, y) + kontrolle(12, x, y),
        html:
          aufgabe(
            1,
            "Der Geheimgang",
            "<p>Zeichne das <b>Dreitafelbild</b> mit allen verdeckten Kanten.</p><ol><li>Achsenkreuz durch M und 45°-Linie</li><li>Vorderansicht mit Nut</li><li>Draufsicht und Seitenansicht</li><li>der Gang: von links sichtbar, sonst verdeckt</li><li>breit nachziehen, verdeckte Kanten stricheln</li></ol>",
            { b: 84 },
          ) + dazu("aufgabe-12", 102, 24, 95, 92),
      },
    ],
  });
}

/* ---------- 13: Vom Plan zum Körper ---------- */
{
  const [x, y] = [96, 106];
  const [sx, sy] = [104, 246];
  blatt(13, {
    seiten: [
      {
        name: "Walburgas Tor",
        svg:
          tafel(T.tor, x, y).replace(/<path[^>]*stroke="#7b8a92"[^>]*\/>/g, "") +
          kreuz(T.tor, x, y, 6) +
          ["va", "sa", "ds"]
            .map((a, i) =>
              schrift(x + [-77, 49, -77][i], y + [-52, -52, 54][i], B.SEITE[a].kurz, {
                gross: 4.2,
                fett: true,
                farbe: B.SEITE[a].farbe,
              }),
            )
            .join("") +
          waagrechte(sx, sy, 50, 70) +
          startpunkt(sx, sy, "S", 1),
        loesung: iso(T.tor, sx, sy) + kontrolle(13, sx, sy),
        html: aufgabe(
          1,
          "Walburgas Tor",
          "<p>Der Plan ist in Originalgröße. Miss nach und zeichne ab S das <b>Raumbild in Isometrie</b>.</p>",
        ),
      },
    ],
  });
}

/* ---------- 14: Der Schlüssel zum Glück ---------- */
{
  const regeln =
    "<p>Höchstens 60 mm × 40 mm groß und 5 mm dick. Das Loch für den Ring ist mindestens 5 mm × 5 mm groß und 5 mm vom Rand entfernt. Dazu kommen zwei weitere Veränderungen. Alle Kanten sind gerade.</p>";
  const [x, y] = [104, 176];
  const [sx, sy] = [80, 200];
  blatt(14, {
    seiten: [
      {
        name: "Schlüsselanhänger",
        svg:
          [0, 1, 2]
            .map(
              i =>
                kasten(16 + i * 61, 58, 58, 48) +
                schrift(20 + i * 61, 63.4, "Idee " + (i + 1), { gross: 3.4, farbe: "#4f5c63" }) +
                kasten(66 + i * 61, 60, 5, 5, { rund: 0.8, farbe: TINTE }),
            )
            .join("") + karo(26, 142, 160, 110),
        html:
          aufgabe(1, "Drei Ideen in sechs Minuten", regeln) +
          aufgabe(
            2,
            "Die Rasterskizze",
            "<p>Zeichne deine Lieblingsidee. Leg jede Ecke auf einen Punkt des Rasters und schreib die Maße dazu. Ein Kästchen ist 5 mm breit.</p>",
            { y: 114 },
          ),
      },
      {
        name: "Schlüsselanhänger, t = 5",
        svg: startpunkt(x, y, "M", 1),
        html:
          aufgabe(
            3,
            "Das Dreitafelbild",
            "<p>Zeichne das <b>Dreitafelbild</b> deines Anhängers in Originalgröße, mit allen verdeckten Kanten. Das Achsenkreuz geht durch M, der Abstand zu den Achsen ist 10 mm.</p>",
            { b: 106 },
          ) + dazu("anhaenger-tafel", 130, 24, 66, 64),
      },
      {
        name: "Schlüsselanhänger, t = 5",
        svg: waagrechte(sx, sy, 50, 100) + startpunkt(sx, sy, "S", 1),
        html:
          aufgabe(
            4,
            "Dein Anhänger fürs Plakat",
            "<p>Zeichne deinen Anhänger als <b>Raumbild</b>: als Schrägbild, in Isometrie oder in Dimetrie.</p>",
            { b: 100 },
          ) + dazu("anhaenger-raum", 124, 24, 72, 82),
      },
    ],
  });
}

process.stdout.write(JSON.stringify({ blaetter, loesungen: loesungen.join("") }));
