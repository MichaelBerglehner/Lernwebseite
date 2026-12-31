/* Die Blätter der Projektmappe (Modul 2.8.5). Die Daten verwaltet mappe.js, das Aussehen steht in css/projektmappe.css.

   Ein Blatt:
     n           Name auf dem Reiter
     fertig(d, o)  ist alles Wichtige ausgefüllt? Dann zählt der Schritt in der Stunde als gelöst.
     fehlt(d, o)   Satz, was noch fehlt
     html(d, o)  Inhalt. Felder mit data-f="team.0.n" schreiben von selbst in die Mappe.
     an(el, neu, o)   Knöpfe zum Laufen bringen. neu(Auswahl) zeichnet das Blatt neu und setzt den Cursor.
   o kommt aus dem Schritt in der Stunde, zum Beispiel { stunde: 5 } beim Tagebuch oder { runde: "Endtest" }. */
const BLAETTER = (() => {
  const { esc, aendere, schild } = MAPPE;
  const D = () => MAPPE.d;
  const S = {};
  const voll = (t, n = 3) => String(t || "").trim().length >= n;

  /* ---------- Bausteine ---------- */
  const hol = p => p.split(".").reduce((o, k) => o?.[k], D());
  const setz = (p, w, art = "text") =>
    aendere(d => {
      const L = p.split(".");
      const k = L.pop();
      L.reduce((o, j) => (o[j] ??= {}), d)[k] = w;
    }, art);
  // o: { n: Beschriftung, p: Beispiel im leeren Feld, z: Zeilen, m: höchstens so viele Zeichen, l: Vorschläge }
  const feld = (pfad, o = {}) => {
    const a = `data-f="${pfad}" maxlength="${o.m || (o.z ? 400 : 80)}" placeholder="${esc(o.p || "")}"${o.b ? ` aria-label="${esc(o.b)}"` : ""} autocomplete="off"${o.l ? ` list="${o.l}"` : ""}`;
    const w = esc(hol(pfad) ?? "");
    // auto: Das Feld wird so hoch, wie es der Text braucht. Unsichtbar steht derselbe Text dahinter (css: .pm-auto).
    const f = o.auto
      ? `<span class="pm-auto" data-w="${w}"><textarea rows="1" ${a}>${w}</textarea></span>`
      : o.z
        ? `<textarea rows="${o.z}" ${a}>${w}</textarea>`
        : `<input type="text" ${a} value="${w}">`;
    return o.n ? `<label class="pm-l">${o.n}${f}</label>` : f;
  };
  const haken = (pfad, t) =>
    `<label class="pm-haken"><input type="checkbox" data-h="${pfad}"${hol(pfad) ? " checked" : ""}><span>${t}</span></label>`;
  const personen = (id, b, leer = "Wer?") =>
    `<option value="">${leer}</option>${MAPPE.leute()
      .map(p => `<option value="${p.id}"${p.id == id ? " selected" : ""}>${esc(p.n)}</option>`)
      .join("")}`;
  const weg = (n, t) =>
    `<button type="button" class="pm-weg" data-weg="${n}" aria-label="${esc(t)}">×</button>`;
  // Leere Zeilen anbieten, damit man sofort losschreiben kann
  const mindestens = (L, n, neu) => {
    while (L.length < n) L.push(neu());
    return L;
  };

  /* ---------- Fotos: Sie werden verkleinert, dabei verschwinden Ort und Kameradaten ---------- */
  async function verkleinere(datei) {
    const b = await createImageBitmap(datei);
    const k = Math.min(1, 1100 / Math.max(b.width, b.height));
    const c = document.createElement("canvas");
    c.width = Math.max(1, Math.round(b.width * k));
    c.height = Math.max(1, Math.round(b.height * k));
    const x = c.getContext("2d");
    x.fillStyle = "#fff";
    x.fillRect(0, 0, c.width, c.height);
    x.drawImage(b, 0, 0, c.width, c.height);
    return c.toDataURL("image/jpeg", 0.74);
  }
  const fotos = (k, t, max = 3) =>
    `<div class="pm-fotos" data-fotos="${k}">${D()
      .bilder[k].map(
        (b, i) =>
          `<figure><img src="${b}" alt="${esc(t)} ${i + 1}">${weg(`bild-${k}-${i}`, "Foto löschen")}</figure>`,
      )
      .join(
        "",
      )}${D().bilder[k].length < max ? `<label class="pm-foto-dazu"><input type="file" accept="image/*" data-foto="${k}"><svg viewBox="0 0 48 48" aria-hidden="true"><path d="M5 14h9l4-6h12l4 6h9v26H5z"/><circle cx="24" cy="26" r="8"/></svg><span>${t}<br>dazu</span></label>` : ""}</div>`;

  /* ---------- Team ---------- */
  const ROLLEN = [
    ["sprechen", "Suri spricht", "redet mit Kunde und Lehrkraft", "suri"],
    ["planen", "Kata plant", "führt Mappe und Zeitplan", "kata"],
    ["bauen", "Kala baut", "kümmert sich um Material und Dateien", "kala"],
    ["pruefen", "Hari prüft", "achtet auf Zeit, Tests und Quellen", "hari"],
  ];
  const REGELN = [
    "Jeder hat eine eigene Aufgabe.",
    "Dateien liegen immer im Teamordner.",
    "Wer nicht weiterkommt, sagt es früh.",
    "Erst zuhören, dann antworten.",
    "Wer fehlt, sagt vorher Bescheid.",
    "Bei Gleichstand entscheidet das Los.",
    "Wir reden miteinander, nicht übereinander.",
    "Am Ende jeder Stunde räumen wir auf.",
  ];
  S.team = {
    n: "Team",
    fertig: d => MAPPE.leute().length > 1 && ROLLEN.every(([r]) => MAPPE.person(d.rollen[r])),
    fehlt: d =>
      MAPPE.leute().length < 2
        ? "Tragt mindestens zwei Vornamen ein."
        : ROLLEN.some(([r]) => !MAPPE.person(d.rollen[r]))
          ? "Verteilt alle vier Rollen. In kleinen Teams hat jemand zwei."
          : "",
    html: d =>
      `<div class="pm-kopfzeile">${feld("teamname", { n: "Teamname", p: "zum Beispiel Die Wühlmäuse", m: 40 })}${feld("klasse", { n: "Klasse", p: "8a", m: 10 })}</div>
      <div class="pm-zwei"><section><h4>Wer ist dabei? <small>Nur Vornamen</small></h4><ol class="pm-leute">${d.team
        .map(
          (p, i) =>
            `<li style="--f:${MAPPE.farbe(p.id)}"><i></i>${feld(`team.${i}.n`, { p: "Vorname", b: `Vorname ${i + 1}`, m: 20 })}${feld(`team.${i}.k`, { p: "kann gut …", b: `Stärke ${i + 1}`, m: 60, l: "pm-staerken" })}${d.team.length > 2 ? weg("person-" + i, "Person löschen") : ""}</li>`,
        )
        .join(
          "",
        )}</ol><datalist id="pm-staerken">${["zeichnen", "schreiben", "reden", "programmieren", "organisieren", "basteln", "rechnen", "Fehler finden", "fotografieren", "erklären"].map(x => `<option value="${x}">`).join("")}</datalist>${d.team.length < MAPPE.LEUTE ? '<button type="button" class="hell pm-dazu" data-tu="person">Person dazu</button>' : ""}</section>
      <section><h4>Wer achtet worauf?</h4><ul class="pm-rollen">${ROLLEN.map(([r, n, t, b]) => `<li><img src="bilder/figuren/${b}.svg" alt=""><label><b>${n}</b><small>${t}</small><select data-rolle="${r}">${personen(d.rollen[r])}</select></label></li>`).join("")}</ul></section></div>`,
    vor: d => {
      if (d.team.length < 2)
        "ab".split("").forEach(id => d.team.some(p => p.id == id) || d.team.push({ id, n: "", k: "" }));
    },
    an(el, neu) {
      el.querySelectorAll("[data-rolle]").forEach(
        s =>
          (s.onchange = () => {
            aendere(d => (d.rollen[s.dataset.rolle] = s.value));
          }),
      );
      // Neue Namen stehen sofort in den Auswahlfeldern. Das Blatt selbst bleibt, sonst wäre der Cursor weg.
      el.querySelectorAll(".pm-leute input[data-f$='.n']").forEach(e =>
        e.addEventListener("input", () =>
          el
            .querySelectorAll("[data-rolle]")
            .forEach(s => (s.innerHTML = personen(D().rollen[s.dataset.rolle]))),
        ),
      );
      el.querySelector("[data-tu=person]")?.addEventListener("click", () => {
        aendere(d => {
          const id = [..."abcde"].find(i => !d.team.some(p => p.id == i));
          d.team.push({ id, n: "", k: "" });
        });
        neu(".pm-leute li:last-child input");
      });
    },
  };

  /* ---------- Regeln ---------- */
  S.regeln = {
    n: "Regeln",
    fertig: d => d.regeln.length > 2,
    fehlt: d =>
      `Einigt euch auf mindestens drei Regeln. ${d.regeln.length ? `Ihr habt ${d.regeln.length}.` : ""}`,
    html: d => {
      const eigene = d.regeln.filter(r => !REGELN.includes(r));
      return `<div class="pm-tafel"><div class="pm-chips">${[...REGELN, ...eigene].map(r => `<button type="button" data-regel="${esc(r)}" aria-pressed="${d.regeln.includes(r)}">${esc(r)}</button>`).join("")}</div><form class="pm-eigene"><input type="text" maxlength="70" placeholder="Eigene Regel: Bei uns …" aria-label="Eigene Regel"><button class="hell">Dazu</button></form></div>`;
    },
    an(el, neu) {
      el.querySelectorAll("[data-regel]").forEach(
        b =>
          (b.onclick = () => {
            const r = b.dataset.regel;
            aendere(d => (d.regeln = d.regeln.includes(r) ? d.regeln.filter(x => x != r) : [...d.regeln, r]));
            neu();
          }),
      );
      el.querySelector(".pm-eigene").onsubmit = e => {
        e.preventDefault();
        const t = e.target.querySelector("input").value.trim();
        if (t.length < 4) return;
        aendere(d => d.regeln.includes(t) || d.regeln.push(t));
        neu();
      };
    },
  };

  /* ---------- Auftrag ---------- */
  S.auftrag = {
    n: "Auftrag",
    fertig: d => !!d.projekt && voll(d.name) && voll(d.kunde) && voll(d.warum, 15),
    fehlt: d =>
      !d.projekt
        ? "Wählt zuerst euren Auftrag aus."
        : !voll(d.name)
          ? "Euer Projekt braucht einen Namen."
          : !voll(d.kunde)
            ? "Wer benutzt am Ende euer Ergebnis?"
            : !voll(d.warum, 15)
              ? "Schreibt in einem Satz, warum ihr genau dieses Projekt macht."
              : "",
    html: d => {
      const a = MAPPE.auftrag();
      return `<div class="pm-auftrag"><figure>${a ? `<img src="${a.bild}" alt="">` : '<div class="pm-leer">Noch kein Auftrag</div>'}<select data-projekt aria-label="Auftrag"><option value="">Auftrag wählen …</option>${Object.entries(
        AUFTRAEGE,
      )
        .map(([k, x]) => `<option value="${k}"${k == d.projekt ? " selected" : ""}>${esc(x.titel)}</option>`)
        .join(
          "",
        )}</select></figure><div>${feld("name", { n: "So heißt unser Projekt", p: "kurz und leicht zu merken", m: 40 })}${feld("kunde", { n: "Unser Kunde oder unsere Zielgruppe", p: "Wer benutzt es? Zum Beispiel die 5. Klassen" })}${feld("warum", { n: "Darum haben wir uns dafür entschieden", p: "Uns gefällt daran, dass …", z: 3, m: 260 })}</div></div>`;
    },
    an(el, neu) {
      el.querySelector("[data-projekt]").onchange = e => {
        aendere(d => (d.projekt = e.target.value));
        neu();
      };
    },
  };

  /* ---------- Ziele ---------- */
  const zielliste = (d, k, t, p, dazu = "") =>
    `<section><h4 class="pm-mitknopf">${t}<button type="button" class="hell pm-dazu" data-ziel="${k}">Ziel dazu</button></h4><ol class="pm-ziele ${k}">${d[k].map((z, i) => `<li>${feld(`${k}.${i}.t`, { p, b: `${t} ${i + 1}`, m: 140, z: 1, auto: true })}${weg(`${k}-${i}`, "Ziel löschen")}</li>`).join("")}</ol>${dazu}</section>`;
  S.ziele = {
    n: "Ziele",
    fertig: d =>
      voll(d.ziel, 20) && d.muss.filter(z => voll(z.t, 8)).length > 3 && d.kann.some(z => voll(z.t)),
    fehlt: d => {
      const n = d.muss.filter(z => voll(z.t, 8)).length;
      return !voll(d.ziel, 20)
        ? "Schreibt euer Ziel in einem ganzen Satz auf."
        : n < 4
          ? `Noch ${4 - n} Muss-Ziel${n == 3 ? "" : "e"}. Woran merkt euer Kunde, dass es fertig ist?`
          : d.kann.some(z => voll(z.t))
            ? ""
            : "Es fehlt noch mindestens ein Kann-Ziel.";
    },
    vor: d => {
      mindestens(d.muss, 3, () => ({ t: "", e: false, ok: false }));
      mindestens(d.kann, 1, () => ({ t: "", e: false, ok: false }));
    },
    html: d =>
      `${feld("ziel", { n: "Unser Ziel in einem Satz", p: "Am Ende gibt es …, damit …", z: 2, m: 240 })}<div class="pm-zwei">${zielliste(d, "muss", "Das muss sein", "Man merkt es, wenn …")}${zielliste(d, "kann", "Das wäre schön", "Wenn noch Zeit ist: …", MAPPE.auftrag() ? '<button type="button" class="hell pm-vorschlag" data-tu="vorschlag">Vorschläge aus dem Auftrag holen</button>' : "")}</div>`,
    an(el, neu) {
      el.querySelectorAll("[data-ziel]").forEach(
        b =>
          (b.onclick = () => {
            aendere(d => d[b.dataset.ziel].push({ t: "", e: false, ok: false }));
            neu(`.pm-ziele.${b.dataset.ziel} li:last-child textarea`);
          }),
      );
      el.querySelector("[data-tu=vorschlag]")?.addEventListener("click", () => {
        const a = MAPPE.auftrag();
        aendere(d => {
          for (const k of ["muss", "kann"]) {
            const da = d[k].filter(z => voll(z.t));
            const neue = a[k].slice(0, k == "muss" ? 9 : 2).filter(t => !da.some(z => z.t == t));
            d[k] = [...da, ...neue.map(t => ({ t, e: false, ok: false }))];
          }
        });
        neu();
      });
    },
  };

  /* ---------- Entwurf ---------- */
  S.entwurf = {
    n: "Entwurf",
    fertig: d =>
      voll(d.idee, 25) && (d.bilder.entwurf.length || d.papier) && !d.muss.some(z => voll(z.t) && !z.e),
    fehlt: d =>
      !voll(d.idee, 25)
        ? "Beschreibt eure Idee in zwei Sätzen."
        : !d.bilder.entwurf.length && !d.papier
          ? "Fotografiert euren Entwurf oder setzt das Häkchen bei „auf Papier“."
          : "Prüft jedes Muss-Ziel: Kommt es im Entwurf vor?",
    html: d =>
      `<div class="pm-zwei"><section><h4>Unser Entwurf</h4>${fotos("entwurf", "Foto vom Entwurf")}${haken("papier", "Der Entwurf liegt auf Papier im Teamordner.")}${feld("idee", { n: "Unsere Idee in zwei Sätzen", p: "Man sieht …, und dann …", z: 4, m: 400 })}</section><section><h4>Steckt jedes Muss-Ziel darin?</h4><ul class="pm-liste">${
        d.muss.some(z => voll(z.t))
          ? d.muss.map((z, i) => (voll(z.t) ? `<li>${haken(`muss.${i}.e`, esc(z.t))}</li>` : "")).join("")
          : "<li>Eure Muss-Ziele stehen auf dem Blatt „Ziele“. Dort ist noch nichts eingetragen.</li>"
      }</ul></section></div>`,
  };

  /* ---------- Plan ---------- */
  const STAND = ["Zu tun", "In Arbeit", "Im Test", "Fertig"];
  const ZEICHEN = [
    '<circle cx="12" cy="12" r="8"/>',
    '<circle cx="12" cy="12" r="8"/><path class="v" d="M12 4a8 8 0 0 1 0 16z"/>',
    '<circle cx="12" cy="12" r="8"/><path d="M8.5 9.5a3.5 3.5 0 1 1 4.5 3.4c-.8.3-1 .8-1 1.8M12 17v.1"/>',
    '<circle class="v" cx="12" cy="12" r="9"/><path class="w" d="M7.5 12.5l3 3 6-7"/>',
  ];
  const standbild = s => `<svg viewBox="0 0 24 24" aria-hidden="true">${ZEICHEN[s]}</svg>`;
  // Wie steht das Projekt? n ist die Stunde, um die es gerade geht
  function ampel(d, n) {
    const P = d.pakete.filter(p => voll(p.t));
    if (!P.length) return { farbe: "", t: "Noch kein Plan" };
    const fertig = P.filter(p => p.stand == 3).length;
    const spaet = P.filter(p => p.bis && p.bis < n && p.stand < 3);
    const heute = P.filter(p => p.bis == n && p.stand < 3);
    if (fertig == P.length) return { farbe: "gruen", t: "Alle Pakete sind fertig!", spaet, heute };
    if (spaet.length > 1) return { farbe: "rot", t: `${spaet.length} Pakete sind überfällig.`, spaet, heute };
    if (spaet.length) return { farbe: "gelb", t: "Ein Paket ist überfällig.", spaet, heute };
    return { farbe: "gruen", t: `${fertig} von ${P.length} fertig, alles im Plan.`, spaet, heute };
  }
  const ampelbild = f => `<span class="pm-ampel ${f}" aria-hidden="true"><i></i><i></i><i></i></span>`;
  // Was am Plan noch nicht stimmt, ein Satz je Punkt
  function planprobe(d) {
    const P = d.pakete.filter(p => voll(p.t));
    const L = MAPPE.leute();
    const T = [];
    if (P.length < 5)
      T.push(`Teilt euer Projekt in mindestens fünf Pakete auf. Ihr habt ${P.length || "noch keins"}.`);
    const o = P.filter(p => !p.wer).length;
    if (o) T.push(o == 1 ? "Ein Paket hat noch keinen Namen." : `${o} Pakete haben noch keinen Namen.`);
    const z = P.filter(p => !p.bis).length;
    if (z) T.push(z == 1 ? "Bei einem Paket fehlt die Stunde." : `Bei ${z} Paketen fehlt die Stunde.`);
    const n = L.map(p => [p, P.filter(q => q.wer == p.id).length]);
    if (P.length >= 5 && !o) {
      const ohne = n.find(x => !x[1]);
      const viel = [...n].sort((a, b) => b[1] - a[1])[0];
      if (ohne) T.push(`${esc(ohne[0].n)} hat noch kein eigenes Paket.`);
      else if (viel[1] - Math.min(...n.map(x => x[1])) > 2)
        T.push(`${esc(viel[0].n)} hat ${viel[1]} Pakete, andere viel weniger. Tauscht eines.`);
      const spaet = P.filter(p => p.bis > 10).length;
      if (spaet > P.length / 2) T.push("Zu viel zum Schluss! Ab Stunde 11 wird getestet und verbessert.");
    }
    return T;
  }
  S.plan = {
    n: "Plan",
    fertig: d => !!d.pakete.length && !planprobe(d).length,
    fehlt: d => planprobe(d)[0] || "",
    sicht: "liste",
    vor: d => mindestens(d.pakete, 1, () => ({ id: MAPPE.neueId(), t: "", wer: "", bis: 0, stand: 0 })),
    html: (d, o) => {
      const A = ampel(d, o.stunde || 0);
      const v = o.sicht || S.plan.sicht;
      const P = [...d.pakete].sort((a, b) => (a.bis || 99) - (b.bis || 99));
      const kopf = `<div class="pm-planzeile"><button type="button" class="hell" data-tu="paket">Paket dazu</button>${MAPPE.auftrag() ? '<button type="button" class="hell" data-tu="vorschlag">Vorschläge holen</button>' : ""}<span class="pm-sicht" role="group" aria-label="Ansicht">${[
        ["liste", "Liste"],
        ["brett", "Brett"],
        ["zeit", "Zeitstrahl"],
      ]
        .map(([k, t]) => `<button type="button" data-sicht="${k}" aria-pressed="${v == k}">${t}</button>`)
        .join(
          "",
        )}</span>${o.stunde > 6 ? `<span class="pm-lage">${ampelbild(A.farbe)}${A.t}</span>` : ""}</div>`;
      if (v == "brett")
        return `${kopf}<div class="pm-brett">${STAND.map(
          (t, s) =>
            `<section class="s${s}"><h4>${standbild(s)}${t}</h4><ul>${P.filter(p => p.stand == s && voll(p.t))
              .map(
                p =>
                  `<li style="--f:${MAPPE.farbe(p.wer)};--h:${MAPPE.hell(p.wer)}"><b>${esc(p.t)}</b><span>${schild(p.wer)}${p.bis ? `<small>bis ${p.bis}</small>` : ""}</span><div>${s ? `<button type="button" data-schieb="${p.id}" data-um="-1" aria-label="Zurück zu ${STAND[s - 1]}">←</button>` : ""}${s < 3 ? `<button type="button" data-schieb="${p.id}" data-um="1" aria-label="Weiter zu ${STAND[s + 1]}">→</button>` : ""}</div></li>`,
              )
              .join("")}</ul></section>`,
        ).join("")}</div>`;
      if (v == "zeit") {
        const Z = [6, 7, 8, 9, 10, 11, 12, 13];
        const L = [...MAPPE.leute(), { id: "", n: "offen" }].filter(
          p => p.id || P.some(q => !q.wer && voll(q.t)),
        );
        return `${kopf}<div class="pm-zeit"><table><thead><tr><th></th>${Z.map(z => `<th scope="col"${z == o.stunde ? ' class="jetzt"' : ""}>${z}</th>`).join("")}</tr></thead><tbody>${L.map(
          p =>
            `<tr><th scope="row">${schild(p.id)}</th>${Z.map(
              z =>
                `<td${z == o.stunde ? ' class="jetzt"' : ""}>${P.filter(
                  q => q.wer == p.id && q.bis == z && voll(q.t),
                )
                  .map(
                    q =>
                      `<span class="s${q.stand}" style="--h:${MAPPE.hell(p.id)};--f:${MAPPE.farbe(p.id)}">${esc(q.t)}</span>`,
                  )
                  .join("")}</td>`,
            ).join("")}</tr>`,
        ).join(
          "",
        )}</tbody></table><p class="pm-tip">Oben stehen die Stunden. Ein Paket steht in der Stunde, in der es fertig sein soll.</p></div>`;
      }
      return `${kopf}<ol class="pm-pakete">${P.map(
        p =>
          `<li data-id="${p.id}" style="--f:${MAPPE.farbe(p.wer)}"><button type="button" class="pm-stand s${p.stand}" title="${STAND[p.stand]}" aria-label="${STAND[p.stand]}, weiterschalten">${standbild(p.stand)}</button><input type="text" data-p="t" maxlength="120" value="${esc(p.t)}" placeholder="Was genau? Zum Beispiel: Spielplan zeichnen" aria-label="Arbeitspaket" autocomplete="off"><select data-p="wer" aria-label="Wer ist verantwortlich?"${p.wer ? ` style="background:${MAPPE.hell(p.wer)}"` : ""}>${personen(p.wer)}</select><select data-p="bis" aria-label="Bis zu welcher Stunde?"><option value="0">bis …</option>${[6, 7, 8, 9, 10, 11, 12, 13].map(z => `<option value="${z}"${z == p.bis ? " selected" : ""}>Stunde ${z}</option>`).join("")}</select>${weg("paket-" + p.id, "Paket löschen")}</li>`,
      ).join("")}</ol>`;
    },
    an(el, neu, o) {
      const suche = id => D().pakete.find(p => p.id == id);
      el.querySelector("[data-tu=paket]").onclick = () => {
        const id = MAPPE.neueId();
        aendere(d => d.pakete.push({ id, t: "", wer: "", bis: 0, stand: 0 }));
        o.sicht = S.plan.sicht = "liste";
        neu(`[data-id="${id}"] input`);
      };
      el.querySelector("[data-tu=vorschlag]")?.addEventListener("click", () => {
        aendere(d => {
          d.pakete = d.pakete.filter(p => voll(p.t) || p.wer);
          for (const [t, bis] of MAPPE.auftrag().pakete)
            if (!d.pakete.some(p => p.t == t))
              d.pakete.push({ id: MAPPE.neueId(), t, wer: "", bis, stand: 0 });
        });
        neu();
      });
      el.querySelectorAll("[data-sicht]").forEach(
        b =>
          (b.onclick = () => {
            o.sicht = S.plan.sicht = b.dataset.sicht;
            neu();
          }),
      );
      el.querySelectorAll("[data-schieb]").forEach(
        b =>
          (b.onclick = () => {
            aendere(() => (suche(b.dataset.schieb).stand += +b.dataset.um));
            neu();
          }),
      );
      el.querySelectorAll(".pm-pakete li").forEach(li => {
        const id = li.dataset.id;
        li.querySelector(".pm-stand").onclick = () => {
          aendere(() => (suche(id).stand = (suche(id).stand + 1) % 4));
          neu();
        };
        li.querySelector("[data-p=t]").oninput = e => aendere(() => (suche(id).t = e.target.value), "text");
        li.querySelectorAll("select").forEach(
          s =>
            (s.onchange = () => {
              aendere(() => (suche(id)[s.dataset.p] = s.dataset.p == "bis" ? +s.value : s.value));
              neu();
            }),
        );
      });
    },
  };

  /* ---------- Tagebuch ---------- */
  const heute = () => new Date(Date.now() - new Date().getTimezoneOffset() * 6e4).toISOString().slice(0, 10);
  const eintrag = (d, n) => (d.tagebuch[n] ??= { tag: "", was: {}, fehlt: [], gut: "", hakt: "" });
  // „Weitergemacht“ sagt nichts aus. Dann kommt ein Hinweis.
  const SCHWAMMIG =
    /^(ich hab(e)?|wir haben)?\s*(viel |etwas |ein bisschen |nur |alles |am projekt |daran )*(gearbeitet|weitergemacht|weitergearbeitet|gemacht|geholfen|nichts|vieles|projekt|sachen gemacht)[.! ]*$/i;
  const genau = t => voll(t, 12) && !SCHWAMMIG.test(t.trim());
  const ANFANG = [
    "Ich habe … gezeichnet.",
    "Ich habe … geschrieben.",
    "Ich habe … gebaut.",
    "Ich habe … ausprobiert und gemerkt: …",
    "Ich habe … dabei geholfen, …",
  ];
  S.tagebuch = {
    n: "Tagebuch",
    fertig: (d, o) => {
      const e = d.tagebuch[o.stunde || S.tagebuch.stunde];
      const L = MAPPE.leute().filter(p => !e?.fehlt.includes(p.id));
      return !!e && !!L.length && L.every(p => genau(e.was[p.id] || "")) && voll(e.hakt, 4);
    },
    fehlt: (d, o) => {
      const e = d.tagebuch[o.stunde || S.tagebuch.stunde];
      if (!MAPPE.leute().length) return "Tragt zuerst euer Team ein.";
      const p = MAPPE.leute().find(q => !e?.fehlt.includes(q.id) && !genau(e?.was[q.id] || ""));
      if (p)
        return voll(e?.was[p.id], 3)
          ? `${esc(p.n)}, schreib es genauer: Was hast du gemacht, womit, wie weit?`
          : `Hier fehlt noch der Satz von ${esc(p.n)}.`;
      return voll(e?.hakt, 4) ? "" : "Und nächstes Mal? Ein Satz genügt.";
    },
    stunde: 1,
    html: (d, o) => {
      const n = o.stunde || S.tagebuch.stunde;
      const e = d.tagebuch[n] || { tag: "", was: {}, fehlt: [], gut: "", hakt: "" };
      const L = MAPPE.leute();
      return `${
        o.fest
          ? ""
          : `<nav class="pm-tage" aria-label="Stunde">${Array.from({ length: 14 }, (_, i) => i + 1)
              .map(
                i =>
                  `<button type="button" data-tag="${i}" class="${Object.values(d.tagebuch[i]?.was || {}).some(t => voll(t)) ? "voll" : ""}"${i == n ? ' aria-current="true"' : ""}>${i}</button>`,
              )
              .join("")}</nav>`
      }<h4>Stunde ${n} <input type="date" data-datum value="${e.tag || heute()}" aria-label="Datum"></h4>${
        L.length
          ? `<ul class="pm-was">${L.map(
              p =>
                `<li class="${e.fehlt.includes(p.id) ? "fehlt" : ""}">${schild(p.id)}<input type="text" data-was="${p.id}" maxlength="220" value="${esc(e.was[p.id])}" placeholder="${e.fehlt.includes(p.id) ? "war heute nicht da" : "Was hast du heute gemacht?"}" aria-label="Was hat ${esc(p.n)} gemacht?"${e.fehlt.includes(p.id) ? " disabled" : ""} autocomplete="off"><button type="button" data-fehlt="${p.id}" aria-pressed="${e.fehlt.includes(p.id)}">fehlt</button></li>`,
            ).join(
              "",
            )}</ul><div class="pm-anfang" aria-label="Satzanfänge">${ANFANG.map(t => `<button type="button" data-anfang="${t}">${t}</button>`).join("")}</div>`
          : `<p class="pm-hinweis">Eure Namen fehlen noch. Tragt sie auf dem Blatt „Team“ ein.</p>`
      }<div class="pm-zwei"><label class="pm-l">Das hat gut geklappt<textarea rows="2" data-tb="gut" maxlength="300">${esc(e.gut)}</textarea></label><label class="pm-l">Das hakt noch, das kommt nächstes Mal<textarea rows="2" data-tb="hakt" maxlength="300">${esc(e.hakt)}</textarea></label></div>`;
    },
    an(el, neu, o) {
      const n = () => o.stunde || S.tagebuch.stunde;
      const schreib = (f, art) =>
        aendere(d => {
          const e = eintrag(d, n());
          e.tag ||= heute();
          f(e);
        }, art);
      el.querySelectorAll("[data-tag]").forEach(
        b =>
          (b.onclick = () => {
            S.tagebuch.stunde = +b.dataset.tag;
            neu();
          }),
      );
      el.querySelector("[data-datum]").onchange = e => schreib(x => (x.tag = e.target.value), "text");
      let feld_ = null;
      el.querySelectorAll("[data-was]").forEach(i => {
        i.oninput = () => schreib(x => (x.was[i.dataset.was] = i.value), "text");
        i.onfocus = () => (feld_ = i);
        i.onblur = () => i.classList.toggle("schwammig", voll(i.value) && !genau(i.value));
      });
      el.querySelectorAll("[data-tb]").forEach(
        t => (t.oninput = () => schreib(x => (x[t.dataset.tb] = t.value), "text")),
      );
      el.querySelectorAll("[data-fehlt]").forEach(
        b =>
          (b.onclick = () => {
            const p = b.dataset.fehlt;
            schreib(x => (x.fehlt = x.fehlt.includes(p) ? x.fehlt.filter(y => y != p) : [...x.fehlt, p]));
            neu();
          }),
      );
      el.querySelectorAll("[data-anfang]").forEach(
        b =>
          (b.onclick = () => {
            const i =
              feld_?.isConnected && !feld_.disabled
                ? feld_
                : [...el.querySelectorAll("[data-was]")].find(x => !x.disabled && !x.value);
            if (!i) return;
            i.value = b.dataset.anfang;
            i.dispatchEvent(new Event("input", { bubbles: true }));
            i.focus();
            const a = i.value.indexOf("…");
            i.setSelectionRange(a, a + 1);
          }),
      );
    },
  };

  /* ---------- Testprotokoll ---------- */
  S.test = {
    n: "Test",
    fertig: (d, o) => d.tests.filter(t => !o.runde || t.runde == o.runde).length >= (o.zahl || 2),
    fehlt: (d, o) => {
      const n = d.tests.filter(t => !o.runde || t.runde == o.runde).length;
      return n >= (o.zahl || 2)
        ? ""
        : n
          ? "Noch eine Beobachtung. Ein Test ist zu wenig."
          : "Lasst jemanden ausprobieren und schreibt auf, was ihr seht.";
    },
    html: (d, o) => {
      const r = o.runde || S.test.runde || "Prototyp";
      const A = MAPPE.auftrag()?.test || ["Probier es aus, ohne dass wir etwas erklären."];
      return `<div class="pm-zwei test"><form class="pm-form" data-runde="${r}">${o.runde ? "" : `<span class="pm-sicht" role="group" aria-label="Runde">${["Prototyp", "Endtest"].map(x => `<button type="button" data-r="${x}" aria-pressed="${x == r}">${x}</button>`).join("")}</span>`}<label class="pm-l">Wer testet?<input type="text" name="wer" maxlength="40" placeholder="zum Beispiel Team 3" autocomplete="off"></label><label class="pm-l">Aufgabe<input type="text" name="aufgabe" maxlength="140" list="pm-aufgaben" value="${esc(A[0])}" autocomplete="off"></label><datalist id="pm-aufgaben">${A.map(x => `<option value="${esc(x)}">`).join("")}</datalist><label class="pm-l">Das haben wir gesehen<textarea name="gesehen" rows="2" maxlength="300" placeholder="Sie hat drei Mal auf das Bild geklickt."></textarea></label><label class="pm-l">Das verbessern wir<textarea name="idee" rows="2" maxlength="200" placeholder="Bild als Knopf verlinken"></textarea></label><button class="hell">Eintragen</button></form><section><h4>Protokoll</h4><ul class="pm-tests">${
        d.tests.length
          ? d.tests
              .map(
                (t, i) =>
                  `<li><p><b>${esc(t.wer || "Test")}</b> <small>${esc(t.runde)}</small></p><p>${esc(t.gesehen)}</p>${t.idee ? `<p class="pm-idee">${esc(t.idee)} ${d.pakete.some(p => p.t == t.idee) ? "<small>steht im Plan</small>" : `<button type="button" data-paket="${i}">In den Plan</button>`}</p>` : ""}${weg("test-" + i, "Eintrag löschen")}</li>`,
              )
              .reverse()
              .join("")
          : "<li>Noch kein Eintrag.</li>"
      }</ul></section></div>`;
    },
    an(el, neu, o) {
      const f = el.querySelector("form");
      el.querySelectorAll("[data-r]").forEach(
        b =>
          (b.onclick = () => {
            S.test.runde = b.dataset.r;
            neu();
          }),
      );
      f.onsubmit = e => {
        e.preventDefault();
        const w = k => f.elements[k].value.trim();
        if (!voll(w("gesehen"), 8)) return f.elements.gesehen.focus();
        aendere(d =>
          d.tests.push({
            runde: f.dataset.runde,
            wer: w("wer"),
            aufgabe: w("aufgabe"),
            gesehen: w("gesehen"),
            idee: w("idee"),
          }),
        );
        neu("[name=gesehen]");
      };
      el.querySelectorAll("[data-paket]").forEach(
        b =>
          (b.onclick = () => {
            aendere(d =>
              d.pakete.push({
                id: MAPPE.neueId(),
                t: d.tests[b.dataset.paket].idee,
                wer: "",
                bis: o.runde == "Prototyp" ? 8 : 12,
                stand: 0,
              }),
            );
            neu();
          }),
      );
    },
  };

  /* ---------- 3D-Druck ---------- */
  const DRUCKSTAND = ["bestellt", "gedruckt", "passt", "noch einmal"];
  S.druck = {
    n: "3D-Druck",
    fertig: d => d.ohneDruck || d.druck.some(t => voll(t.teil)),
    fehlt: d =>
      d.ohneDruck || d.druck.some(t => voll(t.teil))
        ? ""
        : "Zieht eure STL-Datei hierher oder setzt das Häkchen.",
    html: d =>
      `${haken("ohneDruck", "Wir drucken nichts in 3D.")}${
        d.ohneDruck
          ? ""
          : `<div class="pm-stl"><label><input type="file" accept=".stl,.3mf" aria-label="STL-Datei öffnen"><b>STL-Datei prüfen</b><small>auswählen oder hierher ziehen</small></label><div class="pm-stlergebnis" role="status">${S.druck.meldung || "Die Mappe misst nach, wie groß und schwer euer Teil wird und ob es sich drucken lässt."}</div></div><div class="pm-tab"><table><thead><tr><th>Teil</th><th>Größe in mm</th><th>Gewicht</th><th>Farbe</th><th>Anzahl</th><th>Stand</th><th></th></tr></thead><tbody>${d.druck
              .map(
                (t, i) =>
                  `<tr><td data-l="Teil">${feld(`druck.${i}.teil`, { b: "Teil", p: "Name", m: 40 })}</td><td data-l="Größe in mm">${esc(t.masse || "–")}</td><td data-l="Gewicht">${t.gramm ? `${esc(t.gramm)} g` : "–"}</td><td data-l="Farbe">${feld(`druck.${i}.farbe`, { b: "Farbe", p: "egal", m: 20 })}</td><td data-l="Anzahl">${feld(`druck.${i}.zahl`, { b: "Anzahl", p: "1", m: 3 })}</td><td data-l="Stand"><select data-druck="${i}" aria-label="Stand">${DRUCKSTAND.map(s => `<option${s == t.stand ? " selected" : ""}>${s}</option>`).join("")}</select></td><td>${weg("druck-" + i, "Teil löschen")}</td></tr>`,
              )
              .join(
                "",
              )}</tbody></table></div><button type="button" class="hell pm-dazu" data-tu="teil">Teil von Hand eintragen</button>`
      }`,
    an(el, neu) {
      const f = el.querySelector(".pm-stl");
      const lies = async datei => {
        if (!datei) return;
        const e = await pruefeStl(datei);
        S.druck.meldung = e.html;
        if (e.teil) aendere(d => (d.druck = [...d.druck.filter(t => t.datei != datei.name), e.teil]));
        neu();
      };
      if (f) {
        f.querySelector("input").onchange = e => lies(e.target.files[0]);
        for (const [e, an] of [
          ["dragenter", 1],
          ["dragover", 1],
          ["dragleave", 0],
          ["drop", 0],
        ])
          f.addEventListener(e, x => {
            x.preventDefault();
            f.classList.toggle("drauf", !!an);
            if (e == "drop") lies(x.dataTransfer.files[0]);
          });
      }
      el.querySelectorAll("[data-druck]").forEach(
        s => (s.onchange = () => setz(`druck.${s.dataset.druck}.stand`, s.value, "")),
      );
      el.querySelector("[data-tu=teil]")?.addEventListener("click", () => {
        aendere(d =>
          d.druck.push({
            teil: "",
            datei: "",
            masse: "",
            gramm: "",
            farbe: "",
            zahl: "1",
            stand: "bestellt",
          }),
        );
        neu("tbody tr:last-child input");
      });
    },
  };
  // Datei messen: Größe, Gewicht und ob sie sich drucken lässt. Die Sätze aus PRUEFEN sprechen eine Person an,
  // hier ist ein Team gemeint.
  const IHR = [
    ["Dein Modell", "Euer Modell"],
    ["Wähle", "Wählt"],
    ["Drehe", "Dreht"],
    ["ändere", "ändert"],
    ["Nimm", "Nehmt"],
  ];
  async function pruefeStl(datei) {
    try {
      if (datei.size > 40e6) throw new Error("groß");
      const m = await STL.lies(await datei.arrayBuffer());
      const V = Math.abs(BAUEN.volumen(m));
      const g = BAUEN.grenzen(m).map(([a, b]) => b - a);
      const masse = g.map(x => PRUEFEN.komma(x, 0)).join(" × ");
      const voll_ = PRUEFEN.faden(V).gramm;
      // Mit dünnen Wänden und wenig Füllung braucht der Drucker etwa halb so viel Material
      const gramm = Math.max(1, Math.round(voll_ * (voll_ > 12 ? 0.5 : 0.75)));
      const A = PRUEFEN.druck(m, { hoechstens: [300, 300, 300], mindestens: 1.2, teile: 12 });
      const nicht = A.filter(x => !x.ok).map(x => IHR.reduce((t, [a, b]) => t.replace(a, b), x.text));
      if (m.flaechen.offen)
        nicht.push(
          "Das Modell hat Löcher in der Oberfläche. Baut es als festen Körper und speichert es neu.",
        );
      const name = datei.name.replace(/\.(stl|3mf)$/i, "");
      return {
        teil: {
          teil: name.slice(0, 40),
          datei: datei.name.slice(0, 80),
          masse,
          gramm: String(gramm),
          farbe: "",
          zahl: "1",
          stand: "bestellt",
        },
        html: `<b>${esc(name)}</b>: ${masse} mm, etwa ${gramm} g${gramm > 60 ? ". Das ist viel. Geht es kleiner oder hohl?" : "."}${
          nicht.length
            ? `<ul class="nicht">${nicht.map(x => `<li>${x}</li>`).join("")}</ul>`
            : "<br>Der Drucker kommt damit zurecht."
        }`,
      };
    } catch (e) {
      return {
        html: `<span class="nicht">„${esc(datei.name)}“ kann ich nicht lesen. Speichert euer Modell als <b>STL</b>.</span>`,
      };
    }
  }

  /* ---------- Quellen ---------- */
  const DARF = [
    "selbst gemacht",
    "CC0 oder gemeinfrei",
    "CC BY, Name steht dabei",
    "Erlaubnis bekommen",
    "kurzes Zitat mit Quelle",
    "wissen wir noch nicht",
  ];
  S.quellen = {
    n: "Quellen",
    fertig: d =>
      (d.selbst || d.quellen.some(q => voll(q.was) && voll(q.woher))) &&
      !d.quellen.some(q => voll(q.was) && (!q.darf || q.darf == DARF[5])) &&
      (d.ki == "nein" || (d.ki == "ja" && voll(d.kiwas, 10))),
    fehlt: d =>
      !d.selbst && !d.quellen.some(q => voll(q.was) && voll(q.woher))
        ? "Tragt alles ein, was nicht von euch ist. Oder setzt das Häkchen."
        : d.quellen.some(q => voll(q.was) && (!q.darf || q.darf == DARF[5]))
          ? "Bei einer Quelle ist noch unklar, ob ihr sie benutzen dürft."
          : !d.ki
            ? "Habt ihr eine KI benutzt?"
            : "Wofür habt ihr die KI benutzt? Schreibt es genau auf.",
    vor: d => mindestens(d.quellen, 2, () => ({ was: "", woher: "", darf: "" })),
    html: d =>
      `<div class="pm-tab"><table class="pm-quellen"><thead><tr><th>Was?</th><th>Woher?</th><th>Warum dürfen wir das?</th><th></th></tr></thead><tbody>${d.quellen.map((q, i) => `<tr><td data-l="Was?">${feld(`quellen.${i}.was`, { b: "Was?", p: "Bild vom Rathaus", m: 80 })}</td><td data-l="Woher?">${feld(`quellen.${i}.woher`, { b: "Woher?", p: "Adresse, Name, Datum", m: 200 })}</td><td data-l="Warum dürfen wir das?"><select data-darf="${i}" aria-label="Warum dürfen wir das?"><option value="">wählen …</option>${DARF.map(x => `<option${x == q.darf ? " selected" : ""}>${x}</option>`).join("")}</select></td><td>${weg("quelle-" + i, "Quelle löschen")}</td></tr>`).join("")}</tbody></table></div><div class="pm-unter"><button type="button" class="hell pm-dazu" data-tu="quelle">Zeile dazu</button>${haken("selbst", "Wir haben alles selbst gemacht.")}</div><fieldset class="pm-ki"><legend>Habt ihr eine KI benutzt?</legend>${[
        ["nein", "Nein"],
        ["ja", "Ja, und zwar für:"],
      ]
        .map(
          ([k, t]) =>
            `<label><input type="radio" name="pm-ki" value="${k}"${d.ki == k ? " checked" : ""}>${t}</label>`,
        )
        .join(
          "",
        )}${d.ki == "ja" ? feld("kiwas", { b: "Wofür?", p: "Name der KI, wofür, was wir selbst geändert haben", m: 240 }) : ""}</fieldset>`,
    an(el, neu) {
      el.querySelector("[data-tu=quelle]").onclick = () => {
        aendere(d => d.quellen.push({ was: "", woher: "", darf: "" }));
        neu("tbody tr:last-child input");
      };
      el.querySelectorAll("[data-darf]").forEach(
        s => (s.onchange = () => setz(`quellen.${s.dataset.darf}.darf`, s.value)),
      );
      el.querySelectorAll("[name^=pm-ki]").forEach(
        r =>
          (r.onchange = () => {
            aendere(d => (d.ki = r.value));
            neu("[data-f=kiwas]");
          }),
      );
    },
  };

  /* ---------- Ergebnis ---------- */
  S.produkt = {
    n: "Ergebnis",
    fertig: d =>
      voll(d.geht, 40) &&
      voll(d.besonders, 15) &&
      (d.bilder.produkt.length || d.ohneBild) &&
      !d.muss.some(z => voll(z.t) && !z.ok && !voll(d.weg, 10)),
    fehlt: d =>
      !d.bilder.produkt.length && !d.ohneBild
        ? "Ein Foto oder Bildschirmfoto vom Ergebnis fehlt noch."
        : !voll(d.geht, 40)
          ? "Erklärt so, dass es Fremde verstehen: Wie funktioniert euer Ergebnis?"
          : !voll(d.besonders, 15)
            ? "Worauf seid ihr stolz? Das gehört in das Feld daneben."
            : "Ein Muss-Ziel ist nicht geschafft. Schreibt unten auf, warum.",
    html: d =>
      `<div class="pm-zwei"><section>${fotos("produkt", "Foto vom Ergebnis")}${haken("ohneBild", "Es gibt nichts zu fotografieren, wir geben die Datei ab.")}${feld("geht", { n: "So funktioniert es", p: "Zuerst …, dann …", z: 4, m: 700 })}${feld("besonders", { n: "Das ist das Besondere daran", p: "Anders als bei anderen …", z: 2, m: 300 })}</section><section><h4>Geschafft?</h4><ul class="pm-liste">${["muss", "kann"].map(k => d[k].map((z, i) => (voll(z.t) ? `<li>${haken(`${k}.${i}.ok`, `${esc(z.t)}${k == "kann" ? " <small>Kann</small>" : ""}`)}</li>` : "")).join("")).join("") || "<li>Eure Ziele stehen auf dem Blatt „Ziele“.</li>"}</ul>${feld("weg", { n: "Das haben wir weggelassen oder geändert, weil …", p: "", z: 2, m: 300 })}</section></div>`,
  };

  /* ---------- Vorstellung ---------- */
  const TEILE = [
    ["problem", "Das Problem", "Wer hatte es, und warum ist es wichtig?"],
    ["loesung", "Unsere Lösung", "Ein Satz, dann sofort zeigen!"],
    ["zeigen", "Ausprobieren", "Was darf der Besucher selbst tun?"],
    ["weg", "Der Weg dorthin", "Was ging schief, was habt ihr geändert?"],
    ["schluss", "Schluss", "Eine Frage an die Besucher"],
  ];
  S.vortrag = {
    n: "Vorstellung",
    fertig: d =>
      TEILE.every(([k]) => voll(d.vortrag[k]?.t, 8) && d.vortrag[k].wer) &&
      MAPPE.leute().every(p => TEILE.some(([k]) => d.vortrag[k]?.wer == p.id)),
    fehlt: d => {
      const t = TEILE.find(([k]) => !voll(d.vortrag[k]?.t, 8) || !d.vortrag[k].wer);
      if (t) return `Bei „${t[1]}“ fehlt noch ${d.vortrag[t[0]]?.wer ? "ein Stichwort" : "ein Name"}.`;
      const p = MAPPE.leute().find(q => !TEILE.some(([k]) => d.vortrag[k]?.wer == q.id));
      return p ? `${esc(p.n)} sagt noch gar nichts. Alle kommen zu Wort.` : "";
    },
    html: d =>
      `<ol class="pm-vortrag">${TEILE.map(([k, t, h]) => `<li><div><b>${t}</b><small>${h}</small></div><select data-wer="${k}" aria-label="Wer spricht bei ${t}?">${personen(d.vortrag[k]?.wer)}</select>${feld(`vortrag.${k}.t`, { b: `Stichwörter zu ${t}`, p: "Stichwörter, keine ganzen Sätze", z: 2, m: 200 })}</li>`).join("")}</ol>${feld("material", { n: "Das brauchen wir am Stand", p: "Laptop, Verlängerungskabel, Schild …", m: 200 })}`,
    an(el) {
      el.querySelectorAll("[data-wer]").forEach(
        s =>
          (s.onchange = () =>
            aendere(d => {
              (d.vortrag[s.dataset.wer] ??= { t: "" }).wer = s.value;
            }, "text")),
      );
    },
  };

  /* ---------- Messe: Besucherpass ---------- */
  S.messe = {
    n: "Messe",
    fertig: (d, o) => d.messe.length >= (o.zahl || 3),
    fehlt: (d, o) => {
      const n = (o.zahl || 3) - d.messe.length;
      return n > 0 ? `Noch ${n == 1 ? "ein Stand" : n + " Stände"}. Sucht nach etwas, das gut ist.` : "";
    },
    html: d =>
      `<div class="pm-zwei test"><form class="pm-form"><label class="pm-l">Welcher Stand?<input type="text" name="stand" maxlength="60" autocomplete="off"></label><label class="pm-l">Das ist richtig gut<textarea name="gut" rows="2" maxlength="200" placeholder="Mir gefällt, dass …"></textarea></label><label class="pm-l">Frage oder Tipp<textarea name="tipp" rows="2" maxlength="200" placeholder="Was passiert, wenn …?"></textarea></label><fieldset class="pm-sterne"><legend>Wie viele Sterne?</legend>${[1, 2, 3].map(n => `<label><input type="radio" name="sterne" value="${n}"${n == 2 ? " checked" : ""}>${"★".repeat(n)}</label>`).join("")}</fieldset><button class="hell">Stempeln</button></form><section><h4>Besucherpass</h4><ul class="pm-tests">${d.messe.length ? d.messe.map((m, i) => `<li><p><b>${esc(m.stand)}</b> <span class="pm-stern">${"★".repeat(+m.sterne || 1)}</span></p><p>${esc(m.gut)}</p>${m.tipp ? `<p class="pm-idee">${esc(m.tipp)}</p>` : ""}${weg("messe-" + i, "Eintrag löschen")}</li>`).join("") : "<li>Hier landet für jeden Besuch ein Stempel.</li>"}</ul></section></div>`,
    an(el, neu) {
      const f = el.querySelector("form");
      f.onsubmit = e => {
        e.preventDefault();
        const w = k => f.elements[k].value.trim();
        if (!voll(w("stand"), 2)) return f.elements.stand.focus();
        if (!voll(w("gut"), 8)) return f.elements.gut.focus();
        aendere(d =>
          d.messe.push({
            stand: w("stand"),
            gut: w("gut"),
            tipp: w("tipp"),
            sterne: f.elements.sterne.value,
          }),
        );
        neu("[name=stand]");
      };
    },
  };

  /* ---------- Rückblick ---------- */
  const FRAGEN_ = [
    ["stolz", "Darauf bin ich stolz", "Ich habe geschafft, …"],
    ["gelernt", "Das habe ich gelernt", "Ich kann jetzt …"],
    ["anders", "Das mache ich nächstes Mal anders", "Beim nächsten Projekt …"],
  ];
  S.rueck = {
    n: "Rückblick",
    fertig: d =>
      !!MAPPE.leute().length &&
      MAPPE.leute().every(p => FRAGEN_.every(([k]) => voll(d.rueck[p.id]?.[k], 10))) &&
      d.regelnote > 0,
    fehlt: d => {
      const p = MAPPE.leute().find(q => !FRAGEN_.every(([k]) => voll(d.rueck[q.id]?.[k], 10)));
      return p
        ? `${esc(p.n)} ist noch nicht fertig.`
        : d.regelnote
          ? ""
          : "Wie gut habt ihr eure Regeln eingehalten?";
    },
    wer: "",
    html: d => {
      const L = MAPPE.leute();
      if (!L.length) return '<p class="pm-hinweis">Tragt zuerst euer Team ein.</p>';
      const w = L.some(p => p.id == S.rueck.wer) ? S.rueck.wer : L[0].id;
      return `<nav class="pm-koepfe" aria-label="Person">${L.map(p => `<button type="button" data-kopf="${p.id}" style="--f:${MAPPE.farbe(p.id)};--h:${MAPPE.hell(p.id)}"${p.id == w ? ' aria-current="true"' : ""}>${esc(p.n)}${FRAGEN_.every(([k]) => voll(d.rueck[p.id]?.[k], 10)) ? " ✓" : ""}</button>`).join("")}</nav><div class="pm-rueck">${FRAGEN_.map(([k, t, p]) => feld(`rueck.${w}.${k}`, { n: t, p, z: 3, m: 400 })).join("")}</div><fieldset class="pm-note"><legend>So gut haben wir unsere Regeln eingehalten</legend>${["gar nicht", "manchmal", "meistens", "immer"].map((t, i) => `<label><input type="radio" name="pm-note" value="${i + 1}"${d.regelnote == i + 1 ? " checked" : ""}>${t}</label>`).join("")}</fieldset>`;
    },
    an(el, neu) {
      el.querySelectorAll("[data-kopf]").forEach(
        b =>
          (b.onclick = () => {
            S.rueck.wer = b.dataset.kopf;
            neu("textarea");
          }),
      );
      el.querySelectorAll("[name^=pm-note]").forEach(r => (r.onchange = () => setz("regelnote", +r.value)));
    },
  };

  /* ---------- Überblick: Was ist da, was fehlt noch? ---------- */
  const REIHE = [
    "team",
    "regeln",
    "auftrag",
    "ziele",
    "entwurf",
    "plan",
    "tagebuch",
    "test",
    "druck",
    "quellen",
    "produkt",
    "vortrag",
    "messe",
    "rueck",
  ];
  // Beim Tagebuch zählen die Stunden 2 bis 13, beim Test beide Runden, beim Plan nur, was fertig ist
  const lage = d => {
    const n = Array.from({ length: 12 }, (_, i) => i + 2).filter(i =>
      Object.values(d.tagebuch[i]?.was || {}).some(t => voll(t, 8)),
    ).length;
    return Object.fromEntries(
      REIHE.map(k => {
        if (k == "tagebuch") return [k, [n >= 10, `${n} von 12 Stunden`]];
        if (k == "test") {
          const [p, e] = ["Prototyp", "Endtest"].map(r => d.tests.filter(t => t.runde == r).length);
          return [k, [p > 0 && e > 1, `${p} × Prototyp, ${e} × Endtest`]];
        }
        if (k == "plan") {
          const P = d.pakete.filter(p => voll(p.t));
          const f = P.filter(p => p.stand == 3).length;
          return [k, [P.length > 4 && f == P.length, P.length ? `${f} von ${P.length} Paketen fertig` : ""]];
        }
        return [k, [!!S[k].fertig(d, {}), S[k].fertig(d, {}) ? "" : S[k].fehlt(d, {})]];
      }),
    );
  };
  S.blick = {
    n: "Überblick",
    fertig: d => {
      const L = lage(d);
      return REIHE.every(k => L[k][0]);
    },
    fehlt: d => {
      const n = REIHE.filter(k => !lage(d)[k][0]).length;
      return n ? `Noch ${n == 1 ? "ein Blatt" : n + " Blätter"} offen.` : "";
    },
    html: (d, o) => {
      const a = MAPPE.auftrag();
      const L = lage(d);
      const f = REIHE.filter(k => L[k][0]).length;
      return `<div class="pm-blick"><div class="pm-deckel">${a ? `<img src="${a.bild}" alt="">` : ""}<h4>${esc(MAPPE.titel())}</h4><p>${[d.teamname, d.klasse && "Klasse " + d.klasse].filter(Boolean).map(esc).join(", ")}</p><p class="pm-koepfchen">${MAPPE.leute()
        .map(p => schild(p.id))
        .join(
          " ",
        )}</p><div class="pm-balken" role="img" aria-label="${f} von ${REIHE.length} Blättern fertig"><i style="width:${(100 * f) / REIHE.length}%"></i></div><p><b>${f} von ${REIHE.length}</b> Blättern sind fertig.</p></div><ul class="pm-stapel">${REIHE.map(k => `<li class="${L[k][0] ? "ok" : ""}"><button type="button" data-blatt="${k}"><i aria-hidden="true">${L[k][0] ? "✓" : ""}</i><b>${S[k].n}</b><small>${L[k][1]}</small></button></li>`).join("")}</ul></div>`;
    },
    an(el, neu, o) {
      el.querySelectorAll("[data-blatt]").forEach(
        b => (b.onclick = () => (o.hin ? o.hin(b.dataset.blatt) : MAPPE.auf(b.dataset.blatt))),
      );
    },
  };

  /* ---------- Löschen: Was hinter × steht, erkennt man am Namen ---------- */
  function loesche(k) {
    const [art, a, b] = k.split("-");
    aendere(d => {
      if (art == "person") {
        // Alles von dieser Person muss weg. Sonst erbt es, wer später dazukommt und dieselbe Farbe bekommt.
        const [{ id }] = d.team.splice(+a, 1);
        for (const r in d.rollen) if (d.rollen[r] == id) d.rollen[r] = "";
        for (const q of [...d.pakete, ...Object.values(d.vortrag)]) if (q.wer == id) q.wer = "";
        for (const t of Object.values(d.tagebuch)) {
          delete t.was[id];
          t.fehlt = t.fehlt.filter(x => x != id);
        }
        delete d.rueck[id];
      } else if (art == "muss" || art == "kann") d[art].splice(+a, 1);
      else if (art == "paket") d.pakete = d.pakete.filter(p => p.id != a);
      else if (art == "bild") d.bilder[a].splice(+b, 1);
      else if (art == "test") d.tests.splice(+a, 1);
      else if (art == "druck") d.druck.splice(+a, 1);
      else if (art == "quelle") d.quellen.splice(+a, 1);
      else if (art == "messe") d.messe.splice(+a, 1);
    });
  }

  let nummer = 0;

  /* ---------- Ein Blatt anzeigen ----------
     o.gut: wird aufgerufen, sobald das Blatt fertig ist. o.fenster: Das Blatt steht im großen Fenster. */
  function zeig(el, k, o = {}) {
    const s = S[k];
    el.classList.add("pm", "pm-x-" + k);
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
      satz.innerHTML = f ? o.lob || "Dieses Blatt ist fertig." : s.fehlt(d, o);
      if (f) o.gut?.();
    };
    function male(ziel) {
      alt = false;
      if (!D().da && !o.anfang) return waehle(blatt, male);
      if (!D().da) MAPPE.neu();
      s.vor?.(D());
      blatt.innerHTML = s.html(D(), o);
      // Dasselbe Blatt kann im großen Fenster noch einmal offen sein: Jedes braucht eigene Auswahlpunkte
      blatt.querySelectorAll("fieldset > label > [type=radio]").forEach(r => r.form || (r.name += nr));
      blatt.querySelectorAll("[data-f]").forEach(
        f =>
          (f.oninput = () => {
            setz(f.dataset.f, f.value);
            if (f.parentNode.matches(".pm-auto")) f.parentNode.dataset.w = f.value;
            pruef();
          }),
      );
      blatt
        .querySelectorAll("[data-h]")
        .forEach(f => (f.onchange = () => (setz(f.dataset.h, f.checked, ""), male())));
      blatt.querySelectorAll("[data-weg]").forEach(
        b =>
          (b.onclick = () => {
            const los = () => (loesche(b.dataset.weg), male());
            const [art, i] = b.dataset.weg.split("-");
            const p = art == "person" && D().team[i];
            const n = p ? Object.values(D().tagebuch).filter(t => voll(t.was[p.id])).length : 0;
            if (!n) return los();
            MAPPE.frage(
              `Mit ${esc(p.n || "dieser Person")} ${n == 1 ? "verschwindet auch ein Tagebucheintrag" : `verschwinden auch ${n} Tagebucheinträge`}.`,
              [
                ["Doch nicht", () => {}, true],
                ["Trotzdem löschen", los],
              ],
            );
          }),
      );
      blatt.querySelectorAll("[data-foto]").forEach(
        f =>
          (f.onchange = async () => {
            try {
              const b = await verkleinere(f.files[0]);
              aendere(d => d.bilder[f.dataset.foto].push(b));
              male();
            } catch (e) {
              satz.className = "pm-satz nein";
              satz.textContent = "Dieses Bild lässt sich nicht öffnen. Nehmt ein Foto als JPG oder PNG.";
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
    const ab = MAPPE.lausche(art => {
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

  /* ---------- Noch keine Mappe da: neu anlegen oder Datei öffnen ---------- */
  function waehle(el, fertig) {
    el.innerHTML = `<div class="pm-wahl"><button type="button" class="hell" data-w="auf"><img src="bilder/projekt/mappe-auf.svg" alt=""><b>Mappe öffnen</b><small>Datei „Projektmappe …“ aus dem Teamordner</small></button><button type="button" class="hell" data-w="neu"><img src="bilder/projekt/mappe-neu.svg" alt=""><b>Neue Mappe</b><small>Ihr habt noch keine</small></button></div><p class="pm-satz" role="status"></p>`;
    const m = el.querySelector(".pm-satz");
    el.querySelector("[data-w=auf]").onclick = () =>
      MAPPE.oeffnen((t, gut) => {
        if (gut) return fertig();
        m.className = "pm-satz nein";
        m.innerHTML = t;
      });
    el.querySelector("[data-w=neu]").onclick = () => (MAPPE.neu(), fertig());
  }

  /* ---------- Leiste: Name, Speichern, ganze Mappe ---------- */
  const uhrzeit = () =>
    MAPPE.letzte?.toLocaleTimeString("de-DE", { hour: "2-digit", minute: "2-digit" }) || "";
  function leiste(el, k) {
    el.innerHTML = `<b></b><span class="pm-status" role="status"></span><button type="button" class="hell" data-l="speichern">Speichern</button>${k == "blick" ? "" : '<button type="button" class="hell" data-l="auf">Ganze Mappe</button>'}`;
    const male = art => {
      el.hidden = !D().da;
      el.querySelector("b").textContent = D().name || D().teamname || "Eure Projektmappe";
      const s = el.querySelector(".pm-status");
      const offen = MAPPE.ungesichert();
      s.className = "pm-status" + (offen ? " offen" : "");
      s.textContent =
        art == "voll"
          ? "Der Browser hat keinen Platz mehr. Speichert als Datei!"
          : MAPPE.merkt()
            ? "wird auf diesem Gerät gemerkt"
            : offen
              ? "noch nicht gespeichert"
              : MAPPE.letzte
                ? `gespeichert um ${uhrzeit()}`
                : "";
    };
    el.querySelector("[data-l=speichern]").onclick = MAPPE.speichern;
    el.querySelector("[data-l=auf]")?.addEventListener("click", () => MAPPE.auf(k));
    const ab = MAPPE.lausche(art => (el.isConnected ? male(art) : ab()));
    male();
  }

  /* ---------- Die ganze Mappe im großen Fenster ---------- */
  function auf(k = "blick") {
    document.querySelector(".pm-dialog")?.close();
    const d = document.createElement("dialog");
    d.className = "pm-dialog inhalt";
    d.setAttribute("aria-label", "Projektmappe");
    d.innerHTML = `<header><div class="pm-leiste"></div><button type="button" class="hell" data-d="oeffnen">Öffnen</button><button type="button" class="hell" data-d="drucken">Drucken</button><label class="pm-merk"><input type="checkbox"${MAPPE.merkt() ? " checked" : ""}> Auf diesem Gerät merken</label><button type="button" class="zu" aria-label="Schließen">×</button></header><nav class="pm-reiter" aria-label="Blätter"></nav><div class="pm-innen"></div>`;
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
      zeig(el, x, { fenster: true, hin, stunde: x == "plan" ? S.tagebuch.stunde : undefined });
      reiter();
      q(".pm-innen").scrollTop = 0;
    };
    leiste(q("header .pm-leiste"), "blick");
    const ab = MAPPE.lausche(art => art != "gemerkt" && reiter());
    d.addEventListener("close", () => {
      ab();
      d.remove();
      MAPPE.melde(""); // Was hier getippt wurde, soll auch auf der Seite dahinter stehen
    });
    q(".zu").onclick = () => d.close();
    q("[data-d=oeffnen]").onclick = () =>
      MAPPE.oeffnen((t, gut) => {
        hin("blick");
        const m = q(".pm-innen .pm-satz");
        m.className = "pm-satz " + (gut ? "ja" : "nein");
        m.innerHTML = t;
      });
    q("[data-d=drucken]").onclick = () => AUSDRUCK.drucken(D());
    q(".pm-merk input").onchange = e => {
      if (!MAPPE.merken(e.target.checked) && e.target.checked) {
        e.target.checked = false;
        e.target.parentElement.lastChild.textContent = " Dieser Browser erlaubt das nicht.";
      }
      MAPPE.aendere(() => {}, "gemerkt");
    };
    d.showModal();
    hin(k);
    return d;
  }

  MAPPE.zeig = zeig;
  MAPPE.auf = auf;
  MAPPE.waehle = waehle;
  return Object.assign(S, {
    ROLLEN,
    TEILE,
    FRAGEN: FRAGEN_,
    STAND,
    REIHE,
    ampel,
    ampelbild,
    lage,
    voll,
    genau,
    standbild,
    pruefeStl,
  });
})();
