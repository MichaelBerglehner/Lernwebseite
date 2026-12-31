/* Python-Werkstatt, Teil 8: die Bühnen. Zu jeder gehört ein Modul, das man im Programm importiert.

   turtle      Hilde, die Schildkröte, zeichnet. Die Befehle heißen wie im echten Python: forward(100), left(90) …
   happs       Happs, der Futterroboter, fährt durch die Station: vor(), links(), rechts(), fuettern(), frei(), hungrig(),
               am_ziel(). Die Karte steht in der Aufgabe, siehe KARTE.
   terrarium   Bärbels Wärmelampe: temperatur(), lampe_an(), lampe_aus(), warten()

   Oben steht, was die Befehle tun. Das klappt auch ohne Bild, zum Beispiel beim Prüfen. Der Zustand steht in
   L.lager.hilde, L.lager.happs und L.lager.waerme. Jede Bewegung wird als { a: "buehne", was, … } gemeldet.

   BUEHNE.neu(art, Element, Angaben) zeigt eine Bühne an: { neu(), ereignis(e, ms) → Promise, passe(), weg() } */
const BUEHNE = (() => {
  const { wirf, Eingebaut, Klasse, Objekt, Tupel, typ, typname, ganz, zahlig, GEN } = PY;
  const DEG = Math.PI / 180;

  /* ---------- Werkzeug für die Module ---------- */
  // Funktion, die anhalten kann. f ist ein Generator
  const laeufer = (o, n, min, max, f, namen = []) => {
    GEN.add(n);
    o[n] = new Eingebaut(
      n,
      function* (A, K, L) {
        A = [...A];
        K?.forEach((w, k) => {
          const i = namen.indexOf(k);
          if (i < 0)
            wirf("TypeError", `${n}() got an unexpected keyword argument '${k}'`, "wert-name", {
              name: n,
              n: k,
              da: namen,
            });
          A[i] = w;
        });
        if (A.length < min || A.length > max)
          wirf(
            "TypeError",
            A.length < min
              ? `${n}() missing ${min - A.length} required positional argument${min - A.length > 1 ? "s" : ""}`
              : `${n}() takes ${max} positional argument${max == 1 ? "" : "s"} but ${A.length} were given`,
            "zahl-werte",
            { name: n, min, max, da: A.length },
          );
        return (yield* f(A, L)) ?? null;
      },
      { gen: true },
    );
  };
  const zahl = (x, n) => {
    if (!zahlig(x))
      wirf("TypeError", `${n}() braucht eine Zahl, nicht ${typname(x)}`, "zahl-noetig", {
        name: n,
        art: typname(x),
      });
    return Number(ganz(x));
  };

  /* ================================================== Hilde: turtle ================================================== */
  const FARBEN = new Set(
    (
      "aliceblue antiquewhite aqua aquamarine azure beige bisque black blanchedalmond blue blueviolet brown burlywood cadetblue chartreuse " +
      "chocolate coral cornflowerblue cornsilk crimson cyan darkblue darkcyan darkgoldenrod darkgray darkgreen darkgrey darkkhaki darkmagenta " +
      "darkolivegreen darkorange darkorchid darkred darksalmon darkseagreen darkslateblue darkslategray darkturquoise darkviolet deeppink " +
      "deepskyblue dimgray dodgerblue firebrick floralwhite forestgreen fuchsia gainsboro ghostwhite gold goldenrod gray green greenyellow grey " +
      "honeydew hotpink indianred indigo ivory khaki lavender lavenderblush lawngreen lemonchiffon lightblue lightcoral lightcyan " +
      "lightgoldenrodyellow lightgray lightgreen lightgrey lightpink lightsalmon lightseagreen lightskyblue lightslategray lightsteelblue " +
      "lightyellow lime limegreen linen magenta maroon mediumaquamarine mediumblue mediumorchid mediumpurple mediumseagreen mediumslateblue " +
      "mediumspringgreen mediumturquoise mediumvioletred midnightblue mintcream mistyrose moccasin navajowhite navy oldlace olive olivedrab " +
      "orange orangered orchid palegoldenrod palegreen paleturquoise palevioletred papayawhip peachpuff peru pink plum powderblue purple red " +
      "rosybrown royalblue saddlebrown salmon sandybrown seagreen seashell sienna silver skyblue slateblue slategray snow springgreen " +
      "steelblue tan teal thistle tomato turquoise violet wheat white whitesmoke yellow yellowgreen"
    ).split(" "),
  );
  // prettier-ignore
  const DEUTSCH = { rot: "red", blau: "blue", grün: "green", gruen: "green", gelb: "yellow", schwarz: "black", weiß: "white", weiss: "white", lila: "purple", violett: "violet", braun: "brown", grau: "gray", rosa: "pink", türkis: "turquoise", hellblau: "lightblue", dunkelblau: "darkblue", hellgrün: "lightgreen", dunkelgrün: "darkgreen", gold: "gold", silber: "silver" };
  function farbe(A, n) {
    if (A.length == 3) A = [new Tupel(A)];
    const x = A[0];
    if (x instanceof Tupel && x.a.length == 3)
      return `rgb(${x.a.map(y => Math.round(zahl(y, n) * (x.a.every(z => zahl(z, n) <= 1) ? 255 : 1))).join(",")})`;
    if (typeof x != "string")
      wirf("TurtleGraphicsError", `bad color arguments: ${PY.repr(x)}`, "farbe-art", {});
    const f = x.toLowerCase().replace(/\s/g, "");
    if (!FARBEN.has(f) && !/^#([0-9a-f]{3}|[0-9a-f]{6})$/.test(f))
      wirf("TurtleGraphicsError", `bad color string: ${x}`, "farbe", {
        n: x,
        statt: DEUTSCH[f] || PY.aehnlich(f, FARBEN),
      });
    return f;
  }

  const welt = L => (L.lager.hilde = L.lager.hilde || { D: [], hinter: "", T: [], still: false });
  const neueKroete = L => {
    const W = welt(L);
    const t = {
      nr: W.T.length,
      x: 0,
      y: 0,
      w: 0,
      stift: true,
      farbe: "black",
      fuell: "black",
      dicke: 1,
      da: true,
      tempo: 3,
      fuellt: null,
    };
    W.T.push(t);
    return t;
  };
  const kroete = L => welt(L).T[0] || neueKroete(L);
  const rund = x => Math.round(x * 1e10) / 1e10;

  // Einen Strich bis zum Punkt x, y ziehen
  function* gehe(t, L, x, y, zeit = 1) {
    const W = welt(L);
    const von = [t.x, t.y];
    [t.x, t.y] = [rund(x), rund(y)];
    t.fuellt?.push([t.x, t.y]);
    const strich = t.stift ? { a: "strich", P: [von, [t.x, t.y]], farbe: t.farbe, dicke: t.dicke } : null;
    if (strich) W.D.push(strich);
    yield { a: "buehne", was: "gehe", t, von, strich, zeit, W };
  }
  function* drehe(t, L, grad) {
    const von = t.w;
    t.w = rund((((t.w + grad) % 360) + 360) % 360);
    yield { a: "buehne", was: "drehe", t, von, um: grad, W: welt(L) };
  }
  function* male(t, L) {
    yield { a: "buehne", was: "male", t, W: welt(L) };
  }

  // Name: [Zahl der Werte von, bis, Generator, Namen der Werte]. Weitere Namen für dasselbe stehen in AUCH
  // prettier-ignore
  const BEFEHL = {
    forward: [1, 1, function* (t, [s], L) { s = zahl(s, "forward"); yield* gehe(t, L, t.x + s * Math.cos(t.w * DEG), t.y + s * Math.sin(t.w * DEG)); }],
    backward: [1, 1, function* (t, [s], L) { s = -zahl(s, "backward"); yield* gehe(t, L, t.x + s * Math.cos(t.w * DEG), t.y + s * Math.sin(t.w * DEG)); }],
    left: [1, 1, function* (t, [w], L) { yield* drehe(t, L, zahl(w, "left")); }],
    right: [1, 1, function* (t, [w], L) { yield* drehe(t, L, -zahl(w, "right")); }],
    goto: [1, 2, function* (t, A, L) {
      if (A.length == 1 && A[0] instanceof Tupel) A = A[0].a;
      if (A.length < 2) wirf("TypeError", "goto() braucht zwei Werte: x und y", "zahl-werte", { name: "goto", min: 2, max: 2, da: A.length });
      yield* gehe(t, L, zahl(A[0], "goto"), zahl(A[1], "goto"));
    }, ["x", "y"]],
    setx: [1, 1, function* (t, [x], L) { yield* gehe(t, L, zahl(x, "setx"), t.y); }],
    sety: [1, 1, function* (t, [y], L) { yield* gehe(t, L, t.x, zahl(y, "sety")); }],
    setheading: [1, 1, function* (t, [w], L) { yield* drehe(t, L, ((((zahl(w, "setheading") - t.w + 180) % 360) + 360) % 360) - 180); }],
    home: [0, 0, function* (t, A, L) { yield* gehe(t, L, 0, 0); yield* drehe(t, L, -t.w); }],
    circle: [1, 3, function* (t, [r, bogen, ecken], L) {
      r = zahl(r, "circle");
      const b = bogen === undefined || bogen === null ? 360 : zahl(bogen, "circle");
      const n = ecken === undefined ? Math.max(3, Math.min(90, Math.ceil((Math.abs(b) / 360) * (16 + Math.abs(r) / 3)))) : zahl(ecken, "circle");
      let w = b / n;
      const s = 2 * r * Math.sin((w / 2) * DEG);
      if (r < 0) w = -w;
      const start = t.w;
      t.w = start + w / 2;
      for (let i = 0; i < n; i++) {
        const [x, y] = [t.x + Math.abs(s) * Math.sign(b || 1) * Math.cos(t.w * DEG), t.y + Math.abs(s) * Math.sign(b || 1) * Math.sin(t.w * DEG)];
        yield* gehe(t, L, x, y, 1.6 / n);
        t.w += w;
      }
      t.w = rund((((start + (r < 0 ? -b : b)) % 360) + 360) % 360);
      yield* male(t, L);
    }, ["radius", "extent", "steps"]],
    dot: [0, 2, function* (t, [g, f], L) {
      if (typeof g == "string") [g, f] = [undefined, g];
      const d = g === undefined || g === null ? Math.max(t.dicke + 4, 2 * t.dicke) : zahl(g, "dot");
      welt(L).D.push({ a: "punkt", x: t.x, y: t.y, d, farbe: f === undefined ? t.farbe : farbe([f], "dot") });
      yield* male(t, L);
    }, ["size", "color"]],
    write: [1, 4, function* (t, [x, , wo, schrift], L) {
      const g = schrift instanceof Tupel ? Number(ganz(schrift.a[1] ?? 8n)) : 14;
      welt(L).D.push({ a: "text", x: t.x, y: t.y, t: PY.str(x, L), farbe: t.farbe, g, wo: typeof wo == "string" ? wo : "left", fett: schrift instanceof Tupel && String(schrift.a[2]).includes("bold") });
      yield* male(t, L);
    }, ["arg", "move", "align", "font"]],
    penup: [0, 0, function* (t) { t.stift = false; }],
    pendown: [0, 0, function* (t) { t.stift = true; }],
    pensize: [0, 1, function* (t, [d]) { if (d === undefined) return t.dicke; t.dicke = Math.max(0, zahl(d, "pensize")); }],
    pencolor: [0, 3, function* (t, A, L) { if (!A.length) return t.farbe; t.farbe = farbe(A, "pencolor"); yield* male(t, L); }],
    fillcolor: [0, 3, function* (t, A) { if (!A.length) return t.fuell; t.fuell = farbe(A, "fillcolor"); }],
    color: [0, 3, function* (t, A, L) {
      if (!A.length) return new Tupel([t.farbe, t.fuell]);
      if (A.length == 2) [t.farbe, t.fuell] = A.map(x => farbe([x], "color"));
      else t.farbe = t.fuell = farbe(A, "color");
      yield* male(t, L);
    }],
    begin_fill: [0, 0, function* (t, A, L) { t.fuellt = [[t.x, t.y]]; t.fuellAb = welt(L).D.length; }],
    end_fill: [0, 0, function* (t, A, L) {
      // Die Fläche kommt unter die Striche, die seit begin_fill dazugekommen sind
      if (t.fuellt?.length > 2) welt(L).D.splice(t.fuellAb, 0, { a: "flaeche", P: t.fuellt, farbe: t.fuell });
      t.fuellt = null;
      yield { a: "buehne", was: "alles", t, W: welt(L) };
    }],
    hideturtle: [0, 0, function* (t, A, L) { t.da = false; yield* male(t, L); }],
    showturtle: [0, 0, function* (t, A, L) { t.da = true; yield* male(t, L); }],
    speed: [0, 1, function* (t, [s]) {
      if (s === undefined) return BigInt(t.tempo);
      const W = { fastest: 0, fast: 10, normal: 6, slow: 3, slowest: 1 };
      t.tempo = typeof s == "string" ? (W[s] ?? 3) : zahl(s, "speed") > 10 ? 0 : Math.max(0, Math.round(zahl(s, "speed")));
    }],
    clear: [0, 0, function* (t, A, L) { welt(L).D.length = 0; yield { a: "buehne", was: "alles", t, W: welt(L) }; }],
    reset: [0, 0, function* (t, A, L) {
      welt(L).D.length = 0;
      Object.assign(t, { x: 0, y: 0, w: 0, stift: true, farbe: "black", fuell: "black", dicke: 1, fuellt: null });
      yield { a: "buehne", was: "alles", t, W: welt(L) };
    }],
    bgcolor: [0, 3, function* (t, A, L) { if (!A.length) return welt(L).hinter || "white"; welt(L).hinter = farbe(A, "bgcolor"); yield { a: "buehne", was: "alles", t, W: welt(L) }; }],
    stamp: [0, 0, function* (t, A, L) { welt(L).D.push({ a: "stempel", x: t.x, y: t.y, w: t.w, farbe: t.farbe }); yield* male(t, L); }],
    position: [0, 0, function* (t) { return new Tupel([t.x, t.y]); }],
    xcor: [0, 0, function* (t) { return t.x; }],
    ycor: [0, 0, function* (t) { return t.y; }],
    heading: [0, 0, function* (t) { return t.w; }],
    isdown: [0, 0, function* (t) { return t.stift; }],
    distance: [1, 2, function* (t, A) { if (A[0] instanceof Tupel) A = A[0].a; return Math.hypot(zahl(A[0], "distance") - t.x, zahl(A[1], "distance") - t.y); }],
    towards: [1, 2, function* (t, A) { if (A[0] instanceof Tupel) A = A[0].a; return ((Math.atan2(zahl(A[1], "towards") - t.y, zahl(A[0], "towards") - t.x) / DEG) + 360) % 360; }],
  };
  // Gibt es im echten turtle auch, tut hier aber nichts
  const STUMM =
    "shape shapesize title setup done mainloop exitonclick bye tracer update delay colormode resizemode mode screensize hideturtles onkey listen ontimer".split(
      " ",
    );
  // prettier-ignore
  const AUCH = { fd: "forward", bk: "backward", back: "backward", lt: "left", rt: "right", setpos: "goto", setposition: "goto", seth: "setheading", up: "penup", pu: "penup", down: "pendown", pd: "pendown", width: "pensize", ht: "hideturtle", st: "showturtle", pos: "position" };

  let KROETE = null; // die Klasse Turtle, einmal für alle Läufe
  PY.module.turtle = () => {
    const o = {};
    const alle = { ...Object.fromEntries(Object.keys(BEFEHL).map(n => [n, n])), ...AUCH };
    if (!KROETE) {
      const d = {};
      Object.entries(alle).forEach(([n, was]) => {
        const [min, max, f, namen] = BEFEHL[was];
        laeufer(d, n, min + 1, max + 1, ([ich, ...A], L) => f(ich.kroete, A, L), ["self", ...(namen || [])]);
      });
      STUMM.forEach(n => laeufer(d, n, 1, 9, function* () {}, []));
      KROETE = new Klasse("Turtle", typ("object"), d);
      KROETE.baue = (A, K, L) => {
        const x = new Objekt(KROETE);
        // Die erste eigene Schildkröte ist Hilde selbst, solange sie noch nichts getan hat
        x.kroete = neueKroete(L);
        return x;
      };
    }
    Object.entries(alle).forEach(([n, was]) => {
      const [min, max, f, namen] = BEFEHL[was];
      laeufer(o, n, min, max, (A, L) => f(kroete(L), A, L), namen);
    });
    STUMM.forEach(n => laeufer(o, n, 0, 9, function* () {}, ["width", "height", "startx", "starty"]));
    o.Turtle = o.Pen = KROETE;
    o.Screen = new Eingebaut("Screen", () => PY.TYPEN.Screen_ding || schirm());
    return o;
  };
  // Screen(): bgcolor, title und exitonclick reichen
  const schirm = () => {
    const d = {};
    laeufer(d, "bgcolor", 1, 4, ([, ...A], L) => BEFEHL.bgcolor[2](kroete(L), A, L));
    STUMM.forEach(n => laeufer(d, n, 1, 9, function* () {}, ["width", "height"]));
    return (PY.TYPEN.Screen_ding = new Objekt(new Klasse("Screen", typ("object"), d)));
  };

  /* Sehen zwei Zeichnungen gleich aus? Verglichen werden die Abstände aller Eckpunkte. Deshalb ist es egal, wo die Figur
     liegt, wie sie gedreht ist und in welcher Reihenfolge gezeichnet wurde. groesse: false lässt auch andere Größen zu. */
  function ecken(W) {
    // Striche auf derselben Geraden, die sich berühren, zu einem zusammenfassen
    let S = W.D.filter(d => d.a == "strich")
      .map(d => d.P.map(p => [...p]))
      .filter(([a, b]) => Math.hypot(a[0] - b[0], a[1] - b[1]) > 0.5);
    const nah = (p, q) => Math.hypot(p[0] - q[0], p[1] - q[1]) < 0.7;
    for (let neu = true; neu && S.length < 400;) {
      neu = false;
      suche: for (let i = 0; i < S.length; i++)
        for (let j = i + 1; j < S.length; j++) {
          const [a, b] = S[i];
          const [c, d] = S[j];
          const l = Math.hypot(b[0] - a[0], b[1] - a[1]);
          const [ux, uy] = [(b[0] - a[0]) / l, (b[1] - a[1]) / l];
          const quer = p => Math.abs((p[0] - a[0]) * uy - (p[1] - a[1]) * ux);
          if (quer(c) > 0.7 || quer(d) > 0.7) continue;
          const lauf = p => (p[0] - a[0]) * ux + (p[1] - a[1]) * uy;
          const [t1, t2] = [lauf(c), lauf(d)].sort((x, y) => x - y);
          if (t1 > l + 0.7 || t2 < -0.7) continue;
          const [von, bis] = [Math.min(0, t1), Math.max(l, t2)];
          S[i] = [
            [a[0] + ux * von, a[1] + uy * von],
            [a[0] + ux * bis, a[1] + uy * bis],
          ];
          S.splice(j, 1);
          neu = true;
          break suche;
        }
    }
    const P = [];
    S.flat().forEach(p => P.some(q => nah(p, q)) || P.push(p));
    return { S, P };
  }
  function gleich(A, B, { groesse = true } = {}) {
    const [a, b] = [ecken(A), ecken(B)];
    if (a.S.length != b.S.length || a.P.length != b.P.length) return false;
    const masse = ({ S, P }) => {
      const schritt = Math.max(1, Math.ceil(P.length / 60));
      const Q = P.length > 60 ? P.filter((_, i) => i % schritt == 0) : P;
      const D = [];
      Q.forEach((p, i) => Q.slice(i + 1).forEach(q => D.push(Math.hypot(p[0] - q[0], p[1] - q[1]))));
      const L = S.map(([p, q]) => Math.hypot(p[0] - q[0], p[1] - q[1]));
      const max = groesse ? 1 : Math.max(...D, 1) / 100;
      return [D, L].map(x => x.map(y => y / max).sort((x, y) => x - y));
    };
    const [x, y] = [masse(a), masse(b)];
    return x.every((r, i) => r.length == y[i].length && r.every((w, j) => Math.abs(w - y[i][j]) < 1.6));
  }

  /* ================================================== Happs: happs =================================================== */
  /* Die Karte ist ein kleines Textbild:  # Stein   . Weg   _ gehört nicht dazu   > < ^ v hier startet Happs
     F Ladestation   h hungriges Tier   s schlafendes Tier (nicht füttern)   ? mal hungrig, mal nicht (je nach Karte) */
  const RICHTUNG = [
    [0, -1],
    [1, 0],
    [0, 1],
    [-1, 0],
  ]; // oben, rechts, unten, links
  function KARTE(text) {
    const Z = (Array.isArray(text) ? text : text.split("\n")).map(z => [...z]);
    const K = { Z, b: Math.max(...Z.map(z => z.length)), h: Z.length, tiere: [], ziel: null };
    Z.forEach((z, y) =>
      z.forEach((c, x) => {
        const r = "^>v<".indexOf(c);
        if (r >= 0) K.start = { x, y, r };
        if (c == "F") K.ziel = { x, y };
        if (c == "h" || c == "s") K.tiere.push({ x, y, hunger: c == "h", satt: false, schlaeft: c == "s" });
      }),
    );
    return K;
  }
  const happsWelt = L => {
    if (!L.lager.happs) {
      const K = KARTE(L.o.karte || ["_____", "_>.._", "_____"]);
      L.lager.happs = {
        K,
        x: K.start.x,
        y: K.start.y,
        r: K.start.r,
        schritte: 0,
        wege: [[K.start.x, K.start.y]],
      };
    }
    return L.lager.happs;
  };
  const steht = (H, x, y) => {
    const c = H.K.Z[y]?.[x];
    return c !== undefined && c != "#" && c != "_";
  };
  const tierDa = H => H.K.tiere.find(t => t.x == H.x && t.y == H.y);
  // prettier-ignore
  const HAPPS = {
    vor: [0, 1, function* (H, [n], L) {
      const mal = n === undefined ? 1 : zahl(n, "vor");
      for (let i = 0; i < mal; i++) {
        const [dx, dy] = RICHTUNG[H.r];
        if (!steht(H, H.x + dx, H.y + dy)) {
          yield { a: "buehne", was: "stoss", H };
          wirf("HappsFehler", "Rums! Hier geht es nicht weiter.", "happs-wand");
        }
        const von = [H.x, H.y];
        H.x += dx;
        H.y += dy;
        H.schritte++;
        H.wege.push([H.x, H.y]);
        yield { a: "buehne", was: "fahre", H, von };
      }
    }, ["felder"]],
    links: [0, 0, function* (H) { const von = H.r; H.r = (H.r + 3) % 4; yield { a: "buehne", was: "wende", H, von, um: -90 }; }],
    rechts: [0, 0, function* (H) { const von = H.r; H.r = (H.r + 1) % 4; yield { a: "buehne", was: "wende", H, von, um: 90 }; }],
    fuettern: [0, 0, function* (H) {
      const t = tierDa(H);
      if (!t) wirf("HappsFehler", "Hier ist kein Tier.", "happs-kein-tier");
      if (t.schlaeft) wirf("HappsFehler", "Psst! Dieses Tier schläft.", "happs-schlaf");
      if (t.satt) wirf("HappsFehler", "Dieses Tier ist schon satt.", "happs-satt");
      t.satt = true;
      yield { a: "buehne", was: "fuettern", H, t };
    }],
    frei: [0, 0, function* (H) { const [dx, dy] = RICHTUNG[H.r]; return steht(H, H.x + dx, H.y + dy); }],
    links_frei: [0, 0, function* (H) { const [dx, dy] = RICHTUNG[(H.r + 3) % 4]; return steht(H, H.x + dx, H.y + dy); }],
    rechts_frei: [0, 0, function* (H) { const [dx, dy] = RICHTUNG[(H.r + 1) % 4]; return steht(H, H.x + dx, H.y + dy); }],
    hungrig: [0, 0, function* (H) { const t = tierDa(H); return !!t && t.hunger && !t.satt; }],
    am_ziel: [0, 0, function* (H) { return !!H.K.ziel && H.K.ziel.x == H.x && H.K.ziel.y == H.y; }],
    // Eine eigene Karte als Text. Geht nur, wo die Aufgabe keine vorgibt
    karte: [1, 1, function* (H, [t], L) {
      if (!L.o.eigeneKarte) wirf("HappsFehler", "In dieser Aufgabe steht die Karte fest.", "happs-fest");
      if (typeof t != "string") wirf("TypeError", "karte() braucht einen Text", "happs-text");
      const Z = t.split("\n").map(z => z.trimEnd()).filter(Boolean);
      const rand = Math.min(...Z.map(z => z.search(/\S/)));
      const K = KARTE(Z.length ? Z.map(z => z.slice(rand)) : ["_"]);
      if (!K.start) wirf("HappsFehler", "Auf der Karte fehlt Happs.", "happs-start");
      Object.assign(H, { K, ...K.start, schritte: 0, wege: [[K.start.x, K.start.y]] });
      yield { a: "buehne", was: "karte", H };
    }, ["text"]],
  };
  PY.module.happs = () => {
    const o = {};
    Object.entries(HAPPS).forEach(([n, [min, max, f, namen]]) =>
      laeufer(o, n, min, max, (A, L) => f(happsWelt(L), A, L), namen),
    );
    return o;
  };
  // Was fehlt noch? "" heißt: geschafft
  const happsFehlt = L => {
    const H = happsWelt(L);
    const offen = H.K.tiere.filter(t => t.hunger && !t.satt).length;
    if (offen) return `${offen == 1 ? "Ein Tier hat" : offen + " Tiere haben"} noch Hunger.`;
    if (H.K.ziel && (H.K.ziel.x != H.x || H.K.ziel.y != H.y))
      return "Happs steht noch nicht an der Ladestation.";
    return "";
  };

  /* ============================================== Bärbel: terrarium ================================================= */
  /* Ein Zeitschritt sind 15 Minuten. Mit Lampe wird es 2 Grad wärmer, ohne 1 Grad kälter, aber nie kälter als draußen. */
  const waerme = L =>
    (L.lager.waerme = L.lager.waerme || {
      t: L.o.start ?? 22,
      aussen: 18,
      an: false,
      K: [[L.o.start ?? 22, false]],
      von: 28,
      bis: 34,
    });
  // prettier-ignore
  const WAERME = {
    temperatur: function* (W) { return BigInt(W.t); },
    lampe_an: function* (W) { const neu = !W.an; W.an = true; if (neu) yield { a: "buehne", was: "lampe", W }; },
    lampe_aus: function* (W) { const neu = W.an; W.an = false; if (neu) yield { a: "buehne", was: "lampe", W }; },
    warten: function* (W) {
      W.t = W.an ? Math.min(60, W.t + 2) : Math.max(W.aussen, W.t - 1);
      W.K.push([W.t, W.an]);
      yield { a: "buehne", was: "warten", W };
    },
  };
  PY.module.terrarium = () => {
    const o = {};
    Object.entries(WAERME).forEach(([n, f]) => laeufer(o, n, 0, 0, (A, L) => f(waerme(L))));
    return o;
  };
  // Nach dem Aufwärmen muss es im grünen Bereich bleiben
  const waermeFehlt = L => {
    const W = waerme(L);
    if (W.K.length < 2) return "Die Zeit steht still. Ohne warten() vergeht keine Minute.";
    if (W.K.length < 20) return `Es sind erst ${(W.K.length - 1) * 15} Minuten vergangen.`;
    const i = W.K.findIndex(([t]) => t >= W.von);
    if (i < 0) return "Bärbel friert. Es wird nie warm genug.";
    const R = W.K.slice(i + 1);
    if (R.some(([t]) => t > W.bis)) return `Zu heiß! Es wurden ${Math.max(...R.map(x => x[0]))} Grad.`;
    if (R.some(([t]) => t < W.von - 1))
      return `Zu kalt! Es waren nur noch ${Math.min(...R.map(x => x[0]))} Grad.`;
    return "";
  };

  /* ================================================== Was man sieht ================================================== */
  const VERSION = (typeof document != "undefined" && document.currentScript?.src.match(/\?.*$/)) || [""];
  const bild = n => `bilder/python/${n}.svg${VERSION[0]}`;
  // Von 0 bis 1 in ms Millisekunden. ms = 0: sofort
  const laufe = (ms, f, noch = () => true) =>
    new Promise(ja => {
      if (ms < 12) {
        f(1);
        return ja();
      }
      const ab = performance.now();
      const bei = jetzt => {
        const p = Math.min(1, (jetzt - ab) / ms);
        if (!noch()) return ja();
        f(p < 0.5 ? 2 * p * p : 1 - (2 - 2 * p) ** 2 / 2);
        if (p < 1) requestAnimationFrame(bei);
        else ja();
      };
      requestAnimationFrame(bei);
    });

  const kleide = (el, art) => {
    el.classList.remove("pyb-hilde", "pyb-happs", "pyb-waerme");
    el.classList.add("pyb", "pyb-" + art);
  };

  /* ---------- Hilde ---------- */
  function hildeBild(el, o) {
    kleide(el, "hilde");
    el.innerHTML = `<canvas role="img" aria-label="Hildes Zeichnung"></canvas><div class="pyb-tiere"></div><div class="pyb-werk"><button type="button" class="pyb-gitter" aria-pressed="${!!o.gitter}" title="Gitter">Gitter</button><button type="button" class="pyb-bild" title="Zeichnung als Bild speichern">Bild</button></div>`;
    const cv = el.querySelector("canvas");
    const s = cv.getContext("2d");
    const tiere = el.querySelector(".pyb-tiere");
    let W = { D: [], hinter: "", T: [] };
    let gitter = !!o.gitter;
    const weite = o.weite || 400;
    let zoom = 1;
    let zahlen = 0;
    let [bb, hh, m] = [0, 0, 1];
    let nr = 0;

    const mass = () => {
      [bb, hh] = [el.clientWidth, el.clientHeight];
      m = Math.min(bb / weite, hh / (weite * 0.75)) / zoom || 1;
    };
    const X = x => bb / 2 + x * m;
    const Y = y => hh / 2 - y * m;
    function eins(d, p = 1) {
      s.lineCap = s.lineJoin = "round";
      if (d.a == "strich") {
        const [a, b] = d.P;
        s.strokeStyle = d.farbe;
        s.lineWidth = Math.max(1.1, d.dicke * m);
        s.beginPath();
        s.moveTo(X(a[0]), Y(a[1]));
        s.lineTo(X(a[0] + (b[0] - a[0]) * p), Y(a[1] + (b[1] - a[1]) * p));
        s.stroke();
      }
      if (d.a == "flaeche") {
        s.fillStyle = d.farbe;
        s.beginPath();
        d.P.forEach((q, i) => s[i ? "lineTo" : "moveTo"](X(q[0]), Y(q[1])));
        s.fill("evenodd");
      }
      if (d.a == "punkt") {
        s.fillStyle = d.farbe;
        s.beginPath();
        s.arc(X(d.x), Y(d.y), Math.max(1, (d.d / 2) * m), 0, 7);
        s.fill();
      }
      if (d.a == "text") {
        s.fillStyle = d.farbe;
        s.font = `${d.fett ? 700 : 400} ${Math.max(8, d.g * 1.3 * m)}px Poppins, sans-serif`;
        s.textAlign = d.wo == "center" ? "center" : d.wo == "right" ? "right" : "left";
        s.fillText(d.t, X(d.x), Y(d.y) - 2);
      }
      if (d.a == "stempel") {
        s.save();
        s.translate(X(d.x), Y(d.y));
        s.rotate(-d.w * DEG);
        s.fillStyle = d.farbe;
        s.beginPath();
        s.ellipse(0, 0, 9 * m, 7 * m, 0, 0, 7);
        s.fill();
        s.restore();
      }
    }
    function alles(ohneTiere) {
      const f = devicePixelRatio || 1;
      mass();
      if (cv.width != Math.round(bb * f) || cv.height != Math.round(hh * f)) {
        cv.width = Math.round(bb * f);
        cv.height = Math.round(hh * f);
      }
      s.setTransform(f, 0, 0, f, 0, 0);
      s.fillStyle = W.hinter || "#fff";
      s.fillRect(0, 0, bb, hh);
      if (gitter) netz();
      if (o.vorlage) {
        // Die Vorlage liegt hellgrau darunter
        s.setLineDash([7, 6]);
        o.vorlage.forEach(d =>
          eins(d.a == "strich" ? { ...d, farbe: "#a9b9c2", dicke: 3 } : { ...d, farbe: "#e6ecef" }),
        );
        s.setLineDash([]);
      }
      W.D.forEach(d => eins(d));
      if (!ohneTiere) kroeten();
    }
    function netz() {
      const w = 50;
      s.lineWidth = 1;
      s.font = "600 11px Poppins, sans-serif";
      s.textAlign = "left";
      for (let x = Math.floor(-bb / 2 / m / w) * w; x <= bb / 2 / m; x += w) {
        s.strokeStyle = x ? "#d6e3ea" : "#8fb3c4";
        s.beginPath();
        s.moveTo(X(x), 0);
        s.lineTo(X(x), hh);
        s.stroke();
        s.fillStyle = "#6b8794";
        if (x && x % 100 == 0) s.fillText(x, X(x) + 3, Y(0) - 3);
      }
      for (let y = Math.floor(-hh / 2 / m / w) * w; y <= hh / 2 / m; y += w) {
        s.strokeStyle = y ? "#d6e3ea" : "#8fb3c4";
        s.beginPath();
        s.moveTo(0, Y(y));
        s.lineTo(bb, Y(y));
        s.stroke();
        if (y && y % 100 == 0) s.fillText(y, X(0) + 3, Y(y) - 3);
      }
    }
    const setzeTier = (i, x, y, w, da) => {
      let b = tiere.children[i];
      if (!b) {
        b = document.createElement("img");
        b.src = bild("hilde-oben");
        b.alt = "";
        tiere.append(b);
      }
      b.hidden = !da;
      const g = Math.max(0.55, Math.min(1.25, Math.sqrt(m)));
      b.style.transform = `translate(${X(x)}px,${Y(y)}px) translate(-50%,-50%) rotate(${-w}deg) scale(${g})`;
    };
    const kroeten = () => {
      const T = W.T.length ? W.T : [{ x: 0, y: 0, w: 0, da: true }];
      T.forEach((t, i) => setzeTier(i, t.x, t.y, t.w, t.da));
      while (tiere.children.length > T.length) tiere.lastChild.remove();
    };
    // Passt die Zeichnung nicht mehr ins Bild, wird alles kleiner
    function passt(x, y) {
      const f = Math.max(Math.abs(x) / (bb / 2 / m - 14 / m), Math.abs(y) / (hh / 2 / m - 14 / m));
      if (f <= 1 || !Number.isFinite(f)) return true;
      zoom *= Math.min(f * 1.12, 60);
      return false;
    }
    el.querySelector(".pyb-gitter").onclick = e => {
      gitter = !gitter;
      e.target.setAttribute("aria-pressed", gitter);
      alles();
    };
    el.querySelector(".pyb-bild").onclick = () => {
      const a = document.createElement("a");
      a.href = cv.toDataURL("image/png");
      a.download = "Hildes Bild.png";
      a.click();
    };
    const B = {
      neu() {
        nr++;
        W = { D: [], hinter: "", T: [] };
        zoom = 1;
        zahlen = 0;
        mass();
        o.vorlage?.forEach(d => (d.P || [[d.x, d.y]]).forEach(p => passt(...p) || mass()));
        alles();
      },
      async ereignis(e, ms) {
        W = e.W;
        const ich = nr;
        const i = e.t.nr;
        const noch = () => ich == nr;
        // speed(0) oder schon sehr viele Schritte: ohne Bewegung zeichnen
        zahlen++;
        const eile = e.t.tempo == 0 || zahlen > 400;
        if (e.was == "gehe") {
          if (!passt(e.t.x, e.t.y)) {
            alles(true);
            setzeTier(i, e.t.x, e.t.y, e.t.w, e.t.da);
            return;
          }
          const [a, b] = [e.von, [e.t.x, e.t.y]];
          const zeit = eile ? 0 : ms * e.zeit;
          let alt = 0;
          await laufe(
            zeit,
            p => {
              const [x, y] = [a[0] + (b[0] - a[0]) * p, a[1] + (b[1] - a[1]) * p];
              if (e.strich)
                eins({
                  ...e.strich,
                  P: [
                    [a[0] + (b[0] - a[0]) * alt, a[1] + (b[1] - a[1]) * alt],
                    [x, y],
                  ],
                });
              alt = p;
              if (zeit || !eile || zahlen % 8 == 0) setzeTier(i, x, y, e.t.w, e.t.da);
            },
            noch,
          );
          if (!noch()) return;
          // Ab und zu kurz warten, damit man beim Zeichnen zusehen kann. Je mehr Striche, desto seltener
          if (!zeit && zahlen % (zahlen < 200 ? 3 : 8) == 0)
            await new Promise(ja => requestAnimationFrame(ja));
          return;
        }
        if (e.was == "drehe") {
          await laufe(eile ? 0 : ms * 0.7, p => setzeTier(i, e.t.x, e.t.y, e.von + e.um * p, e.t.da), noch);
          return;
        }
        if (e.was == "male") {
          const d = W.D.at(-1);
          if (d && d.a != "strich") eins(d);
          kroeten();
          return;
        }
        alles();
      },
      // Lauf zu Ende: noch einmal sauber zeichnen
      fertig() {
        alles();
      },
      passe: () => alles(),
      weg() {
        nr++;
      },
    };
    B.neu();
    // Wird der Platz größer oder kleiner, muss neu gezeichnet werden
    if (typeof ResizeObserver != "undefined") {
      const w = new ResizeObserver(() => (W.D.length ? alles() : B.neu()));
      w.observe(el);
      const weg = B.weg;
      B.weg = () => {
        w.disconnect();
        weg();
      };
    }
    return B;
  }

  /* ---------- Happs ---------- */
  const C = 60; // Größe eines Feldes
  function happsBild(el, o) {
    kleide(el, "happs");
    let nr = 0;
    let H = null;
    let teile = {};
    let grad = 0;
    function neu(karte = o.karte) {
      nr++;
      o.karte = karte;
      const K = KARTE(karte);
      H = { K, ...K.start };
      zeichne(K);
    }
    function zeichne(K) {
      const wahl = (x, y, n) => (x * 7 + y * 13 + x * y * 3) % n;
      const boden = [];
      const oben = [];
      K.Z.forEach((z, y) =>
        z.forEach((c, x) => {
          if (c == "_") return;
          const p = `x="${x * C}" y="${y * C}" width="${C}" height="${C}"`;
          boden.push(`<rect class="pyb-feld${c == "#" ? " stein" : ""}${(x + y) % 2 ? " b" : ""}" ${p}/>`);
          if (c == "#") oben.push(`<image href="${bild(["stein", "farn", "stein2"][wahl(x, y, 3)])}" ${p}/>`);
          if (c == "F") oben.push(`<image href="${bild("ladestation")}" ${p}/>`);
        }),
      );
      const T = K.tiere.map(
        (t, i) =>
          `<g class="pyb-tier${t.schlaeft ? " schlaeft" : ""}" data-i="${i}"><image href="${bild(["gast-gecko", "gast-schlange", "gast-frosch", "gast-kroete"][wahl(t.x, t.y, 4)] + (t.schlaeft ? "-schlaeft" : ""))}" x="${t.x * C}" y="${t.y * C}" width="${C}" height="${C}"/>${t.schlaeft ? "" : `<image class="pyb-hunger" href="${bild("hunger")}" x="${t.x * C + 32}" y="${t.y * C - 8}" width="30" height="30"/><image class="pyb-satt" href="${bild("satt")}" x="${t.x * C + 32}" y="${t.y * C - 8}" width="30" height="30"/>`}</g>`,
      );
      grad = (K.start.r - 1) * 90;
      el.innerHTML = `<svg viewBox="-3 -10 ${K.b * C + 6} ${K.h * C + 13}" role="img" aria-label="Karte mit Happs, dem Futterroboter">${boden.join("")}<path class="pyb-spur"/>${oben.join("")}${T.join("")}<g class="pyb-robo"><image href="${bild("happs-oben")}" x="${-C / 2}" y="${-C / 2}" width="${C}" height="${C}"/></g></svg>`;
      teile = { robo: el.querySelector(".pyb-robo"), spur: el.querySelector(".pyb-spur") };
      steh(K.start.x, K.start.y, grad);
    }
    const mitte = v => v * C + C / 2;
    const steh = (x, y, w) =>
      teile.robo.setAttribute("transform", `translate(${mitte(x)} ${mitte(y)}) rotate(${w})`);
    const B = {
      neu,
      async ereignis(e, ms) {
        const ich = nr;
        const noch = () => ich == nr;
        H = e.H;
        const g0 = grad;
        if (e.was == "fahre") {
          const [ax, ay] = e.von;
          await laufe(ms, p => steh(ax + (H.x - ax) * p, ay + (H.y - ay) * p, grad), noch);
          if (noch())
            teile.spur.setAttribute("d", "M" + H.wege.map(([x, y]) => `${mitte(x)} ${mitte(y)}`).join("L"));
        }
        if (e.was == "wende") {
          grad = g0 + e.um;
          await laufe(ms * 0.8, p => steh(H.x, H.y, g0 + e.um * p), noch);
        }
        if (e.was == "stoss") {
          const [dx, dy] = RICHTUNG[H.r];
          await laufe(
            260,
            p => steh(H.x + dx * 0.22 * Math.sin(p * 3.14), H.y + dy * 0.22 * Math.sin(p * 3.14), grad),
            noch,
          );
          if (noch()) teile.robo.classList.add("stoss");
        }
        if (e.was == "karte") zeichne(H.K);
        if (e.was == "fuettern") {
          el.querySelector(`[data-i="${H.K.tiere.indexOf(e.t)}"]`)?.classList.add("satt");
          await laufe(ms * 0.8, () => {}, noch);
        }
      },
      fertig() {},
      passe() {},
      weg() {
        nr++;
      },
    };
    neu();
    return B;
  }

  /* ---------- Bärbels Terrarium ---------- */
  function waermeBild(el) {
    kleide(el, "waerme");
    let nr = 0;
    const [B0, H0, TAG] = [240, 150, 96];
    const y = t => H0 - ((t - 14) / 36) * H0;
    const x = i => (i / TAG) * B0;
    el.innerHTML = `<div class="pyb-box"><img class="pyb-baerbel" src="${bild("baerbel-wohl")}" alt=""><img class="pyb-lampe" src="${bild("lampe-aus")}" alt=""><b class="pyb-grad"></b></div><svg viewBox="-36 -10 ${B0 + 62} ${H0 + 36}" role="img" aria-label="Temperatur im Lauf des Tages"><rect class="pyb-gut" x="0" y="${y(34)}" width="${B0}" height="${y(28) - y(34)}"/>${[20, 28, 34, 45].map(t => `<path class="pyb-linie" d="M0 ${y(t)}H${B0}"/><text x="-6" y="${y(t) + 5}" text-anchor="end">${t}°</text>`).join("")}${[0, 6, 12, 18, 24].map(h => `<text x="${x(h * 4)}" y="${H0 + 20}" text-anchor="middle">${h}${h == 24 ? " Uhr" : ""}</text>`).join("")}<path class="pyb-an"/><path class="pyb-kurve"/><circle class="pyb-jetzt" r="5"/></svg>`;
    const q = s => el.querySelector(s);
    const zeig = W => {
      q(".pyb-grad").textContent = W.t + " °C";
      const wie = W.t < W.von ? "kalt" : W.t > W.bis ? "heiss" : "wohl";
      const neu = bild("baerbel-" + wie);
      if (q(".pyb-baerbel").getAttribute("src") != neu) q(".pyb-baerbel").src = neu;
      q(".pyb-lampe").src = bild(W.an ? "lampe-an" : "lampe-aus");
      el.classList.toggle("an", W.an);
      const ab = Math.max(0, W.K.length - 1 - TAG);
      const P = W.K.slice(ab);
      q(".pyb-kurve").setAttribute(
        "d",
        "M" + P.map(([t], i) => `${x(i).toFixed(1)} ${y(Math.min(50, t)).toFixed(1)}`).join("L"),
      );
      q(".pyb-an").setAttribute(
        "d",
        P.map(([, an], i) => (an && i ? `M${x(i - 1).toFixed(1)} ${H0 - 3}H${x(i).toFixed(1)}` : "")).join(
          "",
        ),
      );
      q(".pyb-jetzt").setAttribute("cx", x(P.length - 1));
      q(".pyb-jetzt").setAttribute("cy", y(Math.min(50, W.t)));
    };
    const B = {
      neu() {
        nr++;
        zeig({ t: 22, an: false, K: [[22, false]], von: 28, bis: 34 });
      },
      async ereignis(e, ms) {
        const ich = nr;
        zeig(e.W);
        await laufe(
          e.was == "warten" ? Math.min(ms * 0.35, 260) : 0,
          () => {},
          () => ich == nr,
        );
      },
      fertig() {},
      passe() {},
      weg() {
        nr++;
      },
    };
    B.neu();
    return B;
  }

  const neu = (art, el, o = {}) => ({ hilde: hildeBild, happs: happsBild, waerme: waermeBild })[art](el, o);
  return { neu, gleich, ecken, KARTE, happsFehlt, waermeFehlt, FARBEN, bild };
})();
PY.buehne = BUEHNE;
