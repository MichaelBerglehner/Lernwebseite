/* Werkzeuge zum Ausprobieren: Modul 1.1 Texterfassung

   sitzcheck    Stell den Platz richtig ein: Stuhl, Rücken, Abstand, Bildschirm
   bereiche     Die Bereiche der Tastatur entdecken und finden
   tastenjagd   Die gesuchte Taste auf der echten Tastatur drücken
   gymnastik    Übungen für Finger, Schultern und Augen mit Zeitmesser
   urkunde      Gipfelurkunde mit Namen zum Drucken */
(() => {
  const f1 = n => +n.toFixed(1);
  const ruhig = matchMedia("(prefers-reduced-motion:reduce)").matches;
  // Dicke Linie mit Umriss, für Arme, Beine und Finger im Comicstil
  const glied = (d, b, c) =>
    `<path d="${d}" fill="none" stroke="#11181b" stroke-width="${b + 7}"/><path d="${d}" fill="none" stroke="${c}" stroke-width="${b}"/>`;
  const HAUT = "#f4c39a";

  /* ---------- Sitz-Check ---------- */
  const CM = 2.1; // Pixel für einen Zentimeter im Bild
  function sitzbild({ stuhl, ruecken, abstand, hoehe }, gut) {
    const BODEN = 404;
    const TISCH = BODEN - 72 * CM;
    const sitz = BODEN - stuhl * CM;
    const hx = 190;
    const hy = sitz - 15;
    // Bein: Das Knie bleibt über dem Fuß, solange der Fuß den Boden erreicht
    const wade = 45 * CM;
    const schenkel = 45 * CM;
    const ky = Math.max(hy - 30, Math.min(hy + 26, BODEN - 12 - wade));
    const kx = hx + Math.sqrt(schenkel ** 2 - (ky - hy) ** 2);
    const fy = Math.min(BODEN - 12, ky + wade);
    const luft = BODEN - 12 - fy > 4;
    const fx = luft ? kx - 6 : kx + (stuhl < 39 ? 16 : 0);
    // Rücken: krumm nach vorn oder zu weit zurück
    const w = (ruecken * Math.PI) / 180;
    const lang = 118;
    const sx = hx + Math.sin(w) * lang;
    const sy = hy - Math.cos(w) * lang + Math.abs(ruecken) * 0.35;
    const krumm = ruecken > 5 ? -(ruecken - 5) * 1.25 : ruecken < -5 ? (-ruecken - 5) * 0.5 : 0;
    const mx = (hx + sx) / 2 + krumm;
    const my = (hy + sy) / 2;
    const kopfX = sx + 8 + Math.max(0, ruecken) * 0.7;
    const kopfY = sy - 46 + Math.max(0, ruecken) * 0.5;
    // Arm: Schulter, Ellbogen, Hand auf der Tastatur
    const hand = [288, TISCH - 13];
    const [oa, ua] = [66, 78];
    const d = Math.min(oa + ua - 1, Math.hypot(hand[0] - sx, hand[1] - sy));
    const a = Math.atan2(hand[1] - sy, hand[0] - sx) + Math.acos((oa ** 2 + d ** 2 - ua ** 2) / (2 * oa * d));
    const ell = [sx + Math.cos(a) * oa, sy + Math.sin(a) * oa];
    const auge = [kopfX + 22, kopfY - 2];
    const mon = auge[0] + abstand * CM;
    const oben = TISCH - hoehe * CM;
    const mund = gut ? "M14 14q8 7 15-1" : "M16 17q6-4 12 0";
    return `<svg viewBox="0 0 640 430" role="img" aria-label="Ein Kind sitzt am Computer. ${gut ? "Alles ist richtig eingestellt." : "Etwas stimmt noch nicht."}"><g stroke="#11181b" stroke-width="4" stroke-linejoin="round" stroke-linecap="round">
  <rect x="-10" y="${BODEN}" width="660" height="40" fill="#c9a878"/><rect x="26" y="40" width="120" height="104" rx="4" fill="#bfe6f7"/><path d="M86 40v104M26 92h120" fill="none"/>
  <path d="M${hx - 6} ${sitz + 12}V${BODEN - 26}" stroke-width="14"/><path d="M${hx - 58} ${BODEN - 6}q52-34 104 0" fill="none" stroke-width="10"/><circle cx="${hx - 56}" cy="${BODEN - 5}" r="8" fill="#5a666c"/><circle cx="${hx + 44}" cy="${BODEN - 5}" r="8" fill="#5a666c"/>
  <path d="M${hx - 52} ${sitz}q-20-60-14-${f1(sitz - hy + 100)}" fill="none" stroke="#11181b" stroke-width="22"/><path d="M${hx - 52} ${sitz}q-20-60-14-${f1(sitz - hy + 100)}" fill="none" stroke="#1a6fb8" stroke-width="14"/>
  <rect x="${hx - 58}" y="${sitz - 2}" width="112" height="16" rx="8" fill="#1a6fb8"/>
  <rect x="254" y="${TISCH}" width="368" height="12" rx="3" fill="#c98a4b"/><path d="M600 ${TISCH + 12}V${BODEN}M612 ${TISCH + 12}V${BODEN}"/>
  <path d="M${f1(mon + 14)} ${TISCH - 6}V${f1(oben + 40)}" stroke-width="12"/><path d="M${f1(mon - 16)} ${TISCH - 3}h60" stroke-width="8"/>
  <rect x="${f1(mon)}" y="${f1(oben)}" width="16" height="84" rx="4" fill="#5a666c"/><path d="M${f1(mon + 1)} ${f1(oben + 5)}v74" stroke="#8ed6f8" stroke-width="5"/>
  <rect x="264" y="${TISCH - 9}" width="58" height="8" rx="3" fill="#dfe4e6"/>
  ${gut || Math.abs(kopfY - 2 - oben) < 200 ? `<path d="M${f1(auge[0] + 6)} ${f1(auge[1])}L${f1(mon - 4)} ${f1(oben + 16)}" fill="none" stroke="${gut ? "#2c7a16" : "#a3180f"}" stroke-width="3" stroke-dasharray="7 9"/>` : ""}
  ${glied(`M${hx} ${hy}L${f1(kx)} ${f1(ky)}L${f1(fx)} ${f1(fy)}`, 25, "#2b4a7a")}<path d="M${f1(fx - 15)} ${f1(fy + 12)}v-14q0-8 8-8h10q22 6 28 22Z" fill="#e8483b"/>
  ${glied(`M${hx} ${hy}Q${f1(mx)} ${f1(my)} ${f1(sx)} ${f1(sy + 8)}`, 44, "#ffd21f")}
  <path d="M${f1(sx + 2)} ${f1(sy - 14)}L${f1(kopfX - 4)} ${f1(kopfY + 26)}" stroke-width="22"/><path d="M${f1(sx + 2)} ${f1(sy - 12)}L${f1(kopfX - 4)} ${f1(kopfY + 26)}" stroke="${HAUT}" stroke-width="15"/>
  <g transform="translate(${f1(kopfX)} ${f1(kopfY)}) rotate(${f1(ruecken * 0.35)})"><circle r="33" fill="${HAUT}"/><path d="M31-6q10 5 5 11" fill="${HAUT}"/><path d="M-30 14C-46-12-34-42-4-42 18-43 32-30 33-14 20-12 6-18-2-26-4-10-14-2-18 6-22 2-28 6-30 14Z" fill="#7a4a21"/><circle cx="19" cy="-3" r="3.5" fill="#11181b" stroke="none"/><path d="${mund}" fill="none" stroke-width="3.5"/></g>
  ${glied(`M${f1(sx)} ${f1(sy + 6)}L${f1(ell[0])} ${f1(ell[1])}`, 19, "#ffd21f")}${glied(`M${f1(ell[0])} ${f1(ell[1])}L${hand[0]} ${hand[1]}`, 14, HAUT)}
  </g></svg>`;
  }

  const SITZ = [
    {
      k: "stuhl",
      name: "Stuhlhöhe",
      min: 36,
      max: 68,
      start: 66,
      gut: [46, 51],
      tief: "Zu tief: Deine Knie sind höher als die Hüfte.",
      hoch: "Zu hoch: Die Füße hängen in der Luft.",
      ok: "Die Füße stehen fest am Boden, Knie und Ellbogen haben einen rechten Winkel.",
    },
    {
      k: "ruecken",
      name: "Rücken",
      min: -30,
      max: 40,
      start: 36,
      gut: [-4, 5],
      tief: "Zu weit hinten: So rutschst du vom Stuhl.",
      hoch: "Krumm: Das tut deinem Rücken und Nacken weh.",
      ok: "Der Rücken ist gerade und lehnt an.",
    },
    {
      k: "abstand",
      name: "Abstand zum Bildschirm",
      min: 18,
      max: 130,
      start: 24,
      gut: [50, 80],
      tief: "Zu nah: Deine Augen werden schnell müde.",
      hoch: "Zu weit weg: So musst du dich vorbeugen.",
      ok: "50 bis 80 Zentimeter, etwa eine Armlänge.",
    },
    {
      k: "hoehe",
      name: "Höhe des Bildschirms",
      min: 42,
      max: 100,
      start: 96,
      gut: null,
      tief: "Zu tief: Dein Kopf hängt nach unten.",
      hoch: "Zu hoch: Du legst den Kopf in den Nacken.",
      ok: "Die obere Kante ist auf Augenhöhe oder etwas darunter.",
    },
  ];

  /* ---------- Tastatur mit allen Bereichen ---------- */
  const BEREICHE = {
    funktion: [
      "Funktionstasten",
      "F1 bis F12: Jedes Programm belegt sie mit eigenen Aufgaben. F1 öffnet meistens die Hilfe.",
      "#ffb199",
    ],
    schreib: [
      "Schreibfeld",
      "Buchstaben, Ziffern und Satzzeichen. Hier arbeitest du mit dem Zehnfingersystem.",
      "#ffe14d",
    ],
    steuer: [
      "Steuertasten",
      "Einfügen, Entfernen, Pos1, Ende, Bild auf, Bild ab: Damit springst du im Text und löschst Zeichen.",
      "#cdbcf3",
    ],
    pfeile: ["Pfeiltasten", "Damit bewegst du den Cursor nach oben, unten, links und rechts.", "#8ed6f8"],
    ziffern: [
      "Ziffernblock",
      "Zahlen und Rechenzeichen eng beieinander: praktisch, wenn du viele Zahlen eintippst.",
      "#b9e38c",
    ],
  };
  // [Bereich, x, y, Breite, Höhe, Beschriftung]
  const GANZ = (() => {
    const T = [];
    const zeile = (b, x, y, L) =>
      L.forEach(k => {
        const [t, w = 1, h = 1] = Array.isArray(k) ? k : [k];
        if (t != null) T.push([b, x, y, w, h, t]);
        x += w;
      });
    zeile("funktion", 0, 0, [
      "Esc",
      [null, 1],
      "F1",
      "F2",
      "F3",
      "F4",
      [null, 0.5],
      "F5",
      "F6",
      "F7",
      "F8",
      [null, 0.5],
      "F9",
      "F10",
      "F11",
      "F12",
    ]);
    zeile("schreib", 0, 1.4, [..."^1234567890ß´", ["←", 2]]);
    zeile("schreib", 0, 2.4, [["Tab", 1.5], ..."QWERTZUIOPÜ+", ["↵", 1.5]]);
    zeile("schreib", 0, 3.4, [["Fest", 1.75], ..."ASDFGHJKLÖÄ#", [" ", 1.25]]);
    zeile("schreib", 0, 4.4, [["⇧", 1.25], ..."<YXCVBNM,.-", ["⇧", 2.75]]);
    zeile("schreib", 0, 5.4, [
      ["Strg", 1.25],
      ["", 1.25],
      ["Alt", 1.25],
      ["", 6.25],
      ["AltGr", 1.25],
      ["", 1.25],
      ["", 1.25],
      ["Strg", 1.25],
    ]);
    zeile("steuer", 15.4, 1.4, ["Einfg", "Pos1", "Bild↑"]);
    zeile("steuer", 15.4, 2.4, ["Entf", "Ende", "Bild↓"]);
    zeile("pfeile", 15.4, 4.4, [[null, 1], "↑"]);
    zeile("pfeile", 15.4, 5.4, ["←", "↓", "→"]);
    zeile("ziffern", 18.8, 1.4, ["Num", "/", "*", "-"]);
    zeile("ziffern", 18.8, 2.4, [..."789", ["+", 1, 2]]);
    zeile("ziffern", 18.8, 3.4, [..."456"]);
    zeile("ziffern", 18.8, 4.4, [..."123", ["↵", 1, 2]]);
    zeile("ziffern", 18.8, 5.4, [["0", 2], ","]);
    return T;
  })();

  // Unsichtbare Fläche hinter den Tasten, damit auch die Lücken anklickbar sind
  const rahmen = k => {
    const T = GANZ.filter(t => t[0] == k);
    const [x, y] = [1, 2].map(i => Math.min(...T.map(t => t[i])) * 30);
    const [b, h] = [1, 2].map(i => Math.max(...T.map(t => t[i] + t[i + 2])) * 30);
    return `<path d="M${f1(x)} ${f1(y)}H${f1(b)}V${f1(h)}H${f1(x)}Z" fill="#11181b"/>`;
  };

  /* ---------- Gymnastik: Hände von oben, die Finger lassen sich strecken und spreizen ---------- */
  const FINGER = [
    { x: -40, y: -8, w: -20, l: 62, b: 21 },
    { x: -15, y: -24, w: -7, l: 82, b: 24 },
    { x: 13, y: -27, w: 3, l: 90, b: 25 },
    { x: 40, y: -18, w: 13, l: 82, b: 24 },
    { x: 48, y: 34, w: 52, l: 66, b: 26 },
  ];
  // e: Streckung je Finger (0 bis 1), s: Spreizung, daumen: eigene Spitze [x, y]
  function hand(e, s = 1, daumen = null) {
    const P = FINGER.map((f, i) => {
      const w = (f.w * (0.45 + 0.75 * s) * Math.PI) / 180;
      const l = f.l * (0.3 + 0.7 * e[i]);
      const sp = i == 4 && daumen ? daumen : [f.x + Math.sin(w) * l, f.y - Math.cos(w) * l];
      return { d: `M${f.x} ${f.y}L${f1(sp[0])} ${f1(sp[1])}`, b: f.b, sp };
    });
    const ballen = "M-46-6Q-14-34 44-20L52 38Q46 70 26 82L24 150H-26L-28 82Q-50 50-46-6Z";
    return `<path d="${ballen}" fill="#11181b" stroke="#11181b" stroke-width="14"/>${P.map(p => `<path d="${p.d}" stroke="#11181b" stroke-width="${p.b + 7}"/>`).join("")}<path d="${ballen}" fill="${HAUT}" stroke="${HAUT}" stroke-width="7"/>${P.map(p => `<path d="${p.d}" stroke="${HAUT}" stroke-width="${p.b}"/>`).join("")}`;
  }
  const paar = (l, r, dy = 0) =>
    `<g transform="translate(${190 + (l.x || 0)} ${190 + dy + (l.y || 0)}) rotate(${f1(l.w || 0)})">${l.h}</g><g transform="translate(${430 + (r.x || 0)} ${190 + dy + (r.y || 0)}) rotate(${f1(r.w || 0)}) scale(-1 1)">${r.h}</g>`;
  const beide = (h, x = 0, y = 0, w = 0) => paar({ h, x, y, w }, { h, x: -x, y, w: -w });
  // Mensch von vorn: Hände relativ zur Schulter, z: Schulter hochgezogen, blick: Augen
  function mensch({ l = [-34, 92], r = [34, 92], zl = 0, zr = 0, blick = [0, 0], zu = false, kopf = 0 }) {
    const arm = (sx, sy, [dx, dy], seite) => {
      const L = 62;
      const d = Math.min(2 * L - 1, Math.hypot(dx, dy) || 1);
      const a = Math.atan2(dy, dx) + seite * Math.acos(d / (2 * L));
      const e = [sx + Math.cos(a) * L, sy + Math.sin(a) * L];
      return `${glied(`M${sx} ${f1(sy)}L${f1(e[0])} ${f1(e[1])}`, 22, "#1a6fb8")}${glied(`M${f1(e[0])} ${f1(e[1])}L${f1(sx + dx)} ${f1(sy + dy)}`, 15, HAUT)}<circle cx="${f1(sx + dx)}" cy="${f1(sy + dy)}" r="13" fill="${HAUT}" stroke="#11181b" stroke-width="4"/>`;
    };
    return `<g transform="translate(310 190)"><path d="M-52 118V${-8 - zl}Q-50 ${-36 - zl} -20 -38H20Q50 ${-36 - zr} 52 ${-8 - zr}V118Z" fill="#1a6fb8" stroke="#11181b" stroke-width="5"/><g transform="rotate(${f1(kopf)} 0 -40)"><path d="M-10-56V-34H10V-56Z" fill="${HAUT}" stroke="#11181b" stroke-width="4"/><circle cy="-86" r="40" fill="${HAUT}" stroke="#11181b" stroke-width="5"/><path d="M-42-84C-46-122-22-136 2-134 30-134 46-116 42-84 34-94 28-104 8-108-10-104-32-104-42-84Z" fill="#7a4a21" stroke="#11181b" stroke-width="4"/>${
      zu
        ? '<path d="M-22-82q7 6 14 0M8-82q7 6 14 0" fill="none" stroke="#11181b" stroke-width="4"/>'
        : `<ellipse cx="-15" cy="-82" rx="9" ry="10" fill="#fff" stroke="#11181b" stroke-width="3"/><ellipse cx="15" cy="-82" rx="9" ry="10" fill="#fff" stroke="#11181b" stroke-width="3"/><circle cx="${f1(-15 + blick[0])}" cy="${f1(-82 + blick[1])}" r="4.5"/><circle cx="${f1(15 + blick[0])}" cy="${f1(-82 + blick[1])}" r="4.5"/>`
    }<path d="M-11-62q11 9 22 0" fill="none" stroke="#11181b" stroke-width="4"/></g>${arm(-46, -14 - zl, l, 1)}${arm(46, -14 - zr, r, -1)}</g>`;
  }
  const welle = (t, dauer, p = 0) => (1 - Math.cos((t / dauer + p) * 2 * Math.PI)) / 2;
  const UEBUNG = {
    faust: [
      "Faust und Stern",
      "Mach eine lockere Faust, der Daumen liegt außen. Spreiz dann alle Finger weit wie ein Stern.",
      25,
      t => {
        const e = welle(t, 3);
        return beide(hand([e, e, e, e, 0.35 + 0.65 * e], e));
      },
    ],
    klavier: [
      "Klavier spielen",
      "Tipp nacheinander mit jedem Finger in die Luft. Fang mit dem kleinen Finger an und geh dann zurück.",
      25,
      t =>
        beide(
          hand(
            [0, 1, 2, 3, 4].map(i => 1 - 0.6 * Math.max(0, Math.cos((t / 2.4 - i / 5) * 2 * Math.PI)) ** 6),
            0.4,
          ),
        ),
    ],
    gruss: [
      "Der Daumen sagt Hallo",
      "Der Daumen berührt der Reihe nach jede Fingerspitze: Zeigefinger, Mittelfinger, Ringfinger, kleiner Finger.",
      25,
      t => {
        const n = Math.floor(t / 1.1) % 4;
        const p = Math.sin(((t / 1.1) % 1) * Math.PI) ** 0.7;
        const i = 3 - n;
        const e = [1, 1, 1, 1, 1];
        e[i] = 1 - 0.62 * p;
        const f = FINGER[i];
        const w = (f.w * 0.75 * Math.PI) / 180;
        const l = f.l * (0.3 + 0.7 * e[i]) - 12;
        const ziel = [f.x + Math.sin(w) * l, f.y - Math.cos(w) * l];
        const d = [48 + Math.sin(0.76) * 66, 34 - Math.cos(0.76) * 66];
        return beide(hand(e, 0.4, [d[0] + (ziel[0] - d[0]) * p, d[1] + (ziel[1] - d[1]) * p]));
      },
    ],
    kreisen: [
      "Handgelenke kreisen",
      "Lass beide Hände locker und dreh große Kreise. Nach der halben Zeit wechselst du die Richtung.",
      25,
      t => {
        const a = (t / 2.4) * 2 * Math.PI * (t > 12.5 ? -1 : 1);
        return beide(
          hand([0.9, 0.9, 0.9, 0.9, 0.8], 0.3),
          Math.cos(a) * 20,
          Math.sin(a) * 16,
          Math.cos(a) * 20,
        );
      },
    ],
    schuetteln: [
      "Ausschütteln",
      "Lass die Arme hängen und schüttle die Hände locker aus, als wären sie nass.",
      20,
      t =>
        `<g transform="rotate(180 310 170)">${beide(hand([0.85, 0.9, 0.9, 0.85, 0.7], 0.3 + 0.3 * welle(t, 0.3)), Math.sin(t * 20) * 5, 0, Math.sin(t * 20) * 13)}</g>`,
    ],
    dach: [
      "Das Dach",
      "Leg die Fingerspitzen aneinander und drück sie sanft zusammen. Zähl bis fünf und lass locker.",
      25,
      t => {
        const p = welle(t, 5);
        const h = hand([0.95, 1, 1, 1, 0.9], 0.55);
        return paar({ h, x: 8 + 10 * p, w: 32 - 4 * p, y: 24 }, { h, x: -8 - 10 * p, w: -32 + 4 * p, y: 24 });
      },
    ],
    schultern: [
      "Schultern kreisen",
      "Zieh die Schultern hoch bis zu den Ohren, kreise nach hinten und lass sie fallen.",
      25,
      t => {
        const z = 20 * welle(t, 3);
        return mensch({ zl: z, zr: z, l: [-26, 98], r: [26, 98] });
      },
    ],
    aepfel: [
      "Äpfel pflücken",
      "Steh auf. Streck einen Arm ganz nach oben, als wolltest du einen Apfel pflücken. Dann kommt der andere dran.",
      30,
      t => {
        const p = welle(t, 4);
        const q = 1 - p;
        // Der Arm geht seitlich in einem Bogen nach oben
        const h = (seite, k) => {
          const a = ((100 + 150 * k) * Math.PI) / 180;
          return [Math.cos(a) * 118 * seite, Math.sin(a) * 118];
        };
        return `<g stroke="#11181b" stroke-width="4"><path d="M60-6Q310 40 560-6V-20H60Z" fill="#5f9e45"/>${[140, 250, 370, 480].map(x => `<circle cx="${x}" cy="28" r="15" fill="#e8483b"/>`).join("")}</g>${mensch({ l: h(1, p), r: h(-1, q), zl: 12 * p, zr: 12 * q, blick: [p > 0.5 ? -3 : 3, -4], kopf: (p - 0.5) * -8 })}`;
      },
    ],
    ferne: [
      "Augen in die Ferne",
      "Schau aus dem Fenster auf den Punkt, der am weitesten weg ist. Blinzle dabei ein paar Mal.",
      25,
      t =>
        `<g stroke="#11181b" stroke-width="5"><rect x="395" y="34" width="190" height="180" fill="#cfeefc"/><path d="M397 212V170l54-60 40 44 34-32 58 56v34Z" fill="#a9c9d8" stroke-width="3"/><path d="M490 34v180M395 124h190" fill="none"/></g><g transform="translate(-90 0)">${mensch({ blick: [5, -2], zu: t % 4 > 3.7, kopf: 5 })}</g>`,
    ],
    drehen: [
      "Kopf neigen",
      "Neig den Kopf langsam zur rechten Schulter, dann zur linken. Die Schultern bleiben unten.",
      25,
      t => mensch({ kopf: Math.sin((t / 5) * 2 * Math.PI) * 24, zu: true }),
    ],
  };

  Object.assign(WERKZEUGE, {
    sitzcheck: {
      titel: "Sitz-Check",
      bau(el) {
        const W = Object.fromEntries(SITZ.map(s => [s.k, s.start]));
        el.innerHTML = `<div class="sitz"><div class="sitz-bild"></div><div class="sitz-regler">${SITZ.map(s => `<label data-k="${s.k}"><span><i></i>${s.name}</span><input type="range" min="${s.min}" max="${s.max}" value="${s.start}"><small></small></label>`).join("")}</div></div><p class="satz" role="status"></p>`;
        const zeig = () => {
          // Augenhöhe über dem Tisch, so hoch soll die obere Kante des Bildschirms sein
          const w = (W.ruecken * Math.PI) / 180;
          const auge =
            W.stuhl +
            (15 + 118 * Math.cos(w) - Math.abs(W.ruecken) * 0.35 + 46 - Math.max(0, W.ruecken) * 0.5 + 2) /
              CM -
            72;
          let ok = 0;
          SITZ.forEach(s => {
            const [a, b] = s.gut || [auge - 14, auge + 3];
            const v = W[s.k];
            const l = el.querySelector(`[data-k=${s.k}]`);
            const r = v >= a && v <= b;
            ok += r;
            l.classList.toggle("ok", r);
            l.querySelector("small").textContent = r ? s.ok : v < a ? s.tief : s.hoch;
          });
          el.querySelector(".sitz-bild").innerHTML = sitzbild(W, ok == 4);
          el.querySelector(".satz").innerHTML =
            ok == 4
              ? "<b>Perfekt! So hältst du lange durch.</b>"
              : `${ok} von 4 richtig. Stell alles so ein, dass jeder Punkt grün ist.`;
        };
        el.querySelectorAll("input").forEach((i, n) => {
          i.oninput = () => {
            W[SITZ[n].k] = +i.value;
            zeig();
          };
        });
        zeig();
      },
    },

    bereiche: {
      titel: "Bereiche der Tastatur",
      bau(el, d = {}) {
        const K = Object.keys(BEREICHE);
        const U = 30;
        const F = [
          ["Wo tippst du eine lange Rechnung am schnellsten ein?", "ziffern"],
          ["Du willst mit dem Cursor eine Zeile nach oben. Wo ist die Taste dafür?", "pfeile"],
          ["Wo liegen die Tasten, die du für einen Brief brauchst?", "schreib"],
          ["Du willst das Zeichen rechts vom Cursor löschen. Wo ist „Entf“?", "steuer"],
          ["Du brauchst Hilfe in einem Programm. Wo ist die Taste F1?", "funktion"],
          ["Mit einer Taste springst du ans Ende der Zeile. Wo ist sie?", "steuer"],
          ["Wo findest du die Umschalttaste?", "schreib"],
        ];
        let modus = "schau";
        let n = 0;
        let gut = 0;
        el.innerHTML = `<div class="ganz"><svg viewBox="-12 -12 ${22.8 * U + 24} ${6.4 * U + 24}" role="group" aria-label="Tastatur"><rect x="-10" y="-10" width="${22.8 * U + 20}" height="${6.4 * U + 20}" rx="10" fill="#11181b"/>${K.map(
          k =>
            `<g class="ber" data-b="${k}" tabindex="0" role="button" aria-label="${BEREICHE[k][0]}" style="--c:${BEREICHE[k][2]}">${rahmen(k)}${GANZ.filter(
              t => t[0] == k,
            )
              .map(
                ([, x, y, w, h, t]) =>
                  `<rect x="${f1(x * U)}" y="${f1(y * U)}" width="${f1(w * U - 3)}" height="${f1(h * U - 3)}" rx="4"/><text x="${f1(x * U + (w * U - 3) / 2)}" y="${f1(y * U + (h * U) / 2 + 3)}"${t.length > 3 ? ' class="k"' : t.length > 2 ? ' class="m"' : ""}>${t.replace("<", "&lt;")}</text>`,
              )
              .join("")}</g>`,
        ).join(
          "",
        )}</svg></div><p class="satz" role="status"></p><p class="knoepfe"><button type="button" class="hell quiz">Teste dich</button></p>`;
        const satz = el.querySelector(".satz");
        const G = [...el.querySelectorAll(".ber")];
        const knopf = el.querySelector(".quiz");
        const nur = k => G.forEach(g => g.classList.toggle("an", g.dataset.b == k));
        const frage = () => {
          nur("");
          if (n == F.length) {
            modus = "schau";
            knopf.hidden = false;
            knopf.textContent = "Noch einmal";
            satz.innerHTML = `<b>${gut} von ${F.length} auf Anhieb richtig.</b> Klicke auf einen Bereich, wenn du noch einmal nachlesen willst.`;
            return;
          }
          el.schon = false;
          satz.innerHTML = `<b>Frage ${n + 1} von ${F.length}:</b> ${F[n][0]}`;
        };
        const klick = g => {
          const k = g.dataset.b;
          if (modus == "schau") {
            nur(k);
            satz.innerHTML = `<b>${BEREICHE[k][0]}:</b> ${BEREICHE[k][1]}`;
            return;
          }
          if (el.warte) return;
          if (k == F[n][1]) {
            nur(k);
            gut += !el.schon;
            satz.innerHTML = `<b>Richtig: ${BEREICHE[k][0]}.</b> ${BEREICHE[k][1]}`;
            el.warte = true;
            setTimeout(() => {
              el.warte = false;
              n++;
              frage();
            }, 2600);
          } else {
            el.schon = true;
            satz.innerHTML = `Das sind die ${BEREICHE[k][0].replace("Schreibfeld", "Tasten im Schreibfeld").replace("Ziffernblock", "Tasten im Ziffernblock")}. Such weiter: ${F[n][0]}`;
          }
        };
        G.forEach(g => {
          g.onclick = () => klick(g);
          g.onkeydown = e => {
            if (e.key == "Enter" || e.key == " ") {
              e.preventDefault();
              klick(g);
            }
          };
        });
        knopf.onclick = () => {
          modus = "quiz";
          n = gut = 0;
          knopf.hidden = true;
          frage();
        };
        satz.textContent = "Klicke auf die farbigen Bereiche und lies, wofür sie da sind.";
      },
    },

    tastenjagd: {
      titel: "Tastenjagd",
      bau(el) {
        const J = [
          ["Enter", "Enter", "Beginne eine neue Zeile."],
          ["Backspace", "Rücktaste", "Lösche das Zeichen links vom Cursor."],
          ["Shift", "Umschalttaste", "Halte die Taste, mit der du große Buchstaben tippst."],
          ["Escape", "Esc", "Brich ab oder schließ ein Fenster."],
          ["ArrowUp", "Pfeil nach oben", "Geh mit dem Cursor eine Zeile nach oben."],
          ["Delete", "Entf", "Lösche das Zeichen rechts vom Cursor."],
          ["Tab", "Tabulator", "Rück den Text ein oder spring ins nächste Feld."],
          [" ", "Leertaste", "Mach einen Abstand zwischen zwei Wörtern."],
          [
            "Control",
            "Strg",
            "Diese Taste drückst du zusammen mit einer anderen, zum Beispiel mit S zum Speichern.",
          ],
          ["CapsLock", "Feststelltaste", "Schalte auf Dauer um: ALLES WIRD GROSS."],
        ];
        const NAME = {
          ...Object.fromEntries(J.map(j => [j[0], j[1]])),
          Alt: "Alt",
          AltGraph: "Alt Gr",
          Meta: "Windows-Taste",
          ArrowDown: "Pfeil nach unten",
          ArrowLeft: "Pfeil nach links",
          ArrowRight: "Pfeil nach rechts",
          Home: "Pos1",
          End: "Ende",
          Insert: "Einfg",
          PageUp: "Bild auf",
          PageDown: "Bild ab",
        };
        let L = [];
        let n = -1;
        let t0 = 0;
        let fehl = 0;
        el.innerHTML = `<div class="jagd"><p class="jagd-frage"></p><p class="satz" role="status"></p><ol class="jagd-liste">${J.map(() => "<li></li>").join("")}</ol><p class="knoepfe"><button type="button" class="los">Jagd starten</button></p></div>`;
        const q = s => el.querySelector(s);
        const frage = () => {
          q(".jagd-frage").textContent = L[n][2];
        };
        const taste = e => {
          if (!el.isConnected || n < 0) return removeEventListener("keydown", taste, true);
          if (el.closest(".folie")?.hidden || /^F\d+$/.test(e.key)) return;
          e.preventDefault();
          e.stopPropagation();
          if (e.repeat || (e.key == "Control" && e.code == "ControlLeft" && e.altKey)) return;
          if (e.key == L[n][0]) {
            const li = el.querySelectorAll(".jagd-liste li")[n];
            li.textContent = L[n][1];
            li.className = "ok";
            const caps = L[n][0] == "CapsLock";
            q(".satz").innerHTML =
              `<b>Gefunden: ${L[n][1]}</b>${caps ? ". Drücke sie jetzt noch einmal, damit sie wieder aus ist." : ""}`;
            n++;
            if (n == J.length) {
              const s = Math.round((performance.now() - t0) / 1000);
              q(".jagd-frage").textContent = `Alle 10 Tasten in ${s} Sekunden!`;
              q(".satz").innerHTML +=
                ` ${fehl ? `Daneben gegriffen: ${fehl} Mal.` : "Ohne einen einzigen Fehlgriff!"}`;
              q(".los").textContent = "Noch einmal";
              q(".los").hidden = false;
              n = -1;
              return;
            }
            return frage();
          }
          if (e.key == "CapsLock" && L[n - 1]?.[0] == "CapsLock") return;
          fehl++;
          q(".satz").textContent =
            `Das war: ${NAME[e.key] || (e.key.length == 1 ? "die Taste " + e.key : "eine andere Taste")}. Such weiter.`;
        };
        q(".los").onclick = () => {
          L = STUNDE.misch(J);
          n = fehl = 0;
          t0 = performance.now();
          el.querySelectorAll("li").forEach(l => {
            l.className = l.textContent = "";
          });
          q(".los").hidden = true;
          q(".satz").textContent = "Drücke die richtige Taste auf deiner Tastatur.";
          document.activeElement?.blur?.();
          addEventListener("keydown", taste, true);
          frage();
        };
        q(".jagd-frage").textContent =
          "Zehn Tasten sind gesucht. Du bekommst einen Hinweis und drückst die Taste auf deiner Tastatur.";
      },
    },

    gymnastik: {
      titel: "Lockerungsübungen",
      bau(el, d) {
        const L = d.uebungen.map(k => UEBUNG[k]);
        let i = 0;
        let t = 0;
        let an = false;
        el.innerHTML = `<div class="gym"><svg class="gym-bild" viewBox="0 0 620 350" aria-hidden="true" stroke-linecap="round" stroke-linejoin="round"></svg><div class="gym-text"><p class="gym-nr"></p><h3></h3><p class="gym-satz" role="status"></p><div class="gym-uhr"><svg viewBox="0 0 100 100" aria-hidden="true"><circle cx="50" cy="50" r="42"/><circle class="lauf" cx="50" cy="50" r="42" pathLength="100" stroke-dasharray="100"/></svg><b></b></div><p class="knoepfe"><button type="button" class="los">Start</button><button type="button" class="hell naechste">Nächste Übung</button></p></div></div>`;
        const q = s => el.querySelector(s);
        const male = () => {
          const [, , dauer, bild] = L[i];
          q(".gym-bild").innerHTML = bild(ruhig ? Math.round(t * 1.4) / 1.4 : t);
          const rest = Math.max(0, dauer - t);
          q(".gym-uhr b").textContent = Math.ceil(rest);
          q(".lauf").setAttribute("stroke-dashoffset", f1((100 * t) / dauer));
        };
        const zeig = () => {
          t = 0;
          an = false;
          q(".gym-nr").textContent = `Übung ${i + 1} von ${L.length}`;
          q("h3").textContent = L[i][0];
          q(".gym-satz").textContent = L[i][1];
          q(".los").textContent = "Start";
          q(".los").hidden = false;
          q(".naechste").hidden = i == L.length - 1;
          male();
        };
        let alt = 0;
        const lauf = jetzt => {
          if (!an || !el.isConnected) return;
          if (!el.closest(".folie")?.hidden) t += Math.min(0.1, (jetzt - alt) / 1000);
          alt = jetzt;
          male();
          if (t < L[i][2]) return requestAnimationFrame(lauf);
          an = false;
          if (i < L.length - 1) {
            i++;
            zeig();
            starte();
          } else {
            q(".gym-satz").textContent = "Gut gemacht! Deine Finger sind wieder fit.";
            q(".los").textContent = "Noch einmal";
            q(".los").hidden = false;
          }
        };
        const starte = () => {
          an = true;
          alt = performance.now();
          q(".los").hidden = true;
          requestAnimationFrame(lauf);
        };
        q(".los").onclick = () => {
          if (t >= L[i][2]) {
            i = 0;
            zeig();
          }
          starte();
        };
        q(".naechste").onclick = () => {
          i++;
          zeig();
          starte();
        };
        zeig();
        t = 0.8;
        male();
        t = 0;
        q(".gym-uhr b").textContent = L[0][2];
      },
    },

    urkunde: {
      titel: "Gipfelurkunde",
      bau(el) {
        el.innerHTML = `<form class="uk-form"><label>Dein Name<input type="text" maxlength="40" autocomplete="off" spellcheck="false"></label><button>Urkunde drucken</button></form><div class="uk-blatt"></div>`;
        const feld = el.querySelector("input");
        const blatt = el.querySelector(".uk-blatt");
        const esc = t => t.replace(/&/g, "&amp;").replace(/</g, "&lt;");
        const zeig = () => {
          const S = TIPPSTAND;
          const alle = S.buchstaben().every(Boolean);
          blatt.innerHTML = `<div class="uk"><img class="uk-berg" src="bilder/tippen/karte.svg" alt=""><div class="uk-text"><p class="uk-titel">Gipfelurkunde</p><p class="uk-name">${esc(feld.value.trim()) || "Dein Name"}</p><p>${alle ? "hat alle 14 Etappen auf den Tippberg geschafft und tippt mit zehn Fingern." : `hat ${S.buchstaben().filter(Boolean).length} von 14 Etappen auf den Tippberg geschafft.`}</p><p class="uk-werte"><span>${TIPPEN.STERN} <b>${S.gesamt()}</b> von ${S.ETAPPEN * S.LEVEL * 3} Sternen</span>${S.start() ? `<span>am Anfang <b>${S.start()}</b></span>` : ""}${S.best() ? `<span>bestes Tempo <b>${S.best()}</b> Anschläge pro Minute</span>` : ""}</p><p class="uk-fuss"><span>${new Date().toLocaleDateString("de-DE", { day: "numeric", month: "long", year: "numeric" })}</span><span class="uk-strich">Unterschrift</span></p></div><span class="uk-frieda">${TIPPEN.frieda()}</span></div>`;
        };
        feld.oninput = zeig;
        addEventListener("tippstand", () => el.isConnected && zeig());
        el.querySelector("form").onsubmit = e => {
          e.preventDefault();
          if (!feld.value.trim()) return feld.focus();
          // Eigene Seite zum Drucken, damit nur die Urkunde aufs Papier kommt
          const d = document.createElement("div");
          d.className = "uk-druck";
          d.innerHTML = blatt.innerHTML;
          document.body.append(d);
          document.documentElement.classList.add("druckt-urkunde");
          addEventListener(
            "afterprint",
            () => {
              document.documentElement.classList.remove("druckt-urkunde");
              d.remove();
            },
            { once: true },
          );
          setTimeout(print, 60);
        };
        zeig();
      },
    },
  });
})();
