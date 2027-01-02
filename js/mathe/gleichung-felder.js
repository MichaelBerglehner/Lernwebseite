/* Antwortfelder für Gleichungen, Extremwerte und einzelne Zahlen, mit denselben Tasten wie in term-felder.js. Sie melden sich in
   training.js an.

   gleichung  Zeile für Zeile lösen wie im Heft. Jede Zeile wird gleich geprüft: Hat sie noch dieselbe Lösung? Was gerechnet
              wurde, steht von selbst daneben, zum Beispiel | − 2x. Fertig ist die Aufgabe bei x = 4 oder mit einem der Knöpfe
              „jede Zahl“ und „keine Zahl“.
     s        Gleichung, mit der es losgeht: "3x + 2 = x + 6". Die Lösung rechnet TERM.gl selbst aus
     x        typische Fehler: [["x = 8", "Tipp"], ...]. Verglichen wird die Lösung
     leicht   true: ohne die beiden Knöpfe
   extrem     „Tmax = 5 für x = 4“
     a        ["max", 5, 4]
     name     statt T, zum Beispiel "A"
     e        Einheiten für beide Zahlen: ["m²", "m"]
   wert       eine Zahl, auch mit Minus und Komma
     a        -2.5
     vorne    steht davor, zum Beispiel "x ="
     e        Einheit dahinter

   GLEICHUNG.weg("3x + 2 = x + 6")      Lösungsweg: [[links, rechts, was gerechnet wird], ...]
   GLEICHUNG.weg("(x + 1)² = …", "x² + 2x + 1 = …")     mit einer Zwischenzeile, die man hinschreiben soll
   GLEICHUNG.html([...])                als Zeilen untereinander, die Gleichheitszeichen genau übereinander
   GLEICHUNG.menge("3x + 2 = x + 6")    "L = {2}"
   GLEICHUNG.loesung("3x + 2 = x + 6")  Lösungsweg und Lösungsmenge zusammen */
const GLEICHUNG = (() => {
  const { FELDER } = TRAINING;
  const { poly, gl, einfach, glied, br } = TERM;
  const { ein, verbinde, fuehre, tasten } = TERMFELD;
  const KNOPF = '<button type="submit">Prüfen</button>';
  const getrennt = s => s.split("=").map(x => x.trim());

  /* ---------- Rechnen mit ganzen Seiten ---------- */
  // p − f · q
  const minus = (p, q, f = [1, 1]) => {
    const M = new Map(p);
    for (const [k, b] of q) {
      const a = M.get(k) || [0, 1];
      const d = br(a[0] * b[1] * f[1] - b[0] * f[0] * a[1], a[1] * b[1] * f[1]);
      if (d[0]) M.set(k, d);
      else M.delete(k);
    }
    return M;
  };
  const gleich = (p, q) => !minus(p, q).size;
  // Der Faktor f mit p = f · q. null: gibt es nicht, undefined: beide Seiten sind 0
  const faktor = (p, q) => {
    if (!p.size || !q.size) return p.size || q.size ? null : undefined;
    const [[k, b]] = p;
    const c = q.get(k);
    if (!c) return null;
    const f = br(b[0] * c[1], b[1] * c[0]);
    return minus(p, q, f).size ? null : f;
  };
  const seiten = s => TERM.normal(s).split("=").map(poly);
  const zahl = b => glied("", [Math.abs(b[0]), b[1]]);

  const TAUSCH = "Seiten tauschen";
  // Der Schritt von der Gleichung s zur Gleichung t, so wie man ihn im Heft rechts daneben schreibt
  function schritt(s, t) {
    const [[l, r], [m, n]] = [seiten(s), seiten(t)];
    const [dl, dr] = [minus(l, m), minus(r, n)];
    if (!dl.size && !dr.size) return "";
    if (gleich(l, n) && gleich(r, m)) return TAUSCH;
    if (gleich(dl, dr))
      return [...dl]
        .sort(([a], [b]) => b.length - a.length)
        .map(([k, b]) => `${b[0] > 0 ? "−" : "+"} ${glied(k, [Math.abs(b[0]), b[1]])}`)
        .join(" ");
    const [f, g] = [faktor(l, m), faktor(r, n)];
    const k = f === undefined ? g : g === undefined ? f : f && g && f[0] == g[0] && f[1] == g[1] ? f : null;
    if (!k) return "";
    const mal = Math.abs(k[0]) < k[1];
    const w = mal ? br(k[1], k[0]) : k;
    return `${mal ? "·" : ":"} ${w[0] < 0 ? `(−${zahl(w)})` : zahl(w)}`;
  }

  /* ---------- Lösungsweg ---------- */
  const X = s => (s.match(/[a-z]/) || ["x"])[0];
  function weg(s, mitte) {
    const v = X(s);
    const Z = [[...getrennt(s), ""]];
    if (mitte) Z.push([...getrennt(mitte), ""]);
    let [l, r] = seiten(s);
    const dazu = (was, a, b) => {
      Z[Z.length - 1][2] = was;
      [l, r] = [a, b];
      Z.push([einfach(l), einfach(r), ""]);
    };
    const jetzt = Z[Z.length - 1];
    if (einfach(l) != jetzt[0] || einfach(r) != jetzt[1]) dazu("", l, r);
    // Nimmt das Glied k mit der Zahl b auf beiden Seiten weg
    const nimm = (k, b) => {
      const M = new Map([[k, b]]);
      dazu(`${b[0] > 0 ? "−" : "+"} ${glied(k, [Math.abs(b[0]), b[1]])}`, minus(l, M), minus(r, M));
    };
    const [x1, x2] = [v + "1", v + "2"];
    if (r.has(x2)) nimm(x2, r.get(x2));
    // Steht rechts mehr x als links, bleibt nach dem Tauschen alles positiv
    const d = minus(l, r).get(x1);
    if (d && d[0] < 0 && r.has(x1)) dazu(TAUSCH, r, l);
    if (r.has(x1)) nimm(x1, r.get(x1));
    if (![...l.keys()].some(Boolean)) return Z; // 0 = 5 oder 5 = 5
    if (l.has("")) nimm("", l.get(""));
    const a = l.get(x1);
    if (a[0] != a[1]) {
      const { x } = gl(s);
      dazu(
        `: ${a[0] < 0 ? `(−${zahl(a)})` : zahl(a)}`,
        new Map([[x1, [1, 1]]]),
        x[0] ? new Map([["", x]]) : new Map(),
      );
    }
    return Z;
  }
  // In der schmalen Hilfe steht nur „tauschen“
  const op = was => (was == TAUSCH ? '<span class="mt-lang">Seiten </span>tauschen' : TERM.html(was));
  const zeile = ([l, r, was], k = "") =>
    `<span class="mt-glz${k && " " + k}"><span>${TERM.zeig(l)}</span><span>=</span><span>${TERM.zeig(r)}</span><span class="mt-op">${was ? "| " + op(was) : ""}</span></span>`;
  const html = Z => `<span class="mt-gl">${Z.map(z => zeile(z)).join("")}</span>`;
  const menge = s => {
    const g = gl(s);
    if (g.art != "eine") return g.art == "alle" ? "L = ℚ" : "L = ∅";
    return `L = {${g.x[0] ? einfach(new Map([["", g.x]])) : 0}}`;
  };
  const loesung = (s, mitte) => `${html(weg(s, mitte))}<span class="mt-menge">${menge(s)}</span>`;

  /* ---------- Eine Zeile prüfen ---------- */
  const gleicheLoesung = (g, h) =>
    g.art == h.art && (g.art != "eine" || (g.x[0] == h.x[0] && g.x[1] == h.x[1]));
  const istFertig = s => {
    const [a, b] = TERM.normal(s).split("=");
    const nurZahl = t => /^−?\d+(,\d+)?$/.test(t);
    return (/^[a-z]$/.test(a) && nurZahl(b)) || (/^[a-z]$/.test(b) && nurZahl(a));
  };
  const mitX = p => [...p.keys()].some(Boolean);
  // Was ist als Nächstes zu tun?
  function weiter(s) {
    for (const t of getrennt(s)) {
      const m = TERM.fertig(t);
      if (m) return m;
    }
    const [l, r] = seiten(s);
    if (mitX(l) && mitX(r)) return "Bring jetzt alles mit x auf eine Seite.";
    const p = mitX(l) ? l : r;
    if (!mitX(p)) return "";
    if (p.has("")) return "Bring jetzt die Zahl auf die andere Seite.";
    return "Teile noch durch die Zahl vor x.";
  }
  // Was ist an einer falschen Zeile schiefgegangen? alt ist die letzte richtige
  function fehler(alt, neu) {
    const [[l, r], [m, n]] = [seiten(alt), seiten(neu)];
    const [dl, dr] = [minus(l, m), minus(r, n)];
    // Beim Teilen ein Glied vergessen: 2x + 4 = 10 wird zu x + 4 = 5
    for (const [p, q, a, b] of [
      [r, n, l, m],
      [l, m, r, n],
    ]) {
      const f = faktor(p, q);
      if (f && f[0] != f[1] && a.size > 1 && minus(a, b, f).size < a.size)
        return "Beim Teilen kommt jedes Glied dran, auch das andere auf dieser Seite. Nimm am besten zuerst die Zahl weg und teile danach.";
    }
    if (dl.size && !dr.size)
      return "Nur links hat sich etwas geändert. Was du links rechnest, rechnest du auch rechts.";
    if (!dl.size && dr.size)
      return "Nur rechts hat sich etwas geändert. Was du rechts rechnest, rechnest du auch links.";
    if (gleich(minus(new Map(), dl), dr))
      return "Auf einer Seite hast du addiert, auf der anderen subtrahiert. Rechne auf beiden Seiten dasselbe.";
    return "Diese Zeile hat eine andere Lösung. Rechne auf beiden Seiten genau dasselbe und achte auf die Vorzeichen.";
  }

  FELDER.gleichung = {
    muster: t => MZ.fest(t.l),
    html: t =>
      `<form class="ma-form mt-form"><div class="mt-gl">${zeile([...getrennt(t.s), ""])}</div><div class="mt-zeile">${ein("Nächste Zeile")}${KNOPF}</div>${tasten([X(t.s)], true)}${t.leicht ? "" : '<div class="mt-sonder"><span>x ist weg? Dann stimmt die Gleichung für</span><button type="button" data-l="alle">jede Zahl</button><button type="button" data-l="keine">keine Zahl</button></div>'}</form>`,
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
        blatt.insertAdjacentHTML("beforeend", zeile([...getrennt(text), ""], "ja"));
        el.letzte = text;
      };
      el.querySelector("form").onsubmit = e => {
        e.preventDefault();
        const w = i.value.trim();
        if (!w) return pruef(null, "Schreib die nächste Zeile hinein, zum Beispiel 2x = 6.");
        if (TERM.normal(w) == TERM.normal(el.letzte))
          return pruef(null, "Diese Zeile steht schon da. Forme sie weiter um.");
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
                ? "Hier gibt es genau eine Lösung. Forme weiter um, bis x allein steht."
                : soll.art == "alle"
                  ? "Links und rechts steht am Ende dasselbe. Egal, was du für x einsetzt, es stimmt immer."
                  : "Am Ende steht etwas Falsches, zum Beispiel 0 = 5. Keine Zahl für x macht das richtig.";
            if (ok) el.gewaehlt = true;
            pruef(ok, b.textContent);
          }),
      );
    },
    tipp: el => el.hinweis || undefined,
    zeig: el => el.querySelector(".mt-ein").classList.add("nein"),
    // Mit Lösungsweg l steht darunter gleich die ganze Rechnung, sonst geht sie in diesen Zeilen weiter
    loese(el, t) {
      const i = el.querySelector(".mt-ein");
      const blatt = el.querySelector(".mt-gl");
      const da = blatt.lastElementChild;
      const geloest =
        el.gewaehlt || (da.classList.contains("ja") && istFertig(el.letzte) && !i.classList.contains("nein"));
      if (!geloest && t.l) return el.firstElementChild.remove();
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

  /* ---------- Zahlen eingeben ---------- */
  const lies = s => {
    const t = TERM.normal(s);
    return /^−?\d+(,\d+)?$/.test(t) ? Number(t.replace("−", "-").replace(",", ".")) : null;
  };
  const de = n =>
    String(Math.round(n * 1e6) / 1e6)
      .replace(".", ",")
      .replace("-", "−");
  const nah = (a, b) => Math.abs(a - b) < 1e-9;
  const kasten = (name, n, e) =>
    `<input type="text" class="mt-ein mt-luecke" style="--n:${n}" inputmode="none" autocomplete="off" spellcheck="false" aria-label="${name}">${e ? ` <span class="einheit">${e}</span>` : ""}`;
  const BEISPIEL = "Hier gehört eine Zahl hinein, zum Beispiel 7 oder −2,5.";

  FELDER.wert = {
    // Ist es eine Textaufgabe, genügen links Text und Rechnung, die Zeichnung fehlt dann
    muster: t =>
      `${MZ.fest(t.f, 20)}${t.b && !t.gl ? `<div class="ma-bild">${t.b}</div>` : "<br>"}${MZ.fest(t.l)}`,
    html: t =>
      `<form class="ma-form mt-form"><div class="mt-zeile">${t.vorne ? `<span class="mt-links">${t.vorne}</span>` : ""}${kasten("Deine Antwort", 5, t.e)}${KNOPF}</div>${tasten([], false, true)}</form>`,
    an(el, t, pruef) {
      const i = el.querySelector(".mt-ein");
      fuehre(i);
      verbinde(el, () => i);
      el.querySelector("form").onsubmit = e => {
        e.preventDefault();
        if (!i.value.trim()) return pruef(null, "Tippe zuerst deine Zahl ein.");
        const n = lies(i.value);
        if (n == null) return pruef(null, BEISPIEL);
        pruef(nah(n, t.a), n);
      };
    },
    zeig: el => el.querySelector(".mt-ein").classList.add("nein"),
    loese(el, t) {
      const i = el.querySelector(".mt-ein");
      i.value = de(t.a);
      i.className = "mt-ein mt-luecke ja";
      el.querySelector(".mt-tasten").hidden = true;
    },
  };

  FELDER.extrem = {
    html: t => {
      const e = t.e || ["", ""];
      return `<form class="ma-form mt-form"><div class="mt-art" role="group" aria-label="Minimum oder Maximum"><button type="button" data-e="min" aria-pressed="false">Minimum</button><button type="button" data-e="max" aria-pressed="false">Maximum</button></div><div class="mt-zeile"><span class="mt-teil"><span>${t.name || "T"}<sub>…</sub> =</span>${kasten("Extremwert", 4, e[0])}</span><span class="mt-teil"><span>für x =</span>${kasten("zugehöriges x", 4, e[1])}</span>${KNOPF}</div>${tasten([], false, true)}</form>`;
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
          return pruef(null, leer.value.trim() ? BEISPIEL : "Fülle beide Kästchen aus.");
        }
        const [wie, S, m] = t.a;
        el.ok = [nah(T, S), nah(x, m)];
        el.hinweis =
          art != wie
            ? wie == "max"
              ? "Der Extremwert ist hier der größte Wert, also ein Maximum."
              : "Der Extremwert ist hier der kleinste Wert, also ein Minimum."
            : !el.ok[0] && !el.ok[1] && nah(T, m) && nah(x, S)
              ? "Die beiden Zahlen sind vertauscht. Zuerst kommt der Extremwert, danach das x dazu."
              : el.ok[0] && nah(x, -m)
                ? "Fast! Bei x stimmt nur das Vorzeichen nicht. Für welches x wird die Klammer null?"
                : el.ok[1] && nah(T, -S)
                  ? "Fast! Beim Extremwert stimmt nur das Vorzeichen nicht."
                  : "";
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

  return { weg, html, menge, loesung, schritt, weiter, fehler };
})();
