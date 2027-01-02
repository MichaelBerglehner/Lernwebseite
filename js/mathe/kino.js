/* Video mit Fragen: Sie stehen schon vorher da, damit klar ist, worauf es ankommt. Solange das Video läuft, bekommt es
   den ganzen Platz, danach holt ein Knopf die Fragen zurück.

   Schritt in den Inhalten:
     { art: "kino", film: ["2.5 Runden", "VcIl43Z6ByE", "2:52"], von: 0, bis: 130, fragen: [[Frage, ["*richtig", "falsch"]], ...] }
     film    Titel, Nummer bei YouTube, Länge
     von, bis   Sekunden, wenn nur ein Stück gezeigt wird. Ohne Angabe läuft das ganze Video.
     fragen  Auswahlfragen wie in fragen.js, vor der richtigen Antwort steht ein Stern. Ohne Fragen stehen dort drei Tipps
             zum Ansehen, das passt für Videos zum Nachschauen mit zusatz: "Noch einmal erklärt"

   YouTube wird wie in den anderen Stunden erst geladen, wenn jemand auf „Video abspielen“ klickt. */
{
  const KANAL = "Lernen - Leicht gemacht";
  const uhr = s => Math.floor(s / 60) + ":" + String(s % 60).padStart(2, "0");

  function laenge(s) {
    if (!s.von && !s.bis) return `${s.film[2]} Minuten`;
    const [m, k] = s.film[2].split(":");
    const ende = s.bis || +m * 60 + +k;
    return `${s.von ? "ab" : "bis"} Minute ${uhr(s.von || ende)}`;
  }

  function spiele(el, s, gut) {
    const bild = el.querySelector(".film-bild");
    const kino = el.querySelector(".ma-kino");
    const knopf = el.querySelector(".ma-zufragen");
    const gross = ja => {
      kino.classList.toggle("laeuft", ja);
      knopf.textContent = ja ? (s.fragen ? "Zu den Fragen" : "Video klein zeigen") : "Video groß zeigen";
      dispatchEvent(new Event("resize")); // folien.js passt die Größe neu an
    };
    knopf.onclick = () => gross(!kino.classList.contains("laeuft"));
    const adresse = () =>
      `https://www.youtube-nocookie.com/embed/${s.film[1]}?autoplay=1&rel=0&playsinline=1&hl=de${s.von ? "&start=" + s.von : ""}${s.bis ? "&end=" + s.bis : ""}`;
    const tafel = () => {
      knopf.hidden = true;
      gross(false);
      bild.innerHTML = `<div class="film-tafel"><button type="button" class="film-los"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 4l13 8-13 8z"/></svg>Video abspielen</button><p>${s.film[0]}, ${laenge(s)}, von ${KANAL}</p><small>Das Video kommt von YouTube. Erst wenn du es startest, bekommt YouTube (Google) Daten von dir, zum Beispiel deine IP-Adresse. <a href="datenschutz.html#videos" target="_blank">Mehr dazu</a></small></div>`;
      bild.querySelector(".film-los").onclick = () => {
        knopf.hidden = false;
        gross(true);
        if (!s.fragen) gut();
        bild.innerHTML = `<iframe src="${adresse()}" title="${s.film[0]}" allow="autoplay; encrypted-media; fullscreen; picture-in-picture" allowfullscreen referrerpolicy="strict-origin-when-cross-origin"></iframe>`;
      };
    };
    tafel();
    // Beim Weiterblättern hört das Video auf
    addEventListener("folie", () => {
      if (el.isConnected && el.closest(".folie").hidden && bild.querySelector("iframe")) tafel();
    });
  }

  function fragen(el, s, gut) {
    const offen = new Set(s.fragen.map((_, i) => i));
    el.querySelectorAll(".ma-kinofrage").forEach((f, i) => {
      const echo = f.querySelector(".antwort");
      f.querySelectorAll("button").forEach(
        b =>
          (b.onclick = () => {
            if (f.classList.contains("fertig")) return;
            if ("r" in b.dataset) {
              f.classList.add("fertig");
              b.classList.add("ja");
              b.insertAdjacentText("afterbegin", "✓ ");
              b.setAttribute("aria-label", `Richtig: ${b.textContent.slice(2)}`);
              echo.textContent = "";
              offen.delete(i);
              if (!offen.size) gut();
            } else {
              b.classList.add("nein");
              echo.className = "antwort falsch";
              echo.textContent = "Schau dir die Stelle im Video noch einmal an.";
            }
          }),
      );
    });
  }

  const TIPPS =
    '<div class="ma-kinotipps"><p><b>So hast du mehr davon:</b></p><ol><li>Halte das Video an, sobald eine Aufgabe kommt.</li><li>Rechne sie auf Papier.</li><li>Spiel weiter und vergleiche.</li></ol></div>';

  STUNDE.neu("kino", {
    name: "Schau dir an",
    pruefbar: true,
    folie: "film",
    html: s =>
      `<div class="ma-kino"><div><div class="film-bild"></div><div class="ma-kinofuss"><button type="button" class="ma-zufragen" hidden></button><p class="quelle">Das Video startet nicht? <a href="https://www.youtube.com/watch?v=${s.film[1]}${s.von ? "&t=" + s.von : ""}" target="_blank" rel="noopener">Direkt bei YouTube öffnen</a></p></div></div><div class="ma-kinofragen">${
        s.fragen
          ? s.fragen
              .map(
                ([f, w]) =>
                  `<div class="ma-kinofrage"><p><b>${f}</b></p><div class="ma-wahl">${w.map(a => `<button type="button"${a[0] == "*" ? " data-r" : ""}>${a.replace(/^\*/, "")}</button>`).join("")}</div><div class="antwort" role="status"></div></div>`,
              )
              .join("")
          : TIPPS
      }</div></div>`,
    tipps: () => [
      "Ging es zu schnell? Mit den Pfeiltasten springt das Video fünf Sekunden zurück oder vor. Am Zahnrad stellst du es langsamer.",
    ],
    aktiv(el, s, h, gut) {
      spiele(el, s, gut);
      if (s.fragen) fragen(el, s, gut);
    },
  });
}
