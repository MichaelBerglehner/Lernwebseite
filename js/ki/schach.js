/* KI-Labor: Bauernschach. Katzen (1) ziehen nach oben, Hunde (2) nach unten, die Katzen fangen an.
   Ein Zug geht ein Feld geradeaus auf ein leeres Feld oder schräg nach vorn und schlägt dort.
   Gewonnen hat, wer die letzte Reihe erreicht, alle schlägt oder den anderen so einsperrt, dass er nicht mehr ziehen kann.

   Drei Gegner:
     zufall      zieht irgendwas
     professor   rechnet voraus (KI.Schach.suche), tiefe: so viele Züge weit, 0 heißt bis zum Ende
     naepfe      lernt mit Leckerli (KI.Naepfe): Zu jeder Stellung gehört ein Napf mit einer Farbe je Zug. Verliert er, kommt das
                 letzte Leckerli weg, gewinnt er, kommt eins dazu. Die Idee stammt von Martin Gardner (1962), dort mit 24 Schachteln */
KI.Schach = class {
  constructor(b = 3, h = 3, feld) {
    this.b = b;
    this.h = h;
    this.f = feld
      ? [...feld]
      : Array.from({ length: b * h }, (_, i) => (i < b ? 2 : i >= b * (h - 1) ? 1 : 0));
  }
  kopie() {
    return new KI.Schach(this.b, this.h, this.f);
  }
  text() {
    return this.f.join("");
  }
  // Alle erlaubten Züge einer Seite als [von, nach]
  zuege(wer) {
    const { b, h, f } = this;
    const vor = wer == 1 ? -1 : 1;
    const Z = [];
    f.forEach((x, i) => {
      if (x != wer) return;
      const s = i % b,
        z = Math.floor(i / b) + vor;
      if (z < 0 || z >= h) return;
      const ziel = z * b + s;
      if (s > 0 && f[ziel - 1] == 3 - wer) Z.push([i, ziel - 1]);
      if (!f[ziel]) Z.push([i, ziel]);
      if (s < b - 1 && f[ziel + 1] == 3 - wer) Z.push([i, ziel + 1]);
    });
    return Z;
  }
  zieh([von, nach]) {
    const n = this.kopie();
    n.f[nach] = n.f[von];
    n.f[von] = 0;
    return n;
  }
  // Nach dem Zug von „wer“: Hat er gewonnen? Dann steht hier, womit
  sieg(wer) {
    const { b, h, f } = this;
    const ziel = wer == 1 ? f.slice(0, b) : f.slice(b * (h - 1));
    if (ziel.includes(wer)) return "ziel";
    if (!f.includes(3 - wer)) return "alle";
    if (!this.zuege(3 - wer).length) return "fest";
    return "";
  }
  spiegel() {
    const { b, h, f } = this;
    return new KI.Schach(
      b,
      h,
      f.map((_, i) => f[Math.floor(i / b) * b + b - 1 - (i % b)]),
    );
  }

  /* Vorausrechnen. Bewertet die Stellung für die Seite, die gerade zieht: 1 gewinnt sicher, -1 verliert, 0 unklar, weil die
     Tiefe nicht reicht. zahl zählt die angesehenen Stellungen */
  suche(wer, tiefe = Infinity, merk = new Map(), zahl = { n: 0 }) {
    const key = this.text() + wer + (tiefe == Infinity ? "" : "/" + tiefe);
    if (merk.has(key)) return merk.get(key);
    zahl.n++;
    let best = -1;
    if (!tiefe) best = 0;
    else
      for (const z of this.zuege(wer)) {
        const n = this.zieh(z);
        const w = n.sieg(wer) ? 1 : -n.suche(3 - wer, tiefe - 1, merk, zahl);
        if (w > best) best = w;
        if (best == 1) break;
      }
    merk.set(key, best);
    return best;
  }
  // Jeder Zug mit seiner Bewertung, angesehen: so viele Stellungen waren dafür nötig
  bewerte(wer, tiefe = Infinity) {
    const merk = new Map(),
      zahl = { n: 1 };
    const B = this.zuege(wer).map(z => {
      const n = this.zieh(z);
      if (n.sieg(wer)) return (zahl.n++, { zug: z, wert: 1 });
      return { zug: z, wert: -n.suche(3 - wer, tiefe - 1, merk, zahl) };
    });
    B.angesehen = zahl.n;
    return B;
  }
  // Wie viele Stellungen gibt es überhaupt? Spielt alles durch
  static alle(b, h, grenze = 2e6) {
    const gesehen = new Set();
    const offen = [[new KI.Schach(b, h), 1]];
    while (offen.length && gesehen.size < grenze) {
      const [s, wer] = offen.pop();
      const key = s.text() + wer;
      if (gesehen.has(key)) continue;
      gesehen.add(key);
      s.zuege(wer).forEach(z => {
        const n = s.zieh(z);
        if (n.sieg(wer)) gesehen.add(n.text() + (3 - wer));
        else offen.push([n, 3 - wer]);
      });
    }
    return gesehen.size;
  }
};

/* Die Näpfe: text der Stellung → Zahl der Leckerli je Zug. Gespiegelte Stellungen teilen sich einen Napf.
   regel: "beides", "strafe" (nur wegnehmen) oder "lob" (nur dazulegen) */
KI.Naepfe = class {
  constructor({ anfang = 1, regel = "beides", zufall = Math.random } = {}) {
    Object.assign(this, { anfang, regel, zufall });
    this.napf = {};
    this.partie = [];
  }
  // Napf zur Stellung: Züge und Leckerli, so gedreht, wie das Brett gerade liegt
  hol(s) {
    const a = s.text(),
      b = s.spiegel().text();
    const um = b < a;
    const key = um ? b : a;
    const Z = s.zuege(2);
    const n = Z.length;
    this.napf[key] = this.napf[key] || Array(n).fill(this.anfang);
    const L = this.napf[key];
    const spiegle = i => Math.floor(i / s.b) * s.b + s.b - 1 - (i % s.b);
    // Welcher Platz im Napf gehört zu welchem Zug?
    const platz = um
      ? (() => {
          const M = s.spiegel().zuege(2);
          return Z.map(([v, w]) => M.findIndex(([x, y]) => x == spiegle(v) && y == spiegle(w)));
        })()
      : Z.map((_, i) => i);
    return { key, zuege: Z, platz, leckerli: platz.map(p => L[p]) };
  }
  // Blind ins Näpfchen greifen: Mehr Leckerli einer Farbe heißt, dieser Zug kommt öfter
  greif(s) {
    const N = this.hol(s);
    const alle = KI.summe(N.leckerli);
    if (!alle) return null; // leerer Napf: Er gibt auf
    let r = this.zufall() * alle;
    const i = N.leckerli.findIndex(n => (r -= n) < 0);
    this.partie.push([N.key, N.platz[i]]);
    return { zug: N.zuege[i], i, napf: N };
  }
  // Nach der Partie. Zurück kommt, was sich geändert hat: [[Napf, Platz, +1 oder -1], …]
  lerne(gewonnen) {
    const P = this.partie;
    this.partie = [];
    const getan = [];
    if (gewonnen && this.regel != "strafe")
      P.forEach(([k, p]) => {
        this.napf[k][p]++;
        getan.push([k, p, 1]);
      });
    if (!gewonnen && this.regel != "lob")
      for (const [k, p] of P.reverse()) {
        if (!this.napf[k][p]) continue;
        // Das letzte Leckerli im ersten Napf bleibt liegen, sonst käme er gar nicht mehr ins Spiel
        if (k == P[P.length - 1][0] && KI.summe(this.napf[k]) == 1) continue;
        this.napf[k][p]--;
        getan.push([k, p, -1]);
        if (KI.summe(this.napf[k])) break; // War das der letzte im Napf, war schon der Zug davor falsch
      }
    return getan;
  }
};

/* Eine ganze Partie ohne Bildschirm: Hunde lernen mit den Näpfen, die Katze ist "zufall" oder "profi". true, wenn die Hunde
   gewinnen */
KI.Naepfe.prototype.partieGegen = function (katze, b = 3, h = 3, lernt = true) {
  let s = new KI.Schach(b, h);
  this.partie = [];
  for (;;) {
    const Z = s.zuege(1);
    let zug = KI.waehle(Z, this.zufall);
    if (katze == "profi") {
      // Die Profikatze kennt die Näpfe nicht. Sie sucht Züge, auf die es keine sichere Antwort gibt, sonst probiert sie herum
      const gut = s.bewerte(1).filter(x => x.wert == 1);
      if (gut.length) zug = KI.waehle(gut, this.zufall).zug;
    }
    s = s.zieh(zug);
    if (s.sieg(1)) return (lernt && this.lerne(false), false);
    const g = this.greif(s);
    if (!g) return (lernt && this.lerne(false), false);
    s = s.zieh(g.zug);
    if (s.sieg(2)) return (lernt && this.lerne(true), true);
  }
};

/* Die Oberfläche. daten:
     gegner: "zufall", "professor" oder "naepfe"      größe: [3, 3]
     blick: true       zeigt, was der Professor ausrechnet
     tiefe: 2          so weit rechnet er. tiefeWahl: true zeigt dazu einen Regler
     erziehen: "hand"  Leckerli nach jeder Partie selbst wegnehmen oder dazulegen, sonst passiert es von allein
     training: true    Knöpfe für das Nachttraining mit Kurve. regelWahl: true dazu die Art der Erziehung
     wahl: true        Gegner und Brett zum Auswählen (freie Seite)
   Zustand: gespielt, siege (deine), folge (so oft gewinnt der Hund gerade hintereinander), hundSiege, arten (womit du gewonnen
   hast: "ziel", "alle", "fest"), tiefe, geschlagen { tiefe: wie oft besiegt }, jeTiefe { tiefe: Partien }, trainiert, gegen { zufall, profi }, erzogen,
   laeufe { beides, lob, strafe }: Ergebnisse im Training, quote(regel): Anteil der Siege in den letzten 20 Partien im Training */
KI.PROGRAMME.schach = {
  name: "Bauernschach",
  bau(raum, d, W) {
    const FARBEN = ["#f08a1d", "#2f6fd0", "#2f9e44", "#d6336c", "#7048e8", "#0c8599", "#a0522d", "#495057"];
    const NAMEN = ["orange", "blau", "grün", "rosa", "lila", "türkis", "braun", "grau"];
    const WER = {
      zufall: ["kilian", "Kilian", "Ich ziehe einfach irgendwas."],
      professor: ["gorithmus", "Professor Al Gorithmus", "Ich habe schon alles durchgerechnet."],
      naepfe: ["kilian", "Kilian", "Ich greife blind in den Napf."],
    };
    const knochen = (i, mehr = "") =>
      `<svg class="ki-knochen ${mehr}" viewBox="0 0 44 22" role="img" aria-label="Leckerli ${NAMEN[i]}"><path d="M12 7.5H32C31 3 35 .8 38 2.6c2.4 1.4 2.5 4 1 5.9 3 .3 4.6 2.8 3.6 5.3-1 2.7-4.400 3.200-6.400 1.600-.3 3-3 4.600-5.200 3.400-1.600-.9-2-2.400-1.800-4.300H14.800c.2 1.900-.2 3.400-1.800 4.300-2.200 1.200-4.900-.4-5.200-3.400-2 1.600-5.400 1.100-6.400-1.600-1-2.500.6-5 3.600-5.300-1.500-1.900-1.400-4.500 1-5.900C9 .8 13 3 12 7.500Z" style="fill:${FARBEN[i]}"/></svg>`;

    let [b, h] = d.groesse || [3, 3];
    const w = {
      gegner: d.gegner || "zufall",
      gespielt: 0,
      siege: 0,
      hundSiege: 0,
      folge: 0,
      arten: [],
      tiefe: d.tiefe || 0, // 0: bis zum Ende
      geschlagen: {},
      jeTiefe: {},
      ansicht: d.training && !d.wahl ? "nacht" : "spiel", // auf der freien Seite zuerst das Brett
      trainiert: 0,
      gegen: { zufall: 0, profi: 0 },
      traum: "zufall",
      regel: d.regel || "beides",
      koepfe: {}, // je Erziehung ein eigener Kilian mit eigenen Näpfen
      laeufe: {}, // je Erziehung die Ergebnisse im Training, true heißt gewonnen
      erzogen: 0,
      verlauf: [],
      quote(regel = w.regel) {
        const l = w.laeufe[regel] || [];
        return l.length < 20 ? 0 : KI.summe(l.slice(-20).map(Number)) / 20;
      },
      stand: () => ({
        ...KI.kopie({ ...w, koepfe: undefined }),
        naepfe: KI.kopie(Object.fromEntries(Object.entries(w.koepfe).map(([k, n]) => [k, n.napf]))),
        brett: [b, h],
      }),
      setze({ naepfe, brett, ...rest }) {
        Object.assign(w, rest);
        [b, h] = brett;
        Object.entries(naepfe).forEach(([k, n]) => (kopfVon(k).napf = n));
        baue();
      },
    };
    const kopfVon = (regel = w.regel) => (w.koepfe[regel] = w.koepfe[regel] || new KI.Naepfe({ regel }));
    let s, dran, wahl, napf, griff, blick, ende, letzter;
    const q = x => raum.querySelector(x);
    const feldname = i => "abcdef"[i % b] + (h - Math.floor(i / b));

    const baue = () => {
      const [bild, name, satz] = WER[w.gegner];
      const nachts = '<button type="button" data-ansicht="nacht">Nachttraining</button>';
      const spielen = `<button type="button" data-ansicht="spiel">${d.wahl ? "Selbst spielen" : "Selbst gegen ihn spielen"}</button>`;
      raum.innerHTML = `${W.kopf(
        d.wahl
          ? `<label>Gegner <select class="ki-gegnerwahl"><option value="zufall">Kilian zieht irgendwas</option><option value="naepfe">Kilian lernt mit Leckerli</option><option value="professor">Der Professor rechnet</option></select></label><label>Brett <select class="ki-brettwahl">${["3x3", "4x3", "3x4", "4x4"].map(x => `<option value="${x}">${x.replace("x", " × ")}</option>`).join("")}</select></label>`
          : d.training
            ? ""
            : `<img src="${KISTAND.bild("kopf-" + bild)}" alt=""><p><b>${name}:</b> <span class="ki-spruch">${satz}</span></p>`,
      ).replace(
        '<span class="ki-luft">',
        `${d.training && w.gegner == "naepfe" ? `<span class="ki-reiter">${d.wahl ? spielen + nachts : nachts + spielen}</span>` : ""}$&`,
      )}<div class="ki-flaeche"></div>`;
      if (d.wahl) {
        q(".ki-gegnerwahl").value = w.gegner;
        q(".ki-brettwahl").value = b + "x" + h;
        q(".ki-gegnerwahl").onchange = e => {
          w.gegner = e.target.value;
          baue();
        };
        q(".ki-brettwahl").onchange = e => {
          [b, h] = e.target.value.split("x").map(Number);
          w.koepfe = {};
          w.laeufe = {};
          baue();
        };
      }
      raum.querySelectorAll("[data-ansicht]").forEach(
        k =>
          (k.onclick = () => {
            w.ansicht = k.dataset.ansicht;
            zeige();
          }),
      );
      zeige();
    };
    const zeige = () => {
      raum
        .querySelectorAll("[data-ansicht]")
        .forEach(k => k.setAttribute("aria-pressed", k.dataset.ansicht == w.ansicht));
      if (w.ansicht == "nacht" && w.gegner == "naepfe") return nacht();
      q(".ki-flaeche").innerHTML =
        `<div class="ki-sch"><div class="ki-brettplatz"><div class="ki-brett" style="--b:${b};--h:${h}" role="group" aria-label="Spielbrett"></div></div><aside class="ki-neben"><div class="ki-karte"></div><div class="ki-partien"></div></aside></div>`;
      q(".ki-brett").onclick = e => {
        const k = e.target.closest("[data-i]");
        if (k) tippe(+k.dataset.i);
      };
      neu();
    };

    /* ---------- Brett ---------- */
    const male = (von, nach) => {
      const Z = dran == 1 && !ende ? s.zuege(1) : [];
      const ziele = Z.filter(z => z[0] == wahl).map(z => z[1]);
      q(".ki-brett").innerHTML = s.f
        .map((x, i) => {
          const darf = x == 1 && Z.some(z => z[0] == i);
          const ziel = ziele.includes(i);
          const bild = x == 1 ? "kopf-katze" : "kopf-" + WER[w.gegner][0];
          return `<button type="button" data-i="${i}" class="${(Math.floor(i / b) + (i % b)) % 2 ? "dunkel" : ""}${i == wahl ? " wahl" : ""}${ziel ? " ziel" : ""}${letzter?.includes(i) ? " letzter" : ""}"${darf || ziel ? "" : " disabled"} aria-label="Feld ${feldname(i)}, ${["leer", "Katze", "Hund"][x]}${ziel ? ", hierher ziehen" : ""}">${x ? `<img src="${KISTAND.bild(bild)}" alt="">` : ""}</button>`;
        })
        .join("");
      if (nach != null && !KI.ruhig()) {
        const [a, z] = [von, nach].map(i => q(`[data-i="${i}"]`));
        z.firstElementChild?.animate?.(
          [
            { transform: `translate(${a.offsetLeft - z.offsetLeft}px,${a.offsetTop - z.offsetTop}px)` },
            { transform: "none" },
          ],
          { duration: 260, easing: "ease-out" },
        );
      }
    };
    // Kleines Brett mit Pfeilen in den Farben der Züge
    const pfeile = (st, Z, mehr = () => "") => {
      const m = i => [(i % b) * 30 + 15, Math.floor(i / b) * 30 + 15];
      return `<svg class="ki-mini" viewBox="-1 -1 ${b * 30 + 2} ${h * 30 + 2}" aria-hidden="true">${st.f
        .map(
          (x, i) =>
            `<rect x="${(i % b) * 30}" y="${Math.floor(i / b) * 30}" width="30" height="30" class="${(Math.floor(i / b) + (i % b)) % 2 ? "dunkel" : ""}"/>${x ? `<image href="${KISTAND.bild(x == 1 ? "kopf-katze" : "kopf-" + WER[w.gegner][0])}" x="${(i % b) * 30 + 4}" y="${Math.floor(i / b) * 30 + 4}" width="22" height="22"/>` : ""}`,
        )
        .join("")}${Z.map(([v, n], k) => {
        const [x1, y1] = m(v),
          [x2, y2] = m(n);
        const l = Math.hypot(x2 - x1, y2 - y1),
          [ux, uy] = [(x2 - x1) / l, (y2 - y1) / l];
        const [ex, ey] = [x2 - ux * 4, y2 - uy * 4];
        return `<g class="${mehr(k)}" style="--f:${FARBEN[k]}"><path class="rand" d="M${x1 + ux * 6} ${y1 + uy * 6}L${ex} ${ey}"/><path d="M${x1 + ux * 6} ${y1 + uy * 6}L${ex} ${ey}"/><path class="spitze" d="M${x2} ${y2}L${ex - ux * 6 - uy * 6} ${ey - uy * 6 + ux * 6}L${ex - ux * 6 + uy * 6} ${ey - uy * 6 - ux * 6}Z"/></g>`;
      }).join("")}</svg>`;
    };

    /* ---------- Karte rechts: Napf, Rechnung oder Ergebnis ---------- */
    const karte = (fuss = "") => {
      const k = q(".ki-karte");
      let html = "";
      if (w.gegner == "naepfe" && napf) {
        html = `<h3>Kilians Napf für diese Stellung</h3><div class="ki-napfreihe">${pfeile(napf.s, napf.zuege, i => (griff == null ? "" : i == griff ? "dran" : "blass"))}<div class="ki-napf">${napf.leckerli.map((n, i) => Array.from({ length: Math.min(n, 9) }, (_, j) => knochen(i, griff == i && !j ? "raus" : "")).join("")).join("") || "<em>leer</em>"}</div></div>`;
      } else if (w.gegner == "professor" && d.blick && blick) {
        const art = {
          1: ["k-ja", "gewinnt sicher"],
          0: ["", "noch unklar"],
          "-1": ["k-nein", "verliert, wenn du gut spielst"],
        };
        html = `<h3>So denkt der Professor</h3><div class="ki-napfreihe">${pfeile(
          blick.s,
          blick.B.map(x => x.zug),
          i => (i == griff ? "dran" : ""),
        )}<ul class="ki-urteile">${blick.B.map((x, i) => `<li class="${art[x.wert][0]}"><i style="--f:${FARBEN[i]}"></i>${art[x.wert][1]}</li>`).join("")}</ul></div><p class="ki-angesehen">Angesehen: <b>${KI.zahl(blick.B.angesehen)}</b> ${blick.B.angesehen == 1 ? "Stellung" : "Stellungen"}</p>`;
      } else if (!ende)
        html = `<h3>So gewinnst du</h3><ul class="ki-regelliste"><li>Eine Katze erreicht die oberste Reihe.</li><li>Alle Hunde sind geschlagen.</li><li>Die Hunde können nicht mehr ziehen.</li></ul>`;
      if (d.tiefeWahl && w.gegner == "professor")
        html += `<label class="ki-regler">Der Professor rechnet <b>${w.tiefe ? `${w.tiefe} ${w.tiefe == 1 ? "Zug" : "Züge"} voraus` : "bis zum Ende"}</b><input type="range" min="1" max="7" value="${w.tiefe || 7}" aria-label="Rechentiefe"></label>`;
      k.innerHTML = html + fuss;
      const r = k.querySelector(".ki-regler input");
      if (r)
        r.oninput = () => {
          w.tiefe = +r.value == 7 ? 0 : +r.value;
          k.querySelector(".ki-regler b").textContent = w.tiefe
            ? `${w.tiefe} ${w.tiefe == 1 ? "Zug" : "Züge"} voraus`
            : "bis zum Ende";
          neu(true);
        };
    };
    const partien = () => {
      q(".ki-partien").innerHTML = w.verlauf.length
        ? `<p>Partien: ${w.verlauf
            .slice(-16)
            .map(
              x =>
                `<img src="${KISTAND.bild(x ? "kopf-katze" : "kopf-" + WER[w.gegner][0])}" alt="${x ? "du" : "Hund"}">`,
            )
            .join(
              "",
            )}</p>${w.gegner == "naepfe" ? '<button type="button" class="ki-regalknopf">Alle Näpfe ansehen</button>' : ""}`
        : "";
      const r = q(".ki-regalknopf");
      if (r) r.onclick = regal;
    };
    const regal = () => {
      const N = Object.entries(kopfVon().napf);
      const o = document.createElement("div");
      o.className = "ki-regal";
      o.innerHTML = `<header><b>Kilians Gedächtnis: ${N.length} Näpfe</b><button type="button">Schließen</button></header><div>${N.map(
        ([t, L]) => {
          const st = new KI.Schach(b, h, [...t].map(Number));
          return `<figure>${pfeile(st, st.zuege(2), i => (L[i] ? "" : "weg"))}<figcaption>${L.map((n, i) => (n ? `<span>${knochen(i)}${n > 1 ? "× " + n : ""}</span>` : "")).join("") || "leer"}</figcaption></figure>`;
        },
      ).join("")}</div>`;
      o.querySelector("button").onclick = () => o.remove();
      raum.append(o);
      o.querySelector("button").focus();
      w.regal = true;
      W.pruefe();
    };

    /* ---------- Ablauf ---------- */
    const neu = leise => {
      s = new KI.Schach(b, h);
      dran = 1;
      wahl = napf = griff = blick = letzter = null;
      ende = "";
      kopfVon().partie = [];
      male();
      if (!leise) karte();
      partien();
      W.melde("");
    };
    const tippe = i => {
      if (dran != 1 || ende) return;
      if (s.f[i] == 1) {
        wahl = wahl == i ? null : i;
        return male();
      }
      const z = s.zuege(1).find(([v, n]) => v == wahl && n == i);
      if (!z) return;
      s = s.zieh(z);
      letzter = z;
      wahl = null;
      dran = 2;
      male(...z);
      const sieg = s.sieg(1);
      if (sieg) return fertig(true, sieg);
      W.warte(420, hund);
    };
    w.zieh = (v, n) => ((wahl = v), tippe(n)); // für die Tests und die Lösung
    const hund = () => {
      napf = griff = blick = null;
      const Z = s.zuege(2);
      let zug;
      if (w.gegner == "naepfe") {
        const N = kopfVon().hol(s);
        napf = { ...N, s };
        karte();
        const g = kopfVon().greif(s);
        if (!g) return W.warte(700, () => fertig(true, "aufgabe"));
        griff = g.i;
        zug = g.zug;
      } else if (w.gegner == "professor") {
        const B = s.bewerte(2, w.tiefe || Infinity);
        const best = Math.max(...B.map(x => x.wert));
        // Ein Zug, der sofort gewinnt, kommt zuerst dran
        const gut = B.filter(x => x.wert == best);
        const gleich = gut.filter(x => s.zieh(x.zug).sieg(2));
        zug = KI.waehle(gleich.length ? gleich : gut).zug;
        blick = { B, s };
        griff = Z.findIndex(z => z[0] == zug[0] && z[1] == zug[1]);
      } else zug = KI.waehle(Z);
      const los = () => {
        karte();
        s = s.zieh(zug);
        letzter = zug;
        dran = 1;
        male(...zug);
        const sieg = s.sieg(2);
        if (sieg) fertig(false, sieg);
      };
      if (w.gegner == "naepfe") W.warte(650, los);
      else los();
    };
    const fertig = (du, wie) => {
      ende = wie;
      w.gespielt++;
      if (w.gegner == "professor") w.jeTiefe[w.tiefe] = (w.jeTiefe[w.tiefe] || 0) + 1;
      w.verlauf.push(+du);
      if (du) {
        w.siege++;
        w.folge = 0;
        if (wie != "aufgabe" && !w.arten.includes(wie)) w.arten.push(wie);
        if (w.gegner == "professor") w.geschlagen[w.tiefe] = (w.geschlagen[w.tiefe] || 0) + 1;
      } else {
        w.hundSiege++;
        w.folge++;
      }
      male();
      partien();
      const name = w.gegner == "professor" ? "Der Professor" : "Kilian";
      const warum = du
        ? {
            ziel: "Deine Katze ist durch!",
            alle: "Alle Hunde sind geschlagen.",
            fest: `${name} kann nicht mehr ziehen.`,
            aufgabe: "Kilians Napf ist leer. Er gibt auf.",
          }[wie]
        : {
            ziel: "Ein Hund ist durch.",
            alle: "Alle deine Katzen sind geschlagen.",
            fest: "Du kannst nicht mehr ziehen.",
          }[wie];
      const satz = `<p class="ki-ergebnis ${du ? "ja" : "nein"}"><b>${du ? "Du gewinnst!" : name + " gewinnt!"}</b> ${warum}</p>`;
      const naechste = '<button type="button" class="ki-haupt">Nächste Partie</button>';
      if (w.gegner == "naepfe") {
        const P = [...kopfVon().partie];
        const farbe = griff == null ? "" : NAMEN[griff];
        const erziehe = () => {
          const getan = kopfVon().lerne(!du);
          w.erzogen++;
          if (napf) {
            const N = kopfVon().hol(napf.s);
            napf = { ...N, s: napf.s };
          }
          griff = null;
          karte(
            `${satz}<p>${
              !getan.length
                ? "Diesmal ändert sich nichts."
                : getan[0][2] > 0
                  ? `Zu jedem seiner ${P.length == 1 ? "Züge" : P.length + " Züge"} kam ein Leckerli dazu. Diese Züge kommen jetzt öfter.`
                  : "Ein Leckerli ist weg. Diesen Zug macht er seltener oder nie mehr."
            }</p>${naechste}`,
          );
          q(".ki-haupt").onclick = () => neu();
          W.pruefe();
        };
        if (d.erziehen == "hand") {
          const kann = du ? w.regel != "lob" : w.regel != "strafe";
          karte(
            `${satz}<button type="button" class="ki-haupt">${!kann ? "Weiter" : du ? (farbe ? `Das ${farbe == "rosa" || farbe == "lila" ? farbe : farbe.replace("orange", "orangefarben") + "e"} Leckerli wegnehmen` : "Ein Leckerli wegnehmen") : "Leckerli dazulegen"}</button>`,
          );
          q(".ki-haupt").onclick = erziehe;
        } else erziehe();
      } else {
        karte(satz + naechste);
        q(".ki-haupt").onclick = () => neu();
      }
      W.pruefe();
    };

    /* ---------- Nachttraining ---------- */
    const REGELN = {
      beides: ["Leckerli geben und nehmen", "#1d7ca1"],
      lob: ["nur geben", "#2c8217"],
      strafe: ["nur nehmen", "#c2410c"],
    };
    let uebt = false;
    const nacht = () => {
      const jede = d.regelWahl || d.wahl;
      q(".ki-flaeche").innerHTML =
        `<div class="ki-nacht"><div class="ki-nachtknoepfe"><img src="${KISTAND.bild("kilian-schlaeft")}" alt="Kilian schläft und träumt von Bauernschach"><label>Er spielt im Traum gegen <select class="ki-traum"><option value="zufall">eine Zufallskatze</option><option value="profi">eine Profikatze</option></select></label>${
          jede
            ? `<label>Erziehung <select class="ki-regel">${Object.entries(REGELN)
                .map(([k, [t]]) => `<option value="${k}">${t}</option>`)
                .join("")}</select></label>`
            : ""
        }<p>${[10, 50, 200].map(n => `<button type="button" data-n="${n}">${n} Partien</button>`).join("")}</p><p><button type="button" class="ki-regalknopf">Näpfe ansehen</button><button type="button" data-n="0">Alles vergessen</button></p></div><div class="ki-verlauf"></div></div>`;
      q(".ki-traum").value = w.traum;
      q(".ki-traum").onchange = e => (w.traum = e.target.value);
      if (jede) {
        q(".ki-regel").value = w.regel;
        q(".ki-regel").onchange = e => {
          w.regel = e.target.value;
          W.pruefe();
        };
      }
      q(".ki-nachtknoepfe").onclick = e => {
        if (e.target.closest(".ki-regalknopf")) return regal();
        const k = e.target.closest("[data-n]");
        if (k) uebe(+k.dataset.n);
      };
      verlauf();
    };
    // Anteil der Siege, immer über die letzten 20 Partien gemittelt
    const verlauf = () => {
      const L = Object.entries(w.laeufe).filter(([, l]) => l.length);
      const max = Math.max(50, ...L.map(([, l]) => l.length));
      const lauf = w.laeufe[w.regel] || [];
      q(".ki-verlauf").innerHTML = `<h3>So oft gewinnt Kilian</h3>${KI.kurve({
        reihen: L.map(([k, l]) => {
          const werte = [];
          const schritt = Math.max(1, Math.round(l.length / 80));
          for (let i = 1; i <= l.length; i += schritt) {
            const teil = l.slice(Math.max(0, i - 20), i);
            werte.push(KI.summe(teil.map(Number)) / teil.length);
          }
          return { werte, farbe: REGELN[k][1], name: REGELN[k][0], breite: l.length / max };
        }),
        x: `${max} Partien`,
      })}<p>${
        lauf.length
          ? `<b>${lauf.length} Partien</b> geübt. Von den letzten ${Math.min(20, lauf.length)} hat Kilian <b>${KI.summe(lauf.slice(-20).map(Number))}</b> gewonnen. Er hat jetzt ${Object.keys(kopfVon().napf).length} Näpfe.`
          : "Noch hat Kilian nicht geübt."
      }</p>`;
    };
    const uebe = n => {
      if (uebt) return;
      if (!n) return w.vergiss();
      if (KI.ruhig()) return w.trainiere(n, w.traum);
      uebt = true;
      raum.querySelectorAll(".ki-nacht button").forEach(k => (k.disabled = true));
      let i = 0;
      W.takt(t => {
        if (!q(".ki-nacht")) return (uebt = false);
        const soll = Math.min(n, Math.ceil((t / 1400) * n));
        w.trainiere(soll - i, w.traum);
        i = soll;
        if (i < n) return true;
        raum.querySelectorAll(".ki-nacht button").forEach(k => (k.disabled = false));
        return (uebt = false);
      });
    };
    w.vergiss = () => {
      w.koepfe = {};
      w.laeufe = {};
      w.folge = 0;
      zeige();
      W.pruefe();
    };
    w.trainiere = (n, gegen = "zufall", regel = w.regel) => {
      w.regel = regel;
      const l = (w.laeufe[regel] = w.laeufe[regel] || []);
      for (let i = 0; i < n; i++) l.push(kopfVon().partieGegen(gegen, b, h));
      w.trainiert += n;
      w.gegen[gegen] += n;
      if (q(".ki-verlauf")) verlauf();
      W.pruefe();
    };
    baue();
    return w;
  },
};
