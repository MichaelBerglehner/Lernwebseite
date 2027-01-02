/* Antwortfelder für Gleichungen und Extremwerte, mit denselben Tasten wie in term-felder.js. Sie melden sich in training.js an.

   gleichung  Zeile für Zeile lösen wie im Heft. Jede Zeile wird gleich geprüft: Hat sie noch dieselbe Lösung? Was gerechnet
              wurde, steht von selbst daneben, zum Beispiel | − 2x. Fertig ist die Aufgabe bei x = 4 oder mit einem der Knöpfe
              „jede Zahl“ und „keine Zahl“
     s        Gleichung, mit der es losgeht: "3x + 2 = x + 6". Die Lösung rechnet TERM.gl selbst aus
     x        typische Fehler: [["x = 8", "Tipp"], ...]. Verglichen wird die Lösung
     leicht   true: ohne die beiden Knöpfe
   extrem     „Tmax = 5 für x = 4“
     a        ["max", 5, 4]
     name     statt T, zum Beispiel "A"
     e        Einheiten für beide Zahlen: ["m²", "m"]

   GLEICHUNG.weg("3x + 2 = x + 6")      Lösungsweg: [[links, rechts, was gerechnet wird], ...]
   GLEICHUNG.html([...])                als Zeilen untereinander, die Gleichheitszeichen genau übereinander
   GLEICHUNG.menge("3x + 2 = x + 6")    "L = {2}" */
const GLEICHUNG = (() => {
  const { FELDER } = TRAINING;
  const { poly, gl, einfach, glied, br } = TERM;
  const { ein, verbinde, fuehre, tasten } = TERMFELD;
  const KNOPF = '<button type="submit">Prüfen</button>';

  /* ---------- Was wurde von einer Zeile zur nächsten gerechnet? ---------- */
  const minus = (p, q) => {
    const M = new Map(p);
    for (const [k, b] of q) {
      const a = M.get(k) || [0, 1];
      const d = br(a[0] * b[1] - b[0] * a[1], a[1] * b[1]);
      if (d[0]) M.set(k, d);
      else M.delete(k);
    }
    return M;
  };
  const gleich = (p, q) => !minus(p, q).size;
  // p = k · q, sonst null
  const mal = (p, q) => {
    if (!p.size || p.size != q.size) return p.size || q.size ? null : undefined;
    const [[k, b]] = p;
    const c = q.get(k);
    if (!c) return null;
    const f = br(b[0] * c[1], b[1] * c[0]);
    return [...p].every(([l, d]) => {
      const e = q.get(l);
      return e && d[0] * e[1] * f[1] == e[0] * d[1] * f[0];
    })
      ? f
      : null;
  };
  const seiten = s => TERM.normal(s).split("=").map(poly);
  // Der Schritt von der Gleichung s zur Gleichung t, so wie man ihn im Heft rechts daneben schreibt
  function schritt(s, t) {
    const [[l, r], [m, n]] = [seiten(s), seiten(t)];
    const [dl, dr] = [minus(l, m), minus(r, n)];
    if (!dl.size && !dr.size) return "";
    if (gleich(dl, dr))
      return [...dl]
        .sort(([a], [b]) => b.length - a.length)
        .map(([k, b]) => `${b[0] > 0 ? "−" : "+"} ${glied(k, [Math.abs(b[0]), b[1]])}`)
        .join(" ");
    const [f, g] = [mal(l, m), mal(r, n)];
    const k = f === undefined ? g : g === undefined ? f : f && g && f[0] == g[0] && f[1] == g[1] ? f : null;
    if (k) {
      const z = b => (b[0] < 0 ? `(${einfach(new Map([["", b]]))})` : einfach(new Map([["", b]])));
      return Math.abs(k[0]) >= k[1] ? `: ${z(k)}` : `· ${z(br(k[1], k[0]))}`;
    }
    return "";
  }

  /* ---------- Lösungsweg ---------- */
  const X = s => (s.match(/[a-z]/) || ["x"])[0];
  const links = (p, k) => p.get(k) || [0, 1];
  function weg(s) {
    const roh = s.split("=").map(x => x.trim());
    const v = X(s);
    const Z = [[...roh, ""]];
    let [l, r] = roh.map(poly);
    const dazu = (was, a, b) => {
      Z[Z.length - 1][2] = was;
      [l, r] = [a, b];
      Z.push([einfach(l), einfach(r), ""]);
    };
    if (einfach(l) != roh[0] || einfach(r) != roh[1]) dazu("", l, r);
    const weg1 = k => {
      const b = links(r, k);
      if (!b[0]) return;
      const M = new Map([[k, b]]);
      dazu(`${b[0] > 0 ? "−" : "+"} ${glied(k, [Math.abs(b[0]), b[1]])}`, minus(l, M), minus(r, M));
    };
    weg1(v + "2");
    weg1(v + "1");
    if (!l.size || ![...l.keys()].some(Boolean)) return Z; // 0 = 5 oder 5 = 5
    const c = links(l, "");
    if (c[0]) {
      const M = new Map([["", c]]);
      dazu(`${c[0] > 0 ? "−" : "+"} ${glied("", [Math.abs(c[0]), c[1]])}`, minus(l, M), minus(r, M));
    }
    const a = links(l, v + "1");
    if (a[0] != a[1]) {
      const t = glied("", [Math.abs(a[0]), a[1]]);
      const x = gl(s).x;
      dazu(
        a[0] < 0 ? `: (−${t})` : `: ${t}`,
        new Map([[v + "1", [1, 1]]]),
        x[0] ? new Map([["", x]]) : new Map(),
      );
    }
    return Z;
  }
  const zeile = ([l, r, was], k = "") =>
    `<li${k && ` class="${k}"`}><span>${TERM.zeig(l)}</span><span>=</span><span>${TERM.zeig(r)}</span><span class="mt-op">${was ? "| " + TERM.html(was) : ""}</span></li>`;
  const html = Z => `<ol class="mt-gl">${Z.map(z => zeile(z)).join("")}</ol>`;
  const menge = s => {
    const g = gl(s);
    return g.art == "alle"
      ? "L = ℚ"
      : g.art == "keine"
        ? "L = { }"
        : `L = {${einfach(new Map(g.x[0] ? [["", g.x]] : []))}}`;
  };

  /* ---------- Eine Zeile prüfen ---------- */
  const gleicheLoesung = (g, h) =>
    g.art == h.art && (g.art != "eine" || (g.x[0] == h.x[0] && g.x[1] == h.x[1]));
  const istFertig = s => {
    const [a, b] = TERM.normal(s).split("=");
    const zahl = t => /^−?\d+(,\d+)?$/.test(t);
    return (/^[a-z]$/.test(a) && zahl(b)) || (/^[a-z]$/.test(b) && zahl(a));
  };
  // Was ist als Nächstes zu tun?
  function weiter(s) {
    const S = s.split("=").map(x => x.trim());
    for (const t of S) {
      const m = TERM.fertig(t);
      if (m) return m;
    }
    const [l, r] = S.map(poly);
    const mit = p => [...p.keys()].some(Boolean);
    if (mit(l) && mit(r)) return "Bring jetzt alles mit x auf eine Seite.";
    const p = mit(l) ? l : r;
    if (!mit(p)) return "";
    if (p.has("")) return "Bring jetzt die Zahl auf die andere Seite.";
    return "Teile noch durch die Zahl vor x.";
  }
  // Was ist an einer falschen Zeile schiefgegangen? alt ist die letzte richtige
  function fehler(alt, neu) {
    const [[l, r], [m, n]] = [seiten(alt), seiten(neu)];
    const [dl, dr] = [minus(l, m), minus(r, n)];
    if (dl.size && !dr.size)
      return "Nur links hat sich etwas geändert. Was du links rechnest, rechnest du auch rechts.";
    if (!dl.size && dr.size)
      return "Nur rechts hat sich etwas geändert. Was du rechts rechnest, rechnest du auch links.";
    if (gleich(minus(new Map(), dl), dr))
      return "Auf der einen Seite hast du addiert, auf der anderen subtrahiert. Rechne auf beiden Seiten dasselbe.";
    return "Diese Zeile hat eine andere Lösung. Rechne auf beiden Seiten genau dasselbe und achte auf die Vorzeichen.";
  }

  FELDER.gleichung = {
    html: t =>
      `<form class="ma-form mt-form"><ol class="mt-gl">${zeile([...t.s.split("=").map(x => x.trim()), ""])}</ol><div class="mt-zeile">${ein("Nächste Zeile")}${KNOPF}</div>${tasten([X(t.s)], true)}${t.leicht ? "" : '<div class="mt-sonder"><span>x ist weg? Dann stimmt die Gleichung für</span><button type="button" class="hell" data-l="alle">jede Zahl</button><button type="button" class="hell" data-l="keine">keine Zahl</button></div>'}</form>`,
    an(el, t, pruef) {
      const i = el.querySelector(".mt-ein");
      const blatt = el.querySelector(".mt-gl");
      const soll = gl(t.s);
      el.letzte = t.s;
      fuehre(i);
      verbinde(el, () => i);
      const nimm = text => {
        const was = schritt(el.letzte, text);
        blatt.lastElementChild.querySelector(".mt-op").innerHTML = was ? "| " + TERM.html(was) : "";
        blatt.insertAdjacentHTML("beforeend", zeile([...text.split("=").map(x => x.trim()), ""], "ja"));
        el.letzte = text;
      };
      el.querySelector("form").onsubmit = e => {
        e.preventDefault();
        const w = i.value.trim();
        if (!w) return pruef(null, "Schreib die nächste Zeile hinein, zum Beispiel 2x = 6.");
        let g;
        try {
          g = gl(w);
        } catch (f) {
          if (!f.m) throw f;
          return pruef(null, f.m);
        }
        if (!gleicheLoesung(g, soll)) {
          const typisch = (t.x || []).find(([f]) => gleicheLoesung(g, gl(f)));
          el.hinweis = typisch ? typisch[1] : fehler(el.letzte, w);
          return pruef(false, w);
        }
        nimm(w);
        i.classList.remove("nein");
        if (soll.art == "eine" && istFertig(w)) return pruef(true, w);
        i.value = "";
        i.merke = 0;
        pruef(null, `<b>Die Zeile stimmt.</b> ${weiter(w)}`);
      };
      el.querySelectorAll("[data-l]").forEach(
        b =>
          (b.onclick = () => {
            const ok = b.dataset.l == soll.art;
            el.hinweis =
              soll.art == "eine"
                ? "Noch ist das nicht klar. Forme weiter um, bis x allein steht."
                : soll.art == "alle"
                  ? "Links und rechts steht am Ende dasselbe. Egal, was du für x einsetzt, es stimmt immer."
                  : "Am Ende steht etwas Falsches, zum Beispiel 0 = 5. Keine Zahl für x macht das richtig.";
            if (ok) el.gewaehlt = b;
            pruef(ok, b.textContent);
          }),
      );
    },
    tipp: el => el.hinweis || undefined,
    zeig: el => el.querySelector(".mt-ein").classList.add("nein"),
    loese(el, t) {
      const i = el.querySelector(".mt-ein");
      const blatt = el.querySelector(".mt-gl");
      const da = [...blatt.children].pop();
      const geloest =
        el.gewaehlt || (da.classList.contains("ja") && istFertig(el.letzte) && !i.classList.contains("nein"));
      if (!geloest) {
        const W = weg(el.letzte);
        da.querySelector(".mt-op").innerHTML = W[0][2] ? "| " + TERM.html(W[0][2]) : "";
        W.slice(1).forEach(z => blatt.insertAdjacentHTML("beforeend", zeile(z, "loes")));
      }
      blatt.insertAdjacentHTML("afterend", `<p class="mt-menge">${menge(t.s)}</p>`);
      el.querySelector(".mt-zeile").hidden = true;
      el.querySelector(".mt-tasten").hidden = true;
      el.querySelector(".mt-sonder")?.remove();
    },
  };

  /* ---------- Extremwert angeben ---------- */
  const lies = s => {
    const t = TERM.normal(s);
    return /^−?\d+(,\d+)?$/.test(t) ? Number(t.replace("−", "-").replace(",", ".")) : null;
  };
  const de = n =>
    String(Math.round(n * 1e6) / 1e6)
      .replace(".", ",")
      .replace("-", "−");
  const nah = (a, b) => Math.abs(a - b) < 1e-9;
  FELDER.extrem = {
    html: t => {
      const e = t.e || ["", ""];
      const feld = (name, i) =>
        `<input type="text" class="mt-ein mt-luecke" style="--n:4" inputmode="none" autocomplete="off" spellcheck="false" aria-label="${name}">${e[i] ? ` <span class="einheit">${e[i]}</span>` : ""}`;
      return `<form class="ma-form mt-form"><div class="mt-art" role="group" aria-label="Minimum oder Maximum"><button type="button" data-e="min" aria-pressed="false">Minimum</button><button type="button" data-e="max" aria-pressed="false">Maximum</button></div><div class="mt-zeile mt-text">${t.name || "T"}<sub>…</sub> = ${feld("Extremwert", 0)} für x = ${feld("zugehöriges x", 1)}</div>${KNOPF}${tasten([], false, true)}</form>`;
    },
    an(el, t, pruef) {
      const I = [...el.querySelectorAll(".mt-luecke")];
      const B = [...el.querySelectorAll("[data-e]")];
      let jetzt = I[0];
      let art = "";
      el.waehle = a => {
        art = a;
        B.forEach(b => b.setAttribute("aria-pressed", b.dataset.e == a));
        el.querySelector("sub").textContent = a;
      };
      B.forEach(b => (b.onclick = () => el.waehle(b.dataset.e)));
      I.forEach((i, n) => {
        fuehre(i);
        i.addEventListener("focus", () => {
          jetzt = i;
          I.forEach(x => x.classList.toggle("da", x == i));
        });
        i.addEventListener("keydown", e => {
          if (e.key == "Enter" && I[n + 1] && !I[n + 1].value.trim()) {
            e.preventDefault();
            I[n + 1].focus({ preventScroll: true });
          }
        });
      });
      I[0].classList.add("da");
      verbinde(el, () => jetzt);
      el.querySelector("form").onsubmit = e => {
        e.preventDefault();
        if (!art) return pruef(null, "Tippe zuerst an: Ist es ein Minimum oder ein Maximum?");
        const [T, x] = I.map(i => lies(i.value));
        const leer = I.find((i, n) => [T, x][n] == null);
        if (leer) {
          leer.focus({ preventScroll: true });
          return pruef(
            null,
            leer.value.trim()
              ? "Hier gehört eine Zahl hinein, zum Beispiel −2,5."
              : "Fülle beide Kästchen aus.",
          );
        }
        const [wie, S, m] = t.a;
        el.ok = [nah(T, S), nah(x, m)];
        el.hinweis =
          art != wie
            ? wie == "max"
              ? "Der Extremwert ist hier der größte Wert, also ein Maximum. Das siehst du am Minus vor dem Quadrat."
              : "Der Extremwert ist hier der kleinste Wert, also ein Minimum. Vor dem Quadrat steht kein Minus."
            : !el.ok[0] && !el.ok[1] && nah(T, m) && nah(x, S)
              ? "Die beiden Zahlen sind vertauscht. Zuerst kommt der Extremwert, danach das x dazu."
              : el.ok[0] && nah(x, -m)
                ? "Fast! Bei x stimmt nur das Vorzeichen nicht. Für welches x wird die Klammer null?"
                : el.ok[1] && nah(T, -S)
                  ? "Fast! Beim Extremwert stimmt nur das Vorzeichen nicht."
                  : t.h;
        pruef(art == wie && el.ok[0] && el.ok[1], [art, T, x]);
      };
    },
    tipp: el => el.hinweis || undefined,
    zeig: el =>
      el.querySelectorAll(".mt-luecke").forEach((i, n) => {
        i.classList.toggle("nein", !el.ok[n]);
        i.classList.toggle("ja", el.ok[n]);
      }),
    loese(el, t) {
      el.waehle(t.a[0]);
      el.querySelectorAll(".mt-luecke").forEach((i, n) => {
        i.value = de(t.a[n + 1]);
        i.className = "mt-ein mt-luecke ja";
      });
      el.querySelector(".mt-tasten").hidden = true;
    },
  };

  return { weg, html, menge, schritt, weiter, fehler };
})();
