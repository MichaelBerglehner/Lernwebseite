/* Das gemeinsame Gerüst für die Geschichten in den Modulen 1.4 (Vogelpost), 1.6 (Bienen-AG), 1.9 (Dschungel),
   2.1.1 (Pola bleibt cool), 2.2.1 (Wiebke ist unschuldig), 2.2.2 (Hulda passt auf), 2.3.1 (Kein Hahn kräht), 2.4.1 (Murmelbahn),
   2.4.2 (Filomena spinnt), 2.4.6 (Edi erfindet), 2.5.1 (Meer Netz!), 2.6.1 (Pythia versteht dich), 2.7.3 (Sitz, Platz, KI!),
   2.8.1 (Das ist Kuhnst!), 2.8.2 (Filmpalast), 2.8.3 (Sei kein Frosch!), 2.8.4 (Justina will zum Mond) und 2.8.5 (Vier im Bau).
   Hier stehen Fortschritt, Code zum Weitermachen, Merken im Browser, letzte Seite einer Kachel und Urkunde.
   Was man sieht, steht in vogelpost.js, bienen.js, dschungel.js, pola.js, wiebke.js, hulda.js, abe.js, murmelbahn.js,
   filomena.js, edi.js, annette.js, pythia.js, kilian.js, kuhnst.js, palast.js, paula.js, justina.js und bau.js.
   Aussehen: css/geschichten.css

   Eine Kachel gilt als geschafft, wenn man 70 Prozent ihrer Aufgaben gelöst hat. Aufgaben „Für Schnelle“ zählen
   nicht mit, und Aufgaben auf dem Arbeitsblatt kann die Webseite nicht prüfen.
   Der Code hat sieben Zeichen. Er enthält nur, welche Kacheln geschafft sind, in Modul 2.1.1 dazu das beste Tempo beim
   Tippen. Gespeichert wird nur, wenn man das Häkchen setzt.

   GESCHICHTE({
     thema        Kürzel des Moduls, zum Beispiel "i14"
     ort          Name, unter dem sich der Browser den Stand merkt
     klasse       CSS-Klasse der Geschichte
     mal, dazu    zwei große Zahlen, damit jedes Modul andere Codes hat. mal darf nicht durch 29 teilbar sein.
     zahl         so viele Werte darf eine Zahl haben, die auch im Code steckt: G.S.zahl von 0 bis zahl - 1. Die größere
                  bleibt. Nach einer Änderung G.merke() aufrufen (muss nicht sein)
     schild       Text auf einer geschafften Kachel
     oben(p, G)   HTML der Übersicht. p ist die Klasse in der Adresse, zum Beispiel "8-i"
     an(el, G)    danach: Knöpfe in der Übersicht zum Laufen bringen (muss nicht sein)
     ziel(n)      wofür die Aufgaben fehlen, zum Beispiel "Damit Toni auf der Leitung landet"
     lohn(n, G)   HTML der letzten Seite, wenn die Kachel geschafft ist: [Bild, Text]
     zurueck(z)   Begrüßung nach dem Laden eines Codes, z ist die Zahl der geschafften Kacheln
     urkunde      { ab, knopf, haus, titel, satz(z, N), liste, bild }. ab: so viele Kacheln braucht man
   }) */
const GESCHICHTE = (() => {
  const GENUG = 0.7;
  // Ohne Selbstlaute, damit im Code keine Wörter entstehen
  const ZEICHEN = "BCDFGHJKLMNPQRSTVWXYZ23456789";
  const B = BigInt(ZEICHEN.length);
  const LANG = 7;
  const ALLE = B ** BigInt(LANG);
  const PROBE = 127n;
  const rest = x => ((x % ALLE) + ALLE) % ALLE;
  const umkehr = m => {
    let [a, b, x, y] = [m, ALLE, 1n, 0n];
    while (b) [a, b, x, y] = [b, a % b, y, x - (a / b) * y];
    return rest(x);
  };

  return o => {
    const T = THEMEN[o.thema];
    const N = T.kapitel.length;
    const S = { fertig: Array(N).fill(false) };
    const Z = BigInt(o.zahl || 1);
    if (o.zahl) S.zahl = 0;
    const groesser = x => {
      if (o.zahl) S.zahl = Math.max(S.zahl, Math.min(o.zahl - 1, Math.round(+x) || 0));
    };
    let merkt = false;
    const zaehl = () => S.fertig.filter(Boolean).length;

    /* ---------- Merken im Browser ---------- */
    const schreib = () => {
      try {
        localStorage.setItem(o.ort, JSON.stringify(S));
        return true;
      } catch (e) {
        return false;
      }
    };
    try {
      const d = JSON.parse(localStorage.getItem(o.ort) || "null");
      if (d) {
        S.fertig = S.fertig.map((_, i) => !!d.fertig?.[i]);
        groesser(d.zahl);
        merkt = true;
      }
    } catch (e) {
      merkt = false;
    }
    const merken = ja => {
      if (ja) return (merkt = schreib());
      merkt = false;
      try {
        localStorage.removeItem(o.ort);
      } catch (e) {
        // dann war auch nichts gespeichert
      }
      return false;
    };

    /* ---------- Code zum Weitermachen ---------- */
    const pruefziffer = x => (x * 41n + 23n) % PROBE;
    function code() {
      let x = S.fertig.reduce((a, f) => a * 2n + BigInt(f), 0n) * Z + BigInt(S.zahl || 0);
      x = rest((x * PROBE + pruefziffer(x)) * o.mal + o.dazu);
      let t = "";
      for (let i = 0; i < LANG; i++) {
        t = ZEICHEN[Number(x % B)] + t;
        x /= B;
      }
      return t.slice(0, 3) + "-" + t.slice(3);
    }
    // Ergebnis: true, wenn der Code stimmt. Was heute schon geschafft wurde, bleibt erhalten.
    function lies(t) {
      const z = t.toUpperCase().replace(/[^A-Z0-9]/g, "");
      if (z.length != LANG || [...z].some(c => !ZEICHEN.includes(c))) return false;
      let x = [...z].reduce((n, c) => n * B + BigInt(ZEICHEN.indexOf(c)), 0n);
      x = rest(rest(x - o.dazu) * umkehr(o.mal));
      const p = x % PROBE;
      x /= PROBE;
      if (pruefziffer(x) != p || x >= 2n ** BigInt(N) * Z) return false;
      groesser(Number(x % Z));
      x /= Z;
      for (let i = N - 1; i >= 0; i--) {
        S.fertig[i] = S.fertig[i] || x % 2n == 1n;
        x /= 2n;
      }
      if (merkt) schreib();
      return true;
    }

    /* ---------- Bausteine für die Übersicht ---------- */
    const urkundenknopf = () =>
      zaehl() >= o.urkunde.ab
        ? `<button type="button" class="laden ge-druck">${o.urkunde.knopf}</button>`
        : "";
    const eingabe = () => {
      const da = zaehl() > 0;
      return `<form class="ge-code"><label for="ge-ein">${da ? `Dein Code: <b>${code()}</b>` : "Schon angefangen? Gib deinen Code ein:"}</label><div><input id="ge-ein" type="text" maxlength="9" autocomplete="off" autocapitalize="characters" spellcheck="false" placeholder="ABC-DEFG"${da ? ' aria-label="Anderen Code eingeben"' : ""}><button>Laden</button></div></form><label class="li-merk ge-merk"><input type="checkbox"${merkt ? " checked" : ""}> Auf meinem eigenen Gerät merken</label><p class="ge-meldung" role="status"></p>`;
    };

    /* ---------- Urkunde zum Drucken. Der Name wird nicht gespeichert. ---------- */
    function drucken() {
      let d = document.querySelector(".ge-dialog");
      if (!d) {
        d = document.createElement("dialog");
        document.body.append(d);
        d.addEventListener("click", e => e.target == d && d.close());
      }
      const u = o.urkunde;
      d.className = "li-dialog ge-dialog " + o.klasse;
      d.setAttribute("aria-label", u.titel);
      const heute = new Date().toLocaleDateString("de-DE", {
        day: "numeric",
        month: "long",
        year: "numeric",
      });
      d.innerHTML = `<div class="ge-urkunde"><p>${u.haus}</p><h2>${u.titel}</h2><p class="ge-name"><input type="text" placeholder="Dein Name" aria-label="Dein Name" maxlength="40" autocomplete="off"></p><p>${u.satz(zaehl(), N)}</p><ul>${u.liste.map(t => `<li>${t}</li>`).join("")}</ul><img class="ge-bildchen" src="${u.bild}" alt=""><p class="ge-datum"><span>München, ${heute}</span><span>Unterschrift der Lehrkraft</span></p></div><p class="ziele"><button type="button" class="laden druck">Drucken</button><button type="button" class="laden hell zu">Schließen</button></p>`;
      d.querySelector(".druck").onclick = () => print();
      d.querySelector(".zu").onclick = () => d.close();
      d.showModal();
    }

    /* ---------- Übersicht, Kachel, letzte Seite ---------- */
    const merke = () => merkt && schreib();
    const G = { N, S, zaehl, code, lies, merke, eingabe, urkundenknopf, drucken };
    const oben = p => `<section class="ge ${o.klasse}">${o.oben(p, G)}</section>`;
    const kachel = n => (S.fertig[n - 1] ? o.schild : "");
    // stand: { geloest, von } zählt die Aufgaben der Stunde ohne „Für Schnelle“
    function schluss(n, stand) {
      const soll = Math.ceil(stand.von * GENUG);
      if (stand.geloest >= soll) S.fertig[n - 1] = true;
      if (merkt) schreib();
      if (!S.fertig[n - 1]) {
        const f = soll - stand.geloest;
        return `<div class="ge-ende ${o.klasse}"><p>${o.ziel(n)}, ${f == 1 ? "fehlt noch <b>eine Aufgabe</b>" : `fehlen noch <b>${f} Aufgaben</b>`}.</p></div>`;
      }
      const [bild, text] = o.lohn(n, G);
      return `<div class="ge-ende ${o.klasse}"><figure>${bild}</figure><div><p>${text}</p><p>Dein Code: <b class="ge-zeichen">${code()}</b><br>Schreib ihn auf. Damit machst du an jedem Computer weiter.</p><p class="ziele">${urkundenknopf()}</p></div></div>`;
    }
    function an(el, neu) {
      const q = s => el.querySelector(s);
      q(".ge-druck")?.addEventListener("click", drucken);
      q(".ge-merk input")?.addEventListener("change", e => {
        if (e.target.checked && !merken(true)) {
          e.target.checked = false;
          e.target.parentElement.lastChild.textContent =
            " Dieser Browser erlaubt das Merken nicht. Nimm den Code.";
        }
        if (!e.target.checked) merken(false);
      });
      q(".ge-code")?.addEventListener("submit", e => {
        e.preventDefault();
        if (lies(q("#ge-ein").value)) return neu?.(o.zurueck(zaehl()));
        const m = q(".ge-meldung");
        m.className = "ge-meldung nein";
        m.textContent =
          "Dieser Code stimmt nicht. Er hat sieben Zeichen. Vergleiche ihn genau mit deinem Zettel.";
        q("#ge-ein").select();
      });
      o.an?.(el, G);
    }

    T.extras = { oben, kachel, schluss, an, fertig: n => S.fertig[n - 1], merkt: () => merkt };
    return G;
  };
})();
