/* Schritte mit PowerPoint und der Folien-Check.

   In den Inhalten steht zum Beispiel:
   { art: "powerpoint", titel: "Der Marienplatz", min: 12,
     dateien: [["Keine Datei? Nimm diese", "powerpoint/muenchen-1.pptx"]],
     bild: "bilder/muenchen/ziel-2.jpg", alt: "Folie mit drei Stichpunkten",
     infotext: ["<b>Marienplatz:</b> …"],
     auftraege: [
       { t: "Füge eine neue Folie ein.", tipp: "{Start > Neue Folie}", p: { folien: 2 } },
     ] }
   infotext   Text zum Nachlesen, er öffnet sich mit dem Knopf „Info-Text lesen“
   t      Auftrag. {Start > Neue Folie} wird als Klickweg gezeigt, das geht in allen Texten von Modul 1.7.
   tipp   Hilfe zum Auftrag, sie erscheint beim Klick auf das Fragezeichen
   p      was der Folien-Check prüft, siehe REGELN. Ohne p hakt man den Auftrag selbst ab.

   Der Folien-Check liest die gespeicherte .pptx-Datei im Browser (pptx.js). Sie wird nicht hochgeladen.
   Liste, Tipps und das Feld für die Datei baut js/lernen/dateicheck.js, wie bei Word in Modul 1.3.
   Eine Folie gibt man mit einem Wort aus ihrem Titel an, zum Beispiel "Marienplatz". */
{
  const glatt = t =>
    t
      .toLowerCase()
      .replace(/ä/g, "ae")
      .replace(/ö/g, "oe")
      .replace(/ü/g, "ue")
      .replace(/ß/g, "ss")
      .replace(/[^a-z0-9]+/g, " ")
      .trim();
  const zeig = f =>
    `Folie ${f.nr}${f.titel ? ` „${f.titel.length > 26 ? f.titel.slice(0, 24) + "…" : f.titel}“` : ""}`;
  // Folie über ein Wort im Titel finden. Mehrere Wörter mit | bedeuten: eines davon reicht.
  const suche = (d, wort) => d.folien.find(f => wort.split("|").some(w => glatt(f.titel).includes(glatt(w))));
  const fehlt = wort => `Ich finde keine Folie mit „${wort.split("|")[0]}“ im Titel.`;
  const inhalt = f => f.texte.filter(t => t.art != "titel" && t.art != "untertitel");
  const punkte = f => inhalt(f).flatMap(t => t.absaetze);
  const istQuelle = f => /quelle|nachweis/.test(glatt(f.titel));
  const zahl = (n, eins, viele) => `${n} ${n == 1 ? eins : viele}`;
  // für Regeln, die auf jeder Folie stimmen müssen: erste Folie melden, bei der es nicht passt
  const jede = (d, gut, sag) => {
    const f = d.folien.find(f => !gut(f));
    return f ? sag(f) : true;
  };
  const auf = (d, wort, pruef) => {
    const f = suche(d, wort);
    return f ? pruef(f) : fehlt(wort);
  };
  const KOMMA = n => String(Math.round(n * 10) / 10).replace(".", ",");

  /* Jede Regel bekommt die gelesene Datei d und die Angaben aus p. Sie gibt true zurück oder sagt, was fehlt. */
  const REGELN = {
    // folien: 4          mindestens vier Folien
    folien: (d, n) =>
      d.folien.length >= n ||
      `Du hast ${zahl(d.folien.length, "Folie", "Folien")}. Es sollen mindestens ${n} sein.`,

    // titelfolie: "München"   erste Folie mit diesem Wort im Titel. "" = irgendein Titel
    titelfolie: (d, w) => {
      const f = d.folien[0];
      if (!f?.titel) return "Auf der ersten Folie fehlt der Titel.";
      return !w || glatt(f.titel).includes(glatt(w)) || `Im Titel der ersten Folie soll „${w}“ vorkommen.`;
    },

    // untertitel: true   auf der ersten Folie steht noch ein zweiter Text
    untertitel: d =>
      d.folien[0]?.texte.length > 1 || "Unter dem Titel fehlt noch der Untertitel mit dem Namen.",

    // design: true       ein anderes Design als das weiße Standard-Design
    design: d =>
      !/^(office|larissa|standarddesign|default)/i.test(d.design || "office") ||
      "Das ist noch das weiße Standard-Design. Such dir bei {Entwurf} ein anderes aus.",

    // folie: "Marienplatz"    eine Folie mit diesem Wort im Titel
    folie: (d, w) => !!suche(d, w) || fehlt(w),

    // punkte: ["Marienplatz", 3, 5, 7]   drei bis fünf Stichpunkte mit höchstens sieben Wörtern
    punkte: (d, [w, von, bis, worte]) =>
      auf(d, w, f => {
        const P = punkte(f);
        if (P.length < von)
          return `${zeig(f)}: Ich zähle ${zahl(P.length, "Stichpunkt", "Stichpunkte")}, es sollen mindestens ${von} sein. Jeder Stichpunkt braucht eine eigene Zeile.`;
        if (P.length > bis) return `${zeig(f)}: ${P.length} Stichpunkte sind zu viele. Streiche auf ${bis}.`;
        const l = P.find(p => p.worte > worte);
        return (
          !l ||
          `${zeig(f)}: „${l.text.split(" ").slice(0, 4).join(" ")} …“ hat ${l.worte} Wörter. Kürze auf höchstens ${worte}.`
        );
      }),

    // reihe: ["Marienplatz", "Tierpark"]   in dieser Reihenfolge
    reihe: (d, W) => {
      const F = W.map(w => suche(d, w));
      const i = F.findIndex(f => !f);
      if (i >= 0) return fehlt(W[i]);
      return (
        F.every((f, j) => !j || f.nr > F[j - 1].nr) ||
        `Die Reihenfolge stimmt noch nicht: ${W.map(w => w.split("|")[0]).join(", dann ")}.`
      );
    },

    // bild: ["Oktoberfest", 1]   mindestens ein Bild
    bild: (d, [w, n]) =>
      auf(
        d,
        w,
        f =>
          f.bilder.length >= n ||
          `${zeig(f)}: ${n == 1 ? "Hier fehlt noch das Bild." : `Hier sind ${f.bilder.length} von ${n} Bildern.`}`,
      ),

    // bilder: 3          mindestens drei Bilder in der ganzen Datei, Titelfolie zählt mit
    bilder: (d, n) => {
      const s = d.folien.reduce((k, f) => k + f.bilder.length, 0);
      return s >= n || `Ich finde ${zahl(s, "Bild", "Bilder")}. Es sollen mindestens ${n} sein.`;
    },

    // bilderMax: 2       höchstens zwei Bilder auf einer Folie. Kleine Bilder mit einem Link zählen nicht.
    bilderMax: (d, n) =>
      jede(
        d,
        f => f.bilder.length <= n || f.links.some(l => l.zoom || l.zu > 0),
        f => `${zeig(f)}: ${f.bilder.length} Bilder sind zu viele. Behalte die besten ${n}.`,
      ),

    // unverzerrt: true   kein Bild gestaucht oder gedehnt
    unverzerrt: d =>
      jede(
        d,
        f => f.bilder.every(b => b.verzerrt > 0.94 && b.verzerrt < 1.06),
        f =>
          `${zeig(f)}: Ein Bild ist ${f.bilder.find(b => b.verzerrt <= 0.94 || b.verzerrt >= 1.06).verzerrt > 1 ? "in die Breite gezogen" : "zusammengedrückt"}. Lösche es, füge es neu ein und zieh nur an einer Ecke.`,
      ),

    // alt: 2             mindestens zwei Bilder haben einen selbst geschriebenen Alternativtext
    alt: (d, n) => {
      const A = d.folien
        .flatMap(f => f.bilder)
        .filter(
          b =>
            b.alt &&
            !/automatisch generiert|automatically generated|KI-generiert|\.(png|jpe?g|gif)$/i.test(b.alt),
        );
      return (
        A.length >= n ||
        `${zahl(A.length, "Bild hat", "Bilder haben")} einen eigenen Alternativtext, es sollen ${n} sein.`
      );
    },

    // textfelder: ["Oktoberfest", 2]   mindestens zwei Textfelder (oder Formen mit Text)
    textfelder: (d, [w, n]) =>
      auf(d, w, f => {
        const k = f.texte.filter(t => t.art == "textfeld").length;
        return (
          k >= n ||
          `${zeig(f)}: Ich finde ${zahl(k, "Textfeld", "Textfelder")} mit Text. Es sollen ${n} sein.`
        );
      }),

    // pfeile: ["Oktoberfest", 2]
    pfeile: (d, [w, n]) =>
      auf(d, w, f => {
        const k = f.formen.filter(x => /arrow|callout|linie/i.test(x)).length;
        return k >= n || `${zeig(f)}: Ich finde ${zahl(k, "Pfeil", "Pfeile")}. Es sollen ${n} sein.`;
      }),

    // schrift: 18        kein Text kleiner als 18 Punkt (Quellen dürfen kleiner sein)
    schrift: (d, n) =>
      jede(
        d,
        f => istQuelle(f) || f.texte.every(t => t.groesse >= n - 0.3),
        f =>
          `${zeig(f)}: Hier ist Text nur ${KOMMA(Math.min(...f.texte.map(t => t.groesse)))} Punkt groß. Nimm mindestens ${n}.`,
      ),

    // schriften: 2       höchstens zwei Schriftarten in der ganzen Datei
    schriften: (d, n) => {
      const S = [...new Set(d.folien.flatMap(f => f.texte.flatMap(t => t.schriften)))].filter(Boolean);
      return (
        S.length <= n ||
        `Ich finde ${S.length} Schriftarten: ${S.slice(0, 5).join(", ")}. Nimm höchstens ${n}.`
      );
    },

    // worte: 35          höchstens 35 Wörter auf einer Folie, der Titel zählt nicht
    worte: (d, n) =>
      jede(
        d,
        f => istQuelle(f) || f.worte <= n,
        f =>
          `${zeig(f)}: ${f.worte} Wörter sind zu viele. Schreib Stichpunkte mit zusammen höchstens ${n} Wörtern.`,
      ),

    // kontrast: 3        Schrift hebt sich vom Hintergrund ab
    kontrast: (d, n) =>
      jede(
        d,
        f => f.texte.every(t => t.kontrast >= n),
        f =>
          `${zeig(f)}: „${f.texte.find(t => t.kontrast < n).text.slice(0, 22)}…“ hebt sich zu wenig vom Hintergrund ab. Nimm eine andere Schriftfarbe.`,
      ),

    // uebergang: true    jede Folie hat einen Übergang, höchstens zwei verschiedene Arten, kein Ton
    uebergang: d => {
      const ohne = d.folien.filter(f => !f.uebergang?.art);
      if (ohne.length)
        return ohne.length == d.folien.length
          ? "Ich finde noch keinen Übergang."
          : `${zeig(ohne[0])}: Hier fehlt der Übergang. Mit {Übergänge > Auf alle anwenden} bekommen ihn alle Folien.`;
      return REGELN.ruhig(d);
    },

    // ruhig: true        höchstens zwei verschiedene Übergänge, kein Ton
    ruhig: d => {
      const A = new Set(d.folien.map(f => f.uebergang?.art).filter(Boolean));
      if (A.size > 2)
        return `Du verwendest ${A.size} verschiedene Übergänge. Nimm für alle Folien denselben.`;
      const f = d.folien.find(f => f.uebergang?.ton);
      return (
        !f || `${zeig(f)}: Der Übergang macht ein Geräusch. Stell bei {Übergänge > Sound} „Ohne Sound“ ein.`
      );
    },

    // animation: ["Hellabrunn", 4]    mindestens vier Animationen auf dieser Folie
    animation: (d, [w, n]) =>
      auf(
        d,
        w,
        f =>
          f.animationen.length >= n ||
          `${zeig(f)}: Ich zähle ${zahl(f.animationen.length, "Animation", "Animationen")}, es sollen ${n} sein.`,
      ),

    // automatik: ["Hellabrunn", 3]    mindestens drei Animationen starten von allein
    automatik: (d, [w, n]) =>
      auf(d, w, f => {
        const k = f.animationen.filter(a => a.start != "klick").length;
        return (
          k >= n ||
          `${zeig(f)}: ${k ? `Erst ${zahl(k, "Animation startet", "Animationen starten")} von allein.` : "Die Animationen warten noch auf einen Klick."} Stell bei {Animationen > Start} „Nach Vorheriger“ ein.`
        );
      }),

    // spruenge: ["Wohin", 3]          mindestens drei Links oder Folienzooms zu anderen Folien
    spruenge: (d, [w, n]) =>
      auf(d, w, f => {
        const k = new Set(f.links.filter(l => l.zu > 0 && l.zu != f.nr).map(l => l.zu)).size;
        return (
          k >= n ||
          `${zeig(f)}: Von hier führen ${zahl(k, "Weg", "Wege")} zu anderen Folien, es sollen ${n} sein.`
        );
      }),

    // zurueck: "Wohin"                von jeder Folie, zu der man springt, kommt man wieder zurück
    zurueck: (d, w) =>
      auf(d, w, k => {
        const Z = k.links.filter(l => l.zu > 0 && l.zu != k.nr);
        if (!Z.length) return `${zeig(k)}: Hier gibt es noch keine Links.`;
        const f = Z.map(l => (l.zurueck ? null : d.folien.find(f => f.nr == l.zu))).find(
          f => f && !f.links.some(l => l.zu == k.nr),
        );
        return !f || `${zeig(f)}: Von hier kommt man nicht zurück zu Folie ${k.nr}.`;
      }),

    // webadresse: true                irgendwo ein Link ins Internet
    webadresse: d =>
      d.folien.some(f => f.links.some(l => /^https?:/.test(l.zu))) ||
      "Ich finde noch keinen Link ins Internet.",

    // quellen: 2         Folie mit „Quellen“ im Titel und mindestens zwei Angaben
    quellen: (d, n) =>
      auf(
        d,
        "Quelle|Nachweis",
        f =>
          punkte(f).length >= n ||
          `${zeig(f)}: Ich zähle ${zahl(punkte(f).length, "Angabe", "Angaben")}, es sollen mindestens ${n} sein.`,
      ),

    // quelleGenau: true  auf der Quellen-Folie stehen eine Adresse, ein Datum und eine Lizenz
    quelleGenau: d =>
      auf(d, "Quelle|Nachweis", f => {
        const t = punkte(f)
          .map(p => p.text)
          .join(" ");
        const F = [
          [/www\.|https?:|\.(de|org|com|eu|net|info)\b/i, "eine Internetadresse"],
          [/\d{1,2}\.\s?(\d{1,2}\.|[A-Z][a-zä]+)\s?(20)?\d\d/, "das Datum, an dem du auf der Seite warst"],
          [
            /\bCC\b|gemeinfrei|public domain|lizenz|pixabay|pexels|unsplash|selbst|eigenes/i,
            "die Lizenz der Bilder",
          ],
        ].filter(([r]) => !r.test(t));
        return !F.length || `${zeig(f)}: Es fehlt noch ${F.map(x => x[1]).join(" und ")}.`;
      }),

    // gliederung: 3      eine Übersicht mit mindestens drei Punkten
    gliederung: (d, n) => {
      const f = d.folien
        .slice(1, 3)
        .find(f => /gliederung|inhalt|darum|uebersicht|themen|ablauf|programm/.test(glatt(f.titel)));
      if (!f) return "Folie 2 soll die Gliederung sein, zum Beispiel mit dem Titel „Darum geht es“.";
      return (
        punkte(f).length >= n ||
        `${zeig(f)}: Ich zähle ${zahl(punkte(f).length, "Punkt", "Punkte")}, es sollen mindestens ${n} sein.`
      );
    },

    // titelUeberall: true   jede Folie hat einen Titel
    titelUeberall: d =>
      jede(
        d,
        f => f.titel,
        f => `Folie ${f.nr} hat keinen Titel.`,
      ),

    // notizen: 3         auf mindestens drei Folien stehen Notizen
    notizen: (d, n) => {
      const k = d.folien.filter(f => f.notizen.split(" ").length >= 3).length;
      return k >= n || `Auf ${zahl(k, "Folie", "Folien")} stehen Notizen, es sollen mindestens ${n} sein.`;
    },
  };

  if (THEMEN.i17?.kapitel) THEMEN.i17.kapitel = THEMEN.i17.kapitel.map(DATEICHECK.ueberall);

  DATEICHECK.art("powerpoint", {
    name: "Arbeite in PowerPoint",
    check: "Folien-Check",
    programm: "PowerPoint",
    endung: "pptx",
    mime: "application/vnd.openxmlformats-officedocument.presentationml.presentation",
    alt: /\.(pptm|ppt|odp|ppsx)$/i,
    altText: "Speichere die Datei zuerst als PowerPoint-Präsentation (.pptx): {Datei > Speichern unter}",
    unter: "So kann deine Folie aussehen.",
    lies: PPTX.lies,
    regeln: REGELN,
  });

  // Werkzeug, das als Aufgabe zählt: { art: "spiel", name: "reihe", daten: {...} }
  STUNDE.neu("spiel", {
    name: "Probier aus",
    pruefbar: true,
    folie: "werkzeug",
    tipps: s => WERKZEUGE[s.name].tipps?.(s.daten) || [],
    html: s => `<div class="wz ${WERKZEUGE[s.name].klasse || "w17"}"></div>`,
    aktiv: (el, s, h, gut) => WERKZEUGE[s.name].bau(el.querySelector(".wz"), s.daten, gut),
  });

  // Für die Tests
  window.FOLIENCHECK = { REGELN, pruefe: (d, A) => DATEICHECK.pruefe(d, A, REGELN) };
}
