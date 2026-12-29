/* Rasterwelt der Blockwerkstatt: Ein Tier läuft Feld für Feld durch eine Karte.

   Die Karte steht in den Inhalten als kleines Textbild, jede Zeile ist eine Reihe von Feldern:
     #  Hindernis        .  freies Feld      _  Rand, gehört nicht zur Karte
     >  <  ^  v          hier startet das Tier und schaut in diese Richtung
     F  Ziel             *  Ding zum Aufsammeln        o  Platz zum Ablegen
     Buchstaben          eigene Dinge, erklärt bei dinge: { A: { art: "schild", zahl: 12 } }

   Angaben in welt oder Stufe: { art: "raster", thema, karte oder karten, dinge, ziel }
     karten   mehrere Karten: Dasselbe Programm muss auf jeder funktionieren.
     ziel     { maehen: true }: jedes freie Feld befahren. { meldung: 5 }: Am Ende muss das Tier 5 melden.
              { warnen: true }: bei jedem Pilz bellen.
              Ohne Angabe: alles aufsammeln und zum Ziel kommen, wenn es das auf der Karte gibt.
     sammeln: false, fuettern: false    diese Dinge müssen am Ende nicht erledigt sein
     schildStart: [3, 5, 1]             beim Tier steht ein Schild, eine Zahl je Karte. Darüber braucht es eine Reihe _
     texte: { figur: "hamster", … }     ändert einzelne Angaben des Themas, zum Beispiel für ein neues Tier
   Die Themen mit Figur, Bildern und Texten stehen bei THEMA. loch ist ein Bild für die Plätze o, plaetze ihr Name,
   kein: "kein" steht dort, wo es „Hier liegt kein …“ heißen muss und nicht „keine …“. */
const WELTEN = {};
{
  const { Halt } = LAUF;
  const C = 60; // Größe eines Feldes
  const R = [
    [0, -1],
    [1, 0],
    [0, 1],
    [-1, 0],
  ]; // oben, rechts, unten, links

  const THEMA = {
    garten: {
      figur: "maeher",
      name: "Der Mähroboter",
      wand: ["beet", "busch", "zwerg"],
      ziel: "ladestation",
      ding: "beere",
      boden: "#7cbf4f",
      raster: "#6aad40",
      stoss: "Halt! Hier geht es für den Mähroboter nicht weiter.",
      fehlt: "Der Mähroboter steht noch nicht an der Ladestation.",
    },
    park: {
      figur: "wastl",
      name: "Wastl",
      wand: ["baum", "busch", "bank"],
      ziel: "napf",
      ding: "knochen",
      dinge: ["Knochen", "Knochen"],
      kein: "kein",
      boden: "#cdeaa6",
      raster: "#b4d98a",
      stoss: "Autsch! Da kommt Wastl nicht durch.",
      fehlt: "Wastl ist noch nicht an seinem Napf.",
    },
    hoehle: {
      figur: "fiona",
      name: "Fiona",
      wand: ["fels"],
      ziel: "mond",
      ding: "motte",
      dinge: ["Motte", "Motten"],
      boden: "#3d4a78",
      raster: "#4b5a8c",
      stoss: "Autsch! Fiona ist gegen den Fels geflogen.",
      fehlt: "Fiona hat noch nicht aus der Höhle gefunden.",
    },
    strasse: {
      figur: "rad",
      name: "Das Rennrad",
      wand: ["tanne", "fels2", "kuh"],
      ziel: "gipfel",
      ding: "flasche",
      dinge: ["Trinkflasche", "Trinkflaschen"],
      boden: "#a9d977",
      raster: "",
      weg: true,
      stoss: "Runter von der Straße? Das geht mit dem Rennrad schief.",
      fehlt: "Du bist noch nicht oben am Gipfel.",
    },
    stadt: {
      figur: "rad",
      name: "Das Rennrad",
      wand: ["haus", "kirche", "haus2", "tanne", "haus", "haus2"],
      reihum: true, // ein Bild nach dem anderen statt bunt gemischt
      ziel: "gipfel",
      ding: "flasche",
      dinge: ["Trinkflasche", "Trinkflaschen"],
      boden: "#dfe3d2",
      raster: "",
      weg: true,
      stoss: "Halt! Hier ist keine Straße.",
      fehlt: "Du bist noch nicht am Ziel.",
    },
    strand: {
      figur: "robbe",
      name: "Rosi",
      wand: ["netz", "schirm", "burg"],
      ziel: "tasche",
      ding: "ball",
      dinge: ["Ball", "Bälle"],
      kein: "kein",
      boden: "#fbe3a6",
      raster: "#edd08a",
      stoss: "Autsch! Da kommt Rosi nicht durch.",
      fehlt: "Rosi ist noch nicht am Ziel.",
    },
    wald: {
      figur: "fuchs",
      name: "Fritz",
      wand: ["tanne2", "stamm", "tanne2"],
      ziel: "bau",
      ding: "beere",
      dinge: ["Beere", "Beeren"],
      boden: "#8fbf74",
      raster: "#7fb063",
      stoss: "Autsch! Da steht ein Baum im Weg.",
      fehlt: "Fritz ist noch nicht in seinem Bau.",
    },
    tierpark: {
      figur: "wagen",
      name: "Der Futterwagen",
      wand: ["zaun", "busch"],
      ziel: "stall",
      ding: "futtersack",
      dinge: ["Futtersack", "Futtersäcke"],
      kein: "kein",
      boden: "#e7d6ae",
      raster: "#d8c490",
      stoss: "Halt! Da kommt der Futterwagen nicht durch.",
      fehlt: "Der Futterwagen steht noch nicht am Stall.",
    },
  };
  // Namen und Bilder der Dinge, die man mit "hier ist …" abfragen kann
  const DING = {
    schild: "Schild",
    beere: "eine Beere",
    pilz: "ein Fliegenpilz",
    loewe: "ein Löwe",
    elefant: "ein Elefant",
    robbe: "eine Robbe",
    giraffe: "eine Giraffe",
    igel: "ein Igel",
  };
  const TIERE = ["loewe", "elefant", "robbe", "giraffe"];

  const bild = (n, x, y, g = C, extra = "") =>
    `<image href="${BLOCKSTAND.bild(n)}" x="${x - g / 2}" y="${y - g / 2}" width="${g}" height="${g}" ${extra}/>`;

  WELTEN.raster = (def, stufe, nr = 0) => {
    const o = { ...def, ...stufe };
    const th = { ...THEMA[o.thema], ...o.texte };
    const K = (o.karten ? o.karten[nr] : o.karte).map(z => [...z]);
    const H = K.length;
    const B = Math.max(...K.map(z => z.length));
    const ziel = o.ziel || {};
    let Z; // Zustand
    let sicht = null; // Bild auf dem Bildschirm
    let anim = null;

    const zeichen = (x, y) => K[y]?.[x] ?? "_";
    const wand = (x, y) =>
      "#_".includes(zeichen(x, y)) || !!Z?.dinge[x + "," + y]?.some(d => d.art == "igel");
    const an = (x = Z.x, y = Z.y) => Z.dinge[x + "," + y] || [];

    const W = {
      stetig: false,
      art: "raster",
      name: th.name,
      thema: o.thema,
      breite: B * C,
      hoehe: H * C,
      karten: o.karten?.length || 1,
      nr,
    };

    W.neu = () => {
      Z = {
        x: 0,
        y: 0,
        r: 1,
        w: 0,
        dinge: {},
        genommen: 0,
        dabei: 0,
        war: new Set(),
        sagt: [],
        gefuettert: 0,
      };
      let alle = 0;
      let fuettern = 0;
      let ablegen = 0;
      K.forEach((zeile, y) =>
        zeile.forEach((c, x) => {
          const k = x + "," + y;
          const r = "^>v<".indexOf(c);
          if (r >= 0) Object.assign(Z, { x, y, r, w: (r - 1) * 90 });
          if (c == "*") Z.dinge[k] = [{ art: th.ding }];
          if (c == "o") ablegen++;
          const d = o.dinge?.[c];
          if (d) {
            // Jede Angabe darf für jede Karte anders sein: zahl: [7, 15, 10]
            const e = Object.fromEntries(
              Object.entries(d).map(([n, v]) => [n, Array.isArray(v) ? v[nr] : v]),
            );
            Z.dinge[k] = e.menge ? Array.from({ length: e.menge }, () => ({ art: e.art })) : [e];
          }
          if (r >= 0 && o.schildStart) Z.dinge[k] = [{ art: "schild", zahl: o.schildStart[nr], hoch: true }];
          (Z.dinge[k] || []).forEach(d => {
            alle += d.art == th.ding;
            fuettern += TIERE.includes(d.art);
          });
        }),
      );
      Object.assign(Z, { alle, fuettern, ablegen });
      Z.war.add(Z.x + "," + Z.y);
      anim = null;
      sicht?.neu();
    };

    const frei = d => {
      const r = R[(Z.r + d + 4) % 4];
      return !wand(Z.x + r[0], Z.y + r[1]);
    };

    W.tu = (b, w, u, L) => {
      const von = { x: Z.x, y: Z.y, w: Z.w };
      let d = 1;
      if (b == "vor") {
        const [dx, dy] = R[Z.r];
        if (!frei(0)) {
          const igel = an(Z.x + dx, Z.y + dy).some(e => e.art == "igel");
          sicht?.tu(von, { x: Z.x + dx * 0.28, y: Z.y + dy * 0.28, w: Z.w }, 700, L, "stoss");
          throw new Halt(igel ? "Halt! Da sitzt der Igel. Fahr um ihn herum." : th.stoss);
        }
        Z.x += dx;
        Z.y += dy;
        Z.war.add(Z.x + "," + Z.y);
      } else if (b == "links" || b == "rechts") {
        const q = b == "links" ? -1 : 1;
        Z.r = (Z.r + q + 4) % 4;
        Z.w += q * 90;
        d = 0.75;
      } else if (b == "nimm") {
        const D = an();
        const i = D.findIndex(e => e.art == th.ding);
        if (i < 0) {
          const pilz = D.some(e => e.art == "pilz");
          throw new Halt(
            pilz
              ? "Pfui! Das ist ein Fliegenpilz. Der ist giftig."
              : `Hier liegt ${th.kein || "keine"} ${th.dinge?.[0] || "Ding"}.`,
          );
        }
        D.splice(i, 1);
        Z.genommen++;
        Z.dabei++;
      } else if (b == "ablegen") {
        if (!Z.dabei) throw new Halt("Du hast nichts dabei, was du ablegen kannst.");
        Z.dabei--;
        (Z.dinge[Z.x + "," + Z.y] = an()).push({ art: th.ding, gelegt: true });
      } else if (b == "gib") {
        const t = an().find(e => TIERE.includes(e.art));
        if (!t) throw new Halt("Hier ist kein Tier, das du füttern kannst.");
        if (t.will && t.will != w[0]) {
          sicht?.sag("Bäh!");
          throw new Halt(
            `Das frisst ${DING[t.art].replace(/^eine? /, x => (x == "eine " ? "die " : "der "))} nicht.`,
          );
        }
        if (t.satt) throw new Halt("Dieses Tier ist schon satt.");
        t.hat = (t.hat || 0) + 1;
        t.satt = t.hat >= (t.zahl || 1);
        if (t.satt) Z.gefuettert++;
      } else if (b == "belle") {
        const p = an().find(e => e.art == "pilz");
        if (p) p.gewarnt = true;
        else if (ziel.warnen) throw new Halt("Hier ist gar kein Pilz. Fritz bellt umsonst.");
        Z.sagt.push("Wuff!");
        sicht?.sag("Wuff!");
        if (sicht && typeof KLANG != "undefined") KLANG("wuff");
      } else if (b == "melde") {
        Z.sagt.push(w[0]);
        sicht?.sag(LAUF.komma(w[0]));
        d = 1.4;
      }
      sicht?.tu(von, { x: Z.x, y: Z.y, w: Z.w }, d * 1000, L, b);
      return d;
    };

    W.frage = (b, w) => {
      if (b == "frei") return frei(0);
      if (b == "linksfrei") return frei(-1);
      if (b == "rechtsfrei") return frei(1);
      if (b == "ziel") return zeichen(Z.x, Z.y) == "F";
      if (b == "hier") return an().some(e => e.art == th.ding);
      if (b == "ist") return an().some(e => e.art == w[0]);
      if (b == "anzahl") {
        const s = an().find(e => e.zahl !== undefined);
        return s ? s.zahl : an().filter(e => e.art == th.ding).length;
      }
      if (b == "abstand") {
        const [dx, dy] = R[Z.r];
        let n = 0;
        while (!wand(Z.x + dx * (n + 1), Z.y + dy * (n + 1))) n++;
        return n;
      }
    };

    W.fertig = () => {
      const nein = m => ({ ok: false, m });
      const rest = Z.alle - Z.genommen;
      if (rest > 0 && o.sammeln !== false) {
        return nein(rest == 1 ? `Es fehlt noch 1 ${th.dinge[0]}.` : `Es fehlen noch ${rest} ${th.dinge[1]}.`);
      }
      if (ziel.maehen) {
        let n = 0;
        K.forEach((z, y) => z.forEach((c, x) => (n += !wand(x, y) && !Z.war.has(x + "," + y))));
        if (n)
          return nein(n == 1 ? "Ein Feld ist noch nicht gemäht." : `${n} Felder sind noch nicht gemäht.`);
      }
      if (Z.fuettern > Z.gefuettert && o.fuettern !== false) {
        const n = Z.fuettern - Z.gefuettert;
        return nein(n == 1 ? "Ein Tier hat noch Hunger." : `${n} Tiere haben noch Hunger.`);
      }
      if (ziel.warnen) {
        const n = Object.values(Z.dinge)
          .flat()
          .filter(e => e.art == "pilz" && !e.gewarnt).length;
        if (n)
          return nein(
            n == 1
              ? "Vor einem Pilz hat Fritz noch nicht gewarnt."
              : `Vor ${n} Pilzen hat Fritz noch nicht gewarnt.`,
          );
      }
      if (Z.ablegen) {
        let n = 0;
        K.forEach((z, y) => z.forEach((c, x) => (n += c == "o" && !an(x, y).some(e => e.gelegt))));
        const [einer, viele] = th.plaetze || ["Ein Platz", "Plätze"];
        if (n) return nein(n == 1 ? `${einer} ist noch leer.` : `${n} ${viele} sind noch leer.`);
      }
      if (K.some(z => z.includes("F")) && zeichen(Z.x, Z.y) != "F") return nein(th.fehlt);
      if (ziel.meldung !== undefined) {
        const soll = Array.isArray(ziel.meldung) ? ziel.meldung[nr] : ziel.meldung;
        const ist = Z.sagt.at(-1);
        if (ist === undefined) return nein(`${th.name} hat noch nichts gemeldet.`);
        if (String(ist) != String(soll)) {
          return nein(`${th.name} hat ${LAUF.komma(ist)} gemeldet. Richtig ist hier ${LAUF.komma(soll)}.`);
        }
      }
      return { ok: true };
    };

    W.lage = () =>
      [
        Z.x,
        Z.y,
        Z.r,
        Z.genommen,
        Z.gefuettert,
        Z.dabei,
        Z.sagt.length,
        Z.war.size,
        Object.values(Z.dinge)
          .flat()
          .filter(e => e.hat)
          .map(e => e.hat)
          .join(""),
      ].join();
    W.ort = () => [Z.x, Z.y];
    W.zustand = () => Z;

    /* ---------- Bild ---------- */
    W.ansicht = el => {
      W.id = WELTEN.id = (WELTEN.id || 0) + 1;
      const mitte = (x, y) => [x * C + C / 2, y * C + C / 2];
      const zufall = (x, y, n) => (x * 7 + y * 13 + ((x * y) % 5) * 3) % n;
      let grund = `<rect x="0" y="0" width="${B * C}" height="${H * C}" fill="${th.boden}"/>`;
      const je = f => K.map((z, y) => z.map((c, x) => f(c, x, y)).join("")).join("");
      if (o.thema == "garten") {
        grund += je((c, x, y) =>
          c == "#"
            ? ""
            : `<path d="M${x * C + 12} ${y * C + 40}l4-12 3 12M${x * C + 36} ${y * C + 24}l3-11 4 11M${x * C + 34} ${y * C + 52}l4-11 3 11" stroke="#5c9c34" stroke-width="2.6" fill="none"/>`,
        );
      }
      if (o.thema == "hoehle") {
        grund += je((c, x, y) =>
          c == "#" ? `<rect x="${x * C}" y="${y * C}" width="${C}" height="${C}" fill="#232b4a"/>` : "",
        );
      }
      if (th.weg) {
        // Straße: von jedem freien Feld eine breite Linie zu den Nachbarn
        const S = [];
        K.forEach((z, y) =>
          z.forEach((c, x) => {
            if ("#_".includes(c)) return;
            const [a, b] = mitte(x, y);
            S.push(`M${a} ${b}h.01`);
            if (!"#_".includes(zeichen(x + 1, y))) S.push(`M${a} ${b}h${C}`);
            if (!"#_".includes(zeichen(x, y + 1))) S.push(`M${a} ${b}v${C}`);
          }),
        );
        const d = S.join("");
        grund += `<path d="${d}" stroke="#111" stroke-width="47"/><path d="${d}" stroke="#8b969b" stroke-width="41"/><path d="${d}" stroke="#fff" stroke-width="2.6" stroke-dasharray="9 11"/>`;
      }
      if (th.raster) {
        let g = "";
        for (let x = 1; x < B; x++) g += `M${x * C} 0V${H * C}`;
        for (let y = 1; y < H; y++) g += `M0 ${y * C}H${B * C}`;
        grund += `<path d="${g}" stroke="${th.raster}" stroke-width="2"/>`;
      }
      let nummer = 0;
      const fest = je((c, x, y) => {
        const [a, b] = mitte(x, y);
        // Am Strand liegt oben das Meer und unten nur ab und zu etwas
        if (c == "#" && o.thema == "strand" && y == 0) {
          const [l, m] = [x * C, y * C];
          return `<rect x="${l}" y="${m}" width="${C + 1}" height="${C}" fill="#4fb0dc"/><path d="M${l + 6} ${m + 20}q7-6 14 0t14 0M${l + 24} ${m + 40}q7-6 14 0t14 0" stroke="#a9e0f4" stroke-width="3"/><path d="M${l} ${m + C}q15-7 30 0t30 0" fill="#4fb0dc" stroke="#fff" stroke-width="4"/>`;
        }
        if (c == "#" && o.thema == "strand" && (x + y) % 3) return "";
        if (c == "#" && th.reihum) return bild(th.wand[nummer++ % th.wand.length], a, b, C * 1.06);
        if (c == "#") return bild(th.wand[zufall(x, y, th.wand.length)], a, b, C * 1.06);
        if (c == "F") return bild(th.ziel, a, b, C * 1.02);
        if (c == "o" && th.loch) return bild(th.loch, a, b, C);
        if (c == "o")
          return `<circle cx="${a}" cy="${b}" r="20" fill="#ffffff80" stroke="#111" stroke-width="2.6" stroke-dasharray="6 6"/>`;
        return "";
      });
      el.innerHTML = `<svg class="bw-karte" viewBox="-3 -3 ${B * C + 6} ${H * C + 6}" role="img" aria-label="${th.name} in einer Karte mit ${B} mal ${H} Feldern"><defs><clipPath id="bw-rund${W.id}"><rect x="0" y="0" width="${B * C}" height="${H * C}" rx="14"/></clipPath></defs><g clip-path="url(#bw-rund${W.id})" fill="none" stroke-linecap="round" stroke-linejoin="round">${grund}<g class="bw-gemaeht"></g>${fest}<g class="bw-dinge"></g><g class="bw-marke"></g></g><g class="bw-figur">${bild(th.figur, 0, 0, C * 1.12)}</g><g class="bw-blase"></g><rect x="0" y="0" width="${B * C}" height="${H * C}" rx="14" fill="none" stroke="#111" stroke-width="3" vector-effect="non-scaling-stroke"/><g class="bw-felder"></g></svg>`;
      const q = s => el.querySelector(s);
      const fig = q(".bw-figur");
      const setz = (x, y, w, k = 1) =>
        fig.setAttribute(
          "transform",
          `translate(${x * C + C / 2} ${y * C + C / 2}) rotate(${w}) scale(${k})`,
        );

      const dinge = () => {
        q(".bw-dinge").innerHTML = Object.entries(Z.dinge)
          .map(([k, D]) => {
            const [x, y] = k.split(",").map(Number);
            const [a, b] = mitte(x, y);
            return D.map((d, i) => {
              const n = D.length;
              const dx = n > 1 ? ((i % 3) - 1) * 15 : 0;
              const dy = n > 1 ? (Math.floor(i / 3) - (n > 3 ? 0.5 : 0)) * 17 : 0;
              const hoch = TIERE.includes(d.art) || d.hoch ? -C : 0;
              const g = TIERE.includes(d.art) ? C * 1.05 : n > 1 ? C * 0.5 : d.art == "igel" ? C : C * 0.72;
              return (
                (hoch && !d.hoch
                  ? `<rect x="${a - 27}" y="${b + hoch - 27}" width="54" height="56" rx="8" fill="#b7dc97" stroke="#11181b" stroke-width="2.6"/>`
                  : "") +
                bild(d.art == "robbe" ? "robbe2" : d.art, a + dx, b + dy + hoch, g) +
                (d.zahl !== undefined && d.art == "schild"
                  ? `<text x="${a}" y="${b + hoch + 4}" class="bw-zahl">${d.zahl}</text>`
                  : "") +
                (d.zahl !== undefined && TIERE.includes(d.art)
                  ? `<g transform="translate(${a + 20} ${b + hoch - 18})"><circle r="12" fill="#fff" stroke="#111" stroke-width="2.6"/><text y="6" class="bw-zahl">${d.zahl - (d.hat || 0)}</text></g>`
                  : "") +
                (d.satt ? bild("herz", a + 19, b + hoch + 17, 24) : "")
              );
            }).join("");
          })
          .join("");
      };
      const maehen = () => {
        if (o.thema != "garten") return;
        q(".bw-gemaeht").innerHTML = [...Z.war]
          .map(k => {
            const [x, y] = k.split(",").map(Number);
            return `<rect x="${x * C}" y="${y * C}" width="${C}" height="${C}" fill="#b5e285"/><path d="M${x * C + 15} ${y * C}v${C}M${x * C + 45} ${y * C}v${C}" stroke="#a3d66f" stroke-width="13" stroke-linecap="butt"/>`;
          })
          .join("");
      };
      let blase = 0;
      sicht = {
        neu() {
          setz(Z.x, Z.y, Z.w);
          dinge();
          maehen();
          q(".bw-blase").innerHTML = "";
          q(".bw-marke").innerHTML = "";
        },
        tu(von, nach, d, L, art) {
          anim = { von, nach, t: performance.now(), ms: d / (L?.tempo || 2), art };
          if (art == "nimm" || art == "ablegen" || art == "gib") dinge();
          if (performance.now() > blase) q(".bw-blase").innerHTML = "";
        },
        sag(t) {
          blase = performance.now() + 1200;
          const b = Math.max(46, String(t).length * 12 + 24);
          const x = Math.min(Math.max(Z.x * C + C / 2, b / 2 + 4), W.breite - b / 2 - 4);
          const oben = Z.y * C - 34 > 0;
          const y = oben ? Z.y * C - 34 : Z.y * C + C + 8;
          const sx = Z.x * C + C / 2;
          q(".bw-blase").innerHTML =
            `<path d="M${sx - 7} ${oben ? y + 28 : y + 6}l7 ${oben ? 15 : -13} 9 ${oben ? -15 : 13}" fill="#fff" stroke="#111" stroke-width="3"/><rect x="${x - b / 2}" y="${y}" width="${b}" height="34" rx="12" fill="#fff" stroke="#111" stroke-width="3"/><path d="M${sx - 6} ${oben ? y + 31 : y + 3}h14" stroke="#fff" stroke-width="5"/><text x="${x}" y="${y + 25}" class="bw-sagt">${String(t).replace(/</g, "&lt;")}</text>`;
        },
        // Pfeil neben der Figur: Was bedeutet "nach links" aus ihrer Sicht?
        zeig(b) {
          const m = q(".bw-marke");
          if (!["links", "rechts", "vor"].includes(b)) return (m.innerHTML = "");
          const [x, y] = mitte(Z.x, Z.y);
          const d =
            b == "vor"
              ? "M34 0h34M56-13l14 13-14 13"
              : b == "links"
                ? "M34-6A36 36 0 0 0 6-37M20-45L4-37l10 14"
                : "M34 6A36 36 0 0 1 6 37M20 45L4 37l10-14";
          m.innerHTML = `<g transform="translate(${x} ${y}) rotate(${Z.w})"><path d="${d}" stroke="#111" stroke-width="13"/><path d="${d}" stroke="#ffe14d" stroke-width="6.5"/></g>`;
        },
        // Felder zum Anklicken (Vorhersage)
        felder(f) {
          const g = q(".bw-felder");
          g.innerHTML = K.map((z, y) =>
            z
              .map((c, x) =>
                "#_".includes(c)
                  ? ""
                  : `<rect x="${x * C + 3}" y="${y * C + 3}" width="${C - 6}" height="${C - 6}" rx="8" tabindex="0" role="button" aria-label="Reihe ${y + 1}, Feld ${x + 1}" data-x="${x}" data-y="${y}"/>`,
              )
              .join(""),
          ).join("");
          const nimm = e => {
            const r = e.target.closest("rect");
            if (!r) return;
            g.querySelectorAll(".an").forEach(a => a.classList.remove("an"));
            r.classList.add("an");
            f([+r.dataset.x, +r.dataset.y]);
          };
          g.onclick = nimm;
          g.onkeydown = e => {
            if (e.key != "Enter" && e.key != " ") return;
            e.preventDefault();
            nimm(e);
          };
        },
      };
      W.sicht = sicht;
      W.bild = jetzt => {
        if (!anim) return;
        const p = Math.min(1, (jetzt - anim.t) / anim.ms);
        const { von, nach, art } = anim;
        if (art == "stoss") {
          const s = Math.sin(Math.min(1, p) * Math.PI);
          setz(
            von.x + (nach.x - von.x) * s,
            von.y + (nach.y - von.y) * s,
            von.w + Math.sin(p * 18) * 5 * (1 - p),
          );
        } else {
          const e = p < 0.5 ? 2 * p * p : 1 - (2 - 2 * p) ** 2 / 2;
          const k = ["nimm", "ablegen", "gib", "belle", "melde"].includes(art)
            ? 1 + Math.sin(p * Math.PI) * 0.16
            : 1;
          setz(von.x + (nach.x - von.x) * e, von.y + (nach.y - von.y) * e, von.w + (nach.w - von.w) * e, k);
        }
        if (p >= 1) {
          if (art == "vor") maehen();
          if (art == "stoss") setz(von.x, von.y, von.w);
          anim = null;
        }
      };
      W.neu();
    };
    W.neu();
    return W;
  };
  WELTEN.bild = bild;
  WELTEN.THEMA = THEMA;
  WELTEN.DING = DING;
}
