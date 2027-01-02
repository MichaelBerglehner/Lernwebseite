/* Aufgaben für das 10-Minuten-Training (spiele.html). Jede Aufgabe wird mit neuen Zahlen erzeugt.
   Die kleinen Helfer für Zufallszahlen nutzen auch die anderen Spiele.

   AUFGABEN   kürzel: [Thema, Kürzel des Lernbereichs in inhalte/mathe/klassen.js zum Wiederholen, Funktion]
              Die Funktion liefert
              f   Frage
              a   Lösung, siehe antworten.js
              e   Einheit hinter dem Feld
              h   Tipp
              l   Lösungsweg
              w   Antworten zur Auswahl. a ist dann die Nummer der richtigen.
              z(2, 9) ist eine Zufallszahl von 2 bis 9.
   K          welche Aufgaben in welcher Klasse vorkommen: zuerst der Stoff vom letzten Jahr, dann älterer Stoff
   ORTE       wo ein Lernbereich auf der Matheseite steht */
const ZUFALL = (() => {
  const { de, bruch: B, ggt } = ANTWORT;
  const z = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
  const aus = L => L[z(0, L.length - 1)];
  const pm = () => (Math.random() < 0.5 ? -1 : 1);

  const misch = L => {
    L = [...L];
    for (let i = L.length - 1; i > 0; i--) {
      const j = z(0, i);
      [L[i], L[j]] = [L[j], L[i]];
    }
    return L;
  };

  const bis = (f, ok) => {
    let x;
    let n = 0;
    do x = f();
    while (!ok(...x) && ++n < 500);
    return x;
  }; // Zahlen neu ziehen, bis sie passen

  const kl = x => (x < 0 ? `(${de(x)})` : de(x)); // negative Zahlen in Klammern
  const vz = x => (x < 0 ? " − " + de(-x) : " + " + de(x)); // + 5 oder − 5
  const mx = (m, v = "x") => (m == 1 ? v : m == -1 ? "−" + v : de(m) + v); // 3x, x, −x
  const lin = (m, t, v = "x") => mx(m, v) + (t ? vz(t) : "");

  const wahl = (f, richtig, falsch, h, l) => {
    const w = misch([richtig, ...misch([...new Set(falsch)].filter(x => x != richtig)).slice(0, 3)]);
    return { f, w, a: w.indexOf(richtig), h, l };
  };

  const uhr = m => `${Math.floor(m / 60)}:${String(m % 60).padStart(2, "0")} Uhr`;
  const eur = x => x.toFixed(2).replace(".", ",") + " €";
  const eu = x => (Number.isInteger(+x.toFixed(6)) ? de(x) + " €" : eur(x));

  const AUFGABEN = {
    /* ---------- Grundschule, für Klasse 5 ---------- */
    mal: [
      "Einmaleins",
      "nat",
      () => {
        const a = z(6, 9);
        const b = z(3, 9);
        return {
          f: `${a} · ${b} = ?`,
          a: a * b,
          h: `Beginne mit 5 · ${b} = ${5 * b}. Dann fehlen noch ${a - 5} · ${b}.`,
          l: `${a} · ${b} = ${a * b}`,
        };
      },
    ],

    geteilt: [
      "Einmaleins rückwärts",
      "nat",
      () => {
        const a = z(3, 9);
        const b = z(6, 9);
        return {
          f: `${a * b} : ${a} = ?`,
          a: b,
          h: `Frage dich: ${a} mal wie viel ergibt ${a * b}?`,
          l: `${b} · ${a} = ${a * b}, also ${a * b} : ${a} = ${b}.`,
        };
      },
    ],

    mal12: [
      "Großes Einmaleins",
      "nat",
      () => {
        const a = z(12, 19);
        const b = z(3, 9);
        return {
          f: `${a} · ${b} = ?`,
          a: a * b,
          h: `Zerlege: 10 · ${b} und ${a - 10} · ${b}.`,
          l: `10 · ${b} = ${10 * b} und ${a - 10} · ${b} = ${(a - 10) * b}, zusammen ${a * b}.`,
        };
      },
    ],

    plus: [
      "Addieren",
      "nat",
      () => {
        const a = z(126, 689);
        const b = z(47, 298);
        return {
          f: `${a} + ${b} = ?`,
          a: a + b,
          h: "Addiere zuerst die Hunderter, dann die Zehner, dann die Einer.",
          l: `${a} + ${b} = ${a + b}`,
        };
      },
    ],

    minus: [
      "Subtrahieren",
      "nat",
      () => {
        const a = z(312, 956);
        const b = z(47, 289);
        return {
          f: `${a} − ${b} = ?`,
          a: a - b,
          h: `Ziehe zuerst ${Math.floor(b / 10) * 10} ab, dann noch ${b % 10}.`,
          l: `${a} − ${b} = ${a - b}`,
        };
      },
    ],

    doppelt: [
      "Verdoppeln und halbieren",
      "nat",
      () => {
        const a = z(68, 490);
        return Math.random() < 0.5
          ? {
              f: `Wie viel ist das Doppelte von ${a}?`,
              a: 2 * a,
              h: "Verdopple Hunderter, Zehner und Einer einzeln.",
              l: `2 · ${a} = ${2 * a}`,
            }
          : {
              f: `Wie viel ist die Hälfte von ${2 * a}?`,
              a,
              h: "Halbiere Hunderter, Zehner und Einer einzeln.",
              l: `${2 * a} : 2 = ${a}`,
            };
      },
    ],

    zehner: [
      "Rechnen mit Nullen",
      "nat",
      () => {
        const a = z(3, 9);
        const b = z(3, 9);
        const p = aus([
          [10, 10],
          [10, 100],
          [1, 100],
          [100, 1],
        ]);
        if (Math.random() < 0.6) {
          return {
            f: `${de(a * p[0])} · ${de(b * p[1])} = ?`,
            a: a * b * p[0] * p[1],
            h: `Rechne ${a} · ${b} und hänge dann alle Nullen an.`,
            l: `${a} · ${b} = ${a * b}, dazu ${String(p[0] * p[1]).length - 1} Nullen: ${de(a * b * p[0] * p[1])}.`,
          };
        }
        return {
          f: `${de(a * b * 100)} : ${a * 10} = ?`,
          a: b * 10,
          h: "Streiche bei beiden Zahlen gleich viele Nullen.",
          l: `${de(a * b * 10)} : ${a} = ${b * 10}`,
        };
      },
    ],

    rest: [
      "Teilen mit Rest",
      "nat",
      () => {
        const b = z(4, 9);
        const q = z(4, 12);
        const r = z(1, b - 1);
        return {
          f: `Welcher Rest bleibt bei ${b * q + r} : ${b}?`,
          a: r,
          h: `Suche die größte Zahl aus der ${b}er-Reihe, die noch in ${b * q + r} passt.`,
          l: `${q} · ${b} = ${b * q}. Bis ${b * q + r} fehlen noch ${r}.`,
        };
      },
    ],

    platz: [
      "Platzhalter",
      "nat",
      () => {
        const a = z(6, 9);
        const b = z(4, 9);
        const c = z(18, 85);
        const d = z(24, 79);
        return aus([
          () => ({
            f: `${a} · □ = ${a * b}. Welche Zahl gehört in das Kästchen?`,
            a: b,
            h: "Rechne rückwärts: Die Umkehrung von mal ist geteilt.",
            l: `${a * b} : ${a} = ${b}`,
          }),
          () => ({
            f: `□ − ${c} = ${d}. Welche Zahl gehört in das Kästchen?`,
            a: c + d,
            h: "Rechne rückwärts: Die Umkehrung von minus ist plus.",
            l: `${d} + ${c} = ${c + d}`,
          }),
          () => ({
            f: `□ + ${c} = ${c + d}. Welche Zahl gehört in das Kästchen?`,
            a: d,
            h: "Rechne rückwärts: Die Umkehrung von plus ist minus.",
            l: `${c + d} − ${c} = ${d}`,
          }),
        ])();
      },
    ],

    runden: [
      "Runden",
      "nat",
      () => {
        const [s, n] = aus([
          [10, "Zehner"],
          [100, "Hunderter"],
          [1000, "Tausender"],
        ]);
        const x =
          s * z(12, 89) + (aus([1, 2, 3, 4, 5, 6, 7, 8, 9]) * s) / 10 + (s > 10 ? z(1, s / 10 - 1) : 0);
        const r = Math.floor(x / s + 0.5) * s;
        return {
          f: `Runde ${de(x)} auf ${n}.`,
          a: r,
          h: `Schau auf die Ziffer rechts neben den ${n}n: Bei 0 bis 4 rundest du ab, bei 5 bis 9 auf.`,
          l: `Die nächste Ziffer ist ${Math.floor(x / (s / 10)) % 10}, also ${r > x ? "aufrunden" : "abrunden"}: ${de(r)}.`,
        };
      },
    ],

    groessen: [
      "Größen umrechnen",
      "groe",
      () =>
        aus([
          () => {
            const a = z(2, 9);
            const b = z(1, 9) * aus([10, 50, 100]);
            return {
              f: `${a} km ${b} m = ? m`,
              a: a * 1000 + b,
              e: "m",
              h: "1 km = 1000 m",
              l: `${a * 1000} m + ${b} m = ${a * 1000 + b} m`,
            };
          },
          () => {
            const a = z(2, 9);
            const b = z(1, 9) * aus([10, 50]);
            return {
              f: `${a} kg ${b} g = ? g`,
              a: a * 1000 + b,
              e: "g",
              h: "1 kg = 1000 g",
              l: `${a * 1000} g + ${b} g = ${a * 1000 + b} g`,
            };
          },
          () => {
            const a = z(2, 5);
            const b = z(1, 11) * 5;
            return {
              f: `${a} h ${b} min = ? min`,
              a: a * 60 + b,
              e: "min",
              h: "1 h = 60 min",
              l: `${a} · 60 min + ${b} min = ${a * 60 + b} min`,
            };
          },
          () => {
            const a = z(3, 19);
            const b = z(1, 9);
            return {
              f: `${a} € ${b} ct = ? ct`,
              a: a * 100 + b,
              e: "ct",
              h: "1 € = 100 ct",
              l: `${a * 100} ct + ${b} ct = ${a * 100 + b} ct`,
            };
          },
          () => {
            const a = z(2, 9);
            const b = z(1, 9);
            return {
              f: `${a} m ${b} cm = ? cm`,
              a: a * 100 + b,
              e: "cm",
              h: "1 m = 100 cm",
              l: `${a * 100} cm + ${b} cm = ${a * 100 + b} cm`,
            };
          },
        ])(),
    ],

    zeit: [
      "Zeitspannen",
      "groe",
      () => {
        const a = z(7, 16) * 60 + z(1, 11) * 5;
        const d = z(7, 33) * 5;
        return {
          f: `Ein Film beginnt um ${uhr(a)} und endet um ${uhr(a + d)}. Wie viele Minuten dauert er?`,
          a: d,
          e: "min",
          h: "Rechne zuerst bis zur nächsten vollen Stunde.",
          l: (() => {
            const v = 60 - (a % 60);
            return d > v
              ? `Bis ${uhr(a + v)} sind es ${v} min, danach noch ${d - v} min, zusammen ${d} min.`
              : `Von ${uhr(a)} bis ${uhr(a + d)} sind es ${d} min.`;
          })(),
        };
      },
    ],

    geld: [
      "Sachaufgabe",
      "groe",
      () => {
        const n = z(3, 8);
        const p = z(3, 19) * 5;
        const [d] = aus([["Hefte"], ["Stifte"], ["Brezen"], ["Karten"]]);
        return {
          f: `${n} ${d} kosten zusammen ${eur((n * p) / 100)}. Wie viel Cent kostet eines davon?`.replace(
            "eines",
            d == "Stifte" ? "einer" : d == "Hefte" ? "eines" : "eine",
          ),
          a: p,
          e: "ct",
          h: `Rechne in Cent um und teile durch ${n}.`,
          l: `${n * p} ct : ${n} = ${p} ct`,
        };
      },
    ],

    vorteil: [
      "Geschickt rechnen",
      "nat",
      () => {
        const a = z(11, 39);
        const [p, q] = aus([
          [4, 25],
          [2, 50],
          [5, 20],
        ]);
        return Math.random() < 0.5
          ? {
              f: `Rechne geschickt: ${p} · ${a} · ${q} = ?`,
              a: p * q * a,
              h: `Rechne zuerst ${p} · ${q}.`,
              l: `${p} · ${q} = 100, also 100 · ${a} = ${de(100 * a)}.`,
            }
          : (() => {
              const b = z(13, 67);
              const c = 100 - b;
              return {
                f: `Rechne geschickt: ${b} + ${a} + ${c} = ?`,
                a: 100 + a,
                h: `${b} und ${c} ergeben zusammen 100.`,
                l: `100 + ${a} = ${100 + a}`,
              };
            })();
      },
    ],

    folge: [
      "Zahlenfolgen",
      "nat",
      () => {
        const a = z(2, 30);
        const d = z(3, 14);
        if (Math.random() < 0.3) {
          const b = z(2, 7);
          return {
            f: `Wie geht es weiter? ${b}, ${2 * b}, ${4 * b}, ${8 * b}, ?`,
            a: 16 * b,
            h: "Womit wird immer malgenommen?",
            l: `Es wird immer verdoppelt: ${8 * b} · 2 = ${16 * b}.`,
          };
        }
        return {
          f: `Wie geht es weiter? ${a}, ${a + d}, ${a + 2 * d}, ${a + 3 * d}, ?`,
          a: a + 4 * d,
          h: "Wie groß ist der Abstand zwischen zwei Zahlen?",
          l: `Es kommt immer ${d} dazu: ${a + 3 * d} + ${d} = ${a + 4 * d}.`,
        };
      },
    ],

    /* ---------- Klasse 5 ---------- */
    strich: [
      "Punkt vor Strich",
      "nat",
      () =>
        aus([
          () => {
            const a = z(4, 30);
            const b = z(3, 9);
            const c = z(3, 9);
            return {
              f: `${a} + ${b} · ${c} = ?`,
              a: a + b * c,
              h: "Punkt vor Strich: Rechne zuerst die Malaufgabe.",
              l: `${b} · ${c} = ${b * c}, dann ${a} + ${b * c} = ${a + b * c}.`,
            };
          },
          () => {
            const b = z(3, 9);
            const a = b + z(3, 9);
            const c = z(3, 9);
            return {
              f: `(${a} − ${b}) · ${c} = ?`,
              a: (a - b) * c,
              h: "Zuerst die Klammer.",
              l: `${a} − ${b} = ${a - b}, dann ${a - b} · ${c} = ${(a - b) * c}.`,
            };
          },
          () => {
            const [a, b, c, d] = bis(
              () => [z(5, 9), z(5, 9), z(2, 6), z(2, 6)],
              (a, b, c, d) => a * b > c * d,
            );
            return {
              f: `${a} · ${b} − ${c} · ${d} = ?`,
              a: a * b - c * d,
              h: "Rechne beide Malaufgaben zuerst.",
              l: `${a * b} − ${c * d} = ${a * b - c * d}`,
            };
          },
        ])(),
    ],

    ganzplus: [
      "Ganze Zahlen addieren und subtrahieren",
      "ganz",
      () => {
        const [a, b] = bis(
          () => [z(-20, 20), z(-20, 20)],
          (a, b) => a && b && (a < 0 || b < 0),
        );
        return Math.random() < 0.5
          ? {
              f: `${de(a)} + ${kl(b)} = ?`,
              a: a + b,
              h:
                b < 0
                  ? `Plus eine negative Zahl heißt: ${-b} abziehen.`
                  : "Stell dir ein Thermometer vor und geh nach oben.",
              l: `${de(a)}${vz(b)} = ${de(a + b)}`,
            }
          : {
              f: `${de(a)} − ${kl(b)} = ?`,
              a: a - b,
              h:
                b < 0
                  ? `Minus eine negative Zahl heißt: ${-b} dazuzählen.`
                  : "Stell dir ein Thermometer vor und geh nach unten.",
              l: `${de(a)}${vz(-b)} = ${de(a - b)}`,
            };
      },
    ],

    ganzmal: [
      "Ganze Zahlen multiplizieren und dividieren",
      "ganz",
      () => {
        const [a, b] = bis(
          () => [pm() * z(3, 9), pm() * z(3, 9)],
          (a, b) => a < 0 || b < 0,
        );
        const h = "Gleiche Vorzeichen ergeben plus, verschiedene ergeben minus.";
        return Math.random() < 0.5
          ? {
              f: `${de(a)} · ${kl(b)} = ?`,
              a: a * b,
              h,
              l: `${Math.abs(a)} · ${Math.abs(b)} = ${Math.abs(a * b)}, Vorzeichen ${a * b > 0 ? "plus" : "minus"}: ${de(a * b)}.`,
            }
          : {
              f: `${de(a * b)} : ${kl(b)} = ?`,
              a,
              h,
              l: `${Math.abs(a * b)} : ${Math.abs(b)} = ${Math.abs(a)}, Vorzeichen ${a > 0 ? "plus" : "minus"}: ${de(a)}.`,
            };
      },
    ],

    potenz: [
      "Potenzen und Quadratzahlen",
      "nat",
      () =>
        aus([
          () => {
            const a = z(11, 20);
            return { f: `${a}² = ?`, a: a * a, h: `${a}² heißt ${a} · ${a}.`, l: `${a} · ${a} = ${a * a}` };
          },
          () => {
            const n = z(4, 8);
            return {
              f: `2<sup>${n}</sup> = ?`,
              a: 2 ** n,
              h: `Verdopple ${n}-mal, beginne bei 1.`,
              l: `${Array(n).fill(2).join(" · ")} = ${2 ** n}`,
            };
          },
          () => {
            const [a, n] = aus([
              [3, 3],
              [3, 4],
              [5, 3],
              [4, 3],
              [10, 4],
              [10, 5],
            ]);
            return {
              f: `${a}<sup>${n}</sup> = ?`,
              a: a ** n,
              h: `Schreibe die Zahl ${n}-mal als Malaufgabe.`,
              l: `${Array(n).fill(a).join(" · ")} = ${de(a ** n)}`,
            };
          },
        ])(),
    ],

    prim: [
      "Primzahlen",
      "nat",
      () => {
        const p = aus([17, 19, 23, 29, 31, 37, 41, 43, 47, 53, 59, 61, 67, 71, 73, 79, 83, 89, 97]);
        const N = misch([21, 27, 33, 39, 49, 51, 57, 63, 69, 77, 87, 91, 35, 55, 85]).slice(0, 3);
        return wahl(
          "Welche Zahl ist eine Primzahl?",
          String(p),
          N.map(String),
          "Eine Primzahl hat genau zwei Teiler: 1 und sich selbst. Teste mit 3, 5 und 7.",
          `${p} ist nur durch 1 und ${p} teilbar.`,
        );
      },
    ],

    teiler: [
      "Teiler und Vielfache",
      "nat",
      () => {
        const [m, n] = bis(
          () => [z(2, 7), z(3, 9)],
          (m, n) => m < n && ggt(m, n) == 1,
        );
        const k = z(3, 9);
        if (Math.random() < 0.5) {
          return {
            f: `Größter gemeinsamer Teiler von ${m * k} und ${n * k}?`,
            a: k,
            h: "Schreibe alle Teiler der kleineren Zahl auf und prüfe von oben.",
            l: `${m * k} = ${m} · ${k} und ${n * k} = ${n} · ${k}, also ggT = ${k}.`,
          };
        }
        const k2 = z(1, 3);
        return {
          f: `Kleinstes gemeinsames Vielfaches von ${m * k2} und ${n * k2}?`,
          a: m * n * k2,
          h: `Schreibe die ${n * k2}er-Reihe auf. Welche Zahl ist als erste auch durch ${m * k2} teilbar?`,
          l: `${m * n * k2} = ${m} · ${n * k2} = ${n} · ${m * k2}, eine kleinere gemeinsame Zahl gibt es nicht.`,
        };
      },
    ],

    rechteck: [
      "Rechteck: Umfang und Fläche",
      "umf",
      () => {
        const [a, b] = bis(
          () => [z(4, 15), z(3, 12)],
          (a, b) => a > b,
        );
        return aus([
          () => ({
            f: `Ein Rechteck ist ${a} cm lang und ${b} cm breit. Flächeninhalt?`,
            a: a * b,
            e: "cm²",
            h: "Flächeninhalt = Länge · Breite",
            l: `${a} cm · ${b} cm = ${a * b} cm²`,
          }),
          () => ({
            f: `Ein Rechteck ist ${a} cm lang und ${b} cm breit. Umfang?`,
            a: 2 * (a + b),
            e: "cm",
            h: "Umfang = 2 · Länge + 2 · Breite",
            l: `2 · ${a} cm + 2 · ${b} cm = ${2 * (a + b)} cm`,
          }),
          () => ({
            f: `Ein Rechteck hat den Flächeninhalt ${a * b} cm² und ist ${a} cm lang. Wie breit ist es?`,
            a: b,
            e: "cm",
            h: "Breite = Flächeninhalt : Länge",
            l: `${a * b} cm² : ${a} cm = ${b} cm`,
          }),
        ])();
      },
    ],

    flaeche: [
      "Flächeneinheiten",
      "umf",
      () => {
        const [g, k, f] = aus([
          ["m²", "dm²", 100],
          ["dm²", "cm²", 100],
          ["cm²", "mm²", 100],
          ["ha", "a", 100],
          ["a", "m²", 100],
          ["ha", "m²", 10000],
        ]);
        const a = z(2, 45);
        return Math.random() < 0.5
          ? {
              f: `${a} ${g} = ? ${k}`,
              a: a * f,
              e: k,
              h: `1 ${g} = ${de(f)} ${k}`,
              l: `${a} · ${de(f)} = ${de(a * f)}`,
            }
          : {
              f: `${de(a * f)} ${k} = ? ${g}`,
              a,
              e: g,
              h: `1 ${g} = ${de(f)} ${k}`,
              l: `${de(a * f)} : ${de(f)} = ${a}`,
            };
      },
    ],

    massstab: [
      "Maßstab",
      "groe",
      () => {
        const [m, s] = aus([
          [25000, 250],
          [50000, 500],
          [100000, 1000],
          [20000, 200],
        ]);
        const a = z(3, 12);
        return {
          f: `Auf einer Karte im Maßstab 1 : ${de(m)} ist ein Weg ${a} cm lang. Wie viele Meter sind das in Wirklichkeit?`,
          a: a * s,
          e: "m",
          h: `1 cm auf der Karte sind ${de(m)} cm in Wirklichkeit, also ${de(s)} m.`,
          l: `${a} · ${de(s)} m = ${de(a * s)} m`,
        };
      },
    ],

    winkel: [
      "Winkelarten",
      "geo5",
      () => {
        const [n, w] = aus([
          ["spitzer Winkel", z(12, 88)],
          ["stumpfer Winkel", z(92, 178)],
          ["überstumpfer Winkel", z(182, 350)],
          ["rechter Winkel", 90],
          ["gestreckter Winkel", 180],
        ]);
        return wahl(
          `Wie nennt man einen Winkel von ${w}°?`,
          n,
          [
            "spitzer Winkel",
            "stumpfer Winkel",
            "überstumpfer Winkel",
            "rechter Winkel",
            "gestreckter Winkel",
          ],
          "Ein rechter Winkel hat 90°, ein gestreckter 180°.",
          {
            "spitzer Winkel": "Kleiner als 90° heißt spitz.",
            "stumpfer Winkel": "Zwischen 90° und 180° heißt stumpf.",
            "überstumpfer Winkel": "Zwischen 180° und 360° heißt überstumpf.",
            "rechter Winkel": "Genau 90° ist ein rechter Winkel.",
            "gestreckter Winkel": "Genau 180° ist ein gestreckter Winkel.",
          }[n],
        );
      },
    ],

    klammer: [
      "Rechengesetze",
      "nat",
      () => {
        const a = z(4, 9);
        const n = aus([99, 98, 102, 101]);
        const d = n - 100;
        return {
          f: `Rechne geschickt: ${a} · ${n} = ?`,
          a: a * n,
          h: `Zerlege: ${n} = 100 ${d < 0 ? "− " + -d : "+ " + d}`,
          l: `${a} · 100 ${d < 0 ? "−" : "+"} ${a} · ${Math.abs(d)} = ${a * 100} ${d < 0 ? "−" : "+"} ${a * Math.abs(d)} = ${a * n}`,
        };
      },
    ],

    /* ---------- Klasse 6 ---------- */
    kuerzen: [
      "Brüche kürzen",
      "rat",
      () => {
        const [m, n] = bis(
          () => [z(1, 8), z(2, 9)],
          (m, n) => m < n && ggt(m, n) == 1,
        );
        const k = z(2, 7);
        return {
          f: `Kürze so weit wie möglich: ${B(m * k, n * k)}`,
          a: `!${m}/${n}`,
          h: `Durch welche Zahl kannst du ${m * k} und ${n * k} teilen?`,
          l: `Zähler und Nenner durch ${k} teilen: ${B(m, n)}`,
        };
      },
    ],

    bruchplus: [
      "Brüche addieren und subtrahieren",
      "rat",
      () => {
        const [a, b, c, d] = bis(
          () => [z(1, 5), z(2, 8), z(1, 5), z(2, 8)],
          (a, b, c, d) =>
            a < b &&
            c < d &&
            b != d &&
            ggt(a, b) == 1 &&
            ggt(c, d) == 1 &&
            a * d > c * b &&
            (b * d) / ggt(b, d) <= 24,
        );
        const n = (b * d) / ggt(b, d);
        const p = Math.random() < 0.6;
        const s = (a * n) / b + ((p ? 1 : -1) * c * n) / d;
        const g = ggt(s, n);
        return {
          f: `${B(a, b)} ${p ? "+" : "−"} ${B(c, d)} = ?`,
          a: `${s / g}/${n / g}`,
          h: `Bringe beide Brüche auf den Nenner ${n}.`,
          l: `${B((a * n) / b, n)} ${p ? "+" : "−"} ${B((c * n) / d, n)} = ${B(s, n)}${g > 1 ? ` = ${n / g == 1 ? s / g : B(s / g, n / g)}` : ""}`,
        };
      },
    ],

    bruchmal: [
      "Brüche multiplizieren",
      "rat",
      () => {
        const [a, b, c, d] = bis(
          () => [z(1, 7), z(2, 9), z(1, 7), z(2, 9)],
          (a, b, c, d) => a < b && c < d && ggt(a, b) == 1 && ggt(c, d) == 1 && b * d <= 63,
        );
        const g = ggt(a * c, b * d);
        return {
          f: `${B(a, b)} · ${B(c, d)} = ?`,
          a: `${(a * c) / g}/${(b * d) / g}`,
          h: "Zähler mal Zähler, Nenner mal Nenner. Kürze am besten schon vorher.",
          l: `${B(a * c, b * d)}${g > 1 ? ` = ${B((a * c) / g, (b * d) / g)}` : ""}`,
        };
      },
    ],

    bruchgeteilt: [
      "Brüche dividieren",
      "rat",
      () => {
        const [a, b, c, d] = bis(
          () => [z(1, 7), z(2, 9), z(1, 7), z(2, 9)],
          (a, b, c, d) =>
            a < b &&
            c < d &&
            ggt(a, b) == 1 &&
            ggt(c, d) == 1 &&
            a * d <= 54 &&
            b * c <= 54 &&
            a * d != b * c,
        );
        const g = ggt(a * d, b * c);
        return {
          f: `${B(a, b)} : ${B(c, d)} = ?`,
          a: `${(a * d) / g}/${(b * c) / g}`,
          h: `Multipliziere mit dem Kehrbruch: ${B(d, c)}`,
          l: `${B(a, b)} · ${B(d, c)} = ${B(a * d, b * c)}${g > 1 ? ` = ${(b * c) / g == 1 ? (a * d) / g : B((a * d) / g, (b * c) / g)}` : ""}`,
        };
      },
    ],

    bruchdez: [
      "Bruch und Dezimalzahl",
      "rat",
      () => {
        const [a, b] = aus([
          [1, 2],
          [1, 4],
          [3, 4],
          [1, 5],
          [2, 5],
          [3, 5],
          [4, 5],
          [1, 8],
          [3, 8],
          [5, 8],
          [7, 8],
          [3, 10],
          [7, 20],
          [9, 20],
          [3, 25],
          [8, 25],
          [9, 50],
          [11, 50],
        ]);
        return {
          f: `Schreibe ${B(a, b)} als Dezimalzahl.`,
          a: a / b,
          h: `Erweitere auf Zehntel, Hundertstel oder Tausendstel. Oder rechne ${a} : ${b}.`,
          l: `${B(a, b)} = ${b == 8 ? B(a * 125, 1000) : b == 2 || b == 5 || b == 10 ? B((a * 10) / b, 10) : B((a * 100) / b, 100)} = ${de(a / b)}`,
        };
      },
    ],

    dezplus: [
      "Dezimalzahlen addieren und subtrahieren",
      "rat",
      () => {
        const [a, b] = bis(
          () => [z(120, 980) / 100, z(5, 95) / 10],
          (a, b) => a > b && (a * 100) % 10,
        );
        const p = Math.random() < 0.5;
        return {
          f: `${de(a)} ${p ? "+" : "−"} ${de(b)} = ?`,
          a: Math.round((p ? a + b : a - b) * 100) / 100,
          h: "Schreibe die Zahlen so untereinander, dass Komma unter Komma steht.",
          l: `${de(a)} ${p ? "+" : "−"} ${de(b)} = ${de(p ? a + b : a - b)}`,
        };
      },
    ],

    dezmal: [
      "Dezimalzahlen multiplizieren",
      "rat",
      () => {
        const a = z(2, 9);
        const b = z(2, 9);
        const [p, q] = aus([
          [1, 1],
          [1, 0],
          [2, 1],
          [0, 2],
        ]);
        return {
          f: `${de(a / 10 ** p)} · ${de(b / 10 ** q)} = ?`,
          a: Math.round(a * b) / 10 ** (p + q),
          h: `Rechne erst ohne Komma: ${a} · ${b}. Zähle dann die Stellen hinter dem Komma.`,
          l: `${a} · ${b} = ${a * b}, ${p + q == 1 ? "eine Stelle" : p + q + " Stellen"} hinter dem Komma: ${de((a * b) / 10 ** (p + q))}`,
        };
      },
    ],

    dezgeteilt: [
      "Durch Dezimalzahlen teilen",
      "rat",
      () => {
        const a = z(3, 9);
        const b = z(3, 12);
        const [p] = aus([[1], [2]]);
        return {
          f: `${de((a * b) / 10 ** p)} : ${de(a / 10 ** p)} = ?`,
          a: b,
          h: `Verschiebe bei beiden Zahlen das Komma um ${p == 1 ? "eine Stelle" : "zwei Stellen"} nach rechts.`,
          l: `${a * b} : ${a} = ${b}`,
        };
      },
    ],

    anteil: [
      "Bruchteile von Größen",
      "rat",
      () => {
        const [m, n] = bis(
          () => [z(2, 7), z(3, 8)],
          (m, n) => m < n && ggt(m, n) == 1,
        );
        const k = z(3, 12);
        const [e, t] = aus([
          ["€", "€"],
          ["kg", "kg"],
          ["m", "m"],
          ["Schülern", "Schüler"],
        ]);
        return {
          f: `Wie viel sind ${B(m, n)} von ${n * k} ${e}?`,
          a: m * k,
          e: t,
          h: `Rechne : ${n} und dann · ${m}.`,
          l: `${n * k} : ${n} = ${k}, dann ${k} · ${m} = ${m * k}`,
        };
      },
    ],

    gl1: [
      "Einfache Gleichungen",
      "ter6",
      () => {
        const a = z(3, 9);
        const x = z(3, 12);
        const b = z(4, 30);
        return aus([
          () => ({
            f: `${a}x + ${b} = ${a * x + b}. Welche Zahl ist x?`,
            a: x,
            h: `Ziehe zuerst auf beiden Seiten ${b} ab.`,
            l: `${a}x = ${a * x}, also x = ${x}.`,
          }),
          () => ({
            f: `${a}x − ${b} = ${de(a * x - b)}. Welche Zahl ist x?`,
            a: x,
            h: `Addiere zuerst auf beiden Seiten ${b}.`,
            l: `${a}x = ${a * x}, also x = ${x}.`,
          }),
          () => ({
            f: `x : ${a} = ${x}. Welche Zahl ist x?`,
            a: a * x,
            h: `Multipliziere beide Seiten mit ${a}.`,
            l: `x = ${x} · ${a} = ${a * x}`,
          }),
        ])();
      },
    ],

    dreisatz: [
      "Dreisatz",
      "pro6",
      () => {
        const [a, b] = bis(
          () => [z(2, 8), z(3, 12)],
          (a, b) => a != b && b % a,
        );
        const p = z(3, 19) * 10;
        const [w] = aus([["kg Äpfel"], ["Liter Saft"], ["m Stoff"], ["kg Kirschen"]]);
        return {
          f: `${a} ${w} kosten ${eur((a * p) / 100)}. Wie viel Euro kosten ${b} ${w.split(" ")[0]}?`,
          a: (b * p) / 100,
          e: "€",
          h: `Rechne zuerst aus, was 1 ${w.split(" ")[0]} kostet.`,
          l: `1 ${w.split(" ")[0]} kostet ${eur(p / 100)}, also ${b} · ${eur(p / 100)} = ${eur((b * p) / 100)}.`,
        };
      },
    ],

    anti: [
      "Umgekehrter Dreisatz",
      "pro7",
      () => {
        const [n, h, m] = bis(
          () => [z(2, 8), z(3, 12), z(2, 12)],
          (n, h, m) => m != n && (n * h) % m == 0 && (n * h) / m > 1,
        );
        return {
          f: `${n} gleich starke Pumpen leeren ein Becken in ${h} Stunden. Wie viele Stunden brauchen ${m} Pumpen?`,
          a: (n * h) / m,
          e: "h",
          h: "Mehr Pumpen brauchen weniger Zeit. Wie lange bräuchte eine Pumpe allein?",
          l: `Eine Pumpe braucht ${n} · ${h} = ${n * h} Stunden, ${m} Pumpen brauchen ${n * h} : ${m} = ${(n * h) / m} Stunden.`,
        };
      },
    ],

    dreieckf: [
      "Flächeninhalt von Dreieck und Parallelogramm",
      "fla6",
      () => {
        const [g, h] = bis(
          () => [z(4, 16), z(3, 12)],
          (g, h) => (g * h) % 2 == 0,
        );
        return Math.random() < 0.65
          ? {
              f: `Ein Dreieck hat die Grundlinie ${g} cm und die Höhe ${h} cm. Flächeninhalt?`,
              a: (g * h) / 2,
              e: "cm²",
              h: "A = ½ · g · h",
              l: `½ · ${g} · ${h} = ${(g * h) / 2}`,
            }
          : {
              f: `Ein Parallelogramm hat die Grundlinie ${g} cm und die Höhe ${h} cm. Flächeninhalt?`,
              a: g * h,
              e: "cm²",
              h: "A = g · h",
              l: `${g} · ${h} = ${g * h}`,
            };
      },
    ],

    quader: [
      "Quader",
      "raum6",
      () => {
        const a = z(3, 9);
        const b = z(2, 6);
        const c = aus([2, 4, 5, 10]);
        return Math.random() < 0.7
          ? {
              f: `Ein Quader ist ${a} cm lang, ${b} cm breit und ${c} cm hoch. Volumen?`,
              a: a * b * c,
              e: "cm³",
              h: "V = Länge · Breite · Höhe",
              l: `${a} · ${b} · ${c} = ${a * b * c}`,
            }
          : {
              f: `Ein Würfel hat die Kantenlänge ${b} cm. Wie groß ist seine Oberfläche?`,
              a: 6 * b * b,
              e: "cm²",
              h: "Ein Würfel hat 6 gleiche Quadrate.",
              l: `6 · ${b} · ${b} = ${6 * b * b}`,
            };
      },
    ],

    volein: [
      "Volumeneinheiten",
      "raum6",
      () => {
        const [g, k, f] = aus([
          ["l", "ml", 1000],
          ["m³", "l", 1000],
          ["dm³", "cm³", 1000],
          ["l", "cm³", 1000],
          ["m³", "dm³", 1000],
        ]);
        const a = aus([z(2, 20), z(11, 69) / 10]);
        return Math.random() < 0.55
          ? {
              f: `${de(a)} ${g} = ? ${k}`,
              a: Math.round(a * f),
              e: k,
              h: `1 ${g} = 1000 ${k}`,
              l: `${de(a)} · 1000 = ${de(a * f)}`,
            }
          : {
              f: `${de(Math.round(a * f))} ${k} = ? ${g}`,
              a,
              e: g,
              h: `1 ${g} = 1000 ${k}`,
              l: `${de(a * f)} : 1000 = ${de(a)}`,
            };
      },
    ],

    prozent1: [
      "Prozent im Kopf",
      "rat",
      () => {
        const [p, n, t] = aus([
          [10, 10, "durch 10 teilen"],
          [20, 5, "durch 5 teilen"],
          [25, 4, "durch 4 teilen"],
          [50, 2, "halbieren"],
          [5, 20, "10 % ausrechnen und halbieren"],
          [1, 100, "durch 100 teilen"],
        ]);
        const k = p == 1 ? z(2, 9) : z(3, 16);
        return {
          f: `Wie viel ${p == 1 ? "ist" : "sind"} ${p} % von ${n * k} €?`,
          a: k,
          e: "€",
          h: `${p} % heißt: ${t}.`,
          l: `${n * k} € : ${n} = ${k} €`,
        };
      },
    ],

    mittel: [
      "Durchschnitt",
      "dat7",
      () => {
        const n = z(3, 5);
        const m = z(4, 15);
        const L = bis(
          () => {
            const L = Array.from({ length: n - 1 }, () => m + z(-4, 4));
            return [[...L, n * m - L.reduce((a, b) => a + b, 0)]];
          },
          L => L.every(x => x > 0 && x < 25) && new Set(L).size > 1,
        )[0];
        return {
          f: `Berechne den Mittelwert von ${L.slice(0, -1).join(", ")} und ${L.at(-1)}.`,
          a: m,
          h: `Zähle alle Werte zusammen und teile durch ihre Anzahl.`,
          l: `${L.join(" + ")} = ${n * m} und ${n * m} : ${n} = ${m}`,
        };
      },
    ],

    rational: [
      "Rationale Zahlen",
      "rat",
      () => {
        const [a, b] = bis(
          () => [(pm() * z(2, 49)) / 10, (pm() * z(2, 49)) / 10],
          (a, b) => (a < 0 || b < 0) && Math.abs(a + b) > 0.05,
        );
        return {
          f: `${de(a)} + ${kl(b)} = ?`,
          a: Math.round((a + b) * 10) / 10,
          h: b < 0 ? "Plus eine negative Zahl heißt: abziehen." : "Geh auf der Zahlengeraden nach rechts.",
          l: `${de(a)}${vz(b)} = ${de(a + b)}`,
        };
      },
    ],

    /* ---------- Klasse 7 ---------- */
    potgesetz: [
      "Potenzgesetze",
      "pot7",
      () => {
        const [a, b] = bis(
          () => [z(3, 9), z(2, 6)],
          (a, b) => a > b,
        );
        const x = aus(["x", "a", "5", "2"]);
        return aus([
          () => ({
            f: `${x}<sup>${a}</sup> · ${x}<sup>${b}</sup> = ${x}<sup>?</sup>`,
            a: a + b,
            h: "Gleiche Basis: Beim Multiplizieren werden die Exponenten addiert.",
            l: `${a} + ${b} = ${a + b}`,
          }),
          () => ({
            f: `${x}<sup>${a}</sup> : ${x}<sup>${b}</sup> = ${x}<sup>?</sup>`,
            a: a - b,
            h: "Gleiche Basis: Beim Dividieren werden die Exponenten subtrahiert.",
            l: `${a} − ${b} = ${a - b}`,
          }),
          () => ({
            f: `(${x}<sup>${a}</sup>)<sup>${b}</sup> = ${x}<sup>?</sup>`,
            a: a * b,
            h: "Potenz einer Potenz: Die Exponenten werden multipliziert.",
            l: `${a} · ${b} = ${a * b}`,
          }),
        ])();
      },
    ],

    zehnerpot: [
      "Zehnerpotenzen",
      "pot7",
      () => {
        const m = z(11, 99);
        const n = z(2, 5);
        if (m % 10 && Math.random() < 0.5) {
          return {
            f: `Schreibe ohne Zehnerpotenz: ${de(m / 10)} · 10<sup>${n}</sup>`,
            a: m * 10 ** (n - 1),
            h: `Verschiebe das Komma um ${n} Stellen nach rechts.`,
            l: `${de(m / 10)} · ${de(10 ** n)} = ${de(m * 10 ** (n - 1))}`,
          };
        }
        const k = z(2, 4);
        const x = z(2, 9);
        return {
          f: `${de(x / 10 ** k)} = ${x} · 10<sup>?</sup>`,
          a: -k,
          h: `Um wie viele Stellen musst du das Komma nach rechts verschieben? Der Exponent ist negativ.`,
          l: `${de(x / 10 ** k)} = ${x} : ${de(10 ** k)} = ${x} · 10<sup>−${k}</sup>`,
        };
      },
    ],

    winkelsumme: [
      "Winkel im Dreieck",
      "ver7",
      () => {
        const a = z(28, 95);
        const b = z(20, 75);
        return {
          f: `In einem Dreieck sind α = ${a}° und β = ${b}°. Wie groß ist γ?`,
          a: 180 - a - b,
          e: "°",
          h: "Die drei Winkel ergeben zusammen 180°.",
          l: `180° − ${a}° − ${b}° = ${180 - a - b}°`,
        };
      },
    ],

    gleichschenk: [
      "Gleichschenkliges Dreieck",
      "dre7",
      () => {
        const b = z(25, 80);
        return Math.random() < 0.5
          ? {
              f: `In einem gleichschenkligen Dreieck ist jeder Basiswinkel ${b}° groß. Wie groß ist der Winkel an der Spitze?`,
              a: 180 - 2 * b,
              e: "°",
              h: "Es gibt zwei gleich große Basiswinkel.",
              l: `180° − 2 · ${b}° = ${180 - 2 * b}°`,
            }
          : {
              f: `In einem gleichschenkligen Dreieck ist der Winkel an der Spitze ${180 - 2 * b}° groß. Wie groß ist ein Basiswinkel?`,
              a: b,
              e: "°",
              h: "Die Basiswinkel sind gleich groß. Was bleibt für beide zusammen übrig?",
              l: `(180° − ${180 - 2 * b}°) : 2 = ${b}°`,
            };
      },
    ],

    nebenwinkel: [
      "Winkel an Geraden",
      "ver7",
      () => {
        const a = z(23, 157);
        if (a == 90) return AUFGABEN.nebenwinkel[2]();
        const [n, w, h] = aus([
          ["Nebenwinkel", 180 - a, "Nebenwinkel ergeben zusammen 180°."],
          ["Scheitelwinkel", a, "Scheitelwinkel liegen sich gegenüber und sind gleich groß."],
          ["Stufenwinkel an parallelen Geraden", a, "Stufenwinkel an parallelen Geraden sind gleich groß."],
        ]);
        return {
          f: `Ein Winkel ist ${a}° groß. Wie groß ist sein ${n}?`,
          a: w,
          e: "°",
          h,
          l: n == "Nebenwinkel" ? `180° − ${a}° = ${w}°` : `${h.replace(/\.$/, "")}: ${w}°`,
        };
      },
    ],

    termzus: [
      "Terme zusammenfassen",
      "ter7",
      () => {
        const [a, b, c, d] = bis(
          () => [z(2, 9), pm() * z(2, 9), pm() * z(1, 8), pm() * z(1, 9)],
          (a, b, c, d) => a + c != 0 && b + d != 0,
        );
        return {
          f: `Fasse zusammen: ${lin(a, b)}${c < 0 ? " − " : " + "}${mx(Math.abs(c))}${vz(d)}`,
          a: `term:${lin(a + c, b + d)}`,
          h: "Fasse zuerst alles mit x zusammen, dann die Zahlen.",
          l: lin(a + c, b + d),
        };
      },
    ],

    klammeraus: [
      "Klammern auflösen",
      "ter7",
      () => {
        const [a, b, c] = [pm() * z(2, 7), z(2, 6), pm() * z(1, 9)];
        return {
          f: `Löse die Klammer auf: ${de(a)}(${lin(b, c)})`,
          a: `term:${lin(a * b, a * c)}`,
          h: "Jedes Glied in der Klammer wird mit der Zahl davor multipliziert.",
          l: `${de(a)} · ${mx(b)} und ${de(a)} · ${kl(c)}: ${lin(a * b, a * c)}`,
        };
      },
    ],

    gl2: [
      "Gleichungen lösen",
      "ter7",
      () => {
        const [a, b, c, x] = bis(
          () => [z(3, 9), pm() * z(1, 12), z(1, 7), pm() * z(1, 9)],
          (a, b, c, x) => a > c,
        );
        const d = (a - c) * x + b;
        return d
          ? {
              f: `${lin(a, b)} = ${lin(c, d)}. Löse nach x auf.`,
              a: x,
              h: `Bringe zuerst alle x auf eine Seite: − ${mx(c)}`,
              l: `${a - c == 1 ? "x" : a - c + "x"} = ${de(d - b)}, also x = ${de(x)}.`,
            }
          : AUFGABEN.gl2[2]();
      },
    ],

    pw: [
      "Prozentwert",
      "pro7",
      () => {
        const p = aus([5, 15, 30, 40, 60, 70, 75, 80, 35, 12]);
        const g = aus([20, 40, 60, 80, 120, 200, 300, 400]);
        return {
          f: `Wie viel sind ${p} % von ${g} €?`,
          a: (p * g) / 100,
          e: "€",
          h: `1 % von ${g} € sind ${eu(g / 100)}.`,
          l: `${g} € · ${de(p / 100)} = ${eu((p * g) / 100)}`,
        };
      },
    ],

    ps: [
      "Prozentsatz",
      "pro7",
      () => {
        const [g, p] = bis(
          () => [aus([20, 25, 30, 40, 50, 60, 80, 200, 300]), z(1, 19) * 5],
          (g, p) => (g * p) % 100 == 0,
        );
        return {
          f: `Von ${g} Kindern kommen ${(g * p) / 100} mit dem Rad. Wie viel Prozent sind das?`,
          a: p,
          e: "%",
          h: `Rechne ${(g * p) / 100} : ${g} und dann · 100.`,
          l: `${(g * p) / 100} : ${g} = ${de(p / 100)} = ${p} %`,
        };
      },
    ],

    gw: [
      "Grundwert",
      "pro7",
      () => {
        const p = aus([5, 10, 20, 25, 30, 40, 60, 75]);
        const g = aus([40, 60, 80, 120, 160, 200, 240, 300]);
        const w = (p * g) / 100;
        return {
          f: `${p} % sind ${eu(w)}. Wie viel sind 100 %?`,
          a: g,
          e: "€",
          h:
            p == 30 || p == 40 || p == 60 || p == 75
              ? `Rechne zuerst aus, wie viel ${p == 75 ? 25 : 10} % sind.`
              : `Wie oft passen ${p} % in 100 %?`,
          l:
            p == 30 || p == 40 || p == 60 || p == 75
              ? `${p == 75 ? 25 : 10} % sind ${eu(w)} : ${p / (p == 75 ? 25 : 10)} = ${eu(w / (p / (p == 75 ? 25 : 10)))}, mal ${p == 75 ? 4 : 10} ergibt ${g} €.`
              : `${eu(w)} · ${100 / p} = ${g} €`,
        };
      },
    ],

    rabatt: [
      "Rabatt und Aufschlag",
      "pro7",
      () => {
        const p = aus([10, 20, 25, 30, 40, 50]);
        const g = aus([20, 40, 60, 80, 120, 160]);
        const [t] = aus([["Eine Jacke"], ["Ein Paar Schuhe"], ["Ein Spiel"], ["Ein Rucksack"]]);
        return Math.random() < 0.7
          ? {
              f: `${t} kostet ${g} €. Der Preis wird um ${p} % gesenkt. Neuer Preis?`,
              a: (g * (100 - p)) / 100,
              e: "€",
              h: `Es bleiben ${100 - p} % vom alten Preis.`,
              l: `${g} € · ${de((100 - p) / 100)} = ${eu((g * (100 - p)) / 100)}`,
            }
          : {
              f: `${t} kostet ${g} €. Der Preis steigt um ${p} %. Neuer Preis?`,
              a: (g * (100 + p)) / 100,
              e: "€",
              h: `Der neue Preis sind ${100 + p} % vom alten.`,
              l: `${g} € · ${de((100 + p) / 100)} = ${eu((g * (100 + p)) / 100)}`,
            };
      },
    ],

    zins: [
      "Zinsen",
      "pro7",
      () => {
        const k = z(2, 20) * 100;
        const p = z(1, 5);
        const m = aus([12, 12, 6, 3]);
        return {
          f: `${de(k)} € werden mit ${p} % im Jahr verzinst. Wie viel Euro Zinsen gibt es ${m == 12 ? "nach einem Jahr" : `für ${m} Monate`}?`,
          a: (((k * p) / 100) * m) / 12,
          e: "€",
          h:
            m == 12
              ? `1 % von ${de(k)} € sind ${de(k / 100)} €.`
              : `Rechne zuerst die Zinsen für ein Jahr aus. ${m} Monate sind ${m == 6 ? "die Hälfte" : "ein Viertel"} davon.`,
          l: `${de(k)} € · ${de(p / 100)} = ${de((k * p) / 100)} €${m == 12 ? "" : `, geteilt durch ${12 / m}: ${eu((((k * p) / 100) * m) / 12)}`}`,
        };
      },
    ],

    /* ---------- Klasse 8 ---------- */
    binom: [
      "Binomische Formeln",
      "ter8",
      () => {
        const a = z(2, 9);
        const k = z(0, 2);
        return k < 2
          ? {
              f: `Löse auf: (x ${k ? "−" : "+"} ${a})²`,
              a: `term:x² ${k ? "−" : "+"} ${2 * a}x + ${a * a}`,
              h: `(a ${k ? "−" : "+"} b)² = a² ${k ? "−" : "+"} 2ab + b²`,
              l: `x² ${k ? "−" : "+"} 2 · x · ${a} + ${a}² = x² ${k ? "−" : "+"} ${2 * a}x + ${a * a}`,
            }
          : {
              f: `Löse auf: (x + ${a})(x − ${a})`,
              a: `term:x² − ${a * a}`,
              h: "(a + b)(a − b) = a² − b²",
              l: `x² − ${a}² = x² − ${a * a}`,
            };
      },
    ],

    binomrueck: [
      "Binomische Formeln rückwärts",
      "ter8",
      () => {
        const a = z(2, 12);
        const m = Math.random() < 0.5;
        return {
          f: `x² ${m ? "−" : "+"} ${2 * a}x + ${a * a} = (x ${m ? "−" : "+"} ?)²`,
          a,
          h: `Welche Zahl ergibt quadriert ${a * a}? Prüfe mit dem mittleren Glied.`,
          l: `${a}² = ${a * a} und 2 · ${a} = ${2 * a}, also ${a}.`,
        };
      },
    ],

    steigung: [
      "Steigung einer Geraden",
      "fun8",
      () => {
        const m = pm() * z(1, 4);
        const x = z(-3, 3);
        const y = z(-5, 5);
        const d = z(1, 4);
        return {
          f: `Eine Gerade geht durch P(${de(x)} | ${de(y)}) und Q(${de(x + d)} | ${de(y + m * d)}). Wie groß ist die Steigung?`,
          a: m,
          h: "m = Unterschied der y-Werte : Unterschied der x-Werte",
          l: `(${de(y + m * d)} − ${kl(y)}) : (${de(x + d)} − ${kl(x)}) = ${de(m * d)} : ${d} = ${de(m)}`,
        };
      },
    ],

    fwert: [
      "Funktionswerte",
      "fun8",
      () => {
        const m = pm() * z(2, 6);
        const t = pm() * z(1, 9);
        const x = pm() * z(2, 6);
        return {
          f: `y = ${lin(m, t)}. Welchen Wert hat y für x = ${de(x)}?`,
          a: m * x + t,
          h: `Setze ${de(x)} für x ein.`,
          l: `${de(m)} · ${kl(x)}${vz(t)} = ${de(m * x)}${vz(t)} = ${de(m * x + t)}`,
        };
      },
    ],

    nullst: [
      "Nullstelle einer Geraden",
      "fun8",
      () => {
        const m = pm() * z(2, 6);
        const x = pm() * z(1, 7);
        return {
          f: `Wo schneidet die Gerade y = ${lin(m, -m * x)} die x-Achse? x = ?`,
          a: x,
          h: "Auf der x-Achse ist y = 0.",
          l: `0 = ${lin(m, -m * x)}, also ${mx(m)} = ${de(m * x)} und x = ${de(x)}.`,
        };
      },
    ],

    trapez: [
      "Trapez",
      "fla6",
      () => {
        const [a, c, h] = bis(
          () => [z(6, 16), z(2, 10), z(3, 10)],
          (a, c, h) => a > c && ((a + c) * h) % 2 == 0,
        );
        return {
          f: `Ein Trapez hat die parallelen Seiten a = ${a} cm und c = ${c} cm und die Höhe ${h} cm. Flächeninhalt?`,
          a: ((a + c) * h) / 2,
          e: "cm²",
          h: "A = ½ · (a + c) · h",
          l: `½ · (${a} + ${c}) · ${h} = ${((a + c) * h) / 2}`,
        };
      },
    ],

    drachen: [
      "Drachenviereck und Raute",
      "fla6",
      () => {
        const [e, f] = bis(
          () => [z(4, 16), z(3, 12)],
          (e, f) => (e * f) % 2 == 0,
        );
        return {
          f: `Ein${aus(["e Raute", " Drachenviereck"])} hat die Diagonalen ${e} cm und ${f} cm. Flächeninhalt?`,
          a: (e * f) / 2,
          e: "cm²",
          h: "A = ½ · e · f",
          l: `½ · ${e} · ${f} = ${(e * f) / 2}`,
        };
      },
    ],

    bruchgl: [
      "Bruchgleichungen",
      "bru8",
      () => {
        const [b, x, k] = bis(
          () => [z(2, 9), pm() * z(1, 9), pm() * z(1, 6)],
          (b, x, k) => x + k != 0 && x != 0,
        );
        return Math.random() < 0.5
          ? {
              f: `Löse die Gleichung: ${B(de(b * x), "x")} = ${b}`,
              a: x,
              h: "Multipliziere beide Seiten mit x.",
              l: `${de(b * x)} = ${b}x, also x = ${de(x)}.`,
            }
          : {
              f: `Löse die Gleichung: ${B(de(b * (x + k)), lin(1, k))} = ${b}`,
              a: x,
              h: `Multipliziere beide Seiten mit (${lin(1, k)}).`,
              l: `${de(b * (x + k))} = ${b}(${lin(1, k)}), also ${de(x + k)} = ${lin(1, k)} und x = ${de(x)}.`,
            };
      },
    ],

    laplace: [
      "Wahrscheinlichkeit",
      "dat9",
      () =>
        aus([
          () => {
            const r = z(2, 7);
            const b = z(2, 8);
            const n = r + b;
            const g = ggt(r, n);
            return {
              f: `In einer Urne liegen ${r} rote und ${b} blaue Kugeln. Wie groß ist die Wahrscheinlichkeit, eine rote zu ziehen?`,
              a: `${r / g}/${n / g}`,
              h: "Günstige durch mögliche Fälle. Wie viele Kugeln sind es insgesamt?",
              l: `${B(r, n)}${g > 1 ? ` = ${B(r / g, n / g)}` : ""}`,
            };
          },
          () => {
            const [t, k] = aus([
              ["eine gerade Zahl", 3],
              ["eine 6", 1],
              ["mindestens eine 5", 2],
              ["eine Zahl kleiner als 5", 4],
              ["eine Primzahl", 3],
            ]);
            const g = ggt(k, 6);
            return {
              f: `Du würfelst einmal. Wie groß ist die Wahrscheinlichkeit für ${t}?`,
              a: `${k / g}/${6 / g}`,
              h:
                t == "eine Primzahl"
                  ? "Primzahlen auf dem Würfel sind 2, 3 und 5."
                  : "Zähle die passenden Zahlen auf dem Würfel.",
              l: `${k} von 6: ${B(k, 6)}${g > 1 ? ` = ${B(k / g, 6 / g)}` : ""}`,
            };
          },
        ])(),
    ],

    prisma: [
      "Prisma",
      "rau9",
      () => {
        const g = z(8, 40);
        const h = z(3, 12);
        return Math.random() < 0.6
          ? {
              f: `Ein Prisma hat die Grundfläche ${g} cm² und die Höhe ${h} cm. Volumen?`,
              a: g * h,
              e: "cm³",
              h: "V = G · h",
              l: `${g} · ${h} = ${g * h}`,
            }
          : {
              f: `Ein Prisma hat das Volumen ${g * h} cm³ und die Höhe ${h} cm. Wie groß ist die Grundfläche?`,
              a: g,
              e: "cm²",
              h: "G = V : h",
              l: `${g * h} : ${h} = ${g}`,
            };
      },
    ],

    viereck: [
      "Vierecke",
      "vie8",
      () => {
        const [f, r, x, l] = aus([
          [
            "Welches Viereck hat vier gleich lange Seiten, aber nicht immer rechte Winkel?",
            "Raute",
            ["Rechteck", "Drachenviereck", "Trapez"],
            "Bei der Raute sind alle Seiten gleich lang. Ein Quadrat hat zusätzlich rechte Winkel.",
          ],
          [
            "Welches Viereck hat immer genau zwei Paare paralleler Seiten, aber nicht immer rechte Winkel?",
            "Parallelogramm",
            ["Rechteck", "Drachenviereck", "gleichschenkliges Trapez"],
            "Beim Parallelogramm sind gegenüberliegende Seiten parallel.",
          ],
          [
            "Bei welchem Viereck stehen die Diagonalen immer senkrecht aufeinander?",
            "Drachenviereck",
            ["Rechteck", "Parallelogramm", "gleichschenkliges Trapez"],
            "Beim Drachenviereck ist eine Diagonale Symmetrieachse, deshalb stehen beide senkrecht aufeinander.",
          ],
          [
            "Bei welchem Viereck sind die Diagonalen immer gleich lang?",
            "Rechteck",
            ["Raute", "Parallelogramm", "Drachenviereck"],
            "Im Rechteck sind beide Diagonalen gleich lang und halbieren sich.",
          ],
        ]);
        return wahl(f, r, x, "Mach dir von jedem Viereck eine kleine Skizze.", l);
      },
    ],

    viereckw: [
      "Winkel im Viereck",
      "vie8",
      () => {
        const [a, b, c] = bis(
          () => [z(60, 130), z(50, 120), z(50, 120)],
          (a, b, c) => 360 - a - b - c > 30 && 360 - a - b - c < 170,
        );
        return {
          f: `Drei Winkel eines Vierecks sind ${a}°, ${b}° und ${c}° groß. Wie groß ist der vierte?`,
          a: 360 - a - b - c,
          e: "°",
          h: "Die vier Winkel ergeben zusammen 360°.",
          l: `360° − ${a}° − ${b}° − ${c}° = ${360 - a - b - c}°`,
        };
      },
    ],

    /* ---------- Klasse 9 ---------- */
    wurzel: [
      "Wurzeln",
      "ree9",
      () => {
        const a = z(11, 20);
        const k = aus([1, 1, 10]);
        return Math.random() < 0.7
          ? {
              f: `√${de((a * a) / k / k)} = ?`,
              a: a / k,
              h:
                k > 1
                  ? `Rechne zuerst √${a * a} und denk dann an das Komma.`
                  : "Welche Zahl ergibt mit sich selbst multipliziert diesen Wert?",
              l: `${de(a / k)}² = ${de((a * a) / k / k)}`,
            }
          : (() => {
              const p = z(2, 5);
              const q = z(2, 5);
              return {
                f: `√${p * p * q} · √${q} = ?`,
                a: p * q,
                h: "Schreibe beides unter eine Wurzel.",
                l: `√(${p * p * q} · ${q}) = √${p * p * q * q} = ${p * q}`,
              };
            })();
      },
    ],

    teilwurzel: [
      "Teilweise radizieren",
      "ree9",
      () => {
        const a = z(2, 9);
        const b = aus([2, 3, 5, 6, 7]);
        return {
          f: `√${a * a * b} = ? · √${b}. Welche Zahl fehlt?`,
          a,
          h: `Zerlege ${a * a * b} in eine Quadratzahl mal ${b}.`,
          l: `√${a * a * b} = √(${a * a} · ${b}) = ${a}√${b}`,
        };
      },
    ],

    pyth: [
      "Satz des Pythagoras",
      "rec9",
      () => {
        const [a, b, c] = aus([
          [3, 4, 5],
          [5, 12, 13],
          [8, 15, 17],
          [6, 8, 10],
          [9, 12, 15],
          [7, 24, 25],
          [12, 16, 20],
          [10, 24, 26],
        ]);
        return Math.random() < 0.5
          ? {
              f: `Ein rechtwinkliges Dreieck hat die Katheten ${a} cm und ${b} cm. Wie lang ist die Hypotenuse?`,
              a: c,
              e: "cm",
              h: "c² = a² + b²",
              l: `√(${a * a} + ${b * b}) = √${c * c} = ${c}`,
            }
          : {
              f: `Ein rechtwinkliges Dreieck hat die Hypotenuse ${c} cm und eine Kathete von ${a} cm. Wie lang ist die andere Kathete?`,
              a: b,
              e: "cm",
              h: "Kathete² = Hypotenuse² − andere Kathete²",
              l: `√(${c * c} − ${a * a}) = √${b * b} = ${b}`,
            };
      },
    ],

    kreis: [
      "Kreis",
      "kre9",
      () => {
        const r = z(3, 12);
        return aus([
          () => ({
            f: `Ein Kreis hat den Radius ${r} cm. Sein Umfang ist ? · π cm.`,
            a: 2 * r,
            e: "· π cm",
            h: "u = 2 · r · π",
            l: `2 · ${r} · π = ${2 * r}π`,
          }),
          () => ({
            f: `Ein Kreis hat den Radius ${r} cm. Sein Flächeninhalt ist ? · π cm².`,
            a: r * r,
            e: "· π cm²",
            h: "A = r² · π",
            l: `${r}² · π = ${r * r}π`,
          }),
          () => ({
            f: `Ein Kreis hat den Durchmesser ${2 * r} cm. Sein Flächeninhalt ist ? · π cm².`,
            a: r * r,
            e: "· π cm²",
            h: "Halbiere zuerst den Durchmesser. Dann A = r² · π.",
            l: `r = ${r} cm, A = ${r}² · π = ${r * r}π`,
          }),
        ])();
      },
    ],

    sektor: [
      "Kreissektor",
      "kre9",
      () => {
        const [w, n] = aus([
          [90, 4],
          [60, 6],
          [120, 3],
          [45, 8],
          [30, 12],
          [180, 2],
        ]);
        const r = aus([6, 12, 24]);
        const A = (r * r) / n;
        return Math.random() < 0.6
          ? {
              f: `Ein Kreissektor hat den Radius ${r} cm und den Winkel ${w}°. Sein Flächeninhalt ist ? · π cm².`,
              a: A,
              e: "· π cm²",
              h: `${w}° sind ${B(1, n)} vom ganzen Kreis.`,
              l: `${r * r}π : ${n} = ${de(A)}π`,
            }
          : {
              f: `Ein Kreisbogen hat den Radius ${r} cm und den Winkel ${w}°. Er ist ? · π cm lang.`,
              a: (2 * r) / n,
              e: "· π cm",
              h: `${w}° sind ${B(1, n)} vom ganzen Umfang.`,
              l: `${2 * r}π : ${n} = ${de((2 * r) / n)}π`,
            };
      },
    ],

    strahl: [
      "Strahlensatz",
      "str9",
      () => {
        const a = z(2, 6);
        const b = z(3, 9);
        const k = z(2, 5);
        return {
          f: `Ein Stab ist ${a} m hoch und wirft einen ${b} m langen Schatten. Ein Baum wirft zur gleichen Zeit einen ${b * k} m langen Schatten. Wie hoch ist der Baum?`,
          a: a * k,
          e: "m",
          h: `Wievielmal so lang ist der Schatten des Baums?`,
          l: `${b * k} : ${b} = ${k}, also ${k} · ${a} m = ${a * k} m.`,
        };
      },
    ],

    quadgl: [
      "Quadratische Gleichungen",
      "qua9",
      () =>
        aus([
          () => {
            const a = z(3, 12);
            return {
              f: `x² = ${a * a}. Gib beide Lösungen an.`,
              a: `${a};${-a}`,
              h: "Auch eine negative Zahl ergibt quadriert eine positive.",
              l: `x = ${a} oder x = −${a}`,
            };
          },
          () => {
            const [a, b] = bis(
              () => [pm() * z(1, 9), pm() * z(1, 9)],
              (a, b) => a != b,
            );
            return {
              f: `(${lin(1, -a)})(${lin(1, -b)}) = 0. Gib beide Lösungen an.`,
              a: `${a};${b}`,
              h: "Ein Produkt ist null, wenn ein Faktor null ist.",
              l: `${lin(1, -a)} = 0 oder ${lin(1, -b)} = 0, also x = ${de(a)} oder x = ${de(b)}.`,
            };
          },
          () => {
            const a = pm() * z(2, 9);
            return {
              f: `x²${a < 0 ? " + " : " − "}${mx(Math.abs(a))} = 0. Gib beide Lösungen an.`,
              a: `0;${a}`,
              h: "Klammere x aus.",
              l: `x · (${lin(1, -a)}) = 0, also x = 0 oder x = ${de(a)}.`,
            };
          },
          () => {
            const [a, b] = bis(
              () => [z(1, 8), pm() * z(1, 6)],
              (a, b) => a != b && a + b != 0,
            );
            const s = -(a + b);
            const p = a * b;
            return {
              f: `x²${s < 0 ? " − " : " + "}${mx(Math.abs(s))}${vz(p)} = 0. Gib beide Lösungen an.`,
              a: `${a};${b}`,
              h: "Lösungsformel aus der Formelsammlung. Oder: Welche zwei Zahlen passen?",
              l: `(${lin(1, -a)})(${lin(1, -b)}) = 0, also x = ${de(a)} oder x = ${de(b)}.`,
            };
          },
        ])(),
    ],

    scheitel: [
      "Scheitelpunkt einer Parabel",
      "qua9",
      () => {
        const [x, y] = [pm() * z(1, 6), pm() * z(1, 8)];
        const a = aus([1, 2, -1, 0.5, -2]);
        const S = (p, q) => `S(${de(p)} | ${de(q)})`;
        return wahl(
          `Wo liegt der Scheitel der Parabel y = ${a == 1 ? "" : a == -1 ? "−" : de(a)}(${lin(1, -x)})²${vz(y)}?`,
          S(x, y),
          [S(-x, y), S(x, -y), S(-x, -y), S(y, x)],
          "y = a(x − xₛ)² + yₛ hat den Scheitel S(xₛ | yₛ). Achte auf das Vorzeichen in der Klammer.",
          `In der Klammer steht ${lin(1, -x)}, also ist die x-Koordinate ${de(x)}. Die y-Koordinate ist ${de(y)}.`,
        );
      },
    ],

    parabelwert: [
      "Punkt auf einer Parabel",
      "qua9",
      () => {
        const a = aus([1, 2, 3, -1, -2]);
        const c = pm() * z(1, 9);
        const x = pm() * z(2, 4);
        return {
          f: `y = ${a == 1 ? "" : a == -1 ? "−" : de(a)}x²${vz(c)}. Welchen Wert hat y für x = ${de(x)}?`,
          a: a * x * x + c,
          h: `Quadriere zuerst: ${kl(x)}² = ${x * x}`,
          l: `${de(a)} · ${x * x}${vz(c)} = ${de(a * x * x + c)}`,
        };
      },
    ],

    zylinder: [
      "Zylinder, Kegel und Kugel",
      "rau9",
      () =>
        aus([
          () => {
            const r = z(2, 6);
            const h = z(3, 10);
            return {
              f: `Ein Zylinder hat den Radius ${r} cm und die Höhe ${h} cm. Sein Volumen ist ? · π cm³.`,
              a: r * r * h,
              e: "· π cm³",
              h: "V = r² · π · h",
              l: `${r}² · ${h} = ${r * r * h}`,
            };
          },
          () => {
            const r = z(2, 6);
            const h = aus([3, 6, 9, 12]);
            return {
              f: `Ein Kegel hat den Radius ${r} cm und die Höhe ${h} cm. Sein Volumen ist ? · π cm³.`,
              a: (r * r * h) / 3,
              e: "· π cm³",
              h: "V = ⅓ · r² · π · h",
              l: `${r * r} · ${h} : 3 = ${(r * r * h) / 3}`,
            };
          },
          () => {
            const r = aus([3, 6]);
            return {
              f: `Eine Kugel hat den Radius ${r} cm. Ihr Volumen ist ? · π cm³.`,
              a: (4 * r ** 3) / 3,
              e: "· π cm³",
              h: "V = 4/3 · r³ · π",
              l: `${r}³ = ${r ** 3}, mal 4 und durch 3 ergibt ${(4 * r ** 3) / 3}.`,
            };
          },
        ])(),
    ],

    lgs: [
      "Gleichungssysteme",
      "lgs9",
      () => {
        const [x, y] = bis(
          () => [z(2, 12), z(1, 9)],
          (x, y) => x > y,
        );
        return Math.random() < 0.5
          ? {
              f: `x + y = ${x + y} und x − y = ${x - y}. Wie groß ist x?`,
              a: x,
              h: "Addiere beide Gleichungen. Dann fällt y weg.",
              l: `2x = ${2 * x}, also x = ${x} (und y = ${y}).`,
            }
          : (() => {
              const m = z(2, 4);
              return {
                f: `y = ${m}x und x + y = ${x * (m + 1)}. Wie groß ist x?`,
                a: x,
                h: `Setze ${m}x für y in die zweite Gleichung ein.`,
                l: `x + ${m}x = ${x * (m + 1)}, also ${m + 1}x = ${x * (m + 1)} und x = ${x}.`,
              };
            })();
      },
    ],

    zweistufig: [
      "Zweistufige Zufallsversuche",
      "dat10",
      () =>
        aus([
          () => ({
            f: "Du wirfst eine Münze zweimal. Wie groß ist die Wahrscheinlichkeit für zweimal Zahl?",
            a: "1/4",
            h: "Zeichne ein Baumdiagramm. Entlang eines Pfads wird multipliziert.",
            l: `${B(1, 2)} · ${B(1, 2)} = ${B(1, 4)}`,
          }),
          () => ({
            f: "Du würfelst zweimal. Wie groß ist die Wahrscheinlichkeit für zweimal die 6?",
            a: "1/36",
            h: "Entlang eines Pfads wird multipliziert.",
            l: `${B(1, 6)} · ${B(1, 6)} = ${B(1, 36)}`,
          }),
          () => ({
            f: "Du würfelst mit zwei Würfeln. Wie groß ist die Wahrscheinlichkeit für einen Pasch?",
            a: "1/6",
            h: "Es gibt 36 Möglichkeiten. Wie viele davon sind ein Pasch?",
            l: `${B(6, 36)} = ${B(1, 6)}`,
          }),
          () => {
            const r = z(2, 4);
            const b = z(2, 4);
            const n = r + b;
            const o = r * (r - 1);
            const m = n * (n - 1);
            const g = ggt(o, m);
            return {
              f: `In einer Urne liegen ${r} rote und ${b} blaue Kugeln. Du ziehst zwei ohne Zurücklegen. Wahrscheinlichkeit für zweimal Rot?`,
              a: `${o / g}/${m / g}`,
              h: "Beim zweiten Zug fehlt schon eine rote Kugel.",
              l: `${B(r, n)} · ${B(r - 1, n - 1)} = ${B(o, m)}${g > 1 ? ` = ${B(o / g, m / g)}` : ""}`,
            };
          },
        ])(),
    ],

    faktor: [
      "Vergrößern",
      "str9",
      () => {
        const k = z(2, 6);
        const A = z(3, 12);
        return {
          f: `Eine Figur mit ${A} cm² Flächeninhalt wird mit dem Faktor ${k} vergrößert. Wie groß ist der neue Flächeninhalt?`,
          a: A * k * k,
          e: "cm²",
          h: `Alle Längen werden ${k}-mal so groß. Der Flächeninhalt wächst mit ${k}².`,
          l: `${A} · ${k}² = ${A} · ${k * k} = ${A * k * k}`,
        };
      },
    ],
  };

  const W7 = [
    "potgesetz",
    "zehnerpot",
    "winkelsumme",
    "nebenwinkel",
    "termzus",
    "klammeraus",
    "gl2",
    "pw",
    "ps",
    "gw",
    "rabatt",
    "zins",
    "anti",
    "mittel",
  ];

  const A7 = ["bruchplus", "bruchmal", "dezmal", "dezgeteilt", "dreieckf", "volein", "ganzplus", "rational"];
  const A8 = ["gl2", "pw", "gw", "rabatt", "potgesetz", "zehnerpot", "bruchgeteilt", "klammeraus", "anti"];

  const K = {
    "5": [
      [
        "mal",
        "geteilt",
        "mal12",
        "plus",
        "minus",
        "doppelt",
        "zehner",
        "rest",
        "platz",
        "runden",
        "groessen",
        "zeit",
        "geld",
        "vorteil",
        "folge",
      ],
      [],
    ],

    "6": [
      [
        "strich",
        "ganzplus",
        "ganzmal",
        "potenz",
        "prim",
        "teiler",
        "rechteck",
        "flaeche",
        "massstab",
        "winkel",
        "klammer",
      ],
      ["mal12", "rest", "runden", "groessen", "zeit", "geld"],
    ],

    "7": [
      [
        "kuerzen",
        "bruchplus",
        "bruchmal",
        "bruchgeteilt",
        "bruchdez",
        "dezplus",
        "dezmal",
        "dezgeteilt",
        "anteil",
        "gl1",
        "dreisatz",
        "dreieckf",
        "trapez",
        "drachen",
        "quader",
        "volein",
        "prozent1",
        "rational",
      ],
      ["strich", "ganzmal", "potenz", "rechteck", "flaeche", "teiler"],
    ],

    "8-i": [[...W7, "gleichschenk"], A7],
    "8-ii": [W7, A7],
    "9-i": [["binom", "binomrueck", "steigung", "fwert", "nullst", "bruchgl", "viereck", "viereckw"], A8],
    "9-ii": [["binom", "binomrueck", "fwert", "bruchgl", "viereck", "viereckw", "gleichschenk"], A8],

    "10-i": [
      [
        "wurzel",
        "teilwurzel",
        "pyth",
        "kreis",
        "sektor",
        "strahl",
        "quadgl",
        "scheitel",
        "parabelwert",
        "zylinder",
        "prisma",
        "lgs",
        "laplace",
        "faktor",
      ],
      ["binom", "steigung", "nullst", "rabatt", "gw", "gl2", "trapez", "zehnerpot"],
    ],

    "10-ii": [
      [
        "wurzel",
        "teilwurzel",
        "pyth",
        "kreis",
        "sektor",
        "strahl",
        "lgs",
        "laplace",
        "faktor",
        "steigung",
        "nullst",
      ],
      ["binom", "gl2", "rabatt", "gw", "trapez", "zehnerpot", "bruchgl"],
    ],
  };

  const ort = (L, k) => Object.fromEntries(L.split(" ").map(x => [x, k + "-" + x]));
  const GLEICH = { ...ort("nat ganz geo5 groe umf", "5"), ...ort("rat fla6 raum6 ter6 pro6", "6") };

  const ORTE = {
    i: {
      ...GLEICH,
      ...ort("pot7 ver7 dre7 ter7 pro7 dat7", "7-i"),
      ...ort("vie8 ter8 bru8 fun8", "8-i"),
      ...ort("ree9 str9 rec9 kre9 rau9 lgs9 qua9 dat9", "9-i"),
      ...ort("dat10", "10-i"),
    },

    ii: {
      ...GLEICH,
      ...ort("pot7 ver7 ter7 pro7 dat7", "7-ii"),
      dre7: "8-ii-dv8",
      vie8: "8-ii-dv8",
      ter8: "8-ii-ter8b",
      bru8: "8-ii-bru8",
      ...ort("fun8 ree9 str9 rec9 kre9 lgs9 dat9", "9-ii"),
      ...ort("rau9 qua9 dat10", "10-ii"),
    },
  };

  // Eine Aufgabe mit neuen Zahlen. k ist die Klasse, zum Beispiel "5" oder "8-ii"
  const neu = (id, k) => ({
    id,
    thema: AUFGABEN[id][0],
    seite: "mathe.html#" + ORTE[k.split("-")[1] || "i"][AUFGABEN[id][1]],
    ...AUFGABEN[id][2](),
  });

  // Eine Runde: 10 verschiedene Aufgaben, sieben vom letzten Jahr und drei ältere (in Klasse 5 alle aus der
  // Grundschule). "wieder": Kürzel, die auf jeden Fall dabei sind
  function runde(k, wieder = [], n = 10) {
    const [frisch, alt] = K[k];
    const W = wieder.filter(x => K[k].flat().includes(x)).slice(0, 4);
    const rest = L => misch(L.filter(x => !W.includes(x)));
    const a = Math.min(alt.length, Math.max(0, Math.round(n * 0.3) - W.filter(x => alt.includes(x)).length));
    const A = rest(alt).slice(0, a);
    const L = [...W, ...A, ...rest(frisch).slice(0, n - W.length - A.length)];
    return misch(L).map(id => neu(id, k));
  }

  return { AUFGABEN, KLASSEN: K, ORTE, neu, runde, misch, z, aus, bis, wahl, lin, mx, vz, kl };
})();

if (typeof module != "undefined") module.exports = ZUFALL;
