/* Excel-Formeln im Browser prüfen.

   BLAETTER enthält kleine Tabellen: {kürzel: {name, zellen, kopf, format, andere}}
   name      Name des Blatts
   zellen    [[Zeile 1], [Zeile 2], ...]
   kopf      Nummern der Zeilen, die wie eine Überschrift aussehen
   format    Anzeige je Spalte oder Zelle, zum Beispiel {"D": "€"}
   andere    weitere Blätter: {"Preise": {zellen: ...}}

   In einer Aufgabe steht links die Tabelle: <div class="excel" data-b="lager" data-z="D2:D7"></div>
   Die Lösung ist "§=B2*C2|D2:D7|lager": Formel | Zellen, für die sie gelten soll | Tabelle
   FORMEL.pruefe rechnet die Formel in jeder Zelle nach, auch mit anderen Zahlen. So fallen eingetippte Zahlen
   und fehlende Dollarzeichen auf. */
const BLAETTER = {};

const FORMEL = (() => {
  class Excel extends Error {
    constructor(code, t) {
      super(t || code);
      this.code = code;
    }
  }

  const DE = (v, n = 10) => String(+(+v).toFixed(n)).replace(".", ",");
  const sp = s => [...s].reduce((n, c) => n * 26 + c.charCodeAt(0) - 64, 0);

  const bu = n => {
    let s = "";
    while (n) {
      s = String.fromCharCode(65 + ((n - 1) % 26)) + s;
      n = ((n - 1) / 26) | 0;
    }
    return s;
  };

  const ENGL = {
    SUM: "SUMME",
    AVERAGE: "MITTELWERT",
    COUNT: "ANZAHL",
    COUNTA: "ANZAHL2",
    IF: "WENN",
    AND: "UND",
    OR: "ODER",
    NOT: "NICHT",
    ROUND: "RUNDEN",
    COUNTIF: "ZÄHLENWENN",
    SUMIF: "SUMMEWENN",
    ZAEHLENWENN: "ZÄHLENWENN",
    VLOOKUP: "SVERWEIS",
    MAXIMUM: "MAX",
    MINIMUM: "MIN",
    DURCHSCHNITT: "MITTELWERT",
  };

  /* ---------- Formel zerlegen ---------- */
  function zerlege(f) {
    f = f.trim().replace(/[„“”]/g, '"').replace(/[−–]/g, "-");
    if (f[0] != "=") throw new Excel("?", "Eine Formel beginnt immer mit einem Gleichheitszeichen.");
    if (/[×·]/.test(f)) throw new Excel("?", "Malnehmen schreibt man in Excel mit dem Stern: *");
    if (
      (/\d\s*:\s*\d/.test(f) && !/[A-Z]\$?\d+\s*:\s*\$?[A-Z]/i.test(f)) ||
      /[)\d]\s*:\s*[(\d]/.test(f.replace(/\$?[A-Z]+\$?\d+\s*:\s*\$?[A-Z]+\$?\d+/gi, ""))
    ) {
      throw new Excel("?", "Teilen schreibt man in Excel mit dem Schrägstrich: /");
    }
    const T = [];
    let r = f.slice(1);
    let m;
    while ((r = r.replace(/^\s+/, ""))) {
      if ((m = /^"([^"]*)"/.exec(r))) {
        T.push({ a: "text", w: m[1] });
      } else if (r[0] == '"') {
        throw new Excel("?", "Hier fehlt ein Anführungszeichen.");
      } else if (
        (m =
          /^(?:('[^']+'|[A-Za-zÄÖÜäöüß_][\wÄÖÜäöüß]*)!)?(\$?)([A-Za-z]{1,2})(\$?)(\d+)(?::(\$?)([A-Za-z]{1,2})(\$?)(\d+))?(?![\wÄÖÜäöü(])/.exec(r))
      ) {
        T.push({
          a: "ref",
          blatt: m[1]?.replace(/'/g, ""),
          x: [sp(m[3].toUpperCase()), !!m[2]],
          y: [+m[5], !!m[4]],
          ...(m[9] ? { x2: [sp(m[7].toUpperCase()), !!m[6]], y2: [+m[9], !!m[8]] } : {}),
        });
      } else if ((m = /^\d+(?:,\d+)?/.exec(r))) {
        if (/^\.\d/.test(r.slice(m[0].length))) {
          throw new Excel("?", "Kommazahlen schreibt man in Excel mit Komma, nicht mit Punkt.");
        }
        T.push({ a: "zahl", w: +m[0].replace(",", ".") });
      } else if ((m = /^([A-Za-zÄÖÜäöüß][\wÄÖÜäöüß]*)\s*\(/.exec(r))) {
        T.push({ a: "fn", w: m[1].toUpperCase() });
      } else if ((m = /^(WAHR|FALSCH)(?!\w)/i.exec(r))) {
        T.push({ a: "wahr", w: m[1].toUpperCase() == "WAHR" });
      } else if ((m = /^(<>|<=|>=|[-+*\/^&=<>();%])/.exec(r))) {
        T.push({ a: "op", w: m[0] });
      } else if ((m = /^(=>|=<)/.exec(r))) {
        throw new Excel("?", `Schreib ${m[0] == "=>" ? ">=" : "<="}, das Gleichheitszeichen kommt hinten.`);
      } else if (/^,/.test(r)) {
        throw new Excel("?", "Die Teile einer Funktion trennt man in Excel mit Strichpunkt: ;");
      } else if ((m = /^[A-Za-zÄÖÜäöüß]\w*/.exec(r))) {
        throw new Excel(
          "#NAME?",
          `„${m[0]}“ kennt Excel nicht. Texte brauchen Anführungszeichen, Funktionen eine Klammer.`,
        );
      } else {
        throw new Excel("?", `Das Zeichen ${r[0]} passt hier nicht.`);
      }
      r = r.slice(m[0].length);
    }
    if (!T.length) throw new Excel("?", "Nach dem Gleichheitszeichen fehlt noch etwas.");
    return T;
  }

  const FN = {};

  function lies(f) {
    const T = zerlege(f);
    let i = 0;
    const op = (...w) => T[i]?.a == "op" && w.includes(T[i].w) && T[i++].w;
    const bin =
      (tief, ...w) =>
      () => {
        let a = tief();
        let o;
        while ((o = op(...w))) a = { n: "op", o, a, b: tief() };
        return a;
      };
    const atom = () => {
      const t = T[i++];
      if (!t) throw new Excel("?", "Am Ende fehlt noch etwas.");
      if (t.a == "op" && t.w == "(") {
        const e = aus();
        if (!op(")")) throw new Excel("?", "Eine Klammer ist nicht geschlossen.");
        return { n: "kl", a: e };
      }
      if (t.a == "op" && (t.w == "-" || t.w == "+")) return { n: "vz", o: t.w, a: atom() };
      if (t.a == "op") throw new Excel("?", `Vor ${t.w} oder danach fehlt etwas.`);
      if (t.a == "fn") {
        if (!FN[t.w]) {
          throw new Excel(
            "#NAME?",
            ENGL[t.w]
              ? `Im deutschen Excel heißt die Funktion ${ENGL[t.w]}.`
              : `Die Funktion ${t.w} kenne ich nicht. Hast du dich vertippt?`,
          );
        }
        i;
        const A = [];
        if (!op(")")) {
          do A.push(T[i]?.a == "op" && (T[i].w == ";" || T[i].w == ")") ? { n: "leer" } : aus());
          while (op(";"));
          if (!op(")")) throw new Excel("?", `Die Klammer von ${t.w} ist nicht geschlossen.`);
        }
        return { n: "fn", w: t.w, A };
      }
      if (t.a == "ref") return { n: "ref", ...t };
      return { n: "wert", w: t.w };
    };
    const nach = () => {
      let a = atom();
      while (op("%")) a = { n: "pz", a };
      return a;
    };
    const hoch = bin(nach, "^");
    const mal = bin(hoch, "*", "/");
    const plus = bin(mal, "+", "-");
    const und = bin(plus, "&");
    const aus = bin(und, "=", "<>", "<", "<=", ">", ">=");
    const e = aus();
    if (i < T.length) {
      throw new Excel(
        "?",
        T[i].w == ")"
          ? "Hier ist eine schließende Klammer zu viel."
          : T[i].w == ";"
            ? "Der Strichpunkt gehört nur in die Klammer einer Funktion."
            : "Zwischen zwei Teilen fehlt ein Rechenzeichen.",
      );
    }
    return e;
  }

  /* ---------- Ausrechnen ---------- */
  const zahl = v => {
    if (v == null || v === "") return 0;
    if (typeof v == "boolean") return +v;
    if (typeof v == "number") return v;
    const t = String(v).trim();
    if (/^-?\d+(,\d+)?$/.test(t)) return +t.replace(",", ".");
    throw new Excel(
      "#WERT!",
      "#WERT! – mit Text kann man nicht rechnen. Schau nach, ob deine Zellen Zahlen enthalten.",
    );
  };

  const flach = A => A.flatMap(a => (Array.isArray(a) ? a.flat() : [a]));

  const zahlen = A =>
    A.flatMap(a =>
      Array.isArray(a) ? a.flat().filter(v => typeof v == "number") : a == null ? [] : [zahl(a)],
    );

  const eins = v => {
    if (Array.isArray(v)) {
      throw new Excel("#WERT!", "Hier passt kein ganzer Bereich, sondern nur eine einzelne Zelle.");
    }
    return v;
  };

  const vgl = (o, a, b) => {
    if (a == null) a = typeof b == "string" ? "" : 0;
    if (b == null) b = typeof a == "string" ? "" : 0;
    let c;
    if (typeof a == typeof b) {
      c = typeof a == "string" ? a.localeCompare(b, "de", { sensitivity: "accent" }) : a - b;
    } else {
      c = (typeof a == "string" ? 1 : 0) - (typeof b == "string" ? 1 : 0) || 1;
    }
    return { "=": c == 0, "<>": c != 0, "<": c < 0, ">": c > 0, "<=": c <= 0, ">=": c >= 0 }[o];
  };

  const krit = k => {
    if (typeof k == "string") {
      const m = /^(<>|<=|>=|<|>|=)(.*)$/.exec(k);
      const w = m ? m[2] : k;
      const z = /^-?\d+(,\d+)?$/.test(w) ? +w.replace(",", ".") : w;
      return v => (v != null && typeof v == typeof z ? vgl(m ? m[1] : "=", v, z) : m?.[1] == "<>");
    }
    return v => v === k;
  };

  const rund = (v, n, f) => {
    const p = 10 ** n;
    return (Math.sign(v) * f(+(Math.abs(v) * p).toPrecision(14))) / p;
  };

  const menge = (n, min, max, t) => A => {
    if (A.length < min || A.length > max) {
      throw new Excel(
        "?",
        t || `${n} braucht ${min == max ? min : min + " bis " + max} Teile, getrennt mit Strichpunkt.`,
      );
    }
  };

  Object.assign(FN, {
    SUMME: A => zahlen(A).reduce((a, b) => a + b, 0),
    MITTELWERT: A => {
      const z = zahlen(A);
      if (!z.length) throw new Excel("#DIV/0!", "#DIV/0! – in diesem Bereich stehen keine Zahlen.");
      return z.reduce((a, b) => a + b, 0) / z.length;
    },
    MIN: A => Math.min(...zahlen(A)),
    MAX: A => Math.max(...zahlen(A)),
    ANZAHL: A => A.flatMap(a => (Array.isArray(a) ? a.flat() : [a])).filter(v => typeof v == "number").length,
    ANZAHL2: A => flach(A).filter(v => v != null && v !== "").length,
    ZÄHLENWENN: A => {
      menge("ZÄHLENWENN", 2, 2)(A);
      return A[0].flat().filter(krit(A[1])).length;
    },
    SUMMEWENN: A => {
      menge("SUMMEWENN", 2, 3)(A);
      const p = krit(A[1]);
      const S = (A[2] || A[0]).flat();
      return A[0].flat().reduce((s, v, i) => s + (p(v) ? zahl(S[i]) : 0), 0);
    },
    UND: A => flach(A).every(Boolean),
    ODER: A => flach(A).some(Boolean),
    NICHT: A => !eins(A[0]),
    RUNDEN: A => {
      menge("RUNDEN", 2, 2)(A);
      return rund(zahl(eins(A[0])), zahl(A[1]), Math.round);
    },
    AUFRUNDEN: A => rund(zahl(eins(A[0])), zahl(A[1]), Math.ceil),
    ABRUNDEN: A => rund(zahl(eins(A[0])), zahl(A[1]), Math.floor),
    ABS: A => Math.abs(zahl(eins(A[0]))),
    WURZEL: A => Math.sqrt(zahl(eins(A[0]))),
    WENN: null,
    SVERWEIS: A => {
      const [k, B, s] = A;
      const g = A[3] === undefined || A[3] === true || A[3] === 1;
      let r;
      if (g) {
        for (const z of B) {
          if (vgl("<=", z[0], k)) r = z;
        }
      } else {
        r = B.find(z => vgl("=", z[0], k));
      }
      if (!r) throw new Excel("#NV", "#NV – der gesuchte Wert steht nicht in der ersten Spalte.");
      return r[s - 1];
    },
  });

  FN.WENN = () => {};

  function wert(e, B, ds, dz) {
    const W = x => wert(x, B, ds, dz);
    switch (e.n) {
      case "wert":
        return e.w;
      case "leer":
        return undefined;
      case "kl":
        return W(e.a);
      case "vz": {
        const v = zahl(eins(W(e.a)));
        return e.o == "-" ? -v : v;
      }
      case "pz":
        return zahl(eins(W(e.a))) / 100;
      case "ref": {
        const b = e.blatt
          ? B.andere?.[Object.keys(B.andere).find(k => k.toLowerCase() == e.blatt.toLowerCase())]
          : B;
        if (!b) throw new Excel("#BEZUG!", `Ein Blatt mit dem Namen „${e.blatt}“ gibt es nicht.`);
        const X = e.x[0] + (e.x[1] ? 0 : ds);
        const Y = e.y[0] + (e.y[1] ? 0 : dz);
        const z = (x, y) => {
          const v = b.zellen[y - 1]?.[x - 1];
          return v === "" ? null : (v ?? null);
        };
        if (!e.x2) return z(X, Y);
        const X2 = e.x2[0] + (e.x2[1] ? 0 : ds);
        const Y2 = e.y2[0] + (e.y2[1] ? 0 : dz);
        return Array.from({ length: Math.abs(Y2 - Y) + 1 }, (_, j) =>
          Array.from({ length: Math.abs(X2 - X) + 1 }, (_, i) => z(Math.min(X, X2) + i, Math.min(Y, Y2) + j)),
        );
      }
      case "op": {
        const a = eins(W(e.a));
        const b = eins(W(e.b));
        if (e.o == "&") {
          return (typeof a == "number" ? DE(a) : (a ?? "")) + "" + (typeof b == "number" ? DE(b) : (b ?? ""));
        }
        if ("= <> < > <= >=".split(" ").includes(e.o)) return vgl(e.o, a, b);
        const x = zahl(a);
        const y = zahl(b);
        if (e.o == "/" && !y) {
          throw new Excel("#DIV/0!", "#DIV/0! – hier wird durch 0 oder durch eine leere Zelle geteilt.");
        }
        return e.o == "+" ? x + y : e.o == "-" ? x - y : e.o == "*" ? x * y : e.o == "/" ? x / y : x ** y;
      }
      case "fn":
        if (e.w == "WENN") {
          if (e.A.length < 2 || e.A.length > 3) {
            throw new Excel("?", "WENN braucht drei Teile: Bedingung; Dann; Sonst");
          }
          const b = eins(W(e.A[0]));
          if (typeof b == "string") {
            throw new Excel(
              "#WERT!",
              "Der erste Teil von WENN muss eine Bedingung sein, zum Beispiel B2>10.",
            );
          }
          return b ? eins(W(e.A[1])) : e.A[2] ? eins(W(e.A[2])) : false;
        }
        return FN[e.w](e.A.map(W));
    }
  }

  const rechne = (f, B, ds = 0, dz = 0) => wert(typeof f == "string" ? lies(f) : f, B, ds, dz);

  const gleich = (a, b) =>
    typeof a == "number" && typeof b == "number"
      ? Math.abs(a - b) < 1e-7 * Math.max(1, Math.abs(b))
      : typeof a == "string" && typeof b == "string"
        ? a.trim().toLowerCase() == b.trim().toLowerCase()
        : a === b;

  const bereich = z => {
    const m = /^([A-Z]+)(\d+)(?::([A-Z]+)(\d+))?$/.exec(z);
    return { x: sp(m[1]), y: +m[2], x2: sp(m[3] || m[1]), y2: +(m[4] || m[2]) };
  };

  // Andere Zahlen einsetzen: So merkt man, ob mit Zellen oder mit abgetippten Werten gerechnet wird
  const anders = (B, n) => ({
    ...B,
    zellen: B.zellen.map((r, j) =>
      r.map((v, i) =>
        typeof v == "number"
          ? +(v * (1 + (((i * 7 + j * 5 + n * 3) % 11) - 5) / 19) + (v % 1 ? 0 : 0)).toFixed(v % 1 ? 2 : 0) +
            (n % 2 ? 1 : 0)
          : v,
      ),
    ),
    andere: B.andere && Object.fromEntries(Object.entries(B.andere).map(([k, b]) => [k, anders(b, n + 1)])),
  });

  function pruefe(ein, soll, ziel, name) {
    const Bl = BLAETTER[name];
    const z = bereich(ziel);
    const S = lies(soll);
    const E = x => ({ ok: false, m: x });
    let F;
    try {
      F = lies(ein);
    } catch (e) {
      if (e instanceof Excel) return E(e.message);
      throw e;
    }
    if (F.n == "wert") {
      return E(
        "Das ist nur ein fester Wert. Rechne mit den Zellen, dann stimmt es auch noch, wenn sich etwas ändert.",
      );
    }
    if (!/"n":"ref"/.test(JSON.stringify(F))) {
      return E("Rechne nicht mit abgetippten Zahlen, sondern mit den Zellen, in denen sie stehen.");
    }
    const LOSE = lies(soll.replace(/\$/g, ""));
    const lose = (ds, dz) => {
      try {
        return gleich(eins2(wert(F, Bl, ds, dz)), wert(LOSE, Bl, ds, dz));
      } catch (e) {
        return e instanceof Excel;
      }
    }; // stimmt nur ohne Dollarzeichen überein?
    const lauf = (B, ds, dz) => {
      let s, w;
      try {
        s = wert(S, B, ds, dz);
      } catch (e) {
        return true;
      }
      try {
        w = wert(F, B, ds, dz);
      } catch (e) {
        if (!(e instanceof Excel)) throw e;
        return e.message;
      }
      return gleich(eins2(w), s);
    };
    const eins2 = w => (Array.isArray(w) ? (w.length == 1 && w[0].length == 1 ? w[0][0] : NaN) : w);
    let erg;
    try {
      erg = eins2(wert(F, Bl, 0, 0));
    } catch (e) {
      if (e instanceof Excel) return E(e.message);
      throw e;
    }
    const start = lauf(Bl, 0, 0);
    if (start !== true) {
      return E(
        typeof start == "string"
          ? start
          : `In ${ziel.split(":")[0]} steht damit ${zeig(erg, Bl, z.x)}. Das passt noch nicht.`,
      );
    }
    for (let y = z.y; y <= z.y2; y++) {
      for (let x = z.x; x <= z.x2; x++) {
        const r = lauf(Bl, x - z.x, y - z.y);
        if (r === true) continue;
        const wo = bu(x) + y;
        const in1 = ziel.split(":")[0];
        if (soll.includes("$") && lose(x - z.x, y - z.y)) {
          return E(
            `In ${in1} stimmt es. Beim Ausfüllen wird es aber in ${wo} falsch. Welche Zelle muss fest bleiben? Dafür gibt es das Dollarzeichen.`,
          );
        }
        return E(
          `In ${in1} stimmt es, in ${wo} aber noch nicht${typeof r == "string" ? `: ${r}` : `. Dort steht damit ${zeig(eins2(wert(F, Bl, x - z.x, y - z.y)), Bl, x)}.`} Schau dir diese Zeile genau an.`,
        );
      }
    }
    for (let n = 1; n < 5; n++) {
      const B = anders(Bl, n);
      for (let y = z.y; y <= z.y2; y++) {
        if (lauf(B, 0, y - z.y) !== true) {
          return E(
            "Das Ergebnis stimmt nur für diese Zahlen. Steht in deiner Formel eine abgetippte Zahl oder eine falsche Zelle?",
          );
        }
      }
    }
    return { ok: true, m: `In ${ziel.split(":")[0]} steht: ${zeig(erg, Bl, z.x)}` };
  }

  const form = (v, f) =>
    typeof v != "number"
      ? v === true
        ? "WAHR"
        : v === false
          ? "FALSCH"
          : (v ?? "")
      : f == "€"
        ? v.toLocaleString("de-DE", { minimumFractionDigits: 2, maximumFractionDigits: 2 }) + " €"
        : f == "%"
          ? DE(v * 100, 1) + " %"
          : f && /^0+$/.test(f)
            ? v.toFixed(f.length - 1).replace(".", ",")
            : DE(v, 8);

  const zeig = (v, B, x) => form(v, B.format?.[bu(x)]);

  function bild(name, ziel) {
    const B = BLAETTER[name];
    const z = bereich(ziel);
    const n = Math.max(...B.zellen.map(r => r.length));
    const blatt = (b, t, gelb) =>
      `<div class="tabelle excelblatt"><table><thead><tr><th></th>${Array.from({ length: Math.max(...b.zellen.map(r => r.length)) }, (_, i) => `<th scope="col">${bu(i + 1)}</th>`).join("")}</tr></thead><tbody>${b.zellen
        .map(
          (r, j) =>
            `<tr><th scope="row">${j + 1}</th>${Array.from(
              { length: Math.max(...b.zellen.map(r => r.length)) },
              (_, i) => {
                const v = r[i];
                const g = gelb && i + 1 >= z.x && i + 1 <= z.x2 && j + 1 >= z.y && j + 1 <= z.y2;
                const f = b.format?.[bu(i + 1) + (j + 1)] || b.format?.[bu(i + 1)];
                return `<td class="${typeof v == "number" ? "n" : ""}${g ? " gelb" + (j + 1 == z.y && i + 1 == z.x ? " ziel" : "") : ""}${(b.kopf || []).includes(j + 1) ? " k" : ""}">${typeof v == "number" ? form(v, f) : (v ?? "")}</td>`;
              },
            ).join("")}</tr>`,
        )
        .join("")}</tbody></table>${t ? `<p class="reiter"><b>${t}</b></p>` : ""}</div>`;
    return (
      blatt(B, B.name || "", true) +
      Object.entries(B.andere || {})
        .map(([k, b]) => blatt(b, k, false))
        .join("")
    );
  }

  return { lies, rechne, pruefe, bild, Excel, form };
})();

if (typeof module != "undefined") module.exports = { FORMEL, BLAETTER };
