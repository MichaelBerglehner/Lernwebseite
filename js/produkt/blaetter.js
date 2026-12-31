/* Die Blätter der Produktakte (Modul 2.4.6). Die Daten verwaltet akte.js, das Aussehen steht in css/projektmappe.css
   (Klassen pm-) und css/produktakte.css (Klassen pa-).

   Ein Blatt:
     n             Name auf dem Reiter
     fertig(d, o)  ist alles Wichtige ausgefüllt? Dann zählt der Schritt in der Stunde als gelöst.
     fehlt(d, o)   Satz, was noch fehlt
     vor(d)        legt leere Zeilen an, damit man sofort losschreiben kann
     html(d, o)    Inhalt. Felder mit data-f="muss.0.t" schreiben von selbst in die Akte, data-bild="foto1" nimmt ein Foto.
     an(el, neu, o)   Knöpfe zum Laufen bringen. neu(Auswahl) zeichnet das Blatt neu und setzt den Cursor.
   o kommt aus dem Schritt in der Stunde, zum Beispiel { haken: true } beim Bauplan. */
const AKTENBLAETTER = (() => {
  const { esc, aendere, WEGE, FARBEN, ZEICHEN, zahl, euro, komma } = AKTE;
  const D = () => AKTE.d;
  const S = {};
  const voll = (t, n = 3) => String(t || "").trim().length >= n;
  const GRENZEN = [
    "Es passt in eine Schachtel mit <b>80 × 80 × 60 mm</b>.",
    "Es berührt kein Essen, kein Feuer und nichts Heißes.",
    "Geht es kaputt, wird niemand verletzt.",
    "Selbst ausgedacht, nichts von fremden Marken.",
    "Es besteht aus höchstens zwei Teilen.",
  ];
  const HOECHSTENS = [80, 80, 60];
  const FEATURES = [
    "Linear austragen",
    "Rotieren",
    "Ausformung",
    "Verrundung",
    "Fase",
    "Wandung",
    "Muster",
    "Spiegeln",
    "Text",
  ];
  const FILAMENT = ["Weiß", "Schwarz", "Grau", "Blau", "Grün", "Rot", "Orange", "Gelb", "egal"];

  /* ---------- Bausteine ---------- */
  const hol = p => p.split(".").reduce((o, k) => o?.[k], D());
  const setz = (p, w, art = "text") =>
    aendere(d => {
      const L = p.split(".");
      const k = L.pop();
      L.reduce((o, j) => (o[j] ??= {}), d)[k] = w;
    }, art);
  // o: { n: Beschriftung, p: Beispiel im leeren Feld, z: Zeilen, m: höchstens so viele Zeichen, b: für den Screenreader,
  //      auto: wächst mit dem Text, zahl: Tastatur mit Ziffern, e: Einheit dahinter }
  const feld = (pfad, o = {}) => {
    const a = `data-f="${pfad}" maxlength="${o.m || (o.z ? 300 : 80)}" placeholder="${esc(o.p || "")}"${o.b ? ` aria-label="${esc(o.b)}"` : ""} autocomplete="off"${o.zahl ? ' inputmode="decimal"' : ""}`;
    const w = esc(hol(pfad) ?? "");
    const f = o.auto
      ? `<span class="pm-auto" data-w="${w}"><textarea rows="1" ${a}>${w}</textarea></span>`
      : o.z
        ? `<textarea rows="${o.z}" ${a}>${w}</textarea>`
        : o.e
          ? `<span class="pa-einheit"><input type="text" ${a} value="${w}"><i>${o.e}</i></span>`
          : `<input type="text" ${a} value="${w}">`;
    return o.n ? `<label class="pm-l">${o.n}${f}</label>` : f;
  };
  const haken = (pfad, t) =>
    `<label class="pm-haken"><input type="checkbox" data-h="${pfad}"${hol(pfad) ? " checked" : ""}><span>${t}</span></label>`;
  const weg = (n, t) =>
    `<button type="button" class="pm-weg" data-weg="${n}" aria-label="${esc(t)}">×</button>`;
  const dazu = (liste, t) => `<button type="button" class="hell pm-dazu" data-dazu="${liste}">${t}</button>`;
  const mindestens = (L, n, neu) => {
    while (L.length < n) L.push(neu());
  };
  // Eine leere Zeile für jede Liste
  const ZEILE = {
    muss: () => ({ t: "", p: "", e: 0, b: "", z: 0 }),
    kann: () => ({ t: "", p: "", e: 0, b: "", z: 0 }),
    masse: () => ({ t: "", w: "" }),
    teile: () => ({ t: "", l: ["", "", ""] }),
    matrix: () => ({ t: "", g: 1, p: [-1, -1, -1] }),
    variablen: () => ({ n: "", w: "", t: "" }),
    schritte: () => ({ f: "", t: "", ok: false }),
    aendern: () => ({ was: "", neu: "" }),
  };

  /* ---------- Fotos: Sie werden verkleinert, dabei verschwinden Ort und Kameradaten ---------- */
  async function verkleinere(datei, lang = 1000) {
    const b = await createImageBitmap(datei);
    const k = Math.min(1, lang / Math.max(b.width, b.height));
    const c = document.createElement("canvas");
    c.width = Math.max(1, Math.round(b.width * k));
    c.height = Math.max(1, Math.round(b.height * k));
    const x = c.getContext("2d");
    x.fillStyle = "#fff";
    x.fillRect(0, 0, c.width, c.height);
    x.drawImage(b, 0, 0, c.width, c.height);
    return c.toDataURL("image/jpeg", 0.72);
  }
  const KAMERA =
    '<svg viewBox="0 0 48 48" aria-hidden="true"><path d="M5 14h9l4-6h12l4 6h9v26H5z"/><circle cx="24" cy="26" r="8"/></svg>';
  const foto = (pfad, t) =>
    hol(pfad)
      ? `<figure class="pa-foto"><img src="${hol(pfad)}" alt="${esc(t)}"><button type="button" class="pm-weg" data-leer="${pfad}" aria-label="${esc(t)} löschen">×</button></figure>`
      : `<label class="pm-foto-dazu"><input type="file" accept="image/*" data-bild="${pfad}">${KAMERA}<span>${t}</span></label>`;

  /* ---------- Stunde 1: Firma ---------- */
  S.firma = {
    n: "Firma",
    fertig: d => voll(d.name, 2) && voll(d.firma, 2) && voll(d.leute, 2) && !!d.farbe && !!d.zeichen,
    fehlt: d =>
      !voll(d.name, 2)
        ? "Trag deinen Vornamen ein."
        : !voll(d.firma, 2)
          ? "Einigt euch auf einen Namen für eure Firma."
          : !voll(d.leute, 2)
            ? "Wer arbeitet noch in deiner Firma?"
            : !d.farbe
              ? "Wählt eine Firmenfarbe. Sie ist bei allen in der Firma gleich."
              : "Wählt ein Firmenzeichen.",
    html: d => `<div class="pa-firma"><div><div class="pm-kopfzeile">${feld("name", { n: "Dein Vorname", m: 24 })}${feld("klasse", { n: "Klasse", p: "9a", m: 8 })}</div>
      ${feld("firma", { n: "So heißt unsere Firma", p: "zum Beispiel Isarblitz", m: 26 })}${feld("leute", { n: "Wer ist noch dabei? <small>Nur Vornamen</small>", p: "Mia, Jonas, Can", m: 90 })}</div>
      <div class="pa-schild" style="--f:${AKTE.farbe(d)[1]};--h:${AKTE.farbe(d)[2]}">${AKTE.logo(d, 96)}<b>${esc(d.firma) || "Eure Firma"}</b></div></div>
      <fieldset class="pa-farben"><legend>Firmenfarbe</legend>${Object.entries(FARBEN)
        .map(
          ([k, [n, f]]) =>
            `<label style="--f:${f}"><input type="radio" name="pa-farbe" value="${k}"${d.farbe == k ? " checked" : ""}><span>${n}</span></label>`,
        )
        .join("")}</fieldset>
      <fieldset class="pa-zeichen"><legend>Firmenzeichen <small>Es kommt später auf jedes Produkt.</small></legend>${Object.entries(
        ZEICHEN,
      )
        .map(
          ([k, [n, p]]) =>
            `<label title="${n}"><input type="radio" name="pa-zeichen" value="${k}"${d.zeichen == k ? " checked" : ""} aria-label="${n}"><svg viewBox="0 0 48 48" aria-hidden="true"><path fill-rule="evenodd" d="${p}"/></svg></label>`,
        )
        .join("")}</fieldset>`,
    an(el, neu) {
      for (const k of ["farbe", "zeichen"])
        el.querySelectorAll(`[name^=pa-${k}]`).forEach(
          r =>
            (r.onchange = () => {
              aendere(d => (d[k] = r.value));
              neu(`[name^=pa-${k}][value=${r.value}]`);
            }),
        );
      el.querySelector("[data-f=firma]").addEventListener("input", e => {
        el.querySelector(".pa-schild b").textContent = e.target.value || "Eure Firma";
      });
    },
  };

  /* ---------- Stunde 2: Idee ---------- */
  S.idee = {
    n: "Idee",
    fertig: d =>
      !!d.welt &&
      voll(d.problem, 15) &&
      voll(d.wer) &&
      voll(d.idee, 15) &&
      voll(d.produkt, 2) &&
      d.grenzen.length == 5,
    fehlt: d =>
      !d.welt
        ? "Für welche Kundschaft arbeitet eure Firma?"
        : !voll(d.problem, 15)
          ? "Beschreib das Problem genauer. Ein ganzer Satz hilft."
          : !voll(d.wer)
            ? "Wer hat dieses Problem?"
            : !voll(d.idee, 15)
              ? "Beschreib deine Erfindung in einem Satz."
              : !voll(d.produkt, 2)
                ? "Gib deiner Erfindung einen Namen. Ändern kannst du ihn jederzeit."
                : `Noch ${5 - d.grenzen.length == 1 ? "ein Häkchen" : 5 - d.grenzen.length + " Häkchen"}. Passt ein Punkt nicht, ändere deine Idee.`,
    html: d =>
      `<div class="pm-zwei"><div><label class="pm-l">Unsere Kundschaft<select data-welt><option value="">bitte wählen …</option>${Object.entries(
        KUNDSCHAFT,
      )
        .map(([k, w]) => `<option value="${k}"${d.welt == k ? " selected" : ""}>${w.n}: ${w.t}</option>`)
        .join(
          "",
        )}</select></label>${feld("problem", { n: "Das nervt", p: "Mein Ladekabel rutscht jeden Tag hinter den Schreibtisch.", z: 2, m: 260 })}${feld("wer", { n: "Wer hat dieses Problem?", p: "alle, die am Schreibtisch laden", m: 90 })}</div>
      <div>${feld("idee", { n: "Meine Erfindung in einem Satz", p: "Ein Halter klemmt an der Tischkante und hält das Kabel fest.", z: 2, m: 260 })}${feld("produkt", { n: "Vorläufiger Name", p: "Kabelkralle", m: 26 })}</div></div>
      <fieldset class="pa-grenzen"><legend>Ideen-Check</legend>${GRENZEN.map((t, i) => `<label class="pm-haken"><input type="checkbox" data-grenze="${i}"${d.grenzen.includes(i) ? " checked" : ""}><span>${t}</span></label>`).join("")}</fieldset>`,
    an(el) {
      el.querySelector("[data-welt]").onchange = e => aendere(d => (d.welt = e.target.value), "text");
      el.querySelectorAll("[data-grenze]").forEach(
        h =>
          (h.onchange = () =>
            aendere(d => {
              const i = +h.dataset.grenze;
              d.grenzen = d.grenzen.filter(x => x != i);
              if (h.checked) d.grenzen.push(i);
            }, "text")),
      );
    },
  };

  /* ---------- Stunde 3: Lastenheft ---------- */
  const gute = L => L.filter(z => voll(z.t, 6) && voll(z.p, 4));
  S.last = {
    n: "Lastenheft",
    fertig: d =>
      gute(d.muss).length > 3 &&
      gute(d.kann).length > 0 &&
      d.masse.filter(z => voll(z.t) && zahl(z.w) > 0).length > 1,
    fehlt: d => {
      const n = gute(d.muss).length;
      return n < 4
        ? `Noch ${n == 3 ? "eine Muss-Anforderung" : 4 - n + " Muss-Anforderungen"}. Zu jeder gehört eine Prüfung.`
        : !gute(d.kann).length
          ? "Es fehlt noch eine Kann-Anforderung mit Prüfung."
          : "Miss mindestens zwei Dinge, zu denen dein Produkt passen muss.";
    },
    vor: d => {
      mindestens(d.muss, 4, ZEILE.muss);
      mindestens(d.kann, 1, ZEILE.kann);
      mindestens(d.masse, 2, ZEILE.masse);
    },
    html: d => {
      const B = {
        muss: [
          ["hält sich an der Tischkante fest", "10-mal am Kabel ziehen"],
          ["passt auf eine Platte mit 25 mm", "mit dem Messschieber messen"],
          ["wiegt höchstens 25 g", "auf die Waage legen"],
          ["lässt sich mit einer Hand anbringen", "drei Leute probieren es"],
        ],
        kann: [
          ["hält zwei Kabel gleichzeitig", "zwei Kabel einlegen"],
          ["trägt unser Firmenzeichen", "anschauen"],
        ],
      };
      const T = (k, t) =>
        `<section><h4 class="pm-mitknopf">${t}${d[k].length < 6 ? `<button type="button" class="hell" data-dazu="${k}">Zeile dazu</button>` : ""}</h4><ol class="pa-last ${k}">${d[
          k
        ]
          .map(
            (z, i) =>
              `<li><b>${k == "muss" ? "M" : "K"}${i + 1}</b>${feld(`${k}.${i}.t`, { p: B[k][i]?.[0] || "", b: `Anforderung ${i + 1}`, m: 110, auto: true })}${feld(`${k}.${i}.p`, { p: B[k][i]?.[1] || "", b: `Prüfung zu Anforderung ${i + 1}`, m: 110, auto: true })}${weg(`${k}-${i}`, "Zeile löschen")}</li>`,
          )
          .join("")}</ol></section>`;
      return `<div class="pa-lasttisch"><div><p class="pa-spalten"><span>Mein Produkt …</span><span>So prüfe ich das</span></p>${T("muss", "Muss <small>Ohne das ist es nicht fertig.</small>")}${T("kann", "Kann <small>Schön, wenn es klappt.</small>")}</div>
        <section class="pa-masse"><h4 class="pm-mitknopf">Gemessen <small>Dazu muss es passen.</small>${d.masse.length < 6 ? '<button type="button" class="hell" data-dazu="masse">Maß dazu</button>' : ""}</h4><ul>${d.masse
          .map(
            (z, i) =>
              `<li>${feld(`masse.${i}.t`, { p: ["Tischplatte, Dicke", "Kabel, Durchmesser", "Stecker, Breite"][i] || "", b: `Was? ${i + 1}`, m: 40 })}${feld(`masse.${i}.w`, { p: ["25,1", "3,6", "11,8"][i] || "", b: `Millimeter ${i + 1}`, m: 8, zahl: true, e: "mm" })}</li>`,
          )
          .join("")}</ul></section></div>`;
    },
  };

  /* ---------- Stunde 4: Teilaufgaben und drei Wege ---------- */
  S.teile = {
    n: "Teilaufgaben",
    fertig: d => d.teile.filter(z => voll(z.t) && z.l.filter(x => voll(x, 2)).length == 3).length > 1,
    fehlt: d => {
      const n = d.teile.filter(z => voll(z.t) && z.l.filter(x => voll(x, 2)).length == 3).length;
      return `Finde zu mindestens zwei Teilaufgaben je drei Lösungen. ${n ? "Eine hast du schon." : ""}`;
    },
    vor: d => mindestens(d.teile, 3, ZEILE.teile),
    html: d => {
      const B = [
        ["am Tisch festhalten", "klemmen", "kleben", "Gewicht auflegen"],
        ["Kabel festhalten", "Schlitz", "Haken", "zwei Finger"],
        ["Kabel einlegen", "von oben", "von der Seite", "durchstecken"],
      ];
      return `<div class="pa-breit"><table class="pa-kasten"><thead><tr><th>Teilaufgabe</th><th>Lösung 1</th><th>Lösung 2</th><th>Lösung 3</th><td></td></tr></thead><tbody>${d.teile
        .map(
          (z, i) =>
            `<tr><th scope="row">${feld(`teile.${i}.t`, { p: B[i]?.[0] || "", b: `Teilaufgabe ${i + 1}`, m: 50, auto: true })}</th>${[
              0, 1, 2,
            ]
              .map(
                j =>
                  `<td>${feld(`teile.${i}.l.${j}`, { p: B[i]?.[j + 1] || "", b: `Lösung ${j + 1} zu Teilaufgabe ${i + 1}`, m: 50, auto: true })}</td>`,
              )
              .join("")}<td>${d.teile.length > 2 ? weg(`teile-${i}`, "Zeile löschen") : ""}</td></tr>`,
        )
        .join(
          "",
        )}</tbody></table></div>${d.teile.length < 5 ? dazu("teile", "Teilaufgabe dazu") : ""}<p class="pa-zahl"></p>`;
    },
    an(el) {
      const male = () => {
        const L = D()
          .teile.map(z => (voll(z.t) ? z.l.filter(x => voll(x, 2)).length : 0))
          .filter(Boolean);
        el.querySelector(".pa-zahl").innerHTML =
          L.length > 1
            ? `Daraus kannst du <b>${L.join(" · ")} = ${L.reduce((a, b) => a * b, 1)}</b> verschiedene Produkte bauen.`
            : "";
      };
      el.addEventListener("input", male);
      male();
    },
  };
  S.wege = {
    n: "Drei Wege",
    fertig: d => d.wege.every(w => voll(w.n, 2) && (w.bild || d.papier)),
    fehlt: d => {
      const i = d.wege.findIndex(w => !voll(w.n, 2));
      return i >= 0
        ? `Gib Weg ${WEGE[i]} einen Namen.`
        : `Es fehlt noch die Skizze zu Weg ${WEGE[d.wege.findIndex(w => !w.bild)]}. Ohne Kamera setzt du das Häkchen.`;
    },
    html: d => {
      const B = ["Klammer mit Schlitz", "Gewicht mit Haken", "Klebefuß mit Fingern"];
      return `<div class="pa-wege">${d.wege
        .map(
          (w, i) =>
            `<section><h4><i>${WEGE[i]}</i>${feld(`wege.${i}.n`, { p: B[i], b: `Name von Weg ${WEGE[i]}`, m: 30 })}</h4>${foto(`wege.${i}.bild`, "Skizze fotografieren")}${feld(`wege.${i}.t`, { p: "Das Besondere daran", b: `Beschreibung von Weg ${WEGE[i]}`, m: 120, auto: true })}</section>`,
        )
        .join("")}</div>${haken("papier", "Meine Skizzen sind auf Papier. Ich gebe sie am Ende mit ab.")}`;
    },
  };

  /* ---------- Stunde 5: Entscheidung ---------- */
  const zeilen = d => d.matrix.filter(z => voll(z.t));
  S.wahl = {
    n: "Entscheidung",
    fertig: d =>
      zeilen(d).length > 2 && zeilen(d).every(z => z.p.every(p => p >= 0)) && !!d.wahl && voll(d.darum, 15),
    fehlt: d =>
      zeilen(d).length < 3
        ? "Du brauchst mindestens drei Kriterien."
        : !zeilen(d).every(z => z.p.every(p => p >= 0))
          ? "Verteil in jeder Zeile Punkte an alle drei Wege."
          : !d.wahl
            ? "Welchen Weg gehst du?"
            : "Begründe deine Entscheidung in einem Satz.",
    vor: d => {
      if (!d.matrix.some(z => z.t.trim()))
        d.matrix = d.muss
          .filter(z => voll(z.t))
          .slice(0, 4)
          .map(z => ({ t: z.t.slice(0, 60), g: 2, p: [-1, -1, -1] }));
      mindestens(d.matrix, 3, ZEILE.matrix);
    },
    html: d =>
      `<div class="pa-breit"><table class="pa-matrix"><thead><tr><th>Kriterium</th><th>Wie wichtig?</th>${d.wege.map((w, i) => `<th><i>${WEGE[i]}</i>${esc(w.n) || "Weg " + WEGE[i]}</th>`).join("")}<td></td></tr></thead><tbody>${d.matrix
        .map(
          (z, i) =>
            `<tr><th scope="row">${feld(`matrix.${i}.t`, { p: "zum Beispiel: hält fest", b: `Kriterium ${i + 1}`, m: 60, auto: true })}</th><td><select data-m="${i}-g" aria-label="Gewicht">${[1, 2, 3].map(g => `<option value="${g}"${z.g == g ? " selected" : ""}>× ${g}</option>`).join("")}</select></td>${z.p.map((p, j) => `<td><select data-m="${i}-${j}" aria-label="Punkte für Weg ${WEGE[j]}"><option value="-1">–</option>${[0, 1, 2, 3].map(x => `<option value="${x}"${p == x ? " selected" : ""}>${x}</option>`).join("")}</select></td>`).join("")}<td>${d.matrix.length > 3 ? weg(`matrix-${i}`, "Zeile löschen") : ""}</td></tr>`,
        )
        .join(
          "",
        )}</tbody><tfoot><tr><th colspan="2">Summe</th><td></td><td></td><td></td><td></td></tr></tfoot></table></div>
      <div class="pa-entscheid">${d.matrix.length < 6 ? dazu("matrix", "Kriterium dazu") : ""}<fieldset class="pa-wahl"><legend>Ich baue Weg</legend>${WEGE.map(w => `<label><input type="radio" name="pa-weg" value="${w}"${d.wahl == w ? " checked" : ""}><span>${w}</span></label>`).join("")}</fieldset>${feld("darum", { p: "Weil er am besten hält und wenig Material braucht.", b: "Begründung", m: 200, auto: true })}</div>`,
    an(el) {
      const summe = () => {
        const s = AKTE.summen();
        const m = Math.max(...s.map(x => x ?? -1));
        el.querySelectorAll("tfoot td").forEach((c, i) => {
          if (i > 2) return;
          c.innerHTML = s[i] == null ? "?" : `<b>${s[i]}</b>`;
          c.className = s[i] != null && s[i] == m ? "vorn" : "";
        });
      };
      el.querySelectorAll("[data-m]").forEach(
        s =>
          (s.onchange = () => {
            const [i, j] = s.dataset.m.split("-");
            aendere(d => {
              if (j == "g") d.matrix[i].g = +s.value;
              else d.matrix[i].p[j] = +s.value;
            }, "text");
            summe();
          }),
      );
      el.querySelectorAll("[name^=pa-weg]").forEach(
        r => (r.onchange = () => aendere(d => (d.wahl = r.value), "text")),
      );
      el.addEventListener("input", e => e.target.matches("[data-f]") && summe());
      summe();
    },
  };

  /* ---------- Stunde 6 und 7: Bauplan ---------- */
  const varname = t => /^#?[a-z][a-z0-9_]*$/i.test(t.trim());
  S.plan = {
    n: "Bauplan",
    fertig: (d, o = {}) =>
      d.variablen.filter(v => varname(v.n) && zahl(v.w) > 0).length > 1 &&
      d.schritte.filter(s => s.f && voll(s.t)).length > 2 &&
      (!o.haken || d.schritte.filter(s => s.ok).length > 1),
    fehlt: (d, o = {}) => {
      const falsch = d.variablen.find(v => v.n.trim() && !varname(v.n));
      return falsch
        ? `„${esc(falsch.n)}“ geht in Onshape nicht als Name. Erlaubt sind a bis z, Ziffern und _, ohne Umlaute und Leerzeichen.`
        : d.variablen.filter(v => varname(v.n) && zahl(v.w) > 0).length < 2
          ? "Trag mindestens zwei Maße als Variable ein."
          : d.schritte.filter(s => s.f && voll(s.t)).length < 3
            ? "Plane mindestens drei Schritte: Was baust du womit?"
            : o.haken
              ? "Hak ab, was in Onshape fertig ist. Zwei Schritte sollten es schon sein."
              : "";
    },
    vor: d => {
      mindestens(d.variablen, 3, ZEILE.variablen);
      mindestens(d.schritte, 4, ZEILE.schritte);
    },
    html: (d, o = {}) => {
      const V = [
        ["platte", "25,5", "Tischplatte mit etwas Luft"],
        ["wand", "3", "Dicke aller Wände"],
        ["kabel", "4", "Schlitz fürs Kabel"],
      ];
      const T = [
        "Grundform wie ein C, 20 mm breit",
        "Schlitz für das Kabel, entfernen",
        "Kanten außen rund",
        "Firmenzeichen einprägen",
      ];
      return `<div class="pa-plan"><label class="pm-l pa-dokument">Mein Dokument in Onshape heißt${feld("dokument", { p: "Kabelkralle Mia 9a", m: 60 })}</label><section><h4 class="pm-mitknopf">Maße als Variablen${d.variablen.length < 7 ? '<button type="button" class="hell" data-dazu="variablen">Zeile dazu</button>' : ""}</h4><ul class="pa-variablen">${d.variablen
        .map(
          (v, i) =>
            `<li><span>#</span>${feld(`variablen.${i}.n`, { p: V[i]?.[0] || "", b: `Name der Variablen ${i + 1}`, m: 16 })}${feld(`variablen.${i}.w`, { p: V[i]?.[1] || "", b: `Wert ${i + 1} in Millimetern`, m: 8, zahl: true, e: "mm" })}${feld(`variablen.${i}.t`, { p: V[i]?.[2] || "", b: `Wofür ${i + 1}`, m: 60 })}</li>`,
        )
        .join("")}</ul></section>
      <section><h4 class="pm-mitknopf">Schritte in Onshape${d.schritte.length < 9 ? '<button type="button" class="hell" data-dazu="schritte">Schritt dazu</button>' : ""}</h4><ol class="pa-schritte${o.haken ? " mit" : ""}">${d.schritte
        .map(
          (s, i) =>
            `<li>${o.haken ? `<input type="checkbox" data-h="schritte.${i}.ok"${s.ok ? " checked" : ""} aria-label="Schritt ${i + 1} ist fertig">` : `<b>${i + 1}</b>`}<select data-schritt="${i}" aria-label="Feature ${i + 1}"><option value="">Womit?</option>${FEATURES.map(f => `<option${s.f == f ? " selected" : ""}>${f}</option>`).join("")}</select>${feld(`schritte.${i}.t`, { p: T[i] || "", b: `Was? ${i + 1}`, m: 90 })}${weg(`schritte-${i}`, "Schritt löschen")}</li>`,
        )
        .join("")}</ol></section></div>`;
    },
    an(el) {
      el.querySelectorAll("[data-schritt]").forEach(
        s => (s.onchange = () => aendere(d => (d.schritte[s.dataset.schritt].f = s.value), "text")),
      );
    },
  };

  /* ---------- Stunde 8 und 11: das 3D-Modell ---------- */
  const punkt = k => `V${k == "v1" ? 1 : 2}`;
  const stlname = (k, d = D()) =>
    [d.firma || "Firma", d.name || "Name", punkt(k)]
      .map(t =>
        t
          .replace(
            /[äöüß]/gi,
            z => ({ ä: "ae", ö: "oe", ü: "ue", ß: "ss", Ä: "Ae", Ö: "Oe", Ü: "Ue" })[z] || "",
          )
          .replace(/[^A-Za-z0-9]+/g, ""),
      )
      .join("_") + ".stl";
  /* Kommt der Drucker damit zurecht? nicht: was geändert werden muss, tipp: wie das Teil liegen soll */
  function pruefe(m) {
    const F = m.flaechen;
    const nicht = [];
    const g = BAUEN.grenzen(m).map(([a, b]) => b - a);
    const [lang, mittel, kurz] = [...g].sort((a, b) => b - a);
    const [a, b, c] = HOECHSTENS;
    if (lang < 4)
      return { nicht: ["Dein Modell ist winzig. Wähle beim Exportieren <b>Millimeter</b>."], tipp: "" };
    if (lang > a + 0.05 || mittel > b + 0.05 || kurz > c + 0.05)
      nicht.push(`Zu groß: Es muss in eine Schachtel mit ${a} × ${b} × ${c} mm passen.`);
    const n = STL.koerper(F).length;
    if (n > 2)
      nicht.push(`Das sind ${n} lose Teile, erlaubt sind zwei. Nimm beim Austragen <b>Hinzufügen</b>.`);
    if (F.offen) nicht.push("Die Oberfläche hat Löcher. Bau das Teil als festen Körper.");
    const w = PRUEFEN.wand(F);
    if (w < 1.15) nicht.push(`Die dünnste Wand hat nur ${komma(w)} mm. Es sollten mindestens 1,2 mm sein.`);
    // Hängt etwas in der Luft? Alle sechs Lagen auf der Druckplatte durchprobieren
    const luft = w => BAUEN.oberflaeche({ flaechen: PRUEFEN.ueberhang(W46.dreh(F, w).F) });
    let tipp = "";
    if (luft([0, 0, 0]) > 12) {
      const L = [
        [90, 0, 0],
        [-90, 0, 0],
        [0, 90, 0],
        [0, -90, 0],
        [180, 0, 0],
      ].map(x => [luft(x), x]);
      const [beste, x] = L.sort((p, q) => p[0] - q[0])[0];
      if (beste < 12)
        tipp =
          x[0] == 180
            ? "Dreh es auf den Kopf, dann braucht es keine Stützen."
            : "Leg es auf die Seite, dann braucht es keine Stützen.";
      else
        nicht.push(
          `Egal, wie es liegt: Etwa ${komma(beste / 100)} cm² hängen in der Luft. Schräge die Unterseite an, sonst braucht der Drucker Stützen.`,
        );
    }
    return { nicht, tipp };
  }
  // Kleines Bild des Modells für Ausdruck und Übersicht
  function modellbild(m, farbe, b = 640, h = 480) {
    const c = document.createElement("canvas");
    [c.width, c.height] = [b, h];
    const x = c.getContext("2d");
    x.fillStyle = "#fff";
    x.fillRect(0, 0, b, h);
    const g = BAUEN.grenzen(m);
    const blick = { dreh: 35, kipp: 28 };
    const { r, u } = MALER.kamera(blick);
    const halb = v => g.reduce((s, [a, e], i) => s + (Math.abs(v[i]) * (e - a)) / 2, 0);
    MALER.male(
      x,
      BAUEN.netz(m, () => 0),
      {
        b,
        h,
        blick,
        mitte: g.map(([a, e]) => (a + e) / 2),
        s: Math.min((b * 0.44) / halb(r), (h * 0.44) / halb(u)),
        ort: [b / 2, h / 2],
        farben: [farbe],
        boden: null,
        dick: 3.4,
        offen: m.flaechen.offen > 0,
      },
    );
    return c.toDataURL("image/jpeg", 0.82);
  }
  async function nimmModell(k, m, datei) {
    const netz = await AKTE.packe(m.flaechen);
    const g = BAUEN.grenzen(m).map(([a, b]) => b - a);
    const s = AKTE.schaetze(m, +D()[k].fuellung || 15);
    const neu = {
      datei,
      netz,
      bild: modellbild(m, AKTE.farbe()[1]),
      masse: g.map(x => +x.toFixed(1)),
      gramm: +s.gramm.toFixed(1),
      minuten: s.minuten,
      volumen: Math.round(Math.abs(BAUEN.volumen(m))),
      ...pruefe(m),
    };
    aendere(d => Object.assign(d[k], neu));
  }
  const modellteil = (k, d) => {
    const v = d[k];
    if (!v.datei) return "";
    const schwer = v.gramm > 30 || v.minuten > 75;
    // Bei Version 2 steht dabei, was Version 1 hatte
    const alt = k == "v2" && d.v1.datei ? w => ` <small>vorher ${komma(d.v1[w], 0)}</small>` : () => "";
    return `<ul class="pa-daten"><li><b>${v.masse.map(x => komma(x)).join(" × ")}</b> mm</li><li>etwa <b>${komma(v.gramm, 0)} g</b>${alt("gramm")}</li><li>etwa <b>${v.minuten} min</b>${alt("minuten")}</li><li><b>${komma(v.volumen, 0)}</b> mm³</li></ul>${
      v.nicht.length
        ? `<ul class="pa-nicht">${v.nicht.map(t => `<li>${esc(t).replace(/&lt;(\/?)b&gt;/g, "<$1b>")}</li>`).join("")}</ul>`
        : `<p class="pa-gut">Gut druckbar!${schwer ? " Es dauert aber lange. Geht es kleiner, dünner oder mit weniger Füllung?" : ""}</p>`
    }${v.tipp ? `<p class="pa-tipp">${esc(v.tipp)}</p>` : ""}`;
  };
  const modellblatt = (k, o0) => ({
    n: `Version ${k == "v1" ? 1 : 2}`,
    fertig: d => !!d[k].datei && !!d[k].farbe && o0.fertig(d),
    fehlt: d =>
      !d[k].datei
        ? "Öffne dein Modell als STL-Datei."
        : !d[k].farbe
          ? "In welcher Farbe soll gedruckt werden?"
          : o0.fehlt(d),
    html: d =>
      `<div class="pa-modell"><div><div class="pa-3d"></div><div class="pa-datei"></div>${d.bank.length ? '<p class="pa-bank"><button type="button" class="hell" data-bank>Teil aus der Werkbank holen</button></p>' : ""}${o0.links?.(d) || ""}</div><div>${modellteil(k, d) || `<p class="pa-leer">Klick in Onshape mit der rechten Maustaste auf dein Bauteil, dann auf <b>Exportieren</b>. Nimm <b>STL</b> und <b>Millimeter</b>.</p>`}
      <div class="pa-druck"><label class="pm-l">Farbe<select data-v="farbe"><option value="">Welche?</option>${FILAMENT.map(f => `<option${d[k].farbe == f ? " selected" : ""}>${f}</option>`).join("")}</select></label><label class="pm-l">Füllung<select data-v="fuellung">${["5", "15", "30", "50"].map(f => `<option value="${f}"${d[k].fuellung == f ? " selected" : ""}>${f} %</option>`).join("")}</select></label></div>
      ${feld(k + ".bitte", { n: "Hinweis für den Druck", p: "Bitte flach auf die Seite legen.", m: 120 })}${o0.html(d)}
      ${d[k].netz ? `<p class="pa-speichern"><button type="button" data-stl>Druckdatei speichern</button><small>${stlname(k)}</small></p>` : ""}</div></div>`,
    an(el, neu) {
      const f = FENSTER(el.querySelector(".pa-3d"), {
        plan: null,
        modell: { flaechen: [] },
        farbe: AKTE.farbe()[1],
        platte: true,
        spinne: false,
        blick: { dreh: 35, kipp: 28 },
        name: "Dein Modell",
      });
      AKTE.modell(k).then(m => m && el.isConnected && f.zeig({ modell: m, raum: null }));
      const hole = async (m, name) => {
        const s = el.closest(".pm").querySelector(".pm-satz");
        s.className = "pm-satz";
        s.textContent = "Dein Modell wird geprüft …";
        await new Promise(r => setTimeout(r, 40)); // erst den Satz zeigen, dann rechnen
        await nimmModell(k, m, name);
        neu();
      };
      el.querySelector("[data-bank]")?.addEventListener("click", () =>
        hole(BAUEN.baue(D().bank.map(WERKBANK.schritt)), "aus der Werkbank"),
      );
      W42.dateifeld(
        el.querySelector(".pa-datei"),
        async (m, name, fehler) => {
          const s = el.closest(".pm").querySelector(".pm-satz");
          if (fehler) {
            s.className = "pm-satz nein";
            return (s.innerHTML = fehler);
          }
          await hole(m, name);
        },
        D()[k].datei ? "Andere Datei öffnen" : "STL-Datei öffnen",
      );
      el.querySelectorAll("[data-v]").forEach(
        s =>
          (s.onchange = async () => {
            aendere(d => (d[k][s.dataset.v] = s.value), "text");
            if (s.dataset.v != "fuellung") return;
            const m = await AKTE.modell(k);
            if (!m) return;
            const t = AKTE.schaetze(m, +s.value);
            aendere(d => Object.assign(d[k], { gramm: +t.gramm.toFixed(1), minuten: t.minuten }));
            neu("[data-v=fuellung]");
          }),
      );
      el.querySelector("[data-stl]")?.addEventListener("click", async () => {
        const m = await AKTE.modell(k);
        if (m) AKTE.lade(STL.schreib(m.flaechen, AKTE.titel()), stlname(k), "model/stl");
      });
      o0.an?.(el, neu);
    },
  });
  S.v1 = modellblatt("v1", { fertig: () => true, fehlt: () => "", html: () => "" });
  S.v2 = modellblatt("v2", {
    fertig: d => !!d.zeichnung || d.pdf,
    fehlt: () => "Es fehlt noch die Zeichnung aus Onshape: als Bild oder als eigene PDF-Datei.",
    links: d =>
      `<div class="pa-zeichnung"><b>Zeichnung</b>${foto("zeichnung", "Bild dazu")}${haken("pdf", "Ich gebe sie als PDF ab.")}</div>`,
    html: () => "",
  });

  /* ---------- Stunde 9: Kalkulation ---------- */
  const nah = (a, b) => Math.abs(a - b) <= 0.025;
  // Stimmt die Rechnung? Ergebnis: Satz mit dem ersten Fehler oder leer
  function rechne(d) {
    const k = Object.fromEntries(Object.entries(d.kosten).map(([n, w]) => [n, zahl(w)]));
    const s = k.material + k.maschine + k.arbeit + k.verpackung;
    const sag = (t, w) => `${t} Schau noch einmal in deine Tabelle.${w ? ` ${w}` : ""}`;
    if (Object.values(k).some(x => Number.isNaN(x) || x < 0))
      return "Übertrag alle acht Zahlen aus deiner Excel-Tabelle.";
    if (!nah(s, k.selbst)) return sag("Die Selbstkosten sind nicht die Summe der vier Kosten.");
    if (!nah(k.selbst * (1 + k.gewinn / 100), k.netto))
      return sag(`Selbstkosten plus ${komma(k.gewinn)} % ergeben nicht deinen Nettopreis.`);
    if (!nah(k.netto * 1.19, k.brutto))
      return sag("Der Verkaufspreis ist nicht Nettopreis plus 19 % Mehrwertsteuer.");
    return "";
  }
  S.preis = {
    n: "Kalkulation",
    fertig: d => !rechne(d),
    fehlt: rechne,
    html: d => {
      const Z = (k, n, p, e = "€") =>
        `<li><label for="pa-${k}">${n}</label>${feld(`kosten.${k}`, { p, m: 9, zahl: true, e, b: n.replace(/<[^>]*>/g, "") })}</li>`;
      return `<div class="pa-preis"><section><h4>Kosten für ein Stück</h4><ul>${Z("material", "Material", "0,34")}${Z("maschine", "Maschine und Strom", "1,20")}${Z("arbeit", "Handarbeit", "2,50")}${Z("verpackung", "Verpackung", "0,30")}</ul></section><section><h4>Preis</h4><ul><li class="summe"><span>Selbstkosten</span>${feld("kosten.selbst", { p: "4,34", m: 9, zahl: true, e: "€", b: "Selbstkosten" })}</li>${Z("gewinn", "Gewinnzuschlag", "20", "%")}${Z("netto", "Nettopreis", "5,21")}<li class="summe"><span>Verkaufspreis <small>mit 19 % MwSt.</small></span>${feld("kosten.brutto", { p: "6,20", m: 9, zahl: true, e: "€", b: "Verkaufspreis" })}</li></ul></section></div>${haken("excel", "Meine Excel-Datei ist gespeichert.")}`;
    },
  };

  /* ---------- Stunde 10: Test ---------- */
  const ERGEBNIS = [
    ["ja", "bestanden"],
    ["teils", "teilweise"],
    ["nein", "durchgefallen"],
  ];
  const anforderungen = d =>
    [
      ...d.muss.map((z, i) => ({ z, k: "muss", i, id: "M" + (i + 1) })),
      ...d.kann.map((z, i) => ({ z, k: "kann", i, id: "K" + (i + 1) })),
    ].filter(x => voll(x.z.t));
  const urteil = (x, f) =>
    `<span class="pa-urteil" role="group" aria-label="Ergebnis ${x.id}">${ERGEBNIS.map(([a, t], j) => `<button type="button" class="${a}" data-urteil="${x.k}-${x.i}-${f}-${j + 1}" aria-pressed="${x.z[f] == j + 1}" title="${t}">${["✓", "~", "✗"][j]}</button>`).join("")}</span>`;
  const urteilAn = (el, neu) =>
    el.querySelectorAll("[data-urteil]").forEach(
      b =>
        (b.onclick = () => {
          const [k, i, f, w] = b.dataset.urteil.split("-");
          aendere(d => (d[k][i][f] = d[k][i][f] == +w ? 0 : +w));
          neu(`[data-urteil="${b.dataset.urteil}"]`);
        }),
    );
  const ohneLast =
    '<p class="pa-leer">Dein Lastenheft ist noch leer. Füll zuerst das Blatt aus Stunde 3 aus.</p>';
  S.test = {
    n: "Test",
    fertig: d =>
      anforderungen(d).length > 3 &&
      anforderungen(d).every(x => x.z.e) &&
      anforderungen(d).filter(x => voll(x.z.b, 5)).length > 2 &&
      voll(d.fremd.wer, 2) &&
      voll(d.fremd.wunsch, 5),
    fehlt: d => {
      const A = anforderungen(d);
      return A.length < 4
        ? "Ohne Lastenheft kein Test."
        : !A.every(x => x.z.e)
          ? `Prüfe noch ${A.filter(x => !x.z.e)
              .map(x => x.id)
              .join(", ")}.`
          : A.filter(x => voll(x.z.b, 5)).length < 3
            ? "Schreib bei mindestens drei Prüfungen auf, was du gesehen oder gemessen hast."
            : !voll(d.fremd.wer, 2)
              ? "Lass jemanden aus einer anderen Firma testen."
              : "Welchen Wunsch hat deine Testperson?";
    },
    html: d =>
      anforderungen(d).length
        ? `<ol class="pa-test">${anforderungen(d)
            .map(
              x =>
                `<li><b>${x.id}</b><span><strong>${esc(x.z.t)}</strong><small>${esc(x.z.p)}</small></span>${urteil(x, "e")}${feld(`${x.k}.${x.i}.b`, { p: "Was ist passiert? Mit Zahlen!", b: `Beobachtung zu ${x.id}`, m: 200, auto: true })}</li>`,
            )
            .join(
              "",
            )}</ol><div class="pa-fremd">${foto("foto1", "Foto vom Prototyp")}<section><h4>Fremde Hände</h4>${feld("fremd.wer", { p: "Wer hat getestet?", b: "Testperson", m: 40 })}${feld("fremd.gut", { p: "Das gefällt:", b: "Gefällt", m: 140 })}${feld("fremd.wunsch", { p: "Der wichtigste Wunsch:", b: "Wunsch", m: 140 })}</section></div>`
        : ohneLast,
    an: urteilAn,
  };
  const geaendert = d => d.aendern.filter(z => voll(z.was, 6) && voll(z.neu, 6));
  S.besser = {
    n: "Verbesserungen",
    fertig: d => geaendert(d).length > 1,
    fehlt: d =>
      `Nenne mindestens zwei Verbesserungen${geaendert(d).length ? ", eine steht schon da" : ""}. Auch ein perfekter Prototyp wird leichter, schöner oder schneller.`,
    vor: d => {
      if (!d.aendern.some(z => z.was.trim() || z.neu.trim()))
        d.aendern = anforderungen(d)
          .filter(x => x.z.e > 1)
          .slice(0, 4)
          .map(x => ({ was: `${x.id}: ${x.z.b || x.z.t}`.slice(0, 200), neu: "" }));
      mindestens(d.aendern, 3, ZEILE.aendern);
    },
    html: d =>
      `<p class="pa-spalten drei"><span>Das ist aufgefallen</span><span>Das ändere ich in Onshape</span></p><ol class="pa-aendern">${d.aendern
        .map(
          (z, i) =>
            `<li>${feld(`aendern.${i}.was`, { p: ["M1: Die Klammer rutscht ab.", "Der Schlitz ist zu eng.", "Die Kanten sind scharf."][i] || "", b: `Aufgefallen ${i + 1}`, m: 200, auto: true })}<i aria-hidden="true">→</i>${feld(`aendern.${i}.neu`, { p: ["#platte von 25,5 auf 25,0 mm", "#kabel von 3,6 auf 4,2 mm", "Verrundung mit 2 mm"][i] || "", b: `Änderung ${i + 1}`, m: 200, auto: true })}${weg(`aendern-${i}`, "Zeile löschen")}</li>`,
        )
        .join("")}</ol>${d.aendern.length < 6 ? dazu("aendern", "Noch eine") : ""}`,
  };

  /* ---------- Stunde 12: Werbefotos ---------- */
  S.fotos = {
    n: "Werbefotos",
    fertig: d => d.werbung.length > 1,
    fehlt: d =>
      `Speichere im Fotostudio mindestens zwei Bilder in deine Akte. ${d.werbung.length ? "Eines ist schon da." : ""}`,
    html: d =>
      `<div class="pa-galerie">${[0, 1, 2]
        .map(i =>
          d.werbung[i]
            ? `<figure class="pa-foto"><img src="${d.werbung[i]}" alt="Werbefoto ${i + 1}">${weg(`werbung-${i}`, "Bild löschen")}</figure>`
            : `<label class="pm-foto-dazu"><input type="file" accept="image/*" data-werbung>${KAMERA}<span>Bild dazu</span></label>`,
        )
        .join(
          "",
        )}</div>${d.film ? `<figure class="pa-foto ist-film"><img src="${d.film}" alt="Rundum-Film">${'<button type="button" class="pm-weg" data-leer="film" aria-label="Film löschen">×</button>'}</figure>` : ""}`,
    an(el, neu) {
      el.querySelectorAll("[data-werbung]").forEach(
        f =>
          (f.onchange = async () => {
            const b = await verkleinere(f.files[0]).catch(() => "");
            if (b) aendere(d => d.werbung.length < 3 && d.werbung.push(b));
            neu();
          }),
      );
    },
  };

  /* ---------- Stunde 13: Werbung ---------- */
  S.werbung = {
    n: "Werbung",
    fertig: d =>
      voll(d.spruch, 4) && d.vorteile.filter(v => voll(v, 4)).length > 2 && voll(d.ort) && voll(d.ende, 15),
    fehlt: d =>
      !voll(d.spruch, 4)
        ? "Dein Produkt braucht einen Werbespruch."
        : d.vorteile.filter(v => voll(v, 4)).length < 3
          ? "Nenne drei Vorteile für deine Kunden."
          : !voll(d.ort)
            ? "Wo kann man dein Produkt kaufen?"
            : "Was passiert mit deinem Produkt, wenn es niemand mehr braucht?",
    html: d =>
      `<div class="pm-zwei"><div>${feld("produkt", { n: "Name des Produkts", m: 26 })}${feld("spruch", { n: "Werbespruch <small>höchstens fünf Wörter</small>", p: "Sitzt.", m: 40 })}<p class="pa-werbepreis">Preis: <b>${zahl(d.kosten.brutto) > 0 ? euro(zahl(d.kosten.brutto)) + " €" : "steht im Blatt Kalkulation"}</b></p>${feld("ort", { n: "Hier gibt es das Produkt", p: "Schulbazar, Schreibwarenladen", m: 60 })}</div>
      <div><fieldset class="pa-vorteile"><legend>Drei Vorteile für die Kunden</legend>${[0, 1, 2].map(i => feld(`vorteile.${i}`, { p: ["hält auch mit nassen Füßen", "in fünf Sekunden angebracht", "wiegt weniger als ein Brief"][i], b: `Vorteil ${i + 1}`, m: 48 })).join("")}</fieldset>${feld("ende", { n: "Und danach? <small>reparieren, weitergeben, wiederverwerten</small>", p: "Geht der Clip kaputt, drucken wir nur ihn neu. Reste sammeln wir getrennt.", z: 3, m: 260 })}</div></div>`,
  };

  /* ---------- Stunde 14: Abnahme und Rückblick ---------- */
  S.abnahme = {
    n: "Abnahme",
    fertig: d => anforderungen(d).length > 3 && anforderungen(d).every(x => x.z.z) && !!d.foto2,
    fehlt: d => {
      const A = anforderungen(d).filter(x => !x.z.z);
      return anforderungen(d).length < 4
        ? "Ohne Lastenheft keine Abnahme."
        : A.length
          ? `Prüfe noch ${A.map(x => x.id).join(", ")}.`
          : "Mach noch ein Foto von deinem fertigen Produkt.";
    },
    html: d =>
      anforderungen(d).length
        ? `<div class="pa-abnahme"><ol class="pa-test kurz">${anforderungen(d)
            .map(
              x =>
                `<li><b>${x.id}</b><span><strong>${esc(x.z.t)}</strong><small>Prototyp: ${ERGEBNIS[x.z.e - 1]?.[1] || "nicht geprüft"}</small></span>${urteil(x, "z")}</li>`,
            )
            .join("")}</ol><div>${foto("foto2", "Foto vom fertigen Produkt")}</div></div>`
        : ohneLast,
    an: urteilAn,
  };
  S.rueck = {
    n: "Rückblick",
    fertig: d => voll(d.stolz, 15) && voll(d.schwer, 15) && voll(d.naechstes, 15),
    fehlt: d =>
      !voll(d.stolz, 15)
        ? "Worauf bist du stolz? Schreib einen ganzen Satz."
        : !voll(d.schwer, 15)
          ? "Was war schwer, und wie hast du es gelöst?"
          : "Was wäre in Version 3 anders?",
    html: () =>
      `<div class="pa-rueck">${feld("stolz", { n: "Darauf bin ich stolz", z: 2, m: 300 })}${feld("schwer", { n: "Das war schwer. So habe ich es gelöst", z: 2, m: 300 })}${feld("naechstes", { n: "Das kommt in Version 3", z: 2, m: 300 })}<div class="pm-zwei">${feld("taler", { n: "Edi-Taler auf der Messe", p: "zum Beispiel 140", m: 6, zahl: true })}${feld("lob", { n: "Schönstes Lob vom Stand", m: 120 })}</div></div>`,
  };

  const REIHE = [
    "firma",
    "idee",
    "last",
    "teile",
    "wege",
    "wahl",
    "plan",
    "v1",
    "preis",
    "test",
    "besser",
    "v2",
    "fotos",
    "werbung",
    "abnahme",
    "rueck",
  ];
  const lage = d =>
    Object.fromEntries(REIHE.map(k => [k, [!!S[k].fertig(d), S[k].fertig(d) ? "" : S[k].fehlt(d)]]));

  /* ---------- Überblick ---------- */
  S.blick = {
    n: "Überblick",
    fertig: d => REIHE.every(k => S[k].fertig(d)),
    fehlt: () => "",
    html: d => {
      const L = lage(d);
      const n = REIHE.filter(k => L[k][0]).length;
      const v = d.v2.bild || d.v1.bild;
      return `<div class="pa-kopf">${AKTE.logo(d, 74)}<div><h3>${esc(AKTE.titel(d))}</h3><p>${[d.name, d.firma, d.klasse && `Klasse ${d.klasse}`].filter(Boolean).map(esc).join(", ")}</p></div>${v ? `<img src="${v}" alt="Dein 3D-Modell">` : ""}</div><div class="pm-balken" role="img" aria-label="${n} von ${REIHE.length} Blättern fertig"><i style="width:${(100 * n) / REIHE.length}%"></i></div><p><b>${n} von ${REIHE.length} Blättern</b> sind fertig.</p><ul class="pa-lage">${REIHE.map(k => `<li class="${L[k][0] ? "ja" : ""}"><button type="button" data-hin="${k}">${S[k].n}</button></li>`).join("")}</ul>`;
    },
    an(el, neu, o) {
      el.querySelectorAll("[data-hin]").forEach(b => (b.onclick = () => o.hin?.(b.dataset.hin)));
    },
  };

  let nummer = 0;

  /* ---------- Ein Blatt anzeigen ----------
     o.gut: wird aufgerufen, sobald das Blatt fertig ist. o.fenster: Das Blatt steht im großen Fenster. */
  function zeig(el, k, o = {}) {
    const s = S[k];
    el.classList.add("pm", "pa", "pa-x-" + k);
    el.innerHTML = `${o.fenster ? "" : '<div class="pm-leiste"></div>'}<div class="pm-blatt"></div><p class="pm-satz" role="status"></p>`;
    const blatt = el.querySelector(".pm-blatt");
    const satz = el.querySelector(".pm-satz");
    let alt = false;
    const nr = ++nummer;
    const pruef = () => {
      const d = D();
      if (!d.da) return (satz.innerHTML = "");
      const f = s.fertig(d, o);
      satz.className = "pm-satz" + (f ? " ja" : "");
      satz.innerHTML = f ? (k == "blick" ? "" : o.lob || "Dieses Blatt ist fertig.") : s.fehlt(d, o);
      if (f) o.gut?.();
    };
    const nein = t => {
      satz.className = "pm-satz nein";
      satz.textContent = t;
    };
    function male(ziel) {
      alt = false;
      if (!D().da && !o.anfang) return waehle(blatt, male);
      if (!D().da) AKTE.neu();
      s.vor?.(D());
      blatt.innerHTML = s.html(D(), o);
      // Dasselbe Blatt kann im großen Fenster noch einmal offen sein: Jedes braucht eigene Auswahlpunkte
      blatt.querySelectorAll("fieldset [type=radio]").forEach(r => (r.name += nr));
      blatt.querySelectorAll("[data-f]").forEach(
        f =>
          (f.oninput = () => {
            setz(f.dataset.f, f.value);
            if (f.parentNode.matches(".pm-auto")) f.parentNode.dataset.w = f.value;
            pruef();
          }),
      );
      blatt.querySelectorAll("[data-h]").forEach(
        f =>
          (f.onchange = () => {
            setz(f.dataset.h, f.checked, "text");
            pruef();
          }),
      );
      blatt.querySelectorAll("[data-weg]").forEach(
        b =>
          (b.onclick = () => {
            const [art, i] = b.dataset.weg.split("-");
            aendere(d => d[art].splice(+i, 1));
            male();
          }),
      );
      blatt.querySelectorAll("[data-dazu]").forEach(
        b =>
          (b.onclick = () => {
            const art = b.dataset.dazu;
            aendere(d => d[art].push(ZEILE[art]()));
            male(`[data-f^="${art}.${D()[art].length - 1}."]`);
          }),
      );
      blatt.querySelectorAll("[data-leer]").forEach(
        b =>
          (b.onclick = () => {
            setz(b.dataset.leer, "", "");
            male();
          }),
      );
      blatt.querySelectorAll("[data-bild]").forEach(
        f =>
          (f.onchange = async () => {
            try {
              setz(
                f.dataset.bild,
                await verkleinere(f.files[0], f.dataset.bild == "zeichnung" ? 1400 : 1000),
                "",
              );
              male();
            } catch (e) {
              nein("Dieses Bild lässt sich nicht öffnen. Nimm ein Foto als JPG oder PNG.");
            }
          }),
      );
      s.an?.(blatt, z => male(z), o);
      pruef();
      if (ziel) blatt.querySelector(ziel)?.focus();
      dispatchEvent(new Event("resize"));
    }
    // Andere Blätter haben etwas geändert: neu zeichnen, sobald man dieses wieder sieht
    const sichtbar = () => el.isConnected && !!el.offsetParent;
    const ab = AKTE.lausche(art => {
      if (!el.isConnected) return ab();
      if (art == "text") {
        if (!blatt.contains(document.activeElement)) alt = true;
        return pruef();
      }
      if (art) return;
      if (!sichtbar() || !blatt.contains(document.activeElement)) alt = true;
      if (alt && sichtbar()) queueMicrotask(() => alt && male());
      pruef();
    });
    const beiFolie = () => {
      if (!el.isConnected) return removeEventListener("folie", beiFolie);
      if (alt && sichtbar()) male();
    };
    addEventListener("folie", beiFolie);
    if (!o.fenster) leiste(el.querySelector(".pm-leiste"), k);
    male();
    return { male, pruef };
  }

  /* ---------- Noch keine Akte da: neu anlegen oder Datei öffnen ---------- */
  function waehle(el, fertig) {
    el.innerHTML = `<div class="pm-wahl"><button type="button" class="hell" data-w="auf"><img src="bilder/edi/akte-auf.svg" alt=""><b>Akte öffnen</b><small>die Datei „Produktakte …“ von dir</small></button><button type="button" class="hell" data-w="neu"><img src="bilder/edi/akte-neu.svg" alt=""><b>Neue Akte</b><small>Du hast noch keine? Dann fang hier an.</small></button></div><p class="pm-satz" role="status"></p>`;
    const m = el.querySelector(".pm-satz");
    el.querySelector("[data-w=auf]").onclick = () =>
      AKTE.oeffnen((t, gut) => {
        if (gut) return fertig();
        m.className = "pm-satz nein";
        m.innerHTML = t;
      });
    el.querySelector("[data-w=neu]").onclick = () => (AKTE.neu(), fertig());
  }

  /* ---------- Leiste: Name, Speichern, ganze Akte ---------- */
  function leiste(el, k) {
    el.innerHTML = `<b></b><span class="pm-status" role="status"></span><button type="button" class="hell" data-l="speichern">Speichern</button>${k == "blick" ? "" : '<button type="button" class="hell" data-l="auf">Ganze Akte</button>'}`;
    const uhrzeit = () =>
      AKTE.letzte?.toLocaleTimeString("de-DE", { hour: "2-digit", minute: "2-digit" }) || "";
    const male = art => {
      el.hidden = !D().da;
      el.querySelector("b").textContent =
        D().produkt || (D().name ? `Akte von ${D().name}` : "Deine Produktakte");
      const s = el.querySelector(".pm-status");
      const offen = AKTE.ungesichert();
      s.className = "pm-status" + (offen ? " offen" : "");
      s.textContent =
        art == "voll"
          ? "Der Browser hat keinen Platz mehr. Speichere als Datei!"
          : AKTE.merkt()
            ? "wird auf diesem Gerät gemerkt"
            : offen
              ? "noch nicht gespeichert"
              : AKTE.letzte
                ? `gespeichert um ${uhrzeit()}`
                : "";
    };
    el.querySelector("[data-l=speichern]").onclick = AKTE.speichern;
    el.querySelector("[data-l=auf]")?.addEventListener("click", () => auf(k));
    const ab = AKTE.lausche(art => (el.isConnected ? male(art) : ab()));
    male();
  }

  /* ---------- Die ganze Akte im großen Fenster ---------- */
  function auf(k = "blick") {
    document.querySelector(".pm-dialog")?.close();
    const d = document.createElement("dialog");
    d.className = "pm-dialog pa-dialog inhalt";
    d.setAttribute("aria-label", "Produktakte");
    d.innerHTML = `<header><div class="pm-leiste"></div><button type="button" class="hell" data-d="oeffnen">Öffnen</button><button type="button" class="hell" data-d="drucken">Drucken</button><label class="pm-merk"><input type="checkbox"${AKTE.merkt() ? " checked" : ""}> Auf diesem Gerät merken</label><button type="button" class="zu" aria-label="Schließen">×</button></header><nav class="pm-reiter" aria-label="Blätter"></nav><div class="pm-innen"></div>`;
    document.body.append(d);
    const q = s => d.querySelector(s);
    const reiter = () => {
      const L = D().da ? lage(D()) : {};
      q(".pm-reiter").innerHTML = ["blick", ...REIHE]
        .map(
          x =>
            `<button type="button" data-x="${x}"${x == k ? ' aria-current="page"' : ""}><i aria-hidden="true">${L[x]?.[0] ? "✓" : ""}</i>${S[x].n}</button>`,
        )
        .join("");
      d.querySelectorAll("[data-x]").forEach(b => (b.onclick = () => hin(b.dataset.x)));
    };
    const hin = x => {
      k = x;
      const el = document.createElement("div");
      q(".pm-innen").replaceChildren(el);
      zeig(el, x, { fenster: true, hin });
      reiter();
      q(".pm-innen").scrollTop = 0;
    };
    leiste(q("header .pm-leiste"), "blick");
    const ab = AKTE.lausche(art => art != "gemerkt" && reiter());
    d.addEventListener("close", () => {
      ab();
      d.remove();
      AKTE.melde(""); // Was hier getippt wurde, soll auch auf der Seite dahinter stehen
    });
    q(".zu").onclick = () => d.close();
    q("[data-d=oeffnen]").onclick = () =>
      AKTE.oeffnen((t, gut) => {
        hin("blick");
        const m = q(".pm-innen .pm-satz");
        m.className = "pm-satz " + (gut ? "ja" : "nein");
        m.innerHTML = t;
      });
    q("[data-d=drucken]").onclick = () => AKTENDRUCK.drucken(D());
    q(".pm-merk input").onchange = e => {
      if (!AKTE.merken(e.target.checked) && e.target.checked) {
        e.target.checked = false;
        e.target.parentElement.lastChild.textContent = " Dieser Browser erlaubt das nicht.";
      }
      AKTE.aendere(() => {}, "gemerkt");
    };
    d.showModal();
    hin(k);
    return d;
  }

  Object.assign(AKTE, { zeig, auf });
  return {
    ...S,
    REIHE,
    GRENZEN,
    ERGEBNIS,
    lage,
    anforderungen,
    rechne,
    stlname,
    nimmModell,
    pruefe,
    modellbild,
    verkleinere,
  };
})();
