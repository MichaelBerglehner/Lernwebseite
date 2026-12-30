/* Spiele: Modul 1.6 Einführung in die Tabellenkalkulation (Die Bienen-AG). Alles läuft nur im Browser, nichts wird
   gespeichert oder verschickt. Gerechnet und geübt wird in Excel, die Spiele zeigen vorher, worum es geht.

   Schritt { art: "spiel", name: "wiese", daten: {...} }. Ein Spiel zählt als Aufgabe, wenn alles gelöst ist:
   wiese     Zellen nach ihrer Adresse finden. sp und ze: Zahl der Spalten und Zeilen
             runden: { art: "klick", ziel: "C4", t: "Krokus" }        eine Zelle anklicken
                     { art: "lies", ziel: "F2", sonst: ["B6", …] }     die Adresse einer Blume auswählen
                     { art: "bereich", ziel: "B2:D3" }                 erste und letzte Zelle anklicken
                     { art: "formel", ziel: "B2:B4;D1", t: "=SUMME(B2:B4;D1)" }  alle Zellen anklicken, die gemeint sind
             werte: [[4, 6, …], …]  Zahlen in den Zellen, nur für formel
   ziehen    Eine Reihe mit dem Ausfüllkästchen fortsetzen
             aufgaben: { start: ["5", "10"], zeig: 2 }  start: Startwerte, zeig: wie viele davon man markieren muss
   fluss     Ein Datenflussdiagramm bauen und die Formel dazu finden
             aufgaben: { t, ein: [[Name, Zelle, Wert], …], ops: ["mal"], aus: [Name, Zelle, Ergebnis], zuviel: ["plus"],
                         formeln: [richtig, falsch, falsch], fest: true }  Bei zwei Rechenschritten gibt es drei Eingaben.
             fest: Die Reihenfolge der ersten beiden Eingaben zählt
   tanz      Was wird aus einer Formel, wenn man sie kopiert? werte: { A1: "7", … }, sp, ze
             runden: { von: "C2", nach: "C4", formel: "=A2*B2", sonst: [falsch, falsch] }
   kleben    Welche Adresse braucht Dollarzeichen? runden: { t, werte, sp, ze, ziel: "C4:C6", formel: ["B4", "*", "B1"],
             soll: [0, 1], einheit: " €", danach }  soll: welche Adresse festkleben muss (1)
   tafel     Wilmas Plakate: tricksende Diagramme ehrlich machen und den Trick benennen
             stationen: { art: "achse" | "ausschnitt" | "bilder" | "klein", titel, werte, …, wahl: [richtig, falsch, falsch], danach }
   Die Bausteine kommen aus spielkasten.js, das Aussehen steht in css/bienen.css. */
(() => {
  const BB = "bilder/bienen/";
  const bild = (b, t = "") => `<img src="${BB}${b}.svg" alt="${t}">`;
  const misch = a => STUNDE.misch(a);

  /* ---------- Tabelle und Adressen ---------- */
  const SP = "ABCDEFGHIJ";
  const ort = a => [SP.indexOf(a[0]), +a.slice(1) - 1];
  const name = (s, z) => SP[s] + (z + 1);
  // "B2:C3;E1" wird zu allen Zellen, die gemeint sind
  const zellen = b =>
    b.split(";").flatMap(t => {
      const [a, e = a] = t.split(":").map(ort);
      const L = [];
      for (let z = Math.min(a[1], e[1]); z <= Math.max(a[1], e[1]); z++)
        for (let s = Math.min(a[0], e[0]); s <= Math.max(a[0], e[0]); s++) L.push(name(s, z));
      return L;
    });
  // Tabellenblatt aus Knöpfen, zelle(adresse) liefert [Inhalt, Klasse]
  const blatt = (sp, ze, zelle, klick = true) =>
    `<div class="w16-bl" style="--sp:${sp}"><i></i>${[...SP]
      .slice(0, sp)
      .map(b => `<b>${b}</b>`)
      .join("")}${Array.from(
      { length: ze },
      (_, z) =>
        `<b>${z + 1}</b>${Array.from({ length: sp }, (_, s) => {
          const a = name(s, z);
          const [t = "", kl = ""] = zelle(a);
          return klick
            ? `<button type="button" data-z="${a}" class="${kl}" aria-label="${a}${t ? ": " + String(t).replace(/<[^>]*>/g, "") : ""}">${t}</button>`
            : `<span data-z="${a}" class="${kl}">${t}</span>`;
        }).join("")}`,
    ).join("")}</div>`;
  const ref = /\$?[A-J]\$?\d+/g;
  // Formel um Spalten und Zeilen verschieben. Was ein Dollarzeichen hat, bleibt.
  const schieb = (f, ds, dz) =>
    f.replace(
      /(\$?)([A-J])(\$?)(\d+)/g,
      (_, a, s, b, z) => a + (a ? s : SP[SP.indexOf(s) + ds]) + b + (b ? z : +z + dz),
    );
  // Figur in eine Zelle setzen und den Weg dorthin zeigen
  const flieg = (el, ziel, ruhig) => {
    const a = el.getBoundingClientRect();
    ziel.append(el);
    const b = el.getBoundingClientRect();
    const g = b.width / (el.offsetWidth || 1) || 1;
    if (!ruhig && a.width)
      el.animate(
        [
          { transform: `translate(${(a.left - b.left) / g}px, ${(a.top - b.top) / g}px)` },
          { transform: "none" },
        ],
        { duration: 520, easing: "ease-in-out" },
      );
  };

  /* ---------- Emsi sucht Blumen ---------- */
  SPIELKASTEN("w16", "wiese", {
    titel: "Emsi sucht Blumen",
    tipps: d => [
      d.werte
        ? "Der Doppelpunkt heißt „bis“: B2:B4 sind B2, B3 und B4. Das Semikolon trennt einzelne Zellen."
        : "Lies zuerst den Buchstaben. Er sagt dir die Spalte. Die Zahl sagt dir die Zeile.",
      el => {
        const r = d.runden[+el.querySelector(".w16-wi").dataset.i];
        if (!r) return "Alles gefunden!";
        if (r.art == "formel") return `Gemeint sind ${zellen(r.ziel).length} Zellen.`;
        const [s, z] = ort(r.ziel);
        return r.art == "lies"
          ? "Fahre mit dem Finger von der Blume nach oben zum Buchstaben und nach links zur Zahl."
          : `Such oben Spalte ${SP[s]} und geh dann hinunter bis Zeile ${z + 1}.`;
      },
    ],
    bau(el, d, gut, k) {
      const R = d.runden;
      let i = 0;
      let fehler = 0;
      let fest = false;
      let anfang = "";
      let wahl = new Set();
      el.innerHTML = `<div class="w16-wi${d.werte ? " zahlen" : ""}"><div class="w16-wi-feld">${blatt(
        d.sp,
        d.ze,
        a => {
          const [s, z] = ort(a);
          return [d.werte ? d.werte[z][s] : "", ""];
        },
      )}</div><div class="w16-wi-rechts"><p class="w16-wi-auftrag" aria-live="polite"></p><div class="w16-wi-mehr"></div></div>${k.fuss(R.length, "")}</div>`;
      const q = s => el.querySelector(s);
      const B = [...el.querySelectorAll("[data-z]")];
      const b = a => q(`[data-z="${a}"]`);
      const biene = document.createElement("span");
      biene.className = "w16-biene";
      biene.innerHTML = bild("emsi-flug");
      b("A1").append(biene);
      const blume = a =>
        b(a).insertAdjacentHTML(
          "beforeend",
          `<img class="blume" src="${BB}blume-${1 + (i % 6)}.svg" alt="">`,
        );
      const wackel = x => {
        x.classList.add("wackel");
        k.warte(320, () => x.classList.remove("wackel"));
      };
      const leer = () => {
        wahl = new Set();
        anfang = "";
        B.forEach(x => x.classList.remove("an", "ja", "nein"));
      };
      const fertig = (t, z) => {
        fest = true;
        i++;
        k.stand(i);
        flieg(biene, b(z), k.ruhig());
        if (i == R.length) {
          q(".w16-wi").dataset.i = i;
          q(".w16-wi-auftrag").innerHTML = "Geschafft!";
          q(".w16-wi-mehr").innerHTML = "";
          k.melde(`${t} ${k.sterne(1 - fehler / R.length)} ${d.ende || ""}`, "ja");
          return gut();
        }
        k.melde(t, "ja");
        if (R[i - 1].art == "klick") k.warte(900, runde);
        else k.weiter("Weiter", runde);
      };
      const runde = () => {
        const r = R[i];
        fest = false;
        leer();
        q(".w16-wi").dataset.i = i;
        q(".w16-wi-mehr").innerHTML = "";
        if (r.art != "klick" || (i && R[i - 1].art != "klick"))
          el.querySelectorAll(".blume").forEach(x => x.remove());
        if (r.art == "klick") {
          q(".w16-wi-auftrag").innerHTML = `Emsi hört: „${r.t} in <b>${r.ziel}</b>!“`;
          k.melde("Klicke die Zelle an.");
        } else if (r.art == "lies") {
          q(".w16-wi-auftrag").innerHTML = "Wo wächst diese Blume?";
          blume(r.ziel);
          q(".w16-wi-mehr").innerHTML = `<div class="sp-wahl">${misch([r.ziel, ...r.sonst])
            .map(a => `<button type="button" data-a="${a}">${a}</button>`)
            .join("")}</div>`;
          q(".w16-wi-mehr")
            .querySelectorAll("button")
            .forEach(x => (x.onclick = () => lies(x)));
          k.melde("Wähle die richtige Adresse.");
        } else if (r.art == "bereich") {
          const [a, e] = r.ziel.split(":");
          q(".w16-wi-auftrag").innerHTML = `Such alles von <b>${a}</b> bis <b>${e}</b> ab!`;
          k.melde("Klicke die erste und die letzte Zelle an.");
        } else {
          q(".w16-wi-auftrag").innerHTML = `<code>${r.t}</code>`;
          q(".w16-wi-mehr").innerHTML = '<button type="button" class="w16-sammeln">Honig sammeln</button>';
          q(".w16-sammeln").onclick = sammeln;
          k.melde("Klicke alle Zellen an, die addiert werden.");
        }
      };
      const lies = x => {
        if (fest) return;
        const r = R[i];
        if (x.dataset.a != r.ziel) {
          fehler++;
          x.disabled = true;
          const [s, z] = ort(x.dataset.a);
          return k.melde(
            `${x.dataset.a} liegt in Spalte ${SP[s]} und Zeile ${z + 1}. Schau noch einmal genau.`,
            "nein",
          );
        }
        x.classList.add("ja");
        q(".w16-wi-mehr")
          .querySelectorAll("button")
          .forEach(y => (y.disabled = true));
        fertig(`${r.ziel} stimmt.`, r.ziel);
      };
      const sammeln = () => {
        if (fest) return;
        const Z = zellen(R[i].ziel);
        const fehlt = Z.filter(a => !wahl.has(a));
        const zuviel = [...wahl].filter(a => !Z.includes(a));
        if (fehlt.length || zuviel.length) {
          fehler++;
          zuviel.forEach(a => wackel(b(a)));
          return k.melde(
            zuviel.length
              ? `${zuviel[0]} gehört nicht dazu.${fehlt.length ? " Und es fehlt noch etwas." : ""}`
              : `Es ${fehlt.length == 1 ? "fehlt noch eine Zelle" : `fehlen noch ${fehlt.length} Zellen`}.`,
            "nein",
          );
        }
        Z.forEach(a => b(a).classList.add("ja"));
        const W = Z.map(a => d.werte[ort(a)[1]][ort(a)[0]]);
        q(".w16-sammeln").disabled = true;
        fertig(`${W.join(" + ")} = <b>${W.reduce((x, y) => x + y, 0)}</b>`, Z[Z.length - 1]);
      };
      const klick = x => {
        if (fest) return;
        const r = R[i];
        const a = x.dataset.z;
        if (r.art == "klick") {
          if (a == r.ziel) {
            blume(a);
            return fertig(`Gefunden! ${r.t} in ${a}.`, a);
          }
          fehler++;
          wackel(x);
          const [s, z] = ort(r.ziel);
          return k.melde(
            a == name(z, s) && s != z
              ? `Das ist ${a}. Zuerst kommt die Spalte, dann die Zeile.`
              : `Das ist ${a}. Du brauchst Spalte ${SP[s]} und Zeile ${z + 1}.`,
            "nein",
          );
        }
        if (r.art == "bereich") {
          if (!anfang) {
            anfang = a;
            x.classList.add("an");
            return k.melde(`Anfang: ${a}. Und wo ist die letzte Zelle?`);
          }
          const Z = zellen(`${anfang}:${a}`);
          const S = zellen(r.ziel);
          if (Z.length == S.length && Z.every(y => S.includes(y))) {
            Z.forEach(y => blume(y));
            return fertig(`Das sind ${Z.length} Zellen auf einmal.`, S[S.length - 1]);
          }
          fehler++;
          Z.forEach(y => b(y).classList.add("nein"));
          const t = `Das war ${anfang} bis ${a}, also ${Z.length == 1 ? "nur eine Zelle" : Z.length + " Zellen"}.`;
          k.warte(900, () => !fest && leer());
          anfang = "";
          return k.melde(`${t} Versuch es noch einmal.`, "nein");
        }
        if (r.art == "formel") {
          if (wahl.delete(a)) x.classList.remove("an");
          else {
            wahl.add(a);
            x.classList.add("an");
          }
          k.melde(wahl.size == 1 ? "Eine Zelle ausgewählt." : `${wahl.size} Zellen ausgewählt.`);
        }
      };
      B.forEach(x => (x.onclick = () => klick(x)));
      runde();
    },
  });

  /* ---------- Dirk zieht: das Ausfüllkästchen ---------- */
  const LISTEN = [
    ["Montag", "Dienstag", "Mittwoch", "Donnerstag", "Freitag", "Samstag", "Sonntag"],
    ["Mo", "Di", "Mi", "Do", "Fr", "Sa", "So"],
    [
      "Januar",
      "Februar",
      "März",
      "April",
      "Mai",
      "Juni",
      "Juli",
      "August",
      "September",
      "Oktober",
      "November",
      "Dezember",
    ],
    ["Jan", "Feb", "Mrz", "Apr", "Mai", "Jun", "Jul", "Aug", "Sep", "Okt", "Nov", "Dez"],
  ];
  const TAG = 864e5;
  // Setzt eine Reihe so fort wie Excel. S sind die markierten Startwerte, n die Zahl aller Zellen.
  function reihe(S, n) {
    const [a, b] = S;
    const weiter = f => Array.from({ length: n }, (_, i) => f(i));
    const liste = LISTEN.find(l => l.includes(a));
    if (liste) return weiter(i => liste[(liste.indexOf(a) + i) % liste.length]);
    const datum = t => /^(\d+)\.(\d+)\.(\d{4})$/.exec(t);
    if (datum(a)) {
      const z = t => Date.UTC(+datum(t)[3], datum(t)[2] - 1, +datum(t)[1]);
      return weiter(i => {
        const t = new Date(z(a) + i * (b ? z(b) - z(a) : TAG));
        return `${t.getUTCDate()}.${t.getUTCMonth() + 1}.${t.getUTCFullYear()}`;
      });
    }
    const uhr = t => /^(\d+):(\d\d)$/.exec(t);
    if (uhr(a)) {
      const m = t => uhr(t)[1] * 60 + +uhr(t)[2];
      return weiter(i => {
        const t = (m(a) + i * (b ? m(b) - m(a) : 60)) % 1440;
        return `${Math.floor(t / 60)}:${String(t % 60).padStart(2, "0")}`;
      });
    }
    if (/^-?\d+$/.test(a)) return weiter(i => String(+a + i * (b === undefined ? 0 : b - a)));
    const m = /^(.*?)(\d+)(.*)$/.exec(a);
    return m ? weiter(i => m[1] + (+m[2] + i) + m[3]) : weiter(() => a);
  }

  SPIELKASTEN("w16", "ziehen", {
    titel: "Dirk zieht",
    tipps: d => [
      "Tippe zuerst auf die Startwerte, damit sie grün umrandet sind. Dann zieh das kleine Quadrat bis ganz nach unten.",
      el => {
        const a = d.aufgaben[+el.querySelector(".w16-zi").dataset.i];
        return !a
          ? "Dirk ist zufrieden und schläft."
          : a.zeig == 2
            ? "Hier braucht Excel beide Startwerte, sonst kennt es den Abstand nicht."
            : "Hier reicht ein einziger Startwert.";
      },
    ],
    bau(el, d, gut, k) {
      const A = d.aufgaben;
      const n = d.zeilen || 7;
      let i = 0;
      let fehler = 0;
      let M = []; // markierte Zellen
      let fest = false;
      el.innerHTML = `<div class="w16-zi"><div class="w16-zi-blatt" style="--n:${n}"><i></i><b>A</b>${Array.from({ length: n }, (_, z) => `<b>${z + 1}</b><button type="button" data-z="${z}"></button>`).join("")}<span class="w16-zi-rand" hidden></span><button type="button" class="w16-zi-griff" aria-label="Ausfüllkästchen, bis unten ausfüllen" hidden></button></div><div class="w16-zi-rechts"><p class="w16-zi-ziel" aria-live="polite"></p><div class="w16-zi-dirk">${bild("dirk", "Drohne Dirk")}</div></div>${k.fuss(A.length, "")}</div>`;
      const q = s => el.querySelector(s);
      const Z = [...el.querySelectorAll("[data-z]")];
      const griff = q(".w16-zi-griff");
      const rand = q(".w16-zi-rand");
      const dirk = b => (q(".w16-zi-dirk img").src = `${BB}${b}.svg`);
      const soll = () => reihe(A[i].start.slice(0, A[i].zeig), n);
      const zeig = (bis = M[M.length - 1]) => {
        rand.hidden = griff.hidden = !M.length;
        Z.forEach((x, z) => x.setAttribute("aria-pressed", M.includes(z)));
        if (!M.length) return;
        rand.style.setProperty("--von", M[0]);
        rand.style.setProperty("--bis", bis + 1);
        griff.style.setProperty("--bis", bis + 1);
      };
      const start = () => {
        fest = false;
        M = [];
        q(".w16-zi").dataset.i = i;
        Z.forEach((x, z) => {
          x.textContent = A[i].start[z] ?? "";
          x.className = "";
          x.disabled = z >= A[i].start.length;
        });
        dirk("dirk");
        zeig();
        q(".w16-zi-ziel").innerHTML =
          `<b>Das soll herauskommen:</b><span>${soll().slice(0, 4).join(", ")} …</span>${A[i].t ? `<small>${A[i].t}</small>` : ""}`;
        k.melde("Markiere den Start.");
      };
      const fuell = bis => {
        if (fest) return;
        const W = reihe(
          M.map(z => A[i].start[z]),
          n - M[0],
        );
        const S = soll();
        for (let z = M[M.length - 1] + 1; z <= bis; z++) {
          Z[z].textContent = W[z - M[0]];
          Z[z].className = W[z - M[0]] == S[z] ? "neu" : "falsch";
        }
        if (bis < n - 1) {
          zeig(bis);
          return k.melde("Das ist schon einmal gut. Zieh weiter bis ganz nach unten.");
        }
        fest = true;
        zeig(bis);
        griff.hidden = true;
        if (Z.some(x => x.className == "falsch")) {
          fehler++;
          k.melde(
            A[i].zeig == 2 && M.length == 1
              ? W[0] == W[1]
                ? "Nur ein Wert markiert: Excel kopiert ihn einfach."
                : "Nur ein Wert markiert: Excel kennt den Abstand nicht und rät."
              : "Hier waren es zu viele Startwerte.",
            "nein",
          );
          return k.weiter("Rückgängig (Strg + Z)", start);
        }
        i++;
        k.stand(i);
        if (i == A.length) {
          q(".w16-zi").dataset.i = -1;
          dirk("dirk-schlaeft");
          k.melde(`${k.sterne(1 - fehler / A.length)} ${d.ende || ""}`, "ja");
          return gut();
        }
        dirk("dirk-zieht");
        k.melde(A[i - 1].danach || "Fertig, ohne zu tippen.", "ja");
        k.weiter("Nächste Reihe", start);
      };
      Z.forEach(
        (x, z) =>
          (x.onclick = () => {
            if (fest || z >= A[i].start.length) return;
            M = M.length == 1 && !M.includes(z) ? [Math.min(z, M[0]), Math.max(z, M[0])] : [z];
            zeig();
            k.melde(
              M.length == 1 ? `A${z + 1} ist markiert.` : "Beide Startwerte sind markiert. Jetzt ziehen!",
            );
          }),
      );
      // Ziehen mit Maus oder Finger. Ein einfacher Klick füllt bis unten, wie der Doppelklick in Excel.
      const zeile = e => {
        const r = q(".w16-zi-blatt").getBoundingClientRect();
        const h = Z[0].getBoundingClientRect().height;
        const oben = Z[0].getBoundingClientRect().top;
        return e.clientY > r.bottom
          ? n - 1
          : Math.max(M[M.length - 1], Math.min(n - 1, Math.floor((e.clientY - oben) / h)));
      };
      let y0 = null;
      griff.onpointerdown = e => {
        y0 = e.clientY;
        griff.dataset.gezogen = "";
        griff.setPointerCapture(e.pointerId);
      };
      griff.onpointermove = e => {
        if (y0 === null || fest) return;
        const z = zeile(e);
        rand.style.setProperty("--bis", z + 1);
        griff.style.setProperty("--bis", z + 1);
      };
      griff.onpointerup = e => {
        if (y0 === null) return;
        const weit = Math.abs(e.clientY - y0) > 8;
        y0 = null;
        if (weit) {
          const z = zeile(e);
          if (z > M[M.length - 1]) fuell(z);
          else zeig();
        }
        griff.dataset.gezogen = weit ? "1" : "";
      };
      griff.onpointercancel = () => {
        y0 = null;
        zeig();
      };
      griff.onclick = () => {
        if (griff.dataset.gezogen) griff.dataset.gezogen = "";
        else fuell(n - 1);
      };
      start();
    },
  });

  /* ---------- Honigfluss: Datenflussdiagramme bauen ---------- */
  const ZEICHEN = { mal: "×", plus: "+", minus: "−", geteilt: ":" };
  SPIELKASTEN("w16", "fluss", {
    titel: "Honigfluss",
    tipps: d => [
      "Werte kommen in ein Rechteck, Rechenschritte in ein Oval. Das Ergebnis steht ganz unten.",
      el => {
        const f = el.querySelector(".w16-fl").dataset;
        const a = d.aufgaben[+f.i];
        return !a
          ? "Alles fließt!"
          : f.p == "formel"
            ? `Lies das Diagramm von oben nach unten: ${a.ein.map(e => e[1]).join(", ")} werden mit ${a.ops.join(" und ")} verbunden.`
            : `Überleg, welche Werte im Text stehen: ${a.ein.map(e => e[0]).join(", ")}.`;
      },
    ],
    bau(el, d, gut, k) {
      const A = d.aufgaben;
      let i = 0;
      let fehler = 0;
      let P = []; // Plätze der Reihe nach: { art, x, y, b, h, soll }
      let p = 0;
      const kasten = (o, j, t = "?", klein = "") => {
        const form =
          o.art == "op"
            ? `<ellipse cx="${o.x}" cy="${o.y}" rx="${o.b / 2}" ry="${o.h / 2}"/>`
            : `<rect x="${o.x - o.b / 2}" y="${o.y - o.h / 2}" width="${o.b}" height="${o.h}" rx="5"/>`;
        return `<g class="platz ${o.art}" data-p="${j}">${form}<text x="${o.x}" y="${klein ? o.y - 3 : o.y + 6}">${t}</text>${klein ? `<text class="klein" x="${o.x}" y="${o.y + 16}">${klein}</text>` : ""}</g>`;
      };
      const plan = a => {
        const b = 130;
        const zwei = a.ops.length == 2;
        // Plätze in der Reihenfolge, in der man sie füllt
        const E = (x, y, soll) => ({ art: "ein", x, y, b, h: 46, soll });
        const O = (x, y, soll) => ({ art: "op", x, y, b: 100, h: 46, soll });
        return zwei
          ? [
              E(75, 28, a.ein[0]),
              E(219, 28, a.ein[1]),
              O(147, 108, a.ops[0]),
              E(345, 108, a.ein[2]),
              O(246, 186, a.ops[1]),
              { art: "aus", x: 246, y: 262, b, h: 46, soll: a.aus },
            ]
          : [
              E(110, 34, a.ein[0]),
              E(310, 34, a.ein[1]),
              O(210, 138, a.ops[0]),
              { art: "aus", x: 210, y: 244, b, h: 46, soll: a.aus },
            ];
      };
      const rohre = a =>
        a.ops.length == 2
          ? ["M75 51V108H97", "M219 51V108H197", "M147 131V186H196", "M345 131V186H296", "M246 209V239"]
          : ["M110 57V138H160", "M310 57V138H260", "M210 161V221"];
      el.innerHTML = `<div class="w16-fl"><div class="w16-fl-links"><p class="w16-fl-text"></p><div class="w16-fl-karten"></div></div><div class="w16-fl-bild"></div>${k.fuss(A.length, "")}</div>`;
      const q = s => el.querySelector(s);
      const los = () => {
        const a = A[i];
        P = plan(a);
        p = 0;
        Object.assign(q(".w16-fl").dataset, { i, p });
        q(".w16-fl").classList.remove("fliesst");
        q(".w16-fl-text").innerHTML = a.t;
        q(".w16-fl-bild").innerHTML =
          `<svg viewBox="0 0 420 288" role="img" aria-label="Datenflussdiagramm"><g class="rohr">${rohre(a)
            .map(r => `<path d="${r}"/>`)
            .join("")}</g><g class="honig">${rohre(a)
            .map(r => `<path d="${r}" pathLength="1"/>`)
            .join("")}</g>${P.map((o, j) => kasten(o, j)).join("")}</svg>`;
        const K = misch([
          ...a.ein.map((e, j) => ({ art: "ein", t: e[0], klein: e[1], j })),
          ...(a.zuviel || []).map(t =>
            ZEICHEN[t] ? { art: "op", t, falsch: 1 } : { art: "ein", t, falsch: 1 },
          ),
          ...a.ops.map(t => ({ art: "op", t })),
          { art: "aus", t: a.aus[0], klein: a.aus[1] },
        ]);
        q(".w16-fl-karten").innerHTML = K.map(
          (x, j) =>
            `<button type="button" class="${x.art == "op" ? "op" : ""}" data-k="${j}">${x.t}</button>`,
        ).join("");
        q(".w16-fl-karten")
          .querySelectorAll("button")
          .forEach(b => (b.onclick = () => karte(b, K[b.dataset.k])));
        platz();
      };
      const platz = () => {
        el.querySelectorAll(".platz").forEach((g, j) => g.classList.toggle("dran", j == p));
        q(".w16-fl").dataset.p = p;
        if (p < P.length)
          k.melde(
            {
              ein: "Welcher <b>Wert</b> kommt in das Rechteck?",
              op: "Welcher <b>Rechenschritt</b> kommt in das Oval?",
              aus: "Und was kommt unten <b>heraus</b>?",
            }[P[p].art],
          );
      };
      const karte = (b, x) => {
        const o = P[p];
        const a = A[i];
        // Bei mal und plus dürfen die ersten beiden Werte vertauscht sein
        const tausch = p < 2 && !a.fest && x.art == "ein" && !x.falsch && x.j < 2;
        const passt =
          o.art == x.art && !x.falsch && (tausch || x.t == (Array.isArray(o.soll) ? o.soll[0] : o.soll));
        if (!passt) {
          fehler++;
          b.classList.add("wackel");
          k.warte(320, () => b.classList.remove("wackel"));
          return k.melde(
            x.falsch && x.art == "ein"
              ? `„${x.t}“ brauchst du für diese Rechnung nicht.`
              : o.art != x.art
                ? x.art == "op"
                  ? `„${x.t}“ ist ein Rechenschritt. Hier fehlt ein Wert.`
                  : x.art == "aus"
                    ? `„${x.t}“ willst du erst ausrechnen. Das kommt ganz nach unten.`
                    : `„${x.t}“ ist ein Wert. Hier fehlt etwas anderes.`
                : o.art == "op"
                  ? "Lies den Text noch einmal: Wird es mehr oder weniger?"
                  : "Hier zählt die Reihenfolge. Welcher Wert kommt zuerst?",
            "nein",
          );
        }
        b.disabled = true;
        const g = q(`[data-p="${p}"].platz`);
        g.outerHTML = kasten(o, p, x.art == "op" ? `${x.t} (${ZEICHEN[x.t]})` : x.t, x.klein).replace(
          "platz",
          "platz da",
        );
        o.x_ = x;
        p++;
        if (p < P.length) return platz();
        platz();
        k.melde("Das Modell ist fertig. Jetzt fließt der Honig …", "ja");
        q(".w16-fl").classList.add("fliesst");
        a.ein.forEach((e, j) => {
          const s = P.findIndex(y => y.x_?.j === j && y.art == "ein");
          el.querySelector(`[data-p="${s}"] .klein`).textContent = `${e[1]} = ${e[2]}`;
        });
        k.warte(1500, () => {
          el.querySelector(`[data-p="${P.length - 1}"] .klein`).textContent = `${a.aus[1]} = ${a.aus[2]}`;
          formel();
        });
      };
      const formel = () => {
        const a = A[i];
        q(".w16-fl").dataset.p = "formel";
        q(".w16-fl-karten").innerHTML =
          `<p>Welche Formel gehört in <b>${a.aus[1]}</b>?</p><div class="sp-wahl">${misch(a.formeln)
            .map(f => `<button type="button">${f}</button>`)
            .join("")}</div>`;
        k.melde("Lies das Diagramm von oben nach unten.");
        q(".w16-fl-karten")
          .querySelectorAll("button")
          .forEach(
            b =>
              (b.onclick = () => {
                if (b.textContent != a.formeln[0]) {
                  fehler++;
                  b.disabled = true;
                  return k.melde(
                    b.textContent[0] != "="
                      ? "Ohne Gleichheitszeichen rechnet Excel nicht."
                      : a.ops.length == 2 && a.formeln[0].includes("(") && !b.textContent.includes("(")
                        ? "Punkt vor Strich! Ohne Klammer rechnet Excel zuerst mal."
                        : "Vergleiche die Rechenzeichen und die Adressen mit dem Diagramm.",
                    "nein",
                  );
                }
                b.classList.add("ja");
                q(".w16-fl-karten")
                  .querySelectorAll("button")
                  .forEach(y => (y.disabled = true));
                i++;
                k.stand(i);
                if (i == A.length) {
                  q(".w16-fl").dataset.i = -1;
                  k.melde(`${k.sterne(1 - fehler / (A.length * 3))} ${d.ende || ""}`, "ja");
                  return gut();
                }
                k.melde(a.danach || "Modell und Formel passen zusammen.", "ja");
                k.weiter("Nächste Aufgabe", los);
              }),
          );
        k.passt();
      };
      los();
    },
  });

  /* ---------- Pfeile von der Formel zu den Zellen, für tanz und kleben ---------- */
  const FARBEN = ["#1d7ca1", "#a5140d", "#2f7a16", "#8a4a16"];
  function pfeile(feld, von, Z) {
    const g = feld.querySelector(".w16-bl");
    const mitte = a => {
      const b = g.querySelector(`[data-z="${a}"]`);
      return b && [b.offsetLeft + b.offsetWidth / 2, b.offsetTop + b.offsetHeight / 2];
    };
    const [x1, y1] = mitte(von);
    feld.querySelector("svg.w16-pfeile")?.remove();
    const W = Z.map((a, i) => {
      const m = mitte(a);
      if (!m) return "";
      const [x2, y2] = m;
      const l = Math.hypot(x2 - x1, y2 - y1) || 1;
      const hoch = (i % 2 ? 1 : -1) * Math.min(26, l * 0.2);
      const mx = (x1 + x2) / 2 - ((y2 - y1) / l) * hoch;
      const my = (y1 + y2) / 2 + ((x2 - x1) / l) * hoch;
      return `<path d="M${x1} ${y1}Q${mx} ${my} ${x2} ${y2}" stroke="${FARBEN[i % 4]}"/><circle cx="${x2}" cy="${y2}" r="6" fill="${FARBEN[i % 4]}"/>`;
    }).join("");
    g.insertAdjacentHTML("beforeend", `<svg class="w16-pfeile" aria-hidden="true">${W}</svg>`);
  }
  // Weg von einer Zelle zur anderen in Worten: so tanzt Emsi
  const tanzweg = (von, zu) => {
    const [a, b] = [ort(von), ort(zu)];
    const w = (n, plus, minus) => (n ? `${Math.abs(n)} nach ${n > 0 ? plus : minus}` : "");
    return [w(b[0] - a[0], "rechts", "links"), w(b[1] - a[1], "unten", "oben")].filter(Boolean).join(", ");
  };
  const bezuege = f => (f.includes(":") ? zellen(/\((.*)\)/.exec(f)[1]) : f.match(ref));

  /* ---------- Der Schwänzeltanz: relative Bezüge ---------- */
  SPIELKASTEN("w16", "tanz", {
    titel: "Der Schwänzeltanz",
    tipps: d => [
      "Der Tanz bleibt beim Kopieren immer gleich: gleich viele Schritte in dieselbe Richtung. Nur der Startplatz ist neu.",
      el => {
        const r = d.runden[+el.querySelector(".w16-ta").dataset.i];
        return r
          ? `Zähle von ${r.nach} aus: ${bezuege(r.formel)
              .map(a => tanzweg(r.von, a))
              .slice(0, 2)
              .join(" und ")}.`
          : "Alle Formeln sitzen.";
      },
    ],
    bau(el, d, gut, k) {
      const R = d.runden;
      let i = 0;
      let fehler = 0;
      let teil = 0;
      let offen = [];
      const q = s => el.querySelector(s);
      const biene = document.createElement("span");
      biene.className = "w16-biene";
      biene.innerHTML = bild("emsi-flug");
      el.innerHTML = `<div class="w16-ta"><div class="w16-ta-feld">${blatt(d.sp, d.ze, a => [d.werte[a] || "", ""])}</div><div class="w16-ta-rechts"><p class="w16-ta-formel" aria-live="polite"></p><div class="w16-ta-mehr"></div></div>${k.fuss(R.length, "")}</div>`;
      const b = a => q(`[data-z="${a}"]`);
      const zeigTanz = (von, f) => {
        const Z = bezuege(f);
        const kurz = f.includes(":") ? [Z[0], Z[Z.length - 1]] : Z;
        q(".w16-ta-formel").innerHTML =
          `<b>${von}</b> <code>${f}</code><span>${kurz.map((a, j) => `<i style="color:${FARBEN[(f.includes(":") ? (j ? Z.length - 1 : 0) : j) % 4]}">${tanzweg(von, a)}</i>`).join(f.includes(":") ? " bis " : " und ")}</span>`;
      };
      const runde = () => {
        const r = R[i];
        teil = 0;
        q(".w16-ta").dataset.i = i;
        el.querySelectorAll("[data-z]").forEach(x => x.classList.remove("ziel", "ja", "nein"));
        b(r.von).classList.add("ziel");
        flieg(biene, b(r.von), k.ruhig());
        zeigTanz(r.von, r.formel);
        q(".w16-ta-mehr").innerHTML = "";
        k.warte(560, () => pfeile(q(".w16-ta-feld"), r.von, bezuege(r.formel)));
        k.melde(`So tanzt Emsi in ${r.von}. Jetzt kopieren wir die Formel nach ${r.nach}.`);
        k.weiter("Kopieren", () => {
          teil = 1;
          q("svg.w16-pfeile")?.remove();
          el.querySelectorAll(".ziel").forEach(x => x.classList.remove("ziel"));
          b(r.nach).classList.add("ziel");
          flieg(biene, b(r.nach), k.ruhig());
          const [a, z] = [ort(r.von), ort(r.nach)];
          r.neu = schieb(r.formel, z[0] - a[0], z[1] - a[1]);
          offen = bezuege(r.neu);
          k.melde(
            `Emsi tanzt in ${r.nach} genau gleich. Klicke die ${offen.length} Zellen an, auf die sie zeigt.`,
          );
        });
      };
      const klick = x => {
        const a = x.dataset.z;
        if (teil != 1 || x.classList.contains("ja")) return;
        if (!offen.includes(a)) {
          fehler++;
          x.classList.add("nein");
          k.warte(700, () => x.classList.remove("nein"));
          return k.melde(`Nein, ${a} nicht. Zähle die Schritte von ${R[i].nach} aus.`, "nein");
        }
        x.classList.add("ja");
        offen = offen.filter(y => y != a);
        const da = bezuege(R[i].neu).filter(y => !offen.includes(y));
        pfeile(q(".w16-ta-feld"), R[i].nach, da);
        if (offen.length)
          return k.melde(`${a} stimmt. ${offen.length == 1 ? "Eine fehlt" : `${offen.length} fehlen`} noch.`);
        teil = 2;
        const r = R[i];
        q(".w16-ta-mehr").innerHTML =
          `<p>Welche Formel steht jetzt in <b>${r.nach}</b>?</p><div class="sp-wahl">${misch([
            r.neu,
            ...r.sonst,
          ])
            .map(f => `<button type="button">${f}</button>`)
            .join("")}</div>`;
        k.melde("Und jetzt die Formel.");
        q(".w16-ta-mehr")
          .querySelectorAll("button")
          .forEach(
            y =>
              (y.onclick = () => {
                if (y.textContent != r.neu) {
                  fehler++;
                  y.disabled = true;
                  return k.melde("Schau auf die grünen Zellen. Welche Adressen haben sie?", "nein");
                }
                y.classList.add("ja");
                q(".w16-ta-mehr")
                  .querySelectorAll("button")
                  .forEach(w => (w.disabled = true));
                zeigTanz(r.nach, r.neu);
                i++;
                k.stand(i);
                if (i == R.length) {
                  q(".w16-ta").dataset.i = -1;
                  k.melde(`${k.sterne(1 - fehler / (R.length * 2))} ${d.ende || ""}`, "ja");
                  return gut();
                }
                k.melde("Gleicher Tanz, neue Adressen.", "ja");
                k.weiter("Weiter", runde);
              }),
          );
        k.passt();
      };
      b(R[0].von).append(biene);
      el.querySelectorAll("[data-z]").forEach(x => (x.onclick = () => klick(x)));
      runde();
    },
  });

  /* ---------- Festkleben: absolute Bezüge ---------- */
  // Vier Zustände wie bei der Taste F4: B1, $B$1, B$1, $B1
  const DOLLAR = [
    ["", ""],
    ["$", "$"],
    ["", "$"],
    ["$", ""],
  ];
  const kleb = (a, z) => DOLLAR[z][0] + a[0] + DOLLAR[z][1] + a.slice(1);
  const zahl = t =>
    t === undefined || t === ""
      ? 0
      : /^-?[\d.,\s]+(€|%|h|km)?$/.test(t)
        ? parseFloat(t.replace(/\s|\./g, "").replace(",", "."))
        : NaN;
  const deutsch = x => (Math.round(x * 100) / 100).toLocaleString("de-DE", { maximumFractionDigits: 2 });

  SPIELKASTEN("w16", "kleben", {
    titel: "Festkleben",
    tipps: d => [
      "Frag dich bei jeder Adresse: Soll sie beim Ziehen mitwandern, oder steht der Wert nur einmal da?",
      el => {
        const r = d.runden[+el.querySelector(".w16-kl").dataset.i];
        if (!r) return "Alles klebt, wo es soll.";
        const A = r.formel.filter((_, j) => j % 2 == 0);
        const w = A.filter((_, j) => r.soll[j]);
        return w.length
          ? `Der Wert in ${w[0]} steht nur einmal da. Alle Zeilen brauchen ihn.`
          : "Hier hat jede Zeile ihre eigenen Werte.";
      },
    ],
    bau(el, d, gut, k) {
      const R = d.runden;
      let i = 0;
      let fehler = 0;
      let Z = []; // Zustand jeder Adresse
      let zuerst = true; // Beim ersten Mal soll man sehen, was schiefgeht
      let fest = false;
      el.innerHTML = `<div class="w16-kl"><div class="w16-ta-feld"></div><div class="w16-kl-rechts"><p class="w16-kl-text"></p><p class="w16-kl-formel"></p><p class="w16-kl-f4"></p><button type="button" class="w16-kl-zieh"></button></div>${k.fuss(R.length, "")}</div>`;
      const q = s => el.querySelector(s);
      const text = (s, z) => {
        // Formel mit Klebezuständen, um s Spalten und z Zeilen verschoben
        let n = 0;
        return "=" + R[i].formel.map((t, j) => (j % 2 ? t : schieb(kleb(t, Z[n++]), s, z))).join("");
      };
      const rechne = f => {
        const r = R[i];
        let art = "";
        const W = f.match(ref).map(a => {
          const v = zahl(r.werte[a.replace(/\$/g, "")]);
          if (Number.isNaN(v)) art = "#WERT!";
          return v;
        });
        if (art) return art;
        const op = r.formel[1];
        const e = op == "*" ? W[0] * W[1] : op == "/" ? W[0] / W[1] : op == "+" ? W[0] + W[1] : W[0] - W[1];
        return op == "/" && !W[1] ? "#DIV/0!" : e;
      };
      const formel = () => {
        let n = 0;
        q(".w16-kl-formel").innerHTML =
          `<b>${R[i].ziel.split(":")[0]}</b> = ` +
          R[i].formel
            .map((t, j) =>
              j % 2
                ? `<span>${t}</span>`
                : `<button type="button" data-n="${n}" class="${Z[n] ? "klebt" : ""}" aria-label="Adresse ${t}, ${Z[n] ? "klebt" : "wandert mit"}">${kleb(t, Z[n++])}</button>`,
            )
            .join(" ");
        q(".w16-kl-formel")
          .querySelectorAll("button")
          .forEach(
            b =>
              (b.onclick = () => {
                if (fest) return;
                if (zuerst)
                  return k.melde("Zieh die Formel zuerst einmal so, wie sie ist. Schau, was passiert.");
                Z[b.dataset.n] = (Z[b.dataset.n] + 1) % 4;
                leer();
                formel();
                q(`.w16-kl-formel [data-n="${b.dataset.n}"]`).focus({ preventScroll: true });
              }),
          );
      };
      const ziele = () => zellen(R[i].ziel);
      const zelle = a => q(`[data-z="${a}"]`);
      const leer = () => {
        ziele().forEach(a => {
          zelle(a).textContent = "";
          zelle(a).className = "gelb";
        });
        el.querySelectorAll(".schuld").forEach(x => x.classList.remove("schuld"));
        k.melde("Zieh die Formel noch einmal.");
      };
      const runter = () => {
        const [s, z] = R[i].ziel.split(":").map(ort);
        return z[1] > s[1];
      };
      const runde = () => {
        const r = R[i];
        fest = false;
        Z = r.formel.filter((_, j) => j % 2 == 0).map(() => 0);
        q(".w16-kl").dataset.i = i;
        q(".w16-ta-feld").innerHTML = blatt(
          r.sp,
          r.ze,
          a => [
            r.werte[a] || "",
            ziele().includes(a) ? "gelb" : /[a-zäöü]{2}/i.test(r.werte[a] || "") ? "wort" : "",
          ],
          false,
        );
        q(".w16-kl-text").innerHTML = r.t;
        q(".w16-kl-zieh").textContent = runter() ? "Nach unten ziehen" : "Nach rechts ziehen";
        q(".w16-kl-zieh").disabled = false;
        q(".w16-kl-f4").innerHTML =
          "Tippe auf eine Adresse, damit sie klebt. In Excel macht das die Taste <b>F4</b>.";
        q(".w16-kl-f4").hidden = zuerst;
        formel();
        k.melde(
          zuerst
            ? "Zieh die Formel zuerst einmal so, wie sie ist."
            : "Welche Adresse muss kleben? Oder keine?",
        );
      };
      const zieh = () => {
        if (fest) return;
        const r = R[i];
        const [s0, z0] = ort(ziele()[0]);
        let schlecht = null;
        el.querySelectorAll(".schuld").forEach(x => x.classList.remove("schuld"));
        const gutf = (() => {
          const alt = Z;
          Z = r.soll;
          const F = ziele().map(a => rechne(text(ort(a)[0] - s0, ort(a)[1] - z0)));
          Z = alt;
          return F;
        })();
        ziele().forEach((a, j) => {
          const f = text(ort(a)[0] - s0, ort(a)[1] - z0);
          const e = rechne(f);
          const ok = typeof e == "number" && Math.abs(e - gutf[j]) < 1e-9;
          const c = zelle(a);
          c.textContent =
            typeof e == "number" ? (r.prozent ? deutsch(e * 100) + " %" : deutsch(e) + (r.einheit || "")) : e;
          c.className = ok ? "gelb ja" : "gelb nein";
          if (!ok && !schlecht) schlecht = [a, f, e];
        });
        if (schlecht) {
          const [a, f, e] = schlecht;
          // Welche Adresse zeigt auf die falsche Zelle?
          const F = f.match(ref).map(x => x.replace(/\$/g, ""));
          const alt = Z;
          Z = r.soll;
          const G = text(ort(a)[0] - s0, ort(a)[1] - z0)
            .match(ref)
            .map(x => x.replace(/\$/g, ""));
          Z = alt;
          const n = Math.max(
            0,
            F.findIndex((x, j) => x != G[j]),
          );
          const w = r.werte[F[n]];
          zelle(F[n])?.classList.add("schuld");
          if (!zuerst) fehler++;
          k.melde(
            `In ${a} steht <b>${f}</b>. ${
              Z[n] > 1
                ? `Hier klebt nur ${Z[n] == 2 ? "die Zeile" : "die Spalte"}, der Rest wandert weiter.`
                : Z[n]
                  ? `${F[n]} klebt, müsste aber mitwandern.`
                  : w === undefined || w === ""
                    ? `${F[n]} ist leer, also ${e == 0 ? "kommt 0 heraus" : "geht das Teilen nicht"}.`
                    : typeof e == "number"
                      ? `${F[n]} ist die falsche Zelle.`
                      : `In ${F[n]} steht ein Text. Damit kann Excel nicht rechnen.`
            }`,
            "nein",
          );
          if (zuerst) {
            zuerst = false;
            q(".w16-kl-f4").hidden = false;
            k.passt();
          }
          return;
        }
        fest = true;
        zuerst = false;
        q(".w16-kl-zieh").disabled = true;
        i++;
        k.stand(i);
        if (i == R.length) {
          q(".w16-kl").dataset.i = -1;
          k.melde(`${k.sterne(1 - fehler / R.length)} ${d.ende || ""}`, "ja");
          return gut();
        }
        k.melde(r.danach || "Alle Ergebnisse stimmen.", "ja");
        k.weiter("Weiter", runde);
      };
      q(".w16-kl-zieh").onclick = zieh;
      runde();
    },
  });

  /* ---------- Wilmas Plakate: Diagramme, die tricksen ---------- */
  SPIELKASTEN("w16", "tafel", {
    titel: "Wilmas Plakate",
    tipps: d => [
      "Schau zuerst auf die Achse, dann auf die Zahlen und zuletzt auf die Bilder.",
      el => {
        const f = el.querySelector(".w16-pl").dataset;
        const s = d.stationen[+f.i];
        return !s
          ? "Wilma hat keine Plakate mehr."
          : f.teil == "frage"
            ? `Es geht um: ${s.tipp}`
            : "Benutze zuerst den Regler oder den Knopf unter dem Plakat.";
      },
    ],
    bau(el, d, gut, k) {
      const S = d.stationen;
      let i = 0;
      let fehler = 0;
      el.innerHTML = `<div class="w16-pl"><div class="w16-pl-links"><div class="w16-pl-plakat"><h4></h4><div class="w16-pl-bild"></div></div><div class="w16-pl-regler"></div></div><div class="w16-pl-rechts"><div class="w16-pl-wilma">${bild("wilma", "Wespe Wilma")}<p></p></div><div class="w16-pl-frage"></div></div>${k.fuss(S.length, "")}</div>`;
      const q = s => el.querySelector(s);
      const svg = (t, l) => `<svg viewBox="0 0 360 210" role="img" aria-label="${l}">${t}</svg>`;
      const achsen = (a, b, y0, y1) =>
        `<path class="achse" d="M46 14V176H350"/><text x="40" y="180" class="r">${y0}</text><text x="40" y="26" class="r">${y1}</text>`;
      const saeulen = (s, von) => {
        const max = s.max;
        const h = w => ((w - von) / (max - von)) * 154;
        return svg(
          achsen(0, 0, von, max) +
            s.werte
              .map(([t, w], j) => {
                const x = 76 + j * (270 / s.werte.length);
                return `<rect x="${x}" y="${176 - h(w)}" width="50" height="${Math.max(0, h(w))}" class="saeule"/><text x="${x + 25}" y="197">${t}</text><text x="${x + 25}" y="${170 - h(w)}">${w}</text>`;
              })
              .join(""),
          `Säulendiagramm, die Achse beginnt bei ${von}`,
        );
      };
      const linie = (s, alles) => {
        const W = alles ? s.werte : s.werte.slice(s.von, s.bis + 1);
        const y = w => 176 - (w / s.max) * 150;
        const x = j => 66 + (j * 270) / (W.length - 1);
        return svg(
          achsen(0, 0, 0, s.max) +
            `<path class="linie" d="M${W.map(([, w], j) => `${x(j).toFixed(1)} ${y(w).toFixed(1)}`).join("L")}"/>` +
            W.map(
              ([t, w], j) =>
                `<circle cx="${x(j)}" cy="${y(w)}" r="5"/>${alles && j % 2 ? "" : `<text x="${x(j)}" y="197">${t}</text>`}`,
            ).join(""),
          alles ? "Liniendiagramm mit dem ganzen Jahr" : "Liniendiagramm mit drei Monaten",
        );
      };
      const glas = (x, y, g) =>
        `<g transform="translate(${x} ${y}) scale(${g})"><path class="saeule" d="M-17 -44C-24 -40 -24 -34 -24 -28V-8Q-24 0 -16 0H16Q24 0 24 -8V-28C24 -34 24 -40 17 -44Z"/><rect class="deckel" x="-19" y="-55" width="38" height="11" rx="3"/></g>`;
      const bilder = (s, ehrlich) => {
        const [[t1, a], [t2, b]] = s.werte;
        const n = b / a;
        return svg(
          `<path class="achse" d="M20 176H340"/>` +
            (ehrlich
              ? glas(100, 174, 1.15) +
                Array.from({ length: n }, (_, j) => glas(236, 174 - j * 66, 1.15)).join("")
              : glas(100, 174, 1.15) + glas(236, 174, 1.15 * n)) +
            `<text x="100" y="197">${t1}: ${a}</text><text x="236" y="197">${t2}: ${b}</text>`,
          ehrlich
            ? "Zwei gleich große Gläser für den doppelten Wert"
            : "Ein kleines und ein sehr großes Glas",
        );
      };
      const kreis = (s, offen) =>
        svg(
          `<circle class="saeule" cx="180" cy="${offen ? 78 : 96}" r="${offen ? 62 : 84}"/><text x="180" y="${offen ? 90 : 110}" class="riesig">100 %</text>` +
            (offen
              ? `<text x="180" y="172">zufriedene Kunden</text><text x="180" y="197"><tspan class="rot">Gefragt wurden: ${s.n}</tspan></text>`
              : '<text x="180" y="200">zufriedene Kunden</text>'),
          "Kreisdiagramm: 100 Prozent",
        );
      const station = () => {
        const s = S[i];
        Object.assign(q(".w16-pl").dataset, { i, teil: "regler" });
        q("h4").textContent = s.titel;
        q(".w16-pl-wilma p").innerHTML = s.sagt;
        q(".w16-pl-frage").innerHTML = "";
        const R = q(".w16-pl-regler");
        const zeig = t => (q(".w16-pl-bild").innerHTML = t);
        if (s.art == "achse") {
          R.innerHTML = `<label>Die Achse beginnt bei <b>${s.start}</b><input type="range" min="0" max="${s.start}" step="5" value="${s.start}"></label><p></p>`;
          const e = R.querySelector("input");
          const [a, b] = [s.werte[0][1], s.werte[s.werte.length - 1][1]];
          const neu = () => {
            const v = +e.value;
            R.querySelector("b").textContent = v;
            zeig(saeulen(s, v));
            R.querySelector("p").innerHTML =
              `Die letzte Säule sieht <b>${deutsch((b - v) / (a - v))}-mal</b> so hoch aus wie die erste.`;
            if (v == 0) frage();
          };
          e.oninput = neu;
          neu();
          k.melde("Schieb den Regler so, dass die Achse bei 0 beginnt.");
        } else {
          const [vorher, nachher, knopf] = {
            ausschnitt: [() => linie(s, false), () => linie(s, true), "Das ganze Jahr zeigen"],
            bilder: [() => bilder(s, false), () => bilder(s, true), "Gleich große Gläser zeichnen"],
            klein: [() => kreis(s, false), () => kreis(s, true), "Wie viele wurden gefragt?"],
          }[s.art];
          zeig(vorher());
          R.innerHTML = `<button type="button">${knopf}</button>`;
          R.querySelector("button").onclick = e => {
            e.target.disabled = true;
            zeig(nachher());
            frage();
          };
          k.melde("Überzeugt? Schau lieber genau nach und drück auf den Knopf.");
        }
      };
      const frage = () => {
        const s = S[i];
        if (q(".w16-pl").dataset.teil == "frage") return;
        q(".w16-pl").dataset.teil = "frage";
        q(".w16-pl-frage").innerHTML = `<p><b>Was war der Trick?</b></p><div class="sp-wahl">${misch(s.wahl)
          .map(t => `<button type="button">${t}</button>`)
          .join("")}</div>`;
        k.melde("Erwischt! Und was genau war der Trick?");
        q(".w16-pl-frage")
          .querySelectorAll("button")
          .forEach(
            b =>
              (b.onclick = () => {
                if (b.textContent != s.wahl[0]) {
                  fehler++;
                  b.disabled = true;
                  return k.melde("Das war es nicht. Vergleiche das Plakat vorher und nachher.", "nein");
                }
                b.classList.add("ja");
                q(".w16-pl-frage")
                  .querySelectorAll("button")
                  .forEach(y => (y.disabled = true));
                i++;
                k.stand(i);
                if (i == S.length) {
                  q(".w16-pl").dataset.i = -1;
                  q(".w16-pl-wilma").innerHTML =
                    `${bild("wilma-sauer", "Wilma ist sauer")}<p>Das nennt man Werbung!</p>`;
                  k.melde(`${k.sterne(1 - fehler / S.length)} ${d.ende || ""}`, "ja");
                  return gut();
                }
                k.melde(s.danach, "ja");
                k.weiter("Nächstes Plakat", station);
              }),
          );
        k.passt();
      };
      station();
    },
  });
})();
