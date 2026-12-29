/* Tastatur mit Händen für den Tippberg.

   TASTATUR.neu(el) zeichnet eine deutsche Tastatur mit zwei Händen in das Element el und liefert:
   zeig(zeichen)          hebt die Taste hervor und schickt den richtigen Finger dorthin
   ruhe()                 alle Finger auf die Grundstellung
   druck(zeichen, gut)    Taste kurz grün oder rot aufleuchten lassen
   art({haende, farben, buchstaben, bekannt})   was zu sehen ist
   TASTATUR.ort(zeichen)  liefert {taste, finger, gross, dritt}. Finger: 0 = linker kleiner Finger bis 3 = linker
                          Zeigefinger, 4 = Daumen, 6 = rechter Zeigefinger bis 9 = rechter kleiner Finger
                          gross: mit Umschalttaste, dritt: mit AltGr */
const TASTATUR = (() => {
  const U = 48; // Abstand von Taste zu Taste
  // Jede Taste: Zeichen, Zeichen mit Umschalttaste, Finger
  const REIHEN = [
    [0, '^°0 1!0 2"1 3§2 4$3 5%3 6&6 7/6 8(7 9)8 0=9 ß?9 ´`9'],
    [1.5, "qQ0 wW1 eE2 rR3 tT3 zZ6 uU6 iI7 oO8 pP9 üÜ9 +*9"],
    [1.75, "aA0 sS1 dD2 fF3 gG3 hH6 jJ6 kK7 lL8 öÖ9 äÄ9 #'9"],
    [1.25, "<>0 yY0 xX1 cC2 vV3 bB3 nN6 mM6 ,;7 .:8 -_9"],
  ];
  // Dritte Belegung: Diese Zeichen gibt es mit AltGr. Auf der Tastatur stehen sie nur in Modul 1.3 (css/studio.css).
  const DRITT = { "@": "q", "€": "e", "{": "7", "[": "8", "]": "9", "}": "0", "\\": "ß", "~": "+", "|": "<" };
  // Tasten ohne Schriftzeichen: Name, Reihe, Anfang, Breite, Beschriftung, Finger
  const SONDER = [
    ["zurueck", 0, 13, 2, "⟵", 9],
    ["tab", 1, 0, 1.5, "Tab", 0],
    ["fest", 2, 0, 1.75, "Fest", 0],
    ["links", 3, 0, 1.25, "⇧", 0],
    ["rechts", 3, 12.25, 2.75, "⇧", 9],
    ["strg", 4, 0, 1.25, "Strg", 0],
    ["win", 4, 1.25, 1.25, "", 0],
    ["alt", 4, 2.5, 1.25, "Alt", 4],
    ["leer", 4, 3.75, 6.25, "", 4],
    ["altgr", 4, 10, 1.25, "AltGr", 4],
    ["win2", 4, 11.25, 1.25, "", 9],
    ["menue", 4, 12.5, 1.25, "", 9],
    ["strg2", 4, 13.75, 1.25, "Strg", 9],
  ];
  const FINGER = [
    "linker kleiner Finger",
    "linker Ringfinger",
    "linker Mittelfinger",
    "linker Zeigefinger",
    "Daumen",
    "",
    "rechter Zeigefinger",
    "rechter Mittelfinger",
    "rechter Ringfinger",
    "rechter kleiner Finger",
  ];
  const ORT = {};
  const MITTE = {}; // Mittelpunkt jeder Taste
  const f1 = n => +n.toFixed(1);

  REIHEN.forEach(([x0, T], r) =>
    T.split(" ").forEach((t, i) => {
      const [a, b, f] = [t[0], t[1], +t[2]];
      ORT[a] = { taste: a, finger: f, gross: false };
      ORT[b] = { taste: a, finger: f, gross: true };
      MITTE[a] = [(x0 + i) * U + 22, r * U + 22];
    }),
  );
  SONDER.forEach(([n, r, x, b]) => (MITTE[n] = [x * U + (b * U - 4) / 2, r * U + 22]));
  Object.entries(DRITT).forEach(
    ([c, t]) => (ORT[c] = { taste: t, finger: ORT[t].finger, gross: false, dritt: true }),
  );
  MITTE.enter = [14.35 * U, 1.9 * U + 22];
  ORT[" "] = { taste: "leer", finger: 4, gross: false };
  ORT["\n"] = { taste: "enter", finger: 9, gross: false };

  /* Hände: gezeichnet wird die linke, die rechte ist ihr Spiegelbild (x wird zu 648 − x).
     Jeder Finger: Knöchel, Fingerspitze in Ruhe, Breite */
  const SPIEGEL = 648;
  const HAND = [
    { k: [92, 240], s: [108, 132], b: 29 }, // kleiner Finger
    { k: [134, 220], s: [156, 128], b: 33 },
    { k: [178, 214], s: [204, 127], b: 34 },
    { k: [222, 224], s: [250, 130], b: 33 }, // Zeigefinger
    { k: [226, 302], s: [292, 212], b: 35 }, // Daumen
  ];
  const BALLEN = "M92 242L134 222 178 216 222 226 236 264 238 302 214 346 208 420H108L104 342Z";

  // Ein Finger als Kurve vom Knöchel zur Spitze: Je kürzer der Weg, desto stärker ist er gebeugt
  function finger(h, s, i) {
    const [kx, ky] = h.k;
    const dx = s[0] - kx;
    const dy = s[1] - ky;
    const l = Math.hypot(dx, dy) || 1;
    const beuge = i == 4 ? 16 : Math.max(-6, (128 - l) * 0.16);
    const mx = kx + dx * 0.52 + (-dy / l) * -beuge;
    const my = ky + dy * 0.52 + (dx / l) * -beuge;
    return `M${f1(kx)} ${f1(ky)}Q${f1(mx)} ${f1(my)} ${f1(s[0])} ${f1(s[1])}`;
  }

  let zahl = 0;

  function neu(el) {
    const id = "tt" + ++zahl;
    const taste = (n, x, r, b, text, f, klasse = "") =>
      `<g class="t ${klasse}" data-t="${n == '"' ? "&quot;" : n.replace("<", "&lt;")}" data-f="${f}"><rect x="${f1(x * U)}" y="${r * U + 3}" width="${f1(b * U - 4)}" height="44" rx="7" class="schatten"/><rect x="${f1(x * U)}" y="${r * U}" width="${f1(b * U - 4)}" height="44" rx="7" class="kappe"/>${text}</g>`;
    const T = REIHEN.map(([x0, L], r) =>
      L.split(" ")
        .map((t, i) => {
          const x = x0 + i;
          const buchst = /[a-zäöü]/.test(t[0]);
          const oben = t[1].replace("<", "&lt;").replace("&", "&amp;").replace(">", "&gt;");
          const unten = t[0].replace("<", "&lt;");
          const text = buchst
            ? `<text x="${f1(x * U + 9)}" y="${r * U + 21}">${t[1]}</text>`
            : `<text x="${f1(x * U + 9)}" y="${r * U + 19}" class="k">${oben}</text><text x="${f1(x * U + 9)}" y="${r * U + 37}" class="k">${unten}</text>`;
          const d = Object.keys(DRITT).find(c => DRITT[c] == t[0]);
          const drei = d ? `<text x="${f1(x * U + 25)}" y="${r * U + 37}" class="k d">${d}</text>` : "";
          const fuehl = "fj".includes(t[0])
            ? `<path d="M${f1(x * U + 14)} ${r * U + 36}h16" class="fuehl"/>`
            : "";
          return taste(t[0], x, r, 1, text + drei + fuehl, t[2], buchst ? "b" : "z");
        })
        .join(""),
    ).join("");
    const S = SONDER.map(([n, r, x, b, t, f]) =>
      taste(
        n,
        x,
        r,
        b,
        t
          ? `<text x="${f1(x * U + 8)}" y="${r * U + (t == "⇧" || t == "⟵" ? 29 : 27)}" class="${t == "⇧" || t == "⟵" ? "g" : "w"}">${t}</text>`
          : "",
        f,
        "s",
      ),
    ).join("");
    const eingabe = y =>
      `M${13.5 * U + 7} ${U + y}H${15 * U - 11}q7 0 7 7V${3 * U - 11 + y}q0 7-7 7H${13.75 * U + 7}q-7 0-7-7V${2 * U + 2 + y}q0-5-5-5h-2q-5 0-5-5V${U + 7 + y}q0-7 7-7Z`;
    const enter = `<g class="t s" data-t="enter" data-f="9"><path d="${eingabe(3)}" class="schatten"/><path d="${eingabe(0)}" class="kappe"/><path d="M${14.75 * U} ${U + 26}v28h-26m8-8l-8 8 8 8" class="pf"/></g>`;
    const hand = n =>
      `<g id="${id}${n}"><path d="${BALLEN}" style="stroke-width:calc(12px + var(--r,0px));stroke-linejoin:round"/>${HAND.map((h, i) => `<path id="${id}${n}${i}" style="fill:none;stroke-linecap:round;stroke-width:calc(${h.b}px + var(--r,0px))"/>`).join("")}</g>`;
    const seite = (n, links) =>
      `<g class="hand" data-h="${n}"${links ? "" : ` transform="translate(${SPIEGEL} 0) scale(-1 1)"`}>
  <defs>${hand(n)}<mask id="${id}m${n}" maskUnits="userSpaceOnUse" x="-180" y="-40" width="1000" height="460"><use href="#${id}${n}" class="weiss"/><use href="#${id}${n}" class="schwarz"/></mask></defs>
  <use href="#${id}${n}" class="haut"/>
  ${HAND.map((h, i) => `<use href="#${id}${n}${i}" class="farbe" data-i="${i}" data-f="${i == 4 ? 4 : links ? i : 9 - i}"/>`).join("")}
  <rect x="-180" y="-40" width="1000" height="460" class="rand" mask="url(#${id}m${n})"/>
  ${HAND.map((h, i) => `<ellipse class="nagel" data-i="${i}" data-f="${i == 4 ? 4 : links ? i : 9 - i}" rx="${i == 4 ? 9 : 8}" ry="${i == 4 ? 8 : 9}"/>`).join("")}
 </g>`;
    el.innerHTML = `<svg class="tastatur2" viewBox="-14 -12 748 322" aria-hidden="true"><rect x="-10" y="-9" width="736" height="258" rx="16" class="gehaeuse"/><g class="tasten2">${T}${S}${enter}</g>${seite("L", true)}${seite("R", false)}<g class="vorn"></g></svg>`;
    const svg = el.firstElementChild;
    const tasten = {};
    svg.querySelectorAll(".t").forEach(t => (tasten[t.dataset.t] = t));
    const H = { L: svg.querySelector('[data-h="L"]'), R: svg.querySelector('[data-h="R"]') };
    const jetzt = { L: HAND.map(h => [...h.s]), R: HAND.map(h => [...h.s]) };
    const ziel = { L: HAND.map(h => [...h.s]), R: HAND.map(h => [...h.s]) };
    const pfad = {};
    const nagel = {};
    ["L", "R"].forEach(n => {
      pfad[n] = HAND.map((_, i) => svg.querySelector(`#${id}${n}${i}`));
      nagel[n] = HAND.map((_, i) => H[n].querySelector(`.nagel[data-i="${i}"]`));
    });
    let takt = 0;
    const ruhig = matchMedia("(prefers-reduced-motion:reduce)").matches;

    function male(n, i) {
      const h = HAND[i];
      const s = jetzt[n][i];
      pfad[n][i].setAttribute("d", finger(h, s, i));
      const w = (Math.atan2(s[0] - h.k[0], h.k[1] - s[1]) * 180) / Math.PI;
      nagel[n][i].setAttribute(
        "transform",
        `translate(${f1(s[0])} ${f1(s[1] - 3)}) rotate(${f1(i == 4 ? w + 10 : w * 0.6)})`,
      );
    }

    function lauf() {
      let offen = false;
      ["L", "R"].forEach(n =>
        HAND.forEach((_, i) => {
          const a = jetzt[n][i];
          const b = ziel[n][i];
          const dx = b[0] - a[0];
          const dy = b[1] - a[1];
          if (!dx && !dy) return;
          if (ruhig || Math.hypot(dx, dy) < 0.6) {
            a[0] = b[0];
            a[1] = b[1];
          } else {
            a[0] += dx * 0.38;
            a[1] += dy * 0.38;
            offen = true;
          }
          male(n, i);
        }),
      );
      takt = offen ? requestAnimationFrame(lauf) : 0;
    }
    const los = () => {
      if (!takt) takt = requestAnimationFrame(lauf);
    };

    // Die Beschriftung der gesuchten Taste liegt vor der Hand, damit der Finger sie nicht verdeckt
    function vorn(t) {
      svg.querySelector(".vorn").innerHTML = t
        ? [...tasten[t].querySelectorAll("text,.fuehl,.pf")].map(x => x.outerHTML).join("")
        : "";
    }

    // Finger f auf die Taste t schicken
    function greif(f, t) {
      const n = f < 4 ? "L" : f == 4 ? "R" : "R";
      const i = f == 4 ? 4 : f < 4 ? f : 9 - f;
      const [x, y] = MITTE[t];
      const lx = n == "L" ? x : SPIEGEL - x;
      if (t == "leer") {
        ziel[n][i] = [HAND[4].s[0] + 2, HAND[4].s[1] + 6];
      } else {
        ziel[n][i] = [lx, y + 6];
      }
      H[n].querySelector(`.farbe[data-i="${i}"]`).classList.add("an");
    }

    function ruhe() {
      svg.querySelectorAll(".an").forEach(e => e.classList.remove("an"));
      vorn();
      ["L", "R"].forEach(n => HAND.forEach((h, i) => (ziel[n][i] = [...h.s])));
      los();
    }

    function zeig(c) {
      ruhe();
      const o = ORT[c];
      if (!o) return null;
      tasten[o.taste]?.classList.add("an");
      vorn(o.taste);
      greif(o.finger, o.taste);
      if (o.gross) {
        const u = o.finger < 5 ? "rechts" : "links";
        tasten[u].classList.add("an");
        greif(u == "links" ? 0 : 9, u);
      }
      if (o.dritt) {
        tasten.altgr.classList.add("an");
        greif(4, "altgr");
      }
      return o;
    }

    function druck(c, gut) {
      const o = ORT[c] || ORT[c?.toLowerCase?.()];
      const t = o && tasten[o.taste];
      if (!t) return;
      t.classList.remove("gut", "schlecht");
      t.getBoundingClientRect();
      t.classList.add(gut ? "gut" : "schlecht");
      setTimeout(() => t.classList.remove("gut", "schlecht"), gut ? 160 : 420);
    }

    function art({ haende = true, farben = true, buchstaben = true, bekannt = null } = {}) {
      svg.classList.toggle("ohne-haende", !haende);
      svg.classList.toggle("ohne-farben", !farben);
      svg.classList.toggle("ohne-buchstaben", !buchstaben);
      svg
        .querySelectorAll(".t")
        .forEach(t =>
          t.classList.toggle(
            "fremd",
            !!bekannt && t.classList.contains("b") && !bekannt.includes(t.dataset.t),
          ),
        );
    }
    ["L", "R"].forEach(n => HAND.forEach((_, i) => male(n, i)));
    return { zeig, ruhe, druck, art, svg, tasten };
  }

  return { neu, ort: c => ORT[c], FINGER, REIHEN, MITTE, U, finger };
})();
