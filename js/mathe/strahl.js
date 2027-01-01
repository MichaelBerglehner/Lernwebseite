/* Zahlenstrahl zeichnen und mit der Maus oder dem Finger etwas darauf eintragen.

   STRAHL.bild({ von, bis, klein, gross, zahlen, marken, farben })   liefert eine Zeichnung als Text
     von, bis   Ausschnitt. Bei von: 0 beginnt der Strahl mit einem Anfangspunkt, sonst läuft er links weiter.
     klein      so weit liegen zwei kleine Striche auseinander
     gross      so weit liegen zwei große Striche auseinander
     zahlen     diese Zahlen stehen am Strahl. Ohne Angabe steht an jedem großen Strich eine.
     marken     [[Wert, "A", Farbe], ...] Fähnchen über dem Strahl. Ohne Farbe sind sie gelb.
     farben     [[von, bis, Farbe], ...] färbt Stücke des Strahls ein

   STRAHL.setzen(el, angaben, { name, start, rast, neu })   dasselbe, aber mit einem Fähnchen zum Ziehen
     name       steht auf dem Fähnchen
     rast       so fein lässt es sich verschieben, ohne Angabe von Strich zu Strich
     neu(wert)  wird bei jeder Bewegung aufgerufen
     Liefert { wert(), setze(wert), fest(), marke(klasse) }. Die Pfeiltasten und zwei Knöpfe schieben auch.

   STRAHL.folge([4, 10, 16, "?"], ["+ 6", "+ 6", "+ 6"])   Zahlenfolge mit Bögen, über jedem Bogen steht, was gerechnet wird */
const STRAHL = (() => {
  const { de } = MZ;
  let eng = false;
  const schmal = () => eng || innerWidth < 640;
  // Zeichnungen für eine schmale Spalte: STRAHL.klein(() => STRAHL.bild(...))
  const klein = f => {
    eng = true;
    const h = f();
    eng = false;
    return h;
  };
  const Y = 76; // hier liegt der Strahl, darüber ist Platz für Fähnchen

  const masse = o => {
    const W = schmal() ? 420 : 820;
    // Steht am Anfang oder am Ende eine lange Zahl, rückt der Strich so weit nach innen, dass sie ganz zu sehen ist
    const halb = w => (!o.zahlen || o.zahlen.includes(w) ? de(w).length * 5.8 + 4 : 0);
    const l = Math.max(o.von == 0 ? 26 : 34, halb(o.von));
    const re = Math.max(44, halb(o.bis));
    const x = w => l + ((w - o.von) / (o.bis - o.von)) * (W - l - re);
    const wert = px => o.von + ((px - l) / (W - l - re)) * (o.bis - o.von);
    return { W, x, wert };
  };

  const fahne = (x, name, farbe = "#ffe14d") => {
    const b = Math.max(34, 17 + String(name).length * 12.5);
    return `<path d="M${x} ${Y - 4}l-9-15h18z" fill="${farbe}" stroke="#11181b" stroke-width="3"/><rect x="${x - b / 2}" y="${Y - 50}" width="${b}" height="31" rx="8" fill="${farbe}" stroke="#11181b" stroke-width="3"/><text x="${x}" y="${Y - 27.5}" class="fn">${name}</text>`;
  };

  function innen(o) {
    const { W, x } = masse(o);
    const r = n => Math.round(n * 10) / 10;
    const n = Math.round((o.bis - o.von) / o.klein);
    const proGross = Math.round(o.gross / o.klein);
    const halb = proGross % 2 == 0 && proGross > 4 ? proGross / 2 : 0;
    let d = "";
    let dick = "";
    const zahlen = o.zahlen || [];
    for (let i = 0; i <= n; i++) {
      const w = o.von + i * o.klein;
      const k = Math.round(w / o.klein);
      const g = k % proGross == 0;
      const px = r(x(w));
      if (g) {
        dick += `M${px} ${Y - 13}v26`;
        if (!o.zahlen) zahlen.push(w);
      } else {
        const h = halb && k % halb == 0 ? 10 : 6.5;
        d += `M${px} ${Y - h}v${2 * h}`;
      }
    }
    const farben = (o.farben || [])
      .map(
        ([a, b, f]) => `<path d="M${r(x(a))} ${Y}H${r(x(b))}" stroke="${f}" stroke-width="15" fill="none"/>`,
      )
      .join("");
    // Stehen die Zahlen zu eng, fällt jede zweite weg
    const breit = Math.max(...zahlen.map(w => de(w).length)) * 11 + 12;
    const abstand = zahlen.length > 1 ? Math.abs(x(zahlen[1]) - x(zahlen[0])) : 999;
    const jede = Math.max(1, Math.ceil(breit / abstand));
    const text = zahlen
      .filter((_, i) => i % jede == 0)
      .map(w => `<text x="${r(x(w))}" y="${Y + 38}">${de(w)}</text>`)
      .join("");
    return `${farben}<g fill="none" stroke="#11181b"><path d="M${o.von == 0 ? r(x(0)) : 4} ${Y}H${W - 14}" stroke-width="4"/><path d="M${W - 24} ${Y - 9}l14 9-14 9" stroke-width="4"/><path d="${d}" stroke-width="2.4"/><path d="${dick}" stroke-width="4"/></g>${text}`;
  }

  const huelle = (o, kern, klasse = "", dazu = "", oben = 22) =>
    `<svg class="ma-strahl ${klasse}" viewBox="0 ${oben} ${masse(o).W} ${120 - oben}" ${dazu}>${kern}</svg>`;

  const beschreib = o =>
    `Zahlenstrahl von ${de(o.von)} bis ${de(o.bis)}, ein kleiner Schritt ist ${de(o.klein)} wert`;

  const bild = o =>
    huelle(
      o,
      innen(o) +
        (o.marken || []).map(([w, n, f]) => fahne(Math.round(masse(o).x(w) * 10) / 10, n, f)).join(""),
      "",
      `role="img" aria-label="Zahlenstrahl${(o.marken || []).map(m => `, Fähnchen ${m[1]}`).join("")}"`,
      o.marken ? 22 : 54, // ohne Fähnchen reicht ein schmaleres Bild
    );

  function setzen(el, o, { name, start = o.von, rast = o.klein, neu }) {
    const { x, wert: lies, W } = masse(o);
    el.innerHTML = `<div class="ma-zieh">${huelle(
      o,
      `<g class="bunt"></g>${innen(o)}<g class="griff" tabindex="0" role="slider" aria-label="Fähnchen ${name}, ${beschreib(o)}" aria-valuemin="${o.von}" aria-valuemax="${o.bis}">${fahne(0, name)}</g>`,
      "zieht",
    )}<p class="ma-schieb"><button type="button" class="hell" aria-label="Einen Schritt nach links">◀</button><button type="button" class="hell" aria-label="Einen Schritt nach rechts">▶</button></p></div>`;
    const svg = el.querySelector("svg");
    const griff = el.querySelector(".griff");
    let w = start;
    let zu = false;
    const zeig = still => {
      griff.setAttribute("transform", `translate(${Math.round(x(w) * 10) / 10} 0)`);
      griff.setAttribute("aria-valuenow", w);
      if (!still) neu?.(w);
    };
    const setze = (n, still) => {
      w = Math.min(o.bis, Math.max(o.von, Math.round((n - o.von) / rast) * rast + o.von));
      zeig(still);
    };
    const maus = e => {
      const k = svg.getBoundingClientRect();
      setze(lies(((e.clientX - k.left) / k.width) * W));
    };
    let zieht = false;
    svg.addEventListener("pointerdown", e => {
      if (zu) return;
      zieht = true;
      try {
        svg.setPointerCapture(e.pointerId);
      } catch (_) {
        /* ohne Festhalten geht es auch */
      }
      maus(e);
      e.preventDefault();
      griff.focus({ preventScroll: true });
    });
    svg.addEventListener("pointermove", e => zieht && !zu && maus(e));
    ["pointerup", "pointercancel"].forEach(n => svg.addEventListener(n, () => (zieht = false)));
    griff.addEventListener("keydown", e => {
      const s = { ArrowRight: 1, ArrowUp: 1, ArrowLeft: -1, ArrowDown: -1, PageUp: 10, PageDown: -10 }[e.key];
      if (!s || zu) return;
      e.preventDefault();
      e.stopPropagation();
      setze(w + s * rast);
    });
    const [links, rechts] = el.querySelectorAll(".ma-schieb button");
    links.onclick = () => !zu && setze(w - rast);
    rechts.onclick = () => !zu && setze(w + rast);
    zeig(true);
    return {
      wert: () => w,
      setze: (n, still) => setze(n, still),
      fest() {
        zu = true;
        svg.classList.add("fest");
        links.disabled = rechts.disabled = true;
      },
      klasse: k => griff.setAttribute("class", "griff " + (k || "")),
      // farbige Stücke unter dem Strahl, [[von, bis, Farbe], ...]
      faerbe(L) {
        el.querySelector(".bunt").innerHTML = L.map(
          ([a, b, f]) =>
            `<path d="M${x(a).toFixed(1)} ${Y}H${x(b).toFixed(1)}" stroke="${f}" stroke-width="17" stroke-linecap="butt" fill="none"/>`,
        ).join("");
      },
    };
  }

  function folge(Z, R) {
    const T = Z.map(n => (typeof n == "number" ? de(n) : n));
    const B = Math.max(74, Math.max(...T.map(t => t.length)) * 13 + 26); // Platz für eine Zahl
    const x = i => B * (i + 0.5);
    const bogen = R.map((r, i) => {
      const [a, b] = [x(i) + 5, x(i + 1) - 5];
      return `<path d="M${a} 58Q${(a + b) / 2} 22 ${b} 57" fill="none" stroke="#1b6d8c" stroke-width="3.4"/><path d="M${b - 11} 51L${b + 1} 59L${b + 1} 45z" fill="#1b6d8c"/><text x="${(a + b) / 2}" y="29" class="regel">${r}</text>`;
    }).join("");
    const zahlen = T.map((t, i) => `<text x="${x(i)}" y="82">${t}</text>`).join("");
    return `<svg class="ma-strahl ma-folge" viewBox="0 6 ${B * Z.length} 84" style="max-width:${Math.round(B * Z.length * 1.05)}px" role="img" aria-label="Zahlenfolge ${T.join(", ")}. Regel: ${R.join(", ")}">${bogen}${zahlen}</svg>`;
  }

  return { bild, setzen, klein, folge };
})();
