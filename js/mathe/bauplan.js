/* Übersicht eines Lernbereichs in Klasse 8: ein Bild aus lauter Teilen. Zu jeder Kachel gehört eines. Es ist zuerst nur blass
   zu sehen und steht, sobald jede Übung der Kachel mindestens einen Stern hat. Bei den Kacheln mit Selbsttest und Übungszirkel
   müssen auch alle anderen Teile des Abschnitts stehen. Sterne und Kacheln kommen aus reise.js, das Aussehen aus
   css/mathe-bauplan.css.

   BAUPLAN({
     thema, adresse, ort, nr   wie bei REISE
     ordner      hier liegen teil-0.svg (der Hintergrund) und für jede Kachel ein Teil, alle gleich groß
     figuren     [spricht, "licht", "richtig", "plan", "konfetti"]: kleine Bilder aus demselben Ordner. Sie stehen in diesem
                 Lernbereich neben den Sprechblasen, statt der Crew aus Klasse 5
     teile       [[Name, Artikel], ...], "die*" für mehrere: [["Dach", "das"], ["Boxentürme", "die*"]]. "*" geht ohne Artikel
     stapel      so liegen die Teile übereinander, das hinterste zuerst
     masse       Breite zu Höhe der Bilder, sonst "1200 / 470"
     abschnitte  [[Überschrift, Satz, Nummer der ersten Kachel], ...]
     zirkel      { 8: 1, 14: 9 }: Kachel 8 braucht alle Teile ab 1
     name, text  Überschrift und Text unter dem Bild
     bild        worum es geht, für alle, die das Bild nicht sehen
     voll        Satz, wenn alles steht
     schau       Satz auf der letzten Seite einer Stunde
   }) */
const BAUPLAN = (() => {
  // Lampen statt Bojen und andere Farben, solange Klasse 8 offen ist
  const klasse = () => document.body.classList.toggle("klasse8", location.hash.startsWith("#8"));
  klasse();
  addEventListener("hashchange", klasse);

  return o => {
    const T = o.teile.map(([name, art = ""]) => ({
      name,
      art: art.replace("*", ""),
      viele: art.endsWith("*"),
    }));
    const pfad = n => `${o.ordner}${n}.svg`;
    const [wer, licht, richtig, plan, konfetti] = o.figuren.map(pfad);
    MZ.figur.tausch[o.adresse] = {
      [o.figuren[0]]: wer,
      licht,
      richtig,
      plan,
      konfetti,
      alba: richtig,
      "alba-jubelt": konfetti,
      deka: wer,
      "deka-jubelt": konfetti,
      "deka-schreibt": plan,
      "ham-denkt": plan,
      "ham-jubelt": konfetti,
      "ham-ups": wer,
    };

    const mitArtikel = n => `${T[n - 1].art} ${T[n - 1].name}`.trim();
    const fertig = (n, h) => {
      if (!h.da(n) || h.offen(n)) return false;
      if (!o.zirkel[n]) return true;
      for (let i = o.zirkel[n]; i < n; i++) if (!h.da(i) || h.offen(i)) return false;
      return true;
    };

    function oben(zeile, h) {
      const steht = T.map((_, i) => fertig(i + 1, h));
      const gibt = T.filter((_, i) => h.da(i + 1)).length; // an manchen Kacheln wird noch gebaut
      const n = steht.filter(Boolean).length;
      // Die erste Kachel, bei der noch ein Stern fehlt
      const naechste = T.findIndex((_, i) => h.da(i + 1) && h.offen(i + 1)) + 1;
      const offen = naechste && h.offen(naechste);
      const fertige = T.filter((_, i) => steht[i]).map(t => t.name);
      return `<section class="mr mb"><div class="mb-bild"${o.masse ? ` style="--masse:${o.masse}"` : ""} role="img" aria-label="${o.bild}. ${n ? `Fertig: ${fertige.join(", ")}` : "Noch ist nichts aufgebaut."}"><img src="${pfad("teil-0")}" alt="">${o.stapel
        .filter(h.da)
        .map(i => `<img src="${pfad("teil-" + i)}" alt=""${steht[i - 1] ? ' class="da"' : ""}>`)
        .join(
          "",
        )}</div><div class="mr-text"><div><h3>${o.name}</h3><p>${o.text}</p>${zeile}</div><div class="mb-stand"><p><b>${n} von ${gibt}</b> Teilen ${n == 1 ? "steht" : "stehen"}.</p>${offen ? `<p>Als Nächstes: <b>${mitArtikel(naechste)}</b></p><p><a href="${offen.zu}">${offen.titel}</a></p>` : n == gibt ? `<p>${o.voll}</p>` : ""}</div></div></section>`;
    }

    // Letzte Seite einer Stunde: Steht das Teil schon?
    function ende(n, h) {
      if (!h.sterne(n)[1]) return "";
      const offen = h.offen(n);
      const t = T[n - 1];
      return `<p class="mb-neu"><img src="${offen ? plan : konfetti}" alt=""><span>${
        offen
          ? `Für ${mitArtikel(n).replace(/^der /, "den ")} fehlt noch ein Stern bei <a href="${offen.zu}">${offen.titel}</a>.`
          : `<b>${t.name}: ${t.viele ? "stehen" : "steht"}!</b> ${o.schau}`
      }</span></p>`;
    }

    REISE({
      thema: o.thema,
      adresse: o.adresse,
      ort: o.ort,
      nr: o.nr,
      oben,
      ende,
      teile: o.abschnitte,
    });
  };
})();
