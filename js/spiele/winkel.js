/* Winkel schätzen am Krokodilmaul: abwechselnd schätzen (Zahl am Regler einstellen) und einstellen (Maul
   aufziehen). Acht Runden, je Runde bis zu drei Sterne. */
SPIELE.neu({
  id: "winkel",
  fach: "m",
  titel: "Krokodilwinkel",
  stufe: "Klasse 5 bis 7",

  start(S) {
    const { z, aus, misch } = ZUFALL;
    const RUNDEN = 8;
    const X = 300;
    const Y = 262;

    const STUFEN = [
      [
        "Leicht",
        "bekannte Winkel",
        () => misch([30, 45, 60, 90, 120, 135, 150, 180, 20, 160]).slice(0, RUNDEN),
      ],
      [
        "Mittel",
        "Zehnerschritte",
        () => misch(Array.from({ length: 16 }, (_, i) => 20 + i * 10)).slice(0, RUNDEN),
      ],
      [
        "Schwer",
        "alle Winkel",
        () =>
          Array.from(
            { length: RUNDEN },
            (_, i) => 10 + Math.floor(((i + Math.random()) * 170) / RUNDEN),
          ).sort(() => Math.random() - 0.5),
      ],
    ];

    let stufe = 0;
    let n = 0;
    let summe = 0;
    let W = [];
    let w = 0;
    const pol = (r, g) =>
      `${(X + r * Math.cos((g * Math.PI) / 180)).toFixed(1)} ${(Y - r * Math.sin((g * Math.PI) / 180)).toFixed(1)}`;
    const zahn = (x, y, h) =>
      `<path d="M${x - 9} ${y}L${x} ${y + h} ${x + 9} ${y}Z" fill="#fff" stroke-width="2.5"/>`;

    // Krokodil: Kiefergelenk bei (X|Y), Unterkiefer waagrecht nach rechts, Oberkiefer dreht sich um das
    // Gelenk
    const kroko = `<svg viewBox="0 -36 640 456" preserveAspectRatio="xMidYMax meet" class="kroko" role="img" aria-label="Krokodil von der Seite mit offenem Maul"><path d="M-900 356Q160 336 330 352T1600 346V460H-900Z" fill="#e9cf8f"/><path d="M-900 392Q200 376 420 392T1600 386V460H-900Z" fill="#7cc3e6"/>
<g stroke="#111" stroke-width="4" stroke-linejoin="round" stroke-linecap="round">
<path d="M-120 306Q40 196 150 200Q236 200 ${X} ${Y}L${X} 330Q250 352 150 348Q40 346 -120 306Z" fill="#6fb23a"/><path d="M20 226l14-22 14 14 14-22 14 16 15-20 14 18 16-18 13 18 16-16 13 20" fill="#4e8f27"/>
<path d="M60 330Q58 372 40 384H92Q104 366 104 340ZM206 338Q206 374 190 386H244Q254 366 252 334Z" fill="#5da030"/><path d="M-30 325Q90 346 180 342Q250 342 ${X} 322" fill="none" stroke="#dff0b8" stroke-width="9"/>
<path d="M${X - 34} ${Y + 6}Q${X - 20} ${Y - 6} ${X} ${Y}H${X + 262}Q${X + 286} ${Y + 4} ${X + 282} ${Y + 26}Q${X + 276} ${Y + 46} ${X + 236} ${Y + 50}Q${X + 90} ${Y + 66} ${X - 30} ${Y + 70}Z" fill="#6fb23a"/><path d="M${X} ${Y}H${X + 250}Q${X + 120} ${Y + 22} ${X} ${Y}Z" fill="#e8848c" stroke-width="2.5"/>
${[60, 104, 148, 192, 236].map(d => zahn(X + d, Y + 3, -22)).join("")}
<g class="oberkiefer"><path d="M${X} ${Y}H${X + 250}Q${X + 120} ${Y - 20} ${X} ${Y}Z" fill="#c9545f" stroke-width="2.5"/>${[82, 126, 170, 214].map(d => zahn(X + d, Y - 3, 22)).join("")}
<path d="M${X} ${Y}Q${X - 26} ${Y - 16} ${X - 18} ${Y - 46}Q${X - 4} ${Y - 92} ${X + 44} ${Y - 80}Q${X + 66} ${Y - 74} ${X + 76} ${Y - 52}Q${X + 160} ${Y - 46} ${X + 212} ${Y - 44}Q${X + 222} ${Y - 64} ${X + 246} ${Y - 58}Q${X + 286} ${Y - 46} ${X + 282} ${Y - 14}Q${X + 278} ${Y} ${X + 262} ${Y}Z" fill="#7dbf45"/>
<ellipse cx="${X + 30}" cy="${Y - 58}" rx="17" ry="18" fill="#fff"/><circle cx="${X + 36}" cy="${Y - 56}" r="7.5" fill="#111"/><circle cx="${X + 250}" cy="${Y - 42}" r="4.5" fill="#111" stroke="none"/><path d="M${X + 96} ${Y - 28}h14M${X + 126} ${Y - 36}h12M${X + 156} ${Y - 26}h14M${X + 190} ${Y - 32}h10" stroke="#4e8f27" stroke-width="5"/></g>
<g class="messer"></g><path class="bogen" fill="#ffd21fb0" stroke-width="4"/><path class="schenkel" fill="none" stroke-width="7"/><circle cx="${X}" cy="${Y}" r="8" fill="#d8342a"/></g></svg>`;

    const stelle = g => {
      w = g;
      S.$(".oberkiefer").setAttribute("transform", `rotate(${-g} ${X} ${Y})`);
      S.$(".bogen").setAttribute(
        "d",
        `M${X} ${Y}L${pol(74, 0)}A74 74 0 0 0 ${pol(74, Math.min(g, 179.99))}Z`,
      );
      S.$(".schenkel").setAttribute("d", `M${pol(286, 0)}L${X} ${Y}L${pol(286, g)}`);
    };

    const winkelmesser = (soll, ist) => {
      S.$(".messer").innerHTML =
        `<path d="M${pol(214, 0)}A214 214 0 0 0 ${pol(214, 180)}Z" fill="#ffffffa6" stroke-width="3"/>${Array.from({ length: 37 }, (_, i) => `<path d="M${pol(i % 2 ? 204 : i % 6 ? 198 : 190, i * 5)}L${pol(214, i * 5)}" stroke-width="${i % 6 ? 2 : 3.5}"/>`).join("")}${ist == null ? "" : `<path d="M${X} ${Y}L${pol(240, ist)}" stroke="#d8342a" stroke-width="5" stroke-dasharray="10 9"/>`}<path d="M${X} ${Y}L${pol(240, soll)}" stroke="#1f6b0f" stroke-width="6"/>${[30, 60, 90, 120, 150].map(g => `<text x="${pol(172, g).split(" ")[0]}" y="${+pol(172, g).split(" ")[1] + 7}">${g}°</text>`).join("")}`;
    };

    function anfang() {
      S.stand("");
      S.brett(
        `<img class="deko" src="bilder/spiele/winkel.svg" alt="">`,
        `<h2 tabindex="-1">Wie weit reißt das Krokodil sein Maul auf?</h2><p>Einmal schätzt du den Winkel, einmal ziehst du das Maul selbst so weit auf, wie es dasteht. Je genauer, desto mehr Sterne.</p>${SPIELE.wahl(
          "stufe",
          "Wie schwer?",
          STUFEN.map((s, i) => [i, s[0], s[1]]),
          stufe,
        )}<p class="knoepfe"><button type="button" class="los">Los geht’s</button></p>`,
        "#dff0b8",
      );
      S.$(".los").onclick = () => {
        stufe = +S.gewaehlt("stufe");
        neu();
      };
    }

    function neu() {
      n = 0;
      summe = 0;
      W = STUFEN[stufe][2]();
      runde();
    }

    const art = g =>
      g < 90 ? "spitz" : g == 90 ? "ein rechter Winkel" : g < 180 ? "stumpf" : "ein gestreckter Winkel";

    const stand = () =>
      S.stand(
        `<span>Runde ${n + 1} von ${RUNDEN}</span><span aria-label="${summe} Sterne">${SPIELE.reihe("stern", 1, 1)} ${summe}</span>`,
      );

    function runde() {
      const soll = W[n];
      const raten = n % 2 == 0;
      stand();
      S.brett(
        `<p class="nummer"><b>${raten ? "Schätzen" : "Einstellen"}</b></p>${raten ? '<h2 tabindex="-1">Wie groß ist der Winkel?</h2>' : ""}<p class="riesenzahl">${raten ? "0" : soll}°</p><p class="schieb">${raten ? "Stell deine Schätzung mit dem Regler ein." : "Zieh das Maul am Oberkiefer oder mit dem Regler so weit auf."}</p><p class="knoepfe"><button type="button" class="hilfe">Hilfe</button></p><p class="tipp" role="status"></p>`,
        `<div class="bildfeld">${kroko}</div><div class="unten"><label class="zug"><span>${raten ? "Schätzung" : "Maul öffnen"}</span><input type="range" min="0" max="180" value="${raten ? 0 : 12}"></label><p class="meldung" role="status"></p><button type="button" class="weiter">${raten ? "Prüfen" : "Fertig"}</button></div>`,
        "#dff0b8",
        "buehne",
      );
      stelle(raten ? soll : 12);
      const K = S.$(".weiter");
      const R = S.$("input[type=range]");
      const svg = S.$(".kroko");
      S.$(".hilfe").onclick = () => {
        S.$(".messer").innerHTML =
          `<path d="M${X} ${Y}L${pol(230, 90)}M${X} ${Y}L${pol(230, 45)}M${X} ${Y}L${pol(230, 135)}" stroke="#1766b0" stroke-width="4" stroke-dasharray="10 9"/><text x="${X}" y="${Y - 238}">90°</text>`;
        S.$(".tipp").textContent =
          "Die gestrichelten Linien zeigen 45°, 90° und 135°. Liegt der Winkel darüber oder darunter?";
        S.$(".hilfe").disabled = true;
      };
      const werten = ist => {
        const ab = Math.abs(ist - soll);
        const P = ab <= 3 ? 3 : ab <= 8 ? 2 : ab <= 15 ? 1 : 0;
        summe += P;
        stand();
        winkelmesser(soll, ist == soll ? null : ist);
        S.$(".hilfe").hidden = true;
        S.$(".tipp").textContent = "";
        S.$(".schieb").textContent = "";
        svg.classList.add("fertig");
        S.$(".meldung").className = "meldung " + (P ? "gut" : "falsch");
        S.$(".meldung").innerHTML =
          `${SPIELE.reihe("stern", P, 3)} <b>${["Das war zu weit weg.", "Die Richtung stimmt.", "Fast genau!", "Volltreffer!"][P]}</b> ${ab ? `${raten ? "Es sind" : "Dein Winkel hat"} ${raten ? soll : ist}°, ${raten ? "du hast " + ist + "° geschätzt" : "gesucht waren " + soll + "°"}.` : ""} Der Winkel ist ${art(soll)}.`;
        R.disabled = true;
        K.textContent = n + 1 < RUNDEN ? "Weiter" : "Zum Ergebnis";
        K.onclick = () => {
          n++;
          if (n < RUNDEN) {
            runde();
          } else {
            schluss();
          }
        };
        K.focus({ preventScroll: true });
      };
      R.focus({ preventScroll: true });
      R.onkeydown = e => {
        if (e.key == "Enter") {
          e.preventDefault();
          K.click();
        }
      };
      K.onclick = () => {
        svg.classList.remove("ziehbar");
        werten(+R.value);
      };
      if (raten) {
        R.oninput = () => {
          S.$(".riesenzahl").textContent = R.value + "°";
        };
      } else {
        R.oninput = () => stelle(+R.value);
        let zieht = false;
        const nach = e => {
          const p = new DOMPoint(e.clientX, e.clientY).matrixTransform(svg.getScreenCTM().inverse());
          let g = (Math.atan2(Y - p.y, p.x - X) * 180) / Math.PI;
          if (g < 0) g = g < -90 ? 180 : 0;
          g = Math.round(g);
          R.value = g;
          stelle(g);
        };
        svg.classList.add("ziehbar");
        svg.onpointerdown = e => {
          if (R.disabled) return;
          zieht = true;
          svg.setPointerCapture(e.pointerId);
          nach(e);
        };
        svg.onpointermove = e => {
          if (zieht && !R.disabled) nach(e);
        };
        svg.onpointerup = svg.onpointercancel = () => (zieht = false);
      }
    }

    function schluss() {
      const m = RUNDEN * 3;
      S.stand("");
      S.brett(
        `<img class="deko" src="bilder/spiele/winkel.svg" alt="">`,
        `<h2 tabindex="-1">${summe >= 20 ? "Ein Auge wie ein Winkelmesser!" : summe >= 12 ? "Gutes Augenmaß!" : "Das Krokodil gähnt gern noch einmal."}</h2><p class="gross-text">Du hast <b>${summe} von ${m} Sternen</b> geholt.</p><p>${summe >= 18 && stufe < 2 ? `Probier jetzt die Stufe „${STUFEN[stufe + 1][0]}“.` : "Tipp: Vergleiche zuerst mit einem rechten Winkel (90°). Ist es mehr oder weniger? Wie nah ist es an der Hälfte, also an 45°?"}</p>
  <p class="knoepfe"><button type="button" class="los">Noch einmal</button>${stufe < 2 ? '<button type="button" class="hell mehr">Eine Stufe schwerer</button>' : ""}<button type="button" class="hell aus">Auswahl</button></p>`,
        "#dff0b8",
      );
      S.$(".los").onclick = neu;
      S.$(".aus").onclick = anfang;
      if (S.$(".mehr")) {
        S.$(".mehr").onclick = () => {
          stufe++;
          neu();
        };
      }
      S.$("h2").focus({ preventScroll: true });
    }

    anfang();
  },
});
