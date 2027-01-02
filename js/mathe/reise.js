/* Übersicht eines Lernbereichs in Mathematik als Seekarte. Jede Insel ist ein Abschnitt. Wer eine Insel antippt, sieht darunter
   nur ihre Kacheln. Hat eine Kachel mehrere Stunden, steht unter dem Bild für jede Stunde ein Knopf. Für jede geschaffte
   Stufe einer Übung (training.js) gibt es einen Stern.
   Aussehen: css/mathe-reise.css

   REISE({
     thema     Kürzel des Lernbereichs, zum Beispiel "nat"
     adresse   so beginnt die Adresse, zum Beispiel "5-nat" oder "8-ii-dv8"
     ort       Name, unter dem sich der Browser den Stand merkt
     nr        Zeile über der Überschrift, zum Beispiel "Lernbereich 1"
     name, text   Überschrift und Text unter der Karte
     karte     Bild
     inseln    [{ name, was, info, buch, ab, x, y, sx, sy }, ...]
               ab: Nummer der ersten Kachel. x, y: Namensschild, sx, sy: Platz des Schiffs, beides in Prozent der Karte
     crew      [[Bild, Name, Satz], ...]
   })
   Ohne Seekarte (Klasse 8, siehe bauplan.js): statt karte, inseln und crew
     oben      (zeile, hilfe) => HTML über den Kacheln. zeile ist die Zeile mit den Sternen und dem Häkchen zum Merken, in
               hilfe stehen sterne(n) für die Kachel n: [gesammelt, möglich], offen(n): die erste Übung ohne Stern, und
               da(n): Gibt es die Kachel schon?
     teile     [[Überschrift, Satz, Nummer der ersten Kachel], ...]: Alle Kacheln sind zu sehen, in Gruppen
     ende      (n, hilfe) => HTML unter den Sternen auf der letzten Seite einer Stunde

   Angaben bei jeder Kachel in den Inhalten:
     stunden   [{ titel: "Ablesen und zeichnen", schritte, lehrer, ... }, ...] oder nur schritte, wenn es eine Stunde ist
     lehrer    { std: 2, buch: "S. 20, Nr. 4", heft: "S. 7, Nr. 1", bett: "Thema bei Bettermarks", anfassen: [Name, Seite] },
               std nur bei Kacheln, an denen noch gebaut wird. anfassen ist Material, das man vorher basteln oder drucken muss.
   Eine Kachel mit leeren schritte heißt „Kommt bald“ und lässt sich nicht öffnen. */
const REISE = o => {
  const T = THEMEN[o.thema];
  const K = T.kapitel;
  const I = o.inseln || [];
  const { zielVon, stand, sterne: stufen } = TRAINING;
  const S = { insel: 0 };
  let merkt = false;

  const stunden = k => k.stunden || [k];
  const anzahl = k => k.stunden?.length || k.lehrer?.std || 1;
  const uebungen = st => st.schritte.filter(s => s.art == "training");
  const MEINE = new Set(
    K.flatMap(stunden)
      .flatMap(uebungen)
      .map(s => s.was),
  );
  // Sterne in einer oder mehreren Stunden: [gesammelt, möglich]. Kommt eine Übung zweimal vor, zählt sie einmal.
  const sterne = L => {
    const U = [...new Set(L.flatMap(uebungen).map(s => s.was))];
    return [U.reduce((n, id) => n + stufen(id), 0), U.length * 3];
  };
  const summe = () => sterne(K.flatMap(stunden))[0];
  const inselVon = n => I.filter(i => i.ab <= n).length - 1;
  const bis = i => I[i + 1]?.ab ?? K.length + 1;

  /* ---------- Merken im Browser ---------- */
  const schreib = () => {
    try {
      localStorage.setItem(
        o.ort,
        JSON.stringify({
          ...(I.length && { insel: S.insel }),
          stand: Object.fromEntries(Object.entries(stand).filter(([k]) => MEINE.has(k))),
        }),
      );
      return true;
    } catch (e) {
      return false;
    }
  };
  try {
    const d = JSON.parse(localStorage.getItem(o.ort) || "null");
    if (d) {
      if (I[d.insel]) S.insel = d.insel;
      MEINE.forEach(id => {
        const alt = d.stand?.[id];
        if (Array.isArray(alt))
          stand[id] = [0, 1, 2].map(i => Math.min(zielVon(id), Math.max(0, Math.round(+alt[i]) || 0)));
      });
      merkt = true;
    }
  } catch (e) {
    merkt = false;
  }
  const merken = ja => {
    if (ja) return (merkt = schreib());
    merkt = false;
    try {
      localStorage.removeItem(o.ort);
    } catch (e) {
      // dann war auch nichts gespeichert
    }
    return false;
  };
  addEventListener("uebung", () => merkt && schreib());

  // Kacheln, an denen noch gebaut wird, führen zurück zur Karte. Das muss vor lernen.js passieren.
  const fehlt = n => K[n - 1] && !stunden(K[n - 1])[0].schritte.length;
  const adresse = new RegExp(`^#${o.adresse}-(\\d+)`);
  const zur = (n, j) => `#${o.adresse}-${n}${j ? "-" + (j + 1) : ""}`; // Stunde j, gezählt ab 0
  const pruefe = () => {
    const m = location.hash.match(adresse);
    if (m && fehlt(+m[1])) history.replaceState(null, "", `#${o.adresse}`);
  };
  pruefe();
  addEventListener("hashchange", pruefe);

  /* ---------- Übersicht ---------- */
  const mehrzahl = (n, eins, viele) => `${n} ${n == 1 ? eins : viele}`;

  const hier = i => {
    const A = K.slice(I[i].ab - 1, bis(i) - 1);
    const std = A.reduce((n, k) => n + anzahl(k), 0);
    return `<h3>${I[i].name}</h3><p>${I[i].info} <span>${mehrzahl(A.length, "Kachel", "Kacheln")}, ${mehrzahl(std, "Stunde", "Stunden")}${I[i].buch ? `, Buch ${I[i].buch}` : ""}</span></p>`;
  };

  // Sterne, neu anfangen, merken
  const zeile = () =>
    `<p class="mr-summe"><b>★ ${summe()}</b> ${summe() == 1 ? "Stern" : "Sterne"} gesammelt${summe() && !LERNSTAND.paket ? ' <button type="button" class="mr-neu">Neu anfangen</button>' : ""}</p><label class="li-merk"><input type="checkbox"${merkt ? " checked" : ""}> <span>Auf meinem eigenen Gerät merken</span></label>`;
  const hilfe = {
    sterne: n => sterne(stunden(K[n - 1])),
    // Erste Übung einer Kachel, in der noch keine Stufe geschafft ist, mit ihrer Adresse
    offen(n) {
      const L = stunden(K[n - 1]);
      for (const [j, st] of L.entries()) {
        const s = uebungen(st).find(s => !stufen(s.was));
        if (s) return { titel: s.titel, zu: `${zur(n, j)}/${st.schritte.indexOf(s) + 1}` };
      }
      return null;
    },
    zur,
    da: n => !fehlt(n),
  };

  const oben = () =>
    o.oben
      ? o.oben(zeile(), hilfe)
      : `<section class="mr"><div class="mr-karte"><div class="mr-meer"><img src="${o.karte}" alt="Seekarte mit sieben Inseln"><img class="mr-schiff" src="bilder/mathe/schiff.svg" alt=""></div><div class="mr-namen" role="group" aria-label="Insel wählen">${I.map((i, n) => `<button type="button" data-insel="${n}" aria-pressed="false" style="left:${i.x}%;top:${i.y}%"><b>${i.name}</b><span>${i.was}</span></button>`).join("")}</div></div>
  <div class="mr-text"><div><h3>${o.name}</h3><p>${o.text}</p>${zeile()}</div><ul class="mr-crew">${o.crew.map(([b, n, s]) => `<li><img src="bilder/mathe/figuren/${b}.svg" alt=""><p><b>${n}</b> ${s}</p></li>`).join("")}</ul></div></section><div class="mr-hier" aria-live="polite"></div>`;

  // Ein Knopf für jede Stunde der Kachel n. hier ist die Stunde, die gerade offen ist. Auf ihrer Startseite genügen bei vielen
  // Stunden die Nummern.
  const wahl = (n, hier) => {
    const L = K[n - 1].stunden;
    const kurz = hier != null && L.length > 4;
    return `<nav class="mr-stunden${kurz ? " kurz" : ""}" aria-label="Stunden in ${K[n - 1].titel}">${L.map(
      (st, j) => {
        const da = sterne([st])[0];
        const name = kurz
          ? `<b aria-hidden="true">${j + 1}</b>`
          : `<b>${j + 1}. Stunde${da ? `<i>★ ${da}</i>` : ""}</b><span>${st.titel}</span>`;
        return `<a href="${zur(n, j)}"${j === hier ? ' aria-current="page"' : ""}${kurz ? ` title="${st.titel}" aria-label="${j + 1}. Stunde: ${st.titel}"` : ""}>${name}</a>`;
      },
    ).join("")}</nav>`;
  };

  function uebersicht(el) {
    el.querySelector(".nr").textContent = o.nr;
    el.querySelector(".themen").classList.add("mr-kacheln");
    const L = [...el.querySelectorAll(".themen li")];
    L.forEach((li, j) => {
      const k = K[j];
      const a = li.firstElementChild;
      if (fehlt(j + 1)) {
        const d = document.createElement("div");
        d.className = "bald";
        d.innerHTML = a.innerHTML;
        a.replaceWith(d);
      }
      if (!k.stunden) return;
      li.className = k.stunden.length > 4 ? "mr-mehr mr-viele" : "mr-mehr";
      li.insertAdjacentHTML("beforeend", wahl(j + 1));
    });
    // Für das nächste Kind am selben Tablet: alles vergessen und von vorn
    const neu = el.querySelector(".mr-neu");
    if (neu)
      neu.onclick = () => {
        if (!neu.dataset.ja) {
          neu.dataset.ja = 1;
          neu.textContent = "Wirklich alle Sterne löschen?";
          return;
        }
        const h = el.querySelector(".li-merk input");
        if (h.checked) h.click();
        setTimeout(() => location.reload(), 60); // lernstand.js vergisst nach dem Häkchen auch die angefangenen Stunden
      };
    if (o.teile) return gruppen(el, L);
    const schiff = el.querySelector(".mr-schiff");
    const zeig = () => {
      const i = S.insel;
      el.querySelectorAll("[data-insel]").forEach((b, n) => b.setAttribute("aria-pressed", n == i));
      L.forEach((li, j) => (li.hidden = j + 1 < I[i].ab || j + 1 >= bis(i)));
      schiff.style.left = I[i].sx + "%";
      schiff.style.top = I[i].sy + "%";
      el.querySelector(".mr-hier").innerHTML = hier(i);
    };
    el.querySelectorAll("[data-insel]").forEach(
      b =>
        (b.onclick = () => {
          S.insel = +b.dataset.insel;
          zeig();
          if (merkt) schreib();
        }),
    );
    zeig();
  }

  // Ohne Seekarte: alle Kacheln in Gruppen mit einer Überschrift
  function gruppen(el, L) {
    const ul = el.querySelector(".themen");
    o.teile.forEach(([name, text, ab], i) => {
      const h = document.createElement("div");
      h.className = "mr-hier";
      h.innerHTML = `<h3>${name}</h3><p>${text}</p>`;
      const neu = ul.cloneNode(false);
      neu.append(...L.slice(ab - 1, (o.teile[i + 1]?.[2] ?? K.length + 1) - 1));
      ul.before(h, neu);
    });
    ul.remove();
  }

  /* ---------- Startseite einer Stunde ---------- */
  // Nummer der Seite, auf der ein Schritt steht. Nach den Pflichtaufgaben kommt noch der Gipfel dazwischen.
  const seite = (st, i) =>
    1 + st.schritte.slice(0, i).reduce((n, s) => n + (s.aufgaben?.length || 1), 0) + +!!st.schritte[i].zusatz;
  const finde = (st, f) => {
    const i = st.schritte.findIndex(f);
    return i < 0 ? null : seite(st, i);
  };

  function start(n, j = 0) {
    const k = K[n - 1];
    const st = stunden(k)[j];
    if (I.length) S.insel = inselVon(n);
    if (merkt) schreib();
    const Z = [
      ["Entdecken", finde(st, s => s.art == "entdecken" && !s.zusatz)],
      ["Video", finde(st, s => s.art == "kino" || s.art == "film")],
      ["Hefteintrag", finde(st, s => s.art == "heftseite")],
      ["Selbsttest", finde(st, s => s.art == "test")],
      ["Übungszirkel", finde(st, s => s.art == "zirkel")],
      ["Übungen", finde(st, s => s.art == "training")],
      ["Hausaufgabe", finde(st, s => s.zusatz == "Hausaufgabe")],
    ].filter(z => z[1]);
    const l = st.lehrer || {};
    const L = [
      l.buch && "Buch " + l.buch,
      l.heft && "Arbeitsheft " + l.heft,
      l.bett && "Bettermarks: " + l.bett,
      l.anfassen && `Zum Anfassen: <a href="${l.anfassen[1]}">${l.anfassen[0]}</a>`,
    ];
    return `${Z.length > 1 ? `<div class="mr-direkt"><p><b>Du brauchst nur einen Teil?</b> Tippe ihn an:</p><p class="knoepfe">${Z.map(([w, s]) => `<button type="button" class="hell" data-zu="${s}">${w}</button>`).join("")}</p></div>` : ""}${k.stunden ? `<div class="mr-direkt"><p><b>Stunden in dieser Kachel:</b></p>${wahl(n, j)}</div>` : ""}${L.some(Boolean) ? `<p class="mr-lehrer"><b>Für Lehrkräfte:</b> ${L.filter(Boolean).join(" · ")}</p>` : ""}`;
  }

  /* ---------- Letzte Seite einer Stunde ---------- */
  function schluss(n, _, j = 0) {
    const st = stunden(K[n - 1])[j];
    const U = uebungen(st);
    const dazu = o.ende?.(n, hilfe) || "";
    if (!U.length) return dazu;
    const [da, alle] = sterne([st]);
    return `<div class="mr-ende"><p><b>${da} von ${alle}</b> Sternen hast du hier geholt:</p><ul>${U.map(s => `<li><button type="button" class="hell" data-zu="${seite(st, st.schritte.indexOf(s))}"><span aria-hidden="true">${"★".repeat(stufen(s.was))}<i>${"★".repeat(3 - stufen(s.was))}</i></span>${s.kurz || s.titel}</button></li>`).join("")}</ul></div>${dazu}`;
  }

  // el ist die Übersicht, die Startseite oder die letzte Seite einer Kachel
  function an(el) {
    if (el.querySelector(".mr")) uebersicht(el);
    // Die nächste Kachel gibt es noch nicht: kein Knopf dorthin
    el.querySelectorAll(".ziele a").forEach(a => {
      const m = a.hash.match(adresse);
      if (m && fehlt(+m[1])) a.remove();
    });
    el.querySelector(".li-merk input")?.addEventListener("change", e => {
      if (e.target.checked && !merken(true)) {
        e.target.checked = false;
        e.target.parentElement.querySelector("span").textContent = "Dieser Browser erlaubt das Merken nicht.";
      }
      if (!e.target.checked) merken(false);
    });
  }

  const kachel = n => {
    if (fehlt(n)) return "Kommt bald";
    const S = stunden(K[n - 1]);
    const [da, alle] = sterne(S);
    if (alle) return da ? `★ ${da} von ${alle}` : "";
    return S.some(st => st.schritte.some(s => s.art == "test")) ? "Selbsttest" : "Video";
  };

  T.extras = { oben, kachel, schluss, an, start, merkt: () => merkt };
};
