/* Filmstudio: der Film-Check. Man öffnet eine fertige Videodatei, das Programm schaut sie an und hakt ab. Die Datei bleibt auf dem
   Gerät.

   daten: {
     modus: "uebung"   der Film aus dem Drehmaterial: Reihenfolge, Klappe, Gerd, Übergang … erkennt er an der Randlochung
            "film"     der eigene Film vor der Abgabe: Format, Länge, Auflösung, Ton, Dateigröße, schwarze Bilder
     reihe: ["brunnen", …]       nur uebung: so sollen die Klipps hintereinander liegen
     blende: ["flucht", "tuer"]  nur uebung: hier soll ein Übergang sein
     laenge: [60, 180], hoehe: 720, mb: 100
   }
   Zustand: w.punkte [{ k: Kürzel, t: Text, ok: true, false oder null (nicht prüfbar), rat }], w.gut (Zahl der Haken),
            w.ok("klappe"), w.datei (Name), w.befund (alles Gemessene) */
{
  const warte = (el, was, ms = 4000) =>
    new Promise((ja, nein) => {
      const z = setTimeout(() => nein(new Error(was)), ms);
      el.addEventListener(
        was,
        () => {
          clearTimeout(z);
          ja();
        },
        { once: true },
      );
    });

  /* ---------- Ansehen ---------- */
  async function spring(v, t) {
    if (Math.abs(v.currentTime - t) < 0.001 && v.readyState >= 2) return;
    const p = warte(v, "seeked").catch(() => {});
    v.currentTime = t;
    await p;
  }
  async function oeffne(datei) {
    const v = document.createElement("video");
    Object.assign(v, { muted: true, playsInline: true, preload: "auto" });
    const url = URL.createObjectURL(datei);
    v.src = url;
    try {
      await Promise.race([
        warte(v, "loadeddata", 20000),
        warte(v, "error", 20000).then(() => Promise.reject(new Error("unlesbar"))),
      ]);
      if (!Number.isFinite(v.duration)) {
        await spring(v, 1e7);
        await spring(v, 0);
      }
    } catch (e) {
      URL.revokeObjectURL(url);
      throw e;
    }
    return {
      v,
      url,
      dauer: v.duration,
      b: v.videoWidth,
      h: v.videoHeight,
      groesse: datei.size,
      name: datei.name,
    };
  }
  // Helligkeit an den Löchern, gemessen in der Mitte
  const c = document.createElement("canvas");
  [c.width, c.height] = [640, 360];
  const x = c.getContext("2d", { willReadFrequently: true });
  function lochung(v) {
    const zoll = (640 * v.videoHeight) / Math.max(1, v.videoWidth) / 360;
    if (Math.abs(zoll - 1) > 0.05) return null;
    x.drawImage(v, 0, 0, 640, 360);
    const H = 360 * KLIPP.STREIFEN;
    const D = x.getImageData(0, Math.round(H * 0.3), 640, Math.max(3, Math.round(H * 0.4))).data;
    const zeilen = D.length / 2560;
    return KLIPP.lies(i => {
      let [s, n] = [0, 0];
      for (let y = 0; y < zeilen; y++)
        for (let j = -3; j <= 3; j++, n++) {
          const p = (y * 640 + Math.round((i + 0.5) * 20) + j) * 4;
          s += (D[p] + D[p + 1] + D[p + 2]) / 3;
        }
      return s / n;
    });
  }
  function helligkeit(v) {
    x.drawImage(v, 0, 0, 640, 360);
    const D = x.getImageData(0, 0, 640, 360).data;
    let s = 0;
    for (let i = 0; i < D.length; i += 404) s += D[i] + D[i + 1] + D[i + 2];
    return s / (D.length / 404) / 3;
  }
  async function hoere(datei) {
    if (datei.size > 2.5e8) return null;
    try {
      const t = await TONWERK.entpacke(await datei.arrayBuffer());
      const y = TONWERK.mono(t.y);
      const p = TONWERK.pegel(y);
      const stueck = Math.round(TONWERK.RATE / 2);
      let still = 0;
      let am_stueck = 0;
      let hart = 0;
      for (let i = 0; i < y.length; i += stueck) {
        am_stueck = TONWERK.pegel(y, i, Math.min(y.length, i + stueck)).spitze < -50 ? am_stueck + 0.5 : 0;
        still = Math.max(still, am_stueck);
      }
      for (let i = 0; i < y.length; i++) if (Math.abs(y[i]) > 0.995) hart++;
      return { ...p, still, uebersteuert: hart / y.length };
    } catch (e) {
      return { stumm: true };
    }
  }
  /* Klipps, die gefunden wurden: [{ name, ab, bis (im Film), von, ende (im Klipp) }] und die Lücken dazwischen */
  async function klipps(F, melde) {
    const L = [];
    const schritt = 0.2;
    for (let t = 0.05; t < Math.min(F.dauer, 150); t += schritt) {
      await spring(F.v, t);
      melde(t / F.dauer);
      const r = lochung(F.v);
      if (!r) continue;
      const a = L.at(-1);
      // Derselbe Klipp läuft weiter, wenn auch seine eigene Zeit passend weiterläuft
      if (a && a.name == r[0] && Math.abs(r[1] - a.ende - (t - a.bis)) < 0.45)
        Object.assign(a, { bis: t, ende: r[1] });
      else L.push({ name: r[0], ab: t, bis: t, von: r[1], ende: r[1] });
    }
    return L.filter(k => k.bis - k.ab > 0.1 || L.length == 1);
  }

  const mb = n => FILM.megabyte(n);
  const sek = s =>
    s >= 60
      ? `${Math.floor(s / 60)}:${String(Math.round(s % 60)).padStart(2, "0")} Minuten`
      : `${Math.round(s)} Sekunden`;

  /* ---------- Beurteilen ---------- */
  function urteil(B, d) {
    const P = [];
    const punkt = (k, t, ok, rat = "") => P.push({ k, t, ok, rat: ok ? "" : rat });
    const quer = B.b / B.h;
    punkt(
      "format",
      quer > 1.7 && quer < 1.85 ? "Querformat 16:9" : quer > 1 ? "Querformat" : "Hochformat",
      quer > 1.7 && quer < 1.85,
      quer < 1
        ? "Der Film steht hochkant. In CapCut: Format, dann 16:9. Die Klipps danach mit zwei Fingern größer ziehen."
        : "Stell in CapCut bei Format 16:9 ein.",
    );
    punkt(
      "hoehe",
      `${B.b} × ${B.h} Pixel`,
      Math.min(B.b, B.h) >= (d.hoehe || 720) - 8,
      `Exportiere noch einmal, rechts oben mit mindestens ${d.hoehe || 720}p.`,
    );
    const T = B.ton;
    punkt(
      "ton",
      T == null
        ? "Ton: nicht geprüft"
        : T.stumm || T.spitze < -45
          ? "Kein Ton"
          : T.uebersteuert > 0.002
            ? "Ton ist übersteuert"
            : T.mittel < -34
              ? "Ton ist sehr leise"
              : "Ton ist da",
      T == null ? null : !(T.stumm || T.spitze < -45 || T.uebersteuert > 0.002 || T.mittel < -34),
      T?.uebersteuert > 0.002
        ? "Mach die Musik und die lauten Klipps leiser."
        : "Prüfe die Lautstärke der Klipps und der Musik.",
    );
    if (d.modus == "uebung") {
      const N = B.klipps.map(k => k.name).filter((k, i, L) => k != L[i - 1]);
      const name = k => KLIPPS[k].name;
      if (!N.length) {
        punkt(
          "reihe",
          "Kein Klipp aus dem Drehmaterial erkannt",
          false,
          "Lass den Filmstreifen oben im Bild frei: nicht hineinzoomen, nichts darüberlegen.",
        );
        return P;
      }
      punkt(
        "reihe",
        `Reihenfolge: ${N.map(name).join(", ")}`,
        N.join() == d.reihe.join(),
        `Gesucht ist: ${d.reihe.map(name).join(", ")}.`,
      );
      const sichtbar = was =>
        B.klipps.reduce(
          (s, k) =>
            s +
            KLIPPS[k.name].muell.reduce(
              (z, [a, b, n]) =>
                z + (n == was ? Math.max(0, Math.min(b - 0.1, k.ende + 0.2) - Math.max(a + 0.1, k.von)) : 0),
              0,
            ),
          0,
        );
      const klappe = sichtbar("Klappe") < 0.35;
      punkt(
        "klappe",
        klappe ? "Die Klappe ist weggeschnitten" : "Die Klappe ist noch zu sehen",
        klappe,
        "Zieh den Anfang des Klipps nach rechts, bis sie weg ist.",
      );
      if (d.reihe.includes("deal")) {
        const weg = sichtbar("Gerd") < 0.5;
        punkt(
          "gerd",
          weg ? "Gerd ist herausgeschnitten" : "Gerd läuft noch durchs Bild",
          weg,
          "Teile den Klipp davor und danach und lösche die Mitte.",
        );
      }
      if (d.blende) {
        const i = B.klipps.findIndex(
          (k, j) => j && k.name == d.blende[1] && B.klipps[j - 1].name == d.blende[0],
        );
        const luecke = i > 0 ? B.klipps[i].ab - B.klipps[i - 1].bis : 0;
        const weich = luecke > 0.38;
        punkt(
          "blende",
          weich
            ? `Weicher Übergang vor „${name(d.blende[1])}“`
            : `Vor „${name(d.blende[1])}“ fehlt der weiche Übergang`,
          weich,
          "Tippe auf das weiße Quadrat zwischen den beiden Klipps und wähle eine Überblendung.",
        );
      }
    } else {
      const [von, bis] = d.laenge || [60, 180];
      punkt(
        "laenge",
        `Länge: ${sek(B.dauer)}`,
        B.dauer >= von - 3 && B.dauer <= bis + 3,
        B.dauer < von
          ? `Es sollen mindestens ${sek(von)} sein.`
          : `Es sollen höchstens ${sek(bis)} sein. Was kann weg?`,
      );
      punkt(
        "gross",
        `Dateigröße: ${mb(B.groesse)}`,
        B.groesse <= (d.mb || 100) * 1e6,
        `Erlaubt sind hier ${d.mb || 100} MB. Exportiere mit 720p oder weniger Bildern je Sekunde.`,
      );
      punkt(
        "schwarz",
        B.schwarz
          ? `Schwarzes Bild bei ${B.schwarz.map(t => FILM.zeit(t, 0)).join(", ")}`
          : "Keine schwarzen Löcher",
        !B.schwarz,
        "Zwischen zwei Klipps ist eine Lücke, oder hinter dem Ende läuft noch Musik.",
      );
      if (T && !T.stumm)
        punkt(
          "stille",
          T.still >= 4
            ? `${Math.round(T.still)} Sekunden lang ist gar nichts zu hören`
            : "Keine langen Stellen ohne Ton",
          T.still < 4,
          "Leg Raumton oder leise Musik darunter.",
        );
      punkt(
        "name",
        `Dateiname: ${KI.esc(B.name)}`,
        !/^(video|img|mov|vid|dsc|mein film|[\d_ -]+)[\d_ ()-]*\.\w+$/i.test(B.name) &&
          /\.(mp4|mov|m4v|webm)$/i.test(B.name),
        "Gib der Datei einen Namen, an dem man euch erkennt, zum Beispiel: 10a Team Seerose Radtour.mp4",
      );
    }
    return P;
  }
  KI.Check = { urteil };

  KI.PROGRAMME.check = {
    name: "Film-Check",
    bau(raum, d, W) {
      const q = y => raum.querySelector(y);
      const w = {
        punkte: [],
        gut: 0,
        datei: "",
        befund: null,
        ok: k => !!w.fertig || w.punkte.find(p => p.k == k)?.ok === true,
      };
      raum.innerHTML = `${W.kopf('<b>Film-Check</b><span class="fc-zahl"></span><span class="fc-name"></span>')}
        <div class="fc"><p class="fc-anke"><img src="bilder/figuren/anke.svg" alt=""><span>„${d.spruch || "Zeig her. Das wird nichts."}“</span></p><label class="fc-auf">${FILM.symbol("ordner")}<span><b>Film öffnen</b><em>oder hierher ziehen. Er bleibt auf deinem Gerät.</em></span><input type="file" accept="video/*"></label>
        <progress max="1" value="0" hidden></progress><div class="fc-schau" hidden><video controls playsinline></video><ul></ul></div></div>`;
      let F = null;
      let lauf = 0;
      function zeige() {
        q(".fc-schau").hidden = !w.punkte.length;
        q(".fc").classList.toggle("voll", !!w.punkte.length);
        q(".fc-auf b").textContent = w.datei ? "Anderen Film öffnen" : "Film öffnen";
        q(".fc-zahl").innerHTML =
          w.datei && w.punkte.length ? `<mark>${w.gut} von ${w.punkte.length}</mark>` : "";
        q(".fc-schau ul").innerHTML = w.punkte
          .map(
            p =>
              `<li class="${p.ok === null ? "egal" : p.ok ? "ja" : "nein"}"><i aria-hidden="true"></i><span>${p.t}${p.rat ? `<small>${p.rat}</small>` : ""}</span></li>`,
          )
          .join("");
        q(".fc-name").textContent = w.datei;
      }
      async function pruefe(datei) {
        const n = ++lauf;
        const b = q("progress");
        b.hidden = false;
        b.removeAttribute("value");
        w.punkte = [];
        zeige();
        try {
          if (F) URL.revokeObjectURL(F.url);
          F = await oeffne(datei);
          const B = { b: F.b, h: F.h, dauer: F.dauer, groesse: F.groesse, name: F.name, klipps: [] };
          B.ton = await hoere(datei);
          if (d.modus == "uebung") B.klipps = await klipps(F, a => (b.value = a));
          else {
            const S = [];
            for (let i = 0; i < 40; i++) {
              const t = 0.6 + ((F.dauer - 1.4) * i) / 39;
              if (t < 0) break;
              await spring(F.v, t);
              b.value = i / 40;
              if (helligkeit(F.v) < 6) S.push(t);
            }
            // Ein einzelnes schwarzes Bild darf eine Blende sein, zwei hintereinander sind ein Loch
            const loch = S.filter((t, i) => S[i + 1] && S[i + 1] - t < (F.dauer / 39) * 1.5);
            if (loch.length) B.schwarz = loch.slice(0, 3);
          }
          if (n != lauf || !raum.isConnected) return;
          w.befund = B;
          w.datei = datei.name;
          w.punkte = urteil(B, d);
          w.gut = w.punkte.filter(p => p.ok).length;
          // Der eigene Film kommt mit seinem Ergebnis in die Filmmappe
          if (d.modus == "film" && typeof FILMMAPPE != "undefined" && FILMMAPPE.d.da)
            FILMMAPPE.aendere(
              x =>
                (x.film = {
                  name: B.name,
                  dauer: B.dauer,
                  b: B.b,
                  h: B.h,
                  groesse: B.groesse,
                  gut: w.gut,
                  von: w.punkte.length,
                }),
              "text",
            );
          q("video").src = F.url;
          zeige();
          const fehlt = w.punkte.filter(p => p.ok === false).length;
          if (!fehlt) W.melde("<b>Alles in Ordnung.</b> Dieser Film ist fertig.", "ja");
        } catch (e) {
          console.warn(e);
          W.melde(
            "Diesen Film kann der Browser nicht öffnen. Exportiere ihn als MP4. Am iPhone hilft in den Einstellungen unter Kamera, Formate: „Maximale Kompatibilität“.",
            "nein",
          );
        }
        b.hidden = true;
        W.pruefe();
      }
      q('input[type="file"]').addEventListener("change", e => {
        const [f] = e.target.files;
        e.target.value = "";
        if (f) pruefe(f);
      });
      const feld = q(".fc");
      feld.addEventListener("dragover", e => {
        e.preventDefault();
        feld.classList.add("drauf");
      });
      feld.addEventListener("dragleave", () => feld.classList.remove("drauf"));
      feld.addEventListener("drop", e => {
        e.preventDefault();
        feld.classList.remove("drauf");
        const [f] = e.dataTransfer.files;
        if (f) pruefe(f);
      });
      return Object.assign(w, {
        pruefeDatei: pruefe,
        // Für die Lösung: So sähe es aus, wenn alles stimmt
        schaff() {
          w.punkte = [{ k: "alles", t: "So sieht es aus, wenn alles passt", ok: true }];
          w.fertig = true;
          zeige();
          W.pruefe();
        },
        alles: () => w.fertig || (w.punkte.length > 2 && w.punkte.every(p => p.ok !== false)),
        stand: () => ({ punkte: w.punkte, gut: w.gut, datei: w.datei, fertig: w.fertig }),
        setze(s) {
          Object.assign(w, s);
          zeige();
          if (w.punkte.length) q("video").hidden = true;
        },
      });
    },
  };
}
