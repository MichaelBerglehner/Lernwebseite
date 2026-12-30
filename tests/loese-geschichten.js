// Löst die neuen Spiele aus den Modulen 1.4, 1.6 und 1.9 auf der gerade sichtbaren Seite (für geschichten.py).
// Jedes Spiel wird wirklich bedient: zuerst mit einem Fehler, dann richtig. Zurück kommen alle Meldungen.
// Spiele aus anderen Modulen (Fließband, Postfach, Beratung …) lösen loese-1-7.js, loese-1-8.js und geschichten.py.
async ([name, d]) => {
  const w = t => new Promise(r => setTimeout(r, t)),
    F = document.querySelector(".folie:not([hidden])"),
    q = s => F.querySelector(s),
    A = s => [...F.querySelectorAll(s)];
  const klick = e => {
    if (!e) throw new Error(name + ": Knopf fehlt");
    e.dispatchEvent(new MouseEvent("click", { bubbles: true }));
  };
  const wann = async (f, ms = 9000) => {
    for (let i = 0; i < ms / 20 && !f(); i++) await w(20);
    if (!f()) throw new Error(name + ": wartet vergeblich auf " + f);
  };
  const M = [],
    feld = q(".feld");
  window.ZU_LANG = [];
  const satz = () => {
    const m = q(".satz");
    M.push(m.textContent);
    if (innerWidth > 900 && feld && feld.scrollHeight - feld.clientHeight > 1) ZU_LANG.push(m.textContent);
  };
  const weiter = () => {
    if (q(".weiter")) klick(q(".weiter"));
  };
  const ein = t => {
    const f = q(".sp-ein");
    f.querySelector("input").value = t;
    f.requestSubmit();
    satz();
  };
  const LOESER = {
    // ---------- 1.4 ----------
    async klopfen(d) {
      let n = 0;
      klick(q(".w14-kl-an"));
      await w(400);
      klick(q(".w14-kl-aus")); // Ton aus
      while (q(".w14-kl").dataset.z) {
        const z = q(".w14-kl").dataset.z,
          B = A(".sp-wahl button");
        if (!n++) {
          klick(B.find(b => b.textContent != z));
          satz();
        }
        klick(B.find(b => b.textContent == z));
        satz();
      }
    },
    async eulen() {
      while (q(".w14-eu").dataset.z) {
        const z = +q(".w14-eu").dataset.z,
          E = A(".w14-eu-ast button"),
          n = E.length;
        if (!((z >> (n - 1)) & 1)) {
          klick(E[0]);
          satz();
          klick(E[0]);
          satz();
        }
        E.forEach((e, j) => {
          if ((z >> (n - 1 - j)) & 1) {
            klick(e);
            satz();
          }
        });
        if (q(".w14-eu").dataset.z) weiter();
      }
    },
    async reste(d) {
      for (let i = 0; i < d.zahlen.length; i++) {
        klick(q('[data-r="0"]'));
        satz(); // noch leer
        while (q(".w14-re").dataset.jetzt) {
          const z = +q(".w14-re").dataset.jetzt,
            I = q(".w14-re-offen input");
          I.value = z;
          klick(q('[data-r="0"]'));
          satz();
          q(".w14-re-offen input").value = Math.floor(z / 2);
          klick(q(`[data-r="${1 - (z % 2)}"]`));
          satz();
          q(".w14-re-offen input").value = Math.floor(z / 2);
          klick(q(`[data-r="${z % 2}"]`));
          satz();
        }
        const n = A(".w14-re-rest").length;
        klick(A(".w14-re-rest")[0]);
        satz();
        for (let j = n - 1; j >= 0; j--) {
          klick(A(".w14-re-rest")[j]);
          satz();
        }
        if (q(".w14-re-dual b").textContent != d.zahlen[i].toString(2)) throw new Error("falsche Dualzahl");
        weiter();
      }
    },
    async pfau(d) {
      ein("999");
      ein("1");
      while (q(".w14-pf").dataset.z) ein(q(".w14-pf").dataset.z);
    },
    async zeigen() {
      while (q(".w14-fz").dataset.z) {
        const z = +q(".w14-fz").dataset.z;
        for (let j = 0; j < 5; j++)
          if ((z >> j) & 1) {
            klick(q(`[data-j="${j}"]`));
            satz();
          }
        if (q(".w14-fz").dataset.z) weiter();
      }
    },
    async eier(d) {
      for (const a of d.auftraege) {
        if (a.antwort != null) {
          ein("7");
          ein(a.antwort);
        } else
          for (let j = 0; j < 8; j++)
            if ((a.zahl >> (7 - j)) & 1) {
              klick(A(".w14-ei-karton button")[j]);
              satz();
            }
        weiter();
      }
    },

    // ---------- 1.9 ----------
    async cleo(d) {
      for (const r of d.runden) {
        const b = t => A(".w19-cl-karten button").find(b => b.textContent == t);
        klick(b(r.risiko));
        satz();
        klick(b(r.sonst[0]));
        satz();
        klick(b(r.chance));
        satz();
        klick(b(r.sonst[1]));
        satz();
        klick(b(r.risiko));
        satz();
        weiter();
      }
    },
    async gecko(d) {
      for (const p of d.posts) {
        for (let j = 4; j >= 0; j--) {
          klick(A("[data-j]")[j]);
          klick(q(`[data-u="${1 - p.funde[j][1]}"]`));
          satz();
          klick(q(`[data-u="${p.funde[j][1]}"]`));
          satz();
        }
        klick(q(`[data-e="${+!p.echt}"]`));
        satz();
        klick(q(`[data-e="${+p.echt}"]`));
        satz();
        weiter();
      }
    },
    async tricks(d) {
      for (const m of A("mark")) {
        klick(m);
        satz();
        const falsch = A("[data-n]").find(b => b.dataset.n != m.dataset.t && !b.disabled);
        if (falsch) {
          klick(falsch);
          satz();
        }
        klick(q(`[data-n="${m.dataset.t}"]`));
        satz();
      }
    },
    async leiter(d) {
      let n = 0;
      while (!q(".w19-le-karte").textContent.includes("draußen")) {
        const k = d.karten.find(k => k[0] == q(".w19-le-karte").innerHTML.replace(/&nbsp;/g, " "));
        klick(q(`[data-h="${n++ % 4 == 1 ? 1 - k[1] : k[1]}"]`));
        satz();
        weiter();
        if (n > 40) throw new Error("leiter: kein Ende");
      }
    },
    async netz() {
      const seite = i => klick(A("[data-i]")[i]);
      const frage = () => {
        klick(q('[data-a="1"]'));
        satz();
        klick(q('[data-a="0"]'));
        satz();
      };
      for (const i of [0, 0, 3, 4]) {
        seite(i);
        satz();
      }
      frage();
      weiter();
      seite(1); // mit Cookies geht es nicht weiter
      satz();
      klick(q("[role=switch]"));
      for (const i of [1, 5, 2]) {
        seite(i);
        satz();
      }
      frage();
    },
    async admin(d) {
      for (const m of d.nachrichten) {
        for (const w of [0, 1, 2])
          if (w != m.soll) {
            klick(q(`[data-w="${w}"]`));
            satz();
          }
        klick(q(`[data-w="${m.soll}"]`));
        satz();
        weiter();
      }
    },
    async teamtext(d) {
      const recht = (n, r) => (q(`[data-r=${n}]`).value = r);
      const fertig = () => {
        klick(q(".fertig"));
        satz();
      };
      fertig();
      for (const [a, b] of [
        ["ansehen", "ansehen"],
        ["bearbeiten", "bearbeiten"],
        ["bearbeiten", "kommentieren"],
        ["bearbeiten", "ansehen"],
      ]) {
        recht("Ameisen", a);
        recht("Arabella", b);
        fertig();
      }
      weiter();
      for (const W of [d.verlauf, d.kommentar.wahl, d.link.wahl]) {
        W.forEach((x, i) => {
          if (x[2]) return;
          klick(q(`[data-a="${i}"]`));
          satz();
        });
        klick(q(`[data-a="${W.findIndex(x => x[2])}"]`));
        satz();
        weiter();
      }
    },
    async flohandy(d) {
      A("select").forEach((s, i) => {
        const p = d.punkte[i];
        for (const v of [...p.wahl.keys()].filter(v => v != p.gut).concat(p.gut)) {
          s.value = v;
          s.dispatchEvent(new Event("change"));
          satz();
        }
      });
    },
    // ---------- 1.6 ----------
    async wiese(d) {
      const SP = "ABCDEFGHIJ";
      const b = z => q(`[data-z="${z}"]`);
      const alle = r =>
        r.split(";").flatMap(t => {
          const [x, y = x] = t.split(":");
          const L = [];
          for (let z = +x.slice(1); z <= +y.slice(1); z++)
            for (let s = SP.indexOf(x[0]); s <= SP.indexOf(y[0]); s++) L.push(SP[s] + z);
          return L;
        });
      for (const [i, r] of d.runden.entries()) {
        await wann(() => q(".w16-wi").dataset.i == i);
        if (r.art == "klick") {
          klick(b(r.ziel == "A1" ? "B1" : "A1"));
          satz();
          klick(b(r.ziel));
        } else if (r.art == "lies") {
          klick(q(`[data-a="${r.sonst[0]}"]`));
          satz();
          klick(q(`[data-a="${r.ziel}"]`));
        } else if (r.art == "bereich") {
          const [x, y] = r.ziel.split(":");
          klick(b(x));
          satz();
          klick(b(x));
          satz();
          await wann(() => !q(".w16-bl .nein"));
          klick(b(y)); // auch von hinten nach vorn
          klick(b(x));
        } else {
          klick(q(".w16-sammeln"));
          satz();
          const falsch = ["E1", "A1", "C4"].find(z => !alle(r.ziel).includes(z));
          klick(b(falsch));
          satz();
          klick(q(".w16-sammeln"));
          satz();
          klick(b(falsch));
          alle(r.ziel).forEach(z => klick(b(z)));
          klick(q(".w16-sammeln"));
        }
        satz();
        weiter();
      }
    },
    async ziehen(d) {
      const b = z => q(`[data-z="${z}"]`);
      for (const [i, a] of d.aufgaben.entries()) {
        await wann(() => q(".w16-zi").dataset.i == i);
        if (a.zeig == 2) {
          klick(b(0));
          klick(q(".w16-zi-griff"));
          satz();
          weiter();
        }
        klick(b(0));
        satz();
        if (a.zeig == 2) {
          klick(b(1));
          satz();
        }
        klick(q(".w16-zi-griff"));
        satz();
        weiter();
      }
    },
    async fluss(d) {
      const karte = t => A(".w16-fl-karten button").find(x => x.textContent == t && !x.disabled);
      for (const [i, a] of d.aufgaben.entries()) {
        await wann(() => q(".w16-fl").dataset.i == i);
        klick(karte(a.aus[0]));
        satz();
        klick(karte(a.ops[0]));
        satz();
        (a.zuviel || []).forEach(t => {
          klick(karte(t));
          satz();
        });
        if (a.fest) {
          klick(karte(a.ein[1][0]));
          satz();
        }
        const weg = a.ops.length == 2 ? [0, 1, "o0", 2, "o1"] : a.fest ? [0, 1, "o0"] : [1, 0, "o0"];
        for (const x of [...weg, "aus"]) {
          klick(karte(x == "aus" ? a.aus[0] : typeof x == "string" ? a.ops[+x[1]] : a.ein[x][0]));
          satz();
        }
        await wann(() => q(".w16-fl").dataset.p == "formel");
        satz();
        for (const f of [...a.formeln.slice(1), a.formeln[0]]) {
          klick(karte(f));
          satz();
        }
        weiter();
      }
    },
    async tanz(d) {
      const b = z => q(`[data-z="${z}"]`);
      for (const [i, r] of d.runden.entries()) {
        await wann(() => q(".w16-ta").dataset.i == i);
        satz();
        weiter();
        satz();
        klick(b("E1"));
        satz();
        const [x, y] = [r.neu, r.neu.match(/[A-J]\d+/g)];
        const Z = x.includes(":")
          ? Array.from(
              { length: +y[1].slice(1) - +y[0].slice(1) + 1 },
              (_, j) => y[0][0] + (+y[0].slice(1) + j),
            )
          : y;
        for (const z of Z) {
          klick(b(z));
          satz();
        }
        for (const f of [...r.sonst, r.neu]) {
          klick(A(".w16-ta-mehr button").find(k => k.textContent == f));
          satz();
        }
        weiter();
      }
    },
    async kleben(d) {
      const zieh = () => {
        klick(q(".w16-kl-zieh"));
        satz();
      };
      for (const [i, r] of d.runden.entries()) {
        await wann(() => q(".w16-kl").dataset.i == i);
        const b = n => q(`.w16-kl-formel [data-n="${n}"]`);
        if (r.soll.some(Boolean)) {
          if (!i) {
            klick(b(1)); // geht beim ersten Mal noch nicht
            satz();
          }
          zieh();
          klick(b(0));
          satz();
          zieh();
          for (let n = 0; n < 3; n++) klick(b(0));
        } else {
          klick(b(0));
          zieh();
          for (let n = 0; n < 3; n++) klick(b(0));
        }
        r.soll.forEach((s, n) => s && klick(b(n)));
        zieh();
        weiter();
      }
    },
    async tafel(d) {
      for (const [i, s] of d.stationen.entries()) {
        await wann(() => q(".w16-pl").dataset.i == i);
        satz();
        const r = q(".w16-pl-regler input");
        if (r) {
          for (const v of [50, 0]) {
            r.value = v;
            r.dispatchEvent(new Event("input"));
            satz();
          }
        } else {
          klick(q(".w16-pl-regler button"));
          satz();
        }
        for (const t of [...s.wahl.slice(1), s.wahl[0]]) {
          klick(A(".w16-pl-frage button").find(x => x.textContent == t));
          satz();
        }
        weiter();
      }
    },
  };
  if (!LOESER[name]) throw new Error("Kein Lösungsweg für " + name);
  await LOESER[name](d);
  return M;
};
