/* Werkzeuge zum Ausprobieren: Modul 2.8.1 Computergrafik

   lupe          Pixel und Vektor vergleichen
   druck         Wie scharf wird der Druck?
   lauflaenge    Reihen zusammenfassen
   kompression   JPG-Qualität
   mischer       Farben mischen
   logotest      Logo-Test */
(() => {
  // Motiv für die Werkzeuge zur Computergrafik: ein Segelboot, 300 × 220 Einheiten groß, s = Vergrößerung
  function boot(g, s) {
    g.save();
    g.scale(s, s);
    const f = (c, d) => {
      g.fillStyle = c;
      g.fill(new Path2D(d));
    };
    f("#bfe6fb", "M0 0h300v220H0z");
    f("#ffd21f", "M262 44a26 26 0 1 1-52 0a26 26 0 1 1 52 0");
    f("#ffffff", "M40 58q4-20 24-16q8-16 26-8q16-6 20 10q18 2 14 14z");
    f("#2f7fb5", "M0 150q25-10 50 0t50 0t50 0t50 0t50 0t50 0v70H0z");
    f("#7a4a21", "M146 26h7v122h-7z");
    f("#e8483b", "M160 32q58 42 66 98q-34 10-66 6z");
    f("#ffffff", "M140 44v90q-32 4-58-6q18-50 58-84z");
    f("#8a3d12", "M70 146h168q-10 34-40 40h-92q-26-8-36-40z");
    f("#5b9fcb", "M0 184q25-9 50 0t50 0t50 0t50 0t50 0t50 0v36H0z");
    g.restore();
  }

  Object.assign(WERKZEUGE, {
    lupe: {
      titel: "Pixel und Vektor vergleichen",
      bau(el) {
        el.innerHTML = `<div class="zweibild"><figure><canvas width="600" height="440" role="img" aria-label="Boot als Pixelgrafik"></canvas><figcaption>Pixelgrafik</figcaption></figure><figure><canvas width="600" height="440" role="img" aria-label="Boot als Vektorgrafik"></canvas><figcaption>Vektorgrafik</figcaption></figure></div><label>Vergrößerung: <output>1-fach</output><input type="range" min="0" max="100" value="0"></label><p class="satz" role="status"></p>`;
        const [a, b] = [...el.querySelectorAll("canvas")].map(c => c.getContext("2d"));
        const k = document.createElement("canvas");
        k.width = 150;
        k.height = 110;
        boot(k.getContext("2d"), 0.5);
        const zeig = () => {
          const z = Math.pow(24, el.querySelector("input").value / 100);
          const x = 300 - 168 * z;
          const y = 220 - 98 * z;
          const cx = Math.min(0, Math.max(600 - 600 * z, 300 - 352 * z));
          const cy = Math.min(0, Math.max(440 - 440 * z, 220 - 160 * z));
          void x;
          void y;
          for (const [g, q] of [
            [a, k],
            [b, null],
          ]) {
            g.setTransform(1, 0, 0, 1, 0, 0);
            g.clearRect(0, 0, 600, 440);
            g.setTransform(z, 0, 0, z, cx, cy);
            if (q) {
              g.imageSmoothingEnabled = false;
              g.drawImage(q, 0, 0, 600, 440);
            } else {
              boot(g, 2);
            }
          }
          el.querySelector("output").textContent =
            (z < 10 ? z.toFixed(1).replace(".", ",") : Math.round(z)) + "-fach";
          el.querySelector(".satz").textContent =
            z < 2
              ? "Von Weitem sehen beide Bilder gleich aus."
              : z < 7
                ? "Links erkennst du die ersten Treppen am Rand."
                : "Links siehst du einzelne Pixel. Rechts rechnet der Computer die Form bei jeder Größe neu aus, deshalb bleibt der Rand glatt.";
        };
        el.querySelector("input").oninput = zeig;
        zeig();
      },
    },

    druck: {
      titel: "Wie scharf wird der Druck?",
      bau(el) {
        el.innerHTML = `<div class="zweibild"><figure><canvas width="480" height="320" role="img" aria-label="Vergrößerter Ausschnitt aus dem Druck"></canvas><figcaption>Ein kleines Stück vom Druck unter der Lupe</figcaption></figure><div><label>Das Foto ist <output data-a></output> Pixel breit<input type="range" min="200" max="6000" step="100" value="3000" data-f="px"></label><label>Gedruckt ist es <output data-b></output> cm breit<input type="range" min="5" max="120" step="1" value="10" data-f="cm"></label><p class="gross"></p><p class="satz" role="status"></p></div></div>`;
        const $ = s => el.querySelector(s);
        const g = $("canvas").getContext("2d");
        const zeig = () => {
          const px = +$("[data-f=px]").value;
          const cm = +$("[data-f=cm]").value;
          const ppi = px / (cm / 2.54);
          const n = Math.max(4, Math.min(480, Math.round(ppi * 1.2)));
          const k = document.createElement("canvas");
          k.width = n;
          k.height = Math.round((n * 2) / 3);
          const q = k.getContext("2d");
          q.scale(n / 54, n / 54);
          q.translate(-56, -30);
          boot(q, 0.5);
          g.imageSmoothingEnabled = ppi > 250;
          g.drawImage(k, 0, 0, 480, 320);
          $("[data-a]").textContent = px;
          $("[data-b]").textContent = cm;
          $(".gross").textContent = `${Math.round(ppi)} ppi`;
          $(".satz").textContent =
            ppi >= 300
              ? "Gestochen scharf, auch wenn du ganz nah herangehst."
              : ppi >= 200
                ? "Gut. Nur mit der Lupe fällt etwas auf."
                : ppi >= 100
                  ? "Für ein Plakat in Ordnung, das man mit Abstand ansieht."
                  : "Zu wenig. Man sieht einzelne Pixel.";
        };
        el.querySelectorAll("input").forEach(i => (i.oninput = zeig));
        zeig();
      },
    },

    lauflaenge: {
      titel: "Reihen zusammenfassen",
      bau(el) {
        const F = ["W", "S", "R"];
        const N = { W: "weiß", S: "schwarz", R: "rot" };
        let Z = [..."WWWWWWSSSSSSRRRRWWWWWWSS"];
        const ok = [false, false];
        el.innerHTML = `<p>Klicke auf ein Pixel, um seine Farbe zu wechseln. W steht für Weiß, S für Schwarz, R für Rot.</p><div class="reihe" role="group" aria-label="Pixelreihe">${Z.map((z, i) => `<button type="button" data-i="${i}"></button>`).join("")}</div><table class="codes"><tbody><tr><th scope="row">Jedes Pixel einzeln</th><td data-a></td><td data-an></td></tr><tr><th scope="row">Zusammengefasst</th><td data-b></td><td data-bn></td></tr></tbody></table><ul class="ziele2"><li>Schaffe eine Reihe, die zusammengefasst höchstens 4 Zeichen braucht.</li><li>Schaffe eine Reihe, die durch das Zusammenfassen <b>länger</b> wird.</li></ul><p class="satz" role="status"></p>`;
        const $ = s => el.querySelector(s);
        const zeig = () => {
          const t = Z.join("");
          const c = t.replace(/(.)\1*/g, m => m.length + m[0]);
          el.querySelectorAll(".reihe button").forEach((b, i) => {
            b.className = "p" + Z[i];
            b.setAttribute("aria-label", `Pixel ${i + 1}: ${N[Z[i]]}`);
          });
          $("[data-a]").textContent = t;
          $("[data-an]").textContent = t.length + " Zeichen";
          $("[data-b]").textContent = c;
          $("[data-bn]").textContent = c.length + " Zeichen";
          if (c.length <= 4) ok[0] = true;
          if (c.length > t.length) ok[1] = true;
          el.querySelectorAll(".ziele2 li").forEach((l, i) => l.classList.toggle("ok", ok[i]));
          $(".satz").textContent =
            ok[0] && ok[1]
              ? "Beides geschafft! Große einfarbige Flächen lassen sich gut zusammenfassen, bunt gemischte Pixel nicht."
              : c.length < t.length
                ? `Du sparst ${Math.round((1 - c.length / t.length) * 100)} %, und trotzdem geht nichts verloren.`
                : "Hier hilft das Zusammenfassen nicht.";
        };
        $(".reihe").onclick = e => {
          const i = e.target.dataset.i;
          if (i == null) return;
          Z[i] = F[(F.indexOf(Z[i]) + 1) % 3];
          zeig();
        };
        el.insertAdjacentHTML(
          "beforeend",
          '<div class="knoepfe"><button type="button" class="hell" data-w>Alles weiß</button></div>',
        );
        $("[data-w]").onclick = () => {
          Z = Z.map(() => "W");
          zeig();
        };
        zeig();
      },
    },

    kompression: {
      titel: "JPG-Qualität",
      bau(el) {
        el.innerHTML = `<div class="zweibild"><figure><canvas width="480" height="320" role="img" aria-label="Vergrößerter Ausschnitt nach dem Speichern"></canvas><figcaption>Ausschnitt, vierfach vergrößert</figcaption></figure><div><span class="wege quer" role="group" aria-label="Bild wählen"><button type="button" aria-pressed="true">Foto</button><button type="button" aria-pressed="false">Schrift</button></span><label>JPG-Qualität: <output></output><input type="range" min="1" max="100" value="90"></label><table class="codes"><tbody><tr><th scope="row">Unkomprimiert</th><td data-r></td></tr><tr><th scope="row">PNG</th><td data-p></td></tr><tr><th scope="row">JPG</th><td data-j></td></tr></tbody></table><p class="satz" role="status"></p></div></div>`;
        const $ = s => el.querySelector(s);
        const g = $("canvas").getContext("2d");
        const B = [];
        let n = 0;
        let lauf = 0;
        const gr = b =>
          b < 1e6 ? Math.round(b / 1000) + " kB" : (b / 1e6).toFixed(2).replace(".", ",") + " MB";
        const blob = (c, t, q) => new Promise(j => c.toBlob(j, t, q));
        const zeig = async () => {
          const c = B[n];
          if (!c) return;
          const q = +$("input").value;
          const m = ++lauf;
          $("output").textContent = q + " %";
          const b = await blob(c, "image/jpeg", q / 100);
          const i = new Image();
          i.src = URL.createObjectURL(b);
          await i.decode().catch(() => {});
          if (m != lauf) return;
          const [x, y] = n ? [245, 150] : [95, 58];
          g.imageSmoothingEnabled = false;
          g.drawImage(i, x, y, 120, 80, 0, 0, 480, 320);
          URL.revokeObjectURL(i.src);
          c.png = c.png || (await blob(c, "image/png")).size;
          $("[data-r]").textContent = gr(c.width * c.height * 3);
          $("[data-p]").textContent = gr(c.png);
          $("[data-j]").textContent = gr(b.size);
          $(".satz").textContent = n
            ? q > 85
              ? "Bei Schrift sieht man schon hier leichte Schatten um die Kanten. PNG passt besser."
              : "Um die Buchstaben tanzen graue Flecken. Für Schrift und Logos ist PNG oder SVG besser."
            : q > 70
              ? "Kaum ein Unterschied zu sehen, aber die Datei ist viel kleiner."
              : q > 30
                ? "Schau auf das Fell und die Ränder: Feine Einzelheiten verschwinden."
                : "Jetzt siehst du die Blöcke, in die JPG das Bild zerlegt.";
        };
        const [f, s] = el.querySelectorAll(".wege button");
        [f, s].forEach(
          (b, i) =>
            (b.onclick = () => {
              n = i;
              f.setAttribute("aria-pressed", !i);
              s.setAttribute("aria-pressed", !!i);
              zeig();
            }),
        );
        $("input").oninput = zeig;
        const c = document.createElement("canvas");
        c.width = 600;
        c.height = 400;
        const t = c.getContext("2d");
        t.fillStyle = "#fff";
        t.fillRect(0, 0, 600, 400);
        t.fillStyle = "#1a6fb8";
        t.beginPath();
        t.arc(300, 200, 150, 0, 7);
        t.fill();
        t.fillStyle = "#fff";
        t.font = "700 64px Poppins, sans-serif";
        t.textAlign = "center";
        t.fillText("Realschule", 300, 220);
        t.fillStyle = "#c8102e";
        t.fillRect(0, 340, 600, 60);
        document.fonts?.ready.then(() => {
          B[1] = c;
          if (n) zeig();
        });
        B[1] = c;
        const i = new Image();
        i.onload = () => {
          const k = document.createElement("canvas");
          k.width = i.naturalWidth;
          k.height = i.naturalHeight;
          k.getContext("2d").drawImage(i, 0, 0);
          try {
            k.getContext("2d").getImageData(0, 0, 1, 1);
            B[0] = k;
          } catch (e) {
            n = 1;
          }
          zeig();
        };
        i.src = "bilder/werkstatt/katze.jpg";
      },
    },

    mischer: {
      titel: "Farben mischen",
      bau(el, d = {}) {
        const Z = d.ziele || [
          ["Gelb", "#ffff00"],
          ["Orange", "#ff8c00"],
          ["Violett", "#8c00ff"],
          ["Rosa", "#ffb4c8"],
        ];
        let art = "rgb";
        let n = 0;
        const R = {
          rgb: [
            ["Rot", 255, "#f00"],
            ["Grün", 255, "#0c0"],
            ["Blau", 255, "#00f"],
          ],
          cmyk: [
            ["Cyan", 100, "#00aeef"],
            ["Magenta", 100, "#ec008c"],
            ["Gelb", 100, "#e6cf00"],
            ["Schwarz", 100, "#111"],
          ],
        };
        const W = { rgb: [120, 0, 0], cmyk: [0, 0, 0, 0] };
        el.innerHTML = `<div class="mischer"><canvas width="360" height="300" role="img" aria-label="Drei Kreise, die sich überlappen"></canvas><div><span class="wege quer" role="group" aria-label="Farbmodell"><button type="button" aria-pressed="true">RGB: Licht</button><button type="button" aria-pressed="false">CMYK: Druckfarbe</button></span><div class="schieber"></div><div class="proben"><span><i data-z></i><b data-zn></b></span><span><i data-m></i><b>Deine Farbe</b></span></div><p class="satz" role="status"></p><div class="knoepfe"><button type="button" class="hell" data-n>Nächste Farbe</button></div></div></div>`;
        const $ = s => el.querySelector(s);
        const g = $("canvas").getContext("2d");
        const hex = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16));
        const farbe = () =>
          art == "rgb"
            ? W.rgb
            : [0, 1, 2].map(i => Math.round(255 * (1 - W.cmyk[i] / 100) * (1 - W.cmyk[3] / 100)));
        const zeig = () => {
          const w = W[art];
          const P = [
            [180, 105],
            [130, 190],
            [230, 190],
          ];
          g.globalCompositeOperation = "source-over";
          g.fillStyle = art == "rgb" ? "#000" : "#fff";
          g.fillRect(0, 0, 360, 300);
          g.globalCompositeOperation = art == "rgb" ? "lighter" : "multiply";
          P.forEach(([x, y], i) => {
            g.fillStyle =
              art == "rgb"
                ? `rgb(${[0, 1, 2].map(j => (j == i ? w[i] : 0)).join()})`
                : `rgb(${[0, 1, 2].map(j => (j == i ? Math.round(255 * (1 - w[i] / 100)) : 255)).join()})`;
            g.beginPath();
            g.arc(x, y, 88, 0, 7);
            g.fill();
          });
          if (art == "cmyk" && w[3]) {
            g.fillStyle = `rgba(0,0,0,${w[3] / 100})`;
            g.globalCompositeOperation = "source-over";
            g.fillRect(0, 0, 360, 300);
          }
          const f = farbe();
          const z = hex(Z[n][1]);
          const a = Math.hypot(...f.map((v, i) => v - z[i]));
          $("[data-m]").style.background = `rgb(${f.join()})`;
          $("[data-z]").style.background = Z[n][1];
          $("[data-zn]").textContent = "Ziel: " + Z[n][0];
          $(".satz").textContent =
            a < 34
              ? `Getroffen! ${Z[n][0]} ist gemischt.`
              : a < 90
                ? "Du bist nah dran."
                : art == "rgb"
                  ? "Alle drei Regler auf 0 ergeben Schwarz, alle auf 255 Weiß."
                  : "Alle Regler auf 0 ergeben Weiß: Das Papier bleibt frei.";
          $(".satz").classList.toggle("gut", a < 34);
          $("[data-n]").textContent = n + 1 < Z.length ? "Nächste Farbe" : "Von vorne";
        };
        const bau = () => {
          $(".schieber").innerHTML = R[art]
            .map(
              ([t, m, c], i) =>
                `<label><span><i style="background:${c}"></i>${t}: <output>${W[art][i]}</output>${art == "cmyk" ? " %" : ""}</span><input type="range" min="0" max="${m}" value="${W[art][i]}" data-i="${i}"></label>`,
            )
            .join("");
          el.querySelectorAll(".schieber input").forEach(
            r =>
              (r.oninput = () => {
                W[art][r.dataset.i] = +r.value;
                r.previousElementSibling.querySelector("output").textContent = r.value;
                zeig();
              }),
          );
          zeig();
        };
        const [a, b] = el.querySelectorAll(".wege button");
        [a, b].forEach(
          (k, i) =>
            (k.onclick = () => {
              art = i ? "cmyk" : "rgb";
              a.setAttribute("aria-pressed", !i);
              b.setAttribute("aria-pressed", !!i);
              bau();
            }),
        );
        $("[data-n]").onclick = () => {
          n = (n + 1) % Z.length;
          zeig();
        };
        if (d.art == "cmyk") {
          b.click();
        } else {
          bau();
        }
      },
    },

    logotest: {
      titel: "Logo-Test",
      bau(el) {
        el.innerHTML = `<label class="dateifeld">Dein Logo als SVG- oder PNG-Datei<input type="file" accept=".svg,.png,image/svg+xml,image/png"></label><div class="logotest"><figure class="lt-tab"><span><img alt=""></span><figcaption>Browser-Tab</figcaption></figure><figure class="lt-app"><span><img alt=""></span><figcaption>App</figcaption></figure><figure class="lt-brief"><span><img alt=""><i></i><i></i><i></i></span><figcaption>Brief</figcaption></figure><figure class="lt-sw"><span><img alt=""></span><figcaption>Schwarzweiß-Kopie</figcaption></figure><figure class="lt-dunkel"><span><img alt=""></span><figcaption>Dunkler Hintergrund</figcaption></figure><figure class="lt-fern"><span><img alt=""></span><figcaption>Aus der Ferne</figcaption></figure></div><p class="satz" role="status">Hier steht noch ein Beispiel. Lade dein eigenes Logo, um es zu testen. Es bleibt auf deinem Gerät.</p>`;
        const setze = u => el.querySelectorAll("img").forEach(i => (i.src = u));
        setze("bilder/werkstatt/beispiel-logo.svg");
        el.querySelector("[type=file]").onchange = e => {
          const f = e.target.files[0];
          if (!f) return;
          const u = URL.createObjectURL(f);
          const b = new Image();
          b.onload = () => {
            setze(u);
            el.querySelector(".satz").textContent =
              "Erkennst du dein Logo auch ganz klein und ohne Farbe? Wenn nicht: Lass Einzelheiten weg.";
          };
          b.onerror = () =>
            (el.querySelector(".satz").textContent =
              "Diese Datei lässt sich nicht öffnen. Speichere dein Logo als SVG oder PNG.");
          b.src = u;
        };
      },
    },
  });
})();
