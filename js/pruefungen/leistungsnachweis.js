/* Rahmen für Leistungsnachweise am Computer: Startseite mit dem Namen, Nummern der Aufgaben, Uhr, Fragen, Speichern und
   Abgeben. Ihn benutzen js/bloecke/pruefung.js (Programmieren) und js/werkstatt/pruefung.js (Bildbearbeitung).

   Hier steht nur das Programm. Die Aufgaben stecken in einer Datei, die man öffnet, oder das Programm und die Aufgaben
   stecken zusammen in einer HTML-Datei. Dann läuft alles ohne Internet. Ob etwas richtig ist, sagt hier niemand.
   „Abgeben“ speichert eine Datei mit dem Namen und allen Antworten. Diese Datei kann man wieder öffnen und weiterarbeiten.

   Eine Prüfungsdatei (JSON):
     { art: "Blockprüfung", titel, gruppe: "A", fassung: "3f2a", zeit: Minuten, abgabe: "Lade sie in ByCS hoch.",
       regeln: ["…"], bild: "hamster", bilder: { hamster: "data:image/svg+xml;base64,…" }, aufgaben: [ … ] }
   Eine Aufgabe hat immer titel, punkte, text und art. In Texten macht **so** etwas fett. Fragen sind hier schon eingebaut:
     art: "fragen", gruppen: [{ fragen: [ … ] }], auf Wunsch mit layout: "zwei" für eine eigene Anordnung (css)
       { f: "Text", wahl: ["…", "…"] }              zum Anklicken, mit liste: true als Auswahlliste, mit zeile: true
                                                    stehen die Knöpfe rechts neben der Frage
       { satz: "Python ist eine {}.", wahl: ["…"] } Auswahlliste mitten im Satz
       { f: "Text", zahl: true }                    eine Zahl, mit einheit: "MB" steht dahinter etwas
       { f: "Text", lang: true }                    ein eigener Text
       { f: "Text", stellen: 2, foto: "markt" }     so viele Stellen in einem Bild anklicken
   Beim Speichern kommen dazu: name, nr, sek (Arbeitszeit), kennung und antworten, je Aufgabe eine. Bei Fragen ist das
   eine Liste, null heißt nicht beantwortet, Stellen sind [[x, y], …] in Prozent.

   LEISTUNGSNACHWEIS.neu({ … }) macht daraus eine Prüfung:
     art, merk    Kennzeichen der Dateien und Name im Speicher des Tabs
     roh          Felder der Aufgaben, die keine Texte sind
     arten        weitere Arten von Aufgaben: { name: { zeichne(Element, Aufgabe, { ort, nr, antwort, geaendert, fest }),
                  ok(Aufgabe, Antwort), fertig(Aufgabe, Antwort): ja oder nein, auch [beantwortet, Fragen] oder
                  [beantwortet, Fragen, "angefangen"]: So heißt es dann in der Übersicht vor dem Abgeben } }
     beilagen     was neben den Fragen steht: { programm: ["Klasse", (Element, Gruppe, Aufgabe) => …] }
     vorher(x)    lädt alles, was die Prüfung braucht
     bildVon(Name) Adresse eines Bildes, sonst zählen nur die Bilder in der Datei
     warte()      wird vor dem Speichern abgewartet
     melde(Text)  zeigt einen Hinweis woanders an und gibt dann true zurück
     zeit(Text)   bekommt die restliche Zeit */
const LEISTUNGSNACHWEIS = (() => {
  const esc = t => String(t).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/"/g, "&quot;");
  const pfeil =
    '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 12h15M13 5.500l6.500 6.500-6.500 6.500"/></svg>';
  const punkte = n => `${String(n).replace(".", ",")} ${n == 1 ? "Punkt" : "Punkte"}`;
  const BILD = /^data:image\/(svg\+xml|png|jpeg|webp);base64,[\w+/=]+$/;
  const nurBilder = B => Object.fromEntries(Object.entries(B || {}).filter(([, b]) => BILD.test(b)));
  const fragen = s => s.gruppen.flatMap(g => g.fragen);

  function neu({ art, merk, roh = [], arten = {}, beilagen = {}, vorher, bildVon, warte, melde, zeit }) {
    /* ---------- Dateien lesen ---------- */
    // Texte aus der Datei werden nur als Text gezeigt, **fett** ist erlaubt. Alles in ROH bleibt, wie es ist
    const ROH = new Set(["bilder", "wahl", "antworten", "name", ...roh]);
    const sicher = (v, k) =>
      ROH.has(k)
        ? v
        : typeof v == "string"
          ? esc(v).replace(/\*\*(.+?)\*\*/g, "<b>$1</b>")
          : Array.isArray(v)
            ? v.map(w => sicher(w, k))
            : v && typeof v == "object"
              ? Object.fromEntries(Object.entries(v).map(([n, w]) => [n, sicher(w, n)]))
              : v;

    // Eine Antwort aus einer Datei: Passt sie nicht zur Aufgabe, zählt sie als leer
    const prozent = z => typeof z == "number" && z >= 0 && z <= 100;
    const frageOk = (f, a) => {
      if (f.zahl) return typeof a == "string" ? a.slice(0, 12) : null;
      if (f.lang) return typeof a == "string" ? a.slice(0, 800) : null;
      if (f.stellen) {
        if (!Array.isArray(a)) return null;
        const S = a.filter(p => Array.isArray(p) && p.length == 2 && p.every(prozent));
        return S.length ? S.slice(0, f.stellen) : null;
      }
      return f.wahl.includes(a) ? a : null;
    };
    function antwortOk(s, a) {
      if (!a) return null;
      if (arten[s.art]) return arten[s.art].ok(s, a);
      return Array.isArray(a) ? fragen(s).map((f, i) => frageOk(f, a[i])) : null;
    }

    // Text einer JSON-Datei oder einer HTML-Datei, in der die Prüfung steckt
    function lies(text) {
      const m = /<script type="application\/json" id="pruefung">([\s\S]*?)<\/script>/.exec(text);
      const x = JSON.parse(m ? m[1] : text);
      if (x.art != art || !x.aufgaben?.length) throw new Error("Das ist keine Prüfungsdatei.");
      return x;
    }

    /* ---------- Eine Aufgabe zeichnen ---------- */
    let bilder = {};
    const bild = n => (n && bildVon?.(n)) || bilder[n] || "";

    /* aufgabe(Element, Aufgabe, { ort, nr, antwort, geaendert(Antwort), fest })
       ort ist ein Name für den Speicher der Werkstatt. fest: nur ansehen, zum Beispiel beim Korrigieren */
    function aufgabe(el, s, { ort, nr: nummer, antwort, geaendert = () => {}, fest }) {
      if (arten[s.art]) return arten[s.art].zeichne(el, s, { ort, nr: nummer, antwort, geaendert, fest });
      const F = fragen(s);
      const A = F.map((_, i) => antwort?.[i] ?? null);
      const aus = fest ? " disabled" : "";
      let nr = 0;
      const eine = f => {
        const i = nr++;
        const w = f.wahl?.map(t => [t, A[i] === t]);
        const liste = w =>
          `<select data-i="${i}"${aus} aria-label="${esc((f.f || f.satz).replace(/<[^>]*>|\{\}/g, " "))}"><option value="">auswählen</option>${w.map(([t, an]) => `<option${an ? " selected" : ""}>${esc(t)}</option>`).join("")}</select>`;
        if (f.satz) return `<p class="bp-satz">${f.satz.replace("{}", liste(w))}</p>`;
        if (f.zahl)
          return `<label class="bp-zahl"><span>${f.f}</span><input type="text" inputmode="decimal" maxlength="${f.einheit ? 12 : 8}" autocomplete="off" data-i="${i}" value="${esc(A[i] || "")}"${aus}>${f.einheit ? `<i>${f.einheit}</i>` : ""}</label>`;
        if (f.lang)
          return `<label class="bp-lang"><span>${f.f}</span><textarea maxlength="800" spellcheck="false" data-i="${i}"${aus}>${esc(A[i] || "")}</textarea></label>`;
        if (f.stellen)
          return `<div class="bp-stellen" data-stellen="${i}"><p>${f.f}</p><div class="bp-foto"><img src="${esc(bild(f.foto))}" alt="${f.alt || ""}" draggable="false"></div></div>`;
        if (f.liste) return `<label class="bp-liste"><span>${f.f}</span>${liste(w)}</label>`;
        return `<fieldset${f.zeile ? ' class="bp-zeile"' : ""}><legend>${f.f}</legend><div>${w.map(([t, an]) => `<label><input type="radio" name="${ort}-${i}" data-i="${i}" value="${esc(t)}"${an ? " checked" : ""}${aus}><span>${esc(t)}</span></label>`).join("")}</div></fieldset>`;
      };
      const beilage = g => Object.keys(beilagen).find(k => g[k]);
      const mit = s.gruppen.filter(beilage).length;
      const layout = /^[a-z]+$/.test(s.layout || "") ? " l-" + s.layout : "";
      el.innerHTML = `<div class="bp-fragen g${mit}${layout}"><p class="bp-text">${s.text}</p>${s.gruppen
        .map(g => {
          const b = beilage(g);
          return `<section class="${b ? "mit" : "ohne"}">${b ? `<div class="${beilagen[b][0]}"></div>` : ""}<div class="bp-antworten">${g.fragen.map(eine).join("")}</div></section>`;
        })
        .join("")}</div>`;
      const O = [...el.querySelectorAll(".bp-fragen > section")];
      s.gruppen.forEach((g, i) => {
        const b = beilage(g);
        if (b) beilagen[b][1](O[i].firstElementChild, g, s);
      });
      const neueAntwort = (i, w) => {
        A[i] = w;
        geaendert([...A]);
      };
      el.oninput = el.onchange = e => {
        const f = e.target.closest("[data-i]");
        if (f && !fest) neueAntwort(+f.dataset.i, f.value.trim() || null);
      };
      el.querySelectorAll("[data-stellen]").forEach(e => {
        const i = +e.dataset.stellen;
        const foto = e.querySelector(".bp-foto");
        const zeig = () => {
          foto.querySelectorAll("i").forEach(m => m.remove());
          (A[i] || []).forEach(([x, y], n) =>
            foto.insertAdjacentHTML("beforeend", `<i style="left:${x}%;top:${y}%">${n + 1}</i>`),
          );
        };
        zeig();
        if (fest) return;
        // Ein Klick markiert eine Stelle, ein Klick auf die Marke nimmt sie weg. Sind alle vergeben, geht die älteste
        foto.onclick = e => {
          const r = foto.getBoundingClientRect();
          const P = A[i] || [];
          const m = [...foto.querySelectorAll("i")].indexOf(e.target);
          const p = [
            Math.round(((e.clientX - r.left) / r.width) * 1000) / 10,
            Math.round(((e.clientY - r.top) / r.height) * 1000) / 10,
          ];
          if (!p.every(prozent)) return;
          const N = m >= 0 ? P.filter((_, j) => j != m) : [...P, p].slice(-F[i].stellen);
          neueAntwort(i, N.length ? N : null);
          zeig();
        };
      });
    }

    /* ---------- Die Prüfung ---------- */
    let x = null; // so, wie sie in der Datei steht
    let S = []; // Aufgaben zum Anzeigen
    let A = []; // Antworten
    let wurzel = null;
    let da = 0; // aktuelle Aufgabe, nach der letzten kommt die Abgabe
    let ab = 0; // seit wann läuft die Uhr
    let gesichert = 0;
    let offen = false; // Gibt es etwas, das noch in keiner Datei steht?
    let gesagt = new Set();
    const q = s => wurzel.querySelector(s);
    const sekunden = () => (x.sek || 0) + (ab ? Math.round((Date.now() - ab) / 1000) : 0);
    const kennung = () => [...crypto.getRandomValues(new Uint8Array(6))].map(b => b.toString(36)).join("");

    // Wie weit ist eine Aufgabe? [erledigt, von]
    function stand(i) {
      const [s, a] = [S[i], A[i]];
      if (arten[s.art]) {
        const f = arten[s.art].fertig(s, a);
        return Array.isArray(f) ? f : [f ? 1 : 0, 1];
      }
      const F = fragen(s);
      return [F.filter((f, j) => (f.stellen ? a?.[j]?.length == f.stellen : a?.[j])).length, F.length];
    }

    /* Der Tab merkt sich Name und Antworten, damit nach einem versehentlichen Neuladen nichts weg ist. Schließt man ihn,
       löscht der Browser sie. */
    let merkUhr = 0;
    const jetztMerken = () => {
      try {
        const { bilder, ...ohne } = x;
        sessionStorage.setItem(merk, JSON.stringify({ ...ohne, sek: sekunden(), antworten: A, da, offen }));
      } catch (e) {} // Ohne Speicher geht es auch, dann hilft nur Speichern
    };
    const merke = () => {
      offen = true;
      clearTimeout(merkUhr);
      merkUhr = setTimeout(jetztMerken, 250);
    };
    const gemerkt = () => {
      try {
        const g = JSON.parse(sessionStorage.getItem(merk));
        return g && ["titel", "gruppe", "fassung"].every(k => g[k] == x[k]) && g.name ? g : null;
      } catch (e) {
        return null;
      }
    };

    async function oeffne(text) {
      x = lies(text);
      bilder = nurBilder(x.bilder);
      await vorher?.(x, bilder);
      const g = x.name ? null : gemerkt();
      if (g)
        Object.assign(x, { name: g.name, nr: g.nr, sek: g.sek, kennung: g.kennung, antworten: g.antworten });
      S = x.aufgaben.map(a => sicher(a));
      A = S.map((s, i) => antwortOk(s, x.antworten?.[i]));
      da = g ? Math.min(S.length, Math.max(0, g.da | 0)) : 0;
      offen = g?.offen || false;
      gesagt = new Set();
      wurzel?.remove();
      wurzel = document.createElement("div");
      wurzel.className = "bp informatik";
      document.body.classList.add("in-pruefung");
      document.body.append(wurzel);
      document.title = `${x.titel}${x.gruppe ? ", Gruppe " + x.gruppe : ""}`;
      if (x.name) {
        los();
        hinweis(`Weiter geht’s, ${esc(x.name)}.`);
      } else {
        willkommen();
      }
    }

    function willkommen() {
      const y = sicher(x);
      ab = 0;
      wurzel.innerHTML = `<main class="bp-start"><form><h1>${y.titel}</h1><p class="bp-gross">${[y.gruppe && "Gruppe " + y.gruppe, y.zeit && y.zeit + " Minuten", punkte(x.aufgaben.reduce((n, a) => n + a.punkte, 0))].filter(Boolean).join(", ")}</p>${bild(x.bild) ? `<img src="${esc(bild(x.bild))}" alt="">` : ""}<label for="bp-name">Vor- und Nachname</label><input id="bp-name" type="text" maxlength="60" autocomplete="off" spellcheck="false"><p class="falsch" role="alert"></p><ul>${(y.regeln || []).map(r => `<li>${r}</li>`).join("")}</ul><div class="bp-knoepfe"><button class="bp-k haupt">Los geht’s</button><button type="button" class="bp-k weiter">Gespeicherte Datei öffnen</button></div></form></main>`;
      const f = q("input");
      q("form").onsubmit = e => {
        e.preventDefault();
        const n = f.value.replace(/\s+/g, " ").trim();
        if (n.length < 3) {
          q(".falsch").textContent = "Schreibe zuerst deinen Vor- und Nachnamen in das Feld.";
          return f.focus();
        }
        Object.assign(x, { name: n, kennung: kennung(), nr: 0, sek: 0 });
        los();
        merke();
      };
      q(".weiter").onclick = () => {
        const d = Object.assign(document.createElement("input"), { type: "file", accept: ".json,.html" });
        d.onchange = async () => {
          try {
            await oeffne(await d.files[0].text());
          } catch (e) {
            q(".falsch").textContent = "Diese Datei passt nicht. Nimm die Datei, die mit „Abgabe“ beginnt.";
          }
        };
        d.click();
      };
      f.focus();
    }

    function los() {
      ab = gesichert = Date.now();
      wurzel.innerHTML = `<header><p class="bp-wer"><b>${esc(x.name)}</b>${x.gruppe ? `<span>Gruppe ${esc(x.gruppe)}</span>` : ""}</p><nav aria-label="Aufgaben">${S.map((s, i) => `<button type="button" data-n="${i}">${i + 1}</button>`).join("")}</nav><p class="bp-zeit" role="timer"></p><button type="button" class="bp-k bp-ab">Abgeben</button></header>
<main><button type="button" class="bp-pfeil rueck"><span>${pfeil}</span>Zurück</button><div class="bp-karte"><div class="bp-titel"><h2 tabindex="-1"></h2><p></p></div><div class="bp-stapel"></div></div><button type="button" class="bp-pfeil vor"><span>${pfeil}</span><b>Weiter</b></button></main><p class="bp-hinweis" role="status" hidden></p>`;
      q("nav").onclick = e => {
        const n = e.target.closest("button")?.dataset.n;
        if (n) zeige(+n);
      };
      q(".bp-ab").onclick = () => zeige(S.length);
      q(".rueck").onclick = () => zeige(da - 1);
      q(".vor").onclick = () => (da < S.length ? zeige(da + 1) : speichere());
      zeige(da);
      uhr();
    }

    function zeige(n) {
      da = n;
      const stapel = q(".bp-stapel");
      const id = n < S.length ? "a" + n : "ende";
      let el = stapel.querySelector(`[data-id="${id}"]`);
      [...stapel.children].forEach(e => (e.hidden = e != el));
      if (!el) {
        el = document.createElement("div");
        el.className = "bp-blatt inhalt";
        el.dataset.id = id;
        stapel.append(el);
        if (n < S.length)
          aufgabe(el, S[n], {
            ort: "pruefung-" + n,
            nr: n + 1,
            antwort: A[n],
            geaendert: a => {
              A[n] = a;
              merke();
              nummern();
            },
          });
      }
      if (n == S.length) abgabe(el);
      const s = S[n];
      q(".bp-titel h2").textContent = "";
      q(".bp-titel h2").insertAdjacentHTML("beforeend", s ? `Aufgabe ${n + 1}: ${s.titel}` : "Abgeben");
      q(".bp-titel p").textContent = s ? punkte(s.punkte) : "";
      q(".rueck").disabled = !n;
      q(".vor").hidden = !s;
      nummern();
      dispatchEvent(new Event("folie")); // Die Blockwerkstatt hält an und misst ihre Bausteine neu
      q(".bp-titel h2").focus({ preventScroll: true });
      if (offen) merke();
    }

    function nummern() {
      wurzel.querySelectorAll(":scope > header nav button").forEach((b, i) => {
        const [m, v] = stand(i);
        b.className = m == v ? "voll" : m ? "teil" : "";
        b.setAttribute(
          "aria-label",
          `Aufgabe ${i + 1}, ${m == v ? "bearbeitet" : m ? "angefangen" : "noch leer"}`,
        );
        if (i == da) b.setAttribute("aria-current", "step");
        else b.removeAttribute("aria-current");
      });
    }

    /* ---------- Abgeben ---------- */
    function abgabe(el, datei) {
      const L = S.map((s, i) => {
        const [m, v, wort] = stand(i);
        const t = m == v ? "bearbeitet" : m ? wort || `${m} von ${v} beantwortet` : "noch leer";
        return `<li class="${m == v ? "voll" : m ? "teil" : ""}"><button type="button" data-n="${i}"><b>${i + 1}</b><span>${s.titel}</span><i>${t}</i></button></li>`;
      }).join("");
      el.innerHTML = `<div class="bp-ende"><ol>${L}</ol><div class="bp-rechts">${
        datei
          ? `<h3>Gespeichert</h3><p>Deine Datei heißt <b>${esc(datei)}</b> und liegt bei den Downloads.</p><p>${sicher(x.abgabe || "Gib sie jetzt ab.")}</p><p>Willst du noch etwas ändern, dann speichere danach noch einmal und gib die Datei mit der höchsten Nummer ab.</p><button type="button" class="bp-k">Noch einmal speichern</button>`
          : `<h3>Bist du fertig?</h3><p>Links siehst du, was noch fehlt. Tippe auf eine Aufgabe, dann kommst du dorthin zurück.</p><p>Bist du fertig, dann speichere deine Arbeit.</p><button type="button" class="bp-k haupt">Speichern und abgeben</button>`
      }</div></div>`;
      el.querySelector("ol").onclick = e => {
        const n = e.target.closest("button")?.dataset.n;
        if (n) zeige(+n);
      };
      el.querySelector(".bp-k").onclick = speichere;
    }

    async function speichere() {
      await warte?.();
      x.nr = (x.nr || 0) + 1;
      const inhalt = { ...x, sek: sekunden(), antworten: A };
      const name = x.name.replace(/[^\p{L}\p{N} .-]/gu, "").trim();
      const datei = `Abgabe ${x.gruppe ? x.gruppe + " " : ""}${name} ${x.nr}.json`;
      const a = Object.assign(document.createElement("a"), {
        href: URL.createObjectURL(new Blob([JSON.stringify(inhalt)], { type: "application/json" })),
        download: datei,
      });
      a.click();
      setTimeout(() => URL.revokeObjectURL(a.href), 4000);
      gesichert = Date.now();
      offen = false;
      jetztMerken();
      if (da == S.length) abgabe(q('[data-id="ende"]'), datei);
      else hinweis(`Gespeichert als <b>${esc(datei)}</b>. Du kannst weiterarbeiten.`);
    }

    /* ---------- Uhr und Hinweise ---------- */
    let hinweisUhr = 0;
    function hinweis(t, lang = 7000) {
      if (melde?.(t.replace(/<[^>]*>/g, ""), lang)) return;
      const h = q(".bp-hinweis");
      h.innerHTML = `${t} <button type="button" aria-label="Schließen">×</button>`;
      h.hidden = false;
      h.querySelector("button").onclick = () => (h.hidden = true);
      clearTimeout(hinweisUhr);
      hinweisUhr = setTimeout(() => (h.hidden = true), lang);
    }
    function uhr() {
      if (!wurzel?.isConnected || !ab) return;
      const rest = x.zeit ? x.zeit * 60 - sekunden() : Infinity;
      const m = Math.ceil(rest / 60);
      const z = q(".bp-zeit");
      if (x.zeit) {
        const t = rest > 0 ? `noch ${m} ${m == 1 ? "Minute" : "Minuten"}` : "Zeit ist um";
        if (z.textContent != t) z.textContent = t;
        z.classList.toggle("knapp", m <= 5);
        zeit?.(t, m <= 5);
      }
      const sag = (was, t) => {
        if (gesagt.has(was)) return;
        gesagt.add(was);
        hinweis(t, 20000);
      };
      if (rest <= 0) sag("um", "Die Zeit ist um. Klicke auf „Abgeben“ und speichere deine Arbeit.");
      else if (m <= 5) sag("fuenf", "Noch 5 Minuten. Klicke rechtzeitig auf „Abgeben“.");
      else if (offen && Date.now() - gesichert > 9e5) {
        gesichert = Date.now();
        hinweis("Speichere zwischendurch einmal: Drücke Strg + S.", 15000);
      }
    }
    setInterval(uhr, 5000);
    setInterval(() => ab && offen && jetztMerken(), 20000);

    addEventListener("keydown", e => {
      if (!ab || !wurzel?.isConnected || !(e.ctrlKey || e.metaKey) || e.altKey || e.key.toLowerCase() != "s")
        return;
      e.preventDefault();
      speichere();
    });
    addEventListener("beforeunload", e => {
      if (ab && offen && wurzel?.isConnected) e.preventDefault();
    });

    return {
      oeffne,
      aufgabe,
      sicher,
      antwortOk,
      fragen,
      speichere,
      uhr,
      setzeBilder: B => (bilder = nurBilder(B)),
    };
  }

  return { neu, fragen, esc };
})();
