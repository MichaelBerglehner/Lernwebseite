/* Prüfungsmodus der Blockwerkstatt, zum Beispiel für einen Leistungsnachweis.

   Startseite, Uhr, Fragen, Speichern und Abgeben macht js/pruefungen/leistungsnachweis.js, dort steht auch, wie eine
   Prüfungsdatei aussieht. Die Aufgaben stecken in einer Datei, die man in der Blockwerkstatt öffnet (Pfeil nach oben),
   oder das Programm und die Aufgaben stecken zusammen in einer HTML-Datei. Dann läuft alles ohne Internet.

   Die Werkstatt sagt im Prüfungsmodus nicht, ob etwas richtig ist: keine Sterne, keine Tipps, keine Haken. Jeder darf
   sein Programm so oft laufen lassen, wie er will, und schaut selbst, was passiert.

   Zu den Fragen kommen zwei Arten von Aufgaben dazu:
     art: "bloecke"   welt, bloecke, karten, varianten, worte, variablen, anfang wie in aufgabe.js, aber keine Lösung
     art: "feld"      welt, karte, programm: Auf welchem Feld endet der Weg?
   Bei Fragen darf neben jeder Gruppe ein Programm stehen: { programm, welt: "raster", worte, fragen: [ … ] }
   Antworten: bloecke { p: { ich: [Skripte] }, v: [Variablen] }, feld [Spalte, Reihe] */
const BLOCKPRUEFUNG = (() => {
  const { B, ausPython, pythonText, zaehle } = SPRACHE;

  // Ein Programm aus einer Datei: nur bekannte Bausteine mit den richtigen Feldern
  const stein = x =>
    !!x &&
    typeof x == "object" &&
    Object.hasOwn(B, x.b) &&
    /^b\d+$/.test(x.id) &&
    Array.isArray(x.w) &&
    x.w.length == B[x.b].felder.length &&
    x.w.every(w => w === null || ["string", "number"].includes(typeof w) || stein(w)) &&
    (B[x.b].innen
      ? Array.isArray(x.k) && x.k.length == B[x.b].innen && x.k.every(k => Array.isArray(k) && k.every(stein))
      : !x.k);
  const programmOk = a =>
    !!a?.p &&
    Object.values(a.p).every(
      S => Array.isArray(S) && S.length && S.every(x => stein(x) && B[x.b].form == "hut"),
    ) &&
    Array.isArray(a.v) &&
    a.v.every(n => typeof n == "string" && SPRACHE.gueltig(n));

  const anzeige = s => ({ liste: BLOCKSTAND.liste, worte: s.worte, variablen: s.variablen || [] });
  const programmBild = (code, welt, o) => {
    const K = ausPython(code, welt, o).flatMap(x => (x.b == "start" ? x.k[0] : [x]));
    return EDITOR.bild(K, o);
  };

  const bloecke = {
    ok: (s, a) => (programmOk(a) ? { p: a.p, v: a.v } : null),
    fertig(s, a) {
      const text = P =>
        Object.values(P)
          .map(K => pythonText(K, BLOCKSTAND.liste))
          .join("|");
      if (!a || !Object.values(a.p).some(zaehle)) return false;
      return !s.anfang || text(a.p) != text({ ich: ausPython(s.anfang, s.welt.art) });
    },
    zeichne(el, s, { ort, antwort, geaendert }) {
      const platz = ort + "/0";
      if (antwort) BLOCKSTAND.prog[platz] = JSON.stringify(antwort);
      else delete BLOCKSTAND.prog[platz];
      el.innerHTML = '<div class="bw"></div>';
      const { titel, ...rest } = s;
      BLOCKWERKSTATT.bau(
        el.firstChild,
        { ...rest, titel, stufen: [{}] },
        { ort, folie: el, pruefung: { geaendert: () => geaendert(JSON.parse(BLOCKSTAND.prog[platz])) } },
      );
    },
  };

  const feld = {
    ok: (s, a) => (Array.isArray(a) && a.length == 2 && a.every(Number.isInteger) ? a : null),
    fertig: (s, a) => !!a,
    zeichne(el, s, { antwort, geaendert, fest }) {
      el.innerHTML = `<div class="bw vorhersage w-raster bp-feld"><div class="bw-links"><div class="bw-text"><p>${s.text}</p></div><div class="bw-tafel"><div class="bw-welt"></div></div></div><div class="bw-rechts"><div class="bp-programm"></div></div></div>`;
      const W = WELTEN.raster({ ...s.welt, ...s }, {}, 0);
      W.ansicht(el.querySelector(".bw-welt"));
      W.sicht.felder(f => !fest && geaendert(f));
      const F = el.querySelector(".bw-felder");
      if (antwort) F.querySelector(`[data-x="${antwort[0]}"][data-y="${antwort[1]}"]`)?.classList.add("an");
      if (fest) F.style.pointerEvents = "none";
      el.querySelector(".bp-programm").append(programmBild(s.programm, "raster", anzeige(s)));
    },
  };

  return LEISTUNGSNACHWEIS.neu({
    art: "Blockprüfung",
    merk: "blockpruefung",
    roh: ["karte", "karten", "programm", "anfang", "bloecke", "worte", "variablen"],
    arten: { bloecke, feld },
    beilagen: {
      programm: [
        "bp-programm",
        (el, g, s) => el.append(programmBild(g.programm, g.welt || "raster", { ...anzeige(s), ...g })),
      ],
    },
    bildVon: n => BLOCKSTAND.bild(n),
    async vorher(x, bilder) {
      await BLOCKSTAND.lade();
      BLOCKSTAND.bilder = bilder;
      KLANG.aus = true; // Im Klassenzimmer soll nichts hupen
    },
  });
})();
