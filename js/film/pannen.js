/* Filmstudio: der Pannendreh. Carmen Ra zeigt Aufnahmen, bei denen etwas schiefging. Man erkennt den Fehler und erfährt, wie es
   besser geht.

   daten: { pannen: ["hoch", "gegenlicht", …] }   Kürzel aus PANNEN, der Reihe nach. Ohne Angabe kommen alle
   Zustand: w.richtig, w.fehler, w.n (welche Aufnahme ist dran) */
{
  const PANNEN = {
    hoch: ["Hochkant gefilmt", "Dreh das Handy quer. Fernseher, Beamer und Leinwand sind breit, nicht hoch."],
    gegenlicht: [
      "Gegenlicht",
      "Das Licht gehört hinter die Kamera, nicht hinter die Person. Tauscht die Plätze.",
    ],
    wackel: ["Verwackelt", "Stütz die Ellbogen auf oder lehn das Handy an einen Bücherstapel."],
    kopf: [
      "Kopf abgeschnitten",
      "Lass über dem Kopf einen schmalen Streifen frei. Die Augen stehen im oberen Drittel gut.",
    ],
    schief: [
      "Schiefer Horizont",
      "Schalte in der Kamera-App das Raster ein. Dann siehst du eine gerade Linie.",
    ],
    unscharf: ["Unscharf", "Tippe auf dem Bildschirm auf das Gesicht. Dann stellt die Kamera dort scharf."],
    zoom: ["Mit den Fingern gezoomt", "Das Handy vergrößert nur die Pixel. Geh lieber näher heran."],
    finger: ["Finger vor der Linse", "Halt das Handy mit beiden Händen an den Rändern."],
    spaet: [
      "Zu spät auf Aufnahme gedrückt",
      "Starte drei Sekunden vor dem Spiel und stoppe drei Sekunden danach.",
    ],
    hektisch: [
      "Wild hin und her geschwenkt",
      "Erst schauen, dann filmen. Ein Schwenk ist langsam und hört irgendwo auf.",
    ],
  };
  // Diese Fehler sehen sich ähnlich, sie stehen nie zusammen zur Wahl
  const NAH = [
    ["unscharf", "zoom"],
    ["wackel", "hektisch"],
  ];
  KI.Pannen = { PANNEN };

  const hilf = document.createElement("canvas");
  const KAM = { x: 0, y: -6.1, z: 1.15, dreh: 0, neig: -3.5, weite: 24 };
  function figur(b, t, ort = [0, -1.4, 0]) {
    const s = Math.sin(t * 5);
    b.in(
      ort,
      () =>
        FIGUR.axel(b, {
          kostuem: true,
          arm: [30, 118 + s * 22],
          mund: 0.25 + 0.3 * Math.abs(Math.sin(t * 7)),
          hoch: Math.max(0, Math.sin(t * 3)) * 0.05,
        }),
      { z: Math.sin(t * 1.4) * 8 },
    );
  }
  function szene(x, b, h, t, K = KAM, o = {}) {
    const B = RAUM.bau();
    SET.wald(B, { weit: true, t });
    if (!o.ohne) figur(B, t, o.ort);
    RAUM.male(x, b, h, K, B.teile, KLIPP.WIESE);
  }
  // Auf eine kleine Fläche malen und groß ziehen. glatt: weich verschwommen, sonst sieht man Pixel
  function grob(x, b, h, n, glatt, male) {
    [hilf.width, hilf.height] = [n, Math.round((n * h) / b)];
    male(hilf.getContext("2d"), hilf.width, hilf.height);
    x.imageSmoothingEnabled = glatt;
    x.drawImage(hilf, 0, 0, b, h);
    if (glatt)
      // Mehrmals leicht versetzt übereinander: So verschwinden die Kanten
      for (const [dx, dy, a] of [
        [0.012, 0.01, 0.5],
        [-0.012, -0.01, 0.4],
        [0.012, -0.012, 0.3],
        [-0.012, 0.012, 0.3],
      ]) {
        x.globalAlpha = a;
        x.drawImage(hilf, dx * b, dy * h, b, h);
      }
    x.globalAlpha = 1;
    x.imageSmoothingEnabled = true;
  }
  const MALE = {
    hoch(x, b, h, t) {
      x.fillStyle = "#000";
      x.fillRect(0, 0, b, h);
      const B = Math.round((h * 9) / 16);
      [hilf.width, hilf.height] = [B, h];
      szene(hilf.getContext("2d"), B, h, t, { ...KAM, weite: 30, neig: -5 });
      x.drawImage(hilf, Math.round((b - B) / 2), 0);
    },
    gegenlicht(x, b, h, t) {
      szene(x, b, h, t, KAM, { ohne: true });
      x.fillStyle = "rgba(255,255,255,.62)";
      x.fillRect(0, 0, b, h);
      const v = x.createRadialGradient(b * 0.5, h * 0.3, 0, b * 0.5, h * 0.3, h * 0.8);
      v.addColorStop(0, "#fff");
      v.addColorStop(1, "rgba(255,255,255,0)");
      x.fillStyle = v;
      x.fillRect(0, 0, b, h);
      [hilf.width, hilf.height] = [b, h];
      const y = hilf.getContext("2d");
      const B = RAUM.bau();
      figur(B, t);
      RAUM.male(y, b, h, KAM, B.teile, { leer: true });
      y.globalCompositeOperation = "source-atop";
      y.fillStyle = "rgba(8,10,14,.86)";
      y.fillRect(0, 0, b, h);
      y.globalCompositeOperation = "source-over";
      x.drawImage(hilf, 0, 0);
    },
    wackel(x, b, h, t) {
      const z = (f, p) => Math.sin(t * f + p) + 0.6 * Math.sin(t * f * 2.3 + p * 2);
      szene(x, b, h, t, {
        ...KAM,
        dreh: 2.4 * z(13, 0),
        neig: -3.5 + 2 * z(11, 1),
        roll: 3 * z(9, 2),
        x: 0.1 * z(7, 3),
      });
    },
    kopf: (x, b, h, t) => szene(x, b, h, t, { ...KAM, neig: -11.5, weite: 20 }),
    schief: (x, b, h, t) => szene(x, b, h, t, { ...KAM, roll: 14 }),
    unscharf: (x, b, h, t) => grob(x, b, h, 46, true, (y, B, H) => szene(y, B, H, t)),
    zoom: (x, b, h, t) =>
      grob(x, b, h, 76, false, (y, B, H) =>
        szene(y, B, H, t, { ...KAM, weite: 9, neig: 1.2, dreh: 0.5 * Math.sin(t * 9) }),
      ),
    finger(x, b, h, t) {
      szene(x, b, h, t);
      x.fillStyle = "#e8a58f";
      x.beginPath();
      x.ellipse(b * 0.99, h * 0.1 + Math.sin(t * 2) * h * 0.02, b * 0.33, h * 0.5, -0.5, 0, 7);
      x.fill();
      x.fillStyle = "rgba(190,90,70,.4)";
      x.beginPath();
      x.ellipse(b * 1.03, h * 0.03 + Math.sin(t * 2) * h * 0.02, b * 0.27, h * 0.4, -0.5, 0, 7);
      x.fill();
    },
    spaet(x, b, h, t) {
      const z = t % 2.3;
      if (z > 1.3) {
        x.fillStyle = "#000";
        x.fillRect(0, 0, b, h);
        return;
      }
      // Axel ist beim Start schon halb aus dem Bild
      szene(x, b, h, t, KAM, { ort: [0.9 + z * 1.9, -1.4, 0] });
    },
    hektisch(x, b, h, t) {
      const s = Math.sin(t * 2.6);
      szene(x, b, h, t, { ...KAM, dreh: 34 * s * Math.abs(s), neig: -3 + 7 * Math.sin(t * 3.7) });
    },
  };

  KI.PROGRAMME.pannen = {
    name: "Pannendreh",
    bau(raum, d, W) {
      const q = y => raum.querySelector(y);
      const L = d.pannen || Object.keys(PANNEN);
      const w = { n: 0, richtig: 0, fehler: 0 };
      raum.innerHTML = `${W.kopf('<b>Was ist hier schiefgegangen?</b><span class="fk-stand"></span>')}
        <div class="fk"><div class="fk-sucher"><canvas class="fk-bild" role="img" aria-label="Eine misslungene Aufnahme"></canvas><span class="fk-rec" aria-hidden="true">PLAY</span></div>
        <div class="fk-regler"><div class="fk-wahl fk-antworten" role="group" aria-label="Was ist schiefgegangen?"></div>${FILM.knopf("weiter", "rechts", "Nächste Aufnahme", "ki-haupt")}</div></div>`;
      const c = q("canvas");
      const x = c.getContext("2d");
      let da = false; // diese Aufnahme ist schon gelöst
      const zeige = () => {
        const k = L[w.n];
        q(".fk-stand").textContent = k ? `Aufnahme ${w.n + 1} von ${L.length}` : "Alle angeschaut";
        q('[data-tat="weiter"]').hidden = !da || w.n >= L.length - 1;
        if (da || !k) return;
        const tabu = NAH.filter(p => p.includes(k)).flat();
        const andere = Object.keys(PANNEN).filter(p => p != k && !tabu.includes(p));
        // Zwei falsche Antworten, jedes Mal andere, aber immer dieselben für dieselbe Aufnahme
        const s = (w.n * 7 + k.length * 3) % andere.length;
        const wahl = [k, andere[s], andere[(s + 3) % andere.length]].sort(
          (a, b) => ((a.charCodeAt(1) * 7 + w.n * 5) % 11) - ((b.charCodeAt(1) * 7 + w.n * 5) % 11),
        );
        q(".fk-antworten").innerHTML = wahl
          .map(p => `<button type="button" data-p="${p}">${PANNEN[p][0]}</button>`)
          .join("");
      };
      const antworte = p => {
        if (da || w.n >= L.length) return;
        const k = q(`[data-p="${p}"]`);
        if (p != L[w.n]) {
          w.fehler++;
          k.classList.add("nein");
          k.disabled = true;
          W.melde("Schau noch einmal genau hin.", "nein");
        } else {
          w.richtig++;
          da = true;
          raum.querySelectorAll("[data-p]").forEach(b => (b.disabled = true));
          k.classList.add("ja");
          W.melde(`<b>${PANNEN[p][0]}.</b> ${PANNEN[p][1]}`, "ja");
          zeige();
        }
        W.pruefe();
      };
      const weiter = () => {
        if (!da || w.n >= L.length - 1) return;
        w.n++;
        da = false;
        zeige();
      };
      raum.addEventListener("click", e => {
        const k = e.target.closest("button");
        if (k?.dataset.p) antworte(k.dataset.p);
        else if (k?.dataset.tat == "weiter") weiter();
      });
      let alt = 0;
      W.takt(ms => {
        if (ms - alt < 33) return;
        alt = ms;
        FILM.passe(c, 900);
        MALE[L[Math.min(w.n, L.length - 1)]](x, c.width, c.height, KI.ruhig() ? 0.8 : ms / 1000);
      });
      zeige();
      return Object.assign(w, {
        antworte,
        weiter,
        loese() {
          for (let i = 0; i < L.length * 2 && w.richtig < L.length; i++) da ? weiter() : antworte(L[w.n]);
        },
        stand: () => ({ n: w.n, richtig: w.richtig, fehler: w.fehler, da }),
        setze(s) {
          const { da: war, ...rest } = s;
          Object.assign(w, rest);
          // Was gelöst war, kommt nicht noch einmal
          if (war && w.n < L.length - 1) w.n++;
          else if (war) {
            zeige();
            da = true;
            raum
              .querySelectorAll("[data-p]")
              .forEach(b => ((b.disabled = true), b.dataset.p == L[w.n] && b.classList.add("ja")));
          }
          zeige();
        },
      });
    },
  };
}
