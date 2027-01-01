/* Die Spiele von Modul 2.3.1 (Kein Hahn kräht), erster Teil: vom Schuhkarton bis zum Formular. Die Spiele zu den Abfragen stehen
   in werkzeuge-2-3-1-abfragen.js, das Aussehen in css/abe-werkzeuge.css. Bausteine k: siehe spielkasten.js.

   schuhkarton      Zettel im Karton suchen, danach dieselben Fragen an die Datenbank
                    { zettel: [["Mo 4:40 Uhr", "Marienplatz", "Die Tür geht auf."]], fragen: [["Wo gab es …?", 1, "SELECT …"]] }
                    Die Zahl ist die Nummer des richtigen Zettels, gezählt ab 1
   gleichzeitig     Zwei speichern zur selben Zeit, einmal in einer Datei, einmal mit DBMS. Ohne Angaben
   zerlegen         Eine Angabe mit der Schere in einzelne Felder zerlegen und benennen
                    { runden: [{ text: "Else|Elster|Nestgasse|7a", namen: ["Vorname", …], falsch: { "Am~Futterplatz": "…" }, satz }] }
                    | ist ein richtiger Schnitt, ~ ein Leerzeichen, an dem man nicht schneiden darf
   objektkarte      Werte aus einem Text in die Objektkarte einsetzen
                    { klasse: "HINWEIS", attribute: ["Tag", …], runden: [{ name: "hinweis7", text: "Am [15. Juni|Tag|15.06.2026] …", satz }] }
                    [Text|-] ist eine Angabe, für die es kein Attribut gibt
   foerderband      Werte in das Fach mit dem passenden Datentyp legen: { typen: ["Text", …], dinge: [["01067", "Text", "Grund"]] }
   schluesselsuche  Welche Spalte taugt als Primärschlüssel?
                    { runden: [{ titel, spalten, zeilen, richtig: 0 oder -1 für „keine“, warum: { 1: "…" }, satz }] }
   zeigdrauf        Auf Teile einer Tabelle oder eines Formulars zeigen
                    { tabelle: { name, spalten, zeilen } oder html: "… data-p='titel' …", fragen: [["Zeig auf …", "datensatz", "Erklärung"]] }
                    Teile einer Tabelle: name, attribut, datensatz, wert, schluessel
   murks            Fehler in einem Formular oder Bericht finden
                    { html: "… data-m='a' …", stellen: { a: "Erklärung" }, gut: { b: "Das ist in Ordnung, weil …" }, satz } */
const DATENSPIEL = {
  kopf: n => `bilder/daten/kopf-${n}.svg`,
  wackel(e) {
    e.classList.remove("dz-wackel");
    void e.offsetWidth;
    e.classList.add("dz-wackel");
  },
  // Ein paar Spiele rechnen mit der echten Datenbank aus js/daten
  mit(el, f) {
    DATENSTAND.lade()
      .then(() => el.isConnected && f(DATEN))
      .catch(e => {
        console.error(e);
        el.querySelector(".satz").textContent =
          "Hier fehlt gerade die Internetverbindung. Lade die Seite später noch einmal.";
      });
  },
  // SQL in Farben, sobald der Kern geladen ist
  sql: t => `<pre class="dz-sql">${DATEN.farben(t)}</pre>`,
  tafel: (spalten, zeilen, name) =>
    `<table class="dz-tafel">${name ? `<caption>${name}</caption>` : ""}<thead><tr>${spalten.map((s, i) => `<th scope="col" data-s="${i}">${s}</th>`).join("")}</tr></thead><tbody>${zeilen.map((z, n) => `<tr data-z="${n}">${z.map((w, i) => `<td data-s="${i}">${w}</td>`).join("")}</tr>`).join("")}</tbody></table>`,
};

/* ---------- Der Schuhkarton ---------- */
SPIELKASTEN("dz", "schuhkarton", {
  titel: "Der Schuhkarton",
  tipps: () => [
    "Die Zettel liegen übereinander. Tippe einen an, dann kannst du ihn rechts lesen.",
    "Achte auf Uhrzeit und Ort, die stehen immer oben auf dem Zettel.",
  ],
  bau(el, d, gut, k) {
    const Z = d.zettel,
      F = d.fragen;
    let i = 0,
      offen = -1,
      los = 0,
      dauer = 0;
    // Feste Plätze, die trotzdem unordentlich aussehen
    let saat = 11;
    const wurf = (a, b) => {
      saat = (saat * 1103515245 + 12345) & 0x7fffffff;
      return a + (saat % 1000) / (1000 / (b - a));
    };
    el.innerHTML = `<p class="dz-frage"></p><div class="dz-wuehlen"><div class="dz-karton" role="group" aria-label="Schuhkarton voller Zettel">${Z.map(
      ([wann, wo], n) => {
        const x = ((n * 37) % 100) * 0.72 + wurf(-3, 3),
          y = Math.floor((n * 37) / 100) * 11 + wurf(0, 12);
        return `<button type="button" data-n="${n}" style="left:${Math.max(0, Math.min(72, x)).toFixed(1)}%;top:${Math.max(0, Math.min(64, y)).toFixed(1)}%;rotate:${wurf(-22, 22).toFixed(0)}deg"><b>${wann}</b>${wo.replace("nmarkt", "n&shy;markt")}</button>`;
      },
    ).join(
      "",
    )}</div><aside class="dz-lesen"><p>Tippe einen Zettel an.</p></aside></div>${k.fuss(F.length * 2, "")}`;
    const q = s => el.querySelector(s);
    const frage = () => {
      q(".dz-frage").innerHTML = `<b>Abe fragt:</b> ${F[i][0]}`;
      offen = -1;
      los = performance.now();
      q(".dz-lesen").innerHTML = "<p>Tippe einen Zettel an.</p>";
      k.melde("Die Uhr läuft. Such den richtigen Zettel!");
    };
    q(".dz-karton").onclick = e => {
      const b = e.target.closest("button");
      if (!b) return;
      offen = +b.dataset.n;
      el.querySelectorAll(".dz-karton button").forEach(x => x.classList.toggle("dz-vorn", x == b));
      const [wann, wo, was] = Z[offen];
      q(".dz-lesen").innerHTML =
        `<div class="dz-zettel"><b>${wann}, ${wo}</b><p>${was}</p></div><button type="button" class="dz-der">Das ist er!</button>`;
    };
    q(".dz-lesen").onclick = e => {
      if (!e.target.closest(".dz-der")) return;
      if (offen != F[i][1] - 1) {
        DATENSPIEL.wackel(q(".dz-zettel"));
        return k.melde("Das ist nicht der gesuchte Zettel. Weiter wühlen!", "nein");
      }
      dauer += (performance.now() - los) / 1000;
      k.stand(++i);
      if (i < F.length) {
        k.melde("Gefunden!", "ja");
        return k.warte(700, frage);
      }
      k.melde(
        `Geschafft! Für ${F.length} Fragen hast du ${Math.max(2, Math.round(dauer))} Sekunden gewühlt.`,
        "ja",
      );
      k.weiter("Dieselben Fragen an Debbie", () => DATENSPIEL.mit(el, debbie));
    };
    const debbie = D => {
      const bank = new D.Bank({
        tabellen: [
          {
            name: "ZETTEL",
            felder: ["Nr AutoWert schluessel", "Wann Text", "Ort Text", "Gesehen Text"],
            zeilen: Z.map((z, n) => [n + 1, ...z]),
          },
        ],
      });
      let da = 0,
        schnell = 0;
      q(".dz-frage").innerHTML =
        `<img src="${DATENSPIEL.kopf("debbie")}" alt="">Alle Zettel stehen jetzt in einer Tabelle. Tippe auf eine Frage.`;
      q(".dz-wuehlen").outerHTML =
        `<div class="dz-fragen">${F.map((f, n) => `<button type="button" data-f="${n}">${f[0]}</button>`).join("")}</div><div class="dz-rolle">${DATENSPIEL.tafel(
          ["Nr", "Wann", "Ort", "Gesehen"],
          Z.map((z, n) => [n + 1, ...z]),
        )}</div>`;
      k.melde("");
      q(".dz-fragen").onclick = e => {
        const b = e.target.closest("button");
        if (!b || b.disabled) return;
        const f = F[+b.dataset.f];
        // Wirklich gemessen: dieselbe Abfrage hundertmal, geteilt durch hundert
        const t = performance.now();
        let E;
        for (let n = 0; n < 100; n++) E = D.sql(bank, f[2]);
        const s = (performance.now() - t) / 1e5;
        schnell += s;
        b.disabled = true;
        b.classList.add("ja");
        el.querySelectorAll(".dz-tafel tr").forEach(r => r.classList.remove("an"));
        E.herkunft.forEach(h => {
          const r = q(`.dz-tafel tr[data-z="${h}"]`);
          r.classList.add("an");
          r.scrollIntoView({ block: "nearest" });
        });
        k.stand(F.length + ++da);
        const zahl = x =>
          x.toLocaleString("de-DE", { maximumSignificantDigits: 1, maximumFractionDigits: 6 });
        if (da < F.length) return k.melde(`Antwort nach ${zahl(s)} Sekunden.`, "ja");
        k.melde(
          `Du: ${Math.max(2, Math.round(dauer))} Sekunden. Debbie: ${zahl(schnell)} Sekunden. Und sie könnte das auch bei einer Million Zetteln.`,
          "ja",
        );
        gut();
      };
    };
    frage();
  },
});

/* ---------- Zwei Detektive, eine Datei ---------- */
SPIELKASTEN("dz", "gleichzeitig", {
  titel: "Zwei Detektive, eine Datei",
  tipps: () => [
    "Wer eine Datei öffnet, sieht eine Kopie. Was andere danach speichern, steht darin nicht.",
    "Beim Speichern wird die alte Datei durch die Kopie ersetzt. Überlege, was in Annas Kopie steht und was nicht.",
    "Ein DBMS schickt nie eine ganze Datei zurück. Es trägt jede Änderung einzeln ein, eine nach der anderen.",
  ],
  bau(el, d, gut, k) {
    const ALT = ["1 Die Tür geht auf", "2 Jemand packt den Koffer"];
    const [A3, A4] = ["3 Federn am Gleis", "4 Lautes Gähnen"];
    const R = [
      {
        titel: "Eine gemeinsame Textdatei",
        mitte: "hinweise.txt",
        start: { m: ALT, l: null, r: null },
        schritte: [
          ["Abe öffnet die Datei", s => (s.l = [...s.m])],
          ["Anna öffnet sie auch", s => (s.r = [...s.m])],
          ["Abe schreibt Hinweis 3 dazu und speichert", s => ((s.l = [...s.l, A3]), (s.m = [...s.l]))],
        ],
        frage: "Jetzt schreibt Anna Hinweis 4 dazu und speichert. Was steht danach in der Datei?",
        wahl: ["Hinweis 1, 2, 3 und 4", "*Hinweis 1, 2 und 4", "Hinweis 1, 2 und 3"],
        ende: s => ((s.r = [...s.r, A4]), (s.m = [...s.r])),
        satz: "Abes Hinweis 3 ist weg! Annas Kopie war älter, und beim Speichern hat sie alles ersetzt.",
      },
      {
        titel: "Dieselben Hinweise in der Datenbank",
        mitte: "Debbie (DBMS)",
        start: { m: ALT, l: [], r: [] },
        schritte: [
          ["Abe schickt Hinweis 3 los", s => (s.l = [A3])],
          ["Anna schickt im selben Moment Hinweis 4 los", s => (s.r = [A4])],
        ],
        frage: "Beide kommen gleichzeitig bei Debbie an. Was steht danach in der Datenbank?",
        wahl: ["Hinweis 1, 2 und 4", "Hinweis 1, 2 und 3", "*Hinweis 1, 2, 3 und 4"],
        ende: s => (s.m = [...s.m, A3, A4]),
        satz: "Debbie nimmt eine Änderung nach der anderen an. Nichts geht verloren.",
      },
      {
        titel: "Der letzte Platz im Boot",
        mitte: "Debbie (DBMS)",
        start: { m: ["Boot zur Insel", "noch 1 Platz frei"], l: [], r: [] },
        schritte: [
          [
            "Beide tippen gleichzeitig auf „Buchen“",
            s => ((s.l = ["Ein Platz, bitte!"]), (s.r = ["Ein Platz, bitte!"])),
          ],
        ],
        frage: "Was macht ein gutes DBMS?",
        wahl: [
          "Beide bekommen den Platz",
          "*Eine Buchung klappt, die andere wird abgelehnt",
          "Beide werden abgelehnt",
        ],
        ende: s => ((s.m = ["Boot zur Insel", "ausgebucht"]), (s.l = ["Gebucht!"]), (s.r = ["Leider voll."])),
        satz: "Auch hier gilt: einer nach dem anderen. Sonst säßen am Ende zwei auf einem Platz.",
      },
    ];
    let i = 0,
      fehler = 0;
    el.innerHTML = `<div class="dz-zugleich"></div>${k.fuss(R.length, "")}`;
    const q = s => el.querySelector(s);
    const liste = (L, leer) =>
      L ? `<ul>${L.map(z => `<li>${z}</li>`).join("")}</ul>` : `<p class="dz-aus">${leer}</p>`;
    const runde = () => {
      const r = R[i];
      const s = structuredClone(r.start);
      let n = 0;
      const male = neu => {
        q(".dz-zugleich").innerHTML =
          `<h3>${r.titel}</h3><div class="dz-drei"><div class="dz-pult"><img src="${DATENSPIEL.kopf("abe")}" alt=""><b>Abe</b><div class="dz-schirm">${liste(s.l, "Datei ist zu")}</div></div><div class="dz-pult dz-mitte"><img src="${i ? DATENSPIEL.kopf("debbie") : "bilder/daten/datei.svg"}" alt=""><b>${r.mitte}</b><div class="dz-schirm${neu ? " neu" : ""}">${liste(s.m)}</div></div><div class="dz-pult"><img src="${DATENSPIEL.kopf("anna")}" alt=""><b>Anna</b><div class="dz-schirm">${liste(s.r, "Datei ist zu")}</div></div></div><div class="dz-tun">${n < r.schritte.length ? `<button type="button" class="dz-los">${r.schritte[n][0]}</button>` : ""}</div>`;
        const b = q(".dz-los");
        if (b)
          b.onclick = () => {
            r.schritte[n++][1](s);
            male(n == 3);
            if (n == r.schritte.length) frage();
            k.passt();
          };
      };
      const frage = () => {
        k.melde(r.frage);
        q(".dz-tun").innerHTML =
          `<div class="sp-wahl">${r.wahl.map((w, j) => `<button type="button" data-w="${j}">${w.replace(/^\*/, "")}</button>`).join("")}</div>`;
        q(".dz-tun").onclick = e => {
          const b = e.target.closest("[data-w]");
          if (!b || b.disabled) return;
          if (!r.wahl[+b.dataset.w].startsWith("*")) {
            fehler++;
            b.disabled = true;
            b.classList.add("nein");
            return k.melde(`Das nicht. ${r.frage}`, "nein");
          }
          r.ende(s);
          n = r.schritte.length;
          male(true);
          k.stand(++i);
          if (i < R.length) {
            k.melde(r.satz, "ja");
            return k.weiter("Weiter", runde);
          }
          k.melde(`${r.satz} ${k.sterne(1 - fehler / 4)}`, "ja");
          gut();
        };
      };
      male();
      k.melde("Tippe auf den Knopf und schau, was passiert.");
    };
    runde();
  },
});

/* ---------- Mit der Schere durch den Zettel ---------- */
SPIELKASTEN("dz", "zerlegen", {
  titel: "Mit der Schere durch den Zettel",
  tipps: () => [
    "Schneide überall dort, wo eine neue Angabe beginnt. Was nur zusammen einen Sinn ergibt, bleibt zusammen.",
    "Frag dich bei jedem Stück: Möchte ich danach einmal suchen oder sortieren? Dann braucht es ein eigenes Feld.",
  ],
  bau(el, d, gut, k) {
    const R = d.runden;
    let i = 0,
      fehler = 0,
      schnitte = 0;
    el.innerHTML = `<div class="dz-schneiden"></div>${k.fuss(R.length, "")}`;
    const q = s => el.querySelector(s);
    const SCHERE =
      '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="6" cy="6" r="3"/><circle cx="18" cy="6" r="3"/><path d="m8 8.5 8 12M16 8.5l-8 12"/></svg>';
    const runde = () => {
      const r = R[i];
      // Stücke: { t: Text, zu: false = hier darf man nicht schneiden }
      const T = r.text.split(/([|~])/);
      const worte = T.filter((_, j) => j % 2 == 0);
      const naht = T.filter((_, j) => j % 2); // | oder ~
      const offen = new Set(naht.flatMap((n, j) => (n == "|" ? [j] : [])));
      const da = new Set();
      schnitte += offen.size;
      const male = () => {
        let h = '<div class="dz-stueck">';
        worte.forEach((w, j) => {
          h += `<span>${w}</span>`;
          if (j == naht.length) return;
          h += da.has(j)
            ? '</div><div class="dz-stueck">'
            : offen.size > da.size
              ? `<button type="button" data-j="${j}" aria-label="Zwischen ${w} und ${worte[j + 1]} schneiden">${SCHERE}</button>`
              : "<span>&nbsp;</span>";
        });
        q(".dz-schneiden").innerHTML =
          `<div class="dz-streifen">${h}</div></div><div class="dz-namen"></div>`;
      };
      const benenne = () => {
        const S = el.querySelectorAll(".dz-stueck");
        let n = 0;
        q(".dz-namen").innerHTML = `<div class="sp-wahl">${k
          .misch(r.namen.map((_, j) => j))
          .map(j => `<button type="button" data-n="${j}">${r.namen[j]}</button>`)
          .join("")}</div>`;
        const zeige = () => S.forEach((s, j) => s.classList.toggle("dran", j == n));
        zeige();
        k.melde("Gut geschnitten! Wie heißt das gelbe Feld?", "ja");
        q(".dz-namen").onclick = e => {
          const b = e.target.closest("button");
          if (!b || b.disabled) return;
          if (+b.dataset.n != n) {
            fehler++;
            DATENSPIEL.wackel(b);
            return k.melde(`„${S[n].textContent.trim()}“ ist nicht „${b.textContent}“.`, "nein");
          }
          b.disabled = true;
          b.classList.add("ja");
          S[n].insertAdjacentHTML("beforeend", `<b>${r.namen[n]}</b>`);
          n++;
          zeige();
          if (n < S.length) return k.melde("Passt. Und das nächste?", "ja");
          k.stand(++i);
          if (i < R.length) {
            k.melde(r.satz, "ja");
            return k.weiter("Nächster Zettel", runde);
          }
          k.melde(`${r.satz} ${k.sterne(1 - fehler / (schnitte * 1.5))}`, "ja");
          gut();
        };
        k.passt();
      };
      male();
      k.melde(`${offen.size} Schnitte sind nötig. Tippe auf die Scheren.`);
      q(".dz-schneiden").onclick = e => {
        const b = e.target.closest("[data-j]");
        if (!b) return;
        const j = +b.dataset.j;
        if (!offen.has(j)) {
          fehler++;
          DATENSPIEL.wackel(b);
          const paar = `${worte[j]}~${worte[j + 1]}`;
          return k.melde(
            r.falsch?.[paar] ||
              `„${worte[j]} ${worte[j + 1]}“ gehört zusammen. Getrennt ergibt das keinen Sinn.`,
            "nein",
          );
        }
        da.add(j);
        male();
        if (da.size < offen.size)
          return k.melde(
            `Schnipp! Noch ${offen.size - da.size == 1 ? "ein Schnitt" : offen.size - da.size + " Schnitte"}.`,
            "ja",
          );
        benenne();
      };
      k.passt();
    };
    runde();
  },
});

/* ---------- Die Objektkarte ausfüllen ---------- */
SPIELKASTEN("dz", "objektkarte", {
  titel: "Was steht wo?",
  tipps: () => [
    "Rechts ist immer ein Attribut gelb. Such links die Angabe, die dazu passt, und tippe sie an.",
    "Nicht alles auf dem Zettel gehört in die Datenbank. Manches ist nur Geplauder.",
  ],
  bau(el, d, gut, k) {
    const R = d.runden,
      A = d.attribute;
    let i = 0,
      fehler = 0;
    el.innerHTML = `<div class="dz-karten"></div>${k.fuss(R.length, "")}`;
    const q = s => el.querySelector(s);
    const runde = () => {
      const r = R[i];
      let n = 0;
      const werte = {};
      const text = r.text.replace(
        /\[([^|\]]+)\|([^|\]]+)(?:\|([^\]]+))?\]/g,
        (m, t, a, w) =>
          `<button type="button" data-a="${a}" data-w="${(w || t).replace(/"/g, "&quot;")}">${t}</button>`,
      );
      q(".dz-karten").innerHTML =
        `<div class="dz-notiz"><p>${text}</p></div><div class="dz-objekt"><b>${r.name}: ${d.klasse}</b><ul></ul></div>`;
      const male = () =>
        (q(".dz-objekt ul").innerHTML = A.map(
          (a, j) => `<li class="${j == n ? "dran" : ""}">${a} = <span>${werte[a] ?? ""}</span></li>`,
        ).join(""));
      male();
      k.melde(`Such auf dem Zettel den Wert für <b>${A[0]}</b>.`);
      q(".dz-notiz").onclick = e => {
        const b = e.target.closest("button");
        if (!b || b.disabled || n >= A.length) return;
        const a = b.dataset.a;
        if (a != A[n]) {
          fehler++;
          DATENSPIEL.wackel(b);
          return k.melde(
            a == "-"
              ? `„${b.textContent}“ ist nett zu wissen, hilft bei dem Fall aber niemandem. Dafür gibt es kein Attribut.`
              : `„${b.textContent}“ gehört zu <b>${a}</b>. Gesucht ist gerade <b>${A[n]}</b>.`,
            "nein",
          );
        }
        b.disabled = true;
        b.classList.add("ja");
        werte[a] = b.dataset.w;
        n++;
        male();
        if (n < A.length) return k.melde(`Passt. Jetzt der Wert für <b>${A[n]}</b>.`, "ja");
        k.stand(++i);
        if (i < R.length) {
          k.melde(r.satz, "ja");
          return k.weiter("Nächster Zettel", runde);
        }
        k.melde(`${r.satz} ${k.sterne(1 - fehler / (R.length * A.length))}`, "ja");
        gut();
      };
      k.passt();
    };
    runde();
  },
});

/* ---------- Das Förderband ---------- */
SPIELKASTEN("dz", "foerderband", {
  titel: "Tabeas Förderband",
  tipps: () => [
    "Frag zuerst: Kann man damit rechnen? Wenn nicht, ist es meistens Text, auch wenn es aus Ziffern besteht.",
    "Postleitzahl, Telefonnummer und Hausnummer sind Text. Niemand zählt zwei Telefonnummern zusammen.",
  ],
  bau(el, d, gut, k) {
    const Q = k.misch(d.dinge);
    const BILD = {
      Text: "Abc",
      "Ganze Zahl": "42",
      Kommazahl: "1,5",
      Währung: "€",
      Datum: "15.6.",
      Uhrzeit: "4:40",
      "Ja/Nein": "✓",
    };
    let i = 0,
      fehler = 0,
      erst = true;
    el.innerHTML = `<div class="dz-band"><div class="dz-kiste" aria-live="polite"></div><i></i></div><div class="dz-faecher">${d.typen.map(t => `<button type="button" data-t="${t}"><span>${BILD[t]}</span><b>${t.replace("mmaz", "mma&shy;z")}</b><small>0</small></button>`).join("")}</div>${k.fuss(Q.length, "In welches Fach gehört das?")}`;
    const q = s => el.querySelector(s);
    const zeige = () => {
      const b = q(".dz-kiste");
      b.innerHTML = `${Q[i][3] ? `<small>${Q[i][3]}</small>` : ""}<b>${Q[i][0]}</b>`;
      b.classList.remove("kommt");
      void b.offsetWidth;
      b.classList.add("kommt");
      erst = true;
    };
    q(".dz-faecher").onclick = e => {
      const b = e.target.closest("button");
      if (!b || i >= Q.length) return;
      const [wert, typ, warum] = Q[i];
      if (b.dataset.t != typ) {
        if (erst) fehler++;
        erst = false;
        DATENSPIEL.wackel(q(".dz-kiste"));
        return k.melde(warum || `„${wert}“ passt nicht zu ${b.dataset.t}.`, "nein");
      }
      const z = b.querySelector("small");
      z.textContent = +z.textContent + 1;
      b.classList.remove("satt");
      void b.offsetWidth;
      b.classList.add("satt");
      k.stand(++i);
      if (i < Q.length) {
        k.melde(erst ? "Passt!" : `Jetzt passt es. ${warum || ""}`, "ja");
        return zeige();
      }
      q(".dz-kiste").innerHTML = "<b>Feierabend!</b>";
      k.melde(
        `${Q.length - fehler} von ${Q.length} auf Anhieb im richtigen Fach. ${k.sterne(1 - fehler / Q.length)}`,
        "ja",
      );
      gut();
    };
    zeige();
  },
});

/* ---------- Primo sucht den Schlüssel ---------- */
SPIELKASTEN("dz", "schluesselsuche", {
  titel: "Primo sucht den Schlüssel",
  tipps: () => [
    "Lies eine Spalte von oben nach unten. Kommt ein Wert zweimal vor, taugt sie nicht als Schlüssel.",
    "Denk auch an später: Könnte der Wert bei einem neuen Datensatz noch einmal vorkommen oder sich ändern?",
    "Taugt keine Spalte, legt man eine neue mit laufender Nummer an. Der Datentyp dafür heißt AutoWert.",
  ],
  bau(el, d, gut, k) {
    const R = d.runden;
    let i = 0,
      fehler = 0;
    el.innerHTML = `<div class="dz-suche"></div>${k.fuss(R.length, "")}`;
    const q = s => el.querySelector(s);
    const runde = () => {
      const r = R[i];
      const male = (spalten, zeilen) =>
        (q(".dz-suche").innerHTML = `<div class="dz-rolle">${DATENSPIEL.tafel(
          spalten.map((s, j) => `<button type="button" data-k="${j}">${s}</button>`),
          zeilen,
          r.titel,
        )}</div><button type="button" class="dz-keine" data-k="-1">Keine Spalte taugt dafür</button>`);
      male(r.spalten, r.zeilen);
      k.melde("Welche Spalte macht jede Zeile eindeutig? Tippe auf ihren Namen.");
      const sieg = () => {
        el.querySelectorAll(".dz-suche button").forEach(b => (b.disabled = true));
        k.stand(++i);
        if (i < R.length) {
          k.melde(r.satz, "ja");
          return k.weiter("Nächste Tabelle", runde);
        }
        k.melde(`${r.satz} ${k.sterne(1 - fehler / (R.length * 1.5))}`, "ja");
        gut();
      };
      q(".dz-suche").onclick = e => {
        const b = e.target.closest("[data-k]");
        if (!b || b.disabled) return;
        const s = +b.dataset.k;
        el.querySelectorAll(".dz-tafel td").forEach(t => t.classList.remove("rot", "gruen"));
        if (s == r.richtig) {
          if (s < 0) {
            r.zeilen = r.zeilen.map((z, n) => [n + 1, ...z]);
            male(["Nr", ...r.spalten], r.zeilen);
          }
          const sp = Math.max(0, s);
          el.querySelectorAll(`.dz-tafel td[data-s="${sp}"]`).forEach(t => t.classList.add("gruen"));
          q(`.dz-tafel [data-k="${sp}"]`).classList.add("ja");
          return sieg();
        }
        fehler++;
        if (s < 0) {
          DATENSPIEL.wackel(b);
          return k.melde(
            "Doch, eine passt. Such die Spalte, in der wirklich nichts doppelt vorkommen kann.",
            "nein",
          );
        }
        const W = r.zeilen.map(z => String(z[s]));
        const doppelt = W.find((w, n) => w && W.indexOf(w) != n);
        const leer = W.some(w => !w);
        el.querySelectorAll(`.dz-tafel td[data-s="${s}"]`).forEach((t, n) => {
          if (leer && !doppelt ? !W[n] : W[n] == doppelt) t.classList.add("rot");
        });
        k.melde(
          r.warum?.[s] ||
            (doppelt
              ? `„${doppelt}“ steht mehrmals da. Welche Zeile wäre dann gemeint?`
              : "Hier fehlt ein Wert. Ein Schlüssel darf nie leer sein."),
          "nein",
        );
      };
      k.passt();
    };
    runde();
  },
});

/* ---------- Zeig drauf! ---------- */
SPIELKASTEN("dz", "zeigdrauf", {
  titel: "Zeig drauf!",
  tipps: d => [
    d.tipp || "Lies die Frage genau: Ein Datensatz ist eine ganze Zeile, ein Attributwert nur eine Zelle.",
  ],
  bau(el, d, gut, k) {
    const F = d.fragen;
    let i = 0,
      fehler = 0;
    el.innerHTML = `<p class="dz-frage"></p><div class="dz-zeigen">${d.tabelle ? `<div class="dz-rolle">${DATENSPIEL.tafel(d.tabelle.spalten, d.tabelle.zeilen, d.tabelle.name)}</div>` : d.html}</div>${k.fuss(F.length, "")}`;
    const q = s => el.querySelector(s);
    if (d.tabelle) {
      q("caption").dataset.p = "name";
      el.querySelectorAll("th").forEach(
        (t, j) => (t.dataset.p = "attribut" + (j == (d.tabelle.schluessel || 0) ? " schluessel" : "")),
      );
      el.querySelectorAll("td").forEach(
        t =>
          (t.dataset.p =
            "wert datensatz" + (+t.dataset.s == (d.tabelle.schluessel || 0) ? " schluessel" : "")),
      );
    }
    const P = [...el.querySelectorAll("[data-p]")];
    P.forEach(p => {
      p.tabIndex = 0;
      p.setAttribute("role", "button");
    });
    const frage = () => (q(".dz-frage").innerHTML = F[i][0]);
    const heb = (p, was) => {
      P.forEach(x => x.classList.remove("an"));
      if (was == "datensatz") p.parentElement.querySelectorAll("td").forEach(x => x.classList.add("an"));
      else if (was == "schluessel")
        P.filter(x => x.dataset.s == p.dataset.s).forEach(x => x.classList.add("an"));
      else p.classList.add("an");
    };
    let pause = false;
    const tippe = p => {
      if (!p || pause || i >= F.length) return;
      const [, was, satz] = F[i];
      const L = p.dataset.p.split(" ");
      if (!L.includes(was)) {
        fehler++;
        DATENSPIEL.wackel(p);
        const ist =
          d.namen?.[L[0]] ||
          {
            name: "der Name der Tabelle",
            attribut: "der Name einer Spalte, also ein Attribut",
            wert: "ein Attributwert",
          }[L[0]];
        return k.melde(`Das ist ${ist || "etwas anderes"}.`, "nein");
      }
      heb(p, was);
      k.stand(++i);
      if (i < F.length) {
        k.melde(satz, "ja");
        pause = true;
        return k.weiter("Weiter", () => {
          pause = false;
          P.forEach(x => x.classList.remove("an"));
          k.melde("");
          frage();
        });
      }
      k.melde(`${satz} ${k.sterne(1 - fehler / F.length)}`, "ja");
      gut();
    };
    const Z = q(".dz-zeigen");
    Z.onclick = e => {
      e.preventDefault();
      tippe(e.target.closest("[data-p]"));
    };
    Z.onkeydown = e => {
      if (e.key != "Enter" && e.key != " ") return;
      e.preventDefault();
      tippe(e.target.closest("[data-p]"));
    };
    frage();
  },
});

/* ---------- Murks finden ---------- */
SPIELKASTEN("dz", "murks", {
  titel: "Murks finden",
  tipps: d => d.tipps || ["Geh von oben nach unten durch und tippe auf alles, was dich stören würde."],
  bau(el, d, gut, k) {
    const S = Object.keys(d.stellen);
    const da = new Set();
    let fehler = 0;
    el.innerHTML = `<div class="dz-murks"><div class="dz-blatt">${d.html}</div><ol class="dz-funde">${S.map(() => "<li>?</li>").join("")}</ol></div>${k.fuss(S.length, `Hier stecken ${S.length} Fehler. Tippe darauf.`)}`;
    const q = s => el.querySelector(s);
    const P = [...el.querySelectorAll("[data-m]")];
    P.forEach(p => {
      p.tabIndex = 0;
      p.setAttribute("role", "button");
    });
    const tippe = p => {
      if (!p || da.has(p.dataset.m)) return;
      const m = p.dataset.m;
      if (!d.stellen[m]) {
        fehler++;
        DATENSPIEL.wackel(p);
        return k.melde(d.gut?.[m] || "Das ist in Ordnung.", "nein");
      }
      p.classList.add("rot");
      const li = q(".dz-funde").children[da.size];
      li.textContent = d.stellen[m];
      li.classList.add("da");
      da.add(m);
      k.stand(da.size);
      if (da.size < S.length)
        return k.melde(
          `Erwischt! Noch ${S.length - da.size == 1 ? "ein Fehler" : S.length - da.size + " Fehler"}.`,
          "ja",
        );
      k.melde(`${d.satz || "Alles gefunden."} ${k.sterne(1 - fehler / S.length)}`, "ja");
      gut();
    };
    const B = q(".dz-blatt");
    B.onclick = e => {
      e.preventDefault();
      tippe(e.target.closest("[data-m]"));
    };
    B.onkeydown = e => {
      if (e.key != "Enter" && e.key != " ") return;
      e.preventDefault();
      tippe(e.target.closest("[data-m]"));
    };
  },
});
