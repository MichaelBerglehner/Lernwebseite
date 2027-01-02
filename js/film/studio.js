/* Filmstudio: Helfer für alle Programme in diesem Ordner. Die Programme melden sich bei KI.PROGRAMME an, der Rahmen mit den
   Aufträgen kommt aus dem KI-Labor (js/ki/labor.js). Was ein Programm können muss, steht in js/ki/kern.js */
const FILM = (() => {
  const SYM = {
    spiel: '<path d="M7 4v16l13-8z"/>',
    pause: '<path d="M6 4h4v16H6zM14 4h4v16h-4z"/>',
    stopp: '<path d="M5 5h14v14H5z"/>',
    foto: '<path d="M4 7h4l2-3h4l2 3h4v12H4z"/><circle cx="12" cy="13" r="3.6" fill="#fff"/>',
    schere:
      '<g fill="none" stroke="currentColor" stroke-width="2"><circle cx="6" cy="6.500" r="3"/><circle cx="6" cy="17.500" r="3"/><path d="M8.500 8.200 20 18M8.500 15.800 20 6"/></g>',
    weg: '<g fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"><path d="M5 7h14M9 7V4h6v3M7 7l1 13h8l1-13"/></g>',
    zurueck:
      '<path d="M9 5 4 10l5 5M4 10h10a5 5 0 0 1 0 10h-3" fill="none" stroke="currentColor" stroke-width="2.2"/>',
    vorwaerts:
      '<path d="M15 5l5 5-5 5M20 10H10a5 5 0 0 0 0 10h3" fill="none" stroke="currentColor" stroke-width="2.2"/>',
    wechsel:
      '<path d="M5 9a7 7 0 0 1 12-3l2 2M19 4v4h-4M19 15a7 7 0 0 1-12 3l-2-2M5 20v-4h4" fill="none" stroke="currentColor" stroke-width="2.2"/>',
    mikro:
      '<rect x="9" y="3" width="6" height="11" rx="3"/><path d="M6 11a6 6 0 0 0 12 0M12 17v4M8 21h8" fill="none" stroke="currentColor" stroke-width="2"/>',
    laden: '<path d="M12 4v11M7 10l5 5 5-5M5 20h14" fill="none" stroke="currentColor" stroke-width="2.2"/>',
    film: '<path d="M3 5h18v14H3zM7 5v14M17 5v14M3 9.700h4M3 14.300h4M17 9.700h4M17 14.300h4" fill="none" stroke="currentColor" stroke-width="2"/>',
    ordner: '<path d="M3 6h7l2 2h9v11H3z" fill="none" stroke="currentColor" stroke-width="2.2"/>',
    links: '<path d="M15 5l-7 7 7 7" fill="none" stroke="currentColor" stroke-width="2.6"/>',
    rechts: '<path d="M9 5l7 7-7 7" fill="none" stroke="currentColor" stroke-width="2.6"/>',
    ton: '<path d="M4 9h4l5-4v14l-5-4H4z"/><path d="M16 8.500a5 5 0 0 1 0 7M18.500 6a9 9 0 0 1 0 12" fill="none" stroke="currentColor" stroke-width="2"/>',
  };
  const symbol = n => `<svg viewBox="0 0 24 24" aria-hidden="true">${SYM[n]}</svg>`;
  const knopf = (tat, sym, text, art = "") =>
    `<button type="button" data-tat="${tat}"${art ? ` class="${art}"` : ""}>${sym ? symbol(sym) : ""}<span>${text}</span></button>`;

  const zeit = (s, genau = 1) => {
    const t = Math.max(0, s);
    const m = Math.floor(t / 60);
    const r = (t - m * 60).toFixed(genau).replace(".", ",");
    return `${m}:${r.padStart(genau ? 3 + genau : 2, "0")}`;
  };
  const sekunden = s => s.toLocaleString("de-DE", { maximumFractionDigits: 1 }) + "\u00a0s";

  // Canvas so groß machen, wie es auf dem Bildschirm ist. true, wenn sich etwas geändert hat
  function passe(c, hoechstens = 1280) {
    const r = Math.min(2, globalThis.devicePixelRatio || 1);
    const b = Math.max(2, Math.min(hoechstens, Math.round(c.clientWidth * r)));
    const h = Math.max(2, Math.round((b * c.clientHeight) / Math.max(1, c.clientWidth)));
    if (c.width == b && c.height == h) return false;
    c.width = b;
    c.height = h;
    return true;
  }

  /* Ziehen mit Maus, Finger oder Stift. ab(e) → false: hier nicht. zug(dx, dy, e) bekommt den Weg seit dem Anfang in Pixeln */
  function ziehe(el, { ab = () => {}, zug, ende = () => {} }) {
    let start = null;
    el.addEventListener("pointerdown", e => {
      if (e.button || ab(e) === false) return;
      start = { x: e.clientX, y: e.clientY, id: e.pointerId, weit: 0 };
      try {
        el.setPointerCapture(e.pointerId);
      } catch (x) {
        // Der Test schickt Ereignisse ohne echten Zeiger
      }
      if (e.cancelable) e.preventDefault();
    });
    el.addEventListener("pointermove", e => {
      if (!start || e.pointerId != start.id) return;
      const [dx, dy] = [e.clientX - start.x, e.clientY - start.y];
      start.weit = Math.max(start.weit, Math.hypot(dx, dy));
      zug(dx, dy, e);
    });
    const schluss = e => {
      if (!start || e.pointerId != start.id) return;
      const w = start.weit;
      start = null;
      ende(w, e);
    };
    el.addEventListener("pointerup", schluss);
    el.addEventListener("pointercancel", schluss);
  }

  const lade = (blob, name) => {
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = name;
    document.body.append(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(a.href), 20000);
  };
  const megabyte = n =>
    n >= 1e9
      ? (n / 1e9).toLocaleString("de-DE", { maximumFractionDigits: 1 }) + "\u00a0GB"
      : n >= 1e6
        ? (n / 1e6).toLocaleString("de-DE", { maximumFractionDigits: n < 1e7 ? 1 : 0 }) + "\u00a0MB"
        : Math.max(1, Math.round(n / 1000)).toLocaleString("de-DE") + "\u00a0kB";

  // Ruft f auf, sobald man weiterblättert, die Kachel verlässt oder von vorn anfängt. Dann gehen Mikrofon und Ton aus
  function wennWeg(raum, f) {
    let da = false;
    const uhr = setInterval(() => {
      const jetzt = raum.isConnected && !raum.closest("[hidden]");
      if (da && !jetzt) f();
      da = jetzt;
      if (!raum.isConnected) clearInterval(uhr);
    }, 300);
  }

  return { symbol, knopf, zeit, sekunden, passe, ziehe, lade, megabyte, wennWeg };
})();
