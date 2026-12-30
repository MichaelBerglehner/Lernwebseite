/* Ziehen mit Maus oder Finger, für die Spiele und den Dateimanager in Modul 1.8. Aussehen: css/kabelsalat-werkzeuge.css

     ziehbar(el, griff, ziel, los, { geist, erlaubt })

   griff und ziel sind Selektoren. Lässt man griff über einem ziel los, kommt los(griff, ziel, Ereignis).
   geist(griff)            Text, der am Mauszeiger hängt. Ohne diese Angabe hängt dort eine Kopie des Griffs.
   erlaubt(griff, ziel)    false heißt: Hier darf man nicht loslassen.
   Ein kurzer Klick zieht nichts. Alle Spiele gehen deshalb auch nur mit Klicks. */
function ziehbar(el, griff, ziel, los, { geist, erlaubt } = {}) {
  let z = null;
  const ueber = t => {
    if (z.t == t) return;
    z.t?.classList.remove("zieh-ziel");
    z.t = t;
    t?.classList.add("zieh-ziel");
  };
  const unter = e => {
    const t = document.elementFromPoint(e.clientX, e.clientY)?.closest?.(ziel);
    return t && el.contains(t) && !t.disabled && (!erlaubt || erlaubt(z.g, t)) ? t : null;
  };
  const weg = () => {
    if (!z) return;
    ueber(null);
    z.geist?.remove();
    z.g.classList.remove("zieh-unterwegs");
    z = null;
  };
  el.addEventListener("pointerdown", e => {
    const g = e.target.closest(griff);
    if (!g || g.disabled || e.button || e.target.closest("input")) return;
    z = { g, x: e.clientX, y: e.clientY, id: e.pointerId };
  });
  el.addEventListener("pointermove", e => {
    if (!z || e.pointerId != z.id) return;
    if (!z.geist) {
      if (Math.hypot(e.clientX - z.x, e.clientY - z.y) < 7) return;
      const r = z.g.getBoundingClientRect();
      if (geist) {
        z.geist = document.createElement("div");
        z.geist.innerHTML = geist(z.g);
        z.dx = -14;
        z.dy = -10;
      } else {
        z.geist = z.g.cloneNode(true);
        Object.assign(z.geist.style, { width: r.width + "px", height: r.height + "px" });
        z.dx = e.clientX - r.left;
        z.dy = e.clientY - r.top;
      }
      z.geist.classList.add("zieh-geist");
      z.geist.classList.toggle("text", !!geist);
      document.body.append(z.geist);
      z.g.classList.add("zieh-unterwegs");
      el.setPointerCapture(e.pointerId);
    }
    z.geist.style.transform = `translate(${e.clientX - z.dx}px,${e.clientY - z.dy}px)`;
    ueber(unter(e));
  });
  el.addEventListener("pointerup", e => {
    if (!z?.geist) return (z = null);
    const t = unter(e);
    const g = z.g;
    weg();
    // Nach dem Ziehen kommt noch ein Klick. Der soll nichts auslösen.
    const halt = x => x.stopPropagation();
    el.addEventListener("click", halt, { capture: true, once: true });
    setTimeout(() => el.removeEventListener("click", halt, { capture: true }));
    if (t) los(g, t, e);
  });
  el.addEventListener("pointercancel", weg);
  el.addEventListener("dragstart", e => e.preventDefault());
}
