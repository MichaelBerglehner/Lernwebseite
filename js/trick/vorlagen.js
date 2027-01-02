/* Trickstudio: Zeichnungen hinter den Blättern im Daumenkino und die Übungsfotos für alle, bei denen die Kamera nicht geht.
   TRICK.VORLAGEN.name = (g, b, h) => …   zeichnet auf die Leinwand, bevor die eigenen Striche kommen */
{
  const male = (g, b, h, W) => TWEEN.male(g, W, 0, { b, h });
  const ebene = o => ({ id: 1, art: "figur", f: "faultier", look: {}, ...o, keys: [TWEEN.neu(o.keys)] });
  // Stillfried ohne rechten Arm, den zeichnet die Klasse
  TRICK.VORLAGEN.winken = (g, b, h) =>
    male(g, b, h, {
      grund: "raster",
      ebenen: [ebene({ look: { dazu: ["kappe"], ohne: "R" }, keys: { x: 430, y: 300, b: 1.7, h: 1.7, c: "#a8865f", pose: { bx: 0.6, mund: 0.9 } } })], // prettier-ignore
    });
  // Boden und Wand für den springenden Ball
  TRICK.VORLAGEN.boden = (g, b, h) => male(g, b, h, { grund: "raster", ebenen: [] });

  // Zwölf Übungsfotos: Ein Radiergummi wandert über den Schreibtisch. Auf einem ist noch eine Hand zu sehen
  const teil = (d, c, w = 5) => TWEEN.flaeche(d, c, w);
  const TISCH = [
    teil("M0 0H960V540H0Z", "#d9b384", 0),
    { p: TWEEN.lies("M0 90H960M0 205H960M0 322H960M0 436H960"), f: "", s: "#c39a67", w: 4 },
    teil("M70 60L380 30L400 210L90 240Z", "#fffdf6", 4),
    { p: TWEEN.lies("M110 90L350 67M114 120L354 97M118 150L330 130"), f: "", s: "#b9cbd3", w: 4 },
    teil("M700 40A62 62 0 1 1 824 40A62 62 0 1 1 700 40Z", "#1d7ca1", 5),
    teil("M716 40A46 46 0 1 1 808 40A46 46 0 1 1 716 40Z", "#5b3a20", 0),
  ];
  const GUMMI = [
    teil("M-62 -30H62V34H-62Z", "#f4f1e8", 5),
    teil("M-18 -30H62V34H-18Z", "#3b6fb5", 5),
    { p: TWEEN.lies("M-4 2H46"), f: "", s: "#fff", w: 7 },
    teil("M-48 -8A7 7 0 1 1 -34 -8A7 7 0 1 1 -48 -8Z", "#11181b", 0),
    { p: TWEEN.lies("M-54 14Q-42 24 -30 14"), f: "", s: "#11181b", w: 4 },
  ];
  const HAND = [
    teil("M420 560C360 470 330 400 250 360C190 330 130 322 92 332C70 340 78 366 104 368L150 372C130 384 92 396 84 414C80 434 104 440 126 430L176 408C164 430 156 452 172 462C190 470 208 444 224 430C250 470 290 520 320 560Z", "#e7b48c", 6),
  ]; // prettier-ignore
  TRICKSTAND.probe = async () => {
    const L = [];
    for (let i = 0; i < 12; i++) {
      const c = TRICK.leinwand(TRICK.B, TRICK.H);
      const x = 150 + i * 60;
      const y = 400 - Math.sin((i / 11) * Math.PI) * 34;
      const liste = (T, m, d = 1) => ({ id: 1, d, m, teile: T });
      const g = c.getContext("2d");
      g.lineJoin = g.lineCap = "round";
      for (const E of [
        liste(TISCH, TWEEN.lage()),
        liste(
          [teil("M-70 0A70 14 0 1 1 70 0A70 14 0 1 1 -70 0Z", "#000", 0)],
          TWEEN.lage(x + 6, y + 40),
          0.18,
        ),
        liste(GUMMI, TWEEN.lage(x, y, i % 2 ? 5 : -5)),
        ...(i == 5 ? [liste(HAND, TWEEN.lage(x - 30, 30))] : []),
      ]) {
        g.setTransform(TRICK.B / 960, 0, 0, TRICK.H / 540, 0, 0);
        g.transform(...E.m);
        g.globalAlpha = E.d;
        for (const q of E.teile) {
          TWEEN.spur(g, q.p);
          if (q.f) {
            g.fillStyle = q.f;
            g.fill();
          }
          if (q.w) {
            g.strokeStyle = q.s;
            g.lineWidth = q.w;
            g.stroke();
          }
        }
      }
      L.push(await TRICK.nimm(c));
    }
    TRICKSTAND.handfoto = L[5]; // Das soll in Stunde 4 jemand finden und löschen
    return L;
  };
}
