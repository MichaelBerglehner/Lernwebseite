/* Übungen zu „Vierecke“, Klasse 8 II/III. Jede Übung hat drei Stufen, jede Stufe stellt bei jedem Aufruf neue Zahlen.
   Wie eine Aufgabe aufgebaut ist, steht in training.js. Zeichnungen kommen aus geo.js, das Zeichenbrett aus brett.js, das
   Gitter zum Ziehen aus gitter.js. Ecken gegen den Uhrzeigersinn, a = AB, b = BC, c = CD, d = DA, e = AC, f = BD.

   v8-winkel         Winkelsumme 360°
   v8-teildreieck    Mit welchem Teildreieck fängt man an? Reichen die Angaben?
   v8-bau            allgemeine Vierecke konstruieren
   v8-trapez         Winkel im Trapez, Grundseiten erkennen
   v8-trapezbau      Trapeze konstruieren
   v8-gleich         gleichschenkliges Trapez: gleiche Stücke, Überstand, Koordinaten
   v8-gleichbau      gleichschenklige Trapeze konstruieren
   v8-drachen        Drachenviereck: gleiche Stücke, Winkel, Symmetrieachse finden
   v8-drachenbau     Drachenvierecke konstruieren
   v8-parallel       Parallelogramm, Raute, Rechteck: Seiten, Winkel, Diagonalen
   v8-parallelbau    Parallelogramme konstruieren, auch aus den Diagonalen
   v8-punkte         Parallelogramm im Koordinatensystem
   v8-haus           Namen, Steckbriefe, wahr oder falsch, Figuren spannen */
{
  const { z, aus, misch, bis } = MZ;
  const { neu } = TRAINING;
  const { de, ab, mitte, weit, winkel, dreh, kreise, figur, bild, vierecke, stuecke, arten, koordinaten } =
    GEO;
  const ECKEN = ["A", "B", "C", "D"];
  const SEITEN = ["a", "b", "c", "d"];
  const WINKEL = ["α", "β", "γ", "δ"];
  const SEITE = GEO.SEITEN4;
  const cm = x => `${de(x)} cm`;
  const grad = x => `${de(x)}°`;
  const und = L => (L.length < 2 ? L.join("") : L.slice(0, -1).join(", ") + " und " + L[L.length - 1]);
  const wahl = (richtig, falsch) => {
    const w = misch([richtig, ...new Set(falsch.filter(x => x != richtig))]);
    return { w, a: w.indexOf(richtig) };
  };
  const wert = (k, x) => `${k} = ${WINKEL.includes(k) ? grad(x) : cm(x)}`;
  const werte = (o, K = Object.keys(o)) => und(K.map(k => wert(k, o[k])));
  const P4 = E => ECKEN.map(X => E[X]);
  const alle = (E, f) => Object.fromEntries(ECKEN.map(X => [X, f(E[X])]));
  const gedreht = (E, g) => {
    const M = mitte(...P4(E));
    return alle(E, P => dreh(P, M, g));
  };

  // Symmetrieachse, sie steht an beiden Enden etwas über
  const laenger = (P, Q, d = 0.5) => [
    ab(Q, GEO.richtung(Q, P), weit(P, Q) + d),
    ab(P, GEO.richtung(P, Q), weit(P, Q) + d),
  ];

  /* ---------- Gut zu zeichnende Vierecke ---------- */
  // Kein Winkel zu spitz oder zu stumpf, keine Seite zu kurz
  const schoen = (E, { min = 55, max = 130, kurz = 2.5, lang = 9 } = {}) => {
    const m = stuecke(E);
    return WINKEL.every(w => m[w] >= min && m[w] <= max) && SEITEN.every(s => m[s] >= kurz && m[s] <= lang);
  };
  // Dieselbe Figur mit anderen Namen: jede Ecke bekommt den Namen der nächsten, oder A und B, C und D tauschen
  const WEITER = { a: "b", b: "c", c: "d", d: "a", e: "f", f: "e", α: "β", β: "γ", γ: "δ", δ: "α" };
  const TAUSCH = { a: "a", b: "d", c: "c", d: "b", e: "f", f: "e", α: "β", β: "α", γ: "δ", δ: "γ" };
  const namen = (K, n, um) => {
    let L = [...K];
    if (um) L = L.map(k => TAUSCH[k]);
    for (let i = 0; i < n; i++) L = L.map(k => WEITER[k]);
    return L;
  };
  // Die Ecken passend dazu: aus A wird B, aus B wird C …
  const weiter = E => ({ A: E.D, B: E.A, C: E.B, D: E.C });
  const zahl = k => (WINKEL.includes(k) ? z(12, 24) * 5 : z(6, 15) / 2);
  const ORDNUNG = "abcdefαβγδ";
  const ordne = L => [...L].sort((x, y) => ORDNUNG.indexOf(x) - ORDNUNG.indexOf(y));

  // AB liegt waagrecht unten, A links, wie in einer Planfigur im Heft
  const unten = E => {
    const g = -GEO.richtung(E.A, E.B);
    return alle(E, P => dreh([P[0] - E.A[0], P[1] - E.A[1]], [0, 0], g));
  };
  const hoehe = E => Math.max(...P4(E).map(P => P[1])) - Math.min(...P4(E).map(P => P[1]));

  // Fünf Stücke, aus denen genau ein schönes Viereck entsteht
  const fuenf = (muster, n = z(0, 3), um = aus([true, false])) => {
    const K = namen(aus(muster), n, um);
    return bis(
      () => {
        const o = Object.fromEntries(K.map(k => [k, "ef".includes(k) ? z(10, 20) / 2 : zahl(k)]));
        const r = vierecke(o);
        return { o, K, r: { ...r, V: r.V.map(unten) } };
      },
      ({ r }) => r.V.length == 1 && schoen(r.V[0]) && hoehe(r.V[0]) < 6.5,
      20000,
    );
  };

  /* ---------- Winkelsumme ---------- */
  const vierwinkel = (min = 60, max = 130) => {
    const α = z(min, max);
    const β = z(min, max);
    const γ = z(min, max);
    return [α, β, γ, 360 - α - β - γ];
  };
  // Viereck mit genau diesen Winkeln. Manche Winkel gehen nur mit einer winzigen Seite, dann kommt null
  const ausWinkeln = ([α, β, γ]) => {
    const gut = E => !!E && SEITEN.every(s => stuecke(E)[s] > 2.2 && stuecke(E)[s] < 9);
    const E = bis(() => vierecke({ a: z(8, 13) / 2, b: z(7, 12) / 2, α, β, γ }).V[0], gut, 400);
    return gut(E) ? E : null;
  };
  const MITWINKEL = () =>
    bis(
      () => {
        const W = vierwinkel();
        return { W, E: W[3] >= 50 && W[3] <= 140 ? ausWinkeln(W) : null };
      },
      ({ W, E }) => !!E && new Set(W).size == 4,
      400,
    );

  neu("v8-winkel", {
    titel: "Winkel im Viereck",
    stufen: [
      () => {
        const { W, E } = MITWINKEL();
        const i = z(0, 3);
        const rest = WINKEL.filter((_, j) => j != i);
        const bekannt = W.filter((_, j) => j != i);
        return {
          f: `Wie groß ist ${WINKEL[i]}?`,
          b: figur(
            E,
            {
              breite: 380,
              hoehe: 250,
              winkel: Object.fromEntries(WINKEL.map((w, j) => [w, j == i ? [w, "neu"] : grad(W[j])])),
            },
            `Viereck ABCD mit ${und(rest.map(w => `${w} = ${W[WINKEL.indexOf(w)]}°`))}`,
          ),
          a: W[i],
          e: "°",
          x: [
            [360 - bekannt[0] - bekannt[1], `Zieh auch noch ${bekannt[2]}° ab.`],
            [x => x > 180, "So groß kann ein Winkel in diesem Viereck nicht sein. Rechne noch einmal nach."],
          ],
          h: "Alle vier Winkel im Viereck sind zusammen 360° groß.",
          l: `360° − ${bekannt.join("° − ")}° = ${W[i]}°`,
        };
      },
      () =>
        aus([
          () => {
            const [p, q, r, s] = misch(WINKEL);
            const [u, v] = bis(
              () => [z(60, 130), z(60, 130)],
              ([u, v]) => (u + v) % 2 == 0 && u != v && u + v > 130 && u + v < 240,
            );
            const a = (360 - u - v) / 2;
            return {
              f: `Im Viereck ABCD ist ${p} = ${u}° und ${q} = ${v}°. ${r} und ${s} sind gleich groß. Wie groß ist ${r}?`,
              a,
              e: "°",
              x: [
                [360 - u - v, `So viel Grad bleiben für ${r} und ${s} zusammen.`],
                [180 - u, "Hier zählt die Summe aller vier Winkel. Sie ist 360°."],
              ],
              h: `Rechne zuerst aus, wie viel Grad für ${r} und ${s} zusammen bleiben.`,
              l: `360° − ${u}° − ${v}° = ${2 * a}°. Davon die Hälfte: ${a}°`,
            };
          },
          () => {
            const [p, q, r, s] = misch(WINKEL);
            const k = aus([2, 3]);
            const [a, u] = bis(
              () => [z(30, 65), z(60, 130)],
              ([a, u]) => a * k <= 140 && 360 - a * (k + 1) - u >= 50 && 360 - a * (k + 1) - u <= 140,
            );
            const v = 360 - a * (k + 1) - u;
            return {
              f: `Im Viereck ABCD ist ${p} = ${u}° und ${q} = ${v}°. ${r} ist ${k == 2 ? "doppelt" : "dreimal"} so groß wie ${s}. Wie groß ist ${s}?`,
              a,
              e: "°",
              x: [
                [a * k, `So groß ist ${r}. Gefragt ist ${s}.`],
                [
                  a * (k + 1),
                  `So viel Grad bleiben für beide zusammen. ${r} und ${s} sind aber nicht gleich groß.`,
                ],
                [
                  (a * (k + 1)) / 2,
                  `${r} ist ${k}-mal so groß. Zusammen sind es also ${k + 1} gleiche Teile.`,
                ],
              ],
              h: `Was bleibt für ${r} und ${s}? Das sind ${k + 1} gleiche Teile: ${k} für ${r} und einer für ${s}.`,
              l: `360° − ${u}° − ${v}° = ${a * (k + 1)}°. Das sind ${k + 1} gleiche Teile: ${a * (k + 1)}° : ${k + 1} = ${a}°`,
            };
          },
        ])(),
      () =>
        aus([
          // Die Diagonale BD zerlegt das Viereck in zwei Dreiecke
          () => {
            const { W, E } = bis(MITWINKEL, ({ W, E }) => {
              const β1 = winkel(E.B, E.A, E.D);
              return W[1] - β1 > 28 && β1 > 28;
            });
            const [β1, β2] = [winkel(E.B, E.A, E.D), winkel(E.B, E.D, E.C)].map(Math.round);
            const δ1 = 180 - W[0] - β1;
            const δ2 = 180 - W[2] - β2;
            return {
              f: "Die Diagonale BD teilt das Viereck in zwei Dreiecke. Wie groß ist der ganze Winkel δ bei D?",
              b: bild(
                { breite: 400, hoehe: 270, rand: [44, 30] },
                f => {
                  const M = mitte(...P4(E));
                  f.flaeche(P4(E));
                  f.winkel(E.A, E.B, E.D, grad(W[0]));
                  f.winkel(E.C, E.D, E.B, grad(W[2]));
                  f.winkel(E.B, E.A, E.D, grad(β1));
                  f.winkel(E.B, E.D, E.C, grad(β2), "neu");
                  f.strecke(E.B, E.D);
                  f.vieleck(P4(E), "ohne");
                  ECKEN.forEach(X => f.ecke(E[X], X, M));
                },
                `Viereck ABCD mit der Diagonale BD. α = ${W[0]}°, γ = ${W[2]}°, bei B liegen ${β1}° im Dreieck ABD und ${β2}° im Dreieck BCD`,
              ),
              a: δ1 + δ2,
              e: "°",
              x: [
                [δ1, "Das ist nur der Teil im Dreieck ABD. Der andere Teil fehlt noch."],
                [δ2, "Das ist nur der Teil im Dreieck BCD. Der andere Teil fehlt noch."],
              ],
              h: "Du kannst β zusammensetzen und dann mit 360° rechnen.",
              l: `β = ${β1}° + ${β2}° = ${β1 + β2}°, also δ = 360° − ${W[0]}° − ${β1 + β2}° − ${W[2]}° = ${δ1 + δ2}°`,
            };
          },
          () =>
            aus([
              {
                f: "Kann ein Viereck vier spitze Winkel haben?",
                ...wahl("Nein, zusammen wären es weniger als 360°.", [
                  "Ja, zum Beispiel vier Winkel mit 80°.",
                  "Nein, ein Viereck hat immer einen rechten Winkel.",
                ]),
                h: "Spitze Winkel sind kleiner als 90°. Wie groß sind vier davon zusammen höchstens?",
                l: "Vier Winkel unter 90° ergeben zusammen weniger als 4 · 90° = 360°.",
              },
              {
                f: "Wie viele stumpfe Winkel kann ein Viereck höchstens haben?",
                ...wahl("drei", ["vier", "zwei", "einen"]),
                kurz: true,
                h: "Stumpfe Winkel sind größer als 90°. Probier es aus: vier Winkel mit je 100°, drei Winkel mit je 100° …",
                l: "Vier Winkel über 90° wären zusammen mehr als 360°. Mit dreien geht es: 100°, 100°, 100° und 60°.",
              },
              (() => {
                const n = z(95, 115);
                const r = 360 - 3 * n;
                return {
                  f: `Drei Winkel eines Vierecks sind je ${n}° groß. Was für ein Winkel ist der vierte?`,
                  ...wahl("ein spitzer Winkel", ["ein rechter Winkel", "ein stumpfer Winkel"]),
                  h: "Rechne den vierten Winkel aus.",
                  l: `360° − 3 · ${n}° = ${r}°, also ein spitzer Winkel.`,
                };
              })(),
            ]),
        ])(),
    ],
  });

  /* ---------- Welches Teildreieck zuerst? ---------- */
  // Von jedem Teildreieck kennt man drei Seiten und den ganzen Winkel an seiner mittleren Ecke
  const TEIL = [
    ["ABC", "abe", "β"],
    ["BCD", "bcf", "γ"],
    ["ACD", "cde", "δ"],
    ["ABD", "adf", "α"],
  ];
  const davon = (K, [, S, w]) => K.filter(k => S.includes(k) || k == w);
  const passt = (K, T) => davon(K, T).length >= 3;
  const satzZu = L => (L.length == 3 && L.every(k => !WINKEL.includes(k)) ? "SSS" : "SWS");
  // Bei diesen Stücken lässt sich nur ein einziges Teildreieck sofort zeichnen
  const EINS = ["abeαγ", "abecα", "abedγ", "abβcd", "abβαγ", "abβcα", "abβdγ"];
  const ZWEI = ["abecd", "abedf"]; // beide Teildreiecke mit SSS
  const SKIZZE = vierecke({ a: 6.4, b: 4.4, c: 5, β: 78, γ: 104 }).V[0];

  neu("v8-teildreieck", {
    titel: "Womit fängst du an?",
    stufen: [
      () => {
        const K = ordne(namen(aus(EINS), z(0, 3), aus([true, false])));
        const T = TEIL.find(T => passt(K, T));
        const N = TEIL.map(t => t[0]);
        return {
          f: "Farbig ist, was gegeben ist. Welches Teildreieck kannst du sofort zeichnen?",
          b: figur(
            SKIZZE,
            {
              breite: 380,
              hoehe: 256,
              winkel: Object.fromEntries(K.filter(k => WINKEL.includes(k)).map(k => [k, k])),
              diagonalen: Object.fromEntries(K.filter(k => "ef".includes(k)).map(k => [k, ""])),
              betont: Object.fromEntries(K.filter(k => !WINKEL.includes(k)).map(k => [k, "gelbdick"])),
              seiten: Object.fromEntries(K.filter(k => SEITEN.includes(k)).map(k => [k, [k, "gelb"]])),
              dazu(f) {
                for (const k of K.filter(k => "ef".includes(k))) {
                  const [X, Y] = [...SEITE[k]].map(X => SKIZZE[X]);
                  f.mass(X, mitte(X, Y), k, [3, -9], "gelb");
                }
              },
            },
            `Viereck ABCD, gegeben sind ${und(K)}`,
          ),
          w: N,
          a: N.indexOf(T[0]),
          kurz: true,
          x: TEIL.filter(t => t != T).map(t => {
            const L = davon(K, t);
            return [
              N.indexOf(t[0]),
              L.length
                ? `Von ${t[0]} kennst du nur ${und(L)}. Für ein Dreieck brauchst du drei Stücke.`
                : `Von ${t[0]} kennst du noch gar nichts.`,
            ];
          }),
          h: "Drei farbige Stücke müssen zum selben Teildreieck gehören. Schau dir die vier Dreiecke der Reihe nach an.",
          l: `Von ${T[0]} kennst du ${und(davon(K, T))}. Das reicht mit ${satzZu(davon(K, T))}.`,
        };
      },
      () => {
        const { o, K: K0 } = fuenf(EINS);
        const K = ordne(K0);
        const T = TEIL.find(T => passt(K, T));
        const L = davon(K, T);
        const s = satzZu(L);
        const text = (t, s) => `Dreieck ${t[0]} mit ${s}`;
        const andere = misch(TEIL.filter(t => t != T));
        const F = [
          [text(T, s == "SSS" ? "SWS" : "SSS"), `Das Dreieck stimmt. Gegeben sind davon aber ${und(L)}.`],
          ...andere.slice(0, 2).map(t => {
            const M = davon(K, t);
            const fehlt = `Von ${t[0]} kennst du nur ${M.length ? und(M) : "nichts"}. Das reicht nicht.`;
            return [text(t, M.some(k => WINKEL.includes(k)) ? "SWS" : "SSS"), fehlt];
          }),
        ];
        const w = wahl(
          text(T, s),
          F.map(x => x[0]),
        );
        return {
          f: `Von einem Viereck ABCD kennst du ${werte(o, K)}. Womit fängst du an?`,
          ...w,
          x: F.map(([n, h]) => [w.w.indexOf(n), h]),
          h: "Mach dir eine Planfigur und färbe die fünf Stücke ein. Welche drei gehören zum selben Teildreieck?",
          l: `${und(L)} gehören zum Dreieck ${T[0]}, also ${s}. Die vierte Ecke findest du mit ${und(K.filter(k => !L.includes(k)))}.`,
        };
      },
      () => {
        const typ = aus(["eins", "eins", "vier", "winkel", "kurz", "gross"]);
        let K;
        let grund;
        if (typ == "eins") {
          const r = fuenf([...EINS, "abecd"]);
          const L = ordne(r.K);
          const T = TEIL.find(T => passt(L, T));
          const D = davon(L, T);
          K = werte(r.o, L);
          grund = `Das Dreieck ${T[0]} entsteht aus ${und(D)}, die vierte Ecke aus ${und(L.filter(k => !D.includes(k)))}.`;
        } else if (typ == "vier") {
          const { o } = fuenf(["abecd"], 0, false);
          K = werte(o, SEITEN);
          grund = "Vier Seiten sind nur vier Stücke. So ein Rahmen wackelt, die Winkel können sich ändern.";
        } else if (typ == "winkel") {
          const W = bis(vierwinkel, W => W[3] >= 60 && W[3] <= 130).map(w => Math.round(w / 5) * 5);
          W[3] = 360 - W[0] - W[1] - W[2];
          const s = aus(SEITEN);
          K = `${wert(s, z(4, 8))}, ${und(WINKEL.map((w, i) => `${w} = ${W[i]}°`))}`;
          grund = `Der vierte Winkel folgt aus den drei anderen. Das sind also nur vier Stücke, die Seiten neben ${s} können verschieden lang sein.`;
        } else if (typ == "kurz") {
          const [a, b] = [z(2, 4), z(2, 4)];
          const e = a + b + z(0, 2);
          const n = z(0, 3);
          const L = ["a", "b", "e", "c", "d"];
          const N = namen(L, n, false);
          const o = Object.fromEntries(N.map((k, i) => [k, [a, b, e, z(5, 7), z(5, 7)][i]]));
          K = werte(o, ordne(N));
          grund = `${a} + ${b} = ${a + b} ist ${e == a + b ? "nicht größer als" : "kleiner als"} ${e}. Das Teildreieck mit ${N[0]}, ${N[1]} und ${N[2]} gibt es nicht.`;
        } else {
          const W = bis(
            () => [z(23, 29) * 5, z(23, 29) * 5, z(23, 29) * 5],
            W => W[0] + W[1] + W[2] >= 360,
          );
          K = `a = ${cm(z(4, 7))}, b = ${cm(z(4, 7))}, α = ${W[0]}°, β = ${W[1]}° und γ = ${W[2]}°`;
          const s = W[0] + W[1] + W[2];
          grund = `${W.join("° + ")}° = ${s}°. ${s == 360 ? "Für δ bleibt nichts übrig." : "Das sind schon mehr als 360°."}`;
        }
        const A = ["genau eins", "beliebig viele", "keins"];
        return {
          f: `Wie viele konvexe Vierecke gibt es mit ${K}?`,
          w: A,
          a: { eins: 0, vier: 1, winkel: 1, kurz: 2, gross: 2 }[typ],
          h: "Zähle die Stücke, die voneinander unabhängig sind. Du brauchst fünf. Prüfe dann: Gibt es das Teildreieck? Passt die Winkelsumme?",
          l: grund,
        };
      },
    ],
  });

  /* ---------- Zeichenbrett ---------- */
  const winkelname = w => {
    const i = WINKEL.indexOf(w);
    return `∢${"BCDA"[i]}${"ABCD"[i]}${"DABC"[i]}`;
  };
  // Maße ohne a, b, c: |AB| = 5 cm, ∢BAD = 40°
  const ausEcken = (o, K = Object.keys(o)) =>
    Object.fromEntries(
      K.map(k => [
        k,
        k in SEITE
          ? `${GEO.laenge(SEITE[k])}\u00a0=\u00a0${de(o[k])}\u00a0cm`
          : `${winkelname(k)}\u00a0=\u00a0${grad(o[k])}`,
      ]),
    );
  const zeichne = (f, brett, g) => ({
    f,
    art: "brett",
    brett,
    g,
    versuche: 4,
    h: "Such zuerst ein Teildreieck, das du schon zeichnen kannst.",
    l: "Schau auf dem Brett zu.",
  });
  const SELBST = "Zeichne zuerst selbst eine Planfigur.";

  neu("v8-bau", {
    titel: "Vierecke konstruieren",
    ziel: 3,
    stufen: [
      () => {
        const { o, K, r } = fuenf(ZWEI);
        return zeichne("Konstruiere das Viereck ABCD.", {
          E: r.V[0],
          stuecke: Object.fromEntries(ordne(K).map(k => [k, o[k]])),
        });
      },
      () => {
        const { o, K, r } = fuenf(["abβcd", "abβαγ", "abβcγ", "abβdα", "abβcα"]);
        const s = Object.fromEntries(ordne(K).map(k => [k, o[k]]));
        return zeichne(`${SELBST} Dann konstruiere das Viereck ABCD.`, {
          E: r.V[0],
          stuecke: s,
          text: ausEcken(s),
          skizze: false,
        });
      },
      () =>
        aus([
          // Der Winkel, den man braucht, muss zuerst berechnet werden
          () => {
            const { o, K, r } = fuenf(["abβαγ"]);
            const w = aus(K.filter(k => WINKEL.includes(k) && K.indexOf(k) > 2)); // ein Winkel an der vierten Ecke
            const x = WINKEL.find(k => !K.includes(k));
            const s = Object.fromEntries(ordne(K).map(k => [k, o[k]]));
            const rest = K.filter(k => WINKEL.includes(k) && k != w);
            const fehlt = 360 - K.filter(k => WINKEL.includes(k)).reduce((n, k) => n + o[k], 0);
            return zeichne(`Von einem Viereck ABCD kennst du auch ${x} = ${fehlt}°. Konstruiere es.`, {
              E: r.V[0],
              stuecke: s,
              gegeben: [...K.filter(k => k != w), x],
              frage: {
                [w]: {
                  f: `Wie groß ist ${w}?`,
                  tipp: `Alle vier Winkel sind zusammen 360° groß. Du kennst ${und([...rest, x])}.`,
                },
              },
            });
          },
          // Im Maßstab
          () => {
            const { o, K, r } = fuenf(ZWEI);
            const m = aus([5, 10, 20]);
            const L = ordne(K);
            const s = Object.fromEntries(L.map(k => [k, o[k]]));
            const g = ordne("abcdef".split("")).find(k => !K.includes(k));
            const lang = stuecke(r.V[0])[g] * m;
            const [p, ...rest] = L;
            return zeichne(
              `Auf einer Wiese wird der Platz ABCD abgesteckt: ${und(L.map(k => `${GEO.laenge(SEITE[k])}\u00a0=\u00a0${de(o[k] * m)}\u00a0m`))}. Zeichne im Maßstab 1 : ${m * 100}.`,
              {
                E: r.V[0],
                stuecke: s,
                frage: {
                  [p]: {
                    f: `${p} ist in Wirklichkeit ${de(o[p] * m)} m lang. Und in der Zeichnung?`,
                    tipp: `1 cm in der Zeichnung sind ${m * 100} cm in Wirklichkeit, also ${m} m.`,
                    alle: rest,
                  },
                },
              },
              `Von ${SEITE[g][0]} nach ${SEITE[g][1]} sind es rund ${de(Math.round(lang))} m.`,
            );
          },
        ])(),
    ],
  });

  /* ---------- Trapez ---------- */
  // AB ∥ CD, die längere Grundseite liegt unten. weiter() macht daraus AD ∥ BC
  const trapez = (a, b, β, c) => {
    const B = [a, 0];
    const C = ab(B, 180 - β, b);
    return { A: [0, 0], B, C, D: [C[0] - c, C[1]] };
  };
  // Trapez mit ganzen Winkeln α und β
  const trapezWinkel = (α, β, a = 7, h = 3.2) => {
    const t = g => h / Math.tan((g * Math.PI) / 180);
    return { A: [0, 0], B: [a, 0], C: [a - t(β), h], D: [t(α), h] };
  };
  const PARALLEL = { k: "p", art: "parallel", text: "c\u00a0∥\u00a0a", zu: "AB", neu: "CD" };
  const PARALLEL2 = { k: "p", art: "parallel", text: "d\u00a0∥\u00a0b", zu: "BC", neu: "DA" };
  // Winkel an der Grundseite AB, manchmal ist einer stumpf. Ein Parallelogramm soll es nicht werden
  const schraeg = () =>
    bis(
      () => [z(42, 80), aus([z(42, 80), z(42, 80), z(98, 122)])],
      ([α, β]) => {
        const t = g => 3.2 / Math.tan((g * Math.PI) / 180);
        return Math.abs(α - β) > 6 && Math.abs(α + β - 180) > 8 && t(α) + t(β) < 5;
      },
    );

  neu("v8-trapez", {
    titel: "Winkel im Trapez",
    stufen: [
      () => {
        const [α, β] = schraeg();
        const W = { α, β, γ: 180 - β, δ: 180 - α };
        const k = aus(WINKEL);
        const g = { α: "δ", δ: "α", β: "γ", γ: "β" }[k];
        const E = gedreht(trapezWinkel(α, β), aus([0, 180]));
        return {
          f: `Im Trapez sind AB und CD parallel. Wie groß ist ${g}?`,
          b: figur(
            E,
            {
              breite: 400,
              hoehe: 240,
              winkel: { [k]: grad(W[k]), [g]: [g, "neu"] },
              parallel: { a: 1, c: -1 },
            },
            `Trapez ABCD mit AB parallel zu CD, ${k} = ${W[k]}°`,
          ),
          a: W[g],
          e: "°",
          x: [
            [W[k], `${k} und ${g} liegen am selben Schenkel. Einer ist spitz, der andere stumpf.`],
            [360 - W[k], "360° sind alle vier Winkel zusammen. An einem Schenkel sind es nur 180°."],
          ],
          h: `${k} und ${g} liegen am selben Schenkel. Zusammen sind sie 180° groß.`,
          l: `180° − ${W[k]}° = ${W[g]}°`,
        };
      },
      () => {
        const [α, β] = schraeg();
        const quer = aus([true, false]); // AD ∥ BC
        const E0 = trapezWinkel(α, β);
        const E = gedreht(quer ? weiter(E0) : E0, aus([0, 180]));
        const m = stuecke(E);
        const W = Object.fromEntries(WINKEL.map(w => [w, Math.round(m[w])]));
        const paare = quer
          ? [
              ["α", "β"],
              ["γ", "δ"],
            ]
          : [
              ["α", "δ"],
              ["β", "γ"],
            ];
        const geg = paare.map(p => aus(p));
        const ges = paare.map((p, i) => p.find(w => w != geg[i]));
        const [p, q] = [...geg].sort();
        const F = [...ges].sort();
        return {
          f: `Im Trapez ABCD ist ${quer ? "AD ∥ BC" : "AB ∥ CD"}. Außerdem ist ${p} = ${W[p]}° und ${q} = ${W[q]}°. Wie groß sind die beiden anderen Winkel?`,
          b: figur(
            E,
            {
              breite: 400,
              hoehe: 250,
              winkel: {
                ...Object.fromEntries(geg.map(w => [w, grad(W[w])])),
                ...Object.fromEntries(ges.map(w => [w, [w, "neu"]])),
              },
              parallel: quer ? { b: 1, d: -1 } : { a: 1, c: -1 },
            },
            `Trapez ABCD mit ${quer ? "AD parallel zu BC" : "AB parallel zu CD"}, ${p} = ${W[p]}° und ${q} = ${W[q]}°`,
          ),
          art: "zahlen",
          felder: F.map(w => [`${w} in Grad`, W[w]]),
          x: [
            [
              w => w[0] == W[F[1]] && w[1] == W[F[0]],
              "Die Zahlen stimmen, aber sie gehören zum jeweils anderen Winkel.",
            ],
          ],
          h: `Suche die Schenkel, das sind die Seiten, die nicht parallel sind. An jedem Schenkel liegen zwei Winkel mit zusammen 180°: ${paare.map(p => p.join(" und ")).join(", ")}.`,
          l: F.map(w => {
            const g = paare.find(p => p.includes(w)).find(x => x != w);
            return `${w} = 180° − ${W[g]}° = ${W[w]}°`;
          }).join("<br>"),
        };
      },
      () =>
        aus([
          // Ist es ein Trapez?
          () => {
            const [α, β] = schraeg();
            const typ = aus(["ab", "bc", "nein"]);
            let W = [α, β, 180 - β, 180 - α];
            if (typ == "bc") W = [180 - α, α, β, 180 - β];
            if (typ == "nein")
              W = bis(
                () => vierwinkel(60, 125),
                W =>
                  W[3] >= 55 &&
                  W[3] <= 130 &&
                  Math.abs(W[0] + W[3] - 180) >= 5 &&
                  Math.abs(W[0] + W[1] - 180) >= 5,
              );
            const w = ["Ja, AB ∥ CD.", "Ja, AD ∥ BC.", "Nein, keine Seiten sind parallel."];
            return {
              f: `Ein Viereck hat die Winkel ${und(WINKEL.map((w, i) => `${w} = ${W[i]}°`))}. Ist es ein Trapez?`,
              w,
              a: { ab: 0, bc: 1, nein: 2 }[typ],
              x:
                typ == "ab"
                  ? [[1, "Dann müssten α und β zusammen 180° groß sein. Rechne nach."]]
                  : typ == "bc"
                    ? [[0, "Dann müssten α und δ zusammen 180° groß sein. Rechne nach."]]
                    : [],
              h: "Rechne α + δ und α + β aus. Kommt irgendwo 180° heraus? Dann sind zwei Seiten parallel.",
              l:
                typ == "ab"
                  ? `α + δ = ${W[0]}° + ${W[3]}° = 180°. Die beiden liegen am Schenkel d, also ist AB ∥ CD.`
                  : typ == "bc"
                    ? `α + β = ${W[0]}° + ${W[1]}° = 180°. Die beiden liegen am Schenkel a, also ist AD ∥ BC.`
                    : `α + δ = ${W[0] + W[3]}° und α + β = ${W[0] + W[1]}°. Keine Summe ist 180°.`,
            };
          },
          () => {
            const k = aus([2, 3, 4, 5]);
            const quer = aus([true, false]);
            const s = 180 / (k + 1);
            const [p, q] = misch(quer ? ["γ", "δ"] : ["β", "γ"]);
            return {
              f: `Im Trapez ABCD ist ${quer ? "AD ∥ BC" : "AB ∥ CD"}. ${p} ist ${k}-mal so groß wie ${q}. Wie groß ist ${q}?`,
              a: s,
              e: "°",
              x: [
                [s * k, `So groß ist ${p}. Gefragt ist ${q}.`],
                [
                  360 / (k + 1),
                  "Die beiden liegen am selben Schenkel. Zusammen sind sie 180° groß, nicht 360°.",
                ],
                [180 / k, `Zusammen sind es ${k + 1} gleiche Teile, nicht ${k}.`],
              ],
              h: `${p} und ${q} sind zusammen 180° groß. Das sind ${k + 1} gleiche Teile.`,
              l: `180° : ${k + 1} = ${s}°`,
            };
          },
          () => {
            const d = z(2, 8) * 10;
            const s = (180 - d) / 2;
            const [p, q] = misch(["α", "δ"]);
            return {
              f: `Im Trapez ABCD ist AB ∥ CD. ${p} ist um ${d}° größer als ${q}. Wie groß ist ${q}?`,
              a: s,
              e: "°",
              x: [
                [s + d, `So groß ist ${p}. Gefragt ist ${q}.`],
                [180 - d, `Das musst du noch auf beide verteilen: Halbiere.`],
                [90 - d, `Probiere es: ${q} und ${p} müssen zusammen 180° ergeben.`],
              ],
              h: `${p} und ${q} sind zusammen 180° groß. Zieh zuerst die ${d}° ab, die ${p} mehr hat.`,
              l: `180° − ${d}° = ${180 - d}° und ${180 - d}° : 2 = ${s}°`,
            };
          },
        ])(),
    ],
  });

  // Maße eines Trapezes mit AB ∥ CD, das sich gut zeichnen lässt
  const trapezMasse = () =>
    bis(
      () => {
        const o = { a: z(12, 17) / 2, b: z(6, 9) / 2, β: z(10, 15) * 5, c: z(5, 10) / 2 };
        return { o, E: trapez(o.a, o.b, o.β, o.c) };
      },
      ({ o, E }) => {
        const m = stuecke(E);
        return o.a - o.c >= 1.5 && schoen(E, { min: 48, max: 132, kurz: 2.4 }) && Math.abs(m.α - m.β) > 6;
      },
    );
  const spiegeln = E => {
    const m = P => [-P[0], P[1]];
    return { A: m(E.B), B: m(E.A), C: m(E.D), D: m(E.C) };
  };
  const nur = (o, K) => Object.fromEntries(K.map(k => [k, o[k]]));

  neu("v8-trapezbau", {
    titel: "Trapeze konstruieren",
    ziel: 3,
    stufen: [
      () => {
        const { o, E } = trapezMasse();
        const um = aus([true, false]);
        const s = um ? { a: o.a, d: o.b, α: o.β, c: o.c } : o;
        return zeichne("Konstruiere das Trapez ABCD mit AB ∥ CD.", {
          E: um ? spiegeln(E) : E,
          stuecke: nur(s, ordne(Object.keys(s))),
          dazu: [PARALLEL],
        });
      },
      () =>
        aus([
          // Diagonale statt Seite
          () => {
            const { s, E } = bis(
              () => {
                const s = { a: z(10, 14) / 2, e: z(13, 17) / 2, β: z(11, 16) * 5, c: z(5, 9) / 2 };
                const d = GEO.dreiecke({ c: s.a, b: s.e, β: s.β }).D;
                return { s, E: d.length == 1 && s.e > s.a ? trapez(s.a, d[0].a, s.β, s.c) : null };
              },
              ({ s, E }) => !!E && s.a - s.c >= 1.5 && schoen(E, { min: 48, max: 132, kurz: 2.4 }),
            );
            return zeichne(`${SELBST} Dann konstruiere das Trapez ABCD mit AB ∥ CD.`, {
              E,
              stuecke: nur(s, ["a", "c", "e", "β"]),
              dazu: [PARALLEL],
              skizze: false,
            });
          },
          // AD ∥ BC
          () => {
            const { o, E } = trapezMasse();
            const s = { b: o.a, c: o.b, γ: o.β, d: o.c };
            return zeichne(`${SELBST} Achtung, diesmal ist AD ∥ BC. Konstruiere das Trapez ABCD.`, {
              E: weiter(E),
              stuecke: nur(s, ["b", "c", "d", "γ"]),
              dazu: [PARALLEL2],
              skizze: false,
            });
          },
          // beide Winkel an der Grundseite
          () => {
            const { s, E } = bis(
              () => {
                const s = { a: z(13, 17) / 2, b: z(6, 9) / 2, α: z(10, 15) * 5, β: z(10, 15) * 5 };
                const h = s.b * Math.sin((s.β * Math.PI) / 180);
                return { s, E: trapezWinkel(s.α, s.β, s.a, h) };
              },
              ({ s, E }) => s.α != s.β && E.C[0] - E.D[0] > 2 && schoen(E, { min: 48, max: 132, kurz: 2 }),
            );
            return zeichne(`${SELBST} Dann konstruiere das Trapez ABCD mit AB ∥ CD.`, {
              E,
              stuecke: nur(s, ["a", "b", "α", "β"]),
              dazu: [PARALLEL],
              skizze: false,
            });
          },
        ])(),
      // Gegeben sind Winkel an der oberen Grundseite. Gebraucht werden die unten
      () => {
        const { s, E } = bis(
          () => {
            const s = { a: z(13, 17) / 2, d: z(6, 9) / 2, α: z(10, 15) * 5, β: z(10, 15) * 5 };
            const h = s.d * Math.sin((s.α * Math.PI) / 180);
            return { s, E: trapezWinkel(s.α, s.β, s.a, h) };
          },
          ({ s, E }) => s.α != s.β && E.C[0] - E.D[0] > 2 && schoen(E, { min: 48, max: 132, kurz: 2 }),
        );
        const frage = (w, g) => ({
          f: `Wie groß ist ${w}?`,
          tipp: `${w} und ${g} liegen am selben Schenkel. Zusammen sind sie 180° groß.`,
        });
        return zeichne(
          `Konstruiere das Trapez ABCD mit AB ∥ CD, a = ${cm(s.a)}, d = ${cm(s.d)}, γ = ${180 - s.β}° und δ = ${180 - s.α}°.`,
          {
            E,
            stuecke: nur(s, ["a", "d", "α", "β"]),
            dazu: [PARALLEL],
            frage: { α: frage("α", "δ"), β: frage("β", "γ") },
            gegeben: ["a", "d", "γ", "δ"],
          },
        );
      },
    ],
  });

  /* ---------- Gleichschenkliges Trapez ---------- */
  const ACHSE = { k: "s", art: "spiegel", text: "Achse", mitte: "AB", neu: "CD" };
  const ACHSE2 = { k: "s", art: "spiegel", text: "Achse", mitte: "BC", neu: "DA" };
  const gleichschenklig = (a, b, β) => trapez(a, b, β, a - 2 * b * Math.cos((β * Math.PI) / 180));
  const gleichMasse = () =>
    bis(
      () => {
        const o = { a: z(12, 18) / 2, b: z(6, 10) / 2, β: z(10, 15) * 5 };
        return { o, E: gleichschenklig(o.a, o.b, o.β) };
      },
      ({ o, E }) => weit(E.C, E.D) >= 2 && schoen(E, { min: 48, max: 132, kurz: 2 }),
    );

  neu("v8-gleich", {
    titel: "Gleichschenkliges Trapez",
    stufen: [
      () => {
        const { o, E } = gleichMasse();
        const [f, a, e, x, l] = aus([
          [
            "Wie lang ist die Seite d?",
            o.b,
            "cm",
            [[o.a, "So lang ist die Grundseite a. Die Schenkel sind b und d."]],
            "Die beiden Schenkel sind gleich lang: d = b",
          ],
          [
            "Wie groß ist α?",
            o.β,
            "°",
            [[180 - o.β, "So groß sind die Winkel oben."]],
            "Die Winkel an derselben Grundseite sind gleich groß: α = β",
          ],
          [
            "Wie groß ist γ?",
            180 - o.β,
            "°",
            [[o.β, "Das sind die Winkel unten. γ liegt oben, am selben Schenkel wie β."]],
            `β und γ liegen am selben Schenkel: 180° − ${o.β}° = ${180 - o.β}°`,
          ],
          [
            "Wie groß ist δ?",
            180 - o.β,
            "°",
            [[o.β, "So groß ist α. δ liegt oben, am selben Schenkel wie α."]],
            `α = β = ${o.β}° und α + δ = 180°, also δ = ${180 - o.β}°`,
          ],
        ]);
        return {
          f: `ABCD ist ein gleichschenkliges Trapez mit AB ∥ CD. ${f}`,
          b: figur(
            gedreht(E, aus([0, 180])),
            {
              breite: 400,
              hoehe: 240,
              seiten: { a: cm(o.a), b: cm(o.b) },
              winkel: { β: grad(o.β) },
              parallel: { a: 1, c: -1 },
            },
            `Gleichschenkliges Trapez ABCD mit a = ${cm(o.a)}, b = ${cm(o.b)} und β = ${o.β}°`,
          ),
          art: "antwort",
          a,
          e,
          x,
          h: "Falte das Trapez in Gedanken in der Mitte. Was liegt dann aufeinander?",
          l,
        };
      },
      () =>
        aus([
          () => {
            const c = z(6, 12) / 2;
            const u = z(2, 6) / 2;
            const a = c + 2 * u;
            return {
              f: `Ein gleichschenkliges Trapez hat die Grundseiten a = ${cm(a)} und c = ${cm(c)}. Wie weit steht a auf jeder Seite über?`,
              b: ueberstand(a, c, "?"),
              art: "antwort",
              a: u,
              e: "cm",
              x: [[a - c, "So viel ist a länger als c. Das verteilt sich auf zwei Seiten."]],
              h: "Um wie viel ist a länger als c? Links und rechts ist es gleich viel.",
              l: `(${de(a)} − ${de(c)}) : 2 = ${cm(u)}`,
            };
          },
          () => {
            const c = z(6, 12) / 2;
            const u = z(2, 6) / 2;
            const a = c + 2 * u;
            return {
              f: `Die Grundseite a ist ${cm(a)} lang und steht auf jeder Seite ${cm(u)} über. Wie lang ist c?`,
              b: ueberstand(a, c, cm(u)),
              art: "antwort",
              a: c,
              e: "cm",
              x: [[a - u, "Das Stück steht links und rechts über, also zweimal."]],
              h: "Zieh das Stück, das übersteht, auf beiden Seiten ab.",
              l: `${de(a)} − 2 · ${de(u)} = ${cm(c)}`,
            };
          },
          () => {
            const c = z(3, 6);
            const b = z(3, 6);
            const a = c + z(2, 5);
            const u = a + c + 2 * b;
            return {
              f: `Ein gleichschenkliges Trapez hat den Umfang ${cm(u)}. Die Grundseiten sind ${cm(a)} und ${cm(c)} lang. Wie lang ist ein Schenkel?`,
              art: "antwort",
              a: b,
              e: "cm",
              x: [[2 * b, "So lang sind beide Schenkel zusammen."]],
              h: "Zieh die Grundseiten vom Umfang ab. Der Rest verteilt sich auf zwei gleich lange Schenkel.",
              l: `${u} − ${a} − ${c} = ${2 * b} und ${2 * b} : 2 = ${cm(b)}`,
            };
          },
        ])(),
      // Spiegelbild an der Achse, im Koordinatensystem
      () => {
        const quer = aus([true, false]); // Achse y = m statt x = m
        const m = z(-1, 2);
        const g = quer ? 3 : z(3, 4);
        const k = z(1, g - 1);
        const [u, o] = [z(-3, -1), z(1, 4)];
        const P = (x, y) => (quer ? [y, x] : [x, y]);
        const E0 = { A: [m - g, u], B: [m + g, u], C: [m + k, o], D: [m - k, o] };
        // gekippt: Umlaufsinn erhalten, also die Namen tauschen
        const E = quer ? { A: P(...E0.B), B: P(...E0.A), C: P(...E0.D), D: P(...E0.C) } : E0;
        const X = aus(["D", "C"]);
        const Y = X == "D" ? "C" : "D";
        const pt = P => `(${de(P[0])}|${de(P[1])})`;
        const text = P => `(${P.join("|")})`;
        return {
          f: `A${pt(E.A)}, B${pt(E.B)} und ${Y}${pt(E[Y])} sind Ecken eines gleichschenkligen Trapezes mit AB ∥ CD. Welche Koordinaten hat ${X}?`,
          b: bild(
            {
              breite: 400,
              hoehe: 330,
              rand: 6,
              um: [
                [-5.3, -4.3],
                [6.9, 5.9],
              ],
              size: 18,
            },
            f => {
              koordinaten(f, -5, 6, -4, 5);
              f.strecke(E.A, E.B);
              f.strecke(...(Y == "C" ? [E.B, E.C] : [E.A, E.D]));
              ["A", "B", Y].forEach(n => {
                f.punkt(E[n]);
                f.ecke(E[n], n, mitte(...P4(E)), "", 16);
              });
            },
            `Koordinatensystem mit den Punkten A${pt(E.A)}, B${pt(E.B)} und ${Y}${pt(E[Y])}`,
          ),
          art: "antwort",
          a: text(E[X]),
          e: "",
          x: [],
          h: `Die Achse geht durch die Mitte von AB. Wie weit ist ${Y} von ihr weg? ${X} liegt auf der anderen Seite genauso weit weg.`,
          l: `Die Mitte von AB liegt bei ${quer ? "y" : "x"} = ${de(m)}. ${Y} ist ${k} Kästchen davon entfernt, ${X} auf der anderen Seite auch: ${X}${pt(E[X])}`,
          E,
        };
      },
    ],
  });
  // Trapez mit den beiden Senkrechten und dem Stück, das übersteht
  function ueberstand(a, c, text) {
    const h = 2.6;
    const u = (a - c) / 2;
    const E = { A: [0, 0], B: [a, 0], C: [a - u, h], D: [u, h] };
    return bild(
      { breite: 420, hoehe: 230, rand: [40, 36] },
      f => {
        const M = [a / 2, h / 2];
        f.flaeche(P4(E));
        f.strecke([u, 0], E.D, "strich");
        f.strecke([a - u, 0], E.C, "strich");
        f.vieleck(P4(E), "ohne");
        f.strecke([0, 0], [u, 0], "rot");
        f.strecke([a - u, 0], [a, 0], "rot");
        f.mass([0, 0], [u, 0], text, M, "rot");
        f.mass([a - u, 0], [a, 0], text, M, "rot");
        f.mass(E.C, E.D, "c", M);
        f.gleich(E.B, E.C, 1);
        f.gleich(E.D, E.A, 1);
        ECKEN.forEach(X => f.ecke(E[X], X, M));
      },
      "Gleichschenkliges Trapez mit zwei Senkrechten durch C und D",
    );
  }

  neu("v8-gleichbau", {
    titel: "Gleichschenklige Trapeze konstruieren",
    ziel: 3,
    stufen: [
      () => {
        const { o, E } = gleichMasse();
        const um = aus([true, false]);
        return zeichne("Konstruiere das gleichschenklige Trapez ABCD mit AB ∥ CD.", {
          E,
          stuecke: um ? { a: o.a, d: o.b, α: o.β } : o,
          dazu: [ACHSE],
          gleich: ["b", "d"],
        });
      },
      () => {
        const { a, c, α, E } = bis(
          () => {
            const c = z(5, 9) / 2;
            const a = c + z(2, 4); // so steht a um 1, 1,5 oder 2 cm über
            const α = z(10, 15) * 5;
            const u = (a - c) / 2;
            return { a, c, α, E: gleichschenklig(a, u / Math.cos((α * Math.PI) / 180), α) };
          },
          ({ E }) => schoen(E, { min: 48, max: 132, kurz: 2 }) && E.C[1] < 5.5,
        );
        return zeichne(
          `Konstruiere das gleichschenklige Trapez ABCD mit AB ∥ CD, a = ${cm(a)}, c = ${cm(c)} und α = ${α}°.`,
          {
            E,
            stuecke: { a, α },
            gegeben: ["a", "c", "α"],
            dazu: [
              { k: "l", art: "lot", text: "Überstand", wert: (a - c) / 2, von: "A", zu: "B", neu: "D" },
              ACHSE,
            ],
            frage: {
              l: {
                f: "Wie weit steht a links über?",
                tipp: `a ist um ${cm(a - c)} länger als c. Das verteilt sich auf beide Seiten.`,
              },
            },
          },
        );
      },
      () =>
        aus([
          // AD ∥ BC
          () => {
            const { o, E } = gleichMasse();
            return zeichne("Achtung, diesmal ist AD ∥ BC. Konstruiere das gleichschenklige Trapez ABCD.", {
              E: weiter(E),
              stuecke: { b: o.a, c: o.b, γ: o.β },
              dazu: [ACHSE2],
              skizze: false,
            });
          },
          // Ohne Achse: gleiche Schenkel und gleiche Diagonalen
          () => {
            const { s, E } = bis(
              () => {
                const s = { a: z(11, 16) / 2, b: z(7, 10) / 2, e: z(13, 18) / 2 };
                const d = GEO.dreiecke({ c: s.a, a: s.b, b: s.e }).D[0];
                return { s, E: d ? gleichschenklig(s.a, s.b, d.β) : null };
              },
              ({ s, E }) =>
                !!E &&
                E.C[0] - E.D[0] >= 2 &&
                s.a - (E.C[0] - E.D[0]) > 1 &&
                schoen(E, { min: 48, max: 132, kurz: 2 }),
            );
            return zeichne("Konstruiere das gleichschenklige Trapez ABCD mit AB ∥ CD, diesmal ohne Achse.", {
              E,
              stuecke: { ...s, d: s.b, f: s.e },
              gegeben: ["a", "b", "e"],
              frage: {
                d: { f: "Wie lang ist d?", tipp: "Die beiden Schenkel b und d sind gleich lang." },
                f: {
                  f: "Wie lang ist f?",
                  tipp: "Im gleichschenkligen Trapez sind beide Diagonalen gleich lang.",
                },
              },
            });
          },
        ])(),
    ],
  });

  /* ---------- Drachenviereck ---------- */
  // AC ist die Achse, d = a und c = b
  const drachen = (e, a, b) => {
    const A = [0, 0];
    const C = [e, 0];
    const [D, B] = kreise(A, a, C, b);
    return B ? { A, B, C, D } : null;
  };
  const drachenMasse = ({ min = 50, max = 135, auf = 2 } = {}) =>
    bis(
      () => {
        const o = {
          e: z(5 * auf, 9 * auf) / auf,
          a: z(3 * auf, 7 * auf) / auf,
          b: z(3 * auf, 7 * auf) / auf,
        };
        return { o, E: drachen(o.e, o.a, o.b) };
      },
      ({ o, E }) => {
        if (!E || Math.abs(o.a - o.b) < 0.9) return false;
        const M = GEO.fuss(E.B, E.A, E.C);
        return M[0] > 0.8 && M[0] < o.e - 0.8 && schoen(E, { min, max, kurz: 2.5 });
      },
    );
  const ACHSE_AC = { k: "s", art: "spiegel", text: "Achse AC", achse: "AC", neu: "BD" };
  const ACHSE_BD = { k: "s", art: "spiegel", text: "Achse BD", achse: "BD", neu: "CA" };

  neu("v8-drachen", {
    titel: "Drachenviereck",
    stufen: [
      () => {
        const { o, E } = drachenMasse({ auf: 1 });
        const [f, a, e, x, h, l] = aus([
          [
            "Wie lang ist d?",
            o.a,
            "cm",
            [
              [
                o.b,
                "So lang ist c. Welche Seite liegt auf der anderen Seite der Achse, genau gegenüber von d?",
              ],
            ],
            "Falte den Drachen an der Achse. Welche Seite liegt dann auf d?",
            "An der Achse gespiegelt liegt a auf d: d = a",
          ],
          [
            "Wie lang ist c?",
            o.b,
            "cm",
            [[o.a, "So lang ist d. Welche Seite liegt beim Falten auf c?"]],
            "Falte den Drachen an der Achse. Welche Seite liegt dann auf c?",
            "An der Achse gespiegelt liegt b auf c: c = b",
          ],
          [
            "Wie groß ist der Umfang?",
            2 * o.a + 2 * o.b,
            "cm",
            [[o.a + o.b, "Das ist nur eine Hälfte. Ein Viereck hat vier Seiten."]],
            "Je zwei Seiten sind gleich lang.",
            `2 · ${o.a} + 2 · ${o.b} = ${cm(2 * o.a + 2 * o.b)}`,
          ],
        ]);
        const F = gedreht(E, aus([90, -90, 0, 180]));
        return {
          f: `ABCD ist ein Drachenviereck mit der Achse AC. ${f}`,
          b: figur(
            F,
            { breite: 380, hoehe: 280, seiten: { a: cm(o.a), b: cm(o.b) }, achse: laenger(F.A, F.C) },
            `Drachenviereck ABCD mit der Achse AC, a = ${cm(o.a)} und b = ${cm(o.b)}`,
          ),
          a,
          e,
          x,
          h,
          l,
        };
      },
      () =>
        aus([
          // β und δ sind gleich groß
          () => {
            const [α, γ] = bis(
              () => [z(50, 120), z(50, 120)],
              ([α, γ]) => (α + γ) % 2 == 0 && Math.abs(α - γ) > 10 && α + γ < 250 && α + γ > 130,
            );
            const a = (360 - α - γ) / 2;
            return {
              f: `Im Drachenviereck ABCD ist AC die Symmetrieachse. α = ${α}° und γ = ${γ}°. Wie groß ist β?`,
              a,
              e: "°",
              x: [
                [360 - α - γ, "So groß sind β und δ zusammen."],
                [180 - α, "α und β liegen zwar an derselben Seite, aber hier ist nichts parallel."],
              ],
              h: "β und δ sind gleich groß. Wie viel Grad bleiben für die beiden?",
              l: `360° − ${α}° − ${γ}° = ${2 * a}° und ${2 * a}° : 2 = ${a}°`,
            };
          },
          () => {
            const [α, β] = bis(
              () => [z(50, 120), z(85, 125)],
              ([α, β]) => 360 - α - 2 * β >= 35 && 360 - α - 2 * β <= 150 && 360 - α - 2 * β != α,
            );
            const a = 360 - α - 2 * β;
            return {
              f: `Im Drachenviereck ABCD ist AC die Symmetrieachse. α = ${α}° und β = ${β}°. Wie groß ist γ?`,
              a,
              e: "°",
              x: [
                [α, "α und γ liegen auf der Achse. Sie sind meistens verschieden groß."],
                [360 - α - β, "Da fehlt noch ein Winkel: δ ist genauso groß wie β."],
                [180 - α - β, "Im Viereck sind alle Winkel zusammen 360° groß."],
              ],
              h: "δ ist genauso groß wie β. Jetzt kennst du drei Winkel.",
              l: `δ = β = ${β}°, also γ = 360° − ${α}° − 2 · ${β}° = ${a}°`,
            };
          },
          () => {
            const f = z(3, 13);
            return {
              f: `Im Drachenviereck ABCD ist AC die Symmetrieachse. Die Diagonale f = BD ist ${cm(f)} lang. Wie weit ist die Ecke B von der Achse entfernt?`,
              art: "antwort",
              a: f / 2,
              e: "cm",
              x: [[f, "So weit ist es von B bis D. Die Achse liegt dazwischen."]],
              h: "Die Achse halbiert die andere Diagonale.",
              l: `${de(f)} : 2 = ${cm(f / 2)}`,
            };
          },
        ])(),
      () =>
        aus([
          // Welche Diagonale ist die Achse?
          () => {
            const bd = aus([true, false]);
            const [p, q] = bis(
              () => [z(3, 8), z(3, 8)],
              ([p, q]) => p != q,
            );
            const s = bd ? { a: p, b: p, c: q, d: q } : { a: p, b: q, c: q, d: p };
            const w = ["BD, denn A und C liegen sich gegenüber.", "AC, denn B und D liegen sich gegenüber."];
            return {
              f: `Ein Drachenviereck hat die Seiten ${werte(s, SEITEN)}. Welche Diagonale ist die Symmetrieachse?`,
              ...(() => {
                const r = bd ? w[0] : w[1];
                return wahl(r, w);
              })(),
              h: "Mach dir eine Planfigur. An den Enden der Achse treffen sich zwei gleich lange Seiten.",
              l: bd
                ? "a = b treffen sich in B, c = d treffen sich in D. Also ist BD die Achse."
                : "a = d treffen sich in A, b = c treffen sich in C. Also ist AC die Achse.",
            };
          },
          () => {
            const bd = aus([true, false]);
            return {
              f: `Im Drachenviereck ABCD ist ${bd ? "BD" : "AC"} die Symmetrieachse. Was stimmt immer?`,
              ...wahl(bd ? "α = γ und a = b" : "β = δ und a = d", [
                bd ? "β = δ und a = d" : "α = γ und a = b",
                "α = β und a = c",
                "e = f und a = c",
              ]),
              kurz: true,
              h: "Falte das Viereck in Gedanken an der Achse. Welche Ecken liegen dann aufeinander?",
              l: bd
                ? "Beim Falten an BD liegt A auf C. Also α = γ, a = b und c = d."
                : "Beim Falten an AC liegt B auf D. Also β = δ, a = d und b = c.",
            };
          },
          // Halber Winkel auf der Achse
          () => {
            const [h, β] = bis(
              () => [z(25, 50), z(85, 120)],
              ([h, β]) => 180 - h - β >= 20 && 180 - h - β <= 60 && 180 - h - β != h,
            );
            const a = 180 - h - β;
            return {
              f: `Im Drachenviereck ABCD ist AC die Symmetrieachse, α = ${2 * h}° und β = ${β}°. Wie groß ist der Winkel zwischen AC und b?`,
              a,
              e: "°",
              x: [
                [2 * a, "So groß ist der ganze Winkel γ. Die Achse halbiert ihn."],
                [180 - 2 * h - β, "Im Dreieck ABC liegt bei A nur der halbe Winkel α."],
              ],
              h: "Rechne im Dreieck ABC. Die Achse halbiert α, und die Winkel im Dreieck sind zusammen 180° groß.",
              l: `α : 2 = ${h}°. Im Dreieck ABC bleiben 180° − ${h}° − ${β}° = ${a}°.`,
            };
          },
        ])(),
    ],
  });

  neu("v8-drachenbau", {
    titel: "Drachenvierecke konstruieren",
    ziel: 3,
    stufen: [
      () => {
        const { o, E } = drachenMasse();
        return zeichne("Konstruiere das Drachenviereck ABCD mit der Achse AC.", {
          E,
          stuecke: { e: o.e, a: o.a, b: o.b },
          dazu: [ACHSE_AC],
        });
      },
      () =>
        aus([
          // Seite, Winkel, Seite, dann spiegeln oder mit gleichen Seiten weiter
          () => {
            const { s, E } = bis(
              () => {
                const s = { a: z(6, 13) / 2, b: z(6, 13) / 2, β: z(16, 25) * 5 };
                const d = GEO.dreiecke({ c: s.a, a: s.b, β: s.β }).D[0];
                return { s, E: drachen(d.b, s.a, s.b) };
              },
              ({ s, E }) =>
                !!E && Math.abs(s.a - s.b) > 0.9 && schoen(E, { min: 45, max: 135 }) && GEO.konvex(P4(E)),
            );
            return aus([true, false])
              ? zeichne(`${SELBST} Dann konstruiere das Drachenviereck ABCD mit der Achse AC.`, {
                  E,
                  stuecke: s,
                  dazu: [ACHSE_AC],
                  skizze: false,
                })
              : zeichne(
                  "Konstruiere das Drachenviereck ABCD mit der Achse AC, diesmal nur mit dem Zirkel zur Ecke D.",
                  {
                    E,
                    stuecke: { a: s.a, b: s.b, β: s.β, c: s.b, d: s.a },
                    gegeben: ["a", "b", "β"],
                    frage: {
                      c: { f: "Wie lang ist c?", tipp: "c ist das Spiegelbild von b." },
                      d: { f: "Wie lang ist d?", tipp: "d ist das Spiegelbild von a." },
                    },
                  },
                );
          },
          // Achse BD wie im Schulbuch: a = b und c = d
          () => {
            const { o, E } = drachenMasse();
            return zeichne(`${SELBST} Dann konstruiere das Drachenviereck ABCD mit der Achse BD.`, {
              E: weiter(E),
              stuecke: { f: o.e, a: o.a, d: o.b },
              dazu: [ACHSE_BD],
              skizze: false,
            });
          },
        ])(),
      // Ein ganzer Winkel auf der Achse ist gegeben, gebraucht wird der halbe
      () => {
        const bd = aus([true, false]);
        const { e, a, w, E } = bis(
          () => {
            const e = z(12, 17) / 2;
            const a = z(7, 11) / 2;
            const w = z(6, 11) * 10;
            const B = ab([0, 0], -w / 2, a);
            return { e, a, w, E: { A: [0, 0], B, C: [e, 0], D: [B[0], -B[1]] } };
          },
          ({ a, E }) =>
            Math.abs(weit(E.B, E.C) - a) > 0.8 && schoen(E, { min: 45, max: 135 }) && GEO.konvex(P4(E)),
        );
        const [W, S, A, N] = bd ? ["β", "f", "B", "D"] : ["α", "e", "A", "C"];
        return zeichne(
          `Konstruiere das Drachenviereck ABCD mit der Achse ${bd ? "BD" : "AC"}: ${S} = ${cm(e)}, a = ${cm(a)} und ${W} = ${w}°.`,
          {
            E: bd ? weiter(E) : E,
            stuecke: { [S]: e, a },
            gegeben: [S, "a", W],
            dazu: [
              {
                k: "h",
                art: "halb",
                text: `${W}\u00a0:\u00a02`,
                wert: w / 2,
                von: A,
                zu: N,
                neu: bd ? "A" : "B",
              },
              bd ? ACHSE_BD : ACHSE_AC,
            ],
            frage: {
              h: {
                f: `Wie groß ist ${W} : 2?`,
                tipp: `Die Achse halbiert ${W}. Zwischen der Achse und der Seite liegt nur die Hälfte von ${w}°.`,
              },
            },
          },
        );
      },
    ],
  });

  /* ---------- Parallelogramm ---------- */
  const parallelo = (a, b, β) => {
    const B = [a, 0];
    const C = ab(B, 180 - β, b);
    return { A: [0, 0], B, C, D: [C[0] - a, C[1]] };
  };
  // Aus einer Seite und den beiden Diagonalen, M ist ihr Schnittpunkt
  const ausDiagonalen = (a, e, f) => {
    const [M] = kreise([0, 0], e / 2, [a, 0], f / 2);
    return M && M[1] > 0
      ? { A: [0, 0], B: [a, 0], C: [2 * M[0], 2 * M[1]], D: [2 * M[0] - a, 2 * M[1]], M }
      : null;
  };
  const ohneM = ({ A, B, C, D }) => ({ A, B, C, D });
  const SEITENFRAGE = {
    b: {
      f: "Wie lang ist b?",
      tipp: "b liegt der Seite d gegenüber. Im Parallelogramm sind solche Seiten gleich lang.",
    },
    c: {
      f: "Wie lang ist c?",
      tipp: "c liegt der Seite a gegenüber. Im Parallelogramm sind solche Seiten gleich lang.",
    },
    d: {
      f: "Wie lang ist d?",
      tipp: "d liegt der Seite b gegenüber. Im Parallelogramm sind solche Seiten gleich lang.",
    },
  };

  neu("v8-parallel", {
    titel: "Parallelogramm, Raute, Rechteck",
    stufen: [
      () => {
        const [a, b] = bis(
          () => [z(5, 9), z(3, 6)],
          ([a, b]) => a > b,
        );
        const β = aus([z(50, 78), z(102, 130)]);
        const E = gedreht(parallelo(a, b, β), aus([0, 180]));
        const α = 180 - β;
        const [f, x0, e, x, h, l] = aus([
          [
            "Wie groß ist δ?",
            β,
            "°",
            [[α, "So groß ist α. δ liegt β gegenüber."]],
            "δ liegt β gegenüber. Was weißt du über Winkel, die sich gegenüberliegen?",
            `Gegenüberliegende Winkel sind gleich groß: δ = β = ${β}°`,
          ],
          [
            "Wie groß ist α?",
            α,
            "°",
            [[β, "So groß ist δ, denn δ liegt β gegenüber. α liegt neben β."]],
            "α liegt neben β. Benachbarte Winkel sind zusammen 180° groß.",
            `180° − ${β}° = ${α}°`,
          ],
          [
            "Wie groß ist γ?",
            α,
            "°",
            [[β, "So groß ist δ, denn δ liegt β gegenüber. γ liegt neben β."]],
            "γ liegt neben β. Benachbarte Winkel sind zusammen 180° groß.",
            `180° − ${β}° = ${α}°`,
          ],
          [
            "Wie lang ist c?",
            a,
            "cm",
            [[b, "So lang ist d. Welche Seite liegt c gegenüber?"]],
            "Welche Seite liegt c gegenüber?",
            "Gegenüberliegende Seiten sind gleich lang: c = a",
          ],
          [
            "Wie lang ist d?",
            b,
            "cm",
            [[a, "So lang ist c. Welche Seite liegt d gegenüber?"]],
            "Welche Seite liegt d gegenüber?",
            "Gegenüberliegende Seiten sind gleich lang: d = b",
          ],
        ]);
        return {
          f: `ABCD ist ein Parallelogramm. ${f}`,
          b: figur(
            E,
            {
              breite: 400,
              hoehe: 230,
              seiten: { a: cm(a), b: cm(b) },
              winkel: { β: grad(β) },
            },
            `Parallelogramm ABCD mit a = ${cm(a)}, b = ${cm(b)} und β = ${β}°`,
          ),
          a: x0,
          e,
          x,
          h,
          l,
        };
      },
      () =>
        aus([
          () => {
            const k = aus(["e", "f"]);
            const [X] = SEITE[k];
            const d = z(7, 19) / 2;
            const halb = aus([true, false]);
            return {
              f: halb
                ? `Im Parallelogramm ABCD schneiden sich die Diagonalen in M. ${k} ist ${cm(2 * d)} lang. Wie lang ist die Strecke ${X}M?`
                : `Im Parallelogramm ABCD schneiden sich die Diagonalen in M. Die Strecke ${X}M ist ${cm(d)} lang. Wie lang ist die Diagonale ${k}?`,
              art: "antwort",
              a: halb ? d : 2 * d,
              e: "cm",
              x: [
                [
                  halb ? 2 * d : d,
                  halb ? `So lang ist die ganze Diagonale ${k}.` : "Das ist nur die Hälfte der Diagonale.",
                ],
              ],
              h: "Die Diagonalen halbieren sich gegenseitig. M liegt genau in der Mitte.",
              l: halb ? `${de(2 * d)} : 2 = ${cm(d)}` : `2 · ${de(d)} = ${cm(2 * d)}`,
            };
          },
          () => {
            const [a, b] = bis(
              () => [z(5, 12), z(3, 9)],
              ([a, b]) => a != b,
            );
            const u = 2 * (a + b);
            return {
              f: `Ein Parallelogramm hat den Umfang ${cm(u)}. Die Seite a ist ${cm(a)} lang. Wie lang ist b?`,
              a: b,
              e: "cm",
              x: [
                [u - a, "Auch c ist so lang wie a. Und b kommt ebenfalls zweimal vor."],
                [u - 2 * a, "So lang sind b und d zusammen."],
              ],
              h: "Jede Länge kommt zweimal vor. Wie lang sind a und b zusammen?",
              l: `${u} : 2 = ${a + b} und ${a + b} − ${a} = ${cm(b)}`,
            };
          },
          () => {
            const a = z(4, 14);
            const hin = aus([true, false]);
            return {
              f: hin
                ? `Eine Raute hat die Seitenlänge ${cm(a)}. Wie groß ist ihr Umfang?`
                : `Eine Raute hat den Umfang ${cm(4 * a)}. Wie lang ist eine Seite?`,
              a: hin ? 4 * a : a,
              e: "cm",
              x: [
                [2 * a, hin ? "Eine Raute hat vier gleich lange Seiten." : "Das sind zwei Seiten zusammen."],
              ],
              h: "In einer Raute sind alle vier Seiten gleich lang.",
              l: hin ? `4 · ${a} = ${cm(4 * a)}` : `${4 * a} : 4 = ${cm(a)}`,
            };
          },
          () => {
            const m = z(5, 17) / 2;
            return {
              f: `Im Rechteck ABCD schneiden sich die Diagonalen in M. Die Strecke AM ist ${cm(m)} lang. Wie lang ist die Diagonale BD?`,
              art: "antwort",
              a: 2 * m,
              e: "cm",
              x: [[m, "So lang ist die Strecke BM. Gefragt ist die ganze Diagonale."]],
              h: "Im Rechteck sind beide Diagonalen gleich lang, und sie halbieren sich.",
              l: `AC = 2 · ${de(m)} = ${cm(2 * m)}, und BD ist genauso lang.`,
            };
          },
        ])(),
      () =>
        aus([
          () => {
            const d = aus([2, 3, 4, 5, 7, 8, 9]) * 10;
            const s = (180 - d) / 2;
            const um = aus([true, false]);
            const [p, q] = aus([
              ["α", "β"],
              ["γ", "β"],
              ["δ", "γ"],
            ]);
            return {
              f: `In einem Parallelogramm ist ${p} um ${d}° größer als ${q}. Wie groß ist ${um ? p : q}?`,
              a: um ? s + d : s,
              e: "°",
              x: [
                [um ? s : s + d, `So groß ist ${um ? q : p}. Gefragt ist ${um ? p : q}.`],
                [180 - d, "Das musst du noch auf beide Winkel verteilen."],
              ],
              h: `${p} und ${q} liegen nebeneinander, zusammen sind sie 180° groß. Zieh zuerst die ${d}° ab, die ${p} mehr hat.`,
              l: `180° − ${d}° = ${180 - d}°, also ${q} = ${180 - d}° : 2 = ${s}°${um ? ` und ${p} = ${s + d}°` : ""}`,
            };
          },
          () => {
            const k = aus([2, 3, 4, 5]);
            const s = 180 / (k + 1);
            return {
              f: `In einem Parallelogramm ist β ${k}-mal so groß wie α. Wie groß ist α?`,
              a: s,
              e: "°",
              x: [
                [360 / (k + 1), "α und β liegen nebeneinander. Zusammen sind sie nur 180° groß."],
                [s * k, "So groß ist β. Gefragt ist α."],
              ],
              h: `α und β sind zusammen 180° groß. Das sind ${k + 1} gleiche Teile.`,
              l: `180° : ${k + 1} = ${s}°`,
            };
          },
          () => {
            const α = aus([z(20, 58), z(62, 65)]) * 2; // bei 120° wäre β genauso groß wie die Hälfte
            return {
              f: `Die Raute ABCD hat den Winkel α = ${α}°. Die Diagonale AC teilt ihn. Wie groß ist jeder Teil?`,
              a: α / 2,
              e: "°",
              x: [[180 - α, "So groß ist β. Gefragt ist ein Teil von α."]],
              h: "In einer Raute sind die Diagonalen Symmetrieachsen.",
              l: `Die Diagonale halbiert den Winkel: ${α}° : 2 = ${α / 2}°`,
            };
          },
          () => {
            const a = z(3, 9);
            return {
              f: `Eine Raute ABCD hat die Seitenlänge ${cm(a)} und den Winkel α = 60°. Wie lang ist die Diagonale BD?`,
              a,
              e: "cm",
              x: [[2 * a, "Miss in einer Skizze nach: So lang ist BD nicht."]],
              h: "Schau dir das Dreieck ABD an. Zwei Seiten sind gleich lang. Wie groß sind seine Winkel?",
              l: `Im Dreieck ABD sind a und d gleich lang und α = 60°. Dann sind alle Winkel 60° groß, das Dreieck ist gleichseitig. Also BD = ${cm(a)}.`,
            };
          },
        ])(),
    ],
  });

  const paraMasse = () =>
    bis(
      () => {
        const o = { a: z(10, 15) / 2, b: z(6, 10) / 2, β: z(11, 25) * 5 };
        return { o, E: parallelo(o.a, o.b, o.β) };
      },
      ({ o, E }) => o.β != 90 && o.a - o.b >= 1 && schoen(E, { min: 50, max: 130 }),
    );

  neu("v8-parallelbau", {
    titel: "Parallelogramme konstruieren",
    ziel: 3,
    stufen: [
      () => {
        const { o, E } = paraMasse();
        return zeichne("Konstruiere das Parallelogramm ABCD.", {
          E,
          stuecke: { ...o, c: o.a, d: o.b },
          gegeben: ["a", "b", "β"],
          frage: { c: SEITENFRAGE.c, d: SEITENFRAGE.d },
        });
      },
      () =>
        aus([
          // Zwei Seiten und eine Diagonale
          () => {
            const um = aus([true, false]);
            const { s, E } = bis(
              () => {
                const s = { a: z(9, 14) / 2, b: z(6, 10) / 2, e: z(11, 17) / 2 };
                const d = GEO.dreiecke({ c: s.a, a: s.b, b: s.e }).D[0];
                return { s, E: d ? parallelo(s.a, s.b, d.β) : null };
              },
              ({ s, E }) =>
                !!E &&
                s.a - s.b >= 0.5 &&
                schoen(E, { min: 50, max: 130 }) &&
                Math.abs(stuecke(E).β - 90) > 4,
            );
            return um
              ? zeichne(`${SELBST} Dann konstruiere das Parallelogramm ABCD.`, {
                  E,
                  stuecke: { a: s.a, b: s.b, e: s.e, c: s.a, d: s.b },
                  frage: { c: SEITENFRAGE.c, d: SEITENFRAGE.d },
                  skizze: false,
                })
              : zeichne(`${SELBST} Dann konstruiere das Parallelogramm ABCD.`, {
                  E: spiegeln(E),
                  stuecke: { a: s.a, d: s.b, f: s.e, b: s.b, c: s.a },
                  frage: { b: SEITENFRAGE.b, c: SEITENFRAGE.c },
                  skizze: false,
                });
          },
          // Mit Parallelen statt Zirkel
          () => {
            const { o, E } = paraMasse();
            const α = 180 - o.β;
            return zeichne(`${SELBST} Dann konstruiere das Parallelogramm ABCD mit Parallelen.`, {
              E,
              stuecke: { a: o.a, d: o.b, α },
              dazu: [
                { k: "p", art: "parallel", text: "∥ AB", zu: "AB", neu: "CD" },
                { k: "q", art: "parallel", text: "∥ AD", zu: "DA", neu: "BC" },
              ],
              skizze: false,
            });
          },
        ])(),
      () =>
        aus([
          // Aus den Diagonalen
          () => {
            const { a, e, f, E } = bis(
              () => {
                const [a, e, f] = [z(9, 13) / 2, z(6, 10), z(5, 9)];
                return { a, e, f, E: ausDiagonalen(a, e, f) };
              },
              ({ e, f, E }) => !!E && e != f && schoen(ohneM(E), { min: 50, max: 130, kurz: 2.8 }),
            );
            return zeichne(
              `Konstruiere das Parallelogramm ABCD mit a = ${cm(a)}, e = ${cm(e)} und f = ${cm(f)}. Fang mit dem Dreieck ABM an.`,
              {
                E,
                hilf: "M",
                diagonalen: true,
                stuecke: { a },
                gegeben: ["a", "e", "f"],
                dazu: [
                  { k: "x", art: "strecke", text: GEO.laenge("AM"), wert: e / 2, von: "A", neu: "M" },
                  { k: "y", art: "strecke", text: GEO.laenge("BM"), wert: f / 2, von: "B", neu: "M" },
                  { k: "z", art: "punkt", text: "über M verdoppeln", an: "M", neu: "CD" },
                ],
                frage: {
                  x: { f: "Wie lang ist die Strecke AM?", tipp: `M halbiert die Diagonale e = ${cm(e)}.` },
                  y: { f: "Wie lang ist die Strecke BM?", tipp: `M halbiert die Diagonale f = ${cm(f)}.` },
                },
              },
            );
          },
          // Raute
          () => {
            const { a, e, E } = bis(
              () => {
                const [a, e] = [z(8, 12) / 2, z(5, 9)];
                return { a, e, E: drachen(e, a, a) };
              },
              ({ E }) => !!E && schoen(E, { min: 50, max: 130 }) && Math.abs(stuecke(E).α - 90) > 4,
            );
            const gleich = X => ({
              f: `Wie lang ist ${X}?`,
              tipp: "In einer Raute sind alle vier Seiten gleich lang.",
            });
            return zeichne(`Konstruiere die Raute ABCD mit a = ${cm(a)} und e = ${cm(e)}.`, {
              E,
              stuecke: { a, e, b: a, c: a, d: a },
              gegeben: ["a", "e"],
              frage: { b: { ...gleich("b"), alle: ["c", "d"] } },
            });
          },
          // Rechteck
          () => {
            const { a, e, E } = bis(
              () => {
                const [a, e] = [z(8, 13) / 2, z(11, 16) / 2];
                const b = Math.sqrt(Math.max(0, e * e - a * a));
                return { a, e, E: { A: [0, 0], B: [a, 0], C: [a, b], D: [0, b] } };
              },
              ({ E }) => E.C[1] >= 2.6 && E.C[1] <= 5.5 && Math.abs(E.C[1] - E.B[0]) > 0.6,
            );
            return zeichne(`Konstruiere das Rechteck ABCD mit a = ${cm(a)} und e = ${cm(e)}.`, {
              E,
              stuecke: { a, e, β: 90, f: e, α: 90 },
              gegeben: ["a", "e"],
              frage: {
                β: {
                  f: "Wie groß ist β?",
                  tipp: "Im Rechteck sind alle vier Winkel rechte Winkel.",
                  alle: ["α"],
                },
                f: { f: "Wie lang ist f?", tipp: "Im Rechteck sind beide Diagonalen gleich lang." },
              },
            });
          },
        ])(),
    ],
  });

  /* ---------- Parallelogramm im Koordinatensystem ---------- */
  const pt = P => `(${de(P[0])}|${de(P[1])})`;
  const pfeil = (P, Q) => [Q[0] - P[0], Q[1] - P[1]];
  const schritte = ([x, y]) =>
    und(
      [
        x && `${Math.abs(x)} nach ${x > 0 ? "rechts" : "links"}`,
        y && `${Math.abs(y)} nach ${y > 0 ? "oben" : "unten"}`,
      ].filter(Boolean),
    );
  const plus = (P, v) => [P[0] + v[0], P[1] + v[1]];
  // Parallelogramm mit Ecken auf dem Gitter, das nicht zu flach ist
  const imGitter = (x1 = 5, y1 = 4) =>
    bis(
      () => {
        const A = [z(-x1, 0), z(-y1, 0)];
        const B = [z(0, x1), z(-y1, 1)];
        const C = [z(0, x1), z(0, y1)];
        return { A, B, C, D: plus(A, pfeil(B, C)) };
      },
      E =>
        GEO.konvex(P4(E)) &&
        P4(E).every(([x, y]) => Math.abs(x) <= x1 && Math.abs(y) <= y1) &&
        schoen(E, { min: 40, max: 140, kurz: 2.2, lang: 9 }) &&
        arten(E).pop() == "Parallelogramm" &&
        E.A[1] != E.B[1],
      20000,
    );
  const PLAN = [
    [-5.4, -4.4],
    [5.9, 4.9],
  ];

  neu("v8-punkte", {
    titel: "Parallelogramm im Koordinatensystem",
    stufen: [
      () => {
        const E = imGitter();
        const X = aus(ECKEN);
        const i = ECKEN.indexOf(X);
        const [V, N, G] = [3, 1, 2].map(n => ECKEN[(i + n) % 4]); // Nachbarn und die Ecke gegenüber
        const v = pfeil(E[G], E[V]); // derselbe Pfeil führt vom anderen Nachbarn zu X
        const start = bis(
          () => [z(-5, 5), z(-4, 4)],
          P => ECKEN.every(Y => weit(P, E[Y]) > 1.9) && GEO.konvex(ECKEN.map(Y => (Y == X ? P : E[Y]))),
          3000,
        );
        return {
          f: `Zieh die Ecke ${X} so, dass ABCD ein Parallelogramm wird.`,
          art: "gitter",
          achsen: true,
          um: PLAN,
          E: { ...ohneM(E), [X]: start },
          zieh: X,
          a: { [X]: E[X] },
          tipp(F) {
            const w = pfeil(F[N], F[X]);
            return w.join() == "0,0"
              ? `${X} liegt genau auf ${N}. Zieh die Ecke weg.`
              : `Von ${G} nach ${V} geht es ${schritte(v)}. Von ${N} nach ${X} geht es bei dir ${schritte(w)}. Im Parallelogramm muss das gleich sein.`;
          },
          h: `Von ${N} nach ${X} muss es genauso weitergehen wie von ${G} nach ${V}. Zähle die Kästchen.`,
          l: `Von ${G} nach ${V} geht es ${schritte(v)}, also auch von ${N} nach ${X}: ${X}${pt(E[X])}`,
        };
      },
      () => {
        const E = imGitter(8, 7);
        const X = aus(["D", "D", "B", "C", "A"]);
        const i = ECKEN.indexOf(X);
        const [V, N, G] = [3, 1, 2].map(n => ECKEN[(i + n) % 4]);
        const v = pfeil(E[G], E[V]);
        const falsch = [plus(E[G], pfeil(E[N], E[V])), plus(E[G], pfeil(E[V], E[N]))];
        return {
          f: `${ECKEN.filter(Y => Y != X)
            .map(Y => Y + pt(E[Y]))
            .join(", ")
            .replace(/, ([A-D]\()/g, ", $1")} sind Ecken des Parallelogramms ABCD. Berechne ${X}.`,
          art: "antwort",
          a: `(${E[X].join("|")})`,
          x: falsch.map(P => [
            w => ANTWORT.passt(w, `(${P.join("|")})`).ok,
            `Damit entsteht zwar ein Parallelogramm, aber die Ecken heißen dann nicht der Reihe nach A, B, C, D. Nimm den Pfeil von ${G} nach ${V}.`,
          ]),
          h: `Der Pfeil von ${G} nach ${V} ist derselbe wie der von ${N} nach ${X}. Spitze minus Fuß!`,
          l: `Von ${G} nach ${V}: ${vektor(v)}. Von ${N} aus derselbe Pfeil: ${X}${pt(E[X])}`,
          E,
          X,
        };
      },
      () =>
        aus([
          // Über den Schnittpunkt der Diagonalen
          () => {
            const M = [z(-3, 3), z(-3, 3)];
            const A = bis(
              () => [M[0] - z(1, 6), M[1] - z(1, 5)],
              () => true,
            );
            const X = aus(["A", "B", "C", "D"]);
            const Y = { A: "C", B: "D", C: "A", D: "B" }[X];
            const um = { A: [1, 1], B: [-1, 1], C: [-1, -1], D: [1, -1] }[Y];
            const P = [M[0] - um[0] * (M[0] - A[0]), M[1] - um[1] * (M[1] - A[1])];
            const v = pfeil(P, M);
            const Q = plus(M, v);
            return {
              f: `Im Parallelogramm ABCD ist ${Y}${pt(P)} eine Ecke und M${pt(M)} der Schnittpunkt der Diagonalen. Berechne ${X}.`,
              art: "antwort",
              a: `(${Q.join("|")})`,
              x: [
                [
                  w => ANTWORT.passt(w, `(${v.join("|")})`).ok,
                  `Das ist der Pfeil von ${Y} nach M. Setze ihn jetzt noch einmal an M an.`,
                ],
              ],
              h: `M halbiert die Diagonale. Von M nach ${X} ist es derselbe Pfeil wie von ${Y} nach M.`,
              l: `Von ${Y} nach M: ${vektor(v)}. Von M aus derselbe Pfeil: ${X}${pt(Q)}`,
              E: { M, [X]: Q, [Y]: P },
              X,
            };
          },
          // Schnittpunkt der Diagonalen
          () => {
            const E = bis(
              () => imGitter(8, 7),
              E => (E.A[0] + E.C[0]) % 2 == 0 && (E.A[1] + E.C[1]) % 2 == 0,
            );
            const M = mitte(E.A, E.C);
            const v = pfeil(E.A, E.C);
            return {
              f: `Das Parallelogramm ABCD hat die Ecken A${pt(E.A)}, B${pt(E.B)}, C${pt(E.C)} und D${pt(E.D)}. In welchem Punkt M schneiden sich die Diagonalen?`,
              art: "antwort",
              a: `(${M.join("|")})`,
              x: [
                [
                  w => ANTWORT.passt(w, `(${v.join("|")})`).ok,
                  "Das ist der Pfeil von A nach C. Geh von A aus nur die Hälfte davon.",
                ],
              ],
              h: "M liegt genau in der Mitte zwischen A und C. Geh den halben Pfeil von A nach C.",
              l: `Von A nach C: ${vektor(v)}, die Hälfte davon ist ${vektor([v[0] / 2, v[1] / 2])}. Von A aus: M${pt(M)}`,
              E: { ...ohneM(E), M },
              X: "M",
            };
          },
          // Ist es ein Parallelogramm?
          () => {
            const ja = aus([true, false]);
            const E = imGitter(8, 7);
            const F = ohneM(E);
            if (!ja)
              F.D = bis(
                () => [E.D[0] + z(-2, 2), E.D[1] + z(-2, 2)],
                P => P.join() != E.D.join() && GEO.konvex([E.A, E.B, E.C, P]),
              );
            const [u, v] = [pfeil(F.A, F.B), pfeil(F.D, F.C)];
            return {
              f: `Ist das Viereck A${pt(F.A)}, B${pt(F.B)}, C${pt(F.C)}, D${pt(F.D)} ein Parallelogramm?`,
              w: ["Ja", "Nein"],
              a: ja ? 0 : 1,
              h: "Vergleiche den Pfeil von A nach B mit dem Pfeil von D nach C.",
              l: `Von A nach B: ${vektor(u)}, von D nach C: ${vektor(v)}. ${ja ? "Derselbe Pfeil, also parallel und gleich lang." : "Das sind verschiedene Pfeile."}`,
              E: F,
              X: "?",
            };
          },
        ])(),
    ],
  });
  // Koordinaten eines Pfeils untereinander, wie im Heft
  function vektor([x, y]) {
    return `<span class="vek" role="img" aria-label="${de(x)}, ${de(y)}"><i>${de(x)}</i><i>${de(y)}</i></span>`;
  }

  /* ---------- Haus der Vierecke ---------- */
  const NAMEN = [
    "allgemeines Viereck",
    "Trapez",
    "gleichschenkliges Trapez",
    "Drachenviereck",
    "Parallelogramm",
    "Raute",
    "Rechteck",
    "Quadrat",
  ];
  // Der genaueste Name eines Vierecks
  const genau = E => {
    const L = arten(E);
    return L.length ? (L.length == 1 ? NAMEN[0] : L.pop()) : "";
  };
  // Zufällige Figur auf dem Gitter mit genau diesem Namen, oft schräg liegend
  const aufGitter = name => {
    const [B, H] = [9, 6];
    const r = () => [z(-5, 5), z(-5, 5)];
    const bau = {
      Quadrat: () => {
        const u = r();
        return [[0, 0], u, plus(u, [-u[1], u[0]]), [-u[1], u[0]]];
      },
      Rechteck: () => {
        const u = aus([
          [z(3, 8), 0],
          [0, z(3, 6)],
          [z(1, 2), z(1, 2)],
          [z(1, 3), -z(1, 3)],
        ]);
        const k = z(1, 3);
        const l = z(1, 3);
        const [p, q] = [u.map(x => x * k), [-u[1] * l, u[0] * l]];
        return [[0, 0], p, plus(p, q), q];
      },
      Raute: () => {
        const [p, q] = [z(1, 5), z(1, 5)];
        const [u, v] = aus([
          [
            [p, q],
            [q, p],
          ],
          [
            [p, -q],
            [p, q],
          ],
          [
            [p, q],
            [-p, q],
          ],
          [
            [p, q],
            [-q, -p],
          ],
        ]);
        return [[0, 0], u, plus(u, v), v];
      },
      Parallelogramm: () => {
        const [u, v] = [r(), r()];
        return [[0, 0], u, plus(u, v), v];
      },
      Drachenviereck: () => {
        const [p, q, h] = [z(1, 4), z(1, 5), z(1, 3)];
        const d = aus([
          [1, 0],
          [0, 1],
          [1, 1],
          [1, -1],
        ]);
        const n = [-d[1], d[0]];
        const P = (s, t) => [s * d[0] + t * n[0], s * d[1] + t * n[1]];
        return [P(0, 0), P(p, -h), P(p + q, 0), P(p, h)];
      },
      "gleichschenkliges Trapez": () => {
        const [g, k, h] = [z(2, 4), z(1, 3), z(2, 5)];
        const d = aus([
          [1, 0],
          [0, 1],
          [1, 1],
        ]);
        const n = [-d[1], d[0]];
        const P = (s, t) => [s * d[0] + t * n[0], s * d[1] + t * n[1]];
        return [P(-g, 0), P(g, 0), P(k, h), P(-k, h)];
      },
      Trapez: () => {
        const u = [z(0, 3), z(-2, 2)];
        const v = r();
        const [k, l] = [z(1, 4), z(1, 4)];
        const A = [0, 0];
        return [
          A,
          u.map(x => x * k),
          plus(
            v,
            u.map(x => x * l),
          ),
          v,
        ];
      },
      "allgemeines Viereck": () => [r(), r(), r(), r()],
    }[name];
    return bis(
      () => {
        const L = bau();
        const [x0, y0] = [0, 1].map(i => Math.min(...L.map(P => P[i])));
        const M = L.map(P => [P[0] - x0, P[1] - y0]);
        const n = z(0, 3); // die Ecke A darf überall liegen
        return Object.fromEntries(ECKEN.map((X, i) => [X, M[(i + n) % 4]]));
      },
      E =>
        genau(E) == name &&
        P4(E).every(([x, y]) => x <= B && y <= H) &&
        schoen(E, { min: 35, max: 145, kurz: 1.9, lang: 10 }) &&
        ["e", "f"].every(d => stuecke(E)[d] > 2.4) &&
        flaeche(E) > 6,
      40000,
    );
  };
  function flaeche(E) {
    const L = P4(E);
    return L.reduce((n, P, i) => n + P[0] * L[(i + 1) % 4][1] - L[(i + 1) % 4][0] * P[1], 0) / 2;
  }

  // Warum ein Name passt. Die Kästchen verraten es
  const WARUM = {
    "allgemeines Viereck": "Keine zwei Seiten sind parallel, und es gibt keine Symmetrieachse.",
    Trapez: "Zwei Seiten sind parallel, die beiden anderen nicht. Gleich lang sind die Schenkel auch nicht.",
    "gleichschenkliges Trapez": "Zwei Seiten sind parallel, und die beiden Schenkel sind gleich lang.",
    Drachenviereck: "Je zwei Seiten, die sich treffen, sind gleich lang. Eine Diagonale ist Symmetrieachse.",
    Parallelogramm:
      "Gegenüberliegende Seiten sind parallel, aber die Seiten sind verschieden lang und die Winkel nicht 90° groß.",
    Raute: "Alle vier Seiten sind gleich lang, die Winkel sind aber nicht 90° groß.",
    Rechteck: "Alle Winkel sind 90° groß, die Seiten sind aber verschieden lang.",
    Quadrat: "Alle Seiten sind gleich lang, und alle Winkel sind 90° groß. Auch wenn es auf der Ecke steht.",
  };
  // Steckbriefe: was man weiß, und wie das Viereck dann sicher heißt
  const STECKBRIEF = [
    [
      "Meine Diagonalen halbieren sich. Sie sind verschieden lang und stehen schräg zueinander.",
      "Parallelogramm",
    ],
    ["Meine Diagonalen sind gleich lang und halbieren sich. Sie stehen schräg zueinander.", "Rechteck"],
    ["Meine Diagonalen halbieren sich und stehen senkrecht aufeinander. Sie sind verschieden lang.", "Raute"],
    ["Meine Diagonalen sind gleich lang, halbieren sich und stehen senkrecht aufeinander.", "Quadrat"],
    ["Ich habe genau eine Symmetrieachse. Sie ist eine meiner Diagonalen.", "Drachenviereck"],
    [
      "Ich habe genau eine Symmetrieachse. Sie geht durch die Mitten zweier Seiten.",
      "gleichschenkliges Trapez",
    ],
    ["Bei mir sind genau zwei Seiten parallel, eine Symmetrieachse habe ich nicht.", "Trapez"],
    ["Alle meine Seiten sind gleich lang. Ein Winkel ist 70° groß.", "Raute"],
    ["Alle meine Winkel sind gleich groß, meine Seiten aber nicht gleich lang.", "Rechteck"],
    ["Meine gegenüberliegenden Seiten sind parallel. Eine Symmetrieachse habe ich nicht.", "Parallelogramm"],
    ["Ich habe genau vier Symmetrieachsen.", "Quadrat"],
    ["Ich habe genau zwei Symmetrieachsen. Sie gehen durch meine Ecken.", "Raute"],
    ["Ich habe genau zwei Symmetrieachsen. Sie gehen durch die Mitten meiner Seiten.", "Rechteck"],
    ["Es ist a = b = 4 cm und c = d = 7 cm.", "Drachenviereck"],
  ];
  // Aussage, richtige Antwort mit Begründung, falsche Antworten
  const AUSSAGEN = [
    [
      "Jedes Quadrat ist auch eine Raute.",
      "Wahr, denn seine vier Seiten sind gleich lang.",
      [
        "Falsch, denn eine Raute hat keine rechten Winkel.",
        "Falsch, denn ein Quadrat steht nicht auf der Spitze.",
      ],
      "Was muss ein Viereck haben, damit es eine Raute ist? Nur vier gleich lange Seiten. Hat ein Quadrat das?",
    ],
    [
      "Jede Raute ist auch ein Quadrat.",
      "Falsch, denn ihre Winkel müssen nicht 90° groß sein.",
      ["Wahr, denn alle Seiten sind gleich lang.", "Falsch, denn ihre Seiten sind verschieden lang."],
      "Für ein Quadrat reichen vier gleich lange Seiten nicht. Was fehlt noch?",
    ],
    [
      "Jedes Rechteck ist auch ein Parallelogramm.",
      "Wahr, denn gegenüberliegende Seiten sind parallel.",
      ["Falsch, denn ein Parallelogramm ist immer schräg.", "Falsch, denn ein Rechteck hat rechte Winkel."],
      "Was muss ein Viereck haben, damit es ein Parallelogramm ist? Prüfe das beim Rechteck.",
    ],
    [
      "Jedes Parallelogramm ist auch ein Trapez.",
      "Wahr, denn es hat zwei parallele Seiten.",
      [
        "Falsch, denn es hat sogar zwei Paare paralleler Seiten.",
        "Falsch, denn ein Trapez ist oben kürzer als unten.",
      ],
      "Ein Trapez braucht zwei parallele Seiten. Mehr dürfen es auch sein.",
    ],
    [
      "Jede Raute ist auch ein Drachenviereck.",
      "Wahr, denn eine Diagonale ist Symmetrieachse.",
      [
        "Falsch, denn bei einer Raute sind alle Seiten gleich lang.",
        "Falsch, denn ein Drachenviereck hat keine parallelen Seiten.",
      ],
      "Beim Drachenviereck muss eine Diagonale Symmetrieachse sein. Ist das bei der Raute so?",
    ],
    [
      "Im Parallelogramm sind die Diagonalen immer gleich lang.",
      "Falsch, das gilt nur, wenn es ein Rechteck ist.",
      ["Wahr, denn sie halbieren sich.", "Wahr, denn gegenüberliegende Seiten sind gleich lang."],
      "Zeichne ein schiefes Parallelogramm. Ist AC so lang wie BD?",
    ],
    [
      "Im Drachenviereck sind immer zwei Winkel gleich groß.",
      "Wahr, es sind die beiden neben der Symmetrieachse.",
      ["Falsch, alle vier Winkel sind verschieden.", "Falsch, es sind immer alle vier gleich groß."],
      "Falte das Drachenviereck in Gedanken an der Achse. Welche Ecken liegen aufeinander?",
    ],
    [
      "Die Diagonalen einer Raute stehen senkrecht aufeinander.",
      "Wahr, denn jede Raute ist ein Drachenviereck.",
      ["Falsch, das gilt nur beim Quadrat.", "Falsch, sie schneiden sich gar nicht."],
      "Bei einer Raute sind beide Diagonalen Symmetrieachsen.",
    ],
    [
      "Jedes gleichschenklige Trapez ist ein Parallelogramm.",
      "Falsch, denn seine Schenkel müssen nicht parallel sein.",
      ["Wahr, denn die Schenkel sind gleich lang.", "Falsch, denn es hat keine parallelen Seiten."],
      "Wie viele Paare paralleler Seiten braucht ein Parallelogramm?",
    ],
    [
      "Ein Viereck mit vier rechten Winkeln ist immer ein Quadrat.",
      "Falsch, es kann auch ein Rechteck mit verschiedenen Seiten sein.",
      [
        "Wahr, denn vier rechte Winkel hat nur ein Quadrat.",
        "Falsch, vier rechte Winkel kann ein Viereck nicht haben.",
      ],
      "Schau dir ein Blatt Papier an. Wie groß sind seine Winkel, wie lang seine Seiten?",
    ],
  ];
  // Aufträge zum Spannen: Name, Bedingung, und was nicht gelten darf
  const SPANNEN = [
    ["eine Raute, die kein Quadrat ist", E => genau(E) == "Raute", "Raute"],
    ["ein Drachenviereck, das keine Raute ist", E => genau(E) == "Drachenviereck", "Drachenviereck"],
    [
      "ein gleichschenkliges Trapez, das kein Rechteck ist",
      E => genau(E) == "gleichschenkliges Trapez",
      "gleichschenkliges Trapez",
    ],
    [
      "ein Quadrat, dessen Seiten nicht auf den Gitterlinien liegen",
      E => genau(E) == "Quadrat" && E.A[0] != E.B[0] && E.A[1] != E.B[1],
      "Quadrat",
    ],
    [
      "ein Parallelogramm ohne rechten Winkel und ohne vier gleich lange Seiten",
      E => genau(E) == "Parallelogramm",
      "Parallelogramm",
    ],
  ];
  const FALSCHHER = {
    Raute: "Miss mit Kästchen: Alle vier Seiten müssen gleich lang sein, die Winkel aber nicht 90° groß.",
    Drachenviereck:
      "Wähle zuerst eine Diagonale als Achse. Die beiden anderen Ecken liegen gleich weit links und rechts davon.",
    "gleichschenkliges Trapez":
      "Zwei Seiten müssen parallel sein. Die Achse geht durch ihre Mitten, links und rechts ist alles gleich.",
    Quadrat:
      "Geh von einer Ecke zum Beispiel 3 nach rechts und 1 nach oben, dann 1 nach links und 3 nach oben, und so weiter.",
    Parallelogramm:
      "Von A nach B muss es genauso weitergehen wie von D nach C. Die Winkel dürfen nicht 90° groß sein.",
  };

  neu("v8-haus", {
    titel: "Haus der Vierecke",
    stufen: [
      () => {
        const name = aus(NAMEN);
        const E = aufGitter(name);
        const auch = arten(E).filter(n => n != "Viereck" && n != name);
        const F = misch(
          [...auch.slice(-2), ...misch(NAMEN.filter(n => n != name && !auch.includes(n)))].slice(0, 3),
        );
        const w = wahl(name, F);
        return {
          f: "Welcher Name passt am genauesten?",
          b: bild(
            {
              breite: 400,
              hoehe: 290,
              rand: 8,
              um: [
                [-1, -1],
                [10, 7],
              ],
            },
            f => {
              const d = [
                Math.round((9 - Math.max(...P4(E).map(P => P[0]))) / 2),
                Math.round((6 - Math.max(...P4(E).map(P => P[1]))) / 2),
              ];
              const G = P4(E).map(P => plus(P, d));
              koordinaten(f, -1, 10, -1, 7, "gitter");
              f.vieleck(G, "gelb");
            },
            `Viereck auf einem Gitter, ${ECKEN.map(X => `${X}(${E[X].join("|")})`).join(", ")}`,
          ),
          ...w,
          x: auch.map(n => [w.w.indexOf(n), "Das stimmt auch, aber es gibt einen genaueren Namen."]),
          h: "Zähle Kästchen: Welche Seiten sind gleich lang, welche sind parallel? Gibt es rechte Winkel oder eine Symmetrieachse?",
          l: `${name[0].toUpperCase()}${name.slice(1)}: ${WARUM[name]}`,
          E,
        };
      },
      () => {
        const [text, name] = aus(STECKBRIEF);
        const nah = {
          Parallelogramm: ["Raute", "Rechteck", "Trapez"],
          Rechteck: ["Quadrat", "Raute", "Parallelogramm"],
          Raute: ["Quadrat", "Rechteck", "Drachenviereck"],
          Quadrat: ["Raute", "Rechteck", "Drachenviereck"],
          Drachenviereck: ["Raute", "gleichschenkliges Trapez", "Parallelogramm"],
          "gleichschenkliges Trapez": ["Drachenviereck", "Trapez", "Rechteck"],
          Trapez: ["Parallelogramm", "gleichschenkliges Trapez", "Drachenviereck"],
        }[name];
        return {
          f: `Steckbrief: ${text} Wer bin ich?`,
          ...wahl(name, nah),
          kurz: true,
          h: "Mach dir von jedem Viereck, das du vorschlägst, eine Skizze und prüfe jeden Satz des Steckbriefs.",
          l: `${/^(Raute)$/.test(name) ? "Eine" : "Ein"} ${name}: ${WARUM[name]}`,
        };
      },
      () =>
        aus([
          () => {
            const [text, richtig, falsch, h] = aus(AUSSAGEN);
            return { f: `Wahr oder falsch? ${text}`, ...wahl(richtig, falsch), h, l: richtig };
          },
          () => {
            const [text, ok, name] = aus(SPANNEN);
            const E = bis(
              () => aufGitter(name),
              E => ok(E),
            );
            return {
              f: `Zieh die Ecken. Spanne ${text}.`,
              art: "gitter",
              um: [
                [-0.5, -0.5],
                [10.5, 6.5],
              ],
              E: { A: [1, 1], B: [8, 1], C: [6, 4], D: [3, 5] },
              zieh: "ABCD",
              ok,
              a: E,
              tipp: F => {
                const n = genau(F);
                return n
                  ? `Bei dir ist es: ${n}. ${FALSCHHER[name]}`
                  : "So überschneiden sich die Seiten, oder eine Ecke zeigt nach innen.";
              },
              h: FALSCHHER[name],
              l: "Hier siehst du eine von vielen Möglichkeiten.",
            };
          },
        ])(),
    ],
  });
}
