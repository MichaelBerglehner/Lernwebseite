/* Datenwerkstatt, Teil 3: der Baukasten für Abfragen und der Vergleich mit der Musterlösung, beides ohne Oberfläche.

   Ein Bau beschreibt eine Abfrage über eine Tabelle so, wie man sie im Baukasten zusammenklickt:
   { tabelle: "HINWEISE", spalten: ["Zeit", "Ort"],            leer heißt: alle Spalten
     wo: [{ feld: "Ort", op: "ist", wert: "Marienplatz" }, { v: "UND", feld: "Sicher", op: "mindestens", wert: "4" }],
     ordnung: [{ feld: "Zeit", ab: false }], doppelt: false }
   DATEN.nachSQL(bau, bank) macht daraus SQL, DATEN.ausSQL(text, bank) den Rückweg (null, wenn es im Baukasten nicht geht).

   DATEN.gleich(bank, soll, ist) vergleicht zwei Abfragen: erst mit den Daten, die da sind, danach mit veränderten.
   So fällt auf, wenn ein Ergebnis nur zufällig stimmt. */
(D => {
  const { Fehler, esc, gleichName, istZahl, vergleiche } = D;

  // Die Vergleiche im Baukasten: Zeichen in SQL und Text je nach Datentyp
  const OPS = {
    ist: { sql: "=", text: { "": "ist gleich", Datum: "ist am", Uhrzeit: "ist um" } },
    nicht: { sql: "<>", text: { "": "ist nicht" } },
    kleiner: {
      sql: "<",
      text: { "": "ist kleiner als", Datum: "ist vor dem", Uhrzeit: "ist vor" },
      nur: "zahl",
    },
    groesser: {
      sql: ">",
      text: { "": "ist größer als", Datum: "ist nach dem", Uhrzeit: "ist nach" },
      nur: "zahl",
    },
    hoechstens: {
      sql: "<=",
      text: { "": "ist höchstens", Datum: "ist spätestens am", Uhrzeit: "ist spätestens um" },
      nur: "zahl",
    },
    mindestens: {
      sql: ">=",
      text: { "": "ist mindestens", Datum: "ist frühestens am", Uhrzeit: "ist frühestens um" },
      nur: "zahl",
    },
    zwischen: { sql: "BETWEEN", text: { "": "liegt zwischen" }, nur: "zahl", zwei: true },
    beginnt: { sql: "LIKE", text: { "": "beginnt mit" }, nur: "Text", muster: t => t + "%" },
    endet: { sql: "LIKE", text: { "": "endet mit" }, nur: "Text", muster: t => "%" + t },
    enthaelt: { sql: "LIKE", text: { "": "enthält" }, nur: "Text", muster: t => "%" + t + "%" },
    muster: { sql: "LIKE", text: { "": "passt zum Muster" }, nur: "Text", muster: t => t },
    ja: { sql: "= TRUE", text: { "": "ist Ja" }, nur: "Ja/Nein", ohne: true },
    nein: { sql: "= FALSE", text: { "": "ist Nein" }, nur: "Ja/Nein", ohne: true },
    leer: { sql: "IS NULL", text: { "": "ist leer" }, ohne: true },
    voll: { sql: "IS NOT NULL", text: { "": "ist ausgefüllt" }, ohne: true },
  };
  D.OPS = OPS;
  D.opsFuer = typ =>
    Object.entries(OPS)
      .filter(([n, o]) =>
        typ == "Ja/Nein"
          ? o.nur == "Ja/Nein" || n == "leer"
          : !o.nur || (o.nur == "zahl" ? typ != "Text" : o.nur == typ),
      )
      .map(([n, o]) => [n, o.text[typ] || o.text[""]]);

  const NAME = /^[\p{L}_][\p{L}\p{N}_]*$/u;
  const name = n => (NAME.test(n) && !D.SQLWORTE.has(n.toUpperCase()) ? n : `[${n}]`);
  const zitat = t => "'" + String(t).replace(/'/g, "''") + "'";
  // Einen getippten Wert so schreiben, wie ihn SQL braucht
  D.sqlWert = (feld, t) => {
    const w = D.lies(feld, t);
    if (w === null) throw new Fehler(`Bei „${esc(feld.name)}“ fehlt noch der Wert.`);
    return typeof w == "boolean" ? (w ? "TRUE" : "FALSE") : typeof w == "number" ? String(w) : zitat(w);
  };

  D.nachSQL = (bau, bank) => {
    const t = bank.t(bau.tabelle);
    if (!t) throw new Fehler("Wähle zuerst eine Tabelle aus.");
    const feld = n => t.felder[bank.feldNr(t, n)];
    const Z = [
      `SELECT ${bau.doppelt ? "DISTINCT " : ""}${bau.spalten?.length ? bau.spalten.map(name).join(", ") : "*"}`,
      `FROM ${name(t.name)}`,
    ];
    (bau.wo || []).forEach((b, i) => {
      const f = feld(b.feld);
      if (!f) throw new Fehler("Wähle aus, um welche Spalte es in der Bedingung geht.");
      const o = OPS[b.op] || OPS.ist;
      let r = o.sql;
      if (o.muster) {
        if (!String(b.wert ?? "").trim()) throw new Fehler(`Bei „${esc(f.name)}“ fehlt noch der Wert.`);
        r += " " + zitat(o.muster(String(b.wert).trim()));
      } else if (o.zwei) r += ` ${D.sqlWert(f, b.wert)} AND ${D.sqlWert(f, b.wert2)}`;
      else if (!o.ohne) r += " " + D.sqlWert(f, b.wert);
      Z.push(`${i ? (b.v == "ODER" ? "   OR" : "  AND") : "WHERE"} ${name(f.name)} ${r}`);
    });
    const O = (bau.ordnung || []).filter(o => o.feld);
    if (O.length) Z.push("ORDER BY " + O.map(o => name(o.feld) + (o.ab ? " DESC" : "")).join(", "));
    return Z.join("\n");
  };

  D.ausSQL = (text, bank) => {
    let P;
    try {
      P = D.plan(text);
    } catch {
      return null;
    }
    if (P.length != 1) return null;
    [P] = P;
    if (
      P.art != "SELECT" ||
      P.von.length != 1 ||
      P.von[0].plan ||
      P.gruppe.length ||
      P.having ||
      P.union ||
      P.limit !== undefined
    )
      return null;
    const t = bank.t(P.von[0].name);
    if (!t) return null;
    const feld = x => (x.k == "spalte" && !x.klammer ? t.felder[bank.feldNr(t, x.name)] : null);
    const bau = { tabelle: t.name, spalten: [], wo: [], ordnung: [], doppelt: !!P.ohneDoppelte };
    if (!(P.felder.length == 1 && P.felder[0].stern))
      for (const f of P.felder) {
        const s = !f.stern && !f.alias && feld(f.x);
        if (!s) return null;
        bau.spalten.push(s.name);
      }
    for (const o of P.ordnung) {
      const s = feld(o.x);
      if (!s) return null;
      bau.ordnung.push({ feld: s.name, ab: o.ab });
    }
    const wert = (x, f) =>
      x.k == "wert" && x.w !== null
        ? D.zeig(f.typ, typeof x.w == "string" && f.typ == "Datum" ? D.datum(x.w) : x.w)
        : null;
    const teil = x => {
      if (x.klammer && (x.k == "und" || x.k == "oder")) return null;
      if (x.k == "und" || x.k == "oder") {
        const [l, r] = [teil(x.l), teil(x.r)];
        if (!l || !r) return null;
        r[0].v = x.k == "und" ? "UND" : "ODER";
        return [...l, ...r];
      }
      const f = feld(x.x || x.l || {});
      if (!f) return null;
      if (x.k == "leer") return [{ feld: f.name, op: x.nein ? "voll" : "leer" }];
      if (x.nein) return null;
      if (x.k == "zwischen") {
        const [a, b] = [wert(x.von, f), wert(x.bis, f)];
        return a === null || b === null ? null : [{ feld: f.name, op: "zwischen", wert: a, wert2: b }];
      }
      if (x.k == "like" && x.m.k == "wert") {
        const m = String(x.m.w);
        const k = m.replace(/^%|%$/g, "");
        const glatt = k && !/[%_*?]/.test(k);
        const op = !glatt
          ? "muster"
          : m == k + "%"
            ? "beginnt"
            : m == "%" + k
              ? "endet"
              : m == "%" + k + "%"
                ? "enthaelt"
                : "muster";
        return [{ feld: f.name, op, wert: op == "muster" ? m : k }];
      }
      if (x.k != "vergleich") return null;
      if (f.typ == "Ja/Nein" && x.r.k == "wert" && typeof x.r.w == "boolean" && x.op == "=")
        return [{ feld: f.name, op: x.r.w ? "ja" : "nein" }];
      const op = Object.entries(OPS).find(([, o]) => o.sql == x.op)?.[0];
      const w = wert(x.r, f);
      return !op || w === null || (f.typ == "Text" && OPS[op].nur) ? null : [{ feld: f.name, op, wert: w }];
    };
    if (P.wo) {
      const w = teil(P.wo);
      if (!w) return null;
      bau.wo = w;
    }
    return bau;
  };

  /* ---------- Stimmt das Ergebnis? ---------- */
  const schluessel = z => JSON.stringify(z.map(w => (typeof w == "string" ? w.toLowerCase() : w)));

  // Alle festen Werte aus den Bedingungen einer Abfrage: [Spalte, Wert, Art]
  const grenzen = P => {
    const G = [];
    const geh = x => {
      if (!x || typeof x != "object") return;
      if (x.k == "vergleich" && x.l.k == "spalte" && x.r.k == "wert") G.push([x.l.name, x.r.w, x.op]);
      if (x.k == "zwischen" && x.x.k == "spalte")
        [x.von, x.bis].forEach(y => y.k == "wert" && G.push([x.x.name, y.w, ">="]));
      if (x.k == "in" && x.L && x.x.k == "spalte")
        x.L.forEach(y => y.k == "wert" && G.push([x.x.name, y.w, "="]));
      if (x.k == "like" && x.x.k == "spalte" && x.m.k == "wert") G.push([x.x.name, x.m.w, "LIKE"]);
      [x.l, x.r, x.x].forEach(geh);
    };
    geh(P.wo);
    return G;
  };
  // Nachbarwerte rund um eine Grenze: bei 4 auch 3 und 5, bei 06:00 auch 05:59 und 06:01
  const nachbarn = (typ, w, op) => {
    if (op == "LIKE") {
      const p = String(w).replace(/[*]/g, "%").replace(/[?]/g, "_");
      const ohne = p.replace(/_/g, "e");
      const kern = ohne.replace(/%/g, "");
      return [
        kern.length > 3 ? kern.slice(0, Math.ceil(kern.length / 3)) + "eis" : "eis",
        ohne.replace(/%/g, ""),
        ohne.replace(/%/g, "en"),
        "Ma" + ohne.replace(/%/g, ""),
        ohne.replace(/%/g, "") + "er",
        ohne.replace(/%/g, "n") + "o",
        p.replace(/_/g, "").replace(/%/g, ""),
      ];
    }
    if (typ == "Datum") {
      const d = D.datum(w);
      const um = n => new Date(Date.parse(d + "T00:00:00Z") + n * 864e5).toISOString().slice(0, 10);
      return d ? [um(-1), d, um(1), um(-400), um(400)] : [];
    }
    if (typ == "Uhrzeit") {
      const u = D.uhrzeit(w);
      if (!u) return [];
      const m = +u.slice(0, 2) * 60 + +u.slice(3);
      return [m - 1, m, m + 1]
        .filter(x => x >= 0 && x < 1440)
        .map(x => `${String(Math.floor(x / 60)).padStart(2, "0")}:${String(x % 60).padStart(2, "0")}`);
    }
    if (istZahl(typ)) {
      const s = typ == "Ganze Zahl" || typ == "AutoWert" ? 1 : 0.01;
      return [+w - s, +w, +w + s].map(x => Math.round(x * 100) / 100);
    }
    if (typ == "Ja/Nein") return [true, false];
    return [String(w), String(w) + "er", "Ober" + String(w).toLowerCase()];
  };
  /* Dieselbe Datenbank mit zusätzlichen und vertauschten Zeilen */
  D.schatten = (bank, sql) => {
    const b = bank.kopie();
    const P = D.plan(sql)[0];
    let saat = 7;
    const zufall = n => (saat = (saat * 1103515245 + 12345) & 0x7fffffff) % n;
    for (const q of P.von || []) {
      const t = q.name && b.t(q.name);
      if (!t || !t.zeilen.length) continue;
      const G = grenzen(P).filter(([n]) => b.feldNr(t, n) >= 0);
      const S = [...new Set(G.map(([n]) => b.feldNr(t, n)))];
      const mehr = [];
      const viel = Math.min(60, t.zeilen.length);
      // Jede Spalte, um die es geht, bekommt für sich gemischte Werte
      for (let i = 0; i < viel; i++) {
        const z = [...t.zeilen[zufall(t.zeilen.length)]];
        S.forEach(s => (z[s] = t.zeilen[zufall(t.zeilen.length)][s]));
        mehr.push(z);
      }
      G.forEach(([n, w, op]) => {
        const s = b.feldNr(t, n);
        nachbarn(t.felder[s].typ, w, op).forEach(v => {
          // Die übrigen Bedingungen sollen mal erfüllt sein und mal nicht
          const gut = t.zeilen.filter((_, i) => i % 3 == 0);
          [gut[zufall(gut.length)], ...t.zeilen.slice(0, 4)].filter(Boolean).forEach(y => {
            const z = [...y];
            G.forEach(([m, x, o]) => {
              const k = b.feldNr(t, m);
              if (k != s && o != "LIKE" && o != "<>" && zufall(3))
                z[k] = D.lies({ ...t.felder[k], name: m }, x);
            });
            z[s] = v;
            mehr.push(z);
          });
        });
      });
      let nr = Math.max(0, ...t.zeilen.map((z, i) => (typeof z[0] == "number" ? z[0] : i)));
      const k = t.felder.findIndex(f => f.typ == "AutoWert");
      mehr.forEach(z => k >= 0 && (z[k] = ++nr));
      t.zeilen.push(...mehr);
    }
    return b;
  };

  // Steht im Ergebnis dasselbe? Gibt "" zurück oder einen Satz, was nicht stimmt
  const vergleich = (S, I, bank, soll, streng) => {
    const namen = L => L.map(s => s.name.toLowerCase());
    const [a, b] = [namen(S.spalten), namen(I.spalten)];
    const fehlt = S.spalten.filter(s => !b.includes(s.name.toLowerCase()));
    const zuviel = I.spalten.filter(s => !a.includes(s.name.toLowerCase()));
    // Berechnete Spalten dürfen heißen, wie sie wollen
    const frei =
      fehlt.length &&
      fehlt.length == zuviel.length &&
      fehlt.every(s => !s.feld) &&
      zuviel.every(s => !s.feld);
    if (!frei && fehlt.length) return `Es fehlt noch die Spalte „${esc(fehlt[0].name)}“.`;
    if (!frei && zuviel.length)
      return zuviel.length == 1
        ? `Die Spalte „${esc(zuviel[0].name)}“ ist zu viel.`
        : `Es sind ${zuviel.length} Spalten zu viel, zum Beispiel „${esc(zuviel[0].name)}“.`;
    if (a.length != b.length) return "Eine Spalte kommt doppelt vor.";
    if (!frei && streng && a.join() != b.join())
      return `Die Spalten stehen in einer anderen Reihenfolge. Gesucht ist: ${S.spalten.map(s => s.name).join(", ")}`;
    // Spalten in die Reihenfolge der Musterlösung bringen
    const platz = frei
      ? S.spalten.map((s, i) =>
          b.includes(a[i]) ? b.indexOf(a[i]) : I.spalten.indexOf(zuviel[fehlt.indexOf(s)]),
        )
      : a.map(n => b.indexOf(n));
    const Z = I.zeilen.map(z => platz.map(p => z[p]));
    const zaehl = L => {
      const M = new Map();
      L.forEach((z, i) => M.set(schluessel(z), [...(M.get(schluessel(z)) || []), i]));
      return M;
    };
    const [MS, MI] = [zaehl(S.zeilen), zaehl(Z)];
    const extra = [...MI].filter(([k, v]) => v.length > (MS.get(k)?.length || 0)).flatMap(([, v]) => v);
    const offen = [...MS].filter(([k, v]) => v.length > (MI.get(k)?.length || 0)).flatMap(([, v]) => v);
    const zeile = (E, i) =>
      E.zeilen[i]
        .slice(0, 3)
        .map((w, j) => D.zeig(E.spalten[j].typ, w) || "leer")
        .join(", ");
    if (extra.length || offen.length) {
      const [s, n] = [S.zeilen.length, I.zeilen.length];
      const kopf =
        s == n
          ? `Die Anzahl stimmt (${n}), aber nicht die Zeilen.`
          : `Du bekommst ${n == 1 ? "eine Zeile" : n + " Zeilen"}, gesucht ${s == 1 ? "ist eine" : "sind " + s}.`;
      const bsp = extra.length
        ? ` Zu viel ist zum Beispiel: ${esc(zeile(I, extra[0]))}`
        : n
          ? ` Es fehlt zum Beispiel: ${esc(zeile(S, offen[0]))}`
          : "";
      return kopf + bsp;
    }
    if (S.sortiert && schluessel(S.zeilen.flat()) != schluessel(Z.flat())) {
      // Gleichstände dürfen anders liegen: Sortiert die Musterlösung diese Reihenfolge noch um?
      if (S.herkunft && I.herkunft && soll) {
        const probe = bank.kopie();
        const t = probe.t(S.tabelle);
        const da = new Set(I.herkunft);
        t.zeilen = [...I.herkunft, ...t.zeilen.map((_, i) => i).filter(i => !da.has(i))].map(
          i => t.zeilen[i],
        );
        const E = D.sql(probe, soll);
        if (E.herkunft.every((h, i) => h == i)) return "";
      }
      return "Die Zeilen stimmen, aber die Reihenfolge noch nicht.";
    }
    return "";
  };
  /* soll und ist sind SQL-Texte. Ergebnis: { ok, satz, zufall } */
  D.gleich = (bank, soll, ist, { streng } = {}) => {
    const S = D.sql(bank.kopie(), soll);
    const I = D.sql(bank.kopie(), ist);
    if (I.art != "auswahl") return { ok: false, satz: "Gesucht ist eine Abfrage, die mit SELECT anfängt." };
    const satz = vergleich(S, I, bank, soll, streng);
    if (satz) return { ok: false, satz };
    try {
      const b = D.schatten(bank, soll);
      const s2 = vergleich(D.sql(b.kopie(), soll), D.sql(b.kopie(), ist), b, soll, streng);
      if (s2)
        return {
          ok: false,
          zufall: true,
          satz: "Mit diesen Daten passt es nur zufällig. Kommt ein neuer Datensatz dazu, stimmt das Ergebnis nicht mehr. Lies noch einmal genau, was gesucht ist.",
        };
    } catch (f) {
      if (!(f instanceof Fehler)) throw f;
    }
    return { ok: true, satz: "" };
  };
  D.vergleicheWerte = vergleiche;
  D.gleicherName = gleichName;
})(typeof module != "undefined" && typeof DATEN == "undefined" ? require("./kern.js") : DATEN);
