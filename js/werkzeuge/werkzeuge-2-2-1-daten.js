/* Spiele für Modul 2.2.1 (Tabellenkalkulation I: Wiebke ist unschuldig), zweiter Teil: Uhrzeiten, Sortieren, Farben,
   Zahlenformate, mehrere Blätter. Der erste Teil und TABSPIEL stehen in werkzeuge-2-2-1.js, dort ist auch erklärt, wie man
   eine kleine Tabelle (blatt) angibt.

   uhrwerk             Uhrzeiten sind Bruchteile eines Tages. runden: [{ art: "stell", t, zeit: "12:00", danach },
                       { art: "frage", t, zahl: 0.25, antwort: "06:00", wahl: ["…"], danach }]
   umsortieren         Ebenen zum Sortieren einstellen: kopf, zeilen, runden: [{ t, nach: [["Volk", "ab"]], danach }]
   faerben             Regel für die bedingte Formatierung finden: blatt, runden: [{ t, bereich: "C2:C8", ziel: { op: ">=",
                       w: 4, farbe: "gruen" }, danach }]  op: > < >= <= = enthält. farbe: gruen, gelb, rot, blau
   formatcode          Zahlenformat tippen: runden: [{ w: 2.5, soll: "2,50 mg", code: '0,00 "mg"', proben: [[7, "7,00 mg"]],
                       knoepfe: ["0,00", '"mg"'], t, danach }]  w darf auch ["16.07.2027"] sein, dann ist es ein Datum
   register            Werte aus anderen Blättern holen: blaetter: { Name: { zellen, kopf, … } }, start, runden:
                       [{ t, ziel: "Flüge!B8", in: "B5", danach }]
   gegenueberstellung  Verdächtige ausschließen: leute: [{ name, bild, a: { Wert: … } }], spalten: [[Schlüssel, Name, Einheit]],
                       runden: [{ t, raus: (a) => true oder false, danach }], ende
   Aussehen: css/tabelle.css und css/wiebke-werkzeuge.css */

/* ---------- Uhrwerk: 0 ist Mitternacht, 0,5 ist Mittag ---------- */
TABSPIEL.neu("uhrwerk", {
  titel: "Wie Excel die Zeit speichert",
  tipps: () => [
    "Ein ganzer Tag ist für Excel die Zahl 1. Mittag ist die Hälfte davon, also 0,5.",
    "Teile die Stunden durch 24: 6 Uhr ist 6/24 = 0,25.",
  ],
  bau(el, d, gut, k) {
    const S = TABSPIEL;
    const R = d.runden;
    let i = 0;
    let fehler = 0;
    let m = 480; // Minuten seit Mitternacht
    const zwei = n => String(n).padStart(2, "0");
    const uhr = x => `${zwei(Math.floor(x / 60))}:${zwei(x % 60)}`;
    el.innerHTML = `<div class="wi-uhr"><div class="wi-uhr-oben"><svg viewBox="0 0 200 200" class="wi-zifferblatt" aria-hidden="true"><circle cx="100" cy="100" r="92"/>${Array.from({ length: 12 }, (_, h) => `<path d="M100 16v${h % 3 ? 10 : 18}" transform="rotate(${h * 30} 100 100)"/>`).join("")}<path class="std" d="M100 104V54"/><path class="mint" d="M100 106V28"/><circle class="mitte" cx="100" cy="100" r="7"/></svg><div class="wi-uhr-werte"><p><small>So siehst du es</small><b class="wi-zeit"></b></p><p><small>So speichert es Excel</small><b class="wi-zahl"></b></p></div></div><div class="wi-tag"><div class="wi-himmel" aria-hidden="true"><i></i></div><input type="range" min="0" max="1440" step="15" aria-label="Uhrzeit einstellen"><div class="wi-tag-skala" aria-hidden="true"><span>0</span><span>0,25</span><span>0,5</span><span>0,75</span><span>1</span></div></div><p class="wi-auftrag"></p><div class="wi-uhr-unten"></div></div>${k.fuss(R.length, "")}`;
    const q = s => el.querySelector(s);
    const regler = q("input");
    const male = () => {
      q(".std").setAttribute("transform", `rotate(${m / 2} 100 100)`);
      q(".mint").setAttribute("transform", `rotate(${m * 6} 100 100)`);
      q(".wi-zeit").textContent = m == 1440 ? "24:00" : uhr(m);
      q(".wi-zahl").textContent = S.T.text(+(m / 1440).toFixed(5));
      q(".wi-himmel i").style.left = (m / 1440) * 100 + "%";
      q(".wi-uhr").classList.toggle("nacht", m < 360 || m > 1230);
      regler.value = m;
      regler.setAttribute("aria-valuetext", uhr(m));
    };
    regler.oninput = () => {
      m = +regler.value;
      male();
    };
    const fertig = t => {
      i++;
      k.stand(i);
      q(".wi-uhr-unten").innerHTML = "";
      if (i == R.length) {
        k.melde(`${k.sterne(1 - fehler / R.length)} ${t}`, "ja");
        return gut();
      }
      k.melde(t, "ja");
      k.weiter("Weiter", runde);
    };
    function runde() {
      const r = R[i];
      q(".wi-auftrag").innerHTML = `<b>${i + 1}.</b> ${r.t}`;
      if (r.art == "stell") {
        regler.disabled = false;
        k.melde("Schieb den Regler und schau auf die Zahl.");
        q(".wi-uhr-unten").innerHTML = `<button type="button" class="laden">So stimmt es</button>`;
        q(".wi-uhr-unten button").onclick = () => {
          if (uhr(m) == r.zeit) return fertig(r.danach);
          fehler++;
          k.melde(`Du hast ${uhr(m)} Uhr eingestellt. Gesucht ist ${r.zeit} Uhr.`, "nein");
        };
      } else {
        // Der Regler würde die Antwort verraten
        regler.disabled = true;
        k.melde("");
        q(".wi-uhr-unten").innerHTML = `<div class="sp-wahl">${k
          .misch([r.antwort, ...r.wahl])
          .map(w => `<button type="button" data-w="${S.esc(w)}">${w}</button>`)
          .join("")}</div>`;
        q(".wi-uhr-unten").onclick = e => {
          const b = e.target.closest("[data-w]");
          if (!b || b.disabled) return;
          if (b.dataset.w != r.antwort) {
            fehler++;
            b.disabled = true;
            return k.melde("Rechne noch einmal: Ein Tag hat 24 Stunden, und ein Tag ist 1.", "nein");
          }
          q(".wi-uhr-unten").onclick = null;
          if (r.zahl !== undefined) {
            m = Math.round(r.zahl * 1440);
            male();
          }
          fertig(r.danach);
        };
      }
      k.passt();
    }
    male();
    runde();
  },
});

/* ---------- Umsortieren: Ebenen einstellen ---------- */
TABSPIEL.neu("umsortieren", {
  titel: "Ordnung für Amei",
  tipps: () => [
    "Was soll ganz oben stehen? Danach wird zuerst sortiert. Die zweite Ebene zählt nur, wenn zwei Zeilen in der ersten gleich sind.",
    "Aufsteigend heißt: von A nach Z oder von klein nach groß. Absteigend ist es umgekehrt.",
  ],
  bau(el, d, gut, k) {
    const S = TABSPIEL;
    const R = d.runden;
    let i = 0;
    let fehler = 0;
    let Z = d.zeilen.map((w, n) => ({ w, n }));
    el.innerHTML = `<div class="wi-sort"><div class="wi-sort-links"></div><div class="wi-sort-rechts"><p class="wi-auftrag"></p><div class="wi-ebenen"></div><p><button type="button" class="hell wi-dazu">+ Ebene hinzufügen</button> <button type="button" class="laden wi-los">Sortieren</button></p></div></div>${k.fuss(R.length, "")}`;
    const q = s => el.querySelector(s);
    const form = w => (typeof w == "number" ? w.toLocaleString("de-DE") : w);
    q(".wi-sort-links").innerHTML =
      `<table class="wi-kartei"><thead><tr>${d.kopf.map(t => `<th scope="col">${t}</th>`).join("")}</tr></thead><tbody></tbody></table>`;
    const tb = q("tbody");
    const male = () => {
      const vorher = new Map([...tb.children].map(tr => [tr.dataset.n, tr.getBoundingClientRect().top]));
      if (!tb.children.length)
        tb.innerHTML = Z.map(
          z =>
            `<tr data-n="${z.n}">${z.w.map(w => `<td${typeof w == "number" ? ' class="n"' : ""}>${form(w)}</td>`).join("")}</tr>`,
        ).join("");
      else Z.forEach(z => tb.append(tb.querySelector(`[data-n="${z.n}"]`)));
      if (k.ruhig()) return;
      [...tb.children].forEach(tr => {
        const a = vorher.get(tr.dataset.n);
        const dy = a === undefined ? 0 : a - tr.getBoundingClientRect().top;
        if (dy)
          tr.animate(
            [
              {
                transform: `translateY(${dy / (tr.getBoundingClientRect().height / tr.offsetHeight || 1)}px)`,
              },
              { transform: "none" },
            ],
            { duration: 480, easing: "ease-in-out" },
          );
      });
    };
    const ordne = (L, nach) =>
      [...L].sort((a, b) => {
        for (const [s, r] of nach) {
          const j = d.kopf.indexOf(s);
          const c = S.T.vgl("<", a.w[j], b.w[j]) ? -1 : S.T.vgl(">", a.w[j], b.w[j]) ? 1 : 0;
          if (c) return r == "ab" ? -c : c;
        }
        return 0;
      });
    let E = [];
    const ebenen = () => {
      q(".wi-ebenen").innerHTML = E.map(
        ([s, r], n) =>
          `<div class="wi-ebene"><b>${n ? "dann nach" : "Sortieren nach"}</b><select data-e="${n}" aria-label="Spalte der Ebene ${n + 1}"><option value="">Spalte …</option>${d.kopf.map(t => `<option${t == s ? " selected" : ""}>${t}</option>`).join("")}</select><button type="button" class="wi-richtung" data-r="${n}">${r == "ab" ? "absteigend ↓" : "aufsteigend ↑"}</button>${n ? `<button type="button" class="wi-weg" data-weg="${n}" aria-label="Ebene ${n + 1} löschen">×</button>` : ""}</div>`,
      ).join("");
      q(".wi-dazu").hidden = E.length >= 3;
      k.passt();
    };
    q(".wi-ebenen").onchange = e => {
      if (e.target.dataset.e) E[e.target.dataset.e][0] = e.target.value;
    };
    q(".wi-ebenen").onclick = e => {
      const b = e.target.closest("button");
      if (b?.dataset.r) E[b.dataset.r][1] = E[b.dataset.r][1] == "ab" ? "auf" : "ab";
      else if (b?.dataset.weg) E.splice(b.dataset.weg, 1);
      else return;
      ebenen();
    };
    q(".wi-dazu").onclick = () => {
      E.push(["", "auf"]);
      ebenen();
    };
    q(".wi-los").onclick = () => {
      if (i >= R.length || q(".wi-los").disabled) return;
      if (E.some(x => !x[0])) return k.melde("Wähle zu jeder Ebene eine Spalte aus.", "nein");
      const r = R[i];
      Z = ordne(Z, E);
      male();
      // Jede Reihenfolge, die zur Aufgabe passt, zählt
      const soll = Z.every((z, n) => !n || ordne([Z[n - 1], z], r.nach)[0] == Z[n - 1]);
      if (!soll) {
        fehler++;
        const n = Z.findIndex((z, j) => j && ordne([Z[j - 1], z], r.nach)[0] != Z[j - 1]);
        const fehlt = E.length < r.nach.length ? " Brauchst du noch eine Ebene?" : "";
        return k.melde(
          `Schau auf „${Z[n - 1].w[0]}“ und „${Z[n].w[0]}“: Diese beiden müssten tauschen.${fehlt}`,
          "nein",
        );
      }
      i++;
      k.stand(i);
      q(".wi-los").disabled = true;
      if (i == R.length) {
        k.melde(`${k.sterne(1 - fehler / (R.length * 1.5))} ${r.danach || "Alles an seinem Platz!"}`, "ja");
        return gut();
      }
      k.melde(r.danach || "Genau so!", "ja");
      k.weiter("Nächster Stapel", runde);
    };
    function runde() {
      E = [["", "auf"]];
      Z = k.misch(Z);
      male();
      ebenen();
      q(".wi-los").disabled = false;
      q(".wi-auftrag").innerHTML = `<b>${i + 1}.</b> ${R[i].t}`;
      k.melde("Stell ein, wonach sortiert wird.");
    }
    runde();
  },
});

/* ---------- Färben: Welche Regel steckt dahinter? ---------- */
TABSPIEL.neu("faerben", {
  titel: "Die Regel finden",
  tipps: () => [
    "Schau dir links die gefärbten Zahlen an: Welche ist die kleinste, die noch Farbe hat? Und welche ist die größte ohne Farbe?",
    "Dazwischen liegt die Grenze. Gehört die Grenze selbst dazu, brauchst du ≥ oder ≤.",
  ],
  bau(el, d, gut, k) {
    const S = TABSPIEL;
    const R = d.runden;
    const werk = S.werkAus(d.blatt);
    let Z = [];
    const OP = {
      ">": "größer als",
      "<": "kleiner als",
      ">=": "größer oder gleich",
      "<=": "kleiner oder gleich",
      "=": "gleich",
      enthält: "Text enthält",
    };
    const FARBE = ["gruen", "gelb", "rot", "blau"];
    const NAME = { gruen: "Grün", gelb: "Gelb", rot: "Rot", blau: "Blau" };
    let i = 0;
    let fehler = 0;
    el.innerHTML = `<div class="wi-farb"><div><h4>So soll es aussehen</h4><div class="wi-farb-ziel"></div></div><div><h4>Deine Tabelle</h4><div class="wi-farb-ist"></div></div><div class="wi-regel"><p class="wi-auftrag"></p><form class="wi-regelform"><label><span>Färbe in <b class="wi-bereich"></b> alle Zellen:</span><select name="op" aria-label="Vergleich">${Object.entries(
      OP,
    )
      .map(([o, t]) => `<option value="${S.esc(o)}">${t}</option>`)
      .join(
        "",
      )}</select></label><label><input name="w" type="text" autocomplete="off" aria-label="Wert" placeholder="Wert"></label><div class="wi-farben" role="group" aria-label="Farbe">${FARBE.map(f => `<button type="button" data-f="${f}" class="fa-${f}" aria-pressed="false" aria-label="${NAME[f]}"></button>`).join("")}</div><button class="laden">Regel anwenden</button></form></div></div>${k.fuss(R.length, "")}`;
    const q = s => el.querySelector(s);
    let farbe = "";
    const trifft = (a, r) => {
      const v = werk.wert("Blatt", a);
      if (r.op == "enthält") return S.T.text(v).toLowerCase().includes(String(r.w).toLowerCase());
      return v != null && S.T.vgl(r.op, v, r.w);
    };
    const male = (wo, r) =>
      (q(wo).innerHTML = S.tabelle(d.blatt, {
        werk,
        klasse: a => (r && Z.includes(a) && trifft(a, r) ? "fa-" + r.farbe : ""),
      }));
    q(".wi-farben").onclick = e => {
      const b = e.target.closest("[data-f]");
      if (!b) return;
      farbe = b.dataset.f;
      q(".wi-farben")
        .querySelectorAll("button")
        .forEach(x => x.setAttribute("aria-pressed", x == b));
    };
    q("form").onsubmit = e => {
      e.preventDefault();
      if (i >= R.length || q("form .laden").disabled) return;
      const roh = q("[name=w]").value.trim();
      if (!roh) return k.melde("Womit soll verglichen werden? Trag einen Wert ein.", "nein");
      if (!farbe) return k.melde("Wähle noch eine Farbe.", "nein");
      const w = S.T.eingabe(roh.replace(/^["„]|["“]$/g, "")).w;
      const r = { op: q("[name=op]").value, w, farbe };
      const z = R[i].ziel;
      male(".wi-farb-ist", r);
      const falsch = Z.filter(a => trifft(a, r) != trifft(a, z));
      if (falsch.length || farbe != z.farbe) {
        fehler++;
        falsch.forEach(a => q(`.wi-farb-ist [data-z="${a}"]`).classList.add("anders"));
        return k.melde(
          falsch.length
            ? `${falsch.length == 1 ? `${falsch[0]} ist` : `${falsch.length} Zellen sind`} noch anders als links${falsch.length == 1 ? `: Dort steht ${S.T.text(werk.wert("Blatt", falsch[0]))}.` : "."}`
            : "Die richtigen Zellen, aber die falsche Farbe.",
          "nein",
        );
      }
      const t = R[i].danach || "Genau wie links!";
      i++;
      k.stand(i);
      q("form .laden").disabled = true;
      if (i == R.length) {
        k.melde(`${k.sterne(1 - fehler / (R.length * 2))} ${t}`, "ja");
        return gut();
      }
      k.melde(t, "ja");
      k.weiter("Nächste Regel", runde);
    };
    function runde() {
      const r = R[i];
      Z = S.T.zellen(r.bereich);
      q(".wi-bereich").textContent = r.bereich;
      farbe = "";
      q("form").reset();
      q("form .laden").disabled = false;
      q(".wi-farben")
        .querySelectorAll("button")
        .forEach(x => x.setAttribute("aria-pressed", false));
      q(".wi-auftrag").innerHTML = `<b>${i + 1}.</b> ${r.t}`;
      male(".wi-farb-ziel", r.ziel);
      male(".wi-farb-ist");
      k.melde("Finde die Regel, die deine Tabelle genauso färbt.");
    }
    runde();
  },
});

/* ---------- Zahlenformate tippen ---------- */
TABSPIEL.neu("formatcode", {
  titel: "Der richtige Code",
  tipps: d => [
    "Eine 0 ist ein Platz für eine Ziffer. Text steht immer in Anführungszeichen, auch das Leerzeichen gehört mit hinein oder davor.",
    "#.##0 setzt Punkte bei den Tausendern. Bei einem Datum heißt T Tag, M Monat und J Jahr, bei einer Uhrzeit h Stunde und m Minute.",
    el => {
      const r = d.runden[+el.querySelector(".wi-code")?.dataset.i || 0];
      return r ? `So kann der Code aussehen: <code>${TABSPIEL.esc(r.code)}</code>` : "Alles geschafft!";
    },
  ],
  bau(el, d, gut, k) {
    const S = TABSPIEL;
    const T = S.T;
    const R = d.runden;
    let i = 0;
    let fehler = 0;
    el.innerHTML = `<div class="wi-code"><p class="wi-auftrag"></p><div class="wi-code-zeile"><div class="wi-code-zelle"><small>In der Zelle steht</small><b class="wi-roh"></b></div><i aria-hidden="true">→</i><div class="wi-code-zelle"><small>Jetzt zeigt Excel</small><b class="wi-jetzt"></b></div><div class="wi-code-zelle soll"><small>So soll es aussehen</small><b class="wi-soll"></b></div></div><form class="xt-eingabe"><b>Typ</b><input type="text" autocomplete="off" autocapitalize="off" spellcheck="false" aria-label="Zahlenformat"><button class="laden">OK</button></form><div class="wi-chips" role="group" aria-label="Bausteine"></div></div>${k.fuss(R.length, "")}`;
    const q = s => el.querySelector(s);
    const ein = q("input");
    const roh = w => (Array.isArray(w) ? T.eingabe(w[0]).w : w);
    // Typografische Anführungszeichen kommen auf dem Tablet von allein
    const sauber = t => t.replace(/[„“”]/g, '"');
    const zeig = (w, c) => T.zeig(roh(w), sauber(c));
    const gleich = (a, b) => a.replace(/\u00a0/g, " ").trim() == b.trim();
    const male = () => {
      const r = R[i];
      const e = ein.value.trim()
        ? zeig(r.w, ein.value)
        : T.zeig(roh(r.w), Array.isArray(r.w) ? (/:/.test(r.w[0]) ? "hh:mm" : "TT.MM.JJJJ") : "Standard");
      const ok = !ein.value.trim() || T.formatOk(sauber(ein.value));
      q(".wi-jetzt").textContent = ok ? e.t || " " : "?";
      q(".wi-jetzt").style.color = e.farbe || "";
    };
    function runde() {
      const r = R[i];
      q(".wi-code").dataset.i = i;
      q(".wi-auftrag").innerHTML = `<b>${i + 1}.</b> ${r.t}`;
      q(".wi-roh").textContent = Array.isArray(r.w) ? r.w[0] : T.text(r.w);
      const s = T.zeig(roh(r.w), r.code);
      q(".wi-soll").textContent = r.soll;
      q(".wi-soll").style.color = s.farbe || "";
      ein.value = "";
      ein.disabled = false;
      q(".xt-eingabe button").disabled = false;
      q(".wi-chips").innerHTML = (r.knoepfe || [])
        .map(
          c =>
            `<button type="button" class="wi-chip" data-c="${S.esc(c)}">${c == " " ? "Leerzeichen" : S.esc(c)}</button>`,
        )
        .join("");
      male();
      k.melde("Tippe den Code oder setz ihn aus den Bausteinen zusammen.");
      k.passt();
    }
    ein.oninput = male;
    q(".wi-chips").onclick = e => {
      const b = e.target.closest("[data-c]");
      if (!b || ein.disabled) return;
      const p = ein.selectionStart ?? ein.value.length;
      ein.value = ein.value.slice(0, p) + b.dataset.c + ein.value.slice(p);
      ein.focus();
      ein.setSelectionRange(p + b.dataset.c.length, p + b.dataset.c.length);
      male();
    };
    q("form").onsubmit = e => {
      e.preventDefault();
      const r = R[i];
      const c = sauber(ein.value.trim());
      if (!c) return k.melde("Das Feld ist noch leer.", "nein");
      if (!T.formatOk(c)) {
        fehler++;
        return k.melde("Dieses Format nimmt Excel nicht an. Steht der Text in Anführungszeichen?", "nein");
      }
      const t = zeig(r.w, c);
      if (!gleich(t.t, r.soll)) {
        fehler++;
        return k.melde(
          `Damit zeigt Excel „${S.esc(t.t)}“. ${r.nein || "Vergleiche es Zeichen für Zeichen mit dem Ziel."}`,
          "nein",
        );
      }
      if ((t.farbe || "") != (T.zeig(roh(r.w), r.code).farbe || "")) {
        fehler++;
        return k.melde(
          "Fast! Es fehlt noch die Farbe. Sie steht vorn in eckigen Klammern, zum Beispiel [Rot].",
          "nein",
        );
      }
      // Der Code muss auch mit anderen Zahlen passen, sonst wäre "2,50 mg" als Text auch richtig
      const p = (r.proben || []).find(([w, s]) => !gleich(zeig(w, c).t, s));
      if (p) {
        fehler++;
        return k.melde(
          `Für diese Zahl passt es. Aus ${Array.isArray(p[0]) ? p[0][0] : T.text(p[0])} macht dein Code aber „${S.esc(zeig(p[0], c).t)}“, richtig wäre „${S.esc(p[1])}“.`,
          "nein",
        );
      }
      ein.disabled = true;
      q(".xt-eingabe button").disabled = true;
      i++;
      k.stand(i);
      const m = r.danach || "Genau so soll es aussehen!";
      if (i == R.length) {
        k.melde(`${k.sterne(1 - fehler / (R.length * 2))} ${m}`, "ja");
        return gut();
      }
      k.melde(m, "ja");
      k.weiter("Nächste Zelle", runde);
    };
    runde();
  },
});

/* ---------- Register: Werte aus einem anderen Blatt ---------- */
TABSPIEL.neu("register", {
  titel: "Von Blatt zu Blatt",
  tipps: () => [
    "Genau wie in Excel: Die Formel hat schon mit = begonnen. Klicke unten auf das Blatt, dann auf die Zelle, dann auf Enter.",
    "Vor dem Ausrufezeichen steht das Blatt, dahinter die Zelle. Hat der Name ein Leerzeichen, schreibt Excel ihn in Hochkommas.",
  ],
  bau(el, d, gut, k) {
    const S = TABSPIEL;
    const N = Object.keys(d.blaetter);
    const B = JSON.parse(JSON.stringify(d.blaetter));
    const R = d.runden;
    let i = 0;
    let fehler = 0;
    let blatt = d.start;
    let wahl = null; // [Blatt, Zelle]
    el.innerHTML = `<div class="wi-reg"><p class="wi-auftrag"></p><div class="wi-mappe"><div class="xt-leiste"><b></b><span class="fx">fx</span><code class="xt-formel"></code><button type="button" class="laden wi-enter">Enter</button></div><div class="wi-mappe-blatt"></div><div class="wi-tabs" role="tablist"></div></div></div>${k.fuss(R.length, "")}`;
    const q = s => el.querySelector(s);
    const bezug = ([b, a]) => (b == d.start ? "" : (/[^\wÄÖÜäöüß]/.test(b) ? `'${b}'` : b) + "!") + a;
    const werk = () => new S.T.Werk(Object.fromEntries(N.map(n => [n, B[n].zellen])));
    // fertig: Der letzte Wert ist da, die nächste Zelle kommt erst in der nächsten Runde
    const male = fertig => {
      const r = R[fertig ? i - 1 : i];
      const z = fertig ? "" : r.in;
      q(".wi-mappe b").textContent = z || "";
      q(".wi-mappe code").innerHTML = fertig
        ? S.bunt("=" + r.ziel)
        : S.bunt("=" + (wahl ? bezug(wahl) : "")) + '<i class="wi-strich"></i>';
      q(".wi-mappe-blatt").innerHTML = S.tabelle(B[blatt], {
        werk: werk(),
        blatt,
        knopf: true,
        klasse: a =>
          blatt == d.start && a == z ? "ziel" : wahl && wahl[0] == blatt && wahl[1] == a ? "gewaehlt" : "",
        inhalt: a =>
          blatt == d.start && a == z && !fertig
            ? S.esc("=" + (wahl ? bezug(wahl) : "")).slice(0, 18)
            : undefined,
      });
      q(".wi-tabs").innerHTML = N.map(
        n =>
          `<button type="button" role="tab" aria-selected="${n == blatt}" data-b="${S.esc(n)}">${S.esc(n)}</button>`,
      ).join("");
      k.passt();
    };
    q(".wi-tabs").onclick = e => {
      const b = e.target.closest("[data-b]");
      if (!b) return;
      blatt = b.dataset.b;
      male();
      q(`[data-b="${CSS.escape(blatt)}"]`).focus({ preventScroll: true });
    };
    q(".wi-mappe-blatt").onclick = e => {
      const b = e.target.closest("[data-z]");
      if (!b || i >= R.length) return;
      if (blatt == d.start && b.dataset.z == R[i].in) return;
      wahl = [blatt, b.dataset.z];
      male();
    };
    q(".wi-enter").onclick = () => {
      if (i >= R.length || q(".wi-enter").disabled) return;
      const r = R[i];
      if (!wahl) return k.melde("Klicke zuerst die Zelle an, aus der der Wert kommt.", "nein");
      if (bezug(wahl) != r.ziel) {
        fehler++;
        const [b] = r.ziel.split("!");
        const falsch = b.replace(/'/g, "") != wahl[0];
        return k.melde(
          falsch
            ? `Auf dem Blatt „${wahl[0]}“ steht das nicht. Schau dir die Namen unten an.`
            : `${wahl[1]} ist die falsche Zelle. Lies noch einmal, was gesucht ist.`,
          "nein",
        );
      }
      B[d.start].zellen[r.in] = "=" + r.ziel;
      blatt = d.start;
      wahl = null;
      const t = r.danach || "Der Wert ist da. Ändert er sich im anderen Blatt, ändert er sich auch hier.";
      i++;
      k.stand(i);
      q(".wi-enter").disabled = true;
      male(true);
      q(`.wi-mappe-blatt [data-z="${r.in}"]`)?.closest("td").classList.add("richtig");
      if (i == R.length) {
        k.melde(`${k.sterne(1 - fehler / (R.length * 1.5))} ${t}`, "ja");
        return gut();
      }
      k.melde(t, "ja");
      k.weiter("Nächster Wert", runde);
    };
    function runde() {
      q(".wi-enter").disabled = false;
      q(".wi-auftrag").innerHTML = `<b>${i + 1}.</b> ${R[i].t}`;
      k.melde(`In ${R[i].in} steht schon ein =. Hol dir jetzt den Wert.`);
      male();
    }
    runde();
  },
});

/* ---------- Gegenüberstellung: Wer kann es nicht gewesen sein? ---------- */
TABSPIEL.neu("gegenueberstellung", {
  titel: "Gegenüberstellung",
  tipps: () => [
    "Lies die Angabe unter jedem Bild. Wer nicht passt, scheidet aus. Tippe auf alle, die es nicht gewesen sein können.",
    "Eine richtige Spur lässt am Ende genau einen übrig.",
  ],
  bau(el, d, gut, k) {
    const R = d.runden;
    const L = d.leute;
    const raus = new Set();
    let wahl = new Set();
    let i = 0;
    let fehler = 0;
    el.innerHTML = `<div class="wi-gegen"><p class="wi-auftrag"></p><div class="wi-reihe-leute">${L.map((x, n) => `<button type="button" data-n="${n}" aria-pressed="false"><span class="wi-nr">${n + 1}</span><img src="${x.bild}" alt=""><b>${x.name}</b><small></small></button>`).join("")}</div><p class="wi-gegen-knopf"><button type="button" class="laden">Ausschließen</button></p></div>${k.fuss(R.length, "")}`;
    const q = s => el.querySelector(s);
    const K = [...el.querySelectorAll("[data-n]")];
    const runde = () => {
      wahl = new Set();
      q(".wi-auftrag").innerHTML = `<b>Spur ${i + 1}:</b> ${R[i].t}`;
      K.forEach((b, n) => {
        b.querySelector("small").innerHTML = R[i].zeig(L[n].a);
        b.setAttribute("aria-pressed", false);
      });
      q(".wi-gegen-knopf button").disabled = false;
      k.melde("Wer scheidet aus?");
    };
    q(".wi-reihe-leute").onclick = e => {
      const b = e.target.closest("[data-n]");
      if (!b || b.disabled || i >= R.length || q(".wi-gegen-knopf button").disabled) return;
      const n = +b.dataset.n;
      wahl.has(n) ? wahl.delete(n) : wahl.add(n);
      b.setAttribute("aria-pressed", wahl.has(n));
    };
    q(".wi-gegen-knopf button").onclick = () => {
      if (i >= R.length) return;
      const r = R[i];
      const soll = L.map((_, n) => n).filter(n => !raus.has(n) && r.raus(L[n].a));
      const zuviel = [...wahl].find(n => !soll.includes(n));
      const fehlt = soll.find(n => !wahl.has(n));
      if (zuviel !== undefined || fehlt !== undefined) {
        fehler++;
        const n = zuviel ?? fehlt;
        return k.melde(
          `${L[n].name} ${r.zeig(L[n].a).replace(/<br>/g, " ")}. ${zuviel !== undefined ? "Das passt zur Spur, also bleibt " + L[n].name + " stehen." : "Passt das zur Spur?"}`,
          "nein",
        );
      }
      soll.forEach(n => {
        raus.add(n);
        K[n].disabled = true;
        K[n].classList.add("raus");
      });
      i++;
      k.stand(i);
      q(".wi-gegen-knopf button").disabled = true;
      if (i == R.length) {
        q(".wi-gegen").classList.add("fertig");
        const n = L.findIndex((_, m) => !raus.has(m));
        K[n].classList.add("taeter");
        K[n].querySelector("small").innerHTML = "";
        if (d.taeterbild) K[n].querySelector("img").src = d.taeterbild;
        q(".wi-auftrag").innerHTML = d.ende;
        q(".wi-gegen-knopf").remove();
        k.melde(`${k.sterne(1 - fehler / (R.length * 1.5))} ${r.danach || "Nur einer bleibt übrig."}`, "ja");
        return gut();
      }
      k.melde(r.danach || `${soll.length} weniger.`, "ja");
      k.weiter("Nächste Spur", runde);
    };
    runde();
  },
});
