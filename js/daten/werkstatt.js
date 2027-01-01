/* Datenwerkstatt, Teil 4: der Rahmen. Links der Auftrag, rechts die Arbeitsfläche mit den Teilen Tabelle, Abfrage, Formular,
   Bericht und Brief. Jeder Teil steht in einer eigenen Datei und meldet sich hier an:

   DATEN.TEILE.tabelle = {
     name: "Tabelle", bild: "<path …>",
     neu: W => ({ … })             Anfangszustand, kommt nach W.st.tabelle
     html: (st, W) => "…"          Inhalt der Arbeitsfläche
     an: (raum, st, W) => { … } }  Knöpfe und Felder verbinden, nach jedem Zeichnen

   W ist die geöffnete Werkstatt:
     W.bank            die Datenbank (DATEN.Bank)
     W.st              Zustand je Teil, wird mitgespeichert
     W.teil            der offene Teil
     W.tu(f)           ändert etwas: f() darf einen DATEN.Fehler werfen, dann bleibt alles wie vorher. Merkt sich den Stand
                       für „Rückgängig“, zeichnet neu und prüft die Aufträge. Gibt true zurück, wenn es geklappt hat
     W.male()          neu zeichnen. Der Cursor bleibt in dem Feld mit demselben data-k
     W.melde(t, art)   Satz unten auf der Arbeitsfläche, art: "nein", "ja" oder leer
     W.frage(t, k, f)  dasselbe mit einem Knopf: Erst wenn man ihn drückt, passiert f()
     W.pruefe()        Aufträge prüfen */
DATEN.TEILE = {};
const DATENWERKSTATT = (el, s, { gut = () => {}, ort, merke: merkeFrei } = {}) => {
  const D = DATEN;
  const { esc, Fehler } = D;
  const ZIELE = s.ziele || [];
  const TEILE = (s.teile || ["tabelle"]).filter(t => D.TEILE[t]);
  const fest = new Set(s.fest || []);
  const W = {
    s,
    el,
    bank: null,
    teil: TEILE[0],
    st: {},
    antworten: {},
    rueck: [],
    gezeigt: false,
    fest,
    frei: !!s.frei,
  };
  const q = x => el.querySelector(x);
  const zeichen = {
    zurueck: '<path d="M9 7 4 12l5 5M4 12h10a6 6 0 0 1 0 12" fill="none" transform="translate(0 -3)"/>',
    vorn: '<path d="M5 12a7 7 0 1 0 2.5-5.4M5 3v5h5" fill="none"/>',
  };
  const svg = p => `<svg viewBox="0 0 24 24" aria-hidden="true">${p}</svg>`;
  W.svg = svg;

  // Die längsten Wörter bekommen eine feste Trennstelle, weil nicht jeder Browser deutsche Silben kennt
  const sanft = t =>
    t.replace(
      /\b(Primär|Auswahl|Kontroll|Datenbank|Vergleichs)(schlüssel|liste|kästchen|programm|operator)/g,
      '<span class="dw-wort">$1&shy;$2</span>',
    );

  el.classList.toggle("dw-ohne", !ZIELE.length && !s.text);
  el.innerHTML = `
    <aside class="dw-auftrag">
      ${s.text ? `<div class="dw-text">${s.text}</div>` : ""}
      <ol class="dw-ziele">${ZIELE.map(
        (z, i) =>
          `<li data-z="${i}"><i aria-hidden="true"></i><div><span>${sanft(z.t)}</span>${
            z.frage
              ? `<div class="dw-frage">${z.frage.map((f, j) => `<button type="button" data-f="${i}.${j}">${f.replace(/^\*/, "")}</button>`).join("")}</div>`
              : z.antwort
                ? `<form class="dw-antwort" data-a="${i}"><input type="text" autocomplete="off" autocapitalize="off" spellcheck="false" aria-label="Deine Antwort"><button>OK</button></form>`
                : ""
          }${z.tipp ? ` <button type="button" class="dw-tipp" data-t="${i}" aria-expanded="false">Tipp</button><p hidden>${z.tipp} <em class="dw-offen"></em></p>` : ""}<p class="dw-woran" hidden></p></div></li>`,
      ).join("")}</ol>
      <p class="dw-fertig" role="status" hidden></p>
    </aside>
    <section class="dw-mitte">
      <nav class="dw-leiste" aria-label="Datenwerkstatt">
        <div class="dw-teile">${TEILE.map(t => `<button type="button" data-teil="${t}" aria-pressed="false">${svg(D.TEILE[t].bild)}<span>${D.TEILE[t].name}</span></button>`).join("")}</div>
        <div class="dw-ablauf"><button type="button" data-a="zurueck" title="Rückgängig" aria-label="Rückgängig" disabled>${svg(zeichen.zurueck)}</button>${s.frei || s.pruefung ? "" : `<button type="button" data-a="vorn" title="Von vorn" aria-label="Von vorn">${svg(zeichen.vorn)}</button>`}</div>
      </nav>
      <div class="dw-raum"></div>
      <div class="dw-meldung" role="status" hidden></div>
    </section>`;

  /* ---------- Meldungen ---------- */
  const meldung = q(".dw-meldung");
  W.melde = (t, art = "") => {
    if (t instanceof Error) {
      if (!t.satz) throw t;
      [t, art] = [t.satz + (t.tipp && !s.pruefung ? ` <small>${esc(t.tipp)}</small>` : ""), "nein"];
    }
    meldung.hidden = !t;
    meldung.className = "dw-meldung " + art;
    meldung.innerHTML = t
      ? `<img src="${DATENSTAND.bild("kopf-debbie")}" alt=""><p>${t}</p><button type="button" aria-label="Meldung schließen">×</button>`
      : "";
  };
  // Nachfragen, bevor etwas verloren geht
  W.frage = (t, knopf, f) => {
    W.melde(`${t} <button type="button" data-ja>${knopf}</button>`);
    meldung.querySelector("[data-ja]").onclick = e => {
      e.stopPropagation();
      W.melde("");
      f();
    };
  };
  meldung.addEventListener("click", e => e.target.closest("button") && W.melde(""));

  /* ---------- Laden, ändern, zurücknehmen ---------- */
  const anfang = () => {
    const b = typeof s.bank == "string" ? DATENBANKEN[s.bank] : s.bank || {};
    const j = typeof b == "function" ? b() : b;
    const B = new D.Bank(j);
    if (s.nur) B.tabellen = B.tabellen.filter(t => s.nur.some(n => D.gleichName(n, t.name)));
    return B.json();
  };
  const stand = () => ({ j: W.bank.json(), st: D.kopie(W.st), teil: W.teil });
  const setze = a => {
    W.bank = new D.Bank(a.j);
    W.st = a.st || {};
    TEILE.forEach(t => {
      W.st[t] = { ...D.TEILE[t].neu(W), ...(a.st?.[t] || D.kopie(s.start?.[t] || {})) };
    });
    W.teil = TEILE.includes(a.teil) ? a.teil : TEILE[0];
  };
  const merke = () => {
    if (ort) DATENSTAND.arbeit[ort] = { ...stand(), antworten: W.antworten, gezeigt: W.gezeigt };
    merkeFrei?.(W);
  };
  W.stand = stand;
  W.merke = merke;
  W.setze = a => {
    setze(a);
    W.rueck.length = 0;
    W.male();
  };
  const rueckKnopf = () => (q('[data-a="zurueck"]').disabled = !W.rueck.length);
  W.tu = (f, { still } = {}) => {
    const alt = stand();
    try {
      f();
    } catch (e) {
      W.bank = new D.Bank(alt.j);
      W.st = alt.st;
      W.male();
      W.melde(e);
      return false;
    }
    W.rueck.push(alt);
    if (W.rueck.length > 40) W.rueck.shift();
    if (!still) W.melde("");
    W.male();
    W.pruefe();
    merke();
    return true;
  };

  /* ---------- Zeichnen ---------- */
  W.male = () => {
    el.querySelectorAll("[data-teil]").forEach(k => k.setAttribute("aria-pressed", k.dataset.teil == W.teil));
    rueckKnopf();
    const alt = q(".dw-raum");
    const fokus = alt.contains(document.activeElement) ? document.activeElement : null;
    const k = fokus?.dataset.k;
    const von = k && fokus.selectionStart;
    const rollt = [...alt.querySelectorAll("[data-rollt]")].map(r => [
      r.dataset.rollt,
      r.scrollTop,
      r.scrollLeft,
    ]);
    const raum = alt.cloneNode(false); // alte Knöpfe ganz vergessen
    raum.className = "dw-raum t-" + W.teil;
    alt.replaceWith(raum);
    const T = D.TEILE[W.teil];
    raum.innerHTML = T.html(W.st[W.teil], W);
    T.an(raum, W.st[W.teil], W);
    rollt.forEach(([n, o, l]) => {
      const r = raum.querySelector(`[data-rollt="${n}"]`);
      if (r) [r.scrollTop, r.scrollLeft] = [o, l];
    });
    if (k) {
      const f = raum.querySelector(`[data-k="${CSS.escape(k)}"]`);
      if (f) {
        f.focus({ preventScroll: true });
        try {
          if (von != null) f.setSelectionRange(von, von);
        } catch {
          // Auswahllisten und Häkchen haben keinen Cursor
        }
      }
    }
  };
  W.oeffne = (teil, aendere) => {
    W.teil = teil;
    aendere?.(W.st[teil]);
    W.melde("");
    W.male();
    merke();
  };
  q(".dw-leiste").addEventListener("click", e => {
    const k = e.target.closest("button");
    if (!k) return;
    if (k.dataset.teil) return W.oeffne(k.dataset.teil);
    if (k.dataset.a == "zurueck") {
      const a = W.rueck.pop();
      if (!a) return;
      setze(a);
      W.melde("");
      W.male();
      W.pruefe();
      merke();
    }
    if (k.dataset.a == "vorn") vonVorn();
  });

  /* ---------- Auftrag ---------- */
  const zeige = li => {
    const A = q(".dw-auftrag");
    if (!li || A.scrollHeight <= A.clientHeight + 4) return;
    const [a, b] = [A.getBoundingClientRect(), li.getBoundingClientRect()];
    if (b.top < a.top + 6 || b.bottom > a.bottom - 6)
      A.scrollTo({
        top: A.scrollTop + b.top - a.top - 12,
        behavior: matchMedia("(prefers-reduced-motion:reduce)").matches ? "auto" : "smooth",
      });
  };
  W.offen = [];
  // Im geöffneten Tipp steht auch, was gerade noch fehlt
  const offen = (li, i) => {
    const p = li.querySelector(".dw-offen");
    if (!p || p.parentElement.hidden) return;
    const satz = ZIELE[i].abfrage ? false : D.stand(W, ZIELE[i], i);
    p.textContent = typeof satz == "string" ? satz : "";
  };
  W.pruefe = () => {
    if (!ZIELE.length || !W.bank) return;
    const J = ZIELE.map((z, i) => {
      if (W.antworten["b" + i]) return true;
      const ok = D.erledigt(W, z, i);
      // Was man herausgefunden hat, gilt für immer. Was man gebaut hat, muss auch da bleiben
      if (ok && (z.abfrage || z.bleibt)) W.antworten["b" + i] = true;
      return ok;
    });
    const Z = [...q(".dw-ziele").children];
    Z.forEach((li, i) => {
      li.classList.toggle("ok", J[i]);
      offen(li, i);
      const w = li.querySelector(".dw-woran");
      if (J[i]) w.hidden = true;
    });
    W.offen = J.flatMap((ok, i) => (ok ? [] : [i]));
    W.fertig = !W.offen.length;
    const f = q(".dw-fertig");
    f.hidden = !W.fertig;
    const da = J.filter(Boolean).length;
    W.neu = da > (W.da || 0);
    const zu = W.fertig ? f : da > (W.da || 0) ? Z[J.indexOf(false)] : null;
    W.da = da;
    if (!W.fertig && zu) zeige(zu);
    if (!W.fertig) return;
    f.innerHTML = W.gezeigt
      ? "So sieht die Lösung aus. Mit „Von vorn“ kannst du es selbst probieren."
      : `<b>Alles erledigt!</b> ${s.ende || ""}`;
    zeige(f);
    if (W.gezeigt) return;
    if (ort) DATENSTAND.sterne[ort] = 1;
    DATENSTAND.merken();
    merke();
    gut();
  };
  // Satz am ersten offenen Auftrag: Woran liegt es noch?
  W.woran = (i, t) => {
    const w = q(".dw-ziele").children[i]?.querySelector(".dw-woran");
    if (!w) return;
    w.hidden = !t;
    w.innerHTML = t || "";
    if (t) zeige(w.closest("li"));
  };
  const auftrag = q(".dw-auftrag");
  auftrag.addEventListener("click", e => {
    const t = e.target.closest("[data-t]");
    if (t) {
      const p = t.nextElementSibling;
      p.hidden = !p.hidden;
      t.setAttribute("aria-expanded", !p.hidden);
      offen(t.closest("li"), +t.dataset.t);
    }
    const f = e.target.closest("[data-f]");
    if (f) {
      const [i, j] = f.dataset.f.split(".");
      const ok = ZIELE[i].frage[j].startsWith("*");
      f.parentElement.querySelectorAll("button").forEach(k => k.classList.remove("ja", "nein"));
      f.classList.add(ok ? "ja" : "nein");
      W.antworten[i] = ok;
      W.pruefe();
      merke();
    }
  });
  auftrag.addEventListener("submit", e => {
    e.preventDefault();
    const i = +e.target.dataset.a;
    const feld = e.target.querySelector("input");
    const z = ZIELE[i];
    const glatt = t =>
      D.klein(t)
        .replace(/[\s.„“"'!]/g, "")
        .replace(/uhr$/, "");
    const ok = [].concat(z.antwort).some(a => glatt(a) == glatt(feld.value));
    feld.classList.toggle("ja", ok);
    feld.classList.toggle("nein", !ok && !!feld.value.trim());
    W.antworten[i] = ok;
    W.woran(i, ok || !feld.value.trim() ? "" : z.falsch || "Das ist es noch nicht.");
    W.pruefe();
    merke();
  });

  /* ---------- Von vorn, Lösung ---------- */
  const beginne = () => {
    W.da = 0;
    W.melde("");
    W.male();
    W.pruefe();
  };
  const vonVorn = () => {
    W.rueck.length = 0;
    Object.assign(W, { antworten: {}, gezeigt: false });
    el.querySelectorAll(".dw-frage button, .dw-antwort input").forEach(k => k.classList.remove("ja", "nein"));
    el.querySelectorAll(".dw-antwort input").forEach(k => (k.value = ""));
    el.querySelectorAll(".dw-woran").forEach(w => (w.hidden = true));
    setze({ j: anfang() });
    beginne();
    merke();
  };
  W.vonVorn = vonVorn;
  // zaehlt: die Tests lassen die eingebaute Lösung gelten
  el.loese = zaehlt => {
    vonVorn();
    W.gezeigt = !zaehlt;
    W.tu(() => s.loesung?.(W, D));
    ZIELE.forEach((z, i) => {
      if (z.frage || z.antwort) W.antworten[i] = true;
      if (z.frage) q(`[data-f="${i}.${z.frage.findIndex(f => f.startsWith("*"))}"]`).classList.add("ja");
      if (z.antwort) q(`[data-a="${i}"] input`).value = [].concat(z.antwort)[0];
    });
    W.pruefe();
    merke();
  };
  el.werk = W;

  /* ---------- Breite messen: Die Werkstatt steht mal neben Word und mal auf dem Tablet ---------- */
  const messe = () => {
    const b = el.clientWidth;
    el.dataset.b = b >= 1040 ? "breit" : b >= 700 ? "mittel" : "schmal";
  };
  if (typeof ResizeObserver != "undefined") new ResizeObserver(messe).observe(el);
  messe();

  const alt = ort && DATENSTAND.arbeit[ort];
  try {
    if (alt && !alt.j?.tabellen) throw new Error("ohne Tabellen");
    setze(alt || { j: anfang() });
    if (alt) Object.assign(W, { antworten: alt.antworten || {}, gezeigt: !!alt.gezeigt });
    beginne();
  } catch (e) {
    // Eine gemerkte Datenbank kann aus einer älteren Fassung der Aufgabe stammen. Passt sie nicht mehr, geht es von vorn los
    if (!alt) throw e;
    console.warn("Gemerkte Datenbank passt nicht mehr:", e);
    vonVorn();
  }
  return W;
};

/* Tablet quer: Die Bildschirmtastatur verdeckt die untere Hälfte. Solange sie offen ist, füllen Auftrag und Arbeitsfläche
   den freien Teil (Klasse dw-tastatur, siehe daten.css) */
{
  const sicht = window.visualViewport;
  const wurzel = document.documentElement;
  const richte = () => {
    const f = document.activeElement;
    const tippt =
      f?.matches("textarea, input:not([type=checkbox], [type=radio], [type=range])") && f.closest(".dw");
    const auf = !!tippt && wurzel.clientHeight - sicht.height * sicht.scale > 140;
    wurzel.classList.toggle("dw-tastatur", auf);
    if (!auf) return;
    wurzel.style.setProperty("--frei", Math.round(sicht.height) + "px");
    wurzel.style.setProperty("--oben", Math.round(sicht.offsetTop) + "px");
    f.scrollIntoView({ block: "nearest" });
  };
  if (sicht) {
    ["resize", "scroll"].forEach(n => sicht.addEventListener(n, richte));
    ["focusin", "focusout"].forEach(n => document.addEventListener(n, () => setTimeout(richte, 50)));
  }
}
