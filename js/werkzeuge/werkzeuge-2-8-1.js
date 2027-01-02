/* Spiele und Werkzeuge für Modul 2.8.1 (Das ist Kuhnst!), Stunde 1 bis 7. Die übrigen stehen in werkzeuge-2-8-1-teil-2.js,
   die Ausstellungstafel in tafel-2-8-1.js. Aussehen: css/kuhnst-werkzeuge.css. Reihenfolge wie in den Stunden.

   lupe            P. Ixel und V. Ektor unter der Lupe (zum Ausprobieren)
   kuh-gatter      Aussagen oder Aufträge ins richtige Gatter treiben, bis zu fünf Gatter
   kuh-druck       Bilder bestellen: Wie viele Pixel braucht ein Druck?
   kuh-streifen    Muster zeichnen, das sich gut zusammenfassen lässt (verlustfreie Kompression)
   kompression     JPG-Qualität an Foto und Schrift (zum Ausprobieren)
   kuh-licht       Farben mischen mit Licht (RGB) und mit Druckfarbe (CMYK)
   kuh-ebenen      Ebenen in die richtige Reihenfolge bringen, dazu Deckkraft und Maske
   kuh-ausschnitt  ein Foto, mehrere Schlagzeilen: Der Ausschnitt entscheidet
   kuh-gericht     Darf man das? Urteil und Begründung
   kuh-ordinaten   SVG-Code lesen und schreiben
   kuh-spiegel     Muster an Achsen spiegeln oder drehen */
{
  const B = "bilder/kuhnst/";
  const F = "bilder/figuren/";
  const wackel = el => {
    if (!el) return;
    el.classList.remove("kw-wackel");
    void el.offsetWidth; // sonst läuft die Bewegung kein zweites Mal
    el.classList.add("kw-wackel");
  };
  const ladeBild = u =>
    new Promise((ja, nein) => {
      const b = new Image();
      b.onload = () => ja(b);
      b.onerror = nein;
      b.src = u;
    });
  // Zahlen wie in den Texten: 3000, aber 12 000
  const komma = (x, n = 0) =>
    x
      .toLocaleString("de-DE", { maximumFractionDigits: n, useGrouping: Math.abs(x) >= 1e4 })
      .replace(/\./g, "\u00a0");
  const gross = b =>
    b < 1000
      ? `${komma(b)} Byte`
      : b < 1e6
        ? `${komma(b / 1000, b < 1e4 ? 1 : 0)} kB`
        : `${komma(b / 1e6, b < 1e7 ? 1 : 0)} MB`;

  /* ---------- Stunde 1: Lupe ---------- */
  WERKZEUGE.lupe = {
    titel: "Fell unter der Lupe",
    klasse: "k28",
    bau(el) {
      el.innerHTML = `<div class="kw-lupe"><figure><div class="kw-glas px"><canvas width="96" height="72" role="img" aria-label="P. Ixel als Pixelgrafik"></canvas></div><figcaption><img src="${B}kopf-ixel.svg" alt=""><b>Pixelgrafik</b></figcaption></figure><figure><div class="kw-glas"><img src="${B}lupe.svg" alt="Dasselbe Bild als Vektorgrafik"></div><figcaption><img src="${B}kopf-ektor.svg" alt=""><b>Vektorgrafik</b></figcaption></figure></div><label class="kw-regler">Vergrößerung: <output>1-fach</output><input type="range" min="0" max="100" value="0"></label><p class="satz" role="status"></p>`;
      const r = el.querySelector("input");
      const zeig = () => {
        const z = Math.pow(22, r.value / 100);
        el.querySelectorAll(".kw-glas > *").forEach(x => (x.style.transform = `scale(${z})`));
        el.querySelector("output").textContent = `${komma(z, z < 10 ? 1 : 0)}-fach`;
        el.querySelector(".satz").textContent =
          z < 1.8
            ? "Von Weitem sehen beide Bilder gleich aus."
            : z < 6
              ? "Links erkennst du die ersten Treppen am Rand."
              : "Links siehst du einzelne Pixel. Rechts rechnet der Computer jede Form neu aus, deshalb bleibt der Rand glatt.";
      };
      r.oninput = zeig;
      zeig();
      ladeBild(`${B}lupe.svg`).then(b => {
        const g = el.querySelector("canvas").getContext("2d");
        g.fillStyle = "#cfeefc";
        g.fillRect(0, 0, 96, 72);
        g.drawImage(b, 0, 0, 96, 72);
      });
    },
  };

  /* ---------- Gatter ----------
     daten: { frage, gatter: [[Figur, Name], …], dinge: [[Text, Nummer des Gatters, Begründung, Bild], …], ende } */
  SPIELKASTEN("k28", "kuh-gatter", {
    titel: "Ins richtige Gatter",
    tipps: d => d.tipps || [],
    bau(el, d, gut, k) {
      const offen = k.misch(d.dinge.map((_, i) => i));
      const n = offen.length;
      let [da, fehler, schon] = [0, 0, false];
      el.innerHTML = `<div class="kw-zettel" aria-live="polite"></div><div class="kw-gatter" style="--n:${d.gatter.length}">${d.gatter
        .map(
          ([b, t], i) =>
            `<button type="button" data-i="${i}"><span class="kw-figuren">${[]
              .concat(b)
              .map(x => `<img src="${F}${x}.svg" alt="">`)
              .join("")}</span><b>${t}</b></button>`,
        )
        .join("")}</div>${k.fuss(n, d.frage || "Wohin damit? Klick auf ein Gatter.")}`;
      const q = s => el.querySelector(s);
      const zeige = () => {
        const [t, , , bild] = d.dinge[offen[0]];
        q(".kw-zettel").innerHTML = `${bild ? `<img src="${bild}" alt="">` : ""}<p>${t}</p>`;
        q(".kw-zettel").classList.remove("fort");
        el.querySelectorAll(".kw-gatter button").forEach(
          b => ((b.disabled = false), b.classList.remove("raus", "rein")),
        );
        schon = false;
        k.passt();
      };
      const nimm = i => {
        const [, soll, warum] = d.dinge[offen[0]];
        const b = el.querySelectorAll(".kw-gatter button")[i];
        if (![].concat(soll).includes(i)) {
          if (!schon) fehler++;
          schon = true;
          b.disabled = true;
          b.classList.add("raus");
          wackel(q(".kw-zettel"));
          return k.melde(d.falsch || "Da passt es nicht hinein. Lies noch einmal genau.", "nein");
        }
        offen.shift();
        k.stand(++da);
        b.classList.add("rein");
        q(".kw-zettel").classList.add("fort");
        el.querySelectorAll(".kw-gatter button").forEach(x => (x.disabled = true));
        k.melde(`Genau. ${warum || ""}`, "ja");
        if (offen.length) return k.weiter("Weiter", () => (k.melde(d.frage || "Wohin damit?"), zeige()));
        k.melde(`${k.sterne(1 - fehler / n)} ${warum || ""} ${d.ende || ""}`, "ja");
        gut();
      };
      q(".kw-gatter").onclick = e => {
        const b = e.target.closest("button");
        if (b && !b.disabled) nimm(+b.dataset.i);
      };
      zeige();
      el.loese = () => {
        while (offen.length) {
          nimm([].concat(d.dinge[offen[0]][1])[0]);
          el.querySelector(".sp-fuss .weiter")?.click();
        }
      };
    },
  });

  /* ---------- Stunde 2: Bilder bestellen ----------
     daten: { auftraege: [{ name, cm (Breite), ppi (so viele braucht es), text, figur }] } */
  SPIELKASTEN("k28", "kuh-druck", {
    titel: "Die Bilderbestellung",
    tipps: d => [
      "Rechne zuerst in Zoll um: Breite in cm geteilt durch 2,54.",
      "Dann gilt: Zoll mal ppi ergibt die Pixel, die das Bild breit sein muss.",
      el => {
        const a = d.auftraege[el.dataset.i || 0];
        return `Hier: ${komma(a.cm)} : 2,54 ≈ ${komma(a.cm / 2.54)} Zoll. ${komma(a.cm / 2.54)} · ${a.ppi} ≈ ${komma(Math.round((a.cm / 2.54) * a.ppi))} Pixel.`;
      },
    ],
    bau(el, d, gut, k) {
      let [i, fehler] = [0, 0];
      const [MIN, MAX] = [60, 24000];
      el.innerHTML = `<div class="kw-druck"><figure><canvas width="420" height="280" role="img" aria-label="Ein Stück vom Druck unter der Lupe"></canvas><figcaption>Ein Stück vom Druck, ganz nah</figcaption></figure><div><p class="kw-auftrag"></p><label class="kw-regler">Das Bild ist <output></output> breit<input type="range" min="0" max="1000" value="330"></label><dl><div><dt>Dichte</dt><dd data-w="ppi"></dd></div><div><dt>Ohne Kompression</dt><dd data-w="mb"></dd></div></dl><button type="button" class="laden kw-los">Drucken</button></div></div>${k.fuss(d.auftraege.length, "Genug Pixel, aber nicht viel zu viele: Stell den Regler ein und druck.")}`;
      const q = s => el.querySelector(s);
      const r = q("input");
      const g = q("canvas").getContext("2d");
      let b = null;
      const px = () => {
        const x = MIN * Math.pow(MAX / MIN, r.value / 1000);
        return x < 1000 ? Math.round(x / 10) * 10 : Math.round(x / 50) * 50;
      };
      const ppi = () => px() / (d.auftraege[i].cm / 2.54);
      const zeig = () => {
        const a = d.auftraege[i];
        const p = ppi();
        q("output").textContent = `${komma(px())} Pixel`;
        q("[data-w=ppi]").textContent = `${komma(Math.round(p))} ppi`;
        q("[data-w=mb]").textContent = gross(px() * px() * 0.667 * 3);
        // Was scharf genug ist, wird auch scharf gezeigt: so viele Kästchen, wie man aus diesem Abstand sähe
        const n = Math.max(5, Math.min(420, Math.round((p / a.ppi) * 130)));
        const c = KUHNST.leinwand(n, (n * 2) / 3);
        if (b) {
          const t = c.getContext("2d");
          t.imageSmoothingQuality = "high";
          t.drawImage(b, 470, 300, 660, 440, 0, 0, c.width, c.height);
        }
        g.imageSmoothingEnabled = n > 128;
        g.drawImage(c, 0, 0, 420, 280);
      };
      const neu = () => {
        const a = d.auftraege[i];
        el.dataset.i = i;
        q(".kw-auftrag").innerHTML =
          `<b>${a.name}</b>, ${a.cm < 100 ? `${komma(a.cm)} cm` : `${komma(a.cm / 100, 1)} m`} breit. ${a.text} Gebraucht werden <b>${a.ppi} ppi</b>.`;
        zeig();
      };
      r.oninput = zeig;
      const druck = () => {
        const a = d.auftraege[i];
        const v = ppi() / a.ppi;
        if (v < 0.96 || v > 2) {
          fehler++;
          wackel(q("figure"));
          return k.melde(
            v < 0.96
              ? `Zu wenig: nur ${komma(Math.round(ppi()))} ppi. Das wird pixelig.`
              : "Scharf ist es, aber die Datei ist unnötig riesig. Die Druckerei stöhnt. Es geht mit weniger.",
            "nein",
          );
        }
        k.stand(++i);
        const t = `Passt! ${komma(a.cm)} cm sind ${komma(a.cm / 2.54)} Zoll, mal ${a.ppi} ppi ergibt rund ${komma(Math.round((a.cm / 2.54) * a.ppi))} Pixel.`;
        if (i == d.auftraege.length) {
          q(".kw-los").disabled = r.disabled = true;
          k.melde(`${k.sterne(1 - fehler * 0.12)} ${t} ${d.ende || ""}`, "ja");
          return gut();
        }
        k.melde(t, "ja");
        k.weiter("Nächster Auftrag", () => {
          k.melde("Und wie viele Pixel braucht dieses Bild?");
          neu();
          q(".kw-los").disabled = false;
        });
        q(".kw-los").disabled = true;
      };
      q(".kw-los").onclick = druck;
      neu();
      ladeBild(`${B}lupe.svg`).then(x => {
        b = KUHNST.leinwand(1600, 1200);
        b.getContext("2d").drawImage(x, 0, 0, 1600, 1200);
        zeig();
      });
      el.loese = () => {
        for (let s = 0; s < 20 && i < d.auftraege.length; s++) {
          const a = d.auftraege[i];
          r.value = (1000 * Math.log(((a.cm / 2.54) * a.ppi * 1.2) / MIN)) / Math.log(MAX / MIN);
          zeig();
          druck();
          el.querySelector(".sp-fuss .weiter")?.click();
        }
      };
    },
  });

  /* ---------- Stunde 2: Gittis Muster ----------
     daten: { hoechstens: 64, farben: 3, bemalt: 90 } Das fertige Muster kommt auf die Kuh */
  SPIELKASTEN("k28", "kuh-streifen", {
    titel: "Gittis Muster",
    tipps: () => [
      "„24W“ heißt: 24-mal Weiß. Das sind nur drei Zeichen für eine ganze Reihe.",
      "Ein Klick auf die Zeichen rechts färbt die ganze Reihe auf einmal.",
      "Quer gestreift ist billig, längs gestreift ist teuer. Zähl, wie oft in einer Reihe die Farbe wechselt.",
    ],
    bau(el, d, gut, k) {
      const [BR, HO] = [24, 12];
      const FARBE = {
        W: ["Weiß", "#ffffff"],
        B: ["Blau", "#1d7ca1"],
        R: ["Rot", "#e8483b"],
        G: ["Gelb", "#ffd21f"],
        S: ["Schwarz", "#22303c"],
      };
      const M = Array.from({ length: HO }, () => Array(BR).fill("W"));
      let stift = "B";
      let fertig = false;
      el.innerHTML = `<div class="kw-streifen"><div class="kw-raster" style="--b:${BR}">${M.map((z, y) => z.map((_, x) => `<i data-p="${x},${y}"></i>`).join("")).join("")}</div><ol class="kw-code">${M.map((_, y) => `<li><button type="button" data-z="${y}" aria-label="Reihe ${y + 1} ganz färben"></button></li>`).join("")}</ol></div><div class="kw-farben" role="group" aria-label="Farbe wählen">${Object.entries(
        FARBE,
      )
        .map(
          ([f, [n, c]]) =>
            `<button type="button" data-f="${f}" style="--c:${c}" aria-label="${n}" aria-pressed="${f == stift}"><i></i>${f}</button>`,
        )
        .join(
          "",
        )}<button type="button" class="hell" data-weg>Alles weiß</button></div><ul class="kw-ziele"><li>mindestens <b>${d.farben} Farben</b> (Weiß zählt nicht)</li><li>mindestens <b>${d.bemalt} Kästchen</b> bemalt</li><li>höchstens <b>${d.hoechstens} Zeichen</b> Code</li></ul>${k.fuss(0, "Mal Gitti ein Muster. Rechts steht, was der Computer davon speichert.")}`;
      const q = s => el.querySelector(s);
      const I = [...el.querySelectorAll(".kw-raster i")];
      const packe = z => z.join("").replace(/(.)\1*/g, m => m.length + m[0]);
      const zeig = () => {
        const C = M.map(packe);
        const lang = C.join("").length;
        const F1 = new Set(M.flat().filter(f => f != "W"));
        const voll = M.flat().filter(f => f != "W").length;
        M.forEach((z, y) => z.forEach((f, x) => (I[y * BR + x].className = "f" + f)));
        el.querySelectorAll(".kw-code button").forEach((b, y) => (b.textContent = C[y]));
        const ok = [F1.size >= d.farben, voll >= d.bemalt, lang <= d.hoechstens];
        el.querySelectorAll(".kw-ziele li").forEach((l, i) => l.classList.toggle("ok", ok[i]));
        const alle = ok.every(Boolean);
        if (alle && !fertig) {
          fertig = true;
          gut();
        }
        k.melde(
          `${alle ? "Geschafft! " : ""}<b>${lang} Zeichen</b> statt ${BR * HO}. ${alle ? "Und trotzdem geht kein einziges Kästchen verloren. Das nennt man verlustfrei." : lang > BR * HO ? "Das ist sogar mehr als ohne Kompression! Jeder Farbwechsel in einer Reihe kostet zwei Zeichen." : lang > d.hoechstens ? "Zu viele Farbwechsel in einer Reihe kosten Speicher." : ""}`,
          alle ? "ja" : "",
        );
        if (fertig && alle) {
          const c = KUHNST.leinwand(BR, HO);
          const g = c.getContext("2d");
          M.forEach((z, y) => z.forEach((f, x) => ((g.fillStyle = FARBE[f][1]), g.fillRect(x, y, 1, 1))));
          KUHNST.haenge(2, "streifen", c);
        }
      };
      let malt = false;
      const male = e => {
        const t = document.elementFromPoint(e.clientX, e.clientY)?.closest?.(".kw-raster i");
        if (!t || !el.contains(t)) return;
        const [x, y] = t.dataset.p.split(",").map(Number);
        if (M[y][x] == stift) return;
        M[y][x] = stift;
        zeig();
      };
      const R = q(".kw-raster");
      R.onpointerdown = e => {
        malt = true;
        try {
          R.setPointerCapture(e.pointerId);
        } catch (x) {
          // im Test gibt es den Zeiger nicht wirklich
        }
        male(e);
      };
      R.onpointermove = e => malt && male(e);
      R.onpointerup = R.onpointercancel = () => (malt = false);
      q(".kw-code").onclick = e => {
        const y = e.target.dataset.z;
        if (y == null) return;
        M[y].fill(stift);
        zeig();
      };
      q(".kw-farben").onclick = e => {
        const b = e.target.closest("button");
        if (!b) return;
        if ("weg" in b.dataset) {
          M.forEach(z => z.fill("W"));
          return zeig();
        }
        stift = b.dataset.f;
        el.querySelectorAll("[data-f]").forEach(x => x.setAttribute("aria-pressed", x == b));
      };
      zeig();
      el.loese = () => {
        [1, 2, 5, 6, 9, 10].forEach((y, i) => M[y].fill("BRG"[i % 3]));
        zeig();
      };
    },
  });

  /* ---------- Stunde 2: JPG ---------- */
  WERKZEUGE.kompression = {
    titel: "JPG-Qualität",
    klasse: "k28",
    bau(el) {
      el.innerHTML = `<div class="zweibild"><figure><canvas width="480" height="320" role="img" aria-label="Vergrößerter Ausschnitt nach dem Speichern"></canvas><figcaption>Ausschnitt, vierfach vergrößert</figcaption></figure><div><span class="wege quer" role="group" aria-label="Bild wählen"><button type="button" aria-pressed="true">Foto</button><button type="button" aria-pressed="false">Schrift</button></span><label class="kw-regler">JPG-Qualität: <output></output><input type="range" min="2" max="95" value="90"></label><table class="kw-groessen"><tr><th scope="row">Ohne Kompression</th><td data-r></td></tr><tr><th scope="row">PNG (P. N. Gans)</th><td data-p></td></tr><tr><th scope="row">JPG (J. P. Gams)</th><td data-j></td></tr></table></div></div><p class="satz" role="status"></p>`;
      const $ = s => el.querySelector(s);
      const g = $("canvas").getContext("2d");
      const C = [];
      let n = 0;
      let lauf = 0;
      const blob = (c, t, q) => new Promise(j => c.toBlob(j, t, q));
      const zeig = async () => {
        const c = C[n];
        if (!c) return;
        const q = +$("input").value;
        const m = ++lauf;
        $("output").textContent = q + " %";
        const b = await blob(c, "image/jpeg", q / 100);
        const u = URL.createObjectURL(b);
        const i = await ladeBild(u).catch(() => null);
        if (m != lauf || !i) return;
        const [x, y] = n ? [245, 150] : [95, 58];
        g.imageSmoothingEnabled = false;
        g.drawImage(i, x, y, 120, 80, 0, 0, 480, 320);
        URL.revokeObjectURL(u);
        c.png = c.png || (await blob(c, "image/png")).size;
        $("[data-r]").textContent = gross(c.width * c.height * 3);
        $("[data-p]").textContent = gross(c.png);
        $("[data-j]").textContent = gross(b.size);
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
      const K = [...el.querySelectorAll(".wege button")];
      K.forEach(
        (b, i) =>
          (b.onclick = () => {
            n = i;
            K.forEach((x, j) => x.setAttribute("aria-pressed", i == j));
            zeig();
          }),
      );
      $("input").oninput = zeig;
      const c = (C[1] = KUHNST.leinwand(600, 400));
      const t = c.getContext("2d");
      const male = () => {
        t.fillStyle = "#fff";
        t.fillRect(0, 0, 600, 400);
        t.fillStyle = "#1a6fb8";
        t.beginPath();
        t.arc(300, 200, 150, 0, 7);
        t.fill();
        t.fillStyle = "#fff";
        t.font = "700 64px Poppins, sans-serif";
        t.textAlign = "center";
        t.fillText("Kuhnsthalle", 300, 220);
        t.fillStyle = "#c8102e";
        t.fillRect(0, 340, 600, 60);
        c.png = 0;
        if (n) zeig();
      };
      male();
      document.fonts?.ready.then(male);
      ladeBild("bilder/werkstatt/katze.jpg").then(i => {
        C[0] = KUHNST.leinwand(i.naturalWidth, i.naturalHeight);
        C[0].getContext("2d").drawImage(i, 0, 0);
        zeig();
      });
    },
  };

  /* ---------- Stunde 3: Licht und Druckfarbe ----------
     daten: { rgb: [[Name, "#ffff00"], …], cmyk: […] } */
  SPIELKASTEN("k28", "kuh-licht", {
    titel: "Licht an, Farbe drauf",
    tipps: () => [
      "Licht: Alle Regler auf 0 sind Schwarz, alle auf 255 sind Weiß. Gelb entsteht aus Rot und Grün.",
      "Orange ist Gelb mit weniger Grün. Rosa ist Rot, zu dem viel Grün und Blau dazukommt.",
      "Druckfarbe: Umgekehrt! Wenig Farbe ergibt helle Töne. Cyan und Gelb zusammen ergeben Grün, Magenta und Gelb ergeben Rot.",
    ],
    bau(el, d, gut, k) {
      const Z = [...(d.rgb || []).map(z => ["rgb", ...z]), ...(d.cmyk || []).map(z => ["cmyk", ...z])];
      const R = {
        rgb: [
          ["Rot", 255, "#ff2d2d"],
          ["Grün", 255, "#18b53c"],
          ["Blau", 255, "#2f55ff"],
        ],
        cmyk: [
          ["Cyan", 100, "#00aeef"],
          ["Magenta", 100, "#ec008c"],
          ["Gelb", 100, "#f2d600"],
          ["Schwarz", 100, "#1d1d1d"],
        ],
      };
      let n = 0;
      let W = [];
      let warte = false;
      const RUMPF =
        "M-62 -108C-40 -117 44 -118 68 -109C85 -102 88 -82 84 -60C82 -44 74 -37 60 -36C36 -31 -28 -31 -48 -37C-66 -43 -72 -60 -72 -78C-72 -94 -70 -105 -62 -108Z";
      el.innerHTML = `<div class="kw-licht"><svg viewBox="0 0 360 290" role="img" aria-label="Die Kuh in der gemischten Farbe"></svg><div><div class="kw-proben"><span><i data-z></i><small data-zn></small></span><span><i data-m></i><small>deine Mischung</small></span></div><div class="kw-schieber"></div></div></div>${k.fuss(Z.length, "")}`;
      const q = s => el.querySelector(s);
      const hex = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16));
      const farbe = () =>
        Z[n][0] == "rgb" ? W : [0, 1, 2].map(i => Math.round(255 * (1 - W[i] / 100) * (1 - W[3] / 100)));
      const szene = art => {
        const kuh = f =>
          `<g transform="translate(184 268) scale(1.16)"><path d="${RUMPF}" fill="${f}"/></g><image href="${B}kuh-3-steht.svg" x="5" y="-6" width="332" height="285"/>`;
        return art == "rgb"
          ? `<rect width="360" height="290" rx="10" fill="#15193a"/><g style="mix-blend-mode:screen">${[
              [70, 0],
              [180, 1],
              [290, 2],
            ]
              .map(
                ([x, i]) =>
                  `<path data-l="${i}" d="M${x - 12} 26L${180 + (i - 1) * 34 - 88} 276H${180 + (i - 1) * 34 + 88}L${x + 12} 26Z"/>`,
              )
              .join(
                "",
              )}</g>${[70, 180, 290].map((x, i) => `<path d="M${x - 17} 4h34l-5 26h-24Z" fill="#33424d" stroke="#11181b" stroke-width="4"/><ellipse data-b="${i}" cx="${x}" cy="31" rx="13" ry="5" stroke="#11181b" stroke-width="3.5"/>`).join("")}${kuh("#fff")}`
          : `<rect width="360" height="290" rx="10" fill="#dfe6e9"/><rect x="14" y="12" width="332" height="270" fill="#fff" stroke="#11181b" stroke-width="4"/>${kuh("#fff")}`;
      };
      const zeig = () => {
        const [art, name, soll] = Z[n];
        const f = farbe();
        const rgb = `rgb(${f.join()})`;
        q("svg > g[transform] path").setAttribute("fill", rgb);
        if (art == "rgb")
          [0, 1, 2].forEach(i => {
            const c = `rgb(${[0, 1, 2].map(j => (i == j ? W[i] : 0)).join()})`;
            q(`[data-l="${i}"]`).setAttribute("fill", c);
            q(`[data-l="${i}"]`).setAttribute("opacity", 0.6);
            q(`[data-b="${i}"]`).setAttribute("fill", W[i] ? c : "#4b5a63");
          });
        q("[data-m]").style.background = rgb;
        const ab = Math.hypot(...f.map((v, i) => v - hex(soll)[i]));
        if (warte) return;
        if (ab < 36) {
          warte = true;
          k.stand(n + 1);
          el.querySelectorAll(".kw-schieber input").forEach(x => (x.disabled = true));
          const rez = `${name}: ${R[art].map(([t], i) => `${t} ${W[i]}${art == "cmyk" ? " %" : ""}`).join(", ")}.`;
          if (n + 1 == Z.length) {
            k.melde(`Getroffen! ${rez} ${d.ende || ""}`, "ja");
            return gut();
          }
          k.melde(`Getroffen! ${rez}`, "ja");
          return k.weiter(Z[n + 1][0] != art ? "Weiter mit Druckfarbe" : "Nächste Farbe", () => {
            n++;
            neu();
          });
        }
        k.melde(
          ab < 90
            ? "Du bist nah dran."
            : art == "rgb"
              ? `Misch <b>${name}</b> mit drei Scheinwerfern.`
              : `Misch <b>${name}</b> mit vier Druckfarben.`,
        );
      };
      const neu = () => {
        const [art, name, soll] = Z[n];
        warte = false;
        const wechsel = el.dataset.art != art;
        el.dataset.art = art;
        if (wechsel) q("svg").innerHTML = szene(art);
        if (wechsel || !W.length) W = art == "rgb" ? [0, 0, 0] : [0, 0, 0, 0];
        q("[data-z]").style.background = soll;
        q("[data-zn]").textContent = `Ziel: ${name}`;
        q(".kw-schieber").innerHTML = R[art]
          .map(
            ([t, m, c], i) =>
              `<label style="--c:${c}"><span>${t}: <output>${W[i]}</output>${art == "cmyk" ? " %" : ""}</span><input type="range" min="0" max="${m}" value="${W[i]}" data-i="${i}"></label>`,
          )
          .join("");
        el.querySelectorAll(".kw-schieber input").forEach(
          r =>
            (r.oninput = () => {
              W[r.dataset.i] = +r.value;
              r.previousElementSibling.querySelector("output").textContent = r.value;
              zeig();
            }),
        );
        zeig();
        k.passt();
      };
      neu();
      el.loese = () => {
        for (let s = 0; s < 20; s++) {
          const [art, , soll] = Z[n];
          const h = hex(soll);
          const kk = 1 - Math.max(...h) / 255;
          W =
            art == "rgb"
              ? h
              : [...h.map(v => Math.round((1 - v / 255 / (1 - kk || 1)) * 100)), Math.round(kk * 100)];
          zeig();
          const w = el.querySelector(".sp-fuss .weiter");
          if (!w) break;
          w.click();
        }
      };
    },
  });

  /* ---------- Stunde 4: Ebenen stapeln ----------
     daten: { runden: [{ text, ebenen: [{ n: Name, b: Bild, deck: 1, masken: [Bild, …], maske: 0, regler: true }], start: [Reihenfolge von
     hinten nach vorne], deck: { Nebel: [0.3, 0.6] }, maske: { Stall: 2 }, gut }] } Die Liste ebenen steht richtig, von hinten nach vorne */
  SPIELKASTEN("k28", "kuh-ebenen", {
    titel: "Ebenen stapeln",
    tipps: d => [
      "Die oberste Zeile in der Liste liegt ganz vorne und verdeckt alles darunter.",
      "Vergleiche mit dem Ziel: Was verdeckt was? Fang mit dem Hintergrund an, er gehört ganz nach unten.",
      el => d.runden[el.dataset.r || 0].tipp || "",
    ],
    bau(el, d, gut, k) {
      let r = 0;
      let L = [];
      el.innerHTML = `<div class="kw-ebenen"><figure><div class="kw-stapel" data-s="ist"></div><figcaption>Dein Bild</figcaption></figure><figure class="ziel"><div class="kw-stapel" data-s="soll"></div><figcaption>So soll es aussehen</figcaption></figure><div class="kw-liste"></div></div>${k.fuss(d.runden.length, "")}`;
      const q = s => el.querySelector(s);
      const bild = e =>
        `<img src="${B}${e.b}.svg" alt="" style="opacity:${e.deck ?? 1}${e.m != null && e.masken[e.m] ? `;-webkit-mask:url(${B}${e.masken[e.m]}.svg) 0 0/100% 100%;mask:url(${B}${e.masken[e.m]}.svg) 0 0/100% 100%` : ""}">`;
      const richtig = () => {
        const R = d.runden[r];
        return R.ebenen.every(
          (e, i) =>
            L[i].n == e.n &&
            (!R.deck?.[e.n] || (L[i].deck >= R.deck[e.n][0] && L[i].deck <= R.deck[e.n][1])) &&
            (R.maske?.[e.n] == null || L[i].m == R.maske[e.n]),
        );
      };
      const zeig = () => {
        const R = d.runden[r];
        q("[data-s=ist]").innerHTML = L.map(bild).join("");
        q(".kw-liste").innerHTML = L.map(
          (e, i) =>
            `<div><img src="${B}${e.b}.svg" alt=""><b>${e.n}</b>${e.masken ? `<span class="kw-masken" role="group" aria-label="Maske für ${e.n}">${e.masken.map((m, j) => `<button type="button" data-m="${i}.${j}" aria-pressed="${e.m == j}" aria-label="Maske ${j + 1}"><img src="${B}${m}-klein.svg" alt=""></button>`).join("")}</span>` : ""}${e.regler ? `<label>Deckkraft <input type="range" min="0" max="100" step="5" value="${Math.round(e.deck * 100)}" data-d="${i}"><output>${Math.round(e.deck * 100)} %</output></label>` : ""}<span class="kw-pfeile"><button type="button" data-h="${i}" aria-label="${e.n} nach vorne"${i == L.length - 1 ? " disabled" : ""}>▲</button><button type="button" data-t="${i}" aria-label="${e.n} nach hinten"${i ? "" : " disabled"}>▼</button></span></div>`,
        )
          .reverse()
          .join("");
        if (!richtig()) return;
        k.stand(r + 1);
        el.querySelectorAll(".kw-liste :is(button, input)").forEach(b => (b.disabled = true));
        k.melde(R.gut || "Stimmt genau!", "ja");
        if (r + 1 == d.runden.length) return gut();
        k.weiter("Nächstes Bild", () => {
          r++;
          neu();
        });
      };
      const neu = () => {
        const R = d.runden[r];
        el.dataset.r = r;
        const mit = e => ({ ...e, deck: e.regler ? 1 : (e.deck ?? 1), m: e.masken ? 0 : null });
        L = R.start.map(n => mit(R.ebenen.find(e => e.n == n)));
        q("[data-s=soll]").innerHTML = R.ebenen
          .map(e =>
            bild({
              ...e,
              deck: R.deck?.[e.n] ? (R.deck[e.n][0] + R.deck[e.n][1]) / 2 : (e.deck ?? 1),
              m: R.maske?.[e.n] ?? null,
            }),
          )
          .join("");
        k.melde(R.text);
        zeig();
        k.passt();
      };
      q(".kw-liste").onclick = e => {
        const b = e.target.closest("button");
        if (!b) return;
        const { h, t, m } = b.dataset;
        if (m) {
          const [i, j] = m.split(".").map(Number);
          L[i].m = j;
        } else {
          const i = +(h ?? t);
          const j = h != null ? i + 1 : i - 1;
          [L[i], L[j]] = [L[j], L[i]];
        }
        zeig();
        el.querySelector(
          h != null
            ? `[data-h="${+h + 1}"]:not(:disabled)`
            : t != null
              ? `[data-t="${+t - 1}"]:not(:disabled)`
              : `[data-m="${m}"]:not(:disabled)`,
        )?.focus({ preventScroll: true });
      };
      q(".kw-liste").oninput = e => {
        const i = e.target.dataset.d;
        if (i == null) return;
        L[i].deck = e.target.value / 100;
        e.target.nextElementSibling.textContent = `${e.target.value} %`;
        el.querySelectorAll("[data-s=ist] img")[i].style.opacity = L[i].deck;
      };
      q(".kw-liste").onchange = e => e.target.dataset.d != null && zeig();
      neu();
      el.loese = () => {
        for (let s = 0; s < d.runden.length; s++) {
          const R = d.runden[r];
          L = R.ebenen.map(e => ({
            ...e,
            deck: R.deck?.[e.n] ? (R.deck[e.n][0] + R.deck[e.n][1]) / 2 : (e.deck ?? 1),
            m: R.maske?.[e.n] ?? (e.masken ? 0 : null),
          }));
          zeig();
          el.querySelector(".sp-fuss .weiter")?.click();
        }
      };
    },
  });

  /* ---------- Stunde 5: Ein Foto, mehrere Schlagzeilen ----------
     daten: { bild, b, h (Größe des ganzen Bilds), zeilen: [{ t: Schlagzeile, x, y (Mitte des Ausschnitts), b, h (Größe), tol (so genau), danach }], ende }
     Ohne h ist der Ausschnitt 3 : 2 */
  SPIELKASTEN("k28", "kuh-ausschnitt", {
    titel: "Ein Foto, drei Schlagzeilen",
    tipps: d => [
      "Zieh den hellen Rahmen über das Bild. Nur was darin liegt, kommt in die Zeitung.",
      "Frag dich: Was muss man sehen, damit die Schlagzeile stimmt? Und was darf man auf keinen Fall sehen?",
      el => d.zeilen[el.dataset.i || 0].tipp || "",
    ],
    bau(el, d, gut, k) {
      let [i, fehler] = [0, 0];
      const P = { x: d.b / 2, y: d.h / 2 };
      el.innerHTML = `<p class="kw-schlagzeile"></p><div class="kw-foto" tabindex="0" role="application" aria-label="Ausschnitt verschieben, auch mit den Pfeiltasten" style="aspect-ratio:${d.b}/${d.h}"><img src="${B}${d.bild}.svg" alt="" draggable="false"><div class="kw-rahmen"></div></div>${k.fuss(d.zeilen.length, "Such den Ausschnitt, der zur Schlagzeile passt.")}`;
      const q = s => el.querySelector(s);
      const FO = q(".kw-foto");
      const los = document.createElement("button");
      los.type = "button";
      los.className = "weiter kw-ab";
      los.textContent = "So drucken";
      const groesse = () => [d.zeilen[i].b, d.zeilen[i].h || d.zeilen[i].b / 1.5];
      const lege = () => {
        const [b, h] = groesse();
        P.x = Math.max(b / 2, Math.min(d.b - b / 2, P.x));
        P.y = Math.max(h / 2, Math.min(d.h - h / 2, P.y));
        Object.assign(q(".kw-rahmen").style, {
          left: `${((P.x - b / 2) / d.b) * 100}%`,
          top: `${((P.y - h / 2) / d.h) * 100}%`,
          width: `${(b / d.b) * 100}%`,
          height: `${(h / d.h) * 100}%`,
        });
      };
      const neu = () => {
        el.dataset.i = i;
        q(".kw-schlagzeile").innerHTML = `<small>Alm-Kurier</small>${d.zeilen[i].t}`;
        FO.classList.remove("fertig");
        lege();
        q(".sp-fuss").append(los);
        k.passt();
      };
      const pruefe = () => {
        const z = d.zeilen[i];
        const dx = (P.x - z.x) / (z.tol || 40);
        const dy = (P.y - z.y) / (z.toly || z.tol || 40);
        if (Math.abs(dx) > 1 || Math.abs(dy) > 1) {
          fehler++;
          wackel(q(".kw-rahmen"));
          return k.melde(z.falsch || "So glaubt das niemand. Schau, was am Rand noch zu sehen ist.", "nein");
        }
        los.remove();
        FO.classList.add("fertig");
        k.stand(++i);
        if (i == d.zeilen.length) {
          k.melde(`${k.sterne(1 - fehler * 0.1)} ${z.danach} ${d.ende || ""}`, "ja");
          return gut();
        }
        k.melde(z.danach, "ja");
        k.weiter("Nächste Schlagzeile", () => {
          k.melde("Dasselbe Foto, neue Schlagzeile.");
          neu();
        });
      };
      los.onclick = pruefe;
      let zug = null;
      FO.onpointerdown = e => {
        if (FO.classList.contains("fertig")) return;
        const R = FO.getBoundingClientRect();
        const x = ((e.clientX - R.left) / R.width) * d.b;
        const y = ((e.clientY - R.top) / R.height) * d.h;
        const [b, h] = groesse();
        if (Math.abs(x - P.x) > b / 2 || Math.abs(y - P.y) > h / 2) [P.x, P.y] = [x, y];
        zug = [x - P.x, y - P.y];
        try {
          FO.setPointerCapture(e.pointerId);
        } catch (x_) {
          // im Test gibt es den Zeiger nicht wirklich
        }
        lege();
      };
      FO.onpointermove = e => {
        if (!zug) return;
        const R = FO.getBoundingClientRect();
        P.x = ((e.clientX - R.left) / R.width) * d.b - zug[0];
        P.y = ((e.clientY - R.top) / R.height) * d.h - zug[1];
        lege();
      };
      FO.onpointerup = FO.onpointercancel = () => (zug = null);
      FO.onkeydown = e => {
        const s = { ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, -1], ArrowDown: [0, 1] }[e.key];
        if (!s || FO.classList.contains("fertig")) return;
        e.preventDefault();
        e.stopPropagation();
        P.x += s[0] * 16;
        P.y += s[1] * 16;
        lege();
      };
      neu();
      el.loese = () => {
        for (let s = 0; s < d.zeilen.length; s++) {
          Object.assign(P, { x: d.zeilen[i].x, y: d.zeilen[i].y });
          lege();
          pruefe();
          el.querySelector(".sp-fuss .weiter:not(.kw-ab)")?.click();
        }
      };
    },
  });

  /* ---------- Stunde 5: Kuhnstgericht ----------
     daten: { faelle: [{ t, bild, urteil: 0 oder 1, gruende: ["falsch", "*richtig", …], mehr }], worte: ["Erlaubt", "Nicht erlaubt"], ende } */
  SPIELKASTEN("k28", "kuh-gericht", {
    titel: "Das Kuhnstgericht",
    tipps: d => d.tipps || [],
    bau(el, d, gut, k) {
      const W = d.worte || ["Erlaubt", "Nicht erlaubt"];
      let [i, fehler, teil] = [0, 0, 0];
      el.innerHTML = `<div class="kw-gericht"><img src="${F}${d.figur || "geier"}.svg" alt=""><div class="kw-fall" aria-live="polite"></div></div><div class="sp-wahl"></div>${k.fuss(d.faelle.length, "")}`;
      const q = s => el.querySelector(s);
      const neu = () => {
        const f = d.faelle[i];
        teil = 0;
        q(".kw-fall").innerHTML =
          `<small>Fall ${i + 1}</small><p>${f.t}</p><span class="kw-stempel" hidden></span>`;
        q(".sp-wahl").innerHTML = W.map((w, j) => `<button type="button" data-j="${j}">${w}</button>`).join(
          "",
        );
        k.melde("Wie lautet dein Urteil?");
        k.passt();
      };
      const waehle = j => {
        const f = d.faelle[i];
        const b = q(`.sp-wahl [data-j="${j}"]`);
        if (!teil) {
          if (j != f.urteil) {
            fehler++;
            b.disabled = true;
            return k.melde(f.nein || "Einspruch! Lies den Fall noch einmal.", "nein");
          }
          teil = 1;
          const s = q(".kw-stempel");
          s.hidden = false;
          s.textContent = W[j];
          s.className = `kw-stempel s${j}`;
          q(".sp-wahl").innerHTML = f.gruende
            .map(
              (g, x) =>
                `<button type="button" data-j="${x}" data-ok="${g[0] == "*" ? 1 : ""}">${g.replace(/^\*/, "")}</button>`,
            )
            .join("");
          k.melde("Stimmt. Und warum?", "ja");
          return k.passt();
        }
        if (!b.dataset.ok) {
          fehler++;
          b.disabled = true;
          return k.melde("Das Urteil stimmt, aber nicht aus diesem Grund.", "nein");
        }
        b.classList.add("ja");
        el.querySelectorAll(".sp-wahl button").forEach(x => (x.disabled = true));
        k.stand(++i);
        if (i == d.faelle.length) {
          k.melde(`${k.sterne(1 - fehler / (i * 1.6))} ${f.mehr || ""} ${d.ende || ""}`, "ja");
          return gut();
        }
        k.melde(f.mehr || "Genau so steht es im Gesetz.", "ja");
        k.weiter("Nächster Fall", neu);
      };
      q(".sp-wahl").onclick = e => {
        const b = e.target.closest("button");
        if (b && !b.disabled) waehle(+b.dataset.j);
      };
      neu();
      el.loese = () => {
        for (let s = 0; s < 30 && i < d.faelle.length; s++) {
          const f = d.faelle[i];
          waehle(teil ? f.gruende.findIndex(g => g[0] == "*") : f.urteil);
          el.querySelector(".sp-fuss .weiter")?.click();
        }
      };
    },
  });

  /* ---------- Stunde 6: Kuhordinaten ----------
     daten: { runden: [{ art: "klick", code: 'circle cx="150" …', x, y, text }, { art: "code", form: "circle", a: { cx: 150, … }, offen: ["cx", "r"], farbe, text }] }
     Die Wiese ist 400 x 260 groß, der Nullpunkt liegt oben links */
  SPIELKASTEN("k28", "kuh-ordinaten", {
    titel: "Kuhordinaten",
    tipps: () => [
      "Der Nullpunkt liegt oben links. x zählt nach rechts, y zählt nach unten.",
      "Kreis: cx und cy sind die Mitte, r ist der Radius, also der halbe Durchmesser.",
      "Rechteck: x und y sind die Ecke links oben, width ist die Breite, height die Höhe.",
    ],
    bau(el, d, gut, k) {
      const [BR, HO] = [400, 260];
      let [i, fehler] = [0, 0];
      let wert = {};
      const gitter = `${Array.from({ length: 9 }, (_, x) => `<path d="M${x * 50} 0V${HO}"/>`).join("")}${Array.from({ length: 6 }, (_, y) => `<path d="M0 ${y * 50}H${BR}"/>`).join("")}`;
      const zahlen = `${Array.from({ length: 7 }, (_, x) => `<text x="${(x + 1) * 50}" y="-7">${(x + 1) * 50}</text>`).join("")}${Array.from({ length: 4 }, (_, y) => `<text x="-8" y="${(y + 1) * 50 + 5}" text-anchor="end">${(y + 1) * 50}</text>`).join("")}<text x="-8" y="-7" text-anchor="end">0</text><text class="achse" x="${BR - 4}" y="-7" text-anchor="end">x</text><text class="achse" x="-8" y="${HO}" text-anchor="end">y</text>`;
      el.innerHTML = `<div class="kw-ordinaten"><svg viewBox="-40 -26 446 292" role="img" aria-label="Wiese mit Koordinaten"><rect width="${BR}" height="${HO}" rx="4" class="wiese"/><g class="gitter">${gitter}</g><g class="zahlen">${zahlen}</g><g class="ziel"></g><g class="ist"></g></svg><div><p class="kw-auftrag"></p><pre class="kw-quell"></pre></div></div>${k.fuss(d.runden.length, "")}`;
      const q = s => el.querySelector(s);
      const svg = q("svg");
      const form = (f, a, x) =>
        `<${f} ${Object.entries(a)
          .map(([n, v]) => `${n}="${+v || 0}"`)
          .join(" ")} ${x}/>`;
      const fertig = t => {
        k.stand(++i);
        q(".kw-quell").classList.add("ok");
        if (i == d.runden.length) {
          k.melde(`${k.sterne(1 - fehler * 0.1)} ${t} ${d.ende || ""}`, "ja");
          return gut();
        }
        k.melde(t, "ja");
        k.weiter("Weiter", neu);
      };
      const zeig = () => {
        const R = d.runden[i];
        q(".ist").innerHTML = form(
          R.form,
          { ...R.a, ...wert },
          `fill="${R.farbe || "#ffb81c"}" fill-opacity=".85" stroke="#11181b" stroke-width="3"`,
        );
      };
      const neu = () => {
        const R = d.runden[i];
        wert = {};
        q(".kw-quell").classList.remove("ok");
        q(".kw-auftrag").innerHTML = R.text;
        svg.classList.toggle("klick", R.art == "klick");
        if (R.art == "klick") {
          q(".ziel").innerHTML = "";
          q(".ist").innerHTML = "";
          q(".kw-quell").innerHTML = `&lt;${R.code}/&gt;`;
          k.melde("Klick auf die Wiese.");
        } else {
          R.offen.forEach(n => (wert[n] = ""));
          q(".ziel").innerHTML = form(R.form, R.a, 'class="schablone"');
          q(".kw-quell").innerHTML = `&lt;${R.form} ${Object.entries(R.a)
            .map(
              ([n, v]) =>
                `${n}="${R.offen.includes(n) ? `<input type="text" inputmode="numeric" maxlength="3" data-n="${n}" aria-label="${n}" autocomplete="off">` : `<b>${v}</b>`}"`,
            )
            .join(" ")}/&gt;`;
          zeig();
          k.melde("Die gestrichelte Form ist das Ziel. Trag die fehlenden Zahlen ein.");
          q(".kw-quell input")?.focus({ preventScroll: true });
        }
        k.passt();
      };
      svg.onclick = e => {
        const R = d.runden[i];
        if (R?.art != "klick" || q(".kw-quell").classList.contains("ok")) return;
        const m = svg.getScreenCTM().inverse();
        const x = Math.round((e.clientX * m.a + m.e) / 10) * 10;
        const y = Math.round((e.clientY * m.d + m.f) / 10) * 10;
        klick(x, y);
      };
      const klick = (x, y) => {
        const R = d.runden[i];
        if (x < 0 || y < 0 || x > BR || y > HO) return;
        const ok = Math.abs(x - R.x) <= 10 && Math.abs(y - R.y) <= 10;
        q(".ist").innerHTML =
          `<circle cx="${x}" cy="${y}" r="7" fill="${ok ? "#3aa01e" : "#d33a2c"}" stroke="#11181b" stroke-width="3"/>${ok ? R.zeig || "" : ""}`;
        if (ok) return fertig(R.gut || `Genau: ${R.x} nach rechts, ${R.y} nach unten.`);
        fehler++;
        k.melde(
          Math.abs(x - R.y) <= 10 && Math.abs(y - R.x) <= 10
            ? "Vertauscht! Erst x nach rechts, dann y nach unten."
            : `Du hast ${x} | ${y} getroffen. Gesucht ist etwas anderes.`,
          "nein",
        );
      };
      q(".kw-quell").oninput = e => {
        const R = d.runden[i];
        if (!R || q(".kw-quell").classList.contains("ok")) return;
        wert[e.target.dataset.n] = e.target.value.replace(/\D/g, "");
        zeig();
        const F1 = R.offen.filter(n => wert[n] === "" || Math.abs(wert[n] - R.a[n]) > (R.tol || 0));
        if (!F1.length) {
          el.querySelectorAll(".kw-quell input").forEach(x => (x.readOnly = true));
          fertig(R.gut || "Passt genau auf die Schablone.");
        }
      };
      neu();
      el.loese = () => {
        for (let s = 0; s < 30 && i < d.runden.length; s++) {
          const R = d.runden[i];
          if (R.art == "klick") klick(R.x, R.y);
          else
            R.offen.forEach(n => {
              const x = q(`[data-n="${n}"]`);
              if (!x) return;
              x.value = R.a[n];
              x.dispatchEvent(new Event("input", { bubbles: true }));
            });
          el.querySelector(".sp-fuss .weiter")?.click();
        }
      };
    },
  });

  /* ---------- Stunde 7: Spiegeln und drehen ----------
     daten: { runden: [{ art: "links" | "oben" | "beide" | "drehen", muster: ["..ab....", …], text, gut }] }
     Gegeben ist immer nur ein Teil (Punkte sind leer), der Rest ergibt sich daraus. a und b sind zwei Farben */
  SPIELKASTEN("k28", "kuh-spiegel", {
    titel: "Spiegeln und drehen",
    tipps: d => [
      "Zähl die Kästchen bis zur roten Linie. Auf der anderen Seite sind es genauso viele.",
      "Ein Klick macht ein Kästchen blau, der zweite gelb, der dritte wieder leer.",
      el =>
        d.runden[el.dataset.r || 0].art == "drehen"
          ? "Dreh in Gedanken das ganze Viertel um 90° nach rechts: Was links oben außen war, liegt danach rechts oben außen."
          : "Arbeite Reihe für Reihe.",
    ],
    bau(el, d, gut, k) {
      let [r, fehler] = [0, 0];
      let M = [];
      let S1 = [];
      const N = d.runden[0].muster[0].length;
      el.innerHTML = `<div class="kw-spiegel"><div class="kw-karo" style="--n:${N}"></div><p class="kw-auftrag"></p></div>${k.fuss(d.runden.length, "")}`;
      const q = s => el.querySelector(s);
      const pr = document.createElement("button");
      pr.type = "button";
      pr.className = "weiter kw-pruef";
      pr.textContent = "Prüfen";
      // Woher kommt das Kästchen x, y? Zurück in den gegebenen Teil
      const quelle = (art, x, y) => {
        const h = N / 2;
        if (art == "links") return [Math.min(x, N - 1 - x), y];
        if (art == "oben") return [x, Math.min(y, N - 1 - y)];
        if (art == "beide") return [Math.min(x, N - 1 - x), Math.min(y, N - 1 - y)];
        for (let i = 0; i < 4 && (x >= h || y >= h); i++) [x, y] = [y, N - 1 - x]; // eine Vierteldrehung zurück
        return [x, y];
      };
      const fest = (art, x, y) => quelle(art, x, y).join() == `${x},${y}`;
      const zeig = () => {
        const R = d.runden[r];
        q(".kw-karo").className = `kw-karo ${R.art}`;
        q(".kw-karo").innerHTML = M.map((z, y) =>
          z
            .map(
              (f, x) =>
                `<button type="button" data-p="${x},${y}" class="${f == "." ? "" : f}${fest(R.art, x, y) ? " fest" : ""}"${fest(R.art, x, y) ? " tabindex=-1" : ""} aria-label="Reihe ${y + 1}, Spalte ${x + 1}: ${{ ".": "leer", a: "blau", b: "gelb" }[f]}"></button>`,
            )
            .join(""),
        ).join("");
      };
      const neu = () => {
        const R = d.runden[r];
        el.dataset.r = r;
        S1 = R.muster.map((z, y) =>
          [...z].map((_, x) => R.muster[quelle(R.art, x, y)[1]][quelle(R.art, x, y)[0]]),
        );
        M = S1.map((z, y) => z.map((f, x) => (fest(R.art, x, y) ? f : ".")));
        q(".kw-auftrag").innerHTML = R.text;
        k.melde("Ergänze das Muster. Ein Klick färbt ein Kästchen.");
        zeig();
        q(".sp-fuss").append(pr);
        k.passt();
      };
      const setze = (x, y) => {
        if (fest(d.runden[r].art, x, y)) return;
        M[y][x] = { ".": "a", a: "b", b: "." }[M[y][x]];
        zeig();
        q(`[data-p="${x},${y}"]`).focus({ preventScroll: true });
      };
      const pruefe = () => {
        const F1 = [];
        M.forEach((z, y) => z.forEach((f, x) => f != S1[y][x] && F1.push(`${x},${y}`)));
        if (F1.length) {
          fehler++;
          F1.forEach(p => q(`[data-p="${p}"]`).classList.add("nein"));
          return k.melde(
            `${F1.length == 1 ? "Ein Kästchen stimmt" : `${F1.length} Kästchen stimmen`} noch nicht. Sie sind rot umrandet.`,
            "nein",
          );
        }
        pr.remove();
        k.stand(r + 1);
        el.querySelectorAll(".kw-karo button").forEach(b => (b.disabled = true));
        const R = d.runden[r];
        if (r + 1 == d.runden.length) {
          k.melde(`${k.sterne(1 - fehler * 0.12)} ${R.gut}`, "ja");
          return gut();
        }
        k.melde(R.gut, "ja");
        k.weiter("Nächstes Muster", () => {
          r++;
          neu();
        });
      };
      pr.onclick = pruefe;
      q(".kw-karo").onclick = e => {
        const p = e.target.dataset?.p;
        if (p && !e.target.disabled) setze(...p.split(",").map(Number));
      };
      neu();
      el.loese = () => {
        for (let s = 0; s < d.runden.length; s++) {
          M = S1.map(z => [...z]);
          zeig();
          pruefe();
          el.querySelector(".sp-fuss .weiter:not(.kw-pruef)")?.click();
        }
      };
    },
  });
}
