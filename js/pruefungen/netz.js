/* Kleines Netz zum Reparieren. Ein Schritt mit art: "netz" hat:

   netz      {geraete: [...], kabel: [[id, id, Nummer der Karte], ...]}
             Gerät: {id, art, name, x, y, bx, by, ip, maske, gw, dns}, art ist "pc", "laptop", "server",
             "drucker", "switch" oder "router". Ein DNS-Server hat namen: {"www.…": "IP"}, ein Router hat
             karten: [{ip, maske}, ...].
   ziele     [[von, nach], ...], nach ist ein Gerät oder ein Name wie "www.schule.de"
   fest      Geräte, die man nicht ändern darf
   loesung   {id: {ip: "…", gw: "…"}}

   Der Weg eines Pakets wird wirklich nachgerechnet: gleiches Netz? Kabel da? Gateway richtig? Kommt die
   Antwort zurück? */
const NETZ = (() => {
  const ip = s => {
    const m = /^\s*(\d{1,3})\.(\d{1,3})\.(\d{1,3})\.(\d{1,3})\s*$/.exec(s || "");
    return m && m.slice(1).every(x => +x < 256) ? m.slice(1).reduce((n, x) => n * 256 + +x, 0) : null;
  };

  const maske = s => {
    const n = ip(s);
    if (n == null) return null;
    const b = n.toString(2).padStart(32, "0");
    return /^1+0*$/.test(b) ? n : null;
  };

  const und = (a, b) => {
    let r = 0;
    for (let i = 0; i < 4; i++) {
      const p = 256 ** i;
      r += ((Math.floor(a / p) % 256) & (Math.floor(b / p) % 256)) * p;
    }
    return r;
  };

  const text = n => [24, 16, 8, 0].map(s => Math.floor(n / 2 ** s) % 256).join(".");
  const gleich = (a, b, m) => und(a, m) == und(b, m);

  // Alle Anschlüsse, die über Kabel und Switches zusammenhängen
  function segment(N, id, karte) {
    const start = id + (karte != null ? "#" + karte : "");
    const K = N.kabel.map(([a, b, k]) => {
      const an = x => (N.geraete.find(g => g.id == x).art == "router" ? x + "#" + (k || 0) : x);
      return [an(a), an(b)];
    });
    const S = new Set([start]);
    let neu = true;
    while (neu) {
      neu = false;
      for (const [a, b] of K) {
        for (const [x, y] of [
          [a, b],
          [b, a],
        ]) {
          if (S.has(x) && !S.has(y) && (x == start || N.geraete.find(g => g.id == x)?.art == "switch")) {
            S.add(y);
            neu = true;
          }
        }
      }
    }
    return S;
  }

  const anschluesse = N =>
    N.geraete.flatMap(g =>
      g.art == "switch"
        ? []
        : g.art == "router"
          ? g.karten.map((k, i) => ({ g, k: i, ip: ip(k.ip), m: maske(k.maske), an: g.id + "#" + i }))
          : [{ g, ip: ip(g.ip), m: maske(g.maske), an: g.id }],
    );

  function weg(N, a, ziel) {
    // ein Paket von Gerät a zur Adresse ziel
    const A = anschluesse(N);
    const q = A.find(x => x.g == a);
    const nein = (wo, m) => ({ ok: false, wo, m });
    if (q.ip == null) {
      return nein(
        a.id,
        `${a.name} hat keine gültige IP-Adresse. Sie besteht aus vier Zahlen von 0 bis 255 mit Punkten dazwischen.`,
      );
    }
    if (q.m == null) return nein(a.id, `Die Subnetzmaske von ${a.name} stimmt nicht.`);
    const S = segment(N, a.id);
    const da = A.filter(x => S.has(x.an) && x != q);
    const dop = da.find(x => x.ip == q.ip);
    if (dop) {
      return nein(
        a.id,
        `${a.name} und ${dop.g.name} haben dieselbe IP-Adresse. Jede Adresse darf nur einmal vorkommen.`,
      );
    }
    if (gleich(q.ip, ziel, q.m)) {
      const z = da.filter(x => x.ip == ziel);
      if (z.length > 1) {
        return nein(z[1].g.id, `${z[0].g.name} und ${z[1].g.name} haben dieselbe IP-Adresse.`);
      }
      if (!z.length) {
        const wo = A.find(x => x.ip == ziel);
        return nein(
          a.id,
          wo
            ? `${a.name} sucht ${text(ziel)} im eigenen Netz, dort ist die Adresse aber nicht. Prüfe IP-Adresse und Subnetzmaske.`
            : `Die Adresse ${text(ziel)} hat kein Gerät.`,
        );
      }
      return { ok: true, ziel: z[0], pfad: [a.id, z[0].g.id] };
    }
    const g = ip(a.gw);
    if (g == null) {
      return nein(
        a.id,
        `${text(ziel)} liegt in einem anderen Netz. ${a.name} braucht dafür ein Gateway, also die Adresse des Routers.`,
      );
    }
    if (!gleich(q.ip, g, q.m)) return nein(a.id, `Das Gateway ${text(g)} liegt nicht im Netz von ${a.name}.`);
    const r = da.find(x => x.ip == g && x.g.art == "router");
    if (!r) return nein(a.id, `Unter dem Gateway ${text(g)} ist kein Router zu finden.`);
    const aus = A.find(
      x => x.g == r.g && x.k != r.k && x.m != null && x.ip != null && gleich(x.ip, ziel, x.m),
    );
    if (r.ip == ziel || aus?.ip == ziel) return { ok: true, ziel: r, pfad: [a.id, r.g.id] };
    if (!aus) return nein(r.g.id, `Der Router kennt kein Netz, in dem ${text(ziel)} liegt.`);
    const Z = A.filter(x => segment(N, r.g.id, aus.k).has(x.an) && x.ip == ziel);
    if (!Z.length) {
      return nein(r.g.id, `Der Router findet ${text(ziel)} nicht. Hat ein Gerät dort diese Adresse?`);
    }
    return { ok: true, ziel: Z[0], pfad: [a.id, r.g.id, Z[0].g.id] };
  }

  function ping(N, von, nach) {
    const a = N.geraete.find(g => g.id == von);
    let z = N.geraete.find(g => g.id == nach);
    let adr, name;
    if (z) {
      adr = ip(z.art == "router" ? z.karten[0].ip : z.ip);
      if (adr == null) return { ok: false, wo: z.id, m: `${z.name} hat keine gültige IP-Adresse.` };
    } else {
      adr = ip(nach);
      if (adr == null) {
        name = nach;
        const d = ip(a.dns);
        if (d == null) {
          return {
            ok: false,
            wo: a.id,
            namen: true,
            m: `${a.name} kennt keinen DNS-Server und kann den Namen ${nach} nicht in eine IP-Adresse übersetzen.`,
          };
        }
        const w = hinundher(N, a, d);
        if (!w.ok) return { ...w, namen: true, m: "Der DNS-Server antwortet nicht. " + w.m };
        const n = w.ziel.g.namen?.[nach.toLowerCase()];
        if (!n) {
          return {
            ok: false,
            wo: w.ziel.g.id,
            namen: true,
            m: w.ziel.g.namen
              ? `Der DNS-Server kennt den Namen ${nach} nicht.`
              : `${w.ziel.g.name} ist kein DNS-Server.`,
          };
        }
        adr = ip(n);
      }
    }
    return { ...hinundher(N, a, adr), adr: text(adr), name };
  }

  function hinundher(N, a, adr) {
    const h = weg(N, a, adr);
    if (!h.ok || h.ziel.g.art == "router") return h;
    const z = weg(N, h.ziel.g, ip(a.ip));
    return z.ok
      ? h
      : { ok: false, wo: h.ziel.g.id, m: "Das Paket kommt an, aber die Antwort findet nicht zurück. " + z.m };
  }

  return { ip, maske, und, text, gleich, ping };
})();

if (typeof module != "undefined") module.exports = NETZ;

if (typeof STUNDE != "undefined") {
  const FELD = { ip: "IP-Adresse", maske: "Subnetzmaske", gw: "Gateway", dns: "DNS-Server" };
  // Symbole, Mitte bei 0|0, etwa 76 breit
  const GERAET = {
    pc: '<rect x="-34" y="-30" width="68" height="46" rx="5" fill="#cfeefc"/><path d="M-10 16h20l4 12h-28z" fill="#c3ccd2"/><path d="M-22 28h44"/>',
    laptop:
      '<rect x="-28" y="-28" width="56" height="38" rx="4" fill="#cfeefc"/><path d="M-40 12h80l-6 12h-68z" fill="#c3ccd2"/>',
    server:
      '<rect x="-24" y="-36" width="48" height="68" rx="5" fill="#dfe4e8"/><path d="M-24-14h48M-24 9h48"/><g fill="#1f9d3a" stroke="none"><circle cx="-13" cy="-25" r="4"/><circle cx="-13" cy="-2" r="4"/><circle cx="-13" cy="20" r="4"/></g><path d="M-3-25h16M-3-2h16M-3 20h16"/>',
    drucker:
      '<path d="M-20-10v-22h40v22" fill="#fff"/><rect x="-34" y="-12" width="68" height="30" rx="5" fill="#dfe4e8"/><path d="M-20 8h40v22h-40z" fill="#fff"/><path d="M-12 18h24"/>',
    switch:
      '<rect x="-44" y="-15" width="88" height="30" rx="5" fill="#5aa9d6"/><g fill="#fff" stroke-width="2.4">' +
      [-34, -20, -6, 8, 22].map(x => `<rect x="${x}" y="-5" width="11" height="11"/>`).join("") +
      "</g>",
    router:
      '<rect x="-40" y="-10" width="80" height="30" rx="6" fill="#ff9a2e"/><path d="M-26-10v-22M26-10v-22"/><path d="M-22 5h12m-5-5 5 5-5 5M22 5h-12m5-5-5 5 5 5" stroke-width="3.4"/>',
  };
  STUNDE.neu("netz", {
    name: "Repariere das Netz",
    pruefbar: true,
    html: s =>
      `${(s.text || []).map(t => `<p>${t}</p>`).join("")}<div class="netz"><div class="netzplan"></div><div><div class="netzfeld"></div><form class="netzping"><label>Ping von <select data-p="von"></select></label><label>an <select data-p="nach"></select></label><button class="hell">Senden</button></form><p class="konsole" role="status">Klick ein Gerät an, um seine Einstellungen zu sehen.</p></div></div><div class="pruefzeile"><button type="button" class="pr">Prüfen</button><button type="button" class="hell lo">Lösung zeigen</button><div class="antwort" role="status"></div></div>`,
    aktiv(el, s, h, gut) {
      const N = JSON.parse(JSON.stringify(s.netz));
      const G = id => N.geraete.find(g => g.id == id);
      const plan = el.querySelector(".netzplan");
      const feld = el.querySelector(".netzfeld");
      const kon = el.querySelector(".konsole");
      const out = el.querySelector(".antwort");
      const fest = new Set(s.fest || []);
      const { esc } = FRAGEN;
      let wahl = N.geraete.find(g => g.art != "switch" && !fest.has(g.id)).id;
      let pfad = null;
      let stopp = null;
      // Zwei Anordnungen: x, y (hoch, steht neben den Einstellungen) und bx, by (breit, steht darüber, für
      // Tablet und Handy)
      const hoch = N.geraete.map(g => [g.x, g.y]);
      const gross = matchMedia("(min-width:1200px)");
      let R;
      const stelle = () => {
        const breit = !gross.matches;
        N.geraete.forEach((g, i) => {
          [g.x, g.y] = breit && g.bx != null ? [g.bx, g.by] : hoch[i];
        });
        const X = N.geraete.map(g => g.x);
        const Y = N.geraete.map(g => g.y);
        R = [
          Math.min(...X) - 70,
          Math.min(...Y) - 46,
          Math.max(...X) - Math.min(...X) + 140,
          Math.max(...Y) - Math.min(...Y) + 126,
        ];
      };
      const male = () => {
        stelle();
        const an = (a, b) => pfad && pfad.has(a) && pfad.has(b);
        plan.innerHTML = `<svg viewBox="${R.join(" ")}" style="max-width:${R[2] * 1.05}px"><g fill="none" stroke-width="5">${N.kabel
          .map(([a, b]) => {
            const p = G(a);
            const q = G(b);
            return `<path d="M${p.x} ${p.y}L${q.x} ${q.y}" stroke="${an(a, b) ? "#1f9d3a" : "#7d8b93"}"${an(a, b) ? ' stroke-width="8"' : ""}/>`;
          })
          .join("")}</g>${N.geraete.map(g => `<g class="geraet${g.id == wahl ? " an" : ""}" data-g="${g.id}" ${g.art == "switch" ? "" : `role="button" tabindex="0" aria-label="${esc(g.name)} ${esc(g.ip || "")}"`} transform="translate(${g.x} ${g.y})"><rect class="hof" x="-56" y="-42" width="112" height="${g.art == "router" ? 100 : 118}" rx="12"/><g stroke="#11181b" stroke-width="3.6" stroke-linejoin="round" stroke-linecap="round" fill="none">${GERAET[g.art]}</g>${stopp == g.id ? '<path d="M22-40l22 22M44-40l-22 22" stroke="#d8342a" stroke-width="7" stroke-linecap="round"/>' : ""}<text y="${g.art == "switch" ? 36 : 50}" text-anchor="middle" font-weight="700" font-size="16">${esc(g.name)}</text>${g.art == "switch" || g.art == "router" ? "" : `<text y="68" text-anchor="middle" font-size="14.5">${esc(g.ip || "keine IP")}</text>`}</g>`).join("")}${N.geraete
          .filter(g => g.art == "router")
          .map(g =>
            N.kabel
              .filter(k => k[0] == g.id || k[1] == g.id)
              .map(k => {
                const q = G(k[0] == g.id ? k[1] : k[0]);
                const i = k[2] || 0;
                const oben = q.y < g.y;
                const seite = Math.abs(q.x - g.x) > 100 && Math.abs(q.y - g.y) < 60;
                return `<text x="${g.x + (seite ? (q.x < g.x ? -48 : 48) : Math.abs(q.y - g.y) < 112 ? 36 : 12)}" y="${seite ? g.y - 12 : oben ? g.y - 46 : g.y + 76}"${seite && q.x < g.x ? ' text-anchor="end"' : ""} font-size="14.5" stroke="#fff" stroke-width="5" paint-order="stroke">${esc(g.karten[i].ip)}</text>`;
              })
              .join(""),
          )
          .join("")}</svg>`;
        plan.querySelectorAll("[role=button]").forEach(g => {
          const f = () => {
            wahl = g.dataset.g;
            pfad = stopp = null;
            male();
            zeig();
            plan.querySelector(`[data-g="${wahl}"]`).focus();
          };
          g.onclick = f;
          g.onkeydown = e => {
            if (e.key == "Enter" || e.key == " ") {
              e.preventDefault();
              f();
            }
          };
        });
      };
      const eing = (o, k, i) =>
        `<label>${FELD[k]}<input type="text" inputmode="decimal" autocomplete="off" data-k="${k}"${i != null ? ` data-i="${i}"` : ""} value="${esc(o[k] || "")}"${fest.has(wahl) ? " disabled" : ""}></label>`;
      const zeig = () => {
        const g = G(wahl);
        feld.innerHTML = `<h3>${esc(g.name)}${fest.has(wahl) ? " <small>ist richtig eingestellt</small>" : ""}</h3>${g.art == "router" ? g.karten.map((k, i) => `<p><b>Netzwerkkarte ${i + 1}</b></p><div>${eing(k, "ip", i)}${eing(k, "maske", i)}</div>`).join("") : `<div>${["ip", "maske", "gw", ...(s.dns ? ["dns"] : [])].map(k => eing(g, k)).join("")}</div>`}${
          g.namen
            ? `<p class="quelle">Einträge im DNS-Server: ${Object.entries(g.namen)
                .map(([n, a]) => `${n} → ${a}`)
                .join(", ")}</p>`
            : ""
        }`;
        feld.querySelectorAll("input").forEach(
          i =>
            (i.oninput = () => {
              (i.dataset.i != null ? g.karten[i.dataset.i] : g)[i.dataset.k] = i.value.trim();
              pfad = stopp = null;
              out.textContent = "";
              male();
            }),
        );
      };
      const wahlen = el.querySelectorAll(".netzping select");
      const end = N.geraete.filter(g => g.art != "switch" && g.art != "router");
      const namen = [...new Set(s.ziele.map(z => z[1]).filter(z => !G(z)))];
      wahlen[0].innerHTML = end.map(g => `<option value="${g.id}">${esc(g.name)}</option>`).join("");
      wahlen[1].innerHTML = [...end.map(g => [g.id, g.name]), ...namen.map(n => [n, n])]
        .map(([v, t]) => `<option value="${esc(v)}">${esc(t)}</option>`)
        .join("");
      wahlen[0].value = s.ziele[0][0];
      wahlen[1].value = s.ziele[0][1];
      const sende = (a, b) => {
        const r = NETZ.ping(N, a, b);
        pfad = null;
        stopp = null;
        if (r.ok) {
          const V = new Set(r.pfad);
          const sw = N.geraete.filter(
            g =>
              g.art == "switch" &&
              r.pfad.some(
                (p, i) =>
                  i &&
                  N.kabel.some(k => k.includes(g.id) && k.includes(p)) &&
                  N.kabel.some(k => k.includes(g.id) && k.includes(r.pfad[i - 1])),
              ),
          );
          sw.forEach(g => V.add(g.id));
          pfad = V;
        } else {
          stopp = r.wo;
        }
        male();
        return r;
      };
      el.querySelector(".netzping").onsubmit = e => {
        e.preventDefault();
        e.stopPropagation();
        const [a, b] = [...wahlen].map(x => x.value);
        if (a == b) {
          kon.textContent = "Wähl zwei verschiedene Geräte.";
          return;
        }
        const r = sende(a, b);
        kon.innerHTML = r.ok
          ? `<b class="gruen">Antwort von ${r.adr}${r.name ? ` (${esc(r.name)})` : ""}.</b> Die Verbindung steht.`
          : `<b class="rot">${r.namen ? "Unbekannter Host." : "Zeitüberschreitung."}</b> ${esc(r.m)}`;
      };
      el.querySelector(".pr").onclick = () => {
        const L = s.ziele.map(([a, b]) => [a, b, NETZ.ping(N, a, b)]);
        const n = L.filter(x => x[2].ok).length;
        const f = L.find(x => !x[2].ok);
        if (!f) {
          pfad = stopp = null;
          male();
          out.className = "antwort gut";
          out.textContent = "Alle Verbindungen klappen!";
          gut();
          return;
        }
        out.className = "antwort falsch";
        out.textContent = `${n} von ${L.length} Verbindungen klappen. Prüfe ${G(f[0]).name} → ${G(f[1])?.name || f[1]}.`;
        wahlen[0].value = f[0];
        wahlen[1].value = f[1];
      };
      el.querySelector(".lo").onclick = () => {
        for (const id in s.loesung) Object.assign(G(id), s.loesung[id]);
        wahl = Object.keys(s.loesung)[0];
        pfad = stopp = null;
        male();
        zeig();
        out.className = "antwort";
        out.textContent = "So sind alle Geräte richtig eingestellt. Klicke auf „Prüfen“.";
      };
      male();
      zeig();
      gross.addEventListener("change", male);
    },
  });
}
