/* Werkzeuge zum Ausprobieren: Modul 2.8.4 Webdesign

   schichten   Die Schichten einer Webseite
   suchspiel   Such die Angabe
   kontrast    Kontrast messen
   pfade       Finde den Weg
   hexfarbe    Farben als Code
   selektor    Weltraum-Radar
   boxmodell   Das Box-Modell
   flex        Raketen parken
   breite      Zieh am Rand */
(() => {
  Object.assign(WERKZEUGE, {
    schichten: {
      titel: "Die Schichten einer Webseite",
      bau(el, d = {}) {
        const TEXT =
          "Sternwarte Lindenberg Öffnungszeiten Freitag ab 20 Uhr Samstag ab 19 Uhr Eintritt Kinder 3 Euro, Erwachsene 6 Euro Karten vorbestellen";
        const HTML = `<header><h1>Sternwarte Lindenberg</h1></header><main><img src="bilder/web/teleskop.svg" alt="" width="180"><section><h2>Öffnungszeiten</h2><ul><li>Freitag ab 20 Uhr</li><li>Samstag ab 19 Uhr</li></ul></section><section><h2>Eintritt</h2><p>Kinder 3 Euro, Erwachsene 6 Euro</p><p><a href="#">Karten vorbestellen</a></p></section></main>`;
        const RASTER =
          "body{margin:0}header{padding:12px 24px}h1{margin:0;font-size:30px}main{display:grid;grid-template-columns:200px 1fr 1fr;gap:12px 24px;padding:16px 24px;align-items:start}main img{width:100%}h2{margin:0 0 6px;font-size:19px}ul{margin:0;padding-left:20px}p{margin:0 0 12px}";
        const S = {
          Kino:
            RASTER +
            "body{background:#121a3a;color:#fff;font:17px/1.5 Verdana,sans-serif}header{background:#ffe14d;color:#121a3a}h2{color:#ffe14d}img{border-radius:12px}a{display:inline-block;background:#ffe14d;color:#121a3a;padding:7px 14px;border-radius:99px;text-decoration:none;font-weight:bold}",
          Zeitung:
            "body{margin:18px auto;max-width:560px;background:#fdfaf1;color:#222;font:17px/1.5 Georgia,serif}header{border-top:3px double #222;border-bottom:3px double #222;text-align:center}h1{font-size:34px;margin:8px 0}main{columns:2;column-gap:26px;padding-top:12px}main img{width:100%;filter:grayscale(1)}h2{font-size:18px;margin:0 0 4px}section{break-inside:avoid;margin-bottom:12px}ul{margin:0;padding-left:20px}p{margin:0 0 8px}a{color:#222}",
          Comic:
            RASTER +
            "body{background:#8ed6f8;color:#111;font:bold 17px/1.45 'Comic Sans MS','Comic Relief',cursive}header{background:#ff8fb0;border-bottom:4px solid #111}section{background:#fff;border:4px solid #111;border-radius:18px;padding:12px}h2{color:#d9412e}img{border:4px solid #111;border-radius:18px;box-sizing:border-box}a{color:#1a56a0}",
        };
        const T =
          d.art == "stile"
            ? [
                [
                  "Ohne CSS",
                  HTML,
                  "",
                  "So sieht reines HTML aus. Der Browser nimmt seine eigene Schrift und lässt alles untereinander stehen.",
                ],
                ...Object.keys(S).map(k => [
                  k,
                  HTML,
                  S[k],
                  {
                    Kino: "Dunkler Hintergrund, leuchtendes Gelb, ein Knopf.",
                    Zeitung: "Serifenschrift, zwei Spalten, ein graues Bild.",
                    Comic: "Dicke Rahmen, bunte Flächen, runde Ecken.",
                  }[k] + " Am HTML wurde kein Zeichen geändert.",
                ]),
              ]
            : [
                [
                  "Nur Text",
                  TEXT,
                  "",
                  "Alles steht hintereinander. Der Browser weiß nicht, was eine Überschrift ist und was ein Link.",
                ],
                [
                  "mit HTML",
                  HTML,
                  "",
                  "HTML sagt, was jeder Teil ist: Überschrift, Liste, Bild, Absatz, Link. Schön ist es noch nicht.",
                ],
                [
                  "mit HTML und CSS",
                  HTML,
                  S.Kino,
                  "CSS legt fest, wie alles aussieht und wo es steht. Am Inhalt hat sich nichts geändert.",
                ],
              ];
        el.innerHTML = `<span class="wege quer" role="group" aria-label="Ansicht">${T.map(([n], i) => `<button type="button" aria-pressed="${!i}">${n}</button>`).join("")}</span><iframe class="wz-seite" sandbox="" title="Beispielseite" tabindex="-1"></iframe><p class="satz" role="status"></p>`;
        const B = [...el.querySelectorAll("button")];
        const f = el.querySelector("iframe");
        const zeig = i => {
          B.forEach((b, j) => b.setAttribute("aria-pressed", i == j));
          f.srcdoc = `<!DOCTYPE html><base href="${location.href.split(/[?#]/)[0]}"><style>html{zoom:1.05}${T[i][2]}a{pointer-events:none}</style>${T[i][1]}`;
          el.querySelector(".satz").textContent = T[i][3];
        };
        B.forEach((b, i) => (b.onclick = () => zeig(i)));
        zeig(0);
      },
    },

    suchspiel: {
      titel: "Such die Angabe",
      bau(el) {
        const z = t => `<button type="button" class="stelle">${t}</button>`;
        const W = `Das Freibad am Waldsee ist vom ${z("10. Mai")} bis zum ${z("15. September")} geöffnet. Von Montag bis Freitag kannst du ab ${z("9:00 Uhr")} schwimmen, am Wochenende schon ab ${z("8:00 Uhr")}. Eine Tageskarte kostet ${z("4,50 Euro")}, ermäßigt ${z("2,80 Euro")}, und die Familienkarte gibt es für ${z("11,00 Euro")}. Der Sprungturm ist von ${z("14:00 bis 17:00 Uhr")} offen, die große Rutsche von ${z("10:00 bis 19:00 Uhr")}. Schwimmkurse beginnen immer um ${z("16:15 Uhr")}, der Kiosk schließt um ${z("18:30 Uhr")}, und das Bad macht um ${z("20:00 Uhr")} zu. Ein Schließfach kostet ${z("1,00 Euro")} Pfand, eine Sonnenliege ${z("3,50 Euro")} am Tag.`;
        const H = `<h3>Öffnungszeiten</h3><ul><li><b>Montag bis Freitag:</b> ${z("9:00 bis 20:00 Uhr")}</li><li><b>Wochenende:</b> ${z("8:00 bis 20:00 Uhr")}</li><li><b>Kiosk:</b> bis ${z("18:30 Uhr")}</li></ul><h3>Preise</h3><ul><li><b>Tageskarte:</b> ${z("4,50 Euro")}</li><li><b>Ermäßigt:</b> ${z("2,80 Euro")}</li><li><b>Familienkarte:</b> ${z("11,00 Euro")}</li></ul><h3>Attraktionen</h3><ul><li><b>Sprungturm:</b> ${z("14:00 bis 17:00 Uhr")}</li><li><b>Große Rutsche:</b> ${z("10:00 bis 19:00 Uhr")}</li><li><b>Schwimmkurse:</b> ab ${z("16:15 Uhr")}</li></ul>`;
        const R = [
          ["Wann schließt der Kiosk?", W, "18:30 Uhr"],
          ["Was kostet die Familienkarte?", H, "11,00 Euro"],
        ];
        const zeit = [];
        let n = 0;
        let t0 = 0;
        const vor = () => {
          el.innerHTML = `<p class="gross">${n ? "Zweiter Versuch, diesmal mit Struktur" : "Erster Versuch: eine Textwüste"}</p><p>Gleich kommt eine Frage zu einem Freibad. Klicke die Antwort im Text an. Die Zeit läuft ab „Start“.</p><div class="knoepfe"><button type="button">Start</button></div>`;
          el.querySelector("button").onclick = los;
          neu();
        };
        const neu = () => dispatchEvent(new Event("resize"));
        const los = () => {
          const [f, t, a] = R[n];
          el.innerHTML = `<p class="gross">${f}</p><div class="suchtext ${n ? "mit" : ""}">${t}</div><p class="satz" role="status"></p>`;
          t0 = performance.now();
          el.querySelectorAll(".stelle").forEach(
            b =>
              (b.onclick = () => {
                if (b.textContent != a) {
                  b.classList.add("nein");
                  el.querySelector(".satz").textContent = "Das ist es nicht. Such weiter.";
                  return;
                }
                zeit[n] = (performance.now() - t0) / 1000;
                n++;
                if (n < 2) {
                  vor();
                } else {
                  ende();
                }
              }),
          );
          neu();
        };
        const s = x => x.toFixed(1).replace(".", ",") + " s";
        const ende = () => {
          const [a, b] = zeit;
          const m = Math.max(a, b);
          el.innerHTML = `<div class="zeitbalken"><p><b>Textwüste</b><i style="width:${(a / m) * 100}%"></i><span>${s(a)}</span></p><p><b>Mit Struktur</b><i style="width:${(b / m) * 100}%"></i><span>${s(b)}</span></p></div><p class="gross">${b < a * 0.85 ? `Mit Überschriften und Listen warst du ${(a / b).toFixed(1).replace(".", ",")}-mal so schnell.` : "Diesmal hat die Struktur wenig geholfen. Versuch es noch einmal oder frag, wie es bei den anderen war."}</p><div class="knoepfe"><button type="button" class="hell">Noch einmal</button></div>`;
          el.querySelector("button").onclick = () => {
            n = 0;
            vor();
          };
          neu();
        };
        vor();
      },
    },

    kontrast: {
      titel: "Kontrast messen",
      bau(el) {
        const P = [
          "#ffffff",
          "#ffe14d",
          "#ffb52e",
          "#f28ba8",
          "#c8102e",
          "#8ed32b",
          "#1f6b0f",
          "#8ed6f8",
          "#1a6fb8",
          "#123a7a",
          "#9aa7b0",
          "#11181b",
        ];
        const N = [
          "Weiß",
          "Gelb",
          "Orange",
          "Rosa",
          "Rot",
          "Hellgrün",
          "Dunkelgrün",
          "Hellblau",
          "Blau",
          "Dunkelblau",
          "Grau",
          "Schwarz",
        ];
        const F = { s: "#ffb52e", h: "#1a6fb8" };
        const ok = [0, 0, 0];
        const reihe = (k, t) =>
          `<div class="farbreihe" role="group" aria-label="${t}"><b>${t}</b><span>${P.map((f, i) => `<button type="button" data-k="${k}" data-f="${f}" aria-label="${N[i]}" title="${N[i]}" style="background:${f}"></button>`).join("")}<input type="color" data-k="${k}" aria-label="${t}: eigene Farbe" title="Eigene Farbe"></span></div>`;
        el.innerHTML = `<div class="zweibild kon"><div><div class="konprobe"><b>Skatepark offen!</b><p>Heute kannst du bis 20 Uhr fahren. Bring deinen Helm mit.</p></div><label class="haken"><input type="checkbox"> So sieht es jemand mit einer Sehschwäche</label></div><div>${reihe("s", "Schrift")}${reihe("h", "Hintergrund")}<p class="gross"></p><p class="satz" role="status"></p></div></div><ul class="ziele2"><li>Weiße Schrift: Finde einen Hintergrund mit mindestens 4,5 : 1.</li><li>Gelber Hintergrund: Finde eine Schriftfarbe mit mindestens 4,5 : 1.</li><li>Finde zwei verschiedene Farben mit weniger als 2 : 1.</li></ul>`;
        const $ = s => el.querySelector(s);
        const rgb = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16));
        const hell = h => {
          const [r, g, b] = rgb(h).map(x =>
            (x /= 255) <= 0.04045 ? x / 12.92 : ((x + 0.055) / 1.055) ** 2.4,
          );
          return 0.2126 * r + 0.7152 * g + 0.0722 * b;
        };
        const zeig = () => {
          const [a, b] = [hell(F.s), hell(F.h)].sort((x, y) => y - x);
          const v = (a + 0.05) / (b + 0.05);
          const [r, g, bl] = rgb(F.h);
          $(".konprobe").style.cssText = `color:${F.s};background:${F.h}`;
          $(".gross").textContent = v.toFixed(1).replace(".", ",") + " : 1";
          el.querySelectorAll("[data-f]").forEach(x =>
            x.setAttribute("aria-pressed", x.dataset.f == F[x.dataset.k]),
          );
          el.querySelectorAll("[type=color]").forEach(x => (x.value = F[x.dataset.k]));
          $(".satz").textContent =
            v >= 7
              ? "Sehr gut lesbar, auch bei Sonne auf dem Handy."
              : v >= 4.5
                ? "Gut lesbar. Ab 4,5 : 1 ist auch kleine Schrift in Ordnung."
                : v >= 3
                  ? "Reicht nur für große Überschriften. Kleine Schrift braucht 4,5 : 1."
                  : "Zu wenig. Viele Menschen können das nicht lesen.";
          if (F.s == "#ffffff" && v >= 4.5) ok[0] = 1;
          if (r > 200 && g > 180 && bl < 150 && v >= 4.5) ok[1] = 1;
          if (v < 2 && F.s != F.h) ok[2] = 1;
          el.querySelectorAll(".ziele2 li").forEach((l, i) => l.classList.toggle("ok", !!ok[i]));
        };
        el.querySelectorAll("[data-f]").forEach(
          b =>
            (b.onclick = () => {
              F[b.dataset.k] = b.dataset.f;
              zeig();
            }),
        );
        el.querySelectorAll("[type=color]").forEach(
          b =>
            (b.oninput = () => {
              F[b.dataset.k] = b.value;
              zeig();
            }),
        );
        $("[type=checkbox]").onchange = e => $(".konprobe").classList.toggle("unscharf", e.target.checked);
        zeig();
      },
    },

    pfade: {
      titel: "Finde den Weg",
      bau(el) {
        const BAUM = [
          ["webseite", 0],
          ["index.html", 1],
          ["style.css", 1],
          ["bilder", 1, 1],
          ["logo.png", 2],
          ["team.jpg", 2],
          ["seiten", 1, 1],
          ["team.html", 2],
          ["training.html", 2],
        ];
        const TEILE = [
          "../",
          "bilder/",
          "seiten/",
          "index.html",
          "style.css",
          "logo.png",
          "team.jpg",
          "team.html",
          "training.html",
        ];
        const L = [
          [
            "index.html",
            "bilder/logo.png",
            "bilder/logo.png",
            "Die Datei liegt einen Ordner tiefer. Zuerst der Ordner, dann der Name.",
          ],
          ["index.html", "seiten/team.html", "seiten/team.html", "Genauso: Ordner, Schrägstrich, Dateiname."],
          [
            "seiten/team.html",
            "seiten/training.html",
            "training.html",
            "Beide liegen im selben Ordner. Dann genügt der Name.",
          ],
          ["seiten/team.html", "index.html", "../index.html", "../ heißt: einen Ordner nach oben."],
          [
            "seiten/training.html",
            "bilder/team.jpg",
            "../bilder/team.jpg",
            "Zuerst nach oben, dann in den anderen Ordner.",
          ],
          ["seiten/training.html", "style.css", "../style.css", "Die Datei liegt eine Ebene höher."],
        ];
        let n = 0;
        let T = [];
        let fertig = false;
        el.innerHTML =
          '<div class="zweibild pfad"><ul class="ordnerbaum"></ul><div><p class="stand"></p><p data-frage></p><p class="gross pfadzeile"></p><div class="teile"></div><p class="satz" role="status"></p><div class="knoepfe"></div></div></div>';
        const $ = s => el.querySelector(s);
        const zeig = () => {
          const [von, zu, soll, hilf] = L[n];
          const kurz = x => x.split("/").pop();
          const ordner = x => (x.includes("/") ? x.split("/")[0] : "");
          let o = "";
          $(".ordnerbaum").innerHTML = BAUM.map(([t, e, istO]) => {
            if (istO) {
              o = t;
            } else if (e == 1) {
              o = "";
            }
            const pf = (e == 2 ? o + "/" : "") + t;
            const k = !istO && pf == von ? "hier" : !istO && pf == zu ? "dort" : "";
            return `<li class="e${e} ${istO || !e ? "ord" : ""} ${k}">${t}${k ? `<b>${k == "hier" ? "Du bist hier" : "Ziel"}</b>` : ""}</li>`;
          }).join("");
          $(".stand").textContent = `Weg ${n + 1} von ${L.length}`;
          $("[data-frage]").innerHTML =
            `In <b>${kurz(von)}</b> steht ein Link zu <b>${kurz(zu)}</b>. Wie heißt der Pfad?`;
          const w = T.join("");
          $(".pfadzeile").innerHTML = `href="<u>${w || "&nbsp;…&nbsp;"}</u>"`;
          fertig = w == soll;
          $(".satz").textContent = fertig
            ? "Richtig! " + hilf
            : T.length && !soll.startsWith(w)
              ? "So kommst du nicht an. Nimm den letzten Teil zurück."
              : "";
          $(".satz").classList.toggle("gut", fertig);
          $(".teile").innerHTML = TEILE.map(
            t => `<button type="button" class="hell" data-t="${t}"${fertig ? " disabled" : ""}>${t}</button>`,
          ).join("");
          $(".teile").onclick = e => {
            const t = e.target.dataset.t;
            if (t) {
              T.push(t);
              zeig();
            }
          };
          $(".knoepfe").innerHTML = fertig
            ? `<button type="button" data-w>${n + 1 < L.length ? "Nächster Weg" : "Von vorne"}</button>`
            : `<button type="button" class="hell" data-z${T.length ? "" : " disabled"}>Zurücknehmen</button><button type="button" class="hell" data-h>Tipp</button>`;
          if ($("[data-z]")) {
            $("[data-z]").onclick = () => {
              T.pop();
              zeig();
            };
          }
          if ($("[data-h]")) {
            $("[data-h]").onclick = () => ($(".satz").textContent = hilf);
          }
          if ($("[data-w]")) {
            $("[data-w]").onclick = () => {
              n = (n + 1) % L.length;
              T = [];
              zeig();
            };
          }
        };
        zeig();
      },
    },

    hexfarbe: {
      titel: "Farben als Code",
      bau(el) {
        const Z = [
          ["Rot", "#ff0000"],
          ["Grün", "#00ff00"],
          ["Gelb", "#ffff00"],
          ["Weiß", "#ffffff"],
          ["Türkis", "#00ffff"],
          ["Orange", "#ff8800"],
          ["Mittelgrau", "#888888"],
          ["Dunkelblau", "#003377"],
        ];
        let n = 0;
        const W = [0, 0, 0];
        const ok = new Set();
        el.innerHTML = `<div class="mischer hexm"><div class="proben gross2"><span><i data-z></i><b data-zn></b></span><span><i data-m></i><b>Deine Farbe</b></span></div><div><p class="gross hexcode"></p><div class="schieber">${["Rot", "Grün", "Blau"].map((t, i) => `<label><span><i style="background:${["#f00", "#0c0", "#00f"][i]}"></i>${t}: <output>00</output></span><input type="range" min="0" max="15" value="0" data-i="${i}"></label>`).join("")}</div><p class="satz" role="status"></p><div class="knoepfe"><button type="button" class="hell" data-n>Nächste Farbe</button><span data-ok></span></div></div></div>`;
        const $ = s => el.querySelector(s);
        const h2 = v => (v * 17).toString(16).padStart(2, "0");
        const zeig = () => {
          const c = "#" + W.map(h2).join("");
          const soll = Z[n][1];
          const d = W.map((v, i) => v * 17 - parseInt(soll.slice(1 + 2 * i, 3 + 2 * i), 16));
          const da = c == soll;
          if (da) ok.add(n);
          $(".hexcode").innerHTML =
            `#<span class="hr">${h2(W[0])}</span><span class="hg">${h2(W[1])}</span><span class="hb">${h2(W[2])}</span>`;
          el.querySelectorAll("output").forEach((o, i) => (o.textContent = h2(W[i])));
          $("[data-m]").style.background = c;
          $("[data-z]").style.background = soll;
          $("[data-zn]").textContent = "Ziel: " + Z[n][0];
          const i = d.map(Math.abs).indexOf(Math.max(...d.map(Math.abs)));
          $(".satz").textContent = da
            ? `Getroffen! ${Z[n][0]} ist ${c}.`
            : !W.some(Boolean)
              ? "00 heißt aus, ff heißt volles Licht. Drei Paare: Rot, Grün, Blau."
              : `${["Rot", "Grün", "Blau"][i]} braucht ${d[i] < 0 ? "mehr" : "weniger"}.`;
          $(".satz").classList.toggle("gut", da);
          $("[data-ok]").textContent = `${ok.size} von ${Z.length} Farben getroffen`;
          $("[data-n]").textContent = n + 1 < Z.length ? "Nächste Farbe" : "Von vorne";
        };
        el.querySelectorAll("input").forEach(
          r =>
            (r.oninput = () => {
              W[r.dataset.i] = +r.value;
              zeig();
            }),
        );
        $("[data-n]").onclick = () => {
          n = (n + 1) % Z.length;
          zeig();
        };
        zeig();
      },
    },

    selektor: {
      titel: "Weltraum-Radar",
      bau(el) {
        const S =
          '<header><h1>Mond-Basis</h1><nav><ul><li><a>Start</a></li><li><a>Karte</a></li></ul></nav></header><main><h2>Heute</h2><p class="wichtig">Luftschleuse 3 ist zu.</p><p>Essen gibt es um 12 Uhr.</p><ul><li>Rover putzen</li><li class="wichtig">Antenne prüfen</li></ul><p>Alles Weitere steht im <a>Logbuch</a>.</p></main><footer><p id="notruf">Notruf: Kanal 9</p></footer>';
        const L = [
          ["Triff alle Absätze.", "p", "Schreibe nur den Namen des Elements, ohne spitze Klammern."],
          ["Triff die Hauptüberschrift.", "h1", "Welches Element steht für die größte Überschrift?"],
          ["Triff alles, was zur Klasse wichtig gehört.", ".wichtig", "Eine Klasse beginnt mit einem Punkt."],
          ["Triff nur das Element mit der id notruf.", "#notruf", "Eine id beginnt mit einer Raute."],
          [
            "Triff nur die Links im Menü, nicht den Link im Text.",
            "nav a",
            "Erst der Bereich, dann ein Leerzeichen, dann das Element.",
          ],
          ["Triff h1 und h2 mit einem Selektor.", "h1, h2", "Trenne die beiden mit einem Komma."],
          [
            "Triff nur den wichtigen Absatz, nicht den wichtigen Listenpunkt.",
            "p.wichtig",
            "Element und Klasse ohne Leerzeichen: Beides muss zutreffen.",
          ],
          [
            "Triff alle Listenpunkte im Hauptteil.",
            "main li",
            "Es gibt auch im Menü Listenpunkte. Nenne zuerst den Bereich.",
          ],
        ];
        let n = 0;
        let ok = 0;
        el.innerHTML = `<div class="zweibild radar"><div class="radarseite"></div><div><p class="stand"></p><p data-frage><b></b></p><form><input type="text" autocomplete="off" autocapitalize="off" spellcheck="false" aria-label="Selektor" placeholder="Selektor"><button>Funken</button></form><p class="satz" role="status"></p><div class="knoepfe"><button type="button" class="hell" data-h>Tipp</button><button type="button" class="hell" data-w>Weiter</button></div></div></div>`;
        const $ = s => el.querySelector(s);
        const R = $(".radarseite").attachShadow({ mode: "open" });
        const I = $("input");
        const alle = s => [...R.querySelectorAll(s)].filter(e => e.localName != "style");
        R.innerHTML = `<style>*{margin:0}h1{font-size:1.4em}h2{font-size:1.12em;margin-top:10px}ul{padding-left:1.3em}nav ul{display:flex;gap:30px;margin-top:4px}a{color:#8ed6f8;text-decoration:underline}h1,h2,p,li,a{padding:2px 7px;border-radius:6px;width:fit-content}main>*+*{margin-top:4px}footer{margin-top:10px;border-top:1px solid #5b6b8c;padding-top:8px}.ziel{outline:2.5px dashed #ffe14d;outline-offset:-1px}.treffer{background:#e0527a;color:#fff}.ziel.treffer{background:#2f8a1f}</style>${S}`;
        const neu = () => {
          const Z = alle(L[n][1]);
          alle("*").forEach(e => {
            e.classList.remove("treffer");
            e.classList.toggle("ziel", Z.includes(e));
          });
          $(".stand").textContent = `Signal ${n + 1} von ${L.length}`;
          $("[data-frage] b").textContent = L[n][0];
          I.value = "";
          $(".satz").textContent = "Die gestrichelten Elemente sollst du treffen.";
          $(".satz").classList.remove("gut");
          $("[data-w]").textContent = n + 1 < L.length ? "Nächstes Signal" : "Von vorne";
        };
        $("form").onsubmit = e => {
          e.preventDefault();
          const w = I.value.trim().replace(/\{.*$/, "").trim();
          if (!w) return;
          let T;
          try {
            T = alle(w);
          } catch (x) {
            $(".satz").textContent = /^</.test(w)
              ? "Lass die spitzen Klammern weg."
              : "Das ist kein gültiger Selektor. Prüfe Punkt, Raute und Komma.";
            return;
          }
          const Z = alle(L[n][1]);
          const gut = T.length == Z.length && T.every(t => Z.includes(t));
          const zuviel = T.filter(t => !Z.includes(t)).length;
          const fehlt = Z.filter(t => !T.includes(t)).length;
          alle("*").forEach(x => x.classList.toggle("treffer", T.includes(x)));
          $(".satz").classList.toggle("gut", gut);
          $(".satz").textContent = gut
            ? `Getroffen! ${w} wählt genau ${Z.length == 1 ? "dieses Element" : `diese ${Z.length} Elemente`} aus.`
            : !T.length
              ? "Damit triffst du nichts."
              : [
                  zuviel ? `${zuviel} zu viel getroffen` : "",
                  fehlt ? `${fehlt} fehl${fehlt == 1 ? "t" : "en"} noch` : "",
                ]
                  .filter(Boolean)
                  .join(", ") + ".";
        };
        $("[data-h]").onclick = () => ($(".satz").textContent = L[n][2]);
        $("[data-w]").onclick = () => {
          n = (n + 1) % L.length;
          neu();
          I.focus();
        };
        neu();
      },
    },

    boxmodell: {
      titel: "Das Box-Modell",
      bau(el) {
        const F = [
          ["width", "Breite des Inhalts", 80, 260, 180, "#9ed0f7"],
          ["padding", "Innenabstand", 0, 50, 16, "#bfe3a4"],
          ["border", "Rahmen", 0, 20, 4, "#ffd21f"],
          ["margin", "Außenabstand", 0, 50, 20, "#f8cba4"],
        ];
        const W = Object.fromEntries(F.map(f => [f[0], f[4]]));
        const ok = [0, 0];
        el.innerHTML = `<div class="zweibild box"><div class="boxbild"><div class="bm"><div class="bb"><div class="bp"><div class="bc">Inhalt</div></div></div></div></div><div><div class="schieber">${F.map(([k, t, a, b, w, c]) => `<label><span><i style="background:${c}"></i><code>${k}</code> <output>${w}</output> px<small>${t}</small></span><input type="range" min="${a}" max="${b}" step="2" value="${w}" data-k="${k}"></label>`).join("")}</div><p class="satz" role="status"></p></div></div><ul class="ziele2"><li>Die Box soll von Rahmen zu Rahmen genau 300 px breit sein.</li><li>Wieder 300 px, diesmal mit <code>padding: 30px</code>.</li></ul>`;
        const $ = s => el.querySelector(s);
        const zeig = () => {
          const { width: w, padding: p, border: b, margin: m } = W;
          $(".bm").style.padding = m + "px";
          $(".bb").style.padding = b + "px";
          $(".bp").style.padding = p + "px";
          $(".bc").style.width = w + "px";
          el.querySelectorAll("output").forEach((o, i) => (o.textContent = W[F[i][0]]));
          const g = w + 2 * p + 2 * b;
          $(".satz").innerHTML =
            `Von Rahmen zu Rahmen: ${w} + 2 · ${p} + 2 · ${b} = <b>${g} px</b><br>Mit Außenabstand braucht die Box ${g + 2 * m} px.`;
          if (g == 300) ok[0] = 1;
          if (g == 300 && p == 30) ok[1] = 1;
          el.querySelectorAll(".ziele2 li").forEach((l, i) => l.classList.toggle("ok", !!ok[i]));
        };
        el.querySelectorAll("input").forEach(
          r =>
            (r.oninput = () => {
              W[r.dataset.k] = +r.value;
              zeig();
            }),
        );
        zeig();
      },
    },

    flex: {
      titel: "Raketen parken",
      bau(el) {
        const V = {
          "display": ["block", "flex"],
          "flex-direction": ["row", "column"],
          "justify-content": ["flex-start", "center", "flex-end", "space-between", "space-around"],
          "align-items": ["flex-start", "center", "flex-end"],
          "gap": ["0px", "20px", "40px"],
        };
        const L = [
          [
            3,
            { display: "flex" },
            "Block-Elemente stehen untereinander. Mit flex stehen sie nebeneinander.",
            { display: "block" },
          ],
          [3, { "justify-content": "center" }, "justify-content verteilt die Raketen entlang der Reihe."],
          [3, { "justify-content": "space-between" }, "Der freie Platz kommt zwischen die Raketen."],
          [
            2,
            { "align-items": "center" },
            "align-items verschiebt quer zur Reihe, hier also nach oben oder unten.",
          ],
          [
            2,
            { "justify-content": "flex-end", "align-items": "flex-end" },
            "Zwei Attribute, beide ans Ende.",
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
        const R =
          '<svg viewBox="0 0 60 60" aria-hidden="true"><path d="M30 4Q42 18 41 36L38 50H22L19 36Q18 18 30 4Z" fill="#fff" stroke="#111" stroke-width="3"/><path d="M30 4Q37 12 39.500 22H20.500Q23 12 30 4Z" fill="#e8483b" stroke="#111" stroke-width="3"/><path d="M20 34L10 48V55L23 50ZM40 34L50 48V55L37 50Z" fill="#e8483b" stroke="#111" stroke-width="3"/><circle cx="30" cy="31" r="5" fill="#8ed6f8" stroke="#111" stroke-width="2.500"/></svg>';
        el.innerHTML =
          '<div class="zweibild flexw"><div class="platz"><div class="ziele3"></div><div class="raketen"></div></div><div><p class="stand"></p><pre class="code flexcode"></pre><p class="satz" role="status"></p><div class="knoepfe"><button type="button" class="hell" data-h>Tipp</button><button type="button" class="hell" data-w>Weiter</button></div></div></div>';
        const $ = s => el.querySelector(s);
        const setze = (e, c) => {
          e.style.cssText = "";
          Object.entries({ display: "flex", "align-items": "flex-start", ...c }).forEach(([k, v]) =>
            e.style.setProperty(k, v),
          );
        };
        const pos = e => [...e.children].map(x => [x.offsetLeft, x.offsetTop]);
        const pruef = () => {
          setze($(".raketen"), W);
          const a = pos($(".raketen"));
          const b = pos($(".ziele3"));
          const gut = a.every((p, i) => Math.abs(p[0] - b[i][0]) < 3 && Math.abs(p[1] - b[i][1]) < 3);
          $(".satz").textContent = gut
            ? "Alle gelandet! " + L[n][2]
            : "Bring die Raketen auf die gelben Landeplätze.";
          $(".satz").classList.toggle("gut", gut);
        };
        const neu = () => {
          const [z, ziel, , start] = L[n];
          W = Object.fromEntries(Object.keys(ziel).map(k => [k, start?.[k] ?? V[k][0]]));
          $(".stand").textContent = `Flug ${n + 1} von ${L.length}`;
          $(".ziele3").innerHTML = "<i></i>".repeat(z);
          $(".raketen").innerHTML = `<i>${R}</i>`.repeat(z);
          setze($(".ziele3"), ziel);
          $(".flexcode").innerHTML =
            `<span class="t">.platz </span>{\n${n ? '  <span class="a">display</span>: <span class="w">flex</span>;\n' : ""}${Object.keys(ziel)
              .map(
                k =>
                  `  <span class="a">${k}</span>: <select data-k="${k}" aria-label="${k}">${V[k].map(v => `<option${v == W[k] ? " selected" : ""}>${v}</option>`).join("")}</select>;`,
              )
              .join("\n")}\n}`;
          $(".flexcode")
            .querySelectorAll("select")
            .forEach(
              s =>
                (s.onchange = () => {
                  W[s.dataset.k] = s.value;
                  pruef();
                }),
            );
          $("[data-w]").textContent = n + 1 < L.length ? "Nächster Flug" : "Von vorne";
          pruef();
        };
        $("[data-h]").onclick = () => {
          $(".satz").textContent = L[n][2];
        };
        $("[data-w]").onclick = () => {
          n = (n + 1) % L.length;
          neu();
        };
        neu();
        new ResizeObserver(pruef).observe($(".platz"));
      },
    },

    breite: {
      titel: "Zieh am Rand",
      bau(el) {
        const H = c =>
          `<!DOCTYPE html><base href="${location.href.split(/[?#]/)[0]}"><meta name="viewport" content="width=device-width"><style>*{box-sizing:border-box}body{margin:0;font:18px/1.5 Verdana,sans-serif;background:#eaf4fd;color:#11181b}header{background:#123a7a;color:#fff;padding:18px 26px;display:flex;justify-content:space-between;align-items:center}h1{margin:0;font-size:32px}nav{display:flex;gap:22px}main{padding:26px;display:grid;grid-template-columns:repeat(3,1fr);gap:22px}section{background:#fff;border-radius:14px;padding:18px}img{width:100%;border-radius:8px}h2{margin:10px 0 4px;font-size:22px}p{margin:0}${c}</style><header><h1>Skate-AG</h1><nav><span>Start</span><span>Termine</span><span>Fotos</span></nav></header><main><section><img src="bilder/web/skateboard.svg" alt=""><h2>Training</h2><p>Jeden Dienstag im Park</p></section><section><img src="bilder/web/stadt.svg" alt=""><h2>Ausflüge</h2><p>Die besten Plätze der Stadt</p></section><section><img src="bilder/web/kamera.svg" alt=""><h2>Fotos</h2><p>Bilder vom letzten Treffen</p></section></main>`;
        const A = {
          starr: H("body{width:1180px}"),
          flexibel: H(
            "@media(max-width:900px){main{grid-template-columns:1fr 1fr}}@media(max-width:560px){header{display:block}main{grid-template-columns:1fr}h1{font-size:26px}}",
          ),
        };
        let art = "starr";
        el.innerHTML = `<div class="knoepfe"><span class="wege quer" role="group" aria-label="Seite wählen"><button type="button" aria-pressed="true">Starre Seite</button><button type="button" aria-pressed="false">Flexible Seite</button></span><label class="breitw">Fensterbreite: <output></output> px<input type="range" min="340" max="1200" step="10" value="1200"></label></div><div class="breitf"><iframe sandbox="" title="Beispielseite" tabindex="-1"></iframe></div><p class="satz" role="status"></p>`;
        const $ = s => el.querySelector(s);
        const f = $("iframe");
        const r = $("input");
        const zeig = () => {
          const w = +r.value;
          const k = Math.min(1, $(".breitf").clientWidth / 1200) || 0.6;
          f.style.width = w + "px";
          f.style.height = $(".breitf").clientHeight / k + "px";
          f.style.transform = `translateX(-50%) scale(${k})`;
          $("output").textContent = w;
          $(".satz").textContent =
            art == "starr"
              ? w >= 1180
                ? "Auf dem Computer sieht alles gut aus. Mach das Fenster schmaler."
                : w > 700
                  ? "Rechts wird etwas abgeschnitten. Man müsste seitlich scrollen."
                  : "So wäre es auf dem Handy: Man sieht nur ein Stück der Seite."
              : w > 900
                ? "Drei Spalten, genug Platz für alles."
                : w > 560
                  ? "Unter 900 px wechselt die Seite auf zwei Spalten."
                  : "Auf dem Handy steht alles untereinander, und nichts wird abgeschnitten.";
        };
        const [a, b] = el.querySelectorAll(".wege button");
        const wahl = x => {
          art = x;
          a.setAttribute("aria-pressed", x == "starr");
          b.setAttribute("aria-pressed", x != "starr");
          f.srcdoc = A[x];
          zeig();
        };
        a.onclick = () => wahl("starr");
        b.onclick = () => wahl("flexibel");
        r.oninput = zeig;
        new ResizeObserver(zeig).observe($(".breitf"));
        wahl("starr");
      },
    },
  });
})();
