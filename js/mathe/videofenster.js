/* Fenster mit Videos von YouTube, genutzt von den Seiten zu „0: Grundwissen“ (Jahrgangsstufentest, Grundwissentest). Es sieht aus wie das Fenster mit den Lösungsvideos
   bei den Abschlussprüfungen (css/pruefungen.css). YouTube wird erst geladen, wenn jemand auf „Video abspielen“ tippt. Die
   Erlaubnis gilt, solange die Seite offen ist.

   VIDEOFENSTER.zeig({ titel, unter, frage, filme, wahl, kurz, dazu })
     titel, unter   Überschrift und Zeile darunter. titel darf eine Funktion sein, sie bekommt den gewählten Film.
     frage          Überschrift über der Liste rechts
     filme          [{ name, id, ab, dauer, von }, ...]: id ist die Nummer bei YouTube, ab die Stelle im Video ("9:47"),
                    dauer die Länge ("4:46"), von der Kanal
     wahl           Nummer des ersten Films, gezählt ab 0
     kurz           true: kleine Knöpfe nebeneinander, sonst eine Liste untereinander
     dazu           HTML unter dem Video, zum Beispiel Links
   VIDEOFENSTER.thema(t)   Videos einer Kachel: t.videos ist [[Name, Nummer bei YouTube, Länge, Kanal], ...]. Ohne Kanal ist es
                           „Lernen - Leicht gemacht“. */
const VIDEOFENSTER = (() => {
  let d = null;
  let erlaubt = false;
  const play = '<svg class="play" viewBox="0 0 24 24" aria-hidden="true"><path d="M6 3l15 9-15 9z"/></svg>';
  const sek = t =>
    String(t || 0)
      .split(":")
      .reduce((a, x) => a * 60 + +x, 0);
  const minuten = t => Math.max(1, Math.round(sek(t) / 60));
  const youtube = f => `https://www.youtube.com/watch?v=${f.id}${f.ab ? `&t=${sek(f.ab)}s` : ""}`;

  function baue() {
    d = document.createElement("dialog");
    d.className = "kino";
    d.setAttribute("aria-labelledby", "kinotitel");
    document.body.append(d);
    d.addEventListener("click", e => {
      if (e.target == d || e.target.closest(".k-zu")) d.close();
    });
    // Mit dem Zurück-Knopf des Browsers geht nur das Fenster zu, nicht die ganze Seite
    d.addEventListener("close", () => {
      d.innerHTML = "";
      if (history.state?.film) history.back();
    });
    addEventListener("popstate", () => {
      if (d.open) d.close();
    });
  }

  function zeig(V) {
    if (!d) baue();
    let wahl = V.wahl || 0;
    const liste = V.filme
      .map(
        (f, i) =>
          `<button type="button" data-n="${i}">${V.kurz ? f.name : `<span>${f.name}</span>${f.dauer ? `<small>${f.dauer}</small>` : ""}`}</button>`,
      )
      .join("");
    d.innerHTML = `<div class="k-kopf"><div><h2 id="kinotitel"></h2><p>${V.unter || ""}</p></div><button type="button" class="k-zu" aria-label="Schließen"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 4l16 16M20 4L4 20"/></svg></button></div>
  <div class="k-saal"><div class="k-film"><div class="k-bild"></div><p class="k-hilf">Das Video startet nicht? <a class="k-direkt" target="_blank" rel="noopener">Direkt bei YouTube öffnen</a></p></div>
  <div class="k-wahl"><h3>${V.frage}</h3><div class="${V.kurz ? "k-einzeln" : "k-wer"}">${liste}</div></div>${V.dazu ? `<p class="k-dazu">${V.dazu}</p>` : ""}</div>`;
    const bild = d.querySelector(".k-bild");
    const spiele = () => {
      const f = V.filme[wahl];
      bild.classList.add("k-an");
      bild.innerHTML = `<iframe src="https://www.youtube-nocookie.com/embed/${f.id}?autoplay=1&rel=0&playsinline=1&hl=de${f.ab ? "&start=" + sek(f.ab) : ""}" title="Video von ${f.von}" allow="autoplay; encrypted-media; fullscreen; picture-in-picture" allowfullscreen referrerpolicy="strict-origin-when-cross-origin"></iframe>`;
    };
    const male = () => {
      const f = V.filme[wahl];
      d.querySelector("h2").textContent = typeof V.titel == "function" ? V.titel(f) : V.titel;
      d.querySelector(".k-direkt").href = youtube(f);
      d.querySelectorAll("[data-n]").forEach(b => b.setAttribute("aria-pressed", b.dataset.n == wahl));
      if (erlaubt) return spiele();
      const wo = f.ab ? `Ab Minute ${f.ab}` : f.dauer ? `${minuten(f.dauer)} Minuten` : "Erklärt";
      bild.innerHTML = `<div class="k-tafel"><button type="button" class="k-los">${play}Video abspielen</button><p>${wo}, von ${f.von}</p><small>Das Video kommt von YouTube. Erst wenn du es startest, bekommt YouTube (Google) Daten von dir, zum Beispiel deine IP-Adresse. <a href="datenschutz.html#videos" target="_blank">Mehr dazu</a></small></div>`;
      bild.querySelector(".k-los").onclick = () => {
        erlaubt = true;
        spiele();
      };
    };
    d.querySelector(".k-wahl").onclick = e => {
      const b = e.target.closest("[data-n]");
      if (!b) return;
      wahl = +b.dataset.n;
      male();
    };
    male();
    history.pushState({ film: true }, "");
    d.showModal();
    d.scrollTop = 0;
    d.querySelector(".k-los")?.focus({ preventScroll: true });
  }

  const thema = t =>
    zeig({
      titel: f => f.name,
      unter: "Videos zum Thema " + t.titel,
      frage: "Was möchtest du sehen?",
      filme: t.videos.map(([name, id, dauer, von = "Lernen - Leicht gemacht"]) => ({ name, id, dauer, von })),
    });

  return { zeig, thema };
})();
