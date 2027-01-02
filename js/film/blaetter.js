/* Die Blätter der Filmmappe (Modul 2.8.3). Die Daten verwaltet mappe.js, das Aussehen steht in css/projektmappe.css
   (Klassen pm-) und css/film.css (Klassen fb-).

   Ein Blatt:
     n             Name auf dem Reiter
     fertig(d, o)  ist alles Wichtige ausgefüllt? Dann zählt der Schritt in der Stunde als gelöst.
     fehlt(d, o)   Satz, was noch fehlt
     vor(d, o)     legt leere Zeilen an, damit man sofort losschreiben kann
     html(d, o)    Inhalt. Felder mit data-f="dinge.0.t" schreiben von selbst in die Mappe, data-h ist ein Häkchen.
     an(el, neu, o)   Knöpfe zum Laufen bringen. neu(Auswahl) zeichnet das Blatt neu und setzt den Cursor.
   o kommt aus dem Schritt in der Stunde:
     buch: { szenen: 1 }  board: { bilder: 6 }  plan: { kasten: 4 } so viele müssen im Kasten sein
     recht: { nur: "personen" oder "material" } */
const FILMBLAETTER = (() => {
  const M = FILMMAPPE;
  const { esc, aendere, ARTEN, GROESSEN, BLICKE, WEGE, MATERIAL, LIZENZEN, WIE, ROLLEN, ZEILE } = M;
  const D = () => M.d;
  const S = {};
  const voll = (t, n = 3) => String(t || "").trim().length >= n;

  /* ---------- Bausteine ---------- */
  const hol = p => p.split(".").reduce((o, k) => o?.[k], D());
  const setz = (p, w, art = "text") =>
    aendere(d => {
      const L = p.split(".");
      const k = L.pop();
      const o = L.reduce((a, j) => (a[j] ??= {}), d);
      o[k] = typeof o[k] == "number" ? +w || 0 : w;
    }, art);
  // o: { n: Beschriftung, p: Beispiel im leeren Feld, z: Zeilen, m: höchstens so viele Zeichen, b: für den Screenreader,
  //      auto: wächst mit dem Text }
  const feld = (pfad, o = {}) => {
    const a = `data-f="${pfad}" maxlength="${o.m || (o.z ? 300 : 80)}" placeholder="${esc(o.p || "")}"${o.b ? ` aria-label="${esc(o.b)}"` : ""} autocomplete="off"`;
    const w = esc(hol(pfad) ?? "");
    const f = o.auto
      ? `<span class="pm-auto" data-w="${w}"><textarea rows="1" ${a}>${w}</textarea></span>`
      : o.z
        ? `<textarea rows="${o.z}" ${a}>${w}</textarea>`
        : `<input type="text" ${a} value="${w}">`;
    return o.n ? `<label class="pm-l">${o.n}${f}</label>` : f;
  };
  const wahl = (pfad, K, o = {}) => {
    const w = String(hol(pfad) ?? "");
    const f = `<select data-f="${pfad}"${o.neu ? " data-neu" : ""}${o.b ? ` aria-label="${esc(o.b)}"` : ""}>${o.leer ? `<option value="">${o.leer}</option>` : ""}${K.map(([k, n]) => `<option value="${k}"${w == String(k) ? " selected" : ""}>${n}</option>`).join("")}</select>`;
    return o.n ? `<label class="pm-l">${o.n}${f}</label>` : f;
  };
  const haken = (pfad, t) =>
    `<label class="pm-haken"><input type="checkbox" data-h="${pfad}"${hol(pfad) ? " checked" : ""}><span>${t}</span></label>`;
  const weg = (n, t) =>
    `<button type="button" class="pm-weg" data-weg="${n}" aria-label="${esc(t)}">×</button>`;
  const dazu = (liste, t) => `<button type="button" class="hell" data-dazu="${liste}">${t}</button>`;
  const mindestens = (L, n, neu) => {
    while (L.length < n) L.push(neu());
  };
  const balken = (ist, soll, t) =>
    `<div class="fb-zeit${ist > soll * 1.25 ? " viel" : ist >= soll * 0.7 ? " gut" : ""}"><span>${t}</span><i style="--w:${Math.min(100, (ist / soll) * 80)}%"></i><b>${M.uhr(ist)} von ${M.uhr(soll)}</b></div>`;

  /* ---------- Stunde 9: Idee ---------- */
  const LAENGEN = [
    [60, "1 Minute"],
    [90, "1½ Minuten"],
    [120, "2 Minuten"],
    [150, "2½ Minuten"],
    [180, "3 Minuten"],
  ];
  // Alle brauchen einen Schwerpunkt, und zwar verschiedene. Erst die vierte Person teilt sich einen.
  const ohneRolle = d => d.team.find((n, i) => n.trim() && !d.rolle[i]);
  const rollenOk = d => {
    const R = d.rolle.filter((r, i) => d.team[i].trim());
    return !ohneRolle(d) && new Set(R).size >= Math.min(3, R.length);
  };
  S.idee = {
    n: "Idee",
    fertig: d =>
      M.leute(d).length > 0 &&
      rollenOk(d) &&
      !!d.art &&
      voll(d.titel, 2) &&
      voll(d.thema, 10) &&
      voll(d.botschaft, 15) &&
      voll(d.publikum),
    fehlt: d =>
      !M.leute(d).length
        ? "Wer ist im Team? Vornamen genügen."
        : !d.art
          ? "Was für ein Film soll es werden? Tippt auf eine Karte."
          : !voll(d.thema, 10)
            ? "Worum geht es in eurem Film?"
            : !voll(d.botschaft, 15)
              ? "Was soll vom Film hängen bleiben? Schreibt einen ganzen Satz."
              : !voll(d.publikum)
                ? "Für wen ist der Film?"
                : !voll(d.titel, 2)
                  ? "Gebt dem Film einen Titel. Ändern könnt ihr ihn jederzeit."
                  : ohneRolle(d)
                    ? `Worum kümmert sich ${esc(ohneRolle(d).trim())} im ganzen Film: Bild, Ton oder Schnitt?`
                    : "Teilt euch auf: Jede Person nimmt einen anderen Schwerpunkt.",
    html: d => `<fieldset class="fb-arten"><legend>Das wird unser Film</legend>${Object.entries(ARTEN)
      .map(
        ([k, [n, t]]) =>
          `<label><input type="radio" name="fb-art" value="${k}"${d.art == k ? " checked" : ""}><span><b>${n}</b><small>${t}</small></span></label>`,
      )
      .join("")}</fieldset>
      <div class="pm-zwei"><div>${feld("thema", { n: "Darum geht es", p: "Jemand findet sein Fahrrad nicht mehr.", z: 2, m: 260 })}${feld("botschaft", { n: "Das soll hängen bleiben, in einem Satz", p: "Wer sein Rad codieren lässt, bekommt es eher zurück.", z: 2, m: 200 })}</div>
      <div>${feld("titel", { n: "Filmtitel", p: "Radlos", m: 40 })}<div class="fb-drei">${feld("publikum", { n: "Publikum", p: "die 5. und 6. Klassen", m: 60 })}${wahl("laenge", LAENGEN, { n: "Länge" })}${feld("klasse", { n: "Klasse", p: "10a", m: 8 })}</div>
      <div class="fb-team"><b>Team <small>Vorname und Schwerpunkt im ganzen Film</small></b>${d.team
        .map(
          (n, i) =>
            `<div>${feld(`team.${i}`, { b: `Vorname ${i + 1}`, p: ["Mia", "Can", "Ben", ""][i], m: 24 })}${wahl(`rolle.${i}`, Object.entries(ROLLEN), { b: `Schwerpunkt von Person ${i + 1}`, leer: "wählen …" })}</div>`,
        )
        .join("")}</div></div></div>`,
    an(el) {
      el.querySelectorAll("[name^=fb-art]").forEach(
        r => (r.onchange = () => aendere(d => (d.art = r.value), "text")),
      );
    },
  };

  /* ---------- Stunde 9: Drehbuch ---------- */
  const ZEICHEN = { h: "Handlung", t: "Text", g: "Ton" };
  const BEISPIEL = {
    h: ["Mia kommt aus der Schule. Der Radständer ist leer.", "Sie schaut hinter die Hecke."],
    t: ["Nein. Nein, nein, nein. Mein Rad!", "Wo hast du es denn hingestellt?"],
    g: ["Krähen, in der Ferne eine Straßenbahn"],
  };
  const gute = s => s.zeilen.filter(z => voll(z.t, 4));
  S.buch = {
    n: "Drehbuch",
    szene: 0,
    fertig: (d, o) =>
      d.szenen.filter(s => voll(s.ort) && gute(s).length > 2).length >= (o?.szenen || 1) &&
      M.buchdauer(d) >= d.laenge * 0.5,
    fehlt: (d, o) => {
      const s = d.szenen.find(x => !voll(x.ort) || gute(x).length < 3);
      const n = d.szenen.indexOf(s) + 1;
      return !d.szenen.length
        ? "Legt die erste Szene an."
        : s && !voll(s.ort)
          ? `Wo spielt Szene ${n}?`
          : s
            ? `Szene ${n} braucht noch mehr. Was sieht man, was hört man?`
            : d.szenen.length < (o?.szenen || 1)
              ? "Es fehlt noch eine Szene. Tippt oben auf das Plus."
              : `Das sind erst ungefähr ${M.uhr(M.buchdauer(d))} Minuten. Euer Film soll ${M.uhr(d.laenge)} lang werden.`;
    },
    vor: d => mindestens(d.szenen, 1, ZEILE.szene),
    html: d => {
      const i = (S.buch.szene = Math.min(S.buch.szene, d.szenen.length - 1));
      const s = d.szenen[i];
      const leute = [
        ...new Set(d.szenen.flatMap(x => x.zeilen.map(z => z.wer.trim())).concat(M.leute(d))),
      ].filter(Boolean);
      return `<div class="fb-szenen"><div role="group" aria-label="Szenen">${d.szenen.map((x, j) => `<button type="button" class="${j == i ? "da" : "hell"}" data-szene="${j}"${j == i ? ' aria-current="true"' : ""}>Szene ${j + 1}</button>`).join("")}${d.szenen.length < 8 ? '<button type="button" class="hell" data-szene="neu" aria-label="Neue Szene">+</button>' : ""}</div>${balken(M.buchdauer(d), d.laenge, "geschätzt")}</div>
      <div class="fb-kopf"><b>${i + 1}</b>${wahl(
        `szenen.${i}.io`,
        [
          ["innen", "INNEN"],
          ["aussen", "AUSSEN"],
        ],
        { b: "Innen oder außen" },
      )}${feld(`szenen.${i}.ort`, { p: "Radständer vor der Schule", b: "Ort der Szene", m: 60 })}${wahl(
        `szenen.${i}.tag`,
        [
          ["Tag", "TAG"],
          ["Nacht", "NACHT"],
        ],
        { b: "Tageszeit" },
      )}${d.szenen.length > 1 ? weg("szene", `Szene ${i + 1} löschen`) : ""}</div>
      <ol class="fb-zeilen">${s.zeilen
        .map((z, j) => {
          const p = `szenen.${i}.zeilen.${j}`;
          const nr = s.zeilen.slice(0, j).filter(y => y.k == z.k).length;
          return `<li class="k-${z.k}"><span>${ZEICHEN[z.k]}</span><div>${z.k == "t" ? `<input type="text" data-f="${p}.wer" list="fb-leute" maxlength="24" placeholder="${["Mia", "Can"][nr % 2]}" aria-label="Wer spricht?" value="${esc(z.wer)}">` : ""}${feld(`${p}.t`, { p: (i == 0 && BEISPIEL[z.k][nr]) || "", b: `${ZEICHEN[z.k]}, Zeile ${j + 1}`, m: 400, auto: true })}</div><button type="button" class="pm-weg fb-hoch" data-hoch="${j}" aria-label="Zeile nach oben"${j ? "" : " disabled"}>↑</button>${weg(`zeile-${j}`, "Zeile löschen")}</li>`;
        })
        .join(
          "",
        )}</ol><datalist id="fb-leute">${leute.map(n => `<option value="${esc(n)}">`).join("")}</datalist>
      ${s.zeilen.length < 24 ? `<div class="fb-dazu"><button type="button" class="hell" data-zeile="h">Handlung: Das sieht man</button><button type="button" class="hell" data-zeile="t">Text: Das sagt jemand</button><button type="button" class="hell" data-zeile="g">Ton: Das hört man</button></div>` : ""}`;
    },
    an(el, neu) {
      const i = S.buch.szene;
      el.querySelectorAll("[data-szene]").forEach(
        b =>
          (b.onclick = () => {
            if (b.dataset.szene == "neu") {
              S.buch.szene = D().szenen.length;
              aendere(d => d.szenen.push(ZEILE.szene()));
              return neu(`[data-f="szenen.${S.buch.szene}.ort"]`);
            }
            S.buch.szene = +b.dataset.szene;
            neu();
          }),
      );
      el.querySelector('[data-weg="szene"]')?.addEventListener("click", e => {
        e.stopImmediatePropagation();
        const los = () => {
          aendere(d => {
            d.szenen.splice(i, 1);
            d.bilder.forEach(
              b =>
                (b.szene = Math.max(0, b.szene > i ? b.szene - 1 : Math.min(b.szene, d.szenen.length - 1))),
            );
          });
          neu();
        };
        gute(D().szenen[i]).length
          ? M.frage(`Szene ${i + 1} wirklich löschen?`, [
              ["Behalten", () => {}, true],
              ["Löschen", los],
            ])
          : los();
      });
      el.querySelectorAll('[data-weg^="zeile-"]').forEach(b =>
        b.addEventListener("click", e => {
          e.stopImmediatePropagation();
          aendere(d => d.szenen[i].zeilen.splice(+b.dataset.weg.split("-")[1], 1));
          neu();
        }),
      );
      el.querySelectorAll("[data-hoch]").forEach(
        b =>
          (b.onclick = () => {
            const j = +b.dataset.hoch;
            aendere(d => {
              const Z = d.szenen[i].zeilen;
              [Z[j - 1], Z[j]] = [Z[j], Z[j - 1]];
            });
            neu();
          }),
      );
      el.querySelectorAll("[data-zeile]").forEach(
        b =>
          (b.onclick = () => {
            const k = b.dataset.zeile;
            aendere(d => d.szenen[i].zeilen.push(ZEILE.zeile(k)));
            const j = D().szenen[i].zeilen.length - 1;
            neu(`[data-f="szenen.${i}.zeilen.${j}.${k == "t" ? "wer" : "t"}"]`);
          }),
      );
    },
    // Beim Tippen nur die Zeit auffrischen
    tipp(el, d) {
      const b = el.querySelector(".fb-zeit");
      if (b) b.outerHTML = balken(M.buchdauer(d), d.laenge, "geschätzt");
    },
  };

  /* ---------- Stunde 10: Storyboard ---------- */
  const gutesBild = b => !!b.g && (!!b.bild || voll(b.was, 8)) && voll(b.was, 4);
  // Im Team steht bei jedem Bild, wer Regie führt
  const ohneRegie = (d, b) => M.leute(d).length > 1 && !M.regie(b, d);
  // Der erste Buchstabe vom Namen, in der Ecke des kleinen Bilds
  const schildchen = b => {
    const r = M.regie(b);
    return r ? `<em title="Regie: ${esc(r)}">${esc([...r][0].toUpperCase())}</em>` : "";
  };
  S.board = {
    n: "Storyboard",
    nr: 0,
    fertig: (d, o) =>
      d.bilder.filter(gutesBild).length >= (o?.bilder || 6) &&
      !d.bilder.some(b => gutesBild(b) && ohneRegie(d, b)) &&
      new Set(d.bilder.map(b => b.g).filter(Boolean)).size > 2,
    fehlt: (d, o) => {
      const n = d.bilder.filter(gutesBild).length;
      const soll = o?.bilder || 6;
      const b = d.bilder[S.board.nr];
      return b && (b.bild || b.g || b.was) && !gutesBild(b)
        ? !b.g
          ? `Bild ${S.board.nr + 1}: Welche Einstellungsgröße?`
          : `Bild ${S.board.nr + 1}: Was passiert hier?`
        : b && gutesBild(b) && ohneRegie(d, b)
          ? `Bild ${S.board.nr + 1}: Wer führt hier Regie?`
          : n < soll
            ? `${n} von ${soll} Bildern sind fertig.`
            : d.bilder.some(x => gutesBild(x) && ohneRegie(d, x))
              ? "Bei jedem Bild soll stehen, wer Regie führt."
              : "Wechselt öfter die Einstellungsgröße. Mindestens drei verschiedene sollen vorkommen.";
    },
    vor: d => mindestens(d.bilder, 1, ZEILE.bild),
    html: d => {
      const i = (S.board.nr = Math.min(S.board.nr, d.bilder.length - 1));
      return `<div class="fb-board"><div class="fb-stift"></div><div class="fb-felder"><div class="fb-drei">${wahl(`bilder.${i}.g`, Object.entries(GROESSEN), { n: "Einstellungsgröße", leer: "wählen …" })}${wahl(`bilder.${i}.p`, Object.entries(BLICKE), { n: "Perspektive" })}${wahl(`bilder.${i}.b`, Object.entries(WEGE), { n: "Kamera" })}</div>
        <div class="fb-zwei gleich">${feld(`bilder.${i}.was`, { n: "Das passiert", p: "Mia läuft zum Radständer. Er ist leer.", z: 2, m: 160 })}${feld(`bilder.${i}.ton`, { n: "Das hört man", p: "Schritte auf Kies, dann Stille", z: 2, m: 160 })}</div>
        <div class="fb-zwei${M.leute(d).length > 1 ? " regie" : ""}"><label class="pm-l">Szene<select data-f="bilder.${i}.szene">${(d.szenen.length ? d.szenen : [null]).map((s, j) => `<option value="${j}"${d.bilder[i].szene == j ? " selected" : ""}>${j + 1}${s?.ort ? `: ${esc(s.ort)}` : ""}</option>`).join("")}</select></label>${M.leute(d).length > 1 ? wahl(`bilder.${i}.wer`, [[-1, "wer?"], ...d.team.map((n, j) => [j, esc(n.trim())]).filter(([, n]) => n)], { n: "Regie" }) : ""}<label class="pm-l">Dauer<span class="fb-dauer"><button type="button" class="hell" data-dauer="-1" aria-label="kürzer">−</button><b>${d.bilder[i].s} s</b><button type="button" class="hell" data-dauer="1" aria-label="länger">+</button></span></label></div></div></div>
      <div class="fb-streifen"><ol>${d.bilder
        .map(
          (b, j) =>
            `<li><button type="button" data-bild="${j}"${j == i ? ' aria-current="true"' : ""} aria-label="Bild ${j + 1}${b.g ? `, ${GROESSEN[b.g]}` : ""}">${b.bild ? `<img src="${b.bild}" alt="">` : "<i></i>"}<span>${j + 1}${b.g ? ` ${GROESSEN[b.g]}` : ""}</span>${schildchen(b)}</button></li>`,
        )
        .join(
          "",
        )}${d.bilder.length < 40 ? '<li><button type="button" class="neu" data-bild="neu"><i>+</i><span>Bild dazu</span></button></li>' : ""}</ol></div>
      <div class="fb-unten"><button type="button" class="hell" data-schieb="-1"${i ? "" : " disabled"}>← nach vorn</button><button type="button" class="hell" data-schieb="1"${i < d.bilder.length - 1 ? "" : " disabled"}>nach hinten →</button><button type="button" class="hell" data-kopie>Kopie</button><button type="button" class="hell" data-weg="bild"${d.bilder.length > 1 ? "" : " disabled"}>Löschen</button>${balken(M.boarddauer(d), d.laenge, "zusammen")}</div>`;
    },
    an(el, neu) {
      const i = S.board.nr;
      STIFT(el.querySelector(".fb-stift"), {
        bild: D().bilder[i].bild,
        groesse: () => D().bilder[i].g,
        blick: () => D().bilder[i].p,
        fertig(adresse) {
          setz(`bilder.${i}.bild`, adresse);
          const k = el.querySelector(`[data-bild="${i}"]`);
          k.firstElementChild.outerHTML = adresse ? `<img src="${adresse}" alt="">` : "<i></i>";
        },
      });
      const hin = j => {
        S.board.nr = j;
        neu();
        el.querySelector(`[data-bild="${j}"]`)?.scrollIntoView({ block: "nearest", inline: "nearest" });
      };
      el.querySelectorAll("[data-bild]").forEach(
        b =>
          (b.onclick = () => {
            if (b.dataset.bild != "neu") return hin(+b.dataset.bild);
            aendere(d => d.bilder.push({ ...ZEILE.bild(), szene: d.bilder.at(-1)?.szene || 0 }));
            hin(D().bilder.length - 1);
          }),
      );
      el.querySelectorAll("[data-schieb]").forEach(
        b =>
          (b.onclick = () => {
            const j = i + +b.dataset.schieb;
            aendere(d => d.bilder.splice(j, 0, d.bilder.splice(i, 1)[0]));
            hin(j);
          }),
      );
      el.querySelector("[data-kopie]").onclick = () => {
        aendere(d => d.bilder.splice(i + 1, 0, { ...d.bilder[i], takes: 0, gut: 0, ok: false }));
        hin(i + 1);
      };
      el.querySelector('[data-weg="bild"]').addEventListener("click", e => {
        e.stopImmediatePropagation();
        aendere(d => d.bilder.splice(i, 1));
        hin(Math.max(0, i - 1));
      });
      el.querySelectorAll("[data-dauer]").forEach(
        b =>
          (b.onclick = () => {
            aendere(
              d => (d.bilder[i].s = Math.max(1, Math.min(60, d.bilder[i].s + +b.dataset.dauer))),
              "text",
            );
            el.querySelector(".fb-dauer b").textContent = `${D().bilder[i].s} s`;
            S.board.tipp(el, D());
          }),
      );
    },
    tipp(el, d) {
      const b = el.querySelector(".fb-zeit");
      if (b) b.outerHTML = balken(M.boarddauer(d), d.laenge, "zusammen");
      const i = S.board.nr;
      const k = el.querySelector(`[data-bild="${i}"]`);
      if (!k) return;
      k.querySelector("span").textContent = `${i + 1}${d.bilder[i].g ? ` ${GROESSEN[d.bilder[i].g]}` : ""}`;
      k.querySelector("em")?.remove();
      k.insertAdjacentHTML("beforeend", schildchen(d.bilder[i]));
    },
  };

  /* ---------- Stunde 10 bis 12: Drehplan ---------- */
  // Einstellungen nach Drehort geordnet, nicht nach der Reihenfolge im Film
  const nachOrt = d => {
    const G = new Map();
    d.bilder.forEach((b, i) => {
      if (!b.bild && !b.was && !b.g) return;
      const s = d.szenen[b.szene];
      const k = M.ortvon(s, true).trim().toLowerCase() || "ort fehlt";
      if (!G.has(k)) G.set(k, { ort: M.ortvon(s), L: [] });
      G.get(k).L.push([b, i]);
    });
    return [...G.values()];
  };
  const gedreht = d => d.bilder.filter(b => b.ok).length;
  S.plan = {
    n: "Drehplan",
    nachOrt,
    gedreht,
    fertig: (d, o) =>
      o?.kasten
        ? gedreht(d) >= Math.min(d.bilder.length, o.kasten == "alle" ? d.bilder.length : o.kasten)
        : voll(d.tage[0].wann) &&
          voll(d.tage[0].wo) &&
          d.dinge.filter(z => voll(z.t, 2) && voll(z.wer, 2)).length > 1,
    fehlt: (d, o) => {
      const n = o?.kasten == "alle" ? d.bilder.length : o?.kasten;
      return n
        ? `${gedreht(d)} von ${Math.min(n, d.bilder.length)} Einstellungen sind im Kasten.`
        : !voll(d.tage[0].wann) || !voll(d.tage[0].wo)
          ? "Wann und wo dreht ihr zuerst?"
          : "Was muss mit, und wer bringt es? Mindestens zwei Sachen.";
    },
    vor: (d, o) => o?.kasten || mindestens(d.dinge, 3, ZEILE.dinge),
    html: (d, o) => `<div class="fb-plan${o?.kasten ? " dreh" : ""}"><div class="fb-orte">${
      nachOrt(d)
        .map(
          g =>
            `<section><h4>${esc(g.ort)}</h4><ul>${g.L.map(
              ([b, i]) =>
                `<li class="${b.ok ? "ok" : ""}">${b.bild ? `<img src="${b.bild}" alt="">` : "<i></i>"}<div><b>${i + 1}</b> ${GROESSEN[b.g] || ""}${b.p != "normal" ? `, ${BLICKE[b.p]}` : ""}${M.regie(b) ? `, Regie: ${esc(M.regie(b))}` : ""}<small>${esc(b.was)}</small></div><div class="fb-takes"><button type="button" class="hell" data-take="${i}" title="Noch ein Take">${b.takes ? `Take ${b.takes}` : "Take"} +</button><label title="im Kasten"><input type="checkbox" data-kasten="${i}"${b.ok ? " checked" : ""}> im Kasten</label></div></li>`,
            ).join("")}</ul></section>`,
        )
        .join("") ||
      '<p class="pm-hinweis">Hier stehen eure Bilder aus dem Storyboard, nach Drehort geordnet. Noch ist es leer.</p>'
    }</div>
      <div class="fb-neben">${d.tage.map((t, i) => `<div class="fb-tag"><b>${i + 1}. Drehtag</b>${feld(`tage.${i}.wann`, { b: `${i + 1}. Drehtag, wann?`, p: ["Dienstag, 3. Stunde", "Freitag, 5. Stunde"][i], m: 40 })}${feld(`tage.${i}.wo`, { b: `${i + 1}. Drehtag, wo?`, p: ["Pausenhof", "Nebenraum"][i], m: 60 })}</div>`).join("")}
      <h4 class="pm-mitknopf">Das muss mit ${d.dinge.length < 10 ? dazu("dinge", "Zeile dazu") : ""}</h4><ul class="fb-dinge">${d.dinge.map((z, i) => `<li><input type="checkbox" data-h="dinge.${i}.da" aria-label="ist dabei"${z.da ? " checked" : ""}>${feld(`dinge.${i}.t`, { p: ["Fahrradhelm", "Ladekabel", "Zettel mit dem Text"][i] || "", b: `Sache ${i + 1}`, m: 60 })}${feld(`dinge.${i}.wer`, { p: ["Can", "Mia", "Ben"][i] || "", b: "Wer bringt es mit?", m: 24 })}</li>`).join("")}</ul></div></div>`,
    an(el, neu) {
      el.querySelectorAll("[data-take]").forEach(
        b =>
          (b.onclick = () => {
            aendere(d => d.bilder[b.dataset.take].takes++, "text");
            b.textContent = `Take ${D().bilder[b.dataset.take].takes} +`;
          }),
      );
      el.querySelectorAll("[data-kasten]").forEach(
        h =>
          (h.onchange = () => {
            const b = D().bilder[h.dataset.kasten];
            aendere(() => {
              b.ok = h.checked;
              b.takes ||= 1;
              b.gut = b.takes;
            }, "text");
            h.closest("li").classList.toggle("ok", h.checked);
          }),
      );
    },
  };

  /* ---------- Stunde 10 und 13: Rechte und Abspann ---------- */
  const offenePersonen = d => d.personen.filter(p => voll(p.n, 2) && p.wie != "versteckt" && !p.ok);
  const schlechtesMaterial = d =>
    d.material.filter(
      m =>
        voll(m.t, 2) &&
        (!m.liz || (m.liz != "selbst" && !voll(m.von, 2) && !["seite", "app"].includes(m.liz))),
    );
  S.recht = {
    n: "Rechte",
    fertig(d, o) {
      const personen =
        d.ortok && (d.niemand || (d.personen.some(p => voll(p.n, 2)) && !offenePersonen(d).length));
      const material =
        (d.selbst || (d.material.some(m => voll(m.t, 2)) && !schlechtesMaterial(d).length)) &&
        (d.ki == "nein" || (d.ki == "ja" && voll(d.kiwas, 4)));
      return o?.nur == "personen" ? personen : o?.nur == "material" ? material : personen && material;
    },
    fehlt(d, o) {
      if (o?.nur != "material") {
        if (!d.niemand && !d.personen.some(p => voll(p.n, 2)))
          return "Wer ist im Film zu sehen oder zu hören?";
        const P = offenePersonen(d);
        if (!d.niemand && P.length)
          return `${esc(P[0].n)}: Liegt die Einwilligung vor? Sonst wird diese Person nicht gefilmt.`;
        if (!d.ortok) return "Dürft ihr dort filmen? Fragt die Lehrkraft.";
      }
      if (o?.nur != "personen") {
        const m = schlechtesMaterial(d)[0];
        if (!d.selbst && !d.material.some(x => voll(x.t, 2)))
          return "Was im Film ist nicht von euch? Oder setzt das Häkchen.";
        if (m) return m.liz ? `Von wem ist „${esc(m.t)}“?` : `Warum dürft ihr „${esc(m.t)}“ benutzen?`;
        if (!d.ki) return "Habt ihr etwas mit KI erzeugt?";
        if (d.ki == "ja") return "Was genau ist mit KI gemacht?";
      }
      return "";
    },
    vor(d, o) {
      if (o?.nur != "material" && !d.personen.length) {
        for (const n of M.leute(d)) d.personen.push({ ...ZEILE.personen(), n });
        mindestens(d.personen, 2, ZEILE.personen);
      }
      if (o?.nur != "personen") mindestens(d.material, 2, ZEILE.material);
    },
    html(d, o) {
      const personen = `<section><h4 class="pm-mitknopf">Wer ist zu sehen oder zu hören? ${d.personen.length < 12 ? dazu("personen", "Person dazu") : ""}</h4><ul class="fb-personen">${d.personen
        .map(
          (p, i) =>
            `<li>${feld(`personen.${i}.n`, { b: `Person ${i + 1}`, p: ["Mia", "Herr Gruber, Hausmeister"][i] || "", m: 40 })}${wahl(`personen.${i}.wie`, Object.entries(WIE), { b: "So kommt die Person vor" })}<label><input type="checkbox" data-h="personen.${i}.ok"${p.ok ? " checked" : ""}> Einwilligung da</label>${weg(`personen-${i}`, "Person löschen")}</li>`,
        )
        .join(
          "",
        )}</ul>${haken("niemand", "In unserem Film ist kein Mensch zu erkennen oder zu hören.")}${haken("ortok", "Am Drehort dürfen wir filmen. Die Lehrkraft weiß Bescheid, und im Hintergrund ist niemand zu erkennen.")}</section>`;
      const material = `<section><h4 class="pm-mitknopf">Was ist von jemand anderem? ${d.material.length < 12 ? dazu("material", "Zeile dazu") : ""}</h4><ul class="fb-material">${d.material
        .map(
          (m, i) =>
            `<li>${wahl(
              `material.${i}.art`,
              MATERIAL.map(x => [x, x]),
              { b: "Art" },
            )}${feld(`material.${i}.t`, { p: ["Nebel über dem See", "Fahrradklingel"][i] || "", b: "Titel", m: 80 })}${feld(`material.${i}.von`, { p: ["Blenda Weich", "Name oder Benutzername"][i] || "", b: "Von wem?", m: 60 })}${wahl(
              `material.${i}.liz`,
              Object.entries(LIZENZEN).map(([k, [n]]) => [k, n]),
              { b: "Warum dürfen wir das?", leer: "Erlaubt, weil …" },
            )}${weg(`material-${i}`, "Zeile löschen")}</li>`,
        )
        .join("")}</ul>${haken("selbst", "Alles im Film ist von uns selbst.")}
        <div class="fb-ki"><span>Etwas mit KI erzeugt?</span>${["nein", "ja"].map(k => `<label><input type="radio" name="fb-ki" value="${k}"${d.ki == k ? " checked" : ""}> ${k}</label>`).join("")}${d.ki == "ja" ? feld("kiwas", { p: "das Hintergrundbild in Szene 2", b: "Was ist mit KI gemacht?", m: 120 }) : ""}</div></section>`;
      const abspann = `<section class="fb-abspann"><h4 class="pm-mitknopf">Abspann <button type="button" class="hell" data-kopiere>Kopieren</button></h4><div>${M.abspann(
        d,
      )
        .map(z => `<p>${esc(z)}</p>`)
        .join("")}</div></section>`;
      return o?.nur == "personen"
        ? personen
        : `${o?.nur ? "" : personen}<div class="fb-recht">${material}${abspann}</div>`;
    },
    an(el, neu) {
      el.querySelectorAll("[name^=fb-ki]").forEach(
        r =>
          (r.onchange = () => {
            aendere(d => (d.ki = r.value));
            neu(r.value == "ja" ? '[data-f="kiwas"]' : `[name^=fb-ki][value=${r.value}]`);
          }),
      );
      const k = el.querySelector("[data-kopiere]");
      if (k)
        k.onclick = async () => {
          try {
            await navigator.clipboard.writeText(M.abspann().join("\n"));
            k.textContent = "Kopiert";
          } catch (e) {
            getSelection().selectAllChildren(el.querySelector(".fb-abspann div"));
            k.textContent = "Ist markiert";
          }
        };
    },
    tipp(el, d) {
      const a = el.querySelector(".fb-abspann div");
      if (a)
        a.innerHTML = M.abspann(d)
          .map(z => `<p>${esc(z)}</p>`)
          .join("");
    },
  };

  /* ---------- Stunde 14: Testpublikum ---------- */
  S.test = {
    n: "Testpublikum",
    fertig: d => d.test.filter(z => voll(z.gut, 4) && voll(z.wunsch, 4)).length > 1 && voll(d.aendern, 8),
    fehlt: d =>
      d.test.filter(z => voll(z.gut, 4) && voll(z.wunsch, 4)).length < 2
        ? "Zeigt den Film zwei Leuten, die ihn noch nicht kennen. Schreibt auf, was sie sagen."
        : "Was ändert ihr jetzt noch?",
    vor: d => mindestens(d.test, 2, ZEILE.test),
    html: d =>
      `<ul class="fb-test">${d.test
        .map(
          (z, i) =>
            `<li>${feld(`test.${i}.wer`, { n: `Zuschauer ${i + 1}`, p: ["Lea, Team Seestern", "Jonas"][i] || "", m: 40 })}${feld(`test.${i}.gut`, { n: "Das war gut", p: ["der Schnitt auf das leere Schloss", ""][i] || "", z: 2, m: 200 })}${feld(`test.${i}.wunsch`, { n: "Das war unklar oder zu leise", p: ["Am Brunnen versteht man dich kaum.", ""][i] || "", z: 2, m: 200 })}</li>`,
        )
        .join(
          "",
        )}</ul>${feld("aendern", { n: "Das ändern wir noch", p: "Musik am Brunnen leiser, Szene 2 vier Sekunden kürzer", z: 2, m: 300 })}`,
  };

  /* ---------- Stunde 14: Rückblick ---------- */
  S.ende = {
    n: "Rückblick",
    fertig: d =>
      M.leute(d).every((n, i) => voll(d.wer[d.team.findIndex(t => t.trim() == n)], 6)) &&
      voll(d.stolz, 8) &&
      voll(d.schwer, 8),
    fehlt: d => {
      const n = d.team.findIndex((t, i) => t.trim() && !voll(d.wer[i], 6));
      return n >= 0
        ? `Was hat ${esc(d.team[n])} gemacht?`
        : !voll(d.stolz, 8)
          ? "Worauf seid ihr stolz?"
          : "Was war schwer?";
    },
    html: d => `<div class="pm-zwei"><div><h4>Wer hat was gemacht?</h4>${d.team.map((n, i) => (n.trim() ? feld(`wer.${i}`, { n: `<span>${esc(n)}${M.rolle(i) ? ` <small>Schwerpunkt ${M.rolle(i)}</small>` : ""}</span>`, p: ["Kamera in Szene 1 und 2, Schnitt", "Drehbuch, Ton, hat Gerd gespielt"][i] || "", z: 2, m: 200 }) : "")).join("")}</div>
      <div>${feld("stolz", { n: "Darauf sind wir stolz", z: 2, m: 300 })}${feld("schwer", { n: "Das war schwer. So haben wir es gelöst", z: 2, m: 300 })}${feld("naechstes", { n: "Beim nächsten Film machen wir anders", z: 2, m: 300 })}</div></div>`,
  };

  const REIHE = ["idee", "buch", "board", "plan", "recht", "test", "ende"];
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
      const B = d.bilder.filter(b => b.bild).slice(0, 5);
      return `<div class="fb-titel"><div><h3>${esc(M.titel(d))}</h3><p>${[d.art && ARTEN[d.art][0], M.leute(d).join(", "), d.klasse && `Klasse ${d.klasse}`].filter(Boolean).map(esc).join(", ")}</p></div>${B.length ? `<div class="fb-mini">${B.map(b => `<img src="${b.bild}" alt="">`).join("")}</div>` : ""}</div><div class="pm-balken" role="img" aria-label="${n} von ${REIHE.length} Blättern fertig"><i style="width:${(100 * n) / REIHE.length}%"></i></div><ul class="fb-lage">${REIHE.map(k => `<li class="${L[k][0] ? "ja" : ""}"><button type="button" data-hin="${k}"><b>${S[k].n}</b><span>${L[k][0] ? "fertig" : L[k][1]}</span></button></li>`).join("")}</ul>${d.film ? `<p class="fb-film">Zuletzt geprüft: <b>${esc(d.film.name)}</b>, ${M.uhr(d.film.dauer)} Minuten, ${d.film.b} × ${d.film.h} Pixel, ${FILM.megabyte(d.film.groesse)}</p>` : ""}`;
    },
    an(el, neu, o) {
      el.querySelectorAll("[data-hin]").forEach(
        b => (b.onclick = () => (o.hin ? o.hin(b.dataset.hin) : auf(b.dataset.hin))),
      );
    },
  };

  let nummer = 0;

  /* ---------- Ein Blatt anzeigen ----------
     o.gut: wird aufgerufen, sobald das Blatt fertig ist. o.fenster: Das Blatt steht im großen Fenster. */
  function zeig(el, k, o = {}) {
    const s = S[k];
    el.classList.add("pm", "fb", "fb-x-" + k);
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
    function male(ziel) {
      alt = false;
      if (!D().da && !o.anfang) return waehle(blatt, male);
      if (!D().da) M.neu();
      s.vor?.(D(), o);
      blatt.innerHTML = s.html(D(), o);
      // Dasselbe Blatt kann im großen Fenster noch einmal offen sein: Jedes braucht eigene Auswahlpunkte
      blatt.querySelectorAll("[type=radio]").forEach(r => (r.name += nr));
      blatt.querySelectorAll("[data-f]").forEach(
        f =>
          (f.oninput = () => {
            setz(f.dataset.f, f.value);
            if (f.parentNode.matches(".pm-auto")) f.parentNode.dataset.w = f.value;
            s.tipp?.(blatt, D());
            pruef();
          }),
      );
      blatt.querySelectorAll("[data-h]").forEach(
        f =>
          (f.onchange = () => {
            setz(f.dataset.h, f.checked);
            s.tipp?.(blatt, D());
            pruef();
          }),
      );
      s.an?.(blatt, z => male(z), o);
      blatt.querySelectorAll("[data-weg*='-']").forEach(b =>
        b.addEventListener("click", () => {
          const [art, i] = b.dataset.weg.split("-");
          if (!D()[art]) return;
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
      pruef();
      if (ziel) blatt.querySelector(ziel)?.focus();
      dispatchEvent(new Event("resize"));
    }
    el.addEventListener("stift-fehler", () => {
      satz.className = "pm-satz nein";
      satz.textContent = "Dieses Bild lässt sich nicht öffnen. Nimm ein Foto als JPG oder PNG.";
    });
    // Andere Blätter haben etwas geändert: neu zeichnen, sobald man dieses wieder sieht
    const sichtbar = () => el.isConnected && !!el.offsetParent;
    const ab = M.lausche(art => {
      if (!el.isConnected) return ab();
      if (art == "text") {
        if (!blatt.contains(document.activeElement) && !el.matches(":hover")) alt = true;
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
    el.innerHTML = `<div class="pm-wahl"><button type="button" class="hell" data-w="auf"><img src="bilder/paula/mappe-auf.svg" alt=""><b>Filmmappe öffnen</b><small>die Datei „Filmmappe …“ von euch</small></button><button type="button" class="hell" data-w="neu"><img src="bilder/paula/mappe-neu.svg" alt=""><b>Neue Filmmappe</b><small>Ihr habt noch keine? Dann fangt hier an.</small></button></div><p class="pm-satz" role="status"></p>`;
    const m = el.querySelector(".pm-satz");
    el.querySelector("[data-w=auf]").onclick = () =>
      M.oeffnen((t, gut) => {
        if (gut) return fertig();
        m.className = "pm-satz nein";
        m.innerHTML = t;
      });
    el.querySelector("[data-w=neu]").onclick = () => (M.neu(), fertig());
  }

  /* ---------- Leiste: Name, Speichern, ganze Mappe ---------- */
  function leiste(el, k) {
    el.innerHTML = `<b></b><span class="pm-status" role="status"></span><button type="button" class="hell" data-l="speichern">Speichern</button>${k == "blick" ? "" : '<button type="button" class="hell" data-l="auf">Ganze Mappe</button>'}`;
    const uhrzeit = () => M.letzte?.toLocaleTimeString("de-DE", { hour: "2-digit", minute: "2-digit" }) || "";
    const male = art => {
      el.hidden = !D().da;
      el.querySelector("b").textContent = D().titel ? `„${D().titel}“` : "Eure Filmmappe";
      const s = el.querySelector(".pm-status");
      const offen = M.ungesichert();
      s.className = "pm-status" + (offen ? " offen" : "");
      s.textContent =
        art == "voll"
          ? "Der Browser hat keinen Platz mehr. Speichert als Datei!"
          : M.merkt()
            ? "wird auf diesem Gerät gemerkt"
            : offen
              ? "noch nicht gespeichert"
              : M.letzte
                ? `gespeichert um ${uhrzeit()}`
                : "";
    };
    el.querySelector("[data-l=speichern]").onclick = M.speichern;
    el.querySelector("[data-l=auf]")?.addEventListener("click", () => auf(k));
    const ab = M.lausche(art => (el.isConnected ? male(art) : ab()));
    male();
  }

  /* ---------- Die ganze Mappe im großen Fenster ---------- */
  function auf(k = "blick") {
    document.querySelector(".pm-dialog")?.close();
    const d = document.createElement("dialog");
    d.className = "pm-dialog fb-dialog inhalt";
    d.setAttribute("aria-label", "Filmmappe");
    d.innerHTML = `<header><div class="pm-leiste"></div><button type="button" class="hell" data-d="oeffnen">Öffnen</button><button type="button" class="hell" data-d="drucken">Drucken</button><label class="pm-merk"><input type="checkbox"${M.merkt() ? " checked" : ""}> Auf diesem Gerät merken</label><button type="button" class="zu" aria-label="Schließen">×</button></header><nav class="pm-reiter" aria-label="Blätter"></nav><div class="pm-innen"></div>`;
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
    const ab = M.lausche(art => art != "gemerkt" && reiter());
    d.addEventListener("close", () => {
      ab();
      d.remove();
      M.melde(""); // Was hier getippt wurde, soll auch auf der Seite dahinter stehen
    });
    q(".zu").onclick = () => d.close();
    q("[data-d=oeffnen]").onclick = () =>
      M.oeffnen((t, gut) => {
        hin("blick");
        const m = q(".pm-innen .pm-satz");
        m.className = "pm-satz " + (gut ? "ja" : "nein");
        m.innerHTML = t;
      });
    q("[data-d=drucken]").onclick = () => FILMDRUCK.drucken(D());
    q(".pm-merk input").onchange = e => {
      if (!M.merken(e.target.checked) && e.target.checked) {
        e.target.checked = false;
        e.target.parentElement.lastChild.textContent = " Dieser Browser erlaubt das nicht.";
      }
      M.aendere(() => {}, "gemerkt");
    };
    d.showModal();
    hin(k);
    return d;
  }

  Object.assign(M, { zeig, auf });
  return { ...S, REIHE, lage };
})();
