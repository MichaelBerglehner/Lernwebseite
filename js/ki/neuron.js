/* KI-Labor: Netzwerkstatt. Zuerst ein einzelnes künstliches Neuron, dann ein kleines Netz, das selbst lernt.

   Ein Neuron: Jeder Eingang hat ein Gewicht. Es zählt die Gewichte aller Eingänge zusammen, die an sind. Ist die Summe mindestens so
   groß wie die Schwelle, feuert es. */
KI.Neuron = {
  summe: (an, gewichte) => KI.summe(an.map((x, i) => (x ? gewichte[i] : 0))),
  feuert: (an, gewichte, schwelle) => KI.Neuron.summe(an, gewichte) >= schwelle,
  // Alle Kombinationen der Eingänge: [[0, 0], [0, 1], …]
  faelle: n =>
    Array.from({ length: 2 ** n }, (_, i) => Array.from({ length: n }, (_, j) => (i >> (n - 1 - j)) & 1)),
};

/* Das Netz: zwei Eingänge, beliebig viele Zwischenschichten, ein Ausgang zwischen 0 und 1.
   lerne(punkte): Jeder Punkt läuft einmal durchs Netz. Aus dem Fehler am Ausgang folgt rückwärts, wie sich jedes Gewicht ändern muss */
KI.Netz = class {
  constructor(schichten = [4], saat) {
    const z = KI.wuerfel(saat);
    this.n = [2, ...schichten, 1];
    this.W = this.n
      .slice(1)
      .map((m, l) =>
        Array.from({ length: m }, () =>
          Array.from({ length: this.n[l] + 1 }, (_, i) => (i == this.n[l] ? 0 : (z() * 2 - 1) * 0.9)),
        ),
      );
    this.M = this.W.map(s => s.map(r => r.map(() => 0)));
    this.zufall = z;
  }
  vor(p) {
    const A = [[p[0], p[1]]];
    this.W.forEach((S, l) => {
      const e = A[l];
      A.push(
        S.map(r => {
          let s = r[e.length];
          for (let i = 0; i < e.length; i++) s += r[i] * e[i];
          return l == this.W.length - 1 ? 1 / (1 + Math.exp(-s)) : Math.tanh(s);
        }),
      );
    });
    return A;
  }
  sag(p) {
    return this.vor(p).at(-1)[0];
  }
  lerne(punkte, rate = 0.06, paket = 8) {
    const P = KI.misch(punkte, this.zufall);
    for (let a = 0; a < P.length; a += paket) {
      const G = this.W.map(s => s.map(r => r.map(() => 0)));
      const teil = P.slice(a, a + paket);
      for (const { p, k } of teil) {
        const A = this.vor(p);
        let d = [A.at(-1)[0] - k];
        for (let l = this.W.length - 1; l >= 0; l--) {
          const e = A[l];
          const neu = e.map(() => 0);
          this.W[l].forEach((r, j) => {
            e.forEach((x, i) => {
              G[l][j][i] += d[j] * x;
              neu[i] += d[j] * r[i];
            });
            G[l][j][e.length] += d[j];
          });
          d = neu.map((x, i) => x * (1 - e[i] ** 2));
        }
      }
      this.W.forEach((S, l) =>
        S.forEach((r, j) =>
          r.forEach((_, i) => {
            this.M[l][j][i] = 0.9 * this.M[l][j][i] - (rate * G[l][j][i]) / teil.length;
            r[i] += this.M[l][j][i];
          }),
        ),
      );
    }
  }
  fehler(punkte) {
    return KI.summe(punkte.map(({ p, k }) => (this.sag(p) - k) ** 2)) / punkte.length;
  }
  genau(punkte) {
    return punkte.filter(({ p, k }) => this.sag(p) >= 0.5 == !!k).length / punkte.length;
  }
};
// Punkte von -1 bis 1, k: 1 Freund, 0 Fremder
KI.PUNKTE = {
  gerade: z => {
    const p = [z() * 2 - 1, z() * 2 - 1];
    const d = p[0] * 0.8 + p[1];
    return Math.abs(d) < 0.14 ? null : { p, k: +(d > 0) };
  },
  insel: z => {
    const p = [z() * 2 - 1, z() * 2 - 1];
    const r = Math.hypot(...p);
    return (r > 0.5 && r < 0.68) || r > 1.15 ? null : { p, k: +(r <= 0.5) };
  },
  ecken: z => {
    const p = [z() * 2 - 1, z() * 2 - 1];
    return Math.min(Math.abs(p[0]), Math.abs(p[1])) < 0.1 ? null : { p, k: +(p[0] * p[1] > 0) };
  },
  spirale: z => {
    const k = z() < 0.5 ? 1 : 0;
    const t = 0.14 + z() * 0.86;
    const w = t * 1.55 * 2 * Math.PI * 0.75 + (k ? Math.PI : 0);
    return { p: [t * Math.cos(w) + (z() - 0.5) * 0.05, t * Math.sin(w) + (z() - 0.5) * 0.05], k };
  },
};
KI.punkte = (form, n = 140, saat = 3) => {
  const z = KI.wuerfel(saat);
  const P = [];
  while (P.length < n) {
    const x = KI.PUNKTE[form](z);
    if (x) P.push(x);
  }
  return P;
};

/* Die Oberfläche. daten:
     modus: "neuron"
       aufgaben: [{ name: "Und", text: "…", eingaenge: ["Es klingelt", "Es ist Nacht"], kurz: ["klingelt", "Nacht"], soll: [0, 0, 0, 1],
                    helfer: [{ name: "Oda", w: [1, 1], s: 1 }] }]
                    soll in der Reihenfolge 00, 01, 10, 11. helfer sind fertige Neuronen davor, Ron hört dann nur noch auf sie
       tut: ["bleibt still", "bellt"]
     modus: "netz"
       formen: ["gerade", "insel", "ecken", "spirale"]      Auswahl der Punktwolken
       netz: [3]           Startnetz, umbau: true  Neuronen und Schichten zum Verstellen
   Zustand: aufgabe, gewichte, schwelle, an (Eingänge), richtig, geloest (Namen), versuche (Änderungen), meist (so viele Zeilen stimmten
   höchstens, je Name) | form, netz, runden, genau, geschafft ({ form: [Netze, die mindestens 95 % schaffen] }), gescheitert (ebenso,
   nach 300 Runden unter 90 %) */
KI.PROGRAMME.neuron = {
  name: "Netzwerkstatt",
  bau(raum, d, W) {
    return d.modus == "netz" ? KI.PROGRAMME.neuron.netz(raum, d, W) : KI.PROGRAMME.neuron.eins(raum, d, W);
  },

  /* ---------- Ein Neuron ---------- */
  eins(raum, d, W) {
    const AUFGABEN = d.aufgaben || [
      { name: "Frei", text: "", eingaenge: ["Es klingelt", "Es ist Nacht"], soll: null },
    ];
    const TUT = d.tut || ["bleibt still", "bellt"];
    const w = {
      aufgabe: 0,
      staende: AUFGABEN.map(a => ({ gewichte: (a.helfer || a.eingaenge).map(() => 0), schwelle: 1 })),
      an: [],
      richtig: 0,
      geloest: [],
      versuche: 0,
      meist: {},
      stand: () => KI.kopie(w),
      setze(s) {
        Object.assign(w, s);
        baue();
      },
    };
    const A = () => AUFGABEN[w.aufgabe];
    const S = () => w.staende[w.aufgabe];
    const q = x => raum.querySelector(x);
    const hoert = an => (A().helfer ? A().helfer.map(h => +KI.Neuron.feuert(an, h.w, h.s)) : an);
    const rechne = an => {
      const e = hoert(an);
      const summe = KI.Neuron.summe(e, S().gewichte);
      return { e, summe, feuert: summe >= S().schwelle };
    };
    const ZAHL = x => (x < 0 ? "−" + -x : "" + x);

    const baue = () => {
      w.an = A().eingaenge.map((_, i) => w.an[i] ?? 0);
      raum.innerHTML = `${W.kopf(
        AUFGABEN.length > 1
          ? `<span class="ki-reiter">${AUFGABEN.map((a, i) => `<button type="button" data-a="${i}" aria-pressed="${i == w.aufgabe}">${a.name}${w.geloest.includes(a.name) ? " ✓" : ""}</button>`).join("")}</span>`
          : `<img src="${KISTAND.bild("kopf-ron")}" alt=""><p><b>Ron:</b> <span class="ki-spruch">Ich zähle zusammen und vergleiche. Mehr kann ich nicht.</span></p>`,
      ).replace(
        '<span class="ki-luft">',
        '<p class="ki-stimmt"></p>$&',
      )}<div class="ki-neu${A().eingaenge.length > 2 ? " drei" : ""}">${A().text ? `<p class="ki-auftragsatz">${A().text}</p>` : ""}<div class="ki-rollen"><div class="ki-zelle"></div></div><div class="ki-tafel"></div></div>`;
      male();
    };
    // Am Handy läuft das Signal von oben nach unten, sonst von links nach rechts
    const schmal = () => raum.clientWidth > 0 && raum.clientWidth < 460;
    let hoch;
    const male = () => {
      const { eingaenge: E, helfer: H } = A();
      const { gewichte: G, schwelle: T } = S();
      const r = rechne(w.an);
      const n = E.length;
      const m = (H || E).length;
      hoch = schmal();
      const reihe = (i, zahl, weit, eng) => (i - (zahl - 1) / 2) * (zahl > 2 ? eng : weit);
      // Alle Plätze im Bild: Eingang, Helfer, Gewicht, Ron, Schwelle und was er tut
      const P = hoch
        ? {
            b: 312,
            h: H ? 376 : 292,
            ein: i => [156 + reihe(i, n, 150, 104), 26],
            helfer: j => [156 + reihe(j, m, 150, 104), 118],
            gewicht: i => [156 + reihe(i, m, 118, 104), H ? 190 : 98],
            ron: [156, H ? 272 : 188],
            schwelle: [156, H ? 350 : 266],
            tut: [266, H ? 272 : 188],
            an: ([x, y], oben) => [x, y + oben],
          }
        : {
            b: 560,
            h: 250,
            ein: i => [H ? 66 : 70, 125 + reihe(i, n, 112, 84)],
            helfer: j => [208, 125 + reihe(j, m, 112, 84)],
            gewicht: i => {
              const y = 125 + reihe(i, m, 112, 84);
              return [H ? 298 : 222, y + (108 - y) * 0.42];
            },
            ron: [H ? 398 : 372, 108],
            schwelle: [H ? 398 : 372, 212],
            tut: [H ? 516 : 490, 108],
            an: ([x, y], links) => [x + links, y],
          };
      const linie = ([x1, y1], [x2, y2], g, an) =>
        `<path d="M${x1} ${y1}L${x2} ${y2}" class="leitung" style="stroke:${g < 0 ? "#d9480f" : g > 0 ? "#1971c2" : "#b9c6cc"};stroke-width:${2 + Math.abs(g) * 3}"/>${an && g ? `<path d="M${x1} ${y1}L${x2} ${y2}" class="strom"/>` : ""}`;
      const zuRon = P.an(P.ron, -34);
      let s = "";
      if (H) {
        H.forEach((h, j) => E.forEach((_, i) => (s += linie(P.ein(i), P.helfer(j), h.w[i], w.an[i]))));
        H.forEach((h, j) => (s += linie(P.helfer(j), zuRon, G[j], r.e[j])));
        H.forEach(
          (h, j) =>
            (s += `<g transform="translate(${P.helfer(j).join(" ")})"><circle r="34" class="${r.e[j] ? "feuert" : "ruht"}"/><text y="-3" class="fett">${h.name}</text><text y="14">ab ${h.s}</text></g>`),
        );
      } else E.forEach((_, i) => (s += linie(P.an(P.ein(i), 20), zuRon, G[i], w.an[i])));
      const platz = ([x, y]) => `style="left:${(x / P.b) * 100}%;top:${(y / P.h) * 100}%"`;
      const regler = (ort, k, wert, mehr = "", was = "") =>
        `<div class="ki-drehen${mehr}" ${platz(ort)}>${was && `<span>${was}</span>`}<button type="button" data-k="${k}.-1" aria-label="${was ? was + " kleiner" : "weniger"}">−</button><b>${ZAHL(wert)}</b><button type="button" data-k="${k}.1" aria-label="${was ? was + " größer" : "mehr"}">+</button></div>`;
      const Z = q(".ki-zelle");
      Z.classList.toggle("hoch", hoch);
      Z.innerHTML =
        `<svg viewBox="0 0 ${P.b} ${P.h}" role="img" aria-label="Ein Neuron mit ${n} Eingängen">${s}<g transform="translate(${P.ron.join(" ")})"><path d="M50 0H${hoch ? 72 : 82}" class="leitung ${r.feuert ? "aus" : ""}"/><circle r="48" class="${r.feuert ? "feuert" : "ruht"}"/><text y="-20">Summe</text><text y="18" class="riesig">${ZAHL(r.summe)}</text></g></svg>` +
        E.map(
          (e, i) =>
            `<button type="button" class="ki-eingang${w.an[i] ? " an" : ""}" data-e="${i}" aria-pressed="${!!w.an[i]}" ${platz(P.ein(i))}>${e}</button>`,
        ).join("") +
        (H || E).map((_, i) => regler(P.gewicht(i), i, G[i])).join("") +
        regler(P.schwelle, "s", T, " ki-schwelle", "Schwelle") +
        `<div class="ki-bellt${r.feuert ? " an" : ""}" ${platz(P.tut)}><img src="${KISTAND.bild("kopf-ron")}" alt=""><b>${r.feuert ? TUT[1] : TUT[0]}</b></div>`;
      tafel();
    };
    // Alle Fälle als Karten: was an ist, die Summe und ob Ron es richtig macht
    const tafel = () => {
      const { eingaenge: E, kurz, helfer: H, soll } = A();
      const F = KI.Neuron.faelle(E.length);
      const R = F.map((f, i) => {
        const r = rechne(f);
        return { f, r, ok: !soll || +r.feuert == soll[i] };
      });
      w.richtig = R.filter(x => x.ok).length;
      q(".ki-tafel").innerHTML = `<div class="ki-faelle">${R.map(({ f, r, ok }, i) => {
        const an = (kurz || E).filter((_, j) => f[j]);
        return `<button type="button" data-z="${i}" class="${f.join() == w.an.join() ? "dran " : ""}${soll ? (ok ? "k-ja" : "k-nein") : ""}"><b>${an.join(" + ") || "nichts"}</b>${
          H
            ? `<span>${
                H.filter((_, j) => r.e[j])
                  .map(h => h.name)
                  .join(" + ") || "kein Helfer"
              }</span>`
            : ""
        }<span>Summe ${ZAHL(r.summe)}: <em>${r.feuert ? TUT[1] : "still"}${soll ? (ok ? "\u00a0✓" : "\u00a0✗") : ""}</em></span></button>`;
      }).join("")}</div>`;
      q(".ki-stimmt").innerHTML = soll ? `<b>${w.richtig} von ${F.length}</b> Fällen richtig` : "";
    };
    const pruefe = () => {
      const a = A();
      if (!a.soll) return W.pruefe();
      w.meist[a.name] = Math.max(w.meist[a.name] || 0, w.richtig);
      if (w.richtig == a.soll.length && !w.geloest.includes(a.name)) {
        w.geloest.push(a.name);
        baue();
        W.melde(`„${a.name}“ gelöst! Ron macht es in jedem Fall richtig.`, "ja");
      }
      W.pruefe();
    };
    w.stell = (gewichte, schwelle) => {
      Object.assign(S(), { gewichte, schwelle });
      w.versuche++;
      male();
      pruefe();
    };
    w.nimm = i => {
      w.aufgabe = typeof i == "number" ? i : AUFGABEN.findIndex(a => a.name == i);
      W.melde("");
      baue();
    };
    raum.onclick = e => {
      const k = e.target.closest("[data-a], [data-e], [data-k], [data-z]");
      if (!k) return;
      const D = k.dataset;
      if (D.a) w.nimm(+D.a);
      else if (D.e) {
        w.an[+D.e] = 1 - w.an[+D.e];
        male();
        W.pruefe();
      } else if (D.z) {
        w.an = [...KI.Neuron.faelle(A().eingaenge.length)[+D.z]];
        male();
      } else {
        const [i, um] = D.k.split(".");
        const { gewichte: G, schwelle } = S();
        const neu = x => KI.klemme(x + +um, -5, 5);
        W.melde("");
        w.stell(
          G.map((g, j) => (i == j ? neu(g) : g)),
          i == "s" ? neu(schwelle) : schwelle,
        );
        q(`[data-k="${D.k}"]`)?.focus();
      }
    };
    baue();
    // Handy gedreht? Dann neu zeichnen
    if (typeof ResizeObserver != "undefined")
      new ResizeObserver(() => q(".ki-zelle") && schmal() != hoch && male()).observe(raum);
    return w;
  },

  /* ---------- Ein Netz, das lernt ---------- */
  netz(raum, d, W) {
    const NAMEN = { gerade: "Zaun", insel: "Insel", ecken: "Ecken", spirale: "Spirale" };
    const formen = d.formen || Object.keys(NAMEN);
    const w = {
      form: formen[0],
      netz: d.netz || [3],
      runden: 0,
      genau: 0,
      geschafft: {},
      gescheitert: {},
      stand: () => KI.kopie(w),
      setze(s) {
        Object.assign(w, s);
        const r = w.runden;
        neu();
        for (let i = 0; i < Math.min(r, 400); i++) N.lerne(P);
        w.runden = r;
        baue();
      },
    };
    let N, P, kurve, laeuft;
    const q = x => raum.querySelector(x);
    const neu = () => {
      P = KI.punkte(w.form);
      N = new KI.Netz(w.netz, 2);
      kurve = [];
      w.runden = 0;
      laeuft = false;
      w.genau = N.genau(P);
    };
    const merke = () => {
      w.genau = N.genau(P);
      const text = w.netz.join("-") || "0";
      const rein = L => ((L[w.form] = L[w.form] || []), L[w.form].includes(text) || L[w.form].push(text));
      if (w.genau >= 0.95) rein(w.geschafft);
      else if (w.runden >= 300 && w.genau < 0.9) rein(w.gescheitert);
    };
    const baue = () => {
      raum.innerHTML = `${W.kopf(
        `<span class="ki-reiter">${formen.map(f => `<button type="button" data-form="${f}" aria-pressed="${f == w.form}">${NAMEN[f]}${w.geschafft[f] ? " ✓" : ""}</button>`).join("")}</span><button type="button" class="ki-haupt" data-tun="lauf">Lernen</button><button type="button" data-tun="neu">Alles vergessen</button>`,
      )}<div class="ki-netz"><section><div class="ki-nase"><canvas width="300" height="300"></canvas><svg viewBox="-1.100 -1.100 2.200 2.200" aria-hidden="true">${P.map(({ p, k }) => `<circle cx="${p[0].toFixed(3)}" cy="${(-p[1]).toFixed(3)}" r=".034" fill="${k ? "#1971c2" : "#d9480f"}"/>`).join("")}</svg></div><p class="ki-zeile"><b style="color:#1971c2">● Freund</b> <b style="color:#d9480f">● fremd</b></p></section><section class="ki-rechts"><div class="ki-karte ki-schaltplan"></div><div class="ki-karte ki-lage"></div></section></div>`;
      male();
    };
    const male = () => {
      const c = q("canvas");
      if (!c) return;
      const x = c.getContext("2d");
      const n = 44;
      const b = x.createImageData(n, n);
      for (let j = 0; j < n; j++)
        for (let i = 0; i < n; i++) {
          const s = N.sag([((i + 0.5) / n) * 2.2 - 1.1, 1.1 - ((j + 0.5) / n) * 2.2]);
          const o = (j * n + i) * 4;
          const t = Math.abs(s - 0.5) * 2;
          const f = s >= 0.5 ? [116, 178, 235] : [248, 168, 120];
          f.forEach((v, k) => (b.data[o + k] = 255 + (v - 255) * (0.25 + 0.75 * t)));
          b.data[o + 3] = 255;
        }
      const klein = document.createElement("canvas");
      klein.width = klein.height = n;
      klein.getContext("2d").putImageData(b, 0, 0);
      x.imageSmoothingEnabled = true;
      x.drawImage(klein, 0, 0, 300, 300);
      plan();
      q(".ki-lage").innerHTML =
        `<h3>Runde ${w.runden}: ${KI.prozent(w.genau)} richtig</h3>${KI.kurve({ reihen: [{ werte: kurve, farbe: "#1d7ca1", name: "richtig" }], x: w.runden ? `${w.runden} Runden` : "Runden" })}`;
      const k = q('[data-tun="lauf"]');
      k.textContent = laeuft ? "Anhalten" : "Lernen";
    };
    const plan = () => {
      const S = [2, ...w.netz, 1];
      const ort = (l, i) => [
        24 + (l / (S.length - 1)) * 232,
        62 + (i - (S[l] - 1) / 2) * Math.min(24, 112 / S[l]),
      ];
      let s = "";
      N.W.forEach((schicht, l) =>
        schicht.forEach((r, j) =>
          r.slice(0, -1).forEach((g, i) => {
            const [a, b] = ort(l, i),
              [c, e] = ort(l + 1, j);
            s += `<path d="M${a} ${b.toFixed(1)}L${c} ${e.toFixed(1)}" style="stroke:${g < 0 ? "#d9480f" : "#1971c2"};stroke-width:${Math.min(6, 0.4 + Math.abs(g) * 1.1).toFixed(1)}"/>`;
          }),
        ),
      );
      S.forEach((m, l) => {
        for (let i = 0; i < m; i++) {
          const [a, b] = ort(l, i);
          s += `<circle cx="${a}" cy="${b.toFixed(1)}" r="${Math.min(8, 52 / m)}" class="${l && l < S.length - 1 ? "mitte" : ""}"/>`;
        }
      });
      const knopf = (l, n) =>
        `<span>Schicht ${l + 1}<button type="button" data-n="${l}.-1" aria-label="Schicht ${l + 1}: ein Neuron weniger">−</button><b>${n}</b><button type="button" data-n="${l}.1" aria-label="Schicht ${l + 1}: ein Neuron mehr">+</button></span>`;
      q(".ki-schaltplan").innerHTML =
        `<h3>${w.netz.length ? `${KI.summe(w.netz)} ${KI.summe(w.netz) == 1 ? "Neuron" : "Neuronen"} in ${w.netz.length == 1 ? "einer Zwischenschicht" : w.netz.length + " Zwischenschichten"}` : "Keine Zwischenschicht"}</h3><svg viewBox="0 0 280 124" aria-hidden="true">${s}</svg>${d.umbau ? `<div class="ki-umbau">${w.netz.map((n, l) => knopf(l, n)).join("")}${w.netz.length < 3 ? '<button type="button" data-tun="schicht">+ Schicht</button>' : ""}</div>` : ""}`;
    };
    // Sofort lernen, für die Tests und die Lösung
    w.lerne = n => {
      for (let i = 0; i < n; i++) {
        N.lerne(P);
        w.runden++;
        if (w.runden % 4 == 0 || w.runden < 20) kurve.push(N.genau(P));
      }
      merke();
      male();
      W.pruefe();
    };
    w.bauUm = netz => {
      w.netz = netz;
      neu();
      baue();
      W.pruefe();
    };
    w.nimm = form => {
      w.form = form;
      neu();
      baue();
      W.pruefe();
    };
    const lauf = () => {
      if (laeuft) {
        laeuft = false;
        return male();
      }
      laeuft = true;
      const dieses = N;
      let bild = 0;
      W.takt(() => {
        if (!laeuft || N != dieses) return false;
        bild++;
        const t0 = performance.now();
        // Am Anfang langsam, damit man zusehen kann
        const ziel = w.runden < 30 ? (bild % 3 ? 0 : 1) : w.runden < 120 ? 1 : 3;
        for (let i = 0; i < ziel && performance.now() - t0 < 14; i++) {
          N.lerne(P);
          w.runden++;
          if (w.runden % 4 == 0 || w.runden < 20) kurve.push(N.genau(P));
        }
        if (bild % 3 == 0) {
          const vorher = !!w.geschafft[w.form];
          merke();
          if ((!vorher && w.geschafft[w.form]) || w.runden >= 1500)
            laeuft = w.runden < 1500 && w.genau < 0.99 && !w.geschafft[w.form];
          male();
          W.pruefe();
          if (!laeuft) {
            baue();
            if (w.geschafft[w.form])
              W.melde(`Gelernt in ${w.runden} Runden: ${KI.prozent(w.genau)} richtig.`, "ja");
          }
        }
        return laeuft;
      });
      male();
    };
    raum.onclick = e => {
      const k = e.target.closest("button");
      if (!k) return;
      const D = k.dataset;
      if (D.form) w.nimm(D.form);
      else if (D.tun == "lauf") {
        W.melde("");
        KI.ruhig() ? w.lerne(300) : lauf();
      } else if (D.tun == "neu") w.nimm(w.form);
      else if (D.tun == "schicht") w.bauUm([...w.netz, 4]);
      else if (D.n) {
        const [l, um] = D.n.split(".").map(Number);
        w.bauUm(w.netz.map((n, i) => (i == l ? Math.min(8, n + um) : n)).filter(n => n > 0));
      }
    };
    neu();
    baue();
    return w;
  },
};
