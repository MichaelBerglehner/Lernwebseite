/* Die Spiele von Modul 2.5.1 (Meer Netz!), erster Teil: alles, was im Riff steckt und liegt. Der zweite Teil mit den Paketen
   steht in werkzeuge-2-5-1-pakete.js, das Aussehen in css/annette-werkzeuge.css. Bausteine k: siehe spielkasten.js.

   aderspiel    acht Adern in der richtigen Reihenfolge in den Stecker, danach Kabel testen
                { runden: [{ art: "stecken", hilfe: true }, { art: "tester", kabel: [1,2,6,4,5,3,7,8], wahl: ["…", "*…"], warum }] }
                kabel: An Platz 3 kommt an, was vorn an Platz 6 hineingeht. 0 heißt, die Ader ist unterbrochen
   engpass      Wo staut es sich, und wie viel kommt an?
                { runden: [{ von, nach, strecken: [["Glasfaser", 10000], ["WLAN", 54]], satz }] }, Angaben in Mbit/s
   beisstest    Kurt beißt ein Kabel durch: Wer kann noch mit Ada reden?
                { runden: [{ plan: "stern", biss: ["Klaas|Sven"], satz }] }, plan: stern, bus, ring, baum oder vermascht
   maskenball   Netzteil antippen, dann Gäste sortieren: selbes Netz oder anderes?
                { runden: [{ wer: "ada", ip: "192.168.1.10", maske: "255.255.255.0", gaeste: [["klaas", "192.168.1.77"]], satz }] } */
const NETZSPIEL = {
  kopf: n => `bilder/netz/kopf-${n}.svg`,
  // IP-Adresse zu einer Zahl, damit sich Netze vergleichen lassen
  zahl: ip => ip.split(".").reduce((a, b) => a * 256 + +b, 0),
  gleich(a, b, maske) {
    const A = a.split("."),
      B = b.split("."),
      M = maske.split(".");
    return M.every((m, i) => (A[i] & m) == (B[i] & m));
  },
  tempo: m =>
    m >= 1000 ? (m / 1000).toLocaleString("de-DE") + " Gbit/s" : m.toLocaleString("de-DE") + " Mbit/s",
  wackel(e) {
    e.classList.remove("nz-wackel");
    void e.offsetWidth;
    e.classList.add("nz-wackel");
  },
};

/* ---------- Acht Adern, acht Arme ---------- */
{
  const ADERN = [
    ["weiß-orange", "#f08a1d", 1],
    ["orange", "#f08a1d"],
    ["weiß-grün", "#35a853", 1],
    ["blau", "#2f6fd0"],
    ["weiß-blau", "#2f6fd0", 1],
    ["grün", "#35a853"],
    ["weiß-braun", "#8a5a2b", 1],
    ["braun", "#8a5a2b"],
  ];
  const farbe = ([, f, s]) => (s ? `repeating-linear-gradient(0deg, #fff 0 9px, ${f} 9px 15px)` : f);
  SPIELKASTEN("nz", "aderspiel", {
    titel: "Acht Adern, acht Arme",
    tipps: () => [
      "Ganz links kommt immer eine weiß gestreifte Ader, daneben eine einfarbige. So geht es abwechselnd weiter.",
      "Orange kommt zuerst, Braun zuletzt. Dazwischen umarmt Grün das Blau: weiß-grün, blau, weiß-blau, grün.",
      "Beim Kabeltester vergleichst du die Lämpchen links und rechts. Leuchtet rechts ein anderes, sind zwei Adern vertauscht. Leuchtet keines, ist die Ader unterbrochen.",
    ],
    bau(el, d, gut, k) {
      const R = d.runden;
      let i = 0,
        fehler = 0;
      el.innerHTML = `<div class="nz-adern"></div>${k.fuss(R.length, "")}`;
      const q = s => el.querySelector(s);
      const fertig = satz => {
        k.stand(++i);
        if (i < R.length) {
          k.melde(satz, "ja");
          return k.weiter("Weiter", runde);
        }
        k.melde(
          `${satz} ${k.sterne(1 - fehler / 12)} ${d.ende || "Dieses Kabel würde Annette sofort verlegen."}`,
          "ja",
        );
        gut();
      };
      const stecken = r => {
        let n = 0;
        q(".nz-adern").innerHTML =
          `${r.hilfe ? `<div class="nz-armband"><img src="bilder/netz/krake.svg" alt=""><ol>${ADERN.map(a => `<li><i style="background:${farbe(a)}"></i></li>`).join("")}</ol><p>So trägt Annette ihre Armbänder.</p></div>` : ""}<div class="nz-stecker"><div class="nz-nase"></div><ol>${ADERN.map((_, j) => `<li><i></i><b>${j + 1}</b></li>`).join("")}</ol></div><div class="nz-bund">${k
            .misch(ADERN.map((_, j) => j))
            .map(
              j =>
                `<button type="button" data-a="${j}"><i style="background:${farbe(ADERN[j])}"></i>${ADERN[j][0]}</button>`,
            )
            .join("")}</div>`;
        k.melde(
          r.hilfe
            ? "Steck die Adern von links nach rechts ein. Annette zeigt dir die Reihenfolge."
            : "Jetzt ohne Annette. Welche Ader kommt an Platz 1?",
        );
        q(".nz-bund").onclick = e => {
          const b = e.target.closest("button");
          if (!b || b.disabled) return;
          const a = +b.dataset.a;
          if (a != n) {
            fehler++;
            NETZSPIEL.wackel(b);
            return k.melde(
              ADERN[a][2] != ADERN[n][2]
                ? `An Platz ${n + 1} gehört eine ${ADERN[n][2] ? "weiß gestreifte" : "einfarbige"} Ader.`
                : `${ADERN[a][0]} kommt später. Platz ${n + 1} ist ${ADERN[n][0].replace("weiß-", "weiß und ")}.`,
              "nein",
            );
          }
          b.disabled = true;
          const p = q(".nz-stecker ol").children[n];
          p.querySelector("i").style.background = farbe(ADERN[a]);
          p.classList.add("da");
          n++;
          if (n < 8) return k.melde(`Passt! Weiter mit Platz ${n + 1}.`, "ja");
          q(".nz-stecker").classList.add("zu");
          fertig(r.satz || "Alle acht sitzen. Jetzt drückt die Zange den Stecker zusammen.");
        };
      };
      const tester = r => {
        const reihe = s =>
          `<ol data-s="${s}">${ADERN.map((_, j) => `<li><i></i><b>${j + 1}</b></li>`).join("")}</ol>`;
        q(".nz-adern").innerHTML =
          `<div class="nz-tester"><div><b>Anfang des Kabels</b>${reihe("v")}</div><button type="button" class="nz-los">Test starten</button><div><b>Ende des Kabels</b>${reihe("h")}</div></div><div class="nz-wahl" hidden>${r.wahl.map((w, j) => `<button type="button" data-w="${j}">${w.replace(/^\*/, "")}</button>`).join("")}</div>`;
        k.melde(
          "Der Tester schickt Strom durch eine Ader nach der anderen. Schau, welche Lämpchen leuchten.",
        );
        const an = (s, j) =>
          q(`[data-s="${s}"]`)
            .querySelectorAll("li")
            .forEach((l, x) => l.classList.toggle("an", x == j - 1));
        let lauf = 0;
        q(".nz-los").onclick = () => {
          const nr = ++lauf;
          const schritt = j => {
            if (nr != lauf) return;
            if (j > 8) {
              an("v", 0);
              an("h", 0);
              q(".nz-wahl").hidden = false;
              q(".nz-los").textContent = "Noch einmal testen";
              k.passt();
              return k.melde("Was stimmt mit diesem Kabel?");
            }
            an("v", j);
            an("h", r.kabel.indexOf(j) + 1);
            k.warte(750, () => schritt(j + 1));
          };
          schritt(1);
        };
        q(".nz-wahl").onclick = e => {
          const b = e.target.closest("button");
          if (!b || b.disabled) return;
          b.disabled = true;
          if (!r.wahl[b.dataset.w].startsWith("*")) {
            fehler++;
            b.classList.add("nein");
            return k.melde(
              "Das ist es nicht. Starte den Test noch einmal und vergleiche die Nummern.",
              "nein",
            );
          }
          b.classList.add("ja");
          el.querySelectorAll(".nz-wahl button").forEach(x => (x.disabled = true));
          lauf++;
          fertig(r.warum);
        };
      };
      const runde = () => (R[i].art == "tester" ? tester(R[i]) : stecken(R[i]));
      runde();
    },
  });
}

/* ---------- Der Engpass ---------- */
SPIELKASTEN("nz", "engpass", {
  titel: "Wo staut es sich?",
  tipps: () => [
    "Die Dicke der Rohre zeigt, wie viel in einer Sekunde durchpasst.",
    "Daten müssen durch alle Strecken hintereinander. Am Ende kommt nie mehr an, als durch die engste Stelle passt.",
    "Achte auf die Einheit: 1 Gbit/s sind 1000 Mbit/s.",
  ],
  bau(el, d, gut, k) {
    const R = d.runden;
    let i = 0,
      fehler = 0;
    el.innerHTML = `<div class="nz-eng"></div><div class="nz-wahl" hidden></div>${k.fuss(R.length, "")}`;
    const q = s => el.querySelector(s);
    const runde = () => {
      const r = R[i];
      const M = r.strecken.map(s => s[1]);
      const min = Math.min(...M),
        eng = M.indexOf(min);
      q(".nz-eng").innerHTML =
        `<div class="nz-rand"><b>${r.von}</b></div>${r.strecken.map(([n, m], j) => `<button type="button" class="nz-rohr" data-j="${j}"><span>${n}</span><i style="--dick:${Math.round(12 + Math.log10(m) * 15)}px;--zeit:${(3.4 - Math.log10(m) * 0.6).toFixed(2)}s"><em></em></i><b>${NETZSPIEL.tempo(m)}</b></button>`).join("")}<div class="nz-rand"><b>${r.nach}</b></div>`;
      q(".nz-wahl").hidden = true;
      k.melde(r.frage || "Tippe auf die Stelle, an der es sich staut.");
      q(".nz-eng").onclick = e => {
        const b = e.target.closest(".nz-rohr");
        if (!b) return;
        if (+b.dataset.j != eng) {
          fehler++;
          NETZSPIEL.wackel(b);
          return k.melde(
            `Hier passen ${NETZSPIEL.tempo(M[b.dataset.j])} durch. Es gibt eine engere Stelle.`,
            "nein",
          );
        }
        q(".nz-eng").onclick = null;
        b.classList.add("stau");
        const falsch = [Math.max(...M), M.reduce((a, c) => a + c, 0)];
        const W = k.misch([...new Set([min, ...falsch])]);
        q(".nz-wahl").innerHTML = W.map(
          w => `<button type="button" data-m="${w}">höchstens ${NETZSPIEL.tempo(w)}</button>`,
        ).join("");
        q(".nz-wahl").hidden = false;
        k.melde(`Richtig, das ist der Engpass. Wie viel kommt bei „${r.nach}“ an?`, "ja");
        k.passt();
        q(".nz-wahl").onclick = e => {
          const b = e.target.closest("button");
          if (!b || b.disabled) return;
          b.disabled = true;
          if (+b.dataset.m != min) {
            fehler++;
            b.classList.add("nein");
            return k.melde("So viel passt gar nicht durch die engste Stelle.", "nein");
          }
          b.classList.add("ja");
          q(".nz-wahl").onclick = null;
          k.stand(++i);
          if (i < R.length) {
            k.melde(r.satz, "ja");
            return k.weiter("Nächste Leitung", runde);
          }
          k.melde(`${r.satz} ${k.sterne(1 - fehler / (R.length * 2))}`, "ja");
          gut();
        };
      };
    };
    runde();
  },
});

/* ---------- Kurts Beißtest ---------- */
{
  // Plätze auf einer Fläche von 600 x 330. Namen ohne Gesicht sind Verteiler oder Anschlüsse am Buskabel. kurt: Da schwimmt er
  const PLAENE = {
    stern: {
      kurt: [385, 90],
      n: {
        Ada: [90, 62],
        Klaas: [300, 42],
        Pauline: [510, 62],
        Dennis: [140, 258],
        Nele: [460, 258],
        Sven: [300, 180],
      },
      k: ["Ada|Sven", "Klaas|Sven", "Pauline|Sven", "Dennis|Sven", "Nele|Sven"],
    },
    bus: {
      kurt: [320, 250],
      n: {
        Ada: [85, 62],
        Klaas: [215, 262],
        Pauline: [330, 62],
        Dennis: [430, 262],
        Nele: [530, 62],
        a: [85, 165],
        b: [215, 165],
        c: [330, 165],
        d: [430, 165],
        e: [530, 165],
      },
      k: ["Ada|a", "Klaas|b", "Pauline|c", "Dennis|d", "Nele|e", "a|b", "b|c", "c|d", "d|e"],
      bus: true,
    },
    ring: {
      kurt: [320, 150],
      n: { Ada: [300, 42], Klaas: [500, 120], Pauline: [420, 260], Dennis: [180, 260], Nele: [100, 120] },
      k: ["Ada|Klaas", "Klaas|Pauline", "Pauline|Dennis", "Dennis|Nele", "Nele|Ada"],
    },
    baum: {
      kurt: [320, 205],
      n: {
        Ada: [75, 262],
        Klaas: [215, 262],
        Pauline: [395, 262],
        Dennis: [535, 262],
        Nele: [500, 48],
        Sven: [145, 160],
        Svenja: [465, 160],
        Oben: [300, 50],
      },
      k: [
        "Ada|Sven",
        "Klaas|Sven",
        "Pauline|Svenja",
        "Dennis|Svenja",
        "Sven|Oben",
        "Svenja|Oben",
        "Nele|Oben",
      ],
    },
    vermascht: {
      kurt: [205, 95],
      n: { Ada: [110, 48], Klaas: [490, 48], Pauline: [535, 200], Dennis: [300, 262], Nele: [65, 200] },
      k: [
        "Ada|Klaas",
        "Ada|Pauline",
        "Ada|Dennis",
        "Ada|Nele",
        "Klaas|Pauline",
        "Klaas|Dennis",
        "Klaas|Nele",
        "Pauline|Dennis",
        "Pauline|Nele",
        "Dennis|Nele",
      ],
    },
  };
  const GESICHT = { Ada: "ada", Klaas: "klaas", Pauline: "pauline", Dennis: "dennis", Nele: "nele" };
  const verteiler = n => ["Sven", "Svenja", "Oben"].includes(n);
  SPIELKASTEN("nz", "beisstest", {
    titel: "Kurts Beißtest",
    tipps: () => [
      "Fahr mit dem Finger von Ada aus die Kabel entlang. Wohin kommst du noch, ohne über die Lücke zu springen?",
      "Ist ein Verteiler aus, kommt dort nichts mehr durch.",
      "Beim Bus teilen sich alle ein Kabel. Ist es irgendwo durchtrennt, geht auf dem ganzen Kabel nichts mehr.",
    ],
    bau(el, d, gut, k) {
      const R = d.runden;
      let i = 0,
        fehler = 0;
      el.innerHTML = `<div class="nz-beiss"><svg viewBox="0 0 600 330" role="group" aria-label="Plan des Netzes"></svg><img class="nz-kurt" src="bilder/figuren/kurt.svg" alt=""></div><div class="nz-knopfzeile"><button type="button" class="nz-pruef">Diese Tiere erreicht Ada noch</button></div>${k.fuss(R.length, "")}`;
      const q = s => el.querySelector(s);
      const runde = () => {
        const r = R[i],
          P = PLAENE[r.plan];
        const namen = Object.keys(GESICHT);
        const weg = new Set(r.biss || []);
        // Wen erreicht Ada?
        const da = new Set(["Ada"]),
          offen = ["Ada"];
        const busTot = P.bus && [...weg].some(x => !/^[A-Z]/.test(x));
        while (offen.length) {
          const x = offen.pop();
          for (const c of P.k) {
            if (weg.has(c)) continue;
            const [a, b] = c.split("|");
            const y = a == x ? b : b == x ? a : null;
            if (!y || da.has(y) || y == r.aus || x == r.aus) continue;
            if (busTot && (!GESICHT[y] || !GESICHT[x])) continue;
            da.add(y);
            offen.push(y);
          }
        }
        const soll = new Set(namen.filter(n => n != "Ada" && da.has(n)));
        const gewaehlt = new Set();
        const linie = c => {
          const [a, b] = c.split("|").map(n => P.n[n]);
          const art = P.bus && c == c.toLowerCase() ? " dick" : "";
          if (!weg.has(c))
            return `<path class="nz-rand2${art}" d="M${a}L${b}"/><path class="nz-ader${art}" d="M${a}L${b}"/>`;
          const m = t => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t];
          const [x, y] = m(0.5);
          return `<path class="nz-rand2${art}" d="M${a}L${m(0.4)}M${m(0.6)}L${b}"/><path class="nz-ader tot${art}" d="M${a}L${m(0.4)}M${m(0.6)}L${b}"/><path class="nz-funke" transform="translate(${x} ${y})" d="M-12-10l-7-9M0-14v-11M12-10l7-9M-12 10l-7 9M0 14v11M12 10l7 9"/>`;
        };
        q("svg").innerHTML =
          P.k.map(linie).join("") +
          Object.entries(P.n)
            .map(([n, [x, y]]) => {
              if (verteiler(n))
                return `<g class="nz-vert${r.aus == n ? " aus" : ""}" transform="translate(${x} ${y})"><rect x="-38" y="-17" width="76" height="34" rx="7"/>${[-24, -8, 8, 24].map(p => `<circle cx="${p}" r="4.500"/>`).join("")}${r.aus == n ? '<path d="M-30-26 30 26M30-26-30 26"/>' : ""}</g>`;
              if (!GESICHT[n]) return `<circle class="nz-punkt" cx="${x}" cy="${y}" r="7"/>`;
              const ich = n == "Ada";
              return `<g class="nz-tier${ich ? " ich" : ""}" data-n="${n}" transform="translate(${x} ${y})" ${ich ? "" : 'tabindex="0" role="checkbox" aria-checked="false"'} aria-label="${n}"><circle r="35"/><clipPath id="nzk-${n}"><circle r="33"/></clipPath><image href="${NETZSPIEL.kopf(GESICHT[n])}" x="-33" y="-33" width="66" height="66" clip-path="url(#nzk-${n})"/><text y="52">${n}</text></g>`;
            })
            .join("");
        const kurt = q(".nz-kurt");
        kurt.style.left = P.kurt[0] / 6 + "%";
        kurt.style.top = P.kurt[1] / 3.3 + "%";
        kurt.hidden = !r.biss;
        k.melde(r.t || "Kurt hat zugebissen. Tippe alle an, die Ada noch erreicht.");
        q(".nz-pruef").hidden = false;
        const tippe = e => {
          const g = e.target.closest(".nz-tier:not(.ich)");
          if (!g) return;
          const n = g.dataset.n;
          gewaehlt.has(n) ? gewaehlt.delete(n) : gewaehlt.add(n);
          g.classList.toggle("an", gewaehlt.has(n));
          g.classList.remove("falsch");
          g.setAttribute("aria-checked", gewaehlt.has(n));
          q(".nz-pruef").textContent = gewaehlt.size
            ? "Diese Tiere erreicht Ada noch"
            : "Ada erreicht niemanden mehr";
        };
        q(".nz-pruef").textContent = "Ada erreicht niemanden mehr";
        q("svg").onclick = tippe;
        q("svg").onkeydown = e => (e.key == "Enter" || e.key == " ") && (e.preventDefault(), tippe(e));
        q(".nz-pruef").onclick = () => {
          const falsch = namen.filter(n => n != "Ada" && gewaehlt.has(n) != soll.has(n));
          if (falsch.length) {
            fehler++;
            falsch.forEach(n => q(`[data-n="${n}"]`).classList.add("falsch"));
            return k.melde(
              falsch.length == 1
                ? `Schau dir ${falsch[0]} noch einmal an.`
                : `Bei ${falsch.slice(0, -1).join(", ")} und ${falsch.at(-1)} stimmt es noch nicht.`,
              "nein",
            );
          }
          q("svg").onclick = null;
          q(".nz-pruef").hidden = true;
          namen.forEach(n =>
            q(`[data-n="${n}"]`).classList.add(soll.has(n) || n == "Ada" ? "gut" : "allein"),
          );
          k.stand(++i);
          if (i < R.length) {
            k.melde(r.satz, "ja");
            return k.weiter("Nächster Biss", runde);
          }
          k.melde(`${r.satz} ${k.sterne(1 - fehler / R.length)}`, "ja");
          gut();
        };
      };
      runde();
    },
  });
}

/* ---------- Maskenball ---------- */
SPIELKASTEN("nz", "maskenball", {
  titel: "Maskenball im Riff",
  tipps: () => [
    "Wo in der Maske 255 steht, gehört die Zahl darüber zum Netz. Wo 0 steht, gehört sie zum Gerät.",
    "Zwei Geräte sind im selben Netz, wenn alle Zahlen über den 255 gleich sind. Die anderen dürfen verschieden sein.",
    "Vergleiche von links nach rechts und hör auf, sobald in der Maske eine 0 kommt.",
  ],
  bau(el, d, gut, k) {
    const R = d.runden;
    let i = 0,
      fehler = 0;
    const gesamt = R.reduce((n, r) => n + 1 + r.gaeste.length, 0);
    el.innerHTML = `<div class="nz-ball"></div>${k.fuss(R.length, "")}`;
    const q = s => el.querySelector(s);
    const runde = () => {
      const r = R[i];
      const ip = r.ip.split("."),
        M = r.maske.split(".");
      const zeile = (wer, a) =>
        `<img src="${NETZSPIEL.kopf(wer)}" alt=""><ol class="nz-ip">${a.map((z, j) => `<li class="${M[j] == "255" ? "nz-vorn" : "nz-hinten"}">${z}</li>`).join("")}</ol>`;
      q(".nz-ball").innerHTML =
        `<div class="nz-tanz"><img src="${NETZSPIEL.kopf(r.wer)}" alt=""><ol class="nz-ip nz-tipp">${ip.map((z, j) => `<li><button type="button" data-j="${j}" aria-pressed="false">${z}</button><small>${M[j]}</small></li>`).join("")}</ol><p>IP-Adresse<br>Netzmaske</p></div><div class="nz-knopfzeile"><button type="button" class="nz-pruef">Das gehört zum Netz</button></div><div class="nz-gaeste" hidden></div>`;
      k.melde("Tippe die Zahlen an, die zum <b>Netz</b> gehören.");
      q(".nz-ip.nz-tipp").onclick = e => {
        const b = e.target.closest("button");
        if (b) b.setAttribute("aria-pressed", b.getAttribute("aria-pressed") != "true");
      };
      q(".nz-pruef").onclick = () => {
        const W = [...el.querySelectorAll(".nz-ip.nz-tipp button")];
        if (!W.every((b, j) => (b.getAttribute("aria-pressed") == "true") == (M[j] == "255"))) {
          fehler++;
          NETZSPIEL.wackel(q(".nz-ip.nz-tipp"));
          return k.melde("Schau auf die Maske darunter: 255 heißt Netz, 0 heißt Gerät.", "nein");
        }
        q(".nz-ip.nz-tipp").onclick = null;
        W.forEach((b, j) => {
          b.disabled = true;
          b.parentElement.classList.add(M[j] == "255" ? "nz-vorn" : "nz-hinten");
        });
        q(".nz-pruef").parentElement.hidden = true;
        q(".nz-gaeste").hidden = false;
        let offen = r.gaeste.length;
        q(".nz-gaeste").innerHTML = r.gaeste
          .map(
            ([wer, a], j) =>
              `<div data-g="${j}">${zeile(wer, a.split("."))}<span><button type="button" data-w="1">tanzt mit</button><button type="button" data-w="0">anderer Saal</button></span></div>`,
          )
          .join("");
        k.melde(`Wer ist im selben Netz wie ${r.name || "das Gerät oben"} und darf mittanzen?`, "ja");
        k.passt();
        q(".nz-gaeste").onclick = e => {
          const b = e.target.closest("button");
          if (!b || b.disabled) return;
          const g = b.closest("[data-g]"),
            a = r.gaeste[g.dataset.g][1];
          const ja = NETZSPIEL.gleich(r.ip, a, r.maske);
          if ((b.dataset.w == "1") != ja) {
            fehler++;
            b.disabled = true;
            const j = a.split(".").findIndex((z, x) => M[x] == "255" && z != ip[x]);
            return k.melde(
              ja
                ? "Doch: Im Netzteil ist alles gleich. Hinten dürfen die Zahlen verschieden sein."
                : `Vergleiche die ${["erste", "zweite", "dritte", "vierte"][j]} Zahl. Sie gehört zum Netz und ist verschieden.`,
              "nein",
            );
          }
          g.className = ja ? "mit" : "fremd";
          g.querySelector("span").innerHTML = `<b>${ja ? "tanzt mit" : "anderer Saal"}</b>`;
          if (--offen) return k.melde("Stimmt!", "ja");
          k.stand(++i);
          if (i < R.length) {
            k.melde(r.satz, "ja");
            return k.weiter("Nächster Tanz", runde);
          }
          k.melde(`${r.satz} ${k.sterne(1 - fehler / gesamt)}`, "ja");
          gut();
        };
      };
    };
    runde();
  },
});
