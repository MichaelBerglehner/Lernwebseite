/* Filmpalast: die Übersicht von Modul 2.8.2.

   Ein Baum voller Faultiere mit eigenem Kino. Am Anfang steht alles still. Jede geschaffte Stunde bringt ein Faultier in Bewegung:
   die ersten acht ruckeln wie Einzelbilder, die anderen sechs laufen weich wie mit Schlüsselbildern. Auf der Leinwand wechselt der
   Film, und auf „Film ab!“ läuft die Premiere. Dort sind auch die eigenen Filme zu sehen, solange die Seite offen ist.

   PLAETZE   Mitte jedes Faultiers im breiten Bild (1600 × 900) und im hohen Bild (900 × 1860). erzeuger/bilder-2-8-2.js liest die
             Zahlen von hier und zeichnet die Äste dazu. Nach einer Änderung: node erzeuger/bilder-2-8-2.js palast
   LEUTE     je Stunde { k (Name der Datei), n (Name), lohn (Satz auf der letzten Seite der Stunde), auf (Ansage in der Premiere) }
   SAETZE    je nach Zahl der geschafften Stunden [Figur, Name, was sie sagt]

   Hier steht auch, was sich der Browser aus dem Trickstudio merkt (TRICKSTAND aus js/trick/aufgabe.js): nur mit Häkchen und nur,
   welche Aufgaben gelöst sind. Filme und Animationen merkt sich das Studio selbst, siehe „Auf diesem Gerät merken“ dort. */
const PALAST = (() => {
  const B = "bilder/palast/";
  const F = "bilder/figuren/";
  // Plätze Anfang
  const PLAETZE = {
    breit: { b: 1600, h: 900, s: 0.8, leinwand: [560, 128, 480, 270], schild: [800, 62, 0.92] },
    hoch: { b: 900, h: 1860, s: 1, leinwand: [70, 158, 760, 428], schild: [450, 76, 1.2] },
    leute: [
      [132, 700, 155, 770],
      [392, 712, 450, 762],
      [132, 440, 745, 770],
      [392, 452, 155, 1012],
      [132, 176, 450, 1010],
      [392, 196, 745, 1012],
      [655, 690, 155, 1254],
      [945, 690, 450, 1250],
      [1208, 186, 745, 1246],
      [1468, 190, 155, 1488],
      [1208, 452, 450, 1496],
      [1468, 448, 745, 1496],
      [1468, 700, 155, 1738],
      [1208, 712, 450, 1738],
    ],
  };
  // Plätze Ende
  const person = (k, n, lohn, auf) => ({ k, n, lohn, auf });
  const LEUTE = [
    person("stillfried", "Stillfried", "Stillfried hat sich <b>bewegt</b>. Acht Bilder, eine Hand, und der ganze Baum hat geklatscht. Langsam.", "in „Die Hand“"), // prettier-ignore
    person("flip", "Flip Buch", "Flip Buch blättert sein erstes Daumenkino. Seitdem hört er <b>nicht mehr auf</b>.", "in „Ball gehabt“"), // prettier-ignore
    person("lou", "Lou Ping", "Lou Ping dreht sich <b>für immer</b>. Wo die Schleife anfängt, sieht man nicht. Sie selbst auch nicht.", "in „Mir ist nicht schlecht“"), // prettier-ignore
    person("anne", "Anne Halten", "Anne Halten ruft nach jedem Bild <b>Stopp</b>. Endlich hat sie den passenden Beruf.", "in „Halt dich fest“"), // prettier-ignore
    person("cliff", "Cliff Hänger", "Cliff Hänger hängt an einer Hand. Wie es ausgeht, steht in <b>eurem Storyboard</b>.", "in „Fortsetzung folgt“"), // prettier-ignore
    person("buehnhild", "Bühnhild", "Bühnhild hämmert schon an der <b>nächsten Kulisse</b>. Eure steht, und die Kamera wackelt nicht.", "in „Der Ring des Nagelungen“"), // prettier-ignore
    person("tim", "Tim Ing", "Tim Ing weiß jetzt, wie lang eine Pause sein muss. <b>So lang … … … wie eben.</b>", "in „Gleich passiert was“"), // prettier-ignore
    person("tuschnelda", "Tuschnelda", "Tuschnelda schlägt die Becken zusammen: <b>Euer Film ist fertig!</b> Drei Faultiere sind davon aufgewacht.", "in „Ein Becken voller Krach“"), // prettier-ignore
    person("kay", "Kay Frame", "Kay Frame schwingt <b>ganz weich</b>. Gezeichnet hast du nur die Schlüsselbilder.", "in „Das Schlüsselerlebnis“"), // prettier-ignore
    person("ela", "Ela Stisch", "Ela Stisch hüpft und bleibt dabei <b>immer gleich viel Ela</b>. Nur mal platt, mal lang.", "in „Gummi ohne Bären“"), // prettier-ignore
    person("meta", "Meta Morphose", "Meta Morphose wechselt Form und Farbe. Das <b>Tuch</b> bleibt. Irgendwo muss man eine Grenze ziehen.", "in „Alles wird bunt“"), // prettier-ignore
    person("marion", "Marion Ette", "Marion Ette tanzt. Die <b>Gelenke</b> sitzen, und die Fäden hast du gezogen.", "in „An der langen Leine“"), // prettier-ignore
    person("intro", "Intro Vert", "Intro Vert schaut hinter seinem Blatt hervor. Dein <b>Intro</b> gefällt ihm. Er sagt es nur nicht laut.", "in „Bitte nicht klatschen“"), // prettier-ignore
    person("theo", "Theo End", "Theo End verbeugt sich. Der <b>Vorhang</b> fällt, und das ganze Kino klatscht in normaler Geschwindigkeit.", "in „Ast la vista“"), // prettier-ignore
  ];
  const N = LEUTE.length;
  const SAETZE = [
    ["hektick", "Hek Tick", "Neunzig Minuten. Ein Faultier. Ein Blatt. Und dann sagt ihr mir, das war der TRAILER?"],
    ["stillfried", "Stillfried", "Ich habe gewinkt. Mit Absicht. Das war mein Sport für diese Woche."],
    ["flip", "Flip Buch", "Kino ohne Strom und ohne Werbung. Man braucht nur einen Daumen. Ich habe da eher eine Kralle."],
    ["lou", "Lou Ping", "Mir ist überhaupt nicht schlecht. Mir ist überhaupt nicht schlecht. Mir ist überhaupt nicht schlecht."],
    ["anne", "Anne Halten", "Weiter. Stopp. Weiter. Stopp. Das heißt Stop Motion, und ich bin dafür geboren."],
    ["cliff", "Cliff Hänger", "Ob ich loslasse? Das erfahrt ihr in der nächsten Folge."],
    ["buehnhild", "Bühnhild", "Ich habe einen Wald gebaut. Aus Pappe. Mitten im Wald. Bitte nicht fragen."],
    ["tim", "Tim Ing", "Ein guter Witz besteht zur Hälfte aus … … … Pause."],
    ["tuschnelda", "Tuschnelda", "TSCHING! Entschuldigung. Ich wollte nur wissen, ob noch alle wach sind."],
    ["kay", "Kay Frame", "Ich mache Anfang und Ende. Den Rest rechnet der Computer. So stelle ich mir Arbeit vor."],
    ["ela", "Ela Stisch", "Beim Landen platt, beim Fliegen lang. Auf der Waage ist beides gleich, ich habe nachgeschaut."],
    ["meta", "Meta Morphose", "Heute früh war ich noch ein Stern. Aber das war mir zu spitz."],
    ["marion", "Marion Ette", "Jemand zieht an meinen Fäden. Gut so, von allein wäre ich heute nicht aufgestanden."],
    ["intro", "Intro Vert", "Gleich läuft mein Vorspann. Könnten sich bitte alle umdrehen?"],
    ["anni-ruft", "Anni Mation", "Vierzehn Faultiere in Bewegung, das gab es noch nie! Der Goldene Ast geht an … DICH!"],
  ]; // prettier-ignore
  /* ---------- Was im Trickstudio gelöst ist ---------- */
  const ORT = "trick282";
  const darf = () => !!LERNSTAND.paket || THEMEN.i282.extras?.merkt();
  let uhr = 0;
  const sichere = () => {
    if (!darf()) return;
    try {
      localStorage.setItem(ORT, JSON.stringify({ sterne: TRICKSTAND.sterne }));
    } catch (e) {
      // Dann bleibt es nur bis zum Schließen der Seite da
    }
  };
  TRICKSTAND.merken = () => {
    clearTimeout(uhr);
    uhr = setTimeout(sichere, 400);
  };
  addEventListener("pagehide", sichere);
  try {
    Object.assign(TRICKSTAND.sterne, JSON.parse(localStorage.getItem(ORT) || "null")?.sterne);
  } catch (e) {
    // nichts gespeichert
  }

  // Welcher Film läuft auf der Leinwand?
  const film = n => (n == N ? 6 : n > 11 ? 5 : n > 8 ? 4 : n > 5 ? 3 : n > 2 ? 2 : n ? 1 : 0);
  const ruhig = () => matchMedia("(prefers-reduced-motion: reduce)").matches;
  // Das bewegte Bild, für alle mit „Bewegung verringern“ das stehende
  const bild = (k, an) => `${B}${k}${an && !ruhig() ? "" : "-still"}.svg`;

  /* ---------- Eigene Filme, solange die Seite offen ist: Name, und wie man sie auf eine Leinwand zeichnet ---------- */
  const NAMEN = { film: "Euer Stop-Motion-Film", winken: "Dein Winken", ball: "Dein Ball", kino: "Dein Daumenkino", test: "Euer Testdreh", intro: "Dein Intro" }; // prettier-ignore
  function eigene() {
    const filme = Object.entries(TRICKSTAND.filme).filter(([, f]) => f.bilder.length > 2 && f.bilder.some(x => x.f || x.s?.length)); // prettier-ignore
    const werke = Object.entries(TRICKSTAND.werke).filter(([k, W]) => NAMEN[k] && W.ebenen.length);
    return [
      ...filme.map(([k, f]) => ({
        n: f.name || NAMEN[k] || "Dein Film",
        dauer: TRICK.dauer(f),
        male: (g, t) => TRICK.maleBild(g, g.canvas.width, g.canvas.height, f.bilder[TRICK.bei(f, t)], { vorlage: f.vorlage }), // prettier-ignore
      })),
      ...werke.map(([k, W]) => ({
        n: NAMEN[k],
        dauer: W.dauer,
        male: (g, t) => TWEEN.male(g, W, t, { b: g.canvas.width, h: g.canvas.height }),
      })),
    ];
  }

  /* ---------- Premiere ---------- */
  function premiere(G) {
    const n = G.zaehl();
    const dabei = LEUTE.filter((_, i) => G.S.fertig[i]);
    const E = eigene();
    const d = document.createElement("dialog");
    d.className = "as-premiere inhalt";
    d.setAttribute("aria-label", "Premiere im Filmpalast");
    d.innerHTML = `<div class="as-saal"><div class="as-schirm"></div><i class="as-links"></i><i class="as-rechts"></i></div><p class="ziele"><button type="button" class="laden nochmal">Noch einmal</button>${E.map((x, i) => `<button type="button" class="hell" data-eigen="${i}"></button>`).join("")}<button type="button" class="hell zu">Schließen</button></p>`;
    document.body.append(d);
    d.querySelectorAll("[data-eigen]").forEach((b, i) => (b.textContent = E[i].n));
    const schirm = d.querySelector(".as-schirm");
    let lauf = 0; // jede neue Vorführung beendet die alte
    const warte = ms => new Promise(r => setTimeout(r, ms));
    const tafel = (t, klein = "", b = "") => (schirm.innerHTML = `<div class="as-tafel">${b ? `<img src="${b}" alt="">` : ""}<p><b>${t}</b>${klein}</p></div>`); // prettier-ignore
    async function zeige() {
      const nr = ++lauf;
      const da = () => nr == lauf && d.isConnected;
      d.classList.remove("auf");
      tafel("Der Filmpalast zeigt", n == N ? "Alle vierzehn. Ungekürzt." : "das Neueste vom Ast");
      await warte(500);
      d.classList.add("auf");
      await warte(2600);
      for (const p of dabei) {
        if (!da()) return;
        tafel(p.n, p.auf, bild(p.k, true));
        await warte(n > 7 ? 1900 : 2400);
      }
      if (!da()) return;
      if (n == N) tafel("Der Goldene Ast geht an: dich!", "Anni Mation weint. Hek Tick sitzt zum ersten Mal still.", B + "goldener-ast.svg"); // prettier-ignore
      else tafel("Fortsetzung folgt", N - n == 1 ? "Ein Faultier steht noch still." : `${N - n} Faultiere stehen noch still.`, bild("cliff", G.S.fertig[4])); // prettier-ignore
    }
    function spiele(x) {
      const nr = ++lauf;
      d.classList.add("auf");
      schirm.innerHTML = '<canvas width="960" height="540"></canvas>';
      const g = schirm.firstChild.getContext("2d");
      const t0 = performance.now();
      const schritt = t => {
        if (nr != lauf || !d.isConnected) return;
        x.male(g, ((t - t0) / 1000) % x.dauer);
        requestAnimationFrame(schritt);
      };
      requestAnimationFrame(schritt);
    }
    d.addEventListener("close", () => d.remove());
    d.addEventListener("click", e => {
      if (e.target == d || e.target.closest(".zu")) return d.close();
      if (e.target.closest(".nochmal")) zeige();
      const k = e.target.closest("[data-eigen]");
      if (k) spiele(E[k.dataset.eigen]);
    });
    d.showModal();
    zeige();
  }

  /* ---------- Übersicht ---------- */
  const pz = (x, von) => +((x / von) * 100).toFixed(2) + "%";
  const ort = () => {
    const { breit: b, hoch: h } = PLAETZE;
    const [x, y, w] = b.leinwand;
    const [u, v, k] = h.leinwand;
    return `--x:${pz(x, b.b)};--y:${pz(y, b.h)};--g:${pz(w, b.b)};--a:${pz(u, h.b)};--b:${pz(v, h.h)};--k:${pz(k, h.b)}`;
  };
  const G = GESCHICHTE({
    thema: "i282",
    ort: "palast282",
    klasse: "palast",
    mal: 4669201609n,
    dazu: 9159655941n,
    schild: "Bewegt sich",

    oben(p, G) {
      const da = G.S.fertig;
      const n = G.zaehl();
      const hier = da.indexOf(false);
      const T = THEMEN.i282.kapitel;
      const [wer, name, satz] = SAETZE[n];
      const weiter =
        hier < 0 ? "" : ` <a href="#${p}-i282-${hier + 1}">${n ? `Weiter mit Stunde ${hier + 1}` : "Los mit Stunde 1"}</a>`; // prettier-ignore
      return `<div class="as-rahmen"><div class="as-baum"><img class="as-film" src="${B}leinwand-${film(n)}.svg" alt="" style="${ort()}">${LEUTE.map(
        (k, i) => {
          const [x, y, a, b] = PLAETZE.leute[i];
          const lage = da[i] ? "bewegt sich" : i == hier ? "kommt als Nächstes" : "steht still";
          return `<a href="#${p}-i282-${i + 1}" class="as-wer${da[i] ? " da" : i == hier ? " hier" : ""}" style="--x:${pz(x, 1600)};--y:${pz(y, 900)};--a:${pz(a, 900)};--b:${pz(b, 1860)}" title="${i + 1}: ${T[i].titel}" aria-label="${i + 1}: ${T[i].titel}, ${k.n}, ${lage}"><img src="${bild(k.k, da[i])}" alt=""><b>${i + 1}</b></a>`;
        },
      ).join(
        "",
      )}${n ? '<button type="button" class="as-ab">Film ab!</button>' : ""}</div></div><div class="as-rede" role="status"><img src="${F}${wer}.svg" alt=""><p><b>${name}:</b> „${satz}“${weiter}</p></div><div class="vb-unten"><div class="vb-text"><h3>Filmpal<em>ast</em></h3><p>${
        n == N
          ? "Alle vierzehn bewegen sich. <b>Drück auf „Film ab!“</b> und nimm deinen Preis entgegen."
          : n
            ? `<b>${n} von ${N}</b> Faultieren bewegen sich. Auf „Film ab!“ läuft, was schon fertig ist.`
            : "Im Tierpark steht ein Baum voller Faultiere mit <b>eigenem Kino</b>. Der erste Film dauerte neunzig Minuten: Ein Faultier kaut ein Blatt. Das Publikum dachte, der Projektor klemmt. Jetzt soll Bewegung hinein. In den Stunden 5 bis 8 drehst du einen eigenen Stop-Motion-Film, danach animierst du mit Schlüsselbildern."
      }</p>${G.eingabe()}</div><div class="as-dazu"><h4>Was du am Ende kannst</h4><ul><li>Einzelbild- und Vektoranimation unterscheiden und passend einsetzen</li><li>Bewegungen mit Storyboard und Schlüsselbildern planen</li><li>Einen Stop-Motion-Film drehen, schneiden und vertonen</li><li>Animationen im richtigen Format ausgeben</li></ul><p class="ziele"><a class="hell" href="arbeitsblaetter/IT-2-8-2-spickzettel.pdf" target="_blank" rel="noopener">Spickzettel (PDF)</a>${G.urkundenknopf()}</p></div></div>`;
    },

    an(el, G) {
      el.querySelector(".as-ab")?.addEventListener("click", () => premiere(G));
      el.querySelector(".ge-merk input")?.addEventListener("change", e => {
        if (e.target.checked) return setTimeout(sichere);
        try {
          localStorage.removeItem(ORT);
        } catch (x) {
          // dann war auch nichts gespeichert
        }
      });
    },

    ziel: n => `Damit sich ${LEUTE[n - 1].n} bewegt`,

    lohn(n, G) {
      const z = G.zaehl();
      return [
        `<img src="${bild(LEUTE[n - 1].k, true)}" alt="">`,
        `${LEUTE[n - 1].lohn} ${z == N ? "Alle vierzehn bewegen sich. Drück in der Übersicht auf „Film ab!“" : `${z == 1 ? "Ein Faultier bewegt" : `${z} Faultiere bewegen`} sich schon, ${N - z == 1 ? "eines steht" : `${N - z} stehen`} noch still.`}`,
      ];
    },

    zurueck: z =>
      `Willkommen zurück! ${z == 1 ? "Ein Faultier bewegt" : `${z} Faultiere bewegen`} sich schon. Deine Filme stecken nicht im Code. Öffne dafür deine Projektdatei im Studio.`,

    urkunde: {
      ab: 12,
      knopf: "Urkunde drucken",
      haus: "Filmpalast im Baum, Reihe 1",
      titel: "Der Goldene Ast",
      satz: (z, M) => `hat in <b>${z} von ${M} Stunden</b> Faultiere in Bewegung gebracht. Das hat vorher noch niemand geschafft.`, // prettier-ignore
      liste: [
        "Einzelbild- und Vektoranimation unterscheiden und passend einsetzen",
        "Bildrate, Schleife und Dateigröße beurteilen",
        "Einen Trickfilm mit Storyboard planen und als Stop Motion drehen",
        "Schnitt, Timing und Ton auf den Punkt bringen",
        "Mit Schlüsselbildern, Kurven und Gelenken animieren",
        "Animationen passend zum Zweck ausgeben",
      ],
      bild: "bilder/palast/goldener-ast.svg",
    },
  });
  return Object.assign(G, { LEUTE, N, SAETZE, PLAETZE, B, F, bild, eigene, premiere });
})();
