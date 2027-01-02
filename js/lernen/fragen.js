/* Einzelne Aufgaben zeichnen, prüfen und Hilfen dazu geben. Genutzt von lernen.js, stunde.js und pruefungen.js.

   Eine Aufgabe ist [Frage, Lösung, Lösungsweg, Tipps]. Die Tipps (Liste) dürfen fehlen.
   Beginnt die Frage mit einem Bild oder einem Stück Code, steht es links und die Frage rechts daneben.
   <div class="bl-code" data-welt="raster">vorwaerts()</div> zeigt Python als Bausteine (js/bloecke/aufgabe.js).

   Lösung als Liste = Auswahl, zum Beispiel ["Zeile", "*Spalte", "Zelle"]. Vor der richtigen Antwort steht *.
   Sind es nur Buchstaben von A bis F, werden die Knöpfe klein und das Bild groß.
   Potenzen schreibt man in der Auswahl als 2^x, 2^(x − 1) oder (x − 5)^2.
   Lösung als Text = Eingabefeld, zum Beispiel "1/2~0,5". Mehrere erlaubte Schreibweisen trennt man mit ~.
   Beginnt der Text mit §, prüft antworten.js:
   "§12,5|cm"        Zahl mit Einheit
   "§≈5,39|cm"       gerundet, kleine Abweichungen sind erlaubt
   "§3/4"            Bruch
   "§2;-3"           zwei Zahlen
   "§term:5x+4"      Term
   "§y=0,5x²-2x-5"   Funktionsgleichung
   "§(3|-1)"         Punkt oder Vektor
   "§=B2*C2|D2:D7|lager" ist eine Excel-Formel, geprüft von formeln.js. Die Frage beginnt dann mit
   <div class="excel" data-b="lager" data-z="D2:D7"></div>. Daraus wird die Tabelle über dem Eingabefeld. */
const FRAGEN = (() => {
  const esc = s => String(s).replace(/[&<>"']/g, c => "&#" + c.charCodeAt(0) + ";");

  // In den Auswahlantworten: 2^x, 2^(x − 1) und (x − 5)^2 mit hochgestelltem Exponenten
  const hoch = s =>
    s.replace(/(?<=[\da-z)])\^(?:\(([^()]*)\)|([\da-z]+))/g, (_, a, b) => `<sup>${a ?? b}</sup>`);

  const norm = s =>
    s
      .toLowerCase()
      .replace(/[−–]/g, "-")
      .replace(/[\s€°]/g, "")
      .replace(/,/g, ".");

  const zahl = s => {
    s = s.replace(/^x=|^y=/, "");
    const m = s.match(/^([+-]?\d*\.?\d+)(?:\/(\d+))?/);
    return m && (s == m[0] || /^(%|[a-zäöü]+[²³23]?)$/.test(s.slice(m[0].length)))
      ? { v: m[1] / (m[2] || 1), pc: s.endsWith("%"), br: !!m[2] }
      : null;
  };

  const soll2 = a => (/^§\(/.test(a) ? [a.slice(1)] : a.slice(1).split("|")); // "§12,5|cm" -> Lösung und Einheit

  const vergleiche = (ein, soll) =>
    /^§=/.test(soll)
      ? FORMEL.pruefe(ein, ...soll2(soll))
      : soll[0] == "§"
        ? ANTWORT.passt(ein, soll2(soll)[0])
        : { ok: stimmt(ein, soll) };

  function stimmt(ein, soll) {
    if (soll[0] == "§") return vergleiche(ein, soll).ok;
    const roh = norm(ein);
    if (!roh) return false;
    const v = [roh];
    if (/^-?[1-9]\d{0,2}(\.\d{3})+$/.test(roh)) v.push(roh.replace(/\./g, ""));
    return soll.split("~").some(a => {
      a = norm(a);
      return v.some(e => {
        if (e == a) return true;
        const p = zahl(e);
        const q = zahl(a);
        return p && q && p.br == q.br && p.pc == q.pc && Math.abs(p.v - q.v) < 1e-9;
      });
    });
  }

  const feld = (a, n) => {
    const [s, e0] = a[0] == "§" ? soll2(a) : [];
    const formel = /^§=/.test(a);
    const e = formel ? "" : e0;
    const art = !s
      ? "Deine Antwort"
      : formel
        ? "= …"
        : /^y=/.test(s)
          ? "y = …"
          : /^term:/.test(s)
            ? "Term"
            : /^\(/.test(s)
              ? "zum Beispiel: (3 | −1)"
              : s.includes(";")
                ? "zum Beispiel: 3 ; −1"
                : "Deine Antwort";
    return `<form${formel ? ' class="formel"' : ""}><input type="text" id="a${n}" aria-labelledby="f${n}" autocomplete="off" autocapitalize="off"${formel ? ' spellcheck="false"' : ""} placeholder="${art}">${e ? `<span class="einheit">${e}</span>` : ""}<button>Prüfen</button></form>${/^\(/.test(s || "") ? '<p class="schreibhilfe">Statt des Strichs | geht auch ein Strichpunkt: 3 ; −1</p>' : s && /log\d/.test(s) ? '<p class="schreibhilfe">Den Logarithmus zur Basis 2 schreibst du so: log2(x + 3)</p>' : s && /\^/.test(s) ? '<p class="schreibhilfe">Hoch schreibst du mit ^, zum Beispiel 1,2^x</p>' : s && /^(y=|term:).*²/.test(s) ? '<p class="schreibhilfe">x² kannst du auch so schreiben: x^2</p>' : ""}`;
  };

  const frage = ([F, a, l], n) => {
    const m =
      /^(<pre[\s\S]*?<\/pre>|<img[^>]*>|<div class="(?:excel|bl-code)"[^>]*>[^<]*<\/div>)([\s\S]*)$/.exec(F);
    const f = m ? m[2] : F;
    const x = m && /^<div class="excel" data-b="(.*?)" data-z="(.*?)"/.exec(m[1]);
    if (x) {
      return `<div class="q excelfrage"><p id="f${n}">${f}</p><div class="blaetter">${FORMEL.bild(x[1], x[2])}</div>${feld(a, n)}<div class="antwort" role="status"></div><details><summary>Lösungsweg zeigen</summary><p>${l}</p></details></div>`;
    }
    const kurz = Array.isArray(a) && a.every(o => /^\*?[A-F]$/.test(o)) ? " kurz" : "";
    return `<div class="q${m ? " zwei" : ""}${kurz}">${m ? `<div>${m[1]}</div><div>` : ""}<p id="f${n}">${f}</p>${Array.isArray(a) ? `<div class="wahl" role="group" aria-labelledby="f${n}">${a.map(o => `<button type="button"${/^\*?[·−]+$/.test(o) ? ' class="mo"' : ""}${o[0] == "*" ? " data-r" : ""}>${hoch(esc(o.replace(/^\*/, "")))}</button>`).join("")}</div>` : feld(a, n)}<div class="antwort" role="status"></div><details><summary>Lösungsweg zeigen</summary><p>${l}</p></details>${m ? "</div>" : ""}</div>`;
  };

  // Hilfe zu einer Aufgabe: zuerst eigene Tipps. Bei Auswahlfragen eine falsche Antwort streichen, sonst den
  // Lösungsweg mit Lücke zeigen
  function tipps([f, a, l, eigene]) {
    if (Array.isArray(a)) {
      return [
        ...(eigene || []),
        ...(a.length < 3
          ? []
          : [
              e => {
                const b = [...e.querySelectorAll(".wahl button:not([data-r]):not(.nein)")];
                if (b.length < 2) return "Jetzt sind nur noch zwei Antworten übrig.";
                b[Math.floor(Math.random() * b.length)].classList.add("nein");
                return "Eine falsche Antwort ist durchgestrichen.";
              },
            ]),
      ];
    }
    if (eigene) return eigene;
    if (a[0] == "§") return [];
    let t = l;
    a.split("~").forEach(x => {
      const m = /^\d{4,}$/.test(x)
        ? x.split("").join("[ .\\u00a0]?")
        : x.replace(/[.*+?^${}()|[\]\\]/g, "\\$&").replace(/-/g, "[-−]");
      t = t.replace(
        new RegExp("(<[^>]*>)|(?<![\\wäöüß,.])" + m + "(?![\\wäöüß]|[.,]\\d)", "gi"),
        (z, tag) => tag || '<i class="loch"></i>',
      );
    });
    return ["So kannst du rechnen oder denken: " + t];
  }

  function aktiv(q, auf, fertigDamit) {
    const a = auf[1];
    const out = q.querySelector(".antwort");
    const gut = m => {
      q.classList.add("fertig");
      out.className = "antwort gut";
      out.textContent = "Richtig!" + (m ? " " + m : "");
      q.querySelector("[data-r]")?.classList.add("ja");
      fertigDamit();
    };
    const nein = m => {
      if (q.classList.contains("fertig")) return;
      out.className = "antwort falsch";
      out.textContent = m;
    };
    q.querySelector("form")?.addEventListener("submit", e => {
      e.preventDefault();
      const w = q.querySelector("input").value;
      if (!w.trim()) return nein("Schreib zuerst eine Antwort hinein.");
      const r = vergleiche(w, a);
      if (r.ok) {
        gut(r.m);
      } else {
        q.classList.remove("fertig");
        nein(r.m || "Noch nicht richtig. Versuch es noch einmal.");
      }
    });
    q.querySelectorAll(".wahl button").forEach(b =>
      b.addEventListener("click", () => {
        if ("r" in b.dataset) {
          gut();
        } else if (!q.classList.contains("fertig")) {
          b.classList.add("nein");
          nein("Das stimmt nicht. Versuch es noch einmal.");
        }
      }),
    );
  }

  return { esc, stimmt, vergleiche, frage, tipps, aktiv };
})();
