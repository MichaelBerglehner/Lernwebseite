/* Pythia versteht dich: die Übersicht von Modul 2.6.1.

   Pythia ist eine Python mit Headset. Sie arbeitet als Dolmetscherin in der Reptilienstation „Schuppenglück“ in München:
   Was man ihr in der Sprache Python sagt, führt sie aus, Zeile für Zeile und genau so, wie es dasteht. Ein Stromausfall hat
   die Steuerung gelöscht. Jede Stunde bringt ein Terrarium wieder ans Laufen und eine Zeile in das Programm station.py.
   Bei „Nachtschicht!“ läuft das Programm: Eine Zeile nach der anderen leuchtet, und das Terrarium dazu wird munter.

   TERRARIEN  [Name, Satz auf der letzten Seite, Zeile in station.py, was dort gerufen wird]
   Daneben stehen die Sterne aus den Programmieraufgaben und Eckis Käfersammlung. Beides kommt aus PYSTAND (js/python/aufgabe.js).
   Die Bilder zeichnet erzeuger/bilder-2-6-1.py. */
const PYTHIA = (() => {
  const TERRARIEN = [
    [
      "Pythias Büro",
      "Pythia ist wieder wach. Und sie nimmt dich beim Wort.",
      "wecke(pythia)",
      [
        "Pythia: „Ich höre. Aber bitte genau.“",
        "Pythia: „‚Irgendwie‘ kenne ich nicht. Zeile für Zeile, bitte.“",
      ],
    ],
    [
      "Die Durchsage",
      "Die Durchsage geht wieder. Ganz ohne Anführungszeichen, zum Glück nur beim Sprechen.",
      'print("Guten Abend!")',
      ["Pythia: „Guten Abend, Schuppenglück!“", "Pythia: „Test, Test. Klammer auf, Klammer zu.“"],
    ],
    [
      "Das Gedächtnis",
      "Pythias Gedächtnis ist wieder da. Sie weiß sogar noch, was sie gestern gegessen hat.",
      "tiere = 14",
      ["Leon: „Ich merke mir nur Farben. Aber alle!“", "Leon: „Heute bin ich ein int.“"],
    ],
    [
      "Der Empfang",
      "Am Empfang fragt Pythia wieder nach. Und sie hört auch zu.",
      'gast = input("Wer da? ")',
      ["Leon: „Wer da? Ich verwandle dich in eine Zahl!“", "Leon: „Aus ‚12‘ mache ich 12. Einfach so.“"],
    ],
    [
      "Bärbels Wüste",
      "Bärbels Lampe weiß wieder, wann sie an sein muss.",
      "if temperatur < 28: lampe_an()",
      ["Bärbel: „Aaah. 31 Grad. Perfekt.“", "Bärbel: „Lampe aus? Nur über meinen Schal!“"],
    ],
    [
      "Leons Ast",
      "Leon findet wieder für jede Lage die passende Farbe.",
      'elif warm: leon.farbe = "grün"',
      ["Leon: „Grün. Nein, gelb. Doch, grün!“", "Leon: „Wenn beides stimmt, werde ich gepunktet.“"],
    ],
    [
      "Hildes Atelier",
      "Hilde zeichnet wieder. Vier gleiche Seiten, und niemand muss alles viermal sagen.",
      "for i in range(5): hilde.stern()",
      ["Hilde: „Noch 144 Grad nach links …“", "Hilde: „Langsam. Kunst braucht Runden.“"],
    ],
    [
      "Kais Teich",
      "Kai wird wieder satt. Und danach hört die Schleife auch auf.",
      "while hunger > 0: fuettere(kai)",
      ["Kai: „Noch einer. Noch einer. Noch … rülps.“", "Kai: „False! Ich bin satt. Glaub ich.“"],
    ],
    [
      "Der Nachtgang",
      "Happs rollt wieder durch den dunklen Gang und findet jeden leeren Napf.",
      "happs.nachtrunde()",
      ["Happs: „Weg frei. Weg frei. Gecko.“", "Happs: „Psst. Der da schläft.“"],
    ],
    [
      "Eckis Labor",
      "In Eckis Labor krabbelt kein Käfer mehr. Außer im Glas.",
      "ecki.jage(kaefer)",
      ["Ecki: „Zeile 7! Da sitzt einer!“", "Ecki: „Ein Semikolon? Hm, schmeckt nach Java.“"],
    ],
    [
      "Der Befehlsautomat",
      "Der Automat lernt jetzt eigene Befehle. Einmal erklären, hundertmal benutzen.",
      "def nacht(tier): licht(tier, 0)",
      ["Automat: „fünf rein, fünfundzwanzig raus. Pling!“", "Automat: „Rückgabe erfolgt. Bitte entnehmen.“"],
    ],
    [
      "Ottos Register",
      "Otto hat wieder alle auf der Liste. Er fängt übrigens bei null an.",
      "for t in register: nacht(t)",
      ["Otto: „Nummer null ist da. Nummer eins ist da.“", "Otto: „Index 14? Gibt es hier nicht. Halt!“"],
    ],
    [
      "Der Planungstisch",
      "Dein Plan hängt an der Wand. Jetzt wird gebaut.",
      "plan = zeichne_struktogramm()",
      ["Hilde: „Erst zeichnen, dann tippen.“", "Pythia: „Ein Plan! Ich liebe Pläne.“"],
    ],
    [
      "Die Eröffnung",
      "Alle Terrarien leuchten, und dein eigenes Programm läuft. Die Station ist wieder offen!",
      "station.oeffne()",
      [
        "Alle: „Hurra! Und jetzt Ruhe, wir schlafen am Tag.“",
        "Pythia: „Programm beendet mit Exit-Code 0. Das ist gut!“",
      ],
    ],
  ];
  const AB = 10; // so viele Stunden braucht man für die Urkunde
  const ORT = "python261"; // Programme, Sterne und Käfer
  const T = () => THEMEN.i261;
  const K = () => T().kapitel;
  const esc = t => t.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

  /* ---------- Sterne, Programme und Käfer merken: nur mit Häkchen oder in ByCS ---------- */
  const darf = () => !!LERNSTAND.paket || T().extras?.merkt();
  let uhr = 0;
  const sichere = () => {
    if (!darf()) return;
    // Sehr viele oder lange Programme passen nicht überall hin. Die ältesten fallen dann weg
    let P = Object.entries(PYSTAND.prog).map(([k, v]) => [k, String(v).slice(0, 12000)]);
    while (P.length && JSON.stringify(P).length > 45000) P = P.slice(1);
    try {
      localStorage.setItem(
        ORT,
        JSON.stringify({
          sterne: PYSTAND.sterne,
          kaefer: PYSTAND.kaefer,
          schrift: PYSTAND.schrift,
          prog: Object.fromEntries(P),
        }),
      );
    } catch (e) {
      // Dann bleibt alles nur bis zum Schließen der Seite da
    }
  };
  PYSTAND.merken = () => {
    clearTimeout(uhr);
    uhr = setTimeout(sichere, 600);
  };
  addEventListener("pagehide", sichere);
  try {
    const d = JSON.parse(localStorage.getItem(ORT) || "null");
    ["sterne", "kaefer", "prog"].forEach(n => Object.assign(PYSTAND[n], d?.[n]));
    if (d?.schrift) PYSTAND.schrift = d.schrift;
  } catch (e) {
    // nichts gespeichert
  }

  /* ---------- Die Station ---------- */
  function programm(G) {
    const da = G.S.fertig;
    const hier = da.indexOf(false);
    const Z = TERRARIEN.map(([, , zeile], i) =>
      da[i]
        ? `<li data-n="${i}">${PYFARBEN(zeile)[0]}</li>`
        : `<li data-n="${i}" class="leer"><i>${i == hier ? `# Stunde ${i + 1} fehlt noch` : "#"}</i></li>`,
    );
    return `<ol class="g6-station" aria-label="Das Programm station.py">${Z.join("")}</ol>`;
  }
  function regal(p, G) {
    const da = G.S.fertig;
    const hier = da.indexOf(false);
    return `<div class="g6-regal">${TERRARIEN.map(([name], i) => {
      const lage = da[i] ? "läuft" : i == hier ? "kommt als Nächstes" : "ist noch dunkel";
      return `<a href="#${p}-i261-${i + 1}" class="${da[i] ? "da" : i == hier ? "hier" : ""}" data-n="${i}" aria-label="${i + 1}: ${K()[i].titel.replace(/([^!?])$/, "$1.")} ${name}, ${lage}" title="${i + 1}: ${K()[i].titel}"><span class="g6-glas"><img src="${PYSTAND.bild("terrarium-" + (i + 1))}" alt="" loading="lazy"><i class="g6-augen"></i></span><b>${i + 1}</b></a>`;
    }).join("")}</div>`;
  }

  let laeuft = 0;
  function nachtschicht(el, G) {
    const ruf = el.querySelector(".g6-ruf");
    const knopf = el.querySelector(".g6-los");
    const da = G.S.fertig;
    const L = da.map((f, i) => (f ? i : -1)).filter(i => i >= 0);
    if (!L.length) {
      ruf.innerHTML = `Das Programm ist noch leer. Kein Wunder, dass es dunkel ist. <a href="${location.hash.split("/")[0]}-1">Los mit Stunde 1!</a>`;
      return;
    }
    const id = ++laeuft;
    const ruhig = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const spruch = i => TERRARIEN[i][3][Math.floor(Math.random() * TERRARIEN[i][3].length)];
    const aus = () => el.querySelectorAll(".dran").forEach(x => x.classList.remove("dran"));
    if (ruhig) {
      ruf.textContent = spruch(L.at(-1));
      return;
    }
    knopf.disabled = true;
    let n = 0;
    const weiter = () => {
      if (id != laeuft || !knopf.isConnected) return;
      aus();
      if (n == L.length) {
        knopf.disabled = false;
        ruf.innerHTML =
          L.length == G.N
            ? "<b>Alles läuft. Gute Nacht, Schuppenglück!</b>"
            : `<b>${L.length} von ${G.N} Zeilen</b> sind geschafft. Danach wird es dunkel.`;
        return;
      }
      const i = L[n++];
      el.querySelectorAll(`[data-n="${i}"]`).forEach(x => x.classList.add("dran"));
      el.querySelector(`.g6-station [data-n="${i}"]`)?.scrollIntoView({ block: "nearest" });
      ruf.textContent = spruch(i);
      setTimeout(weiter, L.length > 8 ? 1150 : 1500);
    };
    weiter();
  }

  /* ---------- Eckis Käfersammlung und die Sterne ---------- */
  // Namen und Erklärungen stehen auch in js/python/pythia.js. Hier reichen die Kürzel, der Rest kommt beim Anklicken dazu.
  const KAEFER =
    "klammerlaus doppelpunktfloh gaensemotte einrueckassel gleichling syntaxschabe namenswanze typenfalter wertwurm nullfliege indexhuepfer punktmuecke modulgrille parameterameise endlosraupe denkzecke".split(
      " ",
    );
  const sternzahl = () => {
    let [n, von] = [0, 0];
    K().forEach(k =>
      k.schritte.forEach((s, i) => {
        if (s.art != "python" || s.frei) return;
        von += s.stufen.length;
        n += Math.min(s.stufen.length, PYSTAND.sterne[k.titel + i] || 0);
      }),
    );
    return [n, von];
  };
  function sammlung() {
    const [n, von] = sternzahl();
    const k = KAEFER.filter(x => PYSTAND.kaefer[x]).length;
    return `<div class="g6-sammlung"><h4>Eckis Käfersammlung</h4><p>${k ? `<b>${k} von ${KAEFER.length}</b> Fehlerarten hast du schon erwischt.` : "Jeder Fehler ist ein Käfer. Ecki sammelt sie alle, auch deine."}</p><div class="g6-glaeser">${KAEFER.map(x => `<button type="button" data-k="${x}" class="${PYSTAND.kaefer[x] ? "da" : ""}" aria-label="${PYSTAND.kaefer[x] ? "Gefunden" : "Noch nicht gefunden"}"${PYSTAND.kaefer[x] ? "" : " disabled"}><img src="${PYSTAND.bild("kaefer-" + x)}" alt="" loading="lazy"></button>`).join("")}</div><p class="g6-steckbrief" role="status"></p><p class="g6-sterne"><b>★ ${n} von ${von}</b> Sternen aus den Programmieraufgaben</p><p class="ziele"><a class="laden" href="pythonwerkstatt.html">Freie Python-Werkstatt</a> <a class="laden hell" href="arbeitsblaetter/IT-2-6-1-spickzettel.pdf" target="_blank" rel="noopener">Spickzettel (PDF)</a></p></div>`;
  }

  const G = GESCHICHTE({
    thema: "i261",
    ort: "pythia261",
    klasse: "p6",
    mal: 6120984357n,
    dazu: 3905127748n,
    schild: "Licht an",

    oben(p, G) {
      const n = G.zaehl();
      return `<div class="g6-buehne"><div class="g6-links"><p class="g6-datei">station.py</p>${programm(G)}<button type="button" class="laden g6-los">Nachtschicht!</button></div><div class="g6-rechts">${regal(p, G)}<p class="g6-ruf" role="status">${n == G.N ? "Alle 14 Terrarien leuchten." : n ? "" : "Stromausfall! In den Terrarien leuchten nur noch Augen."}</p></div></div><div class="vb-unten"><div class="vb-text"><h3>Pythia versteht dich</h3><p>${
        n == G.N
          ? "Alle 14 Terrarien leuchten wieder, und jede Zeile in <b>station.py</b> hast du verdient."
          : n
            ? `<b>${n} von ${G.N}</b> Terrarien leuchten wieder. Jede Stunde kommt eine Zeile in <b>station.py</b> dazu.`
            : "In der Münchner Reptilienstation <b>Schuppenglück</b> ist der Strom ausgefallen, und die ganze Steuerung ist weg. Helfen kann nur Pythia, die Dolmetscherin. Sie versteht genau eine Sprache: <b>Python</b>. Und sie nimmt alles wörtlich."
      }</p>${G.eingabe()}<p class="ziele">${G.urkundenknopf()}</p></div><div>${sammlung()}</div></div>`;
    },

    an(el, G) {
      const los = el.querySelector(".g6-los");
      if (!los) return;
      los.onclick = () => nachtschicht(el, G);
      el.querySelector(".ge-merk input")?.addEventListener("change", e => {
        if (e.target.checked) return sichere();
        try {
          localStorage.removeItem(ORT);
        } catch (x) {
          // dann war auch nichts gespeichert
        }
      });
      el.querySelectorAll(".g6-glaeser .da").forEach(
        b =>
          (b.onclick = async () => {
            await PYSTAND.lade();
            const x = PY.KAEFER[b.dataset.k];
            const m = PYSTAND.kaefer[b.dataset.k];
            el.querySelector(".g6-steckbrief").innerHTML =
              `<b>${x.n}</b> (${x.art}), ${m == 1 ? "einmal" : m + "-mal"} gefangen. ${esc(x.t)} <i>${esc(x.h)}</i>`;
          }),
      );
    },

    ziel: n => `Damit das Licht angeht (${TERRARIEN[n - 1][0]})`,

    lohn(n, G) {
      const da = G.zaehl();
      return [
        `<img src="${PYSTAND.bild("terrarium-" + n)}" alt="">`,
        `<b>${TERRARIEN[n - 1][1]}</b> ${da == G.N ? "Damit ist station.py komplett!" : `In <b>station.py</b> steht jetzt: <code class="pyc">${esc(TERRARIEN[n - 1][2])}</code>`}`,
      ];
    },

    zurueck: z =>
      `Willkommen zurück! ${z == 1 ? "Ein Terrarium leuchtet" : `${z} von 14 Terrarien leuchten`} schon.`,

    urkunde: {
      ab: AB,
      knopf: "Urkunde drucken",
      haus: "Reptilienstation Schuppenglück, München",
      titel: "Diplom in Schlangensprache",
      satz: (z, N) =>
        `spricht fließend Python und hat in <b>${z} von ${N} Stunden</b> eine ganze Reptilienstation wieder zum Laufen gebracht.`,
      liste: [
        "Algorithmen als Struktogramm und Ablaufplan darstellen",
        "Variablen, Eingaben und Datentypen richtig einsetzen",
        "Verzweigungen und Schleifen programmieren",
        "Eigene Funktionen mit Parametern und Rückgabewert schreiben",
        "Daten in Listen verwalten",
        "Fehler systematisch suchen und beheben",
      ],
      bild: "bilder/figuren/pythia-freut.svg",
    },
  });

  // Der Name der Klasse ge- steht schon außen herum. Für die letzte Seite Python einfärben
  const schluss = T().extras.schluss;
  T().extras.schluss = (...a) => {
    setTimeout(() => PYFARBEN.in(document));
    return schluss(...a);
  };
  return G;
})();
