/* Seite tipptest.html: Test erstellen, Test schreiben, Abgaben auswerten.

   Der ganze Test steckt im Link hinter dem # oder in der Testdatei. Es wird nichts auf einen Server geladen:
   Schülerinnen und Schüler speichern ihre Abgabe als Datei, die Lehrkraft öffnet die Dateien hier wieder.

   Ein Test:    {n: Titel, t: Text, m: Minuten, k: Verbessern erlaubt, w: von vorn beginnen, e: Minuten zum
                Einschreiben, et: Text dafür, p: Vorlage auf Papier, z: Ergebnis zeigen, b: in Word schreiben,
                s: geforderte Anschläge (0 = ganzer Text), a: Notenschlüssel aus bewerten.js, id: Kennung}
   Eine Abgabe: {art: "tipptest-abgabe", name, klasse, text, sekunden, weg, zeit, test, p: Prüfsumme}
   Mit b schreiben alle in Word. Die Datei dafür und das Lesen der Abschriften stehen in word.js. */
{
  const haupt = document.querySelector("#inhalt");
  const { esc, uhr } = TIPPTEST;
  const EIN =
    "Frieda und Karl sitzen am Bergsee. Die Sonne scheint, das Wasser glitzert. Karl isst ein Käsebrot, Frieda knackt eine Nuss. Dann gehen sie weiter zum Gipfel.";
  const LEER = { n: "Tipptest", t: "", m: 10, k: 1, w: 0, e: 2, et: EIN, p: 0, z: 0, b: 0, s: 0, a: "kurz" };
  const q = (s, el = haupt) => el.querySelector(s);
  const qq = (s, el = haupt) => [...el.querySelectorAll(s)];

  /* ---------- Hilfen: Link, Dateien, Prüfsumme ---------- */
  const b64 = u8 => {
    let t = "";
    u8.forEach(b => (t += String.fromCharCode(b)));
    return btoa(t).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
  };
  const ab64 = t => Uint8Array.from(atob(t.replace(/-/g, "+").replace(/_/g, "/")), c => c.charCodeAt(0));
  const strom = async (u8, s) =>
    new Uint8Array(await new Response(new Blob([u8]).stream().pipeThrough(s)).arrayBuffer());

  async function packe(o) {
    const u8 = new TextEncoder().encode(JSON.stringify(o));
    if (window.CompressionStream) return "z" + b64(await strom(u8, new CompressionStream("deflate-raw")));
    return "r" + b64(u8);
  }
  async function entpacke(t) {
    let u8 = ab64(t.slice(1));
    if (t[0] == "z") u8 = await strom(u8, new DecompressionStream("deflate-raw"));
    return JSON.parse(new TextDecoder().decode(u8));
  }

  const summe = t => {
    let h = 5381;
    for (const c of t) h = (h * 33 + c.codePointAt(0)) % 2147483647;
    return h.toString(36);
  };
  const siegel = a => summe([a.name, a.klasse, a.text, a.sekunden, a.zeit, "tippberg"].join("|"));
  const kennung = T => summe([T.n, BEWERTEN.tippbar(T.t), T.m, T.w].join("|"));

  function speichere(inhalt, name, typ = "application/json") {
    const a = document.createElement("a");
    a.href = URL.createObjectURL(inhalt instanceof Blob ? inhalt : new Blob([inhalt], { type: typ }));
    a.download = name;
    a.click();
    setTimeout(() => URL.revokeObjectURL(a.href), 4000);
  }
  const dateiname = t =>
    t
      .replace(/[^\wäöüßÄÖÜ .-]+/g, " ")
      .replace(/\s+/g, " ")
      .trim() || "Tipptest";

  // Drucken: nur dieser Inhalt kommt aufs Papier
  function drucke(html) {
    const d = document.createElement("div");
    d.className = "lk-druck";
    d.innerHTML = html;
    document.body.append(d);
    document.documentElement.classList.add("druckt");
    addEventListener(
      "afterprint",
      () => {
        document.documentElement.classList.remove("druckt");
        d.remove();
      },
      { once: true },
    );
    setTimeout(print, 60);
  }

  /* ---------- Test schreiben ---------- */
  function schreibe(T) {
    document.body.classList.add("im-test");
    const wer = { name: "", klasse: "" };
    const R = [
      T.m
        ? `Du hast <b>${T.m} Minuten</b>. Die Zeit läuft ab deinem ersten Anschlag.`
        : "Du hast keine feste Zeit. Arbeite ruhig und genau.",
      T.p ? "Die Vorlage liegt auf <b>Papier</b> vor dir." : "Links steht die Vorlage, rechts tippst du.",
      "Enter drückst du nur, wenn in der Vorlage ein neuer Absatz beginnt.",
      T.k
        ? "Fehler darfst du mit der Rücktaste <b>verbessern</b>."
        : "Verbessern ist <b>nicht erlaubt</b>. Tippe nach einem Fehler einfach weiter.",
      T.w
        ? "Bist du früher fertig, drücke Enter und beginne den Text <b>noch einmal von vorn</b>."
        : "Bist du früher fertig, lies deinen Text noch einmal durch.",
      "Bleib bis zum Ende auf dieser Seite.",
    ];
    haupt.innerHTML = `<section class="lk-karte lk-schmal"><h2>${esc(T.n)}</h2><ul>${R.map(r => `<li>${r}</li>`).join("")}</ul><form class="lk-wer"><label>Vorname und Nachname<input type="text" name="name" autocomplete="off" required maxlength="60"></label><label>Klasse<input type="text" name="klasse" autocomplete="off" maxlength="12"></label><button class="laden">${T.e ? "Weiter zum Einschreiben" : "Weiter zum Test"}</button></form></section>`;
    q("input").focus();
    q("form").onsubmit = e => {
      e.preventDefault();
      wer.name = q("[name=name]").value.trim();
      wer.klasse = q("[name=klasse]").value.trim();
      if (!wer.name) return;
      if (T.e) {
        einschreiben();
      } else {
        test();
      }
    };
    addEventListener("beforeunload", warnung);

    const kopf = (t, zusatz = "") =>
      `<section class="lk-test"><header><h2>${t}</h2><p>${esc(wer.name)}${wer.klasse ? ", " + esc(wer.klasse) : ""}</p>${zusatz}</header><div class="lk-ort"></div></section>`;

    function einschreiben() {
      haupt.innerHTML = kopf(
        "Einschreiben",
        '<button type="button" class="hell lk-weiter">Weiter zum Test</button>',
      );
      q(".lk-weiter").onclick = test;
      TIPPTEST.schreiben(q(".lk-ort"), { text: T.et || EIN, minuten: T.e }, () => {
        q(".lk-ort").innerHTML =
          '<div class="lk-mitte"><p class="gross-text">Deine Finger sind warm. Warte, bis alle so weit sind.</p></div>';
      }).los();
    }

    function test() {
      haupt.innerHTML = kopf(esc(T.n));
      q(".lk-ort").innerHTML =
        '<div class="lk-mitte"><p class="gross-text">Leg die Finger auf die Grundstellung. Atme einmal tief durch.</p><p><button type="button" class="laden lk-los">Test starten</button></p></div>';
      q(".lk-los").onclick = () => {
        TIPPTEST.schreiben(
          q(".lk-ort"),
          { text: T.p ? "" : T.t, minuten: T.m, korrektur: !!T.k },
          abgabe,
        ).los();
      };
      q(".lk-los").focus();
    }

    function abgabe(E) {
      const a = {
        art: "tipptest-abgabe",
        ...wer,
        text: E.text,
        sekunden: E.sekunden,
        weg: E.weg,
        zeit: new Date().toISOString(),
        test: T.p ? { ...T, t: "" } : T,
      };
      a.p = siegel(a);
      const name = `${dateiname(T.n)} ${dateiname(wer.name)}.json`;
      const S = T.z && T.t ? BEWERTEN.pruefe(T.t, E.text, { vorn: !!T.w }) : null;
      haupt.innerHTML = `<section class="lk-karte lk-schmal"><h2>Geschafft, ${esc(wer.name.split(" ")[0])}!</h2><ol><li>Klicke auf <b>Abgabe speichern</b>. Die Datei liegt danach bei deinen Downloads.</li><li>Gib die Datei so ab, wie es deine Lehrkraft gesagt hat, zum Beispiel in ByCS.</li><li>Schließ diese Seite erst, wenn die Abgabe geklappt hat.</li></ol><p class="lk-knoepfe"><button type="button" class="laden lk-sichern">Abgabe speichern</button><button type="button" class="hell lk-papier">Abschrift drucken</button></p><p class="lk-ok" role="status"></p>${S ? `<div class="lk-ergebnis"><p><b>${S.anzahl}</b> Fehler, <b>${S.anschlaege}</b> Anschläge. Deine Lehrkraft schaut sich alles noch einmal an.</p><div class="tt-text">${TIPPTEST.markiert(S)}</div></div>` : ""}</section>`;
      q(".lk-sichern").onclick = () => {
        speichere(JSON.stringify(a), name);
        q(".lk-ok").textContent = `Gespeichert als „${name}“.`;
        removeEventListener("beforeunload", warnung);
      };
      q(".lk-papier").onclick = () =>
        drucke(
          `<h1>${esc(T.n)}</h1><p>${esc(wer.name)}${wer.klasse ? ", " + esc(wer.klasse) : ""}, ${new Date().toLocaleDateString("de-DE")}, ${E.anschlaege} Anschläge in ${uhr(E.sekunden)} Minuten</p><div class="tt-text">${esc(E.text).replace(/\n/g, "<br>")}</div>`,
        );
    }
  }
  const warnung = e => e.preventDefault();

  /* ---------- Test erstellen ---------- */
  let T = { ...LEER };

  const reiter = da =>
    `<nav class="lk-reiter"><a href="#neu"${da == "neu" ? ' aria-current="page"' : ""}>Test erstellen</a><a href="#auswerten"${da == "auswerten" ? ' aria-current="page"' : ""}>Abgaben auswerten</a><label class="lk-oeffnen">Testdatei öffnen und schreiben<input type="file" accept=".json,.tipptest"></label></nav>`;

  function erstelle() {
    const an = (n, w) => (T[n] == w ? " selected" : "");
    haupt.innerHTML =
      reiter("neu") +
      `<section class="lk-karte"><form class="lk-form"><label class="breit">Titel<input type="text" name="n" value="${esc(T.n).replace(/"/g, "&quot;")}" maxlength="60"></label><label class="breit">Text zum Abschreiben<textarea name="t" rows="9" placeholder="Text eintippen oder einfügen. Ein Zeilenumbruch bedeutet: Hier müssen die Schülerinnen und Schüler Enter drücken.">${esc(T.t)}</textarea></label><p class="breit lk-info" role="status"></p>
  <label>Geschrieben wird<select name="b"><option value="0"${an("b", 0)}>auf dieser Webseite</option><option value="1"${an("b", 1)}>in Word</option></select></label>
  <label>Zeit<select name="m">${[0, 3, 5, 7, 10, 12, 15, 20].map(m => `<option value="${m}"${an("m", m)}>${m ? m + " Minuten" : "ohne Zeitlimit"}</option>`).join("")}</select></label>
  <label class="nur-web">Einschreiben davor<select name="e">${[0, 1, 2, 3, 5].map(m => `<option value="${m}"${an("e", m)}>${m ? m + (m == 1 ? " Minute" : " Minuten") : "nein"}</option>`).join("")}</select></label>
  <label class="nur-web">Verbessern mit der Rücktaste<select name="k"><option value="1"${an("k", 1)}>erlaubt</option><option value="0"${an("k", 0)}>nicht erlaubt</option></select></label>
  <label class="nur-web">Vorlage<select name="p"><option value="0"${an("p", 0)}>auf dem Bildschirm</option><option value="1"${an("p", 1)}>auf Papier</option></select></label>
  <label>Wer früher fertig ist<select name="w"><option value="0"${an("w", 0)}>liest noch einmal durch</option><option value="1"${an("w", 1)}>beginnt den Text von vorn</option></select></label>
  <label class="nur-web">Am Ende sehen Schüler<select name="z"><option value="0"${an("z", 0)}>nur „Abgabe speichern“</option><option value="1"${an("z", 1)}>auch ihre Fehler</option></select></label>
  <label>Geforderte Anschläge<input type="number" name="s" min="0" max="9999" value="${T.s || ""}" placeholder="ganzer Text"></label>
  <label class="doppelt">Vorschlag für die Note nach<select name="a">${Object.entries(BEWERTEN.SCHLUESSEL)
    .map(([k, [n]]) => `<option value="${k}"${an("a", k)}>${n}</option>`)
    .join("")}</select></label>
  <details class="breit nur-web"><summary>Text zum Einschreiben ändern</summary><textarea name="et" rows="4" aria-label="Text zum Einschreiben">${esc(T.et)}</textarea></details></form>
  <div class="lk-knoepfe"><button type="button" class="laden nur-web" data-tu="link">Link kopieren</button><button type="button" class="laden nur-word" data-tu="word">Word-Datei speichern</button><button type="button" class="hell" data-tu="datei">Testdatei speichern</button><label class="laden hell lk-datei">Testdatei bearbeiten<input type="file" accept=".json,.tipptest"></label><button type="button" class="hell nur-web" data-tu="probe">Test ausprobieren</button><button type="button" class="hell" data-tu="vorlage">Vorlage drucken</button></div><p class="lk-ok" role="status"></p></section>
  <section class="lk-karte lk-text nur-word"><h3>So läuft es in Word ab</h3><ol><li>Die Vorlage drucken und für alle kopieren. Am Rand stehen die Anschläge bis zu dieser Zeile.</li><li>Die Word-Datei speichern und in eine ByCS-Aufgabe legen.</li><li>Die Testdatei speichern und behalten. Sie wird zum Auswerten gebraucht.</li><li>Alle schreiben sich mit einem anderen Text kurz warm. Danach schreiben sie die Vorlage in der Word-Datei ab, speichern sie und geben sie in der ByCS-Aufgabe ab.</li><li>In der Aufgabe „Alle Abgaben herunterladen“ wählen. Die ZIP-Datei und die Testdatei unter <a href="#auswerten">Abgaben auswerten</a> öffnen.</li></ol><p>In der Word-Datei ist die Rechtschreibprüfung ausgeschaltet. Bitte vorher an einem Schulcomputer „dei“ und ein Leerzeichen tippen: Macht Word daraus „die“, verbessert es Fehler noch von allein. Das lässt sich unter „Datei“, „Optionen“, „Dokumentprüfung“, „AutoKorrektur-Optionen“ abstellen.</p></section>
  <section class="lk-karte lk-text nur-web"><h3>So läuft es ab</h3><ol><li>Test erstellen und den Link in den ByCS-Kurs stellen. Der ganze Test steckt im Link, der Text wird nirgends hochgeladen.</li><li>Alle öffnen den Link, geben ihren Namen ein, schreiben sich ein und beginnen gemeinsam.</li><li>Am Ende speichert jeder seine Abgabe als Datei und gibt sie in einer ByCS-Aufgabe ab.</li><li>In der Aufgabe „Alle Abgaben herunterladen“ wählen und die ZIP-Datei unter <a href="#auswerten">Abgaben auswerten</a> öffnen.</li></ol><p>Für den Leistungsnachweis den Link erst zu Beginn der Stunde sichtbar machen. Für Kinder mit Zeitzugabe einen zweiten Link mit mehr Minuten erstellen.</p></section>`;
    haupt.classList.toggle("in-word", !!T.b);
    const f = q(".lk-form");
    const info = () => {
      const t = BEWERTEN.tippbar(T.t);
      const e = TIPPSTAND.ab(t);
      const a = BEWERTEN.anschlaege(t);
      const fremd = [...new Set(t.replace(/\n/g, ""))].filter(c => !TIPPSTAND.ab(c));
      q(".lk-info").innerHTML = t
        ? `<b>${a}</b> Anschläge, ${t.split(/\s+/).length} Wörter. ${T.m ? `In ${T.m} Minuten braucht man dafür ${Math.round(a / T.m)} Anschläge pro Minute. ` : ""}${e ? `Alle Tasten sind nach Etappe <b>${e}</b> bekannt.` : `Diese Zeichen kommen erst in Modul 1.3 vor: <b>${fremd.map(esc).join(" ")}</b>`}`
        : "Vorschlag des ISB: in Modul 1.1 am Anfang ab etwa fünf Zeilen, später um 600 Anschläge. In Modul 1.3 zehn Minuten und ab 600 Anschläge.";
    };
    f.oninput = f.onchange = () => {
      const D = new FormData(f);
      ["n", "t", "et", "a"].forEach(k => (T[k] = D.get(k)));
      ["m", "e", "k", "p", "w", "z", "b", "s"].forEach(k => (T[k] = +D.get(k)));
      haupt.classList.toggle("in-word", !!T.b);
      info();
    };
    f.onsubmit = e => e.preventDefault();
    info();
    const fertig = () => {
      const X = {
        ...T,
        n: T.n.trim() || "Tipptest",
        t: BEWERTEN.tippbar(T.t),
        et: BEWERTEN.tippbar(T.et) || EIN,
      };
      X.id = kennung(X);
      if (!X.t) {
        q(".lk-ok").textContent = "Es fehlt noch der Text zum Abschreiben.";
        f.t.focus();
        return null;
      }
      return X;
    };
    // Bei einer Vorlage auf Papier darf der Text nicht im Link stehen
    const fuerSchueler = X => (X.p ? { ...X, t: "" } : X);
    const TU = {
      async link(X) {
        const u = location.href.split("#")[0].split("?")[0] + "#t=" + (await packe(fuerSchueler(X)));
        try {
          await navigator.clipboard.writeText(u);
          q(".lk-ok").textContent = "Der Link ist kopiert. Jetzt in den ByCS-Kurs einfügen.";
        } catch (e) {
          q(".lk-ok").innerHTML = `Link zum Kopieren: <input type="text" readonly value="${esc(u)}">`;
          q(".lk-ok input").select();
        }
        if (X.p) q(".lk-ok").append(" Bitte auch die Testdatei speichern, sie wird zum Auswerten gebraucht.");
      },
      async word(X) {
        await zipLaden();
        speichere(await TIPPWORD.datei(X), `${dateiname(X.n)}.docx`);
        q(".lk-ok").textContent =
          "Die Word-Datei liegt bei den Downloads. Bitte auch die Testdatei speichern.";
      },
      datei(X) {
        speichere(JSON.stringify({ art: "tipptest", ...X }), `Testdatei ${dateiname(X.n)}.json`);
        q(".lk-ok").textContent = "Die Testdatei liegt bei den Downloads.";
      },
      async probe(X) {
        open("#t=" + (await packe(fuerSchueler(X))), "_blank");
      },
      vorlage: X =>
        drucke(
          `<h1>${esc(X.n)}</h1><p>${X.m ? `Zeit: ${X.m} Minuten. ` : ""}${X.s ? `Gefordert sind ${X.s} Anschläge. ` : ""}Am Rand stehen die Anschläge bis zum Ende der Zeile.</p><div class="lk-vorlage">${zeilen(
            X.t,
          )
            .map(([z, n, neu]) => `<p${neu ? ' class="neu"' : ""}><span>${esc(z)}</span><i>${n}</i></p>`)
            .join("")}</div>`,
        ),
    };
    qq("[data-tu]").forEach(
      b =>
        (b.onclick = () => {
          const X = fertig();
          if (X) TU[b.dataset.tu](X);
        }),
    );
    oeffnen();
    testdatei(q(".lk-datei input"), X => {
      T = Object.fromEntries(Object.entries(LEER).map(([k, w]) => [k, X[k] ?? w]));
      erstelle();
      q(".lk-ok").textContent = `„${T.n}“ ist geöffnet und kann geändert werden.`;
    });
  }

  // Vorlage in Zeilen teilen: [Text, Anschläge bis hierher, beginnt hier ein Absatz?]
  function zeilen(t, breit = 52) {
    const Z = [];
    let n = 0;
    for (const a of t.split("\n")) {
      const W = a.split(" ");
      let z = W.shift();
      let neu = Z.length > 0;
      const ab = () => {
        n += BEWERTEN.anschlaege(z) + 1; // dazu das Leerzeichen oder Enter am Ende der Zeile
        Z.push([z, n, neu]);
        neu = false;
      };
      for (const w of W) {
        if (z.length + w.length < breit) z += " " + w;
        else {
          ab();
          z = w;
        }
      }
      ab();
    }
    Z[Z.length - 1][1]--; // nach dem letzten Zeichen kommt nichts mehr
    return Z;
  }

  // Testdatei öffnen und schreiben, für den Fall, dass kein Link verteilt werden kann
  const oeffnen = () => testdatei(q(".lk-oeffnen input"), schreibe);

  function testdatei(feld, dann) {
    feld.onchange = async e => {
      let X = null;
      try {
        X = JSON.parse(await e.target.files[0].text());
      } catch (x) {
        X = null;
      }
      if (X?.art != "tipptest" || !X.t) return alert("In dieser Datei steckt kein Tipptest.");
      dann(X);
    };
  }

  /* ---------- Abgaben auswerten ---------- */
  let L = []; // Abgaben
  let kaputt = [];
  let akt = null;
  const TESTE = {}; // Vorlagen: { Kennung: Text }
  const INFO = {}; // Titel, Minuten und mehr zu jeder Vorlage
  const W = { art: "", grenzen: [], tempo: true, soll: 0, noten: true };
  const nimm = art => {
    W.art = art;
    W.grenzen = [...BEWERTEN.SCHLUESSEL[art][1]];
    W.prozent = art == "quotient";
  };
  nimm("kurz");
  // Der erste geöffnete Test bestimmt, welcher Schlüssel vorgeschlagen wird
  let gewaehlt = false;
  function merke(T) {
    INFO[T.id] = { n: T.n, m: T.m, w: T.w, s: T.s, id: T.id };
    if (!gewaehlt && BEWERTEN.SCHLUESSEL[T.a]) nimm(T.a);
    gewaehlt = true;
  }

  function lies(o, woher) {
    if (o.art == "tipptest") {
      TESTE[o.id] = o.t;
      merke(o);
    } else if (o.art == "tipptest-abgabe" && o.test) {
      const a = { ...o, woher, echt: o.p == siegel(o), selbst: {}, mehr: 0, notiz: "" };
      if (o.test.t && !TESTE[o.test.id]) {
        TESTE[o.test.id] = o.test.t;
        merke(o.test);
      }
      const alt = L.findIndex(x => x.name == a.name && x.zeit == a.zeit);
      if (alt < 0) L.push(a);
    } else if (o.art == "tipptest-stand") {
      Object.assign(TESTE, o.teste);
      Object.assign(INFO, o.info);
      Object.assign(W, o.w);
      gewaehlt = true;
      L = o.L;
    } else {
      throw 0;
    }
  }

  // Eine Abschrift aus Word. Fehlt der Name in der Datei oder passt er nicht zu dem in ByCS, gilt der aus ByCS
  const WORD = "Word-Dateien";
  const teile = t =>
    t
      .toLowerCase()
      .split(/[\s,.-]+/)
      .filter(w => w.length > 1);
  async function liesWord(f, woher) {
    await zipLaden();
    const d = await TIPPWORD.lies(f);
    const bycs = /([^/]+?)_\d+_assignsubmission/.exec(woher)?.[1];
    const datei = woher
      .split("/")
      .pop()
      .replace(/\.docx$/i, "");
    const fremd = bycs && d.name && !teile(d.name).some(w => teile(bycs).includes(w));
    const a = {
      art: "tipptest-abgabe",
      word: true,
      name: (!fremd && d.name) || bycs || datei,
      fremd: fremd ? d.name : "",
      klasse: d.klasse,
      text: d.text,
      sekunden: 0,
      weg: 0,
      zeit: d.zeit,
      test: { id: d.id || "", n: WORD },
      von: d.id,
      woher,
      echt: true,
      selbst: {},
      mehr: 0,
      notiz: "",
    };
    if (!L.some(x => x.word && x.woher == woher && x.text == a.text)) L.push(a);
  }

  // Zu welcher Vorlage gehört eine Word-Datei? Es zählt, welcher Text besser passt. So macht es nichts, wenn jemand
  // die Datei der anderen Gruppe genommen hat
  function zuordnen() {
    const K = Object.keys(TESTE);
    const alle = K.join();
    for (const a of L) {
      if (!a.word || !K.length || a.mit == alle) continue;
      a.mit = alle;
      const text = BEWERTEN.gerade(a.text);
      const G = K.map(id => {
        const R = BEWERTEN.pruefe(TESTE[id], text, { vorn: !!INFO[id]?.w });
        return [R.anzahl / Math.max(1, R.woerter) - (id == a.von ? 0.05 : 0), id];
      }).sort((x, y) => x[0] - y[0]);
      a.test = { n: "Tipptest", ...INFO[G[0][1]], id: G[0][1] };
    }
  }

  async function dateien(F, tiefe = "") {
    for (const f of F) {
      const name = tiefe + f.name;
      try {
        if (/\.zip$/i.test(f.name)) {
          await zipLaden();
          for (const [n, b] of Object.entries(await WERKSTATT.entzippe(f))) {
            if (/(^|\/)(__MACOSX|\.|~\$)/.test(n) || n.endsWith("/")) continue;
            if (/\.(json|tipptest|zip|docx)$/i.test(n)) await dateien([new File([b], n)], name + "/");
          }
        } else if (/\.docx$/i.test(f.name)) {
          await liesWord(f, name);
        } else {
          lies(JSON.parse(await f.text()), name);
        }
      } catch (e) {
        kaputt.push(name.split("/").pop());
      }
    }
  }
  const zipLaden = () =>
    typeof WERKSTATT != "undefined"
      ? null
      : new Promise((ja, nein) => {
          const s = document.createElement("script");
          s.src = "js/werkstatt/werkstatt.js";
          s.onload = ja;
          s.onerror = nein;
          document.head.append(s);
        });

  // Fehler zählen: Vorschlag des Programms, dazu die Änderungen der Lehrkraft
  function werte(a) {
    const t = TESTE[a.test.id];
    if (!t) return null;
    const R = BEWERTEN.pruefe(t, BEWERTEN.gerade(a.text), { vorn: !!a.test.w });
    R.fehler.forEach(f => {
      if (f.nr in a.selbst) f.zaehlt = a.selbst[f.nr];
    });
    R.anzahl = R.fehler.filter(f => f.zaehlt).length + a.mehr;
    const soll = W.soll || INFO[a.test.id]?.s || R.alle;
    let fehler = R.anzahl;
    let ab = 0;
    if (W.tempo) {
      if (R.anschlaege > soll)
        fehler = Math.max(0, fehler - Math.floor((R.anschlaege / soll - 1) / 0.3 + 1e-9));
      else ab = Math.floor((1 - R.anschlaege / soll) * 10 + 1e-9);
    }
    R.ab = ab;
    R.erlassen = R.anzahl - fehler;
    // Fehlerquotient: Fehler je 100 Anschläge, auf drei Stellen gerundet
    R.quotient = Math.round((1e5 * fehler) / Math.max(1, R.anschlaege)) / 1000;
    R.note = Math.min(6, BEWERTEN.note(W.grenzen, W.prozent ? R.quotient : fehler) + ab);
    R.minute = a.sekunden > 5 ? Math.round(R.anschlaege / (a.sekunden / 60)) : 0;
    return R;
  }

  const nach = a => a.name.trim().split(" ").pop() + " " + a.name;
  function sortiere() {
    L.sort((a, b) => nach(a).localeCompare(nach(b), "de"));
  }
  const warnt = a =>
    [
      a.word ? "in Word" : "",
      a.fremd ? `in der Datei steht ${a.fremd}` : "",
      a.weg ? `Fenster ${a.weg} Mal verlassen` : "",
      a.echt ? "" : "Datei wurde verändert",
      !a.word && a.test.m && a.sekunden < a.test.m * 60 - 2 ? `nach ${uhr(a.sekunden)} abgegeben` : "",
    ]
      .filter(Boolean)
      .join(", ");

  function auswerten() {
    haupt.classList.remove("in-word");
    zuordnen();
    sortiere();
    const fehlt = [...new Set(L.filter(a => !TESTE[a.test.id]).map(a => a.test.n))];
    haupt.innerHTML =
      reiter("auswerten") +
      `<section class="lk-karte"><div class="lk-knoepfe"><label class="laden lk-datei">Abgaben öffnen<input type="file" multiple accept=".json,.zip,.tipptest,.docx"></label>${L.length ? '<button type="button" class="hell" data-tu="excel">Liste für Excel</button><button type="button" class="hell" data-tu="alle">Alle Rückmeldungen drucken</button><button type="button" class="hell" data-tu="stand">Zwischenstand speichern</button>' : ""}</div>${L.length ? "" : "<p>Alle Dateien auf einmal auswählen oder die ZIP-Datei aus „Alle Abgaben herunterladen“ in ByCS öffnen. Wurde in Word geschrieben oder mit einer Vorlage auf Papier, bitte auch die Testdatei öffnen. Die Auswertung läuft nur auf diesem Computer.</p>"}${kaputt.length ? `<p class="lk-kaputt">Keine Tipptest-Abgabe: ${kaputt.map(esc).join(", ")}</p>` : ""}${fehlt.map(n => `<p class="lk-kaputt">${n == WORD ? "Zu den Word-Dateien" : `Zu „${esc(n)}“`} fehlt die Vorlage. Bitte auch die Testdatei öffnen.</p>`).join("")}</section>${
        L.length
          ? `<section class="lk-karte"><details${L.length && !akt ? " open" : ""}><summary>Notenvorschlag</summary><div class="lk-form"><label class="breit">Schlüssel<select name="art">${Object.entries(
              BEWERTEN.SCHLUESSEL,
            )
              .map(([k, [n]]) => `<option value="${k}"${W.art == k ? " selected" : ""}>${n}</option>`)
              .join(
                "",
              )}<option value="eigen"${W.art == "eigen" ? " selected" : ""}>eigener Schlüssel</option></select></label><p class="breit lk-grenzen">${W.grenzen.map((g, i) => `<label>Note ${i + 1} bis<input type="number" min="0" max="99" step="${W.prozent ? 0.05 : 1}" value="${g}" data-g="${i}"></label>`).join("")}</p><label class="breit lk-haken"><input type="checkbox" name="tempo"${W.tempo ? " checked" : ""}> Anschläge zählen mit: je 10 % weniger eine Note schlechter, je 30 % mehr ein Fehler weniger</label><label>Geforderte Anschläge<input type="number" name="soll" min="0" max="9999" value="${W.soll || ""}" placeholder="wie im Test"></label></div><p class="quelle">${W.prozent ? "Fehlerquotient heißt: Fehler je 100 Anschläge. " : ""}Die Schlüssel sind Vorschläge des <a href="https://www.isb.bayern.de/fileadmin/user_upload/Realschule/Informationstechnologie/wichtige-dokumente-zum-fach/rs_it_durchfuehrung_und_bewertung_von_leistungsnachweisen_bei_der_texterfassung_2025-04-10.pdf" rel="noopener" target="_blank">ISB für die Texterfassung</a> (Stand April 2025). Sie sind nicht verbindlich. Wer dauerhaft nicht mit zehn Fingern schreibt, kann laut ISB zum Beispiel eine Note schlechter bekommen. Über die Note entscheidet die Lehrkraft.</p></details></section>
  <section class="lk-karte lk-liste"><table><thead><tr><th>Name</th><th>Klasse</th><th>Anschläge</th><th>pro Minute</th><th>Fehler</th><th>Note</th><th>Hinweis</th></tr></thead><tbody></tbody></table></section><section class="lk-karte lk-blick" hidden></section>`
          : ""
      }`;
    q(".lk-datei input").onchange = async e => {
      kaputt = [];
      await dateien([...e.target.files]);
      auswerten();
    };
    oeffnen();
    if (!L.length) return;
    tabelle();
    q("[name=art]").onchange = e => {
      if (e.target.value == "eigen") W.art = "eigen";
      else nimm(e.target.value);
      auswerten();
      q("details").open = true;
    };
    qq("[data-g]").forEach(
      i =>
        (i.onchange = () => {
          W.grenzen[i.dataset.g] = Math.max(0, +i.value || 0);
          W.art = "eigen";
          q("[name=art]").value = "eigen";
          tabelle();
        }),
    );
    q("[name=tempo]").onchange = e => {
      W.tempo = e.target.checked;
      tabelle();
    };
    q("[name=soll]").onchange = e => {
      W.soll = Math.max(0, +e.target.value || 0);
      tabelle();
    };
    const TU = {
      excel: liste,
      alle: () => drucke(L.map(bogen).join("")),
      stand: () =>
        speichere(
          JSON.stringify({ art: "tipptest-stand", L, w: W, teste: TESTE, info: INFO }),
          "Tipptest Zwischenstand.json",
        ),
    };
    qq("[data-tu]").forEach(b => (b.onclick = () => TU[b.dataset.tu]()));
    if (akt && L.includes(akt)) blick();
  }

  function tabelle() {
    q("tbody").innerHTML = L.map((a, i) => {
      const R = werte(a);
      return `<tr class="${a == akt ? "da" : ""}"><td><button type="button" data-i="${i}">${esc(a.name)}</button></td><td>${esc(a.klasse)}</td>${R ? `<td>${R.anschlaege}</td><td>${R.minute || "–"}</td><td>${R.anzahl}</td><td><b>${R.note}</b></td>` : "<td>–</td><td>–</td><td>–</td><td>–</td>"}<td>${esc(warnt(a))}</td></tr>`;
    }).join("");
    qq("tbody button").forEach(
      b =>
        (b.onclick = () => {
          akt = L[b.dataset.i];
          tabelle();
          blick();
          q(".lk-blick").scrollIntoView({ behavior: "smooth", block: "start" });
        }),
    );
  }

  const wieso = R =>
    [
      `${R.anzahl} Fehler`,
      W.prozent ? `Fehlerquotient ${String(R.quotient.toFixed(3)).replace(".", ",")}` : "",
      R.erlassen ? `davon ${R.erlassen} wegen vieler Anschläge nicht gewertet` : "",
      R.ab ? `${R.ab} ${R.ab == 1 ? "Note" : "Noten"} schlechter wegen zu weniger Anschläge` : "",
    ]
      .filter(Boolean)
      .join(", ");

  function blick() {
    const a = akt;
    const R = werte(a);
    const el = q(".lk-blick");
    el.hidden = false;
    if (!R)
      return (el.innerHTML = `<h3>${esc(a.name)}</h3><p>Ohne Vorlage lässt sich der Text nicht vergleichen.</p>`);
    const i = L.indexOf(a);
    el.innerHTML = `<div class="tt-kopf"><h3>${esc(a.name)}</h3><p><b>${R.anzahl}</b> Fehler</p><p><b>${R.anschlaege}</b> Anschläge</p><p>Vorschlag: <b>Note ${R.note}</b></p><span class="lk-weiter"><button type="button" class="hell" data-w="-1"${i ? "" : " disabled"}>Zurück</button><button type="button" class="hell" data-w="1"${i < L.length - 1 ? "" : " disabled"}>Weiter</button></span></div><p class="quelle">${wieso(R)}. Klick auf eine rote Nummer: Fehler zählt oder zählt nicht.</p><div class="tt-zwei"><div class="tt-text">${TIPPTEST.markiert(R, { knopf: true }) || "Kein Text."}</div><div>${TIPPTEST.liste(R)}<p class="lk-mehr">Weitere Fehler von Hand: <button type="button" data-m="-1" aria-label="einer weniger">−</button> <b>${a.mehr}</b> <button type="button" data-m="1" aria-label="einer mehr">+</button></p><label>Bemerkung<textarea rows="2">${esc(a.notiz)}</textarea></label><p><button type="button" class="hell lk-eine">Rückmeldung drucken</button></p></div></div>`;
    const neu = () => {
      tabelle();
      blick();
    };
    qq(".tt-nr", el).forEach(
      b =>
        (b.onclick = () => {
          const f = R.fehler[b.dataset.nr - 1];
          a.selbst[f.nr] = !f.zaehlt;
          neu();
        }),
    );
    qq("[data-m]", el).forEach(
      b =>
        (b.onclick = () => {
          a.mehr = Math.max(0, a.mehr + +b.dataset.m);
          neu();
        }),
    );
    qq("[data-w]", el).forEach(
      b =>
        (b.onclick = () => {
          akt = L[i + +b.dataset.w];
          neu();
        }),
    );
    q("textarea", el).oninput = e => (a.notiz = e.target.value);
    q(".lk-eine", el).onclick = () => drucke(bogen(a));
  }

  function bogen(a) {
    const R = werte(a);
    if (!R) return "";
    return `<section class="lk-bogen"><h1>${esc(a.test.n)}</h1><p>Name: <b>${esc(a.name)}</b>${a.klasse ? `, Klasse: ${esc(a.klasse)}` : ""}, Datum: ${new Date(a.zeit).toLocaleDateString("de-DE")}</p><div class="tt-text">${TIPPTEST.markiert(R)}</div>${TIPPTEST.liste({ fehler: R.fehler.filter(f => f.zaehlt) })}<p>${R.anschlaege} Anschläge${R.minute ? `, ${R.minute} pro Minute` : ""}. ${wieso(R)}.</p><p class="lk-note">Note: ${R.note}</p>${a.notiz ? `<p>${esc(a.notiz)}</p>` : ""}</section>`;
  }

  function liste() {
    // Beginnt ein Name mit = oder +, soll Excel ihn nicht für eine Formel halten
    const f = x =>
      `"${String(x ?? "")
        .replace(/"/g, '""')
        .replace(/\s*\n\s*/g, " ")
        .replace(/^[=+\-@]/, "'$&")}"`;
    const Z = [
      [
        "Name",
        "Klasse",
        "Test",
        "Anschläge",
        "Anschläge pro Minute",
        "Fehler",
        "Notenvorschlag",
        "Hinweis",
        "Bemerkung",
      ]
        .map(f)
        .join(";"),
      ...L.map(a => {
        const R = werte(a);
        return [
          f(a.name),
          f(a.klasse),
          f(a.test.n),
          R?.anschlaege ?? "",
          R?.minute ?? "",
          R?.anzahl ?? "",
          R?.note ?? "",
          f(warnt(a)),
          f(a.notiz),
        ].join(";");
      }),
    ];
    speichere("\ufeff" + Z.join("\r\n") + "\r\n", "Tipptest Ergebnisse.csv", "text/csv");
  }

  /* ---------- Welche Ansicht? ---------- */
  async function zeige() {
    document.body.classList.remove("im-test");
    removeEventListener("beforeunload", warnung);
    const h = location.hash.slice(1);
    if (h.startsWith("t=")) {
      try {
        return schreibe(await entpacke(h.slice(2)));
      } catch (e) {
        haupt.innerHTML =
          '<section class="lk-karte lk-schmal"><h2>Dieser Link ist nicht vollständig.</h2><p>Kopiere ihn noch einmal ganz aus dem Kurs oder frag deine Lehrkraft.</p></section>';
        return;
      }
    }
    if (h == "auswerten") return auswerten();
    erstelle();
  }
  addEventListener("hashchange", zeige);
  zeige();
}
