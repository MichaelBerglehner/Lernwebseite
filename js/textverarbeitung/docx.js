/* Liest eine Word-Datei (.docx) direkt im Browser. Die Datei wird nirgends hochgeladen.

   Eine .docx-Datei ist ein ZIP-Archiv mit XML-Dateien. DOCX.lies(datei) macht daraus eine Beschreibung:
   name        Dateiname ohne Endung
   absaetze    alle Absätze außerhalb von Tabellen: { text, leer, ausrichtung, vor, nach, zeile, links, erste, liste,
               rahmen, fuellung, umbruch, zeichen }
               ausrichtung: links, rechts, mitte oder block. vor und nach in Punkt. zeile: 1.5 = 1,5 Zeilen
               links und erste: Einzug in cm. liste: punkt, nummer oder leer. umbruch: davor beginnt eine neue Seite
   zeichen     gleich formatierte Stücke: { text, schrift, groesse, farbe, fett, kursiv, unter, gross, effekt,
               rahmen }
   tabellen    { spalten, zeilen: [{ hoehe, zellen: [{ text, absaetze, spannt, senkrecht, fuellung, vAus, breite }] }],
               aussen } aussen: Dicke der Außenlinie in Punkt
   bilder      { alt, breite, hoehe, verzerrt, umbruch, geschnitten, datei, nr } Maße in cm, verzerrt: 1 = richtig
               umbruch: zeile, quadrat, eng, obenunten, hinter oder vor. datei: Name im Archiv
               nr: die wievielte Zeichnung im Dokument, auch bei Formen. absaetze zählen sie mit objekte
               links: Abstand vom linken Rand des Papiers, auch bei Formen. null = steht in der Zeile
   formen      { art, text, farbe, breite, hoehe, textfeld, ebene, linie, zeichen, absaetze }
   kopf, fuss  { text, seitenzahl, absaetze } und kopf1, fuss1 für die erste Seite, falls sie anders ist
   ersteAnders true, wenn „Erste Seite anders“ eingeschaltet ist
   seite       { oben, unten, links, rechts, breite, hoehe, quer, rahmen } in cm
   silben      true, wenn die automatische Silbentrennung an ist
   seiten      Anzahl der Seiten beim letzten Speichern, 0 = unbekannt

   Die Regeln für den Word-Check stehen in pruefen.js. Das ZIP-Archiv öffnet js/praesentation/pptx.js. */
const DOCX = (() => {
  const alle = (x, n) => (x ? [...x.getElementsByTagNameNS("*", n)] : []);
  const eins = (x, n) => (x ? x.getElementsByTagNameNS("*", n)[0] : undefined);
  const kind = (x, n) => (x ? [...x.children].find(k => k.localName == n) : undefined);
  const pfad = (x, ...N) => N.reduce((k, n) => kind(k, n), x);
  // Attribute ohne Rücksicht auf den Namensraum, damit auch „Strict Open XML“ funktioniert
  const att = (x, n = "val") => (x ? [...x.attributes].find(a => a.localName == n)?.value : undefined);
  const zahl = (x, n, sonst = 0) => {
    const w = parseFloat(att(x, n));
    return Number.isFinite(w) ? w : sonst;
  };
  const an = x => !!x && !/^(0|false|off|none)$/.test(att(x) ?? "1");
  const CM = 566.929; // Zwanzigstelpunkt in einem Zentimeter
  const EMU = 360000;

  async function lies(datei) {
    const puffer = datei instanceof ArrayBuffer ? datei : await datei.arrayBuffer();
    const hol = PPTX.zip(puffer);
    if (!hol) throw new Error("kein docx");
    const xml = async n => {
      const u = n && (await hol(n));
      return u ? new DOMParser().parseFromString(new TextDecoder().decode(u), "application/xml") : null;
    };
    const bezuege = async n => {
      const x = await xml(n.replace(/([^/]+)$/, "_rels/$1.rels"));
      const R = {};
      alle(x, "Relationship").forEach(r => {
        const aussen = r.getAttribute("TargetMode") == "External";
        const t = r.getAttribute("Target");
        R[r.getAttribute("Id")] = {
          art: r.getAttribute("Type").split("/").pop(),
          ziel: aussen ? t : new URL(t, "https://x/" + n).pathname.slice(1),
        };
      });
      return R;
    };
    const wurzel = alle(await xml("_rels/.rels"), "Relationship").find(r =>
      /\/officeDocument$/.test(r.getAttribute("Type")),
    );
    const HAUPT = wurzel?.getAttribute("Target").replace(/^\//, "") || "word/document.xml";
    const X = await xml(HAUPT);
    if (!eins(X, "body")) throw new Error("kein docx");
    // „Strict Open XML“ rechnet mit anderen Maßen. Das wählt in Word fast niemand.
    if (/purl\.oclc\.org/.test(X.documentElement.namespaceURI)) {
      throw Object.assign(new Error("strict"), {
        hinweis:
          "Diese Datei hat das Format „Strict Open XML“. Wähle beim Speichern „Word-Dokument (*.docx)“ aus.",
      });
    }
    const R = await bezuege(HAUPT);
    const teil = async art => xml(Object.values(R).find(r => r.art == art)?.ziel);
    const [STILE, NUMMERN, EINST, THEMA] = await Promise.all(
      ["styles", "numbering", "settings", "theme"].map(teil),
    );

    /* ---------- Design: Farben und Schriften ---------- */
    const F = {};
    [...(eins(THEMA, "clrScheme")?.children || [])].forEach(f => {
      const k = f.firstElementChild;
      F[f.localName] = (k?.getAttribute("lastClr") || k?.getAttribute("val") || "").toUpperCase();
    });
    const KURZ = { tx1: "dk1", bg1: "lt1", tx2: "dk2", bg2: "lt2" };
    const haupt = pfad(eins(THEMA, "majorFont"), "latin")?.getAttribute("typeface") || "Calibri Light";
    const neben = pfad(eins(THEMA, "minorFont"), "latin")?.getAttribute("typeface") || "Calibri";
    // Farbe einer Form: fest angegeben oder aus dem Design, dazu heller oder dunkler
    const formFarbe = f => {
      const c = f?.firstElementChild;
      if (!c) return null;
      let h = c.localName == "srgbClr" ? c.getAttribute("val") : c.getAttribute("lastClr");
      if (c.localName == "schemeClr") h = F[KURZ[c.getAttribute("val")] || c.getAttribute("val")];
      if (!/^[0-9a-f]{6}$/i.test(h || "")) return null;
      const mal = zahl(kind(c, "lumMod"), "val", 1e5) / 1e5;
      const plus = (zahl(kind(c, "lumOff"), "val", 0) / 1e5) * 255;
      return [0, 2, 4]
        .map(i =>
          Math.min(255, Math.round(parseInt(h.slice(i, i + 2), 16) * mal + plus))
            .toString(16)
            .padStart(2, "0"),
        )
        .join("")
        .toUpperCase();
    };

    /* ---------- Formatvorlagen ---------- */
    const S = {};
    let normal = "";
    alle(STILE, "style").forEach(s => {
      const id = att(s, "styleId");
      S[id] = s;
      if (att(s, "type") == "paragraph" && /^(1|true)$/.test(att(s, "default") || "")) normal = id;
    });
    // Vorlage mit allen Vorlagen, auf denen sie beruht, die allgemeinste zuerst
    const kette = id => {
      const K = [];
      for (let s = S[id], n = 0; s && n < 20; s = S[att(kind(s, "basedOn"))], n++) K.unshift(s);
      return K;
    };
    const VOR = eins(STILE, "docDefaults");

    function zeichenArt(quellen) {
      const z = {
        schrift: neben,
        groesse: 10,
        farbe: "000000",
        fett: false,
        kursiv: false,
        unter: false,
        gross: false,
        effekt: false,
        rahmen: false,
      };
      for (const p of quellen) {
        if (!p) continue;
        for (const e of p.children) {
          const n = e.localName;
          if (n == "rFonts") {
            const t = att(e, "asciiTheme") || att(e, "hAnsiTheme");
            if (t) z.schrift = /^major/.test(t) ? haupt : neben;
            else z.schrift = att(e, "ascii") || att(e, "hAnsi") || z.schrift;
          } else if (n == "sz") z.groesse = zahl(e, "val", 20) / 2;
          else if (n == "color") {
            const w = (att(e) || "auto").toUpperCase();
            z.farbe = w == "AUTO" ? "000000" : w;
          } else if (n == "b") z.fett = an(e);
          else if (n == "i") z.kursiv = an(e);
          else if (n == "u") z.unter = an(e);
          else if (n == "caps") z.gross = an(e);
          else if (n == "bdr") z.rahmen = an(e) && att(e) != "nil";
          else if (/^(shadow|glow|reflection|textOutline|outline|emboss|imprint)$/.test(n)) z.effekt = an(e);
        }
      }
      return z;
    }

    const nummerArt = (id, ebene) => {
      const n = alle(NUMMERN, "num").find(x => att(x, "numId") == id);
      const a = alle(NUMMERN, "abstractNum").find(
        x => att(x, "abstractNumId") == att(kind(n, "abstractNumId")),
      );
      const l = [...(a?.children || [])].find(x => x.localName == "lvl" && att(x, "ilvl") == ebene);
      return att(kind(l, "numFmt")) == "bullet" ? "punkt" : "nummer";
    };

    function absatzArt(quellen) {
      const a = {
        ausrichtung: "links",
        vor: 0,
        nach: 0,
        zeile: 1,
        links: 0,
        erste: 0,
        liste: "",
        rahmen: false,
        fuellung: null,
        umbruch: false,
      };
      let num = null;
      let ebene = "0";
      for (const p of quellen) {
        if (!p) continue;
        for (const e of p.children) {
          const n = e.localName;
          if (n == "jc") {
            a.ausrichtung =
              { center: "mitte", right: "rechts", end: "rechts", both: "block", distribute: "block" }[
                att(e)
              ] || "links";
          } else if (n == "spacing") {
            a.vor = zahl(e, "before", a.vor * 20) / 20;
            a.nach = zahl(e, "after", a.nach * 20) / 20;
            if (att(e, "line")) {
              // „Genau“ und „Mindestens“ stehen in Punkt, sonst zählt das Vielfache einer Zeile
              const fest = /^(exact|atLeast)$/.test(att(e, "lineRule") || "");
              a.zeile = zahl(e, "line") / (fest ? 20 : 240);
              a.zeileFest = fest;
            }
          } else if (n == "ind") {
            a.links = zahl(e, "left", zahl(e, "start", a.links * CM)) / CM;
            a.erste = att(e, "hanging") ? -zahl(e, "hanging") / CM : zahl(e, "firstLine", a.erste * CM) / CM;
          } else if (n == "numPr") {
            num = att(kind(e, "numId")) ?? num;
            ebene = att(kind(e, "ilvl")) ?? ebene;
          } else if (n == "pBdr") {
            a.rahmen = ["top", "left", "bottom", "right"].every(k => {
              const r = kind(e, k);
              return r && !/^(nil|none)$/.test(att(r));
            });
          } else if (n == "shd") a.fuellung = fuellung(e);
          else if (n == "pageBreakBefore") a.umbruch = an(e);
        }
      }
      if (num && num != "0") a.liste = nummerArt(num, ebene);
      return a;
    }
    const fuellung = e => {
      const w = (att(e, "fill") || "auto").toUpperCase();
      return w == "AUTO" ? null : w;
    };

    /* ---------- Absatz mit seinen Zeichen ---------- */
    const imAbsatz = (e, p) => {
      for (let k = e.parentNode; k; k = k.parentNode)
        if (k.localName == "p" && k.namespaceURI == p.namespaceURI) return k == p;
      return false;
    };

    // tab: Vorgaben einer Tabellenvorlage. ort: Verweise der Datei, in der der Absatz steht
    function absatz(p, tab = {}) {
      const pp = kind(p, "pPr");
      const id = att(kind(pp, "pStyle")) || normal;
      const K = kette(id);
      const a = absatzArt([pfad(VOR, "pPrDefault", "pPr"), tab.pPr, ...K.map(s => kind(s, "pPr")), pp]);
      a.stil = att(kind(S[id], "name")) || "";
      a.zeichen = [];
      a.objekte = 0;
      a.felder = "";
      let text = "";
      let neu = false;
      const grund = [pfad(VOR, "rPrDefault", "rPr"), tab.rPr, ...K.map(s => kind(s, "rPr"))];
      for (const r of alle(p, "r")) {
        if (!imAbsatz(r, p)) continue;
        const rp = kind(r, "rPr");
        let t = "";
        for (const e of r.children) {
          const n = e.localName;
          if (n == "t") t += e.textContent;
          else if (n == "tab") t += "\t";
          else if (n == "noBreakHyphen") t += "\u2011";
          else if (n == "br" || n == "cr") {
            if (att(e, "type") == "page") {
              if (text.trim() || t.trim()) neu = true;
              else a.umbruch = true;
            } else t += "\n";
          } else if (n == "instrText") a.felder += " " + e.textContent;
          else if (n == "drawing" || n == "pict" || n == "object") a.objekte++;
          else if (n == "sym") t += "•";
        }
        if (!t) continue;
        const z = zeichenArt([...grund, ...kette(att(kind(rp, "rStyle"))).map(s => kind(s, "rPr")), rp]);
        const v = a.zeichen[a.zeichen.length - 1];
        const gleich = v && Object.keys(z).every(k => z[k] === v[k]);
        if (gleich) v.text += t;
        else a.zeichen.push({ ...z, text: t });
        text += t;
      }
      alle(p, "fldSimple").forEach(f => (a.felder += " " + (att(f, "instr") || "")));
      a.text = text;
      a.leer = !text.trim() && !a.objekte;
      a.danach = neu; // Der Seitenumbruch steht am Ende dieses Absatzes
      return a;
    }

    /* ---------- Tabellen ---------- */
    const inTabelle = (e, t) => {
      for (let k = e.parentNode; k; k = k.parentNode) if (k.localName == "tbl") return k == t;
      return false;
    };
    function tabelle(t) {
      const pr = kind(t, "tblPr");
      const K = kette(att(kind(pr, "tblStyle")));
      const look = kind(pr, "tblLook");
      const wert = parseInt(att(look) || "0", 16);
      const gilt = (n, bit) => (att(look, n) ? /^(1|true)$/.test(att(look, n)) : !!(wert & bit));
      const G = {
        firstRow: gilt("firstRow", 0x20),
        lastRow: gilt("lastRow", 0x40),
        firstCol: gilt("firstColumn", 0x80),
        lastCol: gilt("lastColumn", 0x100),
        band: !gilt("noHBand", 0x200),
      };
      const teil = art =>
        K.flatMap(s => [...s.children].filter(x => x.localName == "tblStylePr" && att(x, "type") == art));
      const Z = alle(t, "tr").filter(r => inTabelle(r, t));
      const zeilen = Z.map((r, i) => {
        const C = alle(r, "tc").filter(c => inTabelle(c, t));
        let sp = zahl(pfad(r, "trPr", "gridBefore"), "val", 0);
        return {
          hoehe: zahl(pfad(r, "trPr", "trHeight"), "val") / CM,
          kopf: an(pfad(r, "trPr", "tblHeader")),
          zellen: C.map((c, j) => {
            const cp = kind(c, "tcPr");
            const P = [
              ...K,
              ...(G.band ? teil((i - (G.firstRow ? 1 : 0)) % 2 ? "band2Horz" : "band1Horz") : []),
              ...(G.firstCol && !j ? teil("firstCol") : []),
              ...(G.lastCol && j == C.length - 1 ? teil("lastCol") : []),
              ...(G.lastRow && i == Z.length - 1 ? teil("lastRow") : []),
              ...(G.firstRow && !i ? teil("firstRow") : []),
            ];
            // Aus allen passenden Teilen der Tabellenvorlage eine Vorgabe bauen, der letzte gewinnt
            const sammle = n => {
              const T = P.map(s => kind(s, n)).filter(Boolean);
              return T.length ? { children: T.flatMap(x => [...x.children]) } : null;
            };
            const tab = { rPr: sammle("rPr"), pPr: sammle("pPr") };
            const stil = P.map(s => pfad(s, "tcPr", "shd"))
              .filter(Boolean)
              .pop();
            const spannt = zahl(kind(cp, "gridSpan"), "val", 1);
            const v = kind(cp, "vMerge");
            const z = {
              spalte: sp,
              spannt,
              senkrecht: v ? (att(v) == "restart" ? "start" : "weiter") : "",
              fuellung: kind(cp, "shd") ? fuellung(kind(cp, "shd")) : stil ? fuellung(stil) : null,
              vAus: { center: "mitte", bottom: "unten" }[att(kind(cp, "vAlign"))] || "oben",
              breite: zahl(kind(cp, "tcW"), "w") / CM,
              absaetze: alle(c, "p")
                .filter(p => inZelle(p, c))
                .map(p => absatz(p, tab)),
            };
            z.text = z.absaetze
              .map(a => a.text)
              .join("\n")
              .trim();
            sp += spannt;
            return z;
          }),
        };
      });
      const gitter = [...(kind(t, "tblGrid")?.children || [])].filter(g => g.localName == "gridCol");
      const rand = kind(pr, "tblBorders");
      const ecke = Z[0] && pfad(kind(Z[0], "tc"), "tcPr", "tcBorders");
      const dick = b => {
        const k = kind(b, "top");
        return k && !/^(nil|none)$/.test(att(k)) ? zahl(k, "sz") / 8 : 0;
      };
      return {
        zeilen,
        spalten: Math.max(0, ...zeilen.map(z => z.zellen.reduce((n, c) => n + c.spannt, 0))),
        breiten: gitter.map(g => zahl(g, "w") / CM),
        aussen: Math.max(dick(ecke), dick(rand), ...K.map(s => dick(pfad(s, "tblPr", "tblBorders")))),
        ausrichtung: { center: "mitte", right: "rechts", end: "rechts" }[att(kind(pr, "jc"))] || "links",
      };
    }
    // Absatz direkt in dieser Zelle, nicht in einem Textfeld oder in einer Tabelle darin
    function inZelle(p, c) {
      for (let k = p.parentNode; k; k = k.parentNode) {
        if (k.localName == "txbxContent") return false;
        if (k.localName == "tc") return k == c;
      }
      return false;
    }

    /* ---------- Bilder und Formen ---------- */
    // Manches steht doppelt in der Datei: einmal für neue, einmal für alte Programme. Nur eines davon zählt.
    const entdoppeln = x =>
      alle(x, "AlternateContent").forEach(a => {
        const nimm = kind(a, "Choice") || kind(a, "Fallback");
        a.replaceWith(...(nimm ? [...nimm.children] : []));
      });
    // Gelöschter Text aus „Änderungen nachverfolgen“ zählt nicht
    const aufraeumen = x => {
      entdoppeln(x);
      ["del", "moveFrom", "delText"].forEach(n => alle(x, n).forEach(e => e.remove()));
    };

    const UMBRUCH = {
      wrapSquare: "quadrat",
      wrapTight: "eng",
      wrapThrough: "eng",
      wrapTopAndBottom: "obenunten",
    };
    async function objekte(x, bez) {
      const bilder = [];
      const formen = [];
      for (const [nr, z] of alle(x, "drawing").entries()) {
        const rahmen = kind(z, "anchor") || kind(z, "inline");
        if (!rahmen) continue;
        const fest = rahmen.localName == "inline";
        const w = [...rahmen.children].find(k => /^wrap/.test(k.localName));
        const umbruch = fest
          ? "zeile"
          : UMBRUCH[w?.localName] || (/^(1|true)$/.test(att(rahmen, "behindDoc") || "") ? "hinter" : "vor");
        const aus = kind(rahmen, "extent");
        const ebene = zahl(rahmen, "relativeHeight");
        const stelle = n => (parseFloat(pfad(rahmen, n, "posOffset")?.textContent) || 0) / EMU;
        const lage = {
          x: stelle("positionH"),
          y: stelle("positionV"),
          vonX: att(kind(rahmen, "positionH"), "relativeFrom"),
          ausX: pfad(rahmen, "positionH", "align")?.textContent.trim(),
        };
        for (const b of alle(rahmen, "pic")) {
          if (b.namespaceURI && !/picture/.test(b.namespaceURI)) continue;
          const g = pfad(b, "spPr", "xfrm", "ext") || aus;
          const s = eins(b, "srcRect");
          const d = bez[att(eins(b, "blip"), "embed")]?.ziel;
          const m = d && PPTX.masse(await hol(d));
          const rand = ["l", "t", "r", "b"].map(k => zahl(s, k) / 1e5);
          const bb = m && m[0] * (1 - rand[0] - rand[2]);
          const hh = m && m[1] * (1 - rand[1] - rand[3]);
          bilder.push({
            alt: (att(kind(rahmen, "docPr"), "descr") || "").trim(),
            breite: zahl(g, "cx") / EMU,
            hoehe: zahl(g, "cy") / EMU,
            verzerrt: bb > 0 && hh > 0 && zahl(g, "cy") ? zahl(g, "cx") / zahl(g, "cy") / (bb / hh) : 1,
            geschnitten: rand.some(k => k > 0.004),
            rand,
            datei: d,
            nr,
            umbruch,
            ebene,
            ...lage,
          });
        }
        for (const w of alle(rahmen, "wsp")) {
          const sp = kind(w, "spPr");
          const g = pfad(sp, "xfrm", "ext") || aus;
          const o = pfad(sp, "xfrm", "off");
          const inGruppe = w.parentNode.localName != "graphicData";
          const voll = kind(sp, "solidFill");
          const keine = kind(sp, "noFill");
          const P = alle(kind(w, "txbx"), "p").map(p => absatz(p));
          formen.push({
            art: eins(sp, "prstGeom")?.getAttribute("prst") || (kind(sp, "custGeom") ? "frei" : ""),
            text: P.map(p => p.text)
              .join("\n")
              .trim(),
            absaetze: P,
            zeichen: P.flatMap(p => p.zeichen),
            farbe: voll
              ? formFarbe(voll)
              : keine
                ? null
                : kind(sp, "gradFill")
                  ? formFarbe(eins(kind(sp, "gradFill"), "gs"))
                  : formFarbe(pfad(w, "style", "fillRef")),
            linie: !pfad(sp, "ln", "noFill"),
            vonX: lage.vonX,
            ausX: lage.ausX,
            textfeld: /^(1|true)$/.test(att(kind(w, "cNvSpPr"), "txBox") || ""),
            nr,
            breite: zahl(g, "cx") / EMU,
            hoehe: zahl(g, "cy") / EMU,
            umbruch,
            ebene: ebene + formen.length / 1000,
            x: lage.x + (inGruppe ? zahl(o, "x") / EMU : 0),
            y: lage.y + (inGruppe ? zahl(o, "y") / EMU : 0),
          });
        }
      }
      return { bilder, formen };
    }

    /* ---------- Hauptteil ---------- */
    aufraeumen(X);
    const body = eins(X, "body");
    const d = {
      name: (datei.name || "").replace(/\.docx$/i, ""),
      absaetze: [],
      tabellen: [],
      folge: [],
      ...(await objekte(body, R)),
    };
    let neueSeite = false;
    const lauf = e => {
      for (const k of e.children) {
        if (k.localName == "p") {
          const a = absatz(k);
          if (neueSeite) a.umbruch = true;
          neueSeite = a.danach;
          // Ein Seitenumbruch in einem sonst leeren Absatz gilt für den nächsten
          if (a.umbruch && a.leer && !a.danach) {
            neueSeite = true;
            a.nurUmbruch = true;
          }
          d.absaetze.push(a);
          d.folge.push(a);
        } else if (k.localName == "tbl") {
          const t = tabelle(k);
          t.nach = d.absaetze.length;
          d.tabellen.push(t);
          d.folge.push(t);
        } else if (/^(sdt|sdtContent|customXml|ins|moveTo)$/.test(k.localName)) lauf(k);
      }
    };
    lauf(body);

    /* ---------- Seite, Kopf- und Fußzeile ---------- */
    const A = alle(body, "sectPr").pop();
    const m = kind(A, "pgMar");
    const g = kind(A, "pgSz");
    d.seite = {
      oben: zahl(m, "top") / CM,
      unten: zahl(m, "bottom") / CM,
      links: zahl(m, "left") / CM,
      rechts: zahl(m, "right") / CM,
      breite: zahl(g, "w") / CM,
      hoehe: zahl(g, "h") / CM,
      quer: zahl(g, "w") > zahl(g, "h"),
      rahmen: !!kind(A, "pgBorders")?.children.length,
    };
    // Wo steht ein Bild oder eine Form auf dem Blatt? Word rechnet vom Papier, vom Seitenrand oder von der Spalte aus
    const blatt = d.seite;
    [...d.bilder, ...d.formen].forEach(o => {
      const papier = o.vonX == "page";
      const breite = papier ? blatt.breite : blatt.breite - blatt.links - blatt.rechts;
      const ab = papier ? 0 : blatt.links;
      const frei = breite - o.breite;
      o.links =
        o.umbruch == "zeile"
          ? null
          : ({ left: ab, inside: ab, center: ab + frei / 2, right: ab + frei, outside: ab + frei }[o.ausX] ??
            ab + o.x);
    });
    d.ersteAnders = an(kind(A, "titlePg"));
    const leer = () => ({ text: "", seitenzahl: false, datum: false, absaetze: [], bilder: [], formen: [] });
    const rand = async (art, typ) => {
      const v = [...(A?.children || [])].find(
        k => k.localName == art && (att(k, "type") || "default") == typ,
      );
      const ziel = v && R[att(v, "id")]?.ziel;
      const x = ziel && (await xml(ziel));
      if (!x) return leer();
      aufraeumen(x);
      const P = alle(x, "p")
        .filter(p => !innenIn(p, "txbxContent"))
        .map(p => absatz(p));
      const o = await objekte(x, await bezuege(ziel));
      const felder =
        P.map(p => p.felder).join(" ") +
        alle(x, "instrText")
          .map(e => e.textContent)
          .join(" ");
      return {
        text: [...P.map(p => p.text), ...o.formen.map(f => f.text)]
          .filter(t => t.trim())
          .join(" ")
          .trim(),
        seitenzahl: /\bPAGE\b/.test(felder) || !!eins(x, "pgNum"),
        datum: /\b(DATE|TIME|SAVEDATE|CREATEDATE|PRINTDATE)\b/.test(felder),
        absaetze: P,
        ...o,
      };
    };
    const innenIn = (e, n) => {
      for (let k = e.parentNode; k; k = k.parentNode) if (k.localName == n) return true;
      return false;
    };
    d.kopf = await rand("headerReference", "default");
    d.fuss = await rand("footerReference", "default");
    d.kopf1 = d.ersteAnders ? await rand("headerReference", "first") : d.kopf;
    d.fuss1 = d.ersteAnders ? await rand("footerReference", "first") : d.fuss;
    d.silben = an(eins(EINST, "autoHyphenation"));
    d.seiten = +(eins(await xml("docProps/app.xml"), "Pages")?.textContent || 0);
    d.text = [
      ...d.folge.map(x => (x.zeilen ? x.zeilen.flatMap(z => z.zellen.map(c => c.text)).join("\n") : x.text)),
      ...d.formen.map(f => f.text),
    ].join("\n");
    return d;
  }

  return { lies };
})();
