/* Übungen zu „Dreiecke“, Klasse 8 II/III. Jede Übung hat drei Stufen, jede Stufe stellt bei jedem Aufruf neue Zahlen.
   Wie eine Aufgabe aufgebaut ist, steht in training.js. Zeichnungen kommen aus geo.js, das Zeichenbrett aus brett.js.

   d8-gibts          Dreiecksungleichung: Gibt es dieses Dreieck?
   d8-seitewinkel    größere Seite, größerer Winkel
   d8-arten          spitzwinklig, rechtwinklig, stumpfwinklig, gleichschenklig, gleichseitig
   d8-kongruent      deckungsgleiche Figuren erkennen, entsprechende Stücke, Abbildungen im Koordinatensystem
   d8-stuecke        Welche Stücke sind gegeben? Welcher Kongruenzsatz passt? Gibt es genau ein Dreieck?
   d8-sss, d8-sws, d8-wsw, d8-sswg     konstruieren auf dem Zeichenbrett
   d8-beschreibung   Schritte einer Konstruktion ordnen
   d8-massstab       Maßstab umrechnen */
{
  const { z, aus, misch, bis } = MZ;
  const { neu } = TRAINING;
  const { de, dreiecke, ecken, figur, bild, mitte, koordinaten } = GEO;
  const S = ["a", "b", "c"];
  const W = ["α", "β", "γ"];
  const GEGEN = { a: "α", b: "β", c: "γ", α: "a", β: "b", γ: "c" };
  const ECKE = GEO.ECKE;
  const cm = x => `${de(x)} cm`;
  const wahl = (richtig, falsch) => {
    const w = misch([richtig, ...new Set(falsch.filter(x => x != richtig))]);
    return { w, a: w.indexOf(richtig) };
  };
  const und = L => (L.length < 2 ? L.join("") : L.slice(0, -1).join(", ") + " und " + L[L.length - 1]);

  // Ein Dreieck, das sich gut zeichnen lässt: kein Winkel zu spitz oder zu stumpf
  const schoen = (d, min = 30, max = 120) => !!d && W.every(w => d[w] >= min && d[w] <= max);
  const ganzes = (von, hoch, teil = 1) =>
    bis(
      () =>
        dreiecke({
          a: z(von * teil, hoch * teil) / teil,
          b: z(von * teil, hoch * teil) / teil,
          c: z(von * teil, hoch * teil) / teil,
        }).D[0],
      d => schoen(d) && new Set(S.map(s => d[s])).size == 3,
    );
  const nur = (d, K) => Object.fromEntries(K.map(k => [k, d[k]]));

  // Skizze mit immer derselben Form: Sie verrät nicht, was groß oder klein ist
  const SKIZZE = ecken(dreiecke({ a: 6.2, b: 5.6, c: 6.6 }).D[0]);
  const skizze = (o, alt) => figur(SKIZZE, { breite: 360, hoehe: 230, ...o }, alt);

  /* ---------- Dreiecksungleichung ---------- */
  const geht = ([p, q, r]) => p + q > r; // aufsteigend geordnet
  const satz = (L, e) => {
    const [p, q, r] = [...L].sort((x, y) => x - y);
    return `${p} + ${q} = ${p + q} ist ${p + q > r ? "größer als" : p + q == r ? "nur genauso groß wie" : "kleiner als"} ${r}${e || ""}`;
  };

  neu("d8-gibts", {
    titel: "Gibt es das Dreieck?",
    stufen: [
      () => {
        const ziehe = ja =>
          bis(
            () => [z(2, 7), z(3, 9), z(4, 14)].sort((p, q) => p - q),
            L => (ja ? L[0] + L[1] >= L[2] + 2 : L[0] + L[1] <= L[2]) && L[2] - L[1] > 0,
          );
        const n = z(1, 3);
        const L = bis(
          () => misch([0, 1, 2, 3].map(i => ziehe(i < n))),
          L => new Set(L.map(String)).size == 4,
        );
        return {
          f: "Aus welchen drei Stangen kannst du ein Dreieck bauen? Tippe alle passenden an.",
          art: "mehrfach",
          w: L.map(l =>
            misch(l)
              .map(x => x + " m")
              .join(", "),
          ),
          a: L.flatMap((l, i) => (geht(l) ? [i] : [])),
          h: "Nimm bei jeder Antwort die beiden kürzeren Stangen zusammen. Sie müssen länger sein als die längste. Genauso lang reicht nicht.",
          l: L.map(l => `${satz(l)}${geht(l) ? " ✓" : " ✗"}`).join("<br>"),
        };
      },
      () => {
        const [p, q] = bis(
          () => [z(3, 9), z(4, 14)],
          ([p, q]) => q - p >= 2,
        );
        const klein = aus([true, false]);
        const a = klein ? q - p + 1 : p + q - 1;
        return {
          f: `Zwei Seiten eines Dreiecks sind ${misch([p, q]).map(cm).join(" und ")} lang. Die dritte soll eine ganze Zahl in cm sein. Wie lang ist sie ${klein ? "mindestens" : "höchstens"}?`,
          a,
          e: "cm",
          x: klein
            ? [
                [
                  q - p,
                  `Mit genau ${cm(q - p)} liegt alles flach aufeinander: ${p} + ${q - p} = ${q}. Es muss ein bisschen mehr sein.`,
                ],
                [1, `Probier es aus: 1 cm und ${cm(p)} sind zusammen ${cm(p + 1)}. Reicht das bis ${cm(q)}?`],
              ]
            : [
                [
                  p + q,
                  `Mit genau ${cm(p + q)} liegt alles flach aufeinander. Die dritte Seite muss ein bisschen kürzer sein.`,
                ],
              ],
          h: klein
            ? `Die dritte Seite und die ${cm(p)} müssen zusammen länger sein als ${cm(q)}.`
            : `Die dritte Seite muss kürzer sein als ${cm(p)} und ${cm(q)} zusammen.`,
          l: klein
            ? `${q} − ${p} = ${q - p}. Genau ${cm(q - p)} reichen nicht, also mindestens ${cm(a)}.`
            : `${p} + ${q} = ${p + q}. Genau ${cm(p + q)} sind zu lang, also höchstens ${cm(a)}.`,
        };
      },
      () =>
        aus([
          () => {
            const p = z(3, 6);
            const q = 2 * p + z(0, 4);
            return {
              f: `Ein gleichschenkliges Dreieck hat eine Seite mit ${cm(p)} und eine mit ${cm(q)}. Wie groß ist sein Umfang?`,
              a: 2 * q + p,
              e: "cm",
              x: [
                [
                  2 * p + q,
                  `Dann wären zwei Seiten ${cm(p)} lang. ${p} + ${p} = ${2 * p}: Reicht das für die ${cm(q)}?`,
                ],
                [p + q, "Ein Dreieck hat drei Seiten. Zwei davon sind gleich lang. Welche?"],
              ],
              h: `Welche Länge kommt zweimal vor? Prüfe beide Fälle mit der Dreiecksungleichung.`,
              l: `${p}, ${p} und ${q} geht nicht, denn ${p} + ${p} = ${2 * p} ist nicht größer als ${q}. Also ${q} + ${q} + ${p} = ${2 * q + p}.`,
            };
          },
          () => {
            const u = z(12, 30);
            const a = Math.ceil(u / 2) - 1;
            return {
              f: `Ein Dreieck hat den Umfang ${cm(u)}. Alle Seiten sind ganze Zahlen in cm. Wie lang kann die längste Seite höchstens sein?`,
              a,
              e: "cm",
              x: [
                [u / 2, `Dann bleiben für die beiden anderen auch nur ${cm(u / 2)}. Das Dreieck wäre flach.`],
                [
                  (u + 1) / 2,
                  `Dann bleiben für die beiden anderen nur ${cm((u - 1) / 2)}. Das ist zu wenig.`,
                ],
              ],
              h: "Die längste Seite muss kürzer sein als die beiden anderen zusammen, also kürzer als der halbe Umfang.",
              l: `Der halbe Umfang ist ${cm(u / 2)}. Die längste Seite muss kürzer sein, also höchstens ${cm(a)}.`,
            };
          },
          () => {
            const [p, q] = bis(
              () => [z(2, 5), z(4, 9)],
              ([p, q]) => q > p,
            );
            return {
              f: `Zwei Seiten eines Dreiecks sind ${cm(p)} und ${cm(q)} lang. Wie viele ganze Zahlen in cm kommen für die dritte Seite infrage?`,
              a: 2 * p - 1,
              x: [
                [2 * p + 1, `${cm(q - p)} und ${cm(q + p)} gehen nicht. Da liegt das Dreieck flach.`],
                [2 * p, "Zähl noch einmal genau: von der kleinsten bis zur größten Länge, beide mitgezählt."],
              ],
              h: "Such zuerst die kürzeste und die längste dritte Seite. Dann zähl alle dazwischen.",
              l: `Es geht von ${q - p + 1} bis ${q + p - 1}: ${Array.from({ length: 2 * p - 1 }, (_, i) => q - p + 1 + i).join(", ")}. Das sind ${2 * p - 1} Zahlen.`,
            };
          },
          () => {
            const [p, q] = bis(
              () => [z(3, 7), z(5, 12)],
              ([p, q]) => q - p >= 2,
            );
            const r = `zwischen ${cm(q - p)} und ${cm(q + p)}`;
            return {
              f: `Ein Dreieck hat die Seiten a = ${cm(p)} und b = ${cm(q)}. Wie lang kann c sein?`,
              ...wahl(r, [
                `zwischen ${cm(p)} und ${cm(q)}`,
                `zwischen 0 cm und ${cm(q + p)}`,
                `länger als ${cm(q)}`,
              ]),
              h: "Wie lang muss c mindestens sein, damit a und c zusammen länger sind als b? Und wie lang darf c höchstens sein?",
              l: `c muss länger sein als ${q} − ${p} = ${q - p} und kürzer als ${p} + ${q} = ${p + q}.`,
            };
          },
        ])(),
    ],
  });

  /* ---------- Seite und Winkel ---------- */
  // Alle sechs Maße sind angegeben, wie oft in einer Schulaufgabe: Passt alles, oder woran scheitert es?
  const PRUEFEN = [
    "Ja, alles passt zusammen.",
    "Nein, zwei Seiten sind zusammen zu kurz.",
    "Nein, die Winkel sind zusammen nicht 180° groß.",
    "Nein, der längsten Seite liegt nicht der größte Winkel gegenüber.",
  ];
  const sechsMasse = () => {
    const fall = z(0, 3);
    const d = bis(
      () => ganzes(4, 12),
      d => new Set(W.map(k => Math.round(d[k]))).size == 3,
    );
    const w = { α: Math.round(d.α), β: Math.round(d.β) };
    w.γ = 180 - w.α - w.β;
    const s = nur(d, S);
    const R = [...S].sort((x, y) => d[x] - d[y]); // von der kürzesten zur längsten
    if (fall == 1) s[R[2]] = s[R[0]] + s[R[1]] + z(0, 3);
    if (fall == 2) w[GEGEN[R[2]]] += aus([10, 20]);
    if (fall == 3) [w[GEGEN[R[2]]], w[GEGEN[R[0]]]] = [w[GEGEN[R[0]]], w[GEGEN[R[2]]]];
    const summe = w.α + w.β + w.γ;
    return {
      f: `Gibt es ein Dreieck mit a = ${cm(s.a)}, b = ${cm(s.b)}, c = ${cm(s.c)}, α = ${w.α}°, β = ${w.β}° und γ = ${w.γ}°? Die Winkel sind auf ganze Grad gerundet.`,
      w: PRUEFEN,
      a: fall,
      h: "Prüfe der Reihe nach: die beiden kürzeren Seiten zusammen, dann die Winkelsumme, dann den größten Winkel und die Seite gegenüber.",
      l: `Seiten: ${s[R[0]]} + ${s[R[1]]} = ${s[R[0]] + s[R[1]]} ist ${fall == 1 ? `${s[R[0]] + s[R[1]] < s[R[2]] ? "kleiner als" : "nur genauso groß wie"} ${s[R[2]]}. Das reicht nicht.` : `größer als ${s[R[2]]}. Winkel: ${w.α}° + ${w.β}° + ${w.γ}° = ${summe}°. ${fall == 2 ? "Das müssten 180° sein." : `Die längste Seite ist ${R[2]}, der größte Winkel ${fall == 3 ? `aber ${GEGEN[R[0]]}. Das passt nicht.` : `${GEGEN[R[2]]}. Alles passt.`}`}`}`,
    };
  };
  neu("d8-seitewinkel", {
    titel: "Große Seite, großer Winkel",
    stufen: [
      () => {
        const d = ganzes(4, 12);
        const nachWinkel = aus([true, false]); // gefragt ist ein Winkel
        const gross = aus([true, false]);
        const R = [...S].sort((x, y) => d[x] - d[y]);
        const s = gross ? R[2] : R[0];
        // Gerundete Winkel, die zusammen 180 ergeben
        const w = { α: Math.round(d.α), β: Math.round(d.β) };
        w.γ = 180 - w.α - w.β;
        const wort = gross ? "größten" : "kleinsten";
        return nachWinkel
          ? {
              f: `Welcher Winkel ist am ${wort}?`,
              b: skizze(
                { seiten: Object.fromEntries(S.map(k => [k, cm(d[k])])), winkel: { α: "α", β: "β", γ: "γ" } },
                "Skizze eines Dreiecks mit drei Seitenlängen",
              ),
              w: W,
              a: S.indexOf(s),
              h: `Such zuerst die ${gross ? "längste" : "kürzeste"} Seite. Welcher Winkel liegt ihr gegenüber?`,
              l: `Die ${gross ? "längste" : "kürzeste"} Seite ist ${s} mit ${cm(d[s])}. Ihr gegenüber liegt ${GEGEN[s]}.`,
            }
          : {
              f: `Welche Seite ist am ${gross ? "längsten" : "kürzesten"}?`,
              b: skizze(
                {
                  winkel: Object.fromEntries(W.map(k => [k, w[k] + "°"])),
                  seiten: { a: "a", b: "b", c: "c" },
                },
                "Skizze eines Dreiecks mit drei Winkeln",
              ),
              w: S,
              a: S.indexOf(s),
              h: `Such zuerst den ${wort} Winkel. Welche Seite liegt ihm gegenüber?`,
              l: `Der ${gross ? "größte" : "kleinste"} Winkel ist ${GEGEN[s]} mit ${w[GEGEN[s]]}°. Ihm gegenüber liegt ${s}.`,
            };
      },
      () => {
        const w = bis(
          () => {
            const α = z(25, 110);
            const β = z(25, 110);
            return { α, β, γ: 180 - α - β };
          },
          w =>
            w.γ >= 20 &&
            new Set(Object.values(w)).size == 3 &&
            Math.min(Math.abs(w.α - w.β), Math.abs(w.α - w.γ), Math.abs(w.β - w.γ)) >= 4,
        );
        const fehlt = aus(W);
        const G = W.filter(k => k != fehlt);
        const R = [...S].sort((x, y) => w[GEGEN[x]] - w[GEGEN[y]]);
        const kette = L => L.join(" < ");
        const richtig = kette(R);
        return {
          f: `In einem Dreieck ist ${G[0]} = ${w[G[0]]}° und ${G[1]} = ${w[G[1]]}°. Ordne die Seiten der Länge nach.`,
          ...wahl(
            richtig,
            misch(
              [
                [0, 2, 1],
                [1, 0, 2],
                [2, 1, 0],
                [1, 2, 0],
                [2, 0, 1],
              ].map(p => kette(p.map(i => R[i]))),
            ).slice(0, 3),
          ),
          kurz: true,
          h: `Rechne zuerst ${fehlt} aus. Dann ordne die Winkel.`,
          l: `${fehlt} = 180° − ${w[G[0]]}° − ${w[G[1]]}° = ${w[fehlt]}°. Die Winkel der Größe nach: ${kette(R.map(s => w[GEGEN[s]] + "°"))}. Genauso ordnen sich die Seiten gegenüber: ${richtig}.`,
        };
      },
      () =>
        aus([
          sechsMasse,
          sechsMasse,
          () => {
            // Passt das zusammen?
            const [s, t] = misch(S).slice(0, 2);
            const lang = z(6, 9);
            const kurz = lang - z(1, 2);
            const w1 = z(55, 75);
            const w2 = w1 - z(8, 20);
            const stimmt = aus([true, false]);
            const w = stimmt ? [w1, w2] : [w2, w1];
            const ja = "Ja, das passt zusammen.";
            const nein = "Nein, der längeren Seite muss der größere Winkel gegenüberliegen.";
            return {
              f: `Kann ein Dreieck diese Maße haben? ${s} = ${cm(lang)}, ${t} = ${cm(kurz)}, ${GEGEN[s]} = ${w[0]}°, ${GEGEN[t]} = ${w[1]}°`,
              ...wahl(stimmt ? ja : nein, [ja, nein, "Nein, die Winkel sind zusammen zu groß."]),
              h: `Welche der beiden Seiten ist länger? Liegt ihr auch der größere Winkel gegenüber?`,
              l: `${s} ist länger als ${t}. Dann muss auch ${GEGEN[s]} größer sein als ${GEGEN[t]}. ${stimmt ? "Das stimmt hier." : "Hier ist es umgekehrt, das geht nicht."}`,
            };
          },
          () => {
            const s = aus(S);
            const g = z(91, 130);
            return {
              f: `In einem Dreieck ist ${GEGEN[s]} = ${g}°. Welche Seite ist die längste?`,
              ...wahl(`${s}, denn kein anderer Winkel kann größer sein.`, [
                ...S.filter(x => x != s).map(x => `${x}, denn sie liegt an diesem Winkel.`),
                "Das kann man nicht sagen.",
              ]),
              h: "Wie groß können die beiden anderen Winkel zusammen noch sein?",
              l: `Für die anderen Winkel bleiben zusammen ${180 - g}°. Also ist ${GEGEN[s]} der größte Winkel, und ${s} ist die längste Seite.`,
            };
          },
          () => {
            const [s, t] = misch(S).slice(0, 2);
            const u = S.find(x => x != s && x != t);
            const q = z(6, 10);
            const p = q - z(2, 4);
            return {
              f: `In einem Dreieck ist ${t} = ${cm(p)}, ${s} = ${cm(q)} und ${GEGEN[s]} ist stumpf, also größer als 90°. Wie lang kann ${u} sein?`,
              ...wahl(`zwischen ${cm(q - p)} und ${cm(q)}`, [
                `zwischen ${cm(q - p)} und ${cm(q + p)}`,
                `länger als ${cm(q)}`,
                `zwischen 0 cm und ${cm(p)}`,
              ]),
              h: `${GEGEN[s]} ist der größte Winkel. Was weißt du dann über die Seite ${s}?`,
              l: `${s} ist die längste Seite, also ist ${u} kürzer als ${cm(q)}. Und wegen der Dreiecksungleichung ist ${u} länger als ${q} − ${p} = ${cm(q - p)}.`,
            };
          },
          () => {
            const w = z(20, 80) * 2 - 20;
            const basis = (180 - w) / 2;
            const s = aus(S);
            const [t, u] = S.filter(x => x != s); // gleich lang
            return {
              f: `Ein Dreieck ist gleichschenklig mit ${t} = ${u}. Der Winkel ${GEGEN[s]} zwischen den beiden ist ${w}° groß. Was gilt?`,
              ...wahl(
                w == 60
                  ? `${s} ist genauso lang wie ${t}.`
                  : w > basis
                    ? `${s} ist länger als ${t}.`
                    : `${s} ist kürzer als ${t}.`,
                [`${s} ist genauso lang wie ${t}.`, `${s} ist länger als ${t}.`, `${s} ist kürzer als ${t}.`],
              ),
              h: `Rechne die beiden Basiswinkel aus und vergleiche sie mit ${w}°.`,
              l: `Die Basiswinkel sind (180° − ${w}°) : 2 = ${de(basis)}°. ${w}° ist ${w > basis ? "mehr" : w < basis ? "weniger" : "genauso viel"}, also ist ${s} ${w > basis ? "länger als" : w < basis ? "kürzer als" : "genauso lang wie"} ${t}.`,
            };
          },
        ])(),
    ],
  });

  /* ---------- Arten von Dreiecken ---------- */
  const NACH_WINKEL = ["spitzwinklig", "rechtwinklig", "stumpfwinklig"];
  const art = d => {
    const m = Math.max(d.α, d.β, d.γ);
    return Math.abs(m - 90) < 0.01 ? "rechtwinklig" : m > 90 ? "stumpfwinklig" : "spitzwinklig";
  };
  neu("d8-arten", {
    titel: "Arten von Dreiecken",
    stufen: [
      () => {
        if (aus([true, false])) {
          const soll = aus(NACH_WINKEL);
          const d = bis(
            () => {
              const α = soll == "rechtwinklig" ? 90 : z(35, soll == "stumpfwinklig" ? 125 : 80);
              return dreiecke({ b: z(3, 6), c: z(4, 7), α }).D[0];
            },
            d => {
              const m = Math.max(d.α, d.β, d.γ);
              return (
                art(d) == soll &&
                (soll == "rechtwinklig" || Math.abs(m - 90) > 12) &&
                Math.min(d.α, d.β, d.γ) > 24
              );
            },
          );
          const E = ecken(d, aus(S));
          const r = Object.keys(d).find(k => W.includes(k) && Math.abs(d[k] - 90) < 0.01);
          return {
            f: "Wie nennt man dieses Dreieck wegen seiner Winkel?",
            b: figur(E, { breite: 340, hoehe: 220, winkel: r ? { [r]: ["", "recht"] } : {} }, "Ein Dreieck"),
            w: NACH_WINKEL,
            a: NACH_WINKEL.indexOf(soll),
            h: "Such den größten Winkel. Ist er kleiner als 90°, genau 90° oder größer?",
            l: `Der größte Winkel ist ${soll == "rechtwinklig" ? "genau 90° groß" : soll == "stumpfwinklig" ? "größer als 90°" : "kleiner als 90°"}. Also ist das Dreieck ${soll}.`,
          };
        }
        const A = ["gleichseitig", "gleichschenklig", "keins von beiden"];
        const soll = z(0, 2);
        const d =
          soll == 0
            ? dreiecke({ a: 5, b: 5, c: 5 }).D[0]
            : soll == 1
              ? bis(
                  () => {
                    const s = z(4, 7);
                    const b = z(3, 8);
                    return dreiecke(
                      aus([
                        { a: s, b: s, c: b },
                        { a: s, b, c: s },
                        { a: b, b: s, c: s },
                      ]),
                    ).D[0];
                  },
                  d => schoen(d, 32, 110) && new Set(S.map(s => d[s])).size == 2,
                )
              : ganzes(4, 8);
        const gleich = {};
        S.forEach(s => (gleich[s] = soll == 0 ? 1 : S.filter(t => d[t] == d[s]).length == 2 ? 1 : 0));
        if (soll == 2) S.forEach((s, i) => (gleich[s] = i + 1));
        else if (soll == 1) S.filter(s => !gleich[s]).forEach(s => (gleich[s] = 2));
        return {
          f: "Gleich viele Striche heißen: gleich lang. Wie nennt man dieses Dreieck wegen seiner Seiten?",
          b: figur(
            ecken(d, aus(S)),
            { breite: 340, hoehe: 220, gleich },
            "Ein Dreieck, gleich lange Seiten sind markiert",
          ),
          w: A,
          a: soll,
          h: "Zähle, wie viele Seiten gleich lang sind.",
          l: [
            "Alle drei Seiten sind gleich lang: gleichseitig.",
            "Zwei Seiten sind gleich lang: gleichschenklig.",
            "Alle drei Seiten sind verschieden lang.",
          ][soll],
        };
      },
      () => {
        const typ = z(0, 4);
        const B = [
          () => {
            const α = aus([z(20, 43), z(47, 70)]); // bei 45° wäre es auch gleichschenklig
            return [α, 90 - α, "rechtwinklig"];
          },
          () => {
            const α = aus([z(20, 43), z(47, 58), z(62, 80)]);
            return [α, 180 - 2 * α, "gleichschenklig"];
          },
          () => [60, 60, "gleichseitig"],
          () => [45, 90, "gleichschenklig und rechtwinklig"],
          () => {
            const [α, β] = bis(
              () => [z(15, 50), z(20, 60)],
              ([α, β]) => α + β < 80 && α != β && new Set([α, β, 180 - α - β]).size == 3,
            );
            return [α, β, "stumpfwinklig"];
          },
        ][typ]();
        const [α, β, r] = B;
        const [v, w] = misch([α, β]);
        // Nur Namen anbieten, die nicht auch stimmen
        const wahr = {
          rechtwinklig: [90, 180 - α - β].includes(90) || β == 90,
          stumpfwinklig: Math.max(α, β, 180 - α - β) > 90,
          gleichschenklig: new Set([α, β, 180 - α - β]).size < 3,
          gleichseitig: α == 60 && β == 60,
          "gleichschenklig und rechtwinklig": α == 45 && β == 90,
        };
        const falsch = Object.keys(wahr).filter(n => !wahr[n] && n != r);
        return {
          f: `Zwei Winkel eines Dreiecks sind ${v}° und ${w}° groß. Was für ein Dreieck ist das?`,
          ...wahl(r, misch(falsch).slice(0, 3)),
          h: "Rechne zuerst den dritten Winkel aus.",
          l: `Der dritte Winkel ist 180° − ${v}° − ${w}° = ${180 - v - w}°. ${
            [
              "Ein Winkel hat 90°, also ist es rechtwinklig.",
              "Zwei Winkel sind gleich groß, also ist es gleichschenklig.",
              "Alle Winkel haben 60°, also ist es gleichseitig.",
              "Ein Winkel hat 90°, und die beiden anderen sind gleich groß.",
              "Ein Winkel ist größer als 90°, also ist es stumpfwinklig.",
            ][typ]
          }`,
        };
      },
      () =>
        aus([
          () => {
            const w = z(10, 75) * 2;
            return {
              f: `In einem gleichschenkligen Dreieck ist der Winkel an der Spitze ${w}° groß. Wie groß ist ein Basiswinkel?`,
              a: (180 - w) / 2,
              e: "°",
              x: [[180 - w, `${180 - w}° haben beide Basiswinkel zusammen.`]],
              h: "Die beiden Basiswinkel sind gleich groß. Wie viel bleibt für beide zusammen?",
              l: `180° − ${w}° = ${180 - w}° für beide, also ${180 - w}° : 2 = ${(180 - w) / 2}°.`,
            };
          },
          () => {
            const w = z(20, 80);
            return {
              f: `In einem gleichschenkligen Dreieck ist ein Basiswinkel ${w}° groß. Wie groß ist der Winkel an der Spitze?`,
              a: 180 - 2 * w,
              e: "°",
              x: [[180 - w, "Es gibt zwei Basiswinkel. Zieh beide ab."]],
              h: "Der andere Basiswinkel ist genauso groß.",
              l: `180° − ${w}° − ${w}° = ${180 - 2 * w}°.`,
            };
          },
          () => {
            const w = z(92, 130);
            const r = (180 - w) / 2;
            return {
              f: `Ein gleichschenkliges Dreieck hat einen Winkel mit ${w}°. Wie groß ist jeder der beiden anderen?`,
              art: "antwort",
              a: r,
              e: "°",
              h: `Kann ${w}° ein Basiswinkel sein? Dann gäbe es ihn zweimal.`,
              l: `Zweimal ${w}° wäre zu viel, also liegt dieser Winkel an der Spitze. (180° − ${w}°) : 2 = ${de(r)}°.`,
            };
          },
        ])(),
    ],
  });

  /* ---------- Kongruente Figuren ---------- */
  // Kleine Figuren auf Gitterpunkten, keine ist symmetrisch
  const FORMEN = [
    [
      [0, 0],
      [4, 0],
      [1, 3],
    ],
    [
      [0, 0],
      [3, 0],
      [0, 4],
    ],
    [
      [0, 0],
      [4, 1],
      [1, 3],
    ],
    [
      [0, 0],
      [3, 1],
      [1, 4],
    ],
    [
      [0, 0],
      [4, 0],
      [3, 2],
      [0, 3],
    ],
    [
      [0, 0],
      [3, 0],
      [4, 2],
      [1, 3],
    ],
  ];
  const drehe = (E, n) =>
    E.map(
      ([x, y]) =>
        [
          [x, y],
          [-y, x],
          [-x, -y],
          [y, -x],
        ][n],
    );
  const kippe = E => E.map(([x, y]) => [-x, y]);
  const anNull = E => {
    const x0 = Math.min(...E.map(p => p[0]));
    const y0 = Math.min(...E.map(p => p[1]));
    return E.map(([x, y]) => [x - x0, y - y0]);
  };
  const laengen = E => E.flatMap((p, i) => E.slice(i + 1).map(q => (p[0] - q[0]) ** 2 + (p[1] - q[1]) ** 2));
  const gleichE = (E, F) =>
    E.length == F.length &&
    laengen(E)
      .sort((a, b) => a - b)
      .join() ==
      laengen(F)
        .sort((a, b) => a - b)
        .join();
  const setz = (E, x, y) => anNull(E).map(p => [p[0] + x, p[1] + y]);
  const NAMEN = "ABCDE";

  function suchbild(stufe) {
    const F = aus(FORMEN);
    const richtig = z(0, 4);
    const L = [0, 1, 2, 3, 4].map(i => {
      const n = z(0, 3);
      const um = aus([true, false]);
      const lege = E => {
        const G = drehe(um ? kippe(E) : E, n);
        return G;
      };
      if (i == richtig) return lege(F);
      // Eine Ecke verrutscht
      return lege(
        bis(
          () => {
            const E = F.map(p => [...p]);
            const k = z(1, E.length - 1);
            E[k] = [E[k][0] + z(-1, 1), E[k][1] + z(-1, 1)];
            return E;
          },
          E =>
            !gleichE(E, F) &&
            E.every(([x, y]) => x >= 0 && x <= 4 && y >= 0 && y <= 4) &&
            // noch ein richtiges Vieleck, das sich nicht überschneidet
            E.every((p, j) => {
              const q = E[(j + 1) % E.length];
              const r = E[(j + 2) % E.length];
              return (q[0] - p[0]) * (r[1] - q[1]) - (q[1] - p[1]) * (r[0] - q[0]) > 1;
            }),
        ),
      );
    });
    const platz = [
      [0, 5],
      [5, 5],
      [10, 5],
      [0, 0],
      [5, 0],
      [10, 0],
    ];
    const svg = bild(
      {
        breite: 560,
        hoehe: 372,
        rand: [10, 10],
        um: [
          [-0.3, -0.3],
          [14.6, 9.4],
        ],
      },
      f => {
        koordinaten(f, -0, 14, 0, 9, "gitter");
        f.vieleck(setz(F, ...platz[0]), "blau");
        f.text(mitte(...setz(F, ...platz[0])), "Vorlage", "klein");
        L.forEach((E, i) => {
          const G = setz(E, ...platz[i + 1]);
          f.vieleck(G, "gelb");
          f.text(mitte(...G), NAMEN[i], "fett");
        });
      },
      "Gitter mit einer blauen Vorlage und fünf gelben Figuren A bis E",
    );
    return {
      f: "Welche gelbe Figur ist deckungsgleich mit der blauen Vorlage? Sie darf gedreht oder umgeklappt sein.",
      b: svg,
      w: [...NAMEN],
      a: richtig,
      h: "Zähle die Kästchen an einer Seite, zum Beispiel 3 nach rechts und 1 nach oben. Findest du jede Seite der Vorlage wieder?",
      l: `Nur bei ${NAMEN[richtig]} sind alle Seiten genauso lang wie bei der Vorlage.`,
      stufe,
    };
  }

  neu("d8-kongruent", {
    titel: "Deckungsgleich?",
    stufen: [
      () => suchbild(0),
      () => {
        const d = bis(
          () => ganzes(3, 8),
          d => {
            const w = W.map(k => Math.round(d[k])).sort((x, y) => x - y);
            return w[1] - w[0] >= 5 && w[2] - w[1] >= 5;
          },
        );
        const E = ecken(d);
        const um = aus([true, false]);
        const g = aus([25, 90, 140, 200, 300]);
        const M = mitte(E.A, E.B, E.C);
        const dreh = P => GEO.dreh(um ? [2 * M[0] - P[0], P[1]] : P, M, g);
        const F = { A: dreh(E.A), B: dreh(E.B), C: dreh(E.C) };
        const s = aus(S);
        const w = Object.fromEntries(W.map(k => [k, Math.round(d[k]) + "°"]));
        const breite = Math.max(...Object.values(E).map(p => p[0]));
        const hoch = Math.max(...Object.values(E).map(p => p[1]));
        const x0 = Math.min(...Object.values(F).map(p => p[0]));
        const y0 = Math.min(...Object.values(F).map(p => p[1]));
        const y1 = Math.max(...Object.values(F).map(p => p[1]));
        const v = P => [P[0] - x0 + breite + 2.6, P[1] - (y0 + y1) / 2 + hoch / 2];
        const G = { A: v(F.A), B: v(F.B), C: v(F.C) };
        const male = (f, H, mitSeiten) => {
          const P = [H.A, H.B, H.C];
          const N = mitte(...P);
          f.flaeche(P, mitSeiten ? "blau" : "gelb");
          f.winkel(H.A, H.B, H.C, w.α);
          f.winkel(H.B, H.C, H.A, w.β);
          f.winkel(H.C, H.A, H.B, w.γ);
          f.vieleck(P, "ohne");
          S.forEach(k => {
            const [U, V] = [...GEO.ENDEN[k]].map(X => H[X]);
            if (mitSeiten) f.mass(U, V, cm(d[k]), N);
            else if (k == s) {
              f.strecke(U, V, "rot");
              f.mass(U, V, "?", N, "rot");
            }
          });
        };
        const falsch = S.filter(k => k != s);
        return {
          f: "Die beiden Dreiecke sind deckungsgleich. Wie lang ist die rote Seite?",
          b: bild(
            { breite: 560, hoehe: 270, rand: [46, 30] },
            f => {
              male(f, E, true);
              male(f, G, false);
            },
            `Zwei deckungsgleiche Dreiecke. Links stehen alle Seitenlängen und Winkel, rechts nur die Winkel. Die rote Seite liegt dem Winkel ${w[GEGEN[s]]} gegenüber.`,
          ),
          a: d[s],
          e: "cm",
          x: falsch.map(k => [
            d[k],
            `Diese Seite liegt dem Winkel ${w[GEGEN[k]]} gegenüber. Welcher Winkel liegt der roten Seite gegenüber?`,
          ]),
          h: "Welcher Winkel liegt der roten Seite gegenüber? Such denselben Winkel links.",
          l: `Der roten Seite liegt der Winkel ${w[GEGEN[s]]} gegenüber. Links liegt ihm die Seite mit ${cm(d[s])} gegenüber.`,
        };
      },
      () => {
        const P = bis(
          () => [
            [z(1, 3), z(0, 2)],
            [z(3, 6), z(0, 3)],
            [z(1, 5), z(3, 5)],
          ],
          ([A, B, C]) => (B[0] - A[0]) * (C[1] - A[1]) - (B[1] - A[1]) * (C[0] - A[0]) >= 5,
        );
        const n = z(0, 2);
        const X = aus([0, 1, 2]);
        const name = "ABC"[X];
        const v = [aus([-1, 1]) * z(2, 5), aus([-1, 1]) * z(1, 4)];
        const k = p => `(${de(p[0])} | ${de(p[1])})`;
        const art = [
          {
            t: "an der y-Achse gespiegelt",
            b: p => [-p[0], p[1]],
            h: "An der y-Achse werden links und rechts vertauscht. Welche Koordinate ändert ihr Vorzeichen?",
            l: "Beim Spiegeln an der y-Achse ändert sich das Vorzeichen von x, y bleibt.",
          },
          {
            t: "an der x-Achse gespiegelt",
            b: p => [p[0], -p[1]],
            h: "An der x-Achse werden oben und unten vertauscht. Welche Koordinate ändert ihr Vorzeichen?",
            l: "Beim Spiegeln an der x-Achse ändert sich das Vorzeichen von y, x bleibt.",
          },
          {
            t: `mit dem Vektor <span class="vek" role="img" aria-label="${de(v[0])}, ${de(v[1])}"><i>${de(v[0])}</i><i>${de(v[1])}</i></span> verschoben`,
            b: p => [p[0] + v[0], p[1] + v[1]],
            h: "Zähle die erste Zahl zu x dazu und die zweite zu y.",
            l: `x: ${de(P[X][0])} ${v[0] < 0 ? "−" : "+"} ${Math.abs(v[0])} = ${de(P[X][0] + v[0])}, y: ${de(P[X][1])} ${v[1] < 0 ? "−" : "+"} ${Math.abs(v[1])} = ${de(P[X][1] + v[1])}.`,
          },
        ][n];
        const Q = art.b(P[X]);
        return {
          f: `Das Dreieck ABC wird ${art.t}. Wo liegt ${name}′?`,
          b: bild(
            { breite: 440, hoehe: 320, rand: [22, 18] },
            f => {
              koordinaten(f, -1, 7, -1, 6);
              f.vieleck(P, "blau");
              P.forEach((p, i) => f.punkt(p));
              P.forEach((p, i) => f.ecke(p, "ABC"[i], mitte(...P)));
            },
            `Koordinatensystem mit dem Dreieck A${k(P[0])}, B${k(P[1])}, C${k(P[2])}`,
          ),
          art: "antwort",
          a: `(${Q[0]}|${Q[1]})`,
          h: art.h,
          l: `${name}${k(P[X])}. ${art.l} Also ${name}′${k(Q)}.`,
        };
      },
    ],
  });

  /* ---------- Bestimmungsstücke und Kongruenzsätze ---------- */
  const SAETZE = ["SSS", "SWS", "WSW", "SSW<sub>g</sub>"];
  const wort = { SSS: "SSS", SWS: "SWS", WSW: "WSW", SSWg: "SSW<sub>g</sub>" };
  const ERKLAERT = {
    SSS: "Gegeben sind alle drei Seiten.",
    SWS: "Der Winkel liegt zwischen den beiden Seiten.",
    WSW: "Beide Winkel liegen an der gegebenen Seite.",
    SSWg: "Der Winkel liegt der größeren Seite gegenüber.",
  };
  // Drei passende Stücke zu einem Satz
  const stuecke = satz => {
    const [s, t, u] = misch(S);
    return { SSS: S, SWS: [s, t, GEGEN[u]], WSW: [s, GEGEN[t], GEGEN[u]] }[satz] || [s, t, GEGEN[s]];
  };
  const ordne = K => [...S, ...W].filter(k => K.includes(k));
  const ziehe = satz =>
    bis(
      () => {
        const d = ganzes(4, 9);
        return { d, K: stuecke(satz) };
      },
      ({ d, K }) => satz != "SSWg" || d[K[0]] >= d[K[1]] + 1,
    );
  const werte = (d, K) =>
    ordne(K)
      .map(k => `${k} = ${S.includes(k) ? cm(d[k]) : Math.round(d[k]) + "°"}`)
      .join(", ");

  // Tipps, wenn jemand einen anderen Satz antippt: Die Zahl der Seiten stimmt nicht, oder der Winkel liegt woanders
  const verwechselt = (satz, K) => {
    const seiten = K.filter(k => S.includes(k)).length;
    const w = K.find(k => W.includes(k));
    return SAETZE.flatMap((n, i) => {
      if (n == wort[satz]) return [];
      const soll = { SSS: 3, WSW: 1 }[n] || 2;
      if (soll != seiten)
        return [
          [
            i,
            `Für ${n} brauchst du ${["", "eine Seite", "zwei Seiten", "drei Seiten"][soll]}. Zähle, was gegeben ist.`,
          ],
        ];
      return [
        [
          i,
          satz == "SWS"
            ? `Liegt ${w} einer der beiden Seiten gegenüber?`
            : `Zwischen den beiden Seiten liegt ${W.find(x => !K.includes(x) && !K.includes(GEGEN[x]))}. Gegeben ist aber ${w}.`,
        ],
      ];
    });
  };

  neu("d8-stuecke", {
    titel: "Welcher Satz passt?",
    stufen: [
      () => {
        const satz = aus(["SSS", "SWS", "WSW", "SSWg"]);
        const { K } = ziehe(satz);
        const gross = satz == "SSWg" ? K[0] : "";
        // In der Skizze ist die Seite gegenüber wirklich die größere
        const E = gross ? ecken(dreiecke({ [K[0]]: 7, [K[1]]: 4.6, [K[2]]: 78 }).D[0]) : SKIZZE;
        return {
          f: "Farbig ist, was gegeben ist. Welcher Kongruenzsatz passt?",
          b: figur(
            E,
            {
              breite: 360,
              hoehe: 230,
              winkel: Object.fromEntries(K.filter(k => W.includes(k)).map(k => [k, k])),
              seiten: Object.fromEntries(K.filter(k => S.includes(k)).map(k => [k, [k, "gelb"]])),
              betont: Object.fromEntries(K.filter(k => S.includes(k)).map(k => [k, "gelbdick"])),
            },
            `Dreieck, gegeben sind ${und(ordne(K))}`,
          ),
          w: SAETZE,
          a: SAETZE.indexOf(wort[satz]),
          x: verwechselt(satz, K),
          h: "Zähle zuerst die Seiten. Dann schau, wo die Winkel liegen: zwischen den Seiten, an der Seite oder gegenüber?",
          l: `${ERKLAERT[satz]} Also ${wort[satz]}.`,
        };
      },
      () => {
        const satz = aus(["SSS", "SWS", "WSW", "SSWg", "SWS", "SSWg"]);
        const { d, K } = ziehe(satz);
        return {
          f: `Gegeben sind ${werte(d, K)}. Welcher Kongruenzsatz passt?`,
          w: SAETZE,
          a: SAETZE.indexOf(wort[satz]),
          x: verwechselt(satz, K),
          h: "Mach dir eine Skizze und färbe die gegebenen Stücke ein.",
          l: `${ERKLAERT[satz]} Also ${wort[satz]}.`,
        };
      },
      () => {
        const typ = aus(["eins", "zwei", "kein", "viele", "kein2"]);
        let K;
        let d;
        let grund;
        if (typ == "eins") {
          const satz = aus(["SWS", "WSW", "SSWg"]);
          ({ d, K } = ziehe(satz));
          K = werte(d, K);
          grund = `${ERKLAERT[satz]} Nach dem ${wort[satz]}-Satz gibt es genau ein Dreieck.`;
        } else if (typ == "zwei") {
          // Winkel gegenüber der kleineren Seite
          const [s, t] = misch(S);
          const e = bis(
            () => ({ [s]: z(4, 6), [t]: z(6, 9), [GEGEN[s]]: z(25, 45) }),
            e => {
              const D = dreiecke(e).D;
              return D.length == 2 && D.every(x => W.every(w => x[w] > 15));
            },
          );
          K = werte(e, Object.keys(e));
          grund = `${GEGEN[s]} liegt der kleineren Seite ${s} gegenüber. Der Kreis trifft den Schenkel zweimal, es gibt zwei Dreiecke.`;
        } else if (typ == "kein") {
          const e = bis(
            () => ({ a: z(2, 5), b: z(2, 5), c: z(6, 12) }),
            e => e.a + e.b <= e.c,
          );
          const P = misch(S);
          const g = Object.fromEntries(P.map((k, i) => [k, e[S[i]]]));
          K = werte(g, S);
          grund = `${e.a} + ${e.b} = ${e.a + e.b} ist nicht größer als ${e.c}. Ein solches Dreieck gibt es nicht.`;
        } else if (typ == "kein2") {
          const [s, t] = misch(S);
          const e = { [s]: z(3, 5), [t]: z(6, 9), [GEGEN[s]]: z(95, 120) };
          K = werte(e, Object.keys(e));
          grund = `${GEGEN[s]} ist der größte Winkel, also müsste ${s} die längste Seite sein. ${t} ist aber länger.`;
        } else {
          const α = z(4, 8) * 10;
          const β = z(4, 7) * 10;
          K = `α = ${α}°, β = ${β}°, γ = ${180 - α - β}°`;
          grund =
            "Drei Winkel legen nur die Form fest, nicht die Größe. Es gibt große und kleine Dreiecke mit diesen Winkeln.";
        }
        const A = ["genau ein Dreieck", "zwei Dreiecke", "kein Dreieck", "beliebig viele Dreiecke"];
        return {
          f: `Wie viele verschiedene Dreiecke gibt es mit ${K}?`,
          w: A,
          a: { eins: 0, zwei: 1, kein: 2, kein2: 2, viele: 3 }[typ],
          h: "Mach dir eine Skizze. Prüfe bei drei Seiten die Dreiecksungleichung. Liegt ein Winkel einer Seite gegenüber: Ist es die größere?",
          l: grund,
        };
      },
    ],
  });

  /* ---------- Konstruieren auf dem Zeichenbrett ---------- */
  const winkelname = k => {
    const i = "αβγ".indexOf(k);
    return `∢${"BCA"[i]}${"ABC"[i]}${"CAB"[i]}`;
  };
  // Maße ohne a, b, c: |AB| = 5 cm, ∢BAC = 40°
  const ausEcken = (d, K) =>
    Object.fromEntries(
      K.map(k => [
        k,
        S.includes(k)
          ? `${GEO.laenge(GEO.ENDEN[k])}\u00a0=\u00a0${de(d[k])}\u00a0cm`
          : `${winkelname(k)}\u00a0=\u00a0${de(d[k])}°`,
      ]),
    );
  const runde = (d, K) =>
    Object.fromEntries(K.map(k => [k, S.includes(k) ? Math.round(d[k] * 2) / 2 : Math.round(d[k] / 5) * 5]));
  // Aufgabe mit Zeichenbrett. g steht danach in der Rückmeldung
  const zeichne = (f, brett, g) => ({
    f,
    art: "brett",
    brett,
    g,
    versuche: 4,
    h: "Tippe zuerst auf ein Maß, dann auf den Punkt, in dem es beginnt.",
    l: "Schau auf dem Brett zu.",
  });
  // Gut zu zeichnende Maße zu einem Kongruenzsatz
  const masse = (satz, halbe, K0) =>
    bis(
      () => {
        const d = halbe ? ganzes(3.5, 8, 2) : ganzes(3, 8);
        const K = K0 || stuecke(satz);
        return { K, o: runde(d, K) };
      },
      ({ K, o }) => {
        const r = dreiecke(o);
        return r.D.length == 1 && schoen(r.D[0], 28, 125) && (satz != "SSWg" || o[K[0]] >= o[K[1]] + 0.5);
      },
    );
  const brettaufgabe = (satz, stufe) => () => {
    const { K, o } = masse(satz, stufe);
    const L = ordne(K);
    return stufe
      ? zeichne("Skizziere das Dreieck ABC zuerst selbst. Dann konstruiere es.", {
          stuecke: nur(o, L),
          text: ausEcken(o, L),
          skizze: false,
        })
      : zeichne("Konstruiere das Dreieck ABC.", { stuecke: nur(o, L) });
  };

  // Aufgaben im Maßstab: 1 cm in der Zeichnung sind m Meter. Gefragt ist die Seite g, satz ist die Antwort in Worten
  function wirklich({ text, stuecke: o, m, g, satz }) {
    const d = dreiecke(o).D[0];
    const K = ordne(Object.keys(o));
    const n = m * 100;
    return zeichne(
      `${text} Zeichne im Maßstab 1 : ${n}.`,
      {
        stuecke: nur(o, K),
        frage: Object.fromEntries(
          K.filter(k => S.includes(k)).map(k => [
            k,
            {
              f: `${k} ist in Wirklichkeit ${de(o[k] * m)} m lang. Und in der Zeichnung?`,
              tipp: `1 cm in der Zeichnung sind ${n} cm in Wirklichkeit, also ${de(m)} m. Wie oft passen ${de(m)} m in ${de(o[k] * m)} m?`,
            },
          ]),
        ),
      },
      satz(`rund ${de(Math.round(d[g] * m))} m`, d),
    );
  }

  neu("d8-sss", {
    titel: "Konstruieren: SSS",
    ziel: 3,
    stufen: [
      brettaufgabe("SSS", 0),
      brettaufgabe("SSS", 1),
      () =>
        aus([
          () => {
            const [s, b] = bis(
              () => [z(8, 14) / 2, z(4, 8)],
              ([s, b]) => s != b && schoen(dreiecke({ a: s, b: s, c: b }).D[0], 30, 110),
            );
            return zeichne(
              `Ein gleichschenkliges Dreieck hat die Basis c = ${cm(b)} und den Umfang ${cm(2 * s + b)}. Konstruiere es.`,
              {
                stuecke: { c: b, a: s, b: s },
                gleich: ["a", "b"],
                frage: {
                  a: {
                    f: "Wie lang ist ein Schenkel?",
                    tipp: "Zieh die Basis vom Umfang ab. Was übrig bleibt, teilst du durch 2.",
                    alle: ["b"],
                  },
                },
              },
            );
          },
          () => {
            const s = z(8, 15) / 2;
            return zeichne(`Ein gleichseitiges Dreieck hat den Umfang ${cm(3 * s)}. Konstruiere es.`, {
              stuecke: { c: s, a: s, b: s },
              gleich: ["a", "b", "c"],
              frage: {
                c: {
                  f: "Wie lang ist eine Seite?",
                  tipp: "Alle drei Seiten sind gleich lang. Teile den Umfang durch 3.",
                  alle: ["a", "b"],
                },
              },
            });
          },
        ])(),
    ],
  });

  neu("d8-sws", {
    titel: "Konstruieren: SWS",
    ziel: 3,
    stufen: [
      brettaufgabe("SWS", 0),
      brettaufgabe("SWS", 1),
      () => {
        const { o } = masse("SWS", true, ["c", "b", "α"]);
        const [m, text, satz] = aus([
          [
            aus([5, 6]),
            (b, c) =>
              `Vom Mischpult A sind es ${c} m bis zur Box B und ${b} m bis zur Box C. Der Winkel bei A ist ${o.α}° groß.`,
            x => `Die beiden Boxen sind ${x} voneinander entfernt.`,
          ],
          [
            aus([10, 20]),
            (b, c) =>
              `B und C liegen an den Ufern eines Sees. Von A aus sind es ${c} m bis B und ${b} m bis C. Der Winkel bei A ist ${o.α}° groß.`,
            x => `Der See ist ${x} breit.`,
          ],
          [
            aus([4, 8]),
            (b, c) =>
              `Auf einem Spielfeld läuft Bela von A ${c} m geradeaus bis B, Pia von A ${b} m bis C. Ihre Wege bilden in A einen Winkel von ${o.α}°.`,
            x => `Am Ende stehen die beiden ${x} auseinander.`,
          ],
        ]);
        return wirklich({ text: text(de(o.b * m), de(o.c * m)), stuecke: o, m, g: "a", satz });
      },
    ],
  });

  neu("d8-wsw", {
    titel: "Konstruieren: WSW",
    ziel: 3,
    stufen: [
      brettaufgabe("WSW", 0),
      brettaufgabe("WSW", 1),
      () =>
        aus([
          // Ein Winkel liegt nicht an der Seite. Der fehlende muss berechnet werden
          () => {
            const s = aus(S);
            const [t, u] = misch(S.filter(x => x != s));
            const { o } = masse("WSW", true, [s, GEGEN[t], GEGEN[s]]);
            const f = GEGEN[u];
            o[f] = 180 - o[GEGEN[t]] - o[GEGEN[s]];
            return zeichne(
              `${GEGEN[s]} liegt nicht an der Seite ${s}. Welchen Winkel brauchst du stattdessen? Konstruiere das Dreieck ABC.`,
              {
                stuecke: nur(o, [...ordne([s, GEGEN[t], GEGEN[s]]), f]),
                frage: {
                  [f]: { f: `Wie groß ist ${f}?`, tipp: "Alle drei Winkel sind zusammen 180° groß." },
                },
              },
            );
          },
          () => {
            const { o } = masse("WSW", true, ["c", "α", "β"]);
            const [m, text, satz] = aus([
              [
                10,
                c =>
                  `Ida steht in A, Levi in B, ${c} m weiter am selben Ufer. Beide peilen den Baum C auf der anderen Seite des Flusses an: α = ${o.α}°, β = ${o.β}°.`,
                x => `Von Ida bis zum Baum sind es ${x}.`,
              ],
              [
                2,
                c =>
                  `Zwei Scheinwerfer hängen in A und B, ${c} m voneinander entfernt. Ihre Strahlen treffen sich in C: α = ${o.α}°, β = ${o.β}°.`,
                x => `Der Strahl aus A ist ${x} lang.`,
              ],
            ]);
            return wirklich({ text: text(de(o.c * m)), stuecke: o, m, g: "b", satz });
          },
        ])(),
    ],
  });

  neu("d8-sswg", {
    titel: "Konstruieren: SSW<sub>g</sub>",
    ziel: 3,
    stufen: [
      brettaufgabe("SSWg", 0),
      brettaufgabe("SSWg", 1),
      () =>
        aus([
          () => {
            // Leiter an der Wand: rechter Winkel in A
            const [a, c] = bis(
              () => [z(8, 16) / 2, z(3, 7) / 2],
              ([a, c]) => a >= 2 * c && a <= 4 * c,
            );
            return wirklich({
              text: `Eine ${de(a)} m lange Leiter lehnt an einer senkrechten Wand. Ihr Fuß B steht ${de(c)} m von der Wand weg. C ist die Spitze, und in A treffen sich Wand und Boden.`,
              stuecke: { a, c, α: 90 },
              m: 1,
              g: "b",
              satz: (_, d) => `Die Leiter reicht rund ${de(d.b)} m hoch.`,
            });
          },
          () => {
            const m = aus([1, 2]);
            const [a, b, α] = bis(
              () => [z(10, 16) / 2, z(6, 11) / 2, aus([70, 75, 80, 100, 105, 110])],
              ([a, b, α]) => a >= b + 0.5 && schoen(dreiecke({ a, b, α }).D[0], 22, 125),
            );
            return wirklich({
              text: `Ein Mast steht schief: Er ist ${de(b * m)} m lang und bildet in A mit dem Boden einen Winkel von ${α}°. Von der Spitze C geht ein ${de(a * m)} m langes Seil zum Punkt B am Boden.`,
              stuecke: { a, b, α },
              m,
              g: "c",
              satz: (_, d) => `Das Seil kommt rund ${de(d.c * m)} m neben dem Mast am Boden an.`,
            });
          },
        ])(),
    ],
  });

  /* ---------- Konstruktionsbeschreibung ---------- */
  function schritte(satz) {
    const { d, K } = ziehe(satz);
    const o = runde(d, K);
    const m = k => `${k} = ${S.includes(k) ? cm(o[k]) : o[k] + "°"}`;
    const E = GEO.ENDEN;
    if (satz == "SSS") {
      const [g, r, l] = misch(S); // g ist die Grundseite
      const [U, V] = E[g];
      const [an, bn] = E[r].includes(U) ? [r, l] : [l, r];
      const X = "ABC".replace(U, "").replace(V, "");
      return {
        o,
        s: [
          [`Zeichne ${GEO.strecke(U + V)} mit ${m(g)}.`, []],
          [`Zeichne um ${U} den Kreis mit dem Radius ${m(an)}.`, [0]],
          [`Zeichne um ${V} den Kreis mit dem Radius ${m(bn)}.`, [0]],
          [`Nenne den Schnittpunkt der beiden Kreise ${X}.`, [1, 2]],
          [`Verbinde ${X} mit ${U} und ${V}.`, [3]],
        ],
        falsch: [`Trage in ${U} einen Winkel an.`, `Zeichne um ${U} den Kreis mit dem Radius ${m(bn)}.`],
      };
    }
    if (satz == "SWS") {
      const [s, t, w] = K;
      const V = ECKE[w];
      const U = E[s].replace(V, "");
      const X = E[t].replace(V, "");
      return {
        o,
        s: [
          [`Zeichne ${GEO.strecke(V + U)} mit ${m(s)}.`, []],
          [`Trage in ${V} den Winkel ${m(w)} an.`, [0]],
          [`Zeichne um ${V} den Kreis mit dem Radius ${m(t)}.`, [0]],
          [`Der Kreis schneidet den freien Schenkel in ${X}.`, [1, 2]],
          [`Verbinde ${X} mit ${U}.`, [3]],
        ],
        falsch: [`Trage in ${U} den Winkel ${m(w)} an.`, `Zeichne um ${U} den Kreis mit dem Radius ${m(t)}.`],
      };
    }
    const [s, w1, w2] = K;
    const [U, V] = [ECKE[w1], ECKE[w2]];
    const X = ECKE[GEGEN[s]];
    return {
      o,
      s: [
        [`Zeichne ${GEO.strecke(U + V)} mit ${m(s)}.`, []],
        [`Trage in ${U} den Winkel ${m(w1)} an.`, [0]],
        [`Trage in ${V} den Winkel ${m(w2)} an.`, [0]],
        [`Nenne den Schnittpunkt der freien Schenkel ${X}.`, [1, 2]],
      ],
      falsch: [`Zeichne um ${U} einen Kreis.`, `Trage in ${X} den Winkel ${m(w1)} an.`],
    };
  }
  const beschreibe = (saetze, mitFehler) => () => {
    const satz = aus(saetze);
    const { s, falsch, o } = schritte(satz);
    const L = ordne(Object.keys(o));
    return {
      f: `Gegeben sind ${L.map(k => `${k} = ${S.includes(k) ? cm(o[k]) : o[k] + "°"}`).join(", ")}. Tippe die Schritte der Reihe nach an.${mitFehler ? " Ein Schritt ist falsch und bleibt übrig." : ""}`,
      art: "folge",
      s,
      falsch: mitFehler ? [aus(falsch)] : [],
      h: "Zuerst kommt eine Seite. Erst dann gibt es Punkte, in denen du einstechen oder einen Winkel antragen kannst.",
      l: "So stehen die Schritte in der richtigen Reihenfolge.",
      versuche: 3,
    };
  };
  neu("d8-beschreibung", {
    titel: "Konstruktion beschreiben",
    ziel: 3,
    stufen: [
      beschreibe(["SSS"], false),
      beschreibe(["SWS", "WSW"], false),
      beschreibe(["SSS", "SWS", "WSW"], true),
    ],
  });

  /* ---------- Maßstab ---------- */
  const inZeichnung = (m, n) => (m * 100) / n; // Meter in Wirklichkeit, Zentimeter in der Zeichnung
  neu("d8-massstab", {
    titel: "Maßstab",
    stufen: [
      () => {
        const n = aus([100, 200]);
        const m = z(3, 12) * (n / 100);
        return aus([true, false])
          ? {
              f: `Maßstab 1 : ${n}. Eine Stange ist in Wirklichkeit ${m} m lang. Wie lang zeichnest du sie?`,
              art: "antwort",
              a: inZeichnung(m, n),
              e: "cm",
              h: `1 cm in der Zeichnung sind ${n} cm in Wirklichkeit, also ${n / 100} m.`,
              l: `1 cm steht für ${n / 100} m. ${m} : ${n / 100} = ${inZeichnung(m, n)}, also ${cm(inZeichnung(m, n))}.`,
            }
          : {
              f: `Maßstab 1 : ${n}. In der Zeichnung ist eine Stange ${cm(inZeichnung(m, n))} lang. Wie lang ist sie in Wirklichkeit?`,
              art: "antwort",
              a: m,
              e: "m",
              h: `1 cm in der Zeichnung sind ${n} cm in Wirklichkeit, also ${n / 100} m.`,
              l: `1 cm steht für ${n / 100} m. ${inZeichnung(m, n)} · ${n / 100} = ${m}, also ${m} m.`,
            };
      },
      () => {
        const n = aus([50, 500, 1000, 250]);
        const c = z(5, 18) / 2;
        const m = (c * n) / 100;
        return aus([true, false])
          ? {
              f: `Maßstab 1 : ${n}. In Wirklichkeit sind es ${de(m, 2)} m. Wie viele Zentimeter sind das in der Zeichnung?`,
              art: "antwort",
              a: c,
              e: "cm",
              x: [[m * n, "So groß wird keine Zeichnung. Du musst teilen."]],
              h: `Rechne zuerst in Zentimeter um: ${de(m, 2)} m = ${de(m * 100)} cm. Dann teile durch ${n}.`,
              l: `${de(m, 2)} m = ${de(m * 100)} cm und ${de(m * 100)} : ${n} = ${de(c)}, also ${cm(c)}.`,
            }
          : {
              f: `Maßstab 1 : ${n}. In der Zeichnung misst du ${cm(c)}. Wie viele Meter sind das in Wirklichkeit?`,
              art: "antwort",
              a: m,
              e: "m",
              x: [[c * n, "Das sind Zentimeter. Wie viele Meter sind es?"]],
              h: `Rechne ${de(c)} · ${n}. Das Ergebnis sind Zentimeter.`,
              l: `${de(c)} · ${n} = ${de(c * n)}, also ${de(c * n)} cm = ${de(m, 2)} m.`,
            };
      },
      () => {
        if (aus([true, false])) {
          const c = z(3, 12);
          const [n, t] = aus([
            [100, "1 : 100"],
            [200, "1 : 200"],
            [500, "1 : 500"],
            [1000, "1 : 1000"],
            [50, "1 : 50"],
          ]);
          const m = (c * n) / 100;
          return {
            f: `Eine Mauer ist ${de(m)} m lang. In der Zeichnung ist sie ${cm(c)} lang. Welcher Maßstab ist das?`,
            ...wahl(
              t,
              ["1 : 100", "1 : 200", "1 : 500", "1 : 1000", "1 : 50"].filter(x => x != t).slice(0, 3),
            ),
            kurz: true,
            h: `${cm(c)} stehen für ${de(m)} m. Wofür steht 1 cm?`,
            l: `1 cm steht für ${de(m)} m : ${c} = ${de(m / c)} m = ${de((m / c) * 100)} cm. Also ${t}.`,
          };
        }
        const km = z(5, 30);
        const n = aus([100000, 200000, 500000]);
        return {
          f: `Auf einer Karte im Maßstab 1 : ${n / 1000}\u00a0000 sind zwei Orte ${cm((km * 100000) / n)} voneinander entfernt. Wie viele Kilometer sind das?`,
          art: "antwort",
          a: km,
          e: "km",
          h: `1 cm auf der Karte sind ${n / 1000}\u00a0000 cm, das sind ${n / 100000} km.`,
          l: `1 cm steht für ${n / 100000} km. ${de((km * 100000) / n)} · ${n / 100000} = ${km}, also ${km} km.`,
        };
      },
    ],
  });
}
