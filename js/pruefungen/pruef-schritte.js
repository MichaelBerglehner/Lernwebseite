/* Zusätzliche Schrittarten für das Prüfungstraining, Aufbau wie in stunde.js beschrieben:
   python   Programm im Browser schreiben und prüfen: start (Text im Editor), loesung (Musterprogramm), tests
            (siehe python.js), dazu text, bild, alt und braucht = [[Muster, Hinweis], ...] für Wörter, die im
            Programm vorkommen müssen
   abfrage  Datenbankabfrage zusammenstellen: tabelle (Name in TABELLEN), loesung = Spalten [{f: Feld, s:
            "auf"/"ab"/"", z: anzeigen, k: Kriterium, o: Kriterium in der Zeile „oder“}], sicht = Felder, die
            in der richtigen Reihenfolge zu sehen sein sollen
   punkte   Selbst bewerten: liste = [[Text, Punkte], ...], dazu dateien = [[Name, Adresse], ...] mit der
            Lösung */
STUNDE.neu("python", {
  name: "Programmiere",
  pruefbar: true,
  html: s => `${(s.text || []).map(t => `<p>${t}</p>`).join("")}<div class="py${s.bild ? " mit" : ""}">${s.bild ? `<img class="fragebild" src="${s.bild}" alt="${s.alt || ""}">` : ""}<div><p class="py-kopf">Dein Programm</p><div class="py-feld"><pre class="py-nr" aria-hidden="true"></pre><textarea spellcheck="false" autocapitalize="off" autocomplete="off" autocorrect="off" wrap="off" aria-label="Dein Programm">${FRAGEN.esc(s.start || "")}</textarea></div></div>
<div><p class="py-kopf">Ausgabe</p><div class="py-aus" role="log" tabindex="0"><span class="leise">Drück auf „Ausführen“.</span></div></div></div>
<div class="pruefzeile"><button type="button" class="lauf hell">Ausführen</button><button type="button" class="pr">Prüfen</button><button type="button" class="hell lo">Lösung zeigen</button><div class="antwort" role="status"></div></div>`,

  aktiv(el, s, h, gut) {
    const F = el.querySelector("textarea");
    const NR = el.querySelector(".py-nr");
    const A = el.querySelector(".py-aus");
    const K = el.querySelector(".lauf");
    const out = el.querySelector(".antwort");
    let lauf = 0;

    const nummern = f => {
      NR.innerHTML = F.value
        .split("\n")
        .map((_, i) => (i + 1 == f ? `<span class="falsch">${i + 1}</span>` : i + 1))
        .join("\n");
      NR.scrollTop = F.scrollTop;
    };

    const halt = () => {
      lauf++;
      K.textContent = "Ausführen";
    };

    F.addEventListener("input", () => {
      nummern();
      out.textContent = "";
    });

    F.addEventListener("scroll", () => (NR.scrollTop = F.scrollTop));
    let frei = false;

    F.addEventListener("keydown", e => {
      if (e.key == "Escape") {
        frei = true;
        return;
      }
      if (e.key == "Tab" && !frei && !e.shiftKey) {
        e.preventDefault();
        F.setRangeText("    ", F.selectionStart, F.selectionEnd, "end");
        nummern();
      }
      if (e.key == "Enter" && !e.ctrlKey) {
        e.preventDefault();
        const vor = F.value.slice(0, F.selectionStart);
        const z = vor.slice(vor.lastIndexOf("\n") + 1);
        const ein = /^ */.exec(z)[0] + (/:\s*(#.*)?$/.test(z) ? "    " : "");
        F.setRangeText("\n" + ein, F.selectionStart, F.selectionEnd, "end");
        F.dispatchEvent(new Event("input"));
        const zh = parseFloat(getComputedStyle(F).lineHeight);
        const n = F.value.slice(0, F.selectionStart).split("\n").length;
        if (n * zh > F.scrollTop + F.clientHeight - 20) F.scrollTop = n * zh - F.clientHeight + 30;
      }
      if (e.key == "Backspace" && F.selectionStart == F.selectionEnd) {
        const vor = F.value.slice(0, F.selectionStart);
        const z = vor.slice(vor.lastIndexOf("\n") + 1);
        if (z && /^ +$/.test(z) && z.length % 4 == 0) {
          e.preventDefault();
          F.setRangeText("", F.selectionStart - 4, F.selectionStart, "end");
          F.dispatchEvent(new Event("input"));
        }
      }
      if (e.key == "Enter" && e.ctrlKey) {
        e.preventDefault();
        K.click();
      }
      if (e.key != "Tab") frei = false;
    });

    F.addEventListener("focus", () => (frei = false));

    const schreib = (t, k) => {
      const n = document.createElement("span");
      if (k) n.className = k;
      n.textContent = t;
      A.append(n);
      A.scrollTop = A.scrollHeight;
    };

    const patzer = e => {
      schreib(`${e.zeile ? `Zeile ${e.zeile}: ` : ""}${e.message}\n`, "rot");
      nummern(e.zeile);
    };

    K.onclick = async () => {
      if (K.textContent == "Stopp") {
        halt();
        schreib("\nGestoppt.", "leise");
        return;
      }
      const ich = ++lauf;
      K.textContent = "Stopp";
      A.textContent = "";
      nummern();
      let viel = 0;
      try {
        const r = await PYTHON.starte(F.value, {
          halt: () => ich != lauf,
          aus: t => {
            if (ich != lauf) return;
            if (++viel < 2000) {
              schreib(t);
            } else if (viel == 2000) {
              schreib("\n… und noch viel mehr", "leise");
            }
          },
          ein: f =>
            new Promise(ok => {
              schreib(f);
              const x = document.createElement("form");
              x.innerHTML =
                '<input type="text" aria-label="Eingabe" autocomplete="off" autocapitalize="off"><button>OK</button>';
              A.append(x);
              const i = x.querySelector("input");
              i.focus();
              A.scrollTop = A.scrollHeight;
              x.onsubmit = e => {
                e.preventDefault();
                e.stopPropagation();
                const w = i.value;
                x.remove();
                schreib(w + "\n", "leise");
                ok(w);
              };
              K.addEventListener("click", () => ok(null), { once: true });
            }),
        });
        if (ich == lauf && r.ok) {
          if (!A.textContent) {
            schreib("Das Programm ist gelaufen, gibt aber nichts aus.", "leise");
          } else {
            schreib("\nProgramm beendet.", "leise");
          }
        }
      } catch (e) {
        if (!(e instanceof PYTHON.Fehler)) throw e;
        if (ich == lauf) patzer(e);
      }
      if (ich == lauf) halt();
    };

    el.querySelector(".pr").onclick = () => {
      halt();
      nummern();
      if (!F.value.trim()) {
        out.className = "antwort falsch";
        out.textContent = "Schreib zuerst ein Programm.";
        return;
      }
      const r = PYTHON.teste(F.value, s.tests);
      if (r.ok) {
        const fehlt = (s.braucht || []).find(([re]) => !new RegExp(re).test(F.value.replace(/#.*/g, "")));
        if (fehlt) {
          out.className = "antwort falsch";
          out.textContent = "Das Ergebnis stimmt. " + fehlt[1];
          return;
        }
        out.className = "antwort gut";
        out.textContent = "Alles richtig!";
        gut();
      } else {
        out.className = "antwort falsch";
        out.textContent = `${r.zeile ? `Zeile ${r.zeile}: ` : ""}${r.m}`;
        nummern(r.zeile);
      }
    };

    el.querySelector(".lo").onclick = () => {
      F.value = s.loesung;
      nummern();
      out.className = "antwort";
      out.textContent = "So kann das Programm aussehen. Lies es genau durch und probier es aus.";
    };

    nummern();
  },
});

/* ---------- Abfragen wie in Access ---------- */
const ABFRAGE = (() => {
  const roh = s => s.replace(/[„“”]/g, '"').trim();

  const datum = s => {
    const m = /^#?(\d{1,2})\.(\d{1,2})\.(\d{4})#?$/.exec(s.trim());
    return m ? m[3] + "-" + m[2].padStart(2, "0") + "-" + m[1].padStart(2, "0") : null;
  };

  const wert = (s, art) => {
    s = s.trim();
    if (art == "Zahl" || art == "Währung") {
      const t = s.replace(/^"|"$/g, "").replace(/\s*€$/, "").replace(",", ".");
      if (!/^-?\d+(\.\d+)?$/.test(t)) throw `„${s}“ ist keine Zahl. In diesem Feld stehen Zahlen.`;
      return +t;
    }
    if (art == "Datum") {
      const d = datum(s);
      if (!d) throw "Ein Datum schreibst du so: #01.03.2012#";
      return d;
    }
    if (art == "Ja/Nein") {
      if (/^(ja|wahr|-1)$/i.test(s)) return true;
      if (/^(nein|falsch|0)$/i.test(s)) return false;
      throw "In diesem Feld geht nur Ja oder Nein.";
    }
    const m = /^"(.*)"$/.exec(s);
    return (m ? m[1] : s).toLowerCase();
  };

  // Ein Kriterium in eine Prüffunktion verwandeln
  function kriterium(k, art) {
    k = roh(k);
    if (!k) return () => true;
    const aussen = re => {
      let auf = false;
      let L = [""];
      k.split(/(")/).forEach(t => {
        if (t == '"') {
          auf = !auf;
          L[L.length - 1] += t;
        } else if (auf) {
          L[L.length - 1] += t;
        } else {
          const T = t.split(re);
          L[L.length - 1] += T[0];
          L.push(...T.slice(1));
        }
      });
      return L;
    };
    const oder = aussen(/\s+oder\s+/i);
    if (oder.length > 1) {
      const f = oder.map(x => kriterium(x, art));
      return v => f.some(g => g(v));
    }
    let m = /^(nicht\s+)?zwischen\s+(.+?)\s+und\s+(.+)$/i.exec(k);
    if (m) {
      const a = wert(m[2], art);
      const b = wert(m[3], art);
      return v => v != null && (vgl(v, a, art) >= 0 && vgl(v, b, art) <= 0) != !!m[1];
    }
    const und = aussen(/\s+und\s+/i);
    if (und.length > 1) {
      const f = und.map(x => kriterium(x, art));
      return v => f.every(g => g(v));
    }
    if (/^ist\s+null$/i.test(k)) return v => v == null || v === "";
    if (/^ist\s+nicht\s+null$/i.test(k)) return v => !(v == null || v === "");
    if ((m = /^nicht\s+(.+)$/i.exec(k))) {
      const f = kriterium(m[1], art);
      return v => v != null && !f(v);
    }
    if ((m = /^wie\s*(.+)$/i.exec(k))) {
      const p = roh(m[1]).replace(/^"|"$/g, "").toLowerCase();
      const r = new RegExp(
        "^" +
          p
            .replace(/[.+^${}()|[\]\\]/g, "\\$&")
            .replace(/\*/g, ".*")
            .replace(/\?/g, ".") +
          "$",
      );
      return v => v != null && r.test(anzeige(v, art).toLowerCase());
    }
    if ((m = /^(>=|<=|<>|>|<|=)\s*(.+)$/.exec(k))) {
      const w = wert(m[2], art);
      const o = m[1];
      return v => {
        if (v == null) return false;
        const c = vgl(v, w, art);
        return o == "="
          ? c == 0
          : o == "<>"
            ? c != 0
            : o == ">"
              ? c > 0
              : o == "<"
                ? c < 0
                : o == ">="
                  ? c >= 0
                  : c <= 0;
      };
    }
    if (/^[≥≤≠]/.test(k)) throw "Schreib >=, <= oder <> mit den normalen Zeichen der Tastatur.";
    if (/[*?]/.test(k) && art == "Text") {
      throw 'Für Platzhalter wie * brauchst du das Wort Wie, zum Beispiel: Wie "M*"';
    }
    const w = wert(k, art);
    return v => v != null && vgl(v, w, art) == 0;
  }

  const vgl = (a, b, art) => {
    if (art == "Text") {
      a = String(a).toLowerCase();
      b = String(b).toLowerCase();
      return a.localeCompare(b, "de");
    }
    return a < b ? -1 : a > b ? 1 : 0;
  };

  const anzeige = (v, art) =>
    v == null
      ? ""
      : art == "Datum"
        ? v.split("-").reverse().join(".")
        : art == "Ja/Nein"
          ? v
            ? "Ja"
            : "Nein"
          : art == "Währung"
            ? v.toFixed(2).replace(".", ",") + " €"
            : String(v).replace(".", art == "Zahl" ? "," : ".");

  function fuehre(T, Q) {
    const S = Q.filter(q => q.f);
    const ix = f => T.felder.findIndex(x => x[0] == f);
    const artVon = f => T.felder[ix(f)][1];
    const K = S.map(q => [
      ix(q.f),
      kriterium(q.k || "", artVon(q.f)),
      kriterium(q.o || "", artVon(q.f)),
      !!(q.o || "").trim(),
    ]);
    const mitOder = K.some(x => x[3]);
    let Z = T.zeilen
      .map((z, i) => [z, i])
      .filter(([z]) => K.every(([j, f]) => f(z[j])) || (mitOder && K.every(([j, , g]) => g(z[j]))));
    const O = S.filter(q => q.s);
    if (O.length) {
      Z = [...Z].sort(([a, i], [b, j]) => {
        for (const q of O) {
          const c = vgl(a[ix(q.f)], b[ix(q.f)], artVon(q.f));
          if (c) return q.s == "ab" ? -c : c;
        }
        return i - j;
      });
    }
    const V = S.filter(q => q.z !== false);
    return {
      kopf: V.map(q => q.f),
      nr: Z.map(x => x[1]),
      zeilen: Z.map(([z]) => V.map(q => anzeige(z[ix(q.f)], artVon(q.f)))),
      ordnung: O.map(q => q.f + q.s),
    };
  }

  return { fuehre, kriterium, anzeige };
})();

if (typeof module != "undefined") module.exports = ABFRAGE;

STUNDE.neu("abfrage", {
  name: "Stell die Abfrage",
  pruefbar: true,

  html: s => {
    const T = TABELLEN[s.tabelle];
    const n = s.spalten || 4;

    return `<div class="abf"><div class="tabelle entwurf"><table><tbody>
<tr><th scope="row">Feld</th>${Array(n)
      .fill(0)
      .map(
        (_, i) =>
          `<td><select data-q="f" data-i="${i}" aria-label="Feld ${i + 1}"><option value=""></option>${T.felder.map(f => `<option>${f[0]}</option>`).join("")}</select></td>`,
      )
      .join("")}</tr>
<tr><th scope="row">Sortierung</th>${Array(n)
      .fill(0)
      .map(
        (_, i) =>
          `<td><select data-q="s" data-i="${i}" aria-label="Sortierung ${i + 1}"><option value=""></option><option value="auf">Aufsteigend</option><option value="ab">Absteigend</option></select></td>`,
      )
      .join("")}</tr>
<tr><th scope="row">Anzeigen</th>${Array(n)
      .fill(0)
      .map(
        (_, i) =>
          `<td><input type="checkbox" data-q="z" data-i="${i}" checked aria-label="Spalte ${i + 1} anzeigen"></td>`,
      )
      .join("")}</tr>
<tr><th scope="row">Kriterien</th>${Array(n)
      .fill(0)
      .map(
        (_, i) =>
          `<td><input type="text" data-q="k" data-i="${i}" autocomplete="off" autocapitalize="off" spellcheck="false" aria-label="Kriterium ${i + 1}"></td>`,
      )
      .join("")}</tr>
<tr><th scope="row">oder</th>${Array(n)
      .fill(0)
      .map(
        (_, i) =>
          `<td><input type="text" data-q="o" data-i="${i}" autocomplete="off" autocapitalize="off" spellcheck="false" aria-label="Oder-Kriterium ${i + 1}"></td>`,
      )
      .join("")}</tr></tbody></table></div>
<div class="pruefzeile"><button type="button" class="hell lauf">Ausführen</button><button type="button" class="pr">Prüfen</button><button type="button" class="hell lo">Lösung zeigen</button><div class="antwort" role="status"></div></div><p class="stand"></p><div class="tabelle liste" tabindex="0"></div></div>`;
  },

  aktiv(el, s, h, gut) {
    const T = TABELLEN[s.tabelle];
    const Q = n => [...el.querySelectorAll(`[data-q="${n}"]`)];
    const out = el.querySelector(".antwort");
    const L = el.querySelector(".liste");
    const st = el.querySelector(".stand");

    const lies = () =>
      Q("f").map((f, i) => ({
        f: f.value,
        s: Q("s")[i].value,
        z: Q("z")[i].checked,
        k: Q("k")[i].value,
        o: Q("o")[i].value,
      }));

    const zeig = (kopf, Z, t) => {
      st.textContent = t;
      L.innerHTML = `<table><thead><tr>${kopf.map(k => `<th scope="col">${k}</th>`).join("")}</tr></thead><tbody>${Z.map(z => `<tr>${z.map(x => `<td>${FRAGEN.esc(x)}</td>`).join("")}</tr>`).join("")}</tbody></table>`;
    };

    const ganz = () =>
      zeig(
        T.felder.map(f => f[0]),
        T.zeilen.map(z => z.map((v, i) => ABFRAGE.anzeige(v, T.felder[i][1]))),
        `Tabelle „${T.name}“ mit ${T.zeilen.length} Datensätzen:`,
      );

    const lauf = () => {
      const q = lies();
      const leer = q.find(x => !x.f && (x.k || x.o || x.s));
      if (leer) throw "Zu jedem Kriterium gehört ein Feld. Wähl oben in der Spalte eines aus.";
      if (!q.some(x => x.f && x.z)) {
        throw "Wähl zuerst mindestens ein Feld aus.";
      }
      const r = ABFRAGE.fuehre(T, q);
      zeig(
        r.kopf,
        r.zeilen,
        `Ergebnis: ${r.zeilen.length} ${r.zeilen.length == 1 ? "Datensatz" : "Datensätze"}`,
      );
      return r;
    };

    const faengt = f => () => {
      try {
        f();
      } catch (e) {
        if (typeof e != "string") throw e;
        out.className = "antwort falsch";
        out.textContent = e;
      }
    };

    el.querySelector(".lauf").onclick = faengt(() => {
      out.textContent = "";
      out.className = "antwort";
      lauf();
    });

    el.querySelector(".pr").onclick = faengt(() => {
      const r = lauf();
      const z = ABFRAGE.fuehre(T, s.loesung);
      const nein = t => {
        out.className = "antwort falsch";
        out.textContent = t;
      };
      const A = new Set(r.nr);
      const B = new Set(z.nr);
      const zuviel = r.nr.filter(x => !B.has(x)).length;
      const fehlt = z.nr.filter(x => !A.has(x)).length;
      if (zuviel || fehlt) {
        return nein(
          `Gesucht sind ${z.nr.length} Datensätze. ${zuviel ? `${zuviel} ${zuviel == 1 ? "ist" : "sind"} zu viel` : ""}${zuviel && fehlt ? ", " : ""}${fehlt ? `${fehlt} ${fehlt == 1 ? "fehlt" : "fehlen"}` : ""}.`,
        );
      }
      const ohne = z.kopf.filter(k => !r.kopf.includes(k));
      if (ohne.length) return nein(`Die Datensätze stimmen. Es fehlt noch die Spalte ${ohne.join(" und ")}.`);
      const mehr = r.kopf.filter(k => !z.kopf.includes(k));
      if (mehr.length) {
        return nein(
          `Die Datensätze stimmen. Die Spalte ${mehr.join(" und ")} soll nicht zu sehen sein: Nimm den Haken bei „Anzeigen“ weg.`,
        );
      }
      if (z.ordnung.length && r.nr.join() != z.nr.join()) {
        return nein("Die Datensätze stimmen. Prüf noch die Sortierung.");
      }
      out.className = "antwort gut";
      out.textContent = "Alles richtig!";
      gut();
    });

    el.querySelector(".lo").onclick = () => {
      ["f", "s", "k", "o"].forEach(n => Q(n).forEach((e, i) => (e.value = s.loesung[i]?.[n] || "")));
      Q("z").forEach((e, i) => (e.checked = s.loesung[i] ? s.loesung[i].z !== false : true));
      out.className = "antwort";
      out.textContent = "So kann die Abfrage aussehen. Führ sie aus und vergleiche.";
    };

    ganz();
  },
});

STUNDE.neu("punkte", {
  name: "Zähl deine Punkte",
  html: s =>
    `<ul class="punktliste">${s.liste.map(([t, p]) => `<li><label><input type="checkbox" data-p="${p}"><span>${t}</span><b>${p} ${p == 1 ? "Punkt" : "Punkte"}</b></label></li>`).join("")}</ul><p class="summe" role="status"></p>${(s.dateien || []).map(([n, u]) => `<p><a class="laden hell" href="${u}"${/\.pdf$/.test(u) ? ' target="_blank" rel="noopener"' : " download"}>${n}</a></p>`).join("")}`,

  aktiv(el, s) {
    const S = el.querySelector(".summe");
    const B = [...el.querySelectorAll("input")];
    const max = s.liste.reduce((a, x) => a + x[1], 0);
    const z = () => {
      const n = B.filter(b => b.checked).reduce((a, b) => a + +b.dataset.p, 0);
      S.textContent =
        `${String(n).replace(".", ",")} von ${max} Punkten` +
        (n >= max * 0.85 ? " – prüfungsreif!" : "").replace(" –", ",");
    };
    B.forEach(b => (b.onchange = z));
    z();
  },
});
