/* Filomenas Werkbank (Modul 2.4.2): ein ganz kleines CAD-Programm für alle, die kein Konto bei Onshape haben.
   Man baut wie in Onshape: Ebene wählen, Form und Maße eingeben, austragen, rotieren oder zur Spitze ausformen.
   Das Modell bleibt im Browser. Es lässt sich als STL-Datei speichern.

   WERKBANK(el, { ziel, start, geschafft })
     ziel       Bauplan zum Vergleichen, siehe bauen.js. Ohne ziel baut man frei.
     start      Bauplan, mit dem es losgeht. Ohne start ist die Werkbank leer.
     geschafft  wird aufgerufen, wenn das Modell zum Ziel passt. Bekommt { flaechen }.
     pruefe     (modell) → { ok, text } statt ziel, wenn es nur Regeln gibt
     geaendert  (Schritte, modell) → … nach jeder Änderung. Die Schritte passen später wieder in liste
     liste      Schritte statt start, um dort weiterzubauen
     zeichen    (Befehl) → Adresse des Bildes, wenn die Werkbank nicht auf der Lernwebseite läuft
     speichern  false: kein Knopf für die STL-Datei
   WERKBANK.auf(o)  öffnet die Werkbank in einem großen Fenster über der Seite */
const WERKBANK = (() => {
  const EBENE = { oben: "Top (oben)", vorn: "Front (vorn)", rechts: "Right (rechts)" };
  const FORM = { rechteck: "Rechteck", kreis: "Kreis", vieleck: "Vieleck", punkte: "Linienzug" };
  const WAS = { neu: "Neu", dazu: "Hinzufügen", weg: "Entfernen" };
  const TU = { austragen: "Linear austragen", rotieren: "Rotieren", ausformung: "Ausformung" };
  const NEU = {
    austragen: {
      tu: "austragen",
      was: "dazu",
      auf: "oben",
      ab: 0,
      form: "rechteck",
      x: 0,
      y: 0,
      b: 40,
      h: 30,
      r: 0,
      d: 20,
      n: 6,
      p: "0 | 0\n40 | 0\n0 | 30",
      tiefe: 20,
      gegen: false,
      alles: false,
    },
    rotieren: {
      tu: "rotieren",
      was: "dazu",
      auf: "vorn",
      form: "punkte",
      p: "0 | 0\n15 | 0\n0 | 30",
      winkel: 360,
    },
    ausformung: {
      tu: "ausformung",
      was: "dazu",
      auf: "oben",
      ab: 0,
      form: "rechteck",
      x: 0,
      y: 0,
      b: 40,
      h: 40,
      r: 0,
      d: 40,
      n: 6,
      p: "0 | 0\n40 | 0\n20 | 30",
      tiefe: 40,
      ob: 0,
    },
  };
  const LEER = [
    [-32, 32],
    [-32, 32],
    [-32, 32],
  ]; // so groß ist das Fenster ohne Körper
  const zahl = x => {
    const z = parseFloat(String(x).replace(",", "."));
    return Number.isFinite(z) ? z : 0;
  };
  const punkte = t =>
    String(t)
      .split(/\n|;/)
      .map(z => (z.match(/-?\d+(?:[.,]\d+)?/g) || []).map(zahl))
      .filter(z => z.length >= 2)
      .map(z => z.slice(0, 2));

  // Aus den Feldern im Fenster wird ein Schritt für bauen.js
  function schritt(s) {
    const [x, y, b, h, d] = [s.x, s.y, s.b, s.h, s.d].map(zahl);
    const F = {
      rechteck: () => ({
        rechteck: [x, y, x + b, y + h],
        rund: Math.min(zahl(s.r), b / 2 - 0.01, h / 2 - 0.01),
      }),
      kreis: () => ({ kreis: [x, y, d / 2] }),
      vieleck: () => ({ vieleck: [x, y, d / 2, Math.max(3, Math.round(zahl(s.n)))] }),
      punkte: () => ({ punkte: punkte(s.p) }),
    };
    const form = F[s.form]();
    const S = { tu: s.tu, was: s.was, auf: s.auf, ab: zahl(s.ab), form };
    if (s.tu == "austragen") Object.assign(S, { tiefe: zahl(s.tiefe), gegen: !!s.gegen, alles: !!s.alles });
    if (s.tu == "rotieren") S.winkel = zahl(s.winkel) || 360;
    if (s.tu == "ausformung") {
      const P = BAUEN.zug(form).map(e => e.a);
      const m =
        s.form == "rechteck"
          ? [x + b / 2, y + h / 2]
          : s.form == "punkte"
            ? [0, 1].map(i => P.reduce((a, p) => a + p[i], 0) / P.length)
            : [x, y];
      const k = zahl(s.ob) / (s.form == "rechteck" ? b : s.form == "punkte" ? 1 : d);
      if (k > 0 && s.form != "punkte") {
        // Oben dieselbe Form, nur kleiner oder größer und genau über der Mitte
        const klein = {
          rechteck: () => ({
            rechteck: [m[0] - (b * k) / 2, m[1] - (h * k) / 2, m[0] + (b * k) / 2, m[1] + (h * k) / 2],
          }),
          kreis: () => ({ kreis: [x, y, (d * k) / 2] }),
          vieleck: () => ({ vieleck: [x, y, (d * k) / 2, Math.max(3, Math.round(zahl(s.n)))] }),
        };
        Object.assign(S, { tiefe: zahl(s.tiefe), oben: klein[s.form]() });
      } else Object.assign(S, { tiefe: zahl(s.tiefe), spitze: m });
    }
    return S;
  }
  // Umgekehrt: Aus einem Bauplan werden Felder, mehrere Formen werden zu mehreren Schritten
  const felder = plan =>
    plan.flatMap(s0 =>
      // Ein Loch in der Skizze wird ein eigener Schritt, der wieder etwas wegnimmt
      [s0, ...(s0.loch ? [{ ...s0, form: s0.loch, was: "weg" }] : [])].flatMap(s =>
        [].concat(s.form).map((f, i) => {
          const r = f.rechteck;
          const w = f.kreis || f.vieleck;
          return {
            ...NEU[s.tu],
            was: i ? s.was || "dazu" : s.was || "neu",
            auf: s.auf,
            ab: s.ab || 0,
            ...(r
              ? { form: "rechteck", x: r[0], y: r[1], b: r[2] - r[0], h: r[3] - r[1], r: f.rund || 0 }
              : w
                ? { form: f.kreis ? "kreis" : "vieleck", x: w[0], y: w[1], d: 2 * w[2], n: w[3] || 6 }
                : { form: "punkte", p: f.punkte.map(p => `${p[0]} | ${p[1]}`).join("\n") }),
            ...(s.tiefe ? { tiefe: s.tiefe } : {}),
            gegen: !!s.gegen,
            alles: !!s.alles,
            ...(s.winkel ? { winkel: s.winkel } : {}),
            ...(s.oben?.rechteck ? { ob: s.oben.rechteck[2] - s.oben.rechteck[0] } : {}),
          };
        }),
      ),
    );
  const geht = s => {
    if (s.form == "punkte" && punkte(s.p).length < 3) return "Ein Linienzug braucht mindestens drei Punkte.";
    if (s.form == "rechteck" && (zahl(s.b) <= 0 || zahl(s.h) <= 0))
      return "Breite und Höhe müssen größer als 0 sein.";
    if ((s.form == "kreis" || s.form == "vieleck") && zahl(s.d) <= 0)
      return "Der Durchmesser muss größer als 0 sein.";
    if (s.tu != "rotieren" && !s.alles && zahl(s.tiefe) <= 0) return "Die Tiefe muss größer als 0 sein.";
    if (s.tu == "rotieren" && punkte(s.p).some(p => p[0] < 0))
      return "Alle Punkte müssen rechts der Drehachse liegen. Der erste Wert darf nicht negativ sein.";
    return "";
  };

  function bank(el, o = {}) {
    let L = o.liste ? o.liste.map(s => ({ ...s })) : felder(o.start || []);
    const zeichen = o.zeichen || (k => `bilder/filomena/befehle/${k}.svg`);
    let wahl = L.length - 1;
    let modell = { flaechen: [], teile: [] };
    el.classList.add("wkb");
    el.innerHTML = `<div class="wkb-liste"><h4>Feature-Liste</h4><ol></ol><div class="wkb-dazu">${Object.keys(
      TU,
    )
      .map(k => `<button type="button" data-tu="${k}"><img src="${zeichen(k)}" alt="">${TU[k]}</button>`)
      .join(
        "",
      )}</div></div><div class="wkb-bild"></div><form class="wkb-werte" autocomplete="off"></form><div class="wkb-fuss"><p class="satz" role="status">Wähle links einen Befehl. Der erste Körper entsteht.</p>${o.ziel || o.pruefe ? '<button type="button" class="pr">Prüfen</button>' : ""}${o.speichern === false ? "" : '<button type="button" class="hell stl">Als STL speichern</button>'}</div>`;
    const q = s => el.querySelector(s);
    const f = FENSTER(q(".wkb-bild"), {
      modell,
      raum: LEER,
      ebene: "alle",
      name: "Dein Modell",
      spinne: !o.zeichen,
    });
    const satz = (t, art = "") => {
      const s = q(".satz");
      s.className = "satz " + art;
      s.innerHTML = t;
    };

    function liste() {
      q("ol").innerHTML = L.map(
        (s, i) =>
          `<li class="${i == wahl ? "da" : ""}"><button type="button" data-i="${i}"><img src="${zeichen(s.tu)}" alt=""><span><b>${TU[s.tu]} ${i + 1}</b>${{ neu: "Neu:", dazu: "+", weg: "−" }[i ? s.was : "neu"]} ${FORM[s.form]}</span></button><button type="button" class="wkb-weg" data-weg="${i}" aria-label="${TU[s.tu]} ${i + 1} löschen">×</button></li>`,
      ).join("");
      q("li.da")?.scrollIntoView({ block: "nearest" });
    }
    function werte() {
      const s = L[wahl];
      const w = q(".wkb-werte");
      if (!s) return (w.innerHTML = "");
      const feld = (k, t, e = "mm") =>
        `<label>${t}<span><input name="${k}" inputmode="decimal" value="${String(s[k]).replace(".", ",")}">${e}</span></label>`;
      const wahlfeld = (k, t, W) =>
        `<label>${t}<select name="${k}">${Object.entries(W)
          .map(([a, b]) => `<option value="${a}"${s[k] == a ? " selected" : ""}>${b}</option>`)
          .join("")}</select></label>`;
      const quer = { oben: ["x", "y"], vorn: ["x", "z"], rechts: ["y", "z"] }[s.auf];
      w.innerHTML = `<h4>${TU[s.tu]} ${wahl + 1}</h4>${
        wahl
          ? `<div class="wkb-was" role="group" aria-label="Was passiert mit dem Material?">${Object.entries(
              WAS,
            )
              .map(
                ([k, t]) =>
                  `<button type="button" data-was="${k}" aria-pressed="${s.was == k}">${t}</button>`,
              )
              .join("")}</div>`
          : ""
      }${wahlfeld("auf", "Ebene", EBENE)}${s.tu == "rotieren" ? "" : feld("ab", "Abstand")}${
        s.tu == "rotieren"
          ? `<label class="lang">Profil: Abstand von der Achse | Höhe<textarea name="p" rows="6" spellcheck="false">${s.p}</textarea></label>${feld("winkel", "Drehwinkel", "°")}`
          : `${wahlfeld("form", "Form", FORM)}${
              s.form == "rechteck"
                ? feld("x", `Ecke bei ${quer[0]}`) +
                  feld("y", `Ecke bei ${quer[1]}`) +
                  feld("b", `Breite (${quer[0]})`) +
                  feld("h", `Höhe (${quer[1]})`) +
                  feld("r", "Eckenradius")
                : s.form == "punkte"
                  ? `<label class="lang">Ecken: ${quer[0]} | ${quer[1]}<textarea name="p" rows="6" spellcheck="false">${s.p}</textarea></label>`
                  : feld("x", `Mitte bei ${quer[0]}`) +
                    feld("y", `Mitte bei ${quer[1]}`) +
                    feld("d", "Durchmesser") +
                    (s.form == "vieleck" ? feld("n", "Ecken", "") : "")
            }${s.alles ? "" : feld("tiefe", s.tu == "ausformung" ? "Höhe" : "Tiefe")}${s.tu == "ausformung" && s.form != "punkte" ? feld("ob", s.form == "rechteck" ? "Breite oben (0 = Spitze)" : "Durchmesser oben (0 = Spitze)") : ""}`
      }${
        s.tu == "austragen"
          ? `<div class="wkb-haken"><label><input type="checkbox" name="gegen"${s.gegen ? " checked" : ""}>umkehren</label><label><input type="checkbox" name="alles"${s.alles ? " checked" : ""}>durch alles</label></div>`
          : ""
      }`;
    }
    function baue() {
      const fehler = L.map(geht);
      const i = fehler.findIndex(Boolean);
      if (i >= 0) return satz(`Schritt ${i + 1}: ${fehler[i]}`, "nein");
      try {
        modell = L.length ? BAUEN.baue(L.map(schritt)) : { flaechen: [], teile: [] };
        o.geaendert?.(L, modell);
      } catch (e) {
        return satz("Aus diesen Werten kann Filomena nichts bauen. Kreuzen sich Linien?", "nein");
      }
      const leer = !modell.flaechen.length;
      f.zeig({
        modell,
        ebene: leer ? "alle" : null,
        raum: leer ? LEER : null,
        malfarbe: a => (a.s.i == wahl && L.length > 1 ? 1 : 0),
      });
      if (leer) return satz("Wähle links einen Befehl. Der erste Körper entsteht.");
      const g = BAUEN.grenzen(modell).map(([a, b]) => PRUEFEN.komma(b - a));
      satz(`Größe ${g.join(" × ")} mm, Volumen ${PRUEFEN.komma(BAUEN.volumen(modell), 0)} mm³`);
    }
    const alles = () => (liste(), werte(), baue());

    el.addEventListener("click", e => {
      const b = e.target.closest("button");
      if (!b) return;
      if (b.dataset.tu) {
        L.push({ ...NEU[b.dataset.tu], was: L.length ? "dazu" : "neu" });
        wahl = L.length - 1;
        alles();
      } else if (b.dataset.i) {
        wahl = +b.dataset.i;
        alles();
      } else if (b.dataset.weg) {
        L.splice(+b.dataset.weg, 1);
        if (L.length) L[0].was = "neu";
        wahl = Math.min(wahl, L.length - 1);
        alles();
      } else if (b.dataset.was) {
        L[wahl].was = b.dataset.was;
        alles();
      } else if (b.classList.contains("stl")) {
        if (!modell.flaechen.length) return satz("Hier ist noch nichts zum Speichern.", "nein");
        speichern(modell.flaechen, "mein-modell");
      } else if (b.classList.contains("pr")) {
        if (!modell.flaechen.length) return satz("Baue zuerst einen Körper.", "nein");
        if (o.pruefe) {
          const r = o.pruefe(modell);
          if (r.ok) return o.zu?.();
          return satz(r.text, "nein");
        }
        const v = PRUEFEN.vergleich(FENSTER.hol(o.ziel), modell, o);
        if (v.gut) {
          satz("Passt genau! Filomena legt los.", "ja");
          o.geschafft?.(modell);
          return o.zu?.();
        }
        zeigUnterschied(f, v);
        satz(v.text.join(" "), "nein");
      }
    });
    let warte = 0;
    q(".wkb-werte").addEventListener("input", e => {
      const s = L[wahl];
      const t = e.target;
      s[t.name] = t.type == "checkbox" ? t.checked : t.value;
      clearTimeout(warte);
      if (t.tagName == "SELECT" || t.type == "checkbox") return alles();
      warte = setTimeout(() => (liste(), baue()), 180);
    });
    q(".wkb-werte").addEventListener("submit", e => e.preventDefault());
    alles();
    return { liste: () => L, modell: () => modell };
  }

  // Blau stimmt, Rot ist zu viel, Grün fehlt
  function zeigUnterschied(f, v) {
    const farbe = new Map();
    const nimm = (F, c) =>
      (F || []).map(x => {
        const y = { ...x, s: { ...x.s, name: c + x.s.name } };
        farbe.set(y, c);
        return y;
      });
    const F = [...nimm(v.gemein, 0), ...nimm(v.fehlt, 1), ...nimm(v.zuviel, 2)];
    if (!F.length) return false;
    f.zeig({
      modell: { flaechen: F },
      plan: null,
      raum: null,
      ebene: null,
      skizze: null,
      masse: [],
      malfarbe: a => farbe.get(a) || 0,
    });
    return true;
  }

  function speichern(F, name) {
    const a = document.createElement("a");
    a.href = URL.createObjectURL(new Blob([STL.schreib(F, name)], { type: "model/stl" }));
    a.download = name + ".stl";
    a.click();
    setTimeout(() => URL.revokeObjectURL(a.href), 4000);
  }

  bank.auf = o => {
    const d = document.createElement("dialog");
    d.className = "wkb-dialog inhalt";
    d.setAttribute("aria-label", "Filomenas Werkbank");
    d.innerHTML = `<header><img src="bilder/figuren/filomena.svg" alt=""><div><h3>Filomenas Werkbank</h3><p>${o.satz || "Hier baust du ohne Konto. Die Schritte sind dieselben wie in Onshape."}</p></div><button type="button" class="hell zu">Schließen</button></header><div class="wkb-platz"></div>`;
    document.body.append(d);
    d.addEventListener("close", () => d.remove());
    d.querySelector(".zu").onclick = () => d.close();
    d.showModal();
    return bank(d.querySelector(".wkb-platz"), {
      ...o,
      zu: () => setTimeout(() => d.open && d.close(), 900),
    });
  };
  bank.zeigUnterschied = zeigUnterschied;
  bank.speichern = speichern;
  bank.schritt = schritt;
  bank.felder = felder;
  return bank;
})();
