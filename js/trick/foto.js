/* Stop-Motion-Studio, Reiter „Fotos“: mit der Kamera aufnehmen oder fertige Bilder laden.
   Die Zwiebelhaut legt das vorige Foto halb durchsichtig über das Kamerabild. So sieht man, wie weit sich die Figur bewegt hat. */
{
  const { knopf, symbol } = TRICKSTUDIO;
  const { B, H } = TRICK;
  const SERIE = [0, 3, 5, 10];
  // Am Handy gibt es keine Leertaste
  const TASTEN = matchMedia("(hover: hover)").matches;
  const ARTEN = "image/*,.key"; // .key: eine Animation aus dem Keyframe-Studio

  // Was die Kamera gerade sieht, im selben Ausschnitt wie auf der Bühne
  const ausschnitt = (v, zoom) => {
    const k = Math.max(B / v.videoWidth, H / v.videoHeight) * zoom;
    return [(v.videoWidth - B / k) / 2, (v.videoHeight - H / k) / 2, B / k, H / k];
  };
  const FEHLER = {
    NotAllowedError:
      "Der Browser darf die Kamera nicht benutzen. Tippe oben in der Adresszeile auf das Schloss oder das Kamerasymbol und erlaube sie.",
    NotFoundError:
      "An diesem Gerät ist keine Kamera. Nimm das Tablet oder Handy, oder lade fertige Fotos mit „Bilder laden“.",
    NotReadableError:
      "Ein anderes Programm benutzt gerade die Kamera. Schließe es und versuche es noch einmal.",
  };

  async function an(w, geraet) {
    const K = w.kamera;
    aus(w);
    if (!navigator.mediaDevices?.getUserMedia)
      return w.W.melde("Dieser Browser lässt keine Kamera zu. Lade deine Fotos mit „Bilder laden“.", "nein");
    try {
      K.strom = await navigator.mediaDevices.getUserMedia({
        audio: false,
        video: {
          ...(geraet ? { deviceId: { exact: geraet } } : { facingMode: { ideal: "environment" } }),
          width: { ideal: 1920 },
          height: { ideal: 1080 },
        },
      });
    } catch (e) {
      return w.W.melde(FEHLER[e.name] || "Die Kamera lässt sich nicht starten. Lade die Seite neu.", "nein");
    }
    // Inzwischen weitergeblättert?
    if (w.reiter != "foto" || !w.sm.isConnected) return aus(w);
    K.spur = K.strom.getVideoTracks()[0];
    K.spur.onended = () => w.reiter == "foto" && (aus(w), w.alles());
    K.video.srcObject = K.strom;
    await K.video.play().catch(() => {});
    const alle = await navigator.mediaDevices.enumerateDevices().catch(() => []);
    K.geraete = alle.filter(x => x.kind == "videoinput").map(x => x.deviceId).filter(Boolean); // prettier-ignore
    w.markiere(w.zahl() - 1);
    w.alles();
  }
  function aus(w) {
    const K = w.kamera;
    clearInterval(K.uhr);
    K.laeuft = 0;
    K.strom?.getTracks().forEach(t => t.stop());
    K.strom = null;
    if (K.video) K.video.srcObject = null;
  }
  const blitz = w => {
    const b = w.q(".sm-blitz");
    b.classList.remove("los");
    void b.offsetWidth; // sonst blitzt es kein zweites Mal
    b.classList.add("los");
  };
  async function knips(w) {
    const K = w.kamera;
    if (!K.strom || !K.video.videoWidth || K.knipst) return;
    K.knipst = true;
    try {
      const c = TRICK.leinwand(B, H);
      c.getContext("2d").drawImage(K.video, ...ausschnitt(K.video, K.zoom), 0, 0, B, H);
      blitz(w);
      const f = await TRICK.nimm(c);
      w.fotos++;
      rein(w, [f]);
    } catch (e) {
      w.W.melde("Das Foto passt nicht mehr in den Speicher. Sichere dein Projekt unter „Fertig“.", "nein");
    }
    K.knipst = false;
  }
  // Neue Fotos kommen hinter das markierte Bild
  function rein(w, L) {
    w.aendere(F => {
      const i = F.bilder.length ? w.nach() + 1 : 0;
      F.bilder.splice(i, 0, ...L.map(f => ({ f, h: 1 })));
      w.markiere(i + L.length - 1);
    });
  }
  // Eine Animation aus dem Keyframe-Studio wird zu Einzelbildern und kommt als Vorspann an den Anfang
  async function animation(w, datei) {
    await TRICKSTAND.lade("keyframes");
    const j = JSON.parse(await datei.text());
    if (j.art != "keyframes") throw new Error("fremd");
    const V = TRICK.werk.sauber(j.V);
    const bilder = Object.fromEntries(await Promise.all(V.ebenen.filter(E => E.art == "bild").map(async E => [E.daten, await TRICK.bildAus(E.daten)]))); // prettier-ignore
    const c = TRICK.leinwand(B, H);
    const g = c.getContext("2d");
    const n = Math.max(2, Math.round(V.dauer * w.F.fps));
    const L = [];
    for (let i = 0; i < n; i++) {
      TWEEN.male(g, V, (i / (n - 1)) * V.dauer, { b: B, h: H, bilder });
      L.push(await TRICK.nimm(c));
      w.W.melde(`Bild ${i + 1} von ${n} wird gezeichnet …`);
    }
    w.aendere(F => {
      F.bilder.unshift(...L.map(f => ({ f, h: 1 })));
      w.markiere(0);
    });
    w.animationen = (w.animationen || 0) + 1;
    w.W.melde(`Deine Animation steht jetzt am Anfang, als ${n} Einzelbilder.`, "ja");
    w.W.pruefe();
  }
  async function lade(w, dateien) {
    const K = [...dateien].find(x => /\.key$/i.test(x.name));
    if (K)
      return animation(w, K).catch(e => {
        console.warn(e);
        w.W.melde("Das ist keine Projektdatei aus dem Keyframe-Studio.", "nein");
      });
    const D = [...dateien].sort((a, b) => a.name.localeCompare(b.name, "de", { numeric: true }));
    const L = [];
    let schlecht = 0;
    for (const d of D) {
      w.W.melde(`Foto ${L.length + 1} von ${D.length} wird geladen …`);
      try {
        L.push(await TRICK.ausDatei(d));
      } catch (e) {
        schlecht++;
      }
    }
    w.geladen += L.length;
    if (L.length) rein(w, L);
    w.W.melde(
      `${L.length == 1 ? "Ein Foto ist" : `${L.length} Fotos sind`} da, nach Dateinamen sortiert.${schlecht ? ` ${schlecht == 1 ? "Eine Datei konnte" : `${schlecht} Dateien konnten`} nicht gelesen werden.` : ""}`,
      schlecht ? "nein" : "ja",
    );
  }
  // Selbstauslöser und Serie: Man muss das Gerät nicht berühren, also wackelt nichts
  function zaehle(w, sek, immer) {
    const K = w.kamera;
    const z = w.q(".sm-zahl");
    clearInterval(K.uhr);
    let n = (K.laeuft = sek);
    const zeig = () => {
      z.hidden = !K.laeuft;
      z.textContent = n;
    };
    zeig();
    K.uhr = setInterval(() => {
      if (!K.strom) return clearInterval(K.uhr);
      if (--n > 0) return zeig();
      knips(w);
      n = sek;
      if (!immer) {
        clearInterval(K.uhr);
        K.laeuft = 0;
      }
      zeig();
    }, 1000);
  }

  TRICKSTUDIO.reiter.foto = {
    n: "Fotos",
    an(w, el) {
      w.kamera ||= { zoom: 1, haut: 0.4, raster: false, serie: 0 };
      const K = w.kamera;
      const b = w.q(".sm-buehne");
      b.insertAdjacentHTML(
        "beforeend",
        `<video class="sm-video" playsinline muted hidden></video><img class="sm-haut" alt="" hidden><svg class="sm-raster" viewBox="0 0 3 3" preserveAspectRatio="none" hidden aria-hidden="true"><path d="M1 0V3M2 0V3M0 1H3M0 2H3"/></svg><output class="sm-zahl" hidden></output><div class="sm-blitz"></div><div class="sm-leer"><p>Noch kein Foto. Wie willst du anfangen?</p><div>${knopf("kamera", "foto", "Kamera einschalten", "ki-haupt")}<label class="sm-datei"><input type="file" accept="${ARTEN}" multiple>${symbol("ordner")}<span>Bilder laden</span></label>${w.d.probe ? knopf("probe", "film", "Übungsfotos nehmen") : ""}</div></div>`,
      );
      K.video = w.q(".sm-video");
      el.innerHTML = `<button type="button" class="sm-knips" data-tat="knips"><i></i><span>Foto machen</span></button>
        <p class="sm-wohin"></p>
        <div class="sm-gruppe"><label class="sm-zeile" title="Das vorige Foto liegt halb durchsichtig über dem Kamerabild"><span>Zwiebelhaut</span><input type="range" min="0" max="0.8" step="0.05" value="${K.haut}" data-e="haut"></label><label class="sm-zeile"><span>Näher heran</span><input type="range" min="1" max="3" step="0.05" value="${K.zoom}" data-e="zoom"></label></div>
        <div class="sm-gruppe"><h4>Auslösen ohne Berühren</h4><div class="sm-reihe"><select data-e="serie" aria-label="Serie">${SERIE.map(s => `<option value="${s}">${s ? `alle ${s} s` : "Serie: aus"}</option>`).join("")}</select>${knopf("selbst", "", "In 3 s")}</div></div>
        <div class="sm-gruppe"><div class="sm-reihe">${knopf("letztes", "weg", "Foto löschen")}${knopf("raster", "", "Raster")}</div><div class="sm-reihe"><label class="sm-datei"><input type="file" accept="${ARTEN}" multiple>${symbol("ordner")}<span>Bilder laden</span></label></div><div class="sm-reihe">${knopf("drehen", "wechsel", "Andere Kamera")}${knopf("kamera", "foto", "Kamera aus")}</div></div>`;
      el.oninput = e => {
        const x = e.target.dataset.e;
        if (x == "haut" || x == "zoom") K[x] = +e.target.value;
        if (x == "serie") {
          K.serie = +e.target.value;
          if (K.serie) zaehle(w, K.serie, true);
          else {
            clearInterval(K.uhr);
            K.laeuft = 0;
            w.q(".sm-zahl").hidden = true;
          }
        }
        this.frisch(w);
      };
      w.sm.onchange = e => {
        if (e.target.type != "file") return;
        const D = [...e.target.files];
        e.target.value = "";
        if (D.length) lade(w, D);
      };
      w.q(".sm-buehne").onclick = e => e.target.closest("video, .sm-haut, .sm-raster") && knips(w);
      w.markiere(w.zahl() - 1);
    },
    weg(w) {
      aus(w);
      w.sm.onchange = null;
      w.q(".sm-buehne").onclick = null;
    },
    frisch(w) {
      const K = w.kamera;
      const live = !!K.strom;
      const n = w.zahl();
      const el = w.q(".sm-werk");
      const zeigtLive = live && !w.laeuft();
      K.video.hidden = !zeigtLive;
      K.video.style.transform = K.zoom > 1 ? `scale(${K.zoom})` : "";
      w.q(".sm-raster").hidden = !zeigtLive || !K.raster;
      const haut = w.q(".sm-haut");
      const X = w.F.bilder[w.i];
      const L = X?.f && TRICK.lager.get(X.f);
      haut.hidden = !zeigtLive || !L || !K.haut;
      if (!haut.hidden) {
        L.gross ||= URL.createObjectURL(L.blob);
        if (haut.src != L.gross) haut.src = L.gross;
        haut.style.opacity = K.haut;
      }
      w.q(".sm-leer").hidden = live || n > 0;
      const k = w.q(".sm-knips");
      k.dataset.tat = live ? "knips" : "kamera";
      k.classList.toggle("aus", !live);
      k.querySelector("span").textContent = live ? "Foto machen" : "Kamera einschalten";
      el.querySelector(".sm-wohin").innerHTML = live
        ? n
          ? `Das nächste Foto kommt hinter <b>Bild ${w.nach() + 1}</b>${w.nach() < n - 1 ? ', nicht ans Ende. <button type="button" data-tat="ende">Ans Ende</button>' : TASTEN ? ". Die Leertaste geht auch." : "."}`
          : `Drück auf den roten Knopf${TASTEN ? " oder auf die Leertaste" : ""}.`
        : "";
      el.querySelector('.sm-reihe [data-tat="kamera"]').hidden = !live;
      el.querySelector('[data-tat="raster"]').setAttribute("aria-pressed", K.raster);
      el.querySelector('[data-tat="drehen"]').hidden = !live || (K.geraete?.length || 0) < 2;
      el.querySelector('[data-tat="letztes"]').disabled = !n;
      el.querySelectorAll('[data-tat="raster"], [data-tat="selbst"], [data-e]').forEach(k => (k.disabled = !live)); // prettier-ignore
    },
    taten: {
      kamera: w => (w.kamera.strom ? (aus(w), w.alles()) : an(w)),
      knips: w => knips(w),
      selbst: w => zaehle(w, 3),
      ende: w => (w.markiere(w.zahl() - 1), w.alles()),
      raster: w => ((w.kamera.raster = !w.kamera.raster), w.alles()),
      drehen(w) {
        const { geraete, spur } = w.kamera;
        const i = geraete.indexOf(spur.getSettings?.().deviceId);
        an(w, geraete[(i + 1) % geraete.length]);
      },
      letztes: w => w.schneide("loeschen"),
      async probe(w) {
        const L = await TRICKSTAND.probe();
        w.geladen += L.length;
        rein(w, L);
        w.W.melde("Zwölf Übungsfotos sind da. Spiel sie ab und schneide sie im Reiter „Film“.", "ja");
      },
    },
  };
  addEventListener("keydown", e => {
    if (e.key != " " || e.target.closest?.("button, input, select, textarea, a")) return;
    const v = document.querySelector(
      ".folie:not([hidden]) .sm-video:not([hidden]), .ki-seite .sm-video:not([hidden])",
    );
    if (!v) return;
    e.preventDefault();
    v.closest(".ki").querySelector(".sm-knips")?.click();
  });
}
