/* Puppen und Kulissen für das Keyframe-Studio. Aus denselben Puppen sind auch die Faultiere im Filmpalast gemacht
   (erzeuger/bilder-2-8-2.js). Kommt ohne Browser aus.

   Eine Haltung (pose) besteht nur aus Zahlen, deshalb kann tween.js dazwischen rechnen:
     aL, aR, bL, bR   Arme und Beine: [Winkel in Grad, 0 hängt nach unten, 90 zeigt zur Seite, 180 nach oben,
                      wie weit ausgestreckt 0 bis 1, wohin Ellbogen oder Knie zeigen −1 bis 1]
     rumpf, kopf      Neigung in Grad       kx    Gesicht nach links (−1) oder rechts (1) gedreht
     zu               Augenlider 0 offen bis 1 zu     bx, by   Blick
     mund, auf        −1 traurig bis 1 froh, 0 zu bis 1 weit offen
     fu               Füße: 0 zeigen nach unten, 1 stehen flach
   Die Mitte des Rumpfs liegt bei 0 | 0.

   Eine neue Puppe: TWEEN.puppen.name = { n: "Name", farbe, pose: Grundhaltung, glieder: { aL: { an: [x, y], lang } … }, bau } */
{
  const T = typeof TWEEN == "undefined" ? require("./tween.js") : TWEEN;
  const { flaeche, setze, lage, punkt, mal, S } = T;
  const linie = (d, w, s = S) => ({ p: typeof d == "string" ? T.lies(d) : d, f: "", s, w });
  const in_ = (L, m) => L.map(q => ({ ...q, p: setze(q.p, m) }));
  const rad = w => (w * Math.PI) / 180;
  const dunkler = (c, e = 0.36) => T.farbe(c, "#1d1208", e);
  const heller = (c, e = 0.42) => T.farbe(c, "#fff6e4", e);

  /* Arm oder Bein: von der Schulter an bis zur Hand. s = −1 links, 1 rechts. Gibt Weg, Hand und Richtung der Hand zurück */
  function glied(s, [x, y], lang, [w, weit, beuge]) {
    const r = Math.max(0.12, Math.min(1, weit)) * lang;
    const [dx, dy] = [s * Math.sin(rad(w)), Math.cos(rad(w))];
    const h = Math.sqrt(Math.max(0, lang * lang - r * r)) / 2;
    const hand = [x + dx * r, y + dy * r];
    // quer zum Arm, bei hängendem Arm nach außen
    const ell = [x + (dx * r) / 2 + s * dy * h * beuge, y + (dy * r) / 2 - s * dx * h * beuge];
    const c = [ell[0] * 1.9 - (x + hand[0]) * 0.45, ell[1] * 1.9 - (y + hand[1]) * 0.45];
    const q = [hand[0] - c[0], hand[1] - c[1]];
    const l = Math.hypot(...q) || 1;
    return {
      weg: [["M", x, y], ["C", x + ((c[0] - x) * 2) / 3, y + ((c[1] - y) * 2) / 3, hand[0] + ((c[0] - hand[0]) * 2) / 3, hand[1] + ((c[1] - hand[1]) * 2) / 3, ...hand]], // prettier-ignore
      hand,
      winkel: (Math.atan2(-q[0] / l, q[1] / l) * 180) / Math.PI, // 0: Die Hand zeigt nach unten
    };
  }
  const KRALLE = "M-4 -3Q-4.5 12 2 18Q6.500 9 4 -3Z";
  const krallen = (x, y, w, k = 1, farbe = "#f8edd2") =>
    [-1, 0, 1].flatMap(i =>
      in_([flaeche(KRALLE, farbe, 3)], mal(lage(x, y, w, k), lage(i * 7.5, 0, -i * 7))),
    );

  /* ---------- Kleider und Sachen: am Kopf (Mitte des Kopfs ist 0 | 0) oder am Rumpf ---------- */
  const AM_KOPF = {
    haare: () => [linie("M-10 -35L-14 -46M0 -37V-49M10 -35L15 -45", 5)],
    locken: f => [flaeche("M-30 -24C-44 -34 -34 -50 -22 -45C-20 -60 -2 -60 2 -49C12 -60 30 -52 26 -40C40 -40 40 -24 30 -22C12 -36 -14 -36 -30 -24Z", dunkler(f, 0.5), 4.6)],
    baske: () => [flaeche("M-42 -24C-52 -52 -14 -62 12 -57C42 -52 50 -34 38 -25C14 -38 -18 -36 -42 -24Z", "#c8231b", 5), linie("M4 -58L8 -67", 6), linie("M-30 -33C-10 -43 14 -43 30 -34", 2.6, "#7f100b")],
    zylinder: () => [flaeche("M-24 -32L-28 -80H28L24 -32Z", "#2b2f3a", 5), flaeche("M-25.500 -46L-24 -32H24L25.500 -46Z", "#c8231b", 0), flaeche("M-44 -30C-30 -38 30 -38 44 -30C30 -22 -30 -22 -44 -30Z", "#2b2f3a", 5)],
    kappe: () => [flaeche("M-38 -18C-40 -52 40 -52 38 -18C14 -30 -14 -30 -38 -18Z", "#1d7ca1", 5), flaeche("M12 -27C34 -34 62 -26 66 -14C50 -20 32 -20 22 -19Z", "#155e7b", 5), linie("M0 -43V-49", 7)],
    brille: () => [linie("M-29 -4A12 12 0 0 1 -5 -4A12 12 0 0 1 -29 -4ZM5 -4A12 12 0 0 1 29 -4A12 12 0 0 1 5 -4ZM-5 -6Q0 -9 5 -6M-29 -6L-42 -10M29 -6L42 -10", 3.6)],
    sonne: () => [flaeche("M-32 -14H-4C-3 2 -10 9 -18 9C-26 9 -33 2 -32 -14ZM4 -14H32C33 2 26 9 18 9C10 9 3 2 4 -14Z", "#1b2126", 4), linie("M-6 -12H6M-32 -12L-43 -14M32 -12L43 -14", 4), linie("M-25 -8L-19 -1M11 -8L17 -1", 3, "#8fa6b2")],
    hoerer: () => [linie("M-44 2C-48 -60 48 -60 44 2", 13), linie("M-44 2C-48 -60 48 -60 44 2", 5, "#d9452f"), flaeche("M-54 -12H-42V22H-54C-60 16 -60 -6 -54 -12ZM54 -12H42V22H54C60 16 60 -6 54 -12Z", "#d9452f", 4.6)],
    helm: () => [flaeche("M-38 -14C-40 -60 40 -60 38 -14C14 -28 -14 -28 -38 -14Z", "#c9d3d8", 5), linie("M0 -49V-24", 4), flaeche("M-35 -22C-58 -24 -68 -46 -58 -70C-54 -52 -44 -44 -28 -43ZM35 -22C58 -24 68 -46 58 -70C54 -52 44 -44 28 -43Z", "#f6ead0", 4.6), linie("M-57 -48L-48 -44M57 -48L48 -44", 3)],
    zopf: f => [flaeche("M-37 -6C-58 2 -60 30 -50 44C-44 34 -36 28 -35 14ZM37 -6C58 2 60 30 50 44C44 34 36 28 35 14Z", "#f1c64b", 4.6), linie("M-53 12L-38 8M-55 26L-40 22M53 12L38 8M55 26L40 22", 3), linie("M-58 38L-46 34M58 38L46 34", 7, "#c8231b")],
    band: () => [flaeche("M-43 -16C-34 -32 34 -32 43 -16L42 -6C30 -22 -30 -22 -42 -6Z", "#e2432f", 4.4), linie("M-36 -15C-20 -24 20 -24 36 -15", 2.6, "#fff")],
    schleife: () => [flaeche("M22 -36L6 -52V-26ZM22 -36L40 -52V-24Z", "#d94a8c", 4.4), flaeche("M15 -42H29V-30H15Z", "#a82e66", 4)],
    blume: () => [...[0, 72, 144, 216, 288].flatMap(w => in_([flaeche("M0 0C-10 -6 -8 -18 0 -18C8 -18 10 -6 0 0Z", "#fff", 3.4)], lage(-28, -30, w))), flaeche("M-34 -30A6 6 0 1 1 -22 -30A6 6 0 1 1 -34 -30Z", "#ffc629", 3.4)],
    krone: () => [flaeche("M-26 -28L-32 -56L-14 -44L0 -64L14 -44L32 -56L26 -28C10 -35 -10 -35 -26 -28Z", "#ffc629", 4.6)],
    tuch: () => [flaeche("M-42 -14C-38 -52 38 -52 42 -14C20 -28 -20 -28 -42 -14Z", "#7a3fa0", 5), flaeche("M36 -22L58 -34L54 -16L62 -4L38 -12Z", "#7a3fa0", 4.4), ...[[-22, -33], [0, -38], [22, -33], [-10, -27], [12, -27]].map(([x, y]) => flaeche(`M${x - 3} ${y}A3 3 0 1 1 ${x + 3} ${y}A3 3 0 1 1 ${x - 3} ${y}Z`, "#fff", 0))],
    lupe: () => [linie("M26 6L44 30", 11), linie("M26 6L44 30", 4, "#8a5a33"), flaeche("M0 -4A17 17 0 1 1 34 -4A17 17 0 1 1 0 -4Z", "#dff3fd88", 4.6)],
  }; // prettier-ignore
  const AM_RUMPF = {
    fliege: () => [flaeche("M0 -38L-22 -50V-26ZM0 -38L22 -50V-26Z", "#c8231b", 4.4), flaeche("M-6 -44H6V-32H-6Z", "#8c130d", 4)],
    schal: () => [flaeche("M-30 -46C-12 -32 12 -32 30 -46L32 -32C14 -18 -14 -18 -32 -32Z", "#e0a01b", 4.6), flaeche("M10 -28L26 -32L32 8L16 10Z", "#e0a01b", 4.6), linie("M17 -4L30 -6", 3, "#9a6a0a")],
    uhr: () => [linie("M-22 -44C-16 -20 16 -20 22 -44", 4), flaeche("M-15 -6A15 15 0 1 1 15 -6A15 15 0 1 1 -15 -6Z", "#fff", 4.4), linie("M0 -21V-27M0 -6V-15M0 -6L6 -3", 3.4)],
    schluessel: () => [linie("M-22 -44C-16 -20 16 -20 22 -44", 4), flaeche("M-9 -16A9 9 0 1 1 9 -16A9 9 0 1 1 -9 -16Z", "#ffc629", 4), linie("M0 -7V22M0 14H9M0 21H7", 9), linie("M0 -7V22M0 14H9M0 21H7", 3.4, "#ffc629")],
    weste: f => [flaeche("M-44 -14C-40 -34 -30 -46 -20 -49L-8 44C-30 46 -52 28 -44 -14ZM44 -14C40 -34 30 -46 20 -49L8 44C30 46 52 28 44 -14Z", "#3c6e8f", 4.6), ...[2, 20].map(y => flaeche(`M-20 ${y}A3 3 0 1 1 -14 ${y}A3 3 0 1 1 -20 ${y}Z`, "#ffc629", 2.4))],
    schuerze: () => [flaeche("M-26 -18H26L36 14C38 34 26 48 0 48C-26 48 -38 34 -36 14Z", "#f2efe6", 4.6), linie("M-26 -18L-20 -48M26 -18L20 -48", 4), linie("M-16 12H16V30H-16Z", 3.4), flaeche("M-24 0A6 6 0 1 1 -14 4A6 6 0 1 1 -24 0Z", "#e2432f", 0), flaeche("M14 34A5 5 0 1 1 24 32A5 5 0 1 1 14 34Z", "#1d7ca1", 0)],
    faeden: () => [],
    umhang: () => [flaeche("M-22 -48C-10 -38 10 -38 22 -48L24 -38C10 -26 -10 -26 -24 -38Z", "#7a3fa0", 4.4)],
  }; // prettier-ignore

  /* ---------- Das Faultier ---------- */
  const FAUL = {
    aL: { an: [-33, -24], lang: 94, s: -1 },
    aR: { an: [33, -24], lang: 94, s: 1 },
    bL: { an: [-20, 36], lang: 54, s: -1 },
    bR: { an: [20, 36], lang: 54, s: 1 },
  };
  const FAULPOSE = {
    rumpf: 0,
    kopf: 0,
    kx: 0,
    zu: 0.38,
    bx: 0,
    by: 0.4,
    mund: 0.8,
    auf: 0,
    fu: 1,
    aL: [20, 0.95, 1],
    aR: [20, 0.95, 1],
    bL: [6, 0.97, 1],
    bR: [6, 0.97, 1],
  };
  function gesicht(p, fell, look) {
    const D = dunkler(fell);
    const x = p.kx * 9;
    const L = [flaeche("M-45 0A45 38 0 0 1 45 0A45 38 0 0 1 -45 0Z", fell, 5)];
    const gs = (d, f, w, s) => in_([flaeche(d, f, w, s)], lage(x, 0, 0, 1 - Math.abs(p.kx) * 0.07, 1))[0];
    L.push(gs("M0 -26C26 -28 38 -12 37 3C36 20 20 31 0 31C-20 31 -36 20 -37 3C-38 -12 -26 -28 0 -26Z", look.hell || "#f4e5c8", 0)); // prettier-ignore
    for (const s of [-1, 1])
      L.push(
        gs(
          `M${s * 7} -9C${s * 14} -19 ${s * 30} -16 ${s * 39} 2C${s * 36} 11 ${s * 25} 11 ${s * 10} 2Z`,
          D,
          0,
        ),
      );
    for (const s of [-1, 1]) {
      const [a, b] = [s * 17 + x, -4];
      L.push(
        flaeche(
          `M${a - 8.4} ${b}A8.4 8.400 0 1 1 ${a + 8.4} ${b}A8.4 8.400 0 1 1 ${a - 8.4} ${b}Z`,
          "#fff",
          3,
        ),
      );
      const [u, v] = [a + p.bx * 3.4 + p.kx * 1.5, b + p.by * 3];
      L.push(
        flaeche(`M${u - 4.2} ${v}A4.2 4.200 0 1 1 ${u + 4.2} ${v}A4.2 4.200 0 1 1 ${u - 4.2} ${v}Z`, S, 0),
      );
      L.push(flaeche(`M${u + 0.1} ${v - 1.6}A1.4 1.400 0 1 1 ${u + 2.9} ${v - 1.6}A1.4 1.400 0 1 1 ${u + 0.1} ${v - 1.6}Z`, "#fff", 0)); // prettier-ignore
      const lid = b - 12 + 22 * p.zu; // so weit reicht das Lid in der Mitte herunter
      L.push(flaeche(`M${a - 9} ${b - 1}A9 9 0 0 1 ${a + 9} ${b - 1}Q${a} ${2 * lid - b + 1} ${a - 9} ${b - 1}Z`, D, 2.6)); // prettier-ignore
      if (look.wimpern) L.push(linie(`M${a + s * 8} ${b - 5}L${a + s * 15} ${b - 10}M${a + s * 9} ${b - 1}L${a + s * 16} ${b - 3}`, 2.8)); // prettier-ignore
    }
    L.push(flaeche(`M${x * 1.25 - 8.5} 7A8.5 5.600 0 1 1 ${x * 1.25 + 8.5} 7A8.5 5.600 0 1 1 ${x * 1.25 - 8.5} 7Z`, S, 0)); // prettier-ignore
    const b = 17 - 5 * p.auf;
    const t = 14 + (p.mund < 0 ? 8 * -p.mund : 0);
    const m = t + 15 * p.mund;
    L.push(
      flaeche(`M${x - b} ${t}Q${x} ${m} ${x + b} ${t}Q${x} ${m + 30 * p.auf} ${x - b} ${t}Z`, "#8c1f14", 3.6),
    );
    return L;
  }
  function faultier(pose, look = {}, fell = "#a8865f") {
    const p = { ...FAULPOSE, ...pose };
    const H_ = heller(fell);
    const G = {};
    for (const k in FAUL) G[k] = glied(FAUL[k].s, FAUL[k].an, FAUL[k].lang, p[k]);
    const arm = (k, dick, c = fell) => {
      const { weg, hand, winkel } = G[k];
      const fuss = k[0] == "b" ? p.fu * FAUL[k].s * -62 : 0;
      return [
        ...krallen(
          hand[0] + (fuss ? FAUL[k].s * 5 * p.fu : 0),
          hand[1],
          winkel + fuss,
          k[0] == "b" ? 0.95 : 1,
        ),
        linie(weg, dick + 9),
        linie(weg, dick, c),
      ];
    };
    const sachen = (wo, liste) =>
      (look.dazu || []).flatMap(n => (wo[n] ? wo[n](fell) : [])).concat(liste || []);
    const hals = mal(lage(0, 30, p.rumpf), lage(0, -30));
    const k = mal(hals, mal(lage(0, -46, p.kopf), lage(0, -32)));
    const rumpf = [
      flaeche(
        "M0 -52C26 -52 40 -34 46 -2C51 32 38 52 0 52C-38 52 -51 32 -46 -2C-40 -34 -26 -52 0 -52Z",
        fell,
        5,
      ),
      flaeche("M0 -34C16 -34 27 -16 30 8C33 34 22 45 0 45C-22 45 -33 34 -30 8C-27 -16 -16 -34 0 -34Z", H_, 0),
    ];
    const kopf = [
      ...(look.dazu?.includes("zopf") ? AM_KOPF.zopf(fell) : []),
      ...(look.dazu?.some(n => ["baske", "zylinder", "kappe", "helm", "locken", "tuch", "krone"].includes(n)) ? [] : AM_KOPF.haare()), // prettier-ignore
      ...gesicht(p, fell, look),
      ...(look.dazu || []).filter(n => n != "zopf").flatMap(n => (AM_KOPF[n] ? AM_KOPF[n](fell) : [])),
    ];
    const arme = ["aL", "aR"].map(x => in_(arm(x, 15), hals));
    const vorn = look.vorn || ""; // „L“ oder „R“: Dieser Arm liegt vor dem Gesicht
    const ohne = look.ohne || ""; // „L“ oder „R“: Diesen Arm zeichnet jemand anderes
    ["L", "R"].forEach((s, i) => ohne.includes(s) && (arme[i] = []));
    return [
      ...arm("bL", 18),
      ...arm("bR", 18),
      ...in_([...rumpf, ...sachen(AM_RUMPF)], hals),
      ...(vorn.includes("L") ? [] : arme[0]),
      ...(vorn.includes("R") ? [] : arme[1]),
      ...in_(kopf, k),
      ...(vorn.includes("L") ? arme[0] : []),
      ...(vorn.includes("R") ? arme[1] : []),
    ];
  }
  T.puppen.faultier = { n: "Faultier", farbe: "#a8865f", pose: FAULPOSE, glieder: FAUL, hals: [0, -46], kopf: [0, -78], dreh: [0, 30], bau: faultier, kleider: [...Object.keys(AM_KOPF), ...Object.keys(AM_RUMPF)] }; // prettier-ignore

  /* ---------- Die Strichfigur, von der Seite: gut für Gehen, Laufen, Springen ---------- */
  const STRICH = {
    aL: { an: [0, -40], lang: 62, s: 1 },
    aR: { an: [0, -40], lang: 62, s: 1 },
    bL: { an: [0, 18], lang: 76, s: 1 },
    bR: { an: [0, 18], lang: 76, s: 1 },
  };
  const STRICHPOSE = {
    rumpf: 0,
    kopf: 0,
    aL: [-14, 0.96, 1],
    aR: [14, 0.96, 1],
    bL: [-8, 0.99, -1],
    bR: [8, 0.99, -1],
  };
  function strich(pose, look = {}, c = "#11181b") {
    const p = { ...STRICHPOSE, ...pose };
    const hell = T.farbe(c, "#ffffff", 0.45);
    const bein = (k, f) => {
      const { weg, hand } = eck(STRICH[k], p[k]);
      const fuss = [...weg, ["L", hand[0] + 15, hand[1] + 1]];
      return [linie(k[0] == "b" ? fuss : weg, 11, f)];
    };
    const hals = mal(lage(0, 18, p.rumpf), lage(0, -18));
    const kopf = mal(hals, mal(lage(0, -52, p.kopf), lage(2, -26)));
    return [
      ...in_(bein("aL", hell), hals),
      ...bein("bL", hell),
      ...in_([linie("M0 -54V18", 13, c)], hals),
      ...bein("bR", c),
      ...in_(
        [flaeche("M-25 0A25 26 0 1 1 25 0A25 26 0 1 1 -25 0Z", "#fff", 9, c), linie("M12 -6V1", 6, c)],
        kopf,
      ),
      ...in_(bein("aR", c), hals),
    ];
  }
  // Hier sind Knie und Ellbogen echte Ecken
  function eck({ an: [x, y], lang, s }, [w, weit, beuge]) {
    const g = glied(s, [x, y], lang, [w, weit, 0]);
    const r = Math.max(0.12, Math.min(1, weit)) * lang;
    const h = (Math.sqrt(Math.max(0, lang * lang - r * r)) / 2) * beuge;
    const [dx, dy] = [s * Math.sin(rad(w)), Math.cos(rad(w))];
    const k = [x + (dx * r) / 2 - dy * h, y + (dy * r) / 2 + dx * h];
    return {
      weg: [
        ["M", x, y],
        ["L", ...k],
        ["L", ...g.hand],
      ],
      hand: g.hand,
    };
  }
  T.puppen.strich = { n: "Strichfigur", farbe: "#11181b", pose: STRICHPOSE, glieder: STRICH, hals: [0, -52], kopf: [2, -78], dreh: [0, 18], bau: strich, kleider: [] }; // prettier-ignore

  // Wo sitzt die Hand gerade? Und umgekehrt: Welche Haltung bringt sie an den Punkt q?
  T.griffe = (name, pose) => {
    const P = T.puppen[name];
    const p = { ...P.pose, ...pose };
    const hals = mal(lage(...P.dreh, p.rumpf), lage(-P.dreh[0], -P.dreh[1]));
    const aus = {};
    for (const k in P.glieder) {
      const h = glied(P.glieder[k].s, P.glieder[k].an, P.glieder[k].lang, p[k]).hand;
      aus[k] = k[0] == "a" ? punkt(hals, ...h) : h;
    }
    aus.kopf = punkt(mal(hals, mal(lage(...P.hals, p.kopf), lage(0, P.kopf[1] - P.hals[1] - 30))), 0, 0);
    aus.rumpf = punkt(hals, 0, P.hals[1] + 14);
    return aus;
  };
  T.greife = (name, pose, k, [x, y]) => {
    const P = T.puppen[name];
    const p = { ...P.pose, ...pose };
    const grad = (a, b) => (Math.atan2(a, b) * 180) / Math.PI;
    if (k == "rumpf") return { ...p, rumpf: Math.max(-60, Math.min(60, grad(x - P.dreh[0], P.dreh[1] - y))) };
    const hals = lage(0, 0, -p.rumpf);
    const zurueck = (a, b) => {
      const q = punkt(hals, a - P.dreh[0], b - P.dreh[1]);
      return [q[0] + P.dreh[0], q[1] + P.dreh[1]];
    };
    if (k == "kopf") {
      const q = zurueck(x, y);
      return { ...p, kopf: Math.max(-70, Math.min(70, grad(q[0] - P.hals[0], P.hals[1] - q[1]))) };
    }
    const G = P.glieder[k];
    const q = k[0] == "a" ? zurueck(x, y) : [x, y];
    const [dx, dy] = [(q[0] - G.an[0]) * G.s, q[1] - G.an[1]];
    let w = grad(dx, dy);
    // Nicht auf einmal eine ganze Runde drehen, wenn die Hand oben vorbeikommt
    while (w - p[k][0] > 180) w -= 360;
    while (w - p[k][0] < -180) w += 360;
    const weit = Math.max(0.2, Math.min(0.99, Math.hypot(dx, dy) / G.lang));
    const beuge = name == "strich" ? p[k][2] : Math.abs(w) > 78 ? -1 : 1;
    return { ...p, [k]: [w, weit, beuge] };
  };

  /* ---------- Kulissen ---------- */
  const voll = "M0 0H960V540H0Z";
  const huegel = (d, f, w = 5) => flaeche(d, f, w);
  Object.assign(T.kulissen, {
    himmel: {
      n: "Wiese",
      teile: () => [
        flaeche(voll, "#cfeaf8", 0),
        flaeche("M0 400C160 340 300 372 430 404C600 352 800 340 960 392V540H0Z", "#a9d98a", 0),
        huegel("M-10 440H970V550H-10Z", "#7cc05c"),
      ],
    },
    nacht: {
      n: "Nacht",
      teile: () => [
        flaeche(voll, "#1d2b57", 0),
        ...[[90, 80], [210, 150], [330, 60], [470, 120], [610, 50], [720, 150], [880, 90], [800, 210], [140, 240]].map(([x, y]) => flaeche(`M${x - 4} ${y}A4 4 0 1 1 ${x + 4} ${y}A4 4 0 1 1 ${x - 4} ${y}Z`, "#fff3c4", 0)),
        huegel("M-10 452H970V550H-10Z", "#2f4a3a"),
      ], // prettier-ignore
    },
    buehne: {
      n: "Kino",
      teile: () => [
        flaeche(voll, "#f6ead2", 0),
        flaeche("M-10 440H970V550H-10Z", "#c98f55", 5),
        linie("M0 476H960M0 512H960", 3, "#8f5f31"),
        flaeche("M-10 -10H150C120 120 120 300 84 448H-10Z", "#b3231a", 5),
        flaeche("M970 -10H810C840 120 840 300 876 448H970Z", "#b3231a", 5),
        linie("M38 0C34 160 30 320 22 440M94 0C84 160 74 320 56 440M922 0C926 160 930 320 938 440M866 0C876 160 886 320 904 440", 4, "#6d0f0a"),
        flaeche("M-10 -10H970V46C930 78 880 78 840 46C800 78 750 78 710 46C670 78 620 78 580 46C540 78 490 78 450 46C410 78 360 78 320 46C280 78 230 78 190 46C150 78 100 78 60 46C40 62 10 66 -10 60Z", "#c52d22", 5),
      ], // prettier-ignore
    },
    ast: {
      n: "Ast",
      teile: () => [
        flaeche(voll, "#d9f0d2", 0),
        flaeche("M0 540V420C200 380 360 470 560 430C740 396 860 440 960 410V540Z", "#b5dfa3", 0),
        flaeche("M-20 74C240 96 560 40 980 66V104C600 84 260 138 -20 116Z", "#8a5d34", 5),
        linie("M60 98C200 108 320 96 440 88M600 78C720 74 820 76 900 82", 3, "#5d3b1d"),
        ...[[120, 74, -20], [420, 72, 14], [700, 62, -10], [880, 68, 20]].flatMap(([x, y, w]) => in_([flaeche("M0 0C-16 -12 -16 -38 0 -52C16 -38 16 -12 0 0Z", "#5fae3a", 4)], lage(x, y, w))),
      ], // prettier-ignore
    },
    raster: {
      n: "Zeichenpapier",
      teile: () => [
        flaeche(voll, "#fffdf6", 0),
        linie(Array.from({ length: 23 }, (_, i) => `M${(i + 1) * 40} 0V540`).join("") + Array.from({ length: 13 }, (_, i) => `M0 ${(i + 1) * 40}H960`).join(""), 1.4, "#d5e3e8"),
        linie("M0 460H960", 5),
      ], // prettier-ignore
    },
  });
  if (typeof module != "undefined") module.exports = T;
}
