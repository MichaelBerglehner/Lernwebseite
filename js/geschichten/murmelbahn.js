/* Die Murmelbahn: die Übersicht von Modul 2.4.1.

   Murmeltier Karl wünscht sich eine Murmelbahn. Baumeisterin Burgi baut genau das, was gezeichnet ist. Jede Stunde
   bringt ein neues Teil: Solange sie offen ist, sieht man an dieser Stelle nur den Bauplan, danach steht dort Holz.
   „Murmel los!“ lässt die Murmel bis zur ersten Lücke rollen, dort plumpst sie in die Isar. Wer genug Teile für den
   Meisterbrief hat, bekommt für jede Lücke einen Baumstamm, damit die Murmel trotzdem ins Ziel kommt.

   TEILE  [Name, Satz auf der letzten Seite, Eintrag in Burgis Bautagebuch]
   BAU    die Körper der Teile, gezeichnet mit js/zeichnen als Schrägbild. Alle Maße sind Bildpunkte der Übersicht
          (1180 breit, 500 hoch), x nach rechts, z nach oben ab der Unterkante des Bildes, y nach hinten.
          k     der Körper, dazu weitere Körper mit eigener Farbe: [Körper, Farbe]
          vorn  was vor der Murmel steht
          bild  SVG, das nur beim fertigen Teil dazukommt
          weg   der Weg der Murmel: [Pfad, Tempo, true = unsichtbar], …
          nr    Stelle der Nummer */
const MURMELBAHN = (() => {
  const TEILE = [
    [
      "Startrampe",
      "Die Startrampe steht. Karl ist sie sofort heruntergerutscht, leider ohne Murmel.",
      "Karl hat die Startrampe getestet. Siebzehnmal.",
    ],
    [
      "Zaun",
      "Der Zaun ist fertig. Ab jetzt landet höchstens noch jede zweite Murmel in der Isar.",
      "Der Zaun steht. Alle Pfosten sind gleich weit auseinander. Ich habe nur an einem geknabbert.",
    ],
    [
      "Wegweiser",
      "Der Wegweiser steht. Der Postbote hat vor Freude geweint.",
      "Heute hat sich niemand verlaufen. Sogar die Ameisen sind angekommen.",
    ],
    [
      "Rinne",
      "Stufe, Nut, Durchbruch, Abschrägung: alles in einem einzigen Klotz. Toni ist schon eingezogen.",
      "Toni wohnt jetzt im Durchbruch. Miete zahlt er in Holzspänen.",
    ],
    [
      "Tunnel",
      "Der Tunnel ist fertig. Mauritz hat dabei kein einziges Mal hingeschaut.",
      "Mauritz findet den Tunnel wunderschön. Gesehen hat er ihn nicht.",
    ],
    [
      "Turm",
      "Das Dach sitzt. Konrad hat es ganz allein mit dem Schnabel hochgehoben.",
      "Habe gefragt, wer heute den Kran fährt. „Kran? Ich!“ Schon wieder.",
    ],
    [
      "Startklotz",
      "Der Startklotz hat jetzt alle drei Maße und ist endlich dicker als ein Blatt Papier.",
      "Startklotz noch einmal gebaut. Diesmal mit Tiefe.",
    ],
    [
      "Weiche",
      "Die Weiche ist eingebaut. Endlich weiß die Murmel, wo es langgeht.",
      "Die Weiche hält. Karl hat zur Probe 41 Murmeln durchgeschickt. 38 suchen wir noch.",
    ],
    [
      "Brücke",
      "Die Brücke hält. Auf dem Plakat sieht sie aus wie auf einem Foto.",
      "Brücke fertig. Zur Sicherheit habe ich eine Nacht darunter geschlafen.",
    ],
    [
      "Aussichtsplatz",
      "Karl, Susi und Gurrtrud vertragen sich wieder. Alle drei hatten recht.",
      "Karl, Susi und Gurrtrud streiten nicht mehr. Ungewohnt still hier.",
    ],
    [
      "Tribüne",
      "Die Tribüne ist fertig, und alle Plätze sind schon besetzt.",
      "Die Tribüne ist ausverkauft. Dabei kostet sie gar nichts.",
    ],
    [
      "Geheimgang",
      "Der Geheimgang steht jetzt im Plan. Mauritz gräbt beleidigt den nächsten.",
      "Mauritz ist beleidigt. Sein Geheimgang ist nur noch gestrichelt geheim.",
    ],
    [
      "Walburgas Tor",
      "Walburgas Tor steht wieder, zum ersten Mal seit hundert Jahren.",
      "Uromas Tor steht wieder. Ich hatte da was im Auge. Bestimmt ein Holzspan.",
    ],
    [
      "Zieltor",
      "Das Zieltor ist offen, und dein Schlüssel hat den schönsten Anhänger an der ganzen Isar.",
      "Zieltor offen, Glocke montiert. Karl klingelt seit zwei Stunden.",
    ],
  ];
  const K = () => THEMEN.i241.kapitel;
  const AB = 10; // so viele Teile braucht man für den Meisterbrief
  const HOCH = 500;
  const T = 40; // Tiefe der Bahn

  /* ---------- Körper ---------- */
  const q = (x0, x1, y0, y1, z0, z1) => ["q", x0, x1, y0, y1, z0, z1];
  const v = (P, y0 = 0, y1 = T) => ["v", P, y0, y1];
  // Rinne von (x0, z0) bis (x1, z1), h ist die Höhe des Balkens
  const rinne = (x0, x1, z0, z1, h = 20) => {
    const s = (z1 - z0) / (x1 - x0);
    return {
      da: [
        v([
          [x0, z0 - h],
          [x1, z1 - h],
          [x1, z1],
          [x0, z0],
        ]),
      ],
      weg: [
        v(
          [
            [x0 - 2, z0 - 7 - 2 * s],
            [x1 + 2, z1 - 7 + 2 * s],
            [x1 + 2, z1 + 9],
            [x0 - 2, z0 + 9],
          ],
          10,
          30,
        ),
      ],
    };
  };
  const mit = (R, da = [], weg = []) => ({ da: [...R.da, ...da], weg: [...R.weg, ...weg] });

  // Höhe der oberen Bahn an der Stelle x und der Rücklaufrinne
  const oben = x => 388 - (x - 194) * 0.026;
  const lauf = x => 264 + (x - 62) * 0.039;
  const unten = [0, 0, 0, 0, 0, 0, 0, 0, 208, 166, 162, 158, 154, 150, 146]; // Höhe am Anfang von Teil 8 bis 14
  const X = n => (n < 8 ? 40 + 154 * (n - 1) : 40 + 138.6 * (n - 8));
  const ROT = ["#7d120c", "#e25247"];
  const ALT = ["#75543a", "#d8bd98"];
  const EISEN = ["#7c8a92", "#eef2f4"];
  // Weg der Murmel: Mitte liegt 9 über der Rinne und in der Mitte der Tiefe
  const m = (x, z, r = 9) => `${(x + 7).toFixed(1)} ${(HOCH - z - r).toFixed(1)}`;
  const gerade = (x0, z0, x1, z1) => `M${m(x0, z0)}L${m(x1, z1)}`;
  const rollen = n => {
    const [a, b] = [X(n), X(n + 1)];
    return n < 8 ? gerade(a, oben(a), b, oben(b)) : gerade(a, unten[n], b, unten[n + 1]);
  };
  const figur = (b, x, y, breit, extra = "") =>
    `<image href="bilder/${b}.svg" x="${x - breit / 2}" y="${y - (breit * 170) / 190}" width="${breit}" height="${(breit * 170) / 190}"${extra}/>`;

  function bau(n) {
    const a = X(n);
    const b = X(n + 1);
    const R =
      n > 1 && n < 7 ? rinne(a, b, oben(a), oben(b)) : n > 9 ? rinne(a, b, unten[n], unten[n + 1]) : null;
    const stuetze = (...x) => x.map(c => q(c, c + 9, 15, 25, 74, unten[n] - 14));
    switch (n) {
      case 1: {
        const [z, e] = [450, oben(b)];
        return {
          k: {
            da: [
              v([
                [a, 352],
                [b, 352],
                [b, e],
                [a + 52, z],
                [a, z],
              ]),
            ],
            weg: [
              v(
                [
                  [a + 52, z - 7],
                  [b + 2, e - 8],
                  [b + 2, z + 9],
                  [a + 52, z + 9],
                ],
                10,
                30,
              ),
            ],
          },
          bild: `<path d="M${a + 26} ${HOCH - z - 12}V${HOCH - z - 45}" stroke="#11181b" stroke-width="5" stroke-linecap="round"/><path d="M${a + 28} ${HOCH - z - 45}l32 8.500l-32 9Z" fill="#a5140d" stroke="#11181b" stroke-width="3" stroke-linejoin="round"/>`,
          weg: [[`M${m(a + 22, z)}L${m(a + 52, z)}L${m(b, e)}`, 230]],
          nr: [a + 28, 372],
        };
      }
      case 2:
        return {
          k: mit(R, [
            q(a, b, 37, 40, oben(b) + 12, oben(b) + 19),
            ...Array.from({ length: 10 }, (_, i) => {
              const [x, z] = [a + 3 + i * 15.2, oben(a) + 32];
              return v(
                [
                  [x, z - 40],
                  [x + 9, z - 40],
                  [x + 9, z],
                  [x + 4.5, z + 8],
                  [x, z],
                ],
                33,
                37,
              );
            }),
          ]),
          weg: [[rollen(2), 250]],
          nr: [a + 77, oben(a) - 26],
        };
      case 3: {
        const [x, z] = [a + 26, oben(a) + 24];
        return {
          k: mit(
            R,
            [
              v(
                [
                  [x, z],
                  [x + 80, z],
                  [x + 108, z + 28],
                  [x + 80, z + 56],
                  [x, z + 56],
                ],
                31,
                37,
              ),
              q(x + 13, x + 20, 31, 37, z - 34, z + 66),
            ],
            [q(x + 11, x + 13, 30, 38, z + 12, z + 44), q(x + 20, x + 22, 30, 38, z + 12, z + 44)],
          ),
          bild: `<text x="${x + 75}" y="${HOCH - z - 31}" class="mb-schrift">ZIEL</text>`,
          weg: [[rollen(3), 250]],
          nr: [a + 77, oben(a) - 26],
        };
      }
      case 4: {
        const z = oben(b);
        return {
          k: {
            da: [
              v([
                [a, z - 56],
                [b, z - 56],
                [b, z],
                [a, oben(a)],
              ]),
            ],
            weg: [
              ...R.weg,
              q(a - 1, a + 26, -1, T + 1, z - 57, z - 32),
              q(a + 44, a + 64, -1, T + 1, z - 57, z - 32),
              q(a + 80, a + 108, -1, T + 1, z - 46, z - 20),
              v(
                [
                  [b - 28, z - 57],
                  [b + 1, z - 57],
                  [b + 1, z - 28],
                ],
                -1,
                T + 1,
              ),
            ],
          },
          bild: `<image href="bilder/murmelbahn/toni-kopf.svg" x="${a + 80}" y="${HOCH - z + 20}" width="46" height="27.600"/>`,
          weg: [[rollen(4), 250]],
          nr: [a + 54, z - 20],
        };
      }
      case 5: {
        const [x0, x1, z] = [a + 26, a + 120, oben(a + 77)];
        return {
          k: mit(
            R,
            [
              [
                "l",
                [
                  [0, z - 12],
                  [T, z - 12],
                  [T, z + 26],
                  [31, z + 38],
                  [9, z + 38],
                  [0, z + 26],
                ],
                x0,
                x1,
              ],
            ],
            [
              [
                "l",
                [
                  [8, z - 6],
                  [32, z - 6],
                  [32, z + 14],
                  [26, z + 22],
                  [14, z + 22],
                  [8, z + 14],
                ],
                x0 - 1,
                x1 + 1,
              ],
            ],
          ),
          bild: figur("figuren/mauritz", x0 + 53, HOCH - z - 46, 74),
          weg: [
            [gerade(a, oben(a), x0 - 4, oben(x0 - 4)), 250],
            [gerade(x0 - 4, oben(x0 - 4), x1 - 4, oben(x1 - 4)), 250, true],
            [gerade(x1 - 4, oben(x1 - 4), b, oben(b)), 250],
          ],
          nr: [a + 77, oben(a) - 26],
        };
      }
      case 6: {
        const z = oben(a + 77);
        const s = (x, y) => q(x, x + 11, y, y + 8, z - 8, z + 48);
        const dach = v(
          [
            [a + 22, z + 48],
            [b - 22, z + 48],
            [a + 77, z + 90],
          ],
          -5,
          45,
        );
        return {
          k: mit(R, [s(a + 34, 32), s(b - 45, 32)]),
          dazu: [[{ da: [dach], weg: [] }, ROT]],
          vorn: { da: [s(a + 34, 0), s(b - 45, 0)], weg: [] },
          weg: [[rollen(6), 250]],
          nr: [a + 77, oben(a) - 26],
        };
      }
      case 7: {
        const z = 318;
        return {
          k: { da: [q(984, 1098, 0, T, z - 57, z)], weg: [] },
          vorher: [rinne(62, 984, lauf(62), lauf(984), 13)],
          weg: [
            [
              `M${m(964, oben(964))}Q${m(1056, 370, 6)} ${m(1118, 340, 4)}Q${m(1096, 330, 4)} ${m(1086, z, 0)}L${m(990, z, 0)}`,
              300,
            ],
            [`M${m(990, z, 0)}Q${m(974, z, 0)} ${m(970, lauf(970))}L${m(66, lauf(66))}`, 430],
          ],
          nr: [1041, z - 28],
        };
      }
      case 8: {
        const z = unten[8];
        return {
          k: {
            da: [
              q(a, b, 0, T, z - 74, z),
              q(a + 8, a + 20, 12, 26, 76, z - 70),
              q(b - 20, b - 8, 12, 26, 76, z - 70),
            ],
            weg: [q(a + 30, a + 69, -1, T + 1, z - 18, z + 1), q(b - 39.4, b + 1, -1, T + 1, z - 37, z + 1)],
          },
          weg: [
            [
              `M${m(66, lauf(66))}Q${m(36, 250)} ${m(34, 236)}Q${m(42, 218)} ${m(58, z, 0)}L${m(a + 28, z, 0)}`,
              260,
            ],
            [
              `M${m(a + 28, z, 0)}Q${m(a + 50, z + 26, 0)} ${m(a + 74, z, 0)}L${m(b - 42, z, 0)}Q${m(b - 30, z - 2, 0)} ${m(b - 24, z - 37, 0)}L${m(b, z - 37, 0)}`,
              230,
            ],
          ],
          nr: [a + 82, z - 48],
        };
      }
      case 9: {
        const z = unten[9];
        return {
          k: { da: [q(a, b, 0, T, z - 68, z)], weg: [q(a + 43, a + 95, -1, T + 1, z - 69, z - 24)] },
          weg: [[`M${m(a, z, 0)}L${m(b, z, 0)}`, 250]],
          nr: [a + 22, z - 32],
        };
      }
      case 10: {
        const [x, z] = [a + 34, 74];
        return {
          k: mit(R, stuetze(a + 6, b - 18)),
          dazu: [
            [
              { da: [q(x, x + 78, 2, 38, z, z + 52)], weg: [q(x - 1, x + 26, 1, 39, z + 26, z + 53)] },
              "seiten",
            ],
          ],
          bild:
            figur("figuren/susi", x - 14, HOCH - 66, 52) +
            figur("figuren/karl", x + 92, HOCH - 56, 66) +
            `<image href="bilder/vogelpost/taube.svg" x="${x + 20}" y="${HOCH - unten[10] - 74}" width="56" height="63"/>`,
          weg: [[rollen(10), 250]],
          nr: [x + 48, z + 20],
        };
      }
      case 11: {
        const [x, z] = [a + 12, unten[11] - 6];
        const s = i => q(x + 38 * i, x + 114, 46, 86, z, z + 28 * (i + 1));
        const auf = (b, i) => figur(b, x + 38 * i + 36, HOCH - z - 28 * (i + 1) - 20, 40);
        return {
          k: mit(R, stuetze(a + 6, b - 18)),
          hinten: { da: [s(0), s(1), s(2)], weg: [] },
          bild: "",
          bildHinten: auf("figuren/igel", 0) + auf("figuren/wastl", 1) + auf("figuren/frieda", 2),
          weg: [[rollen(11), 250]],
          nr: [a + 69, unten[11] - 30],
        };
      }
      case 12: {
        const [x0, x1, z] = [a + 12, a + 128, unten[12] - 26];
        return {
          k: mit(
            R,
            [q(x0, x1, 0, T, z, z + 86), ...stuetze(a + 24, b - 32)],
            [q(x0 + 40, x0 + 78, -1, T + 1, z + 54, z + 87), q(x0 - 1, x1 + 1, 10, 30, z + 18, z + 42)],
          ),
          weg: [
            [gerade(a, unten[12], x0 - 6, unten[12]), 250],
            [gerade(x0 - 6, unten[12], x1 - 4, unten[13]), 250, true],
            [gerade(x1 - 4, unten[13], b, unten[13]), 250],
          ],
          nr: [x0 + 58, z + 28],
        };
      }
      case 13: {
        const [x0, x1, z] = [a + 12, a + 128, 74];
        const f = unten[13] - 9;
        return {
          k: R,
          dazu: [
            [
              {
                da: [q(x0, x1, 0, T, z, z + 148)],
                weg: [
                  q(x0 - 1, x0 + 34, -1, T + 1, z + 114, z + 149),
                  v(
                    [
                      [x1 - 36, z + 149],
                      [x1 + 1, z + 149],
                      [x1 + 1, z + 112],
                    ],
                    -1,
                    T + 1,
                  ),
                  q(x0 + 36, x0 + 80, -1, T + 1, f, f + 38),
                  q(x0 - 1, x1 + 1, 8, 32, f, f + 30),
                  v(
                    [
                      [x0 + 34, z - 1],
                      [x0 + 82, z - 1],
                      [x0 + 82, z + 26],
                      [x0 + 70, z + 40],
                      [x0 + 46, z + 40],
                      [x0 + 34, z + 26],
                    ],
                    -1,
                    T + 1,
                  ),
                ],
              },
              ALT,
            ],
          ],
          bild: `<g transform="translate(${x0 + 58} ${HOCH - z - 122})"><circle r="13" fill="#ffd21f" stroke="#11181b" stroke-width="3"/><text y="6" class="mb-schrift klein">W</text></g>`,
          weg: [
            [gerade(a, unten[13], x0 - 6, unten[13]), 250],
            [gerade(x0 - 6, unten[13], x0 + 38, unten[13]), 250, true],
            [gerade(x0 + 38, unten[13], x0 + 72, unten[13]), 250],
            [gerade(x0 + 72, unten[13], x1 - 4, unten[14]), 250, true],
            [gerade(x1 - 4, unten[14], b, unten[14]), 250],
          ],
          nr: [x0 + 16, z + 40],
        };
      }
      default: {
        const z = unten[14];
        const e = a + 112;
        const s = (x, y) => q(x, x + 10, y, y + 8, 74, z + 76);
        return {
          k: mit(
            rinne(a, e, z, z - 4),
            [q(e, e + 44, 0, T, z - 40, z - 6)],
            [q(e + 5, e + 39, 5, 35, z - 32, z)],
          ),
          dazu: [
            [
              {
                da: [
                  v(
                    [
                      [a + 6, z + 76],
                      [a + 112, z + 76],
                      [a + 59, z + 112],
                    ],
                    -5,
                    45,
                  ),
                ],
                weg: [],
              },
              ROT,
            ],
          ],
          hinten: { da: [s(a + 18, 32), s(a + 90, 32)], weg: [] },
          vorn: { da: [s(a + 18, 0), s(a + 90, 0)], weg: [] },
          bild: `<g transform="translate(${a + 66} ${HOCH - z - 80})"><g class="mb-glocke"><path d="M0 -4V6" stroke="#11181b" stroke-width="4"/><circle cy="35" r="5" fill="#7a4a21" stroke="#11181b" stroke-width="2.600"/><path d="M-13 26Q-12 6 0 6T13 26L18 33H-18Z" fill="#ffd21f" stroke="#11181b" stroke-width="3.200" stroke-linejoin="round"/></g></g>`,
          weg: [
            [gerade(a, z, e, z - 4), 230],
            [`M${m(e, z - 4)}Q${m(e + 14, z - 4)} ${m(e + 20, z - 26)}`, 160],
          ],
          nr: [a + 58, z - 32],
        };
      }
    }
  }

  /* ---------- Zeichnen ---------- */
  const fertig = {}; // schon berechnete Teile
  function koerper(k, farbe) {
    const Z = BLATT.zeichnung();
    BLATT.male(Z, k, { blick: "kab", ort: [0, -HOCH], farbe, dick: 3 });
    return Z.inhalt();
  }
  // Dasselbe als Bauplan: helles Blau und dünne Linien
  function plan(k) {
    const Z = BLATT.zeichnung();
    BLATT.male(Z, k, {
      blick: "kab",
      ort: [0, -HOCH],
      farbe: ["#c4e0f3", "#e9f5fc"],
      dick: 1.5,
      tinte: "#1d62c9",
    });
    return Z.inhalt();
  }
  function teil(n) {
    if (fertig[n]) return fertig[n];
    const B = bau(n);
    const dazu = B.dazu || [];
    const alle = f =>
      (B.hinten ? f(B.hinten) + (f == plan ? "" : B.bildHinten || "") : "") +
      (B.vorher || []).map(k => f(k)).join("") +
      f(B.k) +
      dazu.map(([k, c]) => f(k, c)).join("");
    return (fertig[n] = {
      holz: alle(koerper) + (B.bild || ""),
      plan: alle(plan) + (B.vorn ? plan(B.vorn) : ""),
      vorn: B.vorn ? koerper(B.vorn) : "",
      weg: B.weg,
      nr: B.nr,
    });
  }
  // Baumstamm für eine Lücke, von Punkt zu Punkt
  function stamm([x0, y0], [x1, y1]) {
    const l = Math.hypot(x1 - x0, y1 - y0) + 20;
    const w = (Math.atan2(y1 - y0, x1 - x0) * 180) / Math.PI;
    return `<g transform="translate(${x0} ${y0 + 19}) rotate(${w.toFixed(1)})"><rect x="-10" y="-9" width="${l.toFixed(0)}" height="19" rx="9" fill="#a8703c" stroke="#11181b" stroke-width="3.200"/><path d="M12 -3h${(l * 0.3).toFixed(0)}M${(l * 0.45).toFixed(0)} 4h${(l * 0.3).toFixed(0)}" stroke="#7a4a21" stroke-width="2.400" stroke-linecap="round" fill="none"/><ellipse cx="${(l - 16).toFixed(0)}" cy=".5" rx="6" ry="9.500" fill="#f0d3a1" stroke="#11181b" stroke-width="3"/><path d="M${(l - 17).toFixed(0)} .5h.1" stroke="#a8703c" stroke-width="5" stroke-linecap="round"/></g>`;
  }
  const ende = d => {
    const z = d.match(/-?[\d.]+/g).map(Number);
    return z.slice(-2);
  };
  const anfang = d =>
    d
      .match(/-?[\d.]+/g)
      .slice(0, 2)
      .map(Number);

  function szene(p, G) {
    const da = G.S.fertig;
    const voll = G.zaehl() >= AB;
    const hier = da.indexOf(false);
    const reihe = TEILE.map((_, i) => i + 1);
    const t = Object.fromEntries(reihe.map(n => [n, teil(n)]));
    const link = n => {
      const [x, y] = t[n].nr;
      const d = da[n - 1];
      const lage = d ? "steht schon" : n - 1 == hier ? "kommt als Nächstes" : "noch ein Bauplan";
      const log =
        !d && voll
          ? stamm(anfang(t[n].weg[0][0]), ende(t[n].weg[t[n].weg.length - (n == 7 ? 2 : 1)][0]))
          : "";
      return `<a href="#${p}-i241-${n}" class="${d ? "da" : n - 1 == hier ? "hier" : ""}" aria-label="${n}: ${K()[n - 1].titel.replace(/([^!?])$/, "$1.")} ${TEILE[n - 1][0]}, ${lage}"><title>${n}: ${K()[n - 1].titel}</title>${d ? t[n].holz : t[n].plan}${log}<g class="nr" transform="translate(${x} ${HOCH - y})"><circle r="14.500"/><text y="5.400">${n}</text></g></a>`;
    };
    return `<svg viewBox="0 0 1180 ${HOCH}" role="group" aria-label="Die Murmelbahn mit 14 Teilen"><image href="bilder/murmelbahn/landschaft.svg" width="1180" height="${HOCH}"/>${reihe.map(link).join("")}<g class="mb-burgi">${figur("figuren/burgi", 1080, HOCH - 52, 142)}</g><g class="mb-murmel" hidden><g><circle r="9.500" fill="#e8483b" stroke="#11181b" stroke-width="2.800"/><path d="M-7 4Q-2 -7 7 -4Q4 5 -7 4Z" fill="#ffd21f"/></g></g><g class="mb-vorn">${reihe.map(n => (da[n - 1] ? t[n].vorn : "")).join("")}</g><g class="mb-platsch"></g></svg>`;
  }

  /* ---------- Murmel los! ---------- */
  function rolle(el, G) {
    const svg = el.querySelector(".mb-szene svg");
    const ruf = el.querySelector(".mb-ruf");
    const knopf = el.querySelector(".mb-los");
    const kugel = svg.querySelector(".mb-murmel");
    const da = G.S.fertig;
    const voll = G.zaehl() >= AB;
    const luecke = voll ? 15 : da.indexOf(false) + 1 || 15;
    const p = location.hash.slice(1);
    const melde = (t, art = "") => {
      ruf.className = "mb-ruf " + art;
      ruf.innerHTML = t;
    };
    const fehlt = n => `<a href="#${p}-${n}">${TEILE[n - 1][0]}</a>`;
    const schluss = () => {
      knopf.disabled = false;
      if (luecke > 14) {
        svg.classList.add("ziel");
        const L = da.filter(f => !f).length;
        return melde(
          `Ding, dong! Die Murmel ist im Ziel.${L ? ` Über ${L == 1 ? "die letzte Lücke hat" : `die ${L} Lücken hat`} Burgi ${L == 1 ? "einen Baumstamm" : "Baumstämme"} gelegt.` : " Karl ist sprachlos. Zum ersten Mal."}`,
          "gut",
        );
      }
      melde(
        luecke == 1
          ? `Hier fehlt noch alles, sogar der Start. Los geht es mit dem ersten Teil: ${fehlt(1)}.`
          : `Platsch! Die Murmel liegt in der Isar. Als Nächstes fehlt: ${fehlt(luecke)}.`,
      );
    };
    svg.classList.remove("ziel");
    svg.querySelector(".mb-platsch").innerHTML = "";
    if (luecke == 1) return schluss();

    // Der ganze Weg als Liste von Punkten: [x, y, unsichtbar, Zeit]
    const W = [];
    let zeit = 0;
    const pfad = document.createElementNS("http://www.w3.org/2000/svg", "path");
    const nimm = (d, tempo, weg) => {
      pfad.setAttribute("d", d);
      const l = pfad.getTotalLength();
      const n = Math.max(2, Math.ceil(l / 5));
      for (let i = 0; i <= n; i++) {
        const o = pfad.getPointAtLength((l * i) / n);
        W.push([o.x, o.y, !!weg, zeit + (l * i) / n / tempo]);
      }
      zeit += l / tempo;
    };
    for (let n = 1; n < luecke; n++) {
      const w = teil(n).weg;
      if (da[n - 1]) w.forEach(s => nimm(...s));
      else {
        const [a, b] = [anfang(w[0][0]), ende(w[w.length - (n == 7 ? 2 : 1)][0])];
        nimm(`M${a}L${b}`, 260);
        if (n == 7) nimm(...w[1]);
      }
    }
    let platsch = null;
    if (luecke < 15) {
      // Freier Fall bis in die Isar
      const [x, y] = W.at(-1);
      const r = luecke == 8 ? -1 : 1;
      const tief = 470 - y;
      const dauer = Math.sqrt((2 * tief) / 900);
      for (let i = 1; i <= 30; i++) {
        const t = (dauer * i) / 30;
        W.push([x + r * 90 * t, y + 450 * t * t, false, zeit + t]);
      }
      zeit += dauer;
      platsch = [W.at(-1)[0], 466];
    }

    const fertigGerollt = () => {
      if (platsch) {
        kugel.setAttribute("hidden", "");
        svg.querySelector(".mb-platsch").innerHTML =
          `<g transform="translate(${platsch.map(z => z.toFixed(0))})">${[-46, -24, 0, 24, 46].map((w, i) => `<path style="--w:${w}deg;--i:${i}" d="M0 -14C-6 -4 -6 2 0 4C6 2 6 -4 0 -14Z" fill="#d9f1fc" stroke="#11181b" stroke-width="2.600"/>`).join("")}<ellipse rx="26" ry="7" fill="#d9f1fc" stroke="#11181b" stroke-width="3"/></g>`;
      }
      // Erst spritzt es, dann kommt die Meldung
      setTimeout(schluss, platsch && !still ? 900 : 0);
    };
    const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
    kugel.removeAttribute("hidden");
    const setz = ([x, y, weg]) => {
      kugel.setAttribute("transform", `translate(${x.toFixed(1)} ${y.toFixed(1)})`);
      kugel.style.opacity = weg ? 0 : 1;
      kugel.firstChild.setAttribute("transform", `rotate(${(x * 6).toFixed(0)})`);
    };
    if (still) {
      setz(W.at(-1));
      return fertigGerollt();
    }
    knopf.disabled = true;
    melde("");
    const feld = el.querySelector(".mb-szene");
    let start;
    let i = 0;
    const schritt = jetzt => {
      if (!svg.isConnected) return;
      start ??= jetzt;
      const t = (jetzt - start) / 1000;
      while (i < W.length - 1 && W[i + 1][3] <= t) i++;
      setz(W[i]);
      // Auf schmalen Bildschirmen fährt das Bild mit
      if (feld.scrollWidth > feld.clientWidth + 4)
        feld.scrollLeft = (W[i][0] / 1180) * feld.scrollWidth - feld.clientWidth / 2;
      if (i < W.length - 1) requestAnimationFrame(schritt);
      else fertigGerollt();
    };
    requestAnimationFrame(schritt);
  }

  function tagebuch(G) {
    const L = TEILE.map((t, i) => [i + 1, t]).filter(([n]) => G.S.fertig[n - 1]);
    return `<div class="mb-buch"><h4>Burgis Bautagebuch</h4>${
      L.length
        ? `<ul>${L.slice(-3)
            .map(([n, t]) => `<li><b>${n}</b><p>${t[2]}</p></li>`)
            .join("")}</ul>`
        : `<p class="leer">Noch kein Eintrag. Karl steht im Garten und zeigt mit den Pfoten in die Luft. Ich brauche eine Zeichnung!</p>`
    }</div>`;
  }

  return GESCHICHTE({
    thema: "i241",
    ort: "murmelbahn241",
    klasse: "mb",
    mal: 5817263941n,
    dazu: 9241806357n,
    schild: "Gebaut",

    oben(p, G) {
      const n = G.zaehl();
      return `<div class="mb-buehne"><div class="mb-szene" tabindex="-1">${szene(p, G)}</div><button type="button" class="laden mb-los">Murmel los!</button><p class="mb-ruf" role="status"></p></div><div class="mb-unten"><div class="mb-text"><h3>Die Murmelbahn</h3><p>${
        n == G.N
          ? "Alle 14 Teile stehen! Karl ist das glücklichste <b>Murmel</b>tier von ganz München."
          : n
            ? `<b>${n} von ${G.N}</b> Teilen stehen schon.${n < AB ? ` Ab ${AB} Teilen legt Burgi Baumstämme über die Lücken. Dann rollt die Murmel bis ins Ziel.` : " Über die Lücken hat Burgi Baumstämme gelegt."}`
            : "Karl ist ein Murmeltier. Was ihm fehlt, ist klar: eine Murmelbahn! Baumeisterin Burgi baut sie, aber nur genau so, wie sie gezeichnet ist. Und zeichnen, das machst du."
      }</p>${G.eingabe()}<p class="ziele">${G.urkundenknopf()}</p></div><div>${tagebuch(G)}<p class="mb-lehrkraft">Für Lehrkräfte: <a href="murmelbahn.html">Zeichenblätter, Lösungen und Teile für den 3D-Drucker</a></p></div></div>`;
    },

    an(el, G) {
      el.querySelector(".mb-los")?.addEventListener("click", () => rolle(el, G));
    },

    ziel: () => "Damit Burgi dieses Teil bauen kann",

    lohn(n, G) {
      const da = G.zaehl();
      return [
        `<img src="bilder/figuren/${n == 13 ? "burgi-truhe" : n == 14 ? "burgi-schluessel" : n % 2 ? "burgi" : "burgi-saege"}.svg" alt="">`,
        `<b>${TEILE[n - 1][1]}</b> ${da == G.N ? "Damit ist die ganze Murmelbahn gebaut!" : `Von der Murmelbahn ${da == 1 ? "steht jetzt ein Teil" : `stehen jetzt ${da} von ${G.N} Teilen`}. Lass auf der Übersicht die Murmel rollen!`}`,
      ];
    },

    zurueck: z =>
      `Willkommen zurück im Baubüro! ${z == 1 ? "Ein Teil steht" : `${z} von 14 Teilen stehen`} schon.`,

    urkunde: {
      ab: AB,
      knopf: "Meisterbrief drucken",
      haus: "Baubüro Burgi, Museumsinsel, München",
      titel: "Meisterbrief",
      satz: (z, N) =>
        `hat <b>${z} von ${N} Teilen</b> der Murmelbahn gezeichnet, keinen Millimeter verschenkt und darf sich <b>Meisterin</b> oder <b>Meister am Zeichenbrett</b> nennen.`,
      liste: [
        "ohne Lineal sauber skizzieren",
        "am Zeichenbrett genau zeichnen",
        "Werkstücke mit Fachwörtern beschreiben",
        "Raumbilder in Isometrie und Dimetrie zeichnen",
        "Dreitafelbilder zeichnen und lesen",
        "verdeckte Kanten erkennen",
      ],
      bild: "bilder/murmelbahn/urkunde.svg",
    },
  });
})();
