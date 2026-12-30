/* Wertet eine Abschrift aus: Welche Wörter stimmen nicht mit der Vorlage überein?

   BEWERTEN.pruefe(vorlage, eingabe, {vorn}) liefert
     teile       die Eingabe Stück für Stück: {art, ist, soll, vor, nr}
                 art: "ok", "falsch", "fehlt", "zuviel", "zusammen" (Leerzeichen fehlt), "getrennt"
     fehler      Liste {nr, art, text, soll, ist, zaehlt, grund}
     anzahl      so viele Fehler zählen
     anschlaege  gezählte Anschläge, große Buchstaben und Zeichen mit Umschalttaste doppelt
     ganz        true, wenn der Text bis zum Ende abgeschrieben ist

   Gezählt wird nach den Empfehlungen des ISB zur Texterfassung (Stand April 2025):
   - Ein Wort hat höchstens einen Fehler, das Satzzeichen gehört zum Wort.
   - Dasselbe Wort mit demselben Fehler zählt nur einmal.
   - Fehlende und doppelte Wörter sind je ein Fehler. Fehlt ein ganzer Satz oder eine ganze Zeile, ist es ein Fehler.
   - Fehler bei Leerzeichen und Absätzen zählen je einmal.
   - Bricht der Text ab, zählt das letzte Wort nicht mehr, auch nicht bei den Anschlägen.

   BEWERTEN.note(schluessel, fehler) liefert einen Vorschlag für die Note, die Schlüssel stehen in SCHLUESSEL.
   Beim Schlüssel quotient sind es Fehler je 100 Anschläge.
   BEWERTEN.gerade(text) macht aus „ “ – … wieder " - ..., weil Word diese Zeichen beim Tippen austauscht. */
const BEWERTEN = (() => {
  // Zeichen, die Word beim Tippen selbst austauscht, wieder so schreiben, wie sie auf der Tastatur stehen
  const gerade = t =>
    String(t)
      .replace(/\r\n?/g, "\n")
      .replace(/[„“”»«]/g, '"')
      .replace(/[‚‘’]/g, "'")
      .replace(/[–—]/g, "-")
      .replace(/…/g, "...")
      .replace(/[\u00a0\t]/g, " ");
  // Vorlage so umschreiben, dass man jedes Zeichen tippen kann
  const tippbar = t =>
    gerade(t)
      .replace(/ +/g, " ")
      .replace(/ *\n[ \n]*/g, "\n")
      .trim();

  // Dafür braucht man zwei Tasten: Umschalttaste oder AltGr
  const DOPPELT = /[A-ZÄÖÜ°!"§$%&/()=?*';:_>@€{}[\]\\~|²³]/;
  const anschlaege = t => [...t].reduce((n, c) => n + (DOPPELT.test(c) ? 2 : 1), 0);

  // In Wörter zerlegen, zu jedem Wort merken, was davor steht
  function woerter(t) {
    const W = [];
    let davor = "";
    for (const m of t.matchAll(/(\s*)(\S+)/g)) {
      davor = m[1];
      W.push({ w: m[2], vor: davor, ab: m.index + m[1].length });
    }
    return W;
  }

  // Abstand zweier Wörter: Wie viele Zeichen sind falsch, fehlen, sind zu viel oder vertauscht?
  const merk = new Map();
  function abstand(a, b) {
    if (a == b) return 0;
    const k = a + "\n" + b;
    if (merk.has(k)) return merk.get(k);
    const D = Array.from({ length: a.length + 1 }, (_, i) => [i]);
    for (let j = 1; j <= b.length; j++) D[0][j] = j;
    for (let i = 1; i <= a.length; i++) {
      for (let j = 1; j <= b.length; j++) {
        D[i][j] = Math.min(
          D[i - 1][j] + 1,
          D[i][j - 1] + 1,
          D[i - 1][j - 1] + (a[i - 1] == b[j - 1] ? 0 : 1),
        );
        if (i > 1 && j > 1 && a[i - 1] == b[j - 2] && a[i - 2] == b[j - 1]) {
          D[i][j] = Math.min(D[i][j], D[i - 2][j - 2] + 1);
        }
      }
    }
    merk.set(k, D[a.length][b.length]);
    return D[a.length][b.length];
  }
  const anteil = (a, b) => abstand(a, b) / Math.max(a.length, b.length);
  // Kosten, um Wort a mit Wort b zu vergleichen. Ähnliche Wörter sind billig, fremde teuer.
  const kosten = (a, b) => {
    if (a == b) return 0;
    const x = anteil(a, b);
    return x <= 0.6 ? 0.5 + x / 2 : 1.7;
  };

  // Gehören x und y zusammen zu w? Nur wenn w dem Paar ähnlicher ist als einem der beiden Wörter allein.
  const paar = (x, y, w) =>
    anteil(x + y, w) <= 0.25 && abstand(x + y, w) < Math.min(abstand(x, w), abstand(y, w));

  const LUECKE = 1; // ein Wort fehlt oder ist zu viel
  const LAENGER = 0.45; // jedes weitere Wort am Stück

  /* Vorlage A und Eingabe B aneinanderlegen, so dass möglichst wenig nicht passt.
     Zustände: 0 = Wort zu Wort, 1 = in der Eingabe fehlt etwas, 2 = in der Eingabe ist etwas zu viel */
  function lege(A, B) {
    const n = A.length;
    const m = B.length;
    const K = [0, 1, 2].map(() =>
      Array.from({ length: n + 1 }, () => new Float64Array(m + 1).fill(Infinity)),
    );
    const V = [0, 1, 2].map(() => Array.from({ length: n + 1 }, () => new Array(m + 1)));
    K[0][0][0] = 0;
    const setz = (z, i, j, k, von) => {
      if (k < K[z][i][j] - 1e-9) {
        K[z][i][j] = k;
        V[z][i][j] = von;
      }
    };
    for (let i = 0; i <= n; i++) {
      for (let j = 0; j <= m; j++) {
        for (let z = 0; z < 3; z++) {
          const k = K[z][i][j];
          if (k == Infinity) continue;
          const a = A[i]?.w;
          const b = B[j]?.w;
          if (a != null && b != null) {
            setz(0, i + 1, j + 1, k + kosten(a, b), [z, i, j, "wort"]);
            if (i + 2 <= n && b.length > a.length && paar(a, A[i + 1].w, b)) {
              setz(0, i + 2, j + 1, k + 0.6 + anteil(a + A[i + 1].w, b), [z, i, j, "zusammen"]);
            }
            if (j + 2 <= m && a.length > b.length && paar(b, B[j + 1].w, a)) {
              setz(0, i + 1, j + 2, k + 0.6 + anteil(b + B[j + 1].w, a), [z, i, j, "getrennt"]);
            }
          }
          if (a != null) setz(1, i + 1, j, k + (z == 1 ? LAENGER : LUECKE), [z, i, j, "fehlt"]);
          if (b != null) setz(2, i, j + 1, k + (z == 2 ? LAENGER : LUECKE), [z, i, j, "zuviel"]);
        }
      }
    }
    // Die Vorlage darf hinten übrig bleiben: Dort war einfach die Zeit um.
    let best = [0, n, m];
    let k = Infinity;
    for (let i = 0; i <= n; i++) {
      for (const z of [0, 2]) {
        if (K[z][i][m] < k - 1e-9) {
          k = K[z][i][m];
          best = [z, i, m];
        }
      }
    }
    const weg = [];
    let [z, i, j] = best;
    while (i || j) {
      const v = V[z][i][j];
      weg.unshift({ was: v[3], i: v[1], j: v[2] });
      [z, i, j] = v;
    }
    return { weg, bis: best[1] };
  }

  const zeichen = w => w.replace(/[\wäöüßÄÖÜ]/g, "");
  function grund(a, b) {
    if (a.toLowerCase() == b.toLowerCase()) return "Groß- und Kleinschreibung";
    if (a.replace(/[^\wäöüßÄÖÜ]/g, "") == b.replace(/[^\wäöüßÄÖÜ]/g, "")) {
      return zeichen(a) && !zeichen(b)
        ? "Satzzeichen fehlt"
        : zeichen(a)
          ? "falsches Satzzeichen"
          : "Satzzeichen zu viel";
    }
    if (abstand(a, b) == 1) {
      if (a.length > b.length) return "Buchstabe fehlt";
      if (a.length < b.length) return "Buchstabe zu viel";
      return [...a].sort().join("") == [...b].sort().join("")
        ? "Buchstaben vertauscht"
        : "falscher Buchstabe";
    }
    return anteil(a, b) > 0.6 ? "falsches Wort" : "mehrere Buchstaben falsch";
  }

  function pruefe(vorlage, eingabe, { vorn = false } = {}) {
    const eine = tippbar(vorlage);
    const roh = String(eingabe)
      .replace(/\r\n?/g, "\n")
      .replace(/\u00a0/g, " ")
      .replace(/\s+$/, "");
    // Wer fertig ist, beginnt von vorn: Vorlage so oft wiederholen, wie es die Eingabe braucht
    const mal = vorn ? Math.ceil(roh.length / Math.max(1, eine.length)) + 1 : 1;
    const A = woerter(Array(mal).fill(eine).join("\n"));
    const einmal = woerter(eine).length;
    let B = woerter(roh);
    const alleB = B;
    let L = lege(A, B);
    // Ist der Text zu Ende abgeschrieben? Dann zählt auch das letzte Wort.
    const ganz =
      B.length > 0 &&
      L.bis > 0 &&
      L.bis % einmal == 0 &&
      /wort|zusammen|getrennt/.test(L.weg[L.weg.length - 1].was);
    let rest = "";
    if (!ganz && B.length) {
      rest = B[B.length - 1].w;
      B = B.slice(0, -1);
      L = lege(A, B);
    }
    const ende = ganz ? roh.length : B.length ? B[B.length - 1].ab + B[B.length - 1].w.length : 0;

    const teile = [];
    const fehler = [];
    const schon = new Set();
    const melde = (art, text, soll, ist, g) => {
      // Dasselbe Wort mit demselben Fehler zählt nur einmal
      const k = soll + "\n" + ist;
      const wieder = art == "wort" && schon.has(k);
      if (art == "wort") schon.add(k);
      const f = {
        nr: fehler.length + 1,
        art,
        text,
        soll,
        ist,
        zaehlt: !wieder,
        grund: wieder ? "schon gezählt" : g,
      };
      fehler.push(f);
      return f.nr;
    };
    const satzende = w => /[.!?]["']?$/.test(w);

    let vor = null; // letztes Paar, um den Abstand davor zu prüfen
    const abstandPruefen = (i, j) => {
      const a = A[i].vor;
      const b = B[j].vor;
      if (!j) return b ? melde("abstand", "Leerzeichen oder Enter am Anfang", "", b, "zu viel am Anfang") : 0;
      if (!vor || vor[0] != i - 1 || vor[1] != j - 1) return 0;
      const absatz = a.includes("\n");
      const enter = (b.match(/\n/g) || []).length;
      const leer = (b.match(/ /g) || []).length;
      if (absatz && !enter) return melde("abstand", "Absatz fehlt", "↵", b, "Enter fehlt");
      if (!absatz && enter) return melde("abstand", "Absatz zu viel", " ", b, "Enter zu viel");
      if (absatz && enter > 1) return melde("abstand", "Leere Zeile zu viel", "↵", b, "Enter zu viel");
      if (!absatz && leer > 1) return melde("abstand", "Leerzeichen zu viel", " ", b, "Leerzeichen zu viel");
      return 0;
    };

    for (let x = 0; x < L.weg.length; x++) {
      const { was, i, j } = L.weg[x];
      if (was == "wort") {
        const a = A[i].w;
        const b = B[j].w;
        const luft = abstandPruefen(i, j);
        teile.push({
          art: a == b ? "ok" : "falsch",
          ist: b,
          soll: a,
          vor: B[j].vor,
          luft,
          nr: a == b ? 0 : melde("wort", `${b} statt ${a}`, a, b, grund(a, b)),
        });
        vor = [i, j];
      } else if (was == "zusammen") {
        const soll = A[i].w + " " + A[i + 1].w;
        const b = B[j].w;
        const luft = abstandPruefen(i, j);
        const nr = melde("wort", `${b} statt ${soll}`, soll, b, "Leerzeichen fehlt");
        if (b != A[i].w + A[i + 1].w)
          melde("wort", `${b} statt ${soll}`, soll + "!", b, "dazu ein Tippfehler");
        teile.push({ art: "zusammen", ist: b, soll, vor: B[j].vor, luft, nr });
        vor = [i + 1, j];
      } else if (was == "getrennt") {
        const b = B[j].w + " " + B[j + 1].w;
        const luft = abstandPruefen(i, j);
        const nr = melde("wort", `${b} statt ${A[i].w}`, A[i].w, b, "Leerzeichen zu viel");
        if (B[j].w + B[j + 1].w != A[i].w)
          melde("wort", `${b} statt ${A[i].w}`, A[i].w + "!", b, "dazu ein Tippfehler");
        teile.push({ art: "getrennt", ist: b, soll: A[i].w, vor: B[j].vor, luft, nr });
        vor = [i, j + 1];
      } else if (was == "zuviel") {
        const b = B[j].w;
        const doppelt = b == B[j - 1]?.w || b == B[j + 1]?.w;
        teile.push({
          art: "zuviel",
          ist: b,
          soll: "",
          vor: B[j].vor,
          nr: melde("mehr", `${b} ist zu viel`, "", b, doppelt ? "doppeltes Wort" : "Wort zu viel"),
        });
        vor = null;
      } else {
        // Alle Wörter, die am Stück fehlen
        let y = x;
        while (L.weg[y + 1]?.was == "fehlt") y++;
        const W = A.slice(i, L.weg[y].i + 1).map(w => w.w);
        const text = W.join(" ");
        const satz = satzende(W[W.length - 1]) && (!i || satzende(A[i - 1].w));
        if (satz || W.length > 3) {
          teile.push({
            art: "fehlt",
            ist: "",
            soll: text,
            vor: " ",
            nr: melde("weniger", `${text} fehlt`, text, "", satz ? "Satz fehlt" : "Zeile fehlt"),
          });
        } else {
          W.forEach(w =>
            teile.push({
              art: "fehlt",
              ist: "",
              soll: w,
              vor: " ",
              nr: melde("weniger", `${w} fehlt`, w, "", "Wort fehlt"),
            }),
          );
        }
        vor = null;
        x = y;
      }
    }
    return {
      teile,
      fehler,
      rest,
      anzahl: fehler.filter(f => f.zaehlt).length,
      anschlaege: anschlaege(roh.slice(0, ende)),
      alle: anschlaege(eine),
      woerter: alleB.length,
      ganz,
    };
  }

  /* Vorschläge des ISB: höchstens so viele Fehler für Note 1, 2, 3, 4 und 5 */
  const SCHLUESSEL = {
    anfang: ["Modul 1.1, Anfang bis Mitte (kurzer Text ab etwa fünf Zeilen)", [1, 2, 4, 6, 8]],
    kurz: ["Modul 1.1, Mitte bis Ende, Text bis 600 Anschläge", [1, 2, 3, 4, 5]],
    lang: ["Modul 1.1, Mitte bis Ende, Text ab 600 Anschlägen", [1, 3, 5, 7, 8]],
    zehn: ["Modul 1.3, zehn Minuten, ab 600 Anschläge", [1, 2, 3, 4, 6]],
    quotient: ["Modul 2.1, zehn Minuten, ab 1000 Anschläge, Fehler in Prozent", [0.1, 0.2, 0.3, 0.4, 0.5]],
  };
  const note = (grenzen, fehler) => {
    const i = grenzen.findIndex(g => fehler <= g);
    return i < 0 ? 6 : i + 1;
  };

  return { pruefe, tippbar, gerade, anschlaege, note, SCHLUESSEL };
})();
if (typeof module != "undefined") module.exports = BEWERTEN;
