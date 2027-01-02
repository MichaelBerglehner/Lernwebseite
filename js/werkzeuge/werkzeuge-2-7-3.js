/* Die Spiele von Modul 2.7.3 (Sitz, Platz, KI!). Aussehen: css/kilian-werkzeuge.css, Bausteine k: siehe spielkasten.js.
   Das KI-Labor mit seinen acht Programmen ist etwas anderes, es steht im Ordner js/ki.

   ki-sieb          ein Ding nach dem anderen in die richtige Kiste
                    { frage, kisten: [["KI", "#3aa01e"], ["keine KI", "#8b979e"]], ampel: true, ende,
                      dinge: [["bus", "Bus 178", 0, "Warum …"]] }   Bild, Text, Nummer der Kiste, Erklärung
   ki-zeitstrahl    Karten an der richtigen Stelle in den Zeitstrahl legen
                    { start: [1997, "Titel", "Text"], karten: [[1956, "Titel", "Text"]] }
   ki-spielbaum     Wer gewinnt? Einen Spielbaum von unten nach oben ausfüllen
                    { runden: [{ baum: [["h", "k"], ["h", "h"]], satz }] }   h: Hund gewinnt, k: Katze gewinnt. Oben zieht der Hund
   ki-beste-frage   Fehler zählen und die beste Frage für den Entscheidungsbaum finden
                    { runden: [{ hunde: ["Bazi", …], fragen: ["ohren", "beine"] }] }   Hunde und Merkmale aus js/ki/baum.js
   ki-vier-felder   Kilian bellt oder schweigt: jeden Koffer in das richtige der vier Felder, dann drei Quoten bestimmen
                    { koffer: [[1, 1], [1, 0], …] }   bellt, Wurst drin
   ki-blase         Die Startseite einer Video-App, die sich jeden Klick merkt          keine Angaben nötig
   ki-turing        Wer schreibt hier?  { runden: [{ chat: [["du", "…"], ["x", "…"]], wer: "chat", warum }] }
                    wer: chat (Madame Chat), gepetta oder lea
   ki-waage         Argumente auf die Waage legen und selbst urteilen
                    { faelle: [{ name, bild, text, karten: [["Argument", "c"], ["Argument", "r"]] }] }   c: Chance, r: Risiko */
const KISPIEL = {
  kopf: n => `<img src="bilder/hunde/kopf-${n}.svg" alt="">`,
  bild: n => `bilder/hunde/${n}.svg`,
  wackel(e) {
    e.classList.remove("kg-wackel");
    void e.offsetWidth;
    e.classList.add("kg-wackel");
  },
};

/* ---------- Ab in die Kiste ---------- */
SPIELKASTEN("kg", "ki-sieb", {
  titel: "Kilian schnüffelt",
  tipps: d => d.tipps || [],
  bau(el, d, gut, k) {
    const n = d.dinge.length;
    const offen = k.misch(d.dinge.map((_, i) => i));
    let geschafft = 0,
      fehler = 0;
    el.innerHTML = `<div class="kg-sieb${d.ampel ? " mit-ampel" : ""}"><div class="kg-seite">${
      d.ampel
        ? `<div class="kg-ampel" aria-hidden="true">${d.kisten.map(([, f]) => `<i style="--f:${f}"></i>`).join("")}</div>`
        : `<div class="kg-nase"><img src="${KISPIEL.bild("kopf-kilian")}" alt="Kilian"><i></i></div>`
    }</div><div class="kg-karte" aria-live="polite"></div></div><div class="kg-kisten">${d.kisten.map(([t, f], i) => `<button type="button" data-k="${i}" style="--f:${f}">${t}</button>`).join("")}</div>${k.fuss(n, d.frage)}`;
    const q = s => el.querySelector(s);
    const licht = i => {
      if (d.ampel) el.querySelectorAll(".kg-ampel i").forEach((l, j) => l.classList.toggle("an", i == j));
      else {
        q(".kg-nase i").style.background = i == null ? "" : d.kisten[i][1];
        q(".kg-nase").classList.toggle("an", i != null);
      }
    };
    const zeige = () => {
      const [bild, text] = d.dinge[offen[0]];
      q(".kg-karte").innerHTML =
        `${bild ? `<img src="${KISPIEL.bild("ding-" + bild)}" alt="">` : ""}<b>${text}</b>`;
      q(".kg-karte").classList.remove("kg-weg");
      el.querySelectorAll(".kg-kisten button").forEach(b => ((b.disabled = false), (b.className = "")));
      licht(null);
    };
    let schon = false; // Bei diesem Ding schon einmal falsch
    q(".kg-kisten").onclick = e => {
      const b = e.target.closest("button");
      if (!b || b.disabled) return;
      const [, , soll, warum] = d.dinge[offen[0]];
      if (+b.dataset.k != soll) {
        if (!schon) fehler++;
        schon = true;
        b.disabled = true;
        b.className = "nein";
        KISPIEL.wackel(q(".kg-karte"));
        return k.melde(`Hm, nein. ${warum}`, "nein");
      }
      schon = false;
      b.className = "ja";
      licht(soll);
      offen.shift();
      k.stand(++geschafft);
      q(".kg-karte").classList.add("kg-weg");
      el.querySelectorAll(".kg-kisten button").forEach(x => (x.disabled = true));
      if (offen.length) {
        k.melde(`<b>Stimmt!</b> ${warum}`, "ja");
        k.weiter("Weiter", () => {
          k.melde(d.frage);
          zeige();
        });
      } else {
        k.melde(`${warum} ${k.sterne(1 - fehler / n)} ${d.ende || ""}`, "ja");
        gut();
      }
    };
    zeige();
  },
});

/* ---------- Zeitstrahl ---------- */
SPIELKASTEN("kg", "ki-zeitstrahl", {
  titel: "Was kam wann?",
  tipps: () => [
    "Überleg: Gab es das schon, als deine Eltern klein waren? Oder deine Großeltern?",
    "Zuerst kamen die Ideen auf Papier, dann Programme mit Regeln, dann Programme, die lernen.",
  ],
  bau(el, d, gut, k) {
    const L = [d.start];
    const offen = k.misch(d.karten);
    const n = offen.length;
    let fehler = 0;
    el.innerHTML = `<div class="kg-neue"></div><ol class="kg-strahl"></ol>${k.fuss(n, "Wohin gehört die Karte? Klick auf eine Lücke im Zeitstrahl.")}`;
    const q = s => el.querySelector(s);
    const male = neu => {
      q(".kg-strahl").innerHTML =
        L.map(
          ([jahr, titel, text], i) =>
            `<li class="luecke"><button type="button" data-p="${i}" aria-label="vor ${titel}">hier</button></li><li class="${titel == neu ? "neu" : ""}"><b>${jahr}</b><strong>${titel}</strong><span>${text}</span></li>`,
        ).join("") +
        `<li class="luecke"><button type="button" data-p="${L.length}" aria-label="ganz am Ende">hier</button></li>`;
      const c = offen[0];
      q(".kg-neue").hidden = !c;
      if (c) q(".kg-neue").innerHTML = `<strong>${c[1]}</strong><span>${c[2]}</span>`;
      if (!c) el.querySelectorAll(".luecke").forEach(x => x.remove());
    };
    q(".kg-strahl").onclick = e => {
      const b = e.target.closest("[data-p]");
      if (!b) return;
      const p = +b.dataset.p,
        c = offen[0];
      const davor = L[p - 1]?.[0] ?? -Infinity,
        danach = L[p]?.[0] ?? Infinity;
      if (c[0] < davor || c[0] > danach) {
        fehler++;
        KISPIEL.wackel(q(".kg-neue"));
        return k.melde(
          c[0] < davor
            ? `Das war früher. „${L[p - 1][1]}“ kam erst danach.`
            : `Das war später. „${L[p][1]}“ gab es da schon.`,
          "nein",
        );
      }
      L.splice(p, 0, c);
      offen.shift();
      k.stand(n - offen.length);
      male(c[1]);
      if (offen.length) k.melde(`Richtig, ${c[0]}.`, "ja");
      else {
        k.melde(`Richtig, ${c[0]}. Der Zeitstrahl ist voll! ${k.sterne(1 - fehler / (n * 1.5))}`, "ja");
        gut();
      }
    };
    male();
  },
});

/* ---------- Spielbaum ---------- */
SPIELKASTEN("kg", "ki-spielbaum", {
  titel: "Wer gewinnt?",
  tipps: () => [
    "Fang unten an. Dort steht schon, wer gewinnt.",
    "Wer am Zug ist, sucht sich den besten Ast aus: Zieht der Hund und ein Ast führt zum Hund, gewinnt der Hund.",
  ],
  bau(el, d, gut, k) {
    const R = d.runden;
    let r = 0,
      fehler = 0,
      gesamt = 0;
    const NAME = { h: "der Hund", k: "die Katze" };
    const KOPF = { h: "gorithmus", k: "katze" };
    el.innerHTML = `<div class="kg-baum"></div><div class="sp-wahl kg-wer"></div>${k.fuss(R.length, "")}`;
    const q = s => el.querySelector(s);
    const runde = () => {
      // Knoten mit Ort: x nach Blättern, t ist die Ebene. Oben zieht der Hund
      const K = [];
      let blatt = 0;
      const bau = (b, t) => {
        const c = { t, wer: t % 2 ? "k" : "h", kinder: [] };
        if (typeof b == "string") Object.assign(c, { ist: b, x: blatt++ + 0.5 });
        else {
          c.kinder = b.map(x => bau(x, t + 1));
          c.x = (c.kinder[0].x + c.kinder.at(-1).x) / 2;
        }
        K.push(c);
        return c;
      };
      const wurzel = bau(R[r].baum, 0);
      const tief = Math.max(...K.map(c => c.t));
      const soll = c =>
        c.kinder.length ? (c.kinder.some(x => soll(x) == c.wer) ? c.wer : c.wer == "h" ? "k" : "h") : c.ist;
      const dran = K.filter(c => c.kinder.length).sort((a, b) => b.t - a.t || a.x - b.x);
      gesamt += dran.length;
      const ort = c => [(c.x / blatt) * 100, ((c.t + 0.5) / (tief + 1)) * 100];
      const male = () => {
        const a = dran[0];
        q(".kg-baum").style.setProperty("--e", tief + 1);
        q(".kg-baum").innerHTML =
          `<svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">${K.flatMap(c => c.kinder.map(x => `<path class="${!a && c == wurzel && x.ist == "h" ? "gewaehlt" : ""}" d="M${ort(c)}L${ort(x)}"/>`)).join("")}</svg>${Array.from({ length: tief }, (_, t) => `<em style="top:${((t + 0.5) / (tief + 1)) * 100}%">${t % 2 ? "Katze zieht" : "Hund zieht"}</em>`).join("")}${K.map(c => `<span class="${c == a ? "dran" : c.ist ? "da " + c.ist : ""}" style="left:${ort(c)[0]}%;top:${ort(c)[1]}%">${c.ist ? KISPIEL.kopf(KOPF[c.ist]) : "?"}</span>`).join("")}`;
        q(".kg-wer").innerHTML = a
          ? `<button type="button" data-w="h">${KISPIEL.kopf("gorithmus")}Der Hund gewinnt</button><button type="button" data-w="k">${KISPIEL.kopf("katze")}Die Katze gewinnt</button>`
          : "";
      };
      const frage = () =>
        k.melde(`Beim gelben Kreis zieht <b>${NAME[dran[0].wer]}</b>. Wer gewinnt, wenn beide gut spielen?`);
      q(".kg-wer").onclick = e => {
        const b = e.target.closest("[data-w]");
        if (!b || !dran.length) return;
        const c = dran[0];
        const s = soll(c);
        if (b.dataset.w != s) {
          fehler++;
          KISPIEL.wackel(q(".kg-baum .dran"));
          return k.melde(
            s == c.wer
              ? `Hier zieht ${NAME[c.wer]}, und ein Ast darunter führt zum Sieg. Den nimmt ${c.wer == "h" ? "er" : "sie"}.`
              : `Hier zieht ${NAME[c.wer]}, aber alle Äste darunter gehören dem Gegner.`,
            "nein",
          );
        }
        c.ist = s;
        dran.shift();
        male();
        if (dran.length) return frage();
        k.stand(++r);
        const satz =
          R[r - 1].satz ||
          (s == "h"
            ? "Der Professor weiß jetzt: Der dicke Ast führt sicher zum Sieg."
            : "Der Professor weiß jetzt: Spielt die Katze gut, hat er keine Chance.");
        if (r < R.length) {
          k.melde(satz, "ja");
          k.weiter("Nächster Baum", runde);
        } else {
          k.melde(`${satz} ${k.sterne(1 - fehler / gesamt)}`, "ja");
          gut();
        }
      };
      male();
      frage();
    };
    runde();
  },
});

/* ---------- Die beste Frage ---------- */
SPIELKASTEN("kg", "ki-beste-frage", {
  titel: "Fehler zählen mit Astrid",
  tipps: () => [
    "In jeder Gruppe gewinnt die Mehrheit. Wer nicht zur Mehrheit gehört, ist ein Fehler.",
    "Beispiel: 3 klauen, 1 ist brav. Die Gruppe heißt „klaut“, der brave Hund ist der Fehler. Zähl die Fehler aus beiden Gruppen zusammen.",
    "Steht es unentschieden, zum Beispiel 2 zu 2, sind es 2 Fehler.",
  ],
  bau(el, d, gut, k) {
    const R = d.runden;
    let r = 0,
      fehler = 0;
    el.innerHTML = `<div class="kg-fragen"><p>Die Hunde kommen …</p></div>${k.fuss(R.length, "")}`;
    const q = s => el.querySelector(s);
    const runde = () => {
      const T = KI.DATEN.wurst();
      const Z = T.zeilen.concat(T.test).filter(z => R[r].hunde.includes(z.name));
      const F = R[r].fragen.map(id => {
        const m = T.merkmale.find(x => x.id == id);
        const ja = Z.filter(z => z[id] == m.ja),
          nein = Z.filter(z => z[id] != m.ja);
        return { text: m.frage, ja, nein, fehler: KI.Baum.fehler(ja) + KI.Baum.fehler(nein), klar: false };
      });
      const hund = z =>
        `<span class="${z.klasse}" title="${z.name}: ${z.klasse}">${KI.hundebild({ ...z, flecken: z.flecken == "ja", halsband: z.halsband == "ja" })}</span>`;
      const gruppe = (t, G) =>
        `<div><em>${t}</em><div>${G.map(hund).join("") || "<small>niemand</small>"}</div></div>`;
      const max = Math.floor(Z.length / 2);
      q(".kg-fragen").innerHTML = F.map(
        (f, i) =>
          `<section data-f="${i}"><h4>${f.text}</h4><div class="kg-teile">${gruppe("ja", f.ja)}${gruppe("nein", f.nein)}</div><div class="kg-zahlen" role="group" aria-label="Fehler bei ${f.text}"><b>Fehler</b>${Array.from({ length: max + 1 }, (_, n) => `<button type="button" data-n="${n}">${n}</button>`).join("")}</div></section>`,
      ).join("");
      k.melde(
        'Zähl bei jeder Frage die Fehler. <b class="kg-klaut">Rot</b> klaut, <b class="kg-brav">Grün</b> ist brav.',
      );
      q(".kg-fragen").onclick = e => {
        const s = e.target.closest("section");
        if (!s) return;
        const f = F[+s.dataset.f];
        const b = e.target.closest("[data-n]");
        if (b && !f.klar) {
          const n = +b.dataset.n;
          if (n != f.fehler) {
            fehler++;
            b.disabled = true;
            const J = KI.Baum.fehler(f.ja),
              N = KI.Baum.fehler(f.nein);
            return k.melde(
              `Schau noch einmal. In der Gruppe „ja“ ${J == 1 ? "steht 1 Hund" : `stehen ${J} Hunde`} falsch. Und in der Gruppe „nein“?`,
              "nein",
            );
          }
          f.klar = true;
          s.classList.add("klar");
          s.querySelector(".kg-zahlen").innerHTML = `<b>${f.fehler} Fehler</b>`;
          if (!F.every(x => x.klar))
            return k.melde(f.fehler ? `Genau, ${f.fehler} Fehler.` : "Genau, kein einziger Fehler.", "ja");
          F.forEach((_, i) => {
            const w = document.createElement("button");
            w.type = "button";
            w.className = "kg-nimm";
            w.dataset.nimm = i;
            w.textContent = "Diese Frage nehmen";
            q(`[data-f="${i}"] .kg-zahlen`).append(w);
          });
          return k.melde("Alle gezählt. Welche Frage stellt Astrid zuerst?");
        }
        const nimm = e.target.closest("[data-nimm]");
        if (!nimm) return;
        const best = Math.min(...F.map(x => x.fehler));
        if (f.fehler > best) {
          fehler++;
          nimm.disabled = true;
          return k.melde(`Bei einer anderen Frage bleiben nur ${best} Fehler übrig.`, "nein");
        }
        el.querySelectorAll("[data-nimm]").forEach(x => x.remove());
        s.classList.add("beste");
        k.stand(++r);
        if (r < R.length) {
          k.melde(`Richtig: „${f.text}“ lässt die wenigsten Fehler übrig.`, "ja");
          k.weiter("Nächste Gruppe", runde);
        } else {
          k.melde(`Richtig, „${f.text}“. Genau so sucht der Algorithmus. ${k.sterne(1 - fehler / 8)}`, "ja");
          gut();
        }
      };
      k.passt();
    };
    KISTAND.lade("baum").then(
      () => el.isConnected && runde(),
      () =>
        (q(".kg-fragen").innerHTML =
          "<p>Die Hunde konnten nicht geladen werden. Prüfe die Internetverbindung.</p>"),
    );
  },
});

/* ---------- Die vier Felder ---------- */
SPIELKASTEN("kg", "ki-vier-felder", {
  titel: "Kilian am Gepäckband",
  tipps: () => [
    "Schau zuerst, ob Kilian bellt. Das entscheidet über links oder rechts. Dann schau, ob Wurst im Koffer ist. Das entscheidet über oben oder unten.",
    "Genauigkeit: alle richtigen Fälle geteilt durch alle Koffer.",
    "Trefferquote: nur die Koffer mit Wurst zählen. Wie viele davon hat er gemeldet?",
    "Präzision: nur die Koffer zählen, bei denen er bellt. Bei wie vielen war wirklich Wurst drin?",
  ],
  bau(el, d, gut, k) {
    const K = d.koffer;
    const F = { 11: 0, "01": 0, 10: 0, "00": 0 }; // bellt, Wurst
    const NAME = { 11: "richtig gebellt", "01": "übersehen", 10: "falscher Alarm", "00": "richtig still" };
    let i = 0,
      fehler = 0;
    const feld = f => `<button type="button" data-f="${f}"><b>0</b><span>${NAME[f]}</span></button>`;
    el.innerHTML = `<div class="kg-vier"><div class="kg-band"></div><div class="kg-tafel"><i></i><em>Kilian bellt</em><em>Kilian bleibt still</em><em class="hoch">Wurst drin</em>${feld("11")}${feld("01")}<em class="hoch">keine Wurst</em>${feld("10")}${feld("00")}</div></div><div class="sp-wahl kg-bruch" hidden></div>${k.fuss(K.length + 3, "In welches Feld gehört dieser Koffer?")}`;
    const q = s => el.querySelector(s);
    const zeige = () => {
      const [bellt, wurst] = K[i];
      q(".kg-band").innerHTML =
        `<div class="kg-hund${bellt ? " bellt" : ""}"><img src="${KISPIEL.bild(bellt ? "kilian-bellt" : "kilian-still")}" alt="">${bellt ? "<b>Wuff!</b>" : "<b>…</b>"}</div><img class="kg-koffer" src="${KISPIEL.bild(wurst ? "koffer-wurst" : "koffer-socken")}" alt="${wurst ? "Im Koffer ist Wurst" : "Im Koffer sind Socken"}"><p>Koffer ${i + 1} von ${K.length}</p>`;
    };
    q(".kg-tafel").onclick = e => {
      const b = e.target.closest("[data-f]");
      if (!b || i >= K.length) return;
      const soll = K[i].join("");
      if (b.dataset.f != soll) {
        fehler++;
        KISPIEL.wackel(b);
        return k.melde(
          `Kilian ${K[i][0] ? "bellt" : "bleibt still"}, und im Koffer ist ${K[i][1] ? "Wurst" : "keine Wurst"}. Such Spalte und Zeile.`,
          "nein",
        );
      }
      b.querySelector("b").textContent = ++F[soll];
      k.stand(++i);
      if (i < K.length) {
        k.melde(NAME[soll][0].toUpperCase() + NAME[soll].slice(1) + ". Nächster Koffer!", "ja");
        return zeige();
      }
      quoten();
    };
    const quoten = () => {
      const [rp, fn, fp, rn] = [F["11"], F["01"], F["10"], F["00"]];
      const n = K.length;
      const Q = [
        [
          "Genauigkeit",
          "Wie viele von allen Koffern hat Kilian richtig eingeschätzt?",
          [rp + rn, n],
          [
            [rp, n],
            [rp, rp + fn],
          ],
          ["11", "00"],
        ],
        [
          "Trefferquote",
          "Wie viele der Koffer mit Wurst hat er gefunden?",
          [rp, rp + fn],
          [
            [rp, rp + fp],
            [rp + rn, n],
          ],
          ["11"],
        ],
        [
          "Präzision",
          "Er bellt. Wie oft ist dann wirklich Wurst drin?",
          [rp, rp + fp],
          [
            [rp, rp + fn],
            [fp, n],
          ],
          ["11"],
        ],
      ];
      let j = 0;
      q(".kg-bruch").hidden = false;
      const frage = () => {
        const [name, text, soll, falsch] = Q[j];
        const W = k.misch([soll, ...falsch]).filter((x, a, L) => L.findIndex(y => y.join() == x.join()) == a);
        q(".kg-band").innerHTML = `<div class="kg-quote"><strong>${name}</strong><p>${text}</p></div>`;
        q(".kg-bruch").innerHTML = W.map(
          ([a, b]) => `<button type="button" data-b="${a}/${b}">${a} von ${b}</button>`,
        ).join("");
        k.melde("Lies die Zahlen aus den vier Feldern ab.");
        k.passt();
      };
      q(".kg-bruch").onclick = e => {
        const b = e.target.closest("[data-b]");
        if (!b || b.disabled) return;
        const [name, , soll] = Q[j];
        if (b.dataset.b != soll.join("/")) {
          fehler++;
          b.disabled = true;
          return k.melde(
            name == "Genauigkeit"
              ? "Richtig sind zwei Felder: „richtig gebellt“ und „richtig still“. Zähl sie zusammen."
              : name == "Trefferquote"
                ? "Hier zählt nur die obere Zeile: alle Koffer mit Wurst."
                : "Hier zählt nur die linke Spalte: alle Koffer, bei denen er bellt.",
            "nein",
          );
        }
        const p = Math.round((soll[0] / soll[1]) * 100);
        k.stand(K.length + ++j);
        const satz = `<b>${name}:</b> ${soll[0]} von ${soll[1]}, das sind ${p} %.`;
        if (j < Q.length) {
          k.melde(satz, "ja");
          el.querySelectorAll(".kg-bruch button").forEach(x => (x.disabled = true));
          k.weiter("Weiter", frage);
        } else {
          q(".kg-bruch").innerHTML = "";
          k.melde(`${satz} ${k.sterne(1 - fehler / 8)}`, "ja");
          gut();
        }
      };
      frage();
    };
    zeige();
  },
});

/* ---------- Die Filterblase ---------- */
{
  const THEMEN_BLASE = [
    ["Fußball", "#2f9e44", ["Traumtore", "Elfmeter-Krimi", "Torwart-Training", "Derby", "Freistoß-Trick"]],
    [
      "Kochen",
      "#e8590c",
      ["Knödel wie bei Oma", "Breze selbst machen", "5-Minuten-Pasta", "Kaiserschmarrn", "Pausenbrot"],
    ],
    ["Musik", "#9c36b5", ["Gitarre lernen", "Schulband live", "Beat bauen", "Chor-Probe", "Schlagzeug-Solo"]],
    [
      "Nachrichten",
      "#1971c2",
      [
        "Was heute wichtig ist",
        "Neues aus dem Stadtrat",
        "Wahl erklärt",
        "Wetterbericht",
        "Streit um die Trambahn",
      ],
    ],
    [
      "Tiere",
      "#846358",
      ["Hundewelpen", "Biber an der Isar", "Faultier klettert", "Katze gegen Karton", "Tierpark-Tour"],
    ],
    [
      "Technik",
      "#0c8599",
      ["3D-Druck", "Roboter bauen", "Handy reparieren", "Programmieren", "Drohne fliegt"],
    ],
  ];
  SPIELKASTEN("kg", "ki-blase", {
    titel: "Nur noch ein Video",
    tipps: () => [
      "Jeder Klick sagt der App: Davon will ich mehr. Klick ein paarmal auf dasselbe Thema.",
      "Raus aus der Blase kommst du, wenn du bewusst etwas anderes suchst oder den Verlauf löschst.",
    ],
    bau(el, d, gut, k) {
      let punkte = THEMEN_BLASE.map(() => 1);
      let klicks = 0,
        stufe = 0,
        verdienst = 0;
      el.innerHTML = `<div class="kg-app"><header><b>GuckMal</b><span>Für dich ausgesucht</span></header><div class="kg-videos"></div></div><div class="kg-messen"><div><span>Vielfalt</span><i><b></b></i><em></em></div><p class="kg-geld"></p><button type="button" class="kg-loeschen" hidden>Verlauf löschen</button><div class="kg-suche" hidden><span>Selbst suchen:</span>${THEMEN_BLASE.map(([t, f], i) => `<button type="button" data-s="${i}" style="--f:${f}">${t}</button>`).join("")}</div></div>${k.fuss(3, "")}`;
      const q = s => el.querySelector(s);
      const anteil = () => {
        const s = punkte.reduce((a, b) => a + b, 0);
        return punkte.map(p => p / s);
      };
      // 100 %: alle Themen gleich oft, 0 %: nur noch eines
      const vielfalt = () => {
        const e = anteil().reduce((s, p) => s - (p ? p * Math.log(p) : 0), 0);
        return e / Math.log(THEMEN_BLASE.length);
      };
      const male = () => {
        const A = anteil();
        const V = [];
        for (let i = 0; i < 6; i++) {
          let x = Math.random(),
            t = 0;
          while (t < 5 && (x -= A[t]) > 0) t++;
          // Am Anfang soll wirklich alles dabei sein
          if (!klicks) t = i;
          V.push(t);
        }
        const gezaehlt = {};
        q(".kg-videos").innerHTML = (klicks ? V : k.misch(V))
          .map(t => {
            const [thema, f, T] = THEMEN_BLASE[t];
            const n = (gezaehlt[t] = (gezaehlt[t] ?? klicks) + 1);
            return `<button type="button" data-t="${t}" style="--f:${f}"><i></i><strong>${T[n % T.length]}</strong><span>${thema}</span></button>`;
          })
          .join("");
        const v = vielfalt();
        q(".kg-messen i b").style.width = (v * 100).toFixed(0) + "%";
        q(".kg-messen em").textContent = Math.round(v * 100) + " %";
        q(".kg-geld").innerHTML = `Die App hat dir schon <b>${verdienst}</b> Werbeclips gezeigt.`;
      };
      const SAETZE = [
        "Klick an, was du ansehen willst. Schau dabei auf die Vielfalt.",
        "Die Blase ist da: Fast alles gehört zu einem Thema. Bring die Vielfalt wieder über 70 %.",
      ];
      const nimm = (t, staerke) => {
        klicks++;
        verdienst += 2;
        punkte[t] += staerke;
        // Was man nicht anklickt, rutscht nach hinten
        if (staerke > 0.9) punkte = punkte.map((p, i) => (i == t ? p * 1.45 : p * 0.86));
        male();
        pruefe();
      };
      const pruefe = () => {
        const v = vielfalt();
        if (stufe == 0 && v < 0.45) {
          stufe = 1;
          k.stand(1);
          q(".kg-loeschen").hidden = q(".kg-suche").hidden = false;
          k.melde(`Nach ${klicks} Klicks. ${SAETZE[1]}`, "ja");
          k.passt();
        } else if (stufe == 1 && v > 0.7) {
          stufe = 2;
          k.stand(2);
          k.melde("Geschafft! Und jetzt: Warum baut die App überhaupt eine Blase?", "ja");
          const W = k.misch([
            ["Je länger du bleibst, desto mehr Werbung kann sie zeigen. Damit verdient sie Geld.", 1],
            ["Sie will dir eine bestimmte Meinung verbieten.", 0],
            ["Der Algorithmus kennt nur wenige Videos.", 0],
          ]);
          q(".kg-messen").innerHTML =
            `<div class="sp-wahl kg-warum">${W.map(([t, g]) => `<button type="button" data-g="${g}">${t}</button>`).join("")}</div>`;
          q(".kg-warum").onclick = e => {
            const b = e.target.closest("button");
            if (!b || b.disabled) return;
            if (b.dataset.g != "1") {
              b.disabled = true;
              return k.melde("Nein. Denk daran, womit eine kostenlose App Geld verdient.", "nein");
            }
            b.classList.add("ja");
            k.stand(3);
            k.melde("Genau. Die App belohnt sich selbst für deine Zeit, nicht für dein Wissen.", "ja");
            gut();
          };
          k.passt();
        } else if (stufe == 0 && klicks >= 8 && v > 0.75)
          k.melde(
            "Du schaust sehr gemischt. Klick jetzt ein paarmal auf dasselbe Thema und sieh, was passiert.",
          );
      };
      q(".kg-videos").onclick = e => {
        const b = e.target.closest("[data-t]");
        if (b && stufe < 2) nimm(+b.dataset.t, 1);
      };
      q(".kg-loeschen").onclick = () => {
        punkte = THEMEN_BLASE.map(() => 1);
        klicks = 0;
        male();
        pruefe();
      };
      q(".kg-suche").onclick = e => {
        const b = e.target.closest("[data-s]");
        if (!b) return;
        // Selbst gesucht: zieht das Thema nach vorn, ohne die anderen zu verdrängen
        const max = Math.max(...punkte);
        punkte[+b.dataset.s] = Math.max(punkte[+b.dataset.s], max * 0.7);
        klicks++;
        male();
        pruefe();
      };
      male();
      k.melde(SAETZE[0]);
    },
  });
}

/* ---------- Wer schreibt hier? ---------- */
SPIELKASTEN("kg", "ki-turing", {
  titel: "Wer sitzt am anderen Ende?",
  tipps: () => [
    "Madame Chat kennt nur ihre Regeln. Passt keine, wiederholt sie ihre Ausrede.",
    "Gepetta klingt immer flüssig, auch wenn etwas nicht stimmt. Sie weiß nicht, dass sie etwas nicht weiß.",
    "Lea erlebt etwas: Sie ist müde, erinnert sich an gestern, fragt nach und vertippt sich auch mal.",
  ],
  bau(el, d, gut, k) {
    const R = d.runden;
    const WER = {
      chat: "Madame Chat, mit Regeln",
      gepetta: "Gepetta, ein Sprachmodell",
      lea: "Lea, eine echte Hündin",
    };
    let r = 0,
      fehler = 0,
      schon = false;
    el.innerHTML = `<div class="kg-chat"></div><div class="sp-wahl kg-wer">${Object.entries(WER)
      .map(([w, t]) => `<button type="button" data-w="${w}">${KISPIEL.kopf(w)}${t}</button>`)
      .join("")}</div>${k.fuss(R.length, "")}`;
    const q = s => el.querySelector(s);
    const zeige = () => {
      schon = false;
      q(".kg-chat").innerHTML = R[r].chat
        .map(([w, t]) => `<p class="${w == "du" ? "du" : "x"}">${t}</p>`)
        .join("");
      el.querySelectorAll(".kg-wer button").forEach(
        b => ((b.disabled = false), b.classList.remove("ja", "nein")),
      );
      k.melde(`Chat ${r + 1}: Wer antwortet dir?`);
      k.passt();
    };
    q(".kg-wer").onclick = e => {
      const b = e.target.closest("[data-w]");
      if (!b || b.disabled) return;
      if (b.dataset.w != R[r].wer) {
        if (!schon) fehler++;
        schon = true;
        b.disabled = true;
        b.classList.add("nein");
        return k.melde("Eher nicht. Lies die Antworten noch einmal genau.", "nein");
      }
      b.classList.add("ja");
      el.querySelectorAll(".kg-wer button").forEach(x => (x.disabled = true));
      const warum = R[r].warum;
      k.stand(++r);
      if (r < R.length) {
        k.melde(warum, "ja");
        k.weiter("Nächster Chat", zeige);
      } else {
        k.melde(`${warum} ${k.sterne(1 - fehler / R.length)}`, "ja");
        gut();
      }
    };
    zeige();
  },
});

/* ---------- Chancen und Risiken auf der Waage ---------- */
SPIELKASTEN("kg", "ki-waage", {
  titel: "Auf die Waage",
  tipps: () => [
    "Hilft es jemandem? Dann ist es eine Chance. Kann es jemandem schaden oder unfair sein? Dann ist es ein Risiko.",
  ],
  bau(el, d, gut, k) {
    const F = d.faelle;
    const URTEIL = ["Ja, einsetzen", "Nur mit Regeln", "Nein, lieber nicht"];
    const urteile = [];
    let f = 0,
      fehler = 0,
      karten = 0;
    el.innerHTML = `<div class="kg-waage"><div class="kg-fall"></div><div class="kg-balken"><div class="kg-arm"><i></i><ul data-p="c"></ul><ul data-p="r"></ul></div><div class="kg-fussplatte"></div></div><div class="kg-argument" aria-live="polite"></div></div><div class="sp-wahl kg-hin"></div>${k.fuss(F.length, "")}`;
    const q = s => el.querySelector(s);
    const fall = () => {
      const X = F[f];
      const offen = k.misch(X.karten);
      const liegt = { c: [], r: [] };
      const male = () => {
        q(".kg-arm").style.setProperty("--w", neigung(liegt.r.length - liegt.c.length) + "deg");
        for (const p of ["c", "r"])
          q(`[data-p="${p}"]`).innerHTML =
            `<li class="kopf">${p == "c" ? "Chancen" : "Risiken"}</li>${liegt[p].map(t => `<li>${t}</li>`).join("")}`;
        q(".kg-argument").innerHTML = offen[0] ? `<b>${offen[0][0]}</b>` : "";
      };
      q(".kg-fall").innerHTML =
        `${X.bild ? `<img src="${KISPIEL.bild("ding-" + X.bild)}" alt="">` : ""}<div><strong>${X.name}</strong><p>${X.text}</p></div>`;
      q(".kg-hin").innerHTML =
        '<button type="button" data-h="c">← Chance</button><button type="button" data-h="r">Risiko →</button>';
      k.melde("Ist das eine Chance oder ein Risiko?");
      q(".kg-hin").onclick = e => {
        const b = e.target.closest("button");
        if (!b) return;
        if (b.dataset.u) {
          urteile.push(+b.dataset.u);
          k.stand(++f);
          if (f < F.length) return fall();
          q(".kg-hin").innerHTML = "";
          q(".kg-argument").innerHTML =
            `<ul class="kg-urteile">${F.map((x, i) => `<li><b>${x.name}:</b> ${URTEIL[urteile[i]]}</li>`).join("")}</ul>`;
          k.melde(
            `Das sind deine Urteile. Vergleicht sie zu zweit: Wo seid ihr verschiedener Meinung, und warum? ${k.sterne(1 - fehler / karten)}`,
            "ja",
          );
          gut();
          return;
        }
        karten++;
        const [t, soll, warum] = offen[0];
        if (b.dataset.h != soll) {
          fehler++;
          KISPIEL.wackel(q(".kg-argument"));
          return k.melde(
            warum ||
              (soll == "c"
                ? "Das nützt jemandem. Es gehört zu den Chancen."
                : "Das kann jemandem schaden. Es gehört zu den Risiken."),
            "nein",
          );
        }
        liegt[soll].push(t);
        offen.shift();
        male();
        if (offen.length) return k.melde("Passt. Und das hier?", "ja");
        q(".kg-hin").innerHTML = URTEIL.map(
          (u, i) => `<button type="button" data-u="${i}">${u}</button>`,
        ).join("");
        k.melde(
          "Jetzt entscheidest du. Hier gibt es kein Richtig oder Falsch, aber du brauchst einen Grund.",
        );
      };
      male();
      k.passt();
    };
    const neigung = n => Math.max(-9, Math.min(9, n * 4));
    fall();
  },
});
