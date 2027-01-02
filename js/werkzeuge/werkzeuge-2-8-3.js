/* Kleine Spiele für Modul 2.8.3 (Sei kein Frosch!). Die großen Programme stehen in js/film.
   Aussehen: css/paula-werkzeuge.css. Die Spiele stehen in der Reihenfolge der Stunden.

   paula-zeichen     Sprechzeichen in einen Text setzen: Pausen, Betonung, Stimme hoch oder runter
   paula-netz        Robs Beute sortieren: darf in den Film, nur mit Namen, Finger weg
   paula-angel       Ideen für den eigenen Film angeln
   paula-kommandos   die Rufe am Set in die richtige Reihenfolge bringen
   paula-anschluss   zwei Bilder derselben Szene, was hat sich verändert? */
{
  const KOPF = n => `bilder/paula/kopf-${n}.svg`;
  const wackel = el => {
    el.classList.remove("pq-wackel");
    void el.offsetWidth; // sonst läuft die Bewegung kein zweites Mal
    el.classList.add("pq-wackel");
  };
  const geraeusch = name => {
    const v = document.querySelector('script[src*="werkzeuge-2-8-3"]')?.src.match(/\?.*$/)?.[0] || "";
    new Audio(`medien/film/${name}.mp3${v}`).play?.().catch(() => {});
  };

  /* ---------- Stunde 3: Sprechzeichen ----------
     daten: { saetze: [{ t: Text, pausen: { 3: 1 }, darf: [7], betont: [[8], [2, 3]], ende: { 8: "runter" } }] }
     pausen: nach Wort 3 eine kurze (1) oder lange (2) Pause. darf: Hier ist eine Pause auch in Ordnung.
     betont: aus jeder Gruppe genau ein Wort. ende: die Stimme nach diesem Wort. Gezählt wird ab 0 */
  SPIELKASTEN("p28", "paula-zeichen", {
    titel: "Sprechzeichen",
    tipps: () => [
      "Lies den Text leise vor. Wo holst du Luft? Dort gehört eine Pause hin.",
      "Betont wird, was neu oder wichtig ist. In jedem Satz genau ein Wort.",
      "Bei Fragen mit Ja oder Nein geht die Stimme am Ende hoch, sonst runter.",
    ],
    bau(el, d, gut, k) {
      const PAUSE = ["", "|", "‖"];
      const S = d.saetze.map(s => ({ ...s, w: s.t.split(" "), p: {}, b: new Set(), e: {} }));
      let fehler = 0;
      el.innerHTML = `<ul class="pq-legende"><li><b>|</b> kurze Pause</li><li><b>‖</b> lange Pause</li><li><u>Wort</u> betonen</li><li><b>↘</b> Stimme runter</li><li><b>↗</b> Stimme hoch</li></ul><div class="pq-text"></div>${k.fuss(S.length, "Tippe auf Wörter, auf die Lücken dazwischen und auf die Kreise am Satzende.")}`;
      const feld = el.querySelector(".pq-text");
      const male = (pruef = false) => {
        feld.innerHTML = S.map(
          (s, i) =>
            `<p${pruef && s.ok ? ' class="ok"' : ""}>${s.w
              .map((w, j) => {
                const soll = s.pausen[j] || 0;
                const ist = s.p[j] || 0;
                const pf =
                  pruef &&
                  !(
                    ist == soll ||
                    (ist && !soll && s.darf?.includes(j)) ||
                    (ist == 1 && soll == 2 && s.locker)
                  );
                const bf = pruef && s.b.has(j) && !s.betont.some(g => g.includes(j));
                const ef = pruef && s.ende[j] && s.e[j] != s.ende[j];
                return `<button type="button" class="wort${s.b.has(j) ? " an" : ""}${bf ? " nein" : ""}" data-w="${i}.${j}" aria-pressed="${s.b.has(j)}">${w}</button>${
                  s.ende[j]
                    ? `<button type="button" class="ton${ef ? " nein" : ""}" data-e="${i}.${j}" aria-label="Stimme am Satzende">${{ runter: "↘", hoch: "↗" }[s.e[j]] || ""}</button>`
                    : ""
                }${j < s.w.length - 1 || s.pausen[j] ? `<button type="button" class="luecke${ist ? " an" : ""}${pf ? " nein" : ""}" data-p="${i}.${j}" aria-label="Pause nach ${w.replace(/[^\p{L}]/gu, "")}">${PAUSE[ist] || ""}</button>` : ""}`;
              })
              .join("")}</p>`,
        ).join("");
      };
      const pruefe = () => {
        S.forEach(s => {
          s.ok =
            s.w.every((_, j) => {
              const [soll, ist] = [s.pausen[j] || 0, s.p[j] || 0];
              return ist == soll || (ist && !soll && s.darf?.includes(j));
            }) &&
            s.betont.every(g => g.filter(j => s.b.has(j)).length == 1) &&
            s.b.size == s.betont.length &&
            Object.entries(s.ende).every(([j, r]) => s.e[j] == r);
        });
        const n = S.filter(s => s.ok).length;
        k.stand(n);
        male(true);
        if (n == S.length) {
          el.querySelector(".pq-pruef").remove();
          k.melde(`${k.sterne(1 - fehler * 0.18)} ${d.ende || "So klingt es nach Radio."}`, "ja");
          return gut();
        }
        fehler++;
        const s = S.find(x => !x.ok);
        const fehlt = s.betont.some(g => !g.some(j => s.b.has(j)));
        k.melde(
          s.b.size > s.betont.length
            ? "Wer alles betont, betont nichts. Ein Wort je Satz genügt."
            : fehlt
              ? "In einem Satz fehlt noch das wichtige Wort. Oder es ist ein anderes gemeint."
              : Object.keys(s.ende).some(j => s.e[j] != s.ende[j])
                ? "Hör auf das Satzende: Ist es eine Frage oder eine Aussage?"
                : "Die Pausen sitzen noch nicht. Rot umrandet ist, was nicht passt.",
          "nein",
        );
      };
      feld.onclick = e => {
        const b = e.target.closest("button");
        if (!b || S.every(s => s.ok)) return;
        const [art, v] = Object.entries(b.dataset)[0];
        const [i, j] = v.split(".").map(Number);
        const s = S[i];
        if (art == "w") s.b.has(j) ? s.b.delete(j) : s.b.add(j);
        if (art == "p") s.p[j] = ((s.p[j] || 0) + 1) % 3;
        if (art == "e") s.e[j] = { undefined: "runter", runter: "hoch" }[s.e[j]];
        male();
        feld.querySelector(`[data-${art}="${v}"]`).focus({ preventScroll: true });
      };
      male();
      const p = document.createElement("button");
      p.type = "button";
      p.className = "weiter pq-pruef";
      p.textContent = "Prüfen";
      p.onclick = pruefe;
      el.querySelector(".sp-fuss").append(p);
      el.loese = () => {
        S.forEach(s =>
          Object.assign(s, { p: { ...s.pausen }, b: new Set(s.betont.map(g => g[0])), e: { ...s.ende } }),
        );
        pruefe();
      };
    },
  });

  /* ---------- Stunde 8: Robs Netz ----------
     daten: { kisten: [[Text, Farbe], …], dinge: [[Bild, Text, Nummer der Kiste, Begründung], …], frage, ende, tipps } */
  SPIELKASTEN("p28", "paula-netz", {
    titel: "Robs Netz",
    tipps: d => d.tipps || [],
    bau(el, d, gut, k) {
      const offen = k.misch(d.dinge.map((_, i) => i));
      const n = offen.length;
      let [da, fehler, schon] = [0, 0, false];
      el.innerHTML = `<div class="pq-netz"><figure><img src="bilder/figuren/rob.svg" alt="Rob Kopie"><figcaption></figcaption></figure><div class="pq-fang" aria-live="polite"></div></div><div class="pq-kisten">${d.kisten.map(([t, f], i) => `<button type="button" data-k="${i}" style="--f:${f}">${t}</button>`).join("")}</div>${k.fuss(n, d.frage)}`;
      const q = s => el.querySelector(s);
      const zeige = () => {
        const [bild, text, , , ruf] = d.dinge[offen[0]];
        q(".pq-fang").innerHTML = `<img src="bilder/paula/beute-${bild}.svg" alt=""><b>${text}</b>`;
        q("figcaption").textContent = `„${ruf || "Hab ich im Netz gefunden!"}“`;
        q(".pq-fang").classList.remove("fort");
        el.querySelectorAll(".pq-kisten button").forEach(b => ((b.disabled = false), (b.className = "")));
        schon = false;
      };
      q(".pq-kisten").onclick = e => {
        const b = e.target.closest("button");
        if (!b || b.disabled) return;
        const [, , soll, warum] = d.dinge[offen[0]];
        if (+b.dataset.k != soll) {
          if (!schon) fehler++;
          schon = true;
          b.disabled = true;
          b.className = "nein";
          wackel(q(".pq-fang"));
          return k.melde(`Nicht ganz. ${warum}`, "nein");
        }
        b.className = "ja";
        offen.shift();
        k.stand(++da);
        q(".pq-fang").classList.add("fort");
        el.querySelectorAll(".pq-kisten button").forEach(x => (x.disabled = true));
        if (offen.length) {
          k.melde(`<b>Stimmt.</b> ${warum}`, "ja");
          return k.weiter("Weiter", () => (k.melde(d.frage), zeige()));
        }
        k.melde(`${warum} ${k.sterne(1 - fehler / n)} ${d.ende || ""}`, "ja");
        gut();
      };
      zeige();
      el.antwort = () => d.dinge[offen[0]]?.[2];
    },
  });

  /* ---------- Stunde 9: Ideen angeln ----------
     daten: { ideen: [[Art aus FILMMAPPE.ARTEN, Idee, erstes Bild], …] } */
  SPIELKASTEN("p28", "paula-angel", {
    titel: "Ideen angeln",
    tipps: () => [
      "Gute Kurzfilme haben nur eine Idee. Wenn ihr sie in einem Satz erzählen könnt, ist sie gut genug.",
      "Nehmt etwas, das ihr wirklich drehen könnt: ein Ort, den es in der Schule gibt, und Dinge, die ihr habt.",
    ],
    bau(el, d, gut, k) {
      const NAME = {
        erklaer: "Erklärfilm",
        tutorial: "Anleitung",
        sketch: "Sketch",
        werbung: "Werbefilm",
        doku: "Reportage",
        interview: "Interview",
      };
      let L = [];
      const mag = new Set();
      el.innerHTML = `<div class="pq-see"><img src="bilder/paula/angeln.svg" alt="Paula sitzt im Boot und angelt"><div class="pq-fische" aria-live="polite"></div></div><div class="pq-korb"><h4>Im Eimer</h4><ul></ul></div>${k.fuss(0, "Werft die Angel aus. Was euch gefällt, kommt in den Eimer.")}`;
      const q = s => el.querySelector(s);
      const korb = () => {
        q(".pq-korb").hidden = !mag.size;
        q(".pq-korb ul").innerHTML = [...mag]
          .map(
            i =>
              `<li><span><b>${NAME[d.ideen[i][0]]}:</b> ${d.ideen[i][1]}</span><button type="button" data-nimm="${i}">In die Filmmappe</button></li>`,
          )
          .join("");
      };
      const wirf = () => {
        if (L.length < 3) L = k.misch(d.ideen.map((_, i) => i)).filter(i => !mag.has(i));
        q(".pq-fische").innerHTML = L.splice(0, 3)
          .map(
            i =>
              `<article><h4>${NAME[d.ideen[i][0]]}</h4><p>${d.ideen[i][1]}</p><p class="erst"><b>Erstes Bild:</b> ${d.ideen[i][2]}</p><button type="button" data-i="${i}">In den Eimer</button></article>`,
          )
          .join("");
        q(".pq-see").classList.add("da");
        q(".weiter").textContent = "Noch einmal auswerfen";
        k.passt();
      };
      el.addEventListener("click", async e => {
        const b = e.target.closest("button");
        if (b?.dataset.i) {
          mag.add(+b.dataset.i);
          b.disabled = true;
          b.textContent = "Ist im Eimer";
          korb();
          k.melde(
            mag.size > 2
              ? "Genug geangelt. Stimmt ab: Jede Person hat zwei Stimmen."
              : "Gute Wahl. Vielleicht beißt noch etwas Besseres an.",
            "ja",
          );
          gut();
        } else if (b?.dataset.nimm) {
          const [art, idee] = d.ideen[b.dataset.nimm];
          b.disabled = true;
          try {
            await FILMSTAND.mappe();
            FILMMAPPE.aendere(x => Object.assign(x, { art, thema: idee }));
            b.textContent = "Steht drin";
            k.melde(
              "Die Idee steht in der Filmmappe. Auf der nächsten Seite macht ihr sie zu eurer eigenen.",
              "ja",
            );
          } catch (x) {
            console.error(x);
            b.disabled = false;
            k.melde("Die Filmmappe konnte nicht geladen werden. Schreibt euch die Idee auf.", "nein");
          }
        }
      });
      const w = document.createElement("button");
      w.type = "button";
      w.className = "weiter";
      w.textContent = "Angel auswerfen";
      w.onclick = wirf;
      q(".sp-fuss").append(w);
      korb();
    },
  });

  /* ---------- Stunde 11: Kommandos am Set ---------- */
  const RUFE = [
    ["terry", "Terry Min", "Ruhe bitte, wir drehen!", ""],
    [
      "paula-3",
      "Paula",
      "Ton ab!",
      "Wenn jetzt noch jemand redet, ist es auf der Aufnahme. Erst muss Ruhe sein.",
    ],
    [
      "mick",
      "Mick Rofon",
      "Läuft!",
      "Mick hat noch gar nichts eingeschaltet. Erst muss jemand „Ton ab!“ rufen.",
    ],
    [
      "paula-3",
      "Paula",
      "Kamera ab!",
      "Erst der Ton, dann die Kamera. Das hat Tradition: Früher war Film teuer, Tonband war billig.",
    ],
    ["carmen", "Carmen Ra", "Kamera läuft!", "Carmen wartet noch auf ihr Kommando."],
    [
      "adebar",
      "Adebar",
      "Szene 1, Bild 4, die erste!",
      "Die Klappe muss auf Bild und Ton zu sehen und zu hören sein. Dafür müssen beide laufen.",
    ],
    ["paula-3", "Paula", "Und bitte!", "Axel würde losspielen, und niemand nimmt ihn auf."],
    ["paula-3", "Paula", "Danke, aus!", "Da wurde ja noch gar nicht gespielt."],
  ];
  SPIELKASTEN("p28", "paula-kommandos", {
    titel: "Ruhe bitte!",
    tipps: () => [
      "Zuerst wird es still, dann laufen die Geräte an, dann kommt die Klappe, erst danach wird gespielt.",
      "Nach jedem „ab!“ antwortet jemand, dass es läuft. Der Ton kommt vor der Kamera.",
    ],
    bau(el, d, gut, k) {
      const N = RUFE.length;
      let n = 0;
      let fehler = 0;
      const karte = (i, dran) =>
        `<img src="${KOPF(RUFE[i][0])}" alt=""><span><small>${RUFE[i][1]}</small>${dran ? `„${RUFE[i][2]}“` : RUFE[i][2]}</span>`;
      el.innerHTML = `<ol class="pq-rufe">${RUFE.map(() => "<li></li>").join("")}</ol><div class="pq-wahl">${k
        .misch(RUFE.map((_, i) => i))
        .map(i => `<button type="button" data-r="${i}">${karte(i, true)}</button>`)
        .join("")}</div>${k.fuss(N, "Wer ruft zuerst?")}`;
      const Z = [...el.querySelectorAll(".pq-rufe li")];
      Z[0].className = "dran";
      el.querySelector(".pq-wahl").onclick = e => {
        const b = e.target.closest("button");
        if (!b || b.disabled) return;
        const i = +b.dataset.r;
        if (i != n) {
          fehler++;
          wackel(b);
          return k.melde(RUFE[i][3] || "Noch nicht.", "nein");
        }
        b.disabled = true;
        Z[n].className = "da";
        Z[n].innerHTML = karte(i);
        if (i == 5) geraeusch("g-klappe");
        k.stand(++n);
        if (n < N) {
          Z[n].className = "dran";
          return k.melde(
            [
              "",
              "Es ist still. Und jetzt?",
              "Mick drückt auf Aufnahme.",
              "Der Ton läuft. Weiter?",
              "Carmen drückt auf Aufnahme.",
              "Alles läuft. Wer fehlt noch?",
              "KLAPP! Axel holt tief Luft.",
              "Axel spielt. Er spielt wirklich gut. Und wann ist Schluss?",
            ][n],
            "ja",
          );
        }
        k.melde(
          `${k.sterne(1 - fehler / N)} Im Kasten! Sprecht die Rufe jetzt laut mit verteilten Rollen.`,
          "ja",
        );
        gut();
      };
    },
  });

  /* ---------- Stunde 12: Anschlussfehler ----------
     daten: { links, rechts, b, h, stellen: [[x, y, Radius, Text], …], ende }   Maße wie in der Zeichnung */
  SPIELKASTEN("p28", "paula-anschluss", {
    titel: "Anschlussfehler",
    tipps: d => [
      "Vergleiche erst den Hintergrund, dann den Tisch, dann die Kleidung.",
      el => `Schau dir die Stelle hier an: ${el.fehlt?.()[0]?.[4] || "alles gefunden"}.`,
    ],
    bau(el, d, gut, k) {
      const da = new Set();
      let daneben = 0;
      el.fehlt = () => d.stellen.filter((_, i) => !da.has(i));
      el.innerHTML = `<div class="pq-paar"><figure><img src="${d.links}" alt="${d.alt[0]}"><figcaption>Dienstag, 1. Drehtag</figcaption></figure><figure class="such"><img src="${d.rechts}" alt="${d.alt[1]}"><svg viewBox="0 0 ${d.b} ${d.h}" aria-hidden="true"></svg><figcaption>Freitag, 2. Drehtag</figcaption></figure></div>${k.fuss(d.stellen.length, "Im Film folgen beide Bilder direkt aufeinander. Tippe rechts auf alles, was sich verändert hat.")}`;
      const svg = el.querySelector("svg");
      el.querySelector(".such").onclick = e => {
        const r = svg.getBoundingClientRect();
        const [x, y] = [((e.clientX - r.left) / r.width) * d.b, ((e.clientY - r.top) / r.height) * d.h];
        if (y > d.h) return;
        const i = d.stellen.findIndex(([a, b, q], j) => !da.has(j) && Math.hypot(x - a, y - b) <= q);
        if (i < 0) {
          if (d.stellen.some(([a, b, q]) => Math.hypot(x - a, y - b) <= q)) return;
          daneben++;
          return k.melde("Das war am Dienstag auch schon so.");
        }
        da.add(i);
        const [a, b, q, t] = d.stellen[i];
        svg.insertAdjacentHTML("beforeend", `<circle cx="${a}" cy="${b}" r="${q}"/>`);
        k.stand(da.size);
        if (da.size < d.stellen.length) return k.melde(t, "ja");
        k.melde(`${k.sterne(d.stellen.length / (d.stellen.length + daneben))} ${t} ${d.ende}`, "ja");
        gut();
      };
    },
  });
}
