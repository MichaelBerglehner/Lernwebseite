/* Werkstätten für Klasse 8 II/III, „Terme und Gleichungen“, dritter Teil: lineare Gleichungen.
   Der Rahmen steht in entdecken.js, gemeinsame Helfer in werkbank.js, Gleichungen schreibt gleichung-felder.js.

   t8-wippe     Kisten und Bälle auf einer Wippe: auf beiden Seiten dasselbe wegnehmen, bis x allein steht
   t8-flaechen  zwei Flächen aus Platten sind gleich groß: x² fällt auf beiden Seiten weg
   t8-umbau     Platz wird kürzer und breiter, die Fläche bleibt gleich */
{
  const { neu } = ENTDECKEN;
  const { buehne, nurEinmal } = WERKBANK;
  // Bild und Bedienung stehen hier schon auf dem Tablet nebeneinander
  const werk = (ort, rechts) => {
    const o = WERKBANK.werk(ort, rechts);
    o.seite.parentElement.classList.add("mt-zwei");
    return o;
  };
  const { regler } = SZENE;
  const { html, schritt } = GLEICHUNG;
  const { reihe } = TERM;
  const tafel = L =>
    `<table class="mt-werte"><tbody>${L.map(([n, w, k = ""]) => `<tr class="${k}"><th scope="row">${TERM.html(n)}</th><td>${w}</td></tr>`).join("")}</tbody></table>`;

  /* ---------- Die Wippe ---------- */
  // Eine Seite: k Kisten und b Bälle. s ist "l" oder "r", x0 der Anfang auf dem Brett. Zum Antippen ist um jeden Haufen etwas Platz
  const ladung = (s, { k, b }, x0, tippbar) => {
    const wer = s == "l" ? "links" : "rechts";
    const haufen = (was, inhalt, x, breit, hoch, text) => {
      const [w, h] = [Math.max(40, breit), Math.max(44, hoch + 8)];
      return (
        inhalt &&
        `<g data-w="${s}${was}"${tippbar ? ` class="mt-ding" tabindex="0" role="button" aria-label="${text} ${wer} wegnehmen"` : ""}><rect x="${x}" y="${140 - h}" width="${w}" height="${h}" rx="6" fill="transparent"/>${inhalt}</g>`
      );
    };
    const zeilen = n => Math.ceil(n / 3);
    let K = "";
    for (let i = 0; i < k; i++) {
      const [x, y] = [x0 + (i % 3) * 37, 108 - Math.floor(i / 3) * 34];
      K += `<rect x="${x}" y="${y}" width="34" height="32" rx="4" class="mt-kiste"/><text x="${x + 17}" y="${y + 22}" font-size="18" class="mg-t t-platte">x</text>`;
    }
    const b0 = x0 + Math.min(k, 3) * 37 + (k ? 12 : 0);
    let L = "";
    for (let i = 0; i < b; i++)
      L += `<circle cx="${b0 + 12 + (i % 3) * 23}" cy="${129 - Math.floor(i / 3) * 23}" r="10.5" class="mt-ball"/>`;
    return (
      haufen("k", K, x0 - 5, Math.min(k, 3) * 37 + 7, zeilen(k) * 34, "eine Kiste") +
      haufen("b", L, b0 - 3, Math.min(b, 3) * 23 + 7, zeilen(b) * 23, "einen Ball")
    );
  };
  // Zeichnung mit Brett zum Kippen. Zurück kommt stell(links, rechts) zum Beladen, x ist die Zahl der Bälle in jeder Kiste.
  // Lässt sich nichts antippen, genügt ein kleineres Bild
  const wippe = (ort, x, tippbar = true) => {
    ort.innerHTML = `<svg viewBox="0 42 470 184" class="mg mp-bild mt-wippe" style="--mb:${tippbar ? 600 : 430}px" role="group" aria-label="Wippe"><path d="M235 146L204 222H266Z" class="mt-bock"/><path d="M150 222H320" class="mt-boden"/><g class="mt-brett"></g></svg>`;
    const brett = ort.querySelector(".mt-brett");
    return (l, r) => {
      const d = (l.k - r.k) * x + l.b - r.b;
      brett.innerHTML = `<rect x="18" y="140" width="434" height="11" rx="5" class="mt-balken"/>${ladung("l", l, 32, tippbar)}${ladung("r", r, 262, tippbar)}`;
      brett.style.transform = `rotate(${Math.max(-8, Math.min(8, -1.6 * d))}deg)`;
      return d;
    };
  };
  const seite = ({ k, b }) =>
    reihe([
      [k, "x"],
      [b, ""],
    ]);
  const alsGleichung = (l, r) => `${seite(l)} = ${seite(r)}`;
  neu("t8-wippe", (el, s, gut) =>
    buehne(
      el,
      [
        (ort, B) => {
          B.sag(
            "helm",
            "Die neue Wippe wird getestet. In jeder <b>Kiste</b> sind gleich viele Bälle, und gerade ist alles im Gleichgewicht. Wie viele Bälle stecken in einer Kiste?",
          );
          B.tipp(
            "Tipp auf eine Kiste oder einen Ball, dann ist er weg. Danach nimmst du auf der anderen Seite das Gleiche weg.",
          );
          ort.innerHTML =
            '<div></div><div class="mt-unter"><div></div><div><p class="mg-sagt" role="status"></p><div class="mt-knoepfe"><button type="button" class="hell" data-zurueck disabled>einen Schritt zurück</button></div></div></div>';
          const bild = ort.firstChild;
          const blatt = ort.querySelector(".mt-unter").firstChild;
          const [sagt, knopf] = blatt.nextSibling.children;
          const zurueck = knopf.querySelector("[data-zurueck]");
          const stell = wippe(bild, 4);
          let [l, r] = [
            { k: 4, b: 1 },
            { k: 2, b: 9 },
          ];
          const Z = [alsGleichung(l, r)]; // alle Zeilen im Gleichgewicht
          const war = []; // zum Zurücknehmen: [l, r, Zahl der Zeilen]
          let fertig = false;
          const schreib = () =>
            (blatt.innerHTML = html(
              Z.map((z, i) => [...z.split(" = "), Z[i + 1] ? schritt(z, Z[i + 1]) : ""]),
            ));
          const melde = (text, art = "") => {
            sagt.className = `mg-sagt ${art}`;
            sagt.textContent = text;
          };
          const zeig = () => {
            const d = stell(l, r);
            zurueck.disabled = !war.length;
            knopf.querySelector("[data-teile]")?.remove();
            if (d) {
              melde(
                d > 0
                  ? "Links ist es jetzt schwerer. Nimm links genauso viel weg."
                  : "Rechts ist es jetzt schwerer. Nimm rechts genauso viel weg.",
                "falsch",
              );
              return;
            }
            const jetzt = alsGleichung(l, r);
            if (Z[Z.length - 1] != jetzt) Z.push(jetzt);
            schreib();
            const allein = (!l.b && !r.k && l.k) || (!r.b && !l.k && r.k);
            if (allein == 1) {
              fertig = true;
              blatt.nextSibling.remove();
              B.sag(
                "helm",
                "In jeder Kiste stecken <b>4 Bälle</b>. Darunter steht, was du gerechnet hast: auf beiden Seiten immer dasselbe.",
              );
              return B.weiter("Und ohne Wippe?");
            }
            if (allein) {
              melde(`Jetzt stehen ${allein} Kisten gegen ${l.b + r.b} Bälle.`, "gut");
              knopf.insertAdjacentHTML(
                "beforeend",
                `<button type="button" data-teile>durch ${allein} teilen</button>`,
              );
              knopf.querySelector("[data-teile]").onclick = () => {
                war.push([l, r, Z.length]);
                const t = o => ({ k: o.k / allein, b: o.b / allein });
                [l, r] = [t(l), t(r)];
                zeig();
              };
            } else
              melde(
                war.length
                  ? "Im Gleichgewicht! Was kannst du noch wegnehmen?"
                  : "Tipp auf eine Kiste oder einen Ball, um etwas wegzunehmen.",
                war.length ? "gut" : "",
              );
          };
          const nimm = was => {
            if (fertig) return;
            const o = was[0] == "l" ? l : r;
            if (!o[was[1]]) return;
            war.push([l, r, Z.length]);
            const n = { ...o, [was[1]]: o[was[1]] - 1 };
            if (was[0] == "l") l = n;
            else r = n;
            zeig();
          };
          bild.addEventListener("click", e => {
            const g = e.target.closest(".mt-ding");
            if (g) nimm(g.dataset.w);
          });
          bild.addEventListener("keydown", e => {
            const g = e.target.closest(".mt-ding");
            if (!g || (e.key != "Enter" && e.key != " ")) return;
            e.preventDefault();
            nimm(g.dataset.w);
            bild.querySelector(`[data-w="${g.dataset.w}"]`)?.focus({ preventScroll: true });
          });
          zurueck.onclick = () => {
            const [a, b, n] = war.pop();
            [l, r] = [a, b];
            Z.length = n;
            zeig();
          };
          zeig();
        },
        (ort, B) => {
          B.sag("plan", "Jetzt du, ohne Wippe. Schreib jede Zeile so auf wie im Heft.");
          B.frage(
            {
              art: "gleichung",
              s: "5x + 2 = 2x + 17",
              leicht: true,
              h: "Stell dir die Wippe vor: Nimm auf beiden Seiten 2 Kisten weg.",
            },
            { danach: () => B.weiter("Zwei Sonderfälle") },
          );
        },
        (ort, B) => {
          B.sag("helm", "Toni lädt neu. In jeder Kiste sind wieder gleich viele Bälle.");
          ort.innerHTML = '<div></div><div class="ma-zweit"></div>';
          wippe(ort.firstChild, 0, false)({ k: 2, b: 3 }, { k: 2, b: 5 });
          B.frage(
            {
              f: "Wie viele Bälle müssen in eine Kiste, damit die Wippe im Gleichgewicht ist?",
              w: [
                "Das klappt nie, egal wie viele es sind.",
                "Es müssen sehr viele Bälle hinein.",
                "Die Kisten müssen leer sein.",
              ],
              a: 0,
              h: "Nimm in Gedanken auf beiden Seiten 2 Kisten weg. Was bleibt übrig?",
              l: "",
            },
            {
              platz: ort.lastChild,
              danach() {
                B.sag(
                  "plan",
                  "Ohne die Kisten bleibt <b>3 = 5</b>, und das ist falsch. Die Gleichung 2x + 3 = 2x + 5 hat <b>keine Lösung</b>: L = ∅",
                );
                B.weiter();
              },
            },
          );
        },
        (ort, B) => {
          B.sag("helm", "Und jetzt legt Toni links noch 2 Bälle dazu.");
          ort.innerHTML = '<div></div><div class="ma-zweit"></div>';
          wippe(ort.firstChild, 0, false)({ k: 2, b: 5 }, { k: 2, b: 5 });
          B.frage(
            {
              f: "Wie viele Bälle müssen nun in eine Kiste?",
              w: ["Das ist egal, es passt immer.", "Genau 5 Bälle", "Das klappt nie."],
              a: 0,
              h: "Vergleiche links und rechts. Spielt es eine Rolle, was in den Kisten ist?",
              l: "",
            },
            {
              platz: ort.lastChild,
              danach: () =>
                B.sag(
                  "licht",
                  "2x + 5 = 2x + 5 stimmt für <b>jede</b> Zahl: L = ℚ. Und sonst gilt: Rechne auf beiden Seiten dasselbe, bis x allein steht.",
                ),
            },
          );
        },
      ],
      gut,
    ),
  );

  /* ---------- Zwei gleich große Flächen ---------- */
  neu("t8-flaechen", (el, s, gut) =>
    buehne(
      el,
      [
        (ort, B) => {
          B.sag(
            "helm",
            "Ein Beet im Schulgarten ist <b>x + 2</b> tief und <b>x + 7</b> breit. Das Nachbarbeet ist ein Quadrat mit der Seite <b>x + 4</b>. Für welches x sind beide gleich groß?",
          );
          B.tipp("Schieb den Regler und vergleiche die beiden Flächen in der Tabelle.");
          const { links, seite, unten: platz } = werk(ort, "<div></div><div></div>");
          const [r1, werte] = seite.children;
          let x = 5;
          const bild = (b, h, t) =>
            PLATTEN.bild({
              breit: { x: 1, 1: b },
              hoch: { x: 1, 1: h },
              x,
              u: 15.5,
              breite: 300,
              hoehe: 260,
              text: t,
            });
          const zeig = () => {
            links.innerHTML = `<div class="mt-paar">${bild(7, 2, "Beet x + 7 mal x + 2")}${bild(4, 4, "Quadrat x + 4 mal x + 4")}</div>`;
            const [a, b] = [(x + 2) * (x + 7), (x + 4) ** 2];
            werte.innerHTML = tafel([
              ["(x + 2)(x + 7)", `${x + 2} · ${x + 7} = <b>${a}</b>`, a == b ? "ja" : ""],
              ["(x + 4)²", `${x + 4} · ${x + 4} = <b>${b}</b>`, a == b ? "ja" : ""],
            ]);
          };
          const fertig = nurEinmal(() => {
            r.fest();
            platz.innerHTML = "";
            B.sag(
              "helm",
              "Gefunden: Für <b>x = 2</b> sind beide Beete 36 groß. Aber geht das auch ohne Probieren?",
            );
            B.weiter("Mit Platten");
          });
          const r = regler(
            r1,
            { name: "x", von: 1, bis: 7, wert: x, text: v => v, los: () => x == 2 && fertig() },
            v => {
              x = v;
              zeig();
            },
          );
          zeig();
        },
        (ort, B) => {
          B.sag(
            "plan",
            "Ausmultipliziert steht da <b>x² + 9x + 14 = x² + 8x + 16</b>. Was auf beiden Seiten gleich ist, darfst du wegnehmen.",
          );
          B.tipp("Nimm nacheinander alles weg, was es links und rechts gibt.");
          const { links, seite } = werk(
            ort,
            '<div class="mt-breit"></div><div class="mt-knoepfe"><button type="button" data-n="0">x² wegnehmen</button><button type="button" data-n="1">8 Streifen wegnehmen</button><button type="button" data-n="2">14 Einer wegnehmen</button></div>',
          );
          const [blatt, knopf] = seite.children;
          const weg = [false, false, false];
          let [l, r] = [
            [1, 9, 14],
            [1, 8, 16],
          ];
          const term = ([a, b, c]) =>
            reihe([
              [a, "x²"],
              [b, "x"],
              [c, ""],
            ]);
          const Z = [`${term(l)} = ${term(r)}`];
          // Die ersten n Stücke einer Sorte sind weg
          const bild = (b, h, o) => {
            const da = [0, 0, 0];
            return PLATTEN.bild({
              breit: { x: 1, 1: b },
              hoch: { x: 1, 1: h },
              u: 14,
              x: 4.4,
              breite: 260,
              hoehe: 230,
              leer: (i, j, art) => {
                const n = art == "x²" ? 0 : art == "x" ? 1 : 2;
                return weg[n] && da[n]++ < [1, 8, 14][n];
              },
              text: o,
            });
          };
          const zeig = () => {
            links.innerHTML = `<div class="mt-paar">${bild(7, 2, `links noch ${term(l)}`)}${bild(4, 4, `rechts noch ${term(r)}`)}</div>`;
            blatt.innerHTML = html(
              Z.map((z, i) => [...z.split(" = "), Z[i + 1] ? schritt(z, Z[i + 1]) : ""]),
            );
          };
          knopf.querySelectorAll("button").forEach(
            b =>
              (b.onclick = () => {
                const n = +b.dataset.n;
                weg[n] = true;
                b.disabled = true;
                [l, r] = [l, r].map(o => o.map((v, i) => (i == n ? v - [1, 8, 14][n] : v)));
                Z.push(`${term(l)} = ${term(r)}`);
                zeig();
                if (!weg.every(Boolean)) return;
                knopf.remove();
                B.sag(
                  "helm",
                  "Links bleibt ein Streifen, rechts bleiben 2 Einer: <b>x = 2</b>. Das x² ist einfach weggefallen.",
                );
                B.weiter("Jetzt rechnen");
              }),
          );
          zeig();
        },
        (ort, B) => {
          B.sag("plan", "Zwei andere Beete. Multipliziere zuerst beide Seiten aus.");
          B.frage(
            {
              art: "gleichung",
              s: "(x + 1)(x + 6) = (x + 3)²",
              leicht: true,
              x: [
                [
                  "x² + 7x + 6 = x² + 9",
                  "Denk an die binomische Formel: Beim Quadrat rechts fehlt das Glied in der Mitte.",
                ],
              ],
              h: "Links: x² + 6x + x + 6. Rechts hilft die erste binomische Formel.",
            },
            {
              danach: () =>
                B.sag(
                  "licht",
                  "Zuerst <b>Klammern auflösen und zusammenfassen</b>. Steht auf beiden Seiten gleich viel x², fällt es weg. Dann geht es weiter wie immer.",
                ),
            },
          );
        },
      ],
      gut,
    ),
  );

  /* ---------- Der Platz wird umgebaut ---------- */
  const platz = (wann, b, h, u, farbe, L = [`${b} m`, `${h} m`]) =>
    `<svg viewBox="0 0 ${12 * u + 60} ${Math.max(h, 4) * u + 32}" class="mg mp-bild mw" style="--mb:${12 * u + 60}px" role="img" aria-label="Platz ${wann}: ${L[0]} lang und ${L[1]} breit"><rect x="3" y="3" width="${b * u}" height="${h * u}" class="mp ${farbe}"/><text x="${3 + (b * u) / 2}" y="${(h * u) / 2 + 8}" font-size="15" class="mg-t t-platte">${b * u > 62 ? wann : ""}</text><text x="${3 + (b * u) / 2}" y="${h * u + 24}" font-size="17" class="mg-t">${L[0]}</text><text x="${b * u + 11}" y="${(h * u) / 2 + 9}" font-size="17" class="mg-t mw-links">${L[1]}</text></svg>`;
  neu("t8-umbau", (el, s, gut) =>
    buehne(
      el,
      [
        (ort, B) => {
          B.sag(
            "helm",
            "Der Platz vor der Schaukel ist <b>5 m länger als breit</b>. Er wird 3 m kürzer und dafür 2 m breiter. Die Fläche bleibt dabei gleich groß. Wie breit war er am Anfang?",
          );
          B.tipp("Stell die Breite so ein, dass beide Flächen gleich groß sind.");
          const { links, seite } = werk(ort, "<div></div><div></div>");
          const [r1, werte] = seite.children;
          let x = 6;
          const zeig = () => {
            links.innerHTML = `<div class="mt-paar">${platz("vorher", x + 5, x, 15, "f-pxx")}${platz("nachher", x + 2, x + 2, 15, "f-px")}</div>`;
            const [a, b] = [x * (x + 5), (x + 2) ** 2];
            werte.innerHTML = tafel([
              ["vorher", `${x + 5} m · ${x} m = <b>${a} m²</b>`, a == b ? "ja" : ""],
              ["nachher", `${x + 2} m · ${x + 2} m = <b>${b} m²</b>`, a == b ? "ja" : ""],
            ]);
          };
          const fertig = nurEinmal(() => {
            r.fest();
            B.sag(
              "helm",
              "Am Anfang war er <b>4 m</b> breit und 9 m lang. Das muss auch mit einer Gleichung gehen.",
            );
            B.weiter("Gleichung aufstellen");
          });
          const r = regler(
            r1,
            { name: "Breite", von: 1, bis: 7, wert: x, text: v => `${v} m`, los: () => x == 4 && fertig() },
            v => {
              x = v;
              zeig();
            },
          );
          zeig();
        },
        (ort, B) => {
          B.sag("plan", "Nenn die alte Breite <b>x</b> und schreib jede andere Seite mit x auf.");
          const { links, seite } = werk(ort);
          links.innerHTML = `<div class="mt-paar">${platz("vorher", 9, 4, 15, "f-pxx", ["x + 5", "x"])}${platz("nachher", 6, 6, 15, "f-px", ["?", "?"])}</div>`;
          B.frage(
            {
              f: "Wie lang und wie breit ist der Platz nach dem Umbau?",
              art: "luecken",
              m: '<span class="mt-schritte"><span>Länge: [[x + 2]]</span><span>Breite: [[x + 2]]</span></span>',
              v: ["x"],
              warum: ([a]) =>
                TERM.gleich(a, "x + 5") ? "So lang war er vorher. Jetzt ist er 3 m kürzer." : undefined,
              h: "Länge: x + 5 − 3. Breite: 2 m mehr als x.",
              l: "x + 5 − 3 = x + 2, und die Breite ist ebenfalls x + 2.",
            },
            {
              platz: seite,
              danach() {
                B.sag("plan", "Vorher und nachher ist die Fläche gleich: <b>x(x + 5) = (x + 2)(x + 2)</b>");
                B.weiter("Lösen");
              },
            },
          );
        },
        (ort, B) => {
          B.sag("helm", "Löse die Gleichung. Kommt wirklich 4 heraus?");
          B.frage(
            {
              art: "gleichung",
              s: "x(x + 5) = (x + 2)(x + 2)",
              leicht: true,
              h: "Multipliziere beide Seiten aus. Danach fällt x² weg.",
            },
            {
              danach: () =>
                B.sag(
                  "licht",
                  "So geht es bei allen Textaufgaben: <b>Skizze, x festlegen, Terme aufschreiben, Gleichung aufstellen, lösen, Antwort prüfen.</b>",
                ),
            },
          );
        },
      ],
      gut,
    ),
  );
}
