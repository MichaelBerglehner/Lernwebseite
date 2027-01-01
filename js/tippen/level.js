/* Ein Level im Tippberg: Text abtippen, mit Tastatur, Händen, Sternen und Tempo.

   In den Inhalten (inhalte/informatik/modul-1-1.js) sieht ein Level so aus:
   {art: "tippen", level: "3-2", titel, min, text, runden: ["…", "…"], …}
   level       Etappe und Nummer, unter diesem Namen stehen die Sterne im Spielstand. "3-x1" ist ein Zusatz-Level.
   form        "neu" (neue Tasten, große Kästchen), "text" (Zeilen, Vorgabe) oder ein Spiel aus spiele.js
   neu         neue Tasten, zum Beispiel "ei"
   runden      Liste mit Texten. Beginnt ein Text mit ~, werden seine Wörter jedes Mal neu gemischt.
               \n steht für die Enter-Taste.
   text        ein bis zwei Sätze, die vor dem Start zu lesen sind
   ziel        Tempo für den Blitz in Anschlägen pro Minute
   ohne        was ausgeblendet ist: "haende", "farben", "buchstaben", "tastatur"
   korrektur   true: Falsche Zeichen bleiben stehen und werden mit der Rücktaste gelöscht
   bild        Bild, das beim Tippen aufgedeckt wird, dazu alt
   zeit        Ende nach so vielen Sekunden, gezählt ab dem ersten Anschlag
   start       true: Starttest ohne Sterne, das Tempo kommt in den Spielstand
   vergleich   true: am Ende wird mit dem Starttest verglichen
   gegner      Wettlauf mit Karl: sein Tempo in Anschlägen pro Minute oder "ich" für das eigene beste Tempo
   nacht       true: dunkle Bühne, nur der Schein der Lampe
   check       Tempo-Check in den Modulen 1.3 und 2.1.1: ohne Sterne, das Tempo zählt für die Kurve

   Die Module 1.3 (js/textverarbeitung/studio.js) und 2.1.1 (js/geschichten/pola.js) hängen an jedes Level einen halter.
   Dann liegt der Spielstand dort statt bei TIPPSTAND, und auch die Ziffern haben Fingerfarben (css/studio.css):
   halter: { stand    Spielstand mit level, setze und fehler, wie TIPPSTAND
             tempo    (check, tempo) => bestes Ergebnis dieses Tempo-Checks, mit tempo wird es eingetragen
             kurve    () => Bild zum Tempo
             lob      (check, tempo) => Satz zum Ergebnis
             klasse   CSS-Klasse für die Bühne
             tier     (klasse) => anderes Tier am Seil, sonst läuft Frieda
             ding     [Name, Bild] für das, was es am Seil einsammelt, sonst Nüsse }

   Weitere Formen: TIPPEN.form("name", {bau(L), los(L), taste(L, zeichen, ereignis), halt(L)}) */
const TIPPEN = (() => {
  const STERNE = [85, 92, 97]; // Genauigkeit in Prozent für ein, zwei und drei Sterne
  const PAUSE = 3000; // Längere Pausen zählen nicht zur Tippzeit
  const GRUND = ["a", "s", "d", "f", "leer", "", "j", "k", "l", "ö"];
  const FORMEN = {};
  const ruhig = matchMedia("(prefers-reduced-motion:reduce)").matches;
  let A = null; // das Level, das gerade zu sehen ist
  let schalter = ""; // zuletzt gedrückte Umschalttaste

  const klar = c => c.replace("&", "&amp;").replace("<", "&lt;");
  // Wo liegt der Spielstand?
  const stand = s => s.halter?.stand || TIPPSTAND;
  const STERN =
    '<svg viewBox="0 0 48 46" aria-hidden="true"><path d="M24 3l6.4 13.4 14.6 2-10.6 10.2 2.6 14.6L24 36.2 11 43.2l2.6-14.6L3 18.4l14.6-2z"/></svg>';
  const BLITZ = '<svg viewBox="0 0 34 46" aria-hidden="true"><path d="M20 3L4 27h11l-3 16 18-25H18z"/></svg>';
  const reihe = (n, blitz) =>
    `<span class="tb-reihe" role="img" aria-label="${n} von 3 Sternen${blitz ? " und der Blitz für das Tempo" : ""}">${[1, 2, 3].map(i => `<i class="${i <= n ? "voll" : ""}">${STERN}</i>`).join("")}<i class="blitz${blitz ? " voll" : ""}">${BLITZ}</i></span>`;

  // Frieda mit allem, was sie schon bekommen hat: Bilder mit gleicher Größe übereinander
  const frieda = (klasse = "", sachen = TIPPSTAND.sachen()) =>
    `<span class="frieda ${klasse}">${["", ...sachen.map(x => "-" + x)].map(x => `<img src="bilder/tippen/frieda-rennt${x}.svg" alt="">`).join("")}</span>`;

  // Anschläge zählen: Zeichen mit Umschalttaste oder AltGr sind zwei
  const wert = c => (TASTATUR.ort(c)?.gross || TASTATUR.ort(c)?.dritt ? 2 : 1);
  const anschlaege = t => [...t].reduce((n, c) => n + wert(c), 0);

  // Wie kommt der Finger von der Grundstellung zur Taste?
  function weg(c) {
    const o = TASTATUR.ort(c);
    const h = GRUND[o.finger];
    const M = TASTATUR.MITTE;
    if (o.taste == h) return o.finger == 4 ? "macht den Abstand" : "liegt in der Grundstellung";
    const x = (M[o.taste][0] - M[h][0]) / TASTATUR.U;
    const y = Math.round((M[o.taste][1] - M[h][1]) / TASTATUR.U);
    const seite = Math.abs(x) < 0.4 ? "" : x > 0 ? "rechts" : "links";
    if (!y) return `von ${h} eine Taste nach ${seite}`;
    const hoehe =
      (y == -2 ? "zwei Reihen " : "") + "nach " + (seite ? seite + " " : "") + (y < 0 ? "oben" : "unten");
    return `von ${h} ${Math.abs(x) > 1.1 ? "weit " : ""}${seite ? "schräg " : ""}${hoehe}`;
  }

  // Woran lag der Fehler? Damit am Ende ein passender Rat dasteht
  function ursache(soll, ist, danach, davor) {
    const a = TASTATUR.ort(soll);
    const b = TASTATUR.ort(ist);
    if (!b) return "sonst";
    if (soll == " " || ist == " ") return "leer";
    if (soll.toLowerCase() == ist.toLowerCase()) return "gross";
    if (ist == danach) return "dreher";
    if (ist == davor) return "doppelt";
    const [p, q] = [TASTATUR.MITTE[a.taste], TASTATUR.MITTE[b.taste]];
    if (a.finger + b.finger == 9 && p[1] == q[1]) return "hand";
    if (Math.hypot(p[0] - q[0], p[1] - q[1]) < TASTATUR.U * 1.35) return "nachbar";
    return "sonst";
  }
  const RAT = {
    leer: ["Leertaste zu früh oder vergessen", "Tippe den Daumen genauso ruhig wie alle anderen Finger."],
    gross: [
      "Umschalttaste zu früh oder zu spät",
      "Erst umschalten und halten, dann den Buchstaben tippen, dann loslassen.",
    ],
    dreher: ["Buchstaben vertauscht", "Deine Finger sind zu schnell. Tippe gleichmäßig wie ein Uhrwerk."],
    doppelt: ["Taste zweimal getippt", "Tippe kurz und lass gleich wieder los."],
    hand: [
      "Linke und rechte Hand verwechselt",
      "Schau in der Pause auf die Farben: Gleicher Finger, andere Hand.",
    ],
    nachbar: ["Taste daneben getroffen", "Nach jedem Griff wandert der Finger zurück in die Grundstellung."],
  };

  // Das Tier am Seil. In Modul 1.3 trägt Frieda nur ihr Halstuch
  const tier = (s, klasse) => s.halter?.tier?.(klasse) || frieda(klasse, s.halter ? ["tuch"] : undefined);

  /* ---------- Rahmen: Weg mit Frieda, Werte, Tastatur ---------- */
  const html = s =>
    `<div class="tb form-${s.form || "text"}${s.nacht ? " nacht" : ""}${s.halter ? " mit-ziffern " + (s.halter.klasse || "") : ""}" data-lage="start"><div class="tb-weg"></div><div class="tb-buehne"></div><div class="tb-unten"><div class="tb-werte"></div><div class="tb-tasten"></div><div class="tb-griff"></div></div></div>`;

  function zeichne(L) {
    const { el, s } = L;
    L.da = true;
    L.tast = TASTATUR.neu(el.querySelector(".tb-tasten"));
    el.querySelector(".tb-weg").innerHTML =
      `<div class="tb-spur"><i class="tb-seil"></i>${tier(s, "tb-tier")}</div><div class="tb-ziel"></div>`;
    el.querySelector(".tb-werte").innerHTML =
      `<p><b data-w="genau">–</b><span>Genauigkeit</span></p><p><b data-w="tempo">–</b><span>Anschläge pro Minute</span></p><p><b data-w="serie">–</b><span>am Stück ohne Fehler</span></p>`;
    L.w = n => el.querySelector(`[data-w=${n}]`);
    if (s.ohne?.includes("tastatur")) el.classList.add("ohne-tastatur");
  }

  const zeigt = (L, was) => !L.s.ohne?.includes(was);

  function hilfen(L) {
    L.tast.art({
      haende: L.haende ?? zeigt(L, "haende"),
      farben: zeigt(L, "farben"),
      buchstaben: zeigt(L, "buchstaben"),
    });
    const an = L.haende ?? zeigt(L, "haende");
    L.el.querySelector(".tb-unten").classList.toggle("ohne-haende", !an);
  }

  // Schild vor dem Start
  function schild(L) {
    const { s, el } = L;
    const neu = [...(s.neu || "")];
    L.lage = el.dataset.lage = "start";
    hilfen(L);
    spur(L, 0);
    ziele(L);
    // Die Messlatte für die Sterne steht neben der Tastatur. In den Spielen ist dort kein Platz.
    const griff = el.querySelector(".tb-griff");
    const latte =
      s.start || s.check
        ? ""
        : `<p class="tb-messlatte">${STERNE.map((g, i) => `<span>${STERN.repeat(i + 1)} ab ${g} %</span>`).join("")}<span class="blitz">${BLITZ} ab ${s.ziel} pro Minute</span></p>`;
    griff.innerHTML = griff.offsetParent ? latte : "";
    ["genau", "tempo"].forEach(w => (L.w(w).textContent = "–"));
    L.w("serie").textContent = "–";
    el.querySelector(".tb-buehne").innerHTML = `<div class="tb-schild">${
      neu.length
        ? `<ul class="tb-neu${neu.length > 3 ? " drei vier" : neu.length > 2 ? " drei" : ""}">${neu
            .map(c => {
              const o = TASTATUR.ort(c);
              return `<li><kbd class="f${o.finger < 5 ? o.finger : 9 - o.finger}${c == " " ? " lz" : ""}">${c == " " ? "" : klar(c == "ß" ? c : c.toUpperCase())}</kbd><span><b>${c == " " ? "Leertaste" : TASTATUR.FINGER[o.finger]}</b>${o.dritt ? "der rechte Daumen hält AltGr" : o.gross ? `der kleine Finger ${o.finger < 5 ? "rechts" : "links"} hält Umschalt` : weg(c)}</span></li>`;
            })
            .join("")}</ul>`
        : s.check
          ? s.halter.kurve()
          : tier(s, "tb-figur")
    }<div class="tb-text0">${s.text ? `<p>${s.text}</p>` : ""}${griff.offsetParent ? "" : latte}<p class="tb-touch">Zum Tippen brauchst du eine richtige Tastatur, am besten einen Computer.</p></div><button type="button" class="tb-start">Leertaste drücken und los</button></div>`;
    el.querySelector(".tb-start").onclick = () => start(L);
    vorspiel(L);
  }

  // Vor dem Start zeigen die Hände den neuen Griff: hin und wieder zurück
  function vorspiel(L) {
    clearInterval(L.spiel);
    const neu = [...(L.s.neu || "")];
    let i = 0;
    L.tast.ruhe();
    if (!neu.length) return;
    const zug = () => {
      if (!L.el.isConnected || A != L) return clearInterval(L.spiel);
      if (i % 2) {
        L.tast.ruhe();
      } else {
        L.tast.zeig(neu[(i / 2) % neu.length]);
      }
      i++;
    };
    zug();
    L.spiel = setInterval(zug, ruhig ? 2200 : 900);
  }

  function spur(L, anteil) {
    const t = L.el.querySelector(".tb-tier");
    t.style.left = `${(anteil * 100).toFixed(2)}%`;
    L.el
      .querySelectorAll(".tb-spur .tb-nuss")
      .forEach(n => n.classList.toggle("weg", +n.dataset.a <= anteil + 0.001));
  }

  // Nüsse am Seil: eine für jede Runde
  function nuesse(L, stellen) {
    const sp = L.el.querySelector(".tb-spur");
    sp.querySelectorAll(".tb-nuss").forEach(n => n.remove());
    stellen.forEach(a =>
      sp.insertAdjacentHTML(
        "beforeend",
        `<img class="tb-nuss" data-a="${a.toFixed(3)}" style="left:${(a * 100).toFixed(1)}%" src="${L.s.halter?.ding?.[1] || "bilder/tippen/nuss.svg"}" alt="">`,
      ),
    );
  }

  // Welche Sterne sind noch drin? Gerechnet auf das ganze Level
  const moeglich = L => {
    const g = 100 * (1 - L.fehler / Math.max(1, L.umfang || 1));
    return STERNE.filter(x => g >= x).length;
  };
  function ziele(L) {
    const z = L.el.querySelector(".tb-ziel");
    if (L.s.zeit) return L.lage == "start" && (z.innerHTML = `<b class="tb-uhr">${L.s.zeit} s</b>`);
    const alt = L.lage == "start" && stand(L.s).level(L.s.level);
    z.innerHTML = alt?.sterne
      ? `<small>Dein Bestes</small>${reihe(alt.sterne, alt.blitz)}`
      : reihe(L.umfang ? moeglich(L) : 3, false);
  }

  /* ---------- Ablauf ---------- */
  function start(L) {
    clearInterval(L.spiel);
    clearTimeout(L.gleich);
    tippZu(L);
    Object.assign(L, {
      pos: 0,
      fehler: 0,
      zeit: 0,
      zuletzt: 0,
      serie: 0,
      rekord: 0,
      treffer: 0,
      tasten: {},
      gruende: {},
      letzte: [],
      umfang: 0,
    });
    L.lage = L.el.dataset.lage = "lauf";
    L.el.querySelector(".tb-buehne").innerHTML = "";
    L.f.bau(L);
    ziele(L);
    werte(L);
    L.f.los?.(L);
  }

  const tempo = L => (L.zeit > 1500 ? Math.round(L.treffer / (L.zeit / 60000)) : 0);
  const genau = L => {
    const n = L.gezaehlt ?? L.pos;
    return n ? Math.max(0, Math.floor(100 * (1 - L.fehler / n) + 1e-9)) : 100;
  };

  function werte(L) {
    L.w("genau").textContent = genau(L) + " %";
    L.w("tempo").textContent = tempo(L) || "–";
    L.w("serie").textContent = L.serie;
  }

  // Zeit seit dem letzten Anschlag, ohne lange Pausen. Mit fester Zeit laufen die Pausen mit.
  function uhr(L) {
    const t = performance.now();
    if (L.zuletzt) L.zeit += Math.min(L.s.zeit ? Infinity : PAUSE, t - L.zuletzt);
    else if (L.s.zeit) wecker(L, t);
    L.zuletzt = t;
  }

  function wecker(L, t0) {
    const zeig = () => {
      const rest = Math.max(0, L.s.zeit - (performance.now() - t0) / 1000);
      L.el.querySelector(".tb-ziel").innerHTML = `<b class="tb-uhr">${Math.ceil(rest)} s</b>`;
      if (rest || L.lage != "lauf") return;
      L.zeit = L.s.zeit * 1000;
      ende(L);
    };
    zeig();
    L.wecker = setInterval(zeig, 200);
  }

  const FEST = {
    25: "25 ohne Fehler!",
    50: "50 ohne Fehler!",
    100: "100 ohne Fehler!",
    200: "200 ohne Fehler!",
  };

  function richtig(L, c) {
    L.serie++;
    L.treffer += wert(c);
    L.rekord = Math.max(L.rekord, L.serie);
    if (FEST[L.serie]) ruf(L, FEST[L.serie]);
    werte(L);
  }

  function falsch(L, soll, ist, danach, davor) {
    L.fehler++;
    L.serie = 0;
    const k = soll.toLowerCase();
    L.tasten[k] = (L.tasten[k] || 0) + 1;
    const u = ursache(soll, ist, danach, davor);
    L.gruende[u] = (L.gruende[u] || 0) + 1;
    L.letzte.push([soll, ist]);
    werte(L);
    ziele(L);
    return u;
  }

  // Kurze Meldung über der Tastatur, zum Beispiel für eine lange Serie
  function ruf(L, t, art = "") {
    const g = L.el.querySelector(".tb-unten");
    g.querySelector(".tb-ruf")?.remove();
    g.insertAdjacentHTML("beforeend", `<p class="tb-ruf ${art}" role="status">${t}</p>`);
    const r = g.lastElementChild;
    setTimeout(() => r.remove(), art ? 5200 : 1900);
  }

  // Rat, sobald ein Muster zu erkennen ist
  function rat(L, soll, ist, e) {
    const M = TASTATUR.MITTE;
    if (e.getModifierState?.("CapsLock"))
      return ruf(L, "Die Feststelltaste ist an. Drücke sie einmal.", "rat");
    if ((e.code == "KeyY" && ist == "y") || (e.code == "KeyZ" && ist == "z")) {
      return ruf(L, "Deine Tastatur ist auf Englisch gestellt. Drücke Alt und Umschalt.", "rat");
    }
    const D = L.letzte.slice(-3).map(([a, b]) => {
      const p = M[TASTATUR.ort(a)?.taste];
      const q = M[TASTATUR.ort(b)?.taste];
      return p && q && p[1] == q[1] && Math.abs(Math.abs(p[0] - q[0]) - TASTATUR.U) < 2
        ? Math.sign(q[0] - p[0])
        : 0;
    });
    if (D.length == 3 && D[0] && D.every(d => d == D[0])) {
      L.letzte = [];
      return ruf(L, "Deine Finger sind verrutscht. Fühl die Striche auf f und j.", "rat");
    }
    if (L.pos - (L.warnung ?? -99) > 40 && L.letzte.length >= 4 && L.pos - L.letzteStelle < 12) {
      L.warnung = L.pos;
      L.letzte = [];
      return ruf(L, "Langsamer! Erst genau, dann schnell.", "rat");
    }
    if (L.letzte.length == 1 || L.pos - (L.letzteStelle ?? 0) > 12) L.letzteStelle = L.pos;
  }

  // Finger und Hände für das nächste Zeichen
  function zeige(L, c) {
    const o = L.tast.zeig(c);
    const g = L.el.querySelector(".tb-griff");
    if (!o) return (g.innerHTML = "");
    const f = o.finger < 5 ? o.finger : 9 - o.finger;
    const name = c == " " ? "Leertaste" : c == "\n" ? "Enter" : c;
    g.innerHTML = `<kbd class="f${f}${name.length > 1 ? " wort" : ""}">${klar(name)}</kbd><p>${TASTATUR.FINGER[o.finger]}${o.gross ? `<br><small>und Umschalttaste ${o.finger < 5 ? "rechts" : "links"}</small>` : o.dritt ? "<br><small>und AltGr mit dem Daumen</small>" : ""}</p>`;
  }

  /* ---------- Ergebnis ---------- */
  function ende(L, e = {}) {
    if (L.lage != "lauf") return;
    L.f.halt?.(L);
    clearInterval(L.wecker);
    const s = L.s;
    if (s.start) return startEnde(L);
    if (s.check) return checkEnde(L);
    const g = e.genau ?? genau(L);
    const t = e.tempo ?? tempo(L);
    const n = e.sterne ?? STERNE.filter(x => g >= x).length;
    const blitz = t >= s.ziel && g >= STERNE[1];
    const alt = stand(s).level(s.level);
    const rekord = alt && t > alt.tempo && g >= STERNE[0];
    L.lage = L.el.dataset.lage = "ende";
    L.sperre = performance.now();
    L.tast.ruhe();
    stand(s).fehler(L.tasten);
    if (n) stand(s).setze(s.level, { sterne: n, tempo: t, genau: g, blitz, spiel: !!e.spiel });
    const T = Object.entries(L.tasten)
      .filter(([k]) => k.trim())
      .sort((a, b) => b[1] - a[1])
      .slice(0, 3);
    const u = Object.entries(L.gruende)
      .filter(([k]) => RAT[k])
      .sort((a, b) => b[1] - a[1])[0];
    T.forEach(([k]) => L.tast.tasten[TASTATUR.ort(k)?.taste]?.classList.add("heiss"));
    if (s.vergleich) e.zeile = vergleich(t);
    const satz = n
      ? ["", "Geschafft!", "Stark!", "Fehlerfrei!"][g == 100 ? 3 : Math.min(2, n)]
      : `Noch kein Stern. Dafür brauchst du ${STERNE[0]} %.`;
    L.el.querySelector(".tb-ziel").innerHTML = "";
    spur(L, e.strecke ?? 1);
    L.el.querySelector(".tb-griff").innerHTML = "";
    L.el.querySelector(".tb-buehne").innerHTML =
      `<div class="tb-schild fertig" role="status"><div class="tb-preis">${reihe(n, blitz)}<h3>${satz}</h3><p>${rekord ? "Neuer Rekord beim Tempo!" : blitz ? "Das Tempoziel hast du auch erreicht." : n == 3 ? `Für den Blitz brauchst du ${s.ziel} Anschläge pro Minute.` : n ? `Ab ${STERNE[n]} % Genauigkeit gibt es ${n + 1} Sterne.` : "Tippe langsamer. Das Tempo kommt später von selbst."}</p></div><div class="tb-bilanz">${e.zeile ? `<p>${e.zeile}</p>` : ""}${
        T.length
          ? `<p>Übe noch: ${T.map(([k]) => `<kbd>${klar(k)}</kbd>`).join(" ")}</p>${u && !s.vergleich ? `<p><b>${RAT[u[0]][0]}${u[1] > 1 ? ` (${u[1]} Mal)` : ""}.</b> ${RAT[u[0]][1]}</p>` : ""}`
          : "<p>Alle Tasten sitzen. Weiter so!</p>"
      }</div></div>`;
    L.w("genau").textContent = g + " %";
    L.w("tempo").textContent = t || "–";
    L.w("serie").textContent = L.rekord;
    nochmal(L);
    warten(L, n ? L.gut : null);
  }

  // Knopf "Noch einmal": neben der Tastatur, auf kleinen Bildschirmen und in den Spielen unter dem Ergebnis
  function nochmal(L) {
    const griff = L.el.querySelector(".tb-griff");
    const platz = griff.offsetParent && matchMedia("(min-width:900px) and (min-height:520px)").matches;
    (platz ? griff : L.el.querySelector(".tb-bilanz")).insertAdjacentHTML(
      "beforeend",
      '<p class="tb-nochmal"><button type="button" class="hell tb-neustart">Noch einmal</button></p>',
    );
    L.el.querySelector(".tb-neustart").onclick = () => {
      L.el.querySelectorAll(".heiss").forEach(x => x.classList.remove("heiss"));
      schild(L);
    };
  }

  // Balken: Starttest und heute
  function vergleich(t) {
    const a = TIPPSTAND.start();
    if (!a) return "Dein Ergebnis vom Starttest ist nicht im Spielstand. Schau in deinen Gipfelpass.";
    const max = Math.max(a, t, 1);
    const balken = (w, name, farbe) =>
      `<span class="tb-balken"><i style="width:${Math.round((w / max) * 100)}%;background:${farbe}"></i><b>${w}</b> ${name}</span>`;
    return `${balken(a, "am Anfang", "#cbb2ea")}${balken(t, "heute", "#ffd21f")}`;
  }

  // Der Starttest gibt keine Sterne, nur eine Zahl zum Merken
  function startEnde(L) {
    const t = tempo(L);
    L.lage = L.el.dataset.lage = "ende";
    L.sperre = performance.now();
    L.tast.ruhe();
    TIPPSTAND.start(t);
    spur(L, 1);
    L.el.querySelector(".tb-ziel").innerHTML = "";
    L.el.querySelector(".tb-griff").innerHTML = "";
    L.el.querySelector(".tb-buehne").innerHTML =
      `<div class="tb-schild fertig" role="status"><div class="tb-preis"><p class="tb-riesig">${t}</p><h3>Anschläge pro Minute</h3></div><div class="tb-bilanz"><p>Das ist dein Startwert. Schreib ihn in deinen <b>Gipfelpass</b>.</p><p>Auf dem Gipfel tippst du denselben Text noch einmal, dann mit zehn Fingern.</p></div></div>`;
    nochmal(L);
    warten(L, L.gut);
  }

  // Tempo-Check: eine Zahl und die Kurve dazu. Mit zu vielen Fehlern zählt das Tempo nicht.
  function checkEnde(L) {
    const t = tempo(L);
    const g = genau(L);
    const H = L.s.halter;
    const ok = g >= STERNE[0] && L.treffer >= 40;
    L.lage = L.el.dataset.lage = "ende";
    L.sperre = performance.now();
    L.tast.ruhe();
    if (ok) H.tempo(L.s.check, t);
    spur(L, 1);
    L.el.querySelector(".tb-ziel").innerHTML = "";
    L.el.querySelector(".tb-griff").innerHTML = "";
    L.w("genau").textContent = g + " %";
    L.w("tempo").textContent = t || "–";
    L.w("serie").textContent = L.rekord;
    L.el.querySelector(".tb-buehne").innerHTML =
      `<div class="tb-schild fertig" role="status"><div class="tb-preis"><p class="tb-riesig">${t}</p><h3>Anschläge pro Minute</h3></div>${H.kurve(t)}<div class="tb-bilanz"><p>${
        ok
          ? H.lob(L.s.check, t)
          : `Nur ${g} % richtig. Ab ${STERNE[0]} % zählt dein Tempo. Tippe langsamer und noch einmal.`
      }</p></div></div>`;
    nochmal(L);
    warten(L, ok ? L.gut : null);
  }

  // Erst wenn die Finger ruhig sind, darf die Leertaste weiterblättern
  function warten(L, dann) {
    const frei = () => {
      if (L.lage != "ende") return;
      if (performance.now() - L.sperre < 900) return (L.gleich = setTimeout(frei, 200));
      L.sperre = 0;
      dann?.();
      // Ohne Maus weiter: Enter blättert um oder startet das Level noch einmal
      if (A != L || document.activeElement != document.body) return;
      const knopf = dann ? document.querySelector(".blaettern .vor") : L.el.querySelector(".tb-neustart");
      knopf?.focus({ preventScroll: true });
    };
    L.gleich = setTimeout(frei, 900);
  }

  // Level verlassen: anhalten und beim nächsten Mal von vorn
  function halt(L) {
    clearInterval(L.spiel);
    clearInterval(L.wecker);
    if (L.lage == "lauf") {
      L.f.halt?.(L);
      schild(L);
      clearInterval(L.spiel);
    }
  }

  // Wer weitertippt, hat den Tipp gelesen. Der Knopf darf den Fokus nicht behalten, sonst drückt ihn die Leertaste.
  function tippZu(L) {
    const t = L.el.closest(".folie").querySelector(".tippfeld:not([hidden])");
    if (t) t.hidden = true;
    document.activeElement?.blur?.();
  }

  /* ---------- Tasten ---------- */
  document.addEventListener(
    "keydown",
    e => {
      if (e.key == "Shift") schalter = e.code;
      if (!A) return;
      if (!A.el.isConnected) return (A = null);
      if (document.body.classList.contains("ws-offen") || e.metaKey || (e.ctrlKey && !e.altKey)) return;
      if (e.target.closest?.("input,select,textarea")) return;
      const weg = () => {
        e.preventDefault();
        e.stopPropagation();
      };
      if (A.lage == "start") {
        if (e.key == " " && !e.target.closest?.(".blaettern,.leiste")) {
          weg();
          if (!e.repeat) start(A);
        }
        return;
      }
      if (A.lage == "ende") {
        if (A.sperre && (e.key.length == 1 || e.key == "Enter" || e.key == "Backspace")) {
          A.sperre = performance.now();
          weg();
        }
        return;
      }
      if (e.key == "Escape") {
        weg();
        A.f.halt?.(A);
        return schild(A);
      }
      if (/^(Arrow|Page|Home|End)/.test(e.key)) return weg();
      if (e.key != "Enter" && e.key != "Backspace" && e.key.length != 1) return;
      weg();
      if (e.repeat && e.key != "Backspace") return;
      tippZu(A);
      A.f.taste(A, e.key == "Enter" ? "\n" : e.key, e);
    },
    true,
  );

  addEventListener("folie", () => {
    const e = document.querySelector(".folie:not([hidden]) .tb");
    if (A && A.el != e) halt(A);
    A = e?.tb || null;
    if (!A) return;
    if (!A.da) zeichne(A);
    if (A.lage == "start") schild(A);
  });

  /* ---------- Form "text" und "neu": Text abtippen ---------- */
  const mischWoerter = t => (t[0] == "~" ? STUNDE.misch(t.slice(1).trim().split(/\s+/)).join(" ") : t);

  // In Zeilen teilen. Das Leerzeichen am Zeilenende gehört noch zur Zeile.
  function zeilen(t, breit) {
    const Z = [];
    t.split("\n").forEach((absatz, i, alle) => {
      let z = "";
      absatz.split(" ").forEach((w, j) => {
        const x = z ? z + " " + w : w;
        if (j && x.length > breit) {
          Z.push(z + " ");
          z = w;
        } else {
          z = x;
        }
      });
      Z.push(z + (i < alle.length - 1 ? "\n" : ""));
    });
    return Z;
  }

  const zeichenHtml = c =>
    c == " "
      ? '<span class="lz"> </span>'
      : c == "\n"
        ? '<span class="enter"> </span>'
        : `<span>${klar(c)}</span>`;

  function textBau(L) {
    const { s } = L;
    const neu = s.form == "neu";
    const breit = innerWidth < 700 ? (neu ? 11 : 24) : s.breit || (neu ? 20 : s.bild ? 34 : 44);
    const R = s.form == "eigen" ? eigen() : s.runden.map(mischWoerter);
    L.zeilen = [];
    L.runden = [];
    R.forEach((r, i) => {
      const Z = zeilen(r, breit);
      if (i < R.length - 1 && !Z[Z.length - 1].endsWith("\n")) Z[Z.length - 1] += " ";
      L.zeilen.push(...Z);
      L.runden.push(L.zeilen.join("").length);
    });
    L.text = L.zeilen.join("");
    L.umfang = L.text.length;
    L.getippt = [];
    L.falsch = new Set();
    L.el.querySelector(".tb-buehne").innerHTML =
      `<div class="tb-blatt" style="--breit:${breit}"><div class="tb-rolle">${L.zeilen.map(z => `<p>${[...z].map(zeichenHtml).join("")}</p>`).join("")}</div></div>${
        s.bild
          ? `<div class="tb-bild"><img src="${s.bild}" alt="${s.alt || ""}"><div>${Array.from({ length: 40 }, () => "<i></i>").join("")}</div></div>`
          : ""
      }`;
    L.zeichen = [...L.el.querySelectorAll(".tb-rolle span")];
    L.p = [...L.el.querySelectorAll(".tb-rolle p")];
    L.decke = s.bild ? STUNDE.misch([...L.el.querySelectorAll(".tb-bild i")]) : [];
    L.kacheln = L.decke.length;
    L.auf = 0;
    L.zeile = L.warnung = undefined;
    L.gesagt = false;
    L.andere = 0;
    nuesse(
      L,
      L.runden.map(r => r / L.umfang),
    );
    spur(L, 0);
    hier(L);
  }

  // Zeiger auf das nächste Zeichen, Blatt weiterrollen
  function hier(L) {
    L.zeichen[L.alt]?.classList.remove("da");
    const z = L.zeichen[L.pos];
    L.alt = L.pos;
    if (!z) return;
    z.classList.add("da");
    const p = z.parentElement;
    if (p != L.zeile) {
      L.zeile = p;
      const i = L.p.indexOf(p);
      L.p.forEach((x, j) => x.classList.toggle("jetzt", j == i));
      const r = L.el.querySelector(".tb-rolle");
      const oben =
        L.p[Math.max(0, Math.min(i - (L.s.form == "neu" ? 0 : 1), L.p.length - (L.s.form == "neu" ? 2 : 3)))]
          .offsetTop;
      r.style.transform = `translateY(${-oben}px)`;
    }
    zeige(L, L.text[L.pos]);
    if (L.s.nacht) {
      // Der Schein der Lampe wandert mit
      const b = L.el.querySelector(".tb-blatt");
      const i = L.p.indexOf(p);
      b.style.setProperty("--x", z.offsetLeft + z.offsetWidth / 2 + "px");
      b.style.setProperty(
        "--y",
        z.offsetTop - L.p[Math.max(0, Math.min(i - 1, L.p.length - 3))].offsetTop + z.offsetHeight + "px",
      );
    }
  }

  function weiter(L) {
    const a = L.pos / L.umfang;
    spur(L, a);
    for (; L.auf < Math.floor(a * L.kacheln); L.auf++) L.decke[L.auf].classList.add("weg");
    if (L.runden.includes(L.pos) && L.pos < L.umfang) {
      const r = L.runden.indexOf(L.pos) + 1;
      if (L.runden.length > 1) ruf(L, `${L.s.halter?.ding?.[0] || "Nuss"} ${r} von ${L.runden.length}`);
    }
    if (L.pos >= L.umfang) return textEnde(L);
    hier(L);
  }

  function textTaste(L, k, e) {
    const soll = L.text[L.pos];
    const z = L.zeichen[L.pos];
    if (k == "\b" || k == "Backspace") {
      if (L.s.korrektur && L.pos && L.getippt.length) zurueck(L);
      return;
    }
    uhr(L);
    if (k == soll) {
      L.tast.druck(k, true);
      z.classList.add(L.falsch.has(L.pos) ? "doch" : "ok");
      z.classList.remove("nein");
      if (TASTATUR.ort(k)?.gross) umschalten(L, k);
      L.getippt[L.pos] = k;
      L.pos++;
      richtig(L, k);
      return weiter(L);
    }
    L.tast.druck(k, false);
    const neu = !L.falsch.has(L.pos);
    if (neu) {
      L.falsch.add(L.pos);
      falsch(L, soll, k, L.text[L.pos + 1], L.text[L.pos - 1]);
      rat(L, soll, k, e);
    }
    if (L.s.korrektur) {
      // Falsche Zeichen bleiben stehen, höchstens fünf hintereinander
      const offen = L.getippt
        .slice(Math.max(0, L.pos - 5), L.pos)
        .filter((x, i, a) => x != L.text[L.pos - a.length + i]);
      if (offen.length >= 5 || L.pos >= L.umfang - 1)
        return ruf(L, "Halt! Geh mit der Rücktaste zurück.", "rat");
      z.textContent = k == " " || k == "\n" ? "_" : k;
      z.classList.add("nein");
      L.getippt[L.pos] = k;
      L.pos++;
      if (offen.length + 1 >= 1 && !L.gesagt) {
        L.gesagt = true;
        ruf(L, "Lösche den Fehler mit der Rücktaste (kleiner Finger rechts).", "rat");
      }
      return weiter(L);
    }
    z.classList.remove("nein");
    z.getBoundingClientRect();
    z.classList.add("nein");
  }

  function zurueck(L) {
    L.pos--;
    L.getippt.length = L.pos;
    const z = L.zeichen[L.pos];
    z.className = L.text[L.pos] == " " ? "lz" : L.text[L.pos] == "\n" ? "enter" : "";
    z.textContent = L.text[L.pos] == "\n" ? " " : L.text[L.pos];
    L.tast.druck("zurueck", true);
    spur(L, L.pos / L.umfang);
    hier(L);
  }

  // Bei Großbuchstaben: Hat die andere Hand umgeschaltet?
  function umschalten(L, k) {
    const f = TASTATUR.ort(k).finger;
    const soll = f < 5 ? "ShiftRight" : "ShiftLeft";
    if (schalter && schalter != soll) {
      L.andere = (L.andere || 0) + 1;
      if (L.andere == 2 || L.andere == 8) {
        ruf(L, `Für ${k} nimmst du die ${f < 5 ? "rechte" : "linke"} Umschalttaste.`, "rat");
      }
    }
  }

  function textEnde(L) {
    const offen = L.getippt.filter((x, i) => x != L.text[i]).length;
    const Z = [];
    if (L.karl) Z.push(L.verloren ? "Karl war dieses Mal schneller." : "Du warst schneller als Karl!");
    if (offen) Z.push(`<b>${offen}</b> Fehler ${offen == 1 ? "steht" : "stehen"} noch im Text.`);
    ende(L, { zeile: Z.join(" ") });
  }

  /* Form "eigen": ein Text aus Wörtern mit den Tasten, bei denen man bisher am öftesten danebenlag.
     Die Wörter kommen aus allen Leveln des Moduls. */
  let wortschatz = null;
  function eigen() {
    wortschatz = wortschatz || [
      ...new Set(
        THEMEN.i11.kapitel
          .flatMap(k => k.schritte)
          .filter(s => s.art == "tippen" && s.form != "neu" && /^([7-9]|1\d)-/.test(s.level || ""))
          .flatMap(s =>
            s.runden
              .join(" ")
              .replace(/[~.,:?]/g, " ")
              .split(/\s+/),
          )
          .filter(w => w.length > 2 && !w.includes("-")),
      ),
    ];
    const T = Object.entries(TIPPSTAND.fehler())
      .filter(([k, n]) => n > 1 && /[a-zäöüß]/.test(k))
      .sort((a, b) => b[1] - a[1])
      .slice(0, 4)
      .map(([k]) => k);
    // Wer noch keine Fehler gesammelt hat, übt die seltenen Tasten
    for (const k of ["z", "p", "ü", "ß"]) if (T.length < 4 && !T.includes(k)) T.push(k);
    const griff = T.map(k => {
      const g = GRUND[TASTATUR.ort(k).finger];
      return g == k ? `${k}${k}${k} ${k}${k}` : `${g}${k}${g} ${g}${k}${g}`;
    });
    const R = [griff.join(" ")];
    const da = new Set();
    for (let i = 0; i < 4; i++) {
      const Z = [];
      T.forEach(k =>
        STUNDE.misch(wortschatz.filter(w => w.toLowerCase().includes(k) && !da.has(w)))
          .slice(0, 2)
          .forEach(w => {
            da.add(w);
            Z.push(w);
          }),
      );
      R.push(STUNDE.misch(Z).join(" "));
    }
    return R;
  }

  /* Wettlauf: Karl läuft mit gleichmäßigem Tempo über dasselbe Seil. Er wartet auf den ersten Anschlag. */
  function karl(L) {
    if (L.lage != "lauf") return;
    L.lauf = requestAnimationFrame(() => karl(L));
    if (!L.pos) return (L.los = performance.now());
    const a = Math.min(1, ((performance.now() - L.los) / 60000) * (L.gegner / anschlaege(L.text)));
    L.karl.style.left = `${(a * 100).toFixed(2)}%`;
    if (a == 1 && !L.verloren) {
      L.verloren = true;
      ruf(L, "Karl ist im Ziel. Tippe ruhig zu Ende!");
    }
  }

  FORMEN.text =
    FORMEN.neu =
    FORMEN.eigen =
      {
        bau: textBau,
        taste: textTaste,
        los(L) {
          L.el.querySelector(".tb-karl")?.remove();
          if (!L.s.gegner) return;
          // "ich" heißt: gegen das eigene beste Tempo
          L.gegner = L.s.gegner == "ich" ? Math.max(30, TIPPSTAND.best()) : L.s.gegner;
          L.verloren = false;
          L.el
            .querySelector(".tb-spur")
            .insertAdjacentHTML(
              "beforeend",
              '<img class="tb-karl" src="bilder/tippen/karl-rennt.svg" alt="">',
            );
          L.karl = L.el.querySelector(".tb-karl");
          karl(L);
        },
        halt: L => cancelAnimationFrame(L.lauf),
      };

  /* ---------- Anmelden als Art eines Schritts ---------- */
  STUNDE.neu("tippen", {
    name: s =>
      s.halter
        ? s.check
          ? "Tempo-Check"
          : "Tippe"
        : !s.level
          ? "Tippe"
          : s.level.includes("x")
            ? "Bonus-Level"
            : "Level " + s.level.split("-")[1],
    pruefbar: true,
    html,
    aktiv(el, s, h, gut) {
      const L = { el: el.querySelector(".tb"), s, gut, f: FORMEN[s.form || "text"], lage: "start" };
      s.ziel = s.ziel || 30;
      L.el.tb = L;
      if (s.check ? s.halter.tempo(s.check) : s.level && stand(s).level(s.level)?.sterne) gut();
    },
    tipps: s => [
      e => {
        const L = e.querySelector(".tb").tb;
        L.haende = true;
        hilfen(L);
        if (L.lage == "lauf" && L.text) zeige(L, L.text[L.pos]);
        return "Leg die Finger neu an: Fühl die kleinen Striche auf <b>f</b> und <b>j</b>. Die Hände auf dem Bild zeigen dir jeden Griff.";
      },
      "Tippe langsam und gleichmäßig. Sterne gibt es für die Genauigkeit, nicht für das Tempo.",
      "Schau auf den Bildschirm und nicht auf deine Finger. Wenn du eine Taste nicht findest, schau auf die Tastatur im Bild.",
    ],
  });

  return {
    form: (n, f) => (FORMEN[n] = f),
    STERNE,
    STERN,
    BLITZ,
    reihe,
    frieda,
    anschlaege,
    wert,
    weg,
    ursache,
    klar,
    // für spiele.js
    uhr,
    richtig,
    falsch,
    ruf,
    zeige,
    ende,
    spur,
    nuesse,
    werte,
    ziele,
    schalter: () => schalter,
    ruhig,
    jetzt: () => A,
  };
})();
