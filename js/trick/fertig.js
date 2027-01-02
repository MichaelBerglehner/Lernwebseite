/* Stop-Motion-Studio und Daumenkino, Reiter „Fertig“: Vorspann und Abspann, prüfen, Film, GIF, Einzelbilder, Druckbogen, Projektdatei */
{
  const { knopf, symbol } = TRICKSTUDIO;
  const dateiname = w => (w.F.name || (w.zeichnen ? "Daumenkino" : "Trickfilm")).replace(/[^\p{L}\d ._-]/gu, "").trim().replace(/ +/g, "-") || "Trickfilm"; // prettier-ignore
  const gib = (w, blob, name) => !w.d.still && FILM.lade(blob, name);
  // Ein Knopf mit einer kleinen Zeile darunter
  const gross = (tat, text, klein, art = "") =>
    `<button type="button" data-tat="${tat}" class="sm-gross ${art}">${symbol("laden")}<span>${text}<small>${klein}</small></span></button>`;
  const GIFS = { klein: [320, 180], mittel: [480, 270], gross: [640, 360] };

  async function arbeite(w, was, f) {
    if (w.arbeitet) return;
    w.halt();
    const b = w.q(".sm-balken");
    w.arbeitet = true;
    b.hidden = false;
    b.querySelector("span").textContent = was;
    const k = w.q(".sm-werk").querySelectorAll("button");
    k.forEach(x => (x.disabled = true));
    const melde = x => (b.querySelector("progress").value = x);
    melde(0);
    try {
      await f(melde);
    } catch (e) {
      console.error(e);
      w.W.melde(
        e.message == "kein Filmformat"
          ? "Dieser Browser kann keine Filme bauen. Nimm Chrome, Edge, Firefox oder einen neueren Safari."
          : "Das hat nicht geklappt. Schließe andere Programme und versuche es noch einmal.",
        "nein",
      );
    }
    w.arbeitet = false;
    k.forEach(x => (x.disabled = false));
    b.hidden = true;
    w.alles();
    w.W.pruefe();
  }
  const notiere = (w, art, blob, o = {}) => {
    w.fertig[art] = { groesse: blob.size, blob, ...o };
    const p = w.q(".sm-fertig");
    if (p) p.innerHTML = Object.entries(w.fertig).map(([k, x]) => `<li><b>${{ film: "Film", gif: "GIF", bilder: "Einzelbilder", projekt: "Projekt" }[k]}</b> ${x.endung ? x.endung.toUpperCase() + ", " : ""}${FILM.megabyte(x.groesse)}</li>`).join(""); // prettier-ignore
  };
  const TATEN = {
    film: w =>
      arbeite(w, "Der Film läuft einmal durch. Lass die Seite offen.", async melde => {
        const [b, h] = { 720: [1280, 720], 1080: [1920, 1080] }[w.q('[data-e="guete"]')?.value || 720];
        const ton = await w.mix();
        const r = await TRICK.filme({ b, h, dauer: w.dauer(), male: TRICK.zeichner(w.F, b, h), ton, melde, da: () => w.sm.isConnected }); // prettier-ignore
        notiere(w, "film", r.blob, { endung: r.endung, b, h, dauer: r.dauer, ton: !!ton });
        gib(w, r.blob, `${dateiname(w)}.${r.endung}`);
        w.W.melde(`Dein Film ist fertig: ${FILM.sekunden(r.dauer)}, ${FILM.megabyte(r.blob.size)}. Er liegt bei deinen Downloads.`, "ja"); // prettier-ignore
      }),
    gif: w =>
      arbeite(w, "Das GIF wird gerechnet …", async melde => {
        if (w.zahl() > 240)
          return w.W.melde("Ein GIF mit so vielen Bildern wird riesig. Nimm für lange Filme lieber „Film“.", "nein"); // prettier-ignore
        const [b, h] = GIFS[w.q('[data-e="gif"]')?.value || "mittel"];
        const foto = w.F.bilder.some(x => x.f);
        const r = await TRICK.gifFilm(w.F, { b, h, farben: 256, streuen: foto, melde });
        notiere(w, "gif", r.blob, { endung: "gif", b, h, farben: r.farben });
        gib(w, r.blob, `${dateiname(w)}.gif`);
        w.W.melde(`Dein GIF ist fertig: ${w.zahl()} Bilder, ${r.farben} Farben, ${FILM.megabyte(r.blob.size)}.`, "ja"); // prettier-ignore
      }),
    bilder: w =>
      arbeite(w, "Die Einzelbilder werden gepackt …", async melde => {
        const c = TRICK.leinwand(TRICK.B, TRICK.H);
        const g = c.getContext("2d");
        const D = [];
        for (let i = 0; i < w.zahl(); i++) {
          const X = w.F.bilder[i];
          TRICK.maleBild(g, c.width, c.height, X, { gross: await TRICK.gross(X.f), vorlage: w.F.vorlage });
          const b = await TRICK.blobAus(c, "image/jpeg", 0.9);
          D.push({ name: `Bild-${String(i + 1).padStart(4, "0")}.jpg`, daten: new Uint8Array(await b.arrayBuffer()) }); // prettier-ignore
          melde((i + 1) / w.zahl());
        }
        const blob = new Blob(ZIPBAU.packe(D), { type: "application/zip" });
        notiere(w, "bilder", blob, { endung: "zip", zahl: D.length });
        gib(w, blob, `${dateiname(w)}-Bilder.zip`);
      }),
    projekt: w =>
      arbeite(w, "Das Projekt wird gepackt …", async () => {
        const blob = await TRICK.packe(w.F);
        notiere(w, "projekt", blob, { endung: "trick" });
        gib(w, blob, `${dateiname(w)}.trick`);
        w.offen = false;
        w.W.melde("Die Projektdatei liegt bei deinen Downloads. Mit „Projekt öffnen“ machst du damit auf jedem Gerät weiter.", "ja"); // prettier-ignore
      }),
    drucken(w) {
      const n = w.zahl();
      const c = TRICK.leinwand(640, 360);
      const g = c.getContext("2d");
      const B = w.F.bilder.map(X => {
        TRICK.maleBild(g, 640, 360, X, { vorlage: w.F.vorlage });
        return c.toDataURL(X.f ? "image/jpeg" : "image/png");
      });
      const titel = TRICK.esc(w.F.name || "Mein Daumenkino");
      const seiten = Math.ceil((n + 1) / 10);
      const html = `<!DOCTYPE html><html lang="de"><meta charset="utf-8"><title>${titel}: Druckbogen</title><style>@page{size:A4;margin:12mm 10mm}body{margin:0;font:700 9pt Poppins,Arial,sans-serif}.s{display:grid;grid-template-columns:95mm 95mm;grid-auto-rows:53mm;break-after:page}.k{display:flex;box-sizing:border-box;border:.3mm dashed #888}.k>span{width:17mm;display:grid;place-items:center;border-right:.3mm solid #bbb;color:#555}.k img{width:77mm;height:auto;align-self:center}.k b{font-size:15pt;padding:0 4mm;align-self:center}p{font-weight:400;font-size:11pt}@media screen{body{padding:20px;background:#eee}.s{width:190mm;background:#fff;margin:0 0 20px;padding:8mm}button{font:700 16px Arial;padding:10px 20px}}@media print{.nur{display:none}}</style><p class="nur"><button onclick="print()">Drucken</button> Auf dickes Papier drucken, an den gestrichelten Linien schneiden, nach Nummern stapeln und links mit einer Klammer festmachen.</p>${Array.from({ length: seiten }, (_, s) => `<div class="s">${Array.from({ length: 10 }, (_, i) => s * 10 + i).filter(i => i <= n).map(i => (i ? `<div class="k"><span>${i}</span><img src="${B[i - 1]}" alt=""></div>` : `<div class="k"><span>vorn</span><b>${titel}</b></div>`)).join("")}</div>`).join("")}</html>`; // prettier-ignore
      w.gedruckt = { n, seiten, html };
      if (!w.d.still) {
        const u = URL.createObjectURL(new Blob([html], { type: "text/html" }));
        if (!open(u, "_blank"))
          FILM.lade(new Blob([html], { type: "text/html" }), `${dateiname(w)}-Druckbogen.html`);
        setTimeout(() => URL.revokeObjectURL(u), 60000);
      }
      w.W.pruefe();
    },
    vorspann: w => spann(w, true),
    abspann: w => spann(w, false),
    leeren(w) {
      if (!confirm("Wirklich alles löschen und einen neuen Film anfangen?")) return;
      w.aendere(F => Object.assign(F, { name: "", bilder: Array.from({ length: w.d.leer || 0 }, () => ({ f: "", h: 1, s: [] })), ton: [] })); // prettier-ignore
      w.fertig = {};
      w.geh(w.reiter);
    },
  };
  function spann(w, vorn) {
    const von = w.q('[data-e="von"]').value.trim();
    const titel = w.q('[data-e="name"]').value.trim() || "Ohne Titel";
    const musik = [...new Set(w.F.ton.filter(K => K.spur == 2).map(K => K.n))];
    const t = vorn
      ? `${titel}${von ? `\nein Film von ${von}` : ""}`
      : `Ende\n\n${von ? `Regie, Kamera, Figuren:\n${von}` : "Regie: ich"}${musik.length ? `\n\nMusik: ${musik.join(", ")}` : ""}`;
    w.aendere(F => {
      F.von = von;
      F.name = titel == "Ohne Titel" ? F.name : titel;
      const X = { f: "", h: Math.round(F.fps * (vorn ? 2.5 : 3)), k: { t, c: "nacht" } };
      if (vorn) {
        F.bilder = [X, ...F.bilder.filter((x, i) => i || !x.k)];
        w.markiere(0);
      } else {
        F.bilder = [...F.bilder.filter((x, i) => i < F.bilder.length - 1 || !x.k), X];
        w.markiere(F.bilder.length - 1);
      }
    });
    w.W.melde(
      vorn ? "Der Vorspann steht 2,5 Sekunden am Anfang." : "Der Abspann steht 3 Sekunden am Ende.",
      "ja",
    );
  }
  TRICKSTUDIO.reiter.fertig = {
    n: "Fertig",
    an(w, el) {
      const malt = !!w.zeichnen || w.d.kino;
      const groessen = Object.entries(GIFS).map(([k, [b, h]]) => `<option value="${k}"${k == "mittel" ? " selected" : ""}>${b} × ${h}</option>`).join(""); // prettier-ignore
      el.innerHTML = `<div class="sm-gruppe sm-namen"><label class="sm-zeile"><span>Titel</span><input type="text" maxlength="60" data-e="name" value="${TRICK.esc(w.F.name)}" placeholder="Wie heißt dein Film?"></label>${malt ? "" : `<label class="sm-zeile"><span>Von</span><input type="text" maxlength="60" data-e="von" value="${TRICK.esc(w.F.von || "")}" placeholder="Vornamen genügen"></label><div class="sm-reihe">${knopf("vorspann", "", "Vorspann")}${knopf("abspann", "", "Abspann")}</div>`}</div>
        <div class="sm-gruppe sm-aus"><h4>Speichern</h4>
          ${malt ? "" : `<div class="sm-paar">${gross("film", "Film speichern", "mit Ton", "ki-haupt")}<select data-e="guete" aria-label="Auflösung"><option value="720">1280 × 720</option><option value="1080">1920 × 1080</option></select></div>`}
          <div class="sm-paar">${gross("gif", "GIF", "ohne Ton, endlos", malt ? "ki-haupt" : "")}<select data-e="gif" aria-label="Größe des GIFs">${groessen}</select></div>
          ${malt ? gross("drucken", "Zum Ausdrucken", "Bogen zum Schneiden und Klammern") : gross("bilder", "Einzelbilder", "jedes Bild als JPG, in einem ZIP")}</div>
        <div class="sm-gruppe sm-spaeter"><h4>Später weitermachen</h4>${gross("projekt", "Projekt sichern", "als Datei .trick", "sm-sichern")}<label class="sm-datei"><input type="file">${symbol("ordner")}<span>Projekt öffnen</span></label>${!w.d.projekt ? "" : `<label class="sm-hin"><input type="checkbox" data-e="merken"${TRICKSTAND.merkt() ? " checked" : ""}> Auf diesem Gerät merken. Nur auf deinem eigenen!</label>`}</div>
        <ul class="sm-fertig"></ul><div class="sm-balken" hidden><span></span><progress max="1"></progress></div>`;
      el.onchange = async e => {
        const t = e.target;
        if (t.dataset.e == "name") w.aendere(F => (F.name = t.value.trim()), "name");
        if (t.dataset.e == "von") w.aendere(F => (F.von = t.value.trim()), "von");
        if (t.dataset.e == "merken") {
          t.checked = TRICKSTAND.merkeFilme(t.checked);
          if (t.checked) w.merkeJetzt();
          w.zeigeStand();
        }
        if (t.type == "file") {
          const [f] = t.files;
          t.value = "";
          if (!f) return;
          try {
            const F = await TRICK.entpacke(f);
            w.aendere(G => {
              for (const k of Object.keys(G)) delete G[k];
              Object.assign(G, F);
              w.markiere(0);
            });
            w.q(".sm-fps select").value = F.fps;
            w.geoeffnet = (w.geoeffnet || 0) + 1;
            w.W.melde(`Willkommen zurück! ${F.bilder.length} Bilder sind wieder da.`, "ja");
            w.geh(w.reiter);
          } catch (x) {
            w.W.melde("Das ist keine Projektdatei aus diesem Studio. Sie endet auf .trick.", "nein");
          }
        }
      };
      w.fertig && Object.keys(w.fertig).length && notiere(w, Object.keys(w.fertig)[0], Object.values(w.fertig)[0].blob, Object.values(w.fertig)[0]); // prettier-ignore
    },
    frisch(w) {
      const n = w.zahl();
      w.q(".sm-werk").querySelectorAll(".sm-aus button, [data-tat=projekt], [data-tat=abspann]").forEach(k => (k.disabled = !n || !!w.arbeitet)); // prettier-ignore
    },
    taten: TATEN,
  };
}
