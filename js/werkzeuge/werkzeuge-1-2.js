/* Werkzeug für Modul 1.2:
   entdecke   Ein Bild erkunden: Teile anklicken, Erklärung lesen, danach testen.
     daten: { bild: "Adresse", SVG-Text oder Funktion, die einen liefert, breite, hoehe,
              teile: [[Name, Erklärung, x, y, Breite, Höhe], …]   Rahmen in den Maßen des Bildes
              fragen: [[Frage, Nummer des Teils ab 0], …], fertig: "Text am Ende",
              hoch: true stellt den Text neben ein hohes Bild }
   Aufruf in den Inhalten: { art: "spiel", name: "entdecke", daten: {...} } */
WERKZEUGE.entdecke = {
  titel: "Entdecke",
  bau(el, d, gut) {
    const b = typeof d.bild == "function" ? d.bild() : d.bild;
    const [ax, ay] = (d.ab || "0 0").split(" ").map(Number);
    const r = d.punkt || 13;
    el.classList.toggle("ed-hoch", !!d.hoch);
    const innen = /^\s*</.test(b) ? b : `<image href="${b}" width="${d.breite}" height="${d.hoehe}"/>`;
    el.innerHTML = `<div class="ed"><svg viewBox="${d.ab || "0 0"} ${d.breite} ${d.hoehe}" role="group" aria-label="${d.alt || "Bild zum Erkunden"}">${innen}${d.teile
      .map(
        ([n, , x, y, b, h], i) =>
          `<g class="ed-teil" data-i="${i}" tabindex="0" role="button" aria-label="${n}"><rect x="${x}" y="${y}" width="${b}" height="${h}" rx="${Math.min(12, h / 3)}"/><circle cx="${Math.min(x + b, ax + d.breite - r - 3)}" cy="${Math.max(y, ay + r + 3)}" r="${r}"/></g>`,
      )
      .join(
        "",
      )}</svg></div><p class="satz" role="status">Klicke auf jeden Teil und lies, wofür er da ist.</p><p class="knoepfe"><button type="button" class="hell quiz">Teste dich</button></p>`;
    const G = [...el.querySelectorAll(".ed-teil")];
    const knopf = el.querySelector(".quiz");
    const gesehen = new Set();
    let n = -1; // Nummer der Frage, -1 beim Erkunden
    let warte = false;
    const sag = (t, art = "") => {
      const m = el.querySelector(".satz");
      m.className = "satz " + art;
      m.innerHTML = t;
      dispatchEvent(new Event("resize"));
    };
    const nur = i => G.forEach((g, j) => g.classList.toggle("an", j == i));
    const frage = () => {
      nur(-1);
      el.dataset.such = d.fragen[n]?.[1] ?? "";
      if (n < d.fragen.length) return sag(`<b>Frage ${n + 1} von ${d.fragen.length}:</b> ${d.fragen[n][0]}`);
      n = -1;
      el.classList.remove("ed-quiz");
      knopf.style.visibility = "";
      knopf.textContent = "Noch einmal";
      sag(`<b>Alles gefunden!</b> ${d.fertig || ""}`, "gut");
      gut?.();
    };
    const klick = i => {
      if (warte) return;
      if (n < 0) {
        nur(i);
        gesehen.add(i);
        G[i].classList.add("gesehen");
        return sag(
          `<b>${d.teile[i][0]}:</b> ${d.teile[i][1]}${gesehen.size == G.length ? " Jetzt kannst du dich testen." : ""}`,
        );
      }
      if (i != d.fragen[n][1]) return sag(`Das ist: ${d.teile[i][0]}. Such weiter: ${d.fragen[n][0]}`);
      nur(i);
      warte = true;
      sag(`<b>Richtig: ${d.teile[i][0]}.</b>`, "gut");
      setTimeout(() => {
        warte = false;
        n++;
        frage();
      }, 1100);
    };
    G.forEach((g, i) => {
      g.onclick = () => klick(i);
      g.onkeydown = e => {
        if (e.key != "Enter" && e.key != " ") return;
        e.preventDefault();
        klick(i);
      };
    });
    knopf.onclick = () => {
      n = 0;
      // Der Platz bleibt frei, damit das Bild beim Testen nicht verrutscht
      knopf.style.visibility = "hidden";
      el.classList.add("ed-quiz");
      frage();
    };
  },
  tipps: d => [
    el => {
      const i = el.querySelector(".wz")?.dataset.such ?? el.dataset.such;
      return i !== undefined && i !== ""
        ? `Der gesuchte Teil heißt „${d.teile[i][0]}“.`
        : "Klicke zuerst alle Punkte im Bild an. Danach fällt dir der Test leicht.";
    },
  ],
};
