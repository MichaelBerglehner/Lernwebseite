/* Seite netzlabor.html: das Netzlabor ohne Aufgabe, mit Beispielen, Netzen als Datei und Kurt, der Störungen einbaut.

   netzlabor.html#b=3      öffnet gleich das dritte Beispiel
   Speichern legt eine .json-Datei auf dem Gerät ab. Beim Öffnen wird sie Feld für Feld geprüft und neu aufgebaut (reinige),
   damit eine fremde Datei nichts anrichten kann. Nichts davon kommt auf einen Server.
   Gemerkt wird nur mit Häkchen, im Browser unter dem Namen „netzfrei“.
   Beispiele: inhalte/informatik/beispiele-2-5-1.js, Störungen: stoerung.js */
{
  const ORT = "netzfrei";
  const VERSION = (document.currentScript?.src.match(/\?.*$/) || [""])[0];
  const q = x => document.querySelector(x);
  const el = q(".nl");
  const GESICHTER = /^(annette|ada|sven|ruth|klaas|waldemar|pichler|dennis|pauline|kurt|nele|muschel)$/;
  let merkt = false;
  let gemerkt = null;
  let L = null; // das laufende Labor

  /* ---------- Eine fremde Datei prüfen und daraus ein sauberes Netz bauen ---------- */
  function reinige(j) {
    if (!j || !Array.isArray(j.g) || !Array.isArray(j.k)) throw new Error("kein Netz");
    const A = NETZ.ARTEN;
    const text = (t, n = 60) => (typeof t == "string" || typeof t == "number" ? String(t).slice(0, n) : "");
    const zahl = (x, von, bis, sonst) => (Number.isFinite(+x) ? Math.min(bis, Math.max(von, +x)) : sonst);
    const liste = (x, n) => (Array.isArray(x) ? x.slice(0, n) : []);
    const n = new NETZ.Netz({
      reichweite: zahl(j.reichweite, 60, 600, 270),
      massstab: zahl(j.massstab, 0, 100, 0),
    });
    n.stumm = true;
    const neu = new Map();
    for (const a of liste(j.g, 40)) {
      if (!a || !Object.hasOwn(A, a.art)) continue;
      let name = text(a.name, 18).trim();
      if (!name || n.g(name)) name = "";
      const g = n.dazu(a.art, name, zahl(a.x, 60, 940, 500), zahl(a.y, 70, 530, 300));
      neu.set(a.id, g);
      g.neu = true;
      g.an = a.an !== false;
      g.gateway = text(a.gateway, 20);
      g.dns = text(a.dns, 20);
      if (GESICHTER.test(a.wer)) g.wer = a.wer;
      g.karten.forEach((k, i) => {
        const b = liste(a.karten, 8)[i] || {};
        Object.assign(k, { ip: text(b.ip, 20), maske: text(b.maske, 20), dhcp: b.dhcp === true });
      });
      if (g.wlan) g.wlan = { name: text(a.wlan?.name, 32), schluessel: text(a.wlan?.schluessel, 63) };
      if (g.routen) {
        g.auto = a.auto !== false;
        g.routen = liste(a.routen, 30).map(r => ({
          netz: text(r?.netz, 20),
          maske: text(r?.maske, 20),
          ueber: text(r?.ueber, 20),
        }));
      }
      if (g.post)
        Object.assign(g.post, {
          adresse: text(a.post?.adresse),
          server: text(a.post?.server),
          eingang: liste(a.post?.eingang, 50).map(m => ({
            von: text(m?.von),
            an: text(m?.an),
            betreff: text(m?.betreff, 200),
            text: text(m?.text, 4000),
          })),
        });
      for (const [d, dienst] of Object.entries(g.dienste || {})) {
        const b = a.dienste?.[d] || {};
        dienst.an = b.an === true;
        if (d == "dhcp")
          for (const f of ["von", "bis", "maske", "gateway", "dns"]) dienst[f] = text(b[f], 20);
        if (d == "dns")
          dienst.liste = liste(b.liste, 100).map(z => ({
            name: text(z?.name),
            wert: text(z?.wert),
            art: /^(A|MX|CNAME)$/.test(z?.art) ? z.art : "A",
          }));
        if (d == "web" && b.seiten && typeof b.seiten == "object")
          dienst.seiten = Object.fromEntries(
            Object.entries(b.seiten)
              .filter(([s]) => /^[\w-]{1,40}\.\w{1,5}$/.test(s))
              .slice(0, 30)
              .map(([s, t]) => [s, text(t, 20000)]),
          );
        if (d == "mail")
          Object.assign(dienst, {
            domain: text(b.domain),
            konten: liste(b.konten, 60).map(k => ({ name: text(k?.name, 40), post: [] })),
          });
      }
    }
    for (const k of liste(j.k, 120)) {
      const a = neu.get(k?.von),
        b = neu.get(k?.zu);
      if (!a || !b) continue;
      const neues = n.verbinden(a, b, {
        art: k.art == "glas" ? "glas" : "kupfer",
        vp: zahl(k.vp, 0, 7, undefined),
        zp: zahl(k.zp, 0, 7, undefined),
      });
      if (typeof neues == "object" && k.kaputt === true) neues.kaputt = true;
    }
    return n.json();
  }

  /* ---------- Merken ---------- */
  try {
    gemerkt = JSON.parse(localStorage.getItem(ORT) || "null");
    merkt = !!gemerkt;
  } catch (e) {
    // nichts gespeichert
  }
  const sichere = () => {
    if (!merkt || !L) return;
    try {
      localStorage.setItem(ORT, JSON.stringify({ j: L.n.json(), tempo: NETZSTAND.tempo }));
    } catch (e) {
      // Dann bleibt es nur bis zum Schließen der Seite da
    }
  };
  let uhr = 0;
  const merkeBald = () => {
    clearTimeout(uhr);
    uhr = setTimeout(sichere, 500);
  };
  NETZSTAND.merken = merkeBald;
  addEventListener("pagehide", sichere);
  q("#merk").checked = merkt;
  q("#merk").onchange = e => {
    merkt = e.target.checked;
    if (merkt) return sichere();
    try {
      localStorage.removeItem(ORT);
    } catch (x) {
      // dann war auch nichts gespeichert
    }
  };

  /* ---------- Netz laden. Mit „Rückgängig“ kommt das alte zurück ---------- */
  const sagWas = satz => el.sag(`<p>${satz}</p>`, 500, 625, true, true);
  const lade = (j, satz) => {
    const alt = L ? JSON.stringify(L.n.json()) : "";
    el.lade(j);
    if (alt) {
      L.rueck.push(alt);
      el.querySelector('[data-a="zurueck"]').disabled = false;
    }
    if (satz) sagWas(satz);
  };

  /* ---------- Kurt baut Störungen ein ---------- */
  const kasten = q("#kurt");
  let S = null; // { soll, saetze, vorher, tipps }
  let letztes = "";
  const sagKurt = (html, art = "") => {
    kasten.hidden = false;
    kasten.className = "nf-kurt " + art;
    kasten.innerHTML = `<img src="bilder/netz/kopf-kurt.svg${VERSION}" alt=""><div>${html}</div>`;
  };
  const weg = () => {
    S = null;
    kasten.hidden = true;
  };
  const einladung = () =>
    sagKurt(
      '<b>Kurt ist da.</b> Wie viele Fehler darf er einbauen? <button type="button" data-n="1">einen</button> <button type="button" data-n="2">zwei</button> <button type="button" data-n="3">drei</button> <button type="button" data-k="weg">Lieber nicht</button>',
    );
  const stand = () => {
    const F = NETZ.fehlt(L.n, S.soll);
    if (!F.length) {
      const was = S.saetze;
      weg();
      return sagKurt(
        `<b>Alles läuft wieder, gut gemacht!</b> ${was.join(" ")} <button type="button" data-k="einladen">Noch einmal</button> <button type="button" data-k="weg">Schließen</button>`,
        "gut",
      );
    }
    sagKurt(
      `<b>${S.saetze.length == 1 ? "Ein Fehler ist" : `${S.saetze.length == 2 ? "Zwei" : "Drei"} Fehler sind`} im Netz.</b> ${F.length} von ${S.soll.length} Verbindungen klappen nicht. ${S.tipp || ""} <button type="button" data-k="tipp">Tipp</button> <button type="button" data-k="aufloesen">Auflösen</button>`,
      "schlecht",
    );
  };
  kasten.onclick = e => {
    const b = e.target.closest("button");
    if (!b) return;
    if (b.dataset.n) {
      const e = NETZ.stoere(L.n, +b.dataset.n);
      if (!e)
        return sagKurt(
          'In diesem Netz klappt noch zu wenig. Lade ein Beispiel oder bau dein Netz erst fertig. <button type="button" data-k="weg">Schließen</button>',
        );
      const vorher = L.n.json();
      lade(e.j);
      L.rueck.length = 0; // sonst wäre „Rückgängig“ die Lösung
      el.querySelector('[data-a="zurueck"]').disabled = true;
      S = { ...e, vorher };
      letztes = JSON.stringify(L.n.json());
      return stand();
    }
    const k = b.dataset.k;
    if (k == "einladen") return einladung();
    if (k == "weg") return weg();
    if (k == "tipp") {
      const F = NETZ.fehlt(L.n, S.soll);
      S.tipp = F.length ? NETZ.sagFehlt(L.n, F[Math.floor(Math.random() * F.length)]) : "";
      return stand();
    }
    if (k == "aufloesen") {
      const { saetze, vorher } = S;
      weg();
      lade(vorher);
      sagKurt(
        `${saetze.join(" ")} Jetzt ist alles wieder wie vorher. <button type="button" data-k="einladen">Noch einmal</button> <button type="button" data-k="weg">Schließen</button>`,
      );
    }
  };
  // Hat jemand etwas repariert?
  setInterval(() => {
    if (!S || !L) return;
    const j = JSON.stringify(L.n.json());
    if (j == letztes) return;
    letztes = j;
    S.tipp = "";
    stand();
  }, 500);

  /* ---------- Datei ---------- */
  const datei = Object.assign(document.createElement("input"), {
    type: "file",
    accept: ".json,application/json",
    hidden: true,
  });
  document.body.append(datei);
  const oeffne = async f => {
    if (!f) return;
    try {
      if (f.size > 3e6) throw new Error("zu groß");
      const j = reinige(JSON.parse(await f.text()));
      weg();
      lade(j, "Das Netz ist geladen.");
    } catch (e) {
      sagWas("Diese Datei kann ich nicht lesen. Es muss ein Netz sein, das hier gespeichert wurde.");
    }
  };
  datei.onchange = () => {
    oeffne(datei.files[0]);
    datei.value = "";
  };
  addEventListener("dragover", e => e.dataTransfer?.types.includes("Files") && e.preventDefault());
  addEventListener("drop", e => {
    if (!e.dataTransfer?.files.length) return;
    e.preventDefault();
    oeffne(e.dataTransfer.files[0]);
  });
  const speichere = () => {
    const a = document.createElement("a");
    a.href = URL.createObjectURL(
      new Blob([JSON.stringify(L.n.json(), null, 1)], { type: "application/json" }),
    );
    a.download = "Mein Netz.json";
    a.click();
    setTimeout(() => URL.revokeObjectURL(a.href), 4000);
  };

  /* ---------- Leiste ---------- */
  const wahl = q("#beispiel");
  wahl.insertAdjacentHTML(
    "beforeend",
    BEISPIELE_251.map(([n], i) => `<option value="${i}">${n}</option>`).join(""),
  );
  const beispiel = i => {
    const [, satz, plan] = BEISPIELE_251[i];
    weg();
    lade(JSON.parse(JSON.stringify(plan)), satz);
  };
  wahl.onchange = () => {
    if (wahl.value) beispiel(+wahl.value);
    wahl.value = "";
  };
  q(".nf-leiste").onclick = e => {
    const f = e.target.closest("button")?.dataset.f;
    if (!f || !L) return;
    if (f == "neu") {
      weg();
      lade({ g: [], k: [] }, "Leere Fläche. Tippe oben auf ein Gerät oder zieh es hierher.");
    }
    if (f == "auf") datei.click();
    if (f == "sichern") speichere();
    if (f == "kurt") einladung();
  };

  /* ---------- Los ---------- */
  const skript = f =>
    new Promise((ja, nein) =>
      document.head.append(
        Object.assign(document.createElement("script"), { src: f + VERSION, onload: ja, onerror: nein }),
      ),
    );
  NETZSTAND.lade()
    .then(() => skript("js/netz/stoerung.js"))
    .then(() => {
      const nr = +(location.hash.match(/^#b=(\d)$/)?.[1] || 0);
      const plan = BEISPIELE_251[nr - 1];
      let start = null;
      if (!plan && gemerkt) {
        try {
          start = reinige(gemerkt.j);
          if ([0.45, 1, 2.6, 12].includes(gemerkt.tempo)) NETZSTAND.tempo = gemerkt.tempo;
        } catch (e) {
          // unbrauchbar, dann eben von vorn
        }
      }
      NETZLABOR(
        el,
        {
          frei: true,
          schichten: true,
          netz: start || JSON.parse(JSON.stringify((plan || BEISPIELE_251[0])[2])),
          merke: merkeBald,
        },
        {},
      );
      L = el.labor;
      sagWas(
        start ? "Willkommen zurück! Hier ist dein Netz vom letzten Mal." : (plan || BEISPIELE_251[0])[1],
      );
    })
    .catch(e => {
      el.innerHTML =
        '<p class="nl-warten">Das Netzlabor konnte nicht geladen werden. Bitte lade die Seite neu.</p>';
      console.error(e);
    });
}
