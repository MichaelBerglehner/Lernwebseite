/* Werkzeuge zum Ausprobieren: Modul 1.9 Digitale Medien. Alles läuft nur im Browser, nichts wird gespeichert oder verschickt.

   tagebuch       Meine Medienzeit
   feed           Die App lernt dich kennen
   cookies        Das Notizbuch der Werbefirma
   browser        Was dein Browser verrät
   selbsttest     Selbstcheck
   geschichte     Entscheide selbst
   wortmaschine   Die Wortmaschine
   post           Post-Werkstatt */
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

    cookies: {
      titel: "Das Notizbuch der Werbefirma",
      bau(el) {
        const S = [
          ["Schuhladen", "👟", "Schuhe", "Sneaker"],
          ["Kochblog", "🍝", "Kochen", "Nudelmaschine"],
          ["Spieleseite", "🎮", "Spiele", "Spielkonsole"],
          ["Fahrradshop", "🚲", "Radfahren", "Fahrradhelm"],
          ["Tierheim", "🐶", "Hunde", "Hundefutter"],
          ["Klettergarten", "🧗", "Klettern", "Kletterschuhe"],
        ];
        let id, B, letzte;
        const nr = () => zufall(1000, 9999);
        el.innerHTML = `<label class="haken"><input type="checkbox" checked> Tracking-Cookies erlauben</label><p>Auf allen sechs Seiten steckt dieselbe Werbefirma. Besuche ein paar davon:</p><div class="knoepfe seiten">${S.map((s, i) => `<button type="button" class="hell" data-i="${i}">${s[1]} ${s[0]}</button>`).join("")}</div><div class="zweispaltig"><div class="fenster" aria-live="polite"></div><div class="notizbuch"><b>Notizbuch der Werbefirma</b><ul></ul></div></div><div class="knoepfe"><button type="button" class="hell" data-l>Cookies löschen</button><button type="button" class="hell" data-n>Von vorn</button></div>`;
        const $ = s => el.querySelector(s);
        const an = () => $("input").checked;
        const liste = () =>
          ($(".notizbuch ul").innerHTML = B.length
            ? B.slice(-5)
                .map(
                  b =>
                    `<li><b>Besucher ${b.id}</b> ${b.s.map(i => S[i][1]).join(" ")}<br>${b.s.length > 1 ? "mag: " + b.s.map(i => S[i][2]).join(", ") : "nur ein einzelner Besuch"}</li>`,
                )
                .join("")
            : "<li>Noch leer.</li>");
        const neu = () => {
          id = nr();
          B = [];
          letzte = null;
          $(".fenster").innerHTML = "Klicke auf eine Seite.";
          liste();
        };
        el.querySelectorAll("[data-i]").forEach(
          k =>
            (k.onclick = () => {
              const i = +k.dataset.i;
              let ad = "Waschmittel";
              if (an()) {
                let b = B.find(b => b.id == id);
                const v = b?.s.filter(x => x != i);
                if (v?.length) {
                  ad = S[v[v.length - 1]][3] + " (weil du vorher auf „" + S[v[v.length - 1]][0] + "“ warst)";
                }
                if (!b) B.push((b = { id, s: [] }));
                if (!b.s.includes(i)) b.s.push(i);
              } else {
                B.push({ id: nr(), s: [i] });
              }
              $(".fenster").innerHTML = `<b>${S[i][1]} ${S[i][0]}</b><p>Werbung auf dieser Seite: ${ad}</p>`;
              liste();
            }),
        );
        $("[data-l]").onclick = () => {
          id = nr();
          $(".fenster").innerHTML =
            "Deine Cookies sind weg. Beim nächsten Besuch bekommst du eine neue Nummer. Die alten Notizen bleiben bei der Firma.";
        };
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
          Object.entries(N[W.slice(-2).join(" ")] || N["~" + (W[W.length - 1] || "")] || { ".": 1 }).sort((a, b) => b[1] - a[1]);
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
        ];
        let bild = null;
        el.innerHTML = `<div class="werkstatt"><canvas width="900" height="1180" role="img" aria-label="Vorschau deines Posts"></canvas><div>
  <label>Erfundener Kanalname<input type="text" maxlength="22" data-f="kanal" value="Pausenfunk 24"></label><label>Euer Text<textarea rows="3" maxlength="140" data-f="text">Unglaublich! Seit heute wohnt ein Lama in der 8. Klasse. 9 von 10 Experten sagen: Es kann besser rechnen als wir!</textarea></label>
  <label>Zwei erfundene Kommentare<input type="text" maxlength="42" data-f="k1" value="Wusste ich schon immer!"></label><input type="text" maxlength="42" data-f="k2" value="SOFORT TEILEN!!!" aria-label="Zweiter Kommentar">
  <label>Bild<select data-f="motiv">${M.map((m, i) => `<option value="${i + 1}">${m}</option>`).join("")}</select></label><label>oder ein eigenes Bild<input type="file" accept="image/*"></label>
  <div class="knoepfe"><button type="button" data-s>Bild speichern</button></div><p class="quelle" role="status">Dein Bild bleibt auf deinem Gerät. Der Stempel gehört fest dazu.</p></div></div>`;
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
})();
