/* Datenwerkstatt, Teil 1: die Datenbank selbst, ohne Oberfläche. Sie läuft auch in den Tests ohne Browser (tests/daten.js).

   Eine Datenbank ist ein einfaches Objekt und lässt sich als Datei speichern:
   { v: 1, name: "Der Fall Gockel",
     tabellen: [{ name: "HINWEISE", naechste: 97,
                  felder: [{ name: "Nr", typ: "AutoWert", schluessel: true }, { name: "Ort", typ: "Text", laenge: 30, pflicht: true }, …],
                  zeilen: [[1, "Marienplatz"], …] }],
     abfragen: [{ name, sql, bau }], formulare: […], berichte: […], briefe: […] }

   Werte: Text als Text, Zahlen als Zahl, Datum als "2026-06-15", Uhrzeit als "05:10", Ja/Nein als true und false, leer als null */
const DATEN = (() => {
  // Die Datentypen mit ihrem Namen in SQL. Reihenfolge wie in der Auswahlliste
  const TYPEN = {
    Text: {
      sql: "VARCHAR",
      bild: "Abc",
      info: "Buchstaben, Ziffern und Zeichen, mit denen man nicht rechnet",
      beispiel: "Marienplatz",
    },
    "Ganze Zahl": {
      sql: "INTEGER",
      bild: "123",
      info: "Zahlen ohne Komma",
      beispiel: "42",
    },
    Kommazahl: {
      sql: "DECIMAL(10,2)",
      bild: "1,5",
      info: "Zahlen mit Komma",
      beispiel: "3,25",
    },
    Währung: {
      sql: "CURRENCY",
      bild: "€",
      info: "Geldbeträge mit zwei Stellen nach dem Komma",
      beispiel: "4,50 €",
    },
    Datum: {
      sql: "DATE",
      bild: "15.6.",
      info: "ein Tag",
      beispiel: "15.06.2026",
    },
    Uhrzeit: {
      sql: "TIME",
      bild: "5:10",
      info: "Stunden und Minuten",
      beispiel: "05:10",
    },
    "Ja/Nein": {
      sql: "BOOLEAN",
      bild: "✓",
      info: "nur zwei Möglichkeiten",
      beispiel: "Ja",
    },
    AutoWert: {
      sql: "AUTOINCREMENT",
      bild: "1 2 3",
      info: "zählt von selbst weiter, ideal als Schlüssel",
      beispiel: "1",
    },
  };
  const ZAHLEN = ["Ganze Zahl", "Kommazahl", "Währung", "AutoWert"];
  const istZahl = t => ZAHLEN.includes(t);

  // Ein Fehler mit einem Satz, den man in der neunten und zehnten Klasse versteht. a und e: Stelle im SQL-Text
  class Fehler extends Error {
    constructor(satz, m = {}) {
      super(satz.replace(/<[^>]+>/g, ""));
      this.satz = satz;
      Object.assign(this, m);
    }
  }

  const esc = t =>
    String(t ?? "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  const klein = t => String(t).toLocaleLowerCase("de-DE");
  const gleichName = (a, b) => klein(a).trim() == klein(b).trim();
  const ordner = new Intl.Collator("de-DE", { sensitivity: "base", numeric: false });
  const zwei = n => String(n).padStart(2, "0");
  const kopie = x => JSON.parse(JSON.stringify(x));

  /* ---------- Eingaben lesen, Werte anzeigen ---------- */
  const datum = t => {
    t = String(t).trim();
    let m = t.match(/^(\d{4})-(\d{1,2})-(\d{1,2})$/);
    let j, mo, ta;
    if (m) [j, mo, ta] = [+m[1], +m[2], +m[3]];
    else if ((m = t.match(/^(\d{1,2})[./-]\s*(\d{1,2})[./-]\s*(\d{4}|\d{2})$/))) {
      [ta, mo, j] = [+m[1], +m[2], +m[3]];
      if (j < 100) j += j < 40 ? 2000 : 1900;
    } else return null;
    const d = new Date(Date.UTC(j, mo - 1, ta));
    return d.getUTCFullYear() == j && d.getUTCMonth() == mo - 1 && d.getUTCDate() == ta
      ? `${j}-${zwei(mo)}-${zwei(ta)}`
      : null;
  };
  const uhrzeit = t => {
    const m = String(t)
      .trim()
      .match(/^(\d{1,2})(?:[:.](\d{2}))?(?::\d{2})?\s*(?:uhr)?$/i);
    if (!m || (!m[2] && !/uhr/i.test(t))) return null;
    const [h, mi] = [+m[1], +(m[2] || 0)];
    return h < 24 && mi < 60 ? `${zwei(h)}:${zwei(mi)}` : null;
  };
  const zahl = t => {
    t = String(t)
      .trim()
      .replace(/\s*€$/, "")
      .replace(/[\s\u202f]/g, "")
      .replace("−", "-");
    if (/^-?\d{1,3}(\.\d{3})+(,\d+)?$/.test(t)) t = t.replace(/\./g, "");
    t = t.replace(",", ".");
    return /^-?(\d+\.?\d*|\.\d+)$/.test(t) ? +t : null;
  };

  /* Macht aus dem getippten Text einen Wert. Passt er nicht zum Datentyp, kommt ein Fehler mit Erklärung */
  const lies = (feld, t) => {
    if (t === null || t === undefined || (typeof t == "string" && !t.trim())) return null;
    const typ = feld.typ;
    const so = esc(String(t).slice(0, 40));
    if (typ == "Text") return String(t).trim();
    if (typ == "Ja/Nein") {
      if (typeof t == "boolean") return t;
      if (/^(ja|j|x|wahr|true|1|✓)$/i.test(String(t).trim())) return true;
      if (/^(nein|n|falsch|false|0)$/i.test(String(t).trim())) return false;
      throw new Fehler(`In „${esc(feld.name)}“ passt nur Ja oder Nein, nicht „${so}“.`);
    }
    if (typ == "Datum") {
      const d = datum(t);
      if (d) return d;
      throw new Fehler(
        /^\d{1,2}\.\d{1,2}\.(\d{2}|\d{4})$/.test(String(t).trim())
          ? `Den ${so} gibt es im Kalender nicht.`
          : `„${so}“ ist kein Datum. Schreib es so: 15.06.2026`,
      );
    }
    if (typ == "Uhrzeit") {
      const u = uhrzeit(t);
      if (u) return u;
      throw new Fehler(`„${so}“ ist keine Uhrzeit. Schreib sie so: 05:10`);
    }
    const z = typeof t == "number" ? t : zahl(t);
    if (z === null)
      throw new Fehler(
        /\d/.test(t)
          ? `„${so}“ ist keine reine Zahl. In „${esc(feld.name)}“ gehören nur Ziffern, ohne Wörter und Einheiten.`
          : `„${so}“ ist keine Zahl.`,
      );
    if ((typ == "Ganze Zahl" || typ == "AutoWert") && !Number.isInteger(z))
      throw new Fehler(`„${esc(feld.name)}“ ist eine ganze Zahl. Für ${so} brauchst du den Typ Kommazahl.`);
    return typ == "Währung" ? Math.round(z * 100) / 100 : z;
  };

  const zeig = (typ, w) => {
    if (w === null || w === undefined) return "";
    if (typ == "Datum" && /^\d{4}-\d\d-\d\d$/.test(w)) return w.split("-").reverse().join(".");
    if (typeof w == "boolean") return w ? "Ja" : "Nein";
    if (typeof w == "number") {
      if (typ == "Währung")
        return w.toLocaleString("de-DE", { minimumFractionDigits: 2, maximumFractionDigits: 2 }) + " €";
      return (Math.round(w * 1e6) / 1e6).toLocaleString("de-DE", {
        useGrouping: false,
        maximumFractionDigits: 6,
      });
    }
    return String(w);
  };

  // Vergleicht zwei Werte zum Sortieren: erst die leeren, dann kleine Zahlen und A bis Z
  const vergleiche = (a, b) => {
    if (a === null || b === null) return (a !== null) - (b !== null);
    if (typeof a == "string" && typeof b == "string") return ordner.compare(a, b);
    return a < b ? -1 : a > b ? 1 : 0;
  };

  // Wie viele Tippfehler liegen zwischen zwei Wörtern? Ein Dreher zählt als einer
  const abstand = (a, b) => {
    a = klein(a);
    b = klein(b);
    const D = Array.from({ length: a.length + 1 }, (_, i) => [i]);
    for (let j = 0; j <= b.length; j++) D[0][j] = j;
    for (let i = 1; i <= a.length; i++)
      for (let j = 1; j <= b.length; j++) {
        D[i][j] = Math.min(D[i - 1][j] + 1, D[i][j - 1] + 1, D[i - 1][j - 1] + (a[i - 1] != b[j - 1]));
        if (i > 1 && j > 1 && a[i - 1] == b[j - 2] && a[i - 2] == b[j - 1])
          D[i][j] = Math.min(D[i][j], D[i - 2][j - 2] + 1);
      }
    return D[a.length][b.length];
  };
  const glatt = t =>
    klein(t)
      .replace(/ä/g, "ae")
      .replace(/ö/g, "oe")
      .replace(/ü/g, "ue")
      .replace(/ß/g, "ss")
      .replace(/[\s_-]/g, "");
  // Das ähnlichste Wort aus einer Liste oder ""
  const aehnlich = (wort, liste) => {
    let best = "",
      wert = 99;
    for (const l of liste) {
      const d =
        glatt(l) == glatt(wort)
          ? 0
          : glatt(l).startsWith(glatt(wort)) && glatt(wort).length > 2
            ? 1
            : abstand(glatt(l), glatt(wort));
      if (d < wert) [best, wert] = [l, d];
    }
    return wert <= Math.max(1, Math.floor(wort.length / 3)) ? best : "";
  };

  const NAME = /^[A-Za-zÄÖÜäöüß][\wÄÖÜäöüß]*$/;
  const pruefeName = (n, was) => {
    n = String(n || "").trim();
    if (!n) throw new Fehler(`${was} braucht einen Namen.`);
    if (!NAME.test(n))
      throw new Fehler(
        /\s/.test(n)
          ? `Im Namen „${esc(n)}“ stört das Leerzeichen. Nimm einen Unterstrich: ${esc(n.trim().replace(/\s+/g, "_"))}`
          : `„${esc(n)}“ geht als Name nicht. Erlaubt sind Buchstaben, Ziffern und der Unterstrich, vorn steht ein Buchstabe.`,
      );
    if (n.length > 40) throw new Fehler("Der Name ist zu lang.");
    return n;
  };

  class Bank {
    constructor(j = {}) {
      j = kopie(j);
      this.name = j.name || "";
      this.tabellen = (j.tabellen || []).map(t => this.fertig(t));
      this.abfragen = j.abfragen || [];
      this.formulare = j.formulare || [];
      this.berichte = j.berichte || [];
      this.briefe = j.briefe || [];
      this.fassung = 0;
    }
    // felder dürfen kurz geschrieben sein: "Ort Text 30 pflicht" oder "Nr AutoWert schluessel"
    fertig(t) {
      const felder = t.felder.map(f => (typeof f == "string" ? Bank.feld(f) : { ...f }));
      const auto = felder.findIndex(f => f.typ == "AutoWert");
      const zeilen = (t.zeilen || []).map(z => felder.map((_, i) => z[i] ?? null));
      const naechste = t.naechste || (auto < 0 ? 1 : Math.max(0, ...zeilen.map(z => z[auto] || 0)) + 1);
      return { ...t, felder, zeilen, naechste };
    }
    static feld(t) {
      const [name, ...R] = t.split(/\s+/);
      let typ = R.shift();
      if (typ == "Ganze") typ += " " + R.shift();
      const f = { name, typ };
      for (const r of R) {
        if (/^\d+$/.test(r)) f.laenge = +r;
        else f[r] = true;
      }
      return f;
    }
    json() {
      return kopie({
        v: 1,
        name: this.name,
        tabellen: this.tabellen,
        abfragen: this.abfragen,
        formulare: this.formulare,
        berichte: this.berichte,
        briefe: this.briefe,
      });
    }
    kopie() {
      return new Bank(this.json());
    }
    setze(j) {
      const neu = new Bank(j);
      Object.assign(this, neu, { fassung: this.fassung + 1 });
      return this;
    }

    /* ---------- Tabellen und Felder ---------- */
    t(name) {
      return typeof name == "string" ? this.tabellen.find(t => gleichName(t.name, name)) : name;
    }
    feldNr(t, name) {
      return this.t(t).felder.findIndex(f => gleichName(f.name, name));
    }
    schluessel(t) {
      return this.t(t).felder.flatMap((f, i) => (f.schluessel ? [i] : []));
    }
    neueTabelle(name, felder = [], zeilen = []) {
      name = pruefeName(name, "Die Tabelle");
      if (this.t(name)) throw new Fehler(`Eine Tabelle ${esc(name)} gibt es schon.`);
      const t = this.fertig({ name, felder, zeilen });
      t.felder.forEach((f, i) => this.pruefeFeld(t, f, i));
      this.tabellen.push(t);
      return t;
    }
    weg(name) {
      const t = this.t(name);
      if (!t) throw new Fehler(`Die Tabelle ${esc(name)} gibt es nicht.`);
      this.tabellen = this.tabellen.filter(x => x != t);
    }
    umbenennen(t, name) {
      t = this.t(t);
      name = pruefeName(name, "Die Tabelle");
      const schon = this.t(name);
      if (schon && schon != t) throw new Fehler(`Eine Tabelle ${esc(name)} gibt es schon.`);
      t.name = name;
    }
    pruefeFeld(t, f, i) {
      f.name = pruefeName(f.name, "Das Feld");
      if (!TYPEN[f.typ]) throw new Fehler(`Den Datentyp „${esc(f.typ)}“ gibt es nicht.`);
      if (t.felder.some((x, j) => j != i && gleichName(x.name, f.name)))
        throw new Fehler(`Das Feld „${esc(f.name)}“ gibt es schon.`);
      if (f.typ == "AutoWert" && t.felder.some((x, j) => j != i && x.typ == "AutoWert"))
        throw new Fehler("Eine Tabelle hat höchstens einen AutoWert.");
    }
    neuesFeld(t, f, ort) {
      t = this.t(t);
      f = typeof f == "string" ? Bank.feld(f) : { ...f };
      this.pruefeFeld(t, f, -1);
      const i = ort ?? t.felder.length;
      t.felder.splice(i, 0, f);
      let n = t.naechste;
      t.zeilen.forEach(z => z.splice(i, 0, f.typ == "AutoWert" ? n++ : (f.standard ?? null)));
      if (f.typ == "AutoWert") t.naechste = n;
      return i;
    }
    feldWeg(t, i) {
      t = this.t(t);
      t.felder.splice(i, 1);
      t.zeilen.forEach(z => z.splice(i, 1));
    }
    feldVerschieben(t, i, nach) {
      t = this.t(t);
      if (nach < 0 || nach >= t.felder.length) return;
      const tausch = L => L.splice(nach, 0, L.splice(i, 1)[0]);
      tausch(t.felder);
      t.zeilen.forEach(tausch);
    }
    /* Ändert ein Feld. Beim Wechsel des Datentyps werden die Werte umgerechnet. Passt einer nicht, bleibt alles, wie es war,
       außer mit erzwingen: Dann werden die unpassenden Werte leer */
    feldAendern(t, i, neu, erzwingen) {
      t = this.t(t);
      const alt = t.felder[i];
      const f = { ...alt, ...neu };
      this.pruefeFeld(t, f, i);
      let werte = t.zeilen.map(z => z[i]);
      const schlecht = [];
      if (f.typ != alt.typ) {
        if (f.typ == "AutoWert") {
          if (!istZahl(alt.typ) || werte.some(w => !Number.isInteger(w))) werte = werte.map((_, j) => j + 1);
        } else
          werte = werte.map(w => {
            try {
              return lies(f, w === null ? null : f.typ == "Text" ? zeig(alt.typ, w) : zeigRoh(alt.typ, w));
            } catch {
              schlecht.push(zeig(alt.typ, w));
              return null;
            }
          });
      }
      if (f.laenge && f.typ == "Text")
        werte.forEach((w, j) => {
          if (w && w.length > f.laenge) {
            schlecht.push(w);
            werte[j] = null;
          }
        });
      if (schlecht.length && !erzwingen)
        throw new Fehler(
          `${schlecht.length == 1 ? "Ein Wert passt" : schlecht.length + " Werte passen"} nicht zu ${f.typ != alt.typ ? "„" + f.typ + "“" : "dieser Länge"}, zum Beispiel „${esc(schlecht[0])}“.`,
          { schlecht },
        );
      if (f.schluessel && !alt.schluessel)
        this.pruefeSchluessel(t, [...this.schluessel(t), i].sort(), werte, i);
      if (f.pflicht && !alt.pflicht && werte.some(w => w === null))
        throw new Fehler(
          `„${esc(f.name)}“ ist noch nicht überall ausgefüllt und kann deshalb kein Pflichtfeld sein.`,
        );
      t.zeilen.forEach((z, j) => (z[i] = werte[j]));
      t.felder[i] = f;
      if (f.typ == "AutoWert") t.naechste = Math.max(0, ...werte) + 1;
    }
    // Sind die Spalten S zusammen eindeutig und ausgefüllt?
    pruefeSchluessel(t, S, werte, i) {
      const da = new Set();
      for (const [j, z] of t.zeilen.entries()) {
        const W = S.map(s => (s == i && werte ? werte[j] : z[s]));
        const namen = S.map(s => t.felder[s].name).join(" und ");
        if (W.some(w => w === null))
          throw new Fehler(`„${esc(namen)}“ taugt nicht als Schlüssel: In Zeile ${j + 1} steht nichts.`);
        const k = JSON.stringify(W.map(w => (typeof w == "string" ? klein(w) : w)));
        if (da.has(k))
          throw new Fehler(
            `„${esc(namen)}“ taugt nicht als Schlüssel: „${esc(W.map((w, x) => zeig(t.felder[S[x]].typ, w)).join(", "))}“ kommt mehrmals vor.`,
          );
        da.add(k);
      }
    }

    /* ---------- Datensätze ---------- */
    // Prüft eine ganze Zeile. nr: Nummer der Zeile, die sie ersetzt, sonst -1
    pruefeZeile(t, z, nr = -1) {
      t.felder.forEach((f, i) => {
        const w = z[i];
        if (w === null) {
          if (f.schluessel)
            throw new Fehler(`„${esc(f.name)}“ ist der Schlüssel und darf nicht leer sein.`, { feld: i });
          if (f.pflicht)
            throw new Fehler(`„${esc(f.name)}“ ist ein Pflichtfeld und darf nicht leer sein.`, { feld: i });
          return;
        }
        if (f.typ == "Text" && f.laenge && w.length > f.laenge)
          throw new Fehler(
            `„${esc(w)}“ ist zu lang. In „${esc(f.name)}“ passen ${f.laenge} Zeichen, das sind ${w.length}.`,
            { feld: i },
          );
        if (f.eindeutig && t.zeilen.some((y, j) => j != nr && y[i] !== null && vergleiche(y[i], w) == 0))
          throw new Fehler(`„${esc(zeig(f.typ, w))}“ gibt es in „${esc(f.name)}“ schon.`, { feld: i });
      });
      const S = this.schluessel(t);
      if (S.length) {
        const gleich = t.zeilen.findIndex((y, j) => j != nr && S.every(s => vergleiche(y[s], z[s]) == 0));
        if (gleich >= 0)
          throw new Fehler(
            `Den Schlüssel ${esc(S.map(s => zeig(t.felder[s].typ, z[s])).join(", "))} gibt es schon. Jeder Schlüssel darf nur einmal vorkommen.`,
            { feld: S[0] },
          );
      }
    }
    // werte: Liste in der Reihenfolge der Felder oder { Feldname: Wert }. Texte werden wie Eingaben gelesen
    einfuegen(t, werte) {
      t = this.t(t);
      const L = Array.isArray(werte)
        ? werte
        : t.felder.map(f => werte[Object.keys(werte).find(k => gleichName(k, f.name))]);
      const z = t.felder.map((f, i) => {
        const w = lies(f, L[i] ?? null);
        if (w !== null) return w;
        return f.typ == "AutoWert" ? t.naechste : L[i] === undefined ? (f.standard ?? null) : null;
      });
      this.pruefeZeile(t, z);
      t.zeilen.push(z);
      const a = t.felder.findIndex(f => f.typ == "AutoWert");
      if (a >= 0) t.naechste = Math.max(t.naechste, z[a] + 1);
      return t.zeilen.length - 1;
    }
    aendern(t, nr, i, text) {
      t = this.t(t);
      if (t.felder[i].typ == "AutoWert")
        throw new Fehler(`„${esc(t.felder[i].name)}“ ist ein AutoWert. Den vergibt die Datenbank selbst.`);
      const z = [...t.zeilen[nr]];
      z[i] = lies(t.felder[i], text);
      this.pruefeZeile(t, z, nr);
      t.zeilen[nr] = z;
    }
    loeschen(t, nr) {
      this.t(t).zeilen.splice(nr, 1);
    }
  }
  // Wert so aufschreiben, dass ihn lies() in jedem anderen Typ wieder versteht
  const zeigRoh = (typ, w) => (typ == "Datum" ? zeig(typ, w) : typeof w == "number" ? String(w) : w);

  return {
    TYPEN,
    istZahl,
    Fehler,
    Bank,
    esc,
    klein,
    gleichName,
    lies,
    zeig,
    datum,
    uhrzeit,
    zahl,
    vergleiche,
    abstand,
    aehnlich,
    pruefeName,
    kopie,
  };
})();
if (typeof module != "undefined") module.exports = DATEN;
