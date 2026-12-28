/* Mars-Rover: ein Programm aus Bausteinen zusammensetzen, das den Rover zu allen Kristallen fährt.
   LEVEL: {t: Auftrag, k: [Karten], b: erlaubte Bausteine, max: höchstens so viele Bausteine, tipp, neu: Text
   zu einem neuen Baustein}
   Karte: Zeilen aus . (Sand), # (Fels), * (Kristall) und > < ^ v (Rover mit Blickrichtung). Mehrere Karten:
   Dasselbe Programm muss auf allen funktionieren.
   Bausteine: vor, links, rechts, mal (Wiederhole n-mal), frei (Solange vorne frei). */
SPIELE.neu({
  id: "rover",
  fach: "i",
  titel: "Mars-Rover",
  stufe: "Klasse 7 bis 9",

  start(S) {
    const LEVEL = [
      {
        t: "Fahr zum Kristall.",
        k: [["......", ".>..*.", "......"]],
        b: ["vor"],
        max: 3,
        tipp: "Zähl die Felder: Wie oft muss der Rover ein Feld vorfahren?",
      },
      {
        t: "Der Kristall liegt um die Ecke.",
        k: [["....*.", "......", ".>....", "......"]],
        b: ["vor", "links", "rechts"],
        max: 6,
        tipp: "Der Rover dreht sich auf der Stelle. „Links“ heißt: von ihm aus gesehen nach links.",
      },
      {
        t: "Sammle beide Kristalle. Pass auf die Felsen auf.",
        k: [["..#..*", "..#.#.", ">.*.#.", "....#."]],
        b: ["vor", "links", "rechts"],
        max: 10,
        tipp: "Fahr zuerst zum ersten Kristall. Überleg dann, in welche Richtung der Rover gerade schaut.",
      },
      {
        t: "So ein langer Weg! Dafür gibt es die Wiederholung.",
        k: [["........", ">......*", "........"]],
        b: ["vor", "mal"],
        max: 2,
        neu: "Neu: „Wiederhole“ führt alles, was darin steht, so oft aus, wie du es einstellst.",
        tipp: "Setz „Wiederhole“ und leg „vor“ hinein. Stell dann die Zahl ein.",
      },
      {
        t: "Eine Treppe aus Kristallen.",
        k: [[".....", "...*#", "..*#.", ".*#..", "^#..."]],
        b: ["vor", "links", "rechts", "mal"],
        max: 5,
        tipp: "Was macht der Rover auf jeder Stufe? Schreib nur eine Stufe und wiederhole sie.",
      },
      {
        t: "Einmal um den Krater herum.",
        k: [["*...*", ".###.", ".###.", ".###.", ">...*"]],
        b: ["vor", "links", "rechts", "mal"],
        max: 4,
        tipp: "Vier gleiche Seiten: Eine Seite besteht aus vier Feldern und einer Drehung. Du kannst eine Wiederholung in eine Wiederholung legen.",
      },
      {
        t: "Zwei Reihen, ein Programm.",
        k: [[".*.*.*", ".####.", ">*.*.*"]],
        b: ["vor", "links", "rechts", "mal"],
        max: 9,
        tipp: "Zuerst die untere Reihe ganz nach rechts. Dann hinauf und zurück.",
      },
      {
        t: "Zwei Karten, ein Programm: Der Kristall liegt immer vor dem nächsten Felsen.",
        k: [
          ["......", ">..*#.", "......"],
          ["........", ">.....*#", "........"],
        ],
        b: ["vor", "links", "rechts", "mal", "frei"],
        max: 2,
        neu: "Neu: „Solange vorne frei“ wiederholt so lange, bis ein Fels oder der Rand im Weg ist.",
        tipp: "Du weißt nicht, wie viele Felder es sind. Der Rover merkt aber selbst, wann der Fels kommt.",
      },
      {
        t: "Zweimal um die Ecke, auf beiden Karten.",
        k: [
          ["*....", "#....", ".....", ">...*"],
          ["*......", "#......", ".......", ".......", ">.....*"],
        ],
        b: ["vor", "links", "rechts", "mal", "frei"],
        max: 8,
        tipp: "Fahr, solange vorne frei ist, und dreh dich dann. Wie oft brauchst du das?",
      },
      {
        t: "Der große Rundweg: beide Karten, so kurz wie möglich.",
        k: [
          ["*...*", ".###.", ".###.", ">...*"],
          ["*......*", ".######.", ".######.", ".######.", ">......*"],
        ],
        b: ["vor", "links", "rechts", "mal", "frei"],
        max: 4,
        tipp: "Eine Seite: fahren, solange vorne frei ist, dann drehen. Und das für jede Seite.",
      },
    ];

    const NAME = {
      vor: "vor",
      links: "links drehen",
      rechts: "rechts drehen",
      mal: "Wiederhole",
      frei: "Solange vorne frei",
    };

    const PFEIL = {
      vor: "M12 20V5M5 11l7-7 7 7",
      links: "M19 20v-6a5 5 0 0 0-5-5H5M10 4L5 9l5 5",
      rechts: "M5 20v-6a5 5 0 0 1 5-5h9M14 4l5 5-5 5",
      mal: "M4 12a8 8 0 0 1 14-5l2 2M20 4v5h-5M20 12a8 8 0 0 1-14 5l-2-2M4 20v-5h5",
      frei: "M3 19h18M6 19l3-13h6l3 13M12 9v2M12 14v3",
    };

    const zeichen = n => `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${PFEIL[n]}"/></svg>`;
    const DX = [1, 0, -1, 0];
    const DY = [0, -1, 0, 1];
    const F = 56;
    let l = 0;
    let geschafft = new Set();
    let prog = [];
    let ziel = prog;
    let laeuft = 0;
    const anzahl = L => L.reduce((s, x) => s + 1 + (x.in ? anzahl(x.in) : 0), 0);

    function lies(K) {
      const o = { b: K[0].length, h: K.length, fels: new Set(), kristall: new Set() };
      K.forEach((z, y) =>
        [...z].forEach((c, x) => {
          if (c == "#") o.fels.add(x + "," + y);
          if (c == "*") o.kristall.add(x + "," + y);
          const d = ">^<v".indexOf(c);
          if (d >= 0) {
            o.x = x;
            o.y = y;
            o.d = d;
          }
        }),
      );
      return o;
    }

    const ROVER =
      `<g class="rover"><g class="dreh"><rect x="-21" y="-23" width="12" height="9" rx="3" fill="#333"/><rect x="3" y="-23" width="14" height="9" rx="3" fill="#333"/><rect x="-21" y="14" width="12" height="9" rx="3" fill="#333"/><rect x="3" y="14" width="14" height="9" rx="3" fill="#333"/><rect x="-20" y="-16" width="36" height="32" rx="6" fill="#f3f5f7"/><rect x="-15" y="-11" width="15" height="22" rx="2" fill="#2f6fb5"/><path d="M-15 0H0M-7.500-11V11" stroke-width="2" stroke="#9fd0ff"/><path d="M16-8L24-4V4L16 8Z" fill="#ffd21f"/><circle cx="8" cy="0" r="5" fill="#e8483b"/></g></g>`.replace(
        "7.500",
        "7.5",
      );

    function feld(K) {
      const o = lies(K);
      let s = "";
      for (let y = 0; y < o.h; y++) {
        for (let x = 0; x < o.b; x++) {
          s += `<rect x="${x * F}" y="${y * F}" width="${F}" height="${F}" fill="${(x + y) % 2 ? "#e39a63" : "#dd8f56"}"/>`;
          if ((x * 7 + y * 5) % 6 == 1) {
            s += `<ellipse cx="${x * F + 16}" cy="${y * F + 40}" rx="8" ry="4" fill="#c97a42"/>`;
          }
        }
      }
      o.fels.forEach(p => {
        const [x, y] = p.split(",");
        s += `<path transform="translate(${x * F + F / 2} ${y * F + F / 2})" d="M-23 19Q-27 1-15-9L-3-21 11-16 23-2 24 17Q4 25-23 19Z" fill="#8c5a4a" stroke="#111" stroke-width="3"/><path transform="translate(${x * F + F / 2} ${y * F + F / 2})" d="M-12 0l8-11 9 4" fill="none" stroke="#c99a86" stroke-width="3"/>`;
      });
      o.kristall.forEach(p => {
        const [x, y] = p.split(",");
        s += `<g class="kristall" data-p="${p}" transform="translate(${x * F + F / 2} ${y * F + F / 2})"><g stroke="#111" stroke-width="2.6"><path d="M-13-3L-5-18H6L14-3 0 19Z" fill="#7fe3ff"/><path d="M-13-3H14M-5-18L-2-3 0 19 5-3 6-18" fill="none" stroke-width="1.8"/></g></g>`;
      });
      return `<svg class="mars" viewBox="-3 -3 ${o.b * F + 6} ${o.h * F + 6}" role="img" aria-label="Karte mit ${o.b} mal ${o.h} Feldern"><g stroke-linejoin="round" stroke-linecap="round">${s}<rect x="-1.500" y="-1.500" width="${o.b * F + 3}" height="${o.h * F + 3}" fill="none" stroke="#111" stroke-width="3"/><g stroke="#111" stroke-width="2.6">${ROVER}</g></g></svg>`.replace(
        /\.500/g,
        ".5",
      );
    }

    const setz = (svg, x, y, d) => {
      const r = svg.querySelector(".rover");
      const g = svg.querySelector(".dreh");
      r.style.transform = `translate(${x * F + F / 2}px,${y * F + F / 2}px)`;
      g.style.transform = `rotate(${-90 * d}deg)`;
    };

    // Programm als Text wie in Python
    const python = (L, e = "") =>
      L.map(x =>
        x.n == "mal"
          ? `${e}for i in range(${x.z}):\n${python(x.in, e + "    ") || e + "    pass"}`
          : x.n == "frei"
            ? `${e}while vorne_frei():\n${python(x.in, e + "    ") || e + "    pass"}`
            : `${e}${x.n}()`,
      ).join("\n");

    function anfang() {
      laeuft++;
      S.stand("");
      S.brett(
        `<img class="deko" src="bilder/spiele/rover.svg" alt="">`,
        `<h2 tabindex="-1">Programmiere den Rover!</h2><p>Setz aus Bausteinen ein Programm zusammen. Der Rover arbeitet es Schritt für Schritt ab und soll dabei alle Kristalle einsammeln.</p><p><b>Mit welchem Auftrag willst du anfangen?</b></p>
  <div class="levelwahl">${LEVEL.map((x, i) => `<button type="button" data-l="${i}" class="${geschafft.has(i) ? "fertig" : ""}" aria-label="Auftrag ${i + 1}${geschafft.has(i) ? ", geschafft" : ""}">${i + 1}</button>`).join("")}</div><p class="klein">Ab Auftrag 4 gibt es Wiederholungen, ab Auftrag 8 Bedingungen.</p>`,
        "#ffd9bf",
      );
      S.$$("[data-l]").forEach(
        b =>
          (b.onclick = () => {
            l = +b.dataset.l;
            auftrag();
          }),
      );
    }

    function auftrag() {
      laeuft++;
      const A = LEVEL[l];
      prog = [];
      ziel = prog;
      S.stand(`<span>Auftrag ${l + 1} von ${LEVEL.length}</span>`);
      S.brett(
        `<p class="auftragstext"><b>${A.t}</b></p>${A.neu ? `<p class="neuer">${A.neu}</p>` : ""}<div class="palette" role="group" aria-label="Bausteine zum Einfügen">${A.b.map(n => `<button type="button" class="bs b-${n}" data-n="${n}">${zeichen(n)}<span>${NAME[n]}</span></button>`).join("")}</div>
  <div class="programm" role="group" aria-label="Dein Programm"></div><p class="zeile2"><span class="anz"></span><button type="button" class="leeren">Alles löschen</button><button type="button" class="hilfe">Hilfe</button></p><p class="tipp" role="status"></p>`,
        `<div class="bildfeld sand karten${A.k.length}">${A.k.map(feld).join("")}</div><div class="unten"><p class="meldung" role="status"></p><button type="button" class="weiter">Start</button></div>`,
        "#ffd9bf",
        "buehne rover",
      );
      S.$$(".bs[data-n]").forEach(b => (b.onclick = () => fuege(b.dataset.n)));
      S.$(".leeren").onclick = () => {
        halt();
        prog.length = 0;
        ziel = prog;
        zeichne();
        ruecksetzen();
      };
      S.$(".hilfe").onclick = () => {
        S.$(".tipp").textContent = A.tipp;
        S.$(".hilfe").disabled = true;
      };
      S.$(".weiter").onclick = start;
      ruecksetzen();
      zeichne();
      S.$("[data-n]").focus({ preventScroll: true });
    }

    function halt() {
      laeuft++;
      const k = S.$(".weiter");
      if (k && k.dataset.s) {
        delete k.dataset.s;
        k.textContent = "Start";
        k.onclick = start;
      }
      S.$$(".an").forEach(e => e.classList.remove("an"));
    }

    // Rover und Kristalle wieder an den Anfang
    function ruecksetzen() {
      LEVEL[l].k.forEach((K, i) => {
        const o = lies(K);
        const svg = S.$$(".mars")[i];
        svg.classList.add("sofort");
        setz(svg, o.x, o.y, o.d);
        svg.querySelectorAll(".kristall").forEach(k => k.classList.remove("weg"));
        svg.classList.remove("rums");
        svg.getBoundingClientRect();
        svg.classList.remove("sofort");
      });
      S.$$(".fehler").forEach(e => e.classList.remove("fehler"));
      S.$(".meldung").textContent = "";
      S.$(".meldung").className = "meldung";
    }

    function fuege(n) {
      halt();
      ruecksetzen();
      if (anzahl(prog) >= LEVEL[l].max) {
        S.$(".meldung").className = "meldung falsch";
        S.$(".meldung").innerHTML =
          `<b>Mehr als ${LEVEL[l].max} Bausteine brauchst du nicht.</b> Lösch erst einen mit ×.`;
        return;
      }
      const x = { n };
      if (n == "mal") {
        x.z = 2;
        x.in = [];
      }
      if (n == "frei") x.in = [];
      ziel.push(x);
      if (x.in) ziel = x.in;
      zeichne();
      const P = S.$(".programm");
      const h = P.querySelector(".hier");
      P.scrollTop = h.offsetTop - P.clientHeight + 70;
    }

    function zeichne() {
      const P = S.$(".programm");
      const bau = (L, tief) => {
        const ul = document.createElement("ul");
        L.forEach((x, i) => {
          const li = document.createElement("li");
          li.className = "bs b-" + x.n;
          x.el = li;
          const z = document.createElement("div");
          z.innerHTML = `${zeichen(x.n)}<span>${NAME[x.n]}${x.n == "mal" ? ` <button type="button" class="kl" aria-label="weniger oft">−</button><b>${x.z}-mal</b><button type="button" class="kl" aria-label="öfter">+</button>` : ""}</span><button type="button" class="x" aria-label="${NAME[x.n]} löschen">×</button>`;
          li.append(z);
          z.querySelector(".x").onclick = () => {
            halt();
            ruecksetzen();
            const weg = y => y == ziel || y.some(q => q.in && weg(q.in));
            if (x.in && weg(x.in)) ziel = L;
            L.splice(i, 1);
            zeichne();
          };
          z.querySelectorAll(".kl").forEach(
            (k, j) =>
              (k.onclick = () => {
                halt();
                ruecksetzen();
                x.z = Math.max(2, Math.min(9, x.z + (j ? 1 : -1)));
                zeichne();
                S.$$(".kl")
                  .find(
                    e =>
                      e.closest("li") == x.el && e.getAttribute("aria-label") == k.getAttribute("aria-label"),
                  )
                  ?.focus();
              }),
          );
          if (x.in) li.append(bau(x.in, 1));
          ul.append(li);
        });
        const li = document.createElement("li");
        const k = document.createElement("button");
        li.className = "einschub";
        k.type = "button";
        k.className = L == ziel ? "hier" : "";
        k.textContent =
          L == ziel
            ? tief
              ? "Hier kommt der nächste Baustein hinein"
              : L.length
                ? "Hier geht es weiter"
                : "Tipp oben auf einen Baustein"
            : tief
              ? "Hier hinein"
              : "Hier geht es weiter";
        k.onclick = () => {
          ziel = L;
          zeichne();
        };
        li.append(k);
        ul.append(li);
        return ul;
      };
      P.replaceChildren(bau(prog, 0));
      const n = anzahl(prog);
      const m = LEVEL[l].max;
      S.$(".anz").textContent = `${n} von höchstens ${m} ${m == 1 ? "Baustein" : "Bausteinen"}`;
      S.$(".leeren").disabled = !n;
      S.$(".weiter").disabled = !n;
    }

    const frei = o => {
      const x = o.x + DX[o.d];
      const y = o.y + DY[o.d];
      return x >= 0 && y >= 0 && x < o.b && y < o.h && !o.fels.has(x + "," + y);
    };

    // Das Programm auf einer Karte ausführen. T: alle Schritte der Reihe nach, ende: "" oder "rums" oder
    // "endlos", rest: Kristalle, die noch fehlen
    function rechne(L, K) {
      const o = lies(K);
      const T = [];
      let w = o.d;
      let ende = "";
      const geh = L => {
        for (const x of L) {
          if (ende) return;
          if (x.n == "mal") {
            for (let i = 0; i < x.z && !ende; i++) {
              T.push({ x });
              geh(x.in);
            }
          } else if (x.n == "frei") {
            while (!ende && frei(o)) {
              T.push({ x });
              geh(x.in);
              if (T.length > 300) ende = "endlos";
            }
          } else {
            const s = { x };
            if (x.n == "vor") {
              if (frei(o)) {
                o.x += DX[o.d];
                o.y += DY[o.d];
                const p = o.x + "," + o.y;
                if (o.kristall.delete(p)) s.nimm = p;
              } else {
                s.rums = true;
                ende = "rums";
              }
            } else {
              const r = x.n == "links" ? 1 : -1;
              w += r;
              o.d = (o.d + r + 4) % 4;
            }
            T.push(Object.assign(s, { px: o.x, py: o.y, w }));
            if (!ende && T.length > 300) ende = "endlos";
          }
        }
      };
      geh(L);
      return {
        T,
        ende,
        rest: o.kristall.size,
        rand: !(o.x + DX[o.d] >= 0 && o.y + DY[o.d] >= 0 && o.x + DX[o.d] < o.b && o.y + DY[o.d] < o.h),
      };
    }

    async function start() {
      const ich = ++laeuft;
      const A = LEVEL[l];
      const k = S.$(".weiter");
      const M = S.$(".meldung");
      const warte = ms => new Promise(r => setTimeout(r, ms));
      const aus = () => S.$$(".an").forEach(e => e.classList.remove("an"));
      ruecksetzen();
      const leer = L => L.some(x => x.in && (!x.in.length || leer(x.in)));
      const stopp = t => {
        halt();
        M.className = "meldung falsch";
        M.innerHTML = t;
        k.focus({ preventScroll: true });
      };
      if (leer(prog)) return stopp("<b>Eine Wiederholung ist noch leer.</b> Leg einen Baustein hinein.");
      k.dataset.s = 1;
      k.textContent = "Stopp";
      k.onclick = () => {
        halt();
        ruecksetzen();
      };
      for (let i = 0; i < A.k.length; i++) {
        const { T, ende, rest, rand } = rechne(prog, A.k[i]);
        const svg = S.$$(".mars")[i];
        const wo = A.k.length > 1 ? ` auf Karte ${i + 1}` : "";
        const tempo = SPIELE.ruhig ? 120 : Math.max(130, 460 - T.length * 7);
        svg.style.setProperty("--t", tempo * 0.85 + "ms");
        M.textContent = A.k.length > 1 ? `Der Rover fährt auf Karte ${i + 1} …` : "Der Rover fährt …";
        for (const s of ende == "endlos" ? T.slice(0, 40) : T) {
          aus();
          s.x.el.classList.add("an");
          if (s.px != null) {
            setz(svg, s.px, s.py, s.w);
            if (s.nimm) svg.querySelector(`[data-p="${s.nimm}"]`).classList.add("weg");
            if (s.rums) svg.classList.add("rums");
          }
          await warte(s.px == null ? tempo * 0.4 : tempo);
          if (ich != laeuft) return;
        }
        aus();
        if (ende == "rums") {
          S.$$(".fehler").forEach(e => e.classList.remove("fehler"));
          T.at(-1).x.el.classList.add("fehler");
        }
        if (ende || rest) {
          return stopp(
            ende == "rums"
              ? `<b>Rums!</b> Der Rover ist${wo} gegen ${rand ? "den Rand" : "einen Felsen"} gefahren. Es passiert beim rot markierten Baustein.`
              : ende
                ? "<b>Das Programm hört nie auf.</b> In „Solange vorne frei“ muss der Rover auch vorfahren."
                : `<b>Noch nicht fertig.</b> ${rest == 1 ? "Ein Kristall fehlt" : rest + " Kristalle fehlen"}${wo} noch.`,
          );
        }
      }
      halt();
      geschafft.add(l);
      M.className = "meldung gut";
      const letzter = l + 1 >= LEVEL.length;
      M.innerHTML = `<b>Alle Kristalle eingesammelt!</b> ${letzter ? "Das war der letzte Auftrag. Stark programmiert!" : ""}<details><summary>So sieht dein Programm in Python aus</summary><pre>${python(prog)}</pre></details>`;
      k.textContent = letzter ? "Zur Übersicht" : "Nächster Auftrag";
      k.onclick = () => {
        if (letzter) return anfang();
        l++;
        auftrag();
      };
      k.focus({ preventScroll: true });
    }

    anfang();
    return () => {
      laeuft++;
    };
  },
});
