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
   passwort    Wie stark ist ein Passwort? */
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
    "Ä": ".-.-",
    "Ö": "---.",
    "Ü": "..--",
    "0": "-----",
    "1": ".----",
    "2": "..---",
    "3": "...--",
    "4": "....-",
    "5": ".....",
    "6": "-....",
    "7": "--...",
    "8": "---..",
    "9": "----.",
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
})();
