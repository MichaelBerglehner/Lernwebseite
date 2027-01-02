/* Baut aus den Schritten einer Unterrichtsstunde die einzelnen Seiten für folien.js.

   Jeder Schritt in den Inhalten, zum Beispiel in inhalte/informatik/modul-1-4.js, hat eine art:
   lies        text, dazu bild und alt. neben: true stellt das Bild links neben den Text.
   luecke      text mit Lücken als [[Lösung]], mit code: true als Programmcode
   paare       paare [[links, rechts], ...] zum Zuordnen
   ordnen      gruppen und dinge [[Name, Nummer der Gruppe], ...], gezählt ab 0
   tabelle     kopf und zeilen, Lücken als [[Lösung]]. breit: true macht die Felder größer, genau: true
               vergleicht Zeichen für Zeichen (für Schreibregeln).
   frei        felder [[Frage, Beispiel-Lösung], ...] zum Schreiben
   finde       teile [[Text, Grund oder ""], ...]. chat: true zeigt sie als Chat-Nachrichten,
               brief: true als Brief, fliess: true als Fließtext Wort für Wort, bild zeigt ein Bild dazu.
   aufgaben    aufgaben [[Frage, Lösung, Lösungsweg, Tipps], ...], siehe fragen.js
   werkzeug    name und daten, siehe Ordner js/werkzeuge
   auftrag     liste, dazu text und dateien [[Name, Adresse], ...] zum Herunterladen
   blatt       Aufgabe auf dem Arbeitsblatt, mit loesung oder kontrolle. bild und alt zeigen links ein Bild dazu.
   excel       wie blatt, dazu datei: Name der Datei im Ordner excel. noch: true, wenn sie schon geladen ist.
   video       url, text, fragen, quelle. Öffnet das Video auf YouTube.
   film        filme [[Name, YouTube-Nummer, Länge], ...], von, text. Das Video läuft auf der Seite, YouTube wird
               erst nach dem Klick geladen.
   vektor      Aufträge in der Vektorwerkstatt: text, bild, start, ziel, datei, auftraege, siehe werkstatt.js.
               k ist die Kurzform eines Auftrags für die Liste.
   pixel       Aufträge in der Pixelwerkstatt, Angaben wie bei vektor
   web         Aufträge in der Webwerkstatt, Angaben wie bei vektor, siehe web.js und vorlagen-2-8-4.js
   memo        paare [[blaue Karte, gelbe Karte], ...]
   schloesser  aufgaben, die nacheinander aufgehen, und ende
   check       liste zum Abhaken

   Bei jedem Schritt möglich:
   hilfe       Liste mit Tipps, die nacheinander erscheinen
   min         Minuten
   blatt       Nummer der Aufgabe auf dem Arbeitsblatt
   stopp       Hinweis zum Besprechen
   zusatz      "Für Schnelle" oder "Hausaufgabe", zählt nicht zur Zeit
   name        Text neben dem Zeichen, zum Beispiel "Arbeite in Word".
               Ein Auftrag bekommt dann einen Bildschirm als Zeichen.
   wort        dasselbe für Werkzeuge, weil name dort das Werkzeug ist, und für Aufgaben auf dem Arbeitsblatt
   zeichen     anderes Bild neben dem Namen, zum Beispiel "ardubot", siehe ZEICHEN in folien.js
   figur       Bild einer Figur für die Spalte links. Sonst steht dort die Figur des Kapitels.

   Beim Kapitel: arbeitsblatt (PDF), material (was man braucht), blattname und blatttext (wenn das PDF anders heißt,
   zum Beispiel Zeichenblatt), ohne: true (Kachel ohne Nummer), figur (Tier, das links steht, solange dort Platz ist). */
const STUNDE = (() => {
  const misch = a => {
    a = [...a];
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  };

  const wahl = (liste, name) =>
    `<select aria-label="${name}"><option value="">…</option>${misch([...new Set(liste)])
      .map(w => `<option>${w}</option>`)
      .join("")}</select>`;

  const L = /\[\[(.*?)\]\]/g;

  const ohne = t =>
    String(t)
      .replace(/<[^>]*>/g, "")
      .replace(/"/g, "&quot;");

  const klar = t => {
    const e = document.createElement("textarea");
    e.innerHTML = t;
    return e.value;
  }; // macht aus &lt; wieder <

  const pruefen =
    '<div class="pruefzeile"><button type="button" class="pr">Prüfen</button><button type="button" class="hell lo">Lösung zeigen</button><div class="antwort" role="status"></div></div>';
  const PRUEFBAR = ["luecke", "paare", "ordnen", "tabelle", "finde", "memo", "vektor", "pixel", "web"];
  // Vektorwerkstatt, Pixelwerkstatt und Webwerkstatt werden erst geladen, wenn man sie braucht
  const VERSION = (document.currentScript?.src.match(/\?.*$/) || [""])[0];

  const DATEIEN = {
    zeichnen: [
      "js/werkstatt/pfade",
      "js/werkstatt/schriftformen",
      "inhalte/informatik/vorlagen-2-8-1",
      "inhalte/informatik/vorlagen-1-5",
      "js/werkstatt/werkstatt",
      "js/werkstatt/vektor",
      "js/werkstatt/pixel",
    ],

    web: [
      "js/werkstatt/werkstatt",
      "js/werkstatt/webcode",
      "inhalte/informatik/vorlagen-2-8-4",
      "js/werkstatt/web",
    ],
  };

  const geladen = {};
  const da = new Set();

  const stil = f => {
    if (da.has(f + ".css")) return;
    da.add(f + ".css");
    const l = document.createElement("link");
    l.rel = "stylesheet";
    l.href = f + ".css" + VERSION;
    document.head.append(l);
  };

  const werkstatt = art => {
    const g = art == "web" ? "web" : "zeichnen";
    return (geladen[g] =
      geladen[g] ||
      (async () => {
        stil("css/werkstatt");
        if (g == "web") stil("css/web");
        for (const f of DATEIEN[g]) {
          if (da.has(f)) continue;
          await new Promise((ja, nein) => {
            const s = document.createElement("script");
            s.src = f + ".js" + VERSION;
            s.onload = ja;
            s.onerror = () => nein(new Error(f));
            document.head.append(s);
          });
          da.add(f);
        }
      })().catch(e => {
        geladen[g] = null;
        throw e;
      }));
  };

  const PROGRAMM = { vektor: "Vektorwerkstatt", pixel: "Pixelwerkstatt", web: "Webwerkstatt" };
  const anzahl = k => k.schritte.reduce((n, s) => n + (s.aufgaben?.length || +PRUEFBAR.includes(s.art)), 0);
  const absatz = T => T.map(t => (/^<(div|ul|ol|pre|figure|table)/.test(t) ? t : `<p>${t}</p>`)).join("");

  // Bild links, Text rechts daneben
  const mitBild = s =>
    `<div class="mit-bild"><img class="gross-bild" src="${s.bild}" alt="${s.alt || ""}"><div>${absatz(s.text)}</div></div>`;

  const html = {
    lies: s =>
      s.bild && s.neben
        ? mitBild(s)
        : `${s.bild ? `<img class="gross-bild" src="${s.bild}" alt="${s.alt || ""}">` : ""}${absatz(s.text)}`,

    luecke: s => {
      const w = [...s.text.matchAll(L)].map(m => m[1]);
      let i = 0;
      const t = s.text.replace(L, () => wahl(w, "Lücke " + ++i));
      return (s.code ? `<pre class="code luecke">${t}</pre>` : `<p class="luecke">${t}</p>`) + pruefen;
    },

    paare: s =>
      `${s.bild ? `<div class="mit-bild${s.paare.length > 6 ? " hoch" : ""}"><img class="gross-bild" src="${s.bild}" alt="${s.alt || ""}">` : ""}<ul class="paare${s.gross ? " kacheln" : s.bilder ? " bilder" : ""}">${s.paare
        .map(
          ([a]) =>
            `<li><b${s.gross ? ' class="riesig"' : ""}>${a}</b>${wahl(
              s.paare.map(p => p[1]),
              "Passt zu " + ohne(a),
            )}</li>`,
        )
        .join("")}</ul>${s.bild ? "</div>" : ""}` + pruefen,

    ordnen: s =>
      `<ul class="ordnen${s.gruppen.length > 3 && s.gruppen.join("").length < 37 ? " vier" : s.dinge.length > 5 ? " viele" : ""}">${s.dinge.map(([a], i) => `<li><b>${a}</b><span role="group" aria-label="${ohne(a)}">${s.gruppen.map((g, j) => `<button type="button" data-g="${j}" aria-pressed="false">${g}</button>`).join("")}</span></li>`).join("")}</ul>` +
      pruefen,

    tabelle: s => {
      let i = 0;
      const feld = c =>
        String(c).replace(
          L,
          () => `<input type="text" autocomplete="off" autocapitalize="off" aria-label="Feld ${++i}">`,
        );
      return (
        `<div class="tabelle${s.breit ? " breit" : ""}"><table>${s.kopf ? `<thead><tr>${s.kopf.map(k => `<th scope="col">${feld(k)}</th>`).join("")}</tr></thead>` : ""}<tbody>${s.zeilen.map(z => `<tr>${z.map((c, j) => `<${j ? "td" : 'th scope="row"'}>${feld(c)}</${j ? "td" : "th"}>`).join("")}</tr>`).join("")}</tbody></table></div>` +
        pruefen
      );
    },

    // zwei: true legt die Felder auf breiten Bildschirmen paarweise nebeneinander, die Beispiel-Lösung steht dann unter jedem Feld
    frei: s => {
      const feld = ([f, m]) =>
        `<label class="frei"><b>${f}</b><textarea rows="${s.zeilen || 2}"></textarea></label>`;
      const mit = s.felder.filter(f => f[1]);
      const fuss = `<p class="quelle">Deine Texte werden nicht gespeichert. Schreib sie ab oder drucke diese Seite.</p><div class="knoepfe"><button type="button" class="hell druck">Seite drucken</button></div>`;
      if (s.zwei)
        return `<div class="frei-zwei">${s.felder.map(f => `<div>${feld(f)}${f[1] ? `<p class="frei-loesung">${f[1]}</p>` : ""}</div>`).join("")}</div>${mit.length ? "<details><summary>Beispiel-Lösung zeigen</summary></details>" : ""}<div class="frei-fuss">${fuss}</div>`;
      return `${s.felder.map(feld).join("")}${mit.length ? `<details><summary>Beispiel-Lösung zeigen</summary><ul>${mit.map(f => `<li>${f[1]}</li>`).join("")}</ul></details>` : ""}${fuss}`;
    },

    finde: s =>
      `<div class="suche${s.bild ? " mitbild" : ""}"><div class="profil${s.chat ? " chatform" : s.fliess ? " fliessform" : s.brief ? " briefform" : s.teile.every(t => /^\d+$/.test(t[0])) ? " nummern" : ""}">${s.teile.map(([t], i) => `<button type="button" aria-pressed="false">${t}</button>`).join("")}</div><div>${s.bild ? `<img src="${s.bild}" alt="${s.alt || ""}">` : ""}<p class="stand" role="status"></p><ul class="gruende"></ul></div></div>`,
    werkzeug: s => {
      const k = WERKZEUGE[s.name].klasse;
      return `<div class="wz${k ? " " + k : ""}"></div>`;
    },
    blatt: s =>
      `${s.bild ? mitBild(s) : absatz(s.text)}${s.datei ? `<p><a class="laden${s.noch ? " hell" : ""}" href="excel/${s.datei}.xlsx" download>${s.noch ? "Datei noch einmal laden" : "Excel-Datei herunterladen"}</a></p>` : ""}${s.kontrolle ? `<form class="kontrolle"><label><b>${s.kontrolle.frage}</b><input type="text" inputmode="numeric" autocomplete="off"></label><button>Lösung öffnen</button></form><div class="antwort" role="status"></div><div class="loesung" hidden>${s.loesung}</div>` : s.loesung ? `<details><summary>Lösung vergleichen</summary><div class="loesung">${s.loesung}</div></details>` : ""}`,

    memo: s =>
      `<div class="memo">${misch(
        s.paare.flatMap(([a, b], i) => [
          [a, i, "a"],
          [b, i, "b"],
        ]),
      )
        .map(
          ([t, i, k]) =>
            `<button type="button" class="${k}" data-i="${i}" aria-pressed="false">${t}</button>`,
        )
        .join("")}</div><p class="stand" role="status"></p>`,

    check: s =>
      `<ul class="check">${s.liste.map(m => `<li><label><input type="checkbox"><span>${m}</span></label></li>`).join("")}</ul>`,
    video: s =>
      `${absatz(s.text)}<p><a class="laden" href="${s.url}" target="_blank" rel="noopener">Video auf YouTube ansehen</a></p><p class="quelle">${s.quelle} Der Link öffnet YouTube in einem neuen Fenster.</p><p><b>${s.zusatz ? "Achte" : "Achtet"} beim Ansehen auf diese Fragen:</b></p><ul>${s.fragen.map(f => `<li>${f}</li>`).join("")}</ul>`,
    film: s =>
      `${absatz(s.text || [])}<div class="film${s.filme.length > 1 ? " mehrere" : ""}"><div class="film-bild"></div>${s.filme.length > 1 ? `<div class="film-wahl">${s.filme.map(([n, , l], i) => `<button type="button" aria-pressed="${!i}">${n}<small>${l}</small></button>`).join("")}</div>` : ""}</div><p class="quelle">Das Video startet nicht? <a target="_blank" rel="noopener">Direkt bei YouTube öffnen</a></p>`,
    auftrag: s =>
      `${s.bild ? `<div class="mit-bild"><img class="gross-bild" src="${s.bild}" alt="${s.alt || ""}"><div>` : ""}${absatz(s.text || [])}${s.dateien ? `<p class="ziele">${s.dateien.map(([n, u]) => `<a class="laden" href="${u}"${/\.pdf$/.test(u) ? ' target="_blank" rel="noopener"' : " download"}>${n}</a>`).join("")}</p>` : ""}<ol>${s.liste.map(m => `<li>${m}</li>`).join("")}</ol>${s.bild ? "</div></div>" : ""}`,
  };

  html.excel = html.blatt;

  html.vektor =
    html.pixel =
    html.web =
      s =>
        `<div class="ws-start">${s.bild ? `<img src="${s.bild}" alt="${s.alt || ""}">` : ""}<div>${absatz(s.text || [])}<ol class="auftraege">${s.auftraege.map(a => `<li>${a.k || a.t}</li>`).join("")}</ol><p><button type="button" class="laden auf">${PROGRAMM[s.art]} öffnen</button></p><p class="quelle" role="status"></p></div></div>`;

  // Hilfe zu den einzelnen Arten: Texte aus dem Feld hilfe und Tipps, die direkt in der Aufgabe helfen
  const halb = (F, soll) => {
    F.forEach((f, i) => {
      if (f.value != soll[i]) {
        misch([...f.options].filter(o => o.value && o.value != soll[i]))
          .slice(1)
          .forEach(o => o.remove());
      }
    });
    return "In jedem offenen Feld stehen jetzt nur noch zwei Möglichkeiten.";
  };

  const eins = (F, soll, gleich) => {
    const i = F.findIndex((f, j) => !f.value.trim() || !gleich(f.value, soll[j]));
    if (i < 0) return "Alle Felder stimmen. Klicke auf „Prüfen“.";
    F[i].value = soll[i].split("~")[0];
    F[i].classList.remove("nein");
    F[i].classList.add("ja");
    return `Ein Feld ist ausgefüllt: ${F[i].value}`;
  };

  const gleichText = (a, b) => a == b;

  function tipps(s, h) {
    const T = [
      ...(MEHR[s.art]?.eigeneHilfe ? [] : s.hilfe || []),
      ...(s.art == "web"
        ? [
            "Öffne die Webwerkstatt. „Was fehlt?“ zeigt dir, was noch nicht stimmt. „Tipp“ hilft dir Schritt für Schritt weiter, der letzte Tipp zeigt meistens den fertigen Code.",
          ]
        : PROGRAMM[s.art]
          ? [
              `Öffne die ${PROGRAMM[s.art]}. Dort hat jeder Auftrag einen eigenen Tipp-Knopf, der dir auch das richtige Werkzeug zeigt.`,
            ]
          : []),
    ];
    if (MEHR[s.art]?.tipps) T.push(...MEHR[s.art].tipps(s));
    const wahl = e => [...e.querySelectorAll("select")];
    const loesungen = () =>
      (s.art == "paare" ? s.paare.map(p => p[1]) : [...s.text.matchAll(L)].map(m => m[1])).map(klar);
    if (s.art == "luecke" || s.art == "paare") {
      T.push(
        e => halb(wahl(e), loesungen()),
        e => eins(wahl(e), loesungen(), gleichText),
      );
    }
    if (s.art == "tabelle") {
      const soll = () => [...[...(s.kopf || []), ...s.zeilen.flat()].join("|").matchAll(L)].map(m => m[1]);
      const f = e => eins([...e.querySelectorAll("input")], soll(), h.stimmt);
      T.push(f, f);
    }
    if (s.art == "ordnen") {
      const f = e => {
        const Z = [...e.querySelectorAll("li")];
        const i = Z.findIndex((z, j) => z.querySelector("[aria-pressed=true]")?.dataset.g != s.dinge[j][1]);
        if (i < 0) return "Alles ist richtig zugeordnet. Klicke auf „Prüfen“.";
        Z[i].className = "ja";
        Z[i]
          .querySelectorAll("button")
          .forEach(b => b.setAttribute("aria-pressed", b.dataset.g == s.dinge[i][1]));
        return `„${s.dinge[i][0]}“ gehört zu „${s.gruppen[s.dinge[i][1]]}“.`;
      };
      T.push(f, f);
    }
    if (s.art == "finde") {
      const f = e => {
        const i = [...e.querySelectorAll(".profil button")].findIndex(
          (b, j) => s.teile[j][1] && !b.classList.contains("ja"),
        );
        return i < 0
          ? "Du hast schon alles gefunden."
          : `Schau dir diese Stelle genau an: „${s.teile[i][0]}“`;
      };
      T.push(f, f);
    }
    if (s.art == "memo") {
      const f = e => {
        const b = e.querySelector(".memo .a:not(:disabled)");
        return b
          ? `Diese Karten gehören zusammen: „${s.paare[b.dataset.i][0]}“ und „${s.paare[b.dataset.i][1]}“`
          : "Du hast alle Paare gefunden.";
      };
      T.push(f, f);
    }
    return T;
  }

  // Video auf der Seite: YouTube wird erst geladen, wenn jemand auf "Video abspielen" klickt. Die Erlaubnis gilt,
  // solange die Seite offen ist.
  let filmErlaubt = false;
  function film(el, s) {
    const q = x => el.querySelector(x);
    const bild = q(".film-bild");
    let n = 0;
    const spiele = () => {
      bild.innerHTML = `<iframe src="https://www.youtube-nocookie.com/embed/${s.filme[n][1]}?autoplay=1&rel=0&playsinline=1&hl=de" title="${s.filme[n][0]}" allow="autoplay; encrypted-media; fullscreen; picture-in-picture" allowfullscreen referrerpolicy="strict-origin-when-cross-origin"></iframe>`;
    };
    const zeig = los => {
      q(".quelle a").href = "https://www.youtube.com/watch?v=" + s.filme[n][1];
      el.querySelectorAll(".film-wahl button").forEach((b, i) => b.setAttribute("aria-pressed", i == n));
      if (los && filmErlaubt) return spiele();
      bild.innerHTML = `<div class="film-tafel"><button type="button" class="film-los"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 4l13 8-13 8z"/></svg>Video abspielen</button><p>${s.filme[n][0]}, ${s.filme[n][2]} Minuten, von ${s.von}</p><small>Das Video kommt von YouTube. Erst wenn du es startest, bekommt YouTube (Google) Daten von dir, zum Beispiel deine IP-Adresse. <a href="datenschutz.html#videos" target="_blank">Mehr dazu</a></small></div>`;
      q(".film-los").onclick = () => {
        filmErlaubt = true;
        spiele();
      };
    };
    el.querySelectorAll(".film-wahl button").forEach((b, i) => {
      b.onclick = () => {
        n = i;
        zeig(true);
      };
    });
    // Beim Weiterblättern hört das Video auf
    addEventListener("folie", () => {
      if (el.isConnected && el.closest(".folie").hidden && bild.querySelector("iframe")) zeig();
    });
    zeig();
  }

  const NAME = {
    film: "Schaut zusammen an",
    web: "Schreib Code",
    vektor: "Zeichne",
    pixel: "Bearbeite",
    video: "Schaut zusammen an",
    excel: "Arbeite in Excel",
    lies: "Lies",
    luecke: "Lückentext",
    paare: "Ordne zu",
    ordnen: "Entscheide",
    tabelle: "Fülle aus",
    frei: "Schreib auf",
    finde: "Finde die Fehler",
    aufgaben: "Löse",
    werkzeug: "Probier aus",
    auftrag: "Auftrag",
    blatt: "Arbeitsblatt",
    memo: "Finde die Paare",
    schloesser: "Knacke die Schlösser",
    check: "Hake ab",
  };

  // Der Name einer Art darf auch eine Funktion sein, zum Beispiel "Level 3" beim Tippen
  const wort = s => (typeof NAME[s.art] == "function" ? NAME[s.art](s) : NAME[s.art]);

  // Zeichen für Zeichen vergleichen. Nur das geschützte Leerzeichen zählt wie ein normales.
  const genau = (w, a) => a.split("~").some(x => x == w.replace(/[\u00a0\u202f]/g, " "));

  // Felder vergleichen und einfärben
  // fast: Vergleich, der kleine Unterschiede übersieht. Damit gibt es einen Hinweis auf Punkt und Leerzeichen.
  function felder(el, F, soll, gleich, gut, fast) {
    const out = el.querySelector(".antwort");
    const wert = f => f.value;
    el.querySelector(".pr").onclick = () => {
      let ok = 0;
      let leer = 0;
      let knapp = 0;
      F.forEach((f, i) => {
        const w = wert(f).trim();
        const r = w && gleich(w, soll[i]);
        if (fast && w && !r && fast(w, soll[i])) knapp++;
        f.classList.toggle("ja", !!r);
        f.classList.toggle("nein", !!w && !r);
        ok += !!r;
        leer += !w;
      });
      if (ok == F.length) {
        out.className = "antwort gut";
        out.textContent = "Alles richtig!";
        gut();
      } else {
        out.className = "antwort falsch";
        out.textContent =
          `${ok} von ${F.length} richtig.` +
          (knapp
            ? " Fast! Achte auf jeden Punkt und jedes Leerzeichen."
            : leer
              ? " Fülle auch die leeren Felder aus."
              : " Verbessere die rot markierten Felder.");
      }
    };
    el.querySelector(".lo").onclick = () => {
      F.forEach((f, i) => {
        f.value = soll[i].split("~")[0];
        f.classList.remove("nein");
        f.classList.add("ja");
      });
      out.className = "antwort";
      out.textContent = "So lautet die Lösung.";
    };
  }

  // Weitere Arten von Schritten, zum Beispiel aus pruef-schritte.js: STUNDE.neu("python", {name, pruefbar,
  // html(s), aktiv(el, s, h, gut), tipps(s), folie}). tipps ist nur nötig, wenn jede Aufgabe dieser Art Hilfen hat.
  // folie: Die Seite sieht aus wie eine andere Art. zeichen: Bild neben dem Namen, siehe ZEICHEN in folien.js
  // eigeneHilfe: true, wenn tipps die Texte aus hilfe schon enthält.
  const MEHR = {};

  function neu(art, o) {
    MEHR[art] = o;
    html[art] = o.html;
    NAME[art] = o.name;
    if (o.pruefbar) PRUEFBAR.push(art);
  }

  function aktiv(el, s, h, gut, ort) {
    if (MEHR[s.art]) return MEHR[s.art].aktiv?.(el, s, h, gut, ort);
    if (PROGRAMM[s.art]) {
      const k = el.querySelector(".auf");
      const m = el.querySelector(".quelle");
      const li = [...el.querySelectorAll(".auftraege li")];
      const name = k.textContent;
      k.onclick = async () => {
        k.textContent = "Wird geladen …";
        k.disabled = true;
        try {
          await werkstatt(s.art);
          await WERKSTATT.oeffne({
            schluessel: s.datei ? s.art + "-" + s.datei : ort,
            ...s,
            id: ort,
            standNeu: x => li.forEach((l, i) => l.classList.toggle("ok", !!x.ok[i])),
            gut,
            zu: () => {
              m.textContent = `Deine ${s.art == "web" ? "Webseite" : "Zeichnung"} bleibt erhalten, bis du diese Seite schließt. Zum Aufheben: im Programm bei „Datei“ speichern.`;
            },
          });
        } catch (e) {
          m.textContent =
            "Das Programm konnte nicht geladen werden. Prüfe die Internetverbindung und versuche es noch einmal.";
        }
        k.textContent = name;
        k.disabled = false;
      };
    }
    if (s.art == "luecke") {
      felder(
        el,
        [...el.querySelectorAll("select")],
        [...s.text.matchAll(L)].map(m => klar(m[1])),
        (a, b) => a == b,
        gut,
      );
    }
    if (s.art == "paare") {
      felder(
        el,
        [...el.querySelectorAll("select")],
        s.paare.map(p => klar(p[1])),
        (a, b) => a == b,
        gut,
      );
    }
    if (s.art == "tabelle") {
      felder(
        el,
        [...el.querySelectorAll("input")],
        [...[...(s.kopf || []), ...s.zeilen.flat()].join("|").matchAll(L)].map(m => m[1]),
        s.genau ? genau : h.stimmt,
        gut,
        s.genau && ((w, a) => h.stimmt(w, a)),
      );
    }
    if (s.art == "ordnen") {
      const Z = [...el.querySelectorAll("li")];
      const out = el.querySelector(".antwort");
      const setze = (z, j) =>
        z.querySelectorAll("button").forEach(b => b.setAttribute("aria-pressed", b.dataset.g == j));
      const wahlVon = z => z.querySelector("[aria-pressed=true]")?.dataset.g;
      Z.forEach(z =>
        z.querySelectorAll("button").forEach(
          b =>
            (b.onclick = () => {
              z.className = "";
              setze(z, b.dataset.g);
            }),
        ),
      );
      el.querySelector(".pr").onclick = () => {
        let ok = 0;
        Z.forEach((z, i) => {
          const r = wahlVon(z) == s.dinge[i][1];
          z.className = wahlVon(z) == null ? "" : r ? "ja" : "nein";
          ok += r;
        });
        if (ok == Z.length) {
          out.className = "antwort gut";
          out.textContent = "Alles richtig!";
          gut();
        } else {
          out.className = "antwort falsch";
          out.textContent = `${ok} von ${Z.length} richtig.`;
        }
      };
      el.querySelector(".lo").onclick = () => {
        Z.forEach((z, i) => {
          setze(z, s.dinge[i][1]);
          z.className = "ja";
        });
        out.className = "antwort";
        out.textContent = "So lautet die Lösung.";
      };
    }
    if (s.art == "film") film(el, s);
    if (s.art == "frei") {
      el.querySelector(".druck").onclick = () => print();
      const d = s.zwei && el.querySelector("details");
      if (d)
        d.ontoggle = () => {
          const z = el.querySelector(".frei-zwei");
          z.classList.toggle("mit-loesung", d.open);
          z.dispatchEvent(new Event("toggle")); // damit folien.js die Größe noch einmal anpasst
        };
    }
    if (s.art == "finde") {
      const alle = s.teile.filter(t => t[1]).length;
      const st = el.querySelector(".stand");
      const li = el.querySelector(".gruende");
      let n = 0;
      const zeig = x => (st.textContent = `${n} von ${alle} gefunden. ${x || ""}`);
      zeig();
      el.querySelectorAll(".profil button").forEach(
        (b, i) =>
          (b.onclick = () => {
            if (b.classList.contains("ja")) return;
            const g = s.teile[i][1];
            if (!g) return zeig("Diese Stelle ist in Ordnung. Such weiter!");
            b.classList.add("ja");
            b.setAttribute("aria-pressed", true);
            n++;
            li.insertAdjacentHTML("beforeend", `<li>${g}</li>`);
            zeig(n == alle ? "Super, du hast alles entdeckt!" : "");
            if (n == alle) gut();
          }),
      );
    }
    if (s.art == "werkzeug") WERKZEUGE[s.name].bau(el.querySelector(".wz"), s.daten);
    if (s.kontrolle) {
      const out = el.querySelector(".antwort");
      const lo = el.querySelector(".loesung");
      let n = 0;
      el.querySelector("form").onsubmit = e => {
        e.preventDefault();
        const w = el.querySelector("input").value;
        if (!w.trim()) return;
        if (h.stimmt(w, s.kontrolle.code)) {
          out.className = "antwort gut";
          out.textContent = "Die Kontrollzahl stimmt. Vergleiche jetzt genau.";
          lo.hidden = false;
        } else if (++n < 3) {
          out.className = "antwort falsch";
          out.textContent = "Diese Kontrollzahl passt nicht. Rechne noch einmal nach.";
        } else {
          out.className = "antwort falsch";
          out.textContent = "Schau dir die Lösung an und finde deinen Fehler.";
          lo.hidden = false;
        }
      };
    }
    if (s.art == "memo") {
      const st = el.querySelector(".stand");
      let offen = null;
      let n = 0;
      const zeig = x => (st.textContent = `${n} von ${s.paare.length} Paaren. ${x || ""}`);
      zeig("Klicke immer eine blaue und eine gelbe Karte an.");
      el.querySelectorAll(".memo button").forEach(
        b =>
          (b.onclick = () => {
            if (!offen || offen == b || offen.className == b.className) {
              offen?.setAttribute("aria-pressed", false);
              offen = offen == b ? null : b;
              offen?.setAttribute("aria-pressed", true);
              return;
            }
            if (
              s.paare[offen.dataset.i][offen.className == "a" ? 0 : 1] ==
                s.paare[b.dataset.i][offen.className == "a" ? 0 : 1] ||
              offen.dataset.i == b.dataset.i
            ) {
              n++;
              [offen, b].forEach(k => {
                k.disabled = true;
                k.setAttribute("aria-pressed", false);
              });
              offen = null;
              zeig(n == s.paare.length ? "Alle gefunden!" : "Passt!");
              if (n == s.paare.length) gut();
            } else {
              offen.setAttribute("aria-pressed", false);
              offen = null;
              zeig("Das passt nicht zusammen.");
            }
          }),
      );
    }
  }

  const zeit = k => k.schritte.reduce((n, s) => n + (s.zusatz ? 0 : s.min || 0), 0);
  const start = k =>
    `<p class="gross-text">${k.start}</p><div class="material"><div><p><b>Zeit:</b> etwa ${zeit(k)} Minuten</p>${k.material ? `<p><b>Du brauchst:</b> ${k.material}</p>` : ""}${k.arbeitsblatt ? `<p><a class="laden" href="arbeitsblaetter/${k.arbeitsblatt}.pdf" target="_blank" rel="noopener">${k.blattname || "Arbeitsblatt"} öffnen (PDF)</a></p><p class="quelle">${k.blatttext || "Fülle es mit dem Stift auf dem Tablet aus oder drucke es. Speichere es am Ende in deinen Dateien."}</p>` : ""}</div>${k.arbeitsblatt ? `<figure><img src="arbeitsblaetter/${k.arbeitsblatt}.svg" alt="QR-Code: ${k.blattname || "Arbeitsblatt"}" width="150" height="150"><figcaption>Mit dem Tablet scannen</figcaption></figure>` : ""}</div>`;

  // h enthält frage und aktiv (einzelne Aufgabe) und stimmt (Antwort vergleichen) aus fragen.js
  return {
    neu,
    misch,
    anzahl,
    start,

    folien(k, h) {
      const pflicht = k.schritte.filter(s => !s.zusatz).length;
      return k.schritte.flatMap((s, i) => {
        const f = {
          art: s.art == "auftrag" && s.name ? "programm" : MEHR[s.art]?.folie || s.art,
          name:
            s.wort ||
            (s.art != "werkzeug" && s.name) ||
            (/video|film/.test(s.art) && s.zusatz ? "Schau dir an" : wort(s)),
          zeichen: s.zeichen || MEHR[s.art]?.zeichen,
          titel: s.titel,
          info: s.info,
          stopp: s.stopp,
          figur: s.figur || (s.art != "spiel" && !s.bild && k.figur),
          min: s.min,
          zusatz: s.zusatz,
          g: "s" + i,
          anker: String(i + 1),
          pdf: s.blatt && k.arbeitsblatt,
          pdfName: k.blattname,
          zaehl: s.zusatz ? "" : `Schritt ${i + 1} von ${pflicht}`,
          kurz: "Schritt " + (i + 1),
        };
        if (s.blatt) {
          const blatt = `${s.wort || k.blattname || "Arbeitsblatt"}, Aufgabe ${s.blatt}`;
          f.name = s.art == "blatt" ? blatt : `${wort(s)} und ${blatt}`;
        }
        if (!s.aufgaben) {
          return {
            ...f,
            key: i,
            pruefbar: PRUEFBAR.includes(s.art),
            html: html[s.art](s),
            tipps: tipps(s, h),
            aktiv: (el, gut) => aktiv(el, s, h, gut, k.titel + i),
          };
        }
        // Mehrere Aufgaben in einem Schritt: jede bekommt eine eigene Seite
        const n = s.aufgaben.length;
        return s.aufgaben.map((a, j) => ({
          ...f,
          teil: j + 1,
          von: n,
          anker: i + 1 + (j ? "." + (j + 1) : ""),
          stopp: j == n - 1 ? s.stopp : "",
          key: i + "." + j,
          pruefbar: true,
          sperre: s.art == "schloesser",
          tipps: [...(s.hilfe || []), ...h.tipps(a)],
          html:
            h.frage(a, i + "-" + j) + (s.ende && j == n - 1 ? `<p class="ende" hidden>${s.ende}</p>` : ""),
          aktiv: (el, gut) =>
            h.aktiv(el.querySelector(".q"), a, () => {
              const e = el.querySelector(".ende");
              if (e) e.hidden = false;
              gut();
            }),
        }));
      });
    },
  };
})();
