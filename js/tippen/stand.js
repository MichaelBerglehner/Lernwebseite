/* Spielstand für den Tippberg (Modul 1.1): Sterne, bestes Tempo und der Code zum Weitermachen.

   Jede der 14 Etappen hat fünf Level mit je drei Sternen. Dazu kommen Zusatz-Level (x1, x2, …), die eigene
   Bonussterne geben. Der Code enthält die Sterne jeder Etappe, das Tempo vom Starttest und das beste Tempo.
   Gespeichert wird nur, wenn man es anklickt (merken).

   TIPPSTAND.level("3-2")            {sterne, tempo, genau, blitz} oder undefined
   TIPPSTAND.setze("3-2", {...})     trägt ein Ergebnis ein, das bessere bleibt
   TIPPSTAND.etappe(3)               Sterne der Etappe (0 bis 15)
   TIPPSTAND.code() und lies(code)   Spielstand als 16 Zeichen
   TIPPSTAND.ab("Text")              ab welcher Etappe man diesen Text schreiben kann
   Nach jeder Änderung kommt das Ereignis "tippstand". */
const TIPPSTAND = (() => {
  const ETAPPEN = 14;
  const LEVEL = 5;
  const WORT = "ZEHNFINGERHELD";
  // 32 Zeichen, ohne I, O, 0 und 1, weil man sie leicht verwechselt
  const ZEICHEN = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
  const ORT = "tippberg";
  // Was Frieda nach und nach für die Tour bekommt
  const SACHEN = [
    [10, "tuch", "Halstuch"],
    [30, "muetze", "Bergmütze"],
    [55, "rucksack", "Rucksack"],
    [85, "seil", "Kletterseil"],
    [120, "brille", "Schneebrille"],
    [160, "lampe", "Stirnlampe"],
    [200, "medaille", "Goldmedaille"],
  ];

  // Neue Tasten in jeder Etappe. In Etappe 7 kommt die Umschalttaste dazu, ab 13 sind alle Buchstaben bekannt.
  const TASTEN = ["fjdk ", "slaö", "ei", "ru", "c,.", "gh", "⇧", "tn", "vmbz", "wo", "qpäü", "yx-:ß", "", ""];

  // Ab welcher Etappe lässt sich ein Text ganz schreiben? 0 heißt: Er enthält Zeichen, die in 1.1 nicht vorkommen.
  function ab(text) {
    let n = 1;
    for (const c of new Set(text.replace(/\n/g, ""))) {
      const klein = c.toLowerCase();
      const i = TASTEN.findIndex(t => t.includes(c) || t.includes(klein));
      if (i < 0) return 0;
      n = Math.max(n, i + 1, c != klein ? 7 : 1);
    }
    return n;
  }

  let S = leer();
  let merkt = false;

  function leer() {
    return { level: {}, code: Array(ETAPPEN).fill(0), start: 0, best: 0, tasten: {} };
  }

  const melde = () => {
    if (merkt) schreib();
    dispatchEvent(new Event("tippstand"));
  };

  // Auf diesem Computer merken (nur nach einem Klick)
  function schreib() {
    try {
      localStorage.setItem(ORT, JSON.stringify(S));
      return true;
    } catch (e) {
      return false;
    }
  }

  function hole(d) {
    const N = leer();
    if (!d || typeof d != "object") return false;
    const zahl = (x, max) => Math.min(max, Math.max(0, Math.round(+x) || 0));
    Object.entries(d.level || {}).forEach(([k, v]) => {
      if (/^\d{1,2}-x?\d$/.test(k) && v) {
        N.level[k] = {
          sterne: zahl(v.sterne, 3),
          tempo: zahl(v.tempo, 999),
          genau: zahl(v.genau, 100),
          blitz: !!v.blitz,
        };
      }
    });
    if (Array.isArray(d.code)) N.code = N.code.map((_, i) => zahl(d.code[i], LEVEL * 3));
    Object.entries(d.tasten || {}).forEach(([k, v]) => {
      if ([...k].length == 1) N.tasten[k] = zahl(v, 99);
    });
    N.start = zahl(d.start, 999);
    N.best = zahl(d.best, 999);
    S = N;
    return true;
  }

  try {
    const t = localStorage.getItem(ORT);
    if (t && hole(JSON.parse(t))) merkt = true;
  } catch (e) {
    merkt = false;
  }

  function merken(ja) {
    if (ja) {
      merkt = schreib();
      return merkt;
    }
    merkt = false;
    try {
      localStorage.removeItem(ORT);
    } catch (e) {
      return false;
    }
    return true;
  }

  const level = k => S.level[k];

  function setze(k, e) {
    const a = S.level[k];
    S.level[k] = {
      sterne: Math.max(a?.sterne || 0, e.sterne),
      tempo: Math.max(a?.tempo || 0, e.tempo),
      genau: Math.max(a?.genau || 0, e.genau),
      blitz: a?.blitz || !!e.blitz,
    };
    if (e.genau >= 90 && !e.spiel) S.best = Math.max(S.best, e.tempo);
    melde();
  }

  // Sterne einer Etappe: aus dem Code oder aus den Leveln, was mehr ist
  const etappe = n => {
    let sum = 0;
    for (let i = 1; i <= LEVEL; i++) sum += S.level[n + "-" + i]?.sterne || 0;
    return Math.max(sum, S.code[n - 1]);
  };

  const ALLE = Array.from({ length: ETAPPEN }, (_, i) => i + 1);
  const gesamt = () => ALLE.reduce((n, i) => n + etappe(i), 0);
  const bonus = () => Object.entries(S.level).reduce((n, [k, v]) => n + (k.includes("-x") ? v.sterne : 0), 0);
  // Eine Etappe ist geschafft, wenn jedes Level mindestens einen Stern hat (im Code: ab 5 Sternen)
  const geschafft = n => {
    for (let i = 1; i <= LEVEL; i++) if (!S.level[n + "-" + i]?.sterne) return S.code[n - 1] >= LEVEL;
    return true;
  };
  const buchstaben = () => ALLE.map(n => (geschafft(n) ? WORT[n - 1] : ""));
  const sachen = () => SACHEN.filter(s => gesamt() >= s[0]).map(s => s[1]);
  const weit = () => ALLE.reduce((n, i) => (etappe(i) ? i : n), 0);

  /* Code: 14 Etappen mit je 4 Bit, Tempo beim Start und bestes Tempo mit je 7 Bit (in Viererschritten),
     10 Bit Prüfsumme. Das sind 80 Bit, also 16 Zeichen mit je 5 Bit. */
  function pruef(B) {
    let p = 341;
    for (let i = 0; i < B.length; i += 5) p = (p * 33 + parseInt(B.slice(i, i + 5), 2) + i) % 1021;
    return p.toString(2).padStart(10, "0");
  }
  const bit = (n, l) =>
    Math.min(2 ** l - 1, n)
      .toString(2)
      .padStart(l, "0");

  function code() {
    let B =
      ALLE.map(n => bit(etappe(n), 4)).join("") +
      bit(Math.round(S.start / 4), 7) +
      bit(Math.round(S.best / 4), 7);
    // Vermischen, damit ähnliche Spielstände nicht ähnlich aussehen
    const p = pruef(B);
    B = [...B].map((b, i) => +b ^ +p[i % 10] ^ (i % 3 ? 1 : 0)).join("") + p;
    return B.match(/.{5}/g)
      .map(x => ZEICHEN[parseInt(x, 2)])
      .join("")
      .match(/.{4}/g)
      .join("-");
  }

  function lies(t) {
    const Z = [
      ...String(t)
        .toUpperCase()
        .replace(/[^A-Z0-9]/g, ""),
    ];
    if (Z.length != 16 || Z.some(z => !ZEICHEN.includes(z))) return false;
    const B = Z.map(z => bit(ZEICHEN.indexOf(z), 5)).join("");
    const p = B.slice(70);
    const D = [...B.slice(0, 70)].map((b, i) => +b ^ +p[i % 10] ^ (i % 3 ? 1 : 0)).join("");
    if (pruef(D) != p) return false;
    const zahl = (a, l) => parseInt(D.slice(a, a + l), 2);
    const neu = ALLE.map((_, i) => zahl(i * 4, 4));
    if (neu.some(n => n > LEVEL * 3)) return false;
    // Was in dieser Stunde schon geschafft wurde, bleibt erhalten
    S.code = S.code.map((a, i) => Math.max(a, neu[i]));
    S.start = S.start || zahl(56, 7) * 4;
    S.best = Math.max(S.best, zahl(63, 7) * 4);
    melde();
    return true;
  }

  return {
    ETAPPEN,
    LEVEL,
    WORT,
    SACHEN,
    TASTEN,
    ab,
    level,
    setze,
    etappe,
    gesamt,
    bonus,
    geschafft,
    buchstaben,
    sachen,
    weit,
    code,
    lies,
    merken,
    merkt: () => merkt,
    daten: () => JSON.stringify(S),
    laden(t) {
      try {
        if (!hole(JSON.parse(t))) return false;
      } catch (e) {
        return false;
      }
      melde();
      return true;
    },
    neu() {
      S = leer();
      melde();
    },
    start(t) {
      if (t) {
        S.start = t;
        melde();
      }
      return S.start;
    },
    best: () => S.best,
    // Fehlgriffe je Taste, für das Extratraining mit den eigenen schwierigen Tasten
    fehler(tasten) {
      if (tasten) {
        Object.entries(tasten).forEach(
          ([k, n]) => (S.tasten[k] = Math.min(99, Math.max(0, (S.tasten[k] || 0) + n))),
        );
      }
      return S.tasten;
    },
  };
})();
