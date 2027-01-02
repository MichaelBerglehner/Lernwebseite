/* Hefteintrag zum Mitschreiben: Überschrift, roter Kasten mit der Regel, farbige Fachbegriffe, darunter Beispiele.

   Schritt in den Inhalten:
     { art: "heftseite", ueber: "Runden", zeilen: [{ kasten: [...] }, { bsp: [...] }, { text: "…" }, { bild: "…" }] }
     kasten, bsp   Liste von Zeilen. Eine Zeile darf auch ein <div> mit kleinen Bildern sein.
     text, bild    eine einzelne Zeile
     neben         [links, rechts]: zwei solche Teile nebeneinander, zum Beispiel Zeichnung und Beschreibung
   In jeder Zeile:
     [[richtig|falsch|falsch]]   Lücke zum Antippen, die Reihenfolge wird gemischt
     {b:Wort} {g:Wort} {p:Wort}  Fachbegriff in Blau, Grün oder Pink

   „Zeile für Zeile“ deckt den Eintrag zu und dann nach und nach auf. Damit prüft ein Kind, was es noch weiß, und eine
   Klasse schreibt gemeinsam mit. */
{
  const { misch } = MZ;

  const bunt = t =>
    t
      .replace(/(^|[^\wäöüß])([a-fα-δ]) = (?=\d)/g, "$1$2\u00a0=\u00a0") // „α = 50°“ bleibt in einer Zeile
      .replace(/(\d) (?=(?:cm|dm|mm|m|km)\b)/g, "$1\u00a0") // „4 cm“ auch
      .replace(/\{([bgp]):([^{}]*)\}/g, '<b class="f$1">$2</b>')
      .replace(
        /\[\[(.*?)\]\]/g,
        (_, w) =>
          `<span class="ma-luecke" data-a="${w.split("|")[0]}">${misch(w.split("|"))
            .map(x => `<button type="button" data-w="${x}">${x}</button>`)
            .join("<i>/</i>")}</span>`,
      );

  const heute = () => {
    const d = new Date();
    return `${d.getDate()}.${d.getMonth() + 1}.${d.getFullYear()}`;
  };

  const zeile = t =>
    t.startsWith("<div") ? `<div class="zl">${bunt(t)}</div>` : `<p class="zl">${bunt(t)}</p>`;
  const teil = z =>
    z.neben
      ? `<div class="ma-neben">${z.neben.map(x => `<div>${[x].flat().map(teil).join("")}</div>`).join("")}</div>`
      : z.kasten
        ? `<div class="ma-kasten">${z.kasten.map(zeile).join("")}</div>`
        : z.bsp
          ? `<div class="ma-bsp">${z.ohne ? "" : '<p class="zl"><b>Bsp.:</b></p>'}${z.bsp.map(zeile).join("")}</div>`
          : z.bild
            ? `<div class="zl ma-heftbild">${bunt(z.bild)}</div>`
            : zeile(z.text);
  const html = s =>
    `<div class="ma-heft"><div class="ma-blatt"><p class="ma-datum">${heute()}</p><h3>${s.ueber}</h3>${s.zeilen.map(teil).join("")}</div><div class="pruefzeile ma-heftknopf"><button type="button" class="hell" data-z>Zeile für Zeile</button><button type="button" class="hell" data-d>Drucken</button><div class="antwort" role="status"></div></div></div>`;

  function aktiv(el, s, gut) {
    const L = [...el.querySelectorAll(".ma-luecke")];
    const Z = [...el.querySelectorAll(".zl")];
    const echo = el.querySelector(".antwort");
    const k = el.querySelector("[data-z]");
    let offen = L.length;
    let n = Z.length; // so viele Zeilen sind zu sehen
    const fertig = () => {
      echo.className = "antwort gut";
      echo.textContent = "Alles ergänzt. Steht es so auch in deinem Hefter?";
      gut();
    };
    L.forEach(l =>
      l.querySelectorAll("button").forEach(
        b =>
          (b.onclick = () => {
            if (b.dataset.w != l.dataset.a) {
              b.classList.add("nein");
              b.disabled = true;
              echo.className = "antwort falsch";
              echo.innerHTML = `„${b.dataset.w}“ passt hier nicht.`;
              return;
            }
            l.outerHTML = `<b class="ma-gefuellt">${l.dataset.a}</b>`;
            echo.className = "antwort";
            echo.textContent = --offen ? `Noch ${offen} ${offen == 1 ? "Lücke" : "Lücken"}.` : "";
            if (!offen) fertig();
          }),
      ),
    );
    const zeig = () => {
      Z.forEach((z, i) => z.classList.toggle("zu", i >= n));
      el.querySelectorAll(".ma-kasten").forEach(c =>
        c.classList.toggle("zu", !c.querySelector(".zl:not(.zu)")),
      );
      k.textContent = n < Z.length ? "Nächste Zeile" : "Zeile für Zeile";
    };
    k.onclick = () => {
      n = n < Z.length ? n + 1 : 0;
      zeig();
    };
    el.querySelector("[data-d]").onclick = () => {
      n = Z.length;
      zeig();
      document.body.classList.add("ma-druck");
      print();
      document.body.classList.remove("ma-druck");
    };
  }

  STUNDE.neu("heftseite", {
    name: "Hefteintrag",
    pruefbar: true,
    folie: "heft",
    html,
    aktiv: (el, s, h, gut) => aktiv(el, s, gut),
    tipps: () => [
      "Tippe in jedem gestrichelten Feld ein Wort an. Das falsche wird durchgestrichen. Mit „Zeile für Zeile“ deckst du den Eintrag zu und prüfst, was du noch weißt.",
    ],
  });
}
