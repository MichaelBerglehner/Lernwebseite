/* KI-Labor: Sprechstunde bei Dr. Inge Ferenz. Ein Expertensystem aus Fakten und WENN-DANN-Regeln.
   Passt eine Regel, kommt ihr Schluss als neuer Fakt dazu. Das geht so lange, bis keine Regel mehr etwas Neues bringt.

   Regel: { wenn: ["LED blinkt rot", "bellt leise"], dann: "Akku ist schwach" }. Alle Bedingungen müssen stimmen (UND). */
KI.Regeln = {
  fehlt: (r, fakten) => r.wenn.filter(f => !fakten.includes(f)),
  passt: (r, fakten) => !KI.Regeln.fehlt(r, fakten).length && !fakten.includes(r.dann),
  // Alles, was sich schließen lässt: [{ regel: Nummer, neu: "…" }]
  schliesse(regeln, fakten) {
    const F = [...fakten];
    const schritte = [];
    for (;;) {
      const i = regeln.findIndex(r => r.wenn.length && r.dann && KI.Regeln.passt(r, F));
      if (i < 0) return { fakten: F, schritte };
      F.push(regeln[i].dann);
      schritte.push({ regel: i, neu: regeln[i].dann });
    }
  },
  // Warum gilt f? Die Regeln von den Beobachtungen bis zu f, ohne doppelte
  warum(f, regeln, schritte) {
    const s = schritte.find(x => x.neu == f);
    if (!s) return [];
    const r = regeln[s.regel];
    return [...new Set([...r.wenn.flatMap(x => KI.Regeln.warum(x, regeln, schritte)), s.regel])];
  },
};

/* Die Oberfläche. daten:
     regeln: [{ wenn: ["…", "…"], dann: "…" }]        ziel: "Behandlung: " → So fangen Schlüsse an, die fertig sind
     patienten: [{ name: "Blechbert", fakten: ["…"], soll: "…" }]
     modus: "zeigen"   Dr. Ferenz zeigt ihre Schlüsse Schritt für Schritt
            "hand"     Man sucht selbst die Regel, die jetzt passt
            "bauen"    Man baut die Regeln selbst und testet sie an allen Patienten
     beobachten: ["…"]  Fakten, die man im Modus „zeigen“ selbst ankreuzen kann (eigener Patient)
     bausteine: { wenn: ["…"], dann: ["…"] }         Auswahl beim Bauen, frei: true erlaubt eigene Wörter
   In einer Prüfung (pruefung: true beim Schritt) steht beim Testen nur, was das Regelbuch sagt, aber nicht, ob es stimmt.
   Zustand: patient (Nummer), fakten, schritte, fertig, behandelt (Namen der Patienten, die fertig sind), ohne (Namen, bei denen es
   keinen Schluss gab), warum (Fakten, nach denen man gefragt hat), fehler (falsche Regeln im Modus hand), regeln, richtig (so viele
   Patienten stimmen beim Bauen), getestet, eigene (Fakten des eigenen Patienten) */
KI.PROGRAMME.regeln = {
  name: "Sprechstunde",
  bau(raum, d, W) {
    const PATIENTEN = d.patienten || [];
    const ZIEL = d.ziel || "Behandlung: ";
    const w = {
      patient: 0,
      fakten: [],
      schritte: [],
      fertig: false,
      behandelt: [],
      ohne: [],
      warum: [],
      fehler: 0,
      regeln: KI.kopie(d.regeln || []),
      richtig: 0,
      getestet: 0,
      eigene: [],
      stand: () => KI.kopie(w),
      setze(s) {
        Object.assign(w, s);
        zeige();
      },
    };
    const q = x => raum.querySelector(x);
    const bauen = d.modus == "bauen";
    const pruefung = !!W.s?.pruefung;
    const art = f => (f.startsWith(ZIEL) ? "k-ziel" : w.schritte.some(s => s.neu == f) ? "neu" : "");
    const kurz = f => KI.esc(f);
    const patient = () => PATIENTEN[w.patient] || { name: "Dein Hund", fakten: w.eigene };

    const regel = (r, i, mehr = "") =>
      `<li data-r="${i}"${mehr}><b title="Regel ${i + 1}">${i + 1}</b><span><em>WENN</em> ${r.wenn.map(kurz).join(" <em>UND</em> ")}</span><span><em>DANN</em> ${kurz(r.dann)}</span></li>`;

    /* ---------- Sprechstunde ---------- */
    const zeige = () => (bauen ? baukasten() : sprechstunde());
    const beginne = i => {
      Object.assign(w, {
        patient: i,
        fakten: [...(PATIENTEN[i] ? PATIENTEN[i].fakten : w.eigene)],
        schritte: [],
        fertig: false,
      });
      W.melde("");
      zeige();
      W.pruefe();
    };
    const sprechstunde = () => {
      const P = patient();
      const eigen = w.patient >= PATIENTEN.length;
      raum.innerHTML = `${W.kopf(
        `<img src="${KISTAND.bild("kopf-inge")}" alt=""><span class="ki-reiter">${PATIENTEN.map((p, i) => `<button type="button" data-p="${i}" aria-pressed="${i == w.patient}">${p.name}${w.behandelt.includes(p.name) || w.ohne.includes(p.name) ? " ✓" : ""}</button>`).join("")}${d.beobachten ? `<button type="button" data-p="${PATIENTEN.length}" aria-pressed="${eigen}">Eigener Hund</button>` : ""}</span>`,
      )}<div class="ki-regeln"><section class="ki-fakten"><h3><img src="${KISTAND.bild("kopf-kilian")}" alt="" style="filter:hue-rotate(${w.patient * 70}deg)">${P.name}: Das wissen wir</h3>${
        eigen && !w.schritte.length
          ? `<div class="ki-ankreuzen">${d.beobachten.map((f, i) => `<label><input type="checkbox" data-b="${i}"${w.eigene.includes(f) ? " checked" : ""}>${f}</label>`).join("")}</div>`
          : `<ul>${w.fakten.map(f => `<li class="${art(f)}">${kurz(f)}${w.schritte.some(s => s.neu == f) ? ` <button type="button" data-w="${KI.esc(f)}">Warum?</button>` : ""}</li>`).join("")}</ul>`
      }<div class="ki-tun">${
        d.modus == "hand"
          ? `<p>${w.fertig ? "" : "Welche Regel passt jetzt? Klick sie an."}</p>${w.fertig ? "" : '<button type="button" data-fertig>Keine Regel passt mehr</button>'}`
          : w.fertig
            ? ""
            : `<button type="button" class="ki-haupt" data-weiter>${w.schritte.length ? "Weiterdenken" : "Nachdenken"}</button>`
      }</div><p class="ki-schluss ki-ratlos" ${w.fertig && !w.fakten.some(f => f.startsWith(ZIEL)) ? "" : "hidden"}>${w.schritte.length ? "Hier endet das Wissen. Zu einer Behandlung führt keine Regel." : "<b>Dazu habe ich keine Regel.</b> Dr. Ferenz kann nicht raten."}</p></section><section class="ki-wissen"><h3>Das Regelbuch</h3><ol class="${d.modus == "hand" && !w.fertig ? "waehlbar" : ""}">${w.regeln
        .map((r, i) => {
          const da = w.schritte.findIndex(s => s.regel == i);
          return regel(
            r,
            i,
            ` class="${da >= 0 ? "da" : ""}${da >= 0 && da == w.schritte.length - 1 ? " jetzt" : ""}"${d.modus == "hand" && !w.fertig ? ' tabindex="0" role="button"' : ""}`,
          );
        })
        .join("")}</ol></section></div>`;
      raum.onclick = klick;
      raum.onkeydown = e => {
        if ((e.key == "Enter" || e.key == " ") && e.target.matches("[data-r]")) {
          e.preventDefault();
          waehle(+e.target.dataset.r);
        }
      };
      raum.onchange = e => {
        if (!e.target.dataset.b) return;
        const f = d.beobachten[+e.target.dataset.b];
        w.eigene = w.eigene.includes(f) ? w.eigene.filter(x => x != f) : [...w.eigene, f];
        w.fakten = [...w.eigene];
      };
      q(".jetzt")?.scrollIntoView?.({ block: "nearest" });
    };
    const ende = () => {
      w.fertig = true;
      const P = patient();
      const gut = w.fakten.some(f => f.startsWith(ZIEL));
      const L = gut ? w.behandelt : w.ohne;
      if (!L.includes(P.name)) L.push(P.name);
      W.melde("");
    };
    const schritt = i => {
      w.fakten.push(w.regeln[i].dann);
      w.schritte.push({ regel: i, neu: w.regeln[i].dann });
    };
    // Ein Denkschritt: die erste Regel, die passt
    w.weiter = () => {
      const i = w.regeln.findIndex(r => KI.Regeln.passt(r, w.fakten));
      if (i < 0) ende();
      else {
        schritt(i);
        if (!w.regeln.some(r => KI.Regeln.passt(r, w.fakten))) ende();
      }
      zeige();
      W.pruefe();
    };
    const waehle = i => {
      if (w.fertig) return;
      const r = w.regeln[i];
      if (w.fakten.includes(r.dann))
        return W.melde(`Regel ${i + 1} hast du schon benutzt: <b>${kurz(r.dann)}</b> steht in der Liste.`);
      const fehlt = KI.Regeln.fehlt(r, w.fakten);
      if (fehlt.length) {
        w.fehler++;
        return W.melde(
          `Regel ${i + 1} passt noch nicht. Wir wissen nicht: <b>${fehlt.map(kurz).join(", ")}</b>.`,
          "nein",
        );
      }
      schritt(i);
      W.melde("");
      zeige();
      W.pruefe();
    };
    w.waehle = waehle;
    w.beende = () => {
      const i = w.regeln.findIndex(r => KI.Regeln.passt(r, w.fakten));
      if (i >= 0) {
        w.fehler++;
        return W.melde("Doch, eine Regel passt noch. Vergleich die Liste links mit jeder Regel.", "nein");
      }
      ende();
      zeige();
      W.pruefe();
    };
    w.nimm = beginne;
    w.fragWarum = f => {
      const K = KI.Regeln.warum(f, w.regeln, w.schritte);
      if (!w.warum.includes(f)) w.warum.push(f);
      W.melde(
        `<b>Warum „${kurz(f)}“?</b> ${K.map((i, n) => `${n ? "Dann" : "Zuerst"} Regel ${i + 1}: ${w.regeln[i].wenn.map(kurz).join(" und ")} → ${kurz(w.regeln[i].dann)}.`).join(" ")}`,
      );
      W.pruefe();
    };
    const klick = e => {
      const k = e.target.closest("button, [data-r]");
      if (!k) return;
      if (k.dataset.p) beginne(+k.dataset.p);
      else if ("weiter" in k.dataset) {
        if (!w.fakten.length) return W.melde("Kreuz zuerst an, was du beobachtest.");
        w.weiter();
      } else if ("fertig" in k.dataset) w.beende();
      else if (k.dataset.w) w.fragWarum(k.dataset.w);
      else if (k.dataset.r && d.modus == "hand") waehle(+k.dataset.r);
    };

    /* ---------- Regeln selbst bauen ---------- */
    const baukasten = () => {
      const B = d.bausteine || {};
      const wahl = (L, x, leer, rolle) =>
        d.frei
          ? `<input type="text" list="ki-${rolle}" value="${KI.esc(x || "")}" placeholder="${leer}" aria-label="${leer}" maxlength="60">`
          : `<select aria-label="${leer}"><option value="">${leer}</option>${L.map(o => `<option${o == x ? " selected" : ""}>${KI.esc(o)}</option>`).join("")}</select>`;
      const WENN = [...new Set([...(B.wenn || []), ...(B.dann || []).filter(x => !x.startsWith(ZIEL))])];
      raum.innerHTML = `${W.kopf(`<img src="${KISTAND.bild("kopf-inge")}" alt=""><p><b>Regelbuch:</b> ${d.frei ? "Schreib deine eigenen Regeln." : "Bau die Regeln und teste sie."}</p>${d.frei ? "" : '<button type="button" class="ki-haupt" data-teste>Testen</button>'}`)}<div class="ki-regelbau"><section><ol>${w.regeln
        .map(
          (r, i) =>
            `<li data-i="${i}"><b>WENN</b><span>${wahl(WENN, r.wenn[0], "Bedingung", "w")}</span><b>UND</b><span>${wahl(WENN, r.wenn[1], "sonst nichts", "w")}</span><b>DANN</b><span>${wahl(B.dann || [], r.dann, "Schluss", "d")}</span><button type="button" data-weg="${i}" aria-label="Regel ${i + 1} löschen">×</button></li>`,
        )
        .join("")}</ol><button type="button" data-neu>+ Regel</button>${
        d.frei
          ? `<datalist id="ki-w">${WENN.map(x => `<option value="${KI.esc(x)}">`).join("")}</datalist><datalist id="ki-d">${(B.dann || []).map(x => `<option value="${KI.esc(x)}">`).join("")}</datalist>`
          : ""
      }</section><section class="ki-probe"><h3>${d.frei ? "Ausprobieren" : "Diese Hunde kommen"}</h3><div class="ki-patienten">${patienten()}</div></section></div>`;
      raum.onclick = e => {
        const k = e.target.closest("button");
        if (!k) return;
        if ("teste" in k.dataset) teste();
        else if ("neu" in k.dataset) {
          if (w.regeln.length >= 12) return W.melde("Zwölf Regeln reichen.");
          w.regeln.push({ wenn: [], dann: "" });
          baukasten();
          raum.querySelector("li:last-child :is(select, input)")?.focus();
        } else if (k.dataset.weg) {
          w.regeln.splice(+k.dataset.weg, 1);
          w.getestet = 0;
          baukasten();
          W.pruefe();
        }
      };
      raum.onchange = e => {
        if (e.target.dataset.b) {
          const f = e.target.dataset.b;
          w.eigene = w.eigene.includes(f) ? w.eigene.filter(x => x != f) : [...w.eigene, f];
          return teste();
        }
        const li = e.target.closest("[data-i]");
        if (!li) return;
        const [a, b, c] = [...li.querySelectorAll("select, input")].map(x => x.value.trim());
        w.regeln[+li.dataset.i] = { wenn: [...new Set([a, b].filter(Boolean))], dann: c };
        // Was beim letzten Test herauskam, gilt nach einer Änderung nicht mehr
        w.getestet = 0;
        q(".ki-patienten").innerHTML = patienten();
        W.pruefe();
      };
    };
    const ergebnis = f => {
      const G = w.regeln.filter(r => r.wenn.length && r.dann);
      const r = KI.Regeln.schliesse(G, f);
      const E = r.fakten.filter(x => x.startsWith(ZIEL));
      return { ...r, ende: E.length ? E.join(" und ") : "" };
    };
    const patienten = () => {
      if (d.frei) {
        // Eigenes System: alle Bedingungen ankreuzen, die nirgends gefolgert werden
        const D = w.regeln.map(r => r.dann);
        const F = [...new Set(w.regeln.flatMap(r => r.wenn))].filter(f => f && !D.includes(f));
        w.eigene = w.eigene.filter(f => F.includes(f));
        const e = ergebnis(w.eigene);
        return F.length
          ? `<div class="ki-ankreuzen">${F.map(f => `<label><input type="checkbox" data-b="${KI.esc(f)}"${w.eigene.includes(f) ? " checked" : ""}>${KI.esc(f)}</label>`).join("")}</div><p class="ki-schluss">${e.schritte.length ? e.schritte.map(s => `→ ${KI.esc(s.neu)}`).join("<br>") : "Kreuz an, was stimmt. Dann steht hier der Schluss."}</p>`
          : "<p>Bau zuerst eine Regel.</p>";
      }
      return `<ul>${PATIENTEN.map((p, i) => {
        const e = w.getestet ? ergebnis(p.fakten) : null;
        const ok = e && e.ende == p.soll;
        return `<li class="${e && !pruefung ? (ok ? "k-ja" : "k-nein") : ""}"><img src="${KISTAND.bild("kopf-kilian")}" alt="" style="filter:hue-rotate(${i * 70}deg)"><div><b>${p.name}</b> ${p.fakten.map(f => `<span>${KI.esc(f)}</span>`).join("")}<p>Richtig wäre: <b>${KI.esc(p.soll.replaceAll(ZIEL, "") || "keine Antwort")}</b></p>${e ? `<p>${ok && !pruefung ? "✓ Stimmt." : `${pruefung ? "" : "✗ "}Dein Regelbuch sagt: <b>${KI.esc(e.ende.replaceAll(ZIEL, "") || "nichts")}</b>`}</p>` : ""}</div></li>`;
      }).join("")}</ul>`;
    };
    const teste = () => {
      w.getestet++;
      w.richtig = PATIENTEN.filter(p => ergebnis(p.fakten).ende == p.soll).length;
      q(".ki-patienten").innerHTML = patienten();
      if (!d.frei && !pruefung)
        W.melde(
          w.richtig == PATIENTEN.length
            ? "Alle Hunde bekommen die richtige Behandlung!"
            : `${w.richtig} von ${PATIENTEN.length} stimmen.`,
          w.richtig == PATIENTEN.length ? "ja" : "",
        );
      W.pruefe();
    };
    w.teste = teste;
    w.setzeRegeln = R => {
      w.regeln = KI.kopie(R);
      zeige();
      teste();
    };
    if (bauen) {
      if (!w.regeln.length) w.regeln = [{ wenn: [], dann: "" }];
      zeige();
    } else beginne(0);
    return w;
  },
};
