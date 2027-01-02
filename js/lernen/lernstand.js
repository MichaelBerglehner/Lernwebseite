/* Merkt sich, wie weit jemand ist: welche Aufgaben einer Stunde gelöst sind und welche Seite zuletzt offen war.
   Diese Datei muss vor allen Programmen geladen werden, die sich selbst etwas im Browser merken.

   Zwei Orte sind möglich:
   im Browser   nur für Module, bei denen „Auf meinem eigenen Gerät merken“ angekreuzt ist
   in ByCS      wenn die Seite in einem Lernpaket steckt (erzeuger/lernpakete.py). Das Lernpaket gibt der Seite den
                alten Stand im Namen des Fensters mit. Die Seite schickt jede Änderung an das Lernpaket zurück, und
                das speichert sie im ByCS-Kurs. Alles andere, was sich die Module merken, geht denselben Weg:
                Statt des Speichers im Browser bekommen sie hier einen eigenen (lager). So bleibt auf einem
                Schulcomputer nichts zurück.

   Wer dahintersteckt, erfährt die Webseite nicht. Den Namen kennt nur ByCS.
   In ByCS füllt die Webseite das ganze Fenster. Die Kopfzeile bekommt einen Weg zurück zum Kurs und zeigt, ob
   gespeichert ist.

   geloest             je Kachel ein Set mit den gelösten Aufgaben, zum Beispiel geloest["i14.3"]
   oeffne(key, F)      Kachel öffnen, F sind ihre Seiten. Holt den alten Stand
   liste(key, seiten)  diese Aufgaben sind in dieser Kachel gelöst
   merke(anker)        aufschreiben, dazu die Seite, die gerade offen ist
   bericht             kommt aus lernen.js: () => ({ prozent, text }) für die Übersicht der Lehrkraft */
const LERNSTAND = (() => {
  const KOPF = "lernstand:";
  const ORT = "lernstand"; // unter diesem Namen merkt sich der Browser angefangene Stunden
  // Namen, unter denen sich die Module etwas merken, und ein leerer Anfang. Damit merken sie sich in ByCS immer
  // alles, auch ohne Häkchen. Projektmappe (2.8.5) und Produktakte (2.4.6) fehlen hier: Mit Fotos
  // sind sie zu groß für ByCS.
  const LEER = {
    tippberg: "{}",
    ardubot12: "{}",
    studio13: "{}",
    vogelpost14: "{}",
    pixakothek15: "{}",
    bienen16: "{}",
    linie17: "[]",
    kabelsalat18: "{}",
    dschungel19: "{}",
    pola211: "{}",
    wiebke221: "{}",
    hulda222: "{}",
    abe231: "{}",
    daten231: "{}",
    annette251: "{}",
    netz251: "{}",
    murmelbahn241: "{}",
    filomena242: "{}",
    edi246: "{}",
    pythia261: "{}",
    python261: "{}",
    kilian273: "{}",
    ki273: "{}",
    kuhnst281: "{}",
    tafel281: "{}",
    palast282: "{}",
    trick282: "{}",
    paula283: "{}",
    film283: "{}",
    justina284: "{}",
    bau285: "{}",
  };
  // Eigene Programme brauchen viel Platz. Wo nur 4096 Zeichen erlaubt sind, bleiben sie weg, bis auf das Projekt aus 2.6.1
  const KNAPP = {
    ardubot12: d => ({ ...d, prog: {} }),
    python261: d => ({
      ...d,
      prog: Object.fromEntries(
        Object.entries(d.prog || {}).filter(([k]) =>
          ["mappe", "projekt", "projektwahl", "plan:projekt"].includes(k),
        ),
      ),
    }),
    netz251: d => ({ ...d, netz: {} }),
    daten231: d => ({ ...d, arbeit: {} }),
    tafel281: d => ({ ...d, ideen: {}, plan: [], stimmen: [] }),
  };

  /* ---------- Klein packen (LZW), damit viel in den Speicher der Lernplattform passt ---------- */
  const VIELE = 65535; // so viele Wörter merkt sich das Packen höchstens
  function packe(text) {
    const D = new Map();
    let aus = "";
    let rest = 0;
    let voll = 0;
    let breite = 9;
    let n = 256;
    let w = -1;
    const raus = c => {
      rest |= c << voll;
      for (voll += breite; voll > 7; voll -= 8) {
        aus += String.fromCharCode(rest & 255);
        rest >>>= 8;
      }
    };
    for (const b of new TextEncoder().encode(text)) {
      const k = w * 256 + b;
      if (w < 0) {
        w = b;
      } else if (D.has(k)) {
        w = D.get(k);
      } else {
        raus(w);
        if (n < VIELE) {
          D.set(k, n++);
          if (n > 1 << breite) breite++;
        }
        w = b;
      }
    }
    if (w >= 0) raus(w);
    if (voll) aus += String.fromCharCode(rest & 255);
    return "L1." + btoa(aus).replace(/\+/g, "-").replace(/\//g, "_").replace(/=/g, "");
  }

  function entpacke(t) {
    if (!t?.startsWith("L1.")) return "";
    const ein = atob(t.slice(3).replace(/-/g, "+").replace(/_/g, "/"));
    const vorn = []; // Wort Nummer n ist das Wort vorn[n] mit dem Buchstaben ende[n] dahinter
    const ende = [];
    const aus = [];
    let i = 0;
    let rest = 0;
    let voll = 0;
    let breite = 9;
    let n = 256;
    const rein = () => {
      while (voll < breite) {
        if (i >= ein.length) return -1;
        rest |= ein.charCodeAt(i++) << voll;
        voll += 8;
      }
      const c = rest & ((1 << breite) - 1);
      rest >>>= breite;
      voll -= breite;
      return c;
    };
    const wort = c => {
      const W = [];
      for (; c > 255; c = vorn[c]) W.push(ende[c]);
      W.push(c);
      return W.reverse();
    };
    let alt = rein();
    if (alt < 0) return "";
    aus.push(alt);
    for (;;) {
      if (n < VIELE && n + 1 > 1 << breite) breite++;
      const c = rein();
      if (c < 0) break;
      if (n < VIELE) {
        vorn[n] = alt;
        ende[n] = wort(c < n ? c : alt)[0];
        n++;
      }
      for (const b of wort(c)) aus.push(b);
      alt = c;
    }
    return new TextDecoder().decode(new Uint8Array(aus));
  }

  /* ---------- Steckt die Seite in einem Lernpaket? ---------- */
  let paket = null; // { von: Adresse der Lernplattform, was: "i14" oder "8-ii", stand }
  let lager = {};
  const ueber = window.opener || (window.parent != window ? window.parent : null);
  if (ueber && window.name.startsWith(KOPF)) {
    try {
      paket = JSON.parse(window.name.slice(KOPF.length));
    } catch (e) {
      paket = null;
    }
  }
  if (paket) {
    try {
      const d = JSON.parse(entpacke(paket.stand) || "{}");
      Object.entries(d).forEach(([k, v]) => {
        if ((k in LEER || k == ORT) && typeof v == "string") lager[k] = v;
      });
    } catch (e) {
      lager = {};
    }
    const ersatz = {
      getItem: k => lager[k] ?? LEER[k] ?? null,
      setItem(k, v) {
        if (!(k in LEER) && k != ORT) throw new Error("Das ist zu groß für ByCS.");
        // Eigene Bilder für den Museumssaal sind zu groß. Dass sie dort hängen, bleibt gespeichert.
        lager[k] = k == "pixakothek15" ? JSON.stringify({ ...JSON.parse(v), bilder: {} }) : String(v);
        melde();
      },
      removeItem(k) {
        delete lager[k];
        melde();
      },
    };
    try {
      Object.defineProperty(window, "localStorage", { configurable: true, value: ersatz });
    } catch (e) {
      // Falls ein Browser das nicht zulässt, werden die drei Befehle einzeln umgelenkt
      Object.assign(Storage.prototype, ersatz);
    }
    document.documentElement.classList.add("bycs");
    // Andere Seiten öffnen sich in einem neuen Tab, damit das Modul im Kurs stehen bleibt
    document.addEventListener(
      "click",
      e => {
        const a = e.target.closest?.("a[href]");
        if (a && !a.target && !a.download && a.pathname != location.pathname) a.target = "_blank";
      },
      true,
    );
    addEventListener("pagehide", schick);
    addEventListener("load", () => sende({ da: true, selbst: !!paket.art }));
    kopfzeile();
  }

  function sende(d) {
    ueber.postMessage({ lernstand: 1, was: paket.was, ...d }, paket.von == "null" ? "*" : paket.von);
  }

  /* Kopfzeile in ByCS: „Zum Kurs“ und die Meldung, ob gespeichert ist. Den Namen des Moduls setzt lernen.js ein.
     Die allerersten Lernpakete (31.12.2026) kennen art noch nicht. Sie zeigen die Meldung selbst an. */
  function kopfzeile() {
    const [zurueck, logo] = document.querySelectorAll("header .oben a");
    logo.removeAttribute("href"); // Die Titelseite gehört nicht zum Kurs
    logo.removeAttribute("aria-label");
    const zeile = document.querySelector("header p");
    zeile.textContent = "";
    if (!paket.art) {
      zurueck.hidden = true;
      return;
    }
    zurueck.textContent = "← Zum Kurs";
    zurueck.onclick = e => {
      e.preventDefault();
      schick();
      sende({ kurs: true });
    };
    const unten = document.createElement("span"); // In einer Stunde steht die Meldung ganz unten
    document.querySelector("footer").prepend(unten);
    const alarm = document.createElement("p");
    alarm.className = "bycs-alarm";
    alarm.setAttribute("role", "alert");
    document.body.append(alarm);
    const TEXT = {
      an: "Dein Stand wird in ByCS gespeichert.",
      gut: "✓ Dein Stand ist in ByCS gespeichert, ZEIT Uhr.",
      nein: "Dein Stand ist noch nicht gespeichert.",
      vorschau: "Vorschau: Hier wird nichts gespeichert.",
      ohne: "Ohne ByCS wird dein Stand hier nicht gespeichert.",
    };
    const zeig = (lage, zeit) => {
      if (!(lage in TEXT)) return;
      [zeile, unten].forEach(e => {
        e.className = "bycs-stand " + lage;
        e.textContent = TEXT[lage].replace("ZEIT", String(zeit));
      });
      alarm.textContent =
        lage == "nein"
          ? "Das Speichern hat nicht geklappt. Prüfe die Internetverbindung, gleich kommt ein neuer Versuch."
          : "";
    };
    zeig(paket.art);
    addEventListener("message", e => {
      if (e.source == ueber && (paket.von == "null" || e.origin == paket.von) && e.data?.lernstand == 1)
        zeig(e.data.lage, e.data.zeit);
    });
  }

  let uhr = 0;
  function melde() {
    clearTimeout(uhr);
    uhr = setTimeout(schick, 300);
  }

  function schick() {
    if (!L.bericht) return;
    clearTimeout(uhr);
    const voll = packe(JSON.stringify(lager));
    // Manche Lernplattformen speichern nur 4096 Zeichen
    let knapp = "";
    if (voll.length > 4000) {
      const K = { ...lager };
      Object.entries(KNAPP).forEach(([k, f]) => K[k] && (K[k] = JSON.stringify(f(JSON.parse(K[k])))));
      knapp = packe(JSON.stringify(K));
    }
    // Auch nach dem Neuladen soll alles da sein
    paket.stand = voll;
    window.name = KOPF + JSON.stringify(paket);
    sende({ voll, knapp, ...L.bericht() });
  }

  /* ---------- Angefangene Stunden ---------- */
  // { "i14.3": [Zahl der Seiten, gelöste Aufgaben, weiteste Seite, letzte Seite] }. Stimmt die Zahl der Seiten nicht
  // mehr, wurde die Stunde inzwischen geändert. Dann zählt der alte Eintrag nicht.
  let alt = {};
  try {
    Object.entries(JSON.parse(localStorage.getItem(ORT) || "{}")).forEach(([k, v]) => {
      if (Array.isArray(v) && v.length == 4 && typeof v[1] == "string") alt[k] = v;
    });
  } catch (e) {
    alt = {};
  }
  const geloest = {};
  let hier = null; // die offene Kachel: { S: ihr Set, F: ihre Seiten }

  function oeffne(key, F) {
    let S = geloest[key];
    if (!S) {
      S = geloest[key] = new Set();
      Object.assign(S, { war: new Set(), seiten: F.length, weit: 0, seite: "" });
      const [seiten, fertig, weit, seite] = alt[key] || [];
      if (seiten == F.length) {
        const da = fertig.split(",");
        F.forEach((f, i) => {
          if (f.pruefbar) {
            if (da.includes(String(f.key))) S.add(f.key);
          } else if (i <= weit) {
            S.war.add(f.anker);
          }
        });
        S.weit = weit;
        S.seite = String(seite);
      }
    }
    hier = { S, F };
    return S;
  }

  const liste = (key, seiten) => {
    if (geloest[key]) return [...geloest[key]].map(String);
    const a = alt[key];
    return a && a[0] == seiten && a[1] ? a[1].split(",") : [];
  };

  function merke(anker) {
    if (!hier) return;
    const i = hier.F.findIndex(f => f.anker == anker);
    if (i > 0) {
      hier.S.seite = anker;
      hier.S.weit = Math.max(hier.S.weit, i);
    }
    schreib();
  }

  function schreib() {
    Object.entries(geloest).forEach(([k, S]) => {
      if (S.weit) alt[k] = [S.seiten, [...S].join(","), S.weit, S.seite];
    });
    const an = m => paket || THEMEN[m]?.extras?.merkt?.();
    const E = Object.entries(alt).filter(([k]) => an(k.split(".")[0]));
    try {
      if (E.length) {
        localStorage.setItem(ORT, JSON.stringify(Object.fromEntries(E)));
      } else if (!paket) {
        localStorage.removeItem(ORT);
      }
    } catch (e) {
      // Dieser Browser erlaubt das Merken nicht. Bis die Seite geschlossen wird, geht es trotzdem.
    }
  }
  // Das Häkchen „merken“ gilt sofort, auch wenn es weggenommen wird
  document.addEventListener("change", e => {
    if (e.target.closest?.(".li-merk,.tk-merk")) setTimeout(schreib);
  });
  addEventListener("tippstand", () => setTimeout(schreib));

  const L = { geloest, oeffne, liste, merke, paket, packe, entpacke, bericht: null };
  return L;
})();
