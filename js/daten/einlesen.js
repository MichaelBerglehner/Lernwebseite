/* Datenwerkstatt, Teil 11: fremde Dateien einlesen. Wird nur von frei.js geladen (Seite datenwerkstatt.html)

   DATEN.textAus(bytes)          Text aus einer Datei: UTF-8, UTF-16 oder die ältere Schreibweise von Excel (Windows-1252)
   DATEN.liesCsv(text, datei)    macht aus CSV-Text eine Tabelle { name, felder, zeilen, hinweis } und errät die Datentypen
   DATEN.reinige(j)              baut aus einer gespeicherten Datenbank Feld für Feld eine saubere neue. Was nicht passt, fällt weg.
                                 So kann eine fremde Datei nichts anrichten */
(() => {
  const D = DATEN;
  const { Fehler, TYPEN } = D;
  const HOECHSTENS = { tabellen: 20, felder: 40, zeilen: 5000 };
  const text = (t, n) => (typeof t == "string" || typeof t == "number" ? String(t).slice(0, n) : "");
  const liste = (x, n) => (Array.isArray(x) ? x.slice(0, n) : []);

  D.textAus = bytes => {
    const b = new Uint8Array(bytes);
    if ((b[0] == 0xff && b[1] == 0xfe) || (b[0] == 0xfe && b[1] == 0xff))
      return new TextDecoder(b[0] == 0xff ? "utf-16le" : "utf-16be").decode(b);
    try {
      return new TextDecoder("utf-8", { fatal: true }).decode(b);
    } catch {
      return new TextDecoder("windows-1252").decode(b);
    }
  };

  /* ---------- CSV ---------- */
  const zerlege = T => {
    let m = T.match(/^sep=(.)\n/i); // Diese Zeile schreibt Excel manchmal vornweg
    const trenn = m
      ? m[1]
      : [";", "\t", ","]
          .map(z => [
            z,
            T.split("\n", 1)[0]
              .replace(/"[^"]*"/g, "")
              .split(z).length,
          ])
          .sort((a, b) => b[1] - a[1])[0][0];
    const Z = [];
    let z = [],
      w = "",
      innen = false;
    for (let i = m ? m[0].length : 0; i < T.length; i++) {
      const c = T[i];
      if (innen) {
        if (c != '"') w += c;
        else if (T[i + 1] == '"') {
          w += c;
          i++;
        } else innen = false;
      } else if (c == '"' && !w.trim()) {
        innen = true;
        w = "";
      } else if (c == trenn || c == "\n") {
        z.push(w.trim());
        w = "";
        if (c == "\n") {
          Z.push(z);
          z = [];
        }
      } else w += c;
    }
    if (w || z.length) Z.push([...z, w.trim()]);
    return Z.filter(y => y.some(x => x));
  };
  // Aus „Preis in €“ wird Preis_in, aus „2. Name“ wird F_2_Name
  const sauber = (t, sonst) => {
    const n = text(t, 60)
      .replace(/[^\wÄÖÜäöüß]+/g, "_")
      .replace(/^_+|_+$/g, "")
      .slice(0, 36);
    return !n ? sonst : /^\d/.test(n) ? "F_" + n : n;
  };
  const einmalig = (n, da) => {
    let m = n;
    for (let i = 2; da.some(x => D.gleichName(x, m)); i++) m = n + i;
    return m;
  };
  const errate = V => {
    const alle = f => V.every(f);
    if (!V.length) return "Text";
    if (alle(w => /^(ja|nein|wahr|falsch|true|false)$/i.test(w))) return "Ja/Nein";
    if (alle(D.datum)) return "Datum";
    if (alle(w => w.includes(":") && D.uhrzeit(w))) return "Uhrzeit";
    // 01067 und 089 sind Nummern zum Abschreiben, keine Zahlen zum Rechnen
    if (!alle(w => D.zahl(w) !== null && Math.abs(D.zahl(w)) < 1e15) || V.some(w => /^-?0\d/.test(w)))
      return "Text";
    if (V.some(w => w.includes("€"))) return "Währung";
    return alle(w => Number.isInteger(D.zahl(w)) && !/,/.test(w)) ? "Ganze Zahl" : "Kommazahl";
  };
  D.liesCsv = (roh, datei = "", da = []) => {
    const Z = zerlege(roh.replace(/^\ufeff/, "").replace(/\r\n?/g, "\n"));
    if (Z.length < 2)
      throw new Fehler(
        "In dieser Datei stehen keine Datensätze. Die erste Zeile sind die Namen der Spalten.",
      );
    const kopf = Z[0].slice(0, HOECHSTENS.felder);
    const R = Z.slice(1, HOECHSTENS.zeilen + 1);
    const namen = [];
    const felder = kopf.map((k, i) => {
      const name = einmalig(sauber(k, "Feld" + (i + 1)), namen);
      namen.push(name);
      const V = R.map(z => z[i]).filter(Boolean);
      const typ = errate(V);
      const f = { name, typ };
      if (typ == "Text")
        f.laenge = Math.min(1000, Math.max(30, Math.ceil(Math.max(0, ...V.map(w => w.length)) / 10) * 10));
      // Eine laufende Nummer ganz vorn wird gleich der Schlüssel
      if (!i && typ == "Ganze Zahl" && /^(nr|nummer|id)$/i.test(name) && new Set(V).size == R.length)
        Object.assign(f, { typ: "AutoWert", schluessel: true });
      return f;
    });
    return {
      name: einmalig(sauber(datei.replace(/\.\w+$/, ""), "TABELLE").toUpperCase(), da),
      felder,
      zeilen: R.map(z =>
        felder.map((f, i) => {
          const w = z[i];
          return !w ? null : f.typ == "Text" ? w.slice(0, f.laenge) : D.lies(f, w);
        }),
      ),
      hinweis:
        Z.length - 1 > HOECHSTENS.zeilen
          ? `Die Datei hat ${Z.length - 1} Datensätze. Übernommen sind die ersten ${HOECHSTENS.zeilen}.`
          : "",
    };
  };

  /* ---------- Gespeicherte Datenbank ---------- */
  const wert = (f, w) => {
    if (w === null || w === undefined || typeof w == "object") return null;
    try {
      const x = D.lies(f, f.typ == "Text" ? String(w).slice(0, f.laenge || 2000) : w);
      return typeof x == "number" && !Number.isFinite(x) ? null : x;
    } catch {
      return null;
    }
  };
  const ARTEN = ["text", "lang", "liste", "knoepfe", "haken", "datum", "zeit", "regler"];
  D.reinige = j => {
    if (!j || !Array.isArray(j.tabellen)) throw new Fehler("In dieser Datei steckt keine Datenbank.");
    const B = new D.Bank({ name: text(j.name, 60) });
    for (const t of liste(j.tabellen, HOECHSTENS.tabellen)) {
      const felder = [],
        orte = [];
      liste(t?.felder, HOECHSTENS.felder).forEach((x, i) => {
        if (typeof x == "string") x = D.Bank.feld(x);
        const f = { name: text(x?.name, 40), typ: Object.hasOwn(TYPEN, x?.typ) ? x.typ : "Text" };
        for (const k of ["schluessel", "pflicht", "eindeutig"]) if (x?.[k] === true) f[k] = true;
        if (f.typ == "Text" && Number.isInteger(x?.laenge) && x.laenge > 0)
          f.laenge = Math.min(1000, x.laenge);
        try {
          B.pruefeFeld({ felder }, f, -1);
        } catch {
          return;
        }
        felder.push(f);
        orte.push(i);
      });
      const zeilen = liste(t?.zeilen, HOECHSTENS.zeilen)
        .filter(Array.isArray)
        .map(z => felder.map((f, i) => wert(f, z[orte[i]])));
      let T;
      try {
        T = B.neueTabelle(text(t?.name, 40), felder, zeilen);
      } catch {
        continue;
      }
      if (Number.isInteger(t.naechste) && t.naechste < 1e9) T.naechste = Math.max(T.naechste, t.naechste);
      const auto = T.felder.findIndex(f => f.typ == "AutoWert");
      if (auto >= 0) T.zeilen.forEach(z => (z[auto] ??= T.naechste++));
      try {
        B.pruefeSchluessel(T, B.schluessel(T));
      } catch {
        T.felder.forEach(f => delete f.schluessel);
      }
    }
    const spalte = (t, n) => t.felder.find(f => D.gleichName(f.name, text(n, 40)))?.name;
    const zahl = (x, von, bis) => (Number.isFinite(x) ? Math.min(bis, Math.max(von, x)) : undefined);
    for (const a of liste(j.abfragen, 100)) {
      const [name, sql] = [text(a?.name, 40).trim(), text(a?.sql, 6000)];
      if (name && sql && !B.abfragen.some(x => D.gleichName(x.name, name))) B.abfragen.push({ name, sql });
    }
    for (const f of liste(j.formulare, 30)) {
      const t = B.t(text(f?.tabelle, 40));
      if (!t) continue;
      B.formulare.push({
        name: text(f.name, 60),
        tabelle: t.name,
        titel: text(f.titel, 100),
        text: text(f.text, 600),
        teile: liste(f.teile, HOECHSTENS.felder).flatMap(p => {
          const feld = spalte(t, p?.feld);
          return feld
            ? [
                {
                  feld,
                  text: text(p.text, 120),
                  art: ARTEN.includes(p.art) ? p.art : "text",
                  werte: liste(p.werte, 100).map(w => text(w, 80)),
                  hilfe: text(p.hilfe, 300),
                  pflicht: p.pflicht === true,
                  von: zahl(p.von, -1e6, 1e6),
                  bis: zahl(p.bis, -1e6, 1e6),
                },
              ]
            : [];
        }),
      });
    }
    for (const b of liste(j.berichte, 30))
      B.berichte.push({
        quelle: text(b?.quelle, 40),
        titel: text(b?.titel, 100),
        spalten: liste(b?.spalten, HOECHSTENS.felder).map(s => text(s, 60)),
        gruppe: text(b?.gruppe, 60),
        ordnung: liste(b?.ordnung, 2).map(o => ({ feld: text(o?.feld, 60), ab: o?.ab === true })),
        zaehl: b?.zaehl === true,
        rechne: ["SUM", "AVG"].includes(b?.rechne) ? b.rechne : "",
        rechnefeld: text(b?.rechnefeld, 60),
        stand: b?.stand === true,
        fuss: text(b?.fuss, 120),
      });
    for (const b of liste(j.briefe, 30))
      B.briefe.push({ quelle: text(b?.quelle, 40), kopf: text(b?.kopf, 200), text: text(b?.text, 8000) });
    return B.json();
  };
})();
