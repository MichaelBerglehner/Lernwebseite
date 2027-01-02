/* Werkstätten zu „Vierecke“, Klasse 8 II/III. Die Bühne auf dem Schulfest wird fertig. Aufbau: entdecken.js, bewegliche
   Zeichnungen: szene.js, Ecken auf dem Gitter: gitter.js, gemeinsame Helfer: werkbank.js.

   v8-rahmen     Vier Latten wackeln, mit der fünften steht der Rahmen fest. Konvex und konkav
   v8-rampe      Winkel am selben Schenkel eines Trapezes
   v8-box        gleichschenkliges Trapez: Achse, gleiche Stücke, Überstand
   v8-drache     zwei Leisten über Kreuz, eine ist Symmetrieachse
   v8-schere     Hebebühne: Parallelogramm, Rechteck, Raute, Quadrat, Diagonalen
   v8-plan       Parallelogramm im Koordinatensystem: derselbe Pfeil, Schnittpunkt der Diagonalen
   v8-latten     zwei Latten über Kreuz und ein Gummiband: alle Vierecke aus ihren Diagonalen */
{
  const { de, ab, mitte, weit, winkel, richtung, kreise, arten, konvex, fuss } = GEO;
  const { neu } = ENTDECKEN;
  const { regler } = SZENE;
  const { buehne, werk, stange, gelenk, nurEinmal } = WERKBANK;
  const ECKEN = ["A", "B", "C", "D"];
  const P4 = E => ECKEN.map(X => E[X]);
  const grad = x => `${Math.round(x)}°`;
  const nb = t => t.replace(/ /g, "\u00a0");
  // Werte zum Ablesen: [["a", "5 m"], ...], gleiche Farbe für gleiche Werte
  const tafel = (titel, L) =>
    `<p><b>${titel}</b><span>${L.map(([n, w, art = ""]) => `<span class="mg-wert ${art}"><i>${n}</i> ${nb(String(w))}</span>`).join("")}</span></p>`;

  /* ---------- Der wacklige Rahmen ---------- */
  neu("v8-rahmen", (el, s, gut) => {
    const [a, b, c, d] = [6, 5, 4, 3];
    const A = [0, 0];
    const E0 = [a, 0];
    // Rahmen zu einem Winkel α bei A. C liegt auf der Außenseite
    const rahmen = α => {
      const D = ab(A, α, d);
      const C = kreise(D, c, E0, b)[0];
      return { A, B: E0, C, D };
    };
    const UM = [
      [-2.5, -0.9],
      [8.2, 6],
    ];
    const LAENGE = { a: "6 m", b: "5 m", c: "4 m", d: "3 m" };
    const latten = (f, E, zieht) => {
      const M = mitte(...P4(E));
      for (const k of ["a", "b", "c", "d"]) {
        const [P, Q] = [...GEO.SEITEN4[k]].map(X => E[X]);
        stange(f, P, Q, LAENGE[k], M, k == "b" || k == "d" ? "blau" : "");
      }
      P4(E).forEach(P => gelenk(f, P));
      ECKEN.forEach(X => f.ecke(E[X], X, M, "", zieht && X == "D" ? 29 : 20));
    };
    buehne(
      el,
      [
        (ort, B) => {
          B.sag(
            "funk",
            "Ida hat vier Latten zu einem Rahmen für den Bühnenboden verschraubt. Zieh an der Ecke <b>D</b>. Steht der Rahmen fest?",
          );
          B.tipp("Zieh den Kreis bei D weit nach links und weit nach rechts.");
          const { links, seite, unten } = werk(ort, '<div class="mg-werte"></div>');
          const werte = seite.firstElementChild;
          let α = 80;
          let min = α;
          let max = α;
          const fragen = nurEinmal(() =>
            B.frage(
              {
                f: "Der Rahmen wackelt. Was bleibt dabei gleich?",
                w: ["die Seiten", "die Winkel", "die Diagonalen"],
                a: 0,
                kurz: true,
                h: "Lies die Werte ab und zieh noch einmal an D. Was ändert sich nicht?",
                l: "",
              },
              {
                platz: unten,
                danach() {
                  B.sag(
                    "funk",
                    "Vier Seiten legen ein Viereck also <b>nicht</b> fest. Die Winkel können sich noch ändern.",
                  );
                  B.weiter("Wie hält der Rahmen?");
                },
              },
            ),
          );
          SZENE(
            links,
            {
              breite: 470,
              hoehe: 319,
              um: UM,
              rand: 6,
              text: "Rahmen aus vier Latten, die Ecke D lässt sich ziehen",
              zieh: {
                D(P) {
                  α = Math.max(50, Math.min(128, richtung(A, P)));
                  min = Math.min(min, α);
                  max = Math.max(max, α);
                },
              },
              losgelassen() {
                if (max - min > 30) fragen();
              },
            },
            f => {
              const E = rahmen(α);
              latten(f, E, true);
              f.griff(E.D, "D", "Ecke D");
              werte.innerHTML =
                tafel(
                  "Seiten",
                  Object.entries(LAENGE).map(([k, x]) => [k, x]),
                ) +
                tafel("Winkel", [
                  ["α", grad(winkel(E.A, E.B, E.D))],
                  ["β", grad(winkel(E.B, E.C, E.A))],
                  ["γ", grad(winkel(E.C, E.D, E.B))],
                  ["δ", grad(winkel(E.D, E.A, E.C))],
                ]);
            },
          );
        },
        (ort, B) => {
          B.sag(
            "funk",
            "Levi bringt noch <b>eine</b> Latte. Zwischen welchen Ecken muss er sie festschrauben, damit nichts mehr wackelt? Tippe zwei Ecken an.",
          );
          B.tipp("Wo ist noch keine Latte? Aus dem Viereck sollen Dreiecke werden, denn die wackeln nicht.");
          const { links, seite } = werk(ort, '<p class="mg-sagt" role="status"></p>');
          const sagt = seite.querySelector(".mg-sagt");
          let α = 86;
          let wahl = [];
          let quer = "";
          let laeuft = false;
          const bild = SZENE(
            links,
            {
              breite: 470,
              hoehe: 319,
              um: UM,
              rand: 6,
              text: "Rahmen aus vier Latten. Zwei Ecken antippen, dann kommt dort eine Latte dazu",
              tippe(P) {
                if (quer || laeuft) return;
                const E = rahmen(α);
                const X = ECKEN.find(X => weit(E[X], P) < 1.1);
                if (!X) return;
                wahl = wahl.includes(X) ? wahl.filter(Y => Y != X) : [...wahl, X];
                if (wahl.length < 2) {
                  sagt.className = "mg-sagt";
                  sagt.textContent = wahl.length ? `Von ${X} nach …?` : "";
                  return bild.neu();
                }
                const name = [...wahl].sort().join("");
                if (name != "AC" && name != "BD") {
                  sagt.className = "mg-sagt";
                  sagt.textContent = `Zwischen ${name[0]} und ${name[1]} ist schon eine Latte. Der Rahmen wackelt weiter.`;
                  laeuft = true;
                  bild.lauf(
                    1300,
                    t => (α = 86 + 16 * Math.sin(t * Math.PI * 4) * (1 - t)),
                    () => {
                      α = 86;
                      wahl = [];
                      laeuft = false;
                      bild.neu();
                    },
                  );
                  return;
                }
                quer = name;
                wahl = [];
                bild.neu();
                sagt.className = "mg-sagt gut";
                sagt.textContent = "Fest! Nichts wackelt mehr.";
                B.sag(
                  "funk",
                  "Aus dem Viereck sind <b>zwei Dreiecke</b> geworden. Und ein Dreieck aus drei festen Seiten wackelt nicht, das kennst du vom Kongruenzsatz SSS.",
                );
                B.weiter();
              },
            },
            f => {
              const E = rahmen(α);
              if (quer) {
                const [X, Y] = quer;
                const [U, V] = ECKEN.filter(Z => !quer.includes(Z));
                f.flaeche([E[X], E[U], E[Y]], "blau");
                f.flaeche([E[X], E[V], E[Y]], "gelb");
                stange(f, E[X], E[Y], "", mitte(...P4(E)));
              }
              latten(f, E);
              wahl.forEach(X => f.kreis(E[X], 0.45, "rot"));
            },
          );
        },
        (ort, B) => {
          B.sag(
            "funk",
            "Vier Latten waren zu wenig, mit fünf steht der Rahmen. Beim Zeichnen ist es genauso.",
          );
          const E = rahmen(86);
          const { links, seite } = werk(ort);
          SZENE(
            links,
            {
              breite: 470,
              hoehe: 302,
              um: UM,
              rand: 6,
              text: "Rahmen mit Diagonale, zerlegt in zwei Dreiecke",
            },
            f => {
              f.flaeche([E.A, E.B, E.C], "blau");
              f.flaeche([E.A, E.C, E.D], "gelb");
              stange(f, E.A, E.C, "", mitte(...P4(E)));
              latten(f, E);
              f.text(mitte(E.A, E.B, E.C), "3 Stücke", "fett");
              f.text(GEO.schieb(mitte(E.A, E.C, E.D), [-0.1, 0.15]), "+ ?", "fett");
            },
          );
          B.frage(
            {
              f: "Wie viele Stücke brauchst du, um ein Viereck eindeutig zu zeichnen?",
              w: ["4", "5", "6"],
              a: 1,
              x: [
                [0, "Mit vier Seiten hat der Rahmen gewackelt."],
                [2, "Die Seite AC gehört zu beiden Dreiecken. Sie zählt nur einmal."],
              ],
              h: "Für das blaue Dreieck brauchst du drei Stücke. Wie viele kommen für das gelbe noch dazu?",
              l: "Drei Stücke für das erste Dreieck, zwei für die vierte Ecke: 3 + 2 = 5",
            },
            {
              platz: seite,
              danach() {
                B.sag(
                  "funk",
                  "Genau: <b>drei</b> für das erste Dreieck und <b>zwei</b> für die vierte Ecke.",
                );
                B.weiter();
              },
            },
          );
        },
        (ort, B) => {
          B.sag(
            "funk",
            "Mit denselben fünf Latten geht noch ein zweiter Rahmen. Klapp die Ecke D an der roten Latte um!",
          );
          B.tipp("Tippe auf den Knopf „Umklappen“.");
          const { links, seite } = werk(
            ort,
            '<p class="mg-wahl"><button type="button" data-um>Umklappen</button></p><div></div>',
          );
          const E = rahmen(85.5);
          const F = fuss(E.D, E.A, E.C);
          let k = 1; // 1 außen, -1 innen
          let klappt = false;
          const jetzt = () => ({ ...E, D: [F[0] + k * (E.D[0] - F[0]), F[1] + k * (E.D[1] - F[1])] });
          const fragen = nurEinmal(() =>
            B.frage(
              {
                f: "Beim umgeklappten Rahmen zeigt die Ecke D nach innen. Wo liegen seine beiden Diagonalen?",
                w: ["eine innen, eine außen", "beide innen", "beide außen"],
                a: 0,
                h: "Die Diagonalen sind AC und BD. Liegt die rote Latte AC beim umgeklappten Rahmen noch innen?",
                l: "",
              },
              {
                platz: seite.lastElementChild,
                danach: () =>
                  B.sag(
                    "licht",
                    "So ein Viereck heißt <b>konkav</b>. Liegen beide Diagonalen innen, heißt es <b>konvex</b>. Ab jetzt geht es immer um konvexe Vierecke.",
                  ),
              },
            ),
          );
          const bild = SZENE(
            links,
            {
              breite: 470,
              hoehe: 302,
              um: UM,
              rand: 6,
              text: "Rahmen mit der roten Latte AC, D lässt sich umklappen",
            },
            f => {
              const G = jetzt();
              f.flaeche(P4(G), k > 0 ? "gelb" : "blau");
              f.strecke(G.B, G.D, "strich");
              const M = mitte(G.A, G.B, G.C);
              for (const n of ["a", "b", "c", "d"]) {
                const [P, Q] = [...GEO.SEITEN4[n]].map(X => G[X]);
                stange(f, P, Q, "", M, n == "b" || n == "d" ? "blau" : "");
              }
              f.strecke(G.A, G.C, "rotdick");
              P4(G).forEach(P => gelenk(f, P));
              ["A", "B", "C"].forEach(X => f.ecke(G[X], X, M, "", 20));
              f.ecke(G.D, "D", k > 0 ? M : G.A.map((x, i) => (x + G.C[i]) / 2), "", 20);
            },
          );
          const knopf = seite.querySelector("[data-um]");
          knopf.onclick = () => {
            if (klappt) return;
            klappt = true;
            const von = k;
            bild.lauf(
              1100,
              t => (k = von * Math.cos(Math.PI * t)),
              () => {
                k = -von;
                klappt = false;
                knopf.textContent = k < 0 ? "Zurückklappen" : "Umklappen";
                bild.neu();
                fragen();
              },
            );
          };
        },
      ],
      gut,
    );
  });

  /* ---------- Die Rampe ---------- */
  neu("v8-rampe", (el, s, gut) => {
    const h = 2;
    const rampe = α => ({ A: [0, 0], B: [8, 0], C: [8, h], D: [h / Math.tan((α * Math.PI) / 180), h] });
    buehne(
      el,
      [
        (ort, B) => {
          B.sag(
            "funk",
            "Über diese Rampe soll das Schlagzeug auf die Bühne rollen. Boden und Bühne sind <b>parallel</b>. Stell verschiedene Winkel α ein und vergleiche mit δ.",
          );
          B.tipp("Stell mindestens vier verschiedene Winkel ein und schau dir die Paare in der Liste an.");
          const { links, seite } = werk(
            ort,
            '<div></div><ul class="mg-tab" aria-label="Winkel α und δ"></ul>',
          );
          links.innerHTML = "<div></div><div></div>";
          const [platz, liste] = seite.children;
          const frage = links.lastElementChild;
          const fund = new Set([30]);
          let α = 30;
          const fragen = nurEinmal(() =>
            B.frage(
              {
                f: "Was fällt dir auf?",
                w: [
                  "α und δ sind zusammen immer 180° groß.",
                  "α und δ sind immer gleich groß.",
                  "δ ist immer um 90° größer als α.",
                ],
                a: 0,
                h: "Rechne bei jedem Paar in der Liste α + δ aus.",
                l: "",
              },
              { platz: frage, danach: () => B.weiter("Warum ist das so?") },
            ),
          );
          const bild = SZENE(
            links.firstElementChild,
            {
              breite: 560,
              hoehe: 226,
              um: [
                [-0.6, -0.9],
                [8.6, 2.6],
              ],
              rand: 6,
              text: "Rampe zur Bühne mit den Winkeln α unten und δ oben",
            },
            f => {
              const E = rampe(α);
              f.strecke([-1, -0.06], [9, -0.06], "boden");
              f.flaeche(P4(E), "holz");
              f.winkel(E.A, E.B, E.D, "α", "geg");
              f.winkel(E.D, E.A, E.C, "δ", "neu");
              f.vieleck(P4(E), "ohne");
              f.parallel(E.A, E.B, 1);
              f.parallel(E.D, E.C, 1);
              const M = mitte(...P4(E));
              ECKEN.forEach(X => f.ecke(E[X], X, X == "A" || X == "B" ? [E[X][0], 9] : M, "", 19));
            },
          );
          const zeig = () => {
            const L = [...fund].sort((x, y) => x - y);
            liste.innerHTML = Array.from({ length: 6 }, (_, i) =>
              L[i]
                ? `<li${L[i] == α ? ' class="da"' : ""}><b>α = ${L[i]}°</b>δ = ${180 - L[i]}°</li>`
                : '<li class="leer" aria-hidden="true"><b>α = 00°</b>δ = 000°</li>',
            ).join("");
            bild.neu();
          };
          regler(
            platz,
            {
              name: "Winkel α",
              von: 20,
              bis: 85,
              schritt: 5,
              wert: α,
              text: v => v + "°",
              los: () => fund.size >= 4 && fragen(),
            },
            v => {
              α = v;
              fund.add(v);
              if (fund.size > 6) fund.delete([...fund].find(x => x != v));
              zeig();
            },
          );
          zeig();
        },
        (ort, B) => {
          B.sag(
            "funk",
            "Verlängere die Rampe über D hinaus. Oben entsteht ein Winkel, der genauso groß ist wie α. Den Fall kennst du aus Klasse 7.",
          );
          const E = rampe(40);
          const { links, seite } = werk(ort);
          SZENE(
            links,
            {
              breite: 600,
              hoehe: 290,
              um: [
                [-0.7, -0.5],
                [8.5, 3.9],
              ],
              rand: 6,
              text: "Zwei parallele Geraden, geschnitten von der verlängerten Rampe",
            },
            f => {
              const X = ab(E.A, 40, 5.4);
              f.strecke([-1, 0], [9, 0], "duenn");
              f.strecke([-1, h], [9, h], "duenn");
              f.winkel(E.A, E.B, E.D, "α", "geg");
              f.winkel(E.D, [9, h], X, "", "geg", 42);
              f.winkel(E.D, E.A, E.C, "δ", "neu");
              f.strecke(E.A, X);
              f.punkt(E.A);
              f.punkt(E.D);
              f.ecke(E.A, "A", [1, 1]);
              f.ecke(E.D, "D", [6, 1]);
              f.parallel([5, 0], [8, 0], 1);
              f.parallel([5, h], [8, h], 1);
            },
          );
          B.frage(
            {
              f: "Wie heißen die beiden gelben Winkel?",
              w: ["Stufenwinkel", "Scheitelwinkel", "Nebenwinkel"],
              a: 0,
              kurz: true,
              h: "Sie liegen an zwei parallelen Geraden auf derselben Seite, wie auf zwei Stufen einer Treppe.",
              l: "",
            },
            {
              platz: seite,
              danach() {
                B.sag(
                  "funk",
                  "Stufenwinkel an Parallelen sind gleich groß. Und der obere ergibt mit δ zusammen <b>180°</b>.",
                );
                B.weiter();
              },
            },
          );
        },
        (ort, B) => {
          B.sag("funk", "Die Rampe für die Boxen ist flacher: <b>α = 25°</b>.");
          B.frage(
            {
              f: "Wie groß ist δ?",
              a: 155,
              e: "°",
              x: [
                [25, "Gleich groß sind sie nur, wenn beide 90° haben."],
                [65, "Zusammen sind sie 180° groß, nicht 90°."],
              ],
              h: "α und δ sind zusammen 180° groß.",
              l: "180° − 25° = 155°",
            },
            { danach: () => B.weiter() },
          );
        },
        (ort, B) => {
          B.sag(
            "funk",
            "Vorsicht: Bei dieser Platte sind nicht AB und CD parallel, sondern <b>AD und BC</b>.",
          );
          const E = { A: [0, 3.4], B: [1.6, 0], C: [8, 0], D: [5.6, 3.4] };
          const { links, seite } = werk(ort);
          SZENE(
            links,
            {
              breite: 560,
              hoehe: 280,
              um: [
                [-0.7, -0.7],
                [8.7, 4.1],
              ],
              rand: 6,
              text: "Trapez ABCD mit AD parallel zu BC",
            },
            f => {
              const M = mitte(...P4(E));
              f.flaeche(P4(E), "holz");
              f.winkel(E.A, E.B, E.D, "α");
              f.winkel(E.B, E.C, E.A, "β");
              f.winkel(E.C, E.D, E.B, "γ");
              f.winkel(E.D, E.A, E.C, "δ");
              f.vieleck(P4(E), "ohne");
              f.parallel(E.B, E.C, 1);
              f.parallel(E.A, E.D, 1);
              ECKEN.forEach(X => f.ecke(E[X], X, M));
            },
          );
          B.frage(
            {
              f: "Welche Winkel sind hier zusammen 180° groß?",
              w: ["α und β, γ und δ", "α und δ, β und γ", "α und γ, β und δ"],
              a: 0,
              kurz: true,
              x: [
                [1, "Das gilt, wenn AB und CD parallel sind. Hier sind es AD und BC."],
                [2, "Diese Winkel liegen sich gegenüber. Such die Paare an den Schenkeln."],
              ],
              h: "Such zuerst die Schenkel, also die beiden Seiten, die nicht parallel sind. An jedem Schenkel liegen zwei Winkel.",
              l: "",
            },
            {
              platz: seite,
              danach: () =>
                B.sag(
                  "licht",
                  "Ein Viereck mit zwei parallelen Seiten heißt <b>Trapez</b>. Die Winkel am <b>selben Schenkel</b> sind zusammen 180° groß.",
                ),
            },
          );
        },
      ],
      gut,
    );
  });

  /* ---------- Die Lautsprecherbox ---------- */
  const spiegelachse = (f, y0, y1, x = 0) => f.strecke([x, y0], [x, y1], "achse");
  neu("v8-box", (el, s, gut) => {
    buehne(
      el,
      [
        (ort, B) => {
          B.sag(
            "funk",
            "Die Lautsprecherbox hängt an der roten Achse. Die linke Hälfte ist schon gezeichnet. Zieh <b>B</b> und <b>C</b> so, dass rechts alles genauso ist wie links.",
          );
          const ZIEL = { B: [4, 0], C: [2, 4] };
          B.frage(
            {
              f: "",
              art: "gitter",
              um: [
                [-5.5, -0.7],
                [5.5, 5],
              ],
              E: { A: [-4, 0], B: [2, 0], C: [1, 3], D: [-2, 4] },
              zieh: "BC",
              a: ZIEL,
              dazu: f => spiegelachse(f, -0.7, 5),
              tipp(E) {
                const X = E.B.join() == ZIEL.B.join() ? "C" : "B";
                const [Y, n] = X == "B" ? ["A", 4] : ["D", 2];
                return `${X} passt noch nicht. ${Y} ist ${n} Kästchen von der Achse entfernt. Und ${X}?`;
              },
              h: "Zähle, wie weit A und D von der Achse entfernt sind. Auf der anderen Seite muss es genauso weit sein.",
              l: "So hängt die Box gerade.",
            },
            {
              danach() {
                B.sag(
                  "funk",
                  "Jetzt hängt die Box gerade. Klappt man sie an der Achse zu, liegt B auf A und C auf D.",
                );
                B.weiter("Nachmessen");
              },
            },
          );
        },
        (ort, B) => {
          B.sag("funk", "Miss nach: Welche Stücke sind in dieser Box <b>gleich groß</b>?");
          const E = { A: [-4, 0], B: [4, 0], C: [2, 4], D: [-2, 4] };
          const { links, seite } = werk(ort);
          SZENE(
            links,
            {
              breite: 560,
              hoehe: 310,
              um: [
                [-5, -0.7],
                [5, 4.8],
              ],
              rand: 6,
              text: "Box mit Maßen: a = 8, b = 4,5, c = 4, d = 4,5, e = f = 7,2 Kästchen, α = β = 63°, γ = δ = 117°",
            },
            f => {
              const M = mitte(...P4(E));
              f.flaeche(P4(E), "grau");
              spiegelachse(f, -0.7, 4.8);
              f.winkel(E.A, E.B, E.D, "63°");
              f.winkel(E.B, E.C, E.A, "63°");
              f.winkel(E.C, E.D, E.B, "117°", "neu");
              f.winkel(E.D, E.A, E.C, "117°", "neu");
              f.strecke(E.A, E.C, "duenn");
              f.strecke(E.B, E.D, "duenn");
              f.vieleck(P4(E), "ohne");
              f.mass(E.A, E.B, "8", M);
              f.mass(E.B, E.C, "4,5", M);
              f.mass(E.C, E.D, "4", M);
              f.mass(E.D, E.A, "4,5", M);
              f.mass(mitte(E.A, E.C), E.C, "7,2", [0, 9], "blau");
              f.mass(mitte(E.B, E.D), E.D, "7,2", [0, 9], "blau");
              ECKEN.forEach(X => f.ecke(E[X], X, M));
            },
          );
          B.frage(
            {
              f: "Tippe alles an, was stimmt.",
              art: "mehrfach",
              w: ["b = d", "α = β", "e = f", "a = c", "α = γ", "γ = δ"],
              a: [0, 1, 2, 5],
              x: [
                [w => w.includes(3), "a und c sind die Grundseiten. Die eine misst 8, die andere 4."],
                [w => w.includes(4), "α ist 63° groß, γ aber 117°."],
              ],
              h: "e und f sind die Diagonalen AC und BD. Vergleiche alle Zahlen links und rechts von der Achse.",
              l: "Gleich groß sind b und d, α und β, γ und δ und die Diagonalen e und f.",
              versuche: 4,
            },
            {
              platz: seite,
              danach() {
                B.sag(
                  "funk",
                  "Alles, was beim Zuklappen aufeinanderliegt, ist gleich groß. Auch die beiden <b>Diagonalen</b>!",
                );
                B.weiter();
              },
            },
          );
        },
        (ort, B) => {
          B.sag(
            "funk",
            "Die nächste Box ist unten <b>70 cm</b> und oben <b>40 cm</b> breit. Wie weit steht sie unten auf jeder Seite über?",
          );
          const E = { A: [0, 0], B: [7, 0], C: [5.5, 3.2], D: [1.5, 3.2] };
          const { links, seite } = werk(ort);
          let text = "?";
          const bild = SZENE(
            links,
            {
              breite: 560,
              hoehe: 290,
              um: [
                [-0.9, -0.9],
                [7.9, 4],
              ],
              rand: 6,
              text: "Box mit 70 cm unten und 40 cm oben, von den oberen Ecken gehen Senkrechte nach unten",
            },
            f => {
              const M = mitte(...P4(E));
              f.flaeche(P4(E), "grau");
              f.strecke(E.D, [1.5, 0], "strich");
              f.strecke(E.C, [5.5, 0], "strich");
              f.vieleck(P4(E), "ohne");
              f.strecke(E.A, [1.5, 0], "rot");
              f.strecke([5.5, 0], E.B, "rot");
              f.mass(E.A, [1.5, 0], text, M, "rot");
              f.mass([5.5, 0], E.B, text, M, "rot");
              f.mass(E.C, E.D, "40 cm", M);
              f.text([3.5, 0.45], "70 cm");
              ECKEN.forEach(X => f.ecke(E[X], X, M));
            },
          );
          B.frage(
            {
              f: "Wie lang ist jedes rote Stück?",
              a: 15,
              e: "cm",
              x: [[30, "So viel ist die Box unten insgesamt breiter. Das verteilt sich auf zwei Seiten."]],
              h: "Um wie viel ist die Box unten breiter als oben? Links und rechts ist es gleich viel.",
              l: "70 cm − 40 cm = 30 cm, und 30 cm : 2 = 15 cm",
            },
            {
              platz: seite,
              danach() {
                text = "15 cm";
                bild.neu();
                B.sag(
                  "licht",
                  "Mit dem Stück, das übersteht, kannst du das Trapez zeichnen: <b>Senkrechte</b>, <b>Winkel</b>, dann <b>spiegeln</b>. So ein Viereck heißt <b>gleichschenkliges Trapez</b>.",
                );
              },
            },
          );
        },
      ],
      gut,
    );
  });

  /* ---------- Der Drachen ---------- */
  neu("v8-drache", (el, s, gut) => {
    // Längsleiste von A (unten) nach C (oben), 8 dm. Querleiste 6 dm, Höhe t, um v verschoben, im Winkel φ
    const A = [0, 0];
    const C = [0, 8];
    const bau = (t, v, φ) => {
      const M = [0, t];
      return { A, B: ab(M, 90 - φ, 3 + v), C, D: ab(M, 270 - φ, 3 - v) };
    };
    const zeichne = (f, E, { farbe = "gelb", schnur = "rot" } = {}) => {
      if (konvex(P4(E))) f.flaeche(P4(E), farbe);
      f.vieleck(P4(E), "ohne", schnur);
      stange(f, E.A, E.C, "", [9, 0]);
      stange(f, E.B, E.D, "", [9, 0], "blau");
      // A und C stehen etwas rechts, sonst läuft die Achse durch die Buchstaben
      f.ecke(E.A, "A", [-0.8, 1], "", 21);
      f.ecke(E.C, "C", [-0.8, 7], "", 21);
      f.ecke(E.B, "B", [-9, E.B[1]], "", 19);
      f.ecke(E.D, "D", [9, E.D[1]], "", 19);
    };
    const UM = [
      [-4.4, -0.9],
      [4.4, 8.9],
    ];
    buehne(
      el,
      [
        (ort, B) => {
          B.sag(
            "funk",
            "Zwei Leisten und eine Schnur außen herum, fertig ist der Drachen. Aber so fliegt er schief! Richte die <b>blaue Leiste</b>, bis links und rechts alles gleich ist.",
          );
          B.tipp("Die blaue Leiste muss genau in ihrer Mitte festgebunden sein und gerade liegen.");
          const { links, seite } = werk(ort, '<div></div><div></div><div class="mg-werte"></div>');
          const [r1, r2, werte] = seite.children;
          let v = 1;
          let φ = 70;
          let fertig = false;
          const bild = SZENE(
            links,
            {
              breite: 400,
              hoehe: 340,
              um: UM,
              rand: 4,
              text: "Drachen aus zwei Leisten, die Querleiste lässt sich richten",
            },
            f => {
              const E = bau(5, v, φ);
              zeichne(f, E, { farbe: fertig ? "gruen" : "gelb" });
              const [a, b, c, d] = [weit(E.A, E.B), weit(E.B, E.C), weit(E.C, E.D), weit(E.D, E.A)];
              werte.innerHTML =
                tafel("rechts", [
                  ["a", `${de(a)} dm`],
                  ["b", `${de(b)} dm`],
                ]) +
                tafel("links", [
                  ["d", `${de(d)} dm`, de(a) == de(d) ? "gut" : ""],
                  ["c", `${de(c)} dm`, de(b) == de(c) ? "gut" : ""],
                ]);
            },
          );
          const los = () => {
            if (fertig || v || φ != 90) return;
            fertig = true;
            bild.neu();
            B.sag(
              "funk",
              "Perfekt! Jetzt ist die lange Leiste AC die <b>Symmetrieachse</b>. Sie halbiert die blaue und steht senkrecht auf ihr.",
            );
            B.weiter();
          };
          regler(
            r1,
            {
              name: "verschieben",
              von: -1.5,
              bis: 1.5,
              schritt: 0.5,
              wert: v,
              text: x => (x ? `${de(Math.abs(x))} dm ${x > 0 ? "rechts" : "links"}` : "Mitte"),
              los,
            },
            x => {
              v = x;
              bild.neu();
            },
          );
          regler(
            r2,
            { name: "drehen", von: 60, bis: 120, schritt: 5, wert: φ, text: x => x + "°", los },
            x => {
              φ = x;
              bild.neu();
            },
          );
        },
        (ort, B) => {
          B.sag(
            "funk",
            "Schieb die blaue Leiste nach oben und unten. Findest du die Stelle, an der <b>alle vier Seiten</b> gleich lang sind?",
          );
          B.tipp("Die lange Leiste ist 8 dm lang. Probiere die Mitte.");
          const { links, seite, unten } = werk(ort, '<div></div><div class="mg-werte"></div>');
          const [r, werte] = seite.children;
          let t = 6;
          const fragen = nurEinmal(() =>
            B.frage(
              {
                f: "Was stimmt bei <b>jeder</b> Stellung?",
                art: "mehrfach",
                w: ["a = d", "b = c", "β = δ", "a = b", "α = γ"],
                a: [0, 1, 2],
                x: [
                  [w => w.includes(3), "a = b gilt nur, wenn die Leiste genau in der Mitte sitzt."],
                  [w => w.includes(4), "α und γ liegen auf der Achse. Sie sind meistens verschieden groß."],
                ],
                h: "Schieb noch einmal und vergleiche die Zahlen. Was ist links und rechts von der Achse immer gleich?",
                l: "Gleich sind a und d, b und c und die Winkel β und δ.",
                versuche: 4,
              },
              { platz: unten, danach: () => B.weiter() },
            ),
          );
          const bild = SZENE(
            links,
            {
              breite: 400,
              hoehe: 340,
              um: UM,
              rand: 4,
              text: "Drachen, die Querleiste lässt sich nach oben und unten schieben",
            },
            f => {
              const E = bau(t, 0, 90);
              zeichne(f, E, { farbe: t == 4 ? "gruen" : "gelb" });
              spiegelachse(f, -0.9, 8.9);
              const [a, b] = [weit(E.A, E.B), weit(E.B, E.C)];
              werte.innerHTML =
                tafel("Seiten", [
                  ["a", de(a)],
                  ["b", de(b)],
                  ["c", de(b)],
                  ["d", de(a)],
                ]) +
                tafel("Winkel", [
                  ["α", grad(winkel(E.A, E.B, E.D))],
                  ["β", grad(winkel(E.B, E.C, E.A))],
                  ["γ", grad(winkel(E.C, E.D, E.B))],
                  ["δ", grad(winkel(E.D, E.A, E.C))],
                ]);
            },
          );
          regler(
            r,
            {
              name: "Höhe",
              von: 1.5,
              bis: 6.5,
              schritt: 0.5,
              wert: t,
              text: x => `${de(x)} dm`,
              los() {
                if (t != 4) return;
                B.sag(
                  "funk",
                  "Alle vier Seiten sind gleich lang: eine <b>Raute</b>. Auch sie ist ein Drachenviereck, sogar mit zwei Achsen.",
                );
                fragen();
              },
            },
            x => {
              t = x;
              bild.neu();
            },
          );
        },
        (ort, B) => {
          B.sag("funk", "Zum Schluss die Schnur: Sie läuft einmal außen herum.");
          B.frage(
            {
              f: "a ist 40 cm lang und b ist 70 cm lang. Wie viel Schnur brauchst du?",
              a: 220,
              e: "cm",
              x: [[110, "Das reicht nur für eine Hälfte des Drachens."]],
              h: "Je zwei Seiten sind gleich lang: d = a und c = b.",
              l: "2 · 40 cm + 2 · 70 cm = 220 cm",
            },
            {
              danach: () =>
                B.sag(
                  "licht",
                  "Ist eine <b>Diagonale Symmetrieachse</b>, dann heißt das Viereck <b>Drachenviereck</b>.",
                ),
            },
          );
        },
      ],
      gut,
    );
  });

  /* ---------- Die Hebebühne ---------- */
  neu("v8-schere", (el, s, gut) => {
    const gelenkviereck = (a, d, α) => {
      const D = ab([0, 0], α, d);
      return { A: [0, 0], B: [a, 0], C: [D[0] + a, D[1]], D };
    };
    const UM = [
      [-3.2, -0.8],
      [7.4, 5.2],
    ];
    const buehnenbild = (f, E, mensch) => {
      const M = mitte(...P4(E));
      f.strecke([-3.4, -0.14], [7.6, -0.14], "boden");
      f.flaeche(P4(E), "hell");
      stange(f, E.A, E.B, "", M);
      stange(f, E.A, E.D, "", M, "blau");
      stange(f, E.B, E.C, "", M, "blau");
      stange(f, E.D, E.C, "", M);
      P4(E).forEach(P => gelenk(f, P));
      if (mensch) {
        const [x, y] = f.p(mitte(E.C, E.D)).map(Math.round);
        f.roh(
          `<g class="mg-person" transform="translate(${x} ${y - 6})"><path d="M-7 0V-26M7 0V-26"/><path d="M-12 -26H12L10 -56H-10Z"/><circle cy="-66" r="9"/></g>`,
        );
      }
      ECKEN.forEach(X => f.ecke(E[X], X, M, "", 20));
    };
    buehne(
      el,
      [
        (ort, B) => {
          B.sag(
            "funk",
            "Die Hebebühne klappt auf und zu. Die blauen Streben sind gleich lang, Boden und Plattform auch. Fahr hoch und runter und schau auf die <b>Werte</b>.",
          );
          B.tipp("Stell den Winkel auch einmal größer als 90° ein. Was ändert sich, was bleibt?");
          const { links, seite, unten } = werk(ort, '<div></div><div class="mg-werte"></div>');
          const [platz, werte] = seite.children;
          let α = 40;
          const gesehen = new Set([40]);
          const fragen = nurEinmal(() =>
            B.frage(
              {
                f: "Was stimmt in <b>jeder</b> Stellung?",
                art: "mehrfach",
                w: ["CD ∥ AB", "α = γ", "α + β = 180°", "α = β", "e = f"],
                a: [0, 1, 2],
                x: [
                  [w => w.includes(3), "α = β stimmt nur bei 90°. Stell einen anderen Winkel ein."],
                  [w => w.includes(4), "e und f sind die Diagonalen. Vergleiche sie bei 40°."],
                ],
                h: "Prüfe jede Aussage bei zwei verschiedenen Winkeln.",
                l: "Die Plattform bleibt parallel zum Boden, α und γ sind gleich groß, und α und β sind zusammen 180° groß.",
                versuche: 4,
              },
              {
                platz: unten,
                danach() {
                  B.sag(
                    "funk",
                    "Gegenüberliegende Seiten bleiben parallel. Deshalb steht oben niemand schief. So ein Viereck heißt <b>Parallelogramm</b>.",
                  );
                  B.weiter();
                },
              },
            ),
          );
          const bild = SZENE(
            links,
            { breite: 470, hoehe: 277, um: UM, rand: 4, text: "Hebebühne aus zwei gleich langen Streben" },
            f => {
              const E = gelenkviereck(4, 3, α);
              f.winkel(E.A, E.B, E.D, "α");
              buehnenbild(f, E, true);
              f.winkel(E.A, E.B, E.D, "α");
              werte.innerHTML =
                tafel("Winkel", [
                  ["α", `${α}°`],
                  ["β", `${180 - α}°`],
                  ["γ", `${α}°`],
                  ["δ", `${180 - α}°`],
                ]) +
                tafel("Strecken", [
                  ["a", "4 m"],
                  ["b", "3 m"],
                  ["c", "4 m"],
                  ["d", "3 m"],
                  ["e", `${de(weit(E.A, E.C))} m`],
                  ["f", `${de(weit(E.B, E.D))} m`],
                ]);
            },
          );
          regler(
            platz,
            {
              name: "Winkel α",
              von: 20,
              bis: 150,
              schritt: 10,
              wert: α,
              text: v => v + "°",
              los: () => gesehen.size >= 5 && fragen(),
            },
            v => {
              α = v;
              gesehen.add(v);
              bild.neu();
            },
          );
        },
        (ort, B) => {
          B.sag(
            "funk",
            "Jetzt kannst du auch die blauen Streben tauschen. Baue nacheinander ein <b>Rechteck</b>, eine <b>Raute</b> und ein <b>Quadrat</b>.",
          );
          B.tipp("Beim Rechteck zählen die Winkel, bei der Raute die Seiten. Und beim Quadrat?");
          const AUFTRAG = ["Rechteck", "Raute", "Quadrat"];
          const { links, seite } = werk(
            ort,
            `<div class="mg-wahl" role="group" aria-label="Blaue Streben"><span>Blaue Streben</span><button type="button" data-d="3" aria-pressed="true">3 m</button><button type="button" data-d="4" aria-pressed="false">4 m</button></div><div></div><p class="mg-sagt" role="status"></p><ol class="mg-auftrag">${AUFTRAG.map(t => `<li>${t}</li>`).join("")}</ol>`,
          );
          const sagt = seite.querySelector(".mg-sagt");
          const fund = new Set();
          let α = 60;
          let d = 3;
          const name = () => arten(gelenkviereck(4, d, α)).pop();
          const bild = SZENE(
            links,
            {
              breite: 470,
              hoehe: 302,
              um: [UM[0], [7.4, 5.4]],
              rand: 4,
              text: "Hebebühne mit Streben zum Tauschen",
            },
            f => {
              const E = gelenkviereck(4, d, α);
              buehnenbild(f, E);
              f.winkel(E.A, E.B, E.D, α == 90 ? "" : "α", α == 90 ? "recht" : "geg");
            },
          );
          const zeig = () => {
            const n = name();
            bild.neu();
            sagt.innerHTML = `Das ist ${n == "Raute" ? "eine" : "ein"} <b>${n}</b>.`;
            sagt.className = "mg-sagt " + (AUFTRAG.includes(n) ? "gut" : "");
          };
          const pruef = () => {
            const n = name();
            if (!AUFTRAG.includes(n) || fund.has(n)) return;
            fund.add(n);
            seite.querySelectorAll(".mg-auftrag li")[AUFTRAG.indexOf(n)].classList.add("ja");
            if (fund.size < 3) return;
            B.sag(
              "funk",
              "Alle gefunden! Sie sind <b>besondere Parallelogramme</b>: das Rechteck mit vier rechten Winkeln, die Raute mit vier gleich langen Seiten und das Quadrat mit beidem.",
            );
            B.weiter();
          };
          regler(
            seite.children[1],
            { name: "Winkel α", von: 30, bis: 150, schritt: 10, wert: α, text: v => v + "°", los: pruef },
            v => {
              α = v;
              zeig();
            },
          );
          const streben = seite.querySelectorAll(".mg-wahl [data-d]");
          streben.forEach(
            b =>
              (b.onclick = () => {
                d = +b.dataset.d;
                streben.forEach(x => x.setAttribute("aria-pressed", x == b));
                zeig();
                pruef();
              }),
          );
          sagt.innerHTML = "Das ist ein <b>Parallelogramm</b>.";
        },
        (ort, B) => {
          B.sag(
            "funk",
            "Zwei Seile verstärken die Hebebühne. Sie sind über Kreuz gespannt und treffen sich in <b>M</b>.",
          );
          const E = gelenkviereck(4, 3, 60);
          const M = mitte(E.A, E.C);
          const { links, seite } = werk(ort);
          SZENE(
            links,
            {
              breite: 470,
              hoehe: 252,
              um: [
                [-1.4, -0.8],
                [7, 3.5],
              ],
              rand: 4,
              text: "Parallelogramm mit beiden Diagonalen und ihrem Schnittpunkt M",
            },
            f => {
              buehnenbild(f, E);
              f.strecke(E.A, E.C, "rotdick");
              f.strecke(E.B, E.D, "rotdick");
              f.punkt(M);
              f.text(GEO.schieb(M, [0, 0.42]), "M", "fett");
              f.gleich(E.A, M, 1);
              f.gleich(M, E.C, 1);
              f.gleich(E.B, M, 2);
              f.gleich(M, E.D, 2);
            },
          );
          B.frage(
            {
              f: "Das Seil von A nach C ist 6 m lang. Wie weit ist es von A bis M?",
              a: 3,
              e: "m",
              x: [[6, "So lang ist das ganze Seil. Achte auf die kleinen Striche."]],
              h: "Gleich viele kleine Striche heißt: gleich lang.",
              l: "M liegt in der Mitte: 6 m : 2 = 3 m",
            },
            {
              platz: seite,
              danach: () =>
                B.sag("licht", "In jedem Parallelogramm <b>halbieren sich</b> die Diagonalen gegenseitig."),
            },
          );
        },
      ],
      gut,
    );
  });

  /* ---------- Der Plan vom Festplatz ---------- */
  neu("v8-plan", (el, s, gut) => {
    const PLAN = [
      [-5.4, -4.4],
      [5.9, 4.9],
    ];
    // Koordinaten untereinander: Zahlen oder Rechnungen als Text
    const vektor = (...W) => {
      const [x, y] = W.map(w => (typeof w == "number" ? de(w) : w));
      return `<span class="vek" role="img" aria-label="${x}, ${y}"><i>${x}</i><i>${y}</i></span>`;
    };
    buehne(
      el,
      [
        (ort, B) => {
          B.sag(
            "plan",
            "Auf dem Plan vom Festplatz ist ein Stand verwischt. Er hat die Form eines <b>Parallelogramms</b>. Zieh die Ecke D an die richtige Stelle.",
          );
          B.frage(
            {
              f: "",
              art: "gitter",
              achsen: true,
              um: PLAN,
              E: { A: [-4, -1], B: [1, -3], C: [3, 1], D: [0, 4] },
              zieh: "D",
              a: { D: [-2, 3] },
              tipp: E =>
                `Von B nach C geht es 2 nach rechts und 4 nach oben. Von A nach D geht es bei dir ${Math.abs(E.D[0] + 4)} nach ${E.D[0] >= -4 ? "rechts" : "links"} und ${Math.abs(E.D[1] + 1)} nach ${E.D[1] >= -1 ? "oben" : "unten"}.`,
              h: "AD muss parallel zu BC sein und genauso lang. Zähle die Kästchen von B nach C.",
              l: "Von A aus geht es 2 nach rechts und 4 nach oben, wie von B nach C: D(−2|3)",
            },
            {
              danach() {
                B.sag(
                  "plan",
                  "Genau: Von A nach D geht es genauso weiter wie von B nach C. Es ist <b>derselbe Pfeil</b>.",
                );
                B.weiter("Und ohne Zeichnung?");
              },
            },
          );
        },
        (ort, B) => {
          B.sag("plan", "Den Pfeil kannst du auch ausrechnen, ganz ohne Kästchen zu zählen.");
          const { links, seite } = werk(ort);
          const E = { A: [-4, -1], B: [1, -3], C: [3, 1], D: [-2, 3] };
          SZENE(
            links,
            {
              breite: 560,
              hoehe: 440,
              um: PLAN,
              rand: 4,
              text: "Parallelogramm mit den gleichen Pfeilen von B nach C und von A nach D",
            },
            f => {
              f.flaeche(P4(E), "gelb");
              GEO.koordinaten(f, -5, 5, -4, 4);
              f.vieleck(P4(E), "ohne");
              f.pfeil(E.B, E.C, "rotdick");
              f.pfeil(E.A, E.D, "rotdick");
              const M = mitte(...P4(E));
              ECKEN.forEach(X => f.punkt(E[X]));
              f.ecke(E.A, "A(−4|−1)", [-4, 9], "", 17);
              f.ecke(E.B, "B(1|−3)", [0, 9], "", 17);
              f.ecke(E.C, "C(3|1)", M, "", 17);
              f.ecke(E.D, "D", M, "", 17);
            },
          );
          B.frage(
            {
              f: "B(1|−3) und C(3|1). Wie rechnest du den Pfeil von B nach C aus?",
              w: [`C minus B: ${vektor("3 − 1", "1 − (−3)")}`, `B minus C: ${vektor("1 − 3", "−3 − 1")}`],
              a: 0,
              versuche: 1,
              h: "Spitze minus Fuß! Der Pfeil endet in C.",
              l: "Spitze minus Fuß: Der Pfeil endet in C, also C minus B.",
            },
            {
              platz: seite,
              danach() {
                B.sag(
                  "plan",
                  `Spitze minus Fuß ergibt ${vektor(2, 4)}. Diesen Pfeil setzt du an A an: D(−4 + 2 | −1 + 4) = <b>D(−2|3)</b>.`,
                );
                B.weiter("Der nächste Stand");
              },
            },
          );
        },
        (ort, B) => {
          B.sag(
            "plan",
            "Auch der nächste Stand ist ein Parallelogramm: <b>A(−3|2), B(2|1), C(4|4)</b>. Diesmal ohne Plan!",
          );
          B.frage(
            {
              f: "Berechne die Ecke D.",
              art: "antwort",
              a: "(-1|5)",
              x: [
                [
                  w => ANTWORT.passt(w, "(2|3)").ok,
                  "Das ist der Pfeil von B nach C. Setze ihn jetzt an A an.",
                ],
                [
                  w => ANTWORT.passt(w, "(-5|-1)").ok,
                  "Du bist rückwärts gegangen. Zähle den Pfeil zu A dazu.",
                ],
              ],
              h: `Der Pfeil von B nach C ist ${vektor(2, 3)}. Setze ihn an A(−3|2) an.`,
              l: `Pfeil von B nach C: ${vektor(2, 3)}. An A angesetzt: D(−3 + 2 | 2 + 3) = D(−1|5)`,
            },
            { danach: () => B.weiter() },
          );
        },
        (ort, B) => {
          B.sag(
            "plan",
            "Der Stromkasten M soll genau dort stehen, wo sich die <b>Diagonalen</b> des Stands schneiden.",
          );
          B.frage(
            {
              f: "",
              art: "gitter",
              achsen: true,
              um: PLAN,
              E: { A: [-3, -2], B: [3, -3], C: [5, 2], D: [-1, 3], M: [-1, 0] },
              zieh: "M",
              frei: "M",
              a: { M: [1, 0] },
              tipp: E =>
                `Von A nach M geht es bei dir ${Math.abs(E.M[0] + 3)} nach ${E.M[0] >= -3 ? "rechts" : "links"} und ${Math.abs(E.M[1] + 2)} nach ${E.M[1] >= -2 ? "oben" : "unten"}. Von M nach C muss es genauso weitergehen.`,
              h: "M liegt auf AC und auf BD. Von A nach C geht es 8 nach rechts und 4 nach oben. Und bis zur Hälfte?",
              l: "Von A nach C geht es 8 nach rechts und 4 nach oben, bis zur Hälfte also 4 und 2: M(1|0)",
            },
            {
              danach: () =>
                B.sag(
                  "licht",
                  "M halbiert beide Diagonalen: Von A nach M ist es <b>derselbe Pfeil</b> wie von M nach C. So findest du auch fehlende Ecken.",
                ),
            },
          );
        },
      ],
      gut,
    );
  });

  /* ---------- Zwei Latten über Kreuz ---------- */
  neu("v8-latten", (el, s, gut) => {
    const WAHL = {
      lang: ["Länge", ["gleich lang", "verschieden lang"]],
      kreuz: ["Kreuzung", ["beide in der Mitte", "nur eine in der Mitte", "beide gleich weit oben"]],
      winkel: ["Winkel", ["senkrecht", "schräg"]],
    };
    // Die erste Latte AC steht fast aufrecht, die zweite BD kreuzt sie in M
    const spanne = o => {
      const e = 6.4;
      const f = o.lang ? 4.4 : 6.4;
      const w = o.winkel ? 62 : 90;
      const s = o.kreuz ? 0.3 : 0.5; // Anteil von C bis M
      const q = o.kreuz == 2 ? 0.3 : 0.5; // Anteil von D bis M
      const r = 104;
      const M = [0, 0];
      return {
        A: ab(M, r + 180, e * (1 - s)),
        B: ab(M, r + 180 + w, f * (1 - q)),
        C: ab(M, r, e * s),
        D: ab(M, r + w, f * q),
      };
    };
    const name = o => {
      const n = arten(spanne(o)).pop();
      return n == "Viereck" ? "allgemeines Viereck" : n;
    };
    const AUFTRAG = ["Rechteck", "Raute", "Quadrat", "Drachenviereck", "gleichschenkliges Trapez"];
    buehne(
      el,
      [
        (ort, B) => {
          B.sag(
            "funk",
            "Zwei Latten sind über Kreuz verschraubt, um die Enden läuft ein Gummiband. Spann damit nacheinander <b>alle fünf Vierecke</b> auf der Liste.",
          );
          B.tipp(
            "Denk an die Diagonalen: Im Rechteck sind sie gleich lang, in der Raute stehen sie senkrecht aufeinander.",
          );
          const o = { lang: 1, kreuz: 0, winkel: 1 };
          const fund = new Set();
          const { links, seite } = werk(
            ort,
            `${Object.entries(WAHL)
              .map(
                ([k, [titel, L]]) =>
                  `<div class="mg-wahl" role="group" aria-label="${titel}"><span>${titel}</span>${L.map((t, i) => `<button type="button" data-k="${k}" data-i="${i}" aria-pressed="${o[k] == i}">${t}</button>`).join("")}</div>`,
              )
              .join("")}<p class="mg-sagt" role="status"></p>`,
          );
          const sagt = seite.querySelector(".mg-sagt");
          links.innerHTML = `<div></div><ol class="mg-auftrag quer">${AUFTRAG.map(t => `<li>${t}</li>`).join("")}</ol>`;
          const bild = SZENE(
            links.firstElementChild,
            {
              breite: 480,
              hoehe: 356,
              um: [
                [-4.6, -5],
                [4.6, 4],
              ],
              rand: 4,
              text: "Zwei Latten über Kreuz mit einem Gummiband",
            },
            f => {
              const E = spanne(o);
              f.flaeche(P4(E), fund.has(name(o)) ? "gruen" : "gelb");
              f.vieleck(P4(E), "ohne", "rot");
              stange(f, E.A, E.C, "", [9, 0]);
              stange(f, E.B, E.D, "", [9, 0], "blau");
              gelenk(f, [0, 0]);
              ECKEN.forEach(X => f.ecke(E[X], X, [0, 0], "", 19));
            },
          );
          const zeig = () => {
            const n = name(o);
            sagt.innerHTML = `Das Gummiband zeigt ${n == "Raute" ? "eine" : "ein"} <b>${n}</b>.`;
            sagt.className = "mg-sagt " + (AUFTRAG.includes(n) ? "gut" : "");
            if (AUFTRAG.includes(n) && !fund.has(n)) {
              fund.add(n);
              links.querySelectorAll(".mg-auftrag li")[AUFTRAG.indexOf(n)].classList.add("ja");
              if (fund.size == AUFTRAG.length) {
                B.sag(
                  "funk",
                  "Alle fünf gespannt! Nur an den <b>Diagonalen</b> erkennst du also schon, welches Viereck es ist.",
                );
                B.weiter();
              }
            }
            bild.neu();
          };
          seite.querySelectorAll("[data-k]").forEach(
            b =>
              (b.onclick = () => {
                o[b.dataset.k] = +b.dataset.i;
                seite
                  .querySelectorAll(`[data-k="${b.dataset.k}"]`)
                  .forEach(x => x.setAttribute("aria-pressed", x == b));
                zeig();
              }),
          );
          zeig();
        },
        (ort, B) => {
          B.sag("funk", "Ida soll ein <b>Quadrat</b> spannen. Worauf muss sie achten?");
          B.frage(
            {
              f: "Tippe alles an, was nötig ist.",
              art: "mehrfach",
              w: ["gleich lange Latten", "Kreuzung in der Mitte", "rechter Winkel", "gleich dicke Latten"],
              a: [0, 1, 2],
              h: "Lass in Gedanken eine Bedingung weg. Entsteht dann immer noch ein Quadrat?",
              l: "Alle drei sind nötig: gleich lang, in der Mitte gekreuzt und senkrecht aufeinander.",
              versuche: 4,
            },
            { danach: () => B.weiter() },
          );
        },
        (ort, B) => {
          B.sag("funk", "Levi braucht nur eine <b>Raute</b>. Was darf bei ihm anders sein als bei Ida?");
          B.frage(
            {
              f: "",
              w: [
                "Die Latten dürfen verschieden lang sein.",
                "Die Latten müssen sich nicht in der Mitte kreuzen.",
                "Die Latten müssen nicht senkrecht aufeinanderstehen.",
              ],
              a: 0,
              h: "Denk an deine Versuche: Welche Einstellungen haben eine Raute ergeben?",
              l: "",
            },
            {
              danach: () =>
                B.sag(
                  "licht",
                  "Jedes Quadrat ist auch eine Raute, aber nicht jede Raute ist ein Quadrat. So lassen sich alle Vierecke <b>ordnen</b>.",
                ),
            },
          );
        },
      ],
      gut,
    );
  });
}
