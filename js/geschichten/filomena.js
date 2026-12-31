/* Filomena spinnt: die Übersicht von Modul 2.4.2.

   Karl plant das Murmelrennen am Olympiaberg. Filomena, eine Koordinatenkreuzspinne, druckt alles, was man als Modell
   baut. Jede geschaffte Stunde bringt ein Teil: Solange sie offen ist, sieht man es nur blass. Bei „Rennen starten“
   rollen vier Murmeln, eine davon sucht man sich aus. Je mehr Teile fertig sind, desto weiter reicht die Strecke.
   An ihrem Ende wartet Filomena mit dem Netz.

   TEILE  [Name, Satz auf der letzten Seite, Eintrag in Filomenas Spinnbuch, x, y, Größe, Volumen in mm³]
          x und y sind die Mitte und der Boden des Bildes strecke-1.svg, strecke-2.svg … in der Übersicht (1180 × 520)
   Die Bilder zeichnet erzeuger/bilder-2-4-2.py. */
const FILOMENA = (() => {
  const TEILE = [
    [
      "Startklotz",
      "Der Startklotz ist gedruckt. Karl steht schon darauf und übt seine Rede.",
      "Startklotz fertig. Karl benutzt ihn als Rednerpult. Seit zwei Stunden.",
      70,
      262,
      0.9,
      72000,
    ],
    [
      "Richtungspfeil",
      "Der Pfeil zeigt endlich in eine Richtung. Und zwar in die richtige.",
      "Pfeil gedruckt. Kein einziger blauer Strich mehr. Ich war gerührt.",
      486,
      164,
      0.72,
      3460,
    ],
    [
      "Rampe und Rinne",
      "Rampe und Rinne stehen. Die erste Murmel hat vor Freude gequietscht.",
      "Rampe ausprobiert. Mit Turnschuhen rutscht man schlecht.",
      740,
      452,
      0.92,
      32580,
    ],
    [
      "Drei Rinnen",
      "Drei Rinnen aus einem einzigen Modell! Burgi hat noch nie so wenig genagt.",
      "Eine Zahl geändert, neue Rinne. Noch eine Zahl, noch eine Rinne. Ich könnte ewig so weitermachen.",
      474,
      358,
      0.76,
      33270,
    ],
    [
      "Starttor",
      "Das Starttor ist offen. Mauritz ist trotzdem dagegengelaufen.",
      "Tor gedruckt. Das Loch in der Mitte hat gar keinen Faden gekostet.",
      312,
      226,
      0.94,
      51360,
    ],
    [
      "Zeltplatz",
      "Das Zuschauerlager steht. Von oben sieht es aus wie ein Nadelkissen.",
      "Drei Zelte, drei Spitzen. Heinz hat sich nur einmal draufgesetzt.",
      872,
      358,
      0.96,
      52000,
    ],
    [
      "Hütchen und Reifen",
      "Hütchen und Reifen sind da, und alles ist rund. Burgi musste sich kurz hinsetzen.",
      "Heute vierzigmal im Kreis gedreht. Mir ist noch ein bisschen schwindlig.",
      1096,
      330,
      0.84,
      21765,
    ],
    [
      "Pokal",
      "Der Pokal glänzt. Heinz hat ihn zur Probe schon achtmal gewonnen.",
      "Pokal fertig. Er steht so gerade, dass ich mich darin spiegeln wollte.",
      1122,
      496,
      0.88,
      45641,
    ],
    [
      "Startblock",
      "Vier Bahnen, vier Murmeln, kein Gedränge. Wastl findet das fast schade.",
      "Startblock sitzt. Alle vier Rinnen genau am richtigen Fleck, ich habe mit allen Beinen nachgemessen.",
      158,
      196,
      0.86,
      41903,
    ],
    [
      "Siegerpodest",
      "Das Podest leuchtet in Grün, Blau und Rot. Jetzt fehlen nur noch die Sieger.",
      "Podest bunt gemacht. Aus Gold wollte es Heinz. Ich habe ihm die Waage gezeigt.",
      1002,
      496,
      0.92,
      55800,
    ],
    [
      "Zeichnung",
      "Burgi hat das Podest nachgenagt, nur nach deiner Zeichnung. Es passt auf den Millimeter.",
      "Drei Ansichten mit einem Klick. Karl hat aus Versehen „Zauberei“ gerufen.",
      632,
      360,
      0.82,
      0,
    ],
    [
      "Anhänger",
      "Dein Anhänger ist bereit für den Drucker. Ab jetzt findet jeder seine Schultasche.",
      "Anhänger entworfen. Ich brauche acht davon, für jeden Schuh einen.",
      262,
      366,
      0.8,
      3400,
    ],
    [
      "Bahnteil",
      "Dein Bahnteil passt an alle anderen. Karl hat vor Erleichterung gepfiffen.",
      "Bahnteil passt! Oben hinein, unten hinaus. Besser wird es nicht.",
      366,
      456,
      0.98,
      22144,
    ],
    [
      "Zielbogen",
      "Die Strecke ist frei! Ganz München drückt deiner Murmel die Daumen.",
      "Rennen! Rennen! Rennen! Mehr habe ich heute nicht geschrieben.",
      884,
      486,
      0.86,
      0,
    ],
  ];
  const AB = 10; // so viele Teile braucht man für das Diplom, ab dann reicht die Strecke bis ins Ziel
  // Derselbe Weg steht in erzeuger/bilder-2-4-2.py
  const WEG =
    "M176 150C262 152 300 190 400 186S640 128 800 132S1090 150 1096 204S960 262 840 258S560 236 430 268S108 276 96 340S220 416 330 408S600 372 720 410S820 440 880 436";
  const TOR = [292, 338]; // zwischen diesen Stellen sieht man die Murmeln im Starttor nicht
  const M = "bilder/filomena/";
  const MURMELN = [
    ["rote", "#e8483b"],
    ["blaue", "#1d7ca1"],
    ["grüne", "#3aa01e"],
    ["lila", "#8a4fc4"],
  ];
  let meine = 0;
  const K = () => THEMEN.i242.kapitel;
  const reicht = n => (n >= AB ? 1 : n / TEILE.length);
  const bild = (name, x, y, k) =>
    `<image href="${M}${name}.svg" x="${(x - 100 * k).toFixed(1)}" y="${(y - 163 * k).toFixed(1)}" width="${200 * k}" height="${170 * k}"/>`;
  const kugel = (i, x, y) =>
    `<g class="fo-kugel" transform="translate(${x} ${y})"><g><circle r="10" fill="${MURMELN[i][1]}" stroke="#11181b" stroke-width="2.800"/><path d="M-7.500 4Q-2 -7 7.500 -4Q4 5 -7.500 4Z" fill="#ffd21f"/></g>${i == meine ? '<path class="fo-ring" d="M0 -27l6 -9h-12Z" fill="#ffe14d" stroke="#11181b" stroke-width="2.600" stroke-linejoin="round"/>' : ""}</g>`;

  function szene(p, G) {
    const da = G.S.fertig;
    const n = G.zaehl();
    const hier = da.indexOf(false);
    const f = reicht(n);
    // Weiter unten heißt weiter vorn
    const reihe = TEILE.map((t, i) => [t, i]).sort((a, b) => a[0][4] - b[0][4]);
    const link = ([t, i]) => {
      const [name, , , x, y, k] = t;
      const lage = da[i] ? "ist gedruckt" : i == hier ? "kommt als Nächstes" : "fehlt noch";
      return `<a href="#${p}-i242-${i + 1}" class="${da[i] ? "da" : i == hier ? "hier" : ""}" aria-label="${i + 1}: ${K()[i].titel.replace(/([^!?])$/, "$1.")} ${name}, ${lage}"><title>${i + 1}: ${K()[i].titel}</title><g class="teil">${bild(`strecke-${i + 1}`, x, y, k)}</g></a>`;
    };
    // Die Nummern liegen über allen Teilen
    const nummer = ([, , , x, y], i) =>
      `<g class="nr ${da[i] ? "da" : i == hier ? "hier" : ""}" data-nr="${i + 1}" transform="translate(${x} ${y + 3})"><circle r="14.500"/><text y="5.400">${i + 1}</text></g>`;
    return `<svg viewBox="0 0 1180 520" role="group" aria-label="Rennstrecke am Olympiaberg mit 14 Teilen"><image href="${M}olympiaberg.svg" width="1180" height="520"/>${
      f
        ? `<path class="fo-strecke" d="${WEG}" pathLength="1000" stroke-dasharray="${(f * 1000).toFixed(0)} 1000"/>`
        : ""
    }<path class="fo-weg" d="${WEG}" fill="none"/>${reihe.map(link).join("")}<g class="fo-nummern">${TEILE.map(nummer).join("")}</g><g class="fo-netz"></g><g class="fo-murmeln"></g></svg>`;
  }

  /* ---------- Rennen starten ---------- */
  function vorbereiten(el, G) {
    const svg = el.querySelector(".fo-szene svg");
    const weg = svg.querySelector(".fo-weg");
    const lang = weg.getTotalLength();
    const f = reicht(G.zaehl());
    const ende = Math.max(26, lang * f);
    // Punkt auf der Strecke: s Bildpunkte vom Start, b quer dazu
    const ort = (s, b) => {
      const q = weg.getPointAtLength(Math.min(lang, Math.max(0, s)));
      const [u, v] = [weg.getPointAtLength(Math.max(0, s - 3)), weg.getPointAtLength(Math.min(lang, s + 3))];
      const l = Math.hypot(v.x - u.x, v.y - u.y) || 1;
      return [q.x - ((v.y - u.y) / l) * b, q.y + ((v.x - u.x) / l) * b];
    };
    const spur = i => (i - 1.5) * 9.4;
    const setz = S =>
      (svg.querySelector(".fo-murmeln").innerHTML = S.map((s, i) => [i, ...ort(s, spur(i))])
        .sort((a, b) => a[2] - b[2])
        .map(([i, x, y]) => kugel(i, x.toFixed(1), y.toFixed(1)))
        .join(""));
    setz([0, 1, 2, 3].map(i => 2 + i * 3));
    if (f && f < 1) {
      const [x, y] = ort(ende, 0);
      svg.querySelector(".fo-netz").innerHTML = bild("netz", Math.min(1090, x + 34), y + 34, 0.62);
    }
    return { svg, ort, spur, ende, f };
  }

  function rennen(el, G) {
    const { svg, ort, spur, ende, f } = vorbereiten(el, G);
    const ruf = el.querySelector(".fo-ruf");
    const knopf = el.querySelector(".fo-los");
    const p = location.hash.slice(1);
    const melde = (t, art = "") => {
      ruf.className = "fo-ruf " + art;
      ruf.innerHTML = t;
    };
    const naechstes = G.S.fertig.indexOf(false);
    const fehlt = naechstes < 0 ? "" : `<a href="#${p}-${naechstes + 1}">${TEILE[naechstes][0]}</a>`;
    if (!f) return melde(`Ohne Strecke kein Rennen. Filomena wartet auf dein erstes Modell: ${fehlt}.`);
    const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
    // Jede Murmel hat gute und schlechte Abschnitte, deshalb wechselt die Führung
    const Z = MURMELN.map(() => ({
      s: 0,
      v: 0,
      t: 0,
      w: Array.from({ length: 9 }, () => 0.82 + Math.random() * 0.36),
    }));
    const tempo = 150 + 130 * f;
    const kugeln = [];
    const G2 = svg.querySelector(".fo-murmeln");
    G2.innerHTML = MURMELN.map((_, i) => kugel(i, ...ort(0, spur(i)))).join("");
    kugeln.push(...G2.children);
    const fertig = () => {
      knopf.disabled = false;
      const R = Z.map((z, i) => [z.t, i]).sort((a, b) => a[0] - b[0]);
      const platz = R.findIndex(([, i]) => i == meine);
      const [name] = MURMELN[meine];
      const wie = ["gewinnt", "wird Zweite", "wird Dritte", "wird Vierte und hat trotzdem Spaß"][platz];
      melde(
        f < 1
          ? `Deine ${name} Murmel ${platz ? wie : "ist vorn"} und landet weich im Netz! Hier endet die Strecke noch. Filomena wartet auf: ${fehlt}.`
          : `Ziel! Deine ${name} Murmel ${wie}!${naechstes < 0 ? "" : ` Den Rest der Strecke hat Filomena aus Faden gesponnen. Es fehlt noch: ${fehlt}.`}`,
        "gut",
      );
      svg.classList.add("ziel");
    };
    svg.classList.remove("ziel");
    if (still) {
      Z.forEach(z => ((z.t = Math.random()), (z.s = ende)));
      const R = Z.map((z, i) => [z.t, i]).sort((a, b) => a[0] - b[0]);
      R.forEach(([, i], r) =>
        kugeln[i].setAttribute(
          "transform",
          `translate(${ort(ende - r * 21, spur(i) * 0.4).map(x => x.toFixed(1))})`,
        ),
      );
      return fertig();
    }
    knopf.disabled = true;
    melde("");
    const feld = el.querySelector(".fo-szene");
    let vor = null;
    let zeit = 0;
    let da = 0;
    const schritt = jetzt => {
      if (!svg.isConnected) return;
      const dt = Math.min(0.04, vor == null ? 0.016 : (jetzt - vor) / 1000);
      vor = jetzt;
      zeit += dt;
      Z.forEach((z, i) => {
        if (z.t) return;
        const soll = tempo * z.w[Math.min(8, Math.floor((z.s / ende) * 9))];
        z.v += (soll - z.v) * Math.min(1, dt * 2.4);
        z.s += z.v * dt;
        const halt = ende - da * 21;
        if (z.s >= halt) {
          z.s = halt;
          z.t = zeit;
          da++;
        }
        const enger = z.t ? 0.4 : 1;
        const [x, y] = ort(z.s, spur(i) * enger);
        kugeln[i].setAttribute("transform", `translate(${x.toFixed(1)} ${y.toFixed(1)})`);
        kugeln[i].firstChild.setAttribute("transform", `rotate(${(z.s * 5.7).toFixed(0)})`);
        kugeln[i].style.opacity = G.S.fertig[4] && y < 260 && x > TOR[0] && x < TOR[1] ? 0 : 1;
      });
      // Auf schmalen Bildschirmen fährt das Bild mit
      if (feld.scrollWidth > feld.clientWidth + 4)
        feld.scrollLeft = (ort(Z[meine].s, 0)[0] / 1180) * feld.scrollWidth - feld.clientWidth / 2;
      if (da < 4) requestAnimationFrame(schritt);
      else fertig();
    };
    requestAnimationFrame(schritt);
  }

  function buch(G) {
    const L = TEILE.map((t, i) => [i + 1, t]).filter(([n]) => G.S.fertig[n - 1]);
    const V = L.reduce((s, [, t]) => s + t[6], 0);
    const m = PRUEFEN.faden(V).meter;
    return `<div class="fo-buch"><h4>Filomenas Spinnbuch</h4>${
      L.length
        ? `<ul>${L.slice(-3)
            .map(([n, t]) => `<li><b>${n}</b><p>${t[2]}</p></li>`)
            .join(
              "",
            )}</ul><p class="faden">Verbraucht: <b>${Math.round(m)} m Faden</b>${m > 30 ? `, so viel wie für ${Math.round(m / 20)} Spinnennetze` : ""}.</p>`
        : `<p class="leer">Noch kein Eintrag. Mein Faden ist eingelegt, meine Turnschuhe sind geschnürt. Fehlt nur noch ein Modell!</p>`
    }</div>`;
  }

  return GESCHICHTE({
    thema: "i242",
    ort: "filomena242",
    klasse: "fo",
    mal: 7193528461n,
    dazu: 3580917246n,
    schild: "Gedruckt",

    oben(p, G) {
      const n = G.zaehl();
      return `<div class="fo-buehne"><div class="fo-szene" tabindex="-1">${szene(p, G)}</div><div class="fo-start"><span role="radiogroup" aria-label="Such dir eine Murmel aus">${MURMELN.map(([name, farbe], i) => `<button type="button" role="radio" aria-checked="${i == meine}" aria-label="${name} Murmel" data-m="${i}" style="--f:${farbe}"></button>`).join("")}</span><button type="button" class="laden fo-los">Rennen starten</button></div><p class="fo-ruf" role="status"></p></div><div class="fo-unten"><div class="fo-text"><h3>Filomena spinnt</h3><p>${
        n == G.N
          ? "Alle 14 Teile sind gedruckt! Das Murmelrennen am Olympiaberg kann stattfinden, und ganz München schaut zu."
          : n
            ? `<b>${n} von ${G.N}</b> Teilen sind gedruckt.${n < AB ? ` Mit jedem Teil wird die Strecke länger. Ab ${AB} Teilen spinnt Filomena den Rest bis ins Ziel.` : " Den Rest der Strecke hat Filomena aus Faden gesponnen."}`
            : "Karl plant das große <b>Murmelrennen am Olympiaberg</b>. Filomena, eine Koordinatenkreuzspinne, druckt alles dafür aus. „Faden rein, Modell raus!“, sagt sie. Die Modelle baust du am Computer."
      }</p>${G.eingabe()}<p class="ziele">${G.urkundenknopf()}</p></div><div>${buch(G)}<p class="fo-lehrkraft">Für Lehrkräfte: <a href="murmelrennen.html">Konten, Planungsblätter, Druckdateien und die Klassenbahn</a></p></div></div>`;
    },

    an(el, G) {
      if (!el.querySelector(".fo-szene")) return;
      vorbereiten(el, G);
      el.querySelector(".fo-los").addEventListener("click", () => rennen(el, G));
      el.querySelectorAll("[data-m]").forEach(
        b =>
          (b.onclick = () => {
            if (el.querySelector(".fo-los").disabled) return;
            meine = +b.dataset.m;
            el.querySelectorAll("[data-m]").forEach(c => c.setAttribute("aria-checked", c == b));
            vorbereiten(el, G);
          }),
      );
    },

    ziel: () => "Damit Filomena dieses Teil druckt",

    lohn(n, G) {
      const da = G.zaehl();
      return [
        `<img src="${M}strecke-${n}.svg" alt="">`,
        `<b>${TEILE[n - 1][1]}</b> ${da == G.N ? "Damit ist die ganze Rennstrecke fertig!" : `Für das Rennen ${da == 1 ? "ist jetzt ein Teil" : `sind jetzt ${da} von ${G.N} Teilen`} gedruckt. Lass auf der Übersicht deine Murmel rollen!`}`,
      ];
    },

    zurueck: z =>
      `Willkommen zurück am Olympiaberg! ${z == 1 ? "Ein Teil ist" : `${z} von 14 Teilen sind`} schon gedruckt.`,

    urkunde: {
      ab: AB,
      knopf: "Faden-Diplom drucken",
      haus: "Druckerei Filomena, Olympiapark, München",
      titel: "Faden-Diplom",
      satz: (z, N) =>
        `hat <b>${z} von ${N} Teilen</b> für das Murmelrennen am Computer konstruiert, dabei nie den Faden verloren und darf sich <b>Konstrukteurin</b> oder <b>Konstrukteur</b> nennen.`,
      liste: [
        "Werkstücke auf Papier planen",
        "Skizzen mit Maßen festlegen",
        "Körper austragen, drehen und ausformen",
        "Material hinzufügen und entfernen",
        "Varianten durch neue Werte bauen",
        "Zeichnungen aus dem Modell ableiten",
      ],
      bild: "bilder/filomena/urkunde.svg",
    },
  });
})();
