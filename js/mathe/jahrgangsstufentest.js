/* Die Seiten zu „0: Grundwissen“: Termin und Ablauf, neun Kacheln zum Üben, echte Tests.

   Seite                        Adressen     Inhalte in inhalte/mathe/
   jahrgangsstufentest-6.html   #m6          jahrgangsstufentest-6
   grundwissentest-7.html       #m7          grundwissentest-7
   jahrgangsstufentest.html     #m8          jahrgangsstufentest-8 (Zweig II und III)
   grundwissentest-9-i.html     #m91         grundwissentest-9 (Zweig I)
   grundwissentest-9-ii.html    #m92         grundwissentest-9 (Zweig II und III)

   Termin, Notenschlüssel und Tests stehen dort in tests.js, jede Kachel hat eine eigene Datei. Die Kacheln zeigt
   js/pruefungen/auswahl.js, genau wie bei den Abschlussprüfungen.

   Bei einem echten Test tippt man die Aufgaben an, die nicht gestimmt haben. Zu jeder steht dann da, wie sie geht, wo
   sie im Video vorkommt und welche Kachel dazu passt. Gemerkt wird das nur mit dem Häkchen (auswahl.js).

   Adressen zum Verlinken: #m8-3 = Kachel 3, #m8-3-7 = Aufgabe 7 darin, #m8/2025 = Test von 2025,
   #m8/2025-6 = Erklärung zu Aufgabe 6 */
{
  const $ = s => document.querySelector(s);
  const haupt = $("#inhalt");
  const TAG = 864e5;
  const JAHRE = Object.keys(TESTS).sort().reverse();
  const HEUTE = JAHRE.filter(j => !TESTS[j].alt); // Tests nach dem heutigen Lehrplan
  const aufgaben = j => TESTS[j].seiten.flat();
  const symbol = `<svg viewBox="0 0 48 48" aria-hidden="true"><path d="M20 6h22v22M42 6L20 28M34 28v14H6V14h14"/></svg>`;
  const play = `<svg class="play" viewBox="0 0 24 24" aria-hidden="true"><path d="M6 3l15 9-15 9z"/></svg>`;
  const link = (adresse, text, name) =>
    `<a href="${adresse}" target="_blank" rel="noopener" aria-label="${name}">${text}${symbol}</a>`;
  const mal = (n, eins, viele) => `${n}\u00A0${n == 1 ? eins : viele}`;
  const ZAHL = [
    "Null",
    "Eins",
    "Zwei",
    "Drei",
    "Vier",
    "Fünf",
    "Sechs",
    "Sieben",
    "Acht",
    "Neun",
    "Zehn",
    "Elf",
  ];

  // Ein Test kann mehrere Videos haben: [[Nummer bei YouTube, Kanal], ...]
  const filme = T => (!T.video ? [] : Array.isArray(T.video[0]) ? T.video : [T.video]);

  // {3/4} Bruch, {3|7} Vektor, {AB} Pfeil, {8 1; −2 6} Determinante. Alles andere in Klammern bleibt stehen, zum Beispiel L = {10}
  const schreib = s =>
    s.replace(/\{([^{}]+)\}/g, (alles, x) => {
      if (/^[A-Z]{2}$/.test(x)) return `<span class="vpf">${x}</span>`;
      const teile = x.split(/\s*[/|;]\s*/);
      if (teile.length != 2) return alles;
      if (x.includes("/")) return ANTWORT.bruch(...teile);
      if (x.includes("|")) return `<span class="vek"><i>${teile[0]}</i><i>${teile[1]}</i></span>`;
      return `<span class="det">${teile
        .map(z =>
          z
            .split(" ")
            .map(a => `<i>${a}</i>`)
            .join(""),
        )
        .join("")}</span>`;
    });

  /* ---------- Termin und Ablauf ---------- */
  function termin() {
    const [j, m, t] = JST.termin.split("-").map(Number);
    const wann = Date.UTC(j, m - 1, t || 28);
    const wort = o => new Date(wann).toLocaleDateString("de-DE", { timeZone: "UTC", ...o });
    const d = new Date();
    const n = Math.round((wann - Date.UTC(d.getFullYear(), d.getMonth(), d.getDate())) / TAG);
    const monat = wort({ month: "long" });
    const teil = JST.monatsteil || "Ende";
    const vorbei = `<b class="tage">Schon vorbei</b><span>Der nächste Termin steht noch nicht hier.</span>`;
    const genau = `<b class="tage">${n > 1 ? `Noch ${n} Tage` : n == 1 ? "Morgen ist es so weit" : "Heute ist der Test"}</b><span>${wort({ weekday: "long", day: "numeric", month: "long", year: "numeric" })}</span>`;
    const etwa = `<b class="tage">${teil} ${monat}\u00A0${j}</b><span>Der genaue Tag steht noch nicht fest.${JST.zuletzt ? ` Der letzte Test war am ${JST.zuletzt}.` : ""}</span>`;
    return `<div class="termin"><div class="kalender" aria-hidden="true"><i>${monat}</i><b${t ? "" : ` class="monatsende${teil.length > 4 ? " lang" : ""}"`}>${t || teil}</b><span>${j}</span></div><p>${n < 0 ? vorbei : t ? genau : etwa}</p></div>`;
  }

  // Zeitband von Note 6 bis Note 1, so breit wie die Punkte dafür
  function notenband() {
    const B = JST.noten
      .map(([ab, note], i) => [note, ab, i ? JST.noten[i - 1][0] - 1 : JST.gesamt])
      .reverse();
    return `<div class="zeitband" role="img" aria-label="Notenschlüssel: ${B.map(([n, a, b]) => `Note ${n} für ${a} bis ${b} Punkte`).join(", ")}">${B.map(([n, a, b]) => `<div style="flex:${b - a + 1}"><b>Note ${n}</b><span>${a}–${b}</span></div>`).join("")}</div><p class="j-band">So viele Punkte brauchst du für deine Note (${JST.schluessel}).</p>`;
  }

  /* ---------- Kacheln zum Üben ---------- */
  // Wie viele Punkte gab es für ein Thema, im Durchschnitt der Tests nach dem heutigen Lehrplan?
  const gewicht = k =>
    Math.round(HEUTE.reduce((n, j) => n + aufgaben(j).filter(a => a[1] == k).length, 0) / HEUTE.length);

  const kacheln = () =>
    `<h2 class="zwischen">Üben</h2><p>${ZAHL[JST_UEBEN.length]} Themen kommen im Test immer wieder dran. Auf jeder Kachel steht, wie viele der ${JST.gesamt} Punkte es dafür ungefähr gibt. Drinnen wählst du aus zehn Aufgaben: 1 bis 3 sind leicht, 4 bis 7 mittel, 8 bis 10 schwer.</p><ul class="themen">${JST_UEBEN.map(
      (t, i) => {
        const n = AUSWAHL.fahnen(JST, i, t);
        return `<li><a href="#${JST.id}-${i + 1}"><img class="foto" src="${t.bild}" alt="" loading="lazy"><h3><span>${i + 1}: ${t.titel}</span></h3><small class="modul">etwa ${mal(gewicht(i + 1), "Punkt", "Punkte")}</small>${n ? `<small>${n} von ${t.reihen.length} geschafft</small>` : ""}</a></li>`;
      },
    ).join("")}</ul>`;

  /* ---------- Echte Tests ---------- */
  const falsch = j => AUSWAHL.stand(`${JST.id}-0-${j}`); // Nummern der Aufgaben, die nicht gestimmt haben
  const punkte = j => {
    const A = aufgaben(j).filter(a => a[1] !== 0);
    return [A.length - falsch(j).size, A.length];
  };
  // Hat ein Test mehr oder weniger Punkte als der Notenschlüssel, wird umgerechnet
  const note = (n, von) => {
    const [, z] = JST.noten.find(([ab]) => Math.round((n * JST.gesamt) / von) >= ab);
    return `das wäre ${von == JST.gesamt ? "" : "ungefähr "}eine ${z}`;
  };
  // Ein Thema ist die Nummer einer Kachel oder steht mit Name und Adresse in JST.sonst
  const thema = k => JST.sonst?.[k]?.[0] || JST_UEBEN[k - 1]?.titel;
  const ueben = k => JST.sonst?.[k]?.[1] || `#${JST.id}-${k}`;
  let jahr = ""; // welcher Test zu sehen ist
  let dran = ""; // welche Aufgabe darin erklärt wird

  function film(nr) {
    const T = TESTS[jahr];
    const F = filme(T);
    const A = aufgaben(jahr).filter(a => a[3]);
    VIDEOFENSTER.zeig({
      titel: f => "Aufgabe " + f.name,
      unter: `${JST.titel} ${jahr}`,
      frage: "Welche Aufgabe?",
      kurz: true,
      filme: A.map(a => {
        const [id, von] = F[(a[4] || 1) - 1];
        return { name: a[0], id, ab: a[3], von };
      }),
      wahl: A.findIndex(a => a[0] == nr),
      dazu:
        link(ISB_JST + T.angabe, "Aufgaben", `Test ${jahr}: Aufgaben`) +
        link(ISB_JST + T.loesung, "Lösungen", `Test ${jahr}: Lösungen`),
    });
  }

  function erklaert() {
    const feld = $("#erklaert");
    const a = aufgaben(jahr).find(a => a[0] == dran);
    feld.hidden = !a;
    if (!a) return;
    const [nr, k, text, ab] = a;
    document.querySelector(`.j-seite [data-nr="${nr}"]`).closest(".j-seite").after(feld); // gleich unter die Zeile
    feld.innerHTML = k
      ? `<h4>Aufgabe ${nr} <span>${thema(k) || ""}</span></h4><p>${schreib(text)}</p><p class="j-tun">${ab ? `<button type="button" class="j-film" data-film="${nr}">${play}Im Video ab ${ab}</button>` : ""}${thema(k) ? `<a href="${ueben(k)}">Das übe ich</a>` : ""}${falsch(jahr).has(nr) ? '<button type="button" class="j-doch">War doch richtig</button>' : ""}</p>`
      : `<h4>Aufgabe ${nr} <span>${text}</span></h4><p>Das lernt man heute nicht mehr bis zur ${JST.bis}. Klasse. Diese Aufgabe kannst du auslassen.</p>`;
  }

  function bilanz() {
    const F = falsch(jahr);
    const [n, von] = punkte(jahr);
    const mengen = new Map();
    aufgaben(jahr)
      .filter(a => F.has(a[0]))
      .forEach(a => mengen.set(a[1], (mengen.get(a[1]) || 0) + 1));
    const liste = [...mengen]
      .filter(([k]) => thema(k))
      .sort((a, b) => b[1] - a[1])
      .map(
        ([k, z]) =>
          `<a href="${ueben(k)}">${k > 0 ? k + ": " : ""}${thema(k)} <small>${mal(z, "Fehler", "Fehler")}</small></a>`,
      )
      .join("");
    $("#bilanz").innerHTML =
      (F.size
        ? `<p><b>${n} von ${von} Punkten${TESTS[jahr].alt ? "" : `, ${note(n, von)}`}.</b>${liste ? " Das übst du jetzt am besten:" : ""}</p>${liste ? `<p class="j-tun">${liste}</p>` : ""}`
        : "") +
      `<label><input type="checkbox"${AUSWAHL.merkt() ? " checked" : ""}> Auf meinem eigenen Gerät merken</label>`;
    document.querySelectorAll(".j-seite button[data-nr]").forEach(b => {
      b.setAttribute("aria-pressed", F.has(b.dataset.nr));
      b.classList.toggle("dran", b.dataset.nr == dran);
    });
    document.querySelectorAll(".p-jahre a").forEach(a => {
      const j = a.dataset.jahr;
      const stand = falsch(j).size ? `<small>${punkte(j)[0]} P.</small>` : "";
      a.innerHTML = j + stand;
      if (j == jahr) a.setAttribute("aria-current", "true");
      else a.removeAttribute("aria-current");
    });
  }

  function test(j, nr) {
    const T = TESTS[j];
    if (jahr != j) {
      jahr = j;
      dran = "";
      const A = aufgaben(j);
      const grau = A.some(a => a[1] === 0);
      const film = !T.video
        ? " Ein Video gibt es zu diesem Test noch nicht. Hier steht aber zu jeder Aufgabe, wie sie geht."
        : A.every(a => a[3])
          ? ""
          : " Das Video zeigt nicht alle Aufgaben. Hier steht aber zu jeder, wie sie geht.";
      const seite = (S, i) => {
        const name = `Seite\u00A0${i + 1}`;
        const knopf = ([n, k]) =>
          `<button type="button" data-nr="${n}"${k ? "" : ' class="grau"'} aria-label="Aufgabe ${n}">${n}</button>`;
        const erste = T.video && S.find(a => a[3]);
        return `<div class="j-seite">${erste ? `<button type="button" class="j-film" data-film="${erste[0]}" aria-label="Video zu Seite ${i + 1}">${play}${name}</button>` : `<b>${name}</b>`}<p>${S.map(knopf).join("")}</p></div>`;
      };
      $("#jahrgang").innerHTML = `${
        T.alt
          ? `<p>Dieser Test gehört zum alten Lehrplan. ${grau ? `Graue Aufgaben lernt man heute nicht mehr bis zur ${JST.bis}. Klasse. Lass sie einfach aus.` : "Die Aufgaben passen aber auch heute noch."}</p>`
          : ""
      }<ol class="p-weg j-weg">
    <li><b>Rechnen</b><p>${link(ISB_JST + T.angabe, "Aufgaben", `Test ${j}: Aufgaben`)}</p><small>Stell dir eine Uhr auf 45 Minuten.</small></li>
    <li><b>Vergleichen</b><p>${link(ISB_JST + T.loesung, "Lösungen", `Test ${j}: Lösungen`)}</p><small>Hak ab, was stimmt.</small></li>
    <li><b>Erklären lassen</b><p class="j-sag">Tippe jede Aufgabe an, die nicht gestimmt hat.${film}</p><div class="j-seiten">${T.seiten.map(seite).join("")}</div><div class="j-karte" id="erklaert" aria-live="polite" hidden></div><div class="j-bilanz" id="bilanz"></div></li></ol>`;
    }
    if (nr && aufgaben(j).some(a => a[0] == nr)) dran = nr;
    erklaert();
    bilanz();
  }

  function klick(e) {
    const filmknopf = e.target.closest("[data-film]");
    if (filmknopf) return film(filmknopf.dataset.film);
    const b = e.target.closest("[data-nr]");
    if (b) {
      dran = b.dataset.nr;
      if (!b.classList.contains("grau")) falsch(jahr).add(dran);
    } else if (e.target.closest(".j-doch")) {
      falsch(jahr).delete(dran);
      dran = "";
    } else {
      return;
    }
    erklaert();
    bilanz();
  }

  /* ---------- Was ist zu sehen? ---------- */
  let offen = false; // ist die Übersicht schon da?

  function zeige() {
    const [adresse, ort = ""] = decodeURIComponent(location.hash.slice(1)).split("/");
    const [, nr, auf] = adresse.split("-");
    const t = JST_UEBEN[nr - 1];
    const [j, a] = ort.split(/-(.*)/);
    const zeigJahr = TESTS[j] ? j : jahr || JAHRE[0];
    if (offen && !t) {
      test(zeigJahr, a);
      if (TESTS[j]) $("#echte").scrollIntoView();
      return;
    }
    FOLIEN.weg();
    document.body.classList.remove("auswahl");
    document.querySelector(".merkwissen")?.close();
    scrollTo(0, 0);
    offen = !t;
    if (t)
      return t.reihen[auf - 1]
        ? AUSWAHL.aufgabe(JST, JST_UEBEN, nr - 1, auf - 1, ort)
        : AUSWAHL.zeige(JST, JST_UEBEN, nr - 1);
    jahr = "";
    haupt.innerHTML = `<section class="ablauf">${termin()}<div class="plan"><p>${JST.wer}</p><h2>So läuft der Test</h2>${notenband()}<ul>${JST.punkte.map(x => `<li>${x}</li>`).join("")}</ul></div></section>${JST_UEBEN.length ? kacheln() : ""}
  <h2 class="zwischen" id="echte">Echte Tests seit ${JAHRE[JAHRE.length - 1]}</h2><p>Die Aufgaben und Lösungen kommen vom ISB, das die Tests in Bayern erstellt. Nimm zuerst die neueren, die sind aufgebaut wie deiner.</p>
  <nav class="p-jahre" aria-label="Jahr">${[
    ["Aufgebaut wie heute", HEUTE],
    ["Alter Lehrplan", JAHRE.filter(j => TESTS[j].alt)],
  ]
    .map(
      ([wort, J]) =>
        `<div style="--n:${J.length}"><b>${wort}</b><p>${J.map(j => `<a href="#${JST.id}/${j}" data-jahr="${j}">${j}</a>`).join("")}</p></div>`,
    )
    .join("")}</nav><div id="jahrgang"></div>
  <ul class="echte"><li><h3>Mehr vom ISB</h3><p>${JST.mehr.map(([n, u]) => link(u, n, n)).join("")}</p></li></ul>`;
    $(".p-jahre").onclick = e => {
      const x = e.target.closest("a");
      if (x && !e.ctrlKey && !e.metaKey && !e.shiftKey) {
        e.preventDefault();
        history.replaceState(null, "", x.hash);
        test(x.dataset.jahr);
      }
    };
    $("#jahrgang").onclick = klick;
    $("#jahrgang").onchange = e => {
      if (e.target.type == "checkbox") e.target.checked = AUSWAHL.merken(e.target.checked);
    };
    test(zeigJahr, a);
    if (TESTS[j]) $("#echte").scrollIntoView();
  }

  addEventListener("hashchange", zeige);
  zeige();
}
