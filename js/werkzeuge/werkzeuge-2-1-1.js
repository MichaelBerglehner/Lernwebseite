/* Spiele für Modul 2.1.1 (Textverarbeitung I: Pola bleibt cool), erster Teil: alles rund um das Blatt.
   Die Spiele zu Briefen, E-Mails und Bewerbungen stehen in werkzeuge-2-1-1-briefe.js.

   pola-blatt      Ein Schriftstück zum Anklicken. Was hinter art steht, legt das Spiel fest:
                     "fehler"  Fehler finden. fehler: { a: [Name, Erklärung, verbesserter Text] }. Kommt a im Schriftstück
                               mehrmals vor, darf der Text eine Liste sein: je Stelle ein Text
                     "finde"   Teile zeigen. teile: { a: [Name, Erklärung] }, fragen: [[Frage, "a"], …]
                     "marker"  mit Farben markieren. farben: [Name, …], im Text steht die Nummer der Farbe ab 0
                   html ist das Schriftstück. {{a|Text}} lässt sich anklicken, {{|Text}} auch, ist aber in Ordnung.
                   sorte: Aussehen (aushang, flyer, mail, anzeige, blatt). marken: true zeigt auf Wunsch ¶ und ·
                   <i class="po-m">·</i> ist nur mit eingeblendeten Zeichen zu sehen.
   pola-lineal     Tabstopps setzen. runden: [{ t, zeilen: [["Vanille", "1,80 €"], …], soll: [{ pos, art, fuell }], start, ende }]
                   Mit vergleich: true die Vorführung „Leerzeichen gegen Tabulator“: zeilen, schriften [[Name, CSS], …]
   pola-falten     Ein Blatt zum Flyer falten und jede Seite an den richtigen Platz legen. Alles steht fest
   pola-umbruch    Welcher Umbruch passt? runden: [{ t, spalten, teile: [[Überschrift, Zeilen], …], vor, richtig, warum }]
   pola-textfeld   Textfelder verschieben und gestalten wie mit {Formformat}. Alles steht fest
   pola-ebenen     Liste mit Tab und Umschalt + Tab gliedern. runden: [{ t, art: "punkt" oder "nummer", liste: [[Text, Ebene], …] }]
   pola-felder     Feld oder fester Text? stellen: [{ wo, vor, art, fest, feld, soll, warum }]
   pola-kugel      Zwei Antworten, die richtige wird eine Kugel auf dem Turm. frage, fragen: [[richtig, falsch, Regel], …]

   In den Inhalten heißt der Schritt { art: "spiel", name: "pola-kugel", daten: {...} }. In allen Texten wird
   {Start > Schriftart} als Klickweg gezeigt.
   Die Bausteine kommen aus spielkasten.js, das Aussehen steht in css/pola-werkzeuge.css. */
const POLASPIEL = (() => {
  const FIG = "bilder/figuren/";
  const B = "bilder/pola/";
  const klemme = (x, a, b) => Math.min(b, Math.max(a, x));
  // Figur mit Sprechblase über einem Spiel
  const ruf = (wer, text) =>
    `<div class="po-ruf"><img src="${FIG}${wer}.svg" alt=""><p class="po-blase">${text}</p></div>`;
  const sag = (el, text, wer) => {
    el.querySelector(".po-blase").innerHTML = text;
    if (wer) el.querySelector(".po-ruf img").src = `${FIG}${wer}.svg`;
  };
  // Klick, Enter und Leertaste auf einem Teil des Schriftstücks
  const waehlbar = (el, wahl, f) => {
    el.addEventListener("click", e => {
      const t = e.target.closest(wahl);
      if (t && el.contains(t)) f(t, e);
    });
    el.addEventListener("keydown", e => {
      if (e.key != "Enter" && e.key != " ") return;
      const t = e.target.closest(wahl);
      if (!t || t.tagName == "BUTTON") return;
      e.preventDefault();
      e.stopPropagation();
      f(t, e);
    });
  };
  // Spiel anmelden. {Start > Zentriert} wird in allen Texten zum Klickweg, nur nicht in html: Dort stehen {{Stellen}}
  const klar = d => {
    const { html, ...rest } = d || {};
    return { ...DATEICHECK.ueberall(rest), html };
  };
  const neu = (name, o) =>
    SPIELKASTEN("w21", name, {
      ...o,
      tipps: d => o.tipps(klar(d)).map(DATEICHECK.weg),
      bau: (el, d, gut, k) => o.bau(el, klar(d), gut, k),
    });
  return { FIG, B, klemme, ruf, sag, waehlbar, neu };
})();

/* ---------- Ein Schriftstück zum Anklicken ---------- */
POLASPIEL.neu("pola-blatt", {
  titel: "Schau genau hin",
  tipps: d => [
    d.art == "fehler"
      ? `${d.marken ? "Drück zuerst auf ¶. Dann siehst du auch Leerzeichen und Absatzmarken. " : ""}Lies Zeile für Zeile und frag dich jedes Mal: Würde ich das so abschicken?`
      : d.art == "marker"
        ? "Wähle zuerst eine Farbe und klicke dann auf die Textstellen. Ein zweiter Klick nimmt die Farbe wieder weg."
        : "Lies die Frage zweimal. Klicke dann auf die Stelle im Schriftstück, an der die Antwort steht.",
  ],
  bau(el, d, gut, k) {
    const teil = (i, t) =>
      `<span class="po-t" role="button" tabindex="0" data-i="${i}">${t.replace(/<\/?p>/g, "")}</span>`;
    const html = d.html.replace(/\{\{([^|}]*)\|([\s\S]*?)\}\}/g, (_, i, t) => teil(i, t));
    const marken = d.marken
      ? '<button type="button" class="hell po-zeigen" aria-pressed="false">¶ einblenden</button>'
      : "";
    el.innerHTML = `<div class="po-pruef po-weit"><div class="po-tisch"><div class="po-papier po-art-${d.sorte || "blatt"}">${html}</div></div><div class="po-neben">${marken}<div class="po-kopf"></div><ul class="po-funde"></ul></div></div>${k.fuss(0, "")}`;
    const q = s => el.querySelector(s);
    const papier = q(".po-papier");
    const T = [...el.querySelectorAll(".po-t")];
    const funde = q(".po-funde");
    // Der neueste Fund ist aufgeklappt, die älteren zeigen nur ihren Namen. So passt die Liste ohne Scrollen hin
    const fund = (i, [name, warum]) => {
      if ([...funde.children].some(x => x.dataset.i == i)) return;
      funde.querySelectorAll("details").forEach(x => (x.open = false));
      funde.insertAdjacentHTML(
        "afterbegin",
        `<li data-i="${i}"><details open><summary>${name}</summary>${warum}</details></li>`,
      );
    };
    if (d.marken) {
      q(".po-zeigen").onclick = e => {
        const an = papier.classList.toggle("marken");
        e.target.setAttribute("aria-pressed", an);
        e.target.textContent = an ? "¶ ausblenden" : "¶ einblenden";
      };
    }
    ({ fehler, finde, marker })[d.art]();

    function fehler() {
      const N = Object.keys(d.fehler).length;
      const da = new Set();
      let daneben = 0;
      const kopf = () =>
        (q(".po-kopf").innerHTML =
          `<b>${da.size} von ${N}</b> Fehlern gefunden<span class="po-balken"><i style="width:${(da.size / N) * 100}%"></i></span>`);
      kopf();
      k.melde(d.frage || "Klicke auf alles, was nicht stimmt.");
      POLASPIEL.waehlbar(papier, ".po-t", t => {
        const i = t.dataset.i;
        if (t.classList.contains("heil")) return;
        if (!d.fehler[i]) {
          daneben++;
          t.classList.remove("wackel");
          t.getBoundingClientRect();
          t.classList.add("wackel");
          return k.melde("Hier ist alles in Ordnung. Such weiter.", "nein");
        }
        const neu = d.fehler[i][2];
        da.add(i);
        // Derselbe Fehler kann aus mehreren Stücken bestehen. Ist neu eine Liste, bekommt jedes Stück seinen Text,
        // sonst nur das erste, und die anderen verschwinden
        T.filter(x => x.dataset.i == i).forEach((x, n) => {
          x.classList.add("heil");
          if (neu !== undefined) x.innerHTML = [neu].flat()[n] || "";
        });
        fund(i, d.fehler[i]);
        kopf();
        if (da.size < N) return k.melde("Gefunden und verbessert!", "ja");
        k.melde(`${k.sterne(1 - daneben / (N * 1.6))} ${d.ende || "Alles gefunden. So kann es raus!"}`, "ja");
        gut();
      });
    }

    function finde() {
      const F = [...d.fragen];
      let n = 0;
      let daneben = 0;
      const zeig = () => {
        q(".po-kopf").innerHTML =
          n < F.length
            ? `<small>Frage ${n + 1} von ${F.length}</small><b class="po-frage">${F[n][0]}</b>`
            : "<b>Alle Teile gefunden!</b>";
      };
      zeig();
      k.melde("Klicke im Schriftstück auf die richtige Stelle.");
      POLASPIEL.waehlbar(papier, ".po-t", t => {
        if (n >= F.length) return;
        const i = t.dataset.i;
        if (i != F[n][1]) {
          daneben++;
          t.classList.remove("wackel");
          t.getBoundingClientRect();
          t.classList.add("wackel");
          return k.melde(`Nein, das ist etwas anderes: <b>${d.teile[i][0]}</b>.`, "nein");
        }
        T.forEach(x => x.classList.toggle("jetzt", x.dataset.i == i));
        fund(i, d.teile[i]);
        n++;
        zeig();
        if (n < F.length) return k.melde("Richtig!", "ja");
        k.melde(
          `${k.sterne(1 - daneben / (F.length * 1.3))} ${d.ende || "Jetzt kennst du alle Teile."}`,
          "ja",
        );
        gut();
      });
    }

    function marker() {
      let farbe = 0;
      const F = d.farben;
      q(".po-kopf").innerHTML = `<div class="po-stifte" role="group" aria-label="Farbe">${F.map(
        (n, i) => `<button type="button" data-f="${i}" class="f${i}" aria-pressed="${!i}">${n}</button>`,
      ).join("")}</div>`;
      funde.remove();
      k.melde(d.frage || "Wähle eine Farbe und klicke dann auf die passenden Stellen.");
      el.querySelector(".sp-fuss").insertAdjacentHTML(
        "beforeend",
        '<button type="button" class="po-pr">Prüfen</button>',
      );
      const S = [...el.querySelectorAll("[data-f]")];
      S.forEach(
        b =>
          (b.onclick = () => {
            farbe = +b.dataset.f;
            S.forEach(x => x.setAttribute("aria-pressed", x == b));
          }),
      );
      let fertig = false;
      let versuch = 0;
      POLASPIEL.waehlbar(papier, ".po-t", t => {
        if (fertig) return;
        t.classList.remove("nein");
        const gleich = t.dataset.f == farbe;
        if (gleich) delete t.dataset.f;
        else t.dataset.f = farbe;
      });
      q(".po-pr").onclick = () => {
        if (fertig) return;
        versuch++;
        const falsch = T.filter(t =>
          t.dataset.i === "" ? t.dataset.f !== undefined : t.dataset.f != t.dataset.i,
        );
        T.forEach(t => t.classList.toggle("nein", falsch.includes(t) && t.dataset.f !== undefined));
        const offen = falsch.filter(t => t.dataset.f === undefined).length;
        const verkehrt = falsch.length - offen;
        if (!falsch.length) {
          fertig = true;
          q(".po-pr").remove();
          k.melde(`${k.sterne(1.1 - versuch * 0.15)} ${d.ende}`, "ja");
          return gut();
        }
        k.melde(
          [
            verkehrt &&
              `${verkehrt} ${verkehrt == 1 ? "Stelle hat" : "Stellen haben"} die falsche Farbe (rot umrandet).`,
            offen && `${offen} ${offen == 1 ? "Stelle fehlt" : "Stellen fehlen"} noch.`,
          ]
            .filter(Boolean)
            .join(" "),
          "nein",
        );
      };
    }
  },
});

/* ---------- Tabstopps am Lineal ---------- */
POLASPIEL.neu("pola-lineal", {
  titel: "Das Lineal",
  tipps: d =>
    d.vergleich
      ? ["Achte auf das Komma. Steht es noch genau unter dem Komma darüber?"]
      : [
          "Wähle zuerst die Ausrichtung, dann klickst du ins Lineal. Einen Tabstopp kannst du mit der Maus verschieben. Ziehst du ihn nach unten weg, ist er gelöscht.",
          "Der blasse Text zeigt, wo alles hinsoll. Steht er genau unter deinem Text, stimmt der Tabstopp.",
        ],
  bau(el, d, gut, k) {
    const CM = 16; // so breit ist der Textbereich auf einem A4-Blatt mit 2,5 cm Rand
    const STANDARD = 1.25; // ohne eigenen Tabstopp springt Word alle 1,25 cm weiter
    const ARTEN = {
      links: ["Links", "M5 3v13h11"],
      mitte: ["Zentriert", "M3 16h16M11 3v13"],
      rechts: ["Rechts", "M17 3v13H6"],
      dezimal: ["Dezimal", "M3 16h16M11 3v13M16 9.5h.01"],
    };
    const symbol = a =>
      `<svg viewBox="0 0 22 20" aria-hidden="true"><path d="${ARTEN[a][1]}" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round"/></svg>`;
    const zahl = n => String(Math.round(n * 4) / 4).replace(".", ",");
    if (d.vergleich) return vergleich();

    let n = 0;
    let patzer = 0;
    let tabs = [];
    let art = "links";
    let fuell = false;
    let fertig = false;
    const R = () => d.runden[n];
    el.innerHTML = `<div class="po-lineal">${POLASPIEL.ruf("pola-zeigt", "")}<div class="po-wahl"><div role="group" aria-label="Ausrichtung">${Object.entries(
      ARTEN,
    )
      .map(([a, [t]]) => `<button type="button" data-art="${a}" title="${t}">${symbol(a)}${t}</button>`)
      .join(
        "",
      )}</div><div role="group" aria-label="Füllzeichen"><button type="button" data-fuell="">ohne Punkte</button><button type="button" data-fuell="1">mit Punkten …</button></div><button type="button" class="hell po-leeren">Alle löschen</button></div><div class="po-seite"><div class="po-skala" aria-label="Lineal. Klicken setzt einen Tabstopp"></div><div class="po-text"></div></div></div>${k.fuss(d.runden.length, "")}`;
    const q = s => el.querySelector(s);
    const skala = q(".po-skala");
    const text = q(".po-text");
    const messer = document.createElement("canvas").getContext("2d");
    const einheit = () => skala.clientWidth / CM; // Punkte je Zentimeter

    // So rechnet Word: Jeder Tabulator springt zum nächsten Tabstopp rechts vom Text
    function lage(zeile, T) {
      const E = einheit();
      messer.font = getComputedStyle(text).font;
      const w = t => messer.measureText(t).width / E;
      const aus = [];
      let x = 0;
      zeile.forEach((t, i) => {
        let punkte = null;
        if (i) {
          const ab = x;
          const s = T.find(s => s.pos > x + 0.05);
          if (!s) x = (Math.floor(x / STANDARD + 0.02) + 1) * STANDARD;
          else {
            const vorKomma = s.art == "dezimal" && t.includes(",") ? w(t.slice(0, t.indexOf(","))) : w(t);
            const weg = { links: 0, mitte: w(t) / 2, rechts: w(t), dezimal: vorKomma }[s.art];
            x = Math.max(ab, s.pos - weg);
            if (s.fuell) punkte = [ab + 0.08, x - 0.08];
          }
          aus.push({ tab: [ab, x], punkte });
        }
        aus.push({ t, x });
        x += w(t);
      });
      return aus;
    }
    const zeichne = (T, geist) =>
      R()
        .zeilen.map(
          z =>
            `<p>${lage(z, T)
              .map(s =>
                s.t !== undefined
                  ? `<span style="left:${((s.x / CM) * 100).toFixed(2)}%">${s.t}</span>`
                  : (s.punkte
                      ? `<i class="po-punkte" style="left:${((s.punkte[0] / CM) * 100).toFixed(2)}%;width:${((Math.max(0, s.punkte[1] - s.punkte[0]) / CM) * 100).toFixed(2)}%"></i>`
                      : "") +
                    (geist
                      ? ""
                      : `<i class="po-pfeil" style="left:${((s.tab[0] / CM) * 100).toFixed(2)}%;width:${(((s.tab[1] - s.tab[0]) / CM) * 100).toFixed(2)}%">→</i>`),
              )
              .join("")}</p>`,
        )
        .join("");

    function zeig() {
      tabs.sort((a, b) => a.pos - b.pos);
      const striche = Array.from({ length: CM * 2 + 1 }, (_, i) => {
        const x = (i / (CM * 2)) * 100;
        return i % 2
          ? `<i style="left:${x}%"></i>`
          : `<i class="gross" style="left:${x}%"></i><b style="left:${x}%">${i / 2 || ""}</b>`;
      }).join("");
      skala.innerHTML =
        striche +
        tabs
          .map(
            (t, i) =>
              `<button type="button" class="po-stopp" data-i="${i}" style="left:${(t.pos / CM) * 100}%" aria-label="Tabstopp ${ARTEN[t.art][0]} bei ${zahl(t.pos)} cm${t.fuell ? " mit Punkten" : ""}. Mit den Pfeiltasten verschieben, mit Entf löschen">${symbol(t.art)}</button>`,
          )
          .join("");
      text.innerHTML = `<div class="po-geist" aria-hidden="true">${zeichne(R().soll, true)}</div><div class="po-echt">${zeichne(tabs)}</div>`;
      el.querySelectorAll("[data-art]").forEach(b => b.setAttribute("aria-pressed", b.dataset.art == art));
      el.querySelectorAll("[data-fuell]").forEach(b =>
        b.setAttribute("aria-pressed", !!b.dataset.fuell == fuell),
      );
    }

    const nah = (a, b) => Math.abs(a.pos - b.pos) <= 0.3;
    function pruefe() {
      if (fertig) return;
      const S = R().soll;
      if (tabs.length > S.length)
        return k.melde(
          `${tabs.length} Tabstopps sind zu viele, du brauchst ${S.length == 1 ? "nur einen" : S.length}. Zieh einen nach unten aus dem Lineal.`,
          "nein",
        );
      for (const [i, s] of S.entries()) {
        const t = tabs.find(t => nah(t, s)) || tabs[i];
        if (!t) return k.melde(i ? "Der erste stimmt. Jetzt fehlt noch einer." : "");
        if (t.art != s.art) {
          patzer++;
          return k.melde(
            `Dieser Tabstopp ist ${ARTEN[t.art][0].toLowerCase()} ausgerichtet. Schau auf den blassen Text: Welche Kante steht gerade untereinander?`,
            "nein",
          );
        }
        if (!nah(t, s))
          return k.melde(
            `Die Ausrichtung passt. Schieb ihn noch ein Stück nach ${t.pos < s.pos ? "rechts" : "links"}.`,
          );
        if (!!t.fuell != !!s.fuell)
          return k.melde(
            s.fuell ? "Fast! Es fehlen noch die Punkte." : "Hier braucht es keine Punkte.",
            "nein",
          );
      }
      fertig = true;
      tabs = S.map(s => ({ ...s }));
      zeig();
      k.stand(n + 1);
      if (n + 1 == d.runden.length) {
        k.melde(`${k.sterne(1 - patzer / 9)} ${d.ende}`, "ja");
        return gut();
      }
      k.melde(R().ende || "Sitzt genau!", "ja");
      k.weiter("Weiter", () => {
        n++;
        neu();
      });
    }
    function neu() {
      fertig = false;
      tabs = (R().start || []).map(s => ({ ...s }));
      art = R().art || "links";
      fuell = false;
      POLASPIEL.sag(el, R().t);
      k.melde("");
      zeig();
    }

    el.querySelector(".po-wahl").onclick = e => {
      const b = e.target.closest("button");
      if (!b || fertig) return;
      if (b.dataset.art) art = b.dataset.art;
      else if (b.dataset.fuell !== undefined) {
        fuell = !!b.dataset.fuell;
        // Punkte gelten wie in Word für den Tabstopp, der schon da ist
        if (tabs.length) tabs[tabs.length - 1].fuell = fuell;
      } else tabs = [];
      zeig();
      if (tabs.length) pruefe();
    };
    // Links und rechts vom Lineal ist ein weißer Rand. Die Seite kann vergrößert sein, deshalb f
    const stelle = e => {
      const r = skala.getBoundingClientRect();
      const f = r.width / skala.offsetWidth;
      const x = (e.clientX - r.left) / f - skala.clientLeft;
      return POLASPIEL.klemme(Math.round((x / skala.clientWidth) * CM * 4) / 4, 0.25, CM);
    };
    skala.onpointerdown = e => {
      if (fertig || e.button) return;
      e.preventDefault();
      const b = e.target.closest(".po-stopp");
      let t = b && tabs[b.dataset.i];
      if (!t) {
        if (tabs.length >= 5) return;
        t = { pos: stelle(e), art, fuell };
        tabs.push(t);
      }
      zeig();
      const rand = skala.getBoundingClientRect();
      const weg = e => e.clientY > rand.bottom + 46;
      const zieh = e => {
        t.pos = stelle(e);
        zeig();
        skala
          .querySelectorAll(".po-stopp")
          .forEach(x => x.classList.toggle("po-fort", tabs[x.dataset.i] == t && weg(e)));
      };
      const los = e => {
        removeEventListener("pointermove", zieh);
        removeEventListener("pointerup", los);
        removeEventListener("pointercancel", los);
        if (e.type == "pointerup" && weg(e)) tabs = tabs.filter(x => x != t);
        zeig();
        pruefe();
      };
      addEventListener("pointermove", zieh);
      addEventListener("pointerup", los);
      addEventListener("pointercancel", los);
    };
    skala.onkeydown = e => {
      const b = e.target.closest(".po-stopp");
      const schritt = { ArrowLeft: -0.25, ArrowRight: 0.25 }[e.key];
      if (!b || (!schritt && e.key != "Delete" && e.key != "Backspace")) return;
      e.preventDefault();
      e.stopPropagation(); // sonst blättern die Pfeiltasten um, auch gleich nach dem letzten Schritt
      if (fertig) return;
      const t = tabs[b.dataset.i];
      if (schritt) t.pos = POLASPIEL.klemme(t.pos + schritt, 0.25, CM);
      else tabs = tabs.filter(x => x != t);
      zeig();
      const jetzt = Math.max(0, tabs.indexOf(t));
      pruefe();
      skala.querySelector(`[data-i="${jetzt}"]`)?.focus();
    };
    new ResizeObserver(() => text.isConnected && skala.clientWidth && zeig()).observe(skala);
    neu();

    function vergleich() {
      const gesehen = new Set();
      const S = d.schriften;
      // So viele Leerzeichen hat Pit gebraucht, bis in der ersten Schrift alle Kommas untereinanderstanden
      const messer = document.createElement("canvas").getContext("2d");
      messer.font = `100px ${S[0][1]}`;
      const w = t => messer.measureText(t).width;
      const leer = ([a, b]) => Math.round((1150 - w(a) - w(b.split(",")[0])) / w(" "));
      const alle = d.zeilen.reduce((n, z) => n + leer(z), 0);
      el.innerHTML = `<div class="po-vergleich"><section><h4>Pit: ${alle}-mal Leertaste</h4><div class="po-zettel" data-w="leer"></div></section><section><h4>Pola: ${d.zeilen.length}-mal Tab</h4><div class="po-zettel" data-w="tab"></div></section></div><div class="sp-wahl po-schriften" role="group" aria-label="Schriftart">${S.map(([t], i) => `<button type="button" data-s="${i}">${t}</button>`).join("")}</div>${k.fuss(S.length, "Die Karte ist fertig. Jetzt will Pola nur noch die Schriftart ändern. Probier alle aus!")}`;
      const schrift = i => {
        el.querySelectorAll(".po-zettel").forEach(z => (z.style.fontFamily = S[i][1]));
        el.querySelectorAll("[data-s]").forEach(b => b.setAttribute("aria-pressed", b.dataset.s == i));
      };
      el.querySelector('[data-w="leer"]').innerHTML = d.zeilen
        .map(([a, b]) => `<p>${a}${" ".repeat(leer([a, b]))}${b.replace(/ /g, "\u00a0")}</p>`)
        .join("");
      el.querySelector('[data-w="tab"]').innerHTML = d.zeilen
        .map(([a, b]) => `<p>${a}<i></i><span>${b.replace(/,(.*)/, ",<u>$1</u>")}</span></p>`)
        .join("");
      schrift(0);
      gesehen.add(0);
      k.stand(1);
      el.querySelector(".po-schriften").onclick = e => {
        const b = e.target.closest("button");
        if (!b) return;
        schrift(b.dataset.s);
        gesehen.add(+b.dataset.s);
        k.stand(gesehen.size);
        if (gesehen.size < S.length)
          return k.melde(
            +b.dataset.s ? "Links rutscht alles durcheinander. Rechts nicht." : "So sah es bei Pit aus.",
          );
        k.melde(d.ende, "ja");
        gut();
      };
    }
  },
});

/* ---------- Der Faltflyer ---------- */
POLASPIEL.neu("pola-falten", {
  titel: "Falten",
  tipps: () => [
    "Nimm ein echtes Blatt, leg es quer und falte es: zuerst das rechte Drittel nach innen, dann das linke darüber. Schreib auf jede Seite eine Nummer und klapp es wieder auf.",
    "Auf der Außenseite liegt die Titelseite ganz rechts. Die Rückseite ist in der Mitte.",
  ],
  bau(el, d, gut, k) {
    // Plätze: a1 bis a3 ist Seite 1 in Word (außen), i1 bis i3 ist Seite 2 (innen). Jeweils von links nach rechts
    const SEITEN = {
      titel: ["Titel", "<b>Kalte Flosse</b>Eröffnung am 8. Mai", "a3"],
      rueck: ["Adresse", "<b>So findest du uns</b>mit Karte", "a2"],
      klappe: ["Gutschein", "<b>Psst!</b>Eine Kugel gratis", "a1"],
      innen1: ["Bild, Teil 1", "", "i1"],
      innen2: ["Bild, Teil 2", "", "i2"],
      innen3: ["Bild, Teil 3", "", "i3"],
    };
    const PLATZ = {
      a1: "wird eingeklappt",
      a2: "liegt hinten",
      a3: "liegt vorn",
      i1: "innen links",
      i2: "innen in der Mitte",
      i3: "innen rechts",
    };
    const ORT = Object.fromEntries(Object.entries(SEITEN).map(([s, x]) => [x[2], s]));
    const L = {};
    let hand = null;
    let fertig = false;
    let versuch = 0;
    const karte = (s, kl = "") => (s ? `<span class="po-teil po-s-${s} ${kl}">${SEITEN[s][1]}</span>` : "");
    el.innerHTML = `<div class="po-falten po-weit"><div class="po-boegen">${[
      ["a", "Seite 1 in Word (außen)"],
      ["i", "Seite 2 in Word (innen)"],
    ]
      .map(
        ([b, t]) =>
          `<figure><figcaption>${t}</figcaption><div class="po-bogen">${[1, 2, 3].map(i => `<button type="button" class="po-platz" data-p="${b}${i}"></button>`).join("")}</div></figure>`,
      )
      .join(
        "",
      )}</div><div class="po-modell"><div class="po-raum"><div class="po-flyer"><div class="po-fl mitte"><div class="vorn" data-f="i2"></div><div class="hinten" data-f="a2"></div></div><div class="po-fl links"><div class="vorn" data-f="i1"></div><div class="hinten" data-f="a3"></div></div><div class="po-fl rechts"><div class="vorn" data-f="i3"></div><div class="hinten" data-f="a1"></div></div></div></div><div class="po-klappen"><button type="button" class="po-los">Falten!</button><button type="button" class="hell po-auf" disabled>Aufklappen</button><button type="button" class="hell po-um" disabled>Umdrehen</button></div></div><div class="po-karten" role="group" aria-label="Seiten zum Verteilen"></div></div>${k.fuss(0, "Nimm eine Karte und leg sie auf einen Platz. Wenn alle liegen, wird gefaltet.")}`;
    const q = s => el.querySelector(s);
    const flyer = q(".po-flyer");
    let auf = 2; // 0 zu, 1 halb offen, 2 ganz offen
    let um = false;
    const stell = () => {
      flyer.className = `po-flyer auf-${auf}${um ? " um" : ""}`;
    };
    function zeig() {
      const frei = Object.keys(SEITEN).filter(s => !Object.values(L).includes(s));
      q(".po-karten").innerHTML = frei.length
        ? frei
            .map(
              s =>
                `<button type="button" data-s="${s}" aria-pressed="${hand == s}"><small>${SEITEN[s][0]}</small>${karte(s)}</button>`,
            )
            .join("")
        : "<p>Alle Seiten liegen. Drück auf <b>Falten!</b></p>";
      el.querySelectorAll(".po-platz").forEach(p => {
        const s = L[p.dataset.p];
        p.innerHTML = s ? karte(s) : "<em>?</em>";
        p.setAttribute("aria-label", `${PLATZ[p.dataset.p]}: ${s ? SEITEN[s][0] : "leer"}`);
        p.classList.toggle("voll", !!s);
      });
      el.querySelectorAll("[data-f]").forEach(f => (f.innerHTML = karte(L[f.dataset.f])));
      k.passt();
    }
    const reihe = ["titel", "rueck", "klappe", "innen1", "innen2", "innen3"];
    q(".po-karten").onclick = e => {
      const b = e.target.closest("[data-s]");
      if (!b) return;
      hand = hand == b.dataset.s ? null : b.dataset.s;
      zeig();
      if (hand) k.melde(`„${SEITEN[hand][0]}“: Auf welchen Platz gehört das?`);
    };
    q(".po-boegen").addEventListener("click", e => {
      const p = e.target.closest(".po-platz");
      if (!p || fertig) return;
      el.querySelectorAll(".po-platz").forEach(x => x.classList.remove("ja", "nein"));
      auf = 2;
      um = false;
      stell();
      q(".po-auf").disabled = q(".po-um").disabled = true;
      const alt = L[p.dataset.p];
      if (hand) {
        L[p.dataset.p] = hand;
        hand = alt || null;
      } else if (alt) {
        delete L[p.dataset.p];
        hand = alt;
      } else return k.melde("Nimm zuerst unten eine Karte.");
      // Die nächste Karte liegt gleich in der Hand, das spart Klicks
      if (!hand) hand = reihe.find(s => !Object.values(L).includes(s)) || null;
      zeig();
      k.melde(hand ? `Weiter mit „${SEITEN[hand][0]}“.` : "Alle Seiten liegen. Drück auf „Falten!“");
    });
    q(".po-los").onclick = () => {
      if (Object.keys(L).length < 6) return k.melde("Es liegen noch nicht alle Seiten.", "nein");
      versuch++;
      um = false;
      auf = 1;
      stell();
      k.warte(700, () => {
        auf = 0;
        stell();
      });
      q(".po-auf").disabled = q(".po-um").disabled = false;
      q(".po-auf").textContent = "Aufklappen";
      const falsch = Object.keys(PLATZ).filter(p => L[p] != ORT[p]);
      k.warte(1500, () => {
        el.querySelectorAll(".po-platz").forEach(p => {
          p.classList.toggle("nein", falsch.includes(p.dataset.p));
          p.classList.toggle("ja", !falsch.includes(p.dataset.p));
        });
        if (!falsch.length) {
          fertig = true;
          k.melde(
            `${k.sterne(1.15 - versuch * 0.15)} Perfekt! Klapp ihn auf und dreh ihn um, alles stimmt.`,
            "ja",
          );
          q(".po-karten").innerHTML =
            "<p>Merk dir für Word: Der <b>Titel</b> liegt auf Seite 1 ganz <b>rechts</b>, die <b>Rückseite</b> in der <b>Mitte</b>.</p>";
          k.passt();
          return gut();
        }
        const s = L.a3;
        k.melde(
          s != "titel"
            ? `Vorn auf dem Flyer steht jetzt „${SEITEN[s][0]}“. Dort soll der Titel sein. Rot umrandete Plätze stimmen nicht.`
            : L.a2 != "rueck"
              ? `Vorn stimmt. Dreh ihn um: Hinten steht „${SEITEN[L.a2][0]}“ statt der Adresse.`
              : "Außen stimmt es. Klapp ihn auf: Ist das Bild innen richtig zusammengesetzt?",
          "nein",
        );
      });
    };
    q(".po-auf").onclick = () => {
      um = false;
      auf = auf == 2 ? 0 : auf + 1;
      stell();
      q(".po-auf").textContent = auf == 2 ? "Zuklappen" : "Aufklappen";
    };
    q(".po-um").onclick = () => {
      um = !um;
      stell();
    };
    stell();
    hand = "titel";
    zeig();
  },
});

/* ---------- Umbrüche ---------- */
POLASPIEL.neu("pola-umbruch", {
  titel: "Umbrüche",
  tipps: () => [
    "Seitenumbruch: auf der nächsten Seite weiter. Spaltenumbruch: in der nächsten Spalte weiter. Abschnittsumbruch: Ab hier gelten andere Einstellungen, zum Beispiel Querformat oder eine andere Zahl von Spalten.",
  ],
  bau(el, d, gut, k) {
    const ZEILEN = 15; // so viele Zeilen passen in eine Spalte
    const WAHL = {
      enter: ["Ganz oft Enter", "¶¶¶"],
      seite: ["Seiten&shy;umbruch", "Strg + Enter"],
      spalte: ["Spalten&shy;umbruch", "Layout > Umbrüche"],
      abschnitt: ["Abschnitts&shy;umbruch", "Layout > Umbrüche"],
    };
    let n = 0;
    let patzer = 0;
    let zu = false;
    const R = () => d.runden[n];
    el.innerHTML = `<div class="po-umbruch">${POLASPIEL.ruf("pola-denkt", "")}<div class="po-seiten" aria-hidden="true"></div><div class="sp-wahl" role="group" aria-label="Was fügst du ein?">${Object.entries(
      WAHL,
    )
      .map(([w, [t, u]]) => `<button type="button" data-w="${w}">${t}<small>${u}</small></button>`)
      .join("")}</div></div>${k.fuss(d.runden.length, "")}`;
    const q = s => el.querySelector(s);

    // Ein kleiner Satzspiegel: Abschnitte aus Zeilen laufen durch Spalten und Seiten. mehr: Zeilen, die Pit noch ergänzt
    function setze(art, mehr = 0) {
      const r = R();
      const S = [{ spalten: r.spalten, quer: false, Z: [] }];
      const Z = () => S[S.length - 1].Z;
      r.teile.forEach(([t, zahl], i) => {
        if (i == r.vor) {
          if (art == "enter") for (let j = 0; j < r.enter; j++) Z().push({ k: "leer" });
          else if (art == "seite" || art == "spalte") Z().push({ k: art });
          else if (art == "abschnitt")
            S.push({
              spalten: r.danach?.spalten ?? r.spalten,
              quer: !!r.danach?.quer,
              fort: !!r.danach?.fort,
              Z: [],
            });
        }
        Z().push({ k: "h", t, ziel: i == r.vor });
        for (let j = 0; j < zahl; j++)
          Z().push({ k: "l", w: [96, 88, 100, 92, 74, 97, 85][(i * 3 + j) % 7] });
        if (i == 0) for (let j = 0; j < mehr; j++) Z().push({ k: "l", neu: true, w: 90 });
      });
      const P = [];
      const seite = quer => P[P.push({ quer, baender: [], frei: ZEILEN - (quer ? 5 : 0) }) - 1];
      let p = null;
      S.forEach(s => {
        if (!p || !s.fort) p = seite(s.quer);
        let b = null;
        // Nach einem fortlaufenden Umbruch verteilt sich der Text gleichmäßig auf die Spalten
        const hoch = s.fort ? Math.ceil(s.Z.length / s.spalten) : 99;
        const band = () => {
          b = { spalten: s.spalten, K: [[]], hoch: Math.min(p.frei, hoch) };
          p.baender.push(b);
        };
        const weiter = ganz => {
          if (!ganz && b.K.length < b.spalten) return b.K.push([]);
          p = seite(s.quer);
          band();
        };
        band();
        s.Z.forEach(z => {
          if (z.k == "seite") return weiter(true);
          if (z.k == "spalte") return weiter(false);
          if (b.K[b.K.length - 1].length >= b.hoch) weiter(false);
          b.K[b.K.length - 1].push(z);
        });
        p.frei = Math.max(3, p.frei - Math.max(...b.K.map(x => x.length)));
      });
      return P;
    }
    const zeichne = P =>
      (q(".po-seiten").innerHTML = P.map(
        p =>
          `<div class="po-blatt${p.quer ? " quer" : ""}">${p.baender
            .map(
              b =>
                `<div class="po-band" style="--n:${b.spalten}">${Array.from({ length: b.spalten }, (_, i) => `<div>${(b.K[i] || []).map(z => (z.k == "h" ? `<b class="${z.ziel ? "ziel" : ""}">${z.t}</b>` : z.k == "leer" ? '<i class="po-leer">¶</i>' : `<i class="${z.neu ? "po-frisch" : ""}" style="width:${z.w}%"></i>`)).join("")}</div>`).join("")}</div>`,
            )
            .join("")}</div>`,
      ).join(""));

    function neu() {
      zu = false;
      POLASPIEL.sag(el, R().t, "pola-denkt");
      zeichne(setze(""));
      k.melde("Was fügst du vor der markierten Überschrift ein?");
      el.querySelectorAll("[data-w]").forEach(b => {
        b.disabled = false;
        b.className = "";
      });
    }
    el.querySelector(".sp-wahl").onclick = e => {
      const b = e.target.closest("button");
      if (!b || zu || b.disabled) return;
      const w = b.dataset.w;
      const r = R();
      zu = true;
      zeichne(setze(w));
      if (w == "enter") {
        k.melde("Sieht gut aus! Dann ergänzt Pit oben noch zwei Zeilen …");
        return k.warte(1700, () => {
          zeichne(setze(w, 2));
          patzer++;
          b.disabled = true;
          b.classList.add("nein");
          POLASPIEL.sag(el, "Pit! Jetzt ist alles verrutscht.", "pola-streng");
          k.melde(
            "Leere Absätze schieben den Text weiter, sobald sich davor etwas ändert. Nimm etwas anderes.",
            "nein",
          );
          zu = false;
        });
      }
      if (w != r.richtig) {
        patzer++;
        b.disabled = true;
        b.classList.add("nein");
        k.melde(r.falsch[w], "nein");
        zu = false;
        return;
      }
      b.classList.add("ja");
      k.melde("Und wenn Pit oben noch zwei Zeilen ergänzt?");
      k.warte(1500, () => {
        zeichne(setze(w, 2));
        n++;
        k.stand(n);
        POLASPIEL.sag(el, d.runden[n - 1].warum, "pola-jubelt");
        if (n == d.runden.length) {
          k.melde(`${k.sterne(1 - patzer / 8)} ${d.ende}`, "ja");
          return gut();
        }
        k.melde("Die Überschrift bleibt, wo sie hingehört.", "ja");
        k.weiter("Weiter", neu);
      });
    };
    neu();
  },
});

/* ---------- Textfelder ---------- */
POLASPIEL.neu("pola-textfeld", {
  titel: "Textfelder",
  tipps: () => [
    "Klicke zuerst auf das Textfeld, um das es geht. Es bekommt dann kleine Kreise am Rand, genau wie in Word.",
    "Ein Textfeld liegt wie ein Klebezettel auf dem Blatt. Es hat eine Fläche (Fülleffekt), einen Rand (Kontur) und liegt vor oder hinter anderen Sachen (Ebene).",
  ],
  bau(el, d, gut, k) {
    // Maße in Prozent der Titelseite
    const F = {
      name: {
        x: 4,
        y: 66,
        b: 62,
        h: 17,
        fuell: "weiss",
        kontur: "schwarz",
        ebene: 1,
        t: "<b>Kalte Flosse</b>",
      },
      preis: {
        x: 30,
        y: 84,
        b: 62,
        h: 12,
        fuell: "weiss",
        kontur: "schwarz",
        ebene: 1,
        t: "Eine Kugel gratis!",
      },
    };
    const BILD = { ebene: 2 };
    let jetzt = "name";
    let n = 0;
    let patzer = 0;
    const AUFGABEN = [
      {
        t: "Der Name gehört nach oben. Zieh das Textfeld „Kalte Flosse“ in den gestrichelten Rahmen.",
        ok: () => Math.abs(F.name.x - 19) < 9 && Math.abs(F.name.y - 5) < 6,
        danach: () => Object.assign(F.name, { x: 19, y: 5 }),
        sagt: "Ein Textfeld kannst du überall hinziehen, auch dorthin, wo sonst kein Text stehen kann.",
      },
      {
        t: "Der schwarze Rahmen sieht aus wie ein Warnschild. Nimm beim Namen die <b>Kontur</b> weg.",
        ok: () => F.name.kontur == "keine",
        sagt: "In Word: {Formformat > Formkontur > Keine Kontur}",
      },
      {
        t: "Hinter dem Namen klebt noch ein weißer Kasten. Man soll den Himmel sehen: <b>keine Füllung</b>!",
        ok: () => F.name.fuell == "keine",
        sagt: "In Word: {Formformat > Fülleffekt > Keine Füllung}",
      },
      {
        t: "Der Gutschein soll auffallen. Klicke ihn an und gib ihm eine <b>gelbe Füllung</b> und eine <b>rote Kontur</b>.",
        ok: () => F.preis.fuell == "gelb" && F.preis.kontur == "rot",
        sagt: "Kräftige Farben bekommt nur, was wirklich wichtig ist.",
      },
      {
        t: "Pit hat das Bild nach vorn geholt, und Polas Füße stehen auf dem Gutschein. Hol den <b>Gutschein nach vorn</b>.",
        vorher: () => (BILD.ebene = 3),
        ok: () => F.preis.ebene > BILD.ebene,
        sagt: "In Word: {Formformat > Ebene nach vorne > In den Vordergrund}",
      },
    ];
    const FUELL = { weiss: "Weiß", gelb: "Gelb", keine: "Keine Füllung" };
    const KONTUR = { schwarz: "Schwarz", rot: "Rot", keine: "Keine Kontur" };
    const gruppe = (t, name, W) =>
      `<fieldset><legend>${t}</legend>${Object.entries(W)
        .map(
          ([w, x]) => `<button type="button" data-${name}="${w}"><i class="${name}-${w}"></i>${x}</button>`,
        )
        .join("")}</fieldset>`;
    el.innerHTML = `<div class="po-textfeld"><div class="po-titel"></div><div class="po-rechts">${POLASPIEL.ruf("pola-zeigt", "")}<div class="po-format"><h4>Formformat</h4>${gruppe("Fülleffekt", "fuell", FUELL)}${gruppe("Formkontur", "kontur", KONTUR)}<fieldset><legend>Ebene</legend><button type="button" data-ebene="1">nach vorne</button><button type="button" data-ebene="-1">nach hinten</button></fieldset></div></div></div>${k.fuss(AUFGABEN.length, "")}`;
    const q = s => el.querySelector(s);
    const titel = q(".po-titel");
    function zeig() {
      const a = AUFGABEN[n];
      titel.innerHTML = `<img src="${POLASPIEL.FIG}pola-eis.svg" alt="Pola mit Eistüte" style="z-index:${BILD.ebene}" draggable="false">${n ? "" : '<span class="po-ziel"></span>'}${Object.entries(
        F,
      )
        .map(
          ([s, f]) =>
            `<div class="po-feld fuell-${f.fuell} kontur-${f.kontur}${s == jetzt ? " an" : ""}" data-feld="${s}" role="button" tabindex="0" aria-label="Textfeld ${s == "name" ? "Kalte Flosse" : "Gutschein"}. Mit den Pfeiltasten verschieben" style="left:${f.x}%;top:${f.y}%;width:${f.b}%;height:${f.h}%;z-index:${f.ebene}">${f.t}${s == jetzt ? "<i></i>".repeat(8) : ""}</div>`,
        )
        .join("")}`;
      const f = F[jetzt];
      el.querySelectorAll("[data-fuell]").forEach(b =>
        b.setAttribute("aria-pressed", b.dataset.fuell == f.fuell),
      );
      el.querySelectorAll("[data-kontur]").forEach(b =>
        b.setAttribute("aria-pressed", b.dataset.kontur == f.kontur),
      );
      if (a) POLASPIEL.sag(el, a.t, "pola-zeigt");
    }
    function pruefe() {
      const a = AUFGABEN[n];
      if (!a?.ok()) return false;
      a.danach?.();
      n++;
      AUFGABEN[n]?.vorher?.();
      k.stand(n);
      zeig();
      if (n == AUFGABEN.length) {
        POLASPIEL.sag(el, "Genau so drucken wir ihn. Zweihundertmal!", "pola-jubelt");
        k.melde(`${k.sterne(1 - patzer / 8)} ${DATEICHECK.weg(a.sagt)}`, "ja");
        gut();
      } else k.melde(DATEICHECK.weg(a.sagt), "ja");
      return true;
    }
    const waehl = s => {
      jetzt = s;
      zeig();
    };
    titel.onpointerdown = e => {
      const b = e.target.closest("[data-feld]");
      if (!b || e.button || n >= AUFGABEN.length) return;
      e.preventDefault();
      waehl(b.dataset.feld);
      const r = titel.getBoundingClientRect();
      const f = F[jetzt];
      const [x0, y0, a, c] = [e.clientX, e.clientY, f.x, f.y];
      let bewegt = false;
      const zieh = e => {
        bewegt = bewegt || Math.hypot(e.clientX - x0, e.clientY - y0) > 3;
        f.x = POLASPIEL.klemme(a + ((e.clientX - x0) / r.width) * 100, -6, 106 - f.b);
        f.y = POLASPIEL.klemme(c + ((e.clientY - y0) / r.height) * 100, -3, 103 - f.h);
        const z = titel.querySelector(`[data-feld="${jetzt}"]`);
        z.style.left = f.x + "%";
        z.style.top = f.y + "%";
      };
      const los = () => {
        removeEventListener("pointermove", zieh);
        removeEventListener("pointerup", los);
        removeEventListener("pointercancel", los);
        if (bewegt && !pruefe() && !n) k.melde("Noch ein Stück, genau in den gestrichelten Rahmen.");
      };
      addEventListener("pointermove", zieh);
      addEventListener("pointerup", los);
      addEventListener("pointercancel", los);
    };
    titel.onkeydown = e => {
      const b = e.target.closest("[data-feld]");
      if (!b) return;
      if (e.key == "Enter" || e.key == " ") waehl(b.dataset.feld);
      const w = { ArrowLeft: [-3, 0], ArrowRight: [3, 0], ArrowUp: [0, -3], ArrowDown: [0, 3] }[e.key];
      if (!w && e.key != "Enter" && e.key != " ") return;
      e.preventDefault();
      e.stopPropagation();
      if (w) {
        jetzt = b.dataset.feld;
        F[jetzt].x += w[0];
        F[jetzt].y += w[1];
        if (!pruefe()) zeig();
      }
      titel.querySelector(`[data-feld="${jetzt}"]`).focus();
    };
    q(".po-format").onclick = e => {
      const b = e.target.closest("button");
      if (!b || n >= AUFGABEN.length) return;
      const f = F[jetzt];
      if (b.dataset.fuell) f.fuell = b.dataset.fuell;
      if (b.dataset.kontur) f.kontur = b.dataset.kontur;
      if (b.dataset.ebene) f.ebene = b.dataset.ebene > 0 ? 4 : 1;
      zeig();
      if (pruefe()) return;
      patzer += n != 3;
      const falsch =
        (n == 1 || n == 2) && jetzt != "name" ? "name" : n > 2 && jetzt != "preis" ? "preis" : "";
      k.melde(
        falsch
          ? `Du hast gerade das andere Textfeld markiert. Klicke zuerst auf „${falsch == "name" ? "Kalte Flosse" : "Eine Kugel gratis!"}“.`
          : n == 3
            ? "Gut, das andere fehlt noch: Füllung <b>und</b> Kontur."
            : "Das hat sich geändert, aber gesucht ist etwas anderes.",
      );
    };
    zeig();
    k.melde("Zieh mit der Maus oder dem Finger.");
  },
});

/* ---------- Listen mit Ebenen ---------- */
POLASPIEL.neu("pola-ebenen", {
  titel: "Ebenen",
  tipps: d => [
    "Klicke auf eine Zeile. <b>Tab</b> schiebt sie nach rechts auf die nächste Ebene, <b>Umschalt + Tab</b> holt sie zurück.",
    "Lies die Zeile laut mit „Dazu gehört …“ davor. Passt der Satz zur Zeile darüber, gehört sie eine Ebene tiefer.",
  ],
  bau(el, d, gut, k) {
    let n = 0;
    let L = [];
    let jetzt = 0;
    let versuch = 0;
    let fertig = false;
    const R = () => d.runden[n];
    const TIEF = 2;
    el.innerHTML = `<div class="po-ebenen">${POLASPIEL.ruf("pit-ratlos", "")}<div class="po-liste" role="listbox" aria-label="Liste"></div><div class="po-tasten"><button type="button" data-w="1"><kbd>Tab</kbd> eine Ebene tiefer</button><button type="button" data-w="-1"><kbd>Umschalt</kbd> + <kbd>Tab</kbd> zurück</button></div></div>${k.fuss(d.runden.length, "")}`;
    const q = s => el.querySelector(s);
    el.querySelector(".sp-fuss").insertAdjacentHTML(
      "beforeend",
      '<button type="button" class="po-pr">Prüfen</button>',
    );
    // Word zählt selbst: 1. a) i.
    const zeichen = () => {
      const Z = [0, 0, 0];
      return L.map(x => {
        if (R().art == "punkt") return ["•", "○", "▪"][x.e];
        Z[x.e]++;
        Z.fill(0, x.e + 1);
        return [
          `${Z[0]}.`,
          `${String.fromCharCode(96 + Z[1])})`,
          `${["", "i", "ii", "iii", "iv", "v"][Z[2]]}.`,
        ][x.e];
      });
    };
    function zeig(fokus) {
      const Z = zeichen();
      q(".po-liste").innerHTML = L.map(
        (x, i) =>
          `<div role="option" tabindex="0" aria-selected="${i == jetzt}" data-i="${i}" class="${x.art || ""}" style="--e:${x.e}"><b>${Z[i]}</b>${x.t}</div>`,
      ).join("");
      if (fokus) q(`[data-i="${jetzt}"]`).focus({ preventScroll: true });
    }
    function neu() {
      fertig = false;
      L = R().liste.map(([t]) => ({ t, e: 0 }));
      jetzt = R().liste.findIndex(([, e]) => e);
      POLASPIEL.sag(el, R().t, "pit-ratlos");
      k.melde(R().frage || "Klicke auf eine Zeile und drücke Tab.");
      q(".po-pr").hidden = false;
      zeig();
    }
    function schieb(w) {
      if (fertig) return;
      const x = L[jetzt];
      const e = x.e + w;
      const hoechstens = jetzt ? Math.min(TIEF, L[jetzt - 1].e + 1) : 0;
      if (e < 0) return k.melde("Weiter nach links geht es nicht.");
      if (e > hoechstens)
        return k.melde(
          jetzt
            ? "Eine Zeile kann höchstens eine Ebene tiefer stehen als die Zeile darüber."
            : "Die erste Zeile steht immer ganz links.",
        );
      x.e = e;
      L.forEach(y => delete y.art);
      zeig(true);
      k.melde(R().art == "nummer" ? "Siehst du? Word zählt sofort neu." : "");
    }
    q(".po-liste").onclick = e => {
      const z = e.target.closest("[data-i]");
      if (!z) return;
      jetzt = +z.dataset.i;
      zeig(true);
    };
    q(".po-liste").onkeydown = e => {
      const z = e.target.closest("[data-i]");
      if (!z || e.ctrlKey || e.altKey || e.metaKey) return;
      jetzt = +z.dataset.i;
      const stopp = () => {
        e.preventDefault();
        e.stopPropagation();
      };
      if (e.key == "Tab" && !fertig) {
        stopp();
        schieb(e.shiftKey ? -1 : 1);
      } else if (e.key == "ArrowDown" || e.key == "ArrowUp") {
        stopp();
        jetzt = POLASPIEL.klemme(jetzt + (e.key == "ArrowDown" ? 1 : -1), 0, L.length - 1);
        zeig(true);
      } else if (e.key == "Escape") q(".po-pr").focus();
    };
    q(".po-tasten").onclick = e => {
      const b = e.target.closest("button");
      if (b) schieb(+b.dataset.w);
    };
    q(".po-pr").onclick = () => {
      if (fertig) return;
      versuch++;
      let falsch = 0;
      L.forEach((x, i) => {
        const ok = x.e == R().liste[i][1];
        x.art = ok ? "ja" : "nein";
        falsch += !ok;
      });
      zeig();
      if (falsch)
        return k.melde(
          `${falsch} ${falsch == 1 ? "Zeile steht" : "Zeilen stehen"} noch auf der falschen Ebene. Sie sind rot markiert.`,
          "nein",
        );
      fertig = true;
      n++;
      k.stand(n);
      q(".po-pr").hidden = true;
      POLASPIEL.sag(el, d.runden[n - 1].warum, "pola");
      if (n == d.runden.length) {
        k.melde(`${k.sterne(1.1 - (versuch - n) * 0.15)} ${d.ende}`, "ja");
        return gut();
      }
      k.melde("Alles auf der richtigen Ebene!", "ja");
      k.weiter("Weiter", neu);
    };
    neu();
  },
});

/* ---------- Feldfunktionen ---------- */
POLASPIEL.neu("pola-felder", {
  titel: "Feld oder Text?",
  tipps: () => [
    "Frag dich bei jeder Stelle: Soll hier morgen etwas anderes stehen als heute? Dann brauchst du ein Feld.",
    "In Word erkennst du ein Feld daran, dass es beim Anklicken grau hinterlegt ist.",
  ],
  bau(el, d, gut, k) {
    const W = d.stellen.map(() => null);
    let lief = false;
    let versuch = 0;
    el.innerHTML = `<div class="po-felder"><p class="po-tag"><span>Heute ist der</span> <b>3. Mai 2027</b></p><ul>${d.stellen
      .map(
        (s, i) =>
          `<li data-i="${i}"><small>${s.wo}</small><p>${s.vor} <mark>${s.fest}</mark></p><div role="group" aria-label="${s.wo}"><button type="button" data-w="text">fester Text</button><button type="button" data-w="feld">Feld</button></div></li>`,
      )
      .join(
        "",
      )}</ul></div>${k.fuss(0, "Was tippst du fest ein, und was soll Word selbst ausfüllen? Entscheide fünfmal.")}`;
    el.querySelector(".sp-fuss").insertAdjacentHTML(
      "beforeend",
      '<button type="button" class="po-pr" disabled>Zwei Wochen vorspulen</button>',
    );
    const q = s => el.querySelector(s);
    const Z = [...el.querySelectorAll("li")];
    const zeig = () => {
      q(".po-tag").innerHTML = lief
        ? "<span>Zwei Wochen später, am</span> <b>17. Mai 2027</b>"
        : "<span>Heute ist der</span> <b>3. Mai 2027</b>";
      Z.forEach((z, i) => {
        const s = d.stellen[i];
        const m = z.querySelector("mark");
        m.innerHTML = lief && W[i] == "feld" ? s.feld : s.fest;
        m.className = W[i] == "feld" ? "po-grau" : "";
        z.className = lief ? (W[i] == s.soll ? "ja" : "nein") : "";
        z.querySelectorAll("button").forEach(b => b.setAttribute("aria-pressed", b.dataset.w == W[i]));
        z.querySelector("em")?.remove();
        if (lief) z.insertAdjacentHTML("beforeend", `<em>${W[i] == s.soll ? s.warum : s.panne}</em>`);
      });
      q(".po-pr").textContent = lief ? "Zurück zu heute" : "Zwei Wochen vorspulen";
      q(".po-pr").disabled = W.includes(null);
      k.passt();
    };
    q("ul").onclick = e => {
      const b = e.target.closest("button");
      if (!b) return;
      const i = +b.closest("li").dataset.i;
      lief = false;
      W[i] = b.dataset.w;
      zeig();
      k.melde(
        W.includes(null)
          ? b.dataset.w == "feld"
            ? "Ein Feld ist grau hinterlegt, wie in Word."
            : ""
          : "Alles entschieden? Dann lass die Zeit laufen!",
      );
    };
    q(".po-pr").onclick = () => {
      lief = !lief;
      zeig();
      if (!lief) return k.melde("Ändere, was nicht geklappt hat.");
      versuch++;
      const falsch = d.stellen.filter((s, i) => W[i] != s.soll).length;
      if (falsch)
        return k.melde(
          `${falsch == 1 ? "Eine Stelle stimmt" : `${falsch} Stellen stimmen`} nach zwei Wochen nicht mehr.`,
          "nein",
        );
      q(".po-pr").remove();
      k.melde(`${k.sterne(1.1 - versuch * 0.15)} ${d.ende}`, "ja");
      gut();
    };
    zeig();
  },
});

/* ---------- Zwei Antworten, ein Eisturm ---------- */
POLASPIEL.neu("pola-kugel", {
  titel: "Bau den Turm",
  tipps: d => [
    d.tipp ||
      "Lies beide Karten Zeichen für Zeichen. Der Unterschied ist oft nur ein Leerzeichen oder ein Komma.",
  ],
  bau(el, d, gut, k) {
    const N = d.fragen.length;
    let Q = d.fragen.map((f, i) => ({ f, i, neu: true }));
    if (!d.reihe) Q = k.misch(Q);
    let turm = [];
    let erst = 0;
    let warte = false;
    const h = Math.min(30, 300 / N);
    el.innerHTML = `<div class="po-kugel"><div class="po-turm" style="--h:${h}px" aria-hidden="true"><div class="po-stapel"></div><img src="${POLASPIEL.B}waffel.svg" alt=""></div><div class="po-duell"><p class="po-zahl"></p><p class="po-was"></p><div class="po-paar"></div><p class="satz" role="status"></p></div></div>`;
    const q = s => el.querySelector(s);
    const bild = i => `${POLASPIEL.B}kugel-${(i % 14) + 1}.svg`;
    const stapel = wurf => {
      q(".po-stapel").innerHTML = turm
        .map(
          (i, n) =>
            `<img src="${bild(i)}" alt="" style="bottom:${n * h}px;z-index:${n + 1}" class="${wurf && n == turm.length - 1 ? "faellt" : ""}">`,
        )
        .join("");
    };
    function zeig() {
      const x = Q[0];
      q(".po-zahl").innerHTML = `<b>${turm.length}</b> von ${N} Kugeln`;
      if (!x) {
        q(".po-was").innerHTML = d.fertig || "Der Turm steht!";
        q(".po-paar").innerHTML = "";
        k.melde(`${k.sterne(erst / N)} ${d.ende}`, "ja");
        return gut();
      }
      q(".po-was").innerHTML = x.f[3] || d.frage;
      q(".po-paar").innerHTML = k
        .misch([x.f[0], x.f[1]])
        .map(t => `<button type="button"${t == x.f[0] ? ' data-ja=""' : ""}><span>${t}</span></button>`)
        .join("");
      k.passt();
    }
    q(".po-paar").onclick = e => {
      const b = e.target.closest("button");
      if (!b || warte) return;
      const x = Q.shift();
      const ja = b.dataset.ja !== undefined;
      warte = true;
      el.querySelectorAll(".po-paar button").forEach(c => {
        c.disabled = true;
        c.classList.add(c.dataset.ja !== undefined ? "ja" : "nein");
      });
      if (ja) {
        turm.push(x.i);
        erst += x.neu;
        stapel(true);
        k.melde(x.f[2], "ja");
      } else {
        x.neu = false;
        Q.splice(Math.min(2, Q.length), 0, x);
        q(".po-stapel").insertAdjacentHTML("beforeend", `<img src="${bild(x.i)}" alt="" class="platsch">`);
        k.melde(`<b>Platsch!</b> ${x.f[2]}`, "nein");
      }
      q(".po-zahl").innerHTML = `<b>${turm.length}</b> von ${N} Kugeln`;
      const w = document.createElement("button");
      w.type = "button";
      w.className = "weiter po-naechste";
      w.textContent = Q.length ? "Nächste Kugel" : "Fertig";
      w.onclick = () => {
        w.remove();
        warte = false;
        stapel();
        k.melde("");
        zeig();
        q(".po-paar button")?.focus({ preventScroll: true });
      };
      q(".po-paar").after(w);
      w.focus({ preventScroll: true });
      k.passt();
    };
    stapel();
    zeig();
  },
});
