/* Werkzeuge und Spiele: Modul 1.9 Digitale Medien (Der digitale Dschungel). Alles läuft nur im Browser, nichts wird
   gespeichert oder verschickt.

   Zum Ausprobieren, Schritt { art: "werkzeug", name: "tagebuch" }:
   tagebuch       Meine Medienzeit
   feed           Die App lernt dich kennen
   browser        Was dein Browser verrät
   selbsttest     Selbstcheck
   geschichte     Entscheide selbst
   wortmaschine   Die Wortmaschine
   post           Post-Werkstatt

   Spiele, Schritt { art: "spiel", name: "cleo", daten: {...} }. Sie zählen als Aufgabe, wenn alles gelöst ist:
   cleo           Zu jedem Thema eine Chance und ein Risiko finden
                  runden: [{ t: "Karten-App", chance, risiko, sonst: [Text, Text] }]
   gecko          Einen Post mit fünf Fragen prüfen und ein Urteil fällen
                  posts: [{ kanal, zeit, text, bild, funde: [[Text, 1], …], echt: true, warum }], 1 heißt: passt
   tricks         In einem Zeitungsartikel die Tricks erkennen
                  titel und text mit <mark data-t="0">…</mark>, tricks: [[Name, Erklärung], …]
   leiter         Was hilft Flo aus der Kannenpflanze? karten: [[Text, 1, Satz], …], 1 heißt: hilft
   netz           Cookies als Spinnennetz. seiten: [[Name, Zeichen, Interesse, Werbung], …], genau sechs
   admin          Nachrichten in einer Chatgruppe prüfen
                  wahl: drei Knöpfe, nachrichten: [{ von, zeit, t, soll: 0, warum, danach }]
   teamtext       Gemeinsam an einem Dokument arbeiten: Rechte, Verlauf, Kommentar, Link
   flohandy       Ein Handy sicher einstellen
                  punkte: [{ name, wahl: [...], ist, gut, weiss, warum, nein }]
   Die Spiele benutzen die Bausteine aus spielkasten.js, ihr Aussehen steht in css/dschungel.css. */
(() => {
  // Zufallszahl von a bis b
  const zufall = (a, b) => a + Math.floor(Math.random() * (b - a + 1));

  Object.assign(WERKZEUGE, {
    tagebuch: {
      titel: "Meine Medienzeit",
      bau(el) {
        const Z = [
          "Schreiben und telefonieren",
          "Social Media, kurze Videos",
          "Spiele",
          "Filme, Serien, Musik",
          "Schule und Lernen",
        ];
        const B = [35, 70, 40, 45, 30];
        el.innerHTML = `<div class="zeiten">${Z.map((z, i) => `<label for="ze${i}">${z}</label><input id="ze${i}" type="number" min="0" max="1440" step="5" inputmode="numeric" placeholder="Minuten"><span class="balken"><i></i></span>`).join("")}</div><p class="gross" aria-live="polite"></p><p class="mehr"></p><div class="knoepfe"><button type="button" class="hell" data-b>Beispiel einsetzen</button><button type="button" class="hell" data-l>Leeren</button></div>`;
        const I = [...el.querySelectorAll("input")];
        const neu = () => {
          const W = I.map(i => Math.max(0, parseInt(i.value) || 0));
          const s = W.reduce((a, b) => a + b, 0);
          const m = Math.max(60, ...W);
          el.querySelectorAll(".balken i").forEach(
            (b, i) =>
              (b.style.cssText = `width:${(W[i] / m) * 100}%;background:${["#4fc0f5", "#e0527a", "#8a5bd0", "#ff9a2e", "#2c9a4a"][i]}`),
          );
          el.querySelector(".gross").textContent =
            s > 1440
              ? "Ein Tag hat nur 1440 Minuten."
              : `Zusammen: ${s >= 60 ? Math.floor(s / 60) + " h " : ""}${s % 60} min am Tag`;
          el.querySelector(".mehr").textContent =
            s && s <= 1440
              ? `Wäre jeder Tag so, kämen in einem Jahr etwa ${Math.round((s * 365) / 1440)} volle Tage zusammen, mit je 24 Stunden.`
              : "Trag für jede Zeile die Minuten eines Tages ein.";
        };
        I.forEach(i => (i.oninput = neu));
        el.querySelector("[data-b]").onclick = () => {
          I.forEach((x, i) => (x.value = B[i]));
          neu();
        };
        el.querySelector("[data-l]").onclick = () => {
          I.forEach(x => (x.value = ""));
          neu();
        };
        neu();
      },
    },

    feed: {
      titel: "Die App lernt dich kennen",
      bau(el) {
        const T = {
          Sport: [
            "⚽",
            [
              "Traumtor aus 40 Metern",
              "Der verrückteste Skate-Trick",
              "So hältst du jeden Elfmeter",
              "Weltrekord im Seilspringen",
            ],
            "Turnschuhe, nur heute 20 % billiger",
          ],
          Tiere: [
            "🐶",
            [
              "Hund klaut Pausenbrot",
              "Katze gegen Staubsauger",
              "Otter hält Händchen",
              "Papagei lacht wie Oma",
            ],
            "Hundekörbchen in 12 Farben",
          ],
          Spiele: [
            "🎮",
            [
              "Geheimer Gang entdeckt",
              "Level 50 ohne Leben zu verlieren",
              "Die fünf besten Baupläne",
              "Endgegner in 30 Sekunden",
            ],
            "Leuchtende Gaming-Tastatur",
          ],
          Musik: [
            "🎧",
            [
              "Lied des Tages zum Mitsingen",
              "Schlagzeug auf Mülltonnen",
              "So klingt ein Alphorn-Rap",
              "Gitarre lernen in 3 Minuten",
            ],
            "Kabellose Kopfhörer im Angebot",
          ],
          Kochen: [
            "🍝",
            [
              "Nudeln aus dem Wasserkocher",
              "Riesenpizza für 20 Leute",
              "Brot backen ohne Ofen",
              "Die schärfste Soße der Welt",
            ],
            "Pfannen-Set für Anfänger",
          ],
          Wissen: [
            "🔭",
            [
              "Warum ist der Himmel blau?",
              "So schläft eine Giraffe",
              "Ein Tag auf dem Mars",
              "Was ist im Erdkern?",
            ],
            "Teleskop für Einsteiger",
          ],
        };
        let G, n, alt, jetzt, seh;
        el.innerHTML = `<div class="zweispaltig"><div><div class="handy" aria-live="polite"></div><div class="knoepfe"><button type="button" data-a>Anschauen</button><button type="button" class="hell" data-w>Weiterwischen</button></div></div><div><p><b>Das vermutet die App über dich:</b></p><div class="denkt"></div><p class="mehr" aria-live="polite"></p><button type="button" class="hell" data-n>Von vorn</button></div></div>`;
        const $ = s => el.querySelector(s);
        const spitze = () => Object.keys(G).sort((a, b) => G[b] - G[a])[0];
        const zieh = () => {
          const s = Object.values(G).reduce((a, b) => a + b, 0);
          let z = Math.random() * s;
          for (const k in G) {
            if ((z -= G[k]) <= 0) return k;
          }
          return spitze();
        };
        const zeig = () => {
          const w = n && n % 6 == 0 && !jetzt?.ad;
          const k = w ? spitze() : zieh();
          let t;
          if (w) {
            t = T[k][2];
          } else {
            do t = T[k][1][Math.floor(Math.random() * 4)];
            while (t == alt);
          }
          alt = t;
          jetzt = { k, ad: w };
          $(".handy").innerHTML =
            `<small>${w ? "Anzeige" : "Video " + (n + 1)}</small><span>${T[k][0]}</span><b>${t}</b>`;
          const m = Math.max(...Object.values(G));
          const s = Object.values(G).reduce((a, b) => a + b, 0);
          $(".denkt").innerHTML = Object.keys(G)
            .map(
              k =>
                `<div><span>${k}</span><span class="balken"><i style="width:${(G[k] / m) * 100}%;background:${G[k] == m && n ? "#e0527a" : "#8aa4b0"}"></i></span></div>`,
            )
            .join("");
          $(".mehr").innerHTML =
            n < 10
              ? `Sieh dir an, was dir gefällt, und wisch den Rest weg. Noch ${10 - n} Videos bis zur Auswertung.`
              : `Die Chance, dass als Nächstes „${spitze()}“ kommt, liegt jetzt bei <b>${Math.round((G[spitze()] / s) * 100)} %</b>. Am Anfang waren es 17 %.`;
        };
        const tu = f => {
          if (!jetzt.ad) {
            G[jetzt.k] = Math.min(30, Math.max(0.12, G[jetzt.k] * f));
            n++;
          } else {
            jetzt = { ad: 1 };
          }
          zeig();
        };
        const neu = () => {
          G = Object.fromEntries(Object.keys(T).map(k => [k, 1]));
          n = 0;
          jetzt = null;
          zeig();
        };
        $("[data-a]").onclick = () => tu(1.8);
        $("[data-w]").onclick = () => tu(0.55);
        $("[data-n]").onclick = neu;
        neu();
      },
    },

    browser: {
      titel: "Was dein Browser verrät",
      bau(el) {
        const u = navigator.userAgent;
        const t = navigator.maxTouchPoints || 0;
        const os = /Windows/.test(u)
          ? "Windows"
          : /Android/.test(u)
            ? "Android"
            : /iPhone/.test(u)
              ? "iPhone"
              : /iPad/.test(u) || (/Mac/.test(u) && t > 1)
                ? "iPad"
                : /Mac/.test(u)
                  ? "Mac"
                  : /CrOS/.test(u)
                    ? "Chromebook"
                    : /Linux/.test(u)
                      ? "Linux"
                      : "unbekannt";
        const br = /Edg/.test(u)
          ? "Edge"
          : /Firefox|FxiOS/.test(u)
            ? "Firefox"
            : /Chrome|CriOS/.test(u)
              ? "Chrome"
              : /Safari/.test(u)
                ? "Safari"
                : "unbekannt";
        const d = new Date();
        const D = [
          ["Gerät und System", os, "welches Gerät du nutzt"],
          ["Browser", br, "welches Programm du nutzt"],
          ["Bildschirm", `${screen.width} × ${screen.height} Punkte`, "ob Handy, Tablet oder Computer"],
          [
            "Sprachen",
            (navigator.languages || [navigator.language]).slice(0, 3).join(", "),
            "welche Sprachen du sprichst",
          ],
          [
            "Zeitzone",
            Intl.DateTimeFormat().resolvedOptions().timeZone || "unbekannt",
            "in welcher Gegend du bist",
          ],
          ["Touchscreen", t ? "ja" : "nein", "wie du dein Gerät bedienst"],
          ["Prozessorkerne", navigator.hardwareConcurrency || "unbekannt", "wie stark dein Gerät ist"],
          [
            "Design",
            matchMedia("(prefers-color-scheme:dark)").matches ? "dunkel" : "hell",
            "welche Einstellung du magst",
          ],
        ];
        let h = 7;
        for (const c of D.map(x => x[1]).join("|")) h = (h * 31 + c.charCodeAt(0)) >>> 0;
        el.innerHTML = `<div class="tabelle verrat"><table><thead><tr><th scope="col">Angabe</th><th scope="col">bei dir gerade</th><th scope="col">verrät</th></tr></thead><tbody>${D.map(x => `<tr><th scope="row">${x[0]}</th><td><b>${x[1]}</b></td><td>${x[2]}</td></tr>`).join("")}</tbody></table></div><p>Aus allen Angaben zusammen entsteht dein <b>Fingerabdruck</b>: <code class="funk">${h.toString(16).toUpperCase().padStart(8, "0")}</code></p><p class="quelle">Das zeigt dir nur dein eigener Browser an. Diese Seite schickt nichts davon weiter.</p>`;
      },
    },

    selbsttest: {
      titel: "Selbstcheck",
      bau(el, d) {
        let n, s;
        const frage = () => {
          const f = d.fragen[n];
          el.innerHTML = `<p class="stand">Frage ${n + 1} von ${d.fragen.length}</p><p class="gross" aria-live="polite">${f[0]}</p><div class="wege">${f[1].map((a, i) => `<button type="button" data-p="${i}">${a}</button>`).join("")}</div><p class="quelle">Nur du siehst deine Antworten. Sie werden nicht gespeichert.</p>`;
          el.querySelectorAll("[data-p]").forEach(
            b =>
              (b.onclick = () => {
                s += +b.dataset.p;
                n++;
                if (n < d.fragen.length) {
                  frage();
                } else {
                  ende();
                }
              }),
          );
        };
        const ende = () => {
          const e = d.stufen.find(x => s <= x[0]);
          el.innerHTML = `<p class="gross">${e[1]}</p><p>${e[2]}</p><p class="quelle">${d.hinweis}</p><div class="knoepfe"><button type="button" class="hell">Noch einmal</button></div>`;
          el.querySelector("button").onclick = los;
        };
        const los = () => {
          n = s = 0;
          frage();
        };
        los();
      },
    },

    geschichte: {
      titel: "Entscheide selbst",
      bau(el, d) {
        const E = Object.keys(d).filter(k => d[k].ende);
        const da = new Set();
        const zeig = k => {
          const s = d[k];
          if (s.ende) da.add(k);
          el.innerHTML = `<div class="szene" aria-live="polite">${s.t}</div>${s.ende ? `<p class="ausgang ${s.ende}">${{ gut: "Gut gelöst!", mittel: "Das geht noch besser.", schlecht: "So wird es schlimmer." }[s.ende]}</p><p>${s.w}</p><div class="knoepfe"><button type="button" data-z="start">Noch einmal entscheiden</button><span>Enden entdeckt: ${da.size} von ${E.length}</span></div>` : `<div class="wege">${s.w.map(([t, z]) => `<button type="button" data-z="${z}">${t}</button>`).join("")}</div>`}`;
          el.querySelectorAll("[data-z]").forEach(
            b =>
              (b.onclick = () => {
                zeig(b.dataset.z);
                dispatchEvent(new Event("resize"));
              }),
          );
        };
        zeig("start");
      },
    },

    wortmaschine: {
      titel: "Die Wortmaschine",
      bau(el, d) {
        const N = {};
        const satz = d.texte.map(t => [...t.replace(/([.?!])$/, " $1").split(" ")]);
        for (const s of satz) {
          for (let i = 0; i < s.length; i++) {
            for (const k of [s.slice(Math.max(0, i - 2), i).join(" "), "~" + (s[i - 1] || "")]) {
              N[k] ??= {};
              N[k][s[i]] = (N[k][s[i]] || 0) + 1;
            }
          }
        }
        let W = [];
        const naechste = () =>
          Object.entries(N[W.slice(-2).join(" ")] || N["~" + (W[W.length - 1] || "")] || { ".": 1 }).sort(
            (a, b) => b[1] - a[1],
          );
        const fertig = () => /^[.?!]$/.test(W[W.length - 1] || "") || W.length > 25;
        el.innerHTML = `<p class="gross satz" aria-live="polite"></p><p class="frag"></p><div class="wege quer"></div><div class="knoepfe"><button type="button" data-a>Maschine schreiben lassen</button><button type="button" class="hell" data-n>Neuer Satz</button></div><details><summary>Daraus hat die Maschine gelernt</summary><p class="lern">${d.texte.join(" ")}</p></details>`;
        const $ = s => el.querySelector(s);
        const zeig = () => {
          $(".satz").textContent = (W.join(" ") || "…").replace(/ ([.?!])$/, "$1");
          const K = naechste();
          const s = K.reduce((a, b) => a + b[1], 0);
          $(".frag").textContent = fertig()
            ? "Der Satz ist fertig. Stimmt er auch?"
            : W.length
              ? "Welches Wort kommt als Nächstes? So oft stand es in den Lerntexten an dieser Stelle:"
              : "Womit soll der Satz beginnen?";
          $(".wege").innerHTML = fertig()
            ? ""
            : K.slice(0, 5)
                .map(
                  ([w, z]) =>
                    `<button type="button">${w == "." ? "Punkt, Satz zu Ende" : w} <small>${Math.round((z / s) * 100)} %</small></button>`,
                )
                .join("");
          $(".wege")
            .querySelectorAll("button")
            .forEach(
              (b, i) =>
                (b.onclick = () => {
                  W.push(K[i][0]);
                  zeig();
                }),
            );
          $("[data-a]").disabled = fertig();
        };
        $("[data-a]").onclick = () => {
          while (!fertig()) {
            const K = naechste();
            let z = Math.random() * K.reduce((a, b) => a + b[1], 0);
            W.push(K.find(k => (z -= k[1]) <= 0)[0]);
          }
          zeig();
        };
        $("[data-n]").onclick = () => {
          W = [];
          zeig();
        };
        zeig();
      },
    },

    post: {
      titel: "Post-Werkstatt",
      bau(el) {
        const M = [
          "Lama im Klassenzimmer",
          "Ufo über der Schule",
          "Blaue Nudeln in der Mensa",
          "Aufzug zum Strand",
          "Faultier gewinnt Wettlauf",
          "Ameisen tragen die Schule weg",
        ];
        let bild = null;
        el.innerHTML = `<div class="werkstatt"><canvas width="900" height="1180" role="img" aria-label="Vorschau deines Posts"></canvas><div>
  <label>Erfundener Kanalname<input type="text" maxlength="22" data-f="kanal" value="Dschungelfunk 24"></label><label>Euer Text<textarea rows="3" maxlength="140" data-f="text">Unglaublich! Seit heute wohnt ein Lama in der 8. Klasse. 9 von 10 Experten sagen: Es rechnet besser als wir!</textarea></label>
  <label>Zwei erfundene Kommentare<input type="text" maxlength="42" data-f="k1" value="Wusste ich schon immer!"></label><input type="text" maxlength="42" data-f="k2" value="SOFORT TEILEN!!!" aria-label="Zweiter Kommentar">
  <label>Bild<select data-f="motiv">${M.map((m, i) => `<option value="${i + 1}">${m}</option>`).join("")}</select></label><label>oder ein eigenes Bild<input type="file" accept="image/*"></label>
  <div class="knoepfe"><button type="button" data-s>Bild speichern</button></div><p class="quelle" role="status">Das Bild bleibt auf deinem Gerät.</p></div></div>`;
        const $ = s => el.querySelector(s);
        const c = $("canvas");
        const x = c.getContext("2d");
        const w = n => $(`[data-f=${n}]`).value;
        const F = (g, f) => {
          x.font = `${g} ${f}px Poppins, sans-serif`;
        };
        const um = (t, b, z) => {
          const Z = [];
          let a = "";
          for (const o of t.split(/\s+/)) {
            const v = a ? a + " " + o : o;
            if (x.measureText(v).width > b && a) {
              Z.push(a);
              a = o;
            } else {
              a = v;
            }
          }
          Z.push(a);
          return Z.slice(0, z);
        };
        const male = () => {
          x.fillStyle = "#fff";
          x.fillRect(0, 0, 900, 1180);
          x.fillStyle = "#8a5bd0";
          x.beginPath();
          x.arc(70, 62, 40, 0, 7);
          x.fill();
          x.fillStyle = "#fff";
          x.textAlign = "center";
          F(700, 44);
          x.fillText((w("kanal").trim()[0] || "?").toUpperCase(), 70, 78);
          x.textAlign = "left";
          x.fillStyle = "#111";
          F(700, 36);
          x.fillText(w("kanal"), 130, 60);
          x.fillStyle = "#5d6b75";
          F(500, 26);
          x.fillText("vor 5 Minuten", 130, 96);
          x.fillStyle = "#d8e6ee";
          x.fillRect(0, 125, 900, 560);
          if (bild) {
            const f = Math.max(900 / bild.width, 560 / bild.height);
            const b = 900 / f;
            const h = 560 / f;
            x.drawImage(bild, (bild.width - b) / 2, (bild.height - h) / 2, b, h, 0, 125, 900, 560);
          }
          x.save();
          x.translate(610, 585);
          x.rotate(-0.16);
          x.strokeStyle = x.fillStyle = "#c4281c";
          x.lineWidth = 10;
          F(700, 76);
          const s = x.measureText("ERFUNDEN").width;
          x.globalAlpha = 0.85;
          x.fillStyle = "#fff";
          x.fillRect(-s / 2 - 26, -70, s + 52, 104);
          x.globalAlpha = 1;
          x.fillStyle = "#c4281c";
          x.strokeRect(-s / 2 - 26, -70, s + 52, 104);
          x.textAlign = "center";
          x.fillText("ERFUNDEN", 0, 10);
          x.restore();
          x.fillStyle = "#111";
          F(500, 34);
          um(w("text"), 830, 5).forEach((z, i) => x.fillText(z, 36, 738 + i * 45));
          x.fillStyle = "#5d6b75";
          x.fillRect(36, 965, 828, 2);
          x.fillStyle = "#111";
          ["k1", "k2"].forEach((k, i) => {
            F(700, 29);
            const n = ["pausenbrot_7", "nudelfan"][i];
            x.fillText(n, 36, 1010 + i * 46);
            const b = x.measureText(n + " ").width;
            F(500, 29);
            x.fillText(w(k), 36 + b + 6, 1010 + i * 46, 830 - b);
          });
          x.fillStyle = "#c4281c";
          x.fillRect(0, 1105, 900, 75);
          x.fillStyle = "#fff";
          F(700, 30);
          x.textAlign = "center";
          x.fillText("Erfundene Meldung aus dem Unterricht. Nicht teilen!", 450, 1153);
          x.textAlign = "left";
        };
        const motiv = () => {
          const b = new Image();
          b.onload = () => {
            bild = b;
            male();
          };
          b.src = `bilder/informatik/i19-motiv-${w("motiv")}.svg`;
        };
        el.querySelectorAll("[data-f]").forEach(f =>
          f.addEventListener(f.tagName == "SELECT" ? "change" : "input", () =>
            f.dataset.f == "motiv" ? motiv() : male(),
          ),
        );
        $("[type=file]").onchange = e => {
          const f = e.target.files[0];
          if (!f) return;
          const b = new Image();
          b.onload = () => {
            bild = b;
            male();
          };
          b.onerror = () =>
            ($(".quelle").textContent =
              "Dieses Bild lässt sich nicht öffnen. Versuch es mit einer JPG- oder PNG-Datei.");
          b.src = URL.createObjectURL(f);
        };
        $("[data-s]").onclick = () => {
          male();
          c.toBlob(b => {
            const a = document.createElement("a");
            const d = new Date();
            a.href = URL.createObjectURL(b);
            a.download = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}_FakeNews_EureNamen.png`;
            a.click();
            $(".quelle").textContent = "Gespeichert. Das Bild liegt bei deinen Downloads.";
          });
        };
        motiv();
        document.fonts?.ready.then(male);
      },
    },
  });

  /* ================= Die Spiele der Dschungel-Geschichte ================= */
  const DJ = "bilder/dschungel/";
  const misch = a => STUNDE.misch(a);
  const taste = (g, f) => {
    g.onclick = f;
    g.onkeydown = e => {
      if (e.key != "Enter" && e.key != " ") return;
      e.preventDefault();
      f();
    };
  };

  /* ---------- Cleo schaut in zwei Richtungen ---------- */
  SPIELKASTEN("w19", "cleo", {
    titel: "Cleo schaut in zwei Richtungen",
    tipps: d => [
      "Eine Chance hilft dir. Ein Risiko kann dir schaden. Zwei Sätze stimmen zwar, sind aber weder das eine noch das andere.",
      el => {
        const f = el.querySelector(".w19-cl").dataset;
        const r = d.runden[f.i];
        return r
          ? `Such den Satz, der so anfängt: „${r[f.was].split(" ").slice(0, 3).join(" ")} …“`
          : "Cleo ist zufrieden.";
      },
    ],
    bau(el, d, gut, k) {
      const R = d.runden;
      let i = 0;
      let was = "chance";
      let fehler = 0;
      el.innerHTML = `<div class="w19-cl"><div class="w19-cl-cleo"><svg viewBox="0 0 190 175" role="img" aria-label="Chamäleon Cleo"><image href="${DJ}cleo-leer.svg" width="190" height="175"/>${[46.7, 113.3].map(x => `<g class="auge" style="--mx:${x}px"><circle cx="${x}" cy="52.7" r="11.500"/><circle class="pupille" cx="${x}" cy="52.7" r="5"/></g>`).join("")}</svg><p class="w19-cl-schild"><span class="chance">Chance</span><span class="risiko">Risiko</span></p></div><div class="w19-cl-rechts"><h4></h4><div class="w19-cl-karten"></div></div>${k.fuss(R.length, "")}</div>`;
      const q = s => el.querySelector(s);
      const frage = () =>
        k.melde(
          was == "chance"
            ? "Cleos linkes Auge sucht eine <b>Chance</b>."
            : "Jetzt das rechte Auge: Wo ist das <b>Risiko</b>?",
        );
      const runde = () => {
        was = "chance";
        Object.assign(q(".w19-cl").dataset, { i, was });
        q("h4").textContent = R[i].t;
        const A = misch(["chance", "risiko", "sonst0", "sonst1"]);
        q(".w19-cl-karten").innerHTML = A.map(
          a =>
            `<button type="button" data-a="${a}">${a.startsWith("sonst") ? R[i].sonst[+a[5]] : R[i][a]}</button>`,
        ).join("");
        q(".w19-cl-karten")
          .querySelectorAll("button")
          .forEach(b => (b.onclick = () => klick(b)));
        frage();
      };
      const klick = b => {
        const a = b.dataset.a;
        if (a != was) {
          fehler++;
          b.classList.add("wackel");
          k.warte(320, () => b.classList.remove("wackel"));
          return k.melde(
            a.startsWith("sonst")
              ? "Das stimmt, hilft aber niemandem und schadet auch niemandem."
              : was == "chance"
                ? "Das ist eher das Risiko. Gesucht ist zuerst die Chance."
                : "Das war die Chance. Jetzt ist das Risiko dran.",
            "nein",
          );
        }
        b.classList.add(was);
        b.disabled = true;
        if (was == "chance") {
          was = "risiko";
          q(".w19-cl").dataset.was = was;
          return frage();
        }
        i++;
        k.stand(i);
        q(".w19-cl").dataset.was = "beide";
        q(".w19-cl-karten")
          .querySelectorAll("button")
          .forEach(x => (x.disabled = true));
        if (i == R.length) {
          q(".w19-cl").dataset.i = -1;
          k.melde(`${k.sterne(1 - fehler / (R.length * 2))} ${d.ende || ""}`, "ja");
          return gut();
        }
        k.melde("Beides gefunden!", "ja");
        k.weiter("Weiter", runde);
      };
      runde();
    },
  });

  /* ---------- Gino prüft mit fünf Zehen ---------- */
  const ZEHEN = ["Wer?", "Was?", "Wann?", "Woher?", "Wer noch?"];
  SPIELKASTEN("w19", "gecko", {
    titel: "Gino prüft mit fünf Zehen",
    tipps: d => [
      "Klicke nacheinander auf alle fünf Zehen. Lies, was Gino herausgefunden hat, und entscheide: Passt das, oder ist es verdächtig?",
      el => {
        const p = d.posts[el.querySelector(".w19-ge").dataset.i];
        if (!p) return "Gino ist fertig.";
        return `Verdächtig sind hier: ${
          p.funde
            .map((f, i) => (f[1] ? "" : ZEHEN[i]))
            .filter(Boolean)
            .join(" ") || "keine, alles passt"
        }`;
      },
      "Schon ein einziger verdächtiger Zeh kann reichen. Dann heißt es: Finger weg!",
    ],
    bau(el, d, gut, k) {
      const P = d.posts;
      // [x, y] der Zehenspitzen
      const Z = [
        [46, 138],
        [92, 66],
        [160, 38],
        [228, 66],
        [274, 138],
      ];
      let i = 0;
      let fehler = 0;
      let zeh = -1;
      let S;
      el.innerHTML = `<div class="w19-ge"><div class="w19-ge-links"><div class="w19-post"></div><div class="w19-ge-fund" aria-live="polite"></div></div><svg viewBox="0 0 320 250" class="w19-ge-fuss"><path class="haut dick" d="M160 260V196"/>${Z.map(([x, y]) => `<path class="rand" d="M160 192L${x} ${y}"/>`).join("")}${Z.map(([x, y]) => `<path class="haut" d="M160 192L${x} ${y}"/>`).join("")}<circle class="ballen" cx="160" cy="194" r="33"/>${Z.map(
        ([x, y], j) =>
          `<g role="button" tabindex="0" data-j="${j}" aria-label="${ZEHEN[j]}"><circle cx="${x}" cy="${y}" r="37"/><path d="M${x - 22} ${y - 19}h44M${x - 26} ${y + 20}h52"/>${j < 4 ? `<text x="${x}" y="${y + 6}">${ZEHEN[j]}</text>` : `<text x="${x}" y="${y - 2}">Wer</text><text x="${x}" y="${y + 14}">noch?</text>`}</g>`,
      ).join("")}</svg>${k.fuss(P.length, "")}</div>`;
      const q = s => el.querySelector(s);
      const G = [...el.querySelectorAll("[data-j]")];
      const offen = () => S.filter(s => !s).length;
      const post = () => {
        const p = P[i];
        q(".w19-ge").dataset.i = i;
        q(".w19-post").innerHTML =
          `<p class="w19-post-kopf"><i aria-hidden="true">${p.kanal[0].toUpperCase()}</i><b>${p.kanal}</b><small>${p.zeit}</small></p><p class="w19-post-text">${p.text}</p>${p.bild ? `<p class="w19-post-bild" aria-hidden="true">${p.bild}</p>` : ""}`;
        S = Array(5).fill(0);
        zeh = -1;
        G.forEach(g => (g.setAttribute("class", ""), g.setAttribute("aria-label", ZEHEN[+g.dataset.j])));
        q(".w19-ge-fund").innerHTML = "";
        k.melde("Klicke auf einen Zeh. Gino sagt dir, was er herausgefunden hat.");
      };
      const zeigFund = () => {
        q(".w19-ge-fund").innerHTML =
          `<p><b>${ZEHEN[zeh]}</b> ${P[i].funde[zeh][0]}</p><div class="sp-wahl"><button type="button" data-u="1">passt</button><button type="button" data-u="0">verdächtig</button></div>`;
        q(".w19-ge-fund")
          .querySelectorAll("button")
          .forEach(b => (b.onclick = () => urteil(+b.dataset.u)));
        G.forEach((g, j) => g.classList.toggle("an", j == zeh));
        k.passt();
      };
      const urteil = u => {
        const f = P[i].funde[zeh];
        if (u != f[1]) {
          fehler++;
          return k.melde(
            f[1]
              ? "Schau noch einmal hin. Daran ist nichts faul."
              : "Vorsicht! Genau das sollte dich stutzig machen.",
            "nein",
          );
        }
        S[zeh] = 1;
        G[zeh].classList.add(u ? "gut" : "faul");
        G[zeh].classList.remove("an");
        G[zeh].setAttribute("aria-label", `${ZEHEN[zeh]} ${u ? "passt" : "verdächtig"}`);
        q(".w19-ge-fund").innerHTML = "";
        if (offen()) return k.melde(u ? "Stimmt, das passt." : "Gut aufgepasst, das ist verdächtig.", "ja");
        k.melde("Alle fünf Zehen sind geprüft.");
        q(".w19-ge-fund").innerHTML =
          '<p><b>Dein Urteil:</b> Kannst du dem Post glauben?</p><div class="sp-wahl"><button type="button" data-e="1">Glaubhaft</button><button type="button" data-e="0">Finger weg!</button></div>';
        q(".w19-ge-fund")
          .querySelectorAll("button")
          .forEach(b => (b.onclick = () => schluss(+b.dataset.e)));
        k.passt();
      };
      const schluss = e => {
        const p = P[i];
        if (!!e != p.echt) {
          fehler++;
          return k.melde(
            p.echt
              ? "Kein einziger Zeh hat gejuckt. Dann darfst du es glauben."
              : "Mindestens ein Zeh war verdächtig. Das reicht.",
            "nein",
          );
        }
        q(".w19-ge-fund").innerHTML = "";
        i++;
        k.stand(i);
        if (i == P.length) {
          q(".w19-ge").dataset.i = -1;
          k.melde(`${p.warum} ${k.sterne(1 - fehler / (P.length * 4))} ${d.ende || ""}`, "ja");
          return gut();
        }
        k.melde(p.warum, "ja");
        k.weiter("Nächster Post", post);
      };
      G.forEach((g, j) =>
        taste(g, () => {
          if (S[j] || !offen()) return;
          zeh = j;
          zeigFund();
        }),
      );
      post();
    },
  });

  /* ---------- Eugens Tricks im Zeitungsartikel ---------- */
  SPIELKASTEN("w19", "tricks", {
    titel: "Eugens Tricks",
    tipps: d => [
      "Klicke zuerst auf eine gelbe Stelle im Artikel und dann rechts auf den passenden Trick.",
      el => {
        const m = el.querySelector("mark.an") || el.querySelector("mark:not(.da)");
        return m
          ? `„${m.textContent.trim()}“ gehört zu: ${d.tricks[m.dataset.t][0]}.`
          : "Alle Tricks sind entlarvt.";
      },
    ],
    bau(el, d, gut, k) {
      let da = 0;
      let fehler = 0;
      let an = null;
      el.innerHTML = `<div class="w19-tr"><article class="w19-blatt"><p class="w19-blatt-kopf">Das Wandelnde Blatt</p><p class="w19-blatt-datum">${d.datum || "Die Zeitung aus dem Dschungel"}</p><h4>${d.titel}</h4>${d.bild ? `<figure><img src="${d.bild}" alt="${d.alt || ""}"><figcaption>${d.bildtext || ""}</figcaption></figure>` : ""}${d.text.map(t => `<p>${t}</p>`).join("")}</article><div class="w19-tr-liste" role="group" aria-label="Tricks">${misch(
        d.tricks.map((_, j) => j),
      )
        .map(j => `<button type="button" data-n="${j}" disabled>${d.tricks[j][0]}</button>`)
        .join("")}</div>${k.fuss(d.tricks.length, "Klicke auf eine gelbe Stelle.")}</div>`;
      const M = [...el.querySelectorAll("mark")];
      const B = [...el.querySelectorAll("[data-n]")];
      M.forEach(m => {
        m.tabIndex = 0;
        m.setAttribute("role", "button");
        taste(m, () => {
          if (m.classList.contains("da")) return;
          an = m;
          M.forEach(x => x.classList.toggle("an", x == m));
          B.forEach(b => (b.disabled = b.classList.contains("weg")));
          k.melde("Welcher Trick steckt dahinter?");
        });
      });
      B.forEach(
        b =>
          (b.onclick = () => {
            if (!an) return;
            const [name, satz] = d.tricks[an.dataset.t];
            if (b.dataset.n != an.dataset.t) {
              fehler++;
              b.classList.add("wackel");
              k.warte(320, () => b.classList.remove("wackel"));
              return k.melde(
                `„${b.textContent}“ passt hier nicht. Lies die Stelle noch einmal genau.`,
                "nein",
              );
            }
            an.classList.remove("an");
            an.classList.add("da");
            an.dataset.name = name;
            an.removeAttribute("tabindex");
            b.classList.add("weg");
            B.forEach(x => (x.disabled = true));
            an = null;
            da++;
            k.stand(da);
            if (da < M.length) return k.melde(`<b>${name}:</b> ${satz}`, "ja");
            k.melde(
              `<b>${name}:</b> ${satz} ${k.sterne(1 - fehler / (M.length * 1.5))} ${d.ende || ""}`,
              "ja",
            );
            gut();
          }),
      );
    },
  });

  /* ---------- Raus aus der Kannenpflanze ---------- */
  SPIELKASTEN("w19", "leiter", {
    titel: "Raus aus der Kanne",
    tipps: () => [
      "Frag dich bei jeder Karte: Schaut Flo danach seltener aufs Handy?",
      "Gute Regeln sind einfach und ehrlich. Vorsätze, die man heimlich bricht, helfen nicht.",
    ],
    bau(el, d, gut, k) {
      const N = d.karten.filter(x => x[1]).length;
      const K = misch(d.karten);
      let stufe = 0;
      let da = 0;
      let fehler = 0;
      const sprosse = j => 286 - (j * 150) / (N - 1);
      el.innerHTML = `<div class="w19-le"><svg viewBox="0 0 300 330" class="w19-le-bild" role="img"><image href="${DJ}kanne-schnitt.svg" width="300" height="330"/><g class="w19-le-sprossen"></g><g class="w19-le-flo"><image href="${DJ}flo-kanne.svg" x="90" y="-114" width="120" height="118"/></g></svg><div class="w19-le-rechts"><p class="w19-le-karte" aria-live="polite"></p><div class="sp-wahl"><button type="button" data-h="1">Das hilft</button><button type="button" data-h="0">Hilft nicht</button></div></div>${k.fuss(K.length, "")}</div>`;
      const q = s => el.querySelector(s);
      const B = [...el.querySelectorAll("[data-h]")];
      const zeig = () => {
        q(".w19-le-sprossen").innerHTML = Array.from(
          { length: stufe },
          (_, j) => `<path d="M104 ${sprosse(j)}H196"/>`,
        ).join("");
        const y = stufe == N ? 108 : stufe ? sprosse(stufe - 1) : 310;
        q(".w19-le-flo").style.transform = `translateY(${y}px)`;
        q(".w19-le-bild").setAttribute(
          "aria-label",
          stufe == N ? "Flo ist draußen" : `Flo steht auf Sprosse ${stufe} von ${N}`,
        );
      };
      const karte = () => {
        B.forEach(b => (b.disabled = false));
        q(".w19-le-karte").innerHTML = K[0][0];
        k.melde("Schaut Flo dann seltener aufs Handy?");
      };
      B.forEach(
        b =>
          (b.onclick = () => {
            const [, h, satz] = K[0];
            B.forEach(x => (x.disabled = true));
            if (+b.dataset.h != h) {
              fehler++;
              K.push(K.shift()); // die Karte kommt später noch einmal
              q(".w19-le-karte").classList.add("wackel");
              k.warte(320, () => q(".w19-le-karte").classList.remove("wackel"));
              k.melde(satz, "nein");
              return k.weiter("Weiter", karte);
            }
            K.shift();
            da++;
            stufe += h;
            zeig();
            k.stand(da);
            if (K.length) {
              k.melde(satz, "ja");
              return k.weiter("Nächste Karte", karte);
            }
            q(".w19-le-karte").innerHTML = "Flo ist wieder draußen!";
            k.melde(`${satz} ${k.sterne(1 - fehler / d.karten.length)} ${d.ende || ""}`, "ja");
            gut();
          }),
      );
      zeig();
      karte();
    },
  });

  /* ---------- Radas Netz: Cookies ---------- */
  SPIELKASTEN("w19", "netz", {
    titel: "Radas Netz",
    tipps: () => [
      "Schau nach jedem Besuch in Radas Notizbuch. Dieselbe Nummer heißt: Rada weiß, dass du es bist.",
      "Mit Cookies erkennt Rada dich wieder und verbindet deine Besuche. Ohne Cookies bist du jedes Mal ein neuer Besucher.",
    ],
    bau(el, d, gut, k) {
      const S = d.seiten;
      const nr = () => zufall(1000, 9999);
      // Plätze der sechs Seiten rund um Rada, in Prozent
      const O = S.map((_, i) => {
        const w = ((i * 60 - 90) * Math.PI) / 180;
        return [50 + 38 * Math.cos(w), 50 + 38 * Math.sin(w)];
      });
      let id = nr();
      let teil = 1;
      let an = true;
      let N = []; // Notizbuch: { id, s: [Seiten] }
      let besuche = [];
      let fehler = 0;
      const speichen = Array.from({ length: 12 }, (_, i) => {
        const w = (i * Math.PI) / 6;
        return `M50 50L${(50 + 49 * Math.cos(w)).toFixed(1)} ${(50 + 49 * Math.sin(w)).toFixed(1)}`;
      }).join("");
      const ring = r =>
        `M${Array.from({ length: 12 }, (_, i) => `${(50 + r * Math.cos((i * Math.PI) / 6)).toFixed(1)} ${(50 + r * Math.sin((i * Math.PI) / 6)).toFixed(1)}`).join("L")}Z`;
      el.innerHTML = `<div class="w19-ne"><div class="w19-ne-netz"><svg viewBox="0 0 100 100" aria-hidden="true"><path class="faden" d="${speichen}${[12, 21, 30, 40, 49].map(ring).join("")}"/><g class="spur"></g></svg><img src="${DJ}rada.svg" alt="Spinne Rada mit Notizbuch">${S.map((s, i) => `<button type="button" data-i="${i}" style="left:${O[i][0]}%;top:${O[i][1]}%"><span aria-hidden="true">${s[1]}</span>${s[0]}</button>`).join("")}</div><div class="w19-ne-rechts"><p class="w19-ne-cookies"><button type="button" role="switch" aria-checked="true">Tracking-Cookies erlaubt</button></p><div class="w19-ne-fenster" aria-live="polite">Du bist noch auf keiner Seite.</div><div class="w19-ne-buch"><b>Radas Notizbuch</b><ul></ul></div><div class="w19-ne-frage"></div></div>${k.fuss(4, "")}</div>`;
      const q = s => el.querySelector(s);
      const B = [...el.querySelectorAll("[data-i]")];
      const schalter = q("[role=switch]");
      const buch = () => {
        q(".w19-ne-buch ul").innerHTML =
          N.slice(-4)
            .map(
              n =>
                `<li><b>Besucher ${n.id}</b>${n.s.length > 1 ? `: mag ${n.s.map(i => S[i][2]).join(", ")}` : `: war bei „${S[n.s[0]][0]}“`}</li>`,
            )
            .join("") || "<li>Noch leer.</li>";
        q(".spur").innerHTML = N.map(n =>
          n.s.length > 1
            ? `<path d="M${n.s.map(i => O[i].map(z => z.toFixed(1)).join(" ")).join("L")}M50 50L${n.s.map(i => O[i].map(z => z.toFixed(1)).join(" ")).join("M50 50L")}"/>`
            : `<path class="einzeln" d="M50 50L${O[n.s[0]].map(z => z.toFixed(1)).join(" ")}"/>`,
        ).join("");
      };
      const frage = (t, A, richtig, f) => {
        B.forEach(b => (b.disabled = true));
        q(".w19-ne").classList.add("fragt");
        q(".w19-ne-frage").innerHTML = `<p><b>${t}</b></p>${misch(A.map((_, i) => i))
          .map(i => `<button type="button" data-a="${i}">${A[i][0]}</button>`)
          .join("")}`;
        q(".w19-ne-frage")
          .querySelectorAll("button")
          .forEach(
            b =>
              (b.onclick = () => {
                if (+b.dataset.a != richtig) {
                  fehler++;
                  b.disabled = true;
                  return k.melde(A[b.dataset.a][1], "nein");
                }
                q(".w19-ne-frage").innerHTML = "";
                f(A[richtig][1]);
              }),
          );
        k.passt();
      };
      const frei = () => {
        B.forEach(b => (b.disabled = false));
        schalter.disabled = teil != 3;
        q(".w19-ne").classList.remove("fragt");
        q(".w19-ne").dataset.teil = teil;
      };
      const besuch = i => {
        let ad = "Waschmittel, wie alle anderen auch";
        if (an) {
          let n = N.find(x => x.id == id);
          const v = n?.s.filter(x => x != i) || [];
          if (v.length) ad = `${S[v[v.length - 1]][3]}, denn du warst vorher bei „${S[v[v.length - 1]][0]}“`;
          if (!n) N.push((n = { id, s: [] }));
          if (!n.s.includes(i)) n.s.push(i);
        } else N.push({ id: nr(), s: [i] });
        if (!besuche.includes(i)) besuche.push(i);
        q(".w19-ne-fenster").innerHTML = `<b>${S[i][1]} ${S[i][0]}</b><br>Werbung hier: ${ad}.`;
        buch();
        if (besuche.length < 3)
          return k.melde(
            `Noch ${3 - besuche.length == 1 ? "eine Seite" : "zwei Seiten"}. Achte auf die Werbung und auf das Notizbuch.`,
          );
        if (teil == 1) {
          k.stand(1);
          const [, b, c] = besuche;
          k.melde("Drei Besuche, eine Nummer. Beantworte rechts die Frage.");
          frage(
            `Warum siehst du bei „${S[c][0]}“ Werbung für „${S[b][3]}“?`,
            [
              [
                "Rada hat mich an meiner Nummer wiedererkannt.",
                "Genau. Auf allen Seiten steckt dieselbe Werbefirma, und das Cookie verrät ihr deine Nummer.",
              ],
              [
                "Diese Werbung sehen dort alle.",
                "Nein. Wer zuerst auf dieser Seite war, sieht etwas anderes.",
              ],
              [
                "Mein Computer hört mir zu.",
                "Dafür braucht Rada kein Mikrofon. Schau auf die Nummer im Notizbuch.",
              ],
            ],
            0,
            t => {
              k.stand(2);
              teil = 3;
              besuche = [];
              k.melde(`${t}`, "ja");
              k.weiter("Und ohne Cookies?", () => {
                frei();
                q(".w19-ne-fenster").innerHTML = "Zeit für einen Versuch.";
                k.melde("Schalte die Cookies aus und besuche wieder drei Seiten.");
              });
            },
          );
        } else {
          k.stand(3);
          k.melde("Schau genau ins Notizbuch und beantworte die Frage.");
          frage(
            "Was weiß Rada jetzt über dich?",
            [
              [
                "Nur einzelne Besuche, die sie nicht verbinden kann.",
                "Richtig. Jeder Besuch hat eine andere Nummer. Was sie früher notiert hat, behält sie aber.",
              ],
              [
                "Gar nichts mehr, das alte Notizbuch ist gelöscht.",
                "Leider nein. Du löschst nur die Cookies in deinem Browser. Radas alte Notizen bleiben.",
              ],
              ["Genauso viel wie vorher.", "Vergleiche die Nummern: Vorhin war es immer dieselbe."],
            ],
            0,
            t => {
              k.stand(4);
              k.melde(`${t} ${k.sterne(1 - fehler / 4)} ${d.ende || ""}`, "ja");
              gut();
            },
          );
        }
      };
      B.forEach(
        b =>
          (b.onclick = () =>
            teil == 3 && an ? k.melde("Schalte zuerst die Cookies aus.", "nein") : besuch(+b.dataset.i)),
      );
      schalter.onclick = () => {
        an = !an;
        schalter.setAttribute("aria-checked", an);
        schalter.textContent = an ? "Tracking-Cookies erlaubt" : "Tracking-Cookies aus";
        if (!an) id = nr();
        k.melde(an ? "Schalte die Cookies aus." : "Aus! Besuche jetzt wieder drei Seiten.");
      };
      buch();
      frei();
      k.melde("Besuche drei verschiedene Seiten.");
    },
  });

  /* ---------- Admin der Affenbande ---------- */
  SPIELKASTEN("w19", "admin", {
    titel: "Du bist Admin",
    tipps: d => [
      "Frag dich: Hat jemand etwas von der Nachricht? Tut sie jemandem weh? Verletzt sie ein Recht?",
      el => {
        const n = d.nachrichten[el.querySelector(".w19-ad").dataset.i];
        return n ? `Hier passt: „${d.wahl[n.soll]}“.` : "Im Chat ist Ruhe.";
      },
    ],
    bau(el, d, gut, k) {
      const M = d.nachrichten;
      let i = 0;
      let stimmung = 40;
      let fehler = 0;
      const schritt = 60 / M.length;
      el.innerHTML = `<div class="w19-ad"><div class="w19-ad-kopf"><img src="${DJ}bande.svg" alt=""><b>${d.gruppe}</b><span class="w19-ad-stimmung"><i></i></span></div><ol class="w19-ad-chat" aria-live="polite"></ol><div class="sp-wahl w19-ad-wahl">${d.wahl.map((w, j) => `<button type="button" data-w="${j}">${w}</button>`).join("")}</div>${k.fuss(M.length, "Was machst du mit dieser Nachricht?")}</div>`;
      const q = s => el.querySelector(s);
      const B = [...el.querySelectorAll("[data-w]")];
      const L = q(".w19-ad-chat");
      const zeig = () => {
        q(".w19-ad-stimmung").style.setProperty("--s", stimmung + "%");
        q(".w19-ad-stimmung").title = `Stimmung: ${Math.round(stimmung)} Prozent`;
      };
      const neu = () => {
        const m = M[i];
        q(".w19-ad").dataset.i = i;
        const li = document.createElement("li");
        li.className = "neu";
        li.innerHTML = `<img src="${DJ}affe-${m.von.toLowerCase()}.svg" alt=""><p><b>${m.von}</b><small>${m.zeit}</small><br><span>${m.t}</span></p>`;
        L.append(li);
        // Alte Nachrichten wandern oben hinaus, damit keine halb abgeschnitten ist
        const hoch = () => [...L.children].reduce((h, x) => h + x.offsetHeight + 8, 16);
        while (L.children.length > 1 && hoch() > L.clientHeight) L.firstChild.remove();
        B.forEach(b => (b.disabled = false));
        k.passt();
      };
      B.forEach(
        b =>
          (b.onclick = () => {
            const m = M[i];
            const w = +b.dataset.w;
            if (w != m.soll) {
              fehler++;
              stimmung = Math.max(8, stimmung - 6);
              zeig();
              b.disabled = true;
              return k.melde(
                m.nein?.[w] || "Das macht die Stimmung nicht besser. Überleg noch einmal.",
                "nein",
              );
            }
            stimmung = Math.min(100, stimmung + schritt + (stimmung < 40 ? 6 : 0));
            const li = L.lastChild;
            li.className = ["ok", "sanft", "fort"][w];
            if (w == 2) li.querySelector("span").textContent = "Nachricht gelöscht";
            if (m.danach) li.querySelector("p").insertAdjacentHTML("beforeend", `<em>${m.danach}</em>`);
            i++;
            k.stand(i);
            B.forEach(x => (x.disabled = true));
            if (i == M.length) {
              stimmung = 100;
              zeig();
              q(".w19-ad").dataset.i = -1;
              k.melde(`${m.warum} ${k.sterne(1 - fehler / M.length)} ${d.ende || ""}`, "ja");
              return gut();
            }
            zeig();
            k.melde(m.warum, "ja");
            k.weiter("Nächste Nachricht", () => {
              k.melde("Was machst du mit dieser Nachricht?");
              neu();
            });
          }),
      );
      zeig();
      neu();
    },
  });

  /* ---------- Teamtext: gemeinsam an einem Dokument ---------- */
  SPIELKASTEN("w19", "teamtext", {
    titel: "Alle schreiben gleichzeitig",
    tipps: () => [
      "Wer mitschreiben soll, braucht das Recht „bearbeiten“. Wer nur lesen soll, bekommt „ansehen“.",
      "Im Verlauf suchst du die letzte Fassung, in der noch alles da war.",
      "Bist du dir bei einem Satz von anderen nicht sicher, schreib einen Kommentar.",
    ],
    bau(el, d, gut, k) {
      const FARBE = { Rot: "#d8342a", Blau: "#1d7ca1", Gelb: "#e09a00" };
      let fehler = 0;
      el.innerHTML = `<div class="w19-te"><div class="w19-te-doc"><p class="w19-te-leiste"><b>${d.name}</b><span>${Object.keys(
        FARBE,
      )
        .map(f => `<img src="${DJ}ameise-${f.toLowerCase()}.svg" alt="Ameise ${f}" title="Ameise ${f}">`)
        .join(
          "",
        )}</span></p><div class="w19-te-text">${d.absaetze.map(([wer, t], i) => `<p data-p="${i}" style="--f:${FARBE[wer]}" data-wer="${wer}">${t}</p>`).join("")}</div></div><div class="w19-te-feld" aria-live="polite"></div>${k.fuss(4, "")}</div>`;
      const q = s => el.querySelector(s);
      const feld = q(".w19-te-feld");
      const absatz = i => q(`[data-p="${i}"]`);
      const T = q(".w19-te");
      // Knöpfe im Feld: [Text, Meldung, richtig?]
      const wahl = (frage, A, f, fest) => {
        feld.innerHTML = `<p>${frage}</p>${(fest ? A.map((_, i) => i) : misch(A.map((_, i) => i)))
          .map(i => `<button type="button" data-a="${i}">${A[i][0]}</button>`)
          .join("")}`;
        feld.querySelectorAll("button").forEach(
          b =>
            (b.onclick = () => {
              const [, t, ja] = A[b.dataset.a];
              if (!ja) {
                fehler++;
                b.disabled = true;
                return k.melde(t, "nein");
              }
              feld.querySelectorAll("button").forEach(x => (x.disabled = true));
              b.classList.add("ja");
              f(t);
            }),
        );
        k.passt();
      };
      const rechte = () => {
        T.dataset.teil = 1;
        const R = ["ansehen", "kommentieren", "bearbeiten"];
        feld.innerHTML = `<p><b>Freigeben.</b> ${d.freigabe}</p>${["Ameisen", "Arabella"]
          .map(n =>
            `<label>${n} dürfen<select data-r="${n}"><option value="">…</option>${R.map(r => `<option>${r}</option>`).join("")}</select></label>`.replace(
              "Arabella dürfen",
              "Arabella darf",
            ),
          )
          .join("")}<button type="button" class="fertig">Fertig</button>`;
        feld.querySelector("button").onclick = () => {
          const a = feld.querySelector("[data-r=Ameisen]").value;
          const b = feld.querySelector("[data-r=Arabella]").value;
          if (!a || !b) return k.melde("Wähle für beide ein Recht aus.", "nein");
          if (a != "bearbeiten" || b != "ansehen") {
            fehler++;
            return k.melde(
              a != "bearbeiten"
                ? "So können die Ameisen nicht mitschreiben."
                : b == "bearbeiten"
                  ? "Lieber nicht. Arabella schreibt sonst „Hai! Hai! Hai!“ in jeden Absatz."
                  : "Dann steht am Rand zweihundertmal „Hai!“. Sie soll nur lesen.",
              "nein",
            );
          }
          k.stand(1);
          feld.innerHTML = "";
          k.melde("Passt! Die Ameisen legen los.", "ja");
          k.weiter("Weiter", verlauf);
        };
        k.melde("Stell ein, wer was darf.");
      };
      const verlauf = () => {
        T.dataset.teil = 2;
        absatz(d.weg).classList.add("weg");
        k.melde("Huch, ein Absatz ist verschwunden! Hol ihn zurück.");
        wahl(
          "<b>Verlauf.</b> Welche Fassung stellst du wieder her?",
          d.verlauf,
          t => {
            absatz(d.weg).classList.remove("weg");
            absatz(d.weg).classList.add("wieder");
            k.stand(2);
            k.melde(t, "ja");
            k.weiter("Weiter", kommentar);
          },
          true,
        );
      };
      const kommentar = () => {
        T.dataset.teil = 3;
        absatz(d.zweifel).classList.add("zweifel");
        k.melde("Schau dir den markierten Satz an.");
        wahl(d.kommentar.frage, d.kommentar.wahl, t => {
          absatz(d.zweifel).innerHTML = d.kommentar.danach;
          k.stand(3);
          k.melde(t, "ja");
          k.weiter("Weiter", link);
        });
      };
      const link = () => {
        T.dataset.teil = 4;
        absatz(d.zweifel).classList.remove("zweifel");
        k.melde("Fast fertig. Jetzt wird abgegeben.");
        wahl(d.link.frage, d.link.wahl, t => {
          k.stand(4);
          k.melde(`${t} ${k.sterne(1 - fehler / 4)} ${d.ende || ""}`, "ja");
          gut();
        });
      };
      rechte();
    },
  });

  /* ---------- Flos Handy sicher einstellen ---------- */
  SPIELKASTEN("w19", "flohandy", {
    titel: "Flos Handy",
    tipps: d => [
      "Ändere eine Einstellung nach der anderen und schau, was Konstanze danach nicht mehr weiß.",
      "Manche Dinge brauchen den Standort wirklich, zum Beispiel eine Karten-App. Eine Taschenlampe braucht ihn nie.",
      el => {
        const i = [...el.querySelectorAll("select")].findIndex(
          s => !s.closest("li").classList.contains("ja"),
        );
        return i < 0
          ? "Alles ist sicher."
          : `Bei „${d.punkte[i].name}“ passt: ${d.punkte[i].wahl[d.punkte[i].gut]}.`;
      },
    ],
    bau(el, d, gut, k) {
      const P = d.punkte;
      let da = 0;
      el.innerHTML = `<div class="w19-fh"><div class="w19-fh-handy"><p class="w19-fh-leiste"><span>9:41</span><b>Einstellungen</b><span aria-hidden="true">▂▄▆</span></p><ul>${P.map((p, i) => `<li><label for="fh${i}">${p.name}</label><select id="fh${i}" data-i="${i}">${p.wahl.map((w, j) => `<option value="${j}"${j == p.ist ? " selected" : ""}>${w}</option>`).join("")}</select></li>`).join("")}</ul></div><div class="w19-fh-rechts"><div class="w19-fh-kopf"><img src="${DJ}konstanze.svg" alt="Boa Konstanze"><p><b>Konstanzes Notizen über Flo:</b></p></div><ul class="w19-fh-weiss">${P.map((p, i) => `<li data-w="${i}">${p.weiss}</li>`).join("")}</ul></div>${k.fuss(P.length, "Stell das Handy so ein, dass Konstanze nichts mehr erfährt.")}</div>`;
      el.querySelectorAll("select").forEach(
        s =>
          (s.onchange = () => {
            const p = P[s.dataset.i];
            const li = s.closest("li");
            const w = el.querySelector(`[data-w="${s.dataset.i}"]`);
            if (+s.value == p.gut) {
              li.className = "ja";
              s.disabled = true;
              w.classList.add("weg");
              da++;
              k.stand(da);
              if (da < P.length) return k.melde(p.warum, "ja");
              el.querySelector(".w19-fh-kopf p").innerHTML =
                "<b>„Schade. Ich wollte ihn doch nur umarmen.“</b>";
              k.melde(`${p.warum} ${d.ende || ""}`, "ja");
              return gut();
            }
            li.className = "nein";
            k.melde((+s.value == p.ist ? "" : p.nein) || "So erfährt Konstanze es immer noch.", "nein");
          }),
      );
    },
  });
})();
