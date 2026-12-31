/* Spiele: Modul 2.6.1 Algorithmen (Pythia). Alles läuft nur im Browser.

   Schritt { art: "spiel", name: "pythia-typen", daten: {...} }. Ein Spiel zählt als Aufgabe, wenn alles erledigt ist.

   pythia-woertlich   Anweisungen in die richtige Reihenfolge bringen. Pythia führt sie in einer Szene genau so aus
   pythia-funk        Partnerübung: ein Bild nur mit Worten beschreiben
   pythia-typen       Leon nimmt die Farbe des Datentyps an. werte: [[Text, "int" | "float" | "str" | "bool", Grund]]
   pythia-einlass     Ist die Bedingung True oder False? stufe: 1 (Vergleiche) oder 2 (mit and, or, not)
   pythia-range       Frösche auf Steinen: Welches range trifft genau diese Zahlen? runden: [[von, bis, Schritt]]
   pythia-kaefer      Fehler suchen. programme: [{ code, zeile, art: "syntax" | "laufzeit" | "logik", kaefer, t }]
   pythia-kiste       Testen ohne Code. runden: [{ frage, regel, wahl: [Ausgaben], programm, soll, zeile, t }]
                      Mit beispiel: 10 steht dieser Test schon in der Tabelle
   pythia-mappe       Projektmappe. teil: "idee" (Eingabe, Verarbeitung, Ausgabe), "tests" (Testprotokoll)
                      oder "abgabe" (alles auf einem Blatt, drucken oder speichern)
   pythia-projekt     Projekt für die Stunden 13 und 14 wählen, siehe PROJEKTE in inhalte/informatik/projekte-2-6-1.js

   Das Aussehen steht in css/pythia.css. */

/* ---------- Wörtlich genommen ---------- */
{
  /* Oben steht die Szene. Links liegen die Anweisungen, rechts füllt man Pythias Liste. Beim Start führt sie die Liste
     Schritt für Schritt aus, und man sieht, was passiert.

     wand     Farbe der Wand. grund: was davor ist, 720 × 180. Auf dem Handy wird es gestaucht, deshalb nichts Rundes
     dinge    z => [[Name, Bild, x (Mitte), y (Abstand vom Boden), Höhe, "um" oder "oben"]], alles in Prozent der Szene.
              "um" ist gespiegelt, "oben" hängt an der Decke
     wo       Ort -> x von Pythia
     blase    x => [von, bis]: Hier darf die Sprechblase stehen, ohne etwas Wichtiges zu verdecken
     karten   [Text, z => was schiefgeht ("" heißt: klappt), z => was sich ändert, was Pythia sagt]
     plaetze  so viele Schritte gehören in die Liste. vor: Dieser Schritt steht schon da */
  const LAGEN = [
    {
      titel: "Pythia soll Kai einen Fisch bringen.",
      wand: "#dff1ea",
      grund:
        '<path d="M0 47H720M0 94H720" stroke="#c6e2d7" stroke-width="2"/><path d="M-5 142H725V185H-5z" fill="#dcc79d"/><path d="M500 185C506 163 560 154 600 153S690 152 725 156V185z" fill="#7fc4e8"/>',
      start: { ort: "Tür", zu: true, fisch: false, satt: false },
      wo: { Tür: 14, Eimer: 27, Kai: 66 },
      blase: () => [11, 100],
      dinge: z => [
        ["tuer", "wort-tuer", 7, 21, 70],
        ["eimer", z.zu ? "wort-eimer-zu" : "wort-eimer-auf", 41, 8, 46],
        ["kai", z.satt ? "figuren/kai-satt" : "figuren/kai-hunger", 86, 9, 60, "um"],
        ["fisch", z.fisch && !z.satt && "wort-fisch", z.ort == "Kai" ? 73 : 34, 40, 15],
      ],
      frage: "Zum Eimer gehen, klar. Und dann?",
      hinweis: "Schritt 1 steht schon da. Klick an, was danach kommt.",
      fertig: z => z.satt,
      fehlt: "Fertig. Kai hat aber immer noch Hunger.",
      lob: "Schnapp! Kai ist satt.",
      plaetze: 5,
      vor: 0,
      karten: [
        ["Geh zum Eimer.", () => "", z => (z.ort = "Eimer"), "Ich stehe am Eimer."],
        [
          "Mach den Deckel auf.",
          z => (z.ort != "Eimer" ? "Welchen Deckel? Hier ist keiner." : ""),
          z => (z.zu = false),
          "Deckel ist offen. Puh, riecht das!",
        ],
        [
          "Nimm einen Fisch heraus.",
          z =>
            z.ort != "Eimer"
              ? "Ich greife ins Leere. Wo ist der Eimer?"
              : z.zu
                ? "Rums! Der Deckel ist noch zu."
                : "",
          z => (z.fisch = true),
          "Ich habe einen Fisch.",
        ],
        ["Geh zu Kai.", () => "", z => (z.ort = "Kai"), "Ich stehe vor Kai."],
        [
          "Gib Kai den Fisch.",
          z =>
            !z.fisch
              ? "Welchen Fisch? Ich habe keinen."
              : z.ort != "Kai"
                ? "Kai ist dort drüben. Er kommt nicht dran."
                : "",
          z => (z.satt = true),
          "Schnapp! Kai ist satt.",
        ],
      ],
    },
    {
      titel: "Pythia soll die flackernde Birne wechseln.",
      wand: "#fff0d2",
      grund:
        '<path d="M0 60H720" stroke="#f3dfb4" stroke-width="2"/><path d="M-5 142H725V185H-5z" fill="#ecc77d"/>',
      start: { ort: "Karton", strom: true, heiss: true, birne: "alt" },
      wo: { Schalter: 18, Karton: 41, Lampe: 60 },
      blase: () => [10, 71],
      dinge: z => [
        ["schalter", z.strom ? "wort-schalter-an" : "wort-schalter-aus", 6, 30, 52],
        ["karton", z.birne == "neu" ? "wort-karton-leer" : "wort-karton-voll", 30, 7, 34],
        ["birne", z.birne != "alt" && "wort-birne", 48, 7, 24],
        [
          "lampe",
          "wort-lampe-" +
            (z.birne == "alt"
              ? z.strom
                ? "flackert"
                : z.heiss
                  ? "heiss"
                  : "kalt"
              : z.birne == "neu"
                ? z.strom
                  ? "an"
                  : "neu"
                : "leer"),
          77,
          39,
          61,
          "oben",
        ],
        ["baerbel", z.birne == "neu" && z.strom ? "baerbel-wohl" : "baerbel-kalt", 79, 3, 43],
      ],
      frage: "Die neue Birne ist da. Was zuerst?",
      hinweis: "Klick an, was Pythia zuerst tun soll.",
      fertig: z => z.birne == "neu" && z.strom,
      fehlt: "Fertig. Es ist aber noch dunkel und kalt.",
      lob: "Es werde Licht!",
      plaetze: 5,
      karten: [
        [
          "Schalte den Strom aus.",
          z => (z.strom ? "" : "Der Strom ist schon aus."),
          z => ((z.ort = "Schalter"), (z.strom = false)),
          "Klack. Der Strom ist aus.",
        ],
        [
          "Warte fünf Minuten.",
          z => (z.strom ? "Ich warte. Die Birne wird nur noch heißer." : ""),
          z => (z.heiss = false),
          "Tick, tack. Jetzt ist die Birne kalt.",
        ],
        [
          "Schraub die alte Birne heraus.",
          z =>
            z.strom ? "Zapp! Mir stehen die Schuppen zu Berge." : z.heiss ? "Autsch! Die ist noch heiß." : "",
          z => ((z.ort = "Lampe"), (z.birne = "")),
          "Die alte Birne ist draußen.",
          "Lampe",
        ],
        [
          "Schraub die neue Birne hinein.",
          z => (z.birne == "alt" ? "Da steckt schon eine drin. Knirsch!" : ""),
          z => ((z.ort = "Lampe"), (z.birne = "neu")),
          "Die neue Birne sitzt.",
          "Lampe",
        ],
        [
          "Schalte den Strom ein.",
          z =>
            z.strom
              ? "Der Strom ist schon an."
              : z.birne != "neu"
                ? "Strom ist an. Nur Licht macht das keins."
                : "",
          z => ((z.ort = "Schalter"), (z.strom = true)),
          "Klack. Es werde Licht!",
          "Schalter",
        ],
      ],
    },
    {
      titel: "Pythia soll hinausgehen und absperren.",
      wand: "linear-gradient(90deg, #ffe9c9 50%, #2a4266 50%)",
      grund: '<path d="M-5 142H360V185H-5z" fill="#d9b98a"/><path d="M360 142H725V185H360z" fill="#4f7a4a"/>',
      orte: ["drinnen", "draußen"],
      start: { ort: "drinnen", offen: false, gesperrt: true, weg: false },
      wo: { drinnen: 22, innen: 34, außen: 71 },
      blase: x => (x < 50 ? [0, 43] : [57, 100]), // die Tür bleibt frei
      dinge: z => [
        ["mond", "wort-mond", 88, 60, 34, "oben"],
        ["tuer", z.offen ? "wort-haustuer-auf" : "wort-haustuer-zu", 50, 14, 82],
        ["schloss", z.gesperrt ? "wort-schloss-zu" : "wort-schloss-auf", 60.5, 38, 28],
      ],
      frage: "Abgesperrt! Was zuerst?",
      hinweis: "Klick an, was Pythia zuerst tun soll. Eine Anweisung bleibt übrig.",
      fertig: z => z.weg,
      fehlt: "Und wer sperrt jetzt ab?",
      lob: "Klick. Feierabend!",
      plaetze: 5,
      karten: [
        [
          "Sperr die Tür auf.",
          z => (z.gesperrt ? "" : "Sie ist schon aufgesperrt."),
          z => ((z.ort = z.ort == "außen" ? "außen" : "innen"), (z.gesperrt = false)),
          "Klick. Aufgesperrt.",
        ],
        [
          "Mach die Tür auf.",
          z => (z.gesperrt ? "Geht nicht. Abgesperrt!" : z.offen ? "Sie ist schon offen." : ""),
          z => ((z.ort = z.ort == "außen" ? "außen" : "innen"), (z.offen = true)),
          "Die Tür ist offen.",
          "innen",
        ],
        [
          "Geh hinaus.",
          z => (z.offen ? "" : "Rums! Die Tür ist noch zu."),
          z => (z.ort = "außen"),
          "Draußen. Frische Luft!",
          "innen",
        ],
        [
          "Mach die Tür zu.",
          z => (!z.offen ? "Sie ist schon zu." : z.ort != "außen" ? "Zu. Aber ich bin drinnen!" : ""),
          z => (z.offen = false),
          "Die Tür ist zu.",
        ],
        [
          "Sperr die Tür ab.",
          z =>
            z.offen ? "Halt! Sie ist noch offen." : z.ort != "außen" ? "Klick. Und ich bin drinnen!" : "",
          z => ((z.gesperrt = true), (z.weg = true)),
          "Klick. Feierabend!",
        ],
        ["Klopf an.", () => "Klopf, klopf. Ich warte …", () => {}, "", "innen"],
      ],
    },
  ];
  const PAUSE = 1250; // Millisekunden je Schritt, damit man Pythias Satz lesen kann
  const pfad = b => (b.includes("/") ? `bilder/${b}.svg` : PYSTAND.bild(b));

  SPIELKASTEN("p61", "pythia-woertlich", {
    titel: "Wörtlich genommen",
    tipps: () => [
      "Klick an, was als Nächstes drankommt. Es wandert in Pythias Liste. Sind alle Plätze voll, drück auf „Los, Pythia!“.",
      "Du musst nicht alles auf einmal wissen. Drück ruhig schon nach zwei Schritten auf „Los, Pythia!“ und schau, wie weit sie kommt.",
      "Klappt ein Schritt nicht? Klick ihn in der Liste an. Dann ist sein Platz wieder frei, und du kannst etwas anderes einsetzen.",
    ],
    bau(el, d, gut, k) {
      let runde = 0;
      const zeig = () => {
        const L = LAGEN[runde];
        const M = L.misch || (L.misch = k.misch(L.karten.map((_, i) => i)));
        let P = []; // welche Karte liegt auf welchem Platz?
        let laeuft = false;
        const leer = () =>
          (P = Array.from({ length: L.plaetze }, (_, n) => (n == 0 ? (L.vor ?? null) : null)));
        const frei = () => P.indexOf(null);
        leer();
        el.innerHTML = `<p class="g6-auftrag"><b>Auftrag ${runde + 1} von ${LAGEN.length}:</b> ${L.titel}</p><div class="g6-szene" role="img" aria-label="Bild zum Auftrag" style="background:${L.wand}"><svg viewBox="0 0 720 180" preserveAspectRatio="none" aria-hidden="true">${L.grund}</svg>${(L.orte || []).map(o => `<span>${o}</span>`).join("")}</div><div class="g6-zwei"><div><h4>Das kannst du ihr sagen</h4><div class="g6-karten"></div></div><div><h4>Pythias Liste <button type="button" class="hell zurueck">leeren</button></h4><ol class="g6-liste"></ol></div></div>${k.fuss(LAGEN.length, L.hinweis)}`;
        el.querySelector(".sp-fuss").insertAdjacentHTML(
          "beforeend",
          '<button type="button" class="los">Los, Pythia!</button>',
        );
        k.stand(runde);
        const S = el.querySelector(".g6-szene");
        const ruf = Object.assign(document.createElement("p"), { className: "g6-sagt" });
        ruf.setAttribute("aria-live", "polite");
        S.append(ruf);

        // Die Szene: Was sich bewegt, bleibt dasselbe Bild. So gleitet Pythia von einem Ort zum nächsten
        const stelle = (name, bild, x, y, h, art = "") => {
          let i = S.querySelector(`[data-n="${name}"]`);
          if (!bild) return i?.remove();
          if (!i) {
            i = Object.assign(new Image(), { alt: "", draggable: false });
            i.dataset.n = name;
            S.insertBefore(i, ruf);
          }
          const src = pfad(bild);
          if (i.getAttribute("src") != src) i.src = src;
          i.className = art;
          i.style.cssText = `--x:${x}%;--y:${y}%;--h:${h}%`;
        };
        const szene = (z, satz, miene = "", ort = z.ort) => {
          L.dinge(z).forEach(D => stelle(...D));
          const x = L.wo[ort];
          stelle(
            "pythia",
            "figuren/pythia" + (miene && "-" + miene),
            x,
            6,
            66,
            miene == "stutzt" ? "wackel" : "",
          );
          ruf.innerHTML = `<span>${satz}</span>`;
          rede(x);
        };
        // Die Sprechblase steht über Pythia, aber immer ganz im Bild und wenn möglich im freien Bereich
        let mund = 0;
        const rede = (x = mund) => {
          mund = x;
          const [W, w] = [S.clientWidth, ruf.offsetWidth];
          if (!W) return;
          const [von, bis] = L.blase(x).map(p => (p / 100) * W);
          const passtHin = bis - von >= w + 12;
          const [a, b] = passtHin ? [von + 6, bis - w - 6] : [8, W - w - 8];
          const links = Math.max(a, Math.min((x / 100) * W - w / 2, b));
          ruf.style.setProperty("--links", (links / W) * 100 + "%");
          ruf.style.setProperty("--zipfel", Math.max(16, Math.min((x / 100) * W - links, w - 16)) + "px");
          ruf.style.setProperty("--x", x + "%");
        };
        new ResizeObserver(() => rede()).observe(S);

        const male = (stand = []) => {
          el.querySelector(".g6-karten").innerHTML = M.map(
            i =>
              `<button type="button" data-i="${i}"${P.includes(i) || laeuft ? " disabled" : ""} class="${P.includes(i) ? "weg" : ""}">${L.karten[i][0]}</button>`,
          ).join("");
          // Nach einem Fehler leuchtet kein Platz: Erst muss etwas aus der Liste heraus
          const f = laeuft || stand.includes("falsch") ? -1 : frei();
          el.querySelector(".g6-liste").innerHTML = P.map((i, n) =>
            i == null
              ? `<li class="${n == f ? "dran" : "frei"}"><span>${n == f ? "Was kommt jetzt?" : ""}</span></li>`
              : `<li class="${stand[n] || ""}"><button type="button" data-n="${n}"${laeuft || (n == 0 && L.vor != null) ? " disabled" : ' title="Aus der Liste nehmen"'}>${L.karten[i][0]}</button></li>`,
          ).join("");
          el.querySelector(".los").disabled = laeuft;
          el.querySelector(".zurueck").disabled = laeuft;
          k.passt();
        };
        const neu = () => {
          szene({ ...L.start }, L.frage);
          male();
        };
        neu();

        el.querySelector(".g6-karten").onclick = e => {
          const b = e.target.closest("button");
          if (!b) return;
          const f = frei();
          if (f < 0)
            return k.melde(
              "Die Liste ist voll. Klick zuerst einen Schritt in der Liste an, dann wird sein Platz frei.",
            );
          P[f] = +b.dataset.i;
          neu();
          const n = P.filter(i => i == null).length;
          k.melde(
            n ? `Schritt ${f + 1} steht. Was kommt danach?` : "Die Liste ist voll. Drück auf „Los, Pythia!“.",
          );
          if (!n) el.querySelector(".los").focus({ preventScroll: true });
        };
        el.querySelector(".g6-liste").onclick = e => {
          const b = e.target.closest("button");
          if (!b) return;
          P[b.dataset.n] = null;
          neu();
          k.melde(`Platz ${+b.dataset.n + 1} ist wieder frei. Was gehört hierhin?`);
        };
        el.querySelector(".zurueck").onclick = () => {
          leer();
          neu();
          k.melde(L.hinweis);
        };
        el.querySelector(".los").onclick = () => {
          const z = { ...L.start };
          const bis = frei() < 0 ? P.length : frei();
          const stand = [];
          if (!bis) return k.melde("Die Liste ist noch leer. Klick zuerst eine Anweisung an.");
          laeuft = true;
          S.scrollIntoView({ block: "nearest", behavior: k.ruhig() ? "auto" : "smooth" }); // auf dem Handy steht sie weiter oben
          szene(z, "Ich lese deine Liste.", "redet");
          male();
          const ende = (t, art) => {
            laeuft = false;
            male(stand);
            k.melde(t, art);
          };
          const schritt = n => {
            if (!el.isConnected) return;
            if (n == bis) {
              if (L.fertig(z)) return geschafft();
              szene(z, bis < P.length ? "Erledigt. Und jetzt?" : L.fehlt, bis < P.length ? "" : "stutzt");
              return bis < P.length
                ? ende(`Bis hierher klappt alles. Was kommt als Schritt ${bis + 1}?`)
                : ende("Das Ziel ist noch nicht erreicht. Klick in der Liste an, was weg soll.", "nein");
            }
            const [, prob, tut, sagt, dort] = L.karten[P[n]];
            const w = prob(z);
            if (w) {
              stand[n] = "falsch";
              szene(z, w, "stutzt", dort || z.ort);
              return ende(`Schritt ${n + 1} klappt noch nicht. Klick in der Liste an, was weg soll.`, "nein");
            }
            tut(z);
            stand[n] = "gut";
            szene(z, sagt, "redet");
            male(stand);
            k.melde(`Pythia führt Schritt ${n + 1} aus.`);
            setTimeout(() => schritt(n + 1), PAUSE);
          };
          const geschafft = () => {
            szene(z, L.lob, "freut");
            male(stand);
            runde++;
            k.stand(runde);
            el.querySelector(".los").remove();
            if (runde < LAGEN.length) {
              k.melde("Geschafft! Jede Anweisung war eindeutig und kam zur richtigen Zeit.", "ja");
              return k.weiter("Nächster Auftrag", zeig);
            }
            k.melde("Drei Aufträge, keine Beulen. Du hast gerade Algorithmen gebaut!", "ja");
            gut();
          };
          setTimeout(() => schritt(0), PAUSE / 2);
        };
      };
      zeig();
    },
  });
}

/* ---------- Bildfunk: beschreiben und nachzeichnen ---------- */
{
  const FARBE = ["#f4f7f8", "#c4d0d6", "#6f808a"];
  const bild = () => {
    // Fünf Formen auf einem Raster aus 4 × 3 Feldern, je 60 breit
    const P = STUNDE.misch(Array.from({ length: 12 }, (_, i) => i)).slice(0, 5);
    const wahl = L => L[Math.floor(Math.random() * L.length)];
    const teile = P.map((p, i) => {
      const [x, y] = [30 + (p % 4) * 60, 30 + Math.floor(p / 4) * 60];
      const g = wahl([13, 24]);
      const f = wahl(FARBE);
      const art = ["kreis", "quadrat", "dreieck", "strich", "kreuz"][(i + Math.floor(Math.random() * 2)) % 5];
      return {
        kreis: `<circle cx="${x}" cy="${y}" r="${g}" fill="${f}"/>`,
        quadrat: `<rect x="${x - g}" y="${y - g}" width="${2 * g}" height="${2 * g}" fill="${f}"/>`,
        dreieck: `<path d="M${x} ${y - g}L${x + g} ${y + g}H${x - g}z" fill="${f}"/>`,
        strich: `<path d="M${x - g} ${y}h${2 * g}"/>`,
        kreuz: `<path d="M${x - g} ${y - g}l${2 * g} ${2 * g}M${x + g} ${y - g}l${-2 * g} ${2 * g}"/>`,
      }[art];
    });
    // Zwei benachbarte Formen werden verbunden
    const [a, b] = P;
    teile.unshift(
      `<path d="M${30 + (a % 4) * 60} ${30 + Math.floor(a / 4) * 60}L${30 + (b % 4) * 60} ${30 + Math.floor(b / 4) * 60}"/>`,
    );
    return `<svg viewBox="0 0 240 180" role="img" aria-label="Bild aus einfachen Formen">${teile.join("")}</svg>`;
  };
  SPIELKASTEN("p61", "pythia-funk", {
    titel: "Bildfunk",
    tipps: () => [
      "Teil das Blatt in Gedanken in vier Spalten und drei Zeilen. „In der zweiten Spalte ganz oben …“",
      "Sag zuerst, welche Form es ist, dann wie groß, dann wo.",
    ],
    bau(el, d, gut, k) {
      let runde = 0;
      const neu = () => {
        const b = bild();
        el.innerHTML = `<div class="g6-funk"><div class="g6-schirm zu">${b}<b class="g6-geheim">Geheimes Bild, nur für ${runde ? "B" : "A"}</b><button type="button" class="auf">Bild aufdecken</button></div><ol><li>${runde ? "Jetzt tauscht ihr: <b>B</b> beschreibt, <b>A</b> zeichnet." : "Setzt euch <b>Rücken an Rücken</b>. Eine Person ist <b>A</b>, die andere <b>B</b>."}</li><li><b>${runde ? "B" : "A"}</b> deckt das Bild auf und beschreibt es nur mit Worten.</li><li><b>${runde ? "A" : "B"}</b> zeichnet auf Papier mit. Nicht schauen, nicht nachfragen!</li><li>Drückt auf „Wir sind fertig“ und vergleicht.</li></ol></div>${k.fuss(2, `Runde ${runde + 1} von 2`)}`;
        k.stand(runde);
        const s = el.querySelector(".g6-schirm");
        const knopf = s.querySelector("button");
        knopf.onclick = () => {
          if (s.classList.contains("zu")) {
            s.classList.replace("zu", "offen");
            knopf.textContent = "Bild verstecken";
          } else {
            s.classList.replace("offen", "zu");
            knopf.textContent = "Bild wieder aufdecken";
          }
          k.passt();
        };
        k.weiter("Wir sind fertig", () => {
          s.classList.remove("zu");
          s.classList.add("offen");
          knopf.remove();
          k.melde("Vergleicht! Bei welchem Satz lag es, wenn etwas nicht passt?");
          runde++;
          k.stand(runde);
          if (runde < 2) k.weiter("Rollen tauschen", neu);
          else {
            k.melde(
              "„Ein bisschen weiter links“ versteht jeder anders. Ein Computer versteht es gar nicht.",
              "ja",
            );
            gut();
          }
        });
      };
      neu();
    },
  });
}

/* ---------- Leon nimmt die Farbe des Datentyps an ---------- */
SPIELKASTEN("p61", "pythia-typen", {
  titel: "Leons Typenfarben",
  tipps: () => [
    "Schau zuerst auf die Anführungszeichen. Sind welche da, ist es immer ein Text, egal was drinsteht.",
    "Ein Punkt macht eine Kommazahl: 4.0 ist float, 4 ist int. True und False ohne Anführungszeichen sind bool.",
  ],
  bau(el, d, gut, k) {
    const ART = { int: "ganze Zahl", float: "Kommazahl", str: "Text", bool: "Wahrheits&shy;wert" };
    const L = k.misch(d.werte);
    let i = 0;
    let erste = 0;
    let versuch = 0;
    el.innerHTML = `<div class="g6-leon"><div class="g6-wert"></div><img src="${PYSTAND.bild("leon-neutral")}" alt="Leon"></div><div class="sp-wahl g6-arten">${Object.entries(
      ART,
    )
      .map(
        ([a, t]) =>
          `<button type="button" data-a="${a}" class="t-${a}"><b>${a}</b><small>${t}</small></button>`,
      )
      .join("")}</div>${k.fuss(L.length, "Welchen Datentyp hat der Wert neben Leon? Klick ihn an.")}`;
    const bild = el.querySelector("img");
    const zeig = () => {
      versuch = 0;
      bild.src = PYSTAND.bild("leon-neutral");
      el.querySelector(".g6-wert").innerHTML = `<code class="pyc">${PYFARBEN(L[i][0])[0]}</code>`;
      el.querySelectorAll(".g6-arten button").forEach(b => {
        b.disabled = false;
        b.classList.remove("ja", "nein");
      });
      k.passt();
    };
    el.querySelector(".g6-arten").onclick = e => {
      const b = e.target.closest("button");
      if (!b || b.disabled) return;
      const [wert, soll, grund] = L[i];
      if (b.dataset.a != soll) {
        versuch++;
        b.disabled = true;
        b.classList.add("nein");
        return k.melde(grund || `${wert} ist kein ${b.dataset.a}.`, "nein");
      }
      if (!versuch) erste++;
      bild.src = PYSTAND.bild("leon-" + soll);
      b.classList.add("ja");
      el.querySelectorAll(".g6-arten button").forEach(x => (x.disabled = true));
      k.melde(`Richtig: ${soll}, ${ART[soll]}.`, "ja");
      i++;
      k.stand(i);
      if (i < L.length) k.warte(750, zeig);
      else {
        k.melde(
          `${k.sterne(erste / L.length)} ${erste} von ${L.length} beim ersten Versuch. Leon ist beeindruckt.`,
          "ja",
        );
        gut();
      }
    };
    zeig();
  },
});

/* ---------- Otto an der Tür: True oder False? ---------- */
{
  const z = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
  const aus = L => L[z(0, L.length - 1)];
  const TIERE = ["Kai", "Ecki", "Leon", "Hilde", "Bärbel"];
  // [Bedingung, Variablen, Ergebnis]
  const LEICHT = [
    ["alter >= 12", () => ({ alter: aus([9, 11, 12, 13, 15]) }), v => v.alter >= 12],
    ["gewicht < 5", () => ({ gewicht: aus([3, 4.5, 5, 5.5, 8]) }), v => v.gewicht < 5],
    ['name == "Kai"', () => ({ name: aus(["Kai", "kai", "Ecki", "Kai"]) }), v => v.name == "Kai"],
    ["uhr != 22", () => ({ uhr: aus([21, 22, 22, 23]) }), v => v.uhr != 22],
    ["punkte > 10", () => ({ punkte: aus([9, 10, 11, 10]) }), v => v.punkte > 10],
    ["temperatur <= 28", () => ({ temperatur: aus([27, 28, 29, 28.5]) }), v => v.temperatur <= 28],
    ["zahl % 2 == 0", () => ({ zahl: z(3, 14) }), v => v.zahl % 2 == 0],
    ["len(name) > 4", () => ({ name: aus(TIERE) }), v => [...v.name].length > 4],
  ];
  const SCHWER = [
    [
      "alter >= 6 and alter < 18",
      () => ({ alter: aus([4, 6, 12, 18, 30]) }),
      v => v.alter >= 6 && v.alter < 18,
    ],
    [
      'tag == "Sa" or tag == "So"',
      () => ({ tag: aus(["Fr", "Sa", "So", "Mo"]) }),
      v => ["Sa", "So"].includes(v.tag),
    ],
    ["not satt", () => ({ satt: aus([true, false]) }), v => !v.satt],
    [
      "hunger > 5 and not schlaeft",
      () => ({ hunger: aus([4, 6, 9]), schlaeft: aus([true, false]) }),
      v => v.hunger > 5 && !v.schlaeft,
    ],
    [
      "temperatur < 20 or temperatur > 34",
      () => ({ temperatur: aus([18, 20, 27, 34, 36]) }),
      v => v.temperatur < 20 || v.temperatur > 34,
    ],
    [
      'name == "Otto" or gewicht < 2',
      () => ({ name: aus(["Otto", "Kai"]), gewicht: aus([1, 2, 4]) }),
      v => v.name == "Otto" || v.gewicht < 2,
    ],
    [
      "alter > 10 and mut",
      () => ({ alter: aus([9, 11, 14]), mut: aus([true, false]) }),
      v => v.alter > 10 && v.mut,
    ],
    ["not (a > 3 and b > 3)", () => ({ a: z(2, 5), b: z(2, 5) }), v => !(v.a > 3 && v.b > 3)],
  ];
  const py = w => (typeof w == "string" ? `"${w}"` : w === true ? "True" : w === false ? "False" : String(w));
  SPIELKASTEN("p61", "pythia-einlass", {
    titel: "Otto an der Tür",
    tipps: d => [
      "Setz in Gedanken den Wert für den Namen ein. Aus <code class='pyc'>alter &gt;= 12</code> wird <code class='pyc'>9 &gt;= 12</code>.",
      d.stufe == 2
        ? "Rechne beide Seiten einzeln aus. Bei and müssen beide True sein, bei or reicht eine."
        : "Bei &gt;= und &lt;= gehört die Grenze selbst dazu. 12 &gt;= 12 ist True.",
    ],
    bau(el, d, gut, k) {
      const L = k.misch(d.stufe == 2 ? SCHWER : LEICHT);
      const N = 10;
      let i = 0;
      let erste = 0;
      let jetzt = null;
      const F = Array.from({ length: N }, (_, n) => L[n % L.length]);
      el.innerHTML = `<div class="g6-tuer"><img src="bilder/figuren/otto.svg" alt="Otto"><div><p>Otto lässt nur durch, wenn das hier True ist:</p><div class="g6-wert"></div><div class="g6-werte"></div></div></div><div class="sp-wahl g6-ja"><button type="button" data-w="1">True, rein</button><button type="button" data-w="0">False, draußen bleiben</button></div>${k.fuss(N, "Setz die Werte in die Bedingung ein. Kommt True heraus oder False?")}`;
      const zeig = () => {
        const [t, neu, f] = F[i];
        const v = neu();
        jetzt = { t, v, w: f(v), falsch: false };
        el.querySelector(".g6-wert").innerHTML = `<code class="pyc">${PYFARBEN(t)[0]}</code>`;
        el.querySelector(".g6-werte").innerHTML = Object.entries(v)
          .map(([n, w]) => `<span class="pyw-var"><b>${n}</b><i>${py(w)}</i></span>`)
          .join("");
        el.querySelectorAll(".g6-ja button").forEach(b => (b.disabled = false));
        k.passt();
      };
      const kette = () => {
        const mit = jetzt.t.replace(/"[^"]*"|[a-zäöü]\w*/g, m =>
          Object.hasOwn(jetzt.v, m) ? py(jetzt.v[m]) : m,
        );
        return `<code>${mit.replace(/</g, "&lt;")}</code> ist <b>${jetzt.w ? "True" : "False"}</b>`;
      };
      el.querySelector(".g6-ja").onclick = e => {
        const b = e.target.closest("button");
        if (!b || b.disabled) return;
        const ok = !!+b.dataset.w == jetzt.w;
        el.querySelectorAll(".g6-ja button").forEach(x => (x.disabled = true));
        if (ok && !jetzt.falsch) erste++;
        k.melde(`${ok ? "Richtig." : "Leider nein."} ${kette()}.`, ok ? "ja" : "nein");
        i++;
        k.stand(i);
        if (i < N) return ok ? k.warte(1100, zeig) : k.weiter("Weiter", zeig);
        k.warte(ok ? 900 : 1800, () => {
          k.melde(`${k.sterne(erste / N)} ${erste} von ${N} richtig. Otto salutiert.`, "ja");
          gut();
        });
      };
      zeig();
    },
  });
}

/* ---------- Welches range trifft genau diese Zahlen? ---------- */
SPIELKASTEN("p61", "pythia-range", {
  titel: "Froschsteine",
  tipps: () => [
    "Die erste Zahl ist der Stein, auf dem es losgeht.",
    "Die zweite Zahl kommt selbst nicht mehr dran. Nimm eins mehr als der letzte Frosch.",
  ],
  bau(el, d, gut, k) {
    const MAX = 20;
    let i = 0;
    let W = [0, 5, 1];
    const zahlen = ([a, b, s]) => {
      const L = [];
      if (s) for (let x = a; s > 0 ? x < b : x > b; x += s) if (L.push(x) > 60) break;
      return L;
    };
    el.innerHTML = `<div class="g6-teich"></div><div class="g6-range"><code>for</code> <code>i</code> <code>in</code> <code>range(</code>${["Anfang", "Ende", "Schritt"].map((n, j) => `<span class="g6-dreh"><button type="button" data-j="${j}" data-d="1" aria-label="${n} größer">+</button><b data-w="${j}"></b><button type="button" data-j="${j}" data-d="-1" aria-label="${n} kleiner">−</button><small>${n}</small></span>`).join("<code>,</code>")}<code>):</code></div>${k.fuss(d.runden.length, "Stell die drei Zahlen so ein, dass genau die Steine mit Frosch gelb sind.")}`;
    const teich = el.querySelector(".g6-teich");
    const zeig = () => {
      const soll = zahlen(d.runden[i]);
      const ist = zahlen(W);
      teich.innerHTML = Array.from(
        { length: MAX + 1 },
        (_, n) =>
          `<span class="${ist.includes(n) ? "an" : ""}">${soll.includes(n) ? `<img src="${PYSTAND.bild("gast-frosch")}" alt="Frosch">` : ""}<b>${n}</b></span>`,
      ).join("");
      W.forEach((w, j) => (el.querySelector(`[data-w="${j}"]`).textContent = w));
    };
    const pruef = () => {
      const [a, b] = [zahlen(d.runden[i]), zahlen(W)];
      if (a.join() != b.join()) return;
      i++;
      k.stand(i);
      el.querySelectorAll(".g6-range button").forEach(b => (b.disabled = true));
      k.melde(
        `Getroffen! <code>range(${W[2] == 1 ? (W[0] ? `${W[0]}, ${W[1]}` : W[1]) : W.join(", ")})</code> liefert ${a.join(", ")}.`,
        "ja",
      );
      if (i == d.runden.length) return gut();
      k.weiter("Nächste Runde", () => {
        W = [0, 5, 1];
        el.querySelectorAll(".g6-range button").forEach(b => (b.disabled = false));
        k.melde("Wo sitzen die Frösche jetzt?");
        zeig();
      });
    };
    el.querySelector(".g6-range").onclick = e => {
      const b = e.target.closest("button");
      if (!b || b.disabled) return;
      const j = +b.dataset.j;
      W[j] = Math.max(j == 2 ? -4 : -1, Math.min(MAX + 1, W[j] + +b.dataset.d));
      if (j == 2 && !W[2]) W[2] = +b.dataset.d;
      zeig();
      pruef();
    };
    zeig();
  },
});

/* ---------- Käferjagd: In welcher Zeile steckt der Fehler? ---------- */
SPIELKASTEN("p61", "pythia-kaefer", {
  titel: "Käferjagd",
  tipps: () => [
    "Lies Zeile für Zeile und denk mit wie Pythia: Welche Variablen gibt es an dieser Stelle schon?",
    "Syntax: Pythia versteht den Satz nicht. Laufzeit: Sie versteht ihn, kann ihn aber nicht ausführen. Logik: Alles läuft, aber das Ergebnis ist falsch.",
  ],
  bau(el, d, gut, k) {
    const ART = { syntax: "Syntaxfehler", laufzeit: "Laufzeitfehler", logik: "Logikfehler" };
    let i = 0;
    let erste = 0;
    let daneben = 0;
    const zeig = () => {
      const P = d.programme[i];
      daneben = 0;
      el.innerHTML = `<div class="g6-jagd"><div><p>${P.soll}</p><ol class="g6-code">${PYFARBEN(P.code)
        .map((z, n) => `<li><button type="button" data-n="${n + 1}">${z || "&nbsp;"}</button></li>`)
        .join(
          "",
        )}</ol></div><div class="g6-fang"><img src="bilder/figuren/ecki.svg" alt="Ecki"><p>In welcher Zeile sitzt der Käfer?</p></div></div>${k.fuss(d.programme.length, "Klick auf die Zeile mit dem Fehler.")}`;
      k.stand(i);
      const fang = el.querySelector(".g6-fang");
      el.querySelector(".g6-code").onclick = e => {
        const b = e.target.closest("button");
        if (!b || b.disabled) return;
        if (+b.dataset.n != P.zeile) {
          daneben++;
          b.classList.add("g6-weg");
          b.disabled = true;
          return k.melde("Hier ist alles in Ordnung. Such weiter!", "nein");
        }
        b.classList.add("fund");
        el.querySelectorAll(".g6-code button").forEach(x => (x.disabled = true));
        k.melde("Gefunden! Was für ein Fehler ist das?");
        fang.innerHTML = `<div class="g6-arten3">${Object.entries(ART)
          .map(([a, t]) => `<button type="button" data-a="${a}">${t}</button>`)
          .join("")}</div>`;
        k.passt();
        fang.onclick = f => {
          const c = f.target.closest("button");
          if (!c || c.disabled) return;
          if (c.dataset.a != P.art) {
            daneben++;
            c.disabled = true;
            return k.melde(
              {
                syntax: "Der Satzbau stimmt. Pythia fängt an und hört nicht wegen der Schreibweise auf.",
                laufzeit: "Pythia stürzt hier nicht mitten im Lauf ab.",
                logik: "Das Programm läuft hier nicht bis zum Ende durch.",
              }[c.dataset.a],
              "nein",
            );
          }
          if (!daneben) erste++;
          const K = P.kaefer;
          fang.innerHTML = `<img src="${PYSTAND.bild("kaefer-" + K)}" alt=""><p><b>${ART[P.art]}</b><br>${P.t}</p>`;
          fang.onclick = null;
          PYSTAND.kaefer[K] = (PYSTAND.kaefer[K] || 0) + 1;
          PYSTAND.merken();
          i++;
          k.stand(i);
          if (i < d.programme.length) {
            k.melde("Käfer im Glas!", "ja");
            k.weiter("Nächster Käfer", zeig);
          } else {
            k.melde(
              `${k.sterne(erste / d.programme.length)} Alle gefangen, ${erste} davon auf Anhieb. Ecki ist satt.`,
              "ja",
            );
            gut();
          }
        };
      };
      k.passt();
    };
    zeig();
  },
});

/* ---------- Schwarze Kiste: testen, ohne den Code zu sehen ---------- */
SPIELKASTEN("p61", "pythia-kiste", {
  titel: "Die schwarze Kiste",
  tipps: () => [
    "Lies die Regel. Bei welchen Zahlen ändert sich etwas? Genau dort sitzen Fehler am liebsten.",
    "Teste die Zahl direkt vor der Grenze, die Grenze selbst und die Zahl dahinter. Denk auch an die 0.",
  ],
  bau(el, d, gut, k) {
    let i = 0;
    let summe = 0;
    const lauf = (text, x) => PY.sofort(text, { ein: [String(x)], ohneFrage: true }).aus.trim();
    const zeig = () => {
      const R = d.runden[i];
      const T = [];
      el.innerHTML = `<div class="g6-kiste"><div class="g6-regel"><h4>So soll es sein</h4>${R.regel}<div class="g6-box" aria-hidden="true"><i></i><b>?</b></div></div><div><h4>Dein Testprotokoll</h4><table><thead><tr><th>${R.frage}</th><th>soll</th><th>ist</th></tr></thead><tbody></tbody></table><form class="g6-test"><input type="number" inputmode="numeric" min="0" aria-label="${R.frage}" placeholder="${R.frage}" required><select aria-label="Das soll herauskommen" required><option value="">soll …</option>${R.wahl.map(w => `<option>${w}</option>`).join("")}</select><button type="submit">Testen</button></form></div></div>${k.fuss(d.runden.length, i ? "Neue Kiste, neuer Fehler. Womit fängst du an?" : "In Zeile 1 steht ein Beispiel. Welches Alter testest du als Nächstes?")}`;
      k.stand(i);
      if (R.beispiel != null) {
        // Die erste Zeile zeigt, wie ein Test aufgeschrieben wird
        const w = lauf(R.soll, R.beispiel);
        el.querySelector("tbody").innerHTML =
          `<tr><td>${R.beispiel}</td><td>${w}</td><td>${lauf(R.programm, R.beispiel)} ✓</td></tr>`;
      }
      const [zahl, soll] = [el.querySelector("input"), el.querySelector("select")];
      const form = el.querySelector("form");
      form.onsubmit = e => {
        e.preventDefault();
        const x = parseInt(zahl.value, 10);
        if (Number.isNaN(x) || !soll.value) return;
        if (T.includes(x) || x === R.beispiel)
          return k.melde("Das hast du schon getestet. Nimm eine andere Zahl.", "nein");
        const richtig = lauf(R.soll, x);
        if (soll.value != richtig)
          return k.melde(
            `Lies die Regel noch einmal: Soll bei ${x} wirklich „${soll.value}“ herauskommen?`,
            "nein",
          );
        T.push(x);
        const ist = lauf(R.programm, x);
        const falsch = ist != richtig;
        el.querySelector("tbody").insertAdjacentHTML(
          "beforeend",
          `<tr class="${falsch ? "fund" : ""}"><td>${x}</td><td>${richtig}</td><td>${ist} ${falsch ? "✗" : "✓"}</td></tr>`,
        );
        zahl.value = soll.value = "";
        k.passt();
        if (!falsch) {
          zahl.focus({ preventScroll: true });
          return k.melde(
            T.length < 4
              ? "Stimmt. Hier sitzt kein Käfer. Nächster Test!"
              : "Stimmt auch. Schau in die Regel: Bei welcher Zahl ändert sich das Ergebnis?",
          );
        }
        summe += T.length <= 3 ? 1 : T.length <= 6 ? 0.67 : 0.34;
        form.remove();
        el.querySelector(".g6-box").outerHTML = `<ol class="g6-code">${PYFARBEN(R.programm)
          .map((z, n) => `<li${n + 1 == R.zeile ? ' class="fund"' : ""}><span>${z}</span></li>`)
          .join("")}</ol>`;
        i++;
        k.stand(i);
        const wie = `${T.length == 1 ? "Gleich mit dem ersten Test" : `Nach ${T.length} Tests`} gefunden! ${R.t}`;
        if (i < d.runden.length) {
          k.melde(wie, "ja");
          return k.weiter("Nächste Kiste", zeig);
        }
        k.melde(`${k.sterne(summe / d.runden.length)} ${wie}`, "ja");
        gut();
      };
    };
    PYSTAND.lade().then(zeig);
  },
});

/* ---------- Projekt wählen ---------- */
SPIELKASTEN("p61", "pythia-projekt", {
  titel: "Projekt wählen",
  bau(el, d, gut, k) {
    const zeig = w => {
      const P = PROJEKTE_261[w];
      el.innerHTML = `<div class="g6-markt"><div class="g6-projekte" role="group" aria-label="Projekte">${Object.entries(
        PROJEKTE_261,
      )
        .map(
          ([x, p]) =>
            `<button type="button" data-p="${x}" aria-pressed="${x == w}"><img src="${p.bild}" alt=""><b>${p.n}</b><small aria-label="${p.schwer} von 3 Sternen">${"★".repeat(p.schwer)}</small></button>`,
        )
        .join(
          "",
        )}</div><div class="g6-projekt">${P ? `<h4>${P.n}</h4><p>${P.t}</p><p><b>Du übst:</b> ${P.uebt}</p>${P.muster ? `<pre class="pyw-muster">${P.muster}</pre>` : ""}` : `<img src="bilder/figuren/pythia-stutzt.svg" alt=""><p>Womit willst du die Gäste überraschen?</p>`}</div></div>${k.fuss(0, P ? "Gute Wahl? Dann geht es mit dem Pfeil weiter." : "Klick die Karten an und lies, worum es geht.")}`;
      el.querySelectorAll("[data-p]").forEach(
        b =>
          (b.onclick = () => {
            PYSTAND.prog.projektwahl = b.dataset.p;
            PYSTAND.merken();
            zeig(b.dataset.p);
            gut();
          }),
      );
      k.passt();
    };
    zeig(PYSTAND.prog.projektwahl);
    if (PYSTAND.prog.projektwahl) gut();
  },
});

/* ---------- Projektmappe: Idee, Testprotokoll, Abgabe ---------- */
/* Gespeichert wird in PYSTAND.prog: mappe (Idee und Tests), projektwahl, projekt (das Programm) und plan:projekt.
   Der Name steht nur auf dem Blatt. Er wird nirgends gespeichert. */
{
  const lies = () => {
    try {
      return { eva: ["", "", ""], tests: [], ...JSON.parse(PYSTAND.prog.mappe || "{}") };
    } catch (e) {
      return { eva: ["", "", ""], tests: [] };
    }
  };
  const schreib = m => {
    PYSTAND.prog.mappe = JSON.stringify(m);
    PYSTAND.merken();
  };
  const wahl = () => PROJEKTE_261[PYSTAND.prog.projektwahl];
  const esc = t =>
    String(t).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
  const EVA = [
    ["Eingabe", "Was tippt man ein?"],
    ["Verarbeitung", "Was rechnet oder entscheidet das Programm?"],
    ["Ausgabe", "Was erscheint auf dem Bildschirm?"],
  ];
  const heute = () =>
    new Date().toLocaleDateString("de-DE", { day: "numeric", month: "long", year: "numeric" });
  const lade = (inhalt, name, typ) => {
    const a = document.createElement("a");
    a.href = URL.createObjectURL(new Blob([inhalt], { type: typ + ";charset=utf-8" }));
    a.download = name;
    a.click();
    setTimeout(() => URL.revokeObjectURL(a.href), 4000);
  };

  /* Das Blatt für die Abgabe. planbild ist die Zeichnung als PNG */
  const blatt = (m, planbild, wer) => {
    const code = (PYSTAND.prog.projekt || "").replace(/\s+$/, "");
    const T = m.tests.filter(t => t.e || t.s || t.i);
    return `<h1>${esc(PROJEKT_261.titel())}</h1><p class="wer">${wer ? `${esc(wer)}, ` : ""}${heute()}</p><h2>Idee</h2><table>${EVA.map(([n], i) => `<tr><th>${n}</th><td>${esc(m.eva[i]) || "–"}</td></tr>`).join("")}${m.extra ? `<tr><th>Extra</th><td>${esc(m.extra)}</td></tr>` : ""}</table><h2>Struktogramm</h2>${planbild ? `<img class="g6-plan" src="${planbild}" alt="Struktogramm">` : "<p>Noch kein Struktogramm.</p>"}<h2>Programm</h2>${
      code
        ? `<ol class="code">${PYFARBEN(code)
            .map(z => `<li><span>${z || " "}</span></li>`)
            .join("")}</ol>`
        : "<p>Noch kein Programm.</p>"
    }<h2>Testprotokoll</h2>${T.length ? `<table><tr><th>Eingabe</th><th>Das soll kommen</th><th>Das kam heraus</th><th>Okay?</th></tr>${T.map(t => `<tr><td>${esc(t.e)}</td><td>${esc(t.s)}</td><td>${esc(t.i)}</td><td>${t.ok === true ? "✓" : t.ok === false ? "✗" : ""}</td></tr>`).join("")}</table>` : "<p>Noch nicht getestet.</p>"}`;
  };
  // Aussehen des Blattes, wenn es als eigene Datei gespeichert wird. Dasselbe steht in css/pythia.css unter .g6-blatt
  const STIL =
    "body{max-width:800px;margin:30px auto;padding:0 20px;font:16px/1.5 Arial,sans-serif;color:#11181b}h1{margin:0}h2{margin:26px 0 8px;border-bottom:2px solid #11181b}.wer{margin:4px 0 0}table{width:100%;border-collapse:collapse}th,td{padding:6px 10px;border:1px solid #8fa3ad;text-align:left;vertical-align:top}th{background:#e4f0f5}tr:first-child th+td{width:80%}.g6-plan{max-width:min(100%,520px);max-height:900px}.code{margin:0;padding:8px 0 8px 3.4em;border:1px solid #8fa3ad;font:14px/1.5 Consolas,Menlo,monospace;overflow:auto}.code span{white-space:pre-wrap}i{font-style:normal}.pyc-w{color:#b34700;font-weight:700}.pyc-s{color:#13702b}.pyc-f{color:#7a1fa2}.pyc-d{color:#1447c0;font-weight:700}.pyc-k{color:#b3261e}.pyc-z{color:#0b5c8a}@media print{body{margin:0}h2{break-after:avoid}}";

  async function planbild() {
    try {
      const S = JSON.parse(PYSTAND.prog["plan:projekt"] || "[]");
      if (!S.length) return "";
      const b = await PLAN.bild(PLAN.struktogramm([{ name: "", S }], { breite: 460 }));
      return await new Promise(ja => {
        const r = new FileReader();
        r.onload = () => ja(r.result);
        r.readAsDataURL(b);
      });
    } catch (e) {
      return "";
    }
  }

  const TEIL = {
    idee(el, gut, k) {
      const m = lies();
      el.innerHTML = `<div class="g6-mappe"><label class="g6-titel"><b>Mein Programm heißt</b><input type="text" maxlength="50" autocomplete="off" value="${esc(m.titel || "")}" placeholder="${esc(wahl()?.n || "Name des Programms")}"></label><div class="g6-eva">${EVA.map(([n, f], i) => `<label><b>${n}</b><span>${f}</span><textarea rows="3" maxlength="400">${esc(m.eva[i])}</textarea></label>`).join("")}</div><label class="g6-titel"><b>Extra, wenn Zeit bleibt</b><input type="text" maxlength="160" autocomplete="off" value="${esc(m.extra || "")}"></label></div>${k.fuss(0, "Stichworte genügen. Die Mappe merkt sich alles für die Abgabe.")}`;
      const [titel, extra] = el.querySelectorAll("input");
      const E = [...el.querySelectorAll("textarea")];
      const pruef = () => {
        if (!E.every(x => x.value.trim().length > 2)) return;
        k.melde("Das klingt nach einem Plan. Weiter mit dem Pfeil!", "ja");
        gut();
      };
      el.oninput = () => {
        schreib({ ...lies(), titel: titel.value, extra: extra.value, eva: E.map(x => x.value) });
        pruef();
      };
      pruef();
    },

    tests(el, gut, k) {
      const m = lies();
      const Z = m.tests.length ? m.tests : [{}, {}, {}, {}].map(() => ({ e: "", s: "", i: "", ok: null }));
      const zeig = () => {
        el.innerHTML = `<div class="g6-mappe"><div class="g6-tests"><table><thead><tr><th>Eingabe</th><th>Das soll kommen</th><th>Das kam heraus</th><th>Okay?</th></tr></thead><tbody>${Z.map((t, n) => `<tr>${["e", "s", "i"].map((x, j) => `<td><input type="text" data-n="${n}" data-x="${x}" value="${esc(t[x])}" maxlength="120" autocomplete="off" aria-label="${["Eingabe", "Das soll kommen", "Das kam heraus"][j]}, Test ${n + 1}"${n ? "" : ` placeholder="${["z. B. 14", "z. B. Rallye", "z. B. Führung"][j]}"`}></td>`).join("")}<td class="g6-ok"><button type="button" data-n="${n}" data-ok="1" aria-pressed="${t.ok === true}" aria-label="In Ordnung">✓</button><button type="button" data-n="${n}" data-ok="" aria-pressed="${t.ok === false}" aria-label="Fehler">✗</button></td></tr>`).join("")}</tbody></table></div><p><button type="button" class="hell g6-mehr">+ Noch ein Test</button></p></div>${k.fuss(0, "Schreib zuerst auf, was herauskommen soll. Erst danach wird getestet.")}`;
        const pruef = () => {
          const fertig = Z.filter(t => t.s.trim() && t.ok !== null).length;
          const kaputt = Z.filter(t => t.ok === false).length;
          if (fertig < 3) return;
          k.melde(
            kaputt
              ? `${kaputt == 1 ? "Ein Käfer" : kaputt + " Käfer"} gefunden. Gut so! Auf der nächsten Seite wird repariert.`
              : "Alles in Ordnung? Dann probiert noch etwas Verrücktes: gar nichts eintippen, Buchstaben statt Zahlen.",
            "ja",
          );
          gut();
        };
        const merke = () => {
          schreib({ ...lies(), tests: Z });
          pruef();
        };
        el.oninput = e => {
          const { n, x } = e.target.dataset;
          Z[n][x] = e.target.value;
          merke();
        };
        el.querySelector("tbody").onclick = e => {
          const b = e.target.closest("button");
          if (!b) return;
          Z[b.dataset.n].ok = !!b.dataset.ok;
          b.parentNode.querySelectorAll("button").forEach(x => x.setAttribute("aria-pressed", x == b));
          merke();
        };
        el.querySelector(".g6-mehr").onclick = () => {
          Z.push({ e: "", s: "", i: "", ok: null });
          zeig();
          k.passt();
        };
        pruef();
      };
      zeig();
    },

    async abgabe(el, gut, k) {
      el.innerHTML = `<div class="g6-mappe g6-abgabe"><div class="g6-blatt" tabindex="0" aria-label="Vorschau der Projektmappe"></div><div class="g6-wege"><label><b>Dein Name</b><input type="text" maxlength="50" autocomplete="off"><small>Steht nur auf dem Blatt und wird nicht gespeichert.</small></label><button type="button" data-w="druck">Drucken oder als PDF</button><button type="button" data-w="mappe">Mappe speichern</button><button type="button" class="hell" data-w="py">Programm speichern (.py)</button></div></div>${k.fuss(0, "Fehlt noch etwas? Mit dem Pfeil nach links kommst du zurück.")}`;
      await PYSTAND.lade();
      let bild = await planbild();
      if (!el.isConnected) return;
      const name = el.querySelector("input");
      const inhalt = () => blatt(lies(), bild, name.value.trim());
      const male = () => (el.querySelector(".g6-blatt").innerHTML = inhalt());
      const datei = t =>
        (
          t
            .replace(/[^\wäöüÄÖÜß. -]+/g, " ")
            .replace(/\s+/g, " ")
            .trim() || "Projekt"
        ).slice(0, 60);
      name.oninput = male;
      male();
      k.passt();
      // Wer aus der Werkstatt zurückkommt, sieht den neuesten Stand
      const folie = el.closest(".folie");
      const neu = async () => {
        if (!el.isConnected) return removeEventListener("folie", neu);
        if (folie?.hidden) return;
        bild = await planbild();
        male();
      };
      addEventListener("folie", neu);
      el.querySelector(".g6-wege").onclick = e => {
        const w = e.target.closest("button")?.dataset.w;
        if (!w) return;
        const titel = PROJEKT_261.titel();
        if (w == "py")
          lade((PYSTAND.prog.projekt || "").replace(/\s*$/, "\n"), datei(titel) + ".py", "text/x-python");
        if (w == "mappe")
          lade(
            `<!DOCTYPE html><html lang="de"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width"><title>${esc(titel)}</title><style>${STIL}</style></head><body>${inhalt()}</body></html>`,
            `${datei(titel + (name.value.trim() ? " " + name.value.trim() : ""))}.html`,
            "text/html",
          );
        if (w == "druck") {
          let d = document.querySelector(".g6-druck");
          if (!d) {
            d = document.createElement("dialog");
            d.className = "li-dialog g6-druck p6";
            document.body.append(d);
            d.addEventListener("click", x => x.target == d && d.close());
          }
          d.setAttribute("aria-label", titel);
          d.innerHTML = `<p class="ziele"><button type="button" class="laden druck">Drucken</button><button type="button" class="laden hell zu">Schließen</button></p><div class="g6-blatt">${inhalt()}</div>`;
          d.querySelector(".druck").onclick = () => print();
          d.querySelector(".zu").onclick = () => d.close();
          d.showModal();
        }
        k.melde("Fertig! Gib die Mappe so ab, wie es deine Lehrkraft sagt.", "ja");
        gut();
      };
    },
  };

  SPIELKASTEN("p61", "pythia-mappe", {
    titel: "Projektmappe",
    tipps: d =>
      d.teil == "idee"
        ? EVA.map(
            ([n], i) =>
              () =>
                wahl()
                  ? `${n}, ein Beispiel für „${wahl().n}“: ${wahl().eva[i]}`
                  : "Geh eine Seite zurück und wähl zuerst ein Projekt.",
          )
        : d.teil == "tests"
          ? [
              "Nimm eine ganz normale Eingabe, dann eine Zahl genau an einer Grenze und zum Schluss etwas Unsinniges.",
              "Bei Zufall lässt sich nicht genau sagen, was herauskommt. Schreib dann auf, was auf jeden Fall gelten muss, zum Beispiel: Zahl von 1 bis 6.",
            ]
          : ["Ist das Struktogramm leer? Du findest es in Stunde 13 auf der Seite „Dein Struktogramm“."],
    bau: (el, d, gut, k) => TEIL[d.teil](el, gut, k),
  });
}
