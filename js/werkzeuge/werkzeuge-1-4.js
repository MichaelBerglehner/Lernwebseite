/* Werkzeuge zum Ausprobieren: Modul 1.4 Informationsaustausch

   morse       Morse-Übersetzer
   schalter    Zahlen einschalten
   training    Endlos-Training
   pixel       Pixelbild und sein Code
   melodie     Melodie
   bildcode    Bildnachricht
   finger      Fingerzählen
   uhren       Zwei Uhren
   abtasten    Eine Welle digitalisieren
   taste       Morsetaste
   caesar      Geheimschrift mit Verschiebung
   teilen      Schritt für Schritt teilen
   zaehler     Zählwerk
   einheiten   Speicher-Umrechner
   passwort    Wie stark ist ein Passwort?

   Spiele, die als Aufgabe zählen (art: "spiel", siehe spielkasten.js). Aussehen: css/vogelpost.css
   klopfen     Toni klopft Buchstaben, man erkennt sie
   eulen       Eulen wecken, bis die Zahl stimmt
   reste       Durch 2 teilen, Erwin sammelt die Reste
   pfau        Eine Zahl von Pauls Federn ablesen
   zeigen      Zahlen mit den Fingern einer Hand zeigen
   eier        Acht Eier in einen Karton packen: ein Byte */
(() => {
  const MORSE = {
    A: ".-",
    B: "-...",
    C: "-.-.",
    D: "-..",
    E: ".",
    F: "..-.",
    G: "--.",
    H: "....",
    I: "..",
    J: ".---",
    K: "-.-",
    L: ".-..",
    M: "--",
    N: "-.",
    O: "---",
    P: ".--.",
    Q: "--.-",
    R: ".-.",
    S: "...",
    T: "-",
    U: "..-",
    V: "...-",
    W: ".--",
    X: "-..-",
    Y: "-.--",
    Z: "--..",
    Ä: ".-.-",
    Ö: "---.",
    Ü: "..--",
    0: "-----",
    1: ".----",
    2: "..---",
    3: "...--",
    4: "....-",
    5: ".....",
    6: "-....",
    7: "--...",
    8: "---..",
    9: "----.",
  };

  // Morsezeichen mit größeren Punkten und Strichen anzeigen
  const zeige = c => c.replace(/\./g, "·").replace(/-/g, "−");

  // Zufallszahl von a bis b
  const zufall = (a, b) => a + Math.floor(Math.random() * (b - a + 1));

  // Es spielt immer nur ein Ton. Beim Umblättern hört er auf.
  let ton = null;

  const stopp = () => {
    if (ton) {
      ton.close();
      ton = null;
    }
  };

  ["hashchange", "folie"].forEach(e => addEventListener(e, stopp));

  Object.assign(WERKZEUGE, {
    morse: {
      titel: "Morse-Übersetzer",
      bau(el) {
        el.innerHTML = `<label for="mo">Schreib ein Wort oder deinen Vornamen:</label><input id="mo" type="text" maxlength="24" value="HALLO" autocomplete="off">
  <p class="gross" id="moaus" aria-live="polite"></p><div class="knoepfe"><button type="button" id="moan">Anhören</button><button type="button" id="moaus2" class="hell">Stopp</button></div>
  <details><summary>Morse-Tabelle zeigen</summary><ul class="tab">${Object.entries(MORSE)
    .map(([b, c]) => `<li><b>${b}</b> ${zeige(c)}</li>`)
    .join("")}</ul></details>`;
        const ein = el.querySelector("#mo");
        const aus = el.querySelector("#moaus");
        const wort = () =>
          [...ein.value.replace(/ß/g, "ss").toUpperCase()]
            .map(b => (b == " " ? "/" : MORSE[b] || ""))
            .filter(Boolean);
        const neu = () => {
          aus.textContent = wort().map(zeige).join("   ") || "…";
        };
        ein.addEventListener("input", neu);
        neu();
        el.querySelector("#moaus2").onclick = stopp;
        el.querySelector("#moan").onclick = () => {
          stopp();
          ton = new AudioContext();
          const o = ton.createOscillator();
          const g = ton.createGain();
          const e = 0.09;
          let t = ton.currentTime + 0.05;
          o.frequency.value = 620;
          g.gain.value = 0;
          o.connect(g).connect(ton.destination);
          o.start();
          for (const z of wort()) {
            if (z == "/") {
              t += 4 * e;
              continue;
            }
            for (const s of z) {
              const d = s == "." ? e : 3 * e;
              g.gain.setTargetAtTime(0.25, t, 0.004);
              g.gain.setTargetAtTime(0, t + d, 0.004);
              t += d + e;
            }
            t += 2 * e;
          }
          o.stop(t + 0.1);
          const ich = ton;
          o.onended = () => {
            if (ton == ich) stopp();
          };
        };
      },
    },

    schalter: {
      titel: "Zahlen einschalten",
      bau(el) {
        let bits = Array(8).fill(0);
        let ziel = zufall(5, 60);
        el.innerHTML = `<p>Schalte die Lampen an und aus. Jede Lampe hat einen Stellenwert.</p><div class="lampen">${bits.map((_, i) => `<button type="button" aria-pressed="false" aria-label="Stellenwert ${2 ** (7 - i)}"><i></i><b>0</b><span>${2 ** (7 - i)}</span></button>`).join("")}</div><p class="gross" id="scsum" aria-live="polite"></p><p id="scziel" aria-live="polite"></p><div class="knoepfe"><button type="button" id="scneu">Neue Aufgabe</button></div>`;
        const L = [...el.querySelectorAll(".lampen button")];
        const neu = () => {
          const s = bits.reduce((a, b, i) => a + b * 2 ** (7 - i), 0);
          L.forEach((l, i) => {
            l.setAttribute("aria-pressed", !!bits[i]);
            l.querySelector("b").textContent = bits[i];
          });
          el.querySelector("#scsum").textContent =
            (bits
              .map((b, i) => (b ? 2 ** (7 - i) : 0))
              .filter(Boolean)
              .join(" + ") || "0") + (bits.filter(Boolean).length > 1 ? " = " + s : "");
          const z = el.querySelector("#scziel");
          z.innerHTML =
            s == ziel
              ? `<b class="gut">Richtig! ${ziel} ist im Dualsystem ${ziel.toString(2)}.</b>`
              : `Deine Aufgabe: Stelle die Zahl <b>${ziel}</b> ein.`;
        };
        L.forEach(
          (l, i) =>
            (l.onclick = () => {
              bits[i] ^= 1;
              neu();
            }),
        );
        el.querySelector("#scneu").onclick = () => {
          const alt = ziel;
          while (ziel == alt) ziel = zufall(5, 200);
          bits.fill(0);
          neu();
        };
        neu();
      },
    },

    training: {
      titel: "Endlos-Training",
      bau(el, modus) {
        let z, dual;
        let ok = 0;
        el.innerHTML = `<p class="gross" id="trf" aria-live="polite"></p><form><input type="text" aria-labelledby="trf" inputmode="numeric" autocomplete="off" placeholder="Deine Antwort"><button>Prüfen</button></form><p id="tra" aria-live="polite"></p><div class="knoepfe"><button type="button" class="hell" id="trl">Lösung zeigen</button><button type="button" id="trn">Nächste Zahl</button></div><p id="trz"></p>`;
        const $ = s => el.querySelector(s);
        const I = $("input");
        let fertig;
        const neu = () => {
          z = zufall(3, 63);
          dual = modus == "dezimal" || (modus != "dual" && Math.random() < 0.5);
          fertig = false;
          $("#trf").textContent = dual ? `${z.toString(2)}₂ = ? (dezimal)` : `${z}₁₀ = ? (dual)`;
          I.value = "";
          $("#tra").textContent = "";
        };
        const soll = () => (dual ? String(z) : z.toString(2));
        $("form").onsubmit = e => {
          e.preventDefault();
          const w = I.value.replace(/\s/g, "").replace(/^0+(?=\d)/, "");
          if (!w) return;
          const g = w == soll();
          if (g && !fertig) {
            ok++;
            fertig = true;
            $("#trz").textContent = `Schon ${ok} richtig!`;
          }
          $("#tra").innerHTML = g
            ? '<b class="gut">Richtig!</b>'
            : '<b class="falsch">Noch nicht richtig. Versuch es noch einmal.</b>';
        };
        $("#trl").onclick = () => {
          fertig = true;
          const w = [...z.toString(2)]
            .map((b, i, a) => (+b ? 2 ** (a.length - 1 - i) : 0))
            .filter(Boolean)
            .join(" + ");
          $("#tra").textContent = `${w} = ${z}, also ${z}₁₀ = ${z.toString(2)}₂`;
        };
        $("#trn").onclick = () => {
          neu();
          I.focus();
        };
        neu();
      },
    },

    pixel: {
      titel: "Pixelbild und sein Code",
      bau(el) {
        const HERZ = [
          "00000000",
          "01100110",
          "11111111",
          "11111111",
          "01111110",
          "00111100",
          "00011000",
          "00000000",
        ];
        let b = HERZ.map(z => [...z].map(Number));
        el.innerHTML = `<p>Klicke auf die Kästchen und male ein eigenes Bild. Rechts siehst du, was der Computer speichert.</p><div class="pixel">${b.map((z, y) => `<div>${z.map((_, x) => `<button type="button" aria-label="Zeile ${y + 1}, Spalte ${x + 1}"></button>`).join("")}<code></code></div>`).join("")}</div><p>8 · 8 = 64 Pixel, also 64 Bit oder 8 Byte.</p><div class="knoepfe"><button type="button" id="pxl">Leeren</button><button type="button" class="hell" id="pxh">Herz</button></div>`;
        const Z = [...el.querySelectorAll(".pixel div")];
        const neu = () =>
          Z.forEach((d, y) => {
            d.querySelectorAll("button").forEach((k, x) => k.setAttribute("aria-pressed", !!b[y][x]));
            d.querySelector("code").textContent = b[y].join("");
          });
        Z.forEach((d, y) =>
          d.querySelectorAll("button").forEach(
            (k, x) =>
              (k.onclick = () => {
                b[y][x] ^= 1;
                neu();
              }),
          ),
        );
        el.querySelector("#pxl").onclick = () => {
          b = b.map(z => z.map(() => 0));
          neu();
        };
        el.querySelector("#pxh").onclick = () => {
          b = HERZ.map(z => [...z].map(Number));
          neu();
        };
        neu();
      },
    },

    melodie: {
      titel: "Melodie",
      bau(el, d = {}) {
        const T = ["C", "D", "E", "F", "G", "A", "H", "C’"];
        const Hz = [262, 294, 330, 349, 392, 440, 494, 523];
        const M = d.toene || [4, 2, 4, 2, 5, 4, 2, 0];
        const code = M.map(t => t.toString(2).padStart(3, "0"));
        el.innerHTML = `<p>Rostis Nachricht: <code class="funk">${code.join("")}</code></p><p>Teile sie in 3er-Blöcke und wähle zu jedem Block den Ton.</p><ul class="tab">${T.map((t, i) => `<li><b>${t}</b> ${i.toString(2).padStart(3, "0")}</li>`).join("")}</ul>
  <div class="toene">${M.map((_, i) => `<label>Ton ${i + 1}<select><option value="">…</option>${T.map((t, j) => `<option value="${j}">${t}</option>`).join("")}</select></label>`).join("")}</div><div class="knoepfe"><button type="button" id="mep">Prüfen</button><button type="button" class="hell" id="meh">Anhören</button></div><p id="mea" aria-live="polite"></p>`;
        const S = [...el.querySelectorAll("select")];
        const aus = el.querySelector("#mea");
        el.querySelector("#mep").onclick = () => {
          let ok = 0;
          S.forEach((x, i) => {
            const r = x.value !== "" && +x.value == M[i];
            x.classList.toggle("ja", r);
            x.classList.toggle("nein", x.value !== "" && !r);
            ok += r;
          });
          aus.innerHTML =
            ok == M.length
              ? '<b class="gut">Richtig! Hör dir die Melodie an.</b>'
              : `<b class="falsch">${ok} von ${M.length} Tönen stimmen.</b>`;
        };
        el.querySelector("#meh").onclick = () => {
          const W = S.filter(x => x.value !== "").map(x => +x.value);
          if (!W.length) {
            aus.textContent = "Wähle zuerst Töne aus.";
            return;
          }
          stopp();
          ton = new AudioContext();
          const ich = ton;
          let t = ton.currentTime + 0.05;
          let o;
          for (const n of W) {
            o = ton.createOscillator();
            const g = ton.createGain();
            o.type = "triangle";
            o.frequency.value = Hz[n];
            g.gain.setValueAtTime(0.3, t);
            g.gain.exponentialRampToValueAtTime(0.001, t + 0.42);
            o.connect(g).connect(ton.destination);
            o.start(t);
            o.stop(t + 0.45);
            t += 0.45;
          }
          o.onended = () => {
            if (ton == ich) stopp();
          };
        };
      },
    },

    bildcode: {
      titel: "Bildnachricht",
      bau(el, d = {}) {
        const Z = d.zeilen || [
          "00011000",
          "00111100",
          "01111110",
          "00111100",
          "00111100",
          "00111100",
          "01111110",
          "01000010",
        ];
        const b = Z.map(z => Array(z.length).fill(0));
        el.innerHTML = `<div class="pixel">${Z.map((z, y) => `<div>${[...z].map((_, x) => `<button type="button" aria-label="Zeile ${y + 1}, Spalte ${x + 1}"></button>`).join("")}<code>${d.versteckt ? "" : z}</code></div>`).join("")}</div><div class="knoepfe"><button type="button" id="bip">Prüfen</button></div><p id="bia" aria-live="polite"></p>`;
        el.querySelectorAll(".pixel div").forEach((d, y) =>
          d.querySelectorAll("button").forEach((k, x) => {
            k.setAttribute("aria-pressed", false);
            k.onclick = () => {
              b[y][x] ^= 1;
              k.setAttribute("aria-pressed", !!b[y][x]);
            };
          }),
        );
        el.querySelector("#bip").onclick = () => {
          const f = b.map((z, y) => (z.join("") == Z[y] ? 0 : y + 1)).filter(Boolean);
          el.querySelector("#bia").innerHTML = f.length
            ? `<b class="falsch">Schau noch einmal in Zeile ${f.join(", ")}.</b>`
            : `<b class="gut">${d.gut || "Richtig! Rosti schickt eine Rakete."}</b>`;
        };
      },
    },

    finger: {
      titel: "Fingerzählen",
      bau(el) {
        const F = [
          ["Daumen", 1],
          ["Zeigefinger", 2],
          ["Mittelfinger", 4],
          ["Ringfinger", 8],
          ["Kleiner Finger", 16],
        ];
        const an = F.map(() => 0);
        let ziel = 19;
        el.innerHTML = `<div class="hand">${F.map(([n, w]) => `<button type="button" aria-pressed="false" aria-label="${n}, Wert ${w}"><i></i><span>${w}</span></button>`).join("")}</div><p class="gross" id="fis" aria-live="polite"></p><p id="fiz" aria-live="polite"></p><div class="knoepfe"><button type="button" id="fin">Neue Aufgabe</button></div>`;
        const B = [...el.querySelectorAll(".hand button")];
        const neu = () => {
          const s = an.reduce((a, b, i) => a + b * F[i][1], 0);
          B.forEach((k, i) => k.setAttribute("aria-pressed", !!an[i]));
          el.querySelector("#fis").textContent = `${[...an].reverse().join("")}₂ = ${s}`;
          el.querySelector("#fiz").innerHTML =
            s == ziel
              ? `<b class="gut">Richtig! So zeigst du die ${ziel}.</b>`
              : `Deine Aufgabe: Zeige die Zahl <b>${ziel}</b>.`;
        };
        B.forEach(
          (k, i) =>
            (k.onclick = () => {
              an[i] ^= 1;
              neu();
            }),
        );
        el.querySelector("#fin").onclick = () => {
          const a = ziel;
          while (ziel == a) ziel = zufall(3, 31);
          an.fill(0);
          neu();
        };
        neu();
      },
    },

    uhren: {
      titel: "Zwei Uhren",
      bau(el) {
        const zf = [...Array(12)]
          .map(
            (_, i) =>
              `<line x1="0" y1="-88" x2="0" y2="${i % 3 ? -80 : -74}" stroke="#111" stroke-width="4" transform="rotate(${i * 30})"/>`,
          )
          .join("");
        el.innerHTML = `<div class="uhren"><svg viewBox="-104 -104 208 208" role="img" aria-label="Zeigeruhr"><circle r="96" fill="#fff" stroke="#111" stroke-width="7"/>${zf}<line id="us" y2="-46" stroke="#111" stroke-width="9" stroke-linecap="round"/><line id="um" y2="-68" stroke="#111" stroke-width="7" stroke-linecap="round"/><line id="uk" y1="14" y2="-78" stroke="#c4281c" stroke-width="3"/><circle r="7" fill="#c4281c"/></svg><div class="digital" id="ud" aria-live="off"></div></div><div class="knoepfe"><button type="button" id="uh">Anhalten</button></div>`;
        let lauf = true;
        const $ = s => el.querySelector(s);
        const dreh = (e, g) => e.setAttribute("transform", `rotate(${g})`);
        const tick = () => {
          if (!el.isConnected) return;
          if (lauf) {
            const d = new Date();
            const s = d.getSeconds() + d.getMilliseconds() / 1000;
            const m = d.getMinutes() + s / 60;
            const h = (d.getHours() % 12) + m / 60;
            dreh($("#uk"), s * 6);
            dreh($("#um"), m * 6);
            dreh($("#us"), h * 30);
            $("#ud").textContent =
              String(d.getHours()).padStart(2, "0") + ":" + String(d.getMinutes()).padStart(2, "0");
          }
          requestAnimationFrame(tick);
        };
        tick();
        $("#uh").onclick = e => {
          lauf = !lauf;
          e.target.textContent = lauf ? "Anhalten" : "Weiterlaufen";
        };
      },
    },

    abtasten: {
      titel: "Eine Welle digitalisieren",
      bau(el) {
        el.innerHTML = `<svg class="welle" viewBox="0 0 640 260" role="img" aria-label="Analoge Welle und digitale Stufen"></svg><div class="regler"><label>Messungen: <b id="abn"></b><input type="range" id="abm" min="4" max="64" value="8"></label><label>Stufen: <b id="abt"></b><input type="range" id="abs" min="2" max="16" value="4"></label></div><p id="abi" aria-live="polite"></p>`;
        const $ = s => el.querySelector(s);
        const f = x => 0.5 + 0.3 * Math.sin(x * 7) + 0.16 * Math.sin(x * 17 + 1);
        const neu = () => {
          const n = +$("#abm").value;
          const k = +$("#abs").value;
          const b = 640 / n;
          let g = "";
          for (let j = 0; j < k; j++) {
            const y = 240 - (j * 220) / (k - 1);
            g += `<path d="M0 ${y}H640" stroke="#cfd8de"/>`;
          }
          let r = "";
          let e = 0;
          for (let i = 0; i < n; i++) {
            const v = Math.round(f((i + 0.5) / n) * (k - 1)) / (k - 1);
            const y = 240 - v * 220;
            e += Math.abs(v - f((i + 0.5) / n));
            r += `<rect x="${i * b}" y="${y}" width="${b}" height="${240 - y}" fill="#8ed6f8" stroke="#1766b0"/>`;
          }
          let p = "M";
          for (let x = 0; x <= 160; x++) {
            p += (x ? "L" : "") + x * 4 + " " + (240 - f(x / 160) * 220).toFixed(1);
          }
          $(".welle").innerHTML = g + r + `<path d="${p}" fill="none" stroke="#c4281c" stroke-width="4"/>`;
          $("#abn").textContent = n;
          $("#abt").textContent = k;
          const bit = Math.ceil(Math.log2(k));
          $("#abi").textContent =
            `Gespeichert werden ${n} Zahlen mit je ${bit} Bit, zusammen ${n * bit} Bit. Rot ist die echte Welle, blau das, was der Computer kennt.`;
        };
        el.querySelectorAll("input").forEach(i => (i.oninput = neu));
        neu();
      },
    },

    taste: {
      titel: "Morsetaste",
      bau(el) {
        const R = Object.fromEntries(Object.entries(MORSE).map(([a, b]) => [b, a]));
        let z = "";
        let text = "";
        let ab = 0;
        let t1, o, g;
        el.innerHTML = `<p>Halte die Taste kurz für einen Punkt und lang für einen Strich. Nach einer kurzen Pause erscheint der Buchstabe.</p><button type="button" class="morse">Morsetaste</button><p class="gross" id="tz">…</p><p class="gross" id="tt" aria-live="polite"></p><div class="knoepfe"><button type="button" class="hell" id="tp">Leerzeichen</button><button type="button" class="hell" id="tl">Löschen</button></div>`;
        const $ = s => el.querySelector(s);
        const k = $(".morse");
        const neu = () => {
          $("#tz").textContent = zeige(z) || "…";
          $("#tt").textContent = text || " ";
        };
        const an = e => {
          if (e.repeat || ab) return;
          e.preventDefault();
          clearTimeout(t1);
          ab = performance.now();
          k.classList.add("an");
          if (!ton) ton = new AudioContext();
          if (o) o.stop();
          o = ton.createOscillator();
          g = ton.createGain();
          o.frequency.value = 620;
          g.gain.value = 0.2;
          o.connect(g).connect(ton.destination);
          o.start();
        };
        const aus = () => {
          if (!ab) return;
          z += performance.now() - ab < 220 ? "." : "-";
          ab = 0;
          k.classList.remove("an");
          if (o) {
            o.stop();
            o = null;
          }
          neu();
          t1 = setTimeout(() => {
            text += R[z] || "?";
            z = "";
            neu();
          }, 900);
        };
        k.addEventListener("pointerdown", an);
        k.addEventListener("pointerup", aus);
        k.addEventListener("pointerleave", aus);
        k.addEventListener("keydown", e => {
          if (e.key == " " || e.key == "Enter") an(e);
        });
        k.addEventListener("keyup", e => {
          if (e.key == " " || e.key == "Enter") aus();
        });
        k.addEventListener("contextmenu", e => e.preventDefault());
        $("#tp").onclick = () => {
          text += " ";
          neu();
        };
        $("#tl").onclick = () => {
          z = text = "";
          neu();
        };
        neu();
      },
    },

    caesar: {
      titel: "Geheimschrift mit Verschiebung",
      bau(el) {
        el.innerHTML = `<label for="cat">Dein Text:</label><input type="text" id="cat" maxlength="60" value="TREFFPUNKT PAUSENHOF" autocomplete="off"><div class="regler"><label>Verschiebung: <b id="can"></b><input type="range" id="cav" min="0" max="25" value="3"></label></div><p class="gross" id="caa" aria-live="polite"></p><p id="cab"></p>`;
        const $ = s => el.querySelector(s);
        const neu = () => {
          const v = +$("#cav").value;
          $("#can").textContent = v;
          const u = $("#cat")
            .value.toUpperCase()
            .replace(/Ä/g, "AE")
            .replace(/Ö/g, "OE")
            .replace(/Ü/g, "UE")
            .replace(/ß/g, "SS");
          $("#caa").textContent =
            u.replace(/[A-Z]/g, b => String.fromCharCode(((b.charCodeAt(0) - 65 + v) % 26) + 65)) || "…";
          $("#cab").textContent =
            `Aus A wird ${String.fromCharCode(65 + v)}. Zum Entschlüsseln verschiebst du um ${(26 - v) % 26} weiter.`;
        };
        $("#cat").oninput = $("#cav").oninput = neu;
        neu();
      },
    },

    teilen: {
      titel: "Schritt für Schritt teilen",
      bau(el) {
        let z, rest, zeilen;
        el.innerHTML = `<form><input type="text" inputmode="numeric" value="37" aria-label="Dezimalzahl von 1 bis 255" autocomplete="off"><button>Diese Zahl nehmen</button></form><div class="tabelle"><table><thead><tr><th>Rechnung</th><th>Ergebnis</th><th>Rest</th></tr></thead><tbody></tbody></table></div><p class="gross" id="tea" aria-live="polite"></p><div class="knoepfe"><button type="button" id="ten">Nächster Schritt</button></div>`;
        const $ = s => el.querySelector(s);
        const start = () => {
          const n = Math.floor(+$("input").value);
          if (!(n >= 1 && n <= 255)) {
            $("#tea").textContent = "Nimm eine Zahl von 1 bis 255.";
            return;
          }
          z = rest = n;
          zeilen = [];
          neu();
        };
        const neu = () => {
          $("tbody").innerHTML = zeilen
            .map(([a, b, c]) => `<tr><td>${a} : 2</td><td>${b}</td><td><b>${c}</b></td></tr>`)
            .join("");
          $("#ten").disabled = !rest;
          $("#tea").textContent = rest
            ? zeilen.length
              ? "Rechne mit " + rest + " weiter."
              : "Überlege zuerst selbst, dann klicke."
            : `Von unten nach oben gelesen: ${z}₁₀ = ${z.toString(2)}₂`;
        };
        $("form").onsubmit = e => {
          e.preventDefault();
          start();
        };
        $("#ten").onclick = () => {
          zeilen.push([rest, Math.floor(rest / 2), rest % 2]);
          rest = Math.floor(rest / 2);
          neu();
        };
        start();
      },
    },

    zaehler: {
      titel: "Zählwerk",
      bau(el) {
        let n = 0;
        let t = null;
        el.innerHTML = `<div class="werk"></div><p class="gross" id="zad" aria-live="polite"></p><p id="zai"></p><div class="knoepfe"><button type="button" id="zap">Eins weiter</button><button type="button" class="hell" id="zaa">Automatisch</button><button type="button" class="hell" id="zar">Auf null</button></div>`;
        const $ = s => el.querySelector(s);
        const neu = alt => {
          const a = alt == null ? null : alt.toString(2).padStart(6, "0");
          const b = n.toString(2).padStart(6, "0");
          $(".werk").innerHTML = [...b]
            .map((x, i) => `<b class="${a && a[i] != x ? "neu" : ""}">${x}</b>`)
            .join("");
          $("#zad").textContent = "Dezimal: " + n;
          $("#zai").textContent = a
            ? `${[...b].filter((x, i) => a[i] != x).length} Stelle(n) haben sich geändert.`
            : "Klicke auf „Eins weiter“ und achte darauf, welche Stellen umspringen.";
        };
        const plus = () => {
          if (!el.isConnected) return clearInterval(t);
          const a = n;
          n = (n + 1) % 64;
          neu(a);
        };
        const halt = () => {
          clearInterval(t);
          t = null;
          $("#zaa").textContent = "Automatisch";
        };
        $("#zap").onclick = () => {
          halt();
          plus();
        };
        $("#zaa").onclick = () => {
          if (t) return halt();
          t = setInterval(plus, 900);
          $("#zaa").textContent = "Anhalten";
        };
        $("#zar").onclick = () => {
          halt();
          n = 0;
          neu();
        };
        neu();
      },
    },

    einheiten: {
      titel: "Speicher-Umrechner",
      bau(el) {
        const E = [
          ["Byte", 1],
          ["KB", 1e3],
          ["MB", 1e6],
          ["GB", 1e9],
          ["TB", 1e12],
        ];
        el.innerHTML = `<form><input type="text" inputmode="decimal" value="64" aria-label="Zahl" autocomplete="off"><select aria-label="Einheit">${E.map(([n], i) => `<option value="${i}"${i == 3 ? " selected" : ""}>${n}</option>`).join("")}</select></form><div class="tabelle"><table><tbody></tbody></table></div>`;
        const $ = s => el.querySelector(s);
        const fmt = x => x.toLocaleString("de-DE", { maximumFractionDigits: 9 });
        const neu = () => {
          const z = parseFloat($("input").value.replace(/\./g, "").replace(",", "."));
          $("tbody").innerHTML = isNaN(z)
            ? ""
            : [
                ["Bit", z * E[$("select").value][1] * 8],
                ...E.map(([n, f]) => [n, (z * E[$("select").value][1]) / f]),
              ]
                .map(([n, v]) => `<tr><th scope="row">${n}</th><td>${fmt(v)}</td></tr>`)
                .join("");
        };
        $("form").onsubmit = e => e.preventDefault();
        $("input").oninput = $("select").onchange = neu;
        neu();
      },
    },

    passwort: {
      titel: "Wie stark ist ein Passwort?",
      bau(el) {
        el.innerHTML = `<p><b>Gib hier nie dein echtes Passwort ein.</b> Denk dir Beispiele aus.</p><label for="pwi">Ausgedachtes Beispiel:</label><input type="text" id="pwi" maxlength="60" value="Pizza12" autocomplete="off"><div class="balken"><i></i></div><p id="pwa" aria-live="polite"></p>`;
        const I = el.querySelector("#pwi");
        const neu = () => {
          const w = I.value;
          let a = 0;
          if (/[a-zäöüß]/.test(w)) a += 26;
          if (/[A-ZÄÖÜ]/.test(w)) a += 26;
          if (/\d/.test(w)) a += 10;
          if (/[^a-zA-Z0-9äöüÄÖÜß]/.test(w)) a += 33;
          const e = w.length * Math.log10(a || 1);
          const s = e - 10;
          const T = [
            ["sofort geknackt", 0],
            ["Sekunden", 60],
            ["Minuten", 3600],
            ["Stunden", 86400],
            ["Tage", 2.6e6],
            ["Monate", 3.2e7],
            ["Jahre", 3.2e9],
            ["Jahrhunderte", Infinity],
          ];
          const d = T.find(t => 10 ** s < (t[1] || 0.5));
          el.querySelector(".balken i").style.cssText =
            `width:${Math.min(100, e * 4)}%;background:${e < 11 ? "#c4281c" : e < 17 ? "#ff9a2e" : "#2c7a16"}`;
          el.querySelector("#pwa").innerHTML = w
            ? `${w.length} Zeichen aus ${a} möglichen. Reines Durchprobieren dauert mit 10 Milliarden Versuchen pro Sekunde: <b>${d[0]}</b>. Bekannte Wörter und Namen werden aber zuerst probiert und sind viel schneller geknackt.`
            : "…";
        };
        I.oninput = neu;
        neu();
      },
    },
  });
  /* ================= Spiele ================= */
  const VP = "bilder/vogelpost/";
  const tief = t => `<sub>${t}</sub>`;
  const dual = (z, n = 0) => z.toString(2).padStart(n, "0");
  // Eingabefeld mit Knopf. f(wert) bekommt den Text ohne Leerzeichen
  const eingabe = (el, name, f) => {
    const F = el.querySelector(".sp-ein");
    const I = F.querySelector("input");
    I.setAttribute("aria-label", name);
    F.onsubmit = e => {
      e.preventDefault();
      const w = I.value.replace(/\s/g, "");
      if (w) f(w, I);
    };
    return I;
  };
  const FELD =
    '<form class="sp-ein"><input type="text" inputmode="numeric" autocomplete="off"><button>Prüfen</button></form>';

  /* ---------- Was klopft Toni? ---------- */
  // buchstaben: ["E", "T", …] werden einzeln geklopft. wort: kommt zum Schluss, Buchstabe für Buchstabe.
  // Ein Klopfer ist kurz, ein Trommelwirbel ist lang.
  SPIELKASTEN("w14", "klopfen", {
    titel: "Was klopft Toni?",
    tipps: d => [
      "Zähl die Zeichen, die unter Toni erscheinen: ein Punkt ist kurz, ein Balken ist lang.",
      "Öffne die Morse-Tabelle unter den Buchstaben und vergleiche.",
      el => {
        const z = el.querySelector(".w14-kl").dataset.z;
        return z ? `Toni klopft ${zeige(MORSE[z])}. Das ist ein ${z}.` : "Du hast alles erkannt.";
      },
    ],
    bau(el, d, gut, k) {
      const einzeln = d.buchstaben || [..."ETANSO"];
      const wort = [...(d.wort || "SPATZ")];
      const alle = [...einzeln, ...wort];
      let i = 0;
      let sofort = 0;
      let patzer = false;
      let lauf = 0;
      el.innerHTML = `<div class="w14-kl"><div class="w14-kl-toni"><img src="${VP}toni.svg" alt="Specht Toni an einem Mast"><div class="w14-kl-zeichen" aria-live="polite"></div></div><div class="w14-kl-rechts"><p class="w14-kl-wort"></p><div class="knoepfe"><button type="button" class="w14-kl-an">Toni klopft</button><button type="button" class="hell w14-kl-aus" aria-pressed="false">Ton aus</button></div><div class="sp-wahl" role="group" aria-label="Welcher Buchstabe ist das?"></div><details><summary>Morse-Tabelle zeigen</summary><ul class="tab">${Object.entries(
        MORSE,
      )
        .slice(0, 26)
        .map(([b, c]) => `<li><b>${b}</b> ${zeige(c)}</li>`)
        .join(
          "",
        )}</ul></details></div>${k.fuss(alle.length, "Klicke auf „Toni klopft“ und hör genau hin.")}</div>`;
      const q = s => el.querySelector(s);
      let still = false;
      q(".w14-kl-aus").onclick = e => {
        still = !still;
        e.target.setAttribute("aria-pressed", still);
        e.target.textContent = still ? "Ton an" : "Ton aus";
      };
      // Ein Schlag auf Holz
      const schlag = t => {
        const g = ton.createGain();
        const o = ton.createOscillator();
        o.type = "triangle";
        o.frequency.setValueAtTime(980, t);
        o.frequency.exponentialRampToValueAtTime(420, t + 0.05);
        g.gain.setValueAtTime(0.5, t);
        g.gain.exponentialRampToValueAtTime(0.001, t + 0.07);
        o.connect(g).connect(ton.destination);
        o.start(t);
        o.stop(t + 0.08);
      };
      const spiele = () => {
        const nr = ++lauf;
        const z = MORSE[alle[i]];
        const B = q(".w14-kl-zeichen");
        const T = q(".w14-kl-toni img");
        B.innerHTML = "";
        stopp();
        if (!still) {
          try {
            ton = new AudioContext();
          } catch (e) {
            ton = null;
          }
        }
        let t = 0.15;
        [...z].forEach(s => {
          const lang = s == "-";
          if (ton) for (let j = 0; j < (lang ? 7 : 1); j++) schlag(ton.currentTime + t + j * 0.062);
          setTimeout(() => {
            if (nr != lauf || !el.isConnected) return;
            B.insertAdjacentHTML("beforeend", `<i class="${lang ? "lang" : ""}"></i>`);
            T.className = "";
            void T.offsetWidth;
            T.className = lang ? "wirbel" : "klopf";
          }, t * 1000);
          t += lang ? 0.95 : 0.6;
        });
      };
      const zeig = () => {
        const z = alle[i];
        q(".w14-kl").dataset.z = z;
        patzer = false;
        const w = i >= einzeln.length;
        q(".w14-kl-wort").innerHTML = w
          ? `Jetzt klopft Toni ein ganzes Wort: <b>${wort.map((x, j) => (j < i - einzeln.length ? x : "_")).join(" ")}</b>`
          : `Buchstabe ${i + 1} von ${einzeln.length}. Dann kommt ein ganzes Wort.`;
        const andere = k.misch([..."ETIANMSURWDGOHLPKZ"].filter(x => x != z)).slice(0, 3);
        q(".sp-wahl").innerHTML = k
          .misch([z, ...andere])
          .map(x => `<button type="button">${x}</button>`)
          .join("");
        q(".w14-kl-zeichen").innerHTML = "";
      };
      q(".w14-kl-an").onclick = () => {
        if (i < alle.length) spiele();
      };
      q(".sp-wahl").onclick = e => {
        const b = e.target.closest("button");
        if (!b || i >= alle.length) return;
        const z = alle[i];
        if (b.textContent != z) {
          patzer = true;
          b.disabled = true;
          return k.melde(
            `${b.textContent} klingt anders: ${zeige(MORSE[b.textContent])}. Hör noch einmal hin.`,
            "nein",
          );
        }
        sofort += !patzer;
        i++;
        k.stand(i);
        if (i == alle.length) {
          q(".w14-kl").dataset.z = "";
          q(".w14-kl-wort").innerHTML = `Tonis Wort: <b>${wort.join(" ")}</b>`;
          q(".sp-wahl").innerHTML = "";
          k.melde(`${k.sterne(sofort / alle.length)} ${d.ende || "Alles erkannt!"}`, "ja");
          return gut();
        }
        k.melde(`<b>Richtig!</b> ${z} ist ${zeige(MORSE[z])}.`, "ja");
        zeig();
        k.warte(700, spiele);
      };
      zeig();
    },
  });

  /* ---------- Weck die richtigen Eulen ---------- */
  // runden: Zahlen, die man einstellt. ohne: Ab dieser Runde (gezählt ab 0) steht die Summe nicht mehr da.
  SPIELKASTEN("w14", "eulen", {
    titel: "Weck die richtigen Eulen",
    tipps: d => [
      "Fang links an: Passt der größte Wert noch in die Zahl? Dann weck diese Eule und zieh ihren Wert ab.",
      el => {
        const z = +el.querySelector(".w14-eu").dataset.z;
        if (!z) return "Alle Zahlen sind geschafft.";
        const W = [...dual(z)].map((b, i, a) => (+b ? 2 ** (a.length - 1 - i) : 0)).filter(Boolean);
        return `${z} = ${W.join(" + ")}`;
      },
    ],
    bau(el, d, gut, k) {
      const Z = d.runden || [3, 5, 12, 21, 38, 53];
      const n = d.eulen || 6;
      const ohne = d.ohne ?? 3;
      let i = 0;
      let bits = Array(n).fill(0);
      el.innerHTML = `<div class="w14-eu"><p class="w14-eu-zahl" aria-live="polite"></p><div class="w14-eu-ast">${bits
        .map(
          (_, j) =>
            `<button type="button" aria-pressed="false" aria-label="Eule mit dem Wert ${2 ** (n - 1 - j)}"><img src="${VP}eule-zu.svg" alt=""><b>0</b><span>${2 ** (n - 1 - j)}</span></button>`,
        )
        .join(
          "",
        )}</div><p class="w14-eu-summe" aria-live="polite"></p>${k.fuss(Z.length, "Augen auf heißt 1, Augen zu heißt 0. Klicke auf die Eulen.")}</div>`;
      const q = s => el.querySelector(s);
      const E = [...el.querySelectorAll(".w14-eu-ast button")];
      const summe = () => bits.reduce((a, b, j) => a + b * 2 ** (n - 1 - j), 0);
      const zeig = () => {
        E.forEach((e, j) => {
          e.setAttribute("aria-pressed", !!bits[j]);
          e.querySelector("img").src = `${VP}eule${bits[j] ? "" : "-zu"}.svg`;
          e.querySelector("b").textContent = bits[j];
        });
        const W = bits.map((b, j) => (b ? 2 ** (n - 1 - j) : 0)).filter(Boolean);
        q(".w14-eu-summe").textContent =
          i < ohne || summe() == Z[i]
            ? `${W.join(" + ") || "0"}${W.length > 1 ? " = " + summe() : ""}`
            : "Jetzt ohne Hilfe: Rechne selbst mit.";
      };
      const runde = () => {
        q(".w14-eu").dataset.z = Z[i];
        q(".w14-eu-zahl").innerHTML = `Hugo braucht die Zahl <b>${Z[i]}</b>`;
        bits = bits.map(() => 0);
        E.forEach(e => (e.disabled = false));
        zeig();
      };
      E.forEach((e, j) => {
        e.onclick = () => {
          bits[j] ^= 1;
          zeig();
          if (summe() != Z[i]) {
            const zu = summe() > Z[i];
            return k.melde(zu ? "Zu viel! Lass eine Eule wieder schlafen." : "Noch nicht genug.", "");
          }
          E.forEach(x => (x.disabled = true));
          i++;
          k.stand(i);
          const satz = `<b>Richtig!</b> ${Z[i - 1]} ist im Dualsystem ${dual(Z[i - 1])}.`;
          if (i == Z.length) {
            q(".w14-eu").dataset.z = "";
            k.melde(`${satz} ${d.ende || "Die Nachtschicht ist zufrieden."}`, "ja");
            return gut();
          }
          k.melde(satz, "ja");
          k.weiter("Nächste Zahl", () => {
            k.melde("Klicke auf die Eulen.");
            runde();
          });
        };
      });
      runde();
    },
  });

  /* ---------- Erwin sammelt die Reste ---------- */
  // zahlen: werden nacheinander umgewandelt
  SPIELKASTEN("w14", "reste", {
    titel: "Erwin sammelt die Reste",
    tipps: d => [
      "Gerade Zahlen lassen sich ohne Rest teilen, der Rest ist 0. Bei ungeraden Zahlen bleibt 1 übrig.",
      "Beispiel: 13 : 2 = 6 und 1 bleibt übrig, denn 2 · 6 = 12.",
      el => {
        const R = el.querySelector(".w14-re").dataset;
        return R.jetzt
          ? `${R.jetzt} : 2 = ${Math.floor(R.jetzt / 2)} Rest ${R.jetzt % 2}`
          : "Klicke die Reste von unten nach oben an.";
      },
    ],
    bau(el, d, gut, k) {
      const Z = d.zahlen || [13, 22, 41];
      let i = 0;
      let jetzt, zeilen, lesen;
      el.innerHTML = `<div class="w14-re"><div class="w14-re-links"><img src="${VP}erpel.svg" alt="Erpel Erwin"><p class="w14-re-dual" aria-live="polite"></p></div><div class="w14-re-rechts"><table><thead><tr><th>Rechnung</th><th>Ergebnis</th><th>Rest</th></tr></thead><tbody></tbody></table></div>${k.fuss(Z.length)}</div>`;
      const q = s => el.querySelector(s);
      const zeig = () => {
        const n = zeilen.length;
        q(".w14-re").dataset.jetzt = lesen ? "" : jetzt;
        q("tbody").innerHTML =
          zeilen
            .map(
              ([a, b, c], j) =>
                `<tr><td>${a} : 2</td><td>${b}</td><td><button type="button" class="w14-re-rest${lesen && n - 1 - j < lesen.n ? " weg" : ""}" data-j="${j}"${lesen ? "" : " disabled"} aria-label="Rest ${c}">${c}</button></td></tr>`,
            )
            .join("") +
          (lesen
            ? ""
            : `<tr class="w14-re-offen"><td>${jetzt} : 2</td><td><input type="text" inputmode="numeric" autocomplete="off" aria-label="Ergebnis von ${jetzt} durch 2"></td><td><span class="w14-re-wahl"><button type="button" data-r="0">0</button><button type="button" data-r="1">1</button></span></td></tr>`);
        q(".w14-re-dual").innerHTML = lesen
          ? `${Z[i]}${tief(10)} = <b>${lesen.t || "…"}</b>${lesen.t.length == n ? tief(2) : ""}`
          : `Erwin teilt die <b>${Z[i]}</b>`;
        k.passt();
      };
      const start = () => {
        jetzt = Z[i];
        zeilen = [];
        lesen = null;
        zeig();
        k.melde("Trag das Ergebnis ein und klicke dann auf den Rest.");
        q(".w14-re-offen input").focus({ preventScroll: true });
      };
      q("tbody").addEventListener("keydown", e => {
        if (e.key == "Enter" && e.target.matches("input")) {
          e.preventDefault();
          k.melde("Und welcher Rest bleibt? Klicke auf 0 oder 1.");
        }
      });
      q("tbody").onclick = e => {
        const r = e.target.closest("[data-r]");
        if (r) {
          const w = q(".w14-re-offen input").value.trim();
          if (!w) return k.melde("Trag zuerst das Ergebnis ein.", "nein");
          const soll = Math.floor(jetzt / 2);
          if (+w != soll)
            return k.melde(
              `Die Hälfte von ${jetzt} ist nicht ${w}. Was übrig bleibt, kommt zum Rest.`,
              "nein",
            );
          if (+r.dataset.r != jetzt % 2)
            return k.melde(
              jetzt % 2
                ? `Erwin meldet: Da bleibt 1 übrig, ${jetzt} ist ungerade.`
                : `${jetzt} ist gerade. Für Erwin bleibt nichts übrig.`,
              "nein",
            );
          zeilen.push([jetzt, soll, jetzt % 2]);
          jetzt = soll;
          if (jetzt) {
            zeig();
            k.melde(`Richtig. Weiter mit ${jetzt}.`, "ja");
            return q(".w14-re-offen input").focus({ preventScroll: true });
          }
          lesen = { n: 0, t: "" };
          zeig();
          return k.melde("Bei 0 ist Schluss. Klicke jetzt die Reste in der richtigen Reihenfolge an.", "ja");
        }
        const b = e.target.closest(".w14-re-rest");
        if (!b || !lesen || b.classList.contains("weg")) return;
        const n = zeilen.length;
        if (+b.dataset.j != n - 1 - lesen.n)
          return k.melde("Erwin frisst immer von unten nach oben.", "nein");
        lesen.n++;
        lesen.t += b.textContent;
        zeig();
        if (lesen.n < n) return k.melde("Lecker. Und der nächste?", "ja");
        i++;
        k.stand(i);
        const satz = `<b>Richtig!</b> ${Z[i - 1]} ist im Dualsystem ${lesen.t}.`;
        if (i == Z.length) {
          k.melde(`${satz} ${d.ende || "Erwin ist satt."}`, "ja");
          return gut();
        }
        k.melde(satz, "ja");
        k.weiter("Nächste Zahl", start);
      };
      start();
    },
  });

  /* ---------- Welche Zahl zeigt Paul? ---------- */
  // runden: Zahlen. federn: so viele Federn hat das Rad
  SPIELKASTEN("w14", "pfau", {
    titel: "Welche Zahl zeigt Paul?",
    tipps: d => [
      "Nur die bunten Federn zählen. Addiere die Zahlen, die darauf stehen.",
      el => {
        const z = +el.querySelector(".w14-pf").dataset.z;
        if (!z) return "Alle Zahlen sind geschafft.";
        const W = [...dual(z)].map((b, i, a) => (+b ? 2 ** (a.length - 1 - i) : 0)).filter(Boolean);
        return `Rechne: ${W.join(" + ")}`;
      },
    ],
    bau(el, d, gut, k) {
      const Z = d.runden || [5, 9, 22, 35, 44, 63];
      const n = d.federn || 6;
      let i = 0;
      let sofort = 0;
      let patzer = false;
      const feder = (j, an) => {
        const w = -72 + (144 * j) / (n - 1);
        return `<g transform="translate(190 206) rotate(${w.toFixed(1)})" class="${an ? "an" : ""}"><path d="M-6 0L-22-114C-34-152-18-174 0-174C18-174 34-152 22-114L6 0Z"/><ellipse cy="-139" rx="21" ry="23"/><circle cy="-137" r="16"/><text y="-131" transform="rotate(${(-w).toFixed(1)} 0 -137)">${2 ** (n - 1 - j)}</text></g>`;
      };
      el.innerHTML = `<div class="w14-pf"><svg class="w14-pf-rad" viewBox="-18 14 416 256" role="img"></svg><div class="w14-pf-rechts"><p class="w14-pf-bits" aria-live="polite"></p>${FELD}</div>${k.fuss(Z.length, "Welche Dezimalzahl ist das?")}</div>`;
      const q = s => el.querySelector(s);
      const zeig = () => {
        const b = dual(Z[i], n);
        patzer = false;
        q(".w14-pf").dataset.z = Z[i];
        q(".w14-pf-rad").setAttribute("aria-label", `Pfau Paul zeigt ${b}`);
        q(".w14-pf-rad").innerHTML =
          `${[...b].map((x, j) => feder(j, +x)).join("")}<image href="${VP}pfau-vorn.svg" x="130" y="116" width="120" height="150"/>`;
        q(".w14-pf-bits").innerHTML = `${b}${tief(2)} = ?`;
      };
      const I = eingabe(el, "Dezimalzahl", w => {
        if (i >= Z.length) return;
        if (+w != Z[i]) {
          patzer = true;
          return k.melde(
            +w > Z[i] ? "Zu groß. Graue Federn zählen nicht mit." : "Zu klein. Hast du eine Feder vergessen?",
            "nein",
          );
        }
        sofort += !patzer;
        const W = [...dual(Z[i], n)].map((b, j) => (+b ? 2 ** (n - 1 - j) : 0)).filter(Boolean);
        const satz = `<b>Richtig!</b> ${W.join(" + ")}${W.length > 1 ? " = " + Z[i] : ""}`;
        i++;
        k.stand(i);
        I.value = "";
        if (i == Z.length) {
          q(".w14-pf").dataset.z = "";
          q(".w14-pf-bits").innerHTML = `${dual(Z[i - 1], n)}${tief(2)} = ${Z[i - 1]}`;
          k.melde(`${satz}. ${k.sterne(sofort / i)} ${d.ende || ""}`, "ja");
          return gut();
        }
        k.melde(satz, "ja");
        zeig();
        I.focus({ preventScroll: true });
      });
      zeig();
    },
  });

  /* ---------- Zahlen mit den Fingern zeigen ---------- */
  SPIELKASTEN("w14", "zeigen", {
    titel: "Zählen mit einer Hand",
    tipps: d => [
      "Der Daumen ist 1. Dann verdoppelt sich der Wert von Finger zu Finger: 2, 4, 8, 16.",
      el => {
        const z = +el.querySelector(".w14-fz").dataset.z;
        if (!z) return "Alle Zahlen sind geschafft.";
        const N = ["Daumen", "Zeigefinger", "Mittelfinger", "Ringfinger", "kleiner Finger"];
        return `Für ${z} brauchst du: ${N.filter((_, i) => (z >> i) & 1).join(", ")}.`;
      },
    ],
    bau(el, d, gut, k) {
      const Z = d.runden || [2, 5, 10, 19, 31];
      // Rechte Hand, Handfläche nach vorn. Je Finger: Name, dann Ansatz (x, y), Winkel und Länge,
      // zuerst ausgestreckt, dann eingeklappt. Eingeklappte Finger liegen auf der Handfläche.
      const F = [
        ["Daumen", [98, 226, -56, 84], [100, 240, 80, 66]],
        ["Zeigefinger", [122, 180, -12, 112], [122, 162, 184, 52]],
        ["Mittelfinger", [159, 174, -2, 128], [159, 154, 180, 60]],
        ["Ringfinger", [196, 176, 8, 116], [196, 157, 176, 57]],
        ["Kleiner Finger", [230, 190, 18, 92], [231, 172, 172, 46]],
      ];
      let an = F.map(() => 0);
      let i = 0;
      const stelle = ([x, y, w]) => `translate(${x} ${y}) rotate(${w})`;
      const kuppe = l => `V${16 - l}Q-17 ${-l} 0 ${-l}T17 ${16 - l}`;
      const zahl = ([, , w, l], j, y = 20 - l) =>
        `<text transform="rotate(${-w} 0 ${y})" y="${y + 7}">${2 ** j}</text>`;
      el.innerHTML = `<div class="w14-fz"><svg viewBox="0 20 330 290" class="w14-fz-hand"><path class="aermel" d="M136 284H222V314H136Z"/><path class="flaeche" d="M100 184Q98 166 116 166H222Q250 170 250 196V240Q250 284 208 286H148Q114 286 100 254Q84 236 76 220Q90 204 100 184Z"/><path class="linien" d="M150 274Q134 250 152 232M180 278Q184 252 214 246M172 262Q200 236 240 232"/>${F.map(
        ([n, A, B], j) =>
          `<g role="button" tabindex="0" aria-pressed="false" aria-label="${n}, Wert ${2 ** j}" data-j="${j}"><g class="lang" transform="${stelle(A)}"><path d="M-17 6${kuppe(A[3])}V6"/>${zahl(A, j)}</g><g class="kurz" transform="${stelle(B)}"><path d="M-17 0${kuppe(B[3])}V0Q17 14 0 14T-17 0Z"/>${zahl(B, j)}</g></g>`,
      ).join(
        "",
      )}</svg><div class="w14-fz-rechts"><p class="w14-fz-zahl" aria-live="polite"></p><p class="w14-fz-bits"></p></div>${k.fuss(Z.length, "Klicke auf die Finger, um sie auszustrecken.")}</div>`;
      const q = s => el.querySelector(s);
      const G = [...el.querySelectorAll("[data-j]")];
      const summe = () => an.reduce((a, b, j) => a + b * 2 ** j, 0);
      const zeig = () => {
        G.forEach((g, j) => g.setAttribute("aria-pressed", !!an[j]));
        q(".w14-fz-bits").innerHTML = `${[...an].reverse().join("")}${tief(2)} = ${summe()}`;
      };
      const runde = () => {
        q(".w14-fz").dataset.z = Z[i];
        q(".w14-fz-zahl").innerHTML = `Zeig die Zahl <b>${Z[i]}</b>`;
        an = an.map(() => 0);
        zeig();
      };
      const klick = j => {
        if (q(".w14-fz").classList.contains("fertig")) return;
        an[j] ^= 1;
        zeig();
        if (summe() != Z[i]) return;
        q(".w14-fz").classList.add("fertig");
        i++;
        k.stand(i);
        const satz = `<b>Richtig!</b> So zeigst du die ${Z[i - 1]}. Mach sie mit deiner echten Hand nach.`;
        if (i == Z.length) {
          q(".w14-fz").dataset.z = "";
          k.melde(`${satz} ${d.ende || ""}`, "ja");
          return gut();
        }
        k.melde(satz, "ja");
        k.weiter("Nächste Zahl", () => {
          q(".w14-fz").classList.remove("fertig");
          k.melde("Welche Finger brauchst du?");
          runde();
        });
      };
      G.forEach((g, j) => {
        g.onclick = () => klick(j);
        g.onkeydown = e => {
          if (e.key == " " || e.key == "Enter") {
            e.preventDefault();
            klick(j);
          }
        };
      });
      runde();
    },
  });

  /* ---------- Hilde packt Kartons ---------- */
  // auftraege: { t: Text, zahl: 65, gut: Satz } zum Packen, { t: Frage, antwort: 256, gut: Satz } zum Eintippen
  SPIELKASTEN("w14", "eier", {
    titel: "Hilde packt Kartons",
    tipps: d => [
      "Unter jedem Ei steht sein Stellenwert. Braune Eier zählen, weiße nicht.",
      el => {
        const a = d.auftraege[el.querySelector(".w14-ei").dataset.i];
        if (!a) return "Alle Kartons sind gepackt.";
        if (a.antwort != null) return a.tipp || "Mit jedem Ei mehr verdoppelt sich die Anzahl.";
        const W = [...dual(a.zahl)].map((b, i, x) => (+b ? 2 ** (x.length - 1 - i) : 0)).filter(Boolean);
        return a.zahl ? `Du brauchst diese Eier in Braun: ${W.join(", ")}.` : "Lass alle Eier weiß.";
      },
    ],
    bau(el, d, gut, k) {
      const A = d.auftraege;
      let i = 0;
      let bits = Array(8).fill(0);
      el.innerHTML = `<div class="w14-ei"><p class="w14-ei-t" aria-live="polite"></p><div class="w14-ei-unten"><img src="${VP}henne.svg" alt="Henne Hilde"><div class="w14-ei-karton">${bits
        .map(
          (_, j) =>
            `<button type="button" aria-pressed="false" aria-label="Ei mit dem Wert ${2 ** (7 - j)}"><i><b>0</b></i><span>${2 ** (7 - j)}</span></button>`,
        )
        .join(
          "",
        )}</div></div><p class="w14-ei-summe" aria-live="polite"></p>${FELD}${k.fuss(A.length, "")}</div>`;
      const q = s => el.querySelector(s);
      const E = [...el.querySelectorAll(".w14-ei-karton button")];
      const summe = () => bits.reduce((a, b, j) => a + b * 2 ** (7 - j), 0);
      const zeig = () => {
        E.forEach((e, j) => {
          e.setAttribute("aria-pressed", !!bits[j]);
          e.querySelector("b").textContent = bits[j];
        });
        q(".w14-ei-summe").innerHTML = `${bits.join("")}${tief(2)} = ${summe()}`;
      };
      const auftrag = () => {
        const a = A[i];
        q(".w14-ei").dataset.i = i;
        q(".w14-ei-t").innerHTML = a.t;
        q(".sp-ein").hidden = a.antwort == null;
        E.forEach(e => (e.disabled = a.antwort != null));
        q(".sp-ein input").value = "";
        if (a.antwort == null) bits = bits.map(() => 0);
        zeig();
        k.melde(a.antwort != null ? "Tipp deine Antwort ein." : "Klicke auf ein Ei, um es zu tauschen.");
      };
      const geschafft = () => {
        const a = A[i];
        E.forEach(e => (e.disabled = true));
        q(".sp-ein").hidden = true;
        i++;
        k.stand(i);
        const satz = `<b>Richtig!</b> ${a.gut || ""}`;
        if (i == A.length) {
          q(".w14-ei").dataset.i = "";
          k.melde(`${satz} ${d.ende || ""}`, "ja");
          return gut();
        }
        k.melde(satz, "ja");
        k.weiter("Nächster Karton", auftrag);
      };
      E.forEach((e, j) => {
        e.onclick = () => {
          bits[j] ^= 1;
          zeig();
          if (summe() == A[i].zahl) geschafft();
        };
      });
      eingabe(el, "Deine Antwort", w =>
        w == String(A[i].antwort) ? geschafft() : k.melde(A[i].nein || "Das stimmt noch nicht.", "nein"),
      );
      auftrag();
    },
  });
})();
