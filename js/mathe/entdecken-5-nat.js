/* Werkstätten zum Entdecken für „Natürliche Zahlen“, Klasse 5, Abschnitt 1 (Strahlsund):
   heftbreite   Wie viele Kraniche gehören auf ein Kästchen?          (1.2 Zahlenstrahl)
   lupe         Mit der Lupe eine Zahl auf dem Zahlenstrahl suchen    (1.2 Zahlenstrahl)
   versteck     Eine geheime Zahl erraten, immer mit der Mitte        (1.2 Zahlenstrahl)
   packen       Muscheln bündeln: zehn in einen Beutel, zehn Beutel in eine Kiste   (1.5 Große Zahlen)
   karten       Ziffernkarten legen                                   (1.5 Große Zahlen)
   kipp         Ab welcher Zahl wird aufgerundet?                     (1.6 Runden) */
{
  const { de, z } = MZ;
  const B_ = "bilder/mathe/";

  /* ---------- Wie breit muss das Heft sein? ---------- */
  const KAESTEN = 30; // so viele Kästchen ist das Heft breit
  const mm = kaestchen => {
    const cm = kaestchen / 2; // ein Kästchen ist 5 mm breit
    if (cm >= 100) return `${String(Math.round(cm) / 100).replace(".", ",")} m`;
    return `${String(Math.round(cm * 10) / 10).replace(".", ",")} cm`;
  };

  // Karopapier mit Strahl. W sind die Werte mit Namen, s ist der Wert eines Kästchens
  function karo(W, s) {
    const K = 24;
    const x = w => 20 + (w / s) * K;
    const rand = 20 + KAESTEN * K;
    let gitter = "";
    for (let i = 0; i <= KAESTEN; i++) gitter += `M${20 + i * K} 4V148`;
    for (let i = 0; i <= 6; i++) gitter += `M20 ${4 + i * K}H${rand}`;
    let striche = "";
    let text = "";
    for (let i = 0; i <= KAESTEN; i++) {
      striche += `M${20 + i * K} ${i % 5 ? 95 : 90}V${i % 5 ? 105 : 110}`;
      if (i % 5 == 0 && i < KAESTEN) text += `<text x="${i ? 20 + i * K : 30}" y="132">${de(i * s)}</text>`;
    }
    const drin = W.filter(([, w]) => w / s <= KAESTEN + 0.01);
    const raus = W.filter(([, w]) => w / s > KAESTEN + 0.01);
    const fahnen = drin
      .map(
        ([n, w]) =>
          `<path d="M${x(w).toFixed(1)} 98V42" stroke="#11181b" stroke-width="3"/><rect x="${(x(w) - 17).toFixed(1)}" y="20" width="34" height="25" rx="7" fill="#ffe14d" stroke="#11181b" stroke-width="2.6"/><text x="${x(w).toFixed(1)}" y="38.5" class="fn">${n}</text>`,
      )
      .join("");
    const weg = raus.length
      ? `<g transform="translate(${rand - 8} 32)"><path d="M-34 0H-4M-14 -9l12 9-12 9" fill="none" stroke="#a3180f" stroke-width="5"/><text x="-42" y="7" class="weg">${raus.map(r => r[0]).join(", ")}</text></g>`
      : "";
    return `<svg class="ma-karo" viewBox="0 0 ${rand + 20} 152" role="img" aria-label="Zahlenstrahl im Heft: Ein Kästchen ist ${de(s)} wert.${raus.length ? " " + raus.map(r => r[0]).join(", ") + " passen nicht mehr ins Heft." : ""}"><rect x="20" y="4" width="${KAESTEN * K}" height="144" fill="#fff"/><path d="${gitter}" stroke="#b9cfee" stroke-width="1.4" fill="none"/><path d="M20 100H${rand}" stroke="#11181b" stroke-width="4"/><path d="${striche}" stroke="#11181b" stroke-width="2.4"/>${text}${fahnen}${weg}<rect x="20" y="4" width="${KAESTEN * K}" height="144" rx="2" fill="none" stroke="#11181b" stroke-width="3"/></svg>`;
  }

  // Einteilung wählen. auswahl sind die Werte für ein Kästchen, richtig ist der beste davon
  function einteilen(ort, W, auswahl, richtig, B, gut) {
    B.tipp(
      "Probiere alle Knöpfe aus. Die größte Zahl soll gerade noch ins Heft passen: Teile sie in Gedanken auf 30 Kästchen auf.",
    );
    const max = Math.max(...W.map(w => w[1]));
    let s = null;
    ort.innerHTML = `<div class="ma-ort-karo">${karo([], auswahl[0])}</div><p class="ma-ef">Ein Kästchen steht für</p><div class="ma-wahl kurz">${auswahl.map(a => `<button type="button" data-s="${a}" aria-pressed="false">${de(a)}</button>`).join("")}</div><p class="ma-ansage" role="status"></p>`;
    const ansage = ort.querySelector(".ma-ansage");
    ort.querySelectorAll("[data-s]").forEach(
      b =>
        (b.onclick = () => {
          s = +b.dataset.s;
          ort.querySelectorAll("[data-s]").forEach(x => x.setAttribute("aria-pressed", x == b));
          ort.querySelector(".ma-ort-karo").innerHTML = karo(W, s);
          const n = max / s;
          ansage.innerHTML =
            n > KAESTEN
              ? `Bis ${de(max)} wären es <b>${de(Math.round(n))} Kästchen</b>, also ${mm(n)}. Das Heft ist zu schmal.`
              : s == richtig
                ? `<b>${de(Math.round(n))} Kästchen</b>, also ${mm(n)}. Alles passt hinein und ist gut zu lesen.`
                : `Das sind nur ${mm(n)}. Es passt hinein, aber alles klebt am Anfang.`;
          if (s == richtig) gut();
          dispatchEvent(new Event("resize"));
        }),
    );
  }

  ENTDECKEN.neu("heftbreite", (el, s, gut) => {
    const W1 = [
      ["Mo", 3000],
      ["Di", 8000],
      ["Mi", 13000],
      ["Do", 18000],
      ["Fr", 24000],
    ];
    const W2 = [
      ["Mo", 580],
      ["Di", 440],
      ["Mi", 300],
      ["Do", 240],
      ["Fr", 120],
    ];
    const tab = W =>
      `<table class="ma-tabelle"><tbody><tr>${W.map(w => `<th scope="col">${w[0]}</th>`).join("")}</tr><tr>${W.map(w => `<td>${de(w[1])}</td>`).join("")}</tr></tbody></table>`;
    ENTDECKEN.buehne(
      el,
      [
        (ort, B) => {
          B.sag(
            "deka-schreibt",
            "So viele Kraniche habe ich an fünf Abenden gezählt. Jetzt zeichne ich einen Zahlenstrahl: <b>ein Kästchen für jeden Kranich</b>.",
          );
          ort.innerHTML = tab(W1) + '<div class="ma-platz"></div>';
          B.frage(
            {
              f: "Wie breit muss Dekas Heft dafür sein? Vermute, ohne zu rechnen.",
              h: "24 Kästchen sind 12 cm breit, 240 Kästchen schon 1,20 m. Und 24 000?",
              w: ["so breit wie eine Tür", "so breit wie die Tafel", "breiter als ein Fußballfeld lang ist"],
              a: 2,
              versuche: 1,
              l: "",
            },
            {
              platz: ort.querySelector(".ma-platz"),
              danach(ok) {
                B.sag(
                  ok ? "deka-jubelt" : "ham-ups",
                  `${ok ? "Gut geschätzt!" : "Viel breiter!"} 24 000 Kästchen zu je 5 mm sind <b>120 m</b>. Ein Fußballfeld ist ungefähr 105 m lang.`,
                );
                B.weiter("Und jetzt?");
              },
            },
          );
        },
        (ort, B) => {
          B.sag(
            "alba-denkt",
            "So ein Heft gibt es nicht. Unseres ist 30 Kästchen breit. Für wie viele Kraniche muss ein Kästchen stehen, damit alle fünf Abende gut zu sehen sind?",
          );
          einteilen(ort, W1, [1, 10, 100, 1000, 10000], 1000, B, () => {
            B.sag("alba", "Das sieht gut aus: Alle fünf Abende sind drauf, und man kann sie unterscheiden.");
            B.weiter();
          });
        },
        (ort, B) => {
          B.sag(
            "deka",
            `Zwei Wochen später sind die meisten nach Spanien weitergeflogen. Am Montag waren noch ${de(580)} da, am Freitag nur ${de(120)}. Welche Einteilung passt jetzt?`,
          );
          einteilen(ort, W2, [1, 5, 20, 100, 1000], 20, B, () => B.weiter());
        },
        (ort, B) => {
          B.sag("ham-denkt", "Einmal 1000, einmal 20. Woran sehe ich denn, welche Einteilung ich brauche?");
          B.frage(
            {
              f: "Welche Zahl bestimmt die Einteilung?",
              w: ["die größte Zahl", "die kleinste Zahl", "die Zahl der Abende"],
              a: 0,
              h: "Was ist passiert, wenn die Einteilung nicht gepasst hat? Welcher Abend ist zuerst aus dem Heft gefallen?",
            },
            {
              danach() {
                B.sag(
                  "alba-jubelt",
                  "Genau. Schau zuerst auf die <b>größte Zahl</b>, dann auf den Platz. So findest du eine Einteilung, die passt.",
                );
              },
            },
          );
        },
      ],
      gut,
    );
  });

  /* ---------- Mit der Lupe auf den Zahlenstrahl ---------- */
  ENTDECKEN.neu("lupe", (el, s, gut) => {
    const suche = (ziel, oben) => (ort, B) => {
      const stellen = String(oben).length - 1;
      let weg = []; // gewählte Abschnitte: [Anfang, Schrittweite]
      const neu = () => {
        const [a, k] = weg.length ? weg[weg.length - 1] : [0, oben / 10];
        const ziffern = String(a)
          .padStart(stellen, "0")
          .split("")
          .map(
            (c, i) => `<span class="${i < weg.length ? "" : "ma-frei"}">${i < weg.length ? c : "?"}</span>`,
          )
          .join("");
        ort.innerHTML = `<p class="ma-ef">Gesucht: <b>${de(ziel)}</b></p><div class="ma-lupe">${STRAHL.bild({ von: a, bis: a + 10 * k, klein: k, gross: k, zahlen: [a, a + 5 * k, a + 10 * k] })}</div><div class="pruefzeile"><p class="ma-ziffern" aria-label="Ziffern bisher">${ziffern}</p><button type="button" class="hell" data-z ${weg.length ? "" : "disabled"}>Lupe zurück</button></div><p class="ma-ansage" role="status"></p>`;
        const svg = ort.querySelector("svg");
        const ansage = ort.querySelector(".ma-ansage");
        ansage.textContent =
          k == 1
            ? "Jetzt ist jeder Strich eine Zahl. Tippe auf den richtigen Strich."
            : `Ein Schritt ist ${de(k)} wert. Tippe zwischen zwei Striche, dann zoomt die Lupe hinein.`;
        svg.onclick = e => {
          const r = svg.getBoundingClientRect();
          const L = [...svg.querySelectorAll("text")].map(t => +t.getAttribute("x"));
          const W = svg.viewBox.baseVal.width;
          const px = ((e.clientX - r.left) / r.width) * W;
          const wo = a + ((px - L[0]) / (L[L.length - 1] - L[0])) * 10 * k;
          if (k == 1) {
            const n = Math.round(wo);
            if (n == ziel) {
              ansage.innerHTML = "";
              ort.querySelector(".ma-ziffern").innerHTML = [...String(ziel).padStart(stellen, "0")]
                .map(c => `<span class="ja">${c}</span>`)
                .join("");
              ort.querySelector("[data-z]").disabled = true;
              svg.onclick = null;
              B.sag(
                "alba-jubelt",
                `Gefunden! Du hast ${MZ.wort(stellen)}mal gezielt, für jede Ziffer einmal.`,
              );
              B.weiter();
            } else {
              ansage.textContent =
                n >= a && n <= a + 10 ? `Das ist die ${de(n)}.` : "Tippe auf einen Strich.";
            }
            return dispatchEvent(new Event("resize"));
          }
          const i = Math.min(9, Math.max(0, Math.floor((wo - a) / k)));
          weg.push([a + i * k, k / 10]);
          neu();
          const [x, y] = weg[weg.length - 1];
          if (ziel < x || ziel >= x + 10 * y)
            ort.querySelector(".ma-ansage").textContent =
              `Hier gehen die Zahlen von ${de(x)} bis ${de(x + 10 * y)}. Liegt ${de(ziel)} wirklich dazwischen? Geh mit der Lupe zurück.`;
          dispatchEvent(new Event("resize"));
        };
        ort.querySelector("[data-z]").onclick = () => {
          weg.pop();
          neu();
          dispatchEvent(new Event("resize"));
        };
      };
      B.sag("deka", "Auf dem Zahlenstrahl hat jede Zahl genau einen Platz. Findest du ihn mit der Lupe?");
      B.tipp(
        "Lies die gesuchte Zahl von links. Jede Ziffer sagt dir, in welchen Abschnitt du als Nächstes schauen musst.",
      );
      neu();
    };
    ENTDECKEN.buehne(
      el,
      [
        suche(7342, 10000),
        suche(48050, 100000),
        (ort, B) => suche(z(100001, 999998), 1000000)(ort, B),
        (ort, B) => {
          B.sag(
            "alba",
            "Ist dir etwas aufgefallen? Jedes Mal kommt von links <b>eine Ziffer</b> dazu. Die erste Ziffer sagt dir ungefähr, wo die Zahl liegt, jede weitere macht es genauer.",
          );
          ort.innerHTML = `<p class="ma-ef">Denk dir eine sechsstellige Zahl aus. Zwischen welchen Strichen liegt sie bei der ersten, zweiten und dritten Lupe?</p>`;
        },
      ],
      gut,
    );
  });

  /* ---------- Die geheime Zahl ---------- */
  // Ham Ster denkt sich eine Zahl aus und sagt nach jedem Versuch nur „größer“ oder „kleiner“. Gelb ist auf dem Strahl, was
  // noch infrage kommt.
  ENTDECKEN.neu("versteck", (el, s, gut) => {
    const spiel = (ort, B, oben, danach) => {
      const ziel = z(Math.round(oben * 0.03), Math.round(oben * 0.97));
      const V = []; // Versuche
      let a = 0;
      let b = oben + 1; // die Zahl liegt zwischen a und b
      el.geheim = ziel; // für die Tests
      ort.innerHTML =
        '<div class="ma-versteck"></div><p class="ma-ansage" role="status"></p><form class="ma-form"><input type="text" inputmode="numeric" autocomplete="off" aria-label="Dein Versuch"><button type="submit">Raten</button></form><p class="ma-versuche"></p>';
      const ansage = ort.querySelector(".ma-ansage");
      const feld = ort.querySelector("input");
      const zeig = (text, gefunden) => {
        // Ist das gelbe Stück klein geworden, zeigt der Strahl nur noch die Umgebung
        let s = { von: 0, bis: oben, klein: oben / 20, gross: oben / 10 };
        for (let w = oben / 10; w > 9 && b - a <= w; w /= 10) {
          const von = Math.floor(a / w) * w;
          s = { von, bis: von + (b > von + w ? 2 * w : w), klein: w / 10, gross: w / 2 };
        }
        ort.querySelector(".ma-versteck").innerHTML = STRAHL.bild({
          ...s,
          farben: [[Math.max(a, s.von), Math.min(b, s.bis), "#ffe14d"]],
          marken: gefunden ? [[ziel, de(ziel)]] : [],
        });
        ansage.innerHTML = text;
        ort.querySelector(".ma-versuche").innerHTML = V.length
          ? `<b>${V.length} ${V.length == 1 ? "Versuch" : "Versuche"}:</b> ${V.map(n => `<span>${de(n)}</span>`).join("")}`
          : "";
        dispatchEvent(new Event("resize"));
      };
      const stand = () =>
        `Die Zahl ist ${a ? `größer als <b>${de(a)}</b>` : ""}${a && b <= oben ? " und " : ""}${b <= oben ? `kleiner als <b>${de(b)}</b>` : ""}.${a && b <= oben ? ` Kurz: <b>${de(a)} &lt; ? &lt; ${de(b)}</b>` : ""}`;
      ort.querySelector("form").onsubmit = e => {
        e.preventDefault();
        const n = MZ.lies(feld.value);
        feld.select();
        if (isNaN(n)) return zeig("Schreib eine Zahl ohne Komma hinein.");
        if (n < 1 || n > oben) return zeig(`Die Zahl liegt zwischen 1 und ${de(oben)}.`);
        if (n <= a || n >= b) return zeig(`${de(n)} kann es nicht sein. ${stand()}`);
        V.push(n);
        if (n == ziel) {
          a = ziel - 1;
          b = ziel + 1;
          ort.querySelectorAll("input, button").forEach(x => (x.disabled = true));
          zeig(`<b>${de(ziel)}</b> ist richtig!`, true);
          return danach(ziel, V.length);
        }
        if (n < ziel) a = n;
        else b = n;
        zeig(stand());
        feld.value = "";
      };
      zeig(`Die Zahl liegt zwischen 1 und ${de(oben)}.`);
      if (matchMedia("(hover:hover)").matches && el.closest(".folie:not([hidden])"))
        feld.focus({ preventScroll: true });
    };

    ENTDECKEN.buehne(
      el,
      [
        (ort, B) => {
          B.sag(
            "ham",
            "Ich denke mir eine Zahl zwischen 1 und <b>100</b> aus. Rate! Ich sage dir jedes Mal, ob meine Zahl größer oder kleiner ist.",
          );
          B.tipp("Schau auf den Strahl: Nur im gelben Stück kann die Zahl noch sein.");
          spiel(ort, B, 100, (ziel, n) => {
            B.sag(
              "ham-ups",
              `Erwischt! Es war die ${ziel}. Du hast ${n == 1 ? "nur einen Versuch" : n + " Versuche"} gebraucht.`,
            );
            B.weiter();
          });
        },
        (ort, B) => {
          B.sag(
            "alba",
            "Ich brauche nie mehr als <b>7 Versuche</b>, egal welche Zahl Ham Ster sich aussucht. Das ist kein Glück, sondern ein Trick.",
          );
          B.frage(
            {
              f: "Mit welcher Zahl fängt Alba immer an?",
              w: ["mit der 10", "mit der 50", "mit der 99"],
              a: 1,
              h: "Stell dir vor, Ham Ster sagt „kleiner“. Wie viele Zahlen bleiben dann noch übrig? Und wie viele bei „größer“?",
              l: "",
            },
            {
              danach() {
                B.sag(
                  "alba",
                  "Genau! Bei der 50 fällt immer die <b>Hälfte</b> weg, egal was Ham Ster sagt. Danach nehme ich wieder die Mitte von dem, was übrig ist.",
                );
                B.weiter("Das probiere ich aus");
              },
            },
          );
        },
        (ort, B) => {
          B.sag("ham", "Dann wird es eben schwerer: Meine neue Zahl liegt zwischen 1 und <b>1000</b>!");
          B.tipp("Nimm jedes Mal ungefähr die Mitte vom gelben Stück. Genau ausrechnen musst du sie nicht.");
          spiel(ort, B, 1000, (ziel, n) => {
            B.sag(
              "ham-ups",
              `${n > 10 ? `Die ${ziel}, nach ${n} Versuchen. Mit der Mitte sind es höchstens 10.` : `Die ${ziel}! Nur ${n == 1 ? "ein Versuch" : n + " Versuche"} bei tausend Zahlen?`}`,
            );
            B.weiter();
          });
        },
        (ort, B) => {
          B.sag(
            "ham-denkt",
            "Bei 100 Zahlen braucht Alba höchstens 7 Versuche, bei 1000 höchstens 10. Und wenn ich bis zu einer <b>Million</b> gehe?",
          );
          B.frage(
            {
              f: "Wie viele Versuche braucht Alba dann höchstens?",
              w: ["20", "1000", "10\u00a0000"],
              a: 0,
              h: "Eine Million ist 1000 · 1000. Nach 10 Versuchen bleiben davon noch ungefähr 1000 Zahlen übrig. Und wie geht es dann weiter?",
              l: "Nach 10 Versuchen bleiben ungefähr 1000 Zahlen übrig. Dafür braucht Alba noch einmal 10.",
            },
            {
              danach() {
                B.sag(
                  "alba-jubelt",
                  "Nur 20! <b>Kleiner</b> heißt auf dem Zahlenstrahl weiter links, <b>größer</b> heißt weiter rechts. Und wer die Mitte nimmt, halbiert jedes Mal, was noch übrig ist.",
                );
              },
            },
          );
        },
      ],
      gut,
    );
  });

  /* ---------- Muscheln packen ---------- */
  const ding = (was, n = 1, k = "") =>
    Array.from({ length: n }, () => `<img src="${B_}${was}.svg" alt="" class="ma-ding ${k}">`).join("");

  ENTDECKEN.neu("packen", (el, s, gut) => {
    const N = 234;
    const S = { m: N, b: 0, k: 0 };
    let tipp = 0;
    const haufen = (ort, knopf) => {
      // Jede Muschel liegt ein bisschen anders, sonst könnte man Reihen zählen
      const wirr = i => {
        const [a, b, c] = [1, 2, 3].map(k => (Math.abs(Math.sin(i * 127.1 * k + k) * 43758.5) % 1) - 0.5);
        return `rotate:${Math.round(a * 360)}deg;translate:${Math.round(b * 30)}px ${Math.round(c * 24)}px`;
      };
      ort.innerHTML = `<div class="ma-lager"><div><b>Kisten</b><div class="kisten">${ding("kiste", S.k)}</div></div><div><b>Beutel</b><div class="beutel${S.b > 9 ? " viele" : ""}">${ding("beutel", S.b)}</div></div><div class="lose"><b>einzelne Muscheln</b><div class="haufen">${Array.from({ length: S.m }, (_, i) => `<i style="${wirr(i)}"></i>`).join("")}</div></div></div><p class="pruefzeile">${knopf}</p>`;
    };
    ENTDECKEN.buehne(
      el,
      [
        (ort, B) => {
          B.sag("ham", "Schau mal, was ich am Strand gesammelt habe! Wie viele Muscheln sind das wohl?");
          haufen(ort, "");
          ort.querySelector(".pruefzeile").remove();
          ort.querySelectorAll(".ma-lager > div:not(.lose)").forEach(d => d.remove());
          ort.insertAdjacentHTML("beforeend", '<div class="ma-platz"></div>');
          B.frage(
            {
              f: "Schätze zuerst, ohne zu zählen.",
              art: "vermutung",
              h: "Zähle zehn Muscheln ab. Wie viel Platz brauchen sie? Wie oft passt dieser Platz in den ganzen Haufen?",
            },
            {
              platz: ort.querySelector(".ma-platz"),
              danach(_, n) {
                tipp = n;
                B.weiter("Und jetzt zählen!");
              },
            },
          );
        },
        (ort, B) => {
          B.sag(
            "deka",
            "Einzeln zählen? Da verzählt man sich bei jeder Welle. Ich habe zehn Beine, ich packe immer <b>zehn</b> zusammen.",
          );
          B.tipp("Pack so lange, bis nirgends mehr zehn gleiche Dinge liegen.");
          let mal = 0;
          const zeig = () => {
            const wohin = S.m > 9 ? "beutel" : S.b > 9 ? "kiste" : "";
            haufen(
              ort,
              wohin
                ? `<button type="button" data-p>${wohin == "beutel" ? "10 Muscheln in einen Beutel" : "10 Beutel in eine Kiste"}</button>${mal > 1 && wohin == "beutel" ? '<button type="button" class="hell" data-alle>Alle auf einmal packen</button>' : ""}`
                : "",
            );
            const packe = () => {
              if (wohin == "beutel") {
                S.m -= 10;
                S.b++;
              } else {
                S.b -= 10;
                S.k++;
              }
              mal++;
            };
            ort.querySelector("[data-p]")?.addEventListener("click", () => {
              packe();
              zeig();
              ort.querySelector("[data-p]")?.focus({ preventScroll: true });
            });
            ort.querySelector("[data-alle]")?.addEventListener("click", () => {
              while (S.m > 9) packe();
              zeig();
            });
            if (!wohin) {
              B.sag("deka-jubelt", "Fertig gepackt! Jetzt kann man es auf einen Blick sehen.");
              B.weiter("Wie viele sind es?");
            } else if (S.m < 10 && S.k == 0) {
              B.sag(
                "deka",
                "Schon besser. Aber 23 Beutel sind immer noch viele. Zehn davon passen in eine Kiste.",
              );
            }
            dispatchEvent(new Event("resize"));
          };
          zeig();
        },
        (ort, B) => {
          B.sag("alba", "Zwei Kisten, drei Beutel, vier einzelne. Wie viele Muscheln sind das zusammen?");
          haufen(ort, "");
          ort.querySelector(".pruefzeile").outerHTML = '<div class="ma-platz"></div>';
          B.frage(
            {
              f: "",
              a: N,
              h: "In einem Beutel sind 10 Muscheln. Und in einer Kiste mit zehn Beuteln?",
              x: [
                [
                  9,
                  "9 ist die Zahl der Dinge, die du siehst. Wie viele Muscheln stecken in einer Kiste, wie viele in einem Beutel?",
                ],
              ],
              l: "2 · 100 + 3 · 10 + 4 = 234",
            },
            {
              platz: ort.querySelector(".ma-platz"),
              danach() {
                const d = Math.abs(tipp - N);
                B.sag(
                  "ham",
                  `234! ${tipp ? (d == 0 ? "Genau das hast du geschätzt. Hexerei!" : `Du hast ${de(tipp)} geschätzt, das war um ${de(d)} daneben.`) : ""} 2, 3, 4: Man liest die Zahl einfach ab.`,
                );
                B.weiter();
              },
            },
          );
        },
        (ort, B) => {
          B.sag(
            "ham",
            "Mein zweiter Haufen ist auch gepackt: drei Kisten, kein Beutel, fünf einzelne. Ich schreibe ins Logbuch: <b>35</b>.",
          );
          Object.assign(S, { k: 3, b: 0, m: 5 });
          haufen(ort, "");
          ort.querySelector(".pruefzeile").outerHTML = '<div class="ma-platz"></div>';
          B.frage(
            {
              f: "Was gehört wirklich ins Logbuch?",
              a: 305,
              h: "Rechne nach: Eine Kiste hat 100 Muscheln.",
              x: [[35, "35 wären drei Beutel und fünf Muscheln. Ham Ster hat aber drei Kisten."]],
              l: "3 · 100 + 0 · 10 + 5 = 305",
            },
            {
              platz: ort.querySelector(".ma-platz"),
              danach() {
                B.sag(
                  "ham-ups",
                  "Ups. Ohne die <b>0</b> rutscht die 3 zu den Beuteln. Die Null hält den Platz frei!",
                );
                B.weiter();
              },
            },
          );
        },
        (ort, B) => {
          B.sag("deka", "Und wenn es noch mehr wird? Zehn Kisten kommen in einen großen Container.");
          B.frage(
            {
              f: "Wie viele Muscheln passen in einen Container?",
              a: 1000,
              h: "In jeder Kiste sind 100 Muscheln. Der Container hat zehn Kisten.",
              l: "10 · 100 = 1000",
            },
            {
              danach() {
                B.sag(
                  "deka-jubelt",
                  "1, 10, 100, 1000 … Zehn gehören immer zusammen. Und was die Ziffer wert ist, sagt dir ihr <b>Platz</b>.",
                );
              },
            },
          );
        },
      ],
      gut,
    );
  });

  /* ---------- Ziffernkarten ---------- */
  ENTDECKEN.neu("karten", (el, s, gut) => {
    const D = [7, 0, 3, 9, 4];
    // Wie viele Ziffern stimmen von links aus schon?
    const soweit = (n, ziel) => {
      const k = [...String(ziel)].findIndex((c, i) => String(n)[i] != c);
      return k == 1
        ? "Die erste Ziffer passt schon. "
        : k > 1
          ? `Die ersten ${["", "", "zwei", "drei"][k]} Ziffern passen schon. `
          : "";
    };
    const lege = (auftrag, ziel, hinweis, wer, danach) => (ort, B) => {
      B.sag(...wer);
      B.tipp("Überleg zuerst, welche Karte ganz links liegen soll. Diese Stelle ist am meisten wert.");
      let L = [];
      const zeig = (meldung = "") => {
        ort.innerHTML = `<p class="ma-ef">${auftrag}</p><div class="ma-karten ablage">${D.map((_, i) => (L[i] == null ? '<span class="ma-frei"></span>' : `<button type="button" data-weg="${i}" aria-label="${D[L[i]]} zurücknehmen">${D[L[i]]}</button>`)).join("")}</div><div class="ma-karten">${D.map((c, i) => `<button type="button" data-i="${i}" ${L.includes(i) ? "disabled" : ""}>${c}</button>`).join("")}</div><div class="pruefzeile"><button type="button" class="pr" ${L.length < 5 ? "disabled" : ""}>Prüfen</button><button type="button" class="hell" data-neu ${L.length ? "" : "disabled"}>Neu legen</button></div><div class="ma-echo" role="status">${meldung}</div>`;
        ort.querySelectorAll("[data-i]").forEach(
          b =>
            (b.onclick = () => {
              L.push(+b.dataset.i);
              zeig();
            }),
        );
        ort.querySelectorAll("[data-weg]").forEach(
          b =>
            (b.onclick = () => {
              L.splice(+b.dataset.weg, 1);
              zeig();
            }),
        );
        ort.querySelector("[data-neu]").onclick = () => {
          L = [];
          zeig();
        };
        ort.querySelector(".pr").onclick = () => {
          const n = +L.map(i => D[i]).join("");
          if (n == ziel) {
            ort.querySelectorAll("button").forEach(b => (b.disabled = true));
            ort.querySelectorAll(".ablage button").forEach(b => b.classList.add("ja"));
            B.sag(...danach);
            B.weiter();
          } else {
            zeig(`<p class="ma-hinweis falsch">${hinweis(n, D[L[0]] == 0)}</p>`);
          }
        };
        dispatchEvent(new Event("resize"));
      };
      zeig();
    };
    ENTDECKEN.buehne(
      el,
      [
        lege(
          "Leg die <b>größte</b> Zahl. Benutze alle fünf Karten.",
          97430,
          n =>
            `${de(n)} geht noch größer. ${soweit(n, 97430) || "Welche Ziffer bringt ganz vorn am meisten?"}`,
          [
            "alba",
            "Fünf Karten, eine Zahl. Tippe die Karten der Reihe nach an. Liegt eine falsch, tippe sie oben noch einmal an.",
          ],
          ["alba", "97 430! Ganz vorn zählt jede Ziffer zehntausendmal. Dort lohnt sich die 9 am meisten."],
        ),
        lege(
          "Leg die <b>kleinste fünfstellige</b> Zahl.",
          30479,
          (n, null_) =>
            null_
              ? `Mit der 0 vorn ist das nur ${de(n)}, also vierstellig. Was darf vorn stehen?`
              : `${de(n)} geht noch kleiner. ${soweit(n, 30479) || "Vorn soll die kleinste Ziffer stehen, die nicht 0 ist."}`,
          ["ham", "Kinderleicht! Da fange ich einfach mit der 0 an. Oder?"],
          ["ham-ups", "30 479. Vorn darf keine 0 stehen, aber gleich dahinter ist sie Gold wert."],
        ),
        lege(
          "Leg die Zahl, die am <b>nächsten bei 40 000</b> liegt.",
          39740,
          (n, null_) =>
            null_
              ? `Mit der 0 vorn ist das nur ${de(n)}.`
              : `Deine Zahl ist ${de(Math.abs(n - 40000))} von 40 000 entfernt. Es geht noch näher. ${n > 40000 ? "Probier es auch von unten!" : ""}`,
          ["deka-denkt", "Jetzt wird es knifflig. Man kann von oben oder von unten kommen."],
          [
            "deka-jubelt",
            "39 740 ist nur 260 entfernt. Von oben kommt man mit 40 379 nicht so nah heran, da sind es 379.",
          ],
        ),
        (ort, B) => {
          B.sag(
            "alba-jubelt",
            "Dieselben fünf Karten, drei ganz verschiedene Zahlen. Auf den <b>Platz</b> kommt es an!",
          );
          ort.innerHTML = `<p class="ma-ef">Wie viel ist die 9 jedes Mal wert?</p><ul class="ma-werte"><li><span><b>9</b>7 430</span><i>90 000</i></li><li><span>30 47<b>9</b></span><i>9</i></li><li><span>3<b>9</b> 740</span><i>9000</i></li></ul>`;
        },
      ],
      gut,
    );
  });

  /* ---------- Wo kippt es? ---------- */
  ENTDECKEN.neu("kipp", (el, s, gut) => {
    let tipp = null;
    const BLAU = "#8ed6f8";
    const ROT = "#ffc078";
    ENTDECKEN.buehne(
      el,
      [
        (ort, B) => {
          B.sag(
            "alba",
            "Am Hafen hängt eine Tafel mit den Kranichen von heute, immer <b>auf Tausender gerundet</b>. Gestern waren es 4200, auf der Tafel stand „rund 4000“.",
          );
          ort.innerHTML =
            '<div class="ma-schild"><span>rund</span><b>4000</b><span>Kraniche</span></div><div class="ma-platz"></div>';
          B.frage(
            {
              f: "Ab welcher Zahl muss „rund 5000“ auf der Tafel stehen? Was vermutest du?",
              art: "vermutung",
              h: "Falsch machen kannst du hier nichts. Wie viele Kraniche müssten es sein, damit 5000 besser passt als 4000?",
            },
            {
              platz: ort.querySelector(".ma-platz"),
              danach(_, n) {
                tipp = n;
                B.weiter("Ausprobieren");
              },
            },
          );
        },
        (ort, B) => {
          B.sag(
            "deka",
            "Zieh das Fähnchen hin und her. Die Tafel zeigt immer den Tausender, der näher liegt. Wo wechselt sie?",
          );
          ort.innerHTML =
            '<div class="ma-zweit"><div class="ma-schild"></div><p class="ma-weit"></p></div><div class="ma-strahlort"></div><div class="ma-platz"></div>';
          const schild = ort.querySelector(".ma-schild");
          const weit = ort.querySelector(".ma-weit");
          const war = new Set(); // diese Zahlen sind schon eingefärbt
          let zuletzt = 4200;
          const g = STRAHL.setzen(
            ort.querySelector(".ma-strahlort"),
            { von: 4000, bis: 5000, klein: 50, gross: 500, zahlen: [4000, 5000] },
            {
              name: "heute",
              start: 4200,
              rast: 10,
              neu(w) {
                // Die Maus springt manchmal über Zahlen hinweg
                for (let v = Math.min(w, zuletzt); v <= Math.max(w, zuletzt); v += 10) war.add(v);
                zuletzt = w;
                zeig(w);
              },
            },
          );
          const zeig = w => {
            const a = w - 4000;
            const b = 5000 - w;
            schild.innerHTML =
              a == b
                ? "<span>rund</span><b>?</b><span>Kraniche</span>"
                : `<span>rund</span><b>${a < b ? 4000 : 5000}</b><span>Kraniche</span>`;
            schild.classList.toggle("auf", a > b);
            weit.innerHTML = `Heute sind es <b>${de(w)}</b>.<br>Bis 4000 sind es ${de(a)}, bis 5000 sind es ${de(b)}.`;
            g?.faerbe(
              [...war].map(x => [
                Math.max(4000, x - 5.5),
                Math.min(5000, x + 5.5),
                x < 4500 ? BLAU : x > 4500 ? ROT : "#11181b",
              ]),
            );
          };
          zeig(4200);
          B.frage(
            {
              f: "Bei welcher Zahl ist es genau unentschieden?",
              a: 4500,
              h: "Schieb das Fähnchen langsam und lies mit: Wo ist es bis 4000 genauso weit wie bis 5000?",
              l: "Genau in der Mitte zwischen 4000 und 5000 liegt 4500.",
            },
            {
              platz: ort.querySelector(".ma-platz"),
              danach() {
                B.sag(
                  "alba",
                  `${tipp == 4500 ? "Du hattest recht! " : ""}4500 ist von beiden gleich weit weg. Darum hat man sich geeinigt: <b>Ab der Mitte wird aufgerundet.</b>`,
                );
                B.weiter();
              },
            },
          );
        },
        (ort, B) => {
          B.sag(
            "ham-denkt",
            "Ist die Mitte immer 4500? Nein, oder? Es kommt ja darauf an, auf welche Stelle man rundet.",
          );
          ort.innerHTML = `<div class="ma-doppelt">${STRAHL.bild({ von: 470, bis: 480, klein: 1, gross: 10, zahlen: [470, 480] })}${STRAHL.bild({ von: 80000, bis: 90000, klein: 1000, gross: 10000, zahlen: [80000, 90000] })}</div><div class="ma-platz"></div>`;
          B.frage(
            {
              f: "Wo kippt es hier? Ab welcher Zahl wird aufgerundet?",
              art: "zahlen",
              felder: [
                ["zwischen 470 und 480", 475],
                ["zwischen 80 000 und 90 000", 85000],
              ],
              h: "Gesucht ist jedes Mal die Mitte.",
              l: "475 liegt in der Mitte zwischen 470 und 480, 85 000 in der Mitte zwischen 80 000 und 90 000.",
            },
            { platz: ort.querySelector(".ma-platz"), danach: () => B.weiter() },
          );
        },
        (ort, B) => {
          B.sag(
            "deka",
            "4<b>5</b>00, 47<b>5</b>, 8<b>5</b> 000. Da gibt es doch einen Trick, mit dem man ohne Zahlenstrahl auskommt!",
          );
          B.frage(
            {
              f: "Welche Ziffer verrät dir, ob auf- oder abgerundet wird?",
              w: [
                "die Ziffer direkt rechts von der Stelle, auf die man rundet",
                "immer die letzte Ziffer der Zahl",
                "immer die erste Ziffer der Zahl",
              ],
              a: 0,
              h: "Probier es an 4712 aus. Auf Tausender gerundet sind das 5000. Welche Ziffer war schuld?",
            },
            {
              danach() {
                B.sag("deka-jubelt", "Du hast den Trick gefunden. Ob der Kiwi im Video ihn auch kennt?");
              },
            },
          );
        },
      ],
      gut,
    );
  });
}
