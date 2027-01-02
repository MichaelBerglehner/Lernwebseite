/* KI-Labor: Plapperkasten. Zwei Arten, Sprache zu erzeugen:
     Gepetta      lernt aus Text, welches Wort wie oft auf die letzten Wörter folgt, und würfelt danach das nächste
     Madame Chat  sucht Stichwörter in der Frage und antwortet mit einem fertigen Satz

   Große Sprachmodelle machen es wie Gepetta, nur mit einem riesigen neuronalen Netz, das die ganze Unterhaltung berücksichtigt. */
KI.Gepetta = class {
  constructor(text) {
    // Wörter und Satzzeichen, jeder Satz beginnt mit ^
    this.saetze = (text.match(/[^.!?]+[.!?]/g) || []).map(s => s.trim()).filter(Boolean);
    this.zahl = {};
    this.woerter = 0;
    for (const s of this.saetze) {
      const W = ["^", ...KI.Gepetta.zerlege(s)];
      this.woerter += W.length - 1;
      for (let i = 1; i < W.length; i++)
        for (let n = 0; n <= 4; n++) {
          if (i - n < 0) break;
          const key = W.slice(i - n, i).join(" ");
          const z = (this.zahl[key] = this.zahl[key] || {});
          z[W[i]] = (z[W[i]] || 0) + 1;
        }
    }
  }
  static zerlege(s) {
    return s.match(/[\p{L}\p{N}][\p{L}\p{N}’'-]*|[.,!?]/gu) || [];
  }
  static klebe(W) {
    return W.join(" ").replace(/ ([.,!?])/g, "$1");
  }
  /* Was kommt nach diesen Wörtern? gedaechtnis: so viele Wörter zählen. Kennt Gepetta die Folge nicht, nimmt sie eine kürzere.
     kreativ: 0 nimmt immer das häufigste, 1 würfelt nach Häufigkeit, darüber kommen auch seltene Wörter oft */
  naechste(W, gedaechtnis = 2, kreativ = 1) {
    W = ["^", ...W];
    for (let n = Math.min(gedaechtnis, W.length); n >= 0; n--) {
      const z = this.zahl[W.slice(W.length - n).join(" ")];
      if (!z) continue;
      const L = Object.entries(z).sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0], "de"));
      const g = L.map(([, c]) => (kreativ ? c ** (1 / kreativ) : 0));
      if (!kreativ) g[0] = 1;
      const s = KI.summe(g);
      return { kontext: n, liste: L.map(([wort, c], i) => ({ wort, zahl: c, p: g[i] / s })) };
    }
    return { kontext: 0, liste: [] };
  }
  waehle(W, gedaechtnis, kreativ, zufall = Math.random) {
    const { liste } = this.naechste(W, gedaechtnis, kreativ);
    let x = zufall();
    for (const l of liste) if ((x -= l.p) <= 0) return l.wort;
    return liste[0]?.wort;
  }
  satz(anfang, gedaechtnis, kreativ, zufall) {
    const W = [...anfang];
    while (W.length < 40 && !/[.!?]/.test(W.at(-1) || "")) {
      const n = this.waehle(W, gedaechtnis, kreativ, zufall);
      if (!n) break;
      W.push(n);
    }
    return W;
  }
  kennt(W) {
    const s = KI.Gepetta.klebe(W);
    return this.saetze.some(x => KI.Gepetta.klebe(KI.Gepetta.zerlege(x)) == s);
  }
};

KI.TEXTE = {
  // Selbst geschrieben. Viele Sätze fangen gleich an, damit es etwas zu zählen gibt
  hunde: `Der Hund läuft an die Isar. Der Hund läuft durch den Englischen Garten. Der Hund läuft nach Hause. Der Hund bellt laut. Der Hund bellt die Katze an. Der Hund bellt den Postboten an. Der Hund schläft im Körbchen. Der Hund schläft auf dem Sofa. Der Hund schläft neben der Katze. Der Hund frisst die Wurst. Der Hund frisst die Breze. Der Hund frisst den Knochen. Der Hund holt das Stöckchen. Der Hund holt den Ball. Der Hund wedelt mit dem Schwanz. Die Katze schläft auf dem Sofa. Die Katze schläft auf der Fensterbank. Die Katze schläft den ganzen Tag. Die Katze sitzt auf der Fensterbank. Die Katze sitzt auf dem Sofa. Die Katze sitzt im Baum. Die Katze jagt die Maus. Die Katze jagt den Ball. Die Katze frisst die Maus. Die Katze frisst den Fisch. Die Katze mag den Hund nicht. Die Katze mag den Regen nicht. Kilian holt das Stöckchen. Kilian holt den Ball. Kilian holt die Zeitung. Kilian läuft an die Isar. Kilian läuft im Kreis. Kilian lernt das Kommando Sitz. Kilian lernt jeden Tag. Kilian lernt aus Fehlern. Kilian bellt leise. Kilian frisst keine Wurst. Kilian frisst nur Strom. Kilian schläft an der Steckdose. Bello frisst die Wurst. Bello frisst die Breze. Bello schläft im Körbchen. Bello läuft durch den Englischen Garten. Bello trägt das Fass. Bello trägt die Zeitung. Im Winter liegt Schnee an der Isar. Im Winter schläft die Katze auf dem Sofa. Im Winter friert der Hund. Im Sommer schwimmt der Hund in der Isar. Im Sommer liegt der Hund in der Sonne. Im Sommer liegt die Katze in der Sonne. Am Morgen bellt der Hund. Am Morgen läuft Kilian an die Isar. Am Abend schläft der Hund im Körbchen. Am Abend sitzt die Katze auf der Fensterbank. Der Postbote bringt die Zeitung. Der Postbote mag den Hund nicht. Der Postbote läuft schnell nach Hause. Die Maus frisst den Käse. Die Maus läuft nach Hause. Die Maus schläft im Käse.`,
  // Lauter wahre Sätze. Mit kurzem Gedächtnis werden trotzdem falsche daraus
  fakten: `Der Olympiaturm steht in München. Der Eiffelturm steht in Paris. Der Reichstag steht in Berlin. Das Kolosseum steht in Rom. Der Kölner Dom steht in Köln. Die Frauenkirche steht in München. Das Brandenburger Tor steht in Berlin. Der Schiefe Turm steht in Pisa. Die Zugspitze liegt in Bayern. Der Chiemsee liegt in Bayern. Der Ammersee liegt in Bayern. Die Insel Sylt liegt in der Nordsee. Die Insel Rügen liegt in der Ostsee. Die Isar fließt durch München. Die Spree fließt durch Berlin. Die Seine fließt durch Paris. Der Tiber fließt durch Rom. Der Rhein fließt durch Köln. Die Donau fließt durch Wien. Die Donau fließt durch Ulm. Goethe schrieb den Faust. Schiller schrieb den Wilhelm Tell. Shakespeare schrieb den Hamlet. Mozart komponierte die Zauberflöte. Beethoven komponierte die Mondscheinsonate. Carl Benz baute ein Auto. Die Brüder Wright bauten ein Flugzeug. Konrad Zuse baute einen Computer. Marie Curie entdeckte das Radium. Albert Einstein entdeckte die Relativitätstheorie.`,
};
// Steht so nicht im Text und stimmt trotzdem
KI.ZUFALLSTREFFER = ["Der Olympiaturm steht in Bayern.", "Die Frauenkirche steht in Bayern."];

/* Regeln von Madame Chat: { wenn: "öffnungszeiten, offen, wann", dann: "…" }. Es reicht, wenn eines der Stichwörter vorkommt.
   Steht in den Stichwörtern ein Sternchen, etwa „ich heiße *“, kommt der Rest in die Antwort */
KI.Chat = {
  glatt: t =>
    " " +
    t
      .toLowerCase()
      .replace(/[^\p{L}\p{N}* ]/gu, " ")
      .replace(/\s+/g, " ")
      .trim() +
    " ",
  antwort(frage, regeln) {
    const f = KI.Chat.glatt(frage);
    for (const [i, r] of regeln.entries())
      for (const s of r.wenn
        .split(",")
        .map(x => x.trim())
        .filter(Boolean)) {
        if (s.includes("*")) {
          const vorn = KI.Chat.glatt(s.replace("*", "")).trimEnd() + " ";
          const o = f.indexOf(vorn);
          if (o >= 0) {
            const rest = frage
              .trim()
              .replace(/[.!?]+$/, "")
              .split(/\s+/)
              .slice(
                -f
                  .slice(o + vorn.length)
                  .trim()
                  .split(" ").length,
              )
              .join(" ");
            if (f.slice(o + vorn.length).trim()) return { i, text: r.dann.replace("*", rest) };
          }
        } else if (f.includes(" " + KI.Chat.glatt(s).trim())) return { i, text: r.dann };
      }
    return { i: -1, text: "" };
  },
};

/* Die Oberfläche. daten:
     modus: "gepetta"
       text: "hunde", "fakten" oder eigener Text       anfang: "Der Hund"    womit es losgeht
       anfaenge: ["Der Hund", "Die Katze"]             Auswahl
       gedaechtnis: 2, kreativ: 1                      Startwerte, regler: ["kreativ", "gedaechtnis"]
       lesen: true                                     Knopf „Trainingstext“, eigener: true macht ihn änderbar
       pruefen: true                                   Nach jedem Satz fragt Gepetta: wahr oder erfunden?
     modus: "chat"
       regeln: [{ wenn: "…", dann: "…" }], ratlos: ["…"]   bauen: true zeigt das Regelbuch zum Ändern
       proben: [{ frage: "…", soll: "…" }]             Testfragen, soll ist ein Wort, das in der Antwort vorkommen muss
   Zustand: saetze [{ text, neu, kreativ, gedaechtnis }] (neu: steht so nicht im Trainingstext), getippt (selbst gewählte Wörter), gelesen,
   kreativ, gedaechtnis, geprueft (so oft richtig eingeschätzt), daneben | gespraech [{ wer, text, regel }], benutzt (Nummern der Regeln),
   ratlos (so oft keine Antwort), regeln, bestanden (so viele Testfragen stimmen), eigene (neue oder geänderte Regeln, die benutzt wurden) */
KI.PROGRAMME.sprache = {
  name: "Plapperkasten",
  bau(raum, d, W) {
    return KI.PROGRAMME.sprache[d.modus == "chat" ? "chat" : "gepetta"](raum, d, W);
  },

  gepetta(raum, d, W) {
    const ANFAENGE = d.anfaenge || ["Der Hund", "Die Katze", "Kilian", "Im Winter"];
    const w = {
      text: KI.TEXTE[d.text || "hunde"] || d.text,
      woerter: KI.Gepetta.zerlege(d.anfang ?? ANFAENGE[0]),
      kreativ: d.kreativ ?? 1,
      gedaechtnis: d.gedaechtnis ?? 2,
      saetze: [],
      getippt: 0,
      gelesen: false,
      geprueft: 0,
      daneben: 0,
      offen: null, // Satz, der noch auf „wahr oder erfunden“ wartet
      stand: () => KI.kopie(w),
      setze(s) {
        Object.assign(w, s);
        G = new KI.Gepetta(w.text);
        baue();
      },
    };
    let G = new KI.Gepetta(w.text);
    let liest = false;
    const q = x => raum.querySelector(x);
    const fertig = () => /[.!?]/.test(w.woerter.at(-1) || "");

    const baue = () => {
      raum.innerHTML = `${W.kopf(
        `<img src="${KISTAND.bild("kopf-gepetta")}" alt=""><p><b>Gepetta:</b> <span class="ki-spruch">Ich habe ${G.saetze.length} Sätze gelesen und rate immer nur das nächste Wort.</span></p>${d.lesen ? `<button type="button" data-tun="lesen">${liest ? "Zurück" : "Trainingstext"}</button>` : ""}`,
      )}${
        liest
          ? `<div class="ki-lesen"><textarea aria-label="Trainingstext"${d.eigener ? "" : " readonly"}>${KI.esc(w.text)}</textarea>${d.eigener ? '<div class="ki-knoepfe"><button type="button" class="ki-haupt" data-tun="lernen">Daraus lernen</button><button type="button" data-tun="original">Alter Text</button></div>' : ""}</div>`
          : `<div class="ki-plapper"><section><div class="ki-satzfeld" aria-live="polite"></div><div class="ki-knoepfe">${ANFAENGE.map(a => `<button type="button" data-anfang="${a}">${a} …</button>`).join("")}</div>${(d.regler || []).length ? `<div class="ki-zweiregler">${regler()}</div>` : ""}<div class="ki-saetze"></div></section><section class="ki-rechts"><div class="ki-karte ki-worte"></div></section></div>`
      }`;
      if (!liest) male();
    };
    const regler = () =>
      (d.regler || [])
        .map(r =>
          r == "kreativ"
            ? `<label class="ki-regler"><span>Kreativität <b>${stufe()}</b></span><input type="range" min="0" max="3" step="0.5" value="${w.kreativ}" data-r="kreativ" aria-label="Kreativität"></label>`
            : `<label class="ki-regler"><span>Gedächtnis <b>${w.gedaechtnis} ${w.gedaechtnis == 1 ? "Wort" : "Wörter"}</b></span><input type="range" min="1" max="4" value="${w.gedaechtnis}" data-r="gedaechtnis" aria-label="Gedächtnis"></label>`,
        )
        .join("");
    const stufe = () => (w.kreativ == 0 ? "aus" : KI.zahl(w.kreativ, 1));
    const male = () => {
      const voll = fertig();
      const { kontext, liste } = G.naechste(w.woerter, w.gedaechtnis, w.kreativ);
      const W2 = w.woerter;
      q(".ki-satzfeld").innerHTML =
        `${W2.map((x, i) => `<span class="${/[.,!?]/.test(x) ? "ki-punkt" : ""}${!voll && i >= W2.length - kontext ? " zaehlt" : ""}">${KI.esc(x)}</span>`).join(" ")}${voll ? "" : ' <span class="luecke">?</span>'}`;
      const B = liste.slice(0, 7);
      q(".ki-worte").innerHTML = voll
        ? w.offen != null
          ? `<h3>Stimmt das?</h3><p>${KI.esc(w.saetze[w.offen].text)}</p><div class="ki-knoepfe"><button type="button" data-urteil="0">Das ist wahr</button><button type="button" data-urteil="1">Das ist erfunden</button></div>`
          : `<h3>Der Satz ist fertig</h3><p>${w.saetze.at(-1)?.neu ? "So steht er <b>nicht</b> im Trainingstext. Gepetta hat ihn neu zusammengesetzt." : "Genau so steht er im Trainingstext."}</p><button type="button" class="ki-haupt" data-tun="noch">Noch ein Satz</button>`
        : `<h3>Was kommt als Nächstes?</h3><div class="ki-wortliste">${B.map((l, i) => `<button type="button" data-wort="${i}"><span>${/[.,!?]/.test(l.wort) ? "Satzende" : KI.esc(l.wort)}</span><i><b style="width:${(l.p * 100).toFixed(1)}%"></b></i><em>${KI.prozent(l.p)}</em></button>`).join("")}</div>${liste.length > 7 ? `<p class="ki-klein">und ${liste.length - 7} weitere</p>` : ""}<div class="ki-knoepfe"><button type="button" data-tun="wuerfeln">Gepetta wählt</button><button type="button" class="ki-haupt" data-tun="schreiben">Satz fertig schreiben</button></div>`;
      q(".ki-saetze").innerHTML = w.saetze.length
        ? `<h3>Gepettas Sätze</h3><ol>${w.saetze
            .slice(-7)
            .reverse()
            .map(
              s =>
                `<li class="${s.neu ? "neu" : ""}">${KI.esc(s.text)}${d.pruefen && w.saetze.indexOf(s) == w.offen ? "" : ` <em>${s.neu ? "neu" : "abgeschrieben"}</em>`}</li>`,
            )
            .join("")}</ol>`
        : "";
    };
    const ende = () => {
      if (!fertig()) return;
      w.saetze.push({
        text: KI.Gepetta.klebe(w.woerter),
        neu: !G.kennt(w.woerter),
        kreativ: w.kreativ,
        gedaechtnis: w.gedaechtnis,
      });
      if (d.pruefen) w.offen = w.saetze.length - 1;
    };
    w.beginne = a => {
      w.woerter = KI.Gepetta.zerlege(a);
      w.anfang = a;
      w.offen = null;
      if (!liest) male();
    };
    // Sofort einen ganzen Satz, für die Tests und die Lösung
    w.schreibe = (anfang = w.anfang || ANFAENGE[0], zufall) => {
      w.woerter = G.satz(KI.Gepetta.zerlege(anfang), w.gedaechtnis, w.kreativ, zufall);
      ende();
      male();
      W.pruefe();
      return w.saetze.at(-1);
    };
    w.nimmWort = wort => {
      w.woerter.push(wort);
      w.getippt++;
      ende();
      male();
      W.pruefe();
    };
    w.stell = (r, x) => {
      w[r] = x;
      if (liest) return;
      const k = q(`[data-r="${r}"]`);
      if (k) {
        k.value = x;
        k.previousElementSibling.lastElementChild.textContent =
          r == "kreativ" ? stufe() : `${x} ${x == 1 ? "Wort" : "Wörter"}`;
      }
      male();
      W.pruefe();
    };
    w.urteile = erfunden => {
      const s = w.saetze[w.offen];
      if (!s) return;
      w.offen = null;
      const treffer = KI.ZUFALLSTREFFER.includes(s.text);
      const gut = erfunden == (s.neu && !treffer);
      if (gut) w.geprueft++;
      else w.daneben++;
      W.melde(
        `${gut ? "Richtig." : "Leider nein."} „${KI.esc(s.text)}“ ${treffer ? "stimmt zufällig. Im Trainingstext steht der Satz nicht, Gepetta hatte einfach Glück." : s.neu ? "hat Gepetta erfunden. Jedes Wort passt zum vorigen, nur stimmt der Satz nicht." : "stimmt, der Satz steht im Trainingstext."}`,
        gut ? "ja" : "nein",
      );
      male();
      W.pruefe();
    };
    w.lerne = text => {
      w.text = text;
      G = new KI.Gepetta(text);
      liest = false;
      const erste = G.naechste([], 1, 0).liste[0]?.wort;
      w.woerter = erste ? [erste] : [];
      w.saetze = [];
      baue();
    };
    const tippe = (bis, ms) => {
      // Wort für Wort, damit man zusehen kann
      if (KI.ruhig()) {
        w.schreibe(KI.Gepetta.klebe(w.woerter));
        return;
      }
      raum.querySelectorAll(".ki-worte button").forEach(k => (k.disabled = true));
      const geh = () => {
        if (liest) return;
        const n = G.waehle(w.woerter, w.gedaechtnis, w.kreativ);
        if (!n) return;
        w.woerter.push(n);
        ende();
        male();
        W.pruefe();
        if (bis && !fertig() && w.woerter.length < 40) {
          raum.querySelectorAll(".ki-worte button").forEach(k => (k.disabled = true));
          W.warte(ms, geh);
        }
      };
      geh();
    };
    raum.onclick = e => {
      const k = e.target.closest("button");
      if (!k || k.disabled) return;
      const D = k.dataset;
      if (D.anfang) {
        W.melde("");
        w.beginne(D.anfang);
      } else if (D.wort) w.nimmWort(G.naechste(w.woerter, w.gedaechtnis, w.kreativ).liste[+D.wort].wort);
      else if (D.urteil) w.urteile(D.urteil == "1");
      else if (D.tun == "wuerfeln") tippe(false);
      else if (D.tun == "schreiben") tippe(true, 260);
      else if (D.tun == "noch") w.beginne(w.anfang || ANFAENGE[0]);
      else if (D.tun == "lesen") {
        liest = !liest;
        w.gelesen = true;
        baue();
        W.pruefe();
      } else if (D.tun == "lernen") {
        const t = q("textarea").value;
        if ((t.match(/[.!?]/g) || []).length < 5)
          return W.melde("Schreib mindestens fünf Sätze, jeder mit Punkt am Ende.", "nein");
        w.lerne(t);
      } else if (D.tun == "original") w.lerne(KI.TEXTE[d.text || "hunde"]);
    };
    raum.oninput = e => {
      if (e.target.dataset.r) w.stell(e.target.dataset.r, +e.target.value);
    };
    baue();
    return w;
  },

  chat(raum, d, W) {
    const RATLOS = d.ratlos || [
      "Pardon, das verstehe ich nicht.",
      "Oh là là, dazu habe ich keine Regel.",
      "Miau? Frag mich etwas anderes.",
    ];
    const w = {
      regeln: KI.kopie(d.regeln || []),
      gespraech: [
        {
          wer: "chat",
          text:
            d.gruss || "Bonjour! Ich bin Madame Chat vom Empfang der Hundeschule. Was möchtest du wissen?",
        },
      ],
      benutzt: [],
      ratlos: 0,
      eigene: 0,
      bestanden: 0,
      geprobt: 0,
      stand: () => KI.kopie(w),
      setze(s) {
        Object.assign(w, s);
        baue();
      },
    };
    const ALT = JSON.stringify(d.regeln || []);
    const q = x => raum.querySelector(x);
    const baue = () => {
      raum.innerHTML = `${W.kopf(`<img src="${KISTAND.bild("kopf-chat")}" alt=""><p><b>Madame Chat</b> <span class="ki-spruch">${d.bauen ? "antwortet genau nach diesem Regelbuch." : "vom Empfang der Hundeschule"}</span></p>${d.proben ? '<button type="button" class="ki-haupt" data-tun="proben">Testfragen stellen</button>' : ""}`)}<div class="ki-chat${d.bauen ? " mit-regeln" : ""}"><section class="ki-gespraech"><div class="ki-blasen" role="log"></div><form><input type="text" maxlength="120" autocomplete="off" aria-label="Deine Nachricht" placeholder="Schreib etwas …"><button class="ki-haupt">Senden</button></form></section>${d.bauen ? '<section class="ki-buch"></section>' : ""}</div>`;
      blasen();
      if (d.bauen) buch();
      q("form").onsubmit = e => {
        e.preventDefault();
        const f = q("form input");
        if (!f.value.trim()) return;
        w.frage(f.value.trim());
        f.value = "";
        f.focus();
      };
    };
    const blasen = () => {
      const B = q(".ki-blasen");
      B.innerHTML = w.gespraech
        .slice(-40)
        .map(
          g =>
            `<p class="${g.wer}">${KI.esc(g.text)}${d.bauen && g.regel != null ? `<small>${g.regel < 0 ? "keine Regel passt" : "Regel " + (g.regel + 1)}</small>` : ""}</p>`,
        )
        .join("");
      B.scrollTop = B.scrollHeight;
    };
    const buch = () => {
      q(".ki-buch").innerHTML = `<h3>Regelbuch</h3><ol>${w.regeln
        .map(
          (r, i) =>
            `<li data-i="${i}"><b>${i + 1}</b><input type="text" value="${KI.esc(r.wenn)}" aria-label="Stichwörter von Regel ${i + 1}" placeholder="Stichwörter, mit Komma getrennt"><textarea rows="2" aria-label="Antwort von Regel ${i + 1}" placeholder="Antwort">${KI.esc(r.dann)}</textarea><button type="button" data-weg="${i}" aria-label="Regel ${i + 1} löschen">×</button></li>`,
        )
        .join(
          "",
        )}</ol>${w.regeln.length < 12 ? '<button type="button" data-tun="neu">+ Regel</button>' : ""}`;
    };
    const geaendert = i =>
      !JSON.parse(ALT).some(r => r.wenn == w.regeln[i].wenn && r.dann == w.regeln[i].dann);
    w.frage = text => {
      const a = KI.Chat.antwort(text, w.regeln);
      w.gespraech.push({ wer: "du", text });
      w.gespraech.push({
        wer: "chat",
        text: a.i < 0 ? RATLOS[w.ratlos % RATLOS.length] : a.text,
        regel: a.i,
      });
      if (a.i < 0) w.ratlos++;
      else {
        if (!w.benutzt.includes(a.i)) w.benutzt.push(a.i);
        if (geaendert(a.i)) w.eigene++;
      }
      blasen();
      W.pruefe();
      return a;
    };
    w.proben = () => {
      const R = d.proben.map(p => {
        const a = KI.Chat.antwort(p.frage, w.regeln);
        return { ...p, a, ok: a.i >= 0 && KI.Chat.glatt(a.text).includes(KI.Chat.glatt(p.soll).trim()) };
      });
      w.geprobt++;
      w.bestanden = R.filter(r => r.ok).length;
      R.forEach(r => {
        w.gespraech.push({ wer: "du", text: r.frage });
        w.gespraech.push({
          wer: "chat" + (r.ok ? " k-ja" : " k-nein"),
          text: r.a.i < 0 ? RATLOS[0] : r.a.text,
          regel: r.a.i,
        });
      });
      blasen();
      const falsch = R.find(r => !r.ok);
      W.melde(
        falsch
          ? `${w.bestanden} von ${R.length} Antworten passen. Zum Beispiel sollte auf „${KI.esc(falsch.frage)}“ das Wort <b>${KI.esc(falsch.soll)}</b> in der Antwort stehen.`
          : "Alle Testfragen sind richtig beantwortet!",
        falsch ? "" : "ja",
      );
      W.pruefe();
    };
    w.setzeRegel = (i, wenn, dann) => {
      w.regeln[i] = { wenn, dann };
      if (d.bauen) buch();
    };
    raum.onclick = e => {
      const k = e.target.closest("button[type=button]");
      if (!k) return;
      if (k.dataset.tun == "proben") w.proben();
      else if (k.dataset.tun == "neu") {
        w.regeln.push({ wenn: "", dann: "" });
        buch();
        q(".ki-buch li:last-child input").focus();
      } else if (k.dataset.weg) {
        w.regeln.splice(+k.dataset.weg, 1);
        buch();
      }
    };
    raum.onchange = e => {
      const li = e.target.closest("[data-i]");
      if (!li) return;
      w.regeln[+li.dataset.i] = {
        wenn: li.querySelector("input").value,
        dann: li.querySelector("textarea").value,
      };
      W.merke();
    };
    baue();
    return w;
  },
};
