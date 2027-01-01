/* KI-Labor: Stöckchen-Garten. Kilian lernt durch Belohnungen, welcher Schritt auf welchem Feld gut ist (Q-Lernen).
   Auf jedem Feld liegt ein Zettel mit vier Zahlen, eine für jede Richtung. Nach jedem Schritt verbessert er eine davon:
     neue Zahl = alte Zahl + Lernrate · (Belohnung + Weitblick · beste Zahl auf dem neuen Feld - alte Zahl)
   Mit der Wahrscheinlichkeit „Neugier“ probiert er irgendeine Richtung, sonst nimmt er die beste.

   Karte: K Körbchen (Start)   S Stöckchen (Ziel)   B Knochen (auch ein Ziel, aber ein kleines)   # Hecke   . Wiese
          P Pfütze             W Wurstnapf (bei jedem Betreten wieder voll)   T Tor in der Hecke, am Anfang zu

   Die Oberfläche. daten:
     karte: ["K..", "..S"]      der Garten
     lohn: { S: 10, B: 3, W: 1, P: -3, schritt: -0.1 }
     regler: ["neugier", "lernrate", "weitblick"]   welche Schieberegler es gibt
     neugier: 0.2, lernrate: 0.5, weitblick: 0.9    Startwerte
     lohnWahl: ["W", "S"]       Belohnungen zum Verstellen
     kurve: false               ohne die Kurve rechts unten
     bauen: true                eigener Garten (freie Seite)
   Zustand: ausfluege, gefunden (wie oft das Stöckchen), laengen (Schritte je Ausflug), ziel und schritte (letzter Ausflug), neugier,
   lernrate, weitblick, lohn, offen (Tor), getippt (Nummern der angeklickten Felder), proben: was nach „Zeig, was du kannst“ herauskam,
   je { ziel, schritte, wurst, neugier, lernrate, weitblick, lohn, offen, ausfluege }, garten (KI.Garten) */
KI.Garten = class {
  constructor({
    karte,
    lohn = {},
    neugier = 0.2,
    lernrate = 0.5,
    weitblick = 0.9,
    zufall = Math.random,
  } = {}) {
    this.b = karte[0].length;
    this.h = karte.length;
    this.f = [...karte.join("")];
    Object.assign(this, { neugier, lernrate, weitblick, zufall });
    this.lohn = { S: 10, B: 3, W: 1, P: -3, schritt: 0, ...lohn };
    this.max = 80; // so viele Schritte, dann ruft Bello ihn zurück
    this.vergiss();
  }
  vergiss() {
    this.q = this.f.map(() => [0, 0, 0, 0]); // oben, rechts, unten, links
    this.ort = this.f.indexOf("K");
    this.n = 0;
  }
  nach(i, a) {
    const s = i % this.b,
      z = Math.floor(i / this.b);
    const [x, y] = [s + [0, 1, 0, -1][a], z + [-1, 0, 1, 0][a]];
    if (x < 0 || y < 0 || x >= this.b || y >= this.h) return i;
    const j = y * this.b + x;
    return "#T".includes(this.f[j]) ? i : j;
  }
  beste(i, zufall = this.zufall) {
    const m = Math.max(...this.q[i]);
    return KI.waehle(
      [0, 1, 2, 3].filter(a => this.q[i][a] >= m - 1e-9),
      zufall,
    );
  }
  ziel(i) {
    return "SB".includes(this.f[i]);
  }
  gewinn(von, nach) {
    return this.lohn.schritt + (nach != von && this.f[nach] in this.lohn ? this.lohn[this.f[nach]] : 0);
  }
  // Ein Schritt mit Lernen
  schritt() {
    const von = this.ort;
    const geraten = this.zufall() < this.neugier;
    const a = geraten ? Math.floor(this.zufall() * 4) : this.beste(von);
    const nach = this.nach(von, a);
    const lohn = this.gewinn(von, nach);
    const ziel = this.ziel(nach);
    const alt = this.q[von][a];
    const neu = alt + this.lernrate * (lohn + (ziel ? 0 : this.weitblick * Math.max(...this.q[nach])) - alt);
    this.q[von][a] = neu;
    this.ort = nach;
    this.n++;
    const ende = ziel || this.n >= this.max;
    return { von, a, nach, lohn, geraten, ziel: ziel && this.f[nach], ende, alt, neu };
  }
  ausflug() {
    this.ort = this.f.indexOf("K");
    this.n = 0;
    const weg = [this.ort];
    let s;
    do {
      s = this.schritt();
      weg.push(s.nach);
    } while (!s.ende);
    return { weg, ziel: s.ziel || "" };
  }
  // Was er gelernt hat: immer der beste Schritt, ohne Neugier und ohne Lernen
  weg(max = 40) {
    let i = this.f.indexOf("K");
    const weg = [i];
    let wurst = 0,
      punkte = 0;
    for (let n = 0; n < max && !this.ziel(i); n++) {
      const j = this.nach(
        i,
        this.beste(i, () => 0),
      );
      punkte += this.gewinn(i, j);
      if (j != i && this.f[j] == "W") wurst++;
      i = j;
      weg.push(i);
    }
    return { weg, ziel: this.ziel(i) ? this.f[i] : "", wurst, punkte, schritte: weg.length - 1 };
  }
  // Kürzester Weg zu einem Ziel, ohne Pfützen. -1, wenn es keinen gibt
  kuerzester(was = "S", trocken = true) {
    const start = this.f.indexOf("K");
    const d = { [start]: 0 };
    const offen = [start];
    for (const i of offen) {
      if (this.f[i] == was) return d[i];
      if (this.ziel(i)) continue;
      for (let a = 0; a < 4; a++) {
        const j = this.nach(i, a);
        if (j in d || (trocken && this.f[j] == "P")) continue;
        d[j] = d[i] + 1;
        offen.push(j);
      }
    }
    return -1;
  }
};

KI.PROGRAMME.garten = {
  name: "Stöckchen-Garten",
  bau(raum, d, W) {
    const KARTE = d.karte || ["K..P..", ".#..#.", "...#..", ".P...S", "...#.."];
    const TEILE = {
      K: ["korb", "Körbchen"],
      S: ["stock", "Stöckchen"],
      B: ["knochen", "Knochen"],
      W: ["wurst", "Wurstnapf"],
      P: ["pfuetze", "Pfütze"],
      "#": ["hecke", "Hecke"],
      T: ["tor", "Hecke"],
      ".": ["", "Wiese"],
    };
    const WOHIN = ["nach oben", "nach rechts", "nach unten", "nach links"];
    const REGLER = {
      neugier: ["Neugier", "So oft probiert er irgendeine Richtung."],
      lernrate: ["Lernrate", "So stark ändert er eine Zahl auf einmal."],
      weitblick: ["Weitblick", "So viel zählt eine Belohnung, die erst später kommt."],
    };
    const LOHN = { S: "Stöckchen", B: "Knochen", W: "Wurst", P: "Pfütze", schritt: "jeder Schritt" };
    const w = {
      ausfluege: 0,
      gefunden: 0,
      laengen: [],
      ziel: "",
      schritte: 0,
      neugier: d.neugier ?? 0.2,
      lernrate: d.lernrate ?? 0.5,
      weitblick: d.weitblick ?? 0.9,
      lohn: { S: 10, B: 3, W: 1, P: -3, schritt: -0.1, ...d.lohn },
      offen: false,
      getippt: [],
      proben: [],
      garten: null,
      stand: () => ({ ...KI.kopie({ ...w, garten: null }), karte, q: w.garten.q }),
      setze({ karte: k, q, garten, ...rest }) {
        Object.assign(w, rest);
        karte = k;
        baue();
        w.garten.q = q;
        male();
      },
    };
    let karte = KARTE;
    let feld = null; // angetipptes Feld
    let laeuft = false;
    let pinsel = "#";
    let baut = false;
    const q = x => raum.querySelector(x);
    const zahl = x => (Math.abs(x) < 0.05 ? "0" : KI.zahl(x, 1));

    const baue = () => {
      w.garten = new KI.Garten({ karte, ...w });
      if (w.offen) w.garten.f = w.garten.f.map(x => (x == "T" ? "." : x));
      const g = w.garten;
      raum.innerHTML = `${W.kopf(
        `<span class="ki-knoepfe"><b>Ausflüge</b><button type="button" data-n="1" aria-label="Ein Ausflug">1</button><button type="button" data-n="20" aria-label="20 Ausflüge">20</button><button type="button" data-n="100" aria-label="100 Ausflüge">100</button><button type="button" class="ki-haupt" data-n="0">Zeig, was du kannst!</button></span>`,
      )}<div class="ki-gar"><div class="ki-brettplatz"><div class="ki-beet" style="--b:${g.b};--h:${g.h}">${g.f.map((_, i) => `<button type="button" data-i="${i}"></button>`).join("")}<img class="ki-laeufer" src="${KISTAND.bild("kopf-kilian")}" alt="Kilian"></div><p class="ki-satz"></p></div><aside class="ki-neben"></aside></div>`;
      q(".ki-knoepfe").onclick = e => {
        const k = e.target.closest("[data-n]");
        if (k) +k.dataset.n ? laufe(+k.dataset.n) : zeig();
      };
      q(".ki-beet").onclick = e => {
        const k = e.target.closest("[data-i]");
        if (!k || laeuft) return;
        const i = +k.dataset.i;
        if (baut) return setze(i);
        feld = i;
        if (!w.getippt.includes(i)) w.getippt.push(i);
        male();
        W.pruefe();
      };
      neben();
      stelle(g.f.indexOf("K"));
      male();
      sag("Klick auf ein Feld, dann siehst du Kilians Zettel dafür.");
    };
    const sag = t => (q(".ki-satz").innerHTML = t);
    const stelle = (i, ms = 0) => {
      const k = q(".ki-laeufer");
      k.style.transitionDuration = ms + "ms";
      k.style.setProperty("--x", i % w.garten.b);
      k.style.setProperty("--y", Math.floor(i / w.garten.b));
    };

    /* ---------- Garten malen ---------- */
    const PFEIL = a =>
      `<svg viewBox="-12 -12 24 24" style="transform:rotate(${a * 90}deg)" aria-hidden="true"><path d="M0 -9L8 1H3V9H-3V1H-8Z"/></svg>`;
    const male = () => {
      const g = w.garten;
      const gross = Math.max(3, ...g.q.flat().map(Math.abs));
      q(".ki-beet")
        .querySelectorAll("button")
        .forEach((k, i) => {
          const x = g.f[i];
          const [bild, name] = TEILE[x];
          const Q = g.q[i];
          const m = Math.max(...Q);
          const B = Q.map((v, a) => a).filter(a => Q[a] >= m - 1e-9);
          const klug = Q.some(v => v) && B.length < 3 && !"#TSB".includes(x);
          const staerke = m / gross;
          k.style.setProperty(
            "--wert",
            "#TSB".includes(x)
              ? "transparent"
              : m > 0
                ? `rgb(255 196 0 / ${Math.round(12 + 75 * staerke)}%)`
                : `rgb(200 60 40 / ${Math.round(Math.min(45, -60 * staerke))}%)`,
          );
          k.className = `${(Math.floor(i / g.b) + (i % g.b)) % 2 ? "dunkel" : ""}${feld == i ? " wahl" : ""}${bild ? " f-" + bild : ""}`;
          k.setAttribute(
            "aria-label",
            `Feld ${(i % g.b) + 1}/${Math.floor(i / g.b) + 1}, ${name}${klug ? ", am besten " + WOHIN[B[0]] : ""}`,
          );
          k.innerHTML = `${bild ? `<img src="${KISTAND.bild("feld-" + bild)}" alt="">` : ""}${klug ? B.map(PFEIL).join("") : ""}`;
        });
      zettel();
    };
    const zettel = () => {
      const z = q(".ki-zettel");
      if (!z) return;
      const g = w.garten;
      const i = feld ?? g.ort;
      const x = g.f[i];
      if ("#TSB".includes(x)) {
        z.innerHTML = `<h3>${TEILE[x][1]}</h3><p>${x == "S" || x == "B" ? `Hier ist der Ausflug zu Ende. Dafür gibt es ${zahl(w.lohn[x])} Punkte.` : "Hier kommt Kilian nicht durch."}</p>`;
        return;
      }
      const Q = g.q[i];
      const m = Math.max(...Q);
      z.innerHTML = `<h3>${feld == null ? "Zettel am Körbchen" : "Zettel auf diesem Feld"}</h3><div class="ki-kreuz">${Q.map(
        (v, a) =>
          `<span class="r${a}${v == m && Q.some(y => y) ? " top" : ""}">${PFEIL(a)}<b>${zahl(v)}</b></span>`,
      ).join("")}<img src="${KISTAND.bild("kopf-kilian")}" alt=""></div>`;
    };

    /* ---------- Rechts: Zettel, Regler, Belohnungen, Kurve ---------- */
    const rest = () =>
      `${karte.join("").includes("T") ? `<button type="button" class="ki-gaertner"${w.offen ? " disabled" : ""}><img src="${KISTAND.bild("feld-tor")}" alt="">${w.offen ? "Das Tor ist offen" : "Tor in der Hecke öffnen"}</button>` : ""}${(
        d.regler || []
      )
        .map(
          r =>
            `<label class="ki-regler" title="${REGLER[r][1]}"><span>${REGLER[r][0]} <b>${KI.prozent(w[r])}</b></span><input type="range" min="0" max="1" step="0.1" value="${w[r]}" data-r="${r}" aria-label="${REGLER[r][0]}"></label>`,
        )
        .join("")}${
        d.lohnWahl
          ? `<div class="ki-karte ki-lohn"><h3>Belohnungen</h3>${d.lohnWahl.map(x => `<div><span>${LOHN[x]}</span><button type="button" data-l="${x}.-1" aria-label="weniger">−</button><b>${zahl(w.lohn[x])}</b><button type="button" data-l="${x}.1" aria-label="mehr">+</button></div>`).join("")}</div>`
          : ""
      }${d.kurve === false ? "" : '<div class="ki-weite"></div>'}`;
    const neben = () => {
      const N = q(".ki-neben");
      N.innerHTML = `${d.bauen ? `<div class="ki-reiter"><button type="button" data-baut="0" aria-pressed="${!baut}">Lernen</button><button type="button" data-baut="1" aria-pressed="${baut}">Garten bauen</button></div>` : ""}${
        baut
          ? `<div class="ki-karte"><h3>Was willst du setzen?</h3><div class="ki-palette">${["#", ".", "P", "W", "B", "S", "K"].map(x => `<button type="button" data-p="${x}" aria-pressed="${x == pinsel}">${TEILE[x][0] ? `<img src="${KISTAND.bild("feld-" + TEILE[x][0])}" alt="">` : ""}${TEILE[x][1]}</button>`).join("")}</div></div>`
          : `<div class="ki-karte ki-zettel"></div>`
      }${baut ? "" : rest()}`;
      N.onclick = e => {
        const k = e.target.closest("button");
        if (!k || laeuft) return;
        if (k.dataset.baut) {
          baut = k.dataset.baut == "1";
          neben();
          zettel();
        } else if (k.dataset.p) {
          pinsel = k.dataset.p;
          neben();
        } else if (k.matches(".ki-gaertner")) w.oeffne();
        else if (k.dataset.l) {
          const [x, um] = k.dataset.l.split(".");
          w.belohne(x, w.lohn[x] + um * (x == "schritt" ? 0.1 : Math.abs(w.lohn[x] + um / 2) >= 20 ? 10 : 1));
        }
      };
      N.oninput = e => {
        const r = e.target.dataset.r;
        if (!r) return;
        w.stell(r, +e.target.value);
      };
      weite();
    };
    const weite = () => {
      if (!q(".ki-weite")) return;
      const L = w.laengen;
      const werte = [];
      const schritt = Math.max(1, Math.round(L.length / 90));
      for (let i = 1; i <= L.length; i += schritt) {
        const teil = L.slice(Math.max(0, i - 5), i);
        werte.push(KI.summe(teil) / teil.length / 80);
      }
      q(".ki-weite").innerHTML = KI.kurve({
        reihen: [{ werte, farbe: "#1d7ca1", name: "Schritte" }],
        bis: "80",
        von: "0",
        x: L.length
          ? `Schritte je Ausflug, ${L.length} ${L.length == 1 ? "Ausflug" : "Ausflüge"}`
          : "Schritte je Ausflug",
      });
    };
    w.stell = (r, x) => {
      w[r] = w.garten[r] = Math.round(x * 100) / 100;
      const k = q(`[data-r="${r}"]`);
      if (k) {
        k.value = w[r];
        k.previousElementSibling.lastElementChild.textContent = KI.prozent(w[r]);
      }
      W.pruefe();
    };
    w.belohne = (x, wert) => {
      w.lohn[x] = Math.round(KI.klemme(wert, -20, 100) * 10) / 10;
      w.garten.lohn = { ...w.lohn };
      neben();
      zettel();
      W.pruefe();
    };
    w.oeffne = () => {
      w.offen = true;
      w.garten.f = w.garten.f.map(x => (x == "T" ? "." : x));
      neben();
      male();
      sag("Das Tor ist offen. Merkt Kilian das?");
      W.pruefe();
    };
    w.vergiss = () => {
      Object.assign(w, { ausfluege: 0, gefunden: 0, laengen: [] });
      w.garten.vergiss();
      feld = null;
      stelle(w.garten.ort);
      male();
      weite();
      W.pruefe();
    };
    const setze = i => {
      const f = w.garten.f.slice();
      if (f[i] == "K" || (f[i] == "S" && pinsel != "K"))
        return sag("Körbchen und Stöckchen muss es geben. Setz sie zuerst woandershin.");
      if ("KS".includes(pinsel)) f[f.indexOf(pinsel)] = ".";
      f[i] = pinsel;
      if (!f.includes("S")) return;
      const b = w.garten.b;
      karte = Array.from({ length: w.garten.h }, (_, z) => f.slice(z * b, z * b + b).join(""));
      Object.assign(w, { ausfluege: 0, gefunden: 0, laengen: [] });
      w.garten = new KI.Garten({ karte, ...w });
      stelle(w.garten.ort);
      male();
      weite();
    };

    /* ---------- Laufen ---------- */
    const sperre = an => {
      laeuft = an;
      raum.querySelectorAll(".ki-knoepfe button").forEach(k => (k.disabled = an));
    };
    const fertig = (laenge, ziel) => {
      w.ausfluege++;
      w.laengen.push(laenge);
      w.schritte = laenge;
      w.ziel = ziel || "";
      if (ziel == "S") w.gefunden++;
    };
    // Sofort, für die Tests, die Lösung und wenn sich nichts bewegen soll
    w.uebe = n => {
      for (let i = 0; i < n; i++) {
        const { weg, ziel } = w.garten.ausflug();
        fertig(weg.length - 1, ziel);
      }
      w.garten.ort = w.garten.f.indexOf("K");
      male();
      weite();
      W.pruefe();
    };
    const ergebnis = () =>
      w.ziel == "S"
        ? `Ausflug ${w.ausfluege}: Stöckchen nach <b>${w.schritte} Schritten</b>.`
        : w.ziel == "B"
          ? `Ausflug ${w.ausfluege}: Kilian frisst den Knochen und hört auf.`
          : `Ausflug ${w.ausfluege}: Nach 80 Schritten ruft Bello ihn zurück.`;
    const laufe = n => {
      if (laeuft) return;
      feld = null;
      const g = w.garten;
      if (KI.ruhig() || n > 1) {
        if (KI.ruhig()) {
          w.uebe(n);
          return sag(ergebnis());
        }
        sperre(true);
        let i = 0;
        W.takt(t => {
          const soll = Math.min(n, Math.ceil((t / (n > 50 ? 2200 : 1300)) * n));
          w.uebe(soll - i);
          i = soll;
          sag(ergebnis());
          if (i < n) return true;
          sperre(false);
          return false;
        });
        return;
      }
      // Ein Ausflug: jeden Schritt zeigen, am Ende immer schneller
      sperre(true);
      g.ort = g.f.indexOf("K");
      g.n = 0;
      stelle(g.ort);
      const geh = () => {
        const s = g.schritt();
        const ms = g.n < 12 ? 170 : 70;
        stelle(s.nach, ms);
        male();
        sag(
          `Schritt ${g.n}: ${s.geraten ? "Er probiert" : "Er nimmt den besten Weg"}, ${WOHIN[s.a]}. ${s.nach == s.von ? "Da geht es nicht weiter. " : ""}Belohnung: ${zahl(s.lohn) == "0" ? KI.zahl(s.lohn, 2) : KI.zahl(s.lohn, 1)}`,
        );
        if (!s.ende) return W.warte(ms + 20, geh);
        fertig(g.n, s.ziel);
        sag(ergebnis());
        W.warte(500, () => {
          g.ort = g.f.indexOf("K");
          stelle(g.ort);
          zettel();
        });
        weite();
        sperre(false);
        W.pruefe();
      };
      W.warte(120, geh);
    };
    w.zeigeSofort = () => {
      const r = w.garten.weg();
      w.proben.push({
        ziel: r.ziel,
        schritte: r.schritte,
        wurst: r.wurst,
        neugier: w.neugier,
        lernrate: w.lernrate,
        weitblick: w.weitblick,
        lohn: { ...w.lohn },
        offen: w.offen,
        ausfluege: w.ausfluege,
      });
      return r;
    };
    const zeig = () => {
      if (laeuft) return;
      feld = null;
      const r = w.zeigeSofort();
      const ende = () => {
        sag(
          r.ziel == "S"
            ? `<b>Stöckchen geholt, in ${r.schritte} Schritten!</b>`
            : r.ziel == "B"
              ? "<b>Kilian frisst den Knochen.</b> Das Stöckchen ist ihm egal."
              : r.wurst > 2
                ? `<b>Kilian läuft im Kreis und frisst ${r.wurst}-mal Wurst.</b> Das Stöckchen holt er nie.`
                : "<b>Kilian findet das Stöckchen noch nicht.</b> Er braucht mehr Ausflüge.",
        );
        sperre(false);
        W.warte(900, () => stelle(w.garten.f.indexOf("K")));
        W.pruefe();
      };
      sperre(true);
      stelle(r.weg[0]);
      const ms = 190;
      const geh = n => {
        if (n >= Math.min(r.weg.length, 26)) return ende();
        stelle(r.weg[n], ms);
        W.warte(ms + 20, () => geh(n + 1));
      };
      KI.ruhig() ? ende() : W.warte(150, () => geh(1));
    };
    baue();
    return w;
  },
};
