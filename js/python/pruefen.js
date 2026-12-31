/* Python-Werkstatt, Teil 9: Stimmt die Lösung?

   Eine Stufe einer Aufgabe (siehe aufgabe.js) kann so geprüft werden, auch mehreres zusammen:
     loesung      Musterlösung. Mit den Eingaben aus proben laufen beide Programme, dann wird die Ausgabe verglichen.
     proben       [["17"], ["12", "Kai"]]: Eingaben je Probe. Ohne proben gibt es eine Probe ohne Eingaben.
     was          "text" (Zeile für Zeile, Groß und Klein und Satzzeichen sind egal), "genau" (jedes Zeichen zählt),
                  "zahlen" (nur die Zahlen in der Ausgabe), "keine" (Ausgabe ist egal)
     buehne       "hilde": Die Zeichnung muss aussehen wie bei der Musterlösung. bild: false schaltet das ab,
                  bild: "form" lässt jede Größe zu
                  "happs": auf allen karten alle füttern und zur Ladestation. "waerme": Bärbel geht es gut
     muss         ["fuer", "def:flaeche", "zeilen:6"]: Das muss im Programm vorkommen, siehe MUSS
     ruf          [["flaeche(3, 4)", "12"]]: Diese Aufrufe müssen das ergeben. Der zweite Wert ist auch Python.
     tests        [{ t: "Was wird geprüft?", f: probe => true oder "Das stimmt nicht" }]
                  probe(["5"], { wuerfel: 3 }) lässt das Programm laufen: { aus, fehler, L, wert(Name) }

   PRUEFE(Stufe, Text) → { ziele: [{ t, ok, w }], proben: [{ ein, ok, w, soll }], alles }     w ist der Hinweis */
const PRUEFE = (() => {
  const GRENZE = 400000; // so viele Schritte darf eine Probe dauern

  /* ---------- Was muss im Programm vorkommen? ---------- */
  const zaehle = (B, f) => {
    let n = 0;
    PY.jeder(B.rumpf, k => {
      if (f(k)) n++;
    });
    return n;
  };
  const ruft = n => k => k.t == "ruf" && k.f.n == n;
  // Kürzel: [Text für die Liste, Zählfunktion]
  const MUSS = {
    fuer: ["mit einer for-Schleife", k => k.t == "fuer"],
    solange: ["mit einer while-Schleife", k => k.t == "solange"],
    wenn: ["mit if", k => k.t == "wenn"],
    elif: ["mit elif", k => k.t == "wenn" && k.faelle.length > 1],
    sonst: ["mit else", k => k.t == "wenn" && !!k.sonst],
    gib: ["mit return", k => k.t == "gib" && !!k.wert],
    raus: ["mit break", k => k.t == "raus"],
    versuche: ["mit try und except", k => k.t == "versuche"],
    input: ["mit einer Eingabe", ruft("input")],
    int: ["mit int()", ruft("int")],
    float: ["mit float()", ruft("float")],
    und: ["mit and", k => k.t == "und"],
    oder: ["mit or", k => k.t == "oder"],
    rest: ["mit %", k => (k.t == "zwei" || k.t == "aendere") && k.op == "%"],
    ftext: ["mit einem f-Text", k => k.t == "ftext"],
    liste: ["mit einer Liste", k => k.t == "liste"],
    append: ["mit append()", ruft("append")],
    aendere: ["mit += oder -=", k => k.t == "aendere"],
    zufall: [
      "mit dem Zufall",
      k => k.t == "ruf" && ["randint", "choice", "random", "sample", "shuffle"].includes(k.f.n),
    ],
  };
  function muss(m, B, text) {
    const [kurz, was, mehr] = (Array.isArray(m) ? m[0] : m).split(":");
    const t = Array.isArray(m) ? m[1] : null;
    if (kurz == "def") {
      let da = null;
      PY.jeder(B.rumpf, k => {
        if (k.t == "def" && (!was || k.n == was)) da = k;
      });
      if (!da)
        return [
          t || (was ? `mit der Funktion ${was}()` : "mit einer eigenen Funktion"),
          false,
          was ? `Es fehlt eine Funktion mit dem Namen ${was}.` : "Schreib eine eigene Funktion mit def.",
        ];
      const P = da.parameter?.length || 0;
      if (mehr !== undefined && P != mehr)
        return [
          t || `mit der Funktion ${was}()`,
          false,
          `Die Funktion ${was} soll ${mehr == 1 ? "einen Parameter" : mehr == 0 ? "keinen Parameter" : mehr + " Parameter"} haben.`,
        ];
      return [t || (was ? `mit der Funktion ${was}()` : "mit einer eigenen Funktion"), true, ""];
    }
    if (kurz == "ruf")
      return [
        t || `ruft ${was}() auf`,
        zaehle(B, ruft(was)) >= (mehr || 1),
        `${was}() muss ${mehr > 1 ? mehr + "-mal " : ""}aufgerufen werden.`,
      ];
    if (kurz == "kommentar")
      return [
        t || (was ? `mit ${was} Kommentaren` : "mit einem Kommentar"),
        B.kommentare.filter(k => k.text.length > 2).length >= (was || 1),
        "Ein Kommentar beginnt mit dem Zeichen #.",
      ];
    if (kurz == "zeilen") {
      const n = text.split("\n").filter(z => z.trim() && !/^\s*#/.test(z)).length;
      return [
        t || (was == 1 ? "in einer einzigen Zeile" : `höchstens ${was} Zeilen`),
        n <= was,
        `Du hast ${n} Zeilen. Geht es kürzer?`,
      ];
    }
    if (kurz == "ohne") {
      const [name, f] = MUSS[was] || [`ohne ${was}()`, ruft(was)];
      return [
        t || name.replace(/^mit (einer|einem)?/, "ohne").replace("ohne ohne", "ohne"),
        !zaehle(B, f),
        `Diesmal geht es ohne ${name.replace(/^mit (einer |einem )?/, "")}.`,
      ];
    }
    const [name, f] = MUSS[kurz];
    const n = zaehle(B, f);
    return [
      t ||
        (was > 1
          ? name.replace(/^mit (einer |einem )?/, `mit ${was} `).replace(/Schleife$/, "Schleifen")
          : name),
      n >= (was || 1),
      `In diese Lösung gehört ${name.replace(/^mit (einer|einem) /, (_, e) => (e == "einer" ? "eine " : "ein ")).replace(/^mit /, "")}.`,
    ];
  }

  /* ---------- Ausgaben vergleichen ---------- */
  const zeilen = t =>
    t
      .split("\n")
      .map(z => z.trimEnd())
      .filter((z, i, A) => z || A.slice(i).some(Boolean));
  // Groß und klein, Satzzeichen und Leerzeichen sind egal. Punkt, Komma und Minus zählen nur in Zahlen
  const einfach = z =>
    z
      .toLowerCase()
      .replace(/[!?:;"'„“”‚‘’()–…]/g, " ")
      .replace(/[.,-]/g, (m, i, t) =>
        /\d/.test(t[i + 1] || "") && (m == "-" || /\d/.test(t[i - 1] || "")) ? m : " ",
      )
      .replace(/\s+/g, " ")
      .trim();
  const ZAHL = /-?\d+(?:\.\d+)?/g;
  const kurz = (t, n = 46) => ([...t].length > n ? [...t].slice(0, n - 1).join("") + "…" : t);
  const zeig = t => `„${PY.esc(kurz(t))}“`;

  // "" heißt: gleich. Sonst steht da, was nicht stimmt
  function vergleich(ist, soll, was) {
    if (was == "keine") return "";
    if (was == "zahlen") {
      const [A, B] = [ist, soll].map(t => t.match(ZAHL) || []);
      const nah = (a, b) => Math.abs(a - b) <= 1e-6 * Math.max(1, Math.abs(b));
      // Die gesuchten Zahlen müssen der Reihe nach vorkommen. Dazwischen dürfen andere stehen
      let i = 0;
      for (const a of A) if (i < B.length && nah(a, B[i])) i++;
      if (i == B.length) return "";
      return A.length
        ? `Herauskommen soll ${B[i]}. Bei dir kommt ${A.slice(0, 5)
            .map(a => kurz(a, 18))
            .join(", ")} heraus.`
        : `Herauskommen soll ${B[i]}. Bei dir steht keine Zahl.`;
    }
    const f = was == "genau" ? z => z : einfach;
    let [A, B] = [zeilen(ist), zeilen(soll)];
    if (was != "genau") [A, B] = [A.filter(z => f(z)), B.filter(z => f(z))];
    for (let i = 0; i < Math.max(A.length, B.length); i++) {
      if (A[i] !== undefined && B[i] !== undefined && f(A[i]) == f(B[i])) continue;
      const wo =
        B.length > 1
          ? `Zeile ${i + 1} der Ausgabe soll ${zeig(B[i] ?? "")} sein.`
          : `Herauskommen soll ${zeig(B[i] ?? "")}.`;
      if (B[i] === undefined)
        return `Nach ${zeig(B.at(-1) ?? "")} soll nichts mehr kommen. Bei dir kommt noch ${zeig(A[i])}.`;
      if (A[i] === undefined)
        return A.length ? `${wo} Bei dir hört es vorher auf.` : `${wo} Dein Programm gibt nichts aus.`;
      return `${wo} Bei dir steht ${zeig(A[i])}.`;
    }
    return "";
  }

  const lauf = (text, ein = [], o = {}) => {
    // Womit nach etwas gefragt wird, ist egal. Verglichen wird nur, was print ausgibt
    const r = PY.sofort(text, {
      ein,
      ohneFrage: true,
      grenze: GRENZE,
      wuerfel: 7,
      jetzt: new Date(2027, 1, 26, 21, 15),
      ...o,
    });
    r.wert = n => r.L?.G.v.get(n);
    return r;
  };
  const eingaben = E => E.map(e => `„${PY.esc(e)}“`).join(" und ");
  const panne = (r, ein) =>
    r.fehler
      ? `${ein?.length ? `Bei der Eingabe ${eingaben(ein)} gibt es einen Fehler in Zeile ${r.fehler.zeile || "?"}. ` : `Fehler in Zeile ${r.fehler.zeile || "?"}. `}${PY.erklaere(r.fehler).t}`
      : r.offen
        ? "Dein Programm fragt öfter nach einer Eingabe, als es soll."
        : "";

  function PRUEFE(T, text) {
    const ziele = [];
    const proben = [];
    let baum;
    try {
      baum = PY.lies(text);
    } catch (e) {
      return { ziele, proben, alles: false, fehler: e };
    }
    const dazu = (t, ok, w = "") => ziele.push({ t, ok: !!ok, w: ok ? "" : w });

    if (T.buehne == "happs") {
      (T.karten || [T.karte]).forEach((karte, i, K) => {
        const r = lauf(text, T.proben?.[0] || [], { karte });
        const w = panne(r) || BUEHNE.happsFehlt(r.L);
        dazu(
          K.length > 1 ? `Karte ${i + 1}` : "Happs ist fertig",
          !w,
          (K.length > 1 ? `Karte ${i + 1}: ` : "") + w,
        );
      });
    } else if (T.buehne == "waerme") {
      (T.starts || [22]).forEach((start, i, S) => {
        const r = lauf(text, [], { start });
        const w = panne(r) || BUEHNE.waermeFehlt(r.L);
        dazu(S.length > 1 ? `Start bei ${start} Grad` : "Bärbel geht es gut", !w, w);
      });
    } else if (T.buehne == "hilde" && T.bild !== false && T.loesung) {
      const P = T.proben || [[]];
      let w = "";
      for (const ein of P) {
        const r = lauf(text, ein);
        w = panne(r, ein);
        if (!w) {
          const a = r.L.lager.hilde || { D: [] };
          const b = lauf(T.loesung, ein).L.lager.hilde;
          if (!a.D.some(d => d.a == "strich")) w = "Hilde hat noch nichts gezeichnet.";
          else if (!BUEHNE.gleich(a, b, { groesse: T.bild != "form" }))
            w = "Das Bild sieht noch nicht aus wie die Vorlage.";
        }
        if (w) break;
      }
      dazu("Das Bild stimmt", !w, w);
    } else if (T.loesung && T.was != "keine") {
      const P = T.proben || [[]];
      P.forEach(ein => {
        const soll = lauf(T.loesung, ein, T.lauf);
        const r = lauf(text, ein, T.lauf);
        let w = panne(r, ein);
        if (!w && r.gefragt < soll.gefragt && T.was != "zahlen")
          w = `Dein Programm fragt ${r.gefragt ? `nur ${r.gefragt}-mal` : "gar nicht"} nach einer Eingabe.`;
        if (!w) {
          w = vergleich(r.aus, soll.aus, T.was);
          if (w && ein.length) w = `Eingabe ${eingaben(ein)}: ${w}`;
        }
        proben.push({ ein, ok: !w, w, soll: soll.aus, ist: r.aus });
      });
      if (!P[0].length && P.length == 1) {
        // Eine einzige Probe ohne Eingaben: Dafür reicht ein Punkt in der Liste
        const [p] = proben.splice(0);
        dazu(T.zielText || "Die Ausgabe stimmt", p.ok, p.w);
      }
    }

    (T.ruf || []).forEach(([a, b]) => {
      const r = lauf(`${text}\nprint(repr(${a}))`, T.proben?.[0] || []);
      const soll = lauf(`print(repr(${b}))`).aus.trim();
      const ist = r.aus.trimEnd().split("\n").at(-1);
      const w = r.fehler
        ? panne(r)
        : ist == soll || Math.abs(ist - soll) < 1e-9
          ? ""
          : `${a} soll ${PY.esc(soll)} ergeben, bei dir ist es ${PY.esc(ist)}.${ist == "None" ? " Fehlt ein return?" : ""}`;
      dazu(`<code>${PY.esc(a)}</code> ergibt ${PY.esc(soll)}`, !w, w);
    });
    (T.tests || []).forEach(({ t, f }) => {
      let w;
      try {
        w = f((ein, o) => lauf(text, ein, { ...T.lauf, ...o }), { text, baum, lauf });
      } catch (e) {
        w = e instanceof PY.Fehler ? PY.erklaere(e).t : String(e.message);
      }
      dazu(t, w === true || w === "", w || "Das stimmt noch nicht.");
    });
    (T.muss || []).forEach(m => dazu(...muss(m, baum, text)));

    return { ziele, proben, alles: [...ziele, ...proben].every(z => z.ok) };
  }

  // Die Texte für die Liste, bevor etwas geprüft ist
  PRUEFE.liste = T => {
    const Z = [];
    if (T.buehne == "happs")
      (T.karten || [T.karte]).forEach((_, i, K) =>
        Z.push(K.length > 1 ? `Karte ${i + 1}` : "Happs ist fertig"),
      );
    else if (T.buehne == "waerme")
      (T.starts || [22]).forEach((s, i, S) =>
        Z.push(S.length > 1 ? `Start bei ${s} Grad` : "Bärbel geht es gut"),
      );
    else if (T.buehne == "hilde" && T.bild !== false && T.loesung) Z.push("Das Bild stimmt");
    else if (T.loesung && T.was != "keine" && !T.proben) Z.push(T.zielText || "Die Ausgabe stimmt");
    (T.ruf || []).forEach(([a, b]) =>
      Z.push(`<code>${PY.esc(a)}</code> ergibt ${PY.esc(lauf(`print(repr(${b}))`).aus.trim())}`),
    );
    (T.tests || []).forEach(({ t }) => Z.push(t));
    const leer = PY.lies("");
    (T.muss || []).forEach(m => Z.push(muss(m, leer, "")[0]));
    return Z;
  };
  PRUEFE.vergleich = vergleich;
  PRUEFE.lauf = lauf;
  return PRUEFE;
})();
