/* Spiele zu Modul 2.8.4 Webdesign: „Justina will zum Mond“. Bausteine: spielkasten.js, Aussehen: css/justina-spiele.css

   Spiele mit eigenen Aufgaben, die daten stehen in inhalte/informatik/modul-2-8-4.js:
     justina-lupe        Code untersuchen: gelbe Teile anklicken, danach die gesuchten Teile finden
                         { wer, datei, code: "«start|<p>»«inhalt|Hallo»«ende|</p>»", seite: HTML für die Vorschau,
                           stil: CSS für die Vorschau, tab: Text im Tab, tabteil: ["titel"], fragen: [[Frage, "start"], …],
                           teile: { start: [Name, Erklärung], … }, ende: Schlusssatz }
                         Teile der Vorschau mit data-k="inhalt" leuchten mit, der Tab bei allem aus tabteil. Im stil gibt
                         es dazu .b[data-an="inhalt"].
     justina-paare       Was gehört zusammen? { wer, sagt, paare: [[links, rechts, Erklärung], …] }
     justina-sort        Eine Karte nach der anderen einordnen
                         { wer, frage, gruppen: [[Name, Bild oder "", Zusatz], …], karten: [[Text, Nummer, Warum], …] }
     justina-duell       Zwei CSS-Regeln, ein Element: Welche setzt sich durch?
                         { runden: [[HTML, Regel oben, Regel unten, 0 oder 1, Warum], …] }
                         Eine Regel ist [Selektor, Attribut, Wert].

   Spiele mit festen Aufgaben:
     justina-schichten   Text, HTML und CSS einer Seite einzeln einschalten. { art: "stile" } zeigt vier Stilvorlagen
     justina-suche       Textwüste gegen Struktur, mit Stoppuhr
     justina-kontrast    Farben mit genug Kontrast finden
     justina-wege        relative Pfade zusammensetzen
     justina-farben      Farbcodes mischen
     justina-radar       Selektoren schreiben
     justina-box         das Box-Modell zum Anfassen
     justina-parken      Flexbox: Raketen auf die Landeplätze stellen
     justina-fenster     starre und flexible Seite vergleichen */
(() => {
  const F = "bilder/figuren/";
  const M = "bilder/maeuse/";
  const J = (name, o) => SPIELKASTEN("jw", name, o);
  const esc = t => t.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
  const komma = (x, n = 1) => x.toFixed(n).replace(".", ",");

  // Eine Maus und ihre Sprechblase. sag() ändert den Text darin
  const ruf = (wer, t = "") =>
    `<div class="jw-ruf"><img src="${F}${wer}.svg" alt=""><div class="jw-blase" role="status">${t}</div></div>`;
  const sag = (el, t, wer) => {
    el.querySelector(".jw-blase").innerHTML = t;
    if (wer) el.querySelector(".jw-ruf img").src = `${F}${wer}.svg`;
  };
  const wackel = e => {
    e.classList.remove("wackel");
    void e.offsetWidth;
    e.classList.add("wackel");
  };
  // Kleiner Browser. Der Inhalt liegt in einem Schattenbaum, damit die Stile der Lernwebseite nicht hineinreichen
  const browser = (tab, klasse = "") =>
    `<div class="jw-browser ${klasse}"><div class="jw-leiste"><span data-k="tab">${tab}</span></div><div class="jw-seite"></div></div>`;
  const GRUND =
    ':host{display:block;overflow:auto}*{box-sizing:border-box}body,.b{margin:0;padding:12px 16px;min-height:100%;background:#fff;color:#000;font:17px/1.45 "Times New Roman",Times,serif}h1{margin:0 0 8px;font-size:30px;line-height:1.2}h2{margin:10px 0 4px;font-size:22px}p{margin:0 0 8px}ul,ol{margin:0 0 8px;padding-left:28px}img{max-width:100%}a{color:#0000ee}table{border-collapse:collapse}td,th{padding:3px 12px 3px 0;text-align:left}.an{outline:4px solid #ffc400;outline-offset:3px;border-radius:3px;background:#fff3b8}@container (max-width:700px){.b{padding:8px 10px;font-size:16px}h1{font-size:25px}h2{font-size:19px}ul,ol{padding-left:22px}}';
  const male = (host, html, stil = "") => {
    const w = host.shadowRoot || host.attachShadow({ mode: "open" });
    w.innerHTML = `<style>${GRUND}${stil}</style><div class="b">${html}</div>`;
    w.addEventListener("click", e => e.preventDefault());
    return w;
  };
  const gefunden = (k, treffer, n) =>
    `${k.sterne(treffer / n)} ${treffer} von ${n} gleich beim ersten Versuch.`;

  /* ---------- Code-Lupe ---------- */
  J("justina-lupe", {
    titel: "Code-Lupe",
    bau(el, d, gut, k) {
      const N = Object.keys(d.teile).length;
      const da = new Set();
      let f = -1;
      let treffer = 0;
      let erst = true;
      const stuecke = d.code.split(/«([\w-]+)\|([^»]*)»/);
      let code = "";
      for (let i = 0; i < stuecke.length; i += 3) {
        code += esc(stuecke[i]);
        if (i + 1 < stuecke.length)
          code += `<button type="button" class="jw-teil" data-k="${stuecke[i + 1]}">${esc(stuecke[i + 2])}</button>`;
      }
      el.innerHTML = `${ruf(d.wer || "justina-zeigt", "<b>Klick die gelben Teile an.</b> Ich sage dir zu jedem, was er bedeutet.")}<div class="jw-lupe${d.seite === undefined ? " allein" : ""}"><div class="jw-datei"><b>${d.datei || "index.html"}</b><pre${d.code.split("\n").length > 9 ? ' class="lang"' : ""}>${code}</pre></div>${d.seite === undefined ? "" : browser(d.tab || "Meine Seite")}</div>${k.fuss(d.fragen.length, `0 von ${N} angeklickt`)}`;
      const seite = el.querySelector(".jw-seite");
      const S = seite && male(seite, d.seite, d.stil);
      const T = [...el.querySelectorAll(".jw-teil")];
      const zeig = x => {
        T.forEach(b => b.classList.toggle("an", b.dataset.k == x));
        if (S) S.querySelector(".b").dataset.an = x;
        S?.querySelectorAll("[data-k]").forEach(e =>
          e.classList.toggle("an", e.dataset.k.split(" ").includes(x)),
        );
        el.querySelector(".jw-leiste [data-k]")?.classList.toggle(
          "an",
          x == "tab" || !!d.tabteil?.includes(x),
        );
      };
      const frage = () => {
        f++;
        erst = true;
        zeig("");
        T.forEach(b => b.classList.remove("ja", "nein", "da"));
        k.stand(f);
        if (f == d.fragen.length) {
          sag(el, `<b>Alles gefunden!</b> ${d.ende || "Jetzt kannst du diesen Code lesen."}`);
          k.melde(gefunden(k, treffer, f), "ja");
          return gut();
        }
        sag(el, `<b>${d.fragen[f][0]}</b> Klick im Code darauf.`);
        k.melde("");
      };
      T.forEach(
        b =>
          (b.onclick = () => {
            const x = b.dataset.k;
            const [name, was] = d.teile[x];
            if (f < 0 || f == d.fragen.length) {
              zeig(x);
              sag(el, `<b>${name}:</b> ${was}`);
              if (f > 0) return;
              da.add(x);
              T.forEach(t => t.classList.toggle("da", da.has(t.dataset.k)));
              if (da.size == N) {
                k.melde("Alle Teile angeschaut.", "ja");
                if (!el.querySelector(".weiter")) k.weiter("Jetzt suchst du", frage);
              } else k.melde(`${da.size} von ${N} angeklickt`);
              return;
            }
            if (el.querySelector(".weiter")) return;
            if (x == d.fragen[f][1]) {
              if (erst) treffer++;
              T.forEach(t => t.dataset.k == x && t.classList.add("ja"));
              zeig(x);
              k.stand(f + 1);
              k.melde(`Genau! ${name}.`, "ja");
              k.weiter(f + 1 < d.fragen.length ? "Weiter" : "Fertig", frage);
            } else {
              erst = false;
              b.classList.add("nein");
              wackel(b);
              k.melde(`Das ist etwas anderes: ${name}. Such weiter.`, "nein");
            }
          }),
      );
    },
  });

  /* ---------- Paare verbinden: Ein Mäuseschwanz hält zusammen, was zusammengehört ---------- */
  J("justina-paare", {
    titel: "Was gehört zusammen?",
    bau(el, d, gut, k) {
      const P = d.paare;
      const R = k.misch(P.map((_, i) => i));
      const fest = new Set();
      let wahl = [null, null];
      let fehler = 0;
      const karte = (i, s) =>
        `<button type="button" data-s="${s}" data-i="${i}" aria-pressed="false">${P[i][s]}</button>`;
      el.innerHTML = `${ruf(d.wer || "justina", `<b>${d.sagt || "Was gehört zusammen?"}</b> Klick links eine Karte an, dann rechts die passende.`)}<div class="jw-paare"><svg aria-hidden="true"></svg><div>${P.map((_, i) => karte(i, 0)).join("")}</div><div>${R.map(i => karte(i, 1)).join("")}</div></div>${k.fuss(P.length)}`;
      const B = s => [...el.querySelectorAll(`[data-s="${s}"]`)];
      const von = (s, i) => B(s).find(b => b.dataset.i == i);
      const linien = () => {
        const svg = el.querySelector("svg");
        if (!svg) return;
        const h = svg.parentNode;
        svg.setAttribute("viewBox", `0 0 ${h.clientWidth} ${h.clientHeight}`);
        svg.innerHTML = [...fest]
          .map(i => {
            const [a, b] = [von(0, i), von(1, i)];
            const [x, y, X, Y] = [
              a.offsetLeft + a.offsetWidth - 3,
              a.offsetTop + a.offsetHeight / 2,
              b.offsetLeft + 3,
              b.offsetTop + b.offsetHeight / 2,
            ];
            const w = (X - x) * 0.55;
            const p = `M${x} ${y}C${x + w} ${y} ${X - w} ${Y} ${X} ${Y}`;
            return `<path d="${p}" stroke="#11181b" stroke-width="10"/><path d="${p}" stroke="#ffa3b1" stroke-width="5"/>`;
          })
          .join("");
      };
      new ResizeObserver(linien).observe(el.querySelector(".jw-paare"));
      const zeig = () =>
        [0, 1].forEach(s => B(s).forEach(b => b.setAttribute("aria-pressed", wahl[s] == b.dataset.i)));
      [0, 1].forEach(s =>
        B(s).forEach(
          b =>
            (b.onclick = () => {
              const i = b.dataset.i;
              wahl[s] = wahl[s] == i ? null : i;
              zeig();
              if (wahl[0] == null || wahl[1] == null) {
                k.melde(
                  wahl[1 - s] == null && wahl[s] != null
                    ? `Und was passt auf der ${s ? "linken" : "rechten"} Seite dazu?`
                    : "",
                );
                return;
              }
              const [l, r] = wahl;
              wahl = [null, null];
              zeig();
              if (l == r) {
                fest.add(l);
                [von(0, l), von(1, l)].forEach(x => {
                  x.disabled = true;
                  x.classList.add("ja");
                });
                linien();
                k.stand(fest.size);
                k.melde(`Passt! ${P[l][2] || ""}`, "ja");
                if (fest.size == P.length) {
                  sag(el, `<b>Alles verbunden!</b> ${d.ende || "Da reißt kein Schwanz mehr."}`);
                  k.warte(P[l][2] ? 2200 : 700, () =>
                    k.melde(
                      `${k.sterne(1 - fehler / P.length)} ${fehler ? `Mit ${fehler} ${fehler == 1 ? "Fehlversuch" : "Fehlversuchen"}.` : "Ohne einen einzigen Fehlversuch!"}`,
                      "ja",
                    ),
                  );
                  gut();
                }
              } else {
                fehler++;
                wackel(von(1, r));
                wackel(von(0, l));
                k.melde("Das passt nicht zusammen. Versuch eine andere Karte.", "nein");
              }
            }),
        ),
      );
    },
  });

  /* ---------- Sortieren ---------- */
  J("justina-sort", {
    titel: "Wohin gehört das?",
    bau(el, d, gut, k) {
      const K = d.fest ? d.karten : k.misch(d.karten);
      let n = 0;
      let treffer = 0;
      let erst = true;
      el.innerHTML = `${ruf(d.wer || "justina")}<div class="jw-gruppen${d.gruppen.length > 3 ? " viele" : ""}" style="--n:${d.gruppen.length}">${d.gruppen
        .map(
          ([t, bild, zusatz], i) =>
            `<div class="jw-gruppe"><button type="button" data-i="${i}">${bild ? (bild.startsWith("<") ? bild : `<img src="${bild}" alt="">`) : ""}<span><b>${t}</b>${zusatz ? `<small>${zusatz}</small>` : ""}</span></button><ul></ul></div>`,
        )
        .join("")}</div>${k.fuss(K.length)}`;
      const G = [...el.querySelectorAll(".jw-gruppe button")];
      const zeig = () => {
        erst = true;
        G.forEach(b => {
          b.disabled = n == K.length;
          b.classList.remove("ja", "nein");
        });
        if (n == K.length) {
          sag(el, `<b>Alles sortiert!</b> ${d.ende || ""}`);
          k.melde(gefunden(k, treffer, n), "ja");
          return gut();
        }
        sag(el, `<small>${d.frage || "Wohin gehört das?"}</small><b class="jw-karte">${K[n][0]}</b>`);
        k.melde("");
      };
      G.forEach(
        (b, i) =>
          (b.onclick = () => {
            if (el.querySelector(".weiter")) return;
            const [t, soll, warum] = K[n];
            if (i != soll) {
              erst = false;
              b.disabled = true;
              b.classList.add("nein");
              wackel(b);
              k.melde(d.nein || "Das passt nicht. Überleg noch einmal.", "nein");
              return;
            }
            if (erst) treffer++;
            b.classList.add("ja");
            b.nextElementSibling.insertAdjacentHTML("beforeend", `<li>${t}</li>`);
            n++;
            k.stand(n);
            k.melde(`Richtig! ${warum || ""}`, "ja");
            k.weiter(n < K.length ? "Nächste Karte" : "Fertig", zeig);
          }),
      );
      zeig();
    },
  });

  /* ---------- Regel-Duell ---------- */
  J("justina-duell", {
    titel: "Regel-Duell",
    bau(el, d, gut, k) {
      let n = 0;
      let treffer = 0;
      const regel = ([s, a, w], i) =>
        `<button type="button" data-i="${i}"><small>${i ? "weiter unten" : "weiter oben"}</small><code><b>${s}</b> {\n  ${a}: <i style="--f:${w}">${w}</i>;\n}</code></button>`;
      const zeig = () => {
        if (n == d.runden.length) {
          sag(el, `<b>Alle Duelle entschieden!</b> ${d.ende || ""}`);
          k.melde(gefunden(k, treffer, n), "ja");
          return gut();
        }
        const [html, a, b, soll, warum] = d.runden[n];
        el.querySelector(".jw-html").textContent = html;
        el.querySelector(".jw-regeln").innerHTML = regel(a, 0) + regel(b, 1);
        const S = male(el.querySelector(".jw-seite"), html, d.stil || "");
        sag(
          el,
          `<b>Zwei Regeln, ein Text. Welche setzt sich durch?</b> Klick sie an.`,
          d.wer || "klecks-denkt",
        );
        k.melde(`Duell ${n + 1} von ${d.runden.length}`);
        const R = [...el.querySelectorAll(".jw-regeln button")];
        R.forEach(
          (x, i) =>
            (x.onclick = () => {
              const ok = i == soll;
              if (ok) treffer++;
              R.forEach((y, j) => {
                y.disabled = true;
                y.classList.add(j == soll ? "sieger" : "raus");
              });
              const [, at, w] = d.runden[n][1 + soll];
              S.querySelectorAll(".b *").forEach(e => e.children.length || e.style.setProperty(at, w));
              S.querySelector(".b *")?.style.setProperty(at, w);
              n++;
              k.stand(n);
              sag(el, `<b>${ok ? "Richtig!" : "Leider nein."}</b> ${warum}`, ok ? "klecks" : "klecks-denkt");
              k.melde("");
              k.weiter(n < d.runden.length ? "Nächstes Duell" : "Fertig", zeig);
            }),
        );
      };
      el.innerHTML = `${ruf(d.wer || "klecks-denkt")}<div class="jw-duell"><div class="jw-datei"><b>style.css</b><div class="jw-regeln"></div></div><div class="jw-ziel"><div class="jw-datei"><b>index.html</b><pre class="jw-html"></pre></div>${browser("Mission Käsemond")}</div></div>${k.fuss(d.runden.length)}`;
      zeig();
    },
  });

  /* ---------- Schichten einer Webseite und vier Stilvorlagen ---------- */
  const MISSION = `<header><img src="${M}zeichen.svg" alt="" width="54"><h1>Mission Käsemond</h1><nav><a href="#">Start</a> <a href="#">Crew</a> <a href="#">Spenden</a></nav></header><main><section><h2>Wir fliegen zum Mond</h2><p>Der Mond ist aus Käse. Das beweisen wir, und zwar vor Ort.</p><ul><li>Start: sobald der Tank voll ist</li><li>Startplatz: Schulhof</li></ul></section><figure><img src="${M}crew.svg" alt="" width="240"><figcaption>Unsere Crew</figcaption></figure></main>`;
  const RASTER =
    ".b{padding:0}header{display:flex;align-items:center;gap:14px;padding:10px 20px}h1{margin:0;font-size:28px}nav{display:flex;gap:18px;margin-left:auto}main{display:grid;grid-template-columns:1.2fr 1fr;gap:20px;padding:16px 20px;align-items:center}h2{margin:0 0 6px;font-size:21px}figure{margin:0;text-align:center}figure img{width:100%}";
  const STILE = {
    Kino:
      RASTER +
      ".b{background:#121a3a;color:#fff;font:17px/1.45 Poppins,Verdana,sans-serif}header{background:#ffe14d;color:#121a3a}h2{color:#ffe14d}nav a{color:#121a3a;font-weight:bold;text-decoration:none}figure{padding:8px 14px;border-radius:16px;background:#26336b}",
    Zeitung:
      ".b{background:#fdfaf1;color:#222;font:17px/1.5 Georgia,serif}header{border-top:3px double #222;border-bottom:3px double #222;text-align:center}header img{display:none}h1{font-size:34px;margin:6px 0 0}nav a{color:#222}main{columns:2;column-gap:28px;padding-top:12px}h2{margin:0 0 4px;font-size:20px}figure{margin:0;break-inside:avoid}figure img{width:100%;filter:grayscale(1)}figcaption{font-style:italic}",
    Comic:
      RASTER +
      ".b{background:#8ed6f8;color:#111;font:bold 17px/1.45 'Comic Sans MS','Comic Relief',cursive}header{background:#ff8fb0;border-bottom:4px solid #111}nav a{color:#111}section,figure{background:#fff;border:4px solid #111;border-radius:18px;padding:12px}h2{color:#d9412e}",
  };
  J("justina-schichten", {
    titel: "Schichten einer Webseite",
    bau(el, d, gut, k) {
      const text = MISSION.replace(/<[^>]*>/g, " ").replace(/ +/g, " ");
      const T =
        d.art == "stile"
          ? [
              [
                "Ohne CSS",
                MISSION,
                "",
                "klecks-denkt",
                "Schwarz auf Weiß, alles untereinander. So sieht reines HTML aus. Eine graue Maus!",
              ],
              [
                "Kino",
                MISSION,
                STILE.Kino,
                "klecks",
                "Dunkler Hintergrund, leuchtendes Gelb. Am HTML hat sich kein Zeichen geändert.",
              ],
              [
                "Zeitung",
                MISSION,
                STILE.Zeitung,
                "klecks",
                "Zwei Spalten, feine Linien, ein graues Bild. Das HTML ist immer noch dasselbe.",
              ],
              [
                "Comic",
                MISSION,
                STILE.Comic,
                "klecks",
                "Dicke Rahmen, bunte Flächen, runde Ecken. Und das alles nur mit einer anderen CSS-Datei!",
              ],
            ]
          : [
              [
                "Nur Text",
                text,
                "",
                "flitz-ruft",
                "Alles steht hintereinander. Der Browser weiß nicht, was eine Überschrift ist und was ein Link.",
              ],
              [
                "mit HTML",
                MISSION,
                "",
                "justina-zeigt",
                "<b>HTML</b> sagt, was jeder Teil ist: Überschrift, Link, Absatz, Liste, Bild. Schön ist es noch nicht.",
              ],
              [
                "mit HTML und CSS",
                MISSION,
                STILE.Kino,
                "klecks",
                "<b>CSS</b> legt fest, wie alles aussieht und wo es steht. Der Inhalt ist derselbe geblieben.",
              ],
            ];
      const da = new Set();
      el.innerHTML = `${ruf(d.art == "stile" ? "klecks" : "justina", d.art == "stile" ? "<b>Ein Inhalt, vier Anstriche.</b> Klick alle vier Knöpfe an." : "<b>So soll unsere Webseite einmal aussehen.</b> Klick die Knöpfe von links nach rechts an. Was kommt jedes Mal dazu?")}<div class="jw-knoepfe" role="group" aria-label="Ansicht">${T.map(([n]) => `<button type="button" aria-pressed="false">${n}</button>`).join("")}</div>${browser("Mission Käsemond", "hoch")}${k.fuss(T.length)}`;
      const B = [...el.querySelectorAll(".jw-knoepfe button")];
      B.forEach(
        (b, i) =>
          (b.onclick = () => {
            B.forEach((x, j) => x.setAttribute("aria-pressed", i == j));
            male(el.querySelector(".jw-seite"), T[i][1], T[i][2]);
            sag(el, T[i][4], T[i][3]);
            b.classList.add("da");
            da.add(i);
            k.stand(da.size);
            if (da.size == T.length) {
              k.melde(
                d.art == "stile"
                  ? "Welcher Anstrich passt am besten zu einer Mondmission? Begründe es."
                  : "HTML ist der Inhalt, CSS das Aussehen.",
                "ja",
              );
              gut();
            }
          }),
      );
      male(el.querySelector(".jw-seite"), '<p style="color:#5a666c">Hier erscheint gleich die Seite.</p>');
    },
  });

  /* ---------- Flitz sucht eine Angabe ---------- */
  J("justina-suche", {
    titel: "Such die Angabe",
    bau(el, d, gut, k) {
      const z = t => `<button type="button" class="jw-stelle">${t}</button>`;
      const W = `<p>Das Freibad am Mühlbach ist vom ${z("10. Mai")} bis zum ${z("15. September")} geöffnet. Von Montag bis Freitag kannst du ab ${z("9:00 Uhr")} schwimmen, am Wochenende schon ab ${z("8:00 Uhr")}. Eine Tageskarte kostet ${z("4,50 Euro")}, ermäßigt ${z("2,80 Euro")}, und die Familienkarte gibt es für ${z("11,00 Euro")}. Der Sprungturm ist von ${z("14:00 bis 17:00 Uhr")} offen, die große Rutsche von ${z("10:00 bis 19:00 Uhr")}. Schwimmkurse beginnen immer um ${z("16:15 Uhr")}, der Kiosk schließt um ${z("18:30 Uhr")}, und das Bad macht um ${z("20:00 Uhr")} zu. Ein Schließfach kostet ${z("1,00 Euro")} Pfand, eine Sonnenliege ${z("3,50 Euro")} am Tag.</p>`;
      const H = `<div><h3>Öffnungszeiten</h3><ul><li><b>Montag bis Freitag:</b> ${z("9:00 bis 20:00 Uhr")}</li><li><b>Wochenende:</b> ${z("8:00 bis 20:00 Uhr")}</li><li><b>Kiosk:</b> bis ${z("18:30 Uhr")}</li></ul></div><div><h3>Preise</h3><ul><li><b>Tageskarte:</b> ${z("4,50 Euro")}</li><li><b>Ermäßigt:</b> ${z("2,80 Euro")}</li><li><b>Familienkarte:</b> ${z("11,00 Euro")}</li></ul></div><div><h3>Attraktionen</h3><ul><li><b>Sprungturm:</b> ${z("14:00 bis 17:00 Uhr")}</li><li><b>Große Rutsche:</b> ${z("10:00 bis 19:00 Uhr")}</li><li><b>Schwimmkurse:</b> ab ${z("16:15 Uhr")}</li></ul></div>`;
      const R = [
        [
          "Wann schließt der Kiosk?",
          W,
          "18:30 Uhr",
          "wueste",
          "<b>Ich habe keine Zeit!</b> Gleich kommt eine Frage zu einem Freibad. Klick im Text auf die Antwort, so schnell du kannst.",
        ],
        [
          "Was kostet die Familienkarte?",
          H,
          "11,00 Euro",
          "ordnung",
          "<b>Puh. Das war eine Textwüste.</b> Jetzt noch einmal, diesmal mit Überschriften und Listen.",
        ],
      ];
      const zeit = [];
      let n = 0;
      let uhr;
      el.innerHTML = `${ruf("flitz")}<div class="jw-suche"></div>${k.fuss(2)}`;
      const Q = el.querySelector(".jw-suche");
      const vor = () => {
        sag(el, R[n][4], n ? "flitz-ruft" : "flitz");
        Q.innerHTML = '<button type="button" class="jw-start">Start</button>';
        Q.firstChild.onclick = los;
        k.melde("");
      };
      const los = () => {
        const [frage, text, soll, art] = R[n];
        const t0 = performance.now();
        const jetzt = () => (performance.now() - t0) / 1000;
        sag(el, `<b class="jw-karte">${frage}</b><output class="jw-uhr">0,0 s</output>`, "flitz");
        Q.innerHTML = `<div class="jw-text ${art}">${text}</div>`;
        clearInterval(uhr);
        uhr = setInterval(() => {
          const u = el.querySelector(".jw-uhr");
          if (!u || !el.isConnected) return clearInterval(uhr);
          u.textContent = komma(jetzt()) + " s";
        }, 100);
        Q.querySelectorAll(".jw-stelle").forEach(
          b =>
            (b.onclick = () => {
              if (b.textContent != soll) {
                b.classList.add("nein");
                return k.melde("Das ist es nicht. Such weiter.", "nein");
              }
              clearInterval(uhr);
              zeit[n] = jetzt();
              b.classList.add("ja");
              n++;
              k.stand(n);
              k.melde(`Gefunden, nach ${komma(zeit[n - 1])} Sekunden!`, "ja");
              k.weiter("Weiter", n < 2 ? vor : ende);
            }),
        );
        k.passt();
      };
      const ende = () => {
        const [a, b] = zeit;
        const m = Math.max(a, b);
        const balken = (t, x) =>
          `<p><b>${t}</b><i style="width:${Math.max(6, (x / m) * 100)}%"></i><span>${komma(x)} s</span></p>`;
        Q.innerHTML = `<div class="jw-balken">${balken("Textwüste", a)}${balken("Mit Struktur", b)}</div>`;
        sag(
          el,
          b < a * 0.85
            ? `<b>Mit Überschriften und Listen warst du ${komma(a / b)}-mal so schnell!</b> Genau das lernst du heute.`
            : "<b>Diesmal hat die Struktur wenig geholfen.</b> Frag, wie es bei den anderen war.",
          "flitz-ruft",
        );
        k.melde("");
        k.weiter("Noch einmal", () => {
          n = 0;
          k.stand(0);
          vor();
        });
        gut();
      };
      vor();
    },
  });

  /* ---------- Kontrast ---------- */
  J("justina-kontrast", {
    titel: "Kannst du das lesen?",
    bau(el, d, gut, k) {
      const P = {
        "#ffffff": "Weiß",
        "#ffe14d": "Gelb",
        "#ffb52e": "Orange",
        "#f28ba8": "Rosa",
        "#c8102e": "Rot",
        "#8ed32b": "Hellgrün",
        "#1f6b0f": "Dunkelgrün",
        "#8ed6f8": "Hellblau",
        "#1a6fb8": "Blau",
        "#123a7a": "Dunkelblau",
        "#9aa7b0": "Grau",
        "#11181b": "Schwarz",
      };
      const A = [
        {
          s: "#ffffff",
          h: "#8ed6f8",
          frei: "h",
          t: "<b>Die Schrift bleibt weiß.</b> Such einen Hintergrund, auf dem man sie gut lesen kann: mindestens 4,5 : 1.",
          ok: v => v >= 4.5,
          ja: "Weiße Schrift braucht einen dunklen Hintergrund.",
        },
        {
          s: "#ffffff",
          h: "#ffe14d",
          frei: "s",
          t: "<b>Der Hintergrund bleibt käsegelb.</b> Welche Schrift kann man darauf lesen? Du brauchst wieder 4,5 : 1.",
          ok: v => v >= 4.5,
          ja: "Helle Flächen brauchen dunkle Schrift.",
        },
        {
          s: "#11181b",
          h: "#ffffff",
          frei: "sh",
          t: "<b>Und jetzt absichtlich schlecht!</b> Stell zwei verschiedene Farben ein, die man kaum unterscheiden kann: weniger als 1,5 : 1.",
          ok: (v, x) => v < 1.5 && x.s != x.h,
          ja: "Bunt allein hilft nicht. Hell und Dunkel müssen sich unterscheiden.",
        },
      ];
      let n = 0;
      let X = { ...A[0] };
      const reihe = (s, t) =>
        `<div class="jw-farben" data-r="${s}"><b>${t}</b><span>${Object.entries(P)
          .map(
            ([f, name]) =>
              `<button type="button" data-f="${f}" aria-label="${name}" title="${name}" style="background:${f}"></button>`,
          )
          .join("")}</span></div>`;
      el.innerHTML = `${ruf("klecks")}<div class="jw-kontrast"><div><div class="jw-probe"><b>Käsefest im Physiksaal!</b><p>Heute ab 20 Uhr. Bring Hunger mit und leise Pfoten.</p></div><label class="haken"><input type="checkbox"> So sieht es jemand mit einer Sehschwäche</label></div><div>${reihe("s", "Schrift")}${reihe("h", "Hintergrund")}<div class="jw-mess"><output></output><i><u></u></i><small>Zu wenig</small><small>ab 4,5 : 1 gut lesbar</small></div></div></div>${k.fuss(3)}`;
      const $ = s => el.querySelector(s);
      const hell = h => {
        const [r, g, b] = [1, 3, 5]
          .map(i => parseInt(h.slice(i, i + 2), 16) / 255)
          .map(x => (x <= 0.04045 ? x / 12.92 : ((x + 0.055) / 1.055) ** 2.4));
        return 0.2126 * r + 0.7152 * g + 0.0722 * b;
      };
      const wert = () => {
        const [a, b] = [hell(X.s), hell(X.h)].sort((x, y) => y - x);
        return (a + 0.05) / (b + 0.05);
      };
      const zeig = () => {
        const v = wert();
        $(".jw-probe").style.cssText = `color:${X.s};background:${X.h}`;
        $(".jw-mess output").textContent = komma(v) + " : 1";
        $(".jw-mess").classList.toggle("reicht", v >= 4.5);
        $(".jw-mess u").style.width = (Math.log(v) / Math.log(21)) * 100 + "%";
        el.querySelectorAll(".jw-farben").forEach(r => {
          r.classList.toggle("fest", !X.frei.includes(r.dataset.r));
          r.querySelectorAll("button").forEach(b => {
            b.disabled = !X.frei.includes(r.dataset.r);
            b.setAttribute("aria-pressed", b.dataset.f == X[r.dataset.r]);
          });
        });
        return v;
      };
      const runde = () => {
        if (n == A.length) {
          X.frei = "sh";
          zeig();
          sag(
            el,
            "<b>Alle drei geschafft!</b> Jetzt darfst du frei mischen. Findest du Farben, die zu deiner Webseite passen?",
            "klecks",
          );
          k.melde("");
          return gut();
        }
        X = { ...A[n] };
        zeig();
        sag(el, X.t, n == 2 ? "klecks-denkt" : "klecks");
        k.melde(n < 2 ? "Klick auf eine Farbe." : "Klick auf zwei Farben.");
      };
      el.querySelectorAll(".jw-farben button").forEach(
        b =>
          (b.onclick = () => {
            X[b.closest(".jw-farben").dataset.r] = b.dataset.f;
            const v = zeig();
            if (n >= A.length || el.querySelector(".weiter")) return;
            if (A[n].ok(v, X)) {
              k.stand(n + 1);
              k.melde(`${komma(v)} : 1. ${A[n].ja}`, "ja");
              k.weiter(n + 1 < A.length ? "Nächste Aufgabe" : "Fertig", () => {
                n++;
                runde();
              });
            } else if (X.s == X.h) k.melde("Das ist zweimal dieselbe Farbe. Man sieht gar nichts.", "nein");
            else
              k.melde(
                n < 2
                  ? `Nur ${komma(v)} : 1. Das reicht nicht.`
                  : `${komma(v)} : 1. Die beiden kann man noch gut unterscheiden.`,
                "nein",
              );
          }),
      );
      $("[type=checkbox]").onchange = e => $(".jw-probe").classList.toggle("unscharf", e.target.checked);
      runde();
    },
  });

  /* ---------- Wege zwischen Dateien ---------- */
  J("justina-wege", {
    titel: "Finde den Weg",
    bau(el, d, gut, k) {
      const BAUM = [
        ["webseite", 0, 1],
        ["index.html", 1],
        ["style.css", 1],
        ["bilder", 1, 1],
        ["logo.png", 2],
        ["crew.jpg", 2],
        ["seiten", 1, 1],
        ["crew.html", 2],
        ["spenden.html", 2],
      ];
      const TEILE = [
        "../",
        "bilder/",
        "seiten/",
        "index.html",
        "style.css",
        "logo.png",
        "crew.jpg",
        "crew.html",
        "spenden.html",
      ];
      const L = [
        [
          "index.html",
          "bilder/logo.png",
          "bilder/logo.png",
          "Das Ziel liegt einen Ordner tiefer. Zuerst der Ordner, dann der Name.",
        ],
        ["index.html", "seiten/crew.html", "seiten/crew.html", "Genauso: Ordner, Schrägstrich, Dateiname."],
        [
          "seiten/crew.html",
          "seiten/spenden.html",
          "spenden.html",
          "Beide liegen im selben Ordner. Dann genügt der Name.",
        ],
        ["seiten/crew.html", "index.html", "../index.html", "../ heißt: einen Ordner nach oben."],
        [
          "seiten/spenden.html",
          "bilder/crew.jpg",
          "../bilder/crew.jpg",
          "Zuerst nach oben, dann in den anderen Ordner.",
        ],
        ["seiten/spenden.html", "style.css", "../style.css", "Das Ziel liegt eine Ebene höher."],
      ];
      let n = 0;
      let T = [];
      let ohne = 0;
      let hilfe = false;
      el.innerHTML = `${ruf("flitz")}<div class="jw-wege"><ul class="jw-baum"></ul><div><div class="jw-pfad"></div><div class="jw-teile">${TEILE.map(t => `<button type="button" data-t="${t}">${t}</button>`).join("")}</div><div class="jw-klein"><button type="button" data-z>Zurücknehmen</button><button type="button" data-h>Tipp</button></div></div></div>${k.fuss(L.length)}`;
      const $ = s => el.querySelector(s);
      const kurz = x => x.split("/").pop();
      const zeig = () => {
        const [von, zu, soll, hilf] = L[n];
        const w = T.join("");
        const fertig = w == soll;
        let o = "";
        $(".jw-baum").innerHTML = BAUM.map(([t, e, ordner]) => {
          if (e == 1) o = ordner ? t + "/" : "";
          const pf = (e == 2 ? o : "") + t;
          const hier = !ordner && pf == von;
          const ziel = !ordner && pf == zu;
          return `<li class="e${e}${ordner ? " ordner" : ""}${hier ? " hier" : ""}${ziel ? " ziel" : ""}"><span>${t}</span>${hier && !fertig ? `<img src="${F}flitz.svg" alt="Hier steht Flitz">` : ""}${ziel ? `<img src="${fertig ? F + "flitz" : M + "kaese"}.svg" alt="${fertig ? "Flitz ist da" : "Hier liegt der Käse"}">` : ""}</li>`;
        }).join("");
        $(".jw-pfad").innerHTML = `href="<u>${w || "&nbsp; … &nbsp;"}</u>"`;
        $(".jw-pfad").classList.toggle("ja", fertig);
        el.querySelectorAll(".jw-teile button, .jw-klein button").forEach(b => (b.disabled = fertig));
        $("[data-z]").disabled = fertig || !T.length;
        if (fertig) {
          if (!hilfe) ohne++;
          k.stand(n + 1);
          k.melde("Angekommen! " + hilf, "ja");
          k.weiter(n + 1 < L.length ? "Nächster Weg" : "Fertig", () => {
            n++;
            runde();
          });
          return;
        }
        if (T.length && !soll.startsWith(w)) {
          hilfe = true;
          return k.melde("So komme ich nicht an. Nimm den letzten Teil zurück.", "nein");
        }
        k.melde(T.length ? "Und weiter?" : "Setze den Pfad aus den Teilen zusammen.");
      };
      const runde = () => {
        if (n == L.length) {
          sag(
            el,
            "<b>Sechs Wege, sechsmal Käse!</b> Ein relativer Pfad beginnt immer dort, wo du gerade bist.",
            "flitz-ruft",
          );
          k.melde(gefunden(k, ohne, n), "ja");
          return gut();
        }
        T = [];
        hilfe = false;
        const [von, zu] = L[n].map(kurz);
        sag(
          el,
          `<b>Ich stehe in ${von}. Der Käse liegt in ${zu}.</b> Welcher Pfad führt mich dorthin?`,
          "flitz",
        );
        zeig();
      };
      el.querySelectorAll("[data-t]").forEach(
        b =>
          (b.onclick = () => {
            T.push(b.dataset.t);
            zeig();
          }),
      );
      $("[data-z]").onclick = () => {
        T.pop();
        zeig();
      };
      $("[data-h]").onclick = () => {
        hilfe = true;
        k.melde("Tipp: " + L[n][3]);
      };
      runde();
    },
  });

  /* ---------- Farben mischen ---------- */
  J("justina-farben", {
    titel: "Farben als Code",
    bau(el, d, gut, k) {
      const Z = [
        ["Feuerrot", "#ff0000"],
        ["Zitronengelb", "#ffff00"],
        ["Schneeweiß", "#ffffff"],
        ["Mausgrau", "#888888"],
        ["Rosa wie ein Mäuseohr", "#ffaabb"],
        ["Käsegelb", "#ffdd33"],
      ];
      const NAME = ["Rot", "Grün", "Blau"];
      const eimer = (art, t) =>
        `<figure class="jw-eimer ${art}"><svg viewBox="0 0 120 112" aria-hidden="true"><path d="M20 40Q60 -18 100 40" fill="none" stroke="#11181b" stroke-width="5"/><path d="M14 36H106L96 104Q60 112 24 104Z" fill="#dfe6e8" stroke="#11181b" stroke-width="5" stroke-linejoin="round"/><path class="farbe" d="M14 36H106L103 58Q96 74 90 60Q82 50 76 66Q68 88 60 64Q52 50 44 60Q34 76 28 58Q22 52 17 58Z" stroke="#11181b" stroke-width="4" stroke-linejoin="round"/><ellipse class="farbe" cx="60" cy="36" rx="46" ry="9" stroke="#11181b" stroke-width="5"/></svg><figcaption>${t}</figcaption></figure>`;
      let n = 0;
      let W = [0, 0, 0];
      el.innerHTML = `${ruf("klecks")}<div class="jw-mischen"><div class="jw-zwei">${eimer("ziel", "Ziel")}${eimer("meine", "Deine Farbe")}</div><div><p class="jw-code"></p>${NAME.map((t, i) => `<label class="jw-regler r${i}"><b>${t}</b><input type="range" min="0" max="15" value="0" data-i="${i}" aria-label="${t}"><output>00</output></label>`).join("")}</div></div>${k.fuss(Z.length)}`;
      const $ = s => el.querySelector(s);
      const h2 = v => (v * 17).toString(16).padStart(2, "0");
      const zeig = start => {
        const c = "#" + W.map(h2).join("");
        const soll = Z[n]?.[1] || c;
        $(".jw-code").innerHTML =
          `#<b class="r0">${h2(W[0])}</b><b class="r1">${h2(W[1])}</b><b class="r2">${h2(W[2])}</b>`;
        el.querySelectorAll(".jw-regler").forEach((l, i) => {
          l.querySelector("output").textContent = h2(W[i]);
          l.querySelector("input").value = W[i];
        });
        $(".ziel").style.setProperty("--f", soll);
        $(".meine").style.setProperty("--f", c);
        if (n >= Z.length || el.querySelector(".weiter")) return;
        if (c == soll) {
          k.stand(n + 1);
          k.melde(`Getroffen! ${Z[n][0]} ist ${c}.`, "ja");
          k.weiter(n + 1 < Z.length ? "Nächste Farbe" : "Fertig", () => {
            n++;
            runde();
          });
          return;
        }
        if (start) return k.melde("Schieb die Regler: 00 heißt aus, ff heißt volles Licht.");
        const D = W.map((v, i) => v * 17 - parseInt(soll.slice(1 + 2 * i, 3 + 2 * i), 16));
        const A = D.map(Math.abs);
        const i = A.indexOf(Math.max(...A));
        k.melde(`${NAME[i]} braucht ${A[i] <= 34 ? "ein wenig " : ""}${D[i] < 0 ? "mehr" : "weniger"}.`);
      };
      const runde = () => {
        if (n == Z.length) {
          $(".ziel").hidden = true;
          sag(
            el,
            "<b>Du mischst wie ein Profi!</b> Jetzt darfst du frei probieren. Welchen Code hat deine Lieblingsfarbe?",
            "klecks",
          );
          k.melde("");
          zeig();
          return gut();
        }
        W = [0, 0, 0];
        sag(
          el,
          `<b>Misch mir ${Z[n][0]}!</b> Ein Farbcode besteht aus drei Paaren: Rot, Grün und Blau.`,
          "klecks",
        );
        zeig(true);
      };
      el.querySelectorAll("input").forEach(
        r =>
          (r.oninput = () => {
            if (el.querySelector(".weiter")) return (r.value = W[r.dataset.i]);
            W[r.dataset.i] = +r.value;
            zeig();
          }),
      );
      runde();
    },
  });

  /* ---------- Radar: Selektoren ---------- */
  J("justina-radar", {
    titel: "Weltraum-Radar",
    bau(el, d, gut, k) {
      const S =
        '<header><h1>Mission Käsemond</h1><nav><ul><li><a>Start</a></li><li><a>Crew</a></li></ul></nav></header><main><h2>Heute</h2><p class="wichtig">Katzen haben keinen Zutritt!</p><p>Käse gibt es um 12 Uhr.</p><ul><li>Rakete putzen</li><li class="wichtig">Tank füllen</li></ul><p>Alles Weitere steht im <a>Logbuch</a>.</p></main><footer><p id="notruf">Notruf: Kanal 9</p></footer>';
      const L = [
        ["alle Absätze", "p", "Schreib nur den Namen des Elements, ohne spitze Klammern."],
        ["die Hauptüberschrift", "h1", "Welches Element steht für die größte Überschrift?"],
        ["alles mit der Klasse wichtig", ".wichtig", "Eine Klasse beginnt mit einem Punkt."],
        ["nur das Element mit der id notruf", "#notruf", "Eine id beginnt mit einer Raute."],
        [
          "nur die Links im Menü (nav), nicht den Link im Text",
          "nav a",
          "Erst der Bereich, dann ein Leerzeichen, dann das Element.",
        ],
        ["h1 und h2 mit einem einzigen Selektor", "h1, h2", "Trenne die beiden mit einem Komma."],
        [
          "nur den wichtigen Absatz, nicht den wichtigen Listenpunkt",
          "p.wichtig",
          "Element und Klasse ohne Leerzeichen: Beides muss zutreffen.",
        ],
        [
          "alle Listenpunkte im Hauptteil (main)",
          "main li",
          "Es gibt auch im Menü Listenpunkte. Nenne zuerst den Bereich.",
        ],
      ];
      let n = 0;
      let treffer = 0;
      let erst = true;
      el.innerHTML = `${ruf("ohrlando-funkt")}<div class="jw-radar"><div class="jw-schirm"></div><div><form><label>Selektor<input type="text" autocomplete="off" autocapitalize="off" spellcheck="false"></label><button>Funken</button></form><div class="jw-klein"><button type="button" data-h>Tipp</button></div><ul class="jw-zeichen"><li><code>p</code> Element</li><li><code>.</code> Klasse</li><li><code>#</code> id</li><li><code>nav a</code> a in nav</li><li><code>,</code> und auch</li></ul></div></div>${k.fuss(L.length)}`;
      const $ = s => el.querySelector(s);
      const R = $(".jw-schirm").attachShadow({ mode: "open" });
      const I = $("input");
      const alle = s => [...R.querySelectorAll(s)].filter(e => e.localName != "style");
      R.innerHTML = `<style>*{margin:0}h1{font-size:1.4em}h2{font-size:1.12em;margin-top:10px}ul{padding-left:1.3em}nav ul{display:flex;gap:30px;margin-top:4px}a{color:#8ed6f8;text-decoration:underline}h1,h2,p,li,a{padding:2px 7px;border-radius:6px;width:fit-content}main>*+*{margin-top:4px}footer{margin-top:10px;border-top:1px solid #5b6b8c;padding-top:8px}.ziel{outline:2.5px dashed #ffe14d;outline-offset:-1px}.treffer{background:#e0527a;color:#fff}.ziel.treffer{background:#2f8a1f}</style>${S}`;
      const runde = () => {
        erst = true;
        const Z = n < L.length ? alle(L[n][1]) : [];
        alle("*").forEach(e => {
          e.classList.remove("treffer");
          e.classList.toggle("ziel", Z.includes(e));
        });
        if (n == L.length) {
          I.disabled = $("form button").disabled = $("[data-h]").disabled = true;
          sag(
            el,
            "<b>Alle Signale angekommen!</b> Mit Selektoren triffst du genau das, was du meinst.",
            "ohrlando-funkt",
          );
          k.melde(gefunden(k, treffer, n), "ja");
          return gut();
        }
        sag(
          el,
          `<b>Funk mir einen Selektor für ${L[n][0]}.</b> Ziel sind die gestrichelten Kästen.`,
          "ohrlando",
        );
        I.value = "";
        I.readOnly = false;
        k.melde(`Signal ${n + 1} von ${L.length}`);
      };
      $("form").onsubmit = e => {
        e.preventDefault();
        const w = I.value.trim().replace(/\{.*$/, "").trim();
        if (!w || el.querySelector(".weiter")) return;
        let T;
        try {
          T = alle(w);
        } catch {
          erst = false;
          return k.melde(
            /^</.test(w)
              ? "Lass die spitzen Klammern weg."
              : "Das ist kein gültiger Selektor. Prüfe Punkt, Raute und Komma.",
            "nein",
          );
        }
        const Z = alle(L[n][1]);
        alle("*").forEach(x => x.classList.toggle("treffer", T.includes(x)));
        if (T.length == Z.length && T.every(t => Z.includes(t))) {
          if (erst) treffer++;
          I.readOnly = true;
          k.stand(n + 1);
          k.melde(
            `Getroffen! <code>${esc(w)}</code> wählt genau ${Z.length == 1 ? "dieses Element" : `diese ${Z.length} Elemente`} aus.`,
            "ja",
          );
          k.weiter(n + 1 < L.length ? "Nächstes Signal" : "Fertig", () => {
            n++;
            runde();
            I.focus({ preventScroll: true });
          });
          return;
        }
        erst = false;
        const zuviel = T.filter(t => !Z.includes(t)).length;
        const fehlt = Z.filter(t => !T.includes(t)).length;
        k.melde(
          !T.length
            ? "Damit triffst du nichts."
            : [
                zuviel && `${zuviel} zu viel getroffen (rosa)`,
                fehlt && `${fehlt} fehl${fehlt == 1 ? "t" : "en"} noch`,
              ]
                .filter(Boolean)
                .join(", ") + ".",
          "nein",
        );
      };
      $("[data-h]").onclick = () => {
        erst = false;
        k.melde("Tipp: " + L[n][2]);
        I.focus({ preventScroll: true });
      };
      runde();
    },
  });

  /* ---------- Box-Modell: eine Käseschachtel ---------- */
  J("justina-box", {
    titel: "Die Käseschachtel",
    bau(el, d, gut, k) {
      const R = [
        ["width", "Inhalt", 80, 260, 180],
        ["padding", "Polster innen", 0, 50, 0],
        ["border", "Karton", 0, 20, 0],
        ["margin", "Abstand außen", 0, 50, 0],
      ];
      const W = Object.fromEntries(R.map(r => [r[0], r[4]]));
      const A = [
        [
          "<b>Der Käse klappert!</b> Gib ihm ein Polster: <code>padding</code> auf 30 px.",
          () => W.padding == 30,
          "padding ist der Platz zwischen Inhalt und Rahmen.",
        ],
        [
          "<b>Jetzt ein fester Karton.</b> Stell <code>border</code> auf 10 px.",
          () => W.border == 10,
          "border ist der Rahmen um Inhalt und Polster.",
        ],
        [
          "<b>Die Nachbarschachtel klebt daran.</b> Schieb sie mit <code>margin</code> weg, mindestens 40 px.",
          () => W.margin >= 40,
          "margin ist der Platz außen. Die Box selbst wird davon nicht breiter.",
        ],
        [
          "<b>Das Regal ist genau 300 px breit.</b> Stell <code>width</code> so ein, dass die Box von Rahmen zu Rahmen 300 px misst. Polster 30 und Karton 10 bleiben.",
          () => W.width + 2 * W.padding + 2 * W.border == 300 && W.padding == 30 && W.border == 10,
          "220 + 2 · 30 + 2 · 10 = 300. Links und rechts zählen beide.",
        ],
      ];
      let n = 0;
      el.innerHTML = `${ruf("klecks")}<div class="jw-box"><div class="jw-regal"><div class="bm"><div class="bb"><div class="bp"><div class="bc"><img src="${M}kaese.svg" alt="Käse"></div></div></div></div><div class="nachbar">Nachbar</div></div><div>${R.map(([a, t, von, bis, w]) => `<label class="jw-regler ${a}"><b><code>${a}</code><small>${t}</small></b><input type="range" min="${von}" max="${bis}" step="2" value="${w}" data-k="${a}" aria-label="${a}"><output></output></label>`).join("")}<p class="jw-summe"></p></div></div>${k.fuss(A.length)}`;
      const $ = s => el.querySelector(s);
      const zeig = () => {
        const { width: w, padding: p, border: b, margin: m } = W;
        const s = 0.72; // verkleinert, damit auch die größte Schachtel auf das Regal passt
        $(".bm").style.padding = m * s + "px";
        $(".bb").style.padding = b * s + "px";
        $(".bp").style.padding = p * s + "px";
        $(".bc").style.width = w * s + "px";
        el.querySelectorAll("output").forEach((o, i) => (o.textContent = W[R[i][0]] + " px"));
        $(".jw-summe").innerHTML =
          `Von Rahmen zu Rahmen: ${w} + 2 · ${p} + 2 · ${b} = <b>${w + 2 * p + 2 * b} px</b>`;
      };
      const runde = () => {
        zeig();
        if (n == A.length) {
          sag(el, "<b>Gut verpackt!</b> Von innen nach außen: Inhalt, padding, border, margin.", "klecks");
          k.melde(
            "Schieb ruhig weiter. Welcher Regler macht die Box größer, welcher nur den Platz außen?",
            "ja",
          );
          return gut();
        }
        sag(el, A[n][0], n % 2 ? "klecks" : "klecks-denkt");
        k.melde("");
      };
      const pruef = () => {
        if (n < A.length && !el.querySelector(".weiter") && A[n][1]()) {
          k.stand(n + 1);
          k.melde("Passt! " + A[n][2], "ja");
          k.weiter(n + 1 < A.length ? "Nächste Aufgabe" : "Fertig", () => {
            n++;
            runde();
          });
        }
      };
      el.querySelectorAll("input").forEach(r => {
        r.oninput = () => {
          W[r.dataset.k] = +r.value;
          zeig();
        };
        r.onchange = pruef;
      });
      runde();
    },
  });

  /* ---------- Raketen parken: Flexbox ---------- */
  J("justina-parken", {
    titel: "Raketen parken",
    bau(el, d, gut, k) {
      const V = {
        display: ["block", "flex"],
        "flex-direction": ["row", "column"],
        "justify-content": ["flex-start", "center", "flex-end", "space-between", "space-around"],
        "align-items": ["flex-start", "center", "flex-end"],
        gap: ["0px", "20px", "40px"],
      };
      const L = [
        [3, { display: "flex" }, "Block-Elemente stehen untereinander. Mit flex stehen sie nebeneinander."],
        [3, { "justify-content": "center" }, "justify-content verteilt die Raketen entlang der Reihe."],
        [3, { "justify-content": "space-between" }, "Der freie Platz kommt zwischen die Raketen."],
        [2, { "align-items": "center" }, "align-items verschiebt quer zur Reihe, hier nach unten."],
        [
          2,
          { "justify-content": "flex-end", "align-items": "flex-end" },
          "flex-end heißt: ans Ende. Hier in beide Richtungen.",
        ],
        [
          3,
          { "justify-content": "center", "align-items": "center", gap: "20px" },
          "gap ist der Abstand zwischen den Raketen.",
        ],
        [
          2,
          { "flex-direction": "column", "align-items": "flex-end" },
          "Bei column verläuft die Reihe von oben nach unten.",
        ],
      ];
      let n = 0;
      let W = {};
      el.innerHTML = `${ruf("flitz")}<div class="jw-parken"><div class="jw-platz"><div class="jw-ziele"></div><div class="jw-raketen"></div></div><div class="jw-datei"><b>style.css</b><pre></pre></div></div>${k.fuss(L.length)}`;
      const $ = s => el.querySelector(s);
      const setze = (e, c) => {
        e.style.cssText = "";
        Object.entries({ display: "flex", "align-items": "flex-start", ...c }).forEach(([a, w]) =>
          e.style.setProperty(a, w),
        );
      };
      const ort = e => [...e.children].map(x => [x.offsetLeft, x.offsetTop]);
      const pruef = () => {
        // Solange die Seite nicht zu sehen ist, haben alle Raketen den Platz 0 | 0
        if (n >= L.length || !$(".jw-platz")?.clientWidth) return;
        setze($(".jw-raketen"), W);
        // Am Anfang eines Flugs ist nie etwas gelöst, auch wenn auf einem engen Platz alles gleich aussieht
        if (Object.keys(W).every(a => W[a] == V[a][0])) return;
        const [a, b] = [ort($(".jw-raketen")), ort($(".jw-ziele"))];
        const da = a.every((p, i) => Math.abs(p[0] - b[i][0]) < 3 && Math.abs(p[1] - b[i][1]) < 3);
        if (!da || el.querySelector(".weiter")) return;
        k.stand(n + 1);
        k.melde("Alle gelandet! " + L[n][2], "ja");
        $("pre")
          .querySelectorAll("select")
          .forEach(s => (s.disabled = true));
        k.weiter(n + 1 < L.length ? "Nächster Flug" : "Fertig", () => {
          n++;
          runde();
        });
      };
      const runde = () => {
        if (n == L.length) {
          sag(
            el,
            "<b>Alle Raketen stehen!</b> Genauso stellst du gleich ein Menü in eine Reihe.",
            "flitz-ruft",
          );
          k.melde("Sieben Flüge, sieben Landungen.", "ja");
          return gut();
        }
        const [z, ziel] = L[n];
        const A = Object.keys(ziel);
        W = Object.fromEntries(A.map(a => [a, V[a][0]]));
        $(".jw-ziele").innerHTML = "<i></i>".repeat(z);
        $(".jw-raketen").innerHTML = `<i><img src="${M}rakete.svg" alt=""></i>`.repeat(z);
        setze($(".jw-ziele"), ziel);
        $("pre").innerHTML =
          `.platz {\n${n ? "  display: flex;\n" : ""}${A.map(a => `  <b>${a}</b>: <select data-k="${a}" aria-label="${a}">${V[a].map(w => `<option>${w}</option>`).join("")}</select>;`).join("\n")}\n}`;
        $("pre")
          .querySelectorAll("select")
          .forEach(
            s =>
              (s.onchange = () => {
                W[s.dataset.k] = s.value;
                k.melde(
                  A.length > 1
                    ? "Alle Werte müssen zusammenpassen."
                    : "Noch nicht. Probier einen anderen Wert.",
                );
                pruef();
              }),
          );
        sag(
          el,
          `<b>Park die Raketen auf den gelben Plätzen!</b> Ändere dafür ${A.length > 1 ? "die Werte" : "den Wert"} im Code.`,
          "flitz",
        );
        k.melde(`Flug ${n + 1} von ${L.length}`);
        pruef();
      };
      runde();
      new ResizeObserver(pruef).observe($(".jw-platz"));
    },
  });

  /* ---------- Starre und flexible Seite ---------- */
  J("justina-fenster", {
    titel: "Zieh am Rand",
    bau(el, d, gut, k) {
      const karte = (b, t, p) => `<section><img src="${M}${b}.svg" alt=""><h2>${t}</h2><p>${p}</p></section>`;
      const H = c =>
        `<!DOCTYPE html><base href="${location.href.split(/[?#]/)[0]}"><meta name="viewport" content="width=device-width"><style>*{box-sizing:border-box}body{margin:0;font:18px/1.5 Verdana,sans-serif;background:#fff4c4;color:#1c2a5e}header{background:#1c2a5e;color:#ffd23f;padding:18px 26px;display:flex;justify-content:space-between;align-items:center}h1{margin:0;font-size:32px}nav{display:flex;gap:22px;color:#fff}main{padding:26px;display:grid;grid-template-columns:repeat(3,1fr);gap:22px}section{background:#fff;border:4px solid #1c2a5e;border-radius:14px;padding:18px}img{display:block;height:130px;max-width:100%;margin:auto}h2{margin:10px 0 4px;font-size:22px}p{margin:0}${c}</style><header><h1>Mission Käsemond</h1><nav><span>Start</span><span>Crew</span><span>Spenden</span></nav></header><main>${karte("crew", "Die Crew", "Fünf Mäuse mit einem Ziel")}${karte("zeichen", "Die Mission", "Zum Mond und zurück")}${karte("kaese", "Der Tank", "Spende uns ein Stück Käse")}</main>`;
      const SEITE = {
        starr: H("body{width:1180px}"),
        flexibel: H(
          "@media(max-width:900px){main{grid-template-columns:1fr 1fr}}@media(max-width:560px){header{display:block}main{grid-template-columns:1fr}h1{font-size:26px}}",
        ),
      };
      const A = [
        [
          "starr",
          "<b>Das ist die starre Seite.</b> Zieh das Fenster so schmal wie mein Handy: bis 400 px.",
          w => w <= 400,
          "Man sieht nur ein Stück der Seite. Ich müsste ständig seitlich scrollen!",
          "kruemel",
        ],
        [
          "flexibel",
          "<b>Und das ist die flexible Seite.</b> Zieh langsam nach links. Stopp, sobald nur noch zwei Kästen nebeneinanderstehen!",
          w => w <= 900 && w > 560,
          "Bis 900 px Breite zeigt diese Seite nur zwei Spalten.",
          "kruemel",
        ],
        [
          "flexibel",
          "<b>Weiter nach links!</b> Stopp, sobald alles untereinandersteht.",
          w => w <= 560,
          "Bis 560 px gibt es nur noch eine Spalte. Und nichts wird abgeschnitten!",
          "kruemel-kaese",
        ],
      ];
      let n = 0;
      let art = "";
      el.innerHTML = `${ruf("kruemel")}<label class="jw-regler breit"><b>Fensterbreite</b><input type="range" min="340" max="1200" step="10" value="1200"><output></output></label><div class="jw-fenster"><iframe sandbox="" title="Beispielseite" tabindex="-1"></iframe></div>${k.fuss(A.length)}`;
      const $ = s => el.querySelector(s);
      const r = $("input");
      const f = $("iframe");
      const zeig = () => {
        const w = +r.value;
        const m = Math.min(1, $(".jw-fenster").clientWidth / 1200) || 0.6;
        f.style.width = w + "px";
        f.style.height = $(".jw-fenster").clientHeight / m + "px";
        f.style.transform = `translateX(-50%) scale(${m})`;
        $("output").textContent = w + " px";
      };
      const lade = x => {
        if (x == art) return;
        art = x;
        f.srcdoc = SEITE[x];
        r.value = 1200;
      };
      const runde = () => {
        if (n == A.length) {
          sag(
            el,
            "<b>So eine Seite will ich auch!</b> Die Stellen, an denen sie umspringt, legst du gleich selbst im CSS fest.",
            "kruemel-kaese",
          );
          k.melde("", "");
          return gut();
        }
        lade(A[n][0]);
        zeig();
        sag(el, A[n][1], "kruemel");
        k.melde("");
      };
      r.oninput = zeig;
      r.onchange = () => {
        if (n >= A.length || el.querySelector(".weiter")) return;
        const w = +r.value;
        if (!A[n][2](w))
          return k.melde(
            n == 1 && w <= 560
              ? "Zu weit! Jetzt steht schon alles untereinander. Zieh ein Stück zurück."
              : "Noch ein Stück weiter nach links.",
            "nein",
          );
        k.stand(n + 1);
        sag(el, `<b>Stopp!</b> ${A[n][3]}`, A[n][4]);
        k.melde(`Fensterbreite: ${w} px`, "ja");
        k.weiter(n + 1 < A.length ? "Weiter" : "Fertig", () => {
          n++;
          runde();
        });
      };
      new ResizeObserver(zeig).observe($(".jw-fenster"));
      runde();
    },
  });
})();
