/* Netzlabor, Teil 6: das Fenster eines Geräts mit seinen Reitern. labor.js ruft es auf.

   NETZ.REITER.adresse = {
     name      Beschriftung
     wann(g)   Gibt es diesen Reiter bei diesem Gerät?
     html(g, L)          Inhalt
     an(w, g, L)         Knöpfe anschließen, w ist das Element
     frisch(w, g, L)     im Netz hat sich etwas geändert. Ohne frisch wird der Reiter neu gebaut, solange niemand tippt }

   L kommt aus labor.js: L.n ist das Netz, L.s die Aufgabe, L.tu(f) ändert etwas mit „Rückgängig“, L.lauf() lässt die Zeit laufen,
   L.lupe(rahmen) öffnet die Paketlupe, L.getan({…}) schreibt auf, was jemand gemacht hat. */
{
  const esc = t =>
    String(t ?? "").replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]);
  NETZ.esc = esc;
  const VERSION = (document.currentScript?.src.match(/\?.*$/) || [""])[0];
  const A = NETZ.ARTEN;
  const feld = (name, f, wert, mehr = "") =>
    `<label class="nl-feld"><span>${name}</span><input data-f="${f}" value="${esc(wert)}" autocomplete="off" autocapitalize="off" autocorrect="off" spellcheck="false" ${mehr}></label>`;
  // Auf vielen Tablets hat die Zifferntastatur ein Komma statt eines Punktes
  const punkte = w =>
    w
      .querySelectorAll("[data-ip]")
      .forEach(i =>
        i.addEventListener("input", () => i.value.includes(",") && (i.value = i.value.replace(/,/g, "."))),
      );
  const schalter = (an, text, f) =>
    `<button type="button" class="nl-schalter" data-s="${f}" aria-pressed="${!!an}"><i></i>${text}</button>`;
  const WARUM = {
    kabel: "Dieses Gerät hat keine Verbindung oder keine gültige IP-Adresse.",
    adresse: "Dieses Gerät hat keine gültige IP-Adresse.",
    route: "Das Ziel liegt in einem anderen Netz, und dieses Gerät weiß keinen Weg dorthin.",
    still: "Im eigenen Netz meldet sich niemand unter dieser Adresse.",
    zeit: "Es kam keine Antwort zurück.",
    unerreichbar: "Ein Router meldet: Dieses Ziel finde ich nicht.",
    abgelehnt: "Das Gerät ist da, aber das passende Programm läuft dort nicht.",
    keinServer:
      "Hier ist kein DNS-Server eingestellt. Deshalb weiß das Gerät nicht, welche IP-Adresse zu dem Namen gehört.",
    antwortetNicht: "Der eingestellte DNS-Server antwortet nicht.",
    unbekannt: "Der DNS-Server kennt diesen Namen nicht.",
  };
  // Windows schlägt eine Maske vor, sobald man eine Adresse eintippt
  const vorschlag = ip => {
    const a = (NETZ.zahl(ip) ?? 0) >>> 24;
    return a < 128 ? "255.0.0.0" : a < 192 ? "255.255.0.0" : "255.255.255.0";
  };

  /* ---------- Webseiten säubern: nur Text, Bilder aus dem Labor und ein paar harmlose Formatierungen ---------- */
  const DARF = new Set(
    "H1 H2 H3 H4 P B STRONG I EM U BR HR UL OL LI A IMG TABLE TBODY THEAD TR TD TH DIV SPAN CENTER SMALL SECTION HEADER FOOTER NAV MAIN".split(
      " ",
    ),
  );
  const STIL =
    /^(color|background(-color)?|font-size|font-weight|font-style|font-family|text-align|padding|margin|border(-radius|-color)?|width|max-width)$/;
  const saeubern = (html, bild) => {
    const d = new DOMParser().parseFromString(html, "text/html");
    const kopie = k => {
      if (k.nodeType == 3) return document.createTextNode(k.data);
      if (k.nodeType != 1) return null;
      const t = DARF.has(k.tagName)
        ? document.createElement(k.tagName)
        : k.tagName == "BODY"
          ? document.createElement("div")
          : document.createDocumentFragment();
      if (/^(SCRIPT|STYLE|IFRAME|OBJECT|TEMPLATE|TITLE)$/.test(k.tagName)) return null;
      if (t.nodeType == 1) {
        for (let i = 0; i < k.style.length; i++) {
          const n = k.style[i],
            w = k.style.getPropertyValue(n);
          if (STIL.test(n) && !/url|expression/i.test(w)) t.style.setProperty(n, w);
        }
        if (k.tagName == "A" && k.getAttribute("href")) t.dataset.ziel = k.getAttribute("href");
        if (k.tagName == "A") ((t.href = "#"), t.setAttribute("role", "link"));
        if (k.tagName == "IMG") {
          const q = bild(k.getAttribute("src") || "");
          if (!q) return document.createTextNode(`[Bild ${k.getAttribute("src") || ""} fehlt]`);
          t.src = q;
          t.alt = k.getAttribute("alt") || "";
        }
      }
      k.childNodes.forEach(x => {
        const y = kopie(x);
        if (y) t.append(y);
      });
      return t;
    };
    return { titel: d.title, seite: kopie(d.body) };
  };

  /* ---------- Die Reiter ---------- */
  const R = (NETZ.REITER = {});

  R.ping = {
    name: "Ping",
    wann: g => A[g.art].ende && g.art != "drucker",
    html: (g, L) =>
      `<p>Wen soll ${esc(g.name)} anpingen?</p><div class="nl-personen">${L.n.geraete
        .filter(x => x != g && A[x.art].ende)
        .map(
          x =>
            `<button type="button" data-id="${x.id}">${NETZ.symbol(x.art, { wer: x.wer })}<span>${esc(x.name)}</span></button>`,
        )
        .join("")}</div><div class="nl-echo" role="status">${L.echo?.[g.id] || ""}</div>`,
    an(w, g, L) {
      const echo = (t, art = "") => {
        (L.echo ||= {})[g.id] = `<p class="${art}">${t}</p>`;
        const e = w.querySelector(".nl-echo");
        if (e) e.innerHTML = L.echo[g.id];
      };
      w.onclick = e => {
        const k = e.target.closest("[data-id]");
        if (!k) return;
        const x = L.n.g(k.dataset.id);
        echo(`Ping an ${esc(x.name)} ist unterwegs …`);
        const ip = L.n.eigene(x)[0] || "0.0.0.0";
        L.n.ping(g, ip, e => {
          if (e.ok) echo(`<b>Pong!</b> ${esc(x.name)} hat geantwortet.`, "gut");
          else
            echo(
              `Keine Antwort von ${esc(x.name)}. ${e.grund == "kabel" ? `${esc(g.name)} ist mit niemandem verbunden.` : "Zwischen den beiden gibt es keinen Weg."}`,
              "schlecht",
            );
          L.getan({ was: "ping", bei: g.name, ziel: ip, name: x.name, ok: e.ok });
        });
        L.lauf();
      };
    },
    frisch() {},
  };

  const FELDER = ["ip", "maske", "gateway", "dns", "dhcp"];
  R.adresse = {
    name: "Adresse",
    wann: g => A[g.art].ende,
    html(g, L) {
      const k = g.karten[0],
        c = L.n.konfig(g),
        F = L.s.felder || FELDER;
      const zu = k.dhcp ? "readonly" : "";
      const ip = (n, f, w, b) =>
        F.includes(f) ? feld(n, f, w, `data-ip ${zu} inputmode="decimal" placeholder="${b}"`) : "";
      return `${F.includes("dhcp") ? `<div class="nl-umschalt"><button type="button" data-dhcp="" aria-pressed="${!k.dhcp}">Selbst eintragen</button><button type="button" data-dhcp="1" aria-pressed="${k.dhcp}">Automatisch (DHCP)</button></div>` : ""}
        <div class="nl-felder">${ip("IP-Adresse", "ip", c.ip, "")}${ip("Netzmaske", "maske", c.maske, "")}${ip("Standardgateway", "gateway", c.gateway, "")}${ip("DNS-Server", "dns", c.dns, "")}</div>
        ${k.dhcp ? `<button type="button" class="nl-knopf" data-hole>Neue Adresse holen</button>` : ""}
        <p class="nl-meld" role="status">${k.dhcp && c.notfall ? "Kein DHCP-Server hat geantwortet. Diese Adresse hat sich das Gerät selbst gegeben." : ""}</p>
        <p class="nl-mac">MAC-Adresse der Netzwerkkarte <code>${k.mac}</code></p>`;
    },
    an(w, g, L) {
      punkte(w);
      const k = g.karten[0];
      const melde = (t, art = "") => {
        const m = w.querySelector(".nl-meld");
        m.textContent = t;
        m.className = "nl-meld " + art;
      };
      w.onchange = e => {
        const f = e.target.dataset.f;
        if (!f || k.dhcp) return;
        const wert = e.target.value.trim();
        L.tu(() => {
          if (f == "ip" || f == "maske")
            k[f] =
              f == "maske" && /^\/?\d{1,2}$/.test(wert) && NETZ.laenge(wert) != null
                ? NETZ.maskeText(NETZ.laenge(wert))
                : wert;
          else g[f] = wert;
          if (f == "ip" && !k.maske && NETZ.zahl(wert) != null) k.maske = vorschlag(wert);
          g.r.arp.clear();
        });
        const M = w.querySelector('[data-f="maske"]');
        if (M) M.value = k.maske;
        const fehler = NETZ.adressFehler(k.ip, k.maske);
        const doppelt = L.n.doppelte().find(d => d[0] == g || d[1] == g);
        if (f != "gateway" && f != "dns" && fehler) melde(fehler, "schlecht");
        else if (doppelt)
          melde(
            `Diese Adresse hat ${doppelt[doppelt[0] == g ? 1 : 0].name} schon. Jede darf es im Netz nur einmal geben.`,
            "schlecht",
          );
        else if (f == "gateway" && wert && NETZ.zahl(wert) == null)
          melde("Das ist keine IP-Adresse.", "schlecht");
        else if (f == "gateway" && wert && !NETZ.gleichesNetz(wert, k.ip, k.maske))
          melde("Das Gateway muss im selben Netz liegen wie dieses Gerät.", "schlecht");
        else if (f == "dns" && wert && NETZ.zahl(wert) == null)
          melde("Hier kommt eine IP-Adresse hin, kein Name.", "schlecht");
        else melde("Übernommen.", "gut");
      };
      w.onkeydown = e => e.key == "Enter" && e.target.matches("input") && e.target.blur();
      w.onclick = e => {
        const d = e.target.closest("[data-dhcp]");
        if (d) {
          L.tu(() => {
            k.dhcp = !!d.dataset.dhcp;
            delete k.lease;
          });
          if (k.dhcp) L.n.dhcpHole(g);
          L.fenster();
          if (k.dhcp) w.querySelector(".nl-meld").textContent = "Ich frage im Netz nach einer Adresse …";
          L.lauf();
        }
        if (e.target.closest("[data-hole]")) {
          L.n.dhcpHole(g);
          melde("Ich frage im Netz nach einer Adresse …");
          L.lauf();
        }
      };
    },
  };

  R.anschluss = {
    name: "Anschlüsse",
    wann: g => A[g.art].router,
    html(g, L) {
      const F = L.s.felder || FELDER;
      return `<p>Ein Router hat für jedes Netz einen eigenen Anschluss mit eigener Adresse.</p>${g.karten
        .map((k, i) => {
          const z = L.n.kabel.find(x => (x.von == g.id && x.vp == i) || (x.zu == g.id && x.zp == i));
          const wer = z && L.n.g(z.von == g.id ? z.zu : z.von).name;
          return `<fieldset class="nl-port"><legend>Anschluss ${i + 1} <small>${wer ? "Kabel zu " + esc(wer) : "frei"}</small></legend>${feld("IP-Adresse", "ip" + i, k.ip, 'data-ip inputmode="decimal"')}${feld("Netzmaske", "maske" + i, k.maske, 'data-ip inputmode="decimal"')}</fieldset>`;
        })
        .join(
          "",
        )}${F.includes("weiter") ? feld("Standardgateway: wohin mit allem, was ich nicht kenne?", "gateway", g.gateway, 'data-ip inputmode="decimal"') : ""}<p class="nl-meld" role="status"></p>`;
    },
    an(w, g, L) {
      punkte(w);
      w.onkeydown = e => e.key == "Enter" && e.target.matches("input") && e.target.blur();
      w.onchange = e => {
        const [, f, i] = /^(ip|maske|gateway)(\d?)$/.exec(e.target.dataset.f || "") || [];
        if (!f) return;
        const wert = e.target.value.trim();
        const k = g.karten[i];
        L.tu(() => {
          if (f == "gateway") g.gateway = wert;
          else {
            k[f] =
              f == "maske" && /^\/?\d{1,2}$/.test(wert) && NETZ.laenge(wert) != null
                ? NETZ.maskeText(NETZ.laenge(wert))
                : wert;
            if (f == "ip" && !k.maske && NETZ.zahl(wert) != null) k.maske = vorschlag(wert);
          }
        });
        const m = w.querySelector(".nl-meld");
        if (k) w.querySelector(`[data-f="maske${i}"]`).value = k.maske;
        const gleich = k && g.karten.some((x, j) => j != i && x.ip && NETZ.gleichesNetz(x.ip, k.ip, k.maske));
        const fehler =
          f == "gateway"
            ? wert && NETZ.zahl(wert) == null
              ? "Das ist keine IP-Adresse."
              : ""
            : k.ip || k.maske
              ? NETZ.adressFehler(k.ip, k.maske)
              : "";
        m.textContent =
          fehler ||
          (gleich ? "Zwei Anschlüsse liegen im selben Netz. Jeder braucht ein eigenes." : "Übernommen.");
        m.className = "nl-meld " + (fehler || gleich ? "schlecht" : "gut");
      };
    },
  };

  R.wlan = {
    name: "WLAN",
    wann: g => A[g.art].funk || g.art == "ap",
    html(g, L) {
      if (g.art == "ap")
        return `<p>So heißt dein Funknetz, und so lautet der Schlüssel dazu.</p><div class="nl-felder">${feld("Name des WLANs", "name", g.wlan.name, 'maxlength="32"')}${feld("Schlüssel", "schluessel", g.wlan.schluessel, 'maxlength="63"')}</div><p class="nl-meld" role="status"></p>`;
      const da = [...new Map(L.n.sender(g).map(s => [s.ap.wlan.name, s])).values()];
      const an = L.n.funk.find(f => f.zu == g.id);
      return `<p>${an ? `Verbunden mit <b>${esc(g.wlan.name)}</b>.` : "Nicht verbunden."} ${da.length ? "In Reichweite:" : "Hier ist kein WLAN in Reichweite. Schieb das Gerät näher an einen Access Point."}</p>
        <div class="nl-netze">${da.map(s => `<button type="button" data-netz="${esc(s.ap.wlan.name)}" aria-pressed="${!!an && g.wlan.name == s.ap.wlan.name}">${NETZ.symbol("ap")}<span>${esc(s.ap.wlan.name)}</span><small>${s.weit < L.n.reichweite * 0.45 ? "sehr gut" : s.weit < L.n.reichweite * 0.8 ? "gut" : "schwach"}</small></button>`).join("")}</div>
        <form class="nl-schluessel" ${L.wlanWahl ? "" : "hidden"}>${feld(`Schlüssel für ${esc(L.wlanWahl || "")}`, "schluessel", "", 'maxlength="63"')}<button type="submit" class="nl-knopf">Verbinden</button></form><p class="nl-meld" role="status"></p>`;
    },
    an(w, g, L) {
      if (g.art == "ap") {
        w.onchange = e => {
          L.tu(() => (g.wlan[e.target.dataset.f] = e.target.value.trim()));
          const m = w.querySelector(".nl-meld");
          const kurz = g.wlan.schluessel.length < 8;
          m.textContent = kurz
            ? "Übernommen. Echte WLANs verlangen mindestens 8 Zeichen als Schlüssel."
            : "Übernommen.";
          m.className = "nl-meld gut";
        };
        return;
      }
      const verbinde = (name, schluessel) => {
        L.tu(() => (g.wlan = { name, schluessel }));
        const an = L.n.funk.some(f => f.zu == g.id);
        L.wlanWahl = an ? "" : name;
        L.fenster();
        const m = L.fensterEl().querySelector(".nl-meld");
        m.textContent = an ? "Verbunden." : schluessel ? "Der Schlüssel stimmt nicht." : "";
        m.className = "nl-meld " + (an ? "gut" : "schlecht");
        if (an) L.n.dhcpNeu([g]);
        L.lauf();
        if (!an) L.fensterEl().querySelector(".nl-schluessel input")?.focus();
      };
      w.onclick = e => {
        const k = e.target.closest("[data-netz]");
        if (k) verbinde(k.dataset.netz, "");
      };
      w.onsubmit = e => {
        e.preventDefault();
        verbinde(L.wlanWahl, w.querySelector(".nl-schluessel input").value.trim());
      };
    },
  };

  /* ---------- Befehlszeile ---------- */
  const zeile = z => `<div class="${z.art || ""}">${esc(z.t) || "&nbsp;"}</div>`;
  R.befehle = {
    name: "Befehle",
    wann: g => A[g.art].ende && g.art != "drucker",
    html(g, L) {
      const K = ((L.konsole ||= {})[g.id] ||= { zeilen: [], alt: [], nr: 0 });
      const andere = L.n.geraete.filter(x => x != g && A[x.art].ende && L.n.eigene(x)[0]);
      const chips = L.s.vorschlag || [
        "ipconfig",
        "ping ",
        ...(andere.length && L.s.frei ? ["ping " + L.n.eigene(andere[0])[0]] : []),
        "help",
      ];
      return `<div class="nl-konsole" data-g="${g.id}"><div class="nl-zeilen" role="log">${K.zeilen.map(zeile).join("")}</div><form><label>C:\\&gt;<input aria-label="Befehl eingeben" autocomplete="off" autocapitalize="off" autocorrect="off" spellcheck="false" enterkeyhint="go"></label></form></div><div class="nl-chips">${chips.map(c => `<button type="button" data-c="${esc(c)}">${esc(c.trim())}${c.endsWith(" ") ? " …" : ""}</button>`).join("")}</div>`;
    },
    an(w, g, L) {
      const K = L.konsole[g.id];
      const ein = w.querySelector("input"),
        aus = () => L.fensterEl()?.querySelector(`.nl-konsole[data-g="${g.id}"] .nl-zeilen`);
      const schreib = (t, art) => {
        // In einer Prüfung steht hier nur, was auch ein echter Computer ausgibt
        if (art == "tipp" && L.s.pruefung) return;
        const z = { t, art };
        K.zeilen.push(z);
        if (K.zeilen.length > 300) K.zeilen.shift();
        const a = aus();
        if (!a) return;
        a.insertAdjacentHTML("beforeend", zeile(z));
        a.parentElement.scrollTop = a.parentElement.scrollHeight;
      };
      const los = t => {
        if (!t.trim() || K.laeuft) return;
        K.alt.push(t);
        K.nr = K.alt.length;
        if (/^\s*(cls|clear)\s*$/i.test(t)) {
          K.zeilen.length = 0;
          aus().innerHTML = "";
          return;
        }
        schreib("C:\\>" + t, "eingabe");
        K.laeuft = true;
        w.querySelector(".nl-konsole").classList.add("laeuft");
        NETZ.befehl(L.n, g, t, schreib, () => {
          K.laeuft = false;
          L.fensterEl()?.querySelector(`.nl-konsole[data-g="${g.id}"]`)?.classList.remove("laeuft");
        });
        L.lauf();
      };
      w.onsubmit = e => {
        e.preventDefault();
        los(ein.value);
        ein.value = "";
      };
      w.onclick = e => {
        const c = e.target.closest("[data-c]");
        if (c) {
          const t = c.dataset.c;
          if (!t.endsWith(" ")) return los(t);
          ein.value = t;
          return ein.focus();
        }
        if (e.target.closest(".nl-konsole") && !String(getSelection())) ein.focus();
      };
      ein.onkeydown = e => {
        if (e.key != "ArrowUp" && e.key != "ArrowDown") return;
        e.preventDefault();
        K.nr = Math.max(0, Math.min(K.alt.length, K.nr + (e.key == "ArrowUp" ? -1 : 1)));
        ein.value = K.alt[K.nr] || "";
      };
      const k = w.querySelector(".nl-konsole");
      k.scrollTop = k.scrollHeight;
    },
    frisch() {},
  };

  /* ---------- Browser ---------- */
  R.browser = {
    name: "Browser",
    wann: g => A[g.art].ende && !/drucker|server/.test(g.art),
    html(g, L) {
      const B = ((L.browser ||= {})[g.id] ||= { adresse: "", zurueck: [] });
      const Z = L.s.lesezeichen || [];
      return `<form class="nl-adresszeile"><button type="button" data-zur aria-label="Zurück" ${B.zurueck.length ? "" : "disabled"}>←</button><input aria-label="Adresse der Webseite" value="${esc(B.adresse)}" placeholder="www." autocomplete="off" autocapitalize="off" autocorrect="off" spellcheck="false" inputmode="url" enterkeyhint="go"><button type="submit">Öffnen</button></form>${Z.length ? `<div class="nl-chips">${Z.map(z => `<button type="button" data-l="${esc(z)}">${esc(z)}</button>`).join("")}</div>` : ""}<div class="nl-stand" role="status"></div><div class="nl-seite"></div>`;
    },
    an(w, g, L) {
      const B = L.browser[g.id];
      const zeige = () => {
        const s = L.fensterEl()?.querySelector(".nl-seite");
        if (!s || L.wahl != g.id) return;
        L.fensterEl().querySelector(".nl-stand").textContent = B.stand || "";
        s.replaceChildren();
        if (B.fehler)
          s.innerHTML = `<div class="nl-fehlerseite"><b>Diese Seite öffnet sich nicht</b><p>${esc(B.fehler)}</p></div>`;
        else if (B.html != null)
          s.append(
            saeubern(B.html, q => {
              const t = Object.entries(L.n.g(B.server)?.dienste?.web?.seiten || {}).find(
                ([n]) => n == q.replace(/^\//, ""),
              )?.[1];
              const b = /^bild:([\w-]+)$/.exec(t || "");
              return b ? `bilder/netz/${b[1]}.svg${VERSION}` : "";
            }).seite,
          );
      };
      const oeffne = (adresse, merken = true) => {
        adresse = adresse.trim();
        if (!adresse) return;
        if (merken && B.adresse && B.adresse != adresse) B.zurueck.push(B.adresse);
        Object.assign(B, { adresse, html: null, fehler: "", stand: "" });
        const ein = w.querySelector("input");
        if (ein) ein.value = adresse;
        const schritt = (was, x) => {
          B.stand = {
            dns: `Ich suche die Adresse von ${x} …`,
            tcp: `Ich baue eine Verbindung zu ${x} auf …`,
            http: "Ich warte auf die Seite …",
          }[was];
          zeige();
        };
        L.n.hole(
          g,
          adresse,
          e => {
            B.stand = e.status
              ? `${e.status} ${e.status == 200 ? "OK" : "Nicht gefunden"}, Server ${e.ip}`
              : "";
            B.server = e.ip && L.n.geraete.find(x => L.n.eigene(x).includes(e.ip))?.id;
            if (e.status) B.html = e.html;
            else
              B.fehler =
                e.grund == "adresse"
                  ? "Das ist keine Adresse. Sie sieht zum Beispiel so aus: www.watt.riff"
                  : e.grund == "zeit"
                    ? "Der Server antwortet nicht."
                    : WARUM[e.grund];
            zeige();
            const z = L.fensterEl()?.querySelector("[data-zur]");
            if (z) z.disabled = !B.zurueck.length;
            L.getan({
              was: "seite",
              bei: g.name,
              adresse: adresse.replace(/^http:\/\//, "").replace(/\/$/, ""),
              status: e.status || 0,
              ok: !!e.ok,
            });
          },
          schritt,
        );
        L.lauf();
      };
      w.onsubmit = e => {
        e.preventDefault();
        document.activeElement?.blur();
        oeffne(w.querySelector("input").value);
      };
      w.onclick = e => {
        const a = e.target.closest("[data-ziel], a");
        if (a) {
          e.preventDefault();
          const z = a.dataset.ziel || "";
          if (!z) return;
          return oeffne(
            /^(http:\/\/)?[\w-]+(\.[\w-]+)+(\/|$)/.test(z) && !/^[\w-]+\.html?$/.test(z)
              ? z
              : B.adresse.replace(/^(http:\/\/)?([^/]+).*$/, "$1$2") + "/" + z.replace(/^\//, ""),
          );
        }
        const l = e.target.closest("[data-l]");
        if (l) return oeffne(l.dataset.l);
        if (e.target.closest("[data-zur]") && B.zurueck.length) oeffne(B.zurueck.pop(), false);
      };
      zeige();
    },
    frisch() {},
  };

  /* ---------- E-Mail ---------- */
  R.mail = {
    name: "E-Mail",
    wann: g => A[g.art].ende && !/drucker|server/.test(g.art),
    html(g, L) {
      const p = g.post;
      const M = ((L.mail ||= {})[g.id] ||= { seite: p.adresse && p.server ? "ein" : "konto" });
      const knopf = (s, t) =>
        `<button type="button" data-m="${s}" aria-pressed="${M.seite == s}">${t}</button>`;
      const eine = p.eingang[M.offen];
      return `<div class="nl-umschalt">${knopf("ein", `Eingang${p.eingang.length ? ` (${p.eingang.length})` : ""}`)}${knopf("neu", "Schreiben")}${knopf("konto", "Konto")}</div>${
        M.seite == "konto"
          ? `<div class="nl-felder">${feld("Meine E-Mail-Adresse", "adresse", p.adresse, 'inputmode="email" placeholder="name@…"')}${feld("Mein Mailserver", "server", p.server, 'inputmode="url" placeholder="mail.…"')}</div>`
          : M.seite == "neu"
            ? `<form class="nl-brief">${feld("An", "an", M.an || "", 'inputmode="email"')}${feld("Betreff", "betreff", M.betreff || "")}<textarea data-f="text" aria-label="Text" rows="4">${esc(M.text || "")}</textarea><button type="submit" class="nl-knopf">Abschicken</button></form>`
            : eine
              ? `<div class="nl-post"><button type="button" data-zu>← Alle Mails</button><p>Von <b>${esc(eine.von)}</b><br>Betreff: <b>${esc(eine.betreff)}</b></p><div>${esc(eine.text).replace(/\n/g, "<br>")}</div></div>`
              : `<button type="button" class="nl-knopf" data-ab>Post abholen</button><div class="nl-eingang">${p.eingang.map((m, i) => `<button type="button" data-o="${i}"><b>${esc(m.von)}</b><span>${esc(m.betreff)}</span></button>`).join("") || "<p>Noch keine Post.</p>"}</div>`
      }<p class="nl-meld" role="status">${M.meld || ""}</p>`;
    },
    an(w, g, L) {
      const M = L.mail[g.id],
        p = g.post;
      const melde = (t, art = "") => {
        M.meld = t;
        const m = L.wahl == g.id && L.fensterEl()?.querySelector(".nl-meld");
        if (m) ((m.textContent = t), (m.className = "nl-meld " + art));
      };
      const warum = x =>
        ({
          einrichten: "Trag erst unter „Konto“ deine Adresse und deinen Mailserver ein.",
          anschrift: "Die Adresse des Empfängers stimmt nicht. Sie braucht ein @.",
          postfach: "Auf dem Server gibt es kein Postfach mit deinem Namen.",
        })[x.grund] ||
        x.text ||
        WARUM[x.grund] ||
        "Der Mailserver antwortet nicht.";
      w.oninput = e => M.seite == "neu" && (M[e.target.dataset.f] = e.target.value);
      w.onchange = e => {
        const f = e.target.dataset.f;
        if (M.seite != "konto" || !f) return;
        L.tu(() => (p[f] = e.target.value.trim().toLowerCase()));
        melde("Übernommen.", "gut");
      };
      w.onsubmit = e => {
        e.preventDefault();
        const post = { an: (M.an || "").trim(), betreff: M.betreff || "", text: M.text || "" };
        melde("Die Mail ist unterwegs zu deinem Mailserver …");
        L.n.mailSenden(g, post, x => {
          if (x.ok) Object.assign(M, { an: "", betreff: "", text: "", seite: "ein" });
          if (L.wahl == g.id && x.ok) L.fenster();
          melde(x.ok ? "Dein Mailserver hat sie angenommen." : warum(x), x.ok ? "gut" : "schlecht");
          L.getan({ was: "mail", bei: g.name, an: post.an.toLowerCase(), ok: x.ok });
        });
        L.lauf();
      };
      w.onclick = e => {
        const k = e.target.closest("button");
        if (!k) return;
        if (k.dataset.m) Object.assign(M, { seite: k.dataset.m, offen: undefined, meld: "" });
        else if (k.dataset.o) M.offen = +k.dataset.o;
        else if ("zu" in k.dataset) M.offen = undefined;
        else if ("ab" in k.dataset) {
          melde("Ich frage beim Mailserver nach …");
          L.n.mailAbholen(g, x => {
            if (L.wahl == g.id && x.ok) L.fenster();
            melde(
              x.ok
                ? x.neue.length
                  ? `${x.neue.length} neue ${x.neue.length == 1 ? "Mail" : "Mails"}.`
                  : "Nichts Neues."
                : warum(x),
              x.ok ? "gut" : "schlecht",
            );
            L.getan({ was: "post", bei: g.name, neue: x.neue?.length || 0, ok: x.ok });
          });
          return L.lauf();
        } else return;
        L.fenster();
      };
    },
    frisch() {},
  };

  /* ---------- Dienste eines Servers ---------- */
  const DIENST = {
    dhcp: {
      name: "DHCP: Adressen verteilen",
      html: d =>
        `<div class="nl-felder">${feld("von", "von", d.von, 'data-ip inputmode="decimal"')}${feld("bis", "bis", d.bis, 'data-ip inputmode="decimal"')}${feld("Netzmaske", "maske", d.maske, 'data-ip inputmode="decimal"')}${feld("Standardgateway", "gateway", d.gateway, 'data-ip inputmode="decimal"')}${feld("DNS-Server", "dns", d.dns, 'data-ip inputmode="decimal"')}</div>${Object.keys(d.vergeben || {}).length ? `<p>Vergeben: ${Object.values(d.vergeben).map(esc).join(", ")}</p>` : ""}`,
      fehler(d, g, L) {
        const ip = L.n.eigene(g);
        if (NETZ.zahl(d.von) == null || NETZ.zahl(d.bis) == null)
          return "Trag die erste und die letzte Adresse ein, die verteilt werden darf.";
        if (NETZ.zahl(d.bis) < NETZ.zahl(d.von)) return "„bis“ muss größer sein als „von“.";
        if (!ip.some(x => NETZ.gleichesNetz(x, d.von, d.maske)))
          return "Die Adressen müssen im selben Netz liegen wie dieses Gerät.";
        return "";
      },
    },
    dns: {
      name: "DNS: Namen kennen",
      html: d =>
        `<p>Oben steht der Name, darunter, was dazugehört.</p><ul class="nl-dns">${[...d.liste, { name: "", art: "A", wert: "" }].map((z, i) => `<li><input data-d="${i}.name" aria-label="Name" value="${esc(z.name)}" ${i == d.liste.length ? 'placeholder="neuer Name"' : ""} autocapitalize="off" autocorrect="off" spellcheck="false"><select data-d="${i}.art" aria-label="Art des Eintrags" title="A: IP-Adresse, CNAME: anderer Name, MX: Mailserver">${["A", "MX", "CNAME"].map(a => `<option ${z.art == a ? "selected" : ""}>${a}</option>`).join("")}</select><input data-d="${i}.wert" aria-label="gehört zu" value="${esc(z.wert)}" ${i == d.liste.length ? 'placeholder="Adresse"' : ""} autocapitalize="off" autocorrect="off" spellcheck="false">${i < d.liste.length ? `<button type="button" data-raus="${i}" aria-label="Eintrag löschen">×</button>` : ""}</li>`).join("")}</ul>`,
      fehler: d =>
        d.liste.some(z => z.name && z.art == "A" && NETZ.zahl(z.wert) == null)
          ? "Zu einem Eintrag der Art A gehört eine IP-Adresse."
          : "",
    },
    web: {
      name: "Webserver: Seiten anbieten",
      html: (d, L) => {
        const n = (L.datei =
          d.seiten[L.datei] != null ? L.datei : Object.keys(d.seiten).find(x => /html?$/.test(x)) || "");
        return `<div class="nl-chips">${Object.keys(d.seiten)
          .map(
            x => `<button type="button" data-datei="${esc(x)}" aria-pressed="${x == n}">${esc(x)}</button>`,
          )
          .join(
            "",
          )}<button type="button" data-neu>+ Seite</button></div>${/^bild:/.test(d.seiten[n] || "") ? '<p>Das ist ein Bild. Auf einer Seite zeigst du es so: <code>&lt;img src="' + esc(n) + '"&gt;</code></p>' : `<textarea data-seite rows="7" aria-label="Inhalt von ${esc(n)}" spellcheck="false">${esc(d.seiten[n] || "")}</textarea>`}`;
      },
      fehler: () => "",
    },
    mail: {
      name: "Mailserver: Postfächer",
      html: d =>
        `<div class="nl-felder">${feld("Was steht hinter dem @?", "domain", d.domain, 'inputmode="url"')}${feld("Postfächer (mit Komma getrennt)", "konten", d.konten.map(k => k.name).join(", "))}</div>`,
      fehler: d =>
        !d.domain
          ? "Trag ein, was in den Mail-Adressen hinter dem @ steht."
          : !d.konten.length
            ? "Es gibt noch kein Postfach."
            : "",
    },
  };
  R.dienste = {
    name: "Dienste",
    wann: (g, L) => !!g.dienste && (g.art == "server" || !L.s.dienste || L.s.dienste.includes("dhcp")),
    html(g, L) {
      const D = Object.keys(DIENST).filter(d => g.dienste[d] && (!L.s.dienste || L.s.dienste.includes(d)));
      const offen = (L.dienst = D.includes(L.dienst) ? L.dienst : D.find(d => g.dienste[d].an) || D[0]);
      return D.map(
        d =>
          `<section class="nl-dienst ${d == offen ? "nl-da" : ""}" data-d1="${d}"><header>${schalter(g.dienste[d].an, "", d)}<button type="button" data-auf="${d}" aria-expanded="${d == offen}">${DIENST[d].name}</button></header>${d == offen ? `<div>${DIENST[d].html(g.dienste[d], L)}<p class="nl-meld" role="status"></p></div>` : ""}</section>`,
      ).join("");
    },
    an(w, g, L) {
      punkte(w);
      const offen = L.dienst,
        d = g.dienste[offen];
      const melde = () => {
        const m = w.querySelector(".nl-meld");
        const f = DIENST[offen].fehler(d, g, L);
        m.textContent = f || (d.an ? "Der Dienst läuft." : "Jetzt fehlt nur noch der Schalter.");
        m.className = "nl-meld " + (f ? "schlecht" : d.an ? "gut" : "");
      };
      w.onclick = e => {
        const k = e.target.closest("button");
        if (!k) return;
        const x = k.dataset;
        if (x.s) {
          L.tu(() => (g.dienste[x.s].an = !g.dienste[x.s].an));
          L.dienst = x.s;
          L.fenster();
          const n = L.fensterEl();
          const f = DIENST[x.s].fehler(g.dienste[x.s], g, L);
          const m = n.querySelector(".nl-meld");
          if (m)
            ((m.textContent = f || (g.dienste[x.s].an ? "Der Dienst läuft." : "Der Dienst ist aus.")),
              (m.className = "nl-meld " + (f ? "schlecht" : g.dienste[x.s].an ? "gut" : "")));
          return;
        }
        if (x.auf) ((L.dienst = x.auf), L.fenster());
        else if (x.raus) (L.tu(() => d.liste.splice(+x.raus, 1)), L.fenster());
        else if (x.datei) ((L.datei = x.datei), L.fenster());
        else if ("neu" in x) {
          let n = 2;
          while (d.seiten[`seite${n}.html`] != null) n++;
          L.tu(
            () =>
              (d.seiten[(L.datei = `seite${n}.html`)] =
                `<h1>Seite ${n}</h1>\n<p><a href="index.html">Zurück</a></p>`),
          );
          L.fenster();
        }
      };
      w.oninput = e => {
        if ("seite" in e.target.dataset) ((d.seiten[L.datei] = e.target.value), L.pruefeBald());
      };
      w.onkeydown = e => e.key == "Enter" && e.target.matches("input") && e.target.blur();
      w.onchange = e => {
        const t = e.target;
        if (t.dataset.d) {
          const [i, f] = t.dataset.d.split(".");
          L.tu(() => {
            if (!d.liste[i]) d.liste[i] = { name: "", art: "A", wert: "" };
            d.liste[i][f] =
              f == "art"
                ? t.value
                : t.value
                    .trim()
                    .toLowerCase()
                    .replace(/^http:\/\//, "")
                    .replace(/\/$/, "");
            d.liste = d.liste.filter(z => z.name || z.wert);
          });
          // Ist die letzte Zeile gefüllt, kommt eine neue leere dazu
          const z = d.liste[i];
          if (z?.name && z?.wert) {
            const n = document.activeElement?.dataset?.d;
            L.fenster();
            if (n) L.fensterEl().querySelector(`[data-d="${n}"]`)?.focus();
          }
          return melde();
        }
        const f = t.dataset.f;
        if (!f) return;
        L.tu(() => {
          if (f == "konten") {
            const alt = d.konten;
            d.konten = t.value
              .split(/[,;\s]+/)
              .map(n => n.trim().toLowerCase().replace(/@.*$/, ""))
              .filter(Boolean)
              .map(name => alt.find(k => k.name == name) || { name, post: [] });
          } else
            d[f] =
              f == "domain"
                ? t.value.trim().toLowerCase().replace(/^@/, "")
                : f == "maske" && /^\/?\d{1,2}$/.test(t.value.trim())
                  ? NETZ.maskeText(NETZ.laenge(t.value))
                  : t.value.trim();
          if (offen == "dhcp") d.vergeben = {};
        });
        if (f == "maske") t.value = d.maske;
        melde();
      };
    },
    frisch() {},
  };

  /* ---------- Tabellen: Was hat der Switch gelernt, welche Wege kennt der Router? ---------- */
  R.tabelle = {
    name: "Tabelle",
    wann: g => g.art == "switch" || A[g.art].router,
    html(g, L) {
      if (g.art == "switch") {
        const Z = [...g.r.tabelle];
        const wem = mac => L.n.geraete.find(x => x.karten.some(k => k.mac == mac))?.name || "?";
        return `<p>Hinter welchem Anschluss steckt welche MAC-Adresse? Das lernt der Switch beim Zuhören.</p>${
          Z.length
            ? `<table class="nl-tab"><thead><tr><th>Anschluss</th><th>MAC-Adresse</th><th>Das ist</th></tr></thead><tbody>${Z.sort(
                (a, b) => a[1] - b[1],
              )
                .map(
                  ([m, p]) => `<tr><td>${+p + 1}</td><td><code>${m}</code></td><td>${esc(wem(m))}</td></tr>`,
                )
                .join("")}</tbody></table>`
            : "<p><b>Noch leer.</b> Schick etwas durch den Switch, zum Beispiel einen ping.</p>"
        }`;
      }
      const Z = L.n.routen(g);
      const woher = { direkt: "direkt", selbst: "von Hand", gelernt: "gelernt", standard: "alles andere" };
      return `<table class="nl-tab"><thead><tr><th>Zielnetz</th><th>weiter an</th><th></th></tr></thead><tbody>${Z.map(r => `<tr><td><code>${NETZ.text(r.netz)}/${r.l}</code></td><td>${r.ueber ? `<code>${r.ueber}</code>` : `Anschluss ${r.i + 1}`}</td><td><small>${woher[r.art]}</small></td></tr>`).join("") || '<tr><td colspan="3">Der Router kennt noch kein Netz. Gib ihm Adressen und steck Kabel an.</td></tr>'}</tbody></table>
        ${(L.s.felder || FELDER).includes("weiter") ? `${schalter(g.auto, "Mit anderen Routern Wege austauschen", "auto")}<fieldset class="nl-port"><legend>Weg von Hand eintragen</legend>${feld("Zielnetz", "netz", "", 'data-ip inputmode="decimal"')}${feld("Netzmaske", "maske", "", 'data-ip inputmode="decimal"')}${feld("weiter an Router", "ueber", "", 'data-ip inputmode="decimal"')}<button type="button" class="nl-knopf" data-neu>Eintragen</button></fieldset>${g.routen.map((r, i) => `<p class="nl-route"><code>${esc(r.netz)} /${NETZ.laenge(r.maske)} → ${esc(r.ueber)}</code> <button type="button" data-raus="${i}" aria-label="Weg löschen">×</button></p>`).join("")}<p class="nl-meld" role="status"></p>` : ""}`;
    },
    an(w, g, L) {
      punkte(w);
      L.getan({
        was: "tabelle",
        bei: g.name,
        voll: g.art == "switch" ? g.r.tabelle.size : L.n.routen(g).length,
      });
      w.onclick = e => {
        const k = e.target.closest("button");
        if (!k) return;
        if (k.dataset.s == "auto") L.tu(() => (g.auto = !g.auto));
        else if (k.dataset.raus) L.tu(() => g.routen.splice(+k.dataset.raus, 1));
        else if ("neu" in k.dataset) {
          const [netz, maske, ueber] = ["netz", "maske", "ueber"].map(f =>
            w.querySelector(`[data-f="${f}"]`).value.trim(),
          );
          const l = NETZ.laenge(maske);
          const fehler =
            NETZ.zahl(netz) == null || NETZ.zahl(ueber) == null
              ? "Zielnetz und Router brauchen eine IP-Adresse."
              : l == null
                ? "Die Netzmaske stimmt nicht."
                : !g.karten.some(k => k.ip && NETZ.gleichesNetz(ueber, k.ip, k.maske))
                  ? "Der nächste Router muss in einem Netz liegen, an dem dieser Router selbst hängt."
                  : "";
          if (fehler) return void (w.querySelector(".nl-meld").textContent = fehler);
          L.tu(() =>
            g.routen.push({ netz: NETZ.text(NETZ.netzVon(netz, l)), maske: NETZ.maskeText(l), ueber }),
          );
        } else return;
        L.fenster();
      };
    },
  };

  /* ---------- Mitschrift: alles, was über dieses Gerät lief ---------- */
  R.mitschrift = {
    name: "Mitschrift",
    wann: g => !A[g.art].verteiler,
    html(g, L) {
      const Z = g.r.log.slice(-60);
      return Z.length
        ? `<p>Tippe auf eine Zeile, dann siehst du hinein. <button type="button" data-leer>Leeren</button></p><table class="nl-tab nl-log"><thead><tr><th>Nr.</th><th>von → an</th><th>Protokoll</th><th>Was wird gesagt?</th></tr></thead><tbody>${Z.map(
            (z, i) => {
              const l = NETZ.lies(z.rahmen);
              return `<tr tabindex="0" data-i="${g.r.log.length - Z.length + i}"><td>${g.r.log.length - Z.length + i + 1}</td><td><code>${esc(l.von)}</code><br>→ <code>${esc(l.an)}</code></td><td><b style="background:${l.farbe}">${l.prot}</b></td><td>${esc(l.was)}</td></tr>`;
            },
          ).join("")}</tbody></table>`
        : "<p>Hier steht jedes Paket, das dieses Gerät verschickt oder bekommt. Noch ist nichts passiert.</p>";
    },
    an(w, g, L) {
      const t = w.querySelector("table");
      if (t) w.scrollTop = w.scrollHeight;
      const auf = e => {
        const z = e.target.closest("[data-i]");
        if (z) L.lupe(g.r.log[+z.dataset.i].rahmen);
      };
      w.onclick = e => {
        if (e.target.closest("[data-leer]")) {
          g.r.log.length = 0;
          return L.fenster();
        }
        auf(e);
      };
      w.onkeydown = e => e.key == "Enter" && auf(e);
    },
  };
  NETZ.saeubern = saeubern;
}
