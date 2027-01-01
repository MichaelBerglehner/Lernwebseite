/* Die Spiele von Modul 2.3.1 (Kein Hahn kräht), zweiter Teil: alles rund um Abfragen. DATENSPIEL steht in werkzeuge-2-3-1.js,
   das Aussehen in css/abe-werkzeuge.css. Was richtig ist, rechnet die Datenbank aus js/daten selbst aus.

   seidebbie     Eine Abfrage lesen und selbst Spalten und Zeilen antippen
                 { tabelle: { name, felder: ["Ort Text", …], zeilen }, runden: [["SELECT …", "Satz, wenn es stimmt"]] }
   fehlerteufel  Die Fehlerstelle antippen, dann verbessern
                 { bank: { … }, runden: [{ sql: "SELECT Ort{,} FROM …", wahl: ["*…", "…"], richtig: "SELECT …", satz }] }
                 Zwischen den geschweiften Klammern steht die Fehlerstelle
   muster        Was passt auf das Muster? Danach selbst ein Muster bauen
                 { runden: [{ muster: "H_hn", worte: ["Hahn", …], satz } oder { treffer: […], daneben: […], loesung: "%er", satz }] }
   mengen        Kreise ausmalen: { kreise: ["kann fliegen", "wiegt unter 1 kg"], tiere: ["Elefant", "Schwan", "Maus", "Elster"],
                 runden: [["<b>A</b> AND <b>B</b>", [3], "Satz"]] }
                 Die Felder heißen nach den Kreisen, in denen sie liegen: 0 außen, 1 nur A, 2 nur B, 3 A und B, 4 nur C …
   rangieren     Zeilen in der Reihenfolge antippen, in der ORDER BY sie ausgibt: Angaben wie bei seidebbie
   strecke       Der Spur auf der Karte folgen: { orte: { Marienplatz: [x, y] }, spur: [["15.6., 4:40 Uhr", "Marienplatz", "Text"]] }
                 x und y in Prozent. [x, y, "rechts"] oder "drueber": Der Name steht neben oder über dem Punkt statt darunter */

/* ---------- Heute bist du Debbie ---------- */
SPIELKASTEN("dz", "seidebbie", {
  titel: "Heute bist du Debbie",
  tipps: () => [
    "Lies zuerst, was hinter SELECT steht: Diese Spalten tippst du oben an. Ein * heißt: alle Spalten.",
    "Dann schaust du hinter WHERE. Geh Zeile für Zeile durch und frag dich: Stimmt das hier?",
    "Steht kein WHERE da, kommen alle Zeilen ins Ergebnis.",
  ],
  bau(el, d, gut, k) {
    el.innerHTML = `<div class="dz-debbie"><p>Debbie holt die Karteikarten …</p></div>${k.fuss(d.runden.length, "")}`;
    DATENSPIEL.mit(el, D => {
      const bank = new D.Bank({ tabellen: [d.tabelle] });
      const t = bank.tabellen[0];
      let i = 0,
        fehler = 0;
      const q = s => el.querySelector(s);
      const runde = () => {
        const [sql, satz] = d.runden[i];
        const E = D.sql(bank, sql);
        const S = new Set(E.spalten.map(s => bank.feldNr(t, s.name)));
        const Z = new Set(E.herkunft);
        const s = new Set(),
          z = new Set();
        let erst = true;
        q(".dz-debbie").innerHTML =
          `<div class="dz-auftrag"><img src="${DATENSPIEL.kopf("debbie")}" alt="">${DATENSPIEL.sql(sql)}</div><div class="dz-rolle">${DATENSPIEL.tafel(
            t.felder.map(
              (f, j) => `<button type="button" data-sp="${j}" aria-pressed="false">${f.name}</button>`,
            ),
            t.zeilen.map(y => y.map((w, j) => D.esc(D.zeig(t.felder[j].typ, w)))),
            t.name,
          )}</div><button type="button" class="dz-los">Karten herausgeben</button>`;
        el.querySelectorAll(".dz-tafel tbody tr").forEach(r => {
          r.tabIndex = 0;
          r.setAttribute("role", "checkbox");
          r.setAttribute("aria-checked", "false");
        });
        k.melde("Tippe oben die Spalten an und darunter die Zeilen, die ins Ergebnis kommen.");
        const male = () => {
          el.querySelectorAll("[data-sp]").forEach(b => b.setAttribute("aria-pressed", s.has(+b.dataset.sp)));
          el.querySelectorAll(".dz-tafel tbody tr").forEach(r =>
            r.setAttribute("aria-checked", z.has(+r.dataset.z)),
          );
          el.querySelectorAll(".dz-tafel td").forEach(c =>
            c.classList.toggle("an", z.has(+c.parentElement.dataset.z) && s.has(+c.dataset.s)),
          );
        };
        const um = (M, x) => (M.has(x) ? M.delete(x) : M.add(x), male());
        const T = q(".dz-tafel");
        T.onclick = e => {
          const b = e.target.closest("[data-sp]");
          if (b) return um(s, +b.dataset.sp);
          const r = e.target.closest("tbody tr");
          if (r) um(z, +r.dataset.z);
        };
        T.onkeydown = e => {
          if ((e.key == "Enter" || e.key == " ") && e.target.matches("tbody tr")) {
            e.preventDefault();
            um(z, +e.target.dataset.z);
          }
        };
        q(".dz-los").onclick = () => {
          const viel = [...z].filter(x => !Z.has(x)).length,
            wenig = [...Z].filter(x => !z.has(x)).length;
          const spalten = [...s].some(x => !S.has(x)) || [...S].some(x => !s.has(x));
          if (spalten || viel || wenig) {
            if (erst) fehler++;
            erst = false;
            return k.melde(
              spalten
                ? /SELECT\s+(DISTINCT\s+)?\*/i.test(sql)
                  ? "Bei den Spalten stimmt etwas nicht. Der Stern bedeutet: alle Spalten."
                  : "Bei den Spalten stimmt etwas nicht. Schau hinter SELECT."
                : viel && wenig
                  ? "Die Spalten stimmen. Bei den Zeilen ist eine falsche dabei, und eine fehlt."
                  : viel
                    ? `Die Spalten stimmen. Aber ${viel == 1 ? "eine Zeile ist" : viel + " Zeilen sind"} zu viel.`
                    : `Die Spalten stimmen. Aber ${wenig == 1 ? "eine Zeile fehlt" : wenig + " Zeilen fehlen"} noch.`,
              "nein",
            );
          }
          q(".dz-los").remove();
          T.onclick = T.onkeydown = null;
          k.stand(++i);
          if (i < d.runden.length) {
            k.melde(satz, "ja");
            return k.weiter("Nächste Abfrage", runde);
          }
          k.melde(`${satz} ${k.sterne(1 - fehler / d.runden.length)}`, "ja");
          gut();
        };
        k.passt();
      };
      runde();
    });
  },
});

/* ---------- Der Fehlerteufel ---------- */
SPIELKASTEN("dz", "fehlerteufel", {
  titel: "Der Fehlerteufel",
  tipps: () => [
    "Die Reihenfolge ist immer dieselbe: SELECT, FROM, WHERE, ORDER BY.",
    "Texte und Tage stehen in Hochkommas, Zahlen nicht. Hinter der letzten Spalte steht kein Komma.",
    "Stimmt der Name? Ein vertauschter Buchstabe reicht, und Debbie versteht nichts mehr.",
  ],
  bau(el, d, gut, k) {
    el.innerHTML = `<div class="dz-teufel"></div>${k.fuss(d.runden.length, "")}`;
    DATENSPIEL.mit(el, D => {
      let i = 0,
        fehler = 0;
      const q = s => el.querySelector(s);
      const runde = () => {
        const r = d.runden[i];
        const a = r.sql.indexOf("{"),
          e = r.sql.indexOf("}") - 1;
        const text = r.sql.replace(/[{}]/g, "");
        let erst = true;
        const S = D.stuecke(text);
        q(".dz-teufel").innerHTML =
          `<div class="dz-auftrag"><img src="${DATENSPIEL.kopf("debbie")}" alt=""><p>${r.klage || "Das verstehe ich nicht."}</p></div><pre class="dz-sql dz-stellen">${S.map(
            s =>
              s.typ == "platz"
                ? D.esc(s.w)
                : `<button type="button" data-a="${s.a}" data-e="${s.e}">${D.farben(s.w)}</button>`,
          ).join("")}</pre><div class="dz-heilen"></div>`;
        k.melde("Wo steckt der Fehler? Tippe auf die Stelle.");
        q(".dz-stellen").onclick = x => {
          const b = x.target.closest("button");
          if (!b) return;
          if (+b.dataset.e <= a || +b.dataset.a >= e) {
            if (erst) fehler++;
            erst = false;
            DATENSPIEL.wackel(b);
            return k.melde(`„${b.textContent}“ ist in Ordnung. Such weiter.`, "nein");
          }
          q(".dz-stellen").onclick = null;
          b.classList.add("rot");
          k.melde("Da ist er! Wie verbesserst du die Stelle?", "ja");
          q(".dz-heilen").innerHTML = `<div class="sp-wahl">${k
            .misch(r.wahl.map((_, j) => j))
            .map(j => `<button type="button" data-w="${j}">${r.wahl[j].replace(/^\*/, "")}</button>`)
            .join("")}</div>`;
          q(".dz-heilen").onclick = y => {
            const w = y.target.closest("button");
            if (!w || w.disabled) return;
            if (!r.wahl[+w.dataset.w].startsWith("*")) {
              if (erst) fehler++;
              erst = false;
              w.disabled = true;
              w.classList.add("nein");
              return k.melde("Damit klappt es auch nicht.", "nein");
            }
            q(".dz-stellen").outerHTML = DATENSPIEL.sql(r.richtig);
            q(".dz-heilen").innerHTML = "";
            q(".dz-auftrag p").textContent = "Ah! Das verstehe ich.";
            k.stand(++i);
            if (i < d.runden.length) {
              k.melde(r.satz, "ja");
              return k.weiter("Weiter", runde);
            }
            k.melde(`${r.satz} ${k.sterne(1 - fehler / d.runden.length)}`, "ja");
            gut();
          };
          k.passt();
        };
        k.passt();
      };
      runde();
    });
  },
});

/* ---------- Jo Ker und die Muster ---------- */
SPIELKASTEN("dz", "muster", {
  titel: "Jo Ker und die Muster",
  tipps: () => [
    "Der Unterstrich _ steht für genau ein Zeichen. Zähl die Buchstaben nach.",
    "Das Prozentzeichen % steht für beliebig viele Zeichen. Auch für gar keines!",
    "Beim Bauen: Was haben alle gesuchten Wörter gemeinsam? Das schreibst du hin, den Rest übernimmt Jo.",
  ],
  bau(el, d, gut, k) {
    el.innerHTML = `<div class="dz-jo"></div>${k.fuss(d.runden.length, "")}`;
    DATENSPIEL.mit(el, D => {
      let i = 0,
        fehler = 0;
      const q = s => el.querySelector(s);
      const passt = (wort, muster) => {
        const b = new D.Bank({ tabellen: [{ name: "T", felder: ["W Text"], zeilen: [[wort]] }] });
        return D.sql(b, `SELECT W FROM T WHERE W LIKE '${muster.replace(/'/g, "''")}'`).zeilen.length == 1;
      };
      // Zerlegt das Wort so, dass man sieht, welche Buchstaben Jo vertritt
      const zeige = (wort, muster) => {
        const M = [...muster];
        const L = [...wort];
        const geh = (m, l) => {
          if (m == M.length) return l == L.length ? [] : null;
          if (M[m] == "%") {
            for (let n = l; n <= L.length; n++) {
              const r = geh(m + 1, n);
              if (r) return [[L.slice(l, n).join(""), "viel"], ...r];
            }
            return null;
          }
          if (l == L.length) return null;
          if (M[m] == "_") {
            const r = geh(m + 1, l + 1);
            return r && [[L[l], "eins"], ...r];
          }
          if (M[m].toLowerCase() != L[l].toLowerCase()) return null;
          const r = geh(m + 1, l + 1);
          return r && [[L[l], ""], ...r];
        };
        return (geh(0, 0) || [[wort, ""]])
          .map(([t, a]) => (a ? `<i class="${a}">${D.esc(t)}</i>` : D.esc(t)))
          .join("");
      };
      const MUSTER = m =>
        `<div class="dz-muster">LIKE <b>'${[...m].map(z => (z == "_" ? '<i class="eins">_</i>' : z == "%" ? '<i class="viel">%</i>' : D.esc(z))).join("")}'</b></div>`;
      const fertig = satz => {
        k.stand(++i);
        if (i < d.runden.length) {
          k.melde(satz, "ja");
          return k.weiter("Weiter", runde);
        }
        k.melde(`${satz} ${k.sterne(1 - fehler / (d.runden.length * 1.6))}`, "ja");
        gut();
      };
      const suchen = r => {
        const gut2 = r.worte.filter(w => passt(w, r.muster)).length;
        let da = 0;
        q(".dz-jo").innerHTML =
          `${MUSTER(r.muster)}<div class="dz-worte">${r.worte.map((w, j) => `<button type="button" data-j="${j}">${w}</button>`).join("")}</div>`;
        k.melde("Tippe alle Wörter an, die auf das Muster passen.");
        q(".dz-worte").onclick = e => {
          const b = e.target.closest("button");
          if (!b || b.disabled) return;
          const w = r.worte[+b.dataset.j];
          b.disabled = true;
          if (!passt(w, r.muster)) {
            fehler++;
            b.classList.add("nein");
            return k.melde(r.warum?.[w] || `„${w}“ passt nicht auf das Muster.`, "nein");
          }
          b.classList.add("ja");
          b.innerHTML = zeige(w, r.muster);
          if (++da < gut2) return k.melde("Passt!", "ja");
          el.querySelectorAll(".dz-worte button").forEach(x => (x.disabled = true));
          fertig(r.satz);
        };
      };
      const bauen = r => {
        q(".dz-jo").innerHTML =
          `<div class="dz-zwei"><div><b>Diese soll das Muster finden:</b><div class="dz-worte ja">${r.treffer.map(w => `<span>${w}</span>`).join("")}</div></div><div><b>Diese nicht:</b><div class="dz-worte nein">${r.daneben.map(w => `<span>${w}</span>`).join("")}</div></div></div><form class="sp-ein dz-eingabe"><label>LIKE ' <input type="text" aria-label="Dein Muster" autocomplete="off" autocapitalize="off" spellcheck="false"> '</label><button type="button" data-z="%">%</button><button type="button" data-z="_">_</button><button class="dz-los">Ausprobieren</button></form>`;
        k.melde("Bau ein Muster mit % oder _, das genau die linken Wörter findet.");
        const f = q("input");
        el.querySelectorAll("[data-z]").forEach(
          b =>
            (b.onclick = () => {
              f.setRangeText(b.dataset.z, f.selectionStart, f.selectionEnd, "end");
              f.focus();
            }),
        );
        q("form").onsubmit = e => {
          e.preventDefault();
          const m = f.value.trim().replace(/^'|'$/g, "");
          if (!m) return f.focus();
          const faerbe = (L, sp) =>
            [...el.querySelectorAll(`.dz-worte.${sp} span`)].forEach((s, j) => {
              const ok = passt(L[j], m) == (sp == "ja");
              s.className = ok ? "ok" : "rot";
            });
          faerbe(r.treffer, "ja");
          faerbe(r.daneben, "nein");
          const fehlt = r.treffer.filter(w => !passt(w, m)),
            zuviel = r.daneben.filter(w => passt(w, m));
          if (!fehlt.length && !zuviel.length) {
            if (!/[%_]/.test(m))
              return k.melde("Das klappt auch ohne Platzhalter, aber nur für dieses eine Wort.", "nein");
            f.disabled = true;
            el.querySelectorAll("form button").forEach(b => (b.disabled = true));
            return fertig(r.satz);
          }
          fehler++;
          k.melde(
            fehlt.length
              ? `„${fehlt[0]}“ findet dein Muster noch nicht.${/[*?]/.test(m) ? " In SQL heißen die Platzhalter % und _." : ""}`
              : `„${zuviel[0]}“ rutscht noch mit durch.`,
            "nein",
          );
        };
      };
      const runde = () => {
        const r = d.runden[i];
        r.muster ? suchen(r) : bauen(r);
        k.passt();
      };
      runde();
    });
  },
});

/* ---------- Kreise ausmalen ---------- */
SPIELKASTEN("dz", "mengen", {
  titel: "Und, oder, nicht",
  tipps: () => [
    "AND ist streng: Beides muss stimmen. Das ist nur dort der Fall, wo sich die Kreise überdecken.",
    "OR ist großzügig: Es reicht, wenn eines stimmt. Beides zusammen ist auch erlaubt.",
    "NOT dreht um: Gemeint ist alles, was nicht im Kreis liegt, auch der Platz ganz außen.",
    "Mit Klammern rechnest du zuerst aus, was in der Klammer steht, wie in Mathe.",
  ],
  bau(el, d, gut, k) {
    const R = d.runden;
    const LAGE = {
      2: [
        [215, 150, 118],
        [365, 150, 118],
      ],
      3: [
        [225, 118, 100],
        [355, 118, 100],
        [290, 218, 100],
      ],
    };
    let i = 0,
      fehler = 0;
    el.innerHTML = `<div class="dz-mengen"></div>${k.fuss(R.length, "")}`;
    const q = s => el.querySelector(s);
    const runde = () => {
      const [ausdruck, soll, satz, dritte] = R[i];
      const namen = dritte ? [...d.kreise, dritte] : d.kreise;
      const K = LAGE[namen.length];
      const H = namen.length == 3 ? 330 : 300;
      const ziel = new Set(soll),
        wahl = new Set();
      let erst = true;
      // Name eines Felds: „ganz außen“, „nur in A“, „nur in A und B“, „in A, B und C“
      const wo = f => {
        const in_ = ["A", "B", "C"].filter((_, j) => f & (1 << j));
        if (!f) return "ganz außen";
        return `${f == (1 << namen.length) - 1 ? "" : "nur "}in ${in_.join(", ").replace(/, (.)$/, " und $1")}`;
      };
      const feld = (x, y) =>
        K.reduce((s, [a, b, r], j) => s + (Math.hypot(x - a, y - b) < r ? 1 << j : 0), 0);
      q(".dz-mengen").innerHTML =
        `<p class="dz-frage">Male aus, was Debbie findet: <code>${ausdruck}</code></p><div class="dz-kreise"><canvas width="580" height="${H}" tabindex="-1"></canvas><svg viewBox="0 0 580 ${H}" aria-hidden="true">${K.map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r}"/>`).join("")}</svg><ul>${namen.map((n, j) => `<li class="k${j}"><b>${"ABC"[j]}</b> ${n}</li>`).join("")}</ul></div><div class="dz-felder" role="group" aria-label="Felder">${Array.from({ length: 1 << namen.length }, (_, f) => `<button type="button" data-f="${f}" aria-pressed="false">${wo(f)}${namen.length == 2 && d.tiere ? `: ${d.tiere[f]}` : ""}</button>`).join("")}</div><button type="button" class="dz-los">Prüfen</button>`;
      const c = q("canvas");
      const g = c.getContext("2d");
      const male = () => {
        const b = g.createImageData(580, H);
        for (let y = 0; y < H; y++)
          for (let x = 0; x < 580; x++) {
            const p = (y * 580 + x) * 4;
            const an = wahl.has(feld(x, y));
            b.data.set(an ? [255, 210, 31, 255] : [255, 253, 246, 255], p);
          }
        g.putImageData(b, 0, 0);
        el.querySelectorAll("[data-f]").forEach(x => x.setAttribute("aria-pressed", wahl.has(+x.dataset.f)));
      };
      const um = f => {
        wahl.has(f) ? wahl.delete(f) : wahl.add(f);
        male();
      };
      c.onclick = e => {
        const r = c.getBoundingClientRect();
        um(feld(((e.clientX - r.left) / r.width) * 580, ((e.clientY - r.top) / r.height) * H));
      };
      q(".dz-felder").onclick = e => {
        const b = e.target.closest("button");
        if (b) um(+b.dataset.f);
      };
      male();
      k.melde("Tippe in die Kreise oder auf die Knöpfe darunter.");
      q(".dz-los").onclick = () => {
        const viel = [...wahl].filter(f => !ziel.has(f)),
          wenig = [...ziel].filter(f => !wahl.has(f));
        if (viel.length || wenig.length) {
          if (erst) fehler++;
          erst = false;
          const wo = f =>
            f
              ? `das Feld in ${["A", "B", "C"].filter((_, j) => f & (1 << j)).join(" und ")}`
              : "das Feld ganz außen";
          return k.melde(
            viel.length
              ? `Zu viel: ${wo(viel[0])}. Stimmt dort die Bedingung?`
              : `Es fehlt noch etwas. Denk an ${wo(wenig[0])}.`,
            "nein",
          );
        }
        c.onclick = q(".dz-felder").onclick = null;
        q(".dz-los").remove();
        k.stand(++i);
        if (i < R.length) {
          k.melde(satz, "ja");
          return k.weiter("Weiter", runde);
        }
        k.melde(`${satz} ${k.sterne(1 - fehler / R.length)}`, "ja");
        gut();
      };
      k.passt();
    };
    runde();
  },
});

/* ---------- Sören sortiert ---------- */
SPIELKASTEN("dz", "rangieren", {
  titel: "Sören sortiert",
  tipps: () => [
    "Ohne Zusatz sortiert ORDER BY aufsteigend: kleine Zahlen zuerst, A vor B, früher vor später. DESC dreht das um.",
    "Stehen zwei Spalten da, zählt zuerst die linke. Nur bei Gleichstand entscheidet die zweite.",
  ],
  bau(el, d, gut, k) {
    el.innerHTML = `<div class="dz-debbie"></div>${k.fuss(d.runden.length, "")}`;
    DATENSPIEL.mit(el, D => {
      let i = 0,
        fehler = 0,
        n = 0;
      const q = s => el.querySelector(s);
      const runde = () => {
        const r = d.runden[i];
        const bank = new D.Bank({ tabellen: [r.tabelle || d.tabelle] });
        const t = bank.tabellen[0];
        const soll = D.sql(bank, r.sql).herkunft;
        n = 0;
        q(".dz-debbie").innerHTML =
          `<div class="dz-auftrag"><img src="${DATENSPIEL.kopf("soeren")}" alt="">${DATENSPIEL.sql(r.sql)}</div><div class="dz-rolle dz-rang">${DATENSPIEL.tafel(
            ["Platz", ...t.felder.map(f => f.name)],
            t.zeilen.map(z => ["", ...z.map((w, j) => D.esc(D.zeig(t.felder[j].typ, w)))]),
            t.name,
          )}</div>`;
        el.querySelectorAll("tbody tr").forEach(z => {
          z.tabIndex = 0;
          z.setAttribute("role", "button");
        });
        k.melde("Welche Zeile steht im Ergebnis ganz oben? Tippe sie an, danach die nächste.");
        const tippe = z => {
          if (!z || z.classList.contains("an")) return;
          if (+z.dataset.z != soll[n]) {
            fehler++;
            DATENSPIEL.wackel(z);
            return k.melde(r.warum || `Auf Platz ${n + 1} gehört eine andere Zeile.`, "nein");
          }
          z.classList.add("an");
          z.firstElementChild.textContent = ++n;
          if (n < soll.length) return k.melde(`Platz ${n} stimmt.`, "ja");
          k.stand(++i);
          if (i < d.runden.length) {
            k.melde(r.satz, "ja");
            return k.weiter("Weiter", runde);
          }
          k.melde(`${r.satz} ${k.sterne(1 - fehler / 8)}`, "ja");
          gut();
        };
        const T = q("tbody");
        T.onclick = e => tippe(e.target.closest("tr"));
        T.onkeydown = e => {
          if (e.key != "Enter" && e.key != " ") return;
          e.preventDefault();
          tippe(e.target.closest("tr"));
        };
        k.passt();
      };
      runde();
    });
  },
});

/* ---------- Der goldenen Spur nach ---------- */
SPIELKASTEN("dz", "strecke", {
  titel: "Der goldenen Spur nach",
  tipps: () => [
    "Links steht, was als Nächstes gesehen wurde. Such den Ort auf der Karte und tippe ihn an.",
    "Die S6 fährt vom Marienplatz über Pasing und Starnberg nach Feldafing. Der See liegt ganz links unten.",
  ],
  bau(el, d, gut, k) {
    const S = d.spur,
      O = d.orte;
    let i = 0,
      fehler = 0;
    el.innerHTML = `<div class="dz-reise"><div class="dz-hinweis"></div><div class="dz-karte"><img src="bilder/daten/strecke.svg" alt="Karte von München bis zum Starnberger See mit der Linie S6">${Object.entries(
      O,
    )
      .map(
        ([n, [x, y, wo]]) =>
          `<button type="button" data-o="${n}"${wo ? ` class="dz-${wo}"` : ""} style="left:${x}%;top:${y}%"><i></i><span>${n}</span></button>`,
      )
      .join(
        "",
      )}<img class="dz-gold" src="bilder/daten/kopf-gustl-schatten.svg" alt="" hidden></div></div>${k.fuss(S.length, "")}`;
    const q = s => el.querySelector(s);
    const zeige = () => {
      const [wann, , text] = S[i];
      q(".dz-hinweis").innerHTML = `<div class="dz-zettel"><b>${wann}</b><p>${text}</p></div>`;
    };
    q(".dz-karte").onclick = e => {
      const b = e.target.closest("button");
      if (!b || i >= S.length) return;
      if (b.dataset.o != S[i][1]) {
        fehler++;
        DATENSPIEL.wackel(b);
        return k.melde(`Nicht am Ort „${b.dataset.o}“. Lies noch einmal, was gesehen wurde.`, "nein");
      }
      const g = q(".dz-gold");
      g.hidden = false;
      g.style.left = b.style.left;
      g.style.top = b.style.top;
      el.querySelectorAll(".dz-karte button").forEach(x => x.classList.toggle("an", x == b));
      b.classList.add("war");
      k.stand(++i);
      if (i < S.length) {
        k.melde(S[i - 1][3] || "Genau dort!", "ja");
        return zeige();
      }
      q(".dz-hinweis").innerHTML = `<div class="dz-zettel"><p>${d.ende || ""}</p></div>`;
      k.melde(`${d.satz} ${k.sterne(1 - fehler / S.length)}`, "ja");
      gut();
    };
    zeige();
    k.melde("Wo war das? Tippe auf die Karte.");
  },
});
