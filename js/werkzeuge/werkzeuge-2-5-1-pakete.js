/* Die Spiele von Modul 2.5.1 (Meer Netz!), zweiter Teil: alles, was mit Paketen zu tun hat. NETZSPIEL steht in
   werkzeuge-2-5-1.js, das Aussehen in css/annette-werkzeuge.css.

   duswitch   Du bist der Switch: An welche Anschlüsse geht das Paket?
              { tiere: [["Ada", "ada", "0A"], …], pakete: [{ von: 0, an: 1 | "alle", satz }] }, gezählt ab 0
   durouter   Du bist der Router: Durch welchen Ausgang muss das Paket?
              { ausgaenge: [{ name, netz: "192.168.1.0", maske: "255.255.255.0", bild: "klaas" }], standard: 2,
                pakete: [{ an: "10.0.0.7", ttl: 5, satz }] }. standard: Ausgang für alles Unbekannte, sonst wird es weggeworfen
   umschlag   eine Anfrage in vier Umschläge packen, unterwegs lesen und beim Empfänger auspacken. { stufen: [...] } siehe unten
   kacheln    dasselbe Bild mit UDP und mit TCP schicken, danach entscheiden
              { bild: "krake", faelle: [["Videoanruf", "UDP", "Grund"], …] } */

/* ---------- Du bist der Switch ---------- */
SPIELKASTEN("nz", "duswitch", {
  titel: "Du bist der Switch",
  tipps: () => [
    "Jedes Paket verrät, von wem es kommt. Den Absender und seinen Anschluss schreibt die Tabelle für dich auf.",
    "Steht das Ziel schon in der Tabelle, schickst du das Paket nur an diesen einen Anschluss.",
    "Steht es nicht darin oder geht es an alle, schickst du es an alle Anschlüsse, nur nicht dorthin zurück, wo es herkam.",
  ],
  bau(el, d, gut, k) {
    const T = d.tiere,
      R = d.pakete;
    let i = 0,
      fehler = 0;
    const kennt = new Map();
    el.innerHTML = `<div class="nz-schalt"><div class="nz-feld"><div class="nz-tiere">${T.map(([n, bild, m], j) => `<button type="button" data-p="${j}" aria-pressed="false"><img src="${NETZSPIEL.kopf(bild)}" alt=""><b>${n}</b><code>${m}</code><i>${j + 1}</i></button>`).join("")}</div><div class="nz-kasten"><img src="${NETZSPIEL.kopf("sven")}" alt=""><div class="nz-post" role="status"></div></div></div><div class="nz-merk"><b>Svens Tabelle</b><table><thead><tr><th>MAC-Adresse</th><th>Anschluss</th></tr></thead><tbody></tbody></table></div></div><div class="nz-knopfzeile"><button type="button" class="nz-pruef">Weiterschicken</button></div>${k.fuss(R.length, "")}`;
    const q = s => el.querySelector(s);
    const P = [...el.querySelectorAll("[data-p]")];
    const tabelle = neu =>
      (q("tbody").innerHTML =
        [...kennt]
          .map(
            ([j, p]) =>
              `<tr class="${j == neu ? "neu" : ""}"><td><code>${T[j][2]}</code></td><td>${p + 1}</td></tr>`,
          )
          .join("") || '<tr><td colspan="2">noch leer</td></tr>');
    const runde = () => {
      const r = R[i];
      const neu = !kennt.has(r.von);
      kennt.set(r.von, r.von);
      tabelle(neu ? r.von : -1);
      const alle = r.an == "alle" || !kennt.has(r.an);
      const soll = new Set(alle ? T.map((_, j) => j).filter(j => j != r.von) : [r.an]);
      q(".nz-post").innerHTML =
        `<p>von <code>${T[r.von][2]}</code></p><p>an <code>${r.an == "alle" ? "FF, an alle" : T[r.an][2]}</code></p>`;
      P.forEach((b, j) => {
        b.setAttribute("aria-pressed", false);
        b.className = j == r.von ? "von" : "";
        b.disabled = j == r.von;
      });
      q(".nz-pruef").hidden = false;
      k.melde(
        `Ein Paket kommt an Anschluss ${r.von + 1} herein. ${neu ? `Sven merkt sich: ${T[r.von][2]} steckt an ${r.von + 1}.` : "Den Absender kennt Sven schon."} Wohin schickst du es?`,
      );
      q(".nz-tiere").onclick = e => {
        const b = e.target.closest("[data-p]");
        if (b && !b.disabled) b.setAttribute("aria-pressed", b.getAttribute("aria-pressed") != "true");
      };
      q(".nz-pruef").onclick = () => {
        const wahl = P.map((b, j) => (b.getAttribute("aria-pressed") == "true" ? j : -1)).filter(j => j >= 0);
        if (!wahl.length) return k.melde("Tippe erst die Anschlüsse an, zu denen das Paket soll.");
        if (wahl.length != soll.size || wahl.some(j => !soll.has(j))) {
          fehler++;
          return k.melde(
            r.an == "alle"
              ? "FF heißt: an alle. Also an jeden Anschluss außer dem, von dem das Paket kam."
              : alle
                ? `Steht ${T[r.an][2]} schon in der Tabelle? Nein. Dann muss das Paket an alle anderen.`
                : `${T[r.an][2]} steht in der Tabelle. Dann reicht ein einziger Anschluss.`,
            "nein",
          );
        }
        q(".nz-tiere").onclick = null;
        q(".nz-pruef").hidden = true;
        P.forEach((b, j) => soll.has(j) && b.classList.add(r.an == "alle" || j == r.an ? "ja" : "egal"));
        k.stand(++i);
        const satz =
          r.satz ||
          (alle
            ? r.an == "alle"
              ? "Rundrufe gehen immer an alle."
              : `Nur ${T[r.an][0]} nimmt das Paket an. Die anderen werfen es weg.`
            : `Direkt zu ${T[r.an][0]}. Die anderen merken gar nichts davon.`);
        if (i < R.length) {
          k.melde(satz, "ja");
          return k.weiter("Nächstes Paket", runde);
        }
        k.melde(`${satz} ${k.sterne(1 - fehler / R.length)}`, "ja");
        gut();
      };
    };
    runde();
  },
});

/* ---------- Du bist der Router ---------- */
SPIELKASTEN("nz", "durouter", {
  titel: "Du bist der Router",
  tipps: () => [
    "Vergleiche die Ziel-Adresse mit den Netzen an den Ausgängen. Wo in der Maske 255 steht, müssen die Zahlen gleich sein.",
    "Passt kein Netz, geht das Paket zum Standardgateway. Gibt es keines, wirft der Router es weg.",
    "Jeder Router zieht von der TTL eins ab. Kommt ein Paket mit TTL 1 an, ist danach nichts mehr übrig: wegwerfen.",
  ],
  bau(el, d, gut, k) {
    const A = d.ausgaenge,
      R = d.pakete;
    let i = 0,
      fehler = 0;
    el.innerHTML = `<div class="nz-weiche"><div class="nz-ruth"><img src="bilder/figuren/ruth.svg" alt=""><div class="nz-brief"></div></div><div class="nz-wege">${A.map((a, j) => `<button type="button" data-a="${j}"><img src="${NETZSPIEL.kopf(a.bild)}" alt=""><span><b>${a.name}</b>${a.netz ? `<code>${a.netz}</code><code>${a.maske}</code>` : "<small>Standardgateway: alles andere</small>"}</span></button>`).join("")}<button type="button" data-a="-1" class="nz-fort"><span><b>Wegwerfen</b><small>und dem Absender Bescheid geben</small></span></button></div></div>${k.fuss(R.length, "")}`;
    const q = s => el.querySelector(s);
    const runde = () => {
      const r = R[i],
        ttl = r.ttl ?? 64;
      let soll = A.findIndex(a => a.netz && NETZSPIEL.gleich(r.an, a.netz, a.maske));
      if (soll < 0) soll = A.findIndex(a => !a.netz);
      const tot = ttl <= 1;
      if (tot) soll = -1;
      const b = q(".nz-brief");
      b.className = "nz-brief";
      b.innerHTML = `<small>an</small><b>${r.an}</b><small>TTL ${ttl}</small>`;
      k.melde("Durch welchen Ausgang muss dieses Paket?");
      q(".nz-wege").onclick = e => {
        const w = e.target.closest("[data-a]");
        if (!w) return;
        const a = +w.dataset.a;
        if (a != soll) {
          fehler++;
          NETZSPIEL.wackel(b);
          return k.melde(
            tot
              ? "Schau auf die TTL. Ruth zieht eins ab, und dann ist nichts mehr übrig."
              : a == -1
                ? "Nicht wegwerfen! Für dieses Ziel gibt es einen Ausgang."
                : soll == -1
                  ? "Dieses Netz kennt Ruth nicht, und ein Standardgateway hat sie nicht."
                  : A[a].netz
                    ? `Vergleiche ${r.an} mit ${A[a].netz}. Im Netzteil ist etwas verschieden.`
                    : "Für dieses Netz hat Ruth einen eigenen Ausgang.",
            "nein",
          );
        }
        q(".nz-wege").onclick = null;
        b.classList.add(a < 0 ? "futsch" : "los");
        if (a >= 0) b.querySelector("small:last-child").textContent = `TTL ${ttl - 1}`;
        k.stand(++i);
        const satz =
          r.satz ||
          (a < 0
            ? "Weg damit. Der Absender bekommt eine Meldung."
            : `Weiter zu „${A[a].name}“, mit TTL ${ttl - 1}.`);
        if (i < R.length) {
          k.melde(satz, "ja");
          return k.weiter("Nächstes Paket", runde);
        }
        k.melde(`${satz} ${k.sterne(1 - fehler / R.length)}`, "ja");
        gut();
      };
    };
    runde();
  },
});

/* ---------- Umschlag im Umschlag ----------
   stufen: [{ ort: "ada" | "sven" | "ruth" | "muschel", t: "Frage", wahl: ["*richtig", "falsch"], dann: f }]
   dann ändert den Umschlag: "+n" packt Schicht n dazu, "-n" packt sie aus, "neu" schreibt außen eine neue MAC-Adresse */
SPIELKASTEN("nz", "umschlag", {
  titel: "Umschlag im Umschlag",
  tipps: () => [
    "Beim Einpacken geht es von innen nach außen: Anwendung, Transport, Internet, Netzzugang.",
    "Port: welches Programm? IP-Adresse: welches Gerät am Ende der Reise? MAC-Adresse: welches Gerät ist das nächste?",
    "Ein Switch liest nur den äußersten Umschlag. Ein Router öffnet ihn, liest die IP-Adresse und packt neu ein. Erst der Server packt alles aus.",
  ],
  bau(el, d, gut, k) {
    const S = d.stufen,
      H = d.schichten;
    let i = 0,
      fehler = 0,
      da = [],
      mac = H[3][2];
    const ORTE = d.orte;
    el.innerHTML = `<div class="nz-reise">${ORTE.map(([b, n]) => `<div><img src="${b.includes("/") ? b : NETZSPIEL.kopf(b)}" alt=""><b>${n}</b></div>`).join("")}<i></i></div><div class="nz-pack"><div class="nz-brief2"></div><div class="nz-frage"><p></p><div class="nz-wahl"></div></div></div>${k.fuss(S.length, "")}`;
    const q = s => el.querySelector(s);
    const male = neu => {
      const bau = n => {
        const j = da[n];
        if (j == null) return "";
        return `<div class="h${j}${j == neu ? " neu" : ""}"><span><b>${H[j][0]}</b> ${H[j][1]}</span><code>${j == 3 ? mac : H[j][2]}</code>${bau(n - 1)}</div>`;
      };
      q(".nz-brief2").innerHTML = bau(da.length - 1) || '<p class="leer">Hier entsteht die Nachricht.</p>';
    };
    const runde = () => {
      const r = S[i];
      q(".nz-reise i").style.left = ((r.ort + 0.5) / ORTE.length) * 100 + "%";
      el.querySelectorAll(".nz-reise div").forEach((x, j) => x.classList.toggle("hier", j == r.ort));
      q(".nz-frage p").innerHTML = r.t;
      q(".nz-wahl").innerHTML = k
        .misch(r.wahl)
        .map(w => `<button type="button" data-r="${w[0] == "*" ? 1 : ""}">${w.replace(/^\*/, "")}</button>`)
        .join("");
      k.melde(r.ort ? "" : "Pack die Nachricht ein.");
      q(".nz-wahl").onclick = e => {
        const b = e.target.closest("button");
        if (!b || b.disabled) return;
        b.disabled = true;
        if (!b.dataset.r) {
          fehler++;
          b.classList.add("nein");
          return k.melde(r.nein || "Das steht auf einem anderen Umschlag.", "nein");
        }
        b.classList.add("ja");
        q(".nz-wahl").onclick = null;
        let neu = -1;
        for (const t of [].concat(r.dann || [])) {
          if (t[0] == "+") da.push((neu = +t[1]));
          else if (t[0] == "-") da = da.filter(j => j != +t[1]);
          else ((mac = t), (neu = 3));
        }
        male(neu);
        k.stand(++i);
        if (i < S.length) {
          k.melde(r.satz || "Richtig!", "ja");
          k.passt();
          return k.weiter("Weiter", runde);
        }
        k.melde(`${r.satz} ${k.sterne(1 - fehler / S.length)}`, "ja");
        gut();
      };
      k.passt();
    };
    male();
    runde();
  },
});

/* ---------- Zwölf Kacheln: TCP oder UDP ---------- */
SPIELKASTEN("nz", "kacheln", {
  titel: "TCP oder UDP?",
  tipps: () => [
    "UDP schickt alles los und fragt nicht nach. TCP nummeriert, wartet auf Quittungen und schickt Verlorenes noch einmal.",
    "Frag dich: Ist es schlimmer, wenn ein Stück fehlt, oder wenn es zu spät kommt?",
    "Dateien, Webseiten und Mails müssen vollständig sein. Bei einem Anruf nützt dir ein Wort nichts mehr, das drei Sekunden zu spät kommt.",
  ],
  bau(el, d, gut, k) {
    const F = d.faelle;
    const N = 12,
      weg = new Set(d.weg || [2, 7, 9]);
    let war = { UDP: false, TCP: false },
      i = 0,
      fehler = 0;
    el.innerHTML = `<div class="nz-sendung">${["UDP", "TCP"].map(a => `<section data-a="${a}"><div class="nz-kacheln">${Array.from({ length: N }, (_, j) => `<i style="background-image:url(bilder/netz/${d.bild}.svg);background-position:${(j % 4) * 33.333}% ${Math.floor(j / 4) * 50}%"></i>`).join("")}</div><button type="button">Mit ${a} schicken</button><p role="status">&nbsp;</p></section>`).join("")}</div><div class="nz-faelle" hidden><p></p><div class="nz-wahl"><button type="button" data-w="TCP">TCP</button><button type="button" data-w="UDP">UDP</button></div></div>${k.fuss(F.length, "")}`;
    const q = s => el.querySelector(s);
    k.melde("Schick das Bild auf beide Arten durch eine Leitung, in der manchmal etwas verloren geht.");
    const schicke = (sek, art) => {
      const K = [...sek.querySelectorAll("i")],
        p = sek.querySelector("p"),
        b = sek.querySelector("button");
      b.disabled = true;
      K.forEach(x => (x.className = ""));
      const plan = [];
      for (let j = 0; j < N; j++) plan.push([j, !weg.has(j)]);
      if (art == "TCP") for (const j of weg) plan.push([j, true, true]);
      let n = 0;
      const schritt = () => {
        if (n == plan.length) {
          p.textContent =
            art == "UDP"
              ? `${N} Pakete geschickt, ${N - weg.size} angekommen. Nach den Lücken fragt niemand.`
              : `${plan.length} Pakete geschickt, alle ${N} Teile sind da. Es hat etwas länger gedauert.`;
          b.disabled = false;
          b.textContent = "Noch einmal";
          war[art] = true;
          if (war.UDP && war.TCP && q(".nz-faelle").hidden) {
            k.melde("Siehst du den Unterschied?");
            k.weiter("Jetzt entscheidest du", faelle);
          }
          return;
        }
        const [j, da, nochmal] = plan[n++];
        K[j].className = da ? "da" : "fehlt";
        p.textContent = nochmal
          ? `Teil ${j + 1} fehlt noch. TCP schickt es noch einmal.`
          : da
            ? `Teil ${j + 1} ist da${art == "TCP" ? " und wird quittiert" : ""}.`
            : `Teil ${j + 1} ging verloren.`;
        k.warte(art == "UDP" ? 170 : nochmal ? 620 : 250, schritt);
      };
      schritt();
    };
    q(".nz-sendung").onclick = e => {
      const s = e.target.closest("section");
      if (s && e.target.closest("button")) schicke(s, s.dataset.a);
    };
    const faelle = () => {
      q(".nz-faelle").hidden = false;
      el.querySelector(".nz-sendung").classList.add("klein");
      frage();
      k.passt();
    };
    const frage = () => {
      const [t, soll, grund] = F[i];
      q(".nz-faelle p").innerHTML = t;
      el.querySelectorAll(".nz-faelle button").forEach(b => ((b.disabled = false), (b.className = "")));
      k.melde("Was nimmst du?");
      q(".nz-faelle .nz-wahl").onclick = e => {
        const b = e.target.closest("button");
        if (!b || b.disabled) return;
        if (b.dataset.w != soll) {
          fehler++;
          b.disabled = true;
          b.className = "nein";
          return k.melde(
            "Überleg noch einmal: Muss hier alles ankommen, oder muss es schnell gehen?",
            "nein",
          );
        }
        b.className = "ja";
        q(".nz-faelle .nz-wahl").onclick = null;
        k.stand(++i);
        if (i < F.length) {
          k.melde(grund, "ja");
          return k.weiter("Weiter", frage);
        }
        k.melde(`${grund} ${k.sterne(1 - fehler / F.length)}`, "ja");
        gut();
      };
    };
  },
});
