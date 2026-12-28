/* Tipptrainer: Zehnfingersystem in zwölf Übungen. LEKTIONEN: [Name, neue Tasten, Wörter oder Sätze]. Die
   Wörter benutzen nur Tasten, die schon dran waren. */
SPIELE.neu({
  id: "tippen",
  fach: "i",
  titel: "Tipptrainer",
  stufe: "ab Klasse 6",

  start(S) {
    const { aus, misch, z } = ZUFALL;

    const LEKTIONEN = [
      ["Grundstellung", "asdfjklö", "das als all fall falls fass lass ja öl kalk saal skala salsa fad ass"],
      [
        "e und i",
        "ei",
        "die sie eis leise kleid lied seil leid feile seife diese eile idee klasse esel elf keks kiesel fliese edel liefe dies",
      ],
      [
        "r und u",
        "ru",
        "aus lauf feuer drei frei kreide sauer feier leder kurse frau faul raus erde feder rudel dauer frisur reise",
      ],
      [
        "g und h",
        "gh",
        "haus jagd held segel kugel regal frage hase hilfe gerade hagel glas gras ruhig hölle geige gefahr",
      ],
      [
        "t und z",
        "tz",
        "zeit salz katze tiger zahl herz tafel heft stift gesetz zettel tasse kreuz letzte sitzt kratzt gestreift",
      ],
      [
        "w und o",
        "wo",
        "wort wolke tor rot auto wasser wald foto hose dose gewitter roller sofort zwei worte erholt wolle",
      ],
      [
        "b, n, m und v",
        "bnmv",
        "baum name vier sieben bruder nebel bremse volumen morgen banane winter sommer abend vogel november blume",
      ],
      [
        "c, x, y und Komma",
        "cxy,.-",
        "schule licht tasche sechs fuchs hexe text tisch kuchen xylofon hobby macht nichts noch rechnen yacht",
      ],
      [
        "p, q, ä, ü und ß",
        "pqäüß",
        "quelle quadrat papier apfel spiel käse bär tür fünf straße groß gemüse computer programm süß prüfen quer",
      ],
      [
        "Große Buchstaben",
        "ABDFGHJKLMNRSTW",
        "Der Hund bellt.|Anna lernt Mathe.|Paul spielt Fußball.|Im Winter liegt Schnee.|Das Eichhörnchen sammelt Nüsse.|Unser Lehrer erklärt den Kreis.|Heute backen wir einen Kuchen.",
      ],
      [
        "Ganze Sätze",
        "",
        "Ein Programm besteht aus vielen kleinen Befehlen.|Speichere deine Datei, bevor du den Computer ausschaltest.|Ein gutes Passwort ist lang und kein Wort aus dem Wörterbuch.|In der Tabelle steht in jeder Zelle eine Zahl oder ein Text.|Mit zehn Fingern schreibst du schneller und musst nicht auf die Tasten schauen.",
      ],
      [
        "Zahlen",
        "0123456789",
        "Wir haben 28 Stühle und 14 Tische.|Die Pause dauert 15 Minuten.|Am 24.12. beginnen die Ferien.|Klasse 8 trifft sich um 9:30 Uhr in Raum 107.|3 mal 7 ist 21 und 6 mal 8 ist 48.",
      ],
    ];

    // Tastatur: Zeichen, Zeichen mit Umschalttaste, Finger (0 = linker kleiner Finger … 9 = rechter kleiner
    // Finger)
    const REIHEN = [
      ["1!0", '2"1', "3§2", "4$3", "5%3", "6&6", "7/6", "8(7", "9)8", "0=9", "ß?9"],
      ["qQ0", "wW1", "eE2", "rR3", "tT3", "zZ6", "uU6", "iI7", "oO8", "pP9", "üÜ9", "+*9"],
      ["aA0", "sS1", "dD2", "fF3", "gG3", "hH6", "jJ6", "kK7", "lL8", "öÖ9", "äÄ9", "#'9"],
      ["<>0", "yY0", "xX1", "cC2", "vV3", "bB3", "nN6", "mM6", ",;7", ".:8", "-_9"],
    ];

    const FINGER = {
      0: "linker kleiner Finger",
      1: "linker Ringfinger",
      2: "linker Mittelfinger",
      3: "linker Zeigefinger",
      4: "Daumen",
      6: "rechter Zeigefinger",
      7: "rechter Mittelfinger",
      8: "rechter Ringfinger",
      9: "rechter kleiner Finger",
    };

    const ORT = {};

    REIHEN.flat().forEach(t => {
      const f = +t[2];
      ORT[t[0]] = [t[0], f, false];
      ORT[t[1]] = [t[0], f, true];
    });

    ORT[" "] = [" ", 4, false];
    let l = 0;
    let text = "";
    let i = 0;
    let fehler = 0;
    let T0 = 0;
    let falsch = {};
    let laeuft = false;
    let takt = 0;
    let eigene = null;
    let fertig = new Set();
    const kurz = t => (t == " " ? "Leertaste" : t);

    // Übungstext: erst die neuen Tasten in kleinen Gruppen, dann Wörter
    function baue(l) {
      const [, neu, W] = LEKTIONEN[l];
      if (W.includes("|")) {
        const L = misch(W.split("|"));
        let t = "";
        while (L.length && (t + L[0]).length < 130) t += (t ? " " : "") + L.shift();
        return t;
      }
      const alt = l
        ? LEKTIONEN.slice(0, l)
            .map(x => x[1])
            .join("")
            .split("")
            .filter(c => /[a-zö]/.test(c))
        : [];
      const T = neu.split("").filter(c => /[a-zäöüß]/.test(c));
      const G = [];
      if (l == 0) {
        G.push(
          ..."fff jjj ddd kkk sss lll aaa ööö fj dk sl aö".split(" "),
          ...misch(["asdf", "jklö", "fjdk", "slaö"]).slice(0, 2),
        );
      } else {
        for (const c of T) G.push(c.repeat(3));
        for (let k = 0; k < 4; k++) G.push(misch([aus(T), aus(T), aus(alt)]).join(""));
      }
      const woerter = misch(W.split(" "));
      let t = G.join(" ");
      for (const w of woerter) {
        if (t.length > 105) break;
        t += (l == 7 && /\w{4}$/.test(t) ? ", " : " ") + w;
      }
      return l == 7 ? t + "." : t;
    }

    const drill = T => {
      const v = "aeiou".split("");
      const G = [];
      for (let k = 0; k < 14; k++) {
        G.push(
          misch([aus(T), aus(T), aus(v), aus(T)])
            .slice(0, z(3, 4))
            .join(""),
        );
      }
      return T.map(t => t.repeat(3)).join(" ") + " " + G.join(" ");
    };

    const tastatur = () =>
      `<div class="tastatur" aria-hidden="true">${REIHEN.map((R, r) => `<div class="r${r}">${r == 3 ? '<i class="um links-um">⇧</i>' : ""}${R.map(t => `<i data-c="${t[0].replace('"', "&quot;")}" class="fi${t[2]}${"fj".includes(t[0]) ? " fuehl" : ""}">${/[a-zäöü]/.test(t[0]) ? t[0].toUpperCase() : t[0]}</i>`).join("")}${r == 3 ? '<i class="um rechts-um">⇧</i>' : ""}</div>`).join("")}<div class="r4"><i data-c=" " class="fi4"></i></div></div>`;

    function anfang() {
      clearInterval(takt);
      laeuft = false;
      S.stand("");
      S.brett(
        `<img class="deko" src="bilder/spiele/tippen.svg" alt="">`,
        `<h2 tabindex="-1">Schreib mit zehn Fingern!</h2><p>Leg die Zeigefinger auf F und J, dort fühlst du kleine Striche. Schau auf den Bildschirm, nicht auf die Tasten. Die Farbe zeigt dir den richtigen Finger.</p>
  <div class="lektionen">${LEKTIONEN.map((x, k) => `<button type="button" data-l="${k}" class="${fertig.has(k) ? "fertig" : ""}"><b>${k + 1}</b><span>${x[0]}</span></button>`).join("")}</div>${SPIELE.tippt ? '<p class="klein"><b>Hinweis:</b> Dafür brauchst du eine richtige Tastatur, am besten am Computer.</p>' : ""}`,
        "#ffe6a8",
      );
      S.$$("[data-l]").forEach(
        b =>
          (b.onclick = () => {
            l = +b.dataset.l;
            eigene = null;
            uebung();
          }),
      );
    }

    function uebung() {
      text = (eigene ? drill(eigene) : baue(l)).replace(/\s+/g, " ").trim();
      i = 0;
      fehler = 0;
      T0 = 0;
      falsch = {};
      laeuft = true;
      clearInterval(takt);
      takt = setInterval(stand, 1000);
      S.brett(
        `<p class="nummer"><b>${eigene ? "Deine schwierigen Tasten" : `Übung ${l + 1} von ${LEKTIONEN.length}`}</b></p><h2 tabindex="-1">${eigene ? eigene.map(kurz).join(", ") : LEKTIONEN[l][0]}</h2><p class="fingerzeig" role="status"></p><p class="knoepfe"><button type="button" class="aus">Andere Übung</button></p>`,
        `<div class="bildfeld schreib"><p class="zeile" aria-label="Text zum Abschreiben"></p>${tastatur()}</div>`,
        "#ffe6a8",
        "buehne tippen",
      );
      S.$(".aus").onclick = anfang;
      document.activeElement?.blur?.();
      zeichne();
      stand();
    }

    function stand() {
      const m = T0 ? (Date.now() - T0) / 6e4 : 0;
      S.stand(
        `<span>${i} von ${text.length} Zeichen</span><span>${fehler} Fehler</span><span>${m > 0.08 ? Math.round(i / m) : 0} Anschläge pro Minute</span>`,
      );
    }

    const esc = c => ({ "<": "&lt;", "&": "&amp;", " ": "&nbsp;" })[c] || c;

    function zeichne(patzer) {
      const a = Math.max(0, i - 9);
      const c = text[i];
      const [t, f, gross] = ORT[c] || [c, 9, false];
      S.$(".zeile").innerHTML =
        `<span class="war">${text.slice(a, i).split("").map(esc).join("")}</span><b class="jetzt${patzer ? " patzer" : ""}">${esc(c)}</b><span>${text
          .slice(i + 1, i + 34)
          .split("")
          .map(esc)
          .join("")}</span>`;
      S.$$(".tastatur .an").forEach(e => e.classList.remove("an"));
      S.$$(".tastatur [data-c]")
        .find(e => e.dataset.c == t)
        ?.classList.add("an");
      if (gross) S.$(f < 5 ? ".rechts-um" : ".links-um").classList.add("an");
      S.$(".fingerzeig").innerHTML =
        `<i class="fi${f}"></i> ${FINGER[f]}${gross ? `, dazu die Umschalttaste mit dem ${f < 5 ? "rechten" : "linken"} kleinen Finger` : ""}`;
    }

    function taste(e) {
      if (!laeuft || e.ctrlKey || e.metaKey || (e.altKey && e.key.length > 1) || e.isComposing) return;
      if (e.key.length != 1) return;
      if (document.activeElement?.tagName == "BUTTON" && e.key == " ") document.activeElement.blur();
      e.preventDefault();
      if (!T0) T0 = Date.now();
      if (e.key == text[i]) {
        i++;
        if (i >= text.length) return schluss();
        zeichne();
        if (i % 5 == 0) stand();
      } else if (!e.repeat) {
        fehler++;
        const c = text[i].toLowerCase();
        falsch[c] = (falsch[c] || 0) + 1;
        zeichne(true);
        stand();
      }
    }

    function schluss() {
      laeuft = false;
      clearInterval(takt);
      const m = (Date.now() - T0) / 6e4;
      const tempo = Math.round(text.length / m);
      const genau = Math.max(0, Math.round(100 * (1 - fehler / text.length)));
      const schwer = Object.entries(falsch)
        .filter(x => x[0] != " ")
        .sort((a, b) => b[1] - a[1])
        .slice(0, 4)
        .map(x => x[0]);
      const gut = genau >= 95;
      if (gut && !eigene) fertig.add(l);
      S.stand("");
      S.brett(
        `<img class="deko" src="bilder/spiele/tippen.svg" alt="">`,
        `<h2 tabindex="-1">${genau == 100 ? "Fehlerfrei!" : gut ? "Sauber geschrieben!" : "Weiter so, das wird!"}</h2><p class="gross-text"><b>${tempo}</b> Anschläge pro Minute, <b>${genau} %</b> richtig.</p>
  <p>${gut ? "Ab 95 % richtig bist du bereit für die nächste Übung." : "Schreib lieber langsamer und dafür genau. Das Tempo kommt von allein."}${schwer.length ? ` Diese Tasten haben dich geärgert: <b>${schwer.map(c => (c.toUpperCase() == "SS" ? "ß" : c.toUpperCase())).join(", ")}</b>.` : ""}</p>
  <p class="knoepfe">${gut && l + 1 < LEKTIONEN.length ? '<button type="button" class="los naechste">Nächste Übung</button><button type="button" class="hell nochmal">Noch einmal</button>' : '<button type="button" class="los nochmal">Noch einmal</button>'}${schwer.filter(c => /[a-zäöüß]/.test(c)).length ? '<button type="button" class="hell schwer">Schwierige Tasten üben</button>' : ""}<button type="button" class="hell aus">Auswahl</button></p>`,
        "#ffe6a8",
      );
      S.$(".nochmal").onclick = () => uebung();
      if (S.$(".naechste")) {
        S.$(".naechste").onclick = () => {
          l++;
          eigene = null;
          uebung();
        };
      }
      if (S.$(".schwer")) {
        S.$(".schwer").onclick = () => {
          eigene = schwer.filter(c => /[a-zäöüß]/.test(c));
          uebung();
        };
      }
      S.$(".aus").onclick = anfang;
      // kurz warten, damit weitergetippte Zeichen keinen Knopf auslösen
      S.$$(".rechts button").forEach(b => (b.disabled = true));
      setTimeout(() => {
        S.$$(".rechts button").forEach(b => (b.disabled = false));
        S.$("h2")?.focus({ preventScroll: true });
      }, 900);
    }

    addEventListener("keydown", taste);
    anfang();

    return () => {
      laeuft = false;
      clearInterval(takt);
      removeEventListener("keydown", taste);
    };
  },
});
