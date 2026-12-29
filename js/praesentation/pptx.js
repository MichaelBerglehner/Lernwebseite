/* Liest eine PowerPoint-Datei (.pptx) direkt im Browser. Die Datei wird nirgends hochgeladen.

   Eine .pptx-Datei ist ein ZIP-Archiv mit vielen XML-Dateien. PPTX.lies(datei) macht daraus eine Beschreibung:
   design          Name des Designs
   folien          Liste, für jede Folie:
     titel, layout, notizen, worte
     texte         [{ text, art, absaetze: [{ text, worte }], groesse, schriften, kontrast }]
                   art: titel, untertitel, inhalt oder textfeld. groesse: kleinste Schrift in Punkt
     bilder        [{ alt, verzerrt }], verzerrt: 1 = richtig, 1.5 = um die Hälfte zu breit
     formen        Namen der Formen, zum Beispiel rightArrow, dazu "linie" für Linien und Pfeile
     links         [{ zu, zoom, zurueck }], zu ist die Nummer der Folie oder eine Adresse aus dem Internet,
                   zurueck: Beim Folienzoom ist „Zurück zum Zoom“ angehakt
     uebergang     { art, nach, klick, ton }, art ist leer, wenn nur die Zeit eingestellt ist
     animationen   [{ art, start, ziel }], start: klick, mit oder nach
     videos, tabellen, diagramme   Anzahl

   Die Regeln für den Folien-Check stehen in pruefen.js. */
const PPTX = (() => {
  /* ---------- ZIP-Archiv auspacken ---------- */
  // Entpacken ohne Hilfe des Browsers, nur für ältere Geräte
  function entpacke(q) {
    let pos = 0;
    let bit = 0;
    let n = 0;
    const aus = [];
    const hol = k => {
      while (n < k) {
        bit |= q[pos++] << n;
        n += 8;
      }
      const w = bit & ((1 << k) - 1);
      bit >>>= k;
      n -= k;
      return w;
    };
    const baum = L => {
      const zahl = Array(16).fill(0);
      L.forEach(l => zahl[l]++);
      zahl[0] = 0;
      const ab = [0, 0];
      for (let i = 1; i < 16; i++) ab[i + 1] = ab[i] + zahl[i];
      const sym = [];
      L.forEach((l, i) => l && (sym[ab[l]++] = i));
      return { zahl, sym };
    };
    const zeichen = b => {
      let code = 0;
      let erst = 0;
      let i = 0;
      for (let l = 1; l < 16; l++) {
        code |= hol(1);
        const z = b.zahl[l];
        if (code - z < erst) return b.sym[i + (code - erst)];
        i += z;
        erst = (erst + z) << 1;
        code <<= 1;
      }
      throw new Error("ZIP");
    };
    const LB = [
      3, 4, 5, 6, 7, 8, 9, 10, 11, 13, 15, 17, 19, 23, 27, 31, 35, 43, 51, 59, 67, 83, 99, 115, 131, 163, 195,
      227, 258,
    ];
    const LE = [0, 0, 0, 0, 0, 0, 0, 0, 1, 1, 1, 1, 2, 2, 2, 2, 3, 3, 3, 3, 4, 4, 4, 4, 5, 5, 5, 5, 0];
    const DB = [
      1, 2, 3, 4, 5, 7, 9, 13, 17, 25, 33, 49, 65, 97, 129, 193, 257, 385, 513, 769, 1025, 1537, 2049, 3073,
      4097, 6145, 8193, 12289, 16385, 24577,
    ];
    const DE = [
      0, 0, 0, 0, 1, 1, 2, 2, 3, 3, 4, 4, 5, 5, 6, 6, 7, 7, 8, 8, 9, 9, 10, 10, 11, 11, 12, 12, 13, 13,
    ];
    for (let letzter = 0; !letzter;) {
      letzter = hol(1);
      const art = hol(2);
      if (!art) {
        bit = n = 0;
        const l = q[pos] | (q[pos + 1] << 8);
        pos += 4;
        for (let i = 0; i < l; i++) aus.push(q[pos++]);
        continue;
      }
      let A;
      let B;
      if (art == 1) {
        A = baum(Array.from({ length: 288 }, (_, i) => (i < 144 ? 8 : i < 256 ? 9 : i < 280 ? 7 : 8)));
        B = baum(Array(30).fill(5));
      } else {
        const a = hol(5) + 257;
        const b = hol(5) + 1;
        const c = hol(4) + 4;
        const L = Array(19).fill(0);
        [16, 17, 18, 0, 8, 7, 9, 6, 10, 5, 11, 4, 12, 3, 13, 2, 14, 1, 15]
          .slice(0, c)
          .forEach(i => (L[i] = hol(3)));
        const H = baum(L);
        const M = [];
        while (M.length < a + b) {
          const s = zeichen(H);
          if (s < 16) M.push(s);
          else {
            const w = s == 16 ? M[M.length - 1] : 0;
            for (let k = s == 16 ? 3 + hol(2) : s == 17 ? 3 + hol(3) : 11 + hol(7); k; k--) M.push(w);
          }
        }
        A = baum(M.slice(0, a));
        B = baum(M.slice(a));
      }
      for (;;) {
        const s = zeichen(A);
        if (s < 256) aus.push(s);
        else if (s == 256) break;
        else {
          let l = LB[s - 257] + hol(LE[s - 257]);
          const d = zeichen(B);
          const w = DB[d] + hol(DE[d]);
          for (; l; l--) aus.push(aus[aus.length - w]);
        }
      }
    }
    return new Uint8Array(aus);
  }

  async function auspacken(u8) {
    if (window.DecompressionStream) {
      try {
        const s = new Blob([u8]).stream().pipeThrough(new DecompressionStream("deflate-raw"));
        return new Uint8Array(await new Response(s).arrayBuffer());
      } catch (e) {
        // weiter mit dem eigenen Programm
      }
    }
    return entpacke(u8);
  }

  // Archiv öffnen: gibt eine Funktion zurück, die eine Datei daraus holt (oder null)
  function zip(puffer) {
    const u = new Uint8Array(puffer);
    const v = new DataView(puffer);
    let e = u.length - 22;
    while (e >= 0 && v.getUint32(e, true) != 0x06054b50) e--;
    if (e < 0) return null;
    const D = {};
    let p = v.getUint32(e + 16, true);
    for (let i = v.getUint16(e + 10, true); i && v.getUint32(p, true) == 0x02014b50; i--) {
      const name = new TextDecoder().decode(u.subarray(p + 46, p + 46 + v.getUint16(p + 28, true)));
      D[name] = [v.getUint16(p + 10, true), v.getUint32(p + 20, true), v.getUint32(p + 42, true)];
      p += 46 + v.getUint16(p + 28, true) + v.getUint16(p + 30, true) + v.getUint16(p + 32, true);
    }
    const hol = async n => {
      if (!D[n]) return null;
      const [art, laenge, ort] = D[n];
      const a = ort + 30 + v.getUint16(ort + 26, true) + v.getUint16(ort + 28, true);
      const b = u.slice(a, a + laenge);
      return art == 8 ? auspacken(b) : b;
    };
    hol.namen = Object.keys(D);
    return hol;
  }

  /* ---------- Hilfen für XML ---------- */
  const alle = (x, n) => (x ? [...x.getElementsByTagNameNS("*", n)] : []);
  const eins = (x, n) => (x ? x.getElementsByTagNameNS("*", n)[0] : undefined);
  const kind = (x, n) => (x ? [...x.children].find(k => k.localName == n) : undefined);
  const pfad = (x, ...N) => N.reduce((k, n) => kind(k, n), x);
  const zahl = (x, n, sonst = 0) => (x?.hasAttribute(n) ? +x.getAttribute(n) : sonst);
  const REL = "http://schemas.openxmlformats.org/officeDocument/2006/relationships";
  const rid = (x, n = "id") => x?.getAttributeNS(REL, n) || "";

  // Größe eines Bilds in Pixeln aus den ersten Bytes: PNG, JPEG oder GIF
  function masse(u) {
    if (!u || u.length < 26) return null;
    const v = new DataView(u.buffer, u.byteOffset, u.length);
    if (v.getUint32(0) == 0x89504e47) return [v.getUint32(16), v.getUint32(20)];
    if (v.getUint32(0) == 0x47494638) return [v.getUint16(6, true), v.getUint16(8, true)];
    if (v.getUint16(0) != 0xffd8) return null;
    for (let p = 2; p + 9 < u.length;) {
      if (u[p] != 0xff) {
        p++;
        continue;
      }
      const m = u[p + 1];
      if (m >= 0xc0 && m <= 0xcf && ![0xc4, 0xc8, 0xcc].includes(m))
        return [v.getUint16(p + 7), v.getUint16(p + 5)];
      p += m == 0xff ? 1 : m >= 0xd0 && m <= 0xd9 ? 2 : 2 + v.getUint16(p + 2);
    }
    return null;
  }

  /* ---------- Datei lesen ---------- */
  async function lies(datei) {
    const hol = zip(datei instanceof ArrayBuffer ? datei : await datei.arrayBuffer());
    if (!hol || !hol.namen.includes("ppt/presentation.xml")) throw new Error("kein pptx");
    const text = async n => {
      const u = await hol(n);
      return u ? new TextDecoder().decode(u) : "";
    };
    const xml = async n => {
      const t = await text(n);
      return t ? new DOMParser().parseFromString(t, "application/xml") : null;
    };
    // Verweise einer Datei: { rId1: { ziel, art, aussen } }
    const bezuege = async n => {
      const x = await xml(n.replace(/([^/]+)$/, "_rels/$1.rels"));
      const R = {};
      alle(x, "Relationship").forEach(r => {
        const aussen = r.getAttribute("TargetMode") == "External";
        const t = r.getAttribute("Target");
        R[r.getAttribute("Id")] = {
          aussen,
          art: r.getAttribute("Type").split("/").pop(),
          ziel: aussen ? t : new URL(t, "https://x/" + n).pathname.slice(1),
        };
      });
      return R;
    };
    const merk = {};
    const einmal = (n, f) => (merk[n] = merk[n] || f());

    const P = await xml("ppt/presentation.xml");
    const PR = await bezuege("ppt/presentation.xml");
    const LISTE = alle(kind(P.documentElement, "sldIdLst"), "sldId").map(s => ({
      id: s.getAttribute("id"),
      datei: PR[rid(s)]?.ziel,
    }));
    const nummer = d => LISTE.findIndex(l => l.datei == d) + 1;
    const nummerVonId = id => LISTE.findIndex(l => l.id == id) + 1;
    const vorgabe = eins(P, "defaultTextStyle");

    // Master mit Design, Farben und Schriften
    const master = n =>
      einmal(n, async () => {
        const x = await xml(n);
        const R = await bezuege(n);
        const T = await xml(Object.values(R).find(r => r.art == "theme")?.ziel || "");
        const F = {};
        [...(eins(T, "clrScheme")?.children || [])].forEach(f => {
          const k = f.firstElementChild;
          F[f.localName] = k?.getAttribute("lastClr") || k?.getAttribute("val");
        });
        const karte = {};
        [...(eins(x, "clrMap")?.attributes || [])].forEach(a => (karte[a.name] = a.value));
        return {
          x,
          F,
          karte,
          design: eins(T, "theme")?.getAttribute("name") || "",
          haupt: pfad(eins(T, "majorFont"), "latin")?.getAttribute("typeface"),
          neben: pfad(eins(T, "minorFont"), "latin")?.getAttribute("typeface"),
        };
      });

    const layout = n =>
      einmal(n, async () => {
        const x = await xml(n);
        const R = await bezuege(n);
        const m = await master(Object.values(R).find(r => r.art == "slideMaster")?.ziel || "");
        return { x, m, name: eins(x, "cSld")?.getAttribute("name") || "" };
      });

    const SORTE = { ctrTitle: "title", subTitle: "body", obj: "body", "": "body", pic: "body" };
    const platz = s => {
      const p = eins(kind(s, "nvSpPr") || kind(s, "nvPicPr") || kind(s, "nvGraphicFramePr"), "ph");
      return p && { type: p.getAttribute("type") || "", idx: p.getAttribute("idx") || "0" };
    };
    const suche = (x, ph) => {
      const S = alle(x, "sp").map(s => [s, platz(s)]);
      return (S.find(([, p]) => p && p.idx == ph.idx && (p.type == ph.type || !ph.type || !p.type)) ||
        S.find(([, p]) => p && (SORTE[p.type] ?? p.type) == (SORTE[ph.type] ?? ph.type)))?.[0];
    };

    /* Farbe ausrechnen, zum Beispiel für den Kontrast */
    function farbe(fuellung, m) {
      const c = fuellung?.firstElementChild;
      if (!c) return null;
      let h = c.localName == "srgbClr" ? c.getAttribute("val") : c.getAttribute("lastClr");
      if (c.localName == "schemeClr") {
        const v = c.getAttribute("val");
        h = m.F[m.karte[v] || v];
      }
      if (!/^[0-9a-f]{6}$/i.test(h || "")) return null;
      let rgb = [0, 2, 4].map(i => parseInt(h.slice(i, i + 2), 16));
      const mal = zahl(kind(c, "lumMod"), "val", 1e5) / 1e5;
      const plus = (zahl(kind(c, "lumOff"), "val", 0) / 1e5) * 255;
      rgb = rgb.map(w => Math.min(255, w * mal + plus));
      return rgb;
    }
    // Ohne eigene Angabe hat Text die erste Textfarbe des Designs
    const schwarz = m => {
      const h = m.F[m.karte.tx1 || "dk1"] || "000000";
      return [0, 2, 4].map(i => parseInt(h.slice(i, i + 2), 16));
    };
    const hell = c => {
      const [r, g, b] = c.map(w => ((w /= 255) <= 0.03928 ? w / 12.92 : ((w + 0.055) / 1.055) ** 2.4));
      return 0.2126 * r + 0.7152 * g + 0.0722 * b;
    };
    const kontrast = (a, b) => {
      const [x, y] = [hell(a), hell(b)].sort((p, q) => q - p);
      return (x + 0.05) / (y + 0.05);
    };
    const grund = (x, m) => {
      const b = pfad(eins(x, "cSld"), "bg");
      if (!b) return undefined;
      const pr = kind(b, "bgPr");
      if (pr) return kind(pr, "solidFill") ? farbe(kind(pr, "solidFill"), m) : null;
      return farbe(kind(b, "bgRef"), m);
    };

    async function folie(l, i) {
      const x = await xml(l.datei);
      const R = await bezuege(l.datei);
      const L = await layout(Object.values(R).find(r => r.art == "slideLayout")?.ziel || "");
      const m = L.m;
      // Manches steht doppelt in der Datei: einmal für neue, einmal für alte Programme. Nur eines davon zählt.
      alle(x, "AlternateContent").forEach(a => {
        const neu = kind(a, "Choice");
        const alt = kind(a, "Fallback");
        const nimm = neu && !/am3d/.test(neu.getAttribute("Requires") || "") ? neu : alt || neu;
        a.replaceWith(...(nimm ? [...nimm.children] : []));
      });
      const f = {
        nr: i + 1,
        layout: L.name,
        titel: "",
        texte: [],
        bilder: [],
        formen: [],
        links: [],
        animationen: [],
        uebergang: null,
        notizen: "",
        videos: 0,
        tabellen: alle(x, "tbl").length,
        diagramme: alle(x, "chart").length,
        versteckt: x.documentElement.getAttribute("show") == "0",
      };
      const hinten = grund(x, m) ?? grund(L.x, m) ?? grund(m.x, m) ?? null;

      const verweis = (h, zoom) => {
        if (!h) return;
        const r = R[rid(h)];
        const tut = h.getAttribute("action") || "";
        if (/hlinksldjump/.test(tut) && r) f.links.push({ zu: nummer(r.ziel), zoom });
        else if (/hlinkshowjump/.test(tut)) {
          const w = tut.split("jump=")[1];
          const N = { firstslide: 1, lastslide: LISTE.length, nextslide: i + 2, previousslide: i };
          if (N[w]) f.links.push({ zu: N[w], zoom });
        } else if (r?.aussen) f.links.push({ zu: r.ziel, zoom });
      };

      // Texte: Titel, Inhalte und Textfelder
      for (const s of alle(x, "sp")) {
        const ph = platz(s);
        if (ph && /^(dt|ftr|sldNum|hdr)$/.test(ph.type)) continue;
        const art = !ph
          ? "textfeld"
          : /title$/i.test(ph.type) && ph.type != "subTitle"
            ? "titel"
            : ph.type == "subTitle"
              ? "untertitel"
              : "inhalt";
        const form = eins(kind(s, "spPr"), "prstGeom")?.getAttribute("prst");
        if (!ph && form && !(kind(s, "nvSpPr") && eins(s, "cNvSpPr")?.getAttribute("txBox") == "1"))
          f.formen.push(form);
        verweis(eins(kind(s, "nvSpPr"), "hlinkClick"));
        const t = kind(s, "txBody");
        if (!t) continue;
        const LS = ph && suche(L.x, ph);
        const MS = ph && suche(m.x, ph);
        const stil = eins(m.x, art == "titel" ? "titleStyle" : "bodyStyle");
        const ebenen = [t, kind(LS, "txBody"), kind(MS, "txBody")]
          .map(b => kind(b, "lstStyle"))
          .concat(ph ? stil : vorgabe);
        const skala = zahl(pfad(t, "bodyPr", "normAutofit"), "fontScale", 1e5) / 1e5;
        const fuell = kind(kind(s, "spPr"), "solidFill");
        const hintergrund = fuell ? farbe(fuell, m) : kind(kind(s, "spPr"), "gradFill") ? null : hinten;
        const o = {
          art,
          text: "",
          absaetze: [],
          groesse: 999,
          schriften: [],
          kontrast: 99,
          id: eins(s, "cNvPr")?.getAttribute("id"),
        };
        for (const a of alle(t, "p")) {
          const lvl = zahl(kind(a, "pPr"), "lvl") + 1;
          const erbe = n => {
            for (const e of ebenen) {
              const d = pfad(e, `lvl${lvl}pPr`, "defRPr");
              const w =
                d &&
                (n == "sz"
                  ? d.getAttribute("sz")
                  : n == "latin"
                    ? kind(d, "latin")?.getAttribute("typeface")
                    : kind(d, "solidFill"));
              if (w) return w;
            }
          };
          let zeile = "";
          for (const r of a.children) {
            if (r.localName == "br") zeile += " ";
            if (r.localName != "r" && r.localName != "fld") continue;
            const w = kind(r, "t")?.textContent || "";
            zeile += w;
            const pr = kind(r, "rPr");
            verweis(kind(pr, "hlinkClick"));
            if (!w.trim()) continue;
            o.groesse = Math.min(o.groesse, (+(pr?.getAttribute("sz") || erbe("sz") || 1800) / 100) * skala);
            const sch = kind(pr, "latin")?.getAttribute("typeface") || erbe("latin") || "+mn-lt";
            const name = sch == "+mj-lt" ? m.haupt : sch == "+mn-lt" ? m.neben : sch;
            if (!o.schriften.includes(name)) o.schriften.push(name);
            const vorn = farbe(kind(pr, "solidFill") || erbe("farbe"), m) || schwarz(m);
            if (vorn && hintergrund) o.kontrast = Math.min(o.kontrast, kontrast(vorn, hintergrund));
          }
          zeile = zeile.replace(/\s+/g, " ").trim();
          if (zeile) o.absaetze.push({ text: zeile, worte: zeile.split(" ").length });
        }
        o.text = o.absaetze.map(a => a.text).join(" ");
        if (!o.text) continue;
        if (art == "titel") f.titel = f.titel || o.text;
        f.texte.push(o);
      }

      // Bilder, dazu Videos (sie haben ein Vorschaubild)
      for (const b of alle(x, "pic")) {
        const nv = eins(b, "cNvPr");
        verweis(eins(kind(b, "nvPicPr"), "hlinkClick"));
        if (eins(b, "videoFile")) {
          f.videos++;
          continue;
        }
        if (eins(b, "audioFile")) continue;
        const ph = platz(b);
        const lage = pfad(b, "spPr", "xfrm") || (ph && pfad(suche(L.x, ph), "spPr", "xfrm"));
        const aus = kind(lage, "ext");
        const d = R[rid(eins(b, "blip"), "embed")]?.ziel;
        const g = d && masse(await hol(d));
        const s = eins(b, "srcRect");
        const w = g && g[0] * (1 - (zahl(s, "l") + zahl(s, "r")) / 1e5);
        const h = g && g[1] * (1 - (zahl(s, "t") + zahl(s, "b")) / 1e5);
        const v = w > 0 && h > 0 && aus ? zahl(aus, "cx") / zahl(aus, "cy") / (w / h) : 1;
        f.bilder.push({ alt: (nv?.getAttribute("descr") || "").trim(), verzerrt: v, datei: d });
      }
      alle(x, "cxnSp").forEach(c => {
        f.formen.push("linie");
        verweis(eins(kind(c, "nvCxnSpPr"), "hlinkClick"));
      });

      // Folienzoom. Steht zu „Zurück zum Zoom“ nichts in der Datei, ist das Häkchen gesetzt.
      alle(x, "sldZmObj").forEach(z =>
        f.links.push({
          zu: nummerVonId(z.getAttribute("sldId")),
          zoom: true,
          zurueck: !/^(0|false)$/.test(eins(z, "zmPr")?.getAttribute("returnToParent") || ""),
        }),
      );
      if (eins(x, "sectionZmObj") || eins(x, "summaryZmObj")) f.links.push({ zu: 0, zoom: true });

      // Übergang
      const u = eins(x, "transition");
      if (u) {
        const e = [...u.children].find(k => !/^(sndAc|extLst)$/.test(k.localName));
        f.uebergang = {
          art: e ? e.getAttribute("prst") || e.localName : "",
          nach: u.hasAttribute("advTm") ? zahl(u, "advTm") / 1000 : null,
          klick: !/^(0|false)$/.test(u.getAttribute("advClick") || "1"),
          ton: !!kind(u, "sndAc"),
        };
      }

      // Animationen
      const START = { clickEffect: "klick", withEffect: "mit", afterEffect: "nach" };
      alle(eins(x, "timing"), "cTn").forEach(c => {
        const a = c.getAttribute("presetClass");
        if (!a || /^(mediacall|verb)$/.test(a)) return;
        const ziel = eins(c, "spTgt");
        const p = eins(ziel, "pRg");
        f.animationen.push({
          art: { entr: "eingang", emph: "betont", exit: "ausgang", path: "pfad" }[a] || a,
          start: START[c.getAttribute("nodeType")] || "klick",
          ziel: (ziel?.getAttribute("spid") || "") + (p ? "." + p.getAttribute("st") : ""),
        });
      });

      // Notizen
      const n = Object.values(R).find(r => r.art == "notesSlide")?.ziel;
      if (n) {
        const nx = await xml(n);
        f.notizen = alle(nx, "sp")
          .filter(s => platz(s)?.type == "body")
          .flatMap(s =>
            alle(s, "p").map(p =>
              alle(p, "t")
                .map(t => t.textContent)
                .join(""),
            ),
          )
          .join(" ")
          .replace(/\s+/g, " ")
          .trim();
      }
      f.worte = f.texte
        .filter(t => t.art != "titel")
        .reduce((s, t) => s + t.absaetze.reduce((k, a) => k + a.worte, 0), 0);
      return f;
    }

    const folien = [];
    for (const [i, l] of LISTE.entries()) folien.push(await folie(l, i));
    const erster = Object.values(PR).find(r => r.art == "slideMaster")?.ziel;
    return { design: erster ? (await master(erster)).design : "", folien: folien.filter(f => !f.versteckt) };
  }

  return { lies, entpacke, zip, masse };
})();
