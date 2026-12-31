/* Python-Werkstatt, Teil 6: Struktogramm, Programmablaufplan, Pseudocode und Python-Gerüst.

   Ein Plan ist eine Liste von Teilen: [{ name: "Hauptprogramm", S: [Bausteine] }, …]. Bausteine sind:
     { a: "tu", t }            Anweisung            { a: "ein", t }  Eingabe        { a: "aus", t }  Ausgabe
     { a: "ruf", t }           eigenes Unterprogramm
     { a: "wenn", t, ja: [], nein: [] }             { a: "mal", t, S: [] }          { a: "solange", t, S: [] }
     { a: "raus", t }          Schleife oder Funktion verlassen
   z ist die Zeile im Programm, id ein Name für den Planer (planer.js).

   PLAN.ausPython(Baum, Text, { worte: true })    aus einem Programm. Ohne worte steht der Python-Text darin
   PLAN.struktogramm(Plan, { breite, luecken })   SVG-Text. luecken: true zeigt Stellen zum Einfügen
   PLAN.ablauf(Plan)                              SVG-Text
   PLAN.pseudo(Plan)                              Zeilen mit Einrückung
   PLAN.geruest(Plan)                             Python mit Lücken und Kommentaren
   PLAN.bild(SVG, Name)                           als PNG-Bild speichern */
const PLAN = (() => {
  const esc = t =>
    String(t).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

  /* ---------- Aus Python wird Deutsch ---------- */
  // Rechenzeichen und Wörter übersetzen, aber nicht in Texten
  // prettier-ignore
  const ZEICHEN = { "==": "=", "!=": "≠", ">=": "≥", "<=": "≤", and: "und", or: "oder", not: "nicht", True: "wahr", False: "falsch", "%": "mod", "//": "div" };
  const deutsch = t =>
    t.replace(
      /([rf]?"(?:[^"\\]|\\.)*"|[rf]?'(?:[^'\\]|\\.)*')|==|!=|>=|<=|\/\/|%|\b(?:and|or|not|True|False)\b/g,
      (m, text) => (text ? text.replace(/^[rf]/, "") : ZEICHEN[m]),
    );

  // Aufrufe, für die es einen guten deutschen Satz gibt. a sind die Werte als Text, x steht vor dem Punkt
  const RUF = {
    forward: a => `Gehe ${a} vorwärts`,
    backward: a => `Gehe ${a} rückwärts`,
    left: a => `Drehe dich ${a}° nach links`,
    right: a => `Drehe dich ${a}° nach rechts`,
    penup: () => "Stift hoch",
    pendown: () => "Stift runter",
    pencolor: a => `Stiftfarbe ${a}`,
    fillcolor: a => `Füllfarbe ${a}`,
    color: a => `Farbe ${a}`,
    pensize: a => `Stiftdicke ${a}`,
    circle: a => `Zeichne einen Kreis mit Radius ${a}`,
    dot: a => `Zeichne einen Punkt mit Größe ${a}`,
    goto: a => `Gehe zu (${a})`,
    begin_fill: () => "Fang an zu füllen",
    end_fill: () => "Hör auf zu füllen",
    write: a => `Schreibe ${a}`,
    bgcolor: a => `Hintergrund ${a}`,
    hideturtle: () => "Schildkröte verstecken",
    showturtle: () => "Schildkröte zeigen",
    speed: a => `Tempo ${a}`,
    sleep: a => `Warte ${a} Sekunden`,
    vor: a => (a ? `Fahre ${a} Felder vor` : "Fahre ein Feld vor"),
    links: () => "Drehe dich nach links",
    rechts: () => "Drehe dich nach rechts",
    fuettern: () => "Füttere das Tier",
    nimm: () => "Nimm das Futter auf",
    lampe_an: () => "Lampe an",
    lampe_aus: () => "Lampe aus",
    append: (a, x) => `Hänge ${a} an ${x} an`,
    remove: (a, x) => `Entferne ${a} aus ${x}`,
    sort: (a, x) => `Sortiere ${x}`,
    insert: (a, x) => `Füge in ${x} ein: ${a}`,
  };
  // Fragen an Happs: [ja, nein], beides als Frage und dahinter für „Solange …“
  // prettier-ignore
  const FRAGE = {
    frei: ["Ist vorne frei?", "Ist vorne ein Stein?", "vorne frei ist", "vorne ein Stein ist"],
    links_frei: ["Ist links frei?", "Ist links ein Stein?", "links frei ist", "links ein Stein ist"],
    rechts_frei: ["Ist rechts frei?", "Ist rechts ein Stein?", "rechts frei ist", "rechts ein Stein ist"],
    hungrig: ["Hat hier jemand Hunger?", "Hat hier niemand Hunger?", "hier jemand Hunger hat", "hier niemand Hunger hat"],
    am_ziel: ["Schon am Ziel?", "Noch nicht am Ziel?", "Happs am Ziel ist", "Happs nicht am Ziel ist"],
  };
  // prettier-ignore
  const GLEICH = { fd: "forward", bk: "backward", back: "backward", lt: "left", rt: "right", up: "penup", pu: "penup", down: "pendown", pd: "pendown", width: "pensize", setpos: "goto", setposition: "goto" };

  function ausPython(baum, text, { worte = true } = {}) {
    const Z = text.split("\n");
    const roh = k => PY.stueck(k, Z).trim();
    const eigene = new Set();
    PY.jeder(baum.rumpf, k => {
      if (k.t == "def") eigene.add(k.n);
    });
    const satz = (k, form = 0) => {
      if (!worte) return roh(k);
      const x = k.t == "nicht" ? k.x : k;
      const F = x.t == "ruf" && x.f.t == "name" && !eigene.has(x.f.n) && FRAGE[x.f.n];
      if (F) return F[form + (x == k ? 0 : 1)];
      return deutsch(roh(k)).replace(/\b(temperatur)\(\)/g, (_, n) => (eigene.has(n) ? _ : "Temperatur"));
    };
    const werte = k => k.a.map(satz).join(", ");
    const eingabe = x => {
      for (let y = x; y?.t == "ruf"; y = y.a[0]) if (y.f.n == "input") return true;
      return false;
    };
    const benutzt = (n, S) => {
      let da = false;
      PY.jeder(S, x => {
        if (x.t == "name" && x.n == n) da = true;
      });
      return da;
    };
    // Grenze einer Zählschleife: range(5) endet bei 4, range(n) bei n − 1
    const letzte = k =>
      k.t == "zahl"
        ? String(Number(k.w) - 1)
        : k.t == "zwei" && k.op == "+" && k.r.t == "zahl" && k.r.w == 1
          ? satz(k.l)
          : `${satz(k)} − 1`;

    const schleife = k => {
      const w = k.womit;
      if (!worte) return roh(k.ziel) + " in " + roh(w);
      const n = k.ziel.t == "name" ? k.ziel.n : roh(k.ziel);
      if (w.t == "ruf" && w.f.n == "range" && !w.k.length && w.a.length) {
        const [a, b, s] = w.a;
        if (!b && !benutzt(n, k.rumpf)) return `Wiederhole ${satz(a)}-mal`;
        const von = b ? satz(a) : "0";
        if (s?.t == "eins" && s.op == "-") return `Für ${n} von ${von} runter bis über ${satz(b)}`;
        return `Für ${n} von ${von} bis ${letzte(b || a)}${s ? `, immer ${satz(s)} weiter` : ""}`;
      }
      return `Für jedes ${n} in ${satz(w)}`;
    };

    const eine = k => {
      const da = { z: k.z };
      switch (k.t) {
        case "setze": {
          const n = k.ziele.map(roh).join(" und ");
          if (eingabe(k.wert)) return { ...da, a: "ein", t: worte ? `Eingabe: ${n}` : roh(k) };
          return { ...da, a: "tu", t: worte ? `Setze ${n} auf ${satz(k.wert)}` : roh(k) };
        }
        case "aendere": {
          const n = roh(k.ziel);
          const w = satz(k.wert);
          const t = {
            "+": `Erhöhe ${n} um ${w}`,
            "-": `Verringere ${n} um ${w}`,
            "*": `Multipliziere ${n} mit ${w}`,
            "/": `Teile ${n} durch ${w}`,
          }[k.op];
          return { ...da, a: "tu", t: worte && t ? t : roh(k) };
        }
        case "ausdruck": {
          const x = k.x;
          if (x.t == "text") return null; // Erklärung zu einer Funktion
          if (x.t == "ruf") {
            const n = x.f.n;
            if (x.f.t == "name" && n == "print")
              return {
                ...da,
                a: "aus",
                t: worte ? (x.a.length ? `Ausgabe: ${werte(x)}` : "Ausgabe: leere Zeile") : roh(k),
              };
            if (n == "input") return { ...da, a: "ein", t: worte ? "Warte auf die Eingabetaste" : roh(k) };
            if (x.f.t == "name" && eigene.has(n))
              return { ...da, a: "ruf", t: worte ? deutsch(roh(x)) : roh(x) };
            const f = RUF[GLEICH[n] || n];
            if (worte && f) return { ...da, a: "tu", t: f(werte(x), x.f.t == "punkt" ? roh(x.f.x) : "") };
          }
          return { ...da, a: "tu", t: satz(x) };
        }
        case "wenn": {
          const baue = i => ({
            a: "wenn",
            z: k.faelle[i].z,
            t: satz(k.faelle[i].wenn),
            ja: block(k.faelle[i].rumpf),
            nein: i + 1 < k.faelle.length ? [baue(i + 1)] : k.sonst ? block(k.sonst) : [],
            sonst: k.sonstKopf?.z,
          });
          return baue(0);
        }
        case "solange":
          return {
            ...da,
            a: "solange",
            t: worte
              ? k.wenn.t == "wahr" && k.wenn.w === true
                ? "Wiederhole immer wieder"
                : `Solange ${satz(k.wenn, 2)}`
              : `while ${roh(k.wenn)}`,
            f: satz(k.wenn), // steht im Ablaufplan in der Raute
            S: block(k.rumpf),
          };
        case "fuer":
          return { ...da, a: "mal", t: worte ? schleife(k) : `for ${schleife(k)}`, S: block(k.rumpf) };
        case "gib":
          return { ...da, a: "raus", t: worte ? (k.wert ? `Rückgabe: ${satz(k.wert)}` : "Zurück") : roh(k) };
        case "raus":
          return { ...da, a: "raus", t: worte ? "Schleife verlassen" : "break" };
        case "weiter":
          return { ...da, a: "raus", t: worte ? "Nächste Runde" : "continue" };
        case "versuche":
          return {
            a: "wenn",
            z: k.z,
            t: worte ? "Klappt es?" : "try",
            ja: block(k.rumpf),
            nein: k.faenge.flatMap(f => block(f.rumpf)),
          };
        case "def":
        case "klasse":
        case "import":
        case "aus":
        case "global":
        case "nichts":
          return null;
      }
      return { ...da, a: "tu", t: roh(k) };
    };
    const block = S => S.map(eine).filter(Boolean);

    const T = [];
    const def = (S, vor = "") =>
      S.forEach(k => {
        if (k.t == "def") {
          T.push({
            name: vor + (Z[k.z - 1].match(/def\s+(.*?)\s*:\s*(#.*)?$/)?.[1] || k.n),
            z: k.z,
            S: block(k.rumpf),
          });
          def(k.rumpf);
        }
        if (k.t == "klasse") def(k.rumpf, k.n + ".");
      });
    def(baum.rumpf);
    const H = block(baum.rumpf);
    if (H.length || !T.length) T.unshift({ name: T.length ? "Hauptprogramm" : "", S: H });
    return T;
  }

  /* ---------- Text messen und umbrechen ---------- */
  const FS = 15;
  const ZH = 19;
  const SCHRIFT = "Poppins, Arial, sans-serif";
  let stift = null;
  const lang = (t, fs = FS) => {
    if (typeof document == "undefined") return t.length * fs * 0.56;
    stift = stift || document.createElement("canvas").getContext("2d");
    stift.font = `400 ${fs}px ${SCHRIFT}`;
    return stift.measureText(t).width;
  };
  function umbruch(t, breite) {
    const Z = [];
    let z = "";
    const dazu = w => {
      const neu = z ? z + " " + w : w;
      if (lang(neu) <= breite || !z) z = neu;
      else {
        Z.push(z);
        z = w;
      }
      // Ein einzelnes Wort ist zu lang: mitten im Wort trennen
      while (lang(z) > breite && z.length > 3) {
        let n = z.length - 1;
        while (n > 2 && lang(z.slice(0, n)) > breite) n--;
        Z.push(z.slice(0, n));
        z = z.slice(n);
      }
    };
    String(t).split(" ").forEach(dazu);
    Z.push(z);
    return Z;
  }
  // So schmal wie möglich, ohne dass es mehr Zeilen werden. Sonst steht am Ende oft ein einzelnes Zeichen
  function gleichmaessig(t, breite) {
    let Z = umbruch(t, breite);
    if (Z.length > 1)
      for (let b = breite - 6; b > breite * 0.4; b -= 6) {
        const neu = umbruch(t, b);
        if (neu.length > Z.length || neu.join(" ") != t) break;
        Z = neu;
      }
    return Z;
  }
  // x darf auch eine Funktion sein, die für jede Zeile die Mitte angibt
  const text = (Z, x, y, wo = "middle", k = "") =>
    `<text${k ? ` class="${k}"` : ""} text-anchor="${wo}">${Z.map((t, i) => `<tspan x="${(typeof x == "function" ? x(i) : x).toFixed(1)}" y="${(y + i * ZH).toFixed(1)}">${esc(t)}</tspan>`).join("")}</text>`;

  /* ---------- Struktogramm ---------- */
  const spalten = S =>
    Math.max(
      1,
      ...S.map(k => (k.a == "wenn" ? spalten(k.ja) + spalten(k.nein) : k.S ? spalten(k.S) + 0.15 : 1)),
    );

  function struktogramm(T, { breite = 420, luecken = false, titel = true } = {}) {
    const LEER = luecken ? 40 : 28;
    // Am Ende einer Schleife treffen sich mehrere Einfügestellen: „noch in der Schleife“ und „danach“. Damit man sie
    // unterscheiden kann, rücken sie auseinander. tief: So viele Kästen enden mit diesem Baustein
    const tief = k =>
      k.S || k.ja ? 1 + Math.max(...[k.S, k.ja, k.nein].map(S => (S?.length ? tief(S.at(-1)) : 0))) : 0;
    // w ist die Breite, pfad die Stelle im Plan, zum Beispiel "0.2.ja". ueber: So viele Kästen außen herum enden hier auch
    const reihe = (S, w, pfad, ueber = 0) => {
      const E = S.map((k, i) => eins(k, w, `${pfad}.${i}`, 1 + (i == S.length - 1 ? ueber : 0)));
      return {
        h: E.reduce((n, e) => n + e.h, 0) || LEER,
        z(x, oben, H) {
          if (!E.length)
            return (
              `<g class="pyp-leer"><rect x="${x}" y="${oben}" width="${w}" height="${H}"/>${luecken ? "" : text(["∅"], x + w / 2, oben + H / 2 + 5)}</g>` +
              (luecken ? stelle(x, w, oben + H / 2, `${pfad}.0`, H - 4) : "")
            );
          let y = oben;
          let t = "";
          const O = [];
          E.forEach((e, i) => {
            const h = i == E.length - 1 ? H - (y - oben) : e.h; // der letzte füllt den Platz bis unten
            O.push(y);
            t += e.z(x, y, h);
            y += h;
          });
          if (!luecken) return t;
          const rueck = i => ((i ? tief(S[i - 1]) : 0) - (i == S.length ? ueber : 0)) * 9;
          return t + [...O, y].map((o, i) => stelle(x, w, o + rueck(i), `${pfad}.${i}`)).join("");
        },
      };
    };
    // Hier kann man etwas einfügen
    const stelle = (x, w, y, wo, h = 16) =>
      `<g class="pyp-luecke" data-wo="${wo}"><rect x="${x + 2}" y="${y - h / 2}" width="${w - 4}" height="${h}"/><path d="M${x + 6} ${y}h${w - 12}"/><circle cx="${x + w / 2}" cy="${y}" r="9"/><path d="M${x + w / 2 - 5} ${y}h10M${x + w / 2} ${y - 5}v10"/></g>`;
    const rahmen = (k, pfad, innen) =>
      `<g class="pyp pyp-${k.a}" data-p="${pfad}"${k.z ? ` data-z="${k.z}"` : ""}>${innen}</g>`;

    function eins(k, w, pfad, ueber) {
      if (k.a == "wenn") {
        const [a, b] = [spalten(k.ja), spalten(k.nein)];
        const wl = Math.round(w * Math.min(0.68, Math.max(0.32, a / (a + b))));
        // Die Bedingung steht in einem Dreieck, das nach unten schmaler wird. Der Kopf wird so hoch, dass sie hineinpasst
        const p = wl / w;
        let Z;
        let kopf;
        const f = (i, unten) => (19 + i * ZH + unten) / kopf;
        for (let mehr = 0; mehr <= 90; mehr += 6) {
          Z = gleichmaessig(k.t, w * 0.7);
          kopf = Z.length * ZH + 32 + mehr;
          if (Z.every((t, i) => lang(t) + 10 <= w * (1 - f(i, 3)))) break;
        }
        const mitte = i => (w * (1 - f(i, -5) + 2 * p * f(i, -5))) / 2;
        const [J, N] = [reihe(k.ja, wl, pfad + ".ja", ueber), reihe(k.nein, w - wl, pfad + ".nein", ueber)];
        return {
          h: kopf + Math.max(J.h, N.h),
          z(x, y, H) {
            const m = x + wl;
            const u = y + kopf;
            return (
              rahmen(
                k,
                pfad,
                `<rect x="${x}" y="${y}" width="${w}" height="${kopf}"/><path d="M${x} ${y}L${m} ${u}L${x + w} ${y}" fill="none"/>${text(Z, i => x + mitte(i), y + 19)}${text(["ja"], x + 8, u - 8, "start", "pyp-j")}${text(["nein"], x + w - 8, u - 8, "end", "pyp-j")}`,
              ) +
              J.z(x, u, H - kopf) +
              N.z(m, u, H - kopf)
            );
          },
        };
      }
      if (k.S) {
        const Z = umbruch(k.t, w - 20);
        const kopf = Z.length * ZH + 13;
        const R = reihe(k.S, w - 22, pfad + ".S", ueber);
        return {
          h: kopf + R.h,
          z(x, y, H) {
            return (
              rahmen(
                k,
                pfad,
                `<path d="M${x} ${y}h${w}v${kopf}h${22 - w}v${H - kopf}h-22z"/>${text(Z, x + 10, y + 20, "start")}`,
              ) + R.z(x + 22, y + kopf, H - kopf)
            );
          },
        };
      }
      const rand = k.a == "ruf" ? 24 : k.a == "raus" ? 26 : 10;
      const Z = umbruch(k.t || " ", w - rand - 10);
      return {
        h: Z.length * ZH + 13,
        z(x, y, H) {
          const mitte = y + (H - Z.length * ZH) / 2 + 14.5;
          const dazu =
            k.a == "ruf"
              ? `<path d="M${x + 8} ${y}v${H}M${x + w - 8} ${y}v${H}"/>`
              : k.a == "raus"
                ? `<path d="M${x + 16} ${y}L${x} ${y + H / 2}L${x + 16} ${y + H}" fill="none"/>`
                : "";
          return rahmen(
            k,
            pfad,
            `<rect x="${x}" y="${y}" width="${w}" height="${H}"/>${dazu}${text(Z, x + (k.a == "ruf" ? 18 : k.a == "raus" ? 24 : 10), mitte, "start")}`,
          );
        },
      };
    }

    let y = 2;
    let innen = "";
    T.forEach((t, i) => {
      const R = reihe(t.S, breite, `${i}`);
      if (t.name && titel) {
        const Z = umbruch(t.name, breite - 4);
        innen += text(Z, 2, y + 16, "start", "pyp-titel");
        y += Z.length * ZH + 7;
      }
      innen += R.z(2, y, R.h) + `<rect class="pyp-rand" x="2" y="${y}" width="${breite}" height="${R.h}"/>`;
      y += R.h + 20;
    });
    return svg("pyplan-strukto", breite + 4, y - 16 + (luecken ? 26 : 0), innen);
  }

  const svg = (k, w, h, innen) =>
    `<svg class="pyplan ${k}" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${Math.ceil(w)} ${Math.ceil(h)}" width="${Math.ceil(w)}" height="${Math.ceil(h)}" font-family="${SCHRIFT.replace(/"/g, "'")}" font-size="${FS}">${innen}</svg>`;

  /* ---------- Programmablaufplan ----------
     Jeder Teil weiß, wie weit er links (l) und rechts (r) von seiner Mittellinie reicht. zu: Hier geht es nicht weiter. */
  function ablauf(T) {
    const G = 22; // Abstand mit Pfeil
    const linie = (d, pfeil = true) => `<path class="pyp-weg${pfeil ? " pyp-pfeil" : ""}" d="${d}"/>`;
    const gruppe = (k, innen) => `<g class="pyp pyp-${k.a}"${k.z ? ` data-z="${k.z}"` : ""}>${innen}</g>`;

    const reihe = S => {
      const E = S.map(eins);
      if (!E.length)
        return { l: 8, r: 8, h: 12, zu: false, ohne: true, z: (x, y) => linie(`M${x} ${y}v12`, false) };
      const zu = E.at(-1).zu;
      return {
        l: Math.max(...E.map(e => e.l)),
        r: Math.max(...E.map(e => e.r)),
        h: E.reduce((n, e) => n + e.h, 0) + G * (E.length - 1),
        zu,
        ohne: E[0].ohne,
        z(x, y) {
          let t = "";
          E.forEach((e, i) => {
            t += e.z(x, y);
            y += e.h;
            if (i < E.length - 1) {
              if (!e.zu) t += linie(`M${x} ${y}v${G}`, !E[i + 1].ohne);
              y += G;
            }
          });
          return t;
        },
      };
    };

    // Raute oder Sechseck mit Text
    const kopf = (k, art) => {
      const Z = gleichmaessig(k.t, art == "raute" ? 140 : 180);
      const tw = Math.max(...Z.map(t => lang(t)));
      const w = art == "raute" ? Math.max(90, tw * 1.35 + 34) : tw + 44;
      const h = art == "raute" ? Z.length * ZH * 1.25 + 34 : Z.length * ZH + 18;
      return {
        w,
        h,
        z(x, y) {
          const m = y + h / 2;
          const d =
            art == "raute"
              ? `M${x} ${y}L${x + w / 2} ${m}L${x} ${y + h}L${x - w / 2} ${m}z`
              : `M${x - w / 2} ${m}l14 ${-h / 2}h${w - 28}l14 ${h / 2}l-14 ${h / 2}h${28 - w}z`;
          return gruppe(k, `<path d="${d}"/>${text(Z, x, m - ((Z.length - 1) * ZH) / 2 + 5)}`);
        },
      };
    };

    function eins(k) {
      if (k.a == "wenn") {
        const R = kopf(k, "raute");
        if (!k.nein.length || !k.ja.length) {
          // Nur ein Zweig: Er steht in der Mitte, der andere läuft rechts vorbei
          const A = reihe(k.ja.length ? k.ja : k.nein);
          const [mitte, seite] = k.ja.length ? ["ja", "nein"] : ["nein", "ja"];
          const d = Math.max(R.w / 2, A.r) + 20;
          const h = R.h + 24 + A.h + 16;
          return {
            l: Math.max(R.w / 2, A.l),
            r: d + 4,
            h,
            zu: false,
            z(x, y) {
              const m = y + R.h / 2;
              return (
                R.z(x, y) +
                linie(`M${x} ${y + R.h}v24`, !A.ohne) +
                text([mitte], x + 7, y + R.h + 16, "start", "pyp-j") +
                A.z(x, y + R.h + 24) +
                (A.zu ? "" : linie(`M${x} ${y + R.h + 24 + A.h}v16`, false)) +
                linie(`M${x + R.w / 2} ${m}H${x + d}V${y + h}H${x}`, false) +
                text([seite], x + R.w / 2 + 3, m - 6, "start", "pyp-j")
              );
            },
          };
        }
        const [A, B] = [reihe(k.ja), reihe(k.nein)];
        const da = Math.max(A.r + 12, R.w / 2 + 24);
        const db = Math.max(B.l + 12, R.w / 2 + 30);
        // Ab hier beginnen die Zweige. Ist einer so breit, dass er unter die Raute reicht, fängt er erst darunter an
        const u = Math.min(da - A.r, db - B.l) > R.w / 2 - 6 ? R.h / 2 + 30 : R.h + 12;
        const h = u + Math.max(A.h, B.h) + 18;
        return {
          l: da + A.l,
          r: db + B.r,
          h,
          zu: A.zu && B.zu,
          z(x, y) {
            const m = y + R.h / 2;
            return (
              R.z(x, y) +
              linie(`M${x - R.w / 2} ${m}H${x - da}V${y + u}`, !A.ohne) +
              linie(`M${x + R.w / 2} ${m}H${x + db}V${y + u}`, !B.ohne) +
              text(["ja"], x - R.w / 2 - 4, m - 6, "end", "pyp-j") +
              text(["nein"], x + R.w / 2 + 4, m - 6, "start", "pyp-j") +
              A.z(x - da, y + u) +
              B.z(x + db, y + u) +
              (A.zu ? "" : linie(`M${x - da} ${y + u + A.h}V${y + h}H${x}`, false)) +
              (B.zu ? "" : linie(`M${x + db} ${y + u + B.h}V${y + h}H${x}`, false))
            );
          },
        };
      }
      if (k.S) {
        const immer = k.t == "Wiederhole immer wieder" || k.t == "while True";
        const R = kopf(
          immer ? k : { ...k, t: k.f || k.t.replace(/^(Solange|while) /, "") },
          k.a == "mal" || immer ? "sechs" : "raute",
        );
        const A = reihe(k.S);
        const dl = Math.max(R.w / 2, A.l) + 18;
        const dr = Math.max(R.w / 2, A.r) + 20;
        const h = 12 + R.h + 24 + A.h + 14 + 16;
        return {
          l: dl + 3,
          r: immer ? Math.max(R.w / 2, A.r) : dr + 3,
          h,
          zu: false,
          ohne: true, // Der Pfeil steht erst unter der Stelle, an der die Schleife zurückkommt
          z(x, y) {
            const o = y + 12;
            const m = o + R.h / 2;
            const u = o + R.h + 24 + A.h;
            return (
              linie(`M${x} ${y}V${o}`) +
              R.z(x, o) +
              linie(`M${x} ${o + R.h}v24`, !A.ohne) +
              (immer
                ? ""
                : text([k.a == "mal" ? "nächste Runde" : "ja"], x + 7, o + R.h + 16, "start", "pyp-j")) +
              A.z(x, o + R.h + 24) +
              (A.zu ? "" : linie(`M${x} ${u}v10H${x - dl}V${y + 3}H${x - 3}`)) +
              (immer
                ? linie(`M${x} ${y + h}v0`, false)
                : linie(`M${x + R.w / 2} ${m}H${x + dr}V${y + h}H${x}`, false) +
                  text([k.a == "mal" ? "fertig" : "nein"], x + R.w / 2 + 4, m - 6, "start", "pyp-j"))
            );
          },
        };
      }
      const Z = gleichmaessig(k.t || " ", 200);
      const w = Math.max(
        70,
        Math.max(...Z.map(t => lang(t))) + (k.a == "ein" || k.a == "aus" ? 44 : k.a == "ruf" ? 40 : 26),
      );
      const h = Z.length * ZH + 16;
      return {
        l: w / 2,
        r: w / 2,
        h,
        zu: k.a == "raus",
        z(x, y) {
          const s = x - w / 2;
          const d =
            k.a == "ein" || k.a == "aus"
              ? `<path d="M${s + 12} ${y}h${w - 12}l-12 ${h}h${12 - w}z"/>`
              : `<rect x="${s}" y="${y}" width="${w}" height="${h}"${k.a == "raus" ? ` rx="${h / 2}"` : ""}/>${k.a == "ruf" ? `<path d="M${s + 8} ${y}v${h}M${s + w - 8} ${y}v${h}"/>` : ""}`;
          return gruppe(k, d + text(Z, x, y + 21));
        },
      };
    }

    const oval = (t, x, y) => {
      const w = lang(t) + 36;
      return `<g class="pyp-ende"><rect x="${x - w / 2}" y="${y}" width="${w}" height="32" rx="16"/>${text([t], x, y + 21)}</g>`;
    };
    let y = 4;
    let innen = "";
    let breit = 0;
    const R = T.map(t => reihe(t.S));
    const L = Math.max(...R.map((r, i) => Math.max(r.l, lang(T[i].name || "Start") / 2 + 20))) + 6;
    T.forEach((t, i) => {
      const r = R[i];
      innen +=
        oval(t.name && t.name != "Hauptprogramm" ? t.name : "Start", L, y) +
        linie(`M${L} ${y + 32}v${G}`, !r.ohne);
      y += 32 + G;
      innen += r.z(L, y);
      y += r.h;
      if (!r.zu) {
        innen += linie(`M${L} ${y}v${G}`) + oval("Ende", L, y + G);
        y += G + 32;
      }
      y += 34;
      breit = Math.max(breit, L + r.r + 6, L + lang(t.name || "Start") / 2 + 26);
    });
    return svg(
      "pyplan-ablauf",
      breit,
      y - 28,
      `<defs><marker id="pyp-spitze" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="9" markerHeight="9" markerUnits="userSpaceOnUse" orient="auto"><path d="M0 0L10 5L0 10z"/></marker></defs>${innen}`,
    );
  }

  /* ---------- Pseudocode und Python-Gerüst ---------- */
  function pseudo(T) {
    const Z = [];
    const geh = (S, e) =>
      S.forEach(k => {
        const r = "    ".repeat(e);
        if (k.a == "wenn") {
          Z.push(`${r}WENN ${k.t} DANN`);
          geh(k.ja, e + 1);
          if (k.nein.length) {
            Z.push(`${r}SONST`);
            geh(k.nein, e + 1);
          }
          Z.push(`${r}ENDE WENN`);
        } else if (k.S) {
          Z.push(`${r}${k.t.replace(/^(Solange|Für jedes|Für|Wiederhole)/, m => m.toUpperCase())}`);
          geh(k.S, e + 1);
          Z.push(`${r}ENDE ${k.a == "mal" ? (/^Für/.test(k.t) ? "FÜR" : "WIEDERHOLE") : "SOLANGE"}`);
        } else Z.push(r + k.t);
      });
    T.forEach((t, i) => {
      if (i) Z.push("");
      if (t.name && t.name != "Hauptprogramm") {
        Z.push(`FUNKTION ${t.name}`);
        geh(t.S, 1);
        Z.push("ENDE FUNKTION");
      } else geh(t.S, 0);
    });
    return Z.join("\n");
  }

  // Aus dem Plan wird ein Programm mit Lücken. Der Text des Plans bleibt als Kommentar stehen
  function geruest(T) {
    const Z = [];
    const geh = (S, e) => {
      const r = "    ".repeat(e);
      if (!S.length) Z.push(r + "pass");
      S.forEach(k => {
        if (k.a == "wenn") {
          Z.push(`${r}if ___:  # ${k.t}`);
          geh(k.ja, e + 1);
          if (k.nein.length) {
            Z.push(`${r}else:`);
            geh(k.nein, e + 1);
          }
        } else if (k.S) {
          Z.push(k.a == "mal" ? `${r}for ___ in ___:  # ${k.t}` : `${r}while ___:  # ${k.t}`);
          geh(k.S, e + 1);
        } else if (k.a == "ein") {
          const n = k.t.match(/^Eingabe:?\s+([A-Za-zÄÖÜäöüß_]\w*)\s*$/)?.[1];
          Z.push(`${r}${n || "___"} = input("___")  # ${k.t}`);
        } else if (k.a == "aus") Z.push(`${r}print(___)  # ${k.t}`);
        else if (k.a == "raus")
          Z.push(
            `${r}${/^(Rückgabe|Zurück|return)/.test(k.t) ? "return ___" : /Runde|continue/.test(k.t) ? "continue" : "break"}  # ${k.t}`,
          );
        else Z.push(`${r}___  # ${k.t}`);
      });
    };
    // Zuerst die Funktionen, dann das Hauptprogramm
    const F = T.filter(t => /\(.*\)/.test(t.name || ""));
    F.forEach(t => {
      Z.push(`def ${t.name}:`);
      geh(t.S, 1);
      Z.push("");
    });
    T.filter(t => !F.includes(t)).forEach(t => geh(t.S, 0));
    return Z.join("\n") + "\n";
  }

  /* ---------- Als Bild speichern ---------- */
  // Das Aussehen steht sonst in css/python.css. Für das Bild muss es in die Datei hinein
  const AUSSEHEN =
    "text{fill:#11181b;stroke:none}rect,path{stroke:#11181b;stroke-width:2;stroke-linejoin:round}.pyp rect,.pyp>path{fill:#fff}.pyp path[fill=none]{fill:none}.pyp-wenn>rect,.pyp-wenn>path:not([fill]){fill:#fff1a8}.pyp-mal>path,.pyp-solange>path{fill:#cfe8f8}.pyp-ein>*,.pyp-aus>*{}.pyplan-ablauf .pyp-ein>path,.pyplan-ablauf .pyp-aus>path{fill:#dff3cf}.pyp-ruf>rect{fill:#eadcf7}.pyp-ruf>path{fill:none}.pyp-raus>rect{fill:#ffe0d6}.pyp-leer rect{fill:#f3f5f6}.pyp-ende rect{fill:#d9dee1}.pyp-rand,.pyp-weg{fill:none}.pyp-rand{stroke-width:3}.pyp-pfeil{marker-end:url(#pyp-spitze)}marker path{fill:#11181b;stroke:none}.pyp-j{font-size:13px;font-weight:700}.pyp-titel{font-weight:700}";
  async function bild(t, name) {
    let schrift = "";
    try {
      const R = await Promise.all(
        ["poppins", "poppins-fett"].map(async f => {
          const b = new Uint8Array(await (await fetch(`schriften/${f}.woff`)).arrayBuffer());
          let s = "";
          for (let i = 0; i < b.length; i += 8192) s += String.fromCharCode(...b.subarray(i, i + 8192));
          return btoa(s);
        }),
      );
      schrift = R.map(
        (b, i) =>
          `@font-face{font-family:Poppins;font-weight:${i ? 700 : 400};src:url(data:font/woff;base64,${b})}`,
      ).join("");
    } catch (e) {
      // Ohne Schrift klappt es auch, nur mit Arial
    }
    const [w, h] = t
      .match(/viewBox="0 0 (\d+) (\d+)"/)
      .slice(1)
      .map(Number);
    const voll = t.replace(
      /(<svg[^>]*>)/,
      `$1<style>${schrift}${AUSSEHEN}</style><rect width="${w}" height="${h}" style="fill:#fff;stroke:none"/>`,
    );
    const b = new Image();
    b.src = "data:image/svg+xml;charset=utf-8," + encodeURIComponent(voll);
    await b.decode();
    const c = document.createElement("canvas");
    const g = Math.min(3, 4000 / Math.max(w, h));
    c.width = Math.round((w + 24) * g);
    c.height = Math.round((h + 24) * g);
    const s = c.getContext("2d");
    s.fillStyle = "#fff";
    s.fillRect(0, 0, c.width, c.height);
    s.drawImage(b, 12 * g, 12 * g, w * g, h * g);
    const datei = await new Promise(ja => c.toBlob(ja, "image/png"));
    if (!name) return datei;
    const a = document.createElement("a");
    a.href = URL.createObjectURL(datei);
    a.download = name + ".png";
    a.click();
    setTimeout(() => URL.revokeObjectURL(a.href), 3000);
  }

  return { ausPython, struktogramm, ablauf, pseudo, geruest, bild, deutsch, umbruch, esc };
})();
if (typeof PY != "undefined") PY.plan = PLAN;
