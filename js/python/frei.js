/* Seite pythonwerkstatt.html: die Python-Werkstatt ohne Aufgabe, mit Beispielen, freiem Struktogramm und Programmen als Link.

   pythonwerkstatt.html#plan    öffnet gleich das Struktogramm
   pythonwerkstatt.html#p=…     enthält ein ganzes Programm (Knopf „Als Link kopieren“). Es steht nur in der Adresse und
                                kommt auf keinen Server. Ausgeführt wird es wie alles hier: nur in der Werkstatt.

   Gemerkt wird nur mit Häkchen, im Browser unter dem Namen „pythonfrei“.
   Beispiele: inhalte/informatik/beispiele-2-6-1.js */
{
  const ORT = "pythonfrei";
  const LAENGE = 6000; // längere Adressen schneiden manche Programme ab
  const q = x => document.querySelector(x);
  const esc = t => t.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

  /* ---------- Merken ---------- */
  let merkt = false;
  let uhr = 0;
  try {
    const d = JSON.parse(localStorage.getItem(ORT) || "null");
    if (d) {
      merkt = true;
      Object.assign(PYSTAND.prog, d.prog);
      PYSTAND.schrift = d.schrift || 0;
    }
  } catch (e) {
    // nichts gespeichert
  }
  const sichere = () => {
    if (!merkt) return;
    try {
      const { frei = "", "plan:frei": plan = "[]" } = PYSTAND.prog;
      localStorage.setItem(
        ORT,
        JSON.stringify({ prog: { frei, "plan:frei": plan }, schrift: PYSTAND.schrift }),
      );
    } catch (e) {
      // Dann bleibt es nur bis zum Schließen der Seite da
    }
  };
  PYSTAND.merken = () => {
    clearTimeout(uhr);
    uhr = setTimeout(sichere, 500);
  };
  addEventListener("pagehide", sichere);

  /* ---------- Programm als Link ---------- */
  const packe = t =>
    btoa(String.fromCharCode(...new TextEncoder().encode(t)))
      .replace(/\+/g, "-")
      .replace(/\//g, "_")
      .replace(/=+$/, "");
  const entpacke = t =>
    new TextDecoder("utf-8", { fatal: true }).decode(
      Uint8Array.from(atob(t.replace(/-/g, "+").replace(/_/g, "/")), c => c.charCodeAt(0)),
    );
  let ausLink = "";
  const link = location.hash.match(/^#p=([\w-]+)$/)?.[1];
  if (link) {
    try {
      ausLink = entpacke(link).slice(0, 20000);
    } catch (e) {
      ausLink = "";
    }
    const da = PYSTAND.prog.frei;
    if (
      ausLink &&
      (!da?.trim() ||
        da == ausLink ||
        confirm("Hier liegt schon ein Programm von dir. Soll das Programm aus dem Link es ersetzen?"))
    )
      PYSTAND.prog.frei = ausLink;
    else ausLink = "";
  }

  /* ---------- Seite ---------- */
  const beispiele = BEISPIELE_261.map(
    ([gruppe, L], g) =>
      `<div class="pyf-gruppe"><b>${gruppe}</b>${L.map(([n, t], i) => `<button type="button" data-g="${g}" data-i="${i}" title="${t}">${n}</button>`).join("")}</div>`,
  ).join("");
  const start = `<div class="pyf"><div class="pyf-leiste"><button type="button" class="hell" data-f="neu">Neues Programm</button><button type="button" class="hell" data-f="link">Als Link kopieren</button><label><input type="checkbox"${merkt ? " checked" : ""}> Auf meinem eigenen Gerät merken</label></div><p>Schreib dein eigenes Programm. Oder fang mit einem Beispiel an und bau es um:</p>${beispiele}</div>`;

  let W = null;
  let planer = false;
  const nav = q("#wahl");
  function zeige(was) {
    const plan = was == "plan";
    nav
      .querySelectorAll("button")
      .forEach(b => b.setAttribute("aria-pressed", (b.dataset.w == "plan") == plan));
    q("#programm").hidden = plan;
    q("#plan").hidden = !plan;
    if (plan && !planer) {
      planer = true;
      PLANER(q("#plan .pyp-bau"), {
        frei: true,
        speicher: "frei",
        weiter: "frei",
        datei: "Struktogramm",
        text: [
          "Zieh Bausteine in das Feld und beschrifte sie. Daraus wird auch gleich ein Ablaufplan.",
          "Das Zeichen mit dem Pfeil nach unten speichert die Zeichnung als Bild, zum Beispiel für dein Heft.",
        ],
        nachher() {
          zeige("programm");
          W.nimm(PYSTAND.prog.frei);
          W.sagt("Hier ist das Gerüst aus deinem Struktogramm. Füll die gelben Lücken.", "gut");
        },
      });
    }
    dispatchEvent(new Event("resize"));
  }
  nav.onclick = e => {
    const w = e.target.closest("button")?.dataset.w;
    if (w) zeige(w);
  };

  PYSTAND.lade()
    .then(() => {
      const el = q("#programm .pyw");
      W = PYWERKSTATT.bau(
        el,
        { stufen: [{ text: [start], anfang: 'print("Hallo, Pythia!")\n' }] },
        { ort: "frei", frei: true },
      );
      if (ausLink) W.sagt("Dieses Programm kommt aus einem Link. Lies es zuerst durch, dann starte es.");
      el.querySelector(".pyf").addEventListener("click", async e => {
        const b = e.target.closest("button");
        if (!b) return;
        if (b.dataset.g) {
          const [n, t, code] = BEISPIELE_261[b.dataset.g][1][b.dataset.i];
          W.nimm(code, n);
          return W.sagt(
            `<b>${n}:</b> ${t}. Mit dem Pfeil nach links bekommst du dein altes Programm zurück.`,
          );
        }
        if (b.dataset.f == "neu") {
          W.nimm("", "programm");
          W.E.fokus();
          return W.sagt("Leeres Blatt. Was soll ich für dich tun?");
        }
        const text = W.E.text.trim();
        if (!text) return W.sagt("Schreib zuerst ein Programm. Einen leeren Link braucht niemand.", "acht");
        const adresse = `${location.origin == "null" ? "" : location.origin}${location.pathname}#p=${packe(text + "\n")}`;
        if (adresse.length > LAENGE)
          return W.sagt(
            "Das Programm ist zu lang für einen Link. Speichere es als Datei, dann kannst du es verschicken.",
            "acht",
          );
        try {
          await navigator.clipboard.writeText(adresse);
          W.sagt(
            "Der Link ist kopiert. Wer ihn öffnet, sieht genau dieses Programm. Spätere Änderungen stehen nicht darin.",
            "gut",
          );
        } catch (x) {
          W.sagt(
            `Das ist der Link. Markier ihn und kopier ihn:<br><input type="text" readonly value="${esc(adresse)}" aria-label="Link">`,
            "gut",
          );
          el.querySelector(".pyw-blase input").select();
        }
      });
      el.querySelector(".pyf input").onchange = e => {
        merkt = e.target.checked;
        if (merkt) return sichere();
        try {
          localStorage.removeItem(ORT);
        } catch (x) {
          // dann war auch nichts gespeichert
        }
      };
      if (location.hash == "#plan") zeige("plan");
    })
    .catch(e => {
      q(".pyw-warten").textContent =
        "Die Python-Werkstatt konnte nicht geladen werden. Bitte lade die Seite neu.";
      console.error(e);
    });
}
