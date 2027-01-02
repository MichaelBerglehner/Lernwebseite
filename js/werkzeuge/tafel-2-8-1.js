/* Die Ausstellungstafel in Modul 2.8.1 (Das ist Kuhnst!): Hier sammelt man in den Stunden 11 bis 14 alles über das eigene Motiv.
   Am Ende wird daraus eine Seite A4 quer zum Abgeben und Aufhängen. Aussehen: css/kuhnst-werkzeuge.css, die fertige Datei bringt ihr
   Aussehen selbst mit (siehe seite()).

   Nichts wird verschickt. Die Tafel liegt im Arbeitsspeicher und auf Wunsch
     als Datei: eine HTML-Seite, die man lesen, drucken, abgeben und hier wieder öffnen kann
     im Browser: nur, wenn in der Übersicht „Auf meinem eigenen Gerät merken“ angekreuzt ist

   TAFEL.d              die Daten, Aufbau siehe leer()
   TAFEL.merke()        nach jeder Änderung aufrufen
   TAFEL.motivAus(f)    liest eine SVG- oder PNG-Datei und legt das Motiv auch auf die Kühe
   TAFEL.motivSvg(t)    dasselbe mit dem Text einer SVG-Datei, so kommt das Motiv direkt aus der Vektorwerkstatt (js/geschichten/kuhnst.js)
   TAFEL.motiv()        Adresse des Motivs für <img> oder ""

   In den Inhalten: { art: "spiel", name: "kuh-tafel", daten: { teil: "wahl" } }. Die Teile stehen unten bei TEILE. */
const TAFEL = (() => {
  const ORT = "tafel281";
  const leer = () => ({
    v: 1,
    ideen: { worte: [], paare: [] },
    titel: "",
    was: "",
    warum: "",
    plan: [],
    stimmen: [],
    aendern: "",
    farben: "",
    herkunft: "",
    quelle: "",
    name: "",
    klasse: "",
    anprobe: [],
    motiv: "",
  });
  const d = leer();
  const esc = t =>
    String(t ?? "").replace(/[&<>"]/g, z => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[z]);
  // Nur bekannte Felder mit der richtigen Art übernehmen
  const nimm = x => {
    const L = leer();
    for (const k in L)
      if (x && typeof x[k] == typeof L[k] && Array.isArray(x[k]) == Array.isArray(L[k])) d[k] = x[k];
    if (!/^(data:image\/(svg\+xml|png|jpeg);base64,[\w+/=]+)?$/.test(d.motiv)) d.motiv = "";
    d.ideen = { worte: d.ideen.worte || [], paare: d.ideen.paare || [] };
  };
  const darf = () => !!LERNSTAND.paket || THEMEN.i281.extras?.merkt();
  let uhr = 0;
  const sichere = () => {
    if (!darf()) return;
    const klein = { ...d };
    if (LERNSTAND.paket) klein.motiv = ""; // Bilder sind für den ByCS-Kurs zu groß
    try {
      localStorage.setItem(ORT, JSON.stringify(klein));
    } catch (e) {
      // Dann bleibt alles nur bis zum Schließen der Seite da
    }
  };
  const merke = () => {
    clearTimeout(uhr);
    uhr = setTimeout(sichere, 400);
  };
  addEventListener("pagehide", sichere);
  try {
    const x = JSON.parse(localStorage.getItem(ORT) || "null");
    if (x) nimm(x);
  } catch (e) {
    // nichts gespeichert
  }
  const vergiss = () => {
    try {
      localStorage.removeItem(ORT);
    } catch (e) {
      // dann war auch nichts gespeichert
    }
  };

  /* ---------- Motiv ---------- */
  const lies = (f, wie) =>
    new Promise((ja, nein) => {
      const r = new FileReader();
      r.onload = () => ja(r.result);
      r.onerror = nein;
      r[wie](f);
    });
  const bildAus = u =>
    new Promise((ja, nein) => {
      const b = new Image();
      b.onload = () => ja(b);
      b.onerror = nein;
      b.src = u;
    });
  const aufKuh = async u => {
    const b = await bildAus(u);
    const [w, h] = [b.naturalWidth || 600, b.naturalHeight || 600];
    const m = 420 / Math.max(w, h);
    const c = KUHNST.leinwand(w * m, h * m);
    const g = c.getContext("2d", { willReadFrequently: true });
    g.drawImage(b, 0, 0, c.width, c.height);
    const klar = g.getImageData(0, 0, 1, 1).data[3] < 40; // Die Ecke ist durchsichtig, also auch der Hintergrund
    KUHNST.haenge(13, "fertig", c, klar);
    KUHNST.haenge(14, "fertig", c, klar);
  };
  // Ausgeblendete Ebenen und die Skizze (Vorlage) gehören nicht zum Motiv
  function motivSvg(t) {
    const x = new DOMParser().parseFromString(t, "image/svg+xml");
    if (x.querySelector("parsererror") || x.documentElement.nodeName != "svg") throw new Error("kein SVG");
    x.querySelectorAll('[data-vor="1"], g[style*="display:none"], script').forEach(g => g.remove());
    d.motiv =
      "data:image/svg+xml;base64," +
      btoa(unescape(encodeURIComponent(new XMLSerializer().serializeToString(x))));
    merke();
  }
  async function motivAus(f) {
    if (f.size > 6e6) throw new Error("zu groß");
    // Manche Geräte nennen SVG-Dateien „application/octet-stream“, deshalb zählt die Endung
    if (/\.svg$/i.test(f.name) || f.type == "image/svg+xml") motivSvg(await lies(f, "readAsText"));
    else {
      const u = await lies(f, "readAsDataURL");
      if (!/^data:image\/(png|jpeg);/.test(u)) throw new Error("falsche Art");
      await bildAus(u);
      d.motiv = u;
      merke();
    }
    await aufKuh(d.motiv);
  }
  const motiv = () => d.motiv || KUHNST.eigene[13]?.fertig || KUHNST.eigene[12]?.motiv || "";

  /* ---------- Die fertige Seite ---------- */
  const worte = () => [d.was, d.warum, d.farben].join(" ").split(/\s+/).filter(Boolean).length;
  const bauplan = () =>
    d.plan
      .filter(z => z[0])
      .map(z => `${esc(z[0])}${z[1] ? ` (${esc(z[1])}${z[2] ? `, ${esc(z[2])}` : ""})` : ""}`)
      .join(" · ");
  const herkunft = () =>
    ({
      selbst: "Alles selbst gezeichnet.",
      vorlage: `Mit Vorlage: ${esc(d.quelle)}`,
      ki: `Mit Hilfe einer KI: ${esc(d.quelle)}`,
    })[d.herkunft] || "";
  const absatz = (t, x) => (x ? `<h2>${t}</h2><p>${x}</p>` : "");
  // Wer viel schreibt, bekommt kleinere Schrift, damit alles auf eine Seite passt
  const schrift = () => {
    const n = [d.was, d.warum, d.farben, bauplan(), d.quelle].join("").length + d.titel.length * 2;
    return n > 1250 ? 0.86 : n > 1000 ? 0.92 : 1;
  };
  const innen = (kuh = "") => {
    const m = motiv();
    return `<div class="tf-bild">${m ? `<img src="${m}" alt="Motiv: ${esc(d.titel)}">` : "<span>Hier kommt dein Motiv hin</span>"}</div><div class="tf-text" style="--s:${schrift()}"><h1>${esc(d.titel) || "Ohne Titel"}</h1><p class="tf-wer">${esc(d.name) || "Vorname"}${d.klasse ? `, ${esc(d.klasse)}` : ""} · Vektorgrafik, ${new Date().getFullYear()}</p>${absatz("Was ist zu sehen?", esc(d.was))}${absatz("Was hat das mit dem Abschluss zu tun?", esc(d.warum))}${absatz("Farben und Schrift", esc(d.farben))}${absatz("So ist es gebaut", bauplan())}${herkunft() ? `<p class="tf-recht">${herkunft()}</p>` : ""}</div>${kuh ? `<div class="tf-kuh">${kuh}</div>` : ""}`;
  };
  const STIL = `@page{size:A4 landscape;margin:0}*{box-sizing:border-box}body{margin:0;background:#dfe6e9;color:#11181b;font-family:Poppins,"Segoe UI",Arial,sans-serif;-webkit-print-color-adjust:exact;print-color-adjust:exact}.tf{position:relative;display:grid;grid-template-columns:1fr 1fr;gap:12mm;width:297mm;height:209mm;margin:0 auto;padding:13mm;overflow:hidden;background:#fff}.tf-bild{display:grid;place-items:center;align-self:start;width:100%;aspect-ratio:1;border:1.2mm solid #11181b;background:#f7f9f5}.tf-bild img{width:88%;height:88%;object-fit:contain}.tf h1{margin:0;font-size:calc(25pt*var(--s));line-height:1.15;overflow-wrap:anywhere}.tf-wer{margin:1mm 0 5mm!important;font-size:12.5pt;color:#44525a}.tf h2{margin:calc(3.5mm*var(--s)) 0 .6mm;font-size:calc(12pt*var(--s))}.tf p{margin:0;font-size:calc(11.5pt*var(--s));line-height:1.45;overflow-wrap:anywhere}.tf-recht{margin-top:3mm!important;color:#44525a}.tf-kuh{position:absolute;bottom:9mm;left:13mm;width:54mm}.tf-kuh svg{display:block;width:100%}@media screen{.tf{margin:8mm auto;box-shadow:0 2mm 8mm rgb(0 0 0/25%)}}@media print{body{background:#fff}}`;
  // Die Kuh benutzt eine Datei der Webseite. In der gespeicherten Seite muss sie mit drinstecken
  async function kuhBild() {
    try {
      const k = KUHNST.kuh(14, { da: true });
      const u = k.match(/href="([^"]*kuh-14\.svg)"/)[1];
      const t = await (await fetch(u)).text();
      const g = await (await fetch(`${KUHNST.B}muster-14.svg`)).text();
      const daten = x => "data:image/svg+xml;base64," + btoa(unescape(encodeURIComponent(x)));
      return k.replace(u, daten(t)).replace(/href="[^"]*muster-14\.svg"/, `href="${daten(g)}"`);
    } catch (e) {
      return "";
    }
  }
  async function seite() {
    const ohne = { ...d, motiv: motiv() };
    return `<!doctype html><html lang="de"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width"><title>${esc(d.titel) || "Ausstellungstafel"}</title><style>${STIL}</style></head><body><main class="tf">${innen(await kuhBild())}</main><script type="application/json" id="tafel">${JSON.stringify(ohne).replace(/</g, "\\u003c")}</script></body></html>`;
  }
  const dateiname = () =>
    `Ausstellungstafel ${(d.name || "ohne Namen").replace(/[^\p{L}\p{N} _-]/gu, "").trim()}.html`;
  async function speichern() {
    const a = document.createElement("a");
    a.href = URL.createObjectURL(new Blob([await seite()], { type: "text/html" }));
    a.download = dateiname();
    a.click();
    setTimeout(() => URL.revokeObjectURL(a.href), 9000);
  }
  async function drucken() {
    const f = document.createElement("iframe");
    f.style.cssText = "position:fixed;right:0;bottom:0;width:0;height:0;border:0";
    document.body.append(f);
    const w = f.contentWindow;
    w.document.write(await seite());
    w.document.close();
    await Promise.all([...w.document.images].map(i => i.decode?.().catch(() => {})));
    w.onafterprint = () => f.remove();
    w.focus();
    w.print();
  }
  async function oeffnen(f) {
    const t = await lies(f, "readAsText");
    const m = new DOMParser().parseFromString(t, "text/html").querySelector("#tafel");
    if (!m) throw new Error("keine Tafel");
    nimm(JSON.parse(m.textContent));
    if (d.motiv) await aufKuh(d.motiv).catch(() => {});
    merke();
  }

  /* ---------- Die Teile ---------- */
  const feld = (k, t, hilfe, lang) =>
    `<label class="kw-feld"><b>${t}</b>${lang ? `<textarea data-k="${k}" rows="${lang}" maxlength="420" placeholder="${hilfe}">${esc(d[k])}</textarea>` : `<input type="text" data-k="${k}" maxlength="60" placeholder="${hilfe}" value="${esc(d[k])}" autocomplete="off">`}</label>`;
  const FORMEN = ["Kreis oder Ellipse", "Rechteck", "Vieleck oder Stern", "Kurve", "Text"];
  const WEGE = ["Vereinigung", "Differenz", "Überschneidung", "kopieren und spiegeln", "im Kreis anordnen"];
  const wahl = (L, v, a) =>
    `<select ${a}><option value="">–</option>${L.map(x => `<option${x == v ? " selected" : ""}>${x}</option>`).join("")}</select>`;
  const voll = (t, n) => t.trim().split(/\s+/).filter(Boolean).length >= n;
  const TEILE = {
    wahl: {
      html: () =>
        feld("titel", "Titel deines Motivs", "zum Beispiel: Fünf vor Schluss") +
        feld("was", "Was ist zu sehen?", "In der Mitte siehst du …", 3) +
        feld("warum", "Was hat das mit eurem Abschluss zu tun?", "Ich habe dieses Motiv gewählt, weil …", 3),
      fertig: () => d.titel.trim() && voll(d.was, 5) && voll(d.warum, 5),
      offen: "Noch nicht fertig: ein Titel und zu jeder Frage mindestens ein ganzer Satz.",
      gut: "Entschieden! Mach jetzt ein Foto von deiner Skizze. Du brauchst es in der nächsten Stunde.",
    },
    plan: {
      html: () =>
        `<table class="kw-plan"><thead><tr><th>Teil</th><th>Grundform</th><th>Verknüpfen oder kopieren</th></tr></thead><tbody>${[0, 1, 2, 3, 4].map(i => `<tr><td><input type="text" maxlength="28" data-z="${i}.0" value="${esc(d.plan[i]?.[0])}" placeholder="${["die größte Form", "", "", "", ""][i]}" aria-label="Teil ${i + 1}"></td><td>${wahl(FORMEN, d.plan[i]?.[1], `data-z="${i}.1" aria-label="Grundform von Teil ${i + 1}"`)}</td><td>${wahl(WEGE, d.plan[i]?.[2], `data-z="${i}.2" aria-label="Verknüpfung von Teil ${i + 1}"`)}</td></tr>`).join("")}</tbody></table>`,
      fertig: () => d.plan.filter(z => z?.[0]?.trim() && z[1]).length >= 3,
      offen: "Trag mindestens drei Teile mit ihrer Grundform ein. Fang mit der größten an.",
      gut: "Das ist dein Bauplan. Zeichne die Teile in dieser Reihenfolge.",
    },
    stimmen: {
      html: () =>
        `<div class="kw-stimmen">${[0, 1, 2].map(i => `<fieldset><legend>Kuhrator ${i + 1}</legend><input type="text" maxlength="24" data-s="${i}.0" value="${esc(d.stimmen[i]?.[0])}" placeholder="Vorname" aria-label="Vorname"><textarea rows="2" maxlength="160" data-s="${i}.1" placeholder="Mir gefällt …, weil …" aria-label="Lob">${esc(d.stimmen[i]?.[1])}</textarea><textarea rows="2" maxlength="160" data-s="${i}.2" placeholder="Probier doch mal …" aria-label="Vorschlag">${esc(d.stimmen[i]?.[2])}</textarea></fieldset>`).join("")}</div>${feld("aendern", "Das ändere ich noch", "Eine Sache genügt.")}`,
      fertig: () => d.stimmen.filter(z => z?.[1]?.trim() && z[2]?.trim()).length >= 2 && d.aendern.trim(),
      offen:
        "Es fehlen noch Stimmen: von mindestens zwei Leuten ein Lob und ein Vorschlag, dazu dein eigener Entschluss.",
      gut: "Danke, Kuhratoren! Verbessere dein Motiv jetzt gleich, solange du weißt, wie.",
    },
    tafel: {
      html: () =>
        `<div class="kw-tafel"><div>${`<div class="kw-zwei">${feld("name", "Vorname", "ohne Nachnamen")}${feld("klasse", "Klasse", "10 …")}</div>`}${feld("farben", "Warum diese Farben, warum diese Schrift?", "Die Farbe … habe ich gewählt, weil …", 3)}<fieldset class="kw-woher"><legend>Woher kommt das Motiv?</legend>${[
          ["selbst", "alles selbst gezeichnet"],
          ["vorlage", "nach einer Vorlage"],
          ["ki", "mit Hilfe einer KI"],
        ]
          .map(
            ([w, t]) =>
              `<label><input type="radio" name="kw-woher" value="${w}"${d.herkunft == w ? " checked" : ""}> ${t}</label>`,
          )
          .join(
            "",
          )}<input type="text" data-k="quelle" maxlength="90" placeholder="Welche? Urheber, Lizenz, Programm" value="${esc(d.quelle)}" aria-label="Quelle"${d.herkunft && d.herkunft != "selbst" ? "" : " hidden"}></fieldset><label class="dateifeld">Motiv (SVG oder PNG): <input type="file" accept=".svg,.png,image/svg+xml,image/png" data-motiv></label></div><div><div class="kw-vorschau"><div class="tf"></div></div><p class="ziele"><button type="button" class="laden" data-auf>Tafel speichern</button><button type="button" class="hell" data-druck>Drucken</button><button type="button" class="hell" data-text>Texte ändern</button></p></div></div>`,
      fertig: () =>
        d.name.trim() &&
        d.herkunft &&
        (d.herkunft == "selbst" || d.quelle.trim()) &&
        motiv() &&
        d.titel.trim() &&
        worte() >= 50,
      offen: "",
      gut: "Deine Tafel ist fertig. Speichere sie und gib sie zusammen mit der SVG-Datei ab.",
    },
  };

  SPIELKASTEN("k28", "kuh-tafel", {
    titel: "Ausstellungstafel",
    tipps: x => x.tipps || [],
    bau(el, x, gut, k) {
      const T = TEILE[x.teil];
      const q = s => el.querySelector(s);
      const baue = () => {
        el.innerHTML = `<div class="kw-bogen">${T.html()}</div>${k.fuss(0, "")}`;
        if (x.teil == "tafel" && !q(".kw-laden")) {
          const l = document.createElement("label");
          l.className = "kw-laden";
          l.innerHTML =
            'Schon eine Tafel gespeichert? <span class="hell">Öffnen</span><input type="file" accept=".html,text/html" hidden data-laden>';
          q(".sp-fuss").append(l);
        }
        zeig();
        k.passt();
      };
      const fehlt = () =>
        [
          [motiv(), "dein Motiv"],
          [d.titel.trim(), "ein Titel"],
          [d.name.trim(), "dein Vorname"],
          [d.herkunft, "woher das Motiv kommt"],
          [worte() >= 50, `noch ${50 - worte()} Wörter Text`],
        ]
          .filter(([a]) => !a)
          .map(([, t]) => t);
      const zeig = () => {
        if (x.teil == "tafel") {
          q(".tf").innerHTML = innen(KUHNST.kuh(14, { da: true }));
          const b = q("[data-auf]");
          b.disabled = q("[data-druck]").disabled = !motiv();
        }
        if (T.fertig()) {
          k.melde(x.teil == "tafel" ? `${T.gut} (${worte()} Wörter)` : T.gut, "ja");
          gut();
        } else k.melde(T.offen || `Es fehlt noch: ${fehlt().join(", ")}.`);
      };
      el.oninput = e => {
        const t = e.target;
        if (t.dataset.k) d[t.dataset.k] = t.value;
        else if (t.dataset.z || t.dataset.s) {
          const [i, j] = (t.dataset.z || t.dataset.s).split(".").map(Number);
          const L = t.dataset.z ? d.plan : d.stimmen;
          while (L.length <= i) L.push(["", "", ""]);
          L[i][j] = t.value;
        } else if (t.name == "kw-woher") {
          d.herkunft = t.value;
          q("[data-k=quelle]").hidden = t.value == "selbst";
        } else return;
        merke();
        zeig();
      };
      el.onchange = e => {
        const f = e.target.files?.[0];
        if (!f) return;
        if ("motiv" in e.target.dataset)
          motivAus(f).then(
            () => zeig(),
            () =>
              k.melde("Diese Datei lässt sich nicht öffnen. Speichere dein Motiv als SVG oder PNG.", "nein"),
          );
        if ("laden" in e.target.dataset)
          oeffnen(f).then(baue, () =>
            k.melde(
              "Das ist keine Ausstellungstafel. Gesucht ist die Datei, die du hier gespeichert hast.",
              "nein",
            ),
          );
      };
      el.onclick = e => {
        const t = e.target.dataset;
        if (!t) return;
        if ("auf" in t) speichern();
        if ("druck" in t) drucken();
        if ("text" in t) {
          const a = document.createElement("dialog");
          a.className = "li-dialog kw-texte k28";
          a.setAttribute("aria-label", "Texte ändern");
          a.innerHTML = `${TEILE.wahl.html()}<p class="ziele"><button type="button" class="laden">Fertig</button></p>`;
          document.body.append(a);
          a.oninput = ev => {
            if (ev.target.dataset.k) d[ev.target.dataset.k] = ev.target.value;
            merke();
          };
          a.querySelector(".laden").onclick = () => a.close();
          a.onclose = () => {
            a.remove();
            zeig();
          };
          a.showModal();
        }
      };
      baue();
      // Alle Seiten einer Stunde entstehen auf einmal: beim Aufschlagen neu zeichnen, falls sich davor etwas geändert hat
      const neu = () => {
        if (!el.isConnected) return removeEventListener("folie", neu);
        if (x.teil == "tafel" && !el.closest(".folie")?.hidden) zeig();
      };
      addEventListener("folie", neu);
      el.loese = async () => {
        Object.assign(d, {
          titel: "Endlich Weide",
          was: "In der Mitte siehst du eine Kuhglocke mit einem Doktorhut. Auf der Glocke steht die Jahreszahl 2027, und die Quaste vom Hut schwingt gerade zur Seite.",
          warum:
            "Die Glocke läutet zum letzten Mal, und dann ist die Schule vorbei. Der Hut steht für die Prüfungen, die wir alle geschafft haben.",
          farben:
            "Gold steht für die Glocke, Dunkelblau ist auch auf dem Hoodie gut zu sehen. Die Schrift ist dick, damit man sie noch von Weitem lesen kann.",
          plan: [
            ["Glocke", "Kurve", ""],
            ["Hut", "Vieleck oder Stern", "Vereinigung"],
            ["Jahr", "Text", ""],
          ],
          stimmen: [
            ["Mia", "die Farben", "den Hut größer"],
            ["Jan", "die Idee", "weniger Text"],
          ],
          aendern: "Der Hut wird größer.",
          name: "Probe",
          klasse: "10 X",
          herkunft: "selbst",
        });
        if (x.teil == "tafel") {
          const t = await (await fetch("bilder/werkstatt/beispiel-motiv.svg")).text();
          await motivAus(new File([t], "motiv.svg", { type: "image/svg+xml" }));
        }
        baue();
      };
    },
  });

  return { d, merke, motivAus, motivSvg, motiv, seite, oeffnen, vergiss, sichere };
})();
