/* Übersicht eines Lernbereichs in Mathematik als Seekarte. Jede Insel ist ein Abschnitt. Wer eine Insel antippt, sieht darunter
   nur ihre Kacheln. Für jede geschaffte Stufe einer Übung (training.js) gibt es einen Stern.
   Aussehen: css/mathe-reise.css

   REISE({
     thema     Kürzel des Lernbereichs, zum Beispiel "nat"
     klasse    5, steht in der Adresse
     ort       Name, unter dem sich der Browser den Stand merkt
     nr        Zeile über der Überschrift, zum Beispiel "Lernbereich 1"
     name, text   Überschrift und Text unter der Karte
     karte     Bild
     inseln    [{ name, was, info, ab, x, y, sx, sy }, ...]
               ab: Nummer der ersten Kachel. x, y: Namensschild, sx, sy: Platz des Schiffs, beides in Prozent der Karte
     crew      [[Bild, Name, Satz], ...]
   })

   Angaben bei jeder Kachel in den Inhalten:
     lehrer    { std: 2, heft: "S. 7, Aufgabe 1", bett: "Thema bei Bettermarks" }
   Eine Kachel mit leeren schritte heißt „Kommt bald“ und lässt sich nicht öffnen. */
const REISE = o => {
  const T = THEMEN[o.thema];
  const K = T.kapitel;
  const I = o.inseln;
  const { ZIEL, standVon, stand } = TRAINING;
  const S = { insel: 0 };
  let merkt = false;

  const uebungen = k => k.schritte.filter(s => s.art == "training");
  const MEINE = new Set(K.flatMap(uebungen).map(s => s.was));
  const stufen = id => standVon(id).filter(n => n >= ZIEL).length;
  // Sterne einer Kachel: [gesammelt, möglich]
  const sterne = k => {
    const U = uebungen(k);
    return [U.reduce((n, s) => n + stufen(s.was), 0), U.length * 3];
  };
  const summe = () => K.reduce((n, k) => n + sterne(k)[0], 0);
  const inselVon = n => I.filter(i => i.ab <= n).length - 1;
  const bis = i => I[i + 1]?.ab ?? K.length + 1;

  /* ---------- Merken im Browser ---------- */
  const schreib = () => {
    try {
      localStorage.setItem(
        o.ort,
        JSON.stringify({
          insel: S.insel,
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
          stand[id] = [0, 1, 2].map(i => Math.min(ZIEL, Math.max(0, Math.round(+alt[i]) || 0)));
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
  const fehlt = n => K[n - 1] && !K[n - 1].schritte.length;
  const adresse = new RegExp(`^#${o.klasse}-${o.thema}-(\\d+)`);
  const pruefe = () => {
    const m = location.hash.match(adresse);
    if (m && fehlt(+m[1])) history.replaceState(null, "", `#${o.klasse}-${o.thema}`);
  };
  pruefe();
  addEventListener("hashchange", pruefe);

  /* ---------- Übersicht ---------- */
  const mehrzahl = (n, eins, viele) => `${n} ${n == 1 ? eins : viele}`;

  const hier = i => {
    const A = K.slice(I[i].ab - 1, bis(i) - 1);
    const std = A.reduce((n, k) => n + (k.lehrer?.std || 1), 0);
    return `<h3>${I[i].name}</h3><p>${I[i].info} <span>${mehrzahl(A.length, "Kachel", "Kacheln")}, ${mehrzahl(std, "Stunde", "Stunden")}</span></p>`;
  };

  const oben = () =>
    `<section class="mr"><div class="mr-karte"><div class="mr-meer"><img src="${o.karte}" alt="Seekarte mit sieben Inseln"><img class="mr-schiff" src="bilder/mathe/schiff.svg" alt=""></div><div class="mr-namen" role="group" aria-label="Insel wählen">${I.map((i, n) => `<button type="button" data-insel="${n}" aria-pressed="false" style="left:${i.x}%;top:${i.y}%"><b>${i.name}</b><span>${i.was}</span></button>`).join("")}</div></div>
  <div class="mr-text"><div><h3>${o.name}</h3><p>${o.text}</p><p class="mr-summe"><b>★ ${summe()}</b> ${summe() == 1 ? "Stern" : "Sterne"} gesammelt</p><label class="li-merk"><input type="checkbox"${merkt ? " checked" : ""}> <span>Auf meinem eigenen Gerät merken</span></label></div><ul class="mr-crew">${o.crew.map(([b, n, s]) => `<li><img src="bilder/mathe/figuren/${b}.svg" alt=""><p><b>${n}</b> ${s}</p></li>`).join("")}</ul></div></section><div class="mr-hier" aria-live="polite"></div>`;

  function uebersicht(el) {
    el.querySelector(".nr").textContent = o.nr;
    const L = [...el.querySelectorAll(".themen li")];
    L.forEach((li, j) => {
      if (!fehlt(j + 1)) return;
      const a = li.firstElementChild;
      const d = document.createElement("div");
      d.className = "bald";
      d.innerHTML = a.innerHTML;
      a.replaceWith(d);
    });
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

  /* ---------- Startseite einer Kachel ---------- */
  // Nummer der Seite, auf der ein Schritt steht. Nach den Pflichtaufgaben kommt noch der Gipfel dazwischen.
  const seite = (k, i) =>
    1 + k.schritte.slice(0, i).reduce((n, s) => n + (s.aufgaben?.length || 1), 0) + +!!k.schritte[i].zusatz;
  const finde = (k, f) => {
    const i = k.schritte.findIndex(f);
    return i < 0 ? null : seite(k, i);
  };

  function start(n) {
    const k = K[n - 1];
    S.insel = inselVon(n);
    if (merkt) schreib();
    const Z = [
      ["Video", finde(k, s => s.art == "kino" || s.art == "film")],
      ["Hefteintrag", finde(k, s => s.art == "heftseite")],
      ["Übungen", finde(k, s => s.art == "training")],
      ["Hausaufgabe", finde(k, s => s.zusatz == "Hausaufgabe")],
    ].filter(z => z[1]);
    const l = k.lehrer;
    return `${Z.length > 1 ? `<div class="mr-direkt"><p><b>Zu Hause? Spring direkt dorthin:</b></p><p class="knoepfe">${Z.map(([w, s]) => `<button type="button" class="hell" data-zu="${s}">${w}</button>`).join("")}</p></div>` : ""}${l?.heft ? `<p class="mr-lehrer"><b>Für Lehrkräfte:</b> ${[mehrzahl(l.std, "Stunde", "Stunden"), "Arbeitsheft " + l.heft, l.bett && "Bettermarks: " + l.bett].filter(Boolean).join(" · ")}</p>` : ""}`;
  }

  /* ---------- Letzte Seite einer Kachel ---------- */
  function schluss(n) {
    const k = K[n - 1];
    const U = uebungen(k);
    if (!U.length) return "";
    const [da, alle] = sterne(k);
    return `<div class="mr-ende"><p><b>${da} von ${alle}</b> Sternen hast du hier geholt:</p><ul>${U.map(s => `<li><button type="button" class="hell" data-zu="${seite(k, k.schritte.indexOf(s))}"><span aria-hidden="true">${"★".repeat(stufen(s.was))}<i>${"★".repeat(3 - stufen(s.was))}</i></span>${s.kurz || s.titel}</button></li>`).join("")}</ul></div>`;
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
    const k = K[n - 1];
    if (!k.schritte.length) return "Kommt bald";
    const [da, alle] = sterne(k);
    return !alle ? "Video" : da ? `★ ${da} von ${alle}` : "";
  };

  T.extras = { oben, kachel, schluss, an, start, merkt: () => merkt };
};
