/* Prüft die Programme des KI-Labors und alle Zahlen aus Modul 2.7.3 ohne Browser: node tests/ki.js */
const fs = require("fs"),
  vm = require("vm"),
  path = require("path");
const ORT = path.join(__dirname, "..");
const K = vm.createContext({ console, performance, setTimeout });
const hol = f => fs.readFileSync(path.join(ORT, f), "utf8");
const lade = f => vm.runInContext(hol(f), K, { filename: f });
["kern", "hunde", "schach", "garten", "regeln", "baum", "rudel", "neuron", "sprache"].forEach(f =>
  lade(`js/ki/${f}.js`),
);
// Inhalte: nur das Modul 2.7.3
vm.runInContext("const THEMEN = { i273: {} };", K);
["modul-2-7-3.js", "modul-2-7-3-daten.js"].forEach(f => lade("inhalte/informatik/" + f));
const KI = vm.runInContext("KI", K);
const M = vm.runInContext("THEMEN.i273.kapitel", K);

let gut = 0,
  fehler = 0;
const ist = (was, a, b) => {
  const x = JSON.stringify(a),
    y = JSON.stringify(b);
  if (x === y) gut++;
  else {
    fehler++;
    console.log(`FEHLER ${was}\n   ist:  ${x}\n   soll: ${y}`);
  }
};
const ok = (was, x, zusatz = "") => {
  if (x) gut++;
  else {
    fehler++;
    console.log(`FEHLER ${was} ${zusatz}`);
  }
};
const schritt = titel => {
  const s = M.flatMap(k => k.schritte).find(x => x.titel == titel);
  if (!s) throw new Error("Schritt fehlt: " + titel);
  return s;
};
const text = x => JSON.stringify(x);
const prozent = x => Math.round(x * 100);

// ---------- Bauernschach ----------
{
  const S = KI.Schach;
  ist(
    "Zahl der Stellungen",
    [
      [3, 3],
      [4, 3],
      [3, 4],
      [4, 4],
    ].map(([b, h]) => S.alle(b, h)),
    [135, 1128, 987, 20286],
  );
  ist(
    "Wer anfängt, gewinnt (1) oder verliert (-1)",
    [
      [3, 3],
      [4, 3],
      [3, 4],
      [4, 4],
    ].map(([b, h]) => new S(b, h).suche(1)),
    [-1, 1, -1, 1],
  );
  const info = schritt("Die Explosion").info;
  ["135", "1 128", "20 286"].forEach(z => ok("Zahl steht in der Aufgabe: " + z, info.includes(z)));
  ist("20 286 : 135", Math.round(20286 / 135), 150);
  ist("Züge am Anfang", new S().zuege(1).length, 3);
  ist("Schlagen schräg", new S(3, 3, [2, 0, 2, 0, 2, 0, 1, 1, 1]).zuege(1), [
    [6, 3],
    [6, 4],
    [8, 4],
    [8, 5],
  ]);
  ist("gewonnen: letzte Reihe", new S(3, 3, [1, 0, 2, 0, 0, 0, 0, 0, 1]).sieg(1), "ziel");
  ist("gewonnen: alle geschlagen", new S(3, 3, [0, 0, 0, 1, 0, 0, 0, 0, 1]).sieg(1), "alle");
  ist("gewonnen: eingesperrt", new S(3, 3, [0, 2, 0, 0, 1, 0, 0, 0, 0]).sieg(1), "fest");
  // Beste Gewinnchance der Katze gegen den Professor, wenn er so viele Züge weit rechnet (0: bis zum Ende)
  const chance = (b, h, t) => {
    const merk = new Map();
    const katze = s => {
      const key = s.text();
      if (merk.has(key)) return merk.get(key);
      let best = 0;
      for (const z of s.zuege(1)) {
        const n = s.zieh(z);
        if (n.sieg(1)) {
          best = 1;
          break;
        }
        const B = n.bewerte(2, t || Infinity);
        const m = Math.max(...B.map(x => x.wert));
        let G = B.filter(x => x.wert == m);
        const sofort = G.filter(x => n.zieh(x.zug).sieg(2));
        if (sofort.length) G = sofort;
        const p = KI.summe(G.map(g => (n.zieh(g.zug).sieg(2) ? 0 : katze(n.zieh(g.zug))))) / G.length;
        best = Math.max(best, p);
      }
      merk.set(key, best);
      return best;
    };
    return Math.round(katze(new S(b, h)) * 100) / 100;
  };
  ist("3 × 3: bis zum Ende unschlagbar", chance(3, 3, 0), 0);
  ist(
    "3 × 4: mit 1 und 2 Zügen zu schlagen, bis zum Ende nicht",
    [1, 2, 0].map(t => chance(3, 4, t) > 0.5),
    [true, true, false],
  );
  ist("4 × 3: bei gutem Spiel gewinnt die Katze immer", chance(4, 3, 0), 1);
  const weit = schritt("Wie weit muss er schauen?");
  ist("Brett in Stunde 3", weit.daten.groesse, [3, 4]);

  // Lernen mit Leckerli: Siege in den letzten 20 von 200 Partien, Mittel über 40 Läufe
  const quote = (regel, n) => {
    let s = 0;
    for (let saat = 1; saat <= 40; saat++) {
      const N = new KI.Naepfe({ regel, zufall: KI.wuerfel(saat) });
      const W = Array.from({ length: n }, () => N.partieGegen("zufall"));
      s += KI.summe(W.slice(-20).map(Number)) / 20 / 40;
    }
    return s;
  };
  ok("nach 200 Partien gewinnt Kilian fast immer", quote("beides", 200) > 0.9, quote("beides", 200));
  ok("am Anfang noch nicht", quote("beides", 10) < 0.8, quote("beides", 10));
  const Q = ["beides", "strafe", "lob"].map(r => quote(r, 100));
  ok("nur Lob lernt am langsamsten", Q[2] < Q[0] - 0.05 && Q[2] < Q[1] - 0.05, text(Q));
  ist(
    "ein Napf für Stellung und Spiegelbild",
    (() => {
      const N = new KI.Naepfe();
      N.hol(new S(3, 3, [2, 2, 2, 1, 0, 0, 0, 1, 1]));
      N.hol(new S(3, 3, [2, 2, 2, 0, 0, 1, 1, 1, 0]));
      return Object.keys(N.napf).length;
    })(),
    1,
  );
}

// ---------- Stöckchen-Garten ----------
{
  const G = (s, saat, mehr = {}) =>
    new KI.Garten({
      karte: s.daten.karte,
      lohn: { schritt: -0.1, ...s.daten.lohn }, // wie im Programm
      neugier: s.daten.neugier,
      zufall: KI.wuerfel(saat),
      ...mehr,
    });
  const anteil = f => KI.summe(Array.from({ length: 40 }, (_, i) => Number(f(i + 1)))) / 40;
  const erster = schritt("Der erste Ausflug");
  const kurz = G(erster, 1).kuerzester();
  ist("kürzester Weg", kurz, 8);
  ok(
    "nach 20 Ausflügen kennt er ihn fast immer",
    anteil(s => {
      const g = G(erster, s);
      for (let i = 0; i < 20; i++) g.ausflug();
      return g.weg().schritte == kurz;
    }) > 0.85,
  );
  const tor = schritt("Das Tor in der Hecke");
  ist("außen herum", G(tor, 1).kuerzester(), 12);
  const nachTor = neugier =>
    anteil(s => {
      const g = G(tor, s);
      for (let i = 0; i < 60; i++) g.ausflug();
      g.f = g.f.map(x => (x == "T" ? "." : x));
      g.neugier = neugier;
      for (let i = 0; i < 100; i++) g.ausflug();
      return g.weg().schritte == 4;
    });
  ist("ohne Neugier findet er das Tor nie", nachTor(0), 0);
  ok("mit Neugier 30 % fast immer", nachTor(0.3) > 0.85, nachTor(0.3));
  const wurst = schritt("Wurst statt Stöckchen");
  const kreist = lohn =>
    anteil(s => {
      const g = G(wurst, s, { lohn: { schritt: -0.1, ...wurst.daten.lohn, ...lohn } });
      for (let i = 0; i < 100; i++) g.ausflug();
      const w = g.weg();
      return w.ziel == "" && w.wurst > 3;
    });
  ok("mit 3 Punkten je Wurst läuft er im Kreis", kreist({}) > 0.95, kreist({}));
  ist("ohne Punkte für die Wurst nicht mehr", kreist({ W: 0 }), 0);
}

// ---------- Regeln ----------
{
  const alle = (s, R) =>
    s.daten.patienten.map(p => {
      const r = KI.Regeln.schliesse(R || s.daten.regeln, p.fakten);
      return [p.name, r.fakten.filter(f => f.startsWith(s.daten.ziel || "Behandlung: "))];
    });
  ist("In der Sprechstunde", alle(schritt("In der Sprechstunde")), [
    ["Kilian", ["Behandlung: drei Stunden laden"]],
    ["Schraubine", ["Behandlung: trocknen und ölen"]],
    ["Lötlinde", []],
  ]);
  const hand = alle(schritt("Jetzt denkst du"));
  ist(
    "Jetzt denkst du",
    hand.map(([n, B]) => [n, B.length]),
    [
      ["Blechbert", 1],
      ["Kabeline", 2],
      ["Rostfried", 0],
    ],
  );
}

// ---------- Entscheidungsbäume ----------
{
  const B = KI.Baum;
  const W = KI.DATEN.wurst();
  const b = B.wachse(W.zeilen, W);
  ist(
    "Wurstdiebe: 8 von 8, Test 6 von 6",
    [B.pruefe(b, W.zeilen, W).richtig, B.pruefe(b, W.test, W).richtig],
    [8, 6],
  );
  // Die Rätsel „Fehler zählen“: Es gibt genau eine beste Frage
  const T = KI.DATEN.muenchen(300);
  const tr = T.zeilen.slice(0, 200),
    te = T.zeilen.slice(200);
  const Q = Array.from({ length: 11 }, (_, t) => {
    const k = B.wachse(tr, T, { tiefe: t });
    return [prozent(B.pruefe(k, tr, T).quote), prozent(B.pruefe(k, te, T).quote)];
  });
  ist(
    "Güte je Tiefe, Training",
    Q.map(q => q[0]),
    [67, 70, 85, 87, 90, 93, 94, 96, 98, 100, 100],
  );
  ist(
    "Güte je Tiefe, Test",
    Q.map(q => q[1]),
    [55, 69, 83, 90, 82, 80, 77, 71, 72, 68, 67],
  );
  ist("Beste Tiefe in der Aufgabe", schritt("Immer tiefer").ziele[1].antwort[0], "3");
  ist("Tiefe 3 in Stunde 7", schritt("300 Hunde auf einen Streich").ziele[2].antwort[0], String(Q[3][1]));
  ist("Wurzel", B.text(B.wachse(tr, T, { tiefe: 3 }).f, T), "Lange Beine?");
  const menge = [10, 20, 40, 80, 150, 200].map(n =>
    prozent(B.pruefe(B.wachse(T.zeilen.slice(0, n), T, { tiefe: 3 }), te, T).quote),
  );
  ok(
    "Am besten mit 200 Hunden",
    menge.at(-1) == Math.max(...menge) && menge.filter(x => x == menge.at(-1)).length == 1,
    text(menge),
  );
  // Hundestaffel: Anteil der geeigneten Hunde, die genommen werden
  const staffel = (fair, ohne) => {
    const S = KI.DATEN.staffel(fair);
    const L = S.zeilen.slice(0, 300),
      P = S.zeilen.slice(300);
    const erlaubt = S.merkmale.map(m => m.id).filter(x => !ohne.includes(x));
    const k = B.wachse(L, S, { tiefe: 3, erlaubt });
    return ["lang", "kurz"].map(x => {
      const G = P.filter(z => z.geeignet && z.beine == x);
      return prozent(G.filter(z => B.sag(k, z, S) == "genommen").length / G.length);
    });
  };
  ist("alte Listen", staffel(false, []), [100, 0]);
  ok("ohne Beine: immer noch fast keine", staffel(false, ["beine"])[1] < 20, text(staffel(false, ["beine"])));
  ok(
    "ohne Beine und Körbchen: beide über 80 %",
    staffel(false, ["beine", "korb"]).every(x => x >= 80),
    text(staffel(false, ["beine", "korb"])),
  );
  ok(
    "faire Prüfung",
    staffel(true, []).every(x => x >= 95),
    text(staffel(true, [])),
  );
  // Hitzefrei: Fehler aus der Tabelle nachzählen
  const s = schritt("Gibt es hitzefrei?");
  const Z = s.zeilen.slice(0, -1).map(z => z.map(x => x == "ja"));
  const falsch = i =>
    KI.summe(
      [true, false].map(a => {
        const G = Z.filter(z => z[i] == a);
        const ja = G.filter(z => z[3]).length;
        return Math.min(ja, G.length - ja);
      }),
    );
  ist(
    "Gibt es hitzefrei?",
    [falsch(1), falsch(2)],
    s.zeilen
      .at(-1)
      .slice(1, 3)
      .map(x => +x.match(/\d+/)[0]),
  );
}

// ---------- Kennzahlen ----------
{
  const s = schritt("Rechne nach");
  const L = s.zeilen.flat().flatMap(z => [...z.matchAll(/\[\[(\d+)\]\]/g)].map(m => +m[1]));
  const [r, f, still] = [45, 15, 35];
  ist("vier Felder", L, [still, r + still, 50, (r / 50) * 100, r + f, (r / (r + f)) * 100]);
  const K_ = schritt("Kilian am Gepäckband").daten.koffer;
  ok(
    "Gepäckband: jedes der vier Felder kommt vor",
    [
      [1, 1],
      [1, 0],
      [0, 1],
      [0, 0],
    ].every(([a, b]) => K_.some(k => k[0] == a && k[1] == b)),
  );
  ist("99 Prozent und nutzlos: 9 von 59", prozent(9 / (9 + 50)), 15);
}

// ---------- Gruppen finden ----------
{
  const R = KI.Rudel;
  const beste = (satz, k) => {
    const { P } = KI.RUDEL[satz]();
    let m = Infinity;
    for (let i = 1; i <= 200; i++) {
      const z = KI.wuerfel(i);
      m = Math.min(
        m,
        R.summe(
          P,
          R.finde(
            P,
            Array.from({ length: k }, () => [0.8 + z() * 8.4, 0.8 + z() * 8.4]),
          ).N,
        ),
      );
    }
    return m;
  };
  ist(
    "so viele Hunde",
    ["wiese", "salon"].map(s => KI.RUDEL[s]().P.length),
    [34, 46],
  );
  ok("Drei Näpfe: 40 Meter sind zu schaffen", beste("wiese", 3) < 38, beste("wiese", 3));
  const S = [1, 2, 3, 4, 5, 6].map(k => beste("salon", k));
  ok("Hundesalon: Knick bei 4", S[2] - S[3] > 25 && S[3] - S[4] < 10, text(S.map(x => Math.round(x))));
  ist("Mitte von 2, 4 und 9", R.mitten([[2], [4], [9]], [0, 0, 0], [[0]])[0][0], 5);
}

// ---------- Neuronen ----------
{
  const N = KI.Neuron;
  const loesbar = soll => {
    for (let a = -5; a <= 5; a++)
      for (let b = -5; b <= 5; b++)
        for (let s = -9; s <= 9; s++)
          if (N.faelle(2).every((f, i) => N.feuert(f, [a, b], s) == !!soll[i])) return true;
    return false;
  };
  schritt("Wann soll Ron bellen?").daten.aufgaben.forEach(a => ok("lösbar: " + a.name, loesbar(a.soll)));
  ok("Entweder oder schafft ein Neuron allein nie", !loesbar([0, 1, 1, 0]));
  // Rechne wie Ron: klingelt 3, raschelt 2, bekannt -4, Schwelle 2
  const ron = (...an) => [N.summe(an, [3, 2, -4]), N.feuert(an, [3, 2, -4], 2)];
  ist(
    "Rechne wie Ron",
    [ron(0, 1, 0), ron(1, 0, 1), ron(1, 1, 1)],
    [
      [2, true],
      [-1, false],
      [1, false],
    ],
  );
  ist("Meisterprüfung: 2 und -3, Schwelle 1", N.feuert([1, 1], [2, -3], 1), false);
  ist("Spickzettel", [N.feuert([1, 0], [3, -4], 2), N.summe([1, 1], [3, -4])], [true, -1]);
  // Das Netz: so viele Neuronen braucht es
  const schafft = (form, netz, runden) => {
    let g = 0;
    for (let s = 1; s <= 6; s++) {
      const n = new KI.Netz(netz, s);
      const P = KI.punkte(form);
      for (let i = 0; i < runden && n.genau(P) < 0.95; i++) n.lerne(P);
      if (n.genau(P) >= 0.95) g++;
    }
    return g;
  };
  ist("Zaun mit einem Neuron", schafft("gerade", [1], 120), 6);
  ist("Insel: 1 und 2 reichen nicht", [schafft("insel", [1], 300), schafft("insel", [2], 300)], [0, 0]);
  ok("Insel: 3 schaffen es", schafft("insel", [3], 400) >= 3, schafft("insel", [3], 400));
  ok("Ecken mit 4", schafft("ecken", [4], 400) >= 4, schafft("ecken", [4], 400));
}

// ---------- Sprache ----------
{
  const G = new KI.Gepetta(KI.TEXTE.hunde);
  const zu = W => Object.fromEntries(G.naechste(W, 2, 1).liste.map(l => [l.wort, l.p]));
  ok("Wahrscheinlichkeiten ergeben 1", Math.abs(KI.summe(Object.values(zu(["Der", "Hund"]))) - 1) < 1e-9);
  ok(
    "bellt ist so wahrscheinlich wie frisst",
    Math.abs(zu(["Der", "Hund"]).bellt - zu(["Der", "Hund"]).frisst) < 1e-9,
  );
  const satz = () => KI.Gepetta.klebe(G.satz(["Der", "Hund"], 2, 0));
  ist("Kreativität 0: immer derselbe Satz", new Set([satz(), satz(), satz()]).size, 1);
  const anteil = g => {
    const z = KI.wuerfel(1);
    return (
      KI.summe(Array.from({ length: 200 }, () => Number(!G.kennt(G.satz(["Die", "Katze"], g, 1, z))))) / 200
    );
  };
  ok(
    "mehr Gedächtnis, weniger Neues",
    anteil(1) > anteil(2) && anteil(2) > anteil(4),
    text([1, 2, 4].map(anteil)),
  );
  // Faktencheck: Was Gepetta neu zusammensetzt, ist falsch oder steht bei den Zufallstreffern
  const F = new KI.Gepetta(KI.TEXTE.fakten);
  const z = KI.wuerfel(5);
  const neu = new Set();
  for (const a of schritt("Faktencheck").daten.anfaenge)
    for (let g = 1; g <= 4; g++)
      for (let i = 0; i < 1500; i++) {
        const W = F.satz(KI.Gepetta.zerlege(a), g, 3, z);
        if (!F.kennt(W)) neu.add(KI.Gepetta.klebe(W));
      }
  // Diese Paare stimmen wirklich, mehr wahre Kombinationen gibt es nicht
  const wahr = ["Olympiaturm steht in Bayern"];
  const verdacht = [...neu].filter(s => wahr.some(w => s.includes(w)));
  ist("zufällig wahre Sätze sind bekannt", verdacht, ["Der Olympiaturm steht in Bayern."]);
  ok(
    "steht bei den Zufallstreffern",
    verdacht.every(s => KI.ZUFALLSTREFFER.includes(s)),
  );
  // Madame Chat
  const C = schritt("Bonjour, Madame Chat").daten;
  const sag = (f, R = C.regeln) => KI.Chat.antwort(f, R);
  ist("Chat: Name", sag("Ich heiße Kim!").text, "Enchantée, Kim! Was für ein schöner Name.");
  ist("Chat versteht „nicht“ nicht", sag("Ich bin gar nicht traurig.").i, 2);
  ist(
    "Chat: Testfragen am Anfang",
    C.proben.map(p => sag(p.frage).text.includes(p.soll)),
    [true, false, false],
  );
}

// ---------- Der Zeitplan ----------
M.forEach((k, i) => {
  const min = KI.summe(k.schritte.filter(s => !s.zusatz).map(s => s.min || 0));
  ok(`Stunde ${i + 1} dauert 40 bis 46 Minuten`, min >= 40 && min <= 46, min);
  ok(
    `Stunde ${i + 1} hat etwas für Schnelle`,
    k.schritte.some(s => s.zusatz == "Für Schnelle"),
  );
});

console.log(`${gut} gut, ${fehler} Fehler`);
process.exit(fehler ? 1 : 0);
