/* Filmstudio: Mikrofone und ihre Richtung. Mick Rofon hängt mit dem Mikrofon zwischen Paula und Gerd mit seinen Chips.
   Man wählt die Richtwirkung, dreht das Mikrofon und geht näher heran. Beide Töne laufen wirklich, ihre Lautstärke folgt der Rechnung.

   daten: { arten: ["kugel", "niere", "keule"], start: { art: "kugel", dreh: 180, nah: 1 } }
   Zustand: w.art, w.dreh (Grad, 0: zeigt auf Paula), w.nah (Meter bis zu Paula), w.stimme und w.chips (dB), w.abstand (Differenz in dB),
            w.beste { kugel, niere, keule }: bester Abstand je Art */
{
  const ARTEN = {
    kugel: ["Kugel", "hört nach allen Seiten gleich gut", () => 1],
    niere: ["Niere", "hört nach vorn gut, nach hinten fast nichts", a => (1 + Math.cos(a)) / 2],
    keule: [
      "Keule",
      "hört nur einen schmalen Streifen vor sich",
      a => Math.abs(0.25 + 0.75 * Math.cos(a)) * (0.55 + 0.45 * Math.cos(a / 2) ** 6),
    ],
  };
  const G = Math.PI / 180;
  const GERD = { weit: 1.6, w: 168 }; // So weit weg sitzt Gerd vom Mikrofon, in dieser Richtung (0: Paula)
  const db = x => 20 * Math.log10(Math.max(1e-4, x));
  // Lautstärke am Mikrofon: Richtung mal Entfernung. 0 dB: direkt davor, ein Meter weg
  const ECHO = 0.06; // Ganz taub ist kein Mikrofon: Ein wenig Schall kommt immer als Echo zurück
  function hoere(art, dreh, nah) {
    const f = a => Math.max(ECHO, ARTEN[art][2](a));
    return { stimme: db(f(dreh * G) / nah), chips: db(f((GERD.w - dreh) * G) / GERD.weit) };
  }
  KI.Richtung = { ARTEN, hoere };

  KI.PROGRAMME.richtung = {
    name: "Mikrofone",
    bau(raum, d, W) {
      const q = y => raum.querySelector(y);
      const arten = d.arten || Object.keys(ARTEN);
      const w = { art: "kugel", dreh: 150, nah: 1.2, ...d.start, beste: {} };
      raum.innerHTML = `${W.kopf("<b>Mikrofon zwischen Paula und Gerd</b>")}
        <div class="fr"><div class="fr-plan"><svg viewBox="0 0 640 330" role="img" aria-label="Paula links, Gerd mit Chips rechts, dazwischen das Mikrofon"></svg></div>
        <div class="fr-regler"><div class="fk-wahl" role="group" aria-label="Richtwirkung"><span>Mikrofon:</span>${arten.map(a => `<button type="button" data-art="${a}">${ARTEN[a][0]}</button>`).join("")}</div>
        <label><span>Mikrofon drehen</span><input type="range" data-r="dreh" min="-180" max="180" step="2"></label>
        <label><span>Abstand zu Paula</span><em>nah</em><input type="range" data-r="nah" min="0.15" max="1.4" step="0.01"><em>fern</em></label></div>
        <div class="fr-messer">${FILM.knopf("hoer", "spiel", "Anhören", "ki-haupt")}<div><span>Paula</span><i class="s"><b></b></i><em></em></div><div><span>Chips</span><i class="c"><b></b></i><em></em></div><p class="fr-satz"></p></div></div>`;
      const svg = q(".fr-plan svg");
      let knoten = null;
      const ort = () => {
        // Das Mikrofon steht fest in der Bildmitte, Paula rückt näher
        const M = [350, 176];
        const P = [M[0] - 46 - w.nah * 165, M[1]];
        return { M, P };
      };
      function male() {
        const { M, P } = ort();
        const C = [M[0] + 196, M[1] - 42];
        const f = ARTEN[w.art][2];
        // 0 Grad zeigt auf Paula, also nach links
        const punkte = Array.from({ length: 73 }, (_, i) => {
          const a = i * 5 * G;
          const r = 20 + 104 * f(a);
          const W_ = Math.PI - w.dreh * G + a;
          return `${(M[0] + Math.cos(W_) * r).toFixed(1)} ${(M[1] + Math.sin(W_) * r).toFixed(1)}`;
        });
        const { stimme, chips } = hoere(w.art, w.dreh, w.nah);
        const wellen = (x, y, s, n, farbe) =>
          Array.from(
            { length: 3 },
            (_, i) =>
              `<path d="M${x + s * (34 + i * 13)} ${y - 15 - i * 8}a${26 + i * 12} ${26 + i * 12} 0 0 ${s > 0 ? 1 : 0} 0 ${30 + i * 16}" fill="none" stroke="${farbe}" stroke-width="4" opacity="${KI.klemme((n + 22 - i * 5) / 16, 0.12, 1)}"/>`,
          ).join("");
        svg.innerHTML = `<rect width="640" height="330" fill="#a5d77c"/><path d="M0 250Q160 232 320 246T640 238V330H0Z" fill="#8fd06a"/>
          <path d="M${punkte.join("L")}Z" fill="#ffd21f" fill-opacity=".55" stroke="#11181b" stroke-width="3" stroke-dasharray="7 6"/>
          ${wellen(P[0] + 20, P[1] - 30, 1, stimme, "#1d7ca1")}${wellen(C[0] - 6, C[1] + 4, -1, chips, "#a5140d")}
          <image href="bilder/figuren/paula-ruft.svg" x="${P[0] - 92}" y="${P[1] - 110}" width="150" height="150"/>
          <image href="bilder/figuren/gerd.svg" x="${C[0] - 44}" y="${C[1] - 78}" width="140" height="142"/>
          <g transform="translate(${M[0]} ${M[1]}) rotate(${180 - w.dreh})"><rect x="-16" y="-11" width="40" height="22" rx="7" fill="#4b5b66" stroke="#11181b" stroke-width="4"/><path d="M20 -14h10c16 0 16 28 0 28H20z" fill="#c9d6de" stroke="#11181b" stroke-width="4"/><path d="M27 -13V13" stroke="#11181b" stroke-width="2.500"/><path d="M50 0h20M62 -7l9 7-9 7" fill="none" stroke="#11181b" stroke-width="4.500" stroke-linecap="round" stroke-linejoin="round"/></g>`;
        w.stimme = stimme;
        w.chips = chips;
        w.abstand = stimme - chips;
        if (stimme > -20) w.beste[w.art] = Math.max(w.beste[w.art] ?? -99, w.abstand);
        for (const [k, n] of [
          ["s", stimme],
          ["c", chips],
        ]) {
          const e = q(`.fr-messer .${k}`);
          e.firstChild.style.width = `${KI.klemme((n + 40) * 1.75, 2, 100)}%`;
          e.nextElementSibling.textContent = `${Math.round(n) > 0 ? "+" : ""}${Math.round(n).toString().replace("-", "−")} dB`;
        }
        q(".fr-satz").innerHTML =
          w.abstand >= 20
            ? "<b>Glasklar.</b> Die Chips gehen unter."
            : w.abstand >= 8
              ? "Man versteht Paula, aber es knuspert."
              : w.abstand > -3
                ? "Chips und Paula sind fast gleich laut."
                : "Man hört fast nur Chips.";
        raum
          .querySelectorAll("[data-art]")
          .forEach(k => k.setAttribute("aria-pressed", k.dataset.art == w.art));
        raum.querySelectorAll("[data-r]").forEach(r => (r.value = w[r.dataset.r]));
        if (knoten) {
          const t = KLANG.buehne().currentTime;
          knoten.s.gain.setTargetAtTime(KLANG.ausDb(Math.min(4, stimme - 4)), t, 0.03);
          knoten.c.gain.setTargetAtTime(KLANG.ausDb(Math.min(4, chips + 1)), t, 0.03);
        }
      }
      const halt = () => {
        if (!knoten) return;
        knoten.Q.forEach(x => {
          try {
            x.stop();
          } catch (e) {
            // schon aus
          }
        });
        knoten = null;
        q('[data-tat="hoer"]').innerHTML = `${FILM.symbol("spiel")}<span>Anhören</span>`;
      };
      async function hoer() {
        if (knoten) return halt();
        const A = KLANG.buehne();
        let T;
        try {
          T = await Promise.all(["wetter", "g-knusper"].map(KLANG.hole));
        } catch (e) {
          return W.melde("Der Ton konnte nicht geladen werden.", "nein");
        }
        if (knoten || !raum.isConnected) return;
        KLANG.stille();
        const Q = T.map(t => {
          const s = A.createBufferSource();
          s.buffer = KLANG.puffer(t.y);
          s.loop = true;
          return s;
        });
        const [s, c] = Q.map(x => {
          const g = A.createGain();
          g.gain.value = 0;
          x.connect(g).connect(A.destination);
          x.start();
          return g;
        });
        knoten = { Q, s, c };
        q('[data-tat="hoer"]').innerHTML = `${FILM.symbol("stopp")}<span>Stopp</span>`;
        male();
      }
      addEventListener("folie", () => raum.closest(".folie")?.hidden && halt());
      raum.addEventListener("click", e => {
        const k = e.target.closest("button");
        if (k?.dataset.art) {
          w.art = k.dataset.art;
          male();
          W.pruefe();
        } else if (k?.dataset.tat == "hoer") hoer();
      });
      raum.addEventListener("input", e => {
        if (!e.target.dataset.r) return;
        w[e.target.dataset.r] = +e.target.value;
        male();
        W.pruefe();
      });
      // Das Mikrofon lässt sich auch direkt im Bild drehen
      FILM.ziehe(svg, {
        zug(dx, dy, e) {
          const r = svg.getBoundingClientRect();
          const { M } = ort();
          const [x, y] = [
            ((e.clientX - r.left) / r.width) * 640 - M[0],
            ((e.clientY - r.top) / r.height) * 330 - M[1],
          ];
          let g = 180 - Math.atan2(y, x) / G;
          if (g > 180) g -= 360;
          w.dreh = Math.round(g / 2) * 2;
          male();
          W.pruefe();
        },
      });
      male();
      return Object.assign(w, {
        stell(o) {
          Object.assign(w, o);
          male();
          W.pruefe();
        },
        hoer,
        stand: () => ({ art: w.art, dreh: w.dreh, nah: w.nah, beste: w.beste }),
        setze(s) {
          Object.assign(w, s);
          male();
        },
      });
    },
  };
}
