/* Spiele für Modul 2.8.2 (Filmpalast). Aussehen: css/palast.css, Klassen fw-. Reihenfolge wie in den Stunden.

   pal-schau      ein bis vier Filme nebeneinander, auch in Zeitlupe (Werkzeug)
   pal-bildrate   Regler für die Bilder in der Sekunde: erst ausprobieren, dann für Hek Tick den Projektor einstellen
   pal-salat      Bildersalat: Einzelbilder in die richtige Reihenfolge bringen, auch für den Laufzyklus
   pal-abstand    Bälle so weit auseinanderziehen, dass die Bewegung stimmt
   pal-schleife   Anfang und Ende einer Schleife so wählen, dass nichts ruckelt
   pal-presse     GIF-Presse: Breite, Farben und Bilder gegen die Dateigröße. Die GIFs werden wirklich gerechnet
   pal-set        Pannen am Set finden
   pal-ideen      Ideenautomat mit drei Walzen, das Ergebnis geht in die Trickmappe
   Ab Stunde 6 geht es in werkzeuge-2-8-2-teil-2.js weiter.

   Die bewegten Bilder sind Werke für das Keyframe-Studio (js/trick/tween.js). Sie stehen in inhalte/informatik/werke-2-8-2.js,
   in den daten steht nur ihr Name: werk: "pendel". */
const PALASTSPIELE = (() => {
  const SPIEL = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 4L20 12L7 20Z"/></svg>';
  const HALT = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 4H10V20H6ZM14 4H18V20H14Z"/></svg>';
  const fertige = {};
  const werk = W => (typeof W == "string" ? (fertige[W] ||= TWEEN.werk(WERKE282[W])) : W);

  /* Das Zeichenprogramm wird erst geladen, wenn man es braucht. schrift: auch die Buchstaben, sie sind der größte Teil */
  const kern = (el, f, schrift) => {
    el.innerHTML = '<p class="fw-warten">Der Projektor läuft an …</p>';
    const los = () =>
      TRICKSTAND.kern()
        .then(() => schrift && TRICKSTAND.hole(["trick/buchstaben"]))
        .then(() => el.isConnected && f())
        .catch(e => {
          console.error(e);
          el.innerHTML = '<p class="fw-warten">Das hat nicht geklappt. Prüfe die Internetverbindung. <button type="button">Noch einmal versuchen</button></p>'; // prettier-ignore
          el.querySelector("button").onclick = los;
        });
    los();
  };
  // f(Sekunden seit dem letzten Bild), solange man auf der Seite ist
  const laufe = (el, f) => {
    let war = 0;
    const bild = t => {
      if (!el.isConnected) return;
      if (el.closest("[hidden]") || document.hidden) {
        war = 0;
        return setTimeout(() => requestAnimationFrame(bild), 250);
      }
      const d = war ? Math.min(0.1, (t - war) / 1000) : 0;
      war = t;
      if (f(d) !== false) requestAnimationFrame(bild);
    };
    requestAnimationFrame(bild);
  };

  /* ---------- Eine kleine Leinwand mit Pausenknopf ---------- */
  const kino = (o = {}) =>
    `<div class="fw-kino ${o.klasse || ""}"><canvas width="${o.b || 640}" height="${o.h || 360}" role="img" aria-label="${o.alt || "Film"}"></canvas><button type="button" class="fw-halt" aria-label="Anhalten">${HALT}</button></div>`;
  /* W: Werk oder Name. o: { takt: Bilder in der Sekunde, 0 heißt fließend, tempo, male(g, t, P) statt des Werks, dauer,
     nach(t) nach jedem neuen Bild } */
  function projektor(box, W, o = {}) {
    const c = box.querySelector("canvas");
    const g = c.getContext("2d");
    const P = { W: werk(W), t: 0, an: !matchMedia("(prefers-reduced-motion: reduce)").matches, takt: 0, tempo: 1, runden: 0, ...o }; // prettier-ignore
    let war = null;
    P.dauer = () => o.dauer?.() ?? P.W.dauer;
    P.zeige = (t = P.t) => {
      const u = P.takt ? Math.floor(t * P.takt + 1e-6) / P.takt : t;
      if (u === war) return;
      war = u;
      if (o.male) o.male(g, u, P);
      else TWEEN.male(g, P.W, u, { b: c.width, h: c.height });
      o.nach?.(u);
    };
    P.neu = () => ((war = null), P.zeige());
    const k = box.querySelector(".fw-halt");
    P.stelle = an => {
      P.an = an;
      k.innerHTML = an ? HALT : SPIEL;
      k.setAttribute("aria-label", an ? "Anhalten" : "Abspielen");
      box.classList.toggle("steht", !an);
    };
    k.onclick = () => P.stelle(!P.an);
    P.stelle(P.an);
    P.zeige();
    laufe(box, d => {
      if (!P.an) return;
      P.t += d * P.tempo;
      while (P.t >= P.dauer()) {
        P.t -= P.dauer();
        P.runden++;
        if (o.ende?.() === false) return P.stelle(false);
      }
      P.zeige();
    });
    return P;
  }
  // Ein einzelnes Bild aus einem Werk, zum Beispiel für einen Filmstreifen. aus: [x, y, Breite, Höhe] zeigt nur diesen Ausschnitt
  let voll = null;
  const bild = (c, W, t, aus) => {
    if (!aus) return TWEEN.male(c.getContext("2d"), werk(W), t, { b: c.width, h: c.height });
    voll ||= TRICK.leinwand(960, 540);
    TWEEN.male(voll.getContext("2d"), werk(W), t, { b: 960, h: 540 });
    c.getContext("2d").drawImage(voll, ...aus, 0, 0, c.width, c.height);
  };
  const wackel = el => {
    if (!el) return;
    el.classList.remove("fw-wackel");
    void el.offsetWidth; // sonst läuft die Bewegung kein zweites Mal
    el.classList.add("fw-wackel");
  };
  const zahl = (x, n = 1) => x.toLocaleString("de-DE", { maximumFractionDigits: n });
  // Ein Spiel, das erst das Zeichenprogramm braucht
  const spiel = (name, o) =>
    SPIELKASTEN("f28", name, {
      ...o,
      bau: (el, d, gut, k) => kern(el, () => o.bau(el, d, gut, k), d.schrift),
    });

  /* ---------- Filme nebeneinander ansehen ----------
     daten: { filme: [{ werk, n: Name, text, takt }], schrift: true, wenn in einem Werk Text vorkommt } */
  spiel("pal-schau", {
    titel: "Filmschau",
    bau(el, d, gut, k) {
      el.innerHTML = `<div class="fw-schau" style="--n:${d.filme.length}">${d.filme.map(f => `<figure>${kino({ b: 480, h: 270, alt: f.n })}<figcaption><b>${f.n}</b>${f.text ? ` ${f.text}` : ""}</figcaption></figure>`).join("")}</div><p class="fw-tempo"><button type="button" aria-pressed="false">Zeitlupe</button></p>`;
      const P = [...el.querySelectorAll(".fw-kino")].map((x, i) => projektor(x, d.filme[i].werk, { takt: d.filme[i].takt || 0 })); // prettier-ignore
      el.querySelector(".fw-tempo button").onclick = e => {
        const langsam = P[0].tempo == 1;
        P.forEach(p => (p.tempo = langsam ? 0.25 : 1));
        e.target.setAttribute("aria-pressed", langsam);
      };
      gut();
    },
  });

  /* ---------- Stunde 1: Bildrate ----------
     daten: { werk, auftraege: [[Text, kleinste Zahl, größte Zahl, Satz danach], …] } */
  spiel("pal-bildrate", {
    titel: "Der Projektor",
    tipps: d => [
      "Im ersten Teil gibt es kein Falsch. Schieb den Regler langsam nach rechts und drück, sobald es für dich fließt.",
      "fps heißt frames per second, Bilder in der Sekunde. Kino, Fernsehen und Spiele haben jeweils ihren eigenen Wert.",
      el => `Dieser Auftrag braucht ${d.auftraege[el.dataset.n || 0][1]} Bilder in der Sekunde.`,
    ],
    bau(el, d, gut, k) {
      const A = d.auftraege;
      let n = -1; // −1: noch beim Ausprobieren
      el.innerHTML = `<div class="fw-rate">${kino({ alt: "Testfilm" })}<div class="fw-pult"><p class="fw-auftrag"></p><div class="fw-stell"><label><span class="fw-fps"><b>2</b> Bilder in der Sekunde</span><input type="range" min="1" max="60" value="2" aria-label="Bilder in der Sekunde"></label><button type="button" class="fw-los">Jetzt fließt es!</button></div></div></div>${k.fuss(A.length + 1)}`;
      const q = s => el.querySelector(s);
      const P = projektor(q(".fw-kino"), d.werk, { takt: 2 });
      const r = q("input");
      r.oninput = () => {
        P.takt = +r.value;
        q(".fw-fps b").textContent = r.value;
      };
      const frage = () => {
        q(".fw-auftrag").innerHTML =
          n < 0
            ? "Schieb den Regler langsam nach rechts. Ab wann siehst du <b>keine einzelnen Bilder</b> mehr, sondern eine Bewegung?"
            : `<small>Auftrag ${n + 1} von ${A.length}</small>${A[n][0]}`;
        q(".fw-los").textContent = n < 0 ? "Jetzt fließt es!" : "Einstellen";
        el.dataset.n = Math.max(0, n);
      };
      q(".fw-los").onclick = () => {
        const x = +r.value;
        if (n < 0) {
          if (x < 5) return k.melde("Das ruckelt doch noch. Schieb den Regler weiter nach rechts.", "nein");
          n = 0;
          k.stand(1);
          k.melde(`Bei dir sind es <b>${x} Bilder</b> in der Sekunde. Bei vielen kippt es irgendwo zwischen 10 und 20. Jetzt kommt Hek Tick mit seinen Aufträgen.`, "ja"); // prettier-ignore
          return frage();
        }
        const [, a, b, satz] = A[n];
        if (x < a || x > b) {
          wackel(q(".fw-pult"));
          return k.melde(x < a ? "Hek Tick schüttelt den Kopf. Das sind zu wenige Bilder." : "So viele Bilder braucht es dafür nicht.", "nein"); // prettier-ignore
        }
        n++;
        k.stand(n + 1);
        k.melde(satz, "ja");
        if (n == A.length) {
          q(".fw-los").disabled = r.disabled = true;
          return gut();
        }
        frage();
      };
      frage();
      el.loese = () => {
        r.value = 14;
        r.oninput();
        if (n < 0) q(".fw-los").click();
        while (n < A.length) {
          r.value = A[n][1];
          r.oninput();
          q(".fw-los").click();
        }
      };
    },
  });

  /* ---------- Stunde 1 und 12: Bildersalat ----------
     daten: { runden: [{ werk, zeiten: [0, 0.2, …], fest: 1 (so viele Bilder liegen schon), aus: [x, y, b, h] (Ausschnitt für die
     kleinen Bilder), text, gut }] } */
  spiel("pal-salat", {
    titel: "Bildersalat",
    tipps: () => [
      "Such zuerst das erste und das letzte Bild. Die anderen liegen irgendwo dazwischen.",
      "Zwei Bilder gehören nebeneinander, wenn sie sich nur ganz wenig unterscheiden.",
      "Liegt ein Bild falsch, tippe es im Filmstreifen an. Dann kommt es zurück.",
    ],
    bau(el, d, gut, k) {
      let r = 0;
      let lage = []; // im Streifen: Nummern der Bilder
      let fertig = false;
      el.innerHTML = `<p class="fw-auftrag"></p><div class="fw-salat"><div class="fw-haufen"></div>${kino({ b: 480, h: 270, klasse: "klein", alt: "So läuft dein Film" })}</div><div class="fw-streifen"></div>${k.fuss(d.runden.length)}`;
      const q = s => el.querySelector(s);
      const R = () => d.runden[r];
      const P = projektor(q(".fw-kino"), d.runden[0].werk, {
        takt: 6,
        dauer: () => Math.max(1, lage.length) / 6,
        male(g, t) {
          const i = lage[Math.min(lage.length - 1, Math.round(t * 6))];
          if (i == null) {
            g.fillStyle = "#fff";
            g.fillRect(0, 0, 999, 999);
          } else TWEEN.male(g, werk(R().werk), R().zeiten[i], { b: g.canvas.width, h: g.canvas.height });
        },
      });
      const karte = (i, art) => `<button type="button" data-${art}="${i}"${fertig || (art == "raus" && lage.indexOf(i) < (R().fest || 0)) ? " disabled" : ""}><canvas width="240" height="${Math.round(240 * hoch())}"></canvas></button>`; // prettier-ignore
      const hoch = () => (([, , b, h]) => h / b)(R().aus || [0, 0, 16, 9]);
      let haufen = [];
      const zeig = () => {
        el.style.setProperty("--v", 1 / hoch());
        q(".fw-haufen").innerHTML = haufen.map(i => (lage.includes(i) ? '<i class="fw-loch"></i>' : karte(i, "rein"))).join(""); // prettier-ignore
        q(".fw-streifen").innerHTML = R().zeiten.map((_, j) => (lage[j] == null ? `<i class="fw-loch">${j + 1}</i>` : karte(lage[j], "raus"))).join(""); // prettier-ignore
        el.querySelectorAll("[data-rein], [data-raus]").forEach(b => {
          const i = +(b.dataset.rein ?? b.dataset.raus);
          b.setAttribute("aria-label", b.dataset.rein ? "Bild in den Filmstreifen legen" : `Bild ${lage.indexOf(i) + 1} zurücklegen`); // prettier-ignore
          bild(b.firstChild, R().werk, R().zeiten[i], R().aus);
        });
        P.neu();
      };
      const neu = () => {
        fertig = false;
        const n = R().zeiten.length;
        q(".fw-haufen").style.setProperty("--n", Math.ceil(n / 2));
        lage = Array.from({ length: R().fest || 0 }, (_, i) => i);
        do haufen = k.misch([...Array(n).keys()]);
        while (haufen.every((x, i) => x == i));
        q(".fw-auftrag").innerHTML = R().text;
        k.melde("Tippe die Bilder der Reihe nach an.");
        zeig();
      };
      const pruef = () => {
        const n = R().zeiten.length;
        if (lage.length < n) return;
        const falsch = lage.filter((x, i) => x != i);
        if (falsch.length) {
          // Nur bis zum ersten Fehler bleibt alles liegen
          const ab = lage.findIndex((x, i) => x != i);
          k.melde(`Schau dir den Film an: Ab <b>Bild ${ab + 1}</b> stimmt etwas nicht. Tippe falsche Bilder im Streifen an.`, "nein"); // prettier-ignore
          return wackel(q(".fw-streifen"));
        }
        fertig = true;
        zeig();
        k.stand(++r);
        if (r == d.runden.length) {
          r--;
          k.melde(R().gut, "ja");
          return gut();
        }
        k.melde(d.runden[r - 1].gut, "ja");
        r--;
        k.weiter("Nächster Film", () => {
          r++;
          neu();
        });
      };
      el.addEventListener("click", e => {
        const b = e.target.closest("[data-rein], [data-raus]");
        if (!b || fertig) return;
        if (b.dataset.rein) lage.push(+b.dataset.rein);
        else {
          // Alle dahinter rücken nach
          lage = lage.filter(i => i != +b.dataset.raus);
          k.melde("Tippe die Bilder der Reihe nach an.");
        }
        zeig();
        pruef();
      });
      neu();
      el.loese = () => {
        for (let s = 0; s < d.runden.length; s++) {
          lage = R().zeiten.map((_, i) => i);
          zeig();
          pruef();
          q(".sp-fuss .weiter")?.click();
        }
      };
    },
  });

  /* ---------- Stunde 2: Abstände ----------
     daten: { runden: [{ art: "gleich" | "schneller" | "langsamer", bild: "kiste" | "nuss" | "ball", text, gut, tipp }] } */
  const SACHE = {
    kiste: ["#c98f55", "M-26 -26H26V26H-26ZM-26 -26L26 26M26 -26L-26 26"],
    nuss: ["#8a5a33", "M0 -28C20 -28 26 -10 26 2C26 20 14 28 0 28C-14 28 -26 20 -26 2C-26 -10 -20 -28 0 -28ZM-8 -14V-10M8 -14V-10M0 -4V1"], // prettier-ignore
    ball: ["#e2432f", "M-27 0A27 27 0 1 1 27 0A27 27 0 1 1 -27 0ZM-20 -18Q0 0 -20 18M20 -18Q0 0 20 18"],
  };
  spiel("pal-abstand", {
    titel: "Abstände",
    tipps: d => [
      "Zwischen zwei Bildern vergeht immer gleich viel Zeit. Ein großer Abstand heißt: In dieser Zeit kommt es weit, es ist also schnell.",
      el => d.runden[el.dataset.r || 0].tipp,
      "Schau auf die Zahlen zwischen den Bildern. Sie sollen gleich bleiben, wachsen oder kleiner werden.",
    ],
    bau(el, d, gut, k) {
      const [A, E, N] = [50, 750, 5]; // Anfang, Ende, Zahl der Bilder zum Ziehen
      let r = 0;
      let X = [];
      let fertig = false;
      el.innerHTML = `<p class="fw-auftrag"></p><div class="fw-abstand"><svg viewBox="0 0 800 190" role="group" aria-label="Die Bilder auf einer Linie"><path class="linie" d="M${A} 128H${E}"/><g class="masse"></g><g class="sachen"></g></svg>${kino({ b: 800, h: 190, klasse: "flach", alt: "So bewegt es sich" })}</div>${k.fuss(d.runden.length)}`;
      const q = s => el.querySelector(s);
      const svg = q("svg");
      const alle = () => [A, ...X, E];
      const abst = () => alle().slice(1).map((x, i) => x - alle()[i]); // prettier-ignore
      const P = projektor(q(".fw-kino"), {}, {
        takt: 7,
        dauer: () => (N + 2 + 3) / 7,
        male(g, t) {
          const [f, p] = SACHE[d.runden[r].bild];
          g.setTransform(1, 0, 0, 1, 0, 0);
          g.fillStyle = "#fdf6ec";
          g.fillRect(0, 0, 800, 190);
          g.fillStyle = "#c98f55";
          g.fillRect(0, 156, 800, 34);
          const x = alle()[Math.min(N + 1, Math.round(t * 7))];
          g.setTransform(1.5, 0, 0, 1.5, x, 114);
          TWEEN.spur(g, TWEEN.lies(p));
          g.lineJoin = g.lineCap = "round";
          g.fillStyle = f;
          g.strokeStyle = "#11181b";
          g.lineWidth = 4;
          g.fill();
          g.stroke();
        },
      }); // prettier-ignore
      const zeig = () => {
        const [f, p] = SACHE[d.runden[r].bild];
        q(".sachen").innerHTML = alle().map((x, i) => `<g transform="translate(${x} 92)"${i && i <= N ? ` data-i="${i - 1}" tabindex="${fertig ? -1 : 0}" role="slider" aria-label="Bild ${i + 1}" aria-valuemin="${A}" aria-valuemax="${E}" aria-valuenow="${x}"` : ' class="fest"'}><path d="${p}" fill="${f}"/><text y="58">${i + 1}</text></g>`).join(""); // prettier-ignore
        q(".masse").innerHTML = abst().map((a, i) => `<text x="${alle()[i] + a / 2}" y="40">${Math.round(a / 7)}</text><path d="M${alle()[i] + 3} 52H${alle()[i + 1] - 3}"/>`).join(""); // prettier-ignore
      };
      const stimmt = () => {
        const D = abst();
        const [min, max] = [Math.min(...D), Math.max(...D)];
        const art = d.runden[r].art;
        if (art == "gleich") return max / min < 1.22;
        const L = art == "schneller" ? D : [...D].reverse();
        return L.every((x, i) => !i || x > L[i - 1] * 1.04) && L[L.length - 1] > L[0] * 2;
      };
      const pruef = () => {
        if (fertig) return;
        if (!stimmt()) return k.melde("Zieh die Bilder und sieh unten zu, wie es sich bewegt.");
        fertig = true;
        zeig();
        k.stand(r + 1);
        k.melde(d.runden[r].gut, "ja");
        if (r + 1 == d.runden.length) return gut();
        k.weiter("Nächste Bewegung", () => {
          r++;
          neu();
        });
      };
      const neu = () => {
        fertig = false;
        el.dataset.r = r;
        // Anfang: durcheinander, aber der Reihe nach
        X = [150, 190, 420, 560, 600].map(x => x + Math.round(Math.random() * 20 - 10));
        q(".fw-auftrag").innerHTML = d.runden[r].text;
        k.melde("Zieh die Bilder und sieh unten zu, wie es sich bewegt.");
        zeig();
        P.neu();
      };
      // Ein Bild schiebt die anderen vor sich her, damit man sich nie festfährt
      const setz = (i, x) => {
        const L = 14;
        X[i] = Math.round(Math.max(A + L * (i + 1), Math.min(E - L * (N - i), x)));
        X = X.map((v, j) => (j < i ? Math.min(v, X[i] - L * (i - j)) : Math.max(v, X[i] + L * (j - i))));
        zeig();
      };
      let zug = null;
      svg.onpointerdown = e => {
        const g = e.target.closest("[data-i]");
        if (!g || fertig) return;
        e.preventDefault();
        zug = +g.dataset.i;
        svg.setPointerCapture?.(e.pointerId);
      };
      svg.onpointermove = e => {
        if (zug == null) return;
        const b = svg.getBoundingClientRect();
        setz(zug, ((e.clientX - b.left) / b.width) * 800);
      };
      svg.onpointerup = svg.onpointercancel = () => {
        if (zug == null) return;
        zug = null;
        pruef();
      };
      svg.onkeydown = e => {
        const i = e.target.dataset?.i;
        const s = { ArrowLeft: -7, ArrowRight: 7 }[e.key];
        if (i == null || !s || fertig) return;
        e.preventDefault();
        e.stopPropagation(); // sonst blättert die Seite um
        setz(+i, X[i] + s);
        svg.querySelector(`[data-i="${i}"]`).focus();
        pruef();
      };
      neu();
      el.loese = () => {
        for (let s = 0; s < d.runden.length; s++) {
          const g = { gleich: [1, 1, 1, 1, 1, 1], schneller: [1, 2, 3, 4, 5, 6], langsamer: [6, 5, 4, 3, 2, 1] }[d.runden[r].art]; // prettier-ignore
          const S = g.reduce((a, b) => a + b);
          let x = A;
          X = g.slice(0, N).map(y => Math.round((x += (y / S) * (E - A))));
          pruef();
          q(".sp-fuss .weiter")?.click();
        }
      };
    },
  });

  /* ---------- Stunde 3: Schleife ----------
     daten: { runden: [{ werk, bilder: 24, mind: 8 (so lang muss die Schleife sein), text, gut }] } Zwölf Bilder in der Sekunde */
  spiel("pal-schleife", {
    titel: "Die perfekte Schleife",
    tipps: () => [
      "Nach dem letzten Bild kommt sofort wieder das erste. Das erste muss also genau so aussehen, als käme es als Nächstes.",
      "Lass den Anfang stehen und verschieb nur das Ende. Achte auf die Anzeige „Sprung“: Je kürzer der rote Balken, desto besser.",
      "Such im Filmstreifen ein Bild, das fast genauso aussieht wie dein erstes. Das Bild <b>davor</b> ist ein gutes Ende.",
    ],
    bau(el, d, gut, k) {
      let r = 0;
      let [a, b] = [2, 9];
      let fertig = false;
      let mass = [];
      const T = 12;
      const R = () => d.runden[r];
      el.innerHTML = `<p class="fw-auftrag"></p><div class="fw-schleife">${kino({ alt: "Deine Schleife" })}<div class="fw-pult"><label><span>Anfang: <b class="an"></b></span><input type="range" data-e="a" min="1" step="1"></label><label><span>Ende: <b class="en"></b></span><input type="range" data-e="b" min="1" step="1"></label><div class="fw-sprung"><span>Sprung</span><i></i></div><button type="button" class="fw-los">So passt es!</button></div></div><div class="fw-naht" aria-label="Der Übergang vom Ende zum Anfang">${["", "Ende", "Anfang", ""].map((t, i) => `<figure class="${t ? "hier" : ""}"><canvas width="240" height="135"></canvas><figcaption><b>${t}</b> <span></span></figcaption></figure>${i == 1 ? '<i aria-hidden="true"></i>' : ""}`).join("")}</div><div class="fw-band"></div>${k.fuss(d.runden.length)}`;
      const q = s => el.querySelector(s);
      const P = projektor(q(".fw-kino"), R().werk, {
        takt: T,
        dauer: () => (b - a + 1) / T,
        male: (g, t) => TWEEN.male(g, werk(R().werk), (a + Math.round(t * T)) / T, { b: g.canvas.width, h: g.canvas.height }), // prettier-ignore
      });
      // Wie verschieden sind zwei Bilder? Verglichen werden kleine Graubilder
      const messe = () => {
        const c = TRICK.leinwand(64, 36);
        const g = c.getContext("2d", { willReadFrequently: true });
        mass = Array.from({ length: R().bilder + 2 }, (_, i) => {
          TWEEN.male(g, werk(R().werk), i / T, { b: 64, h: 36 });
          const D = g.getImageData(0, 0, 64, 36).data;
          return Float32Array.from({ length: 2304 }, (_, j) => D[j * 4] * 0.3 + D[j * 4 + 1] * 0.59 + D[j * 4 + 2] * 0.11); // prettier-ignore
        });
      };
      const fern = (i, j) => mass[i].reduce((s, x, n) => s + Math.abs(x - mass[j][n]), 0) / 2304;
      // Nach dem letzten Bild käme eigentlich b + 1, gezeigt wird wieder a. Auch das Bild danach muss passen: Sonst wäre eine
      // Schleife erlaubt, in der das Pendel mitten in der Bewegung umdreht
      const sprung = (x = a, y = b) => Math.max(fern(x, y + 1), fern(x + 1, y + 2));
      const zeig = () => {
        q(".an").textContent = `Bild ${a + 1}`;
        q(".en").textContent = `Bild ${b + 1}`;
        q('[data-e="a"]').value = a + 1;
        q('[data-e="b"]').value = b + 1;
        const s = Math.min(1, sprung() / 9);
        q(".fw-sprung i").style.setProperty("--w", Math.round(s * 100) + "%");
        q(".fw-sprung").classList.toggle("gut", s < 0.12);
        [...q(".fw-band").children].forEach((c, i) => (c.className = i >= a && i <= b ? "an" : ""));
        // Die vier Bilder rund um die Klebestelle
        el.querySelectorAll(".fw-naht figure").forEach((f, j) => {
          const i = [b - 1, b, a, a + 1][j];
          bild(f.firstChild, R().werk, i / T);
          f.querySelector("span").textContent = `Bild ${i + 1}`;
        });
      };
      const neu = () => {
        fertig = false;
        const n = R().bilder;
        [a, b] = [1, Math.min(n - 1, 1 + (R().mind || 8))];
        el.querySelectorAll("[data-e]").forEach(x => ((x.max = n), (x.disabled = false)));
        q(".fw-auftrag").innerHTML = R().text;
        q(".fw-los").hidden = false;
        q(".fw-band").innerHTML = "<canvas width=96 height=54></canvas>".repeat(n);
        [...q(".fw-band").children].forEach((c, i) => bild(c, R().werk, i / T));
        messe();
        k.melde("Verschieb Anfang und Ende, bis die Bewegung ohne Ruck weiterläuft.");
        zeig();
        P.t = 0;
        P.neu();
      };
      el.addEventListener("input", e => {
        const w = e.target.dataset.e;
        if (!w || fertig) return;
        const x = +e.target.value - 1;
        if (w == "a") a = Math.min(x, R().bilder - 2);
        else b = Math.max(1, x);
        if (a >= b) w == "a" ? (b = a + 1) : (a = b - 1);
        P.t = 0;
        zeig();
      });
      q(".fw-los").onclick = () => {
        if (b - a + 1 < (R().mind || 8))
          return k.melde(`Das sind nur ${b - a + 1} Bilder. So kurz sieht es nicht nach Bewegung aus, nimm mindestens ${R().mind || 8}.`, "nein"); // prettier-ignore
        if (sprung() / 9 >= 0.12)
          return k.melde("Siehst du den Ruck, wenn es von vorn losgeht? Die Anzeige „Sprung“ muss ganz kurz sein.", "nein"); // prettier-ignore
        fertig = true;
        q(".fw-los").hidden = true;
        el.querySelectorAll("[data-e]").forEach(x => (x.disabled = true));
        k.stand(r + 1);
        k.melde(R().gut, "ja");
        if (r + 1 == d.runden.length) return gut();
        k.weiter("Nächste Schleife", () => {
          r++;
          neu();
        });
      };
      neu();
      // Die beste Lage, für die Lösung und für die Tests
      el.lage = () => {
        let [bestes, lage] = [1e9];
        for (let x = 0; x < R().bilder - 2; x++)
          for (let y = x + (R().mind || 8) - 1; y < R().bilder; y++) {
            const f = sprung(x, y) + (y - x) / 1e4 + x / 1e5; // bei Gleichstand früh und kurz
            if (f < bestes) [bestes, lage] = [f, [x, y]];
          }
        return lage;
      };
      el.loese = () => {
        for (let s = 0; s < d.runden.length; s++) {
          [a, b] = el.lage();
          zeig();
          q(".fw-los").click();
          q(".sp-fuss .weiter")?.click();
        }
      };
      el.sprung = sprung;
    },
  });

  /* ---------- Stunde 3: GIF-Presse ----------
     daten: { werk, auftraege: [{ wer, text, kb (höchstens), breite, farben, fps (mindestens), gut }] } */
  spiel("pal-presse", {
    titel: "Die GIF-Presse",
    tipps: () => [
      "Drei Dinge machen ein GIF groß: viele Pixel, viele Farben, viele Bilder. Ändere immer nur eines und lies die Größe ab.",
      "Die Breite wirkt am stärksten. Halb so breit heißt auch halb so hoch, also nur ein Viertel der Pixel.",
      "Stell zuerst die Werte ein, die der Auftrag mindestens verlangt. Dann spar bei dem, was übrig ist.",
    ],
    bau(el, d, gut, k) {
      const [BR, FA, BI] = [
        [160, 240, 320, 480, 640],
        [2, 4, 8, 16, 32, 64, 128, 256],
        [4, 5, 10, 20, 25],
      ];
      const W = werk(d.werk);
      let n = 0;
      let stand = { b: 480, f: 128, t: 20 };
      let lauf = 0;
      let kb = 0;
      const wahl = (e, L, was) => `<div class="fw-wahl" role="group" aria-label="${was}" style="--n:${L.length > 5 ? 4 : L.length}"><span>${was}</span>${L.map(x => `<button type="button" data-${e}="${x}">${x}</button>`).join("")}</div>`; // prettier-ignore
      el.innerHTML = `<p class="fw-auftrag"></p><div class="fw-presse"><div><div class="fw-gif"><img alt="Dein GIF"><p class="fw-rechnet" hidden>presst …</p></div><div class="fw-waage"><i></i><b></b></div></div><div class="fw-pult">${wahl("b", BR, "Breite in Pixeln")}${wahl("f", FA, "Farben")}${wahl("t", BI, "Bilder je Sekunde")}<button type="button" class="fw-los">Abgeben</button></div></div>${k.fuss(d.auftraege.length)}`;
      const q = s => el.querySelector(s);
      const A = () => d.auftraege[n];
      const grenze = () => A().kb;
      const male = () => {
        el.querySelectorAll(".fw-wahl button").forEach(x => {
          const [e] = Object.keys(x.dataset);
          x.setAttribute("aria-pressed", +x.dataset[e] == stand[e]);
        });
        q(".fw-auftrag").innerHTML = `<small>${A().wer}</small>${A().text}`;
        const g = Math.min(1.25, kb / grenze());
        q(".fw-waage").classList.toggle("viel", kb > grenze());
        q(".fw-waage i").style.setProperty("--w", g * 80 + "%");
        q(".fw-waage b").textContent = kb ? `${zahl(kb, 0)} kB von ${grenze()} kB` : "";
      };
      async function presse() {
        const nr = ++lauf;
        const { b, f, t } = stand;
        q(".fw-rechnet").hidden = false;
        q(".fw-los").disabled = true;
        const h = Math.round((b * 9) / 16);
        const Z = Math.round(W.dauer * t);
        const r = await TRICK.gifAus({
          b, h, farben: f, streuen: false,
          zeiten: Array.from({ length: Z }, (_, i) => ({ t: i / t, cs: Math.round(100 / t) })),
          male: (g, s) => TWEEN.male(g, W, s, { b, h }),
        }); // prettier-ignore
        if (nr != lauf || !el.isConnected) return; // inzwischen schon wieder verstellt
        const alt = q(".fw-gif img").src;
        q(".fw-gif img").src = URL.createObjectURL(r.blob);
        if (alt.startsWith("blob:")) URL.revokeObjectURL(alt);
        kb = r.blob.size / 1000;
        q(".fw-rechnet").hidden = true;
        q(".fw-los").disabled = false;
        male();
        el.dispatchEvent(new Event("gepresst"));
      }
      el.addEventListener("click", e => {
        const x = e.target.closest(".fw-wahl button");
        if (!x) return;
        const [w] = Object.keys(x.dataset);
        stand = { ...stand, [w]: +x.dataset[w] };
        male();
        presse();
      });
      q(".fw-los").onclick = () => {
        const a = A();
        const was =
          kb > a.kb ? `${zahl(kb, 0)} kB sind zu viel.`
          : stand.b < (a.breite || 0) ? "Das ist zu klein, man erkennt nichts."
          : stand.f < (a.farben || 0) ? "So wenige Farben? Das sieht gestreift aus."
          : stand.t < (a.fps || 0) ? "Das ruckelt zu sehr."
          : ""; // prettier-ignore
        if (was) {
          wackel(q(".fw-pult"));
          return k.melde(was, "nein");
        }
        k.stand(n + 1);
        k.melde(a.gut, "ja");
        if (n + 1 == d.auftraege.length) {
          el.querySelectorAll(".fw-pult button").forEach(x => (x.disabled = true));
          return gut();
        }
        n++;
        male();
      };
      male();
      // Erst rechnen, wenn man die Seite sieht
      const los = () => {
        if (!el.isConnected) return removeEventListener("folie", los);
        if (el.closest("[hidden]")) return;
        removeEventListener("folie", los);
        presse();
      };
      addEventListener("folie", los);
      setTimeout(los);
      el.loese = async () => {
        for (; n < d.auftraege.length;) {
          stand = A().loesung;
          await presse();
          const war = n;
          q(".fw-los").click();
          if (n == war) return;
        }
      };
      el.kb = () => kb;
    },
  });

  /* ---------- Stunde 4: Pannen am Set ----------
     daten: { bild, alt, stellen: [[x, y, Halbmesser, Titel, Erklärung], …] } Das Bild ist 800 × 450 groß */
  SPIELKASTEN("f28", "pal-set", {
    titel: "Pannen am Set",
    tipps: d => [
      "Geh der Reihe nach vor: Kamera, Licht, Hintergrund, Hände. Zu jedem gehört mindestens eine Panne.",
      el => {
        const i = d.stellen.findIndex((_, j) => !(el.dataset.da || "").split(" ").includes(String(j)));
        return i < 0 ? "Du hast schon alle." : `Noch nicht gefunden: ${d.stellen[i][3]}.`;
      },
    ],
    bau(el, d, gut, k) {
      const S = d.stellen;
      const da = new Set();
      el.innerHTML = `<div class="fw-set"><div class="fw-bild"><img src="${d.bild}" alt="${d.alt}">${S.map(([x, y, r], i) => `<button type="button" data-i="${i}" style="--x:${x / 8}%;--y:${y / 4.5}%;--r:${r / 4}%;z-index:${Math.round(200 - r)}" aria-label="Stelle ${i + 1}"></button>`).join("")}</div><ol class="fw-funde">${S.map(() => "<li>…</li>").join("")}</ol></div>${k.fuss(S.length, "Tippe im Bild auf alles, was den Film verdirbt.")}`;
      el.querySelector(".fw-bild").onclick = e => {
        const b = e.target.closest("[data-i]");
        if (!b) return da.size < S.length && k.melde("Dort ist alles in Ordnung.", "nein");
        const i = +b.dataset.i;
        if (da.has(i)) return;
        da.add(i);
        el.dataset.da = [...da].join(" ");
        b.classList.add("da");
        b.textContent = da.size;
        el.querySelectorAll(".fw-funde li")[da.size - 1].textContent = S[i][3];
        k.stand(da.size);
        k.melde(`${S[i][3]}! ${S[i][4]}${da.size == S.length ? " <b>Das waren alle Pannen.</b>" : ""}`, "ja");
        if (da.size == S.length) gut();
      };
      el.loese = () => el.querySelectorAll(".fw-bild [data-i]").forEach(b => b.click());
    },
  });

  /* ---------- Stunde 5: Ideenautomat ----------
     daten: { walzen: [[…], […], […]], namen: ["Wer?", "Will was?", "Aber …"] } */
  SPIELKASTEN("f28", "pal-ideen", {
    titel: "Der Ideenautomat",
    tipps: () => [
      "Gefällt euch eine Walze? Drückt dort auf „Halten“. Dann drehen sich nur die anderen.",
      "Je weniger die Teile zusammenpassen, desto lustiger wird der Film. Fragt euch: Wie könnte das trotzdem gehen?",
    ],
    bau(el, d, gut, k) {
      let fest = [false, false, false];
      let da = d.walzen.map(() => 0);
      let dreht = false;
      let n = 0;
      el.innerHTML = `<div class="fw-automat">${d.walzen.map((_, i) => `<section><h4>${d.namen[i]}</h4><p class="fw-walze" aria-live="polite">?</p><button type="button" data-halte="${i}" aria-pressed="false" disabled>Halten</button></section>`).join("")}</div><p class="ziele fw-hebel"><button type="button" class="fw-los" data-tat="drehen">Hebel ziehen</button><button type="button" class="hell" data-tat="nimm" disabled>In die Trickmappe</button><button type="button" class="hell" data-tat="eigene">Wir haben schon eine Idee</button></p>${k.fuss(0, "Zieht den Hebel. So oft ihr wollt.")}`;
      const q = s => el.querySelector(s);
      const W = [...el.querySelectorAll(".fw-walze")];
      const zeig = () => {
        W.forEach((w, i) => (w.textContent = n ? d.walzen[i][da[i]] : "?"));
        el.querySelectorAll("[data-halte]").forEach((b, i) => {
          b.disabled = !n || dreht;
          b.setAttribute("aria-pressed", fest[i]);
          b.textContent = fest[i] ? "Gehalten" : "Halten";
        });
        q("[data-tat=nimm]").disabled = !n || dreht;
      };
      const dreh = () => {
        if (dreht) return;
        if (fest.every(Boolean))
          return k.melde("Alle drei Walzen sind festgehalten. Lasst eine los.", "nein");
        dreht = true;
        n++;
        const ziel = d.walzen.map((w, i) => (fest[i] ? da[i] : (da[i] + 1 + Math.floor(Math.random() * (w.length - 1))) % w.length)); // prettier-ignore
        const schritt = j => {
          da = ziel.map((z, i) =>
            fest[i] || j >= 6 + i * 4 ? z : Math.floor(Math.random() * d.walzen[i].length),
          );
          W.forEach((w, i) => w.classList.toggle("dreht", !fest[i] && j < 6 + i * 4));
          zeig();
          if (j < 14) return k.warte(85, () => schritt(j + 1));
          dreht = false;
          zeig();
          k.melde("Was für ein Film wird das? Nehmen, halten oder noch einmal ziehen.");
        };
        schritt(k.ruhig() ? 14 : 0);
      };
      const nimm = () => {
        const los = () =>
          TRICKSTAND.mappe()
            .then(() => {
              TRICKMAPPE.aendere(m => Object.assign(m, { wer: W[0].textContent, will: W[1].textContent, aber: W[2].textContent })); // prettier-ignore
              k.melde("Steht in eurer Trickmappe. Auf der nächsten Seite macht ihr daraus eine richtige Geschichte.", "ja"); // prettier-ignore
              gut();
            })
            .catch(() => k.melde("Die Trickmappe lässt sich gerade nicht laden. Prüft die Internetverbindung.", "nein")); // prettier-ignore
        if (typeof TRICKMAPPE != "undefined" && (TRICKMAPPE.d.wer || TRICKMAPPE.d.will))
          MAPPE.frage("In eurer Trickmappe steht schon eine Idee. Überschreiben?", [["Behalten", () => {}, true], ["Überschreiben", los]]); // prettier-ignore
        else los();
      };
      el.addEventListener("click", e => {
        const h = e.target.closest("[data-halte]");
        if (h) {
          fest[h.dataset.halte] = !fest[h.dataset.halte];
          zeig();
        }
        const t = e.target.closest("[data-tat]")?.dataset.tat;
        if (t == "drehen") dreh();
        if (t == "nimm") nimm();
        if (t == "eigene") {
          k.melde("Umso besser! Schreibt sie auf der nächsten Seite in die Trickmappe.", "ja");
          gut();
        }
      });
      zeig();
      el.loese = () => q("[data-tat=eigene]").click();
    },
  });

  return { kern, kino, projektor, laufe, bild, werk, wackel, zahl, spiel };
})();
