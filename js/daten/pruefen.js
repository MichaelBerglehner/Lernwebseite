/* Datenwerkstatt, Teil 10: Ist ein Auftrag erledigt?

   Jedes Ziel hat einen Satz t, dazu höchstens einen Tipp und genau eine dieser Angaben:
     abfrage: "SELECT …"            Die ausgeführte Abfrage liefert dasselbe wie diese Musterlösung, auch mit veränderten Daten
       streng: true                 auch die Reihenfolge der Spalten muss stimmen
       benutzt: [/LIKE/i, "…"]      dieses Wort muss vorkommen, sonst erscheint der Satz dahinter
     frage: ["*richtig", "falsch"]  Knöpfe zum Antworten
     antwort: "Tal" oder ["Tal", "im Tal"]     Feld zum Eintippen. falsch: "…" ist der Satz bei einer falschen Antwort
     tabelle: { name: "SPUREN", felder: ["Nr AutoWert schluessel", "Fund Text 40 pflicht"] }      diese Felder müssen da sein
     gibt: "SELECT …"               liefert mindestens eine Zeile, mit mindestens: 3 oder genau: 0 auch eine andere Anzahl
     formular: { tabelle, felder: { Ort: "liste", Zeit: "" }, pflicht: ["Ort"], werte: { Ort: 3 }, titel: true }
     bericht: { quelle, spalten: […], ohne: […], gruppe, sort, ab, dann, zaehl, rechne, rechnefeld, titel: true, fuss: true }
                                    sort und dann: erst nach diesem Feld sortiert, dann nach jenem
     brief: { quelle, felder: ["Vorname"], regel: "Fluegel", lang: 80 }
     ausgabe: "xlsx"                so eine Datei wurde heruntergeladen
     wahr: (W, D) => …              eigene Prüfung: true oder ein Satz, was noch fehlt
     bleibt: true                   Ist es einmal geschafft, bleibt der Haken

   DATEN.stand(W, ziel, nr) gibt true zurück oder einen Satz, woran es noch liegt (oder false, wenn es dazu nichts zu sagen gibt) */
(() => {
  const D = DATEN;
  const { esc, gleichName } = D;
  const hat = (L, n) => (L || []).some(x => gleichName(x, n));

  const tabelle = (W, soll) => {
    const t = W.bank.t(soll.name);
    if (!t) {
      const nah = D.aehnlich(
        soll.name,
        W.bank.tabellen.map(x => x.name),
      );
      return nah
        ? `Deine Tabelle heißt ${esc(nah)}. Gesucht ist ${soll.name}.`
        : `Die Tabelle ${soll.name} gibt es noch nicht.`;
    }
    for (const k of soll.felder || []) {
      const f = typeof k == "string" ? D.Bank.feld(k) : k;
      const g = t.felder.find(x => gleichName(x.name, f.name));
      if (!g) {
        const nah = D.aehnlich(
          f.name,
          t.felder.map(x => x.name),
        );
        return nah && !soll.felder.some(x => gleichName(typeof x == "string" ? x.split(" ")[0] : x.name, nah))
          ? `„${esc(nah)}“ soll „${f.name}“ heißen.`
          : `Es fehlt noch das Feld „${f.name}“.`;
      }
      if (![].concat(f.typ).includes(g.typ)) return `„${f.name}“ hat noch nicht den passenden Datentyp.`;
      if (f.schluessel && !g.schluessel)
        return t.felder.some(x => x.schluessel)
          ? "Der Schlüssel sitzt am falschen Feld."
          : "Es fehlt noch der Primärschlüssel.";
      if (!f.schluessel && g.schluessel) return `„${f.name}“ taugt nicht als Primärschlüssel.`;
      if (f.pflicht && !g.pflicht && !g.schluessel) return `„${f.name}“ soll ein Pflichtfeld sein.`;
      if (f.laenge && g.laenge != f.laenge) return `Bei „${f.name}“ soll die Länge ${f.laenge} sein.`;
    }
    for (const n of soll.ohne || []) if (W.bank.feldNr(t, n) >= 0) return `Das Feld „${n}“ soll weg.`;
    return true;
  };

  const formular = (W, soll) => {
    const F = W.bank.formulare.find(f => gleichName(f.tabelle, soll.tabelle));
    if (!F) return `Es gibt noch kein Formular für ${soll.tabelle}.`;
    const teil = n => F.teile.find(t => gleichName(t.feld, n));
    for (const [n, art] of Object.entries(soll.felder || {})) {
      const t = teil(n);
      if (!t) return `Im Formular fehlt noch „${n}“.`;
      if (art && ![].concat(art).includes(t.art)) return `Bei „${n}“ passt ein anderes Steuerelement besser.`;
    }
    for (const n of soll.pflicht || [])
      if (!teil(n)?.pflicht && !W.bank.t(F.tabelle).felder[W.bank.feldNr(F.tabelle, n)]?.pflicht)
        return `„${n}“ soll ein Pflichtfeld sein.`;
    for (const [n, zahl] of Object.entries(soll.werte || {}))
      if ((teil(n)?.werte || []).length < zahl) return `Bei „${n}“ fehlen noch Möglichkeiten zum Auswählen.`;
    for (const n of soll.hilfe || []) if (!teil(n)?.hilfe) return `Bei „${n}“ fehlt noch die Hilfe.`;
    for (const n of soll.beschriftet || [])
      if (!teil(n)?.text) return `Bei „${n}“ fehlt noch eine eigene Beschriftung.`;
    if (soll.titel && !F.titel?.trim()) return "Dem Formular fehlt noch die Überschrift.";
    return true;
  };

  const bericht = (W, soll) => {
    if (!W.bank.berichte.length) return "Es gibt noch keinen Bericht.";
    let satz;
    for (const B of W.bank.berichte) {
      satz =
        soll.quelle && !gleichName(B.quelle, soll.quelle)
          ? "Der Bericht holt seine Daten noch nicht aus der richtigen Quelle."
          : (soll.spalten || []).some(n => !hat(B.spalten, n) && !gleichName(B.gruppe, n))
            ? `Im Bericht fehlt noch die Spalte „${soll.spalten.find(n => !hat(B.spalten, n) && !gleichName(B.gruppe, n))}“.`
            : (soll.ohne || []).some(n => hat(B.spalten, n))
              ? `Die Spalte „${soll.ohne.find(n => hat(B.spalten, n))}“ gehört nicht hinein.`
              : soll.gruppe && !gleichName(B.gruppe || "", soll.gruppe)
                ? "Der Bericht ist noch nicht richtig gruppiert."
                : soll.sort &&
                    !(
                      B.ordnung?.[0] &&
                      gleichName(B.ordnung[0].feld, soll.sort) &&
                      !!B.ordnung[0].ab == !!soll.ab
                    )
                  ? "Die Sortierung stimmt noch nicht."
                  : soll.dann &&
                      !(B.ordnung[1] && gleichName(B.ordnung[1].feld, soll.dann) && !B.ordnung[1].ab)
                    ? `Bei gleichem Wert in „${soll.sort}“ soll „${soll.dann}“ entscheiden.`
                    : soll.zaehl && !B.zaehl
                      ? "Es fehlt noch die Anzahl der Datensätze."
                      : soll.rechne &&
                          !(B.rechne == soll.rechne && gleichName(B.rechnefeld || "", soll.rechnefeld))
                        ? "Die Rechnung am Ende stimmt noch nicht."
                        : soll.titel && !B.titel?.trim()
                          ? "Dem Bericht fehlt noch die Überschrift."
                          : soll.fuss && !B.fuss?.trim()
                            ? "Die Fußzeile ist noch leer."
                            : "";
      if (!satz) return true;
    }
    return satz;
  };

  const brief = (W, soll) => {
    const B = W.bank.briefe[W.st.brief?.nr || 0];
    if (!B) return false;
    if (soll.quelle && !gleichName(B.quelle, soll.quelle))
      return "Die Empfänger kommen noch nicht aus der richtigen Quelle.";
    let E;
    try {
      E = D.quelle(W.bank, B.quelle);
    } catch {
      return false;
    }
    const T = D.briefTeile(B.text, E.spalten);
    const falsch = T.find(t => t.falsch);
    const felder = T.filter(t => t.feld !== undefined).map(t => E.spalten[t.feld].name);
    const fehlt = (soll.felder || []).find(n => !hat(felder, n));
    if (fehlt) return `Im Brief fehlt noch das Feld «${fehlt}».`;
    if (
      soll.regel &&
      !T.some(
        t => t.regel && gleichName(E.spalten[t.regel.i].name, soll.regel) && t.regel.dann && t.regel.sonst,
      )
    )
      return "Es fehlt noch die Wenn-Dann-Regel mit einem Satz für „sonst“.";
    if (falsch) return falsch.falsch;
    const lang = T.filter(t => typeof t == "string")
      .join("")
      .replace(/\s+/g, " ")
      .trim().length;
    if (soll.lang && lang < soll.lang) return "Der Brief darf noch ein bisschen länger sein.";
    return true;
  };

  D.stand = (W, z, i) => {
    if (z.frage || z.antwort) return !!W.antworten[i];
    if (z.abfrage) {
      const l = W.st.abfrage?.lief;
      if (!l || l.art != "auswahl") return false;
      let r;
      try {
        r = D.gleich(W.bank, z.abfrage, l.text, { streng: z.streng });
      } catch (f) {
        if (!(f instanceof D.Fehler)) throw f;
        return false;
      }
      if (r.ok && z.benutzt && !z.benutzt[0].test(l.text)) return z.benutzt[1];
      return r.ok || r.satz;
    }
    if (z.tabelle) return tabelle(W, z.tabelle);
    if (z.formular) return formular(W, z.formular);
    if (z.bericht) return bericht(W, z.bericht);
    if (z.brief) return brief(W, z.brief);
    if (z.ausgabe) return !!W.antworten["aus-" + z.ausgabe];
    if (z.gibt) {
      let n;
      try {
        n = D.sql(W.bank.kopie(), z.gibt).zeilen.length;
      } catch (f) {
        if (!(f instanceof D.Fehler)) throw f;
        return false;
      }
      return z.genau !== undefined ? n == z.genau : n >= (z.mindestens || 1);
    }
    if (z.wahr) return z.wahr(W, D);
    throw new Error("Ziel ohne Prüfung: " + z.t);
  };
  D.erledigt = (W, z, i) => D.stand(W, z, i) === true;

  // Nach jeder ausgeführten Abfrage: Hat kein Auftrag einen neuen Haken bekommen, steht am ersten offenen, woran es liegt
  D.nachAbfrage = W => {
    const Z = W.s.ziele || [];
    Z.forEach((_, i) => W.woran(i, ""));
    if (W.neu || W.fertig) return;
    const i = W.offen.find(i => Z[i].abfrage);
    if (i === undefined) return;
    const satz = D.stand(W, Z[i], i);
    if (typeof satz == "string") W.woran(i, satz);
  };
})();
