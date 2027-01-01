/* Netzlabor, Teil 7: Zeichenfläche, Auftrag und Ablauf.
   NETZLABOR(element, aufgabe, { gut, ort, folie }) baut alles auf. Die Angaben in aufgabe erklärt aufgabe.js. */
let NETZNR = 0;
const NETZLABOR = (el, s, { gut = () => {}, ort = "", folie = null } = {}) => {
  // Jedes Labor braucht einen eigenen Farbverlauf: Steckt er in einer versteckten Folie, bleibt das Wasser der anderen grau
  const see = "nl-see" + ++NETZNR;
  const esc = NETZ.esc,
    A = NETZ.ARTEN;
  const B = 1000,
    H = 600;
  const bau = new Set(s.frei ? ["kabel", "glas", "weg", "strom", "tausch", ...Object.keys(A)] : s.bau || []);
  const ruhig = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const zeichen = {
    zeigen: '<path d="M10 4v12l3.5-3 2.5 6 3-1.3-2.5-5.7H21z" fill="#fff"/>',
    kabel:
      '<path d="M4 20c6 0 2-10 9-10" fill="none"/><path d="m13 7 5-4 3 4-5 6z" fill="#8fa3ad"/><path d="m18 4 3-2M20 7l3-2"/>',
    glas: '<path d="M4 20c6 0 2-10 9-10" fill="none" stroke="#e08a00"/><path d="m13 7 5-4 3 4-5 6z" fill="#ffd21f"/><path d="m18 4 3-2M20 7l3-2"/>',
    weg: '<path d="m5 5 14 14M19 5 5 19" stroke="#a5140d" stroke-width="4"/>',
    zurueck: '<path d="M9 5 4 10l5 5M5 10h9a5 5 0 0 1 0 10h-3" fill="none"/>',
    vorn: '<path d="M5 12a7 7 0 1 0 2.500-5.400M5 3v5h5" fill="none"/>',
    pause: '<path d="M8 5v14M16 5v14" stroke-width="4"/>',
    weiter: '<path d="M8 5v14l11-7z" fill="#3aa01e"/>',
  };
  const svg = n => `<svg viewBox="0 0 24 24" aria-hidden="true">${zeichen[n]}</svg>`;
  const ZIELE = s.ziele || [];
  // Lange Webadressen dürfen nach einem Punkt umbrechen, aber nicht mitten im Namen. Die zwei längsten Wörter bekommen eine
  // feste Trennstelle, weil nicht jeder Browser deutsche Silben kennt
  const sanft = t =>
    t
      .replace(/[\w-]+(?:\.[\w-]+){2,}/g, m => (/[a-z]/.test(m) ? m.replace(/\./g, ".<wbr>") : m))
      .replace(/\b(Standard|Transport)(gateway|protokoll)/g, '<span class="nl-wort">$1&shy;$2</span>');

  const werkzeug = (n, t) =>
    `<button type="button" data-w="${n}" aria-pressed="${n == "zeigen"}" title="${t}">${svg(n)}<span>${t}</span></button>`;
  const neue = Object.keys(A).filter(a => bau.has(a));
  const mitWerkzeug = ["kabel", "glas", "weg"].some(w => bau.has(w));
  el.classList.toggle("nl-ohne", !ZIELE.length && !s.text);
  el.innerHTML = `
    <aside class="nl-auftrag">
      ${s.text ? `<div class="nl-text">${s.text}</div>` : ""}
      <ol class="nl-ziele">${ZIELE.map(
        (z, i) =>
          `<li data-z="${i}"><i aria-hidden="true"></i><div><span>${sanft(z.t)}</span>${z.frage ? `<div class="nl-frage">${z.frage.map((f, j) => `<button type="button" data-f="${i}.${j}">${f.replace(/^\*/, "")}</button>`).join("")}</div>` : ""}${z.tipp ? ` <button type="button" class="nl-tipp" data-t="${i}" aria-expanded="false">Tipp</button><p hidden>${z.tipp}</p>` : ""}</div></li>`,
      ).join("")}</ol>
      <p class="nl-fertig" role="status" hidden></p>
    </aside>
    <section class="nl-mitte">
      <div class="nl-leiste" role="toolbar" aria-label="Werkzeuge">
        ${mitWerkzeug ? `<div class="nl-werkzeuge">${werkzeug("zeigen", "Anfassen")}${bau.has("kabel") ? werkzeug("kabel", bau.has("glas") ? "Kupferkabel" : "Kabel") : ""}${bau.has("glas") ? werkzeug("glas", "Glasfaser") : ""}${bau.has("weg") ? werkzeug("weg", "Entfernen") : ""}</div>` : ""}
        ${neue.length ? `<div class="nl-neue" aria-label="Neue Geräte">${neue.map(a => `<button type="button" data-neu="${a}" title="${A[a].name} dazustellen">${NETZ.symbol(a)}<span>${A[a].name}</span></button>`).join("")}</div>` : ""}
        <div class="nl-ablauf"><button type="button" data-a="zurueck" title="Rückgängig" aria-label="Rückgängig" disabled>${svg("zurueck")}</button>${s.pruefung ? "" : `<button type="button" data-a="vorn" title="Von vorn" aria-label="Von vorn">${svg("vorn")}</button>`}<button type="button" data-a="pause" title="Anhalten" aria-label="Anhalten" aria-pressed="false">${svg("pause")}</button><label title="So schnell fahren die Pakete">Tempo <select data-tempo aria-label="Tempo"><option value="0.45">langsam</option><option value="1">normal</option><option value="2.6">schnell</option><option value="12">sehr schnell</option></select></label></div>
      </div>
      <div class="nl-flaeche"><svg viewBox="0 0 ${B} ${H}" role="group" aria-label="Zeichenfläche mit den Geräten"><defs><linearGradient id="${see}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#e9f9fe"/><stop offset="1" stop-color="#c3e8f4"/></linearGradient></defs><g class="nl-grund"></g><g class="nl-kabel"></g><g class="nl-gummi"></g><g class="nl-geraete"></g><g class="nl-marken"></g><g class="nl-pakete"></g><g class="nl-zeichen"></g></svg><div class="nl-blase" role="status" hidden></div></div>
    </section>
    <section class="nl-fenster" aria-label="Gerät" hidden><header></header><nav class="nl-reiter"></nav><div class="nl-inhalt"></div></section>
    <div class="nl-lupe" role="dialog" aria-label="Paketlupe" hidden></div>`;
  const q = x => el.querySelector(x);
  const flaeche = q(".nl-flaeche"),
    bild = q(".nl-flaeche > svg"),
    blase = q(".nl-blase");
  const E = Object.fromEntries(
    ["grund", "kabel", "gummi", "geraete", "marken", "pakete", "zeichen"].map(n => [n, q(".nl-" + n)]),
  );

  const L = {
    s,
    n: null,
    wahl: "",
    reiter: "",
    modus: "zeigen",
    erst: null,
    rueck: [],
    antworten: {},
    pause: false,
    gezeigt: false,
    fensterEl: () => q(".nl-inhalt"),
  };

  /* ---------- Netz laden, ändern, zurücknehmen ---------- */
  const horch = was => {
    if (was == "getan" || was == "post" || was == "adresse" || was == "neu") pruefeBald();
    if (was == "adresse" || was == "neu" || was == "gelernt") maleBald();
    frischBald();
  };
  const setze = (j, getan = []) => {
    L.n = new NETZ.Netz(j);
    L.n.getan = getan;
    L.n.horcher.add(horch);
    L.n.geplant = () => L.lauf();
    fahrten.forEach(e => e.remove());
    fahrten.clear();
    if (L.wahl && !L.n.g(L.wahl)) schliesse();
  };
  const fahrten = new Map();
  const merke = () => {
    if (ort)
      NETZSTAND.netz[ort] = {
        j: L.n.json(),
        antworten: L.antworten,
        getan: L.n.getan.slice(-60),
        gezeigt: L.gezeigt,
      };
    s.merke?.(L.n);
  };
  // Alles, was sich zurücknehmen lässt, läuft hier durch
  L.tu = f => {
    const alt = JSON.stringify(L.n.json());
    f();
    L.n.neu();
    if (JSON.stringify(L.n.json()) != alt) {
      L.rueck.push(alt);
      if (L.rueck.length > 60) L.rueck.shift();
      q('[data-a="zurueck"]').disabled = false;
    }
    merke();
  };
  L.getan = x => {
    L.n.getan.push(x);
    L.n.sage("getan", x);
    merke();
  };
  L.pruefeBald = () => pruefeBald();

  /* ---------- Zeichnen ---------- */
  // Kabel hängen leicht durch. Pakete fahren auf derselben Kurve
  const kurve = k => {
    const a = L.n.g(k.von),
      b = L.n.g(k.zu);
    const weit = Math.hypot(b.x - a.x, b.y - a.y);
    const durch = k.art == "funk" ? 0 : Math.min(26, weit * 0.07);
    return { a, b, weit, mx: (a.x + b.x) / 2, my: (a.y + b.y) / 2 + durch * 2 };
  };
  const punkt = (c, t) => [
    (1 - t) ** 2 * c.a.x + 2 * t * (1 - t) * c.mx + t * t * c.b.x,
    (1 - t) ** 2 * c.a.y + 2 * t * (1 - t) * c.my + t * t * c.b.y,
  ];
  const lampe = (c, t, farbe) => {
    const [x, y] = punkt(c, t);
    return `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="7" fill="${farbe}" stroke="#11181b" stroke-width="3"/>`;
  };
  const maleKabel = () => {
    const n = L.n;
    const funk = n.funk.map(k => {
      const c = kurve(k);
      return `<path class="nl-funk" d="M${c.a.x} ${c.a.y}L${c.b.x} ${c.b.y}"/>`;
    });
    const w = L.n.g(L.wahl);
    const ring = (
      w?.art == "ap" ? [w] : zieh?.g && A[zieh.g.art].funk ? n.geraete.filter(g => g.art == "ap") : []
    )
      .filter(g => g.an)
      .map(g => `<circle cx="${g.x}" cy="${g.y}" r="${n.reichweite}" class="nl-ring"/>`);
    E.kabel.innerHTML =
      ring.join("") +
      funk.join("") +
      n.kabel
        .map((k, i) => {
          const c = kurve(k);
          const d = `M${c.a.x} ${c.a.y}Q${c.mx} ${c.my} ${c.b.x} ${c.b.y}`;
          const fehler = n.kabelFehler(k);
          const farbe = fehler ? "#8a979e" : n.gesperrt.has(k) ? "#ff9f1a" : "#3ddc4b";
          const t = Math.min(0.42, 62 / Math.max(1, c.weit));
          const lang = n.massstab && k.art == "kupfer" && n.meter(k) > 100;
          const [x, y] = punkt(c, 0.5);
          const schild = n.massstab
            ? `<g transform="translate(${x} ${y})"><g class="nl-sch"><rect x="-44" y="-15" width="88" height="28" rx="8" fill="${lang ? "#ffd9d4" : "#fff"}" stroke="#11181b" stroke-width="2.500"/><text y="6" class="nl-meter">${n.meter(k) >= 1000 ? (n.meter(k) / 1000).toLocaleString("de-DE", { maximumFractionDigits: 1 }) + " km" : n.meter(k) + " m"}</text></g></g>`
            : "";
          return `<g class="nl-k${k == L.kabelWahl ? " wahl" : ""}" data-k="${i}"><path d="${d}" class="nl-hof"/><path d="${d}" class="nl-rand"/><path d="${d}" class="nl-ader ${k.art}"/>${lampe(c, t, farbe)}${lampe(c, 1 - t, farbe)}${schild}</g>`;
        })
        .join("");
    // Jeder Anschluss eines Routers zeigt seine Adresse dort, wo das Kabel abgeht
    const marke = (g, p, z) => {
      const ip = A[g.art].router && !s.ohneAdressen && g.karten[p].ip;
      if (!ip) return "";
      const weit = Math.hypot(z.x - g.x, z.y - g.y) || 1;
      const ux = (z.x - g.x) / weit,
        uy = (z.y - g.y) / weit;
      const d = 62 + 42 * Math.abs(ux) + (uy > 0 ? 32 * uy : 0);
      const b = ip.length * 10.4 + 12;
      return `<g transform="translate(${g.x + ux * d} ${g.y + uy * d - (Math.abs(ux) > 0.6 ? 42 : 0)})"><g class="nl-sch"><rect x="${-b / 2}" y="-12" width="${b}" height="23" rx="6"/><text y="5" class="nl-ip">${esc(ip)}</text></g></g>`;
    };
    E.marken.innerHTML = n.kabel
      .map(k => marke(n.g(k.von), k.vp, n.g(k.zu)) + marke(n.g(k.zu), k.zp, n.g(k.von)))
      .join("");
  };
  const unterschrift = new Map();
  const maleGeraete = () => {
    const n = L.n;
    const doppelt = new Set(n.doppelte().flatMap(d => [d[0].id, d[1].id]));
    const da = new Set();
    for (const g of n.geraete) {
      da.add(g.id);
      const ports = Array.from({ length: n.ports(g) }, (_, i) => n.an.has(g.id + ":" + i));
      const ip = s.ohneAdressen || A[g.art].router || A[g.art].verteiler ? "" : n.konfig(g).ip;
      const sig = JSON.stringify([
        g.art,
        g.an,
        ports,
        g.wer,
        g.name,
        ip,
        L.wahl == g.id,
        L.erst == g,
        doppelt.has(g.id),
        g.art == "ap" && g.wlan.name,
      ]);
      let e = E.geraete.querySelector(`[data-id="${g.id}"]`);
      if (!e) {
        e = document.createElementNS("http://www.w3.org/2000/svg", "g");
        e.dataset.id = g.id;
        e.setAttribute("tabindex", "0");
        e.setAttribute("role", "button");
        E.geraete.append(e);
        unterschrift.delete(g.id);
      }
      e.setAttribute("transform", `translate(${g.x} ${g.y})`);
      if (unterschrift.get(g.id) == sig) continue;
      unterschrift.set(g.id, sig);
      e.setAttribute(
        "class",
        `nl-g${L.wahl == g.id ? " wahl" : ""}${L.erst == g ? " erst" : ""}${g.an ? "" : " aus"}`,
      );
      e.setAttribute(
        "aria-label",
        `${A[g.art].name} ${g.name}${ip ? ", " + ip : ""}${g.an ? "" : ", ausgeschaltet"}`,
      );
      const breit = Math.max(ip.length * 10.4, g.name.length * 11.5) + 18;
      e.innerHTML = `<rect x="-58" y="-62" width="116" height="${ip ? 138 : 118}" rx="18" class="nl-hof"/>${NETZ.bild(g.art, { an: g.an, ports, wer: g.wer })}<g transform="translate(0 ${g.art == "router" || g.art == "ap" ? 50 : 48})"><g class="nl-sch"><rect x="${-breit / 2}" y="-13" width="${breit}" height="${ip ? 46 : 26}" rx="9" class="nl-schild"/><text y="6" class="nl-name">${esc(g.name)}</text>${ip ? `<text y="26" class="nl-ip">${esc(ip)}</text>` : ""}</g></g>${doppelt.has(g.id) ? '<g transform="translate(0 -62)"><g class="nl-sch"><rect x="-66" y="-14" width="132" height="26" rx="8" fill="#a5140d" stroke="#11181b" stroke-width="2.500"/><text y="5" class="nl-warn">Adresse doppelt!</text></g></g>' : ""}`;
    }
    E.geraete
      .querySelectorAll("[data-id]")
      .forEach(e => da.has(e.dataset.id) || (e.remove(), unterschrift.delete(e.dataset.id)));
  };
  const maleGrund = () => {
    E.grund.innerHTML = `<rect x="-1500" width="4000" height="${H}" fill="url(#${see})"/><rect x="-1500" y="${H - 1}" width="4000" height="1500" fill="#f6e3b4"/><rect x="-1500" y="-1500" width="4000" height="1501" fill="#e9f9fe"/><path d="M-1500 ${H - 30}H-200q100 0 200-6 120-24 260-6t280-4 250 2 210-8 200 6H2500V${H}H-1500z" fill="#f6e3b4"/><path d="M-1500 ${H - 30}H-200q100 0 200-6 120-24 260-6t280-4 250 2 210-8 200 6H2500" fill="none" stroke="#e0c98c" stroke-width="3"/><g fill="#fff" opacity=".75">${[
      [60, 90, 7],
      [86, 60, 4],
      [930, 140, 8],
      [906, 108, 5],
      [520, 40, 5],
      [300, 470, 6],
      [720, 480, 5],
    ]
      .map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r}"/>`)
      .join("")}</g>${(s.zonen || [])
      .map(
        ([t, x, y, b, h, f]) =>
          `<rect x="${x}" y="${y}" width="${b}" height="${h}" rx="22" fill="${f || "#fff6cf"}" fill-opacity=".8" stroke="#11181b" stroke-width="2.500" stroke-dasharray="9 7"/><text x="${x + 18}" y="${y + 28}" class="nl-zone">${esc(t)}</text>`,
      )
      .join("")}`;
  };
  L.male = () => {
    maleKabel();
    maleGeraete();
  };
  const bald = f => {
    let u = 0;
    return () => {
      if (u) return;
      u = setTimeout(() => ((u = 0), f()), 30);
    };
  };
  const maleBald = bald(() => L.male());
  const frischBald = bald(() => {
    const g = L.n.g(L.wahl),
      R = NETZ.REITER[L.reiter];
    if (!g || !R) return;
    const w = L.fensterEl();
    if (R.frisch) return R.frisch(w, g, L);
    if (w.contains(document.activeElement) && document.activeElement.matches("input, select, textarea"))
      return;
    L.fenster();
  });

  /* ---------- Pakete fahren lassen ---------- */
  let laeuft = false,
    letzte = 0,
    still = 0;
  const TEMPO = 800;
  const sichtbar = () => el.isConnected && !folie?.hidden;
  const malePakete = () => {
    const n = L.n;
    const da = new Set(n.unterwegs);
    for (const [f, e] of fahrten)
      if (!da.has(f)) {
        e.remove();
        fahrten.delete(f);
      }
    for (const f of n.unterwegs) {
      const t = (n.zeit - f.start) / (f.ende - f.start);
      let e = fahrten.get(f);
      if (t < 0) continue;
      if (!e) {
        const l = NETZ.lies(f.rahmen);
        e = document.createElementNS("http://www.w3.org/2000/svg", "g");
        e.setAttribute("class", "nl-p");
        const b = Math.max(48, l.wort.length * 9.6 + 16);
        e.innerHTML = `<rect x="-24" y="-15" width="48" height="31" rx="4" fill="${l.farbe}"/><path d="m-23-13 23 17 23-17" fill="none"/><g transform="translate(0 -30)"><g class="nl-sch"><rect x="${-b / 2}" y="-12" width="${b}" height="22" rx="7" fill="#fff"/><text y="5">${esc(l.wort)}</text></g></g>`;
        e.onpointerdown = ev => {
          ev.stopPropagation();
          ev.preventDefault();
          L.lupe(f.rahmen);
        };
        E.pakete.append(e);
        fahrten.set(f, e);
      }
      const c = kurve(f.k);
      const [x, y] = punkt(c, f.k.von == f.von ? t : 1 - t);
      e.setAttribute("transform", `translate(${x.toFixed(1)} ${y.toFixed(1)})`);
    }
    // „Nicht für mich“ und „Das bin ich“
    const jetzt = performance.now();
    n.zeichen.forEach(z => (z.uhr ||= jetzt + 900));
    n.zeichen = n.zeichen.filter(z => z.uhr > jetzt && n.g(z.g)).slice(-30);
    E.zeichen.innerHTML = n.zeichen
      .map(z => {
        const g = n.g(z.g);
        return `<g transform="translate(${g.x + 40} ${g.y - 46})"><circle r="15" fill="${z.was == "ja" ? "#3ddc4b" : "#fff"}"/><path d="${z.was == "ja" ? "m-6 0 5 5 8-10" : "m-5-5 10 10m0-10-10 10"}" ${z.was == "ja" ? "" : 'stroke="#a5140d"'}/></g>`;
      })
      .join("");
  };
  const schlag = t => {
    if (!sichtbar()) return void (laeuft = false);
    const dt = Math.min(50, t - letzte);
    letzte = t;
    const n = L.n;
    if (!L.pause && n.schlange.length) {
      const tempo = (ruhig ? 12 : NETZSTAND.tempo) * TEMPO;
      const bis = n.zeit + (dt / 1000) * tempo;
      const naechster = n.schlange[0].t;
      if (n.unterwegs.length || naechster <= bis + 130) {
        still = 0;
        n.laufe(Math.max(bis, n.unterwegs.length ? 0 : Math.min(naechster, bis + 130)));
      } else if ((still += dt) > 420) {
        // Alle warten nur noch. Diese Zeit wird übersprungen
        still = 0;
        n.laufe(naechster);
      }
    }
    malePakete();
    if (n.schlange.length || n.zeichen.length) return requestAnimationFrame(schlag);
    laeuft = false;
    merke();
  };
  L.lauf = () => {
    if (laeuft || !L.n) return;
    laeuft = true;
    requestAnimationFrame(t => {
      letzte = t;
      schlag(t);
    });
  };
  const halte = an => {
    L.pause = an;
    const k = q('[data-a="pause"]');
    k.setAttribute("aria-pressed", an);
    k.innerHTML = svg(an ? "weiter" : "pause");
    k.title = an ? "Weiter" : "Anhalten";
    k.setAttribute("aria-label", k.title);
    if (!an) L.lauf();
  };

  /* ---------- Paketlupe ---------- */
  L.lupe = r => {
    const l = NETZ.lies(r);
    const warPause = L.pause;
    halte(true);
    const wer = ip => L.n.geraete.find(g => L.n.eigene(g).includes(ip))?.name;
    const mit = ip =>
      wer(ip)
        ? `${esc(wer(ip))} <code>${esc(ip)}</code>`
        : ip == "0.0.0.0"
          ? "ein Gerät ohne Adresse"
          : ip == "255.255.255.255" || ip == "alle"
            ? "alle im Netz"
            : `<code>${esc(ip)}</code>`;
    const huelle = (S, i = S.length - 1) =>
      i < 0
        ? ""
        : `<div class="nl-huelle h${Math.min(3, S.length - 1 - i)}"><header>${s.schichten ? `<b>${S[i].name}</b> ` : ""}<span>${S[i].prot}</span></header>${S[i].kopf.length ? `<dl>${S[i].kopf.map(([a, b]) => `<div><dt>${a}</dt><dd>${esc(b)}</dd></div>`).join("")}</dl>` : ""}${S[i].text ? `<pre>${esc(S[i].text)}</pre>` : ""}${i ? huelle(S, i - 1) : S[i].text ? "" : `<p>${esc(S[i].klar)}</p>`}</div>`;
    const x = q(".nl-lupe");
    x.hidden = false;
    x.innerHTML = `<button type="button" class="nl-zu" aria-label="Lupe schließen">×</button><p class="nl-wer"><b style="background:${l.farbe}">${l.prot}</b> ${mit(l.von)} an ${mit(l.an)}</p><p class="nl-satz">„${esc(l.was)}“</p>${huelle(l.schichten)}<button type="button" class="nl-knopf nl-zu">Weiter</button>`;
    x.querySelectorAll(".nl-zu").forEach(
      k =>
        (k.onclick = () => {
          x.hidden = true;
          halte(warPause);
        }),
    );
    x.querySelector(".nl-zu:last-child").focus({ preventScroll: true });
    L.getan({ was: "lupe", prot: l.prot, wort: l.wort });
  };

  /* ---------- Sprechblase auf der Zeichenfläche ---------- */
  let blaseUhr = 0;
  const aufBild = (x, y) => {
    const m = bild.getScreenCTM(),
      r = flaeche.getBoundingClientRect();
    return [m.a * x + m.e - r.left, m.d * y + m.f - r.top];
  };
  const sag = (html, x, y, bleibt, breit) => {
    clearTimeout(blaseUhr);
    blase.classList.toggle("breit", !!breit);
    blase.innerHTML = html;
    blase.hidden = false;
    const [px, py] = aufBild(x, y);
    const b = blase.offsetWidth,
      h = blase.offsetHeight;
    blase.style.left = Math.max(6, Math.min(flaeche.clientWidth - b - 6, px - b / 2)) + "px";
    blase.style.top =
      Math.max(6, Math.min(flaeche.clientHeight - h - 6, py - h - 14 < 6 ? py + 18 : py - h - 14)) + "px";
    if (!bleibt) blaseUhr = setTimeout(() => (blase.hidden = true), 3800);
  };
  const stumm = () => {
    clearTimeout(blaseUhr);
    blase.hidden = true;
    if (L.kabelWahl) {
      L.kabelWahl = null;
      maleKabel();
    }
  };

  /* ---------- Gerätefenster ---------- */
  const reiter = g =>
    Object.entries(NETZ.REITER).filter(
      ([n, r]) => r.wann(g, L) && (s.frei ? n != "ping" : (s.reiter || ["adresse", "befehle"]).includes(n)),
    );
  L.fenster = () => {
    const g = L.n.g(L.wahl);
    const F = q(".nl-fenster");
    F.hidden = !g;
    el.classList.toggle("nl-auf", !!g);
    if (!g) return;
    const R = reiter(g);
    if (!R.some(([n]) => n == L.reiter)) L.reiter = R[0]?.[0] || "";
    F.querySelector("header").innerHTML =
      `${NETZ.symbol(g.art, { an: g.an, wer: g.wer, ports: [1, 1] })}<div>${s.frei ? `<input class="nl-titel" aria-label="Name des Geräts" value="${esc(g.name)}" maxlength="18">` : `<b>${esc(g.name)}</b>`}<small>${A[g.art].name}</small></div>${bau.has("strom") ? `<button type="button" class="nl-schalter" data-strom aria-pressed="${g.an}"><i></i>${g.an ? "an" : "aus"}</button>` : ""}<button type="button" class="nl-zu" aria-label="Fenster schließen">×</button>`;
    F.querySelector("nav").innerHTML =
      R.length > 1
        ? R.map(
            ([n, r]) =>
              `<button type="button" data-r="${n}" aria-pressed="${n == L.reiter}">${r.name}</button>`,
          ).join("")
        : "";
    const alt = L.fensterEl();
    const w = alt.cloneNode(false); // alte Knöpfe ganz vergessen
    w.className = "nl-inhalt r-" + L.reiter;
    alt.replaceWith(w);
    const r = NETZ.REITER[L.reiter];
    if (!r)
      return void (w.innerHTML = g.an
        ? `<p>${{ switch: "Ein Switch verteilt Pakete an das richtige Gerät. Hier gibt es nichts einzustellen.", hub: "Ein Hub schickt alles an alle. Hier gibt es nichts einzustellen." }[g.art] || "Hier gibt es gerade nichts einzustellen."}</p>`
        : "<p>Das Gerät ist aus.</p>");
    if (!g.an) return void (w.innerHTML = "<p>Das Gerät ist ausgeschaltet.</p>");
    w.innerHTML = r.html(g, L);
    r.an?.(w, g, L);
  };
  const schliesse = () => {
    L.wahl = "";
    L.fenster();
    L.male();
  };
  const oeffne = id => {
    if (L.wahl == id) return;
    L.wahl = id;
    L.wlanWahl = "";
    L.fenster();
    L.male();
  };
  q(".nl-fenster").addEventListener("click", e => {
    const r = e.target.closest("[data-r]");
    if (r) {
      L.reiter = r.dataset.r;
      return L.fenster();
    }
    if (e.target.closest("header .nl-zu")) return schliesse();
    if (e.target.closest("[data-strom]")) {
      const g = L.n.g(L.wahl);
      L.tu(() => (g.an = !g.an));
      if (g.an) L.n.dhcpNeu([g]);
      L.fenster();
      L.lauf();
    }
  });
  q(".nl-fenster").addEventListener("change", e => {
    if (!e.target.matches(".nl-titel")) return;
    const g = L.n.g(L.wahl);
    const t = e.target.value.trim();
    if (t && !L.n.geraete.some(x => x != g && x.name == t)) L.tu(() => (g.name = t));
    else e.target.value = g.name;
  });

  /* ---------- Auftrag ---------- */
  const zeigeAuftrag = e => {
    const a = q(".nl-auftrag");
    const oben = e.offsetTop - a.offsetTop;
    const passt = oben >= a.scrollTop && oben + e.offsetHeight <= a.scrollTop + a.clientHeight;
    if (!passt)
      a.scrollTo({
        top: Math.max(0, oben + e.offsetHeight + 14 - a.clientHeight),
        behavior: ruhig ? "auto" : "smooth",
      });
  };
  const pruefe = () => {
    if (!ZIELE.length || !L.n) return;
    const J = ZIELE.map((z, i) => {
      const ok = L.antworten["b" + i] || NETZ.erledigt(L.n, z, i, L.antworten);
      if (ok && z.bleibt) L.antworten["b" + i] = true;
      return ok;
    });
    const Z = [...q(".nl-ziele").children];
    Z.forEach((li, i) => li.classList.toggle("ok", J[i]));
    L.fertig = J.every(Boolean);
    const f = q(".nl-fertig");
    f.hidden = !L.fertig;
    // Ist etwas geschafft, rückt der nächste offene Auftrag ins Bild
    const da = J.filter(Boolean).length;
    const zu = L.fertig ? f : da > (L.da || 0) ? Z[J.indexOf(false)] : null;
    L.da = da;
    if (!L.fertig && zu) zeigeAuftrag(zu);
    if (!L.fertig) return;
    f.innerHTML = L.gezeigt
      ? "So sieht die Lösung aus. Mit „Von vorn“ kannst du es selbst probieren."
      : `<b>Alles erledigt!</b> ${s.ende || ""}`;
    zeigeAuftrag(f);
    if (L.gezeigt) return;
    if (ort) NETZSTAND.sterne[ort] = 1;
    NETZSTAND.merken();
    merke();
    gut();
  };
  const pruefeBald = bald(pruefe);
  q(".nl-auftrag").addEventListener("click", e => {
    const t = e.target.closest("[data-t]");
    if (t) {
      const p = t.nextElementSibling;
      p.hidden = !p.hidden;
      t.setAttribute("aria-expanded", !p.hidden);
    }
    const f = e.target.closest("[data-f]");
    if (f) {
      const [i, j] = f.dataset.f.split(".");
      const ok = ZIELE[i].frage[j].startsWith("*");
      f.parentElement.querySelectorAll("button").forEach(k => k.classList.remove("ja", "nein"));
      f.classList.add(ok ? "ja" : "nein");
      L.antworten[i] = ok;
      pruefe();
    }
  });

  /* ---------- Bauen ---------- */
  const modus = m => {
    L.modus = m;
    L.erst = null;
    E.gummi.innerHTML = "";
    el.querySelectorAll("[data-w]").forEach(k => k.setAttribute("aria-pressed", k.dataset.w == m));
    flaeche.dataset.modus = m;
    stumm();
    maleGeraete();
  };
  const rund = (v, a, b) => Math.round(Math.max(a, Math.min(b, v)));
  const platz = () => {
    for (let y = 90; y < 520; y += 110)
      for (let x = 90; x < 930; x += 130)
        if (L.n.geraete.every(g => Math.hypot(g.x - x, (g.y - y) * 1.2) > 125)) return [x, y];
    return [500, 300];
  };
  const dazu = (art, x, y) => {
    const grenze = s.hoechstens?.[art];
    if (grenze && L.n.geraete.filter(g => g.neu && g.art == art).length >= grenze)
      return sag(
        grenze == 1
          ? `Für diese Aufgabe reicht ein ${A[art].name}.`
          : `Mehr als ${grenze} brauchst du hier nicht.`,
        x ?? 500,
        y ?? 120,
      );
    if (L.n.geraete.length >= 40) return sag("Mehr Geräte passen hier nicht her.", 500, 120);
    if (x == null) [x, y] = platz();
    let g;
    L.tu(() => {
      const o = { ...(s.neue?.[art] || {}) };
      if (s.autoIp && A[art].ende) {
        const da = new Set(L.n.geraete.flatMap(z => L.n.eigene(z)));
        let i = 50;
        while (da.has(s.autoIp + i)) i++;
        o.ip = s.autoIp + i;
      }
      g = L.n.dazu(art, o.name && !L.n.g(o.name) ? o.name : "", rund(x, 60, 940), rund(y, 70, 530), o);
      g.neu = true;
    });
    L.male();
    modus("zeigen");
    return g;
  };
  // Kabel stecken. Beim Router fragt das Labor nach dem Anschluss, sobald dort Adressen eingetragen sind
  const stecke = (a, b, ports = {}) => {
    const mitFrage = [a, b].find(g => A[g.art].router && ports[g.id] == null && g.karten.some(k => k.ip));
    if (mitFrage) {
      const g = mitFrage;
      const belegt = new Set(L.n.kabel.flatMap(k => [k.von == g.id ? k.vp : -1, k.zu == g.id ? k.zp : -1]));
      sag(
        `<b>In welchen Anschluss von ${esc(g.name)}?</b><div class="nl-ports">${g.karten.map((k, i) => `<button type="button" data-p="${i}" ${belegt.has(i) ? "disabled" : ""}>${i + 1}${k.ip ? ` <small>${esc(k.ip)}</small>` : ""}</button>`).join("")}</div>`,
        g.x,
        g.y - 40,
        true,
      );
      blase.onclick = e => {
        const p = e.target.closest("[data-p]");
        if (!p) return;
        blase.onclick = null;
        stumm();
        stecke(a, b, { ...ports, [g.id]: +p.dataset.p });
      };
      return;
    }
    let e;
    L.tu(
      () =>
        (e = L.n.verbinden(a, b, {
          art: L.modus == "glas" ? "glas" : "kupfer",
          vp: ports[a.id],
          zp: ports[b.id],
        })),
    );
    L.erst = null;
    E.gummi.innerHTML = "";
    L.male();
    if (typeof e == "string") return sag(e, (a.x + b.x) / 2, (a.y + b.y) / 2);
    const f = L.n.kabelFehler(e);
    if (f) sag(f, (a.x + b.x) / 2, (a.y + b.y) / 2);
    else if (L.n.gesperrt.has(e))
      sag(
        "Jetzt gibt es einen Kreis. Die Switches sperren dieses Kabel, damit Pakete nicht ewig herumfahren.",
        (a.x + b.x) / 2,
        (a.y + b.y) / 2,
      );
    L.lauf();
  };
  const entferne = g => {
    if (!g.neu && !s.frei) return sag(`${esc(g.name)} gehört fest zu dieser Aufgabe.`, g.x, g.y - 50);
    L.tu(() => L.n.weg_(g));
    if (L.wahl == g.id) schliesse();
    L.male();
  };
  const kabelInfo = k => {
    const c = kurve(k);
    const [x, y] = punkt(c, 0.5);
    L.kabelWahl = k;
    maleKabel();
    const f = L.n.kabelFehler(k);
    const wie =
      f ||
      (L.n.gesperrt.has(k)
        ? "Dieses Kabel ist gesperrt, weil es sonst einen Kreis gäbe. Fällt ein anderes aus, springt es ein."
        : "Alles in Ordnung, die Lämpchen leuchten.");
    sag(
      `<b>${k.art == "glas" ? "Glasfaserkabel" : "Kupferkabel"}</b> von ${esc(c.a.name)} zu ${esc(c.b.name)}<p>${wie}</p>${bau.has("weg") ? '<button type="button" data-zieh>Abziehen</button>' : ""}${k.kaputt && bau.has("tausch") ? '<button type="button" data-tausch>Kabel tauschen</button>' : ""}`,
      x,
      y,
      true,
    );
    blase.onclick = e => {
      if (e.target.closest("[data-zieh]")) L.tu(() => L.n.trennen(k));
      else if (e.target.closest("[data-tausch]")) (L.tu(() => delete k.kaputt), L.n.dhcpNeu());
      else return;
      blase.onclick = null;
      stumm();
      L.male();
      L.lauf();
    };
  };

  const ort_ = e => {
    const m = bild.getScreenCTM().inverse();
    return [m.a * e.clientX + m.e, m.d * e.clientY + m.f];
  };
  const unter = e => {
    const t = document.elementFromPoint(e.clientX, e.clientY)?.closest?.(".nl-g");
    return t && bild.contains(t) ? L.n.g(t.dataset.id) : null;
  };
  let zieh = null;
  const tippe = g => {
    if (L.modus == "weg") return entferne(g);
    if (L.modus == "kabel" || L.modus == "glas") {
      if (!L.erst) {
        L.erst = g;
        return maleGeraete();
      }
      const a = L.erst;
      L.erst = null;
      maleGeraete();
      E.gummi.innerHTML = "";
      return a == g ? undefined : stecke(a, g);
    }
    oeffne(g.id);
  };
  bild.addEventListener("pointerdown", e => {
    if (e.button) return;
    stumm();
    blase.onclick = null;
    const g = unter(e);
    const k = e.target.closest?.(".nl-k");
    if (g) {
      const [x, y] = ort_(e);
      zieh = { g, x, y, gx: g.x, gy: g.y, weit: false, start: L.erst };
      bild.setPointerCapture(e.pointerId);
      e.preventDefault();
      E.geraete.querySelector(`[data-id="${g.id}"]`)?.focus({ preventScroll: true });
      if ((L.modus == "kabel" || L.modus == "glas") && !L.erst) {
        L.erst = g;
        maleGeraete();
      }
    } else if (k) {
      const K = L.n.kabel[k.dataset.k];
      if (L.modus == "weg") {
        L.tu(() => L.n.trennen(K));
        L.male();
      } else kabelInfo(K);
    } else if (L.erst) {
      L.erst = null;
      E.gummi.innerHTML = "";
      maleGeraete();
    } else if (L.modus == "zeigen" && el.dataset.b == "schmal") schliesse();
  });
  bild.addEventListener("pointermove", e => {
    if (L.erst && (L.modus == "kabel" || L.modus == "glas")) {
      const [x, y] = ort_(e);
      E.gummi.innerHTML = `<path d="M${L.erst.x} ${L.erst.y}L${x} ${y}"/>`;
    }
    if (!zieh) return;
    const [x, y] = ort_(e);
    if (!zieh.weit && Math.hypot(x - zieh.x, y - zieh.y) < 9) return;
    zieh.weit = true;
    if (L.modus != "zeigen") return;
    const g = zieh.g;
    if (!zieh.alt) zieh.alt = JSON.stringify(L.n.json());
    g.x = rund(zieh.gx + x - zieh.x, 60, 940);
    g.y = rund(zieh.gy + y - zieh.y, 70, 530);
    E.geraete.querySelector(`[data-id="${g.id}"]`).setAttribute("transform", `translate(${g.x} ${g.y})`);
    maleKabel();
  });
  const los = e => {
    const z = zieh;
    zieh = null;
    if (!z) return;
    if (e.type == "pointercancel") return L.male();
    if (L.modus == "kabel" || L.modus == "glas") {
      const ziel = unter(e);
      if (z.weit && ziel && ziel != z.g) {
        L.erst = null;
        maleGeraete();
        E.gummi.innerHTML = "";
        return stecke(z.g, ziel);
      }
      if (z.start) {
        L.erst = z.start;
        return tippe(z.g);
      }
      return;
    }
    if (!z.weit) return tippe(z.g);
    if (L.modus != "zeigen" || !z.alt) return;
    L.rueck.push(z.alt);
    q('[data-a="zurueck"]').disabled = false;
    const vorher = L.n.funk.length;
    L.n.neu();
    if (L.n.funk.length > vorher) L.n.dhcpNeu([z.g]);
    L.male();
    merke();
    L.lauf();
  };
  bild.addEventListener("pointerup", los);
  bild.addEventListener("pointercancel", los);
  bild.addEventListener("keydown", e => {
    const g = L.n.g(e.target.closest?.(".nl-g")?.dataset.id);
    if (!g) return;
    const w = { ArrowLeft: [-20, 0], ArrowRight: [20, 0], ArrowUp: [0, -20], ArrowDown: [0, 20] }[e.key];
    if (e.key == "Enter" || e.key == " ") tippe(g);
    else if (w) {
      L.tu(() => {
        g.x = rund(g.x + w[0], 60, 940);
        g.y = rund(g.y + w[1], 70, 530);
      });
      L.male();
    } else if (e.key == "Escape") modus("zeigen");
    else return;
    e.preventDefault();
    e.stopPropagation();
  });

  /* ---------- Leiste ---------- */
  const leiste = q(".nl-leiste");
  leiste.addEventListener("click", e => {
    const k = e.target.closest("button");
    if (!k) return;
    if (k.dataset.w) return modus(k.dataset.w);
    if (k.dataset.neu) return k.dataset.gezogen ? delete k.dataset.gezogen : void dazu(k.dataset.neu);
    const a = k.dataset.a;
    if (a == "pause") halte(!L.pause);
    if (a == "zurueck" && L.rueck.length) {
      const g = L.n.getan;
      setze(JSON.parse(L.rueck.pop()), g);
      k.disabled = !L.rueck.length;
      L.fenster();
      L.male();
      merke();
      pruefe();
    }
    if (a == "vorn") vonVorn();
  });
  // Geräte lassen sich auch aus der Leiste auf die Fläche ziehen
  leiste.addEventListener("pointerdown", e => {
    const k = e.target.closest("[data-neu]");
    if (!k || e.button) return;
    const art = k.dataset.neu;
    let geist = null;
    const sx = e.clientX,
      sy = e.clientY;
    const mit = ev => {
      if (!geist && Math.hypot(ev.clientX - sx, ev.clientY - sy) < 12) return;
      if (!geist) {
        geist = document.createElement("div");
        geist.className = "nl-geist";
        geist.innerHTML = NETZ.symbol(art);
        document.body.append(geist);
      }
      ev.preventDefault();
      geist.style.transform = `translate(${ev.clientX - 45}px, ${ev.clientY - 40}px)`;
    };
    const weg = ev => {
      removeEventListener("pointermove", mit);
      removeEventListener("pointerup", weg);
      removeEventListener("pointercancel", weg);
      if (!geist) return;
      geist.remove();
      k.dataset.gezogen = "1";
      setTimeout(() => delete k.dataset.gezogen, 50);
      const r = flaeche.getBoundingClientRect();
      if (
        ev.type == "pointerup" &&
        ev.clientX > r.left &&
        ev.clientX < r.right &&
        ev.clientY > r.top &&
        ev.clientY < r.bottom
      )
        dazu(art, ...ort_(ev));
    };
    addEventListener("pointermove", mit, { passive: false });
    addEventListener("pointerup", weg);
    addEventListener("pointercancel", weg);
  });
  const tempo = q("[data-tempo]");
  tempo.value = String([0.45, 1, 2.6, 12].find(t => t == NETZSTAND.tempo) || 1);
  tempo.onchange = () => {
    NETZSTAND.tempo = +tempo.value;
    NETZSTAND.merken();
  };
  const vonVorn = () => {
    L.rueck.length = 0;
    q('[data-a="zurueck"]').disabled = true;
    Object.assign(L, {
      antworten: {},
      gezeigt: false,
      konsole: {},
      echo: {},
      browser: {},
      mail: {},
      dienst: "",
      datei: "",
    });
    el.querySelectorAll(".nl-frage button").forEach(k => k.classList.remove("ja", "nein"));
    setze(JSON.parse(JSON.stringify(s.netz || {})));
    anfang();
    merke();
  };
  const anfang = () => {
    modus("zeigen");
    halte(false);
    L.wahl = s.auswahl ? L.n.g(s.auswahl).id : "";
    L.reiter = s.zeigt || "";
    L.fenster();
    L.male();
    L.n.dhcpNeu();
    pruefe();
    L.lauf();
  };

  /* ---------- Lösung, Netz laden und speichern (für Tests, Tipps und die freie Seite) ---------- */
  const fuehreAus = () => {
    const tu = (wer, z) => {
      NETZ.befehl(L.n, L.n.g(wer), z, () => {});
      L.n.laufeAus();
    };
    const e = { ...L, tu, pruefe, warte: () => L.n.laufeAus() };
    s.loesung?.(L.n, e);
    L.n.neu();
    L.n.dhcpNeu();
    L.n.laufeAus();
    ZIELE.forEach((z, i) => z.frage && (L.antworten[i] = true));
  };
  el.loese = (zaehlt = false) => {
    vonVorn();
    L.gezeigt = !zaehlt;
    fuehreAus();
    L.fenster();
    L.male();
    pruefe();
  };
  el.labor = L;
  el.lade = (j, getan) => {
    L.rueck.length = 0;
    q('[data-a="zurueck"]').disabled = true;
    Object.assign(L, { konsole: {}, echo: {}, browser: {}, mail: {} });
    setze(j, getan);
    L.wahl = "";
    anfang();
    merke();
  };
  el.sag = sag;

  /* ---------- Größe ---------- */
  const messe = () => {
    const b = el.clientWidth;
    el.dataset.b = b >= 1000 ? "breit" : b >= 700 ? "mittel" : "schmal";
    // Auf einer kleinen Zeichenfläche werden die Schilder größer, damit man die Adressen noch lesen kann
    const m = Math.min(flaeche.clientWidth / B, flaeche.clientHeight / H);
    if (m) flaeche.style.setProperty("--gross", Math.min(1.5, Math.max(1, 0.72 / m)).toFixed(3));
  };
  if (typeof ResizeObserver != "undefined") {
    const r = new ResizeObserver(messe);
    r.observe(el);
    r.observe(flaeche);
  }
  messe();

  maleGrund();
  const alt = ort && NETZSTAND.netz[ort];
  try {
    if (alt && !alt.j?.g) throw new Error("ohne Geräte");
    setze(alt ? alt.j : JSON.parse(JSON.stringify(s.netz || {})), alt?.getan || []);
    if (alt) Object.assign(L, { antworten: alt.antworten || {}, gezeigt: !!alt.gezeigt });
    anfang();
  } catch (e) {
    // Ein gemerktes Netz kann aus einer älteren Fassung der Aufgabe stammen. Passt es nicht mehr, geht es von vorn los
    if (!alt) throw e;
    console.warn("Gemerktes Netz passt nicht mehr:", e);
    vonVorn();
  }
  addEventListener("folie", () => sichtbar() && L.lauf());
};

/* Tablet quer: Die Bildschirmtastatur verdeckt die untere Hälfte. Solange sie offen ist, füllen Auftrag und Gerätefenster
   den freien Teil (Klasse nl-tastatur, siehe netz.css) */
{
  const sicht = window.visualViewport;
  const wurzel = document.documentElement;
  const richte = () => {
    const f = document.activeElement;
    const tippt = f?.matches("textarea, input") && f.closest(".nl-fenster");
    const verdeckt = wurzel.clientHeight - sicht.height * sicht.scale;
    const auf = !!tippt && verdeckt > 140;
    wurzel.classList.toggle("nl-tastatur", auf);
    if (!auf) return;
    wurzel.style.setProperty("--frei", Math.round(sicht.height) + "px");
    wurzel.style.setProperty("--oben", Math.round(sicht.offsetTop) + "px");
    f.scrollIntoView({ block: "nearest" });
  };
  if (sicht) {
    ["resize", "scroll"].forEach(n => sicht.addEventListener(n, richte));
    ["focusin", "focusout"].forEach(n => document.addEventListener(n, () => setTimeout(richte, 50)));
  }
}
