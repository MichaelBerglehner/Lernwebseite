/* Rahmen für alle Lernspiele: Übersicht, Kopfzeile, Spielbrett und Tastenfeld.
   Jedes Spiel steht in einer eigenen Datei in diesem Ordner und meldet sich an mit
   SPIELE.neu({id, fach: "m" (Mathematik) oder "i" (Informatik), titel, stufe: "Klasse 5 bis 10", start(S)}).
   Adresse eines Spiels: spiele.html#id   Bild der Kachel: bilder/spiele/id.svg
   start(S) baut das Spiel auf und darf eine Funktion zurückgeben, die beim Verlassen aufräumt.
   S.brett(links, rechts, farbe, klasse) zeichnet das Brett, S.stand(html) schreibt rechts in die Kopfzeile,
   S.$(Auswahl) sucht darin.
   SPIELE.wahl(name, frage, [[wert, text, zusatz], ...], vorgabe) macht eine Reihe zum Auswählen,
   S.gewaehlt(name) liest sie aus. */
const SPIELE = (() => {
  const haupt = document.querySelector("#inhalt");
  const oben = document.querySelector(".oben");
  const leiste = document.createElement("div");
  const LISTE = [];
  leiste.className = "leiste";
  oben.insertBefore(leiste, oben.lastElementChild);
  let weg = null;
  const FACH = { m: "Mathematik", i: "Informatik" };

  function uebersicht() {
    document.body.classList.remove("spielt");
    leiste.innerHTML = "";
    document.title = "Lernspiele – Lernwebseite Herr Berglehner";
    haupt.innerHTML = Object.entries(FACH)
      .map(([f, name]) => {
        const L = LISTE.filter(s => s.fach == f);
        return L.length
          ? `<section class="gruppe ${f}"><h2>${name}</h2><ul class="themen">${L.map(s => `<li><a href="#${s.id}"><img class="foto" src="bilder/spiele/${s.id}.svg" alt=""><h3><span>${s.titel}</span></h3><small>${s.stufe}</small></a></li>`).join("")}</ul></section>`
          : "";
      })
      .join("");
  }

  function oeffne(s) {
    document.body.classList.add("spielt");
    document.title = s.titel + " – Lernwebseite Herr Berglehner";
    leiste.innerHTML = `<a href="#">← Alle Spiele</a><h1>${s.titel}</h1><div class="stand"></div>`;
    haupt.innerHTML = "";
    const S = {
      brett(links, rechts, farbe = "#cfeefc", klasse = "") {
        haupt.innerHTML = `<section class="brett ${klasse}" style="--ton:${farbe}"><div class="links">${links}</div><div class="rechts">${rechts}</div></section>`;
        return haupt.firstElementChild;
      },
      gewaehlt: n => haupt.querySelector(`input[name="${n}"]:checked`)?.value,
      stand(html) {
        const f = leiste.querySelector(".stand");
        if (f) f.innerHTML = html;
      },
      $: q => haupt.querySelector(q),
      $$: q => [...haupt.querySelectorAll(q)],
      haupt,
    };
    weg = s.start(S) || null;
  }

  function zeige() {
    weg?.();
    weg = null;
    const s = LISTE.find(x => x.id == location.hash.slice(1).split("/")[0]);
    if (s) {
      oeffne(s);
    } else {
      uebersicht();
    }
    scrollTo(0, 0);
  }

  // Auf Tablet und Handy: eigene Tasten, damit die Bildschirmtastatur nicht die halbe Aufgabe verdeckt
  const tippt = matchMedia("(pointer:coarse)").matches;

  // Jede Taste: [Zeichen, Platz im flachen Feld (Hochformat), Breite dort, Breite im hohen Feld (Querformat)]
  const ZAHLEN = [
    [7, 1],
    [8, 2],
    [9, 3],
    ["⌫", 5, 2],
    [4, 6],
    [5, 7],
    [6, 8],
    ["−", 4],
    [1, 11],
    [2, 12],
    [3, 13],
    ["/", 9],
    [0, 14, 3, 2],
    [",", 10, 2, 2],
  ];

  const TERME = [
    ["x", 4],
    ["²", 5],
    ["+", 10],
    ["−", 11],
    [7, 1],
    [8, 2],
    [9, 3],
    ["⌫", 6],
    [4, 7],
    [5, 8],
    [6, 9],
    [",", 12],
    [1, 13],
    [2, 14],
    [3, 15],
    [0, 16, 3],
  ];

  const ZIFFERN = [
    [1, 1],
    [2, 2],
    [3, 3],
    [4, 4],
    [5, 5],
    [6, 6],
    [7, 7],
    [8, 8],
    [9, 9],
    [0, 10],
    ["⌫", 11, 2, 2],
  ];

  const FELDER = { zahl: ZAHLEN, term: TERME, ziffern: ZIFFERN };

  const tasten = (art = "zahl") =>
    tippt
      ? `<div class="tasten" role="group" aria-label="Tasten">${FELDER[art].map(([t, o, b = 1, q = 1]) => `<button type="button" data-t="${t}" style="--o:${o};--b:${b};--q:${q}"${t == "⌫" ? ' aria-label="Löschen"' : ""}>${t}</button>`).join("")}</div>`
      : "";

  function tastenAn(el) {
    if (!tippt) return;
    let feld = null;
    const F = [...el.querySelectorAll("input[type=text]")];
    feld = F[0];
    F.forEach(f => {
      f.inputMode = "none";
      f.addEventListener("focus", () => (feld = f));
    });
    el.querySelectorAll(".tasten button").forEach(b => {
      b.addEventListener("pointerdown", e => e.preventDefault());
      b.addEventListener("click", () => {
        if (!feld || feld.disabled) return;
        const a = feld.selectionStart ?? feld.value.length;
        const z = feld.selectionEnd ?? a;
        if (b.dataset.t == "⌫") {
          feld.setRangeText("", a == z ? Math.max(0, a - 1) : a, z, "end");
        } else {
          feld.setRangeText(b.dataset.t, a, z, "end");
        }
        feld.dispatchEvent(new Event("input"));
      });
    });
  }

  const wahl = (name, frage, L, vorgabe) =>
    `<fieldset class="reihe" data-r="${name}"><legend>${frage}</legend>${L.map(([w, t, z]) => `<label><input type="radio" name="${name}" value="${w}"${w == vorgabe ? " checked" : ""}><span><b>${t}</b>${z ? `<small>${z}</small>` : ""}</span></label>`).join("")}</fieldset>`;

  // n von max Sternen oder Nüssen als Reihe
  const reihe = (bild, n, max) =>
    `<span class="punkte" role="img" aria-label="${n} von ${max}">${Array.from({ length: max }, (_, i) => `<i class="${bild}${i < n ? " voll" : ""}"></i>`).join("")}</span>`;
  const ruhig = matchMedia("(prefers-reduced-motion:reduce)").matches;

  return {
    wahl,
    reihe,
    neu: s => LISTE.push(s),
    los() {
      addEventListener("hashchange", zeige);
      zeige();
    },
    tasten,
    tastenAn,
    tippt,
    ruhig,
  };
})();
