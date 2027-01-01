/* Aufträge in einem anderen Programm (PowerPoint, Word), dazu die Prüfung der gespeicherten Datei.

   DATEICHECK.art("word", {...}) macht daraus eine Art von Schritten, siehe js/praesentation/pruefen.js und
   js/textverarbeitung/pruefen.js. In den Inhalten steht dann:
   { art: "word", titel, min,
     dateien: [["Startdatei herunterladen", "word/studio-02-einladung.docx"]],
     bild: "…", alt: "…", unter: "Text unter dem Bild",       Ein Klick auf das Bild vergrößert es.
     infotext: ["…"], infoknopf: "Nachricht lesen",           Text zum Nachlesen in einem Fenster
     auftraege: [{ t: "Auftrag", tipp: "Hilfe hinter dem Fragezeichen", p: { …was geprüft wird… } }] }
   {Start > Schriftart} wird als Klickweg gezeigt. Ohne p hakt man den Auftrag selbst ab.

   Angaben für art():
   name      steht über dem Titel, zum Beispiel "Arbeite in Word"
   check     Name der Prüfung, zum Beispiel "Word-Check"
   programm  Name des Programms, endung und mime: so heißen die Dateien
   alt       ähnliche Dateien, die man erst umwandeln muss (regulärer Ausdruck), altText: was dann zu tun ist
   unter     Text unter dem Bild
   lies      liest die Datei im Browser und gibt eine Beschreibung zurück. Sie wird nicht hochgeladen.
             Wirft es einen Fehler mit der Eigenschaft hinweis, erscheint dieser Text.
   regeln    { name: (beschreibung, angabe) => true oder Hinweis }, sie gehören zu den Namen in p */
const DATEICHECK = (() => {
  /* ---------- Klickwege: aus {Einfügen > Bilder} werden kleine Knöpfe ---------- */
  const weg = t =>
    String(t).replace(
      /\{([^{}<]+)\}/g,
      (_, w) =>
        `<span class="weg">${w
          .split(">")
          .map(k => `<b>${k.trim()}</b>`)
          .join('<i aria-hidden="true"></i>')}</span>`,
    );
  // In allen Texten des Moduls ersetzen
  const ueberall = x => {
    if (typeof x == "string") return /\{[^{}<]+\}/.test(x) ? weg(x) : x;
    if (Array.isArray(x)) return x.map(ueberall);
    if (x && typeof x == "object" && Object.getPrototypeOf(x) == Object.prototype) {
      return Object.fromEntries(
        Object.entries(x).map(([k, v]) => [k, k == "p" || k == "daten" ? v : ueberall(v)]),
      );
    }
    return x;
  };
  /* Alle Aufträge prüfen: Liste mit true (erfüllt), einem Hinweis oder null (nicht prüfbar) */
  const pruefe = (d, A, REGELN) =>
    A.map(a => {
      if (!a.p) return null;
      for (const [r, w] of Object.entries(a.p)) {
        const e = REGELN[r](d, w);
        if (e !== true) return e || "Hier fehlt noch etwas.";
      }
      return true;
    });

  const HAKEN = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 13l5 5L20 6"/></svg>';
  const kann = window.showOpenFilePicker && window.isSecureContext;

  // Bild in einem eigenen Fenster groß zeigen
  function gross(bild, alt) {
    let d = document.querySelector(".pp-lupe");
    if (!d) {
      d = document.createElement("dialog");
      d.className = "pp-dialog pp-lupe";
      d.setAttribute("aria-label", "Bild vergrößert");
      document.body.append(d);
      d.onclick = () => d.close();
      d.onkeydown = e => e.stopPropagation();
    }
    d.innerHTML = `<img src="${bild}" alt="${alt || ""}"><p class="knoepfe"><button type="button" class="laden">Schließen</button></p>`;
    d.showModal();
  }

  // Dateien zum Bearbeiten werden heruntergeladen, ein PDF zum Lesen öffnet sich in einem neuen Tab
  const link = ([n, u]) =>
    `<a href="${u}"${/\.pdf$/.test(u) ? ' target="_blank" rel="noopener"' : " download"}>${n}</a>`;

  const art = (kuerzel, P) =>
    STUNDE.neu(kuerzel, {
      name: P.name,
      pruefbar: true,
      folie: "programm",
      tipps: s =>
        [
          ...(s.dateien?.length
            ? [`Erscheint in ${P.programm} oben ein gelber Balken, klicke auf {Bearbeitung aktivieren}.`]
            : []),
          `Speichere zuerst mit <b>Strg + S</b>. Zieh die Datei dann aus deinem Ordner auf das Feld „${P.check}“. Meldet der Computer, dass die Datei gerade benutzt wird, schließ sie kurz in ${P.programm}.`,
        ].map(weg),
      html: s => {
        const dateien =
          s.dateien || s.infotext
            ? `<p class="pp-dateien">${s.infotext ? `<button type="button" class="hell pp-lies">${s.infoknopf || "Info-Text lesen"}</button>` : ""}${(s.dateien || []).map(link).join("")}</p>`
            : "";
        const ziel = s.bild
          ? `<div class="pp-links"><figure class="pp-ziel"><button type="button" class="pp-gross" aria-label="Bild vergrößern"><img src="${s.bild}" alt="${s.alt || ""}"></button><figcaption>${s.unter || P.unter}</figcaption></figure>${dateien}</div>`
          : "";
        const liste = s.auftraege
          .map(
            (a, i) =>
              `<li><button type="button" class="pp-ok" aria-pressed="false" aria-label="Auftrag ${i + 1} abhaken"><span>${i + 1}</span>${HAKEN}</button><div><p>${a.t}</p><p class="pp-rat" hidden></p></div>${a.tipp ? `<button type="button" class="pp-frage" aria-expanded="false" aria-label="Tipp zu Auftrag ${i + 1}">?</button>` : ""}</li>`,
          )
          .join("");
        return `${s.text ? s.text.map(t => `<p>${t}</p>`).join("") : ""}<div class="pp pp-${kuerzel}${ziel ? "" : " ohne"}">${ziel}<ol class="pp-liste">${liste}</ol></div>${ziel ? "" : dateien}${
          s.infotext
            ? `<dialog class="pp-dialog pp-info" aria-label="Info-Text">${s.infotext.map(t => `<p>${t}</p>`).join("")}<p class="knoepfe"><button type="button">Schließen</button></p></dialog>`
            : ""
        }
  <div class="pp-check"><div><p><b>${P.check}:</b> <span class="pp-hin">Zieh deine gespeicherte Datei hierher.</span></p><p class="pp-klein"><span class="pp-lokal">Sie bleibt auf diesem Computer.</span><span class="antwort" role="status"></span> <button type="button" class="pp-hand">Ohne Datei abhaken</button></p></div><button type="button" class="laden pp-wahl">Datei auswählen</button><input type="file" accept=".${P.endung}" hidden></div>`;
      },

      aktiv(el, s, h, gut) {
        const q = x => el.querySelector(x);
        const Z = [...el.querySelectorAll(".pp-liste li")];
        const out = q(".antwort");
        const feld = q(".pp-check");
        const input = q("input");
        const ok = s.auftraege.map(() => false);
        let griff = null;
        let hand = false;
        const passt = () => setTimeout(() => dispatchEvent(new Event("resize")));

        const dialog = q(".pp-info");
        if (dialog) {
          q(".pp-lies").onclick = () => dialog.showModal();
          dialog.querySelector("button").onclick = () => dialog.close();
          // Klick neben den Text schließt das Fenster. Die Pfeiltasten blättern so lange nicht weiter.
          dialog.onclick = e => e.target == dialog && dialog.close();
          dialog.onkeydown = e => e.stopPropagation();
        }
        const lupe = q(".pp-gross");
        if (lupe) lupe.onclick = () => gross(s.bild, s.alt);

        const setze = (i, an) => {
          ok[i] = an;
          Z[i].classList.toggle("ok", an);
          Z[i].querySelector(".pp-ok").setAttribute("aria-pressed", an);
        };
        const rat = (i, t, art) => {
          const r = Z[i].querySelector(".pp-rat");
          r.hidden = !t;
          r.innerHTML = t ? weg(t) : "";
          r.className = "pp-rat " + (art || "");
        };
        const stand = () => {
          const n = ok.filter(Boolean).length;
          if (n == ok.length) {
            out.className = "antwort gut";
            out.textContent = "Alles erfüllt!";
            gut();
          } else {
            out.className = "antwort" + (n ? "" : " falsch");
            out.textContent = `${n} von ${ok.length} erfüllt.`;
          }
          passt();
        };

        async function checke(datei) {
          out.className = "antwort";
          out.textContent = "Ich schaue in deine Datei …";
          let d;
          try {
            if (!datei.name.toLowerCase().endsWith("." + P.endung)) throw new Error("name");
            d = await P.lies(datei);
          } catch (e) {
            out.className = "antwort falsch";
            out.innerHTML = weg(
              e.hinweis
                ? e.hinweis
                : e.message == "name"
                  ? P.alt.test(datei.name)
                    ? P.altText
                    : `Das ist keine ${P.programm}-Datei. Ihr Name endet auf .${P.endung}.`
                  : e.name == "NotReadableError"
                    ? `Die Datei hat sich geändert oder ist gesperrt. Speichere sie, schließ sie in ${P.programm} und wähle sie noch einmal aus.`
                    : `Diese Datei lässt sich nicht öffnen. Speichere sie in ${P.programm} noch einmal.`,
            );
            return passt();
          }
          const offen = [];
          // Höchstens drei Hinweise auf einmal, und keinen doppelt
          const hinweise = new Set();
          pruefe(d, s.auftraege, P.regeln).forEach((e, i) => {
            if (e === null) {
              if (!ok[i]) offen.push(i);
              return;
            }
            setze(i, e === true);
            const neu = e !== true && hinweise.size < 3 && !hinweise.has(e);
            if (neu) hinweise.add(e);
            rat(i, neu ? e : "", "fehlt");
          });
          if (offen.length) {
            hand = true;
            el.classList.add("pp-selbst");
          }
          q(".pp-hin").textContent = `${datei.name} geprüft.`;
          q(".pp-wahl").textContent = "Noch einmal prüfen";
          stand();
          if (hinweise.size) out.textContent += " Schau dir die Hinweise an.";
          if (offen.length && ok.filter(Boolean).length == ok.length - offen.length) {
            out.textContent += ` Hake Auftrag ${offen.map(i => i + 1).join(" und ")} selbst ab.`;
          }
        }

        input.onchange = () => {
          if (input.files[0]) checke(input.files[0]);
          input.value = "";
        };
        q(".pp-wahl").onclick = async () => {
          // Dieselbe Datei noch einmal: Der Browser darf sie direkt neu lesen
          if (griff) {
            try {
              return await checke(await griff.getFile());
            } catch (e) {
              griff = null;
            }
          }
          if (!kann) return input.click();
          try {
            [griff] = await showOpenFilePicker({
              types: [
                {
                  description: P.programm,
                  accept: { [P.mime]: ["." + P.endung] },
                },
              ],
            });
          } catch (e) {
            if (e.name != "AbortError") input.click();
            return;
          }
          checke(await griff.getFile());
        };
        feld.ondragover = e => {
          e.preventDefault();
          feld.classList.add("drauf");
        };
        feld.ondragleave = () => feld.classList.remove("drauf");
        feld.ondrop = async e => {
          e.preventDefault();
          feld.classList.remove("drauf");
          const datei = e.dataTransfer.files[0];
          const g = e.dataTransfer.items?.[0]?.getAsFileSystemHandle?.();
          if (datei) checke(datei);
          griff = await Promise.resolve(g).catch(() => null);
          if (griff?.kind != "file") griff = null;
        };

        q(".pp-hand").onclick = () => {
          hand = true;
          el.classList.add("pp-selbst");
          out.className = "antwort";
          out.textContent = "Klicke auf die Nummern, wenn du einen Auftrag erledigt hast.";
          passt();
        };
        Z.forEach((z, i) => {
          z.querySelector(".pp-ok").onclick = () => {
            if (!hand) {
              out.className = "antwort";
              out.textContent = `Der ${P.check} hakt die Aufträge für dich ab.`;
              return passt();
            }
            setze(i, !ok[i]);
            rat(i, "");
            stand();
          };
          const f = z.querySelector(".pp-frage");
          if (f) {
            f.onclick = () => {
              const auf = f.getAttribute("aria-expanded") == "true";
              f.setAttribute("aria-expanded", !auf);
              rat(i, auf ? "" : s.auftraege[i].tipp, "tipp");
            };
          }
        });
      },
    });

  return { art, weg, ueberall, pruefe, gross };
})();
