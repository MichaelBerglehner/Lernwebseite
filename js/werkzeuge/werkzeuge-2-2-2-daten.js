/* Spiele für Modul 2.2.2 (Hulda passt auf), zweiter Teil: Eingaben prüfen, schützen, filtern, Uhrzeiten, Statistik, Rechnen.
   Der erste Teil und die Erklärung der Helfer stehen in werkzeuge-2-2-2.js.

   zaun          Datenüberprüfung einstellen, dann tippt Hannes. runden: [{ t, arten: ["whole", "list"], soll: { art, op, a, b },
                 proben: [[was Hannes tippt, darf durch], …], start: { … }, danach }]
                 art: whole (ganze Zahl), decimal, list, time, textLength
   hannestest    Zellen sperren und Blatt schützen. blatt (kleine Tabelle), ein: ["B2"] Eingabefelder, probe: { B2: 7 }
   nachtuhr      Dauer über Mitternacht. runden: [{ wer, von: "23:30", bis: "0:15", danach }]
   filterspur    Filtern, bis ein Gast übrig ist. kopf: [[Name, "text"/"zahl"/"zeit"]], zeilen: [...],
                 hinweise: [{ t, wer, spalte: 2, test: ["=", "ja"] }], danach. Mehrere Werte: ["in", ["Nektar", "Saft"]]
   taschenlampe  Mittelwert und Median mit einem Schieberegler. namen, werte, hannes: { von, bis }, fragen: [...]
   rollen        GANZZAHL und REST mit Münzrollen. runden: [{ n: 137, r: 25, was: "2-Euro-Münzen" }]
   funk          Funksprüche, zu jedem das passende Werkzeug. rufe: [{ wer: "hannes", t, wahl: ["*SVERWEIS", …], danach }]

   Das Aussehen steht in css/hulda-werkzeuge.css. */

/* ---------- Der Zaun: Datenüberprüfung ---------- */
TABSPIEL.neu(
  "zaun",
  {
    titel: "Der Zaun um die Zelle",
    tipps: () => [
      "Stell zuerst ein, was überhaupt erlaubt ist: eine ganze Zahl, eine Liste, eine Uhrzeit oder eine Textlänge.",
      "„Zwischen“ schließt beide Grenzen ein: Zwischen 1 und 6 lässt auch die 1 und die 6 durch.",
      "Dezimal lässt auch 2,5 durch. Ganze Zahl nicht.",
    ],
    bau(el, d, gut, k) {
      const S = TABSPIEL;
      const T = S.T;
      const R = d.runden;
      const ART = {
        whole: "Ganze Zahl",
        decimal: "Dezimal",
        list: "Liste",
        time: "Zeit",
        textLength: "Textlänge",
      };
      const OPS = {
        between: "zwischen",
        equal: "gleich",
        greaterThanOrEqual: "größer oder gleich",
        lessThanOrEqual: "kleiner oder gleich",
      };
      let i = 0;
      let fehler = 0;
      el.innerHTML = `<div class="hu-zaun"><div class="hu-dialog"></div><div class="hu-zaunbild"><p class="wi-auftrag"></p><div class="hu-wuerfe"></div>${S.ruf("hannes-tippt", d.ruf || "Ich tippe einfach, was mir einfällt. Ja?")}</div></div>${k.fuss(R.length, "")}`;
      const q = s => el.querySelector(s);
      const zahl = t => {
        const s = String(t).trim();
        const u = /^(\d{1,2}):(\d{2})$/.exec(s);
        if (u) return (+u[1] * 60 + +u[2]) / 1440;
        return /^-?\d+(,\d+)?$/.test(s) ? +s.replace(",", ".") : null;
      };
      // Lässt diese Regel den Wert durch? Derselbe Gedanke wie in js/tabelle/pruefen.js
      const durch = (w, t) => {
        if (w.art == "list")
          return w.a
            .split(";")
            .map(x => x.trim().toLowerCase())
            .filter(Boolean)
            .includes(String(t).trim().toLowerCase());
        const v = w.art == "textLength" ? String(t).length : zahl(t);
        if (v == null || (w.art == "whole" && !Number.isInteger(v))) return false;
        // Eine Uhrzeit ist für Excel eine Zahl zwischen 0 und 1
        const [a, b] = [zahl(w.a), zahl(w.b)];
        const e = 1e-9;
        return w.op == "between"
          ? v >= a - e && v <= b + e
          : w.op == "equal"
            ? Math.abs(v - a) < e
            : w.op == "greaterThanOrEqual"
              ? v >= a - e
              : v <= a + e;
      };
      function runde() {
        const r = R[i];
        const W = {
          art: r.start?.art || r.arten?.[0] || "whole",
          op: r.start?.op || "between",
          a: r.start?.a || "",
          b: r.start?.b || "",
        };
        q(".hu-zaunbild .wi-auftrag").innerHTML = `<b>${i + 1}.</b> ${r.t}`;
        S.sag(el, d.ruf || "Ich tippe einfach, was mir einfällt. Ja?", "hannes-tippt");
        const male = () => {
          const zwei = W.op == "between" && W.art != "list";
          const liste = W.art == "list";
          q(".hu-dialog").innerHTML =
            `<h4>Datenüberprüfung</h4><label>Zulassen<select data-k="art">${(r.arten || Object.keys(ART)).map(a => `<option value="${a}"${a == W.art ? " selected" : ""}>${ART[a]}</option>`).join("")}</select></label>${
              liste
                ? `<label>Quelle<input data-k="a" value="${S.esc(W.a)}" placeholder="Hund;Katze;Maus" autocomplete="off" spellcheck="false"></label>`
                : `<label>Daten<select data-k="op">${Object.entries(OPS)
                    .map(([o, t]) => `<option value="${o}"${o == W.op ? " selected" : ""}>${t}</option>`)
                    .join(
                      "",
                    )}</select></label><label>${zwei ? "Minimum" : "Wert"}<input data-k="a" value="${S.esc(W.a)}" autocomplete="off" inputmode="text"></label>${zwei ? `<label>Maximum<input data-k="b" value="${S.esc(W.b)}" autocomplete="off" inputmode="text"></label>` : ""}`
            }<button type="button" class="laden hu-tipplos">Hannes tippt</button>`;
          k.passt();
        };
        const wuerfe = E =>
          (q(".hu-wuerfe").innerHTML = r.proben
            .map(([t, darf], j) => {
              const da = E?.[j];
              const ok = E && da == darf;
              return `<div class="hu-wurf${E ? (da ? " durch" : " ab") : darf ? " darf" : " unsinn"}${E && !ok ? " falsch" : ""}" style="--n:${j}"><b>${S.esc(t)}</b><small>${E ? (da ? "kommt durch" : "prallt ab") : darf ? "erlaubt" : "Unsinn"}</small></div>`;
            })
            .join(""));
        male();
        wuerfe();
        k.melde("Stell links die Regel ein. Danach probiert Hannes alles aus.");
        q(".hu-dialog").oninput = e => {
          const x = e.target.closest("[data-k]");
          if (!x) return;
          W[x.dataset.k] = x.value;
          if (x.tagName == "SELECT") {
            if (x.dataset.k == "art") W.a = W.b = "";
            male();
            q(`.hu-dialog [data-k="${x.dataset.k}"]`).focus({ preventScroll: true });
          }
          wuerfe();
        };
        q(".hu-dialog").onkeydown = e => {
          if (e.key != "Enter" || e.target.tagName != "INPUT") return;
          e.preventDefault();
          e.stopPropagation();
          q(".hu-tipplos").click();
        };
        q(".hu-dialog").onclick = e => {
          if (!e.target.closest(".hu-tipplos")) return;
          const ohne =
            W.art == "list" ? !W.a.trim() : zahl(W.a) == null || (W.op == "between" && zahl(W.b) == null);
          if (ohne)
            return k.melde(
              W.art == "list"
                ? "Schreib die erlaubten Wörter in die Quelle, getrennt durch Strichpunkte."
                : W.art == "time"
                  ? "Es fehlt noch eine Uhrzeit, zum Beispiel 18:00."
                  : "Es fehlt noch eine Zahl.",
              "nein",
            );
          const E = r.proben.map(([t]) => durch(W, t));
          wuerfe(E);
          const j = r.proben.findIndex(([, darf], n) => E[n] != darf);
          if (j < 0) S.sag(el, "Mist. Ich komme nur noch mit sinnvollen Sachen durch.", "hannes");
          else if (E[j]) S.sag(el, `„${S.esc(r.proben[j][0])}“ ist drin! Läuft bei mir.`, "hannes-stolz");
          else S.sag(el, `Aua! „${S.esc(r.proben[j][0])}“ war doch richtig!`, "hannes-oje");
          if (j >= 0) {
            fehler++;
            return k.melde(
              E[j]
                ? `„${r.proben[j][0]}“ kommt durch. Das ist Unsinn und müsste abprallen.`
                : `„${r.proben[j][0]}“ prallt ab, obwohl es erlaubt ist. ${W.art != r.soll.art ? "Passt die Einstellung bei „Zulassen“?" : W.art == "list" ? "Steht es in der Quelle?" : "Prüfe die Grenzen."}`,
              "nein",
            );
          }
          i++;
          k.stand(i);
          q(".hu-dialog").onclick = q(".hu-dialog").oninput = null;
          q(".hu-dialog")
            .querySelectorAll("select, input, button")
            .forEach(x => (x.disabled = true));
          if (i == R.length) {
            k.melde(`${k.sterne(1 - fehler / (R.length * 2))} ${r.danach}`, "ja");
            return gut();
          }
          k.melde(r.danach, "ja");
          k.weiter("Nächste Spalte", runde);
        };
      }
      runde();
    },
  },
  "w22 w222",
);

/* ---------- Der Hannes-Test: Blattschutz ---------- */
TABSPIEL.neu(
  "hannestest",
  {
    titel: "Der Hannes-Test",
    tipps: () => [
      "In Excel ist am Anfang <b>jede</b> Zelle gesperrt. Die Sperre wirkt aber erst, wenn das Blatt geschützt ist.",
      "Überleg: In welche Zellen muss Hannes noch tippen können? Nur die bekommen ein offenes Schloss.",
      "Reihenfolge wie in Excel: zuerst die Eingabefelder entsperren, dann das Blatt schützen.",
    ],
    bau(el, d, gut, k) {
      const S = TABSPIEL;
      const B = d.blatt;
      const Z = Object.keys(B.zellen);
      const zu = new Set(Z); // wie in Excel: am Anfang ist alles gesperrt
      let schutz = false;
      let stufe = 0; // 0: noch nie getestet, 1: ohne Schutz, 2: alles zu, 3: geschafft
      let fehler = 0;
      el.innerHTML = `<div class="hu-test222"><div class="hu-test-links"></div><div class="hu-test-rechts">${S.ruf("hannes", d.ruf || "Ich tippe einfach mal los!")}<label class="hu-schalter"><input type="checkbox"><span></span>Blatt schützen</label><button type="button" class="laden hu-los">Hannes tippt!</button></div></div>${k.fuss(3, "")}`;
      const q = s => el.querySelector(s);
      const art = a => (d.ein.includes(a) ? "Eingabe" : String(B.zellen[a])[0] == "=" ? "Formel" : "Text");
      const male = (kaputt = {}) => {
        const zellen = { ...B.zellen, ...kaputt };
        const werk = S.werkAus({ zellen });
        q(".hu-test-links").innerHTML = S.tabelle(
          { ...B, zellen },
          {
            werk,
            knopf: true,
            klasse: a =>
              [
                d.ein.includes(a) ? "fa-gelb" : "",
                a in kaputt ? (d.ein.includes(a) ? "richtig" : "anders") : "",
                B.zellen[a] === undefined ? "leer222" : zu.has(a) ? "zu222" : "auf222",
              ].join(" "),
          },
        );
        k.passt();
      };
      male();
      k.melde(d.anfang || "Alle Schlösser sind zu. Lass Hannes tippen. Was passiert?");
      q(".hu-test-links").onclick = e => {
        const b = e.target.closest("[data-z]");
        if (!b || stufe == 3 || B.zellen[b.dataset.z] === undefined) return;
        const a = b.dataset.z;
        if (schutz)
          return k.melde(
            "Das Blatt ist geschützt. Zum Umstellen der Schlösser musst du den Schutz kurz ausschalten.",
            "nein",
          );
        zu.has(a) ? zu.delete(a) : zu.add(a);
        male();
        q(`[data-z="${a}"]`).focus({ preventScroll: true });
        k.melde(`${a} (${art(a)}) ist jetzt ${zu.has(a) ? "gesperrt" : "offen"}.`);
      };
      q(".hu-schalter input").onchange = e => {
        schutz = e.target.checked;
        el.querySelector(".hu-test222").classList.toggle("schutz", schutz);
        male();
        k.melde(
          schutz
            ? "Der Blattschutz ist an. Jetzt wirken die Schlösser."
            : "Der Blattschutz ist aus. Die Schlösser wirken nicht.",
        );
      };
      q(".hu-los").onclick = () => {
        const unsinn = ["jjjj", "asdf", "ups", "ääää", "1111"];
        const kaputt = {};
        Z.forEach((a, n) => {
          if (schutz && zu.has(a)) return;
          kaputt[a] = d.ein.includes(a) ? (d.probe[a] ?? 7) : unsinn[n % unsinn.length];
        });
        male(kaputt);
        const weg = Object.keys(kaputt).filter(a => !d.ein.includes(a));
        const fehlt = d.ein.filter(a => !(a in kaputt));
        S.sag(
          el,
          weg.length
            ? "Ups. War das wichtig?"
            : fehlt.length
              ? "Ich komme nirgends rein!"
              : "Fertig! Und nichts ist kaputt. Glaube ich.",
          weg.length ? "hannes-oje" : fehlt.length ? "hannes" : "hannes-stolz",
        );
        if (!schutz) {
          if (!stufe) {
            stufe = 1;
            k.stand(1);
            return k.melde(
              "Alles überschrieben, obwohl jedes Schloss zu war! Die Schlösser wirken nämlich erst, wenn das <b>Blatt geschützt</b> ist.",
              "ja",
            );
          }
          fehler++;
          return k.melde("Ohne Blattschutz sind die Schlösser wirkungslos. Schalte ihn zuerst ein.", "nein");
        }
        if (weg.length) {
          fehler++;
          return k.melde(
            `${weg[0]} ist überschrieben (${art(weg[0])}). Dort hat Hannes nichts verloren. Schutz aus, Schloss zu, Schutz wieder an!`,
            "nein",
          );
        }
        if (fehlt.length) {
          if (stufe < 2) {
            stufe = 2;
            k.stand(2);
            return k.melde(
              `Nichts ist kaputt. Aber Hannes kann auch nicht mehr arbeiten: ${fehlt.join(", ")} ${fehlt.length == 1 ? "ist" : "sind"} zu. Öffne dort die Schlösser.`,
              "ja",
            );
          }
          fehler++;
          return k.melde(`${fehlt[0]} ist noch gesperrt. Dort muss Hannes tippen können.`, "nein");
        }
        stufe = 3;
        k.stand(3);
        q(".hu-los").disabled = true;
        q(".hu-schalter input").disabled = true;
        k.melde(
          `${k.sterne(1 - fehler / 5)} ${d.danach || "Eingabefelder offen, der Rest gesperrt, das Blatt geschützt. Hannes kann tippen, was er will."}`,
          "ja",
        );
        gut();
      };
    },
  },
  "w22 w222",
);

/* ---------- Die Nachtuhr: Dauer über Mitternacht ---------- */
TABSPIEL.neu(
  "nachtuhr",
  {
    titel: "Die Nachtuhr",
    tipps: () => [
      "Schau auf die Uhr mit 24 Stunden: Läuft der Bogen über die 0? Dann beginnt unterwegs ein neuer Tag.",
      "Rechne in zwei Stücken: vom Start bis Mitternacht und von Mitternacht bis zum Ende.",
      "Ist das Ende kleiner als der Start, wird Ende − Start negativ. REST(Ende − Start; 1) macht das wieder gut.",
    ],
    bau(el, d, gut, k) {
      const S = TABSPIEL;
      const R = d.runden;
      let i = 0;
      let fehler = 0;
      el.innerHTML = `<div class="hu-nacht"><div class="hu-ring"></div><div class="hu-nacht-rechts"><p class="wi-auftrag"></p><div class="hu-nacht-frage"></div><div class="hu-nacht-rechnung"></div></div></div>${k.fuss(R.length * 2, "")}`;
      const q = s => el.querySelector(s);
      const min = t => t.split(":").reduce((a, b) => a * 60 + +b, 0);
      const uhr = m => `${Math.floor(m / 60)}:${String(m % 60).padStart(2, "0")}`;
      const punkt = (m, r) => {
        const w = (m / 1440) * 2 * Math.PI;
        return [(150 + r * Math.sin(w)).toFixed(1), (150 - r * Math.cos(w)).toFixed(1)];
      };
      const ring = (a, b) => {
        const dauer = (b - a + 1440) % 1440;
        const [x1, y1] = punkt(a, 84);
        const [x2, y2] = punkt(b, 84);
        const zahl = h => {
          const [x, y] = punkt(h * 60, 120);
          return `<text x="${x}" y="${+y + 6}"${h < 5 ? ' class="dunkel"' : ""}>${h}</text>`;
        };
        return `<svg viewBox="0 0 300 300" role="img" aria-label="Uhr mit 24 Stunden, von ${uhr(a)} bis ${uhr(b)} Uhr"><circle cx="150" cy="150" r="146" class="tag"/><path class="nacht" d="M150 150L${punkt(21 * 60 + 30, 146).join(" ")}A146 146 0 0 1 ${punkt(5 * 60, 146).join(" ")}Z"/><circle cx="150" cy="150" r="146" class="rand"/>${Array.from(
          { length: 24 },
          (_, h) => {
            const [p, r] = [punkt(h * 60, 146), punkt(h * 60, h % 3 ? 140 : 136)];
            return `<path class="strich" d="M${p.join(" ")}L${r.join(" ")}"/>`;
          },
        ).join(
          "",
        )}${[3, 6, 9, 12, 15, 18, 21].map(zahl).join("")}<path class="mitternacht" d="M150 46V4"/><text x="150" y="40" class="null">0</text><path class="bogen" d="M${x1} ${y1}A84 84 0 ${dauer > 720 ? 1 : 0} 1 ${x2} ${y2}"/><circle cx="${x1}" cy="${y1}" r="9" class="von"/><circle cx="${x2}" cy="${y2}" r="9" class="bis"/><text x="150" y="146" class="mitte1">${uhr(a)}</text><text x="150" y="176" class="mitte2">bis ${uhr(b)}</text></svg>`;
      };
      function runde() {
        const r = R[i];
        const [a, b] = [min(r.von), min(r.bis)];
        const ueber = b < a;
        const dauer = (b - a + 1440) % 1440;
        q(".hu-ring").innerHTML = ring(a, b);
        q(".hu-nacht .wi-auftrag").innerHTML =
          `<b>${r.wer}</b> ist von <b>${uhr(a)}</b> bis <b>${uhr(b)}&nbsp;Uhr</b> unterwegs. In B2 steht der Start, in C2 das Ende.`;
        q(".hu-nacht-rechnung").innerHTML = "";
        q(".hu-nacht-frage").innerHTML =
          `<p class="wi-frage">Reicht hier die einfache Formel ${S.formel("=C2-B2")}?</p><div class="sp-wahl"><button type="button" data-w="1">Ja</button><button type="button" data-w="0">Nein, Mitternacht liegt dazwischen</button></div>`;
        k.melde("");
        let patzer = false;
        q(".hu-nacht-frage").onclick = e => {
          const x = e.target.closest("[data-w]");
          if (!x || x.disabled) return;
          if ((x.dataset.w == "1") == ueber) {
            if (!patzer) fehler++;
            patzer = true;
            x.disabled = true;
            return k.melde(
              ueber
                ? "Schau auf den Bogen: Er läuft über die 0. Das Ende ist kleiner als der Start."
                : "Der Bogen berührt die 0 nicht. Start und Ende liegen am selben Tag.",
              "nein",
            );
          }
          k.stand(i * 2 + 1);
          const zahl = m => S.T.text(+(m / 1440).toFixed(4));
          q(".hu-nacht-rechnung").innerHTML = ueber
            ? `<p>${S.formel("=C2-B2")} rechnet ${zahl(b)} − ${zahl(a)} = <b class="nein">${zahl(b - a)}</b>. Negative Uhrzeiten gibt es nicht, Excel zeigt <b class="nein">#######</b>.</p><p>${S.formel("=REST(C2-B2;1)")} legt einen ganzen Tag dazu.</p>`
            : `<p>${S.formel("=C2-B2")} rechnet ${zahl(b)} − ${zahl(a)} = <b class="ja">${zahl(b - a)}</b>. Das ist eine ganz normale Dauer. REST schadet hier aber auch nicht.</p>`;
          q(".hu-nacht-frage").innerHTML =
            `<form class="sp-ein hu-dauer"><label>Dauer <input type="text" inputmode="text" placeholder="h:mm" autocomplete="off" aria-label="Dauer als Stunden und Minuten"></label><button class="laden">Prüfen</button></form>`;
          k.melde(
            ueber
              ? "Stimmt. Wie lange dauert der Flug wirklich? Zähl bis Mitternacht und dann weiter."
              : "Stimmt. Und wie lange dauert der Flug?",
            "ja",
          );
          q(".hu-dauer input").focus({ preventScroll: true });
          let fehl = false;
          q(".hu-dauer").onsubmit = e2 => {
            e2.preventDefault();
            const t = q(".hu-dauer input").value.trim();
            const m = /^(\d{1,2})[:.](\d{1,2})$/.exec(t);
            const v = m ? +m[1] * 60 + +m[2] : /^\d+$/.test(t) ? +t : null;
            if (v == null)
              return k.melde("Schreib die Dauer so: 1:05 für eine Stunde und fünf Minuten.", "nein");
            if (v != dauer) {
              if (!fehl) fehler++;
              fehl = true;
              return k.melde(
                ueber
                  ? `Von ${uhr(a)} bis Mitternacht sind es ${1440 - a} Minuten, danach noch einmal ${b} Minuten.`
                  : `Zähl weiter: von ${uhr(a)} zuerst bis zur nächsten vollen Stunde.`,
                "nein",
              );
            }
            i++;
            k.stand(i * 2);
            q(".hu-nacht-frage").innerHTML = `<p class="hu-ergebnis">${uhr(dauer)} Stunden</p>`;
            const s = r.danach || `Genau: ${uhr(dauer)}.`;
            if (i == R.length) {
              k.melde(`${k.sterne(1 - fehler / (R.length * 2))} ${s}`, "ja");
              return gut();
            }
            k.melde(s, "ja");
            k.weiter("Nächster Flug", runde);
          };
        };
      }
      runde();
    },
  },
  "w22 w222",
);

/* ---------- Filterspur: filtern, bis einer übrig bleibt ---------- */
TABSPIEL.neu(
  "filterspur",
  {
    titel: "Der Filter-Detektiv",
    tipps: () => [
      "Klicke auf den Pfeil in der Überschrift. Bei Wörtern setzt du Häkchen, bei Zahlen wählst du ein Vergleichszeichen.",
      "Filter in verschiedenen Spalten wirken zusammen wie UND. Zwei Häkchen in derselben Spalte wirken wie ODER.",
      "Die Filter bleiben stehen. Für jeden neuen Hinweis kommt einer dazu.",
    ],
    bau(el, d, gut, k) {
      const S = TABSPIEL;
      const K = d.kopf;
      const H = d.hinweise;
      const min = t => t.split(":").reduce((a, b) => a * 60 + +b, 0);
      const wert = (z, s) => (K[s][1] == "zeit" ? min(z[s]) : z[s]);
      const F = {}; // Spalte → ["in", [...]] oder [">", 30]
      let n = 0;
      let fehler = 0;
      let auf = null;
      el.innerHTML = `<div class="hu-filter">${S.ruf(H[0].wer, "")}<div class="hu-filterblatt"></div></div>${k.fuss(H.length, "")}`;
      const q = s => el.querySelector(s);
      const ok = (z, s, [o, v]) => {
        const w = wert(z, s);
        const g = K[s][1] == "zeit" && typeof v == "string" ? min(v) : v;
        return o == "in"
          ? v.includes(w)
          : o == "="
            ? w == g
            : o == ">"
              ? w > g
              : o == "<"
                ? w < g
                : o == ">="
                  ? w >= g
                  : w <= g;
      };
      const da = () => d.zeilen.filter(z => Object.entries(F).every(([s, f]) => ok(z, +s, f)));
      const soll = m => d.zeilen.filter(z => H.slice(0, m).every(h => ok(z, h.spalte, h.test)));
      const male = () => {
        const L = da();
        q(".hu-filterblatt").innerHTML =
          `<table class="wi-kartei hu-gaeste"><thead><tr>${K.map(([t], s) => `<th><button type="button" data-s="${s}" aria-expanded="${auf == s}" class="${F[s] ? "an" : ""}">${t}<i aria-hidden="true">${F[s] ? "▼" : "▾"}</i></button>${auf == s ? menue(s) : ""}</th>`).join("")}</tr></thead><tbody>${L.map(z => `<tr>${z.map((x, s) => `<td class="${K[s][1] == "text" ? "" : "n"}">${x}</td>`).join("")}</tr>`).join("")}</tbody></table><p class="hu-zaehlt">${L.length} von ${d.zeilen.length} Gästen</p>`;
        k.passt();
      };
      const menue = s => {
        if (K[s][1] == "text") {
          const W = [...new Set(d.zeilen.map(z => z[s]))].sort((a, b) => String(a).localeCompare(b, "de"));
          const an = F[s]?.[1] || W;
          return `<div class="hu-menue" data-m="${s}">${W.map(w => `<label><input type="checkbox" value="${S.esc(w)}"${an.includes(w) ? " checked" : ""}>${w}</label>`).join("")}<button type="button" class="hu-alle">alle</button><button type="button" class="laden hu-ok">OK</button></div>`;
        }
        const [o, v] = F[s] || [">", ""];
        return `<div class="hu-menue" data-m="${s}"><select aria-label="Vergleich">${[
          [">", "größer als"],
          ["<", "kleiner als"],
          [">=", "größer oder gleich"],
          ["<=", "kleiner oder gleich"],
        ]
          .map(
            ([x, t]) =>
              `<option value="${x}"${x == o ? " selected" : ""}>${K[s][1] == "zeit" ? t.replace("größer", "nach").replace("kleiner", "vor").replace("nach als", "nach").replace("vor als", "vor") : t}</option>`,
          )
          .join(
            "",
          )}</select><input type="text" value="${v}" placeholder="${K[s][1] == "zeit" ? "22:00" : "Zahl"}" aria-label="Wert"><button type="button" class="hu-alle">alle</button><button type="button" class="laden hu-ok">OK</button></div>`;
      };
      const hinweis = () => {
        S.sag(el, H[n].t, H[n].wer);
        k.melde(
          n
            ? "Die Filter bleiben an. Stell den nächsten dazu ein."
            : "Klicke auf den Pfeil in der passenden Spalte.",
        );
      };
      const pruefe = () => {
        const [a, b] = [da(), soll(n + 1)];
        if (a.length == b.length && a.every(z => b.includes(z))) {
          n++;
          k.stand(n);
          if (n == H.length) {
            q(".hu-filterblatt tbody tr").classList.add("taeter222");
            S.sag(el, d.danach, d.wer || H[0].wer);
            k.melde(`${k.sterne(1 - fehler / H.length)} ${d.satz || `Übrig bleibt: ${a[0][0]}.`}`, "ja");
            return gut();
          }
          k.melde(H[n - 1].danach || `Noch ${a.length} ${a.length == 1 ? "Gast" : "Gäste"}.`, "ja");
          return k.weiter("Nächster Hinweis", hinweis);
        }
        fehler++;
        const zuviel = a.find(z => !b.includes(z));
        const fehlt = b.find(z => !a.includes(z));
        k.melde(
          zuviel
            ? `${zuviel[0]} ist noch zu sehen, passt aber nicht zum Hinweis: ${K[H[n].spalte][0]} ${zuviel[H[n].spalte]}.`
            : `${fehlt[0]} ist verschwunden, passt aber zu den Hinweisen. Prüfe den Filter.`,
          "nein",
        );
      };
      q(".hu-filterblatt").onclick = e => {
        if (n >= H.length || el.querySelector(".sp-fuss .weiter")) return;
        const kopf = e.target.closest("[data-s]");
        if (kopf) {
          auf = auf == kopf.dataset.s ? null : kopf.dataset.s;
          return male();
        }
        const m = e.target.closest(".hu-menue");
        if (!m) return;
        const s = m.dataset.m;
        if (e.target.closest(".hu-alle")) {
          // Häkchen alle an oder alle aus, bei Zahlen den Filter löschen
          const C = [...m.querySelectorAll("input[type=checkbox]")];
          if (C.length) {
            const an = C.every(c => c.checked);
            C.forEach(c => (c.checked = !an));
            return;
          }
          delete F[s];
          auf = null;
          return male();
        }
        if (!e.target.closest(".hu-ok")) return;
        if (K[s][1] == "text") {
          const C = [...m.querySelectorAll("input[type=checkbox]")];
          const W = C.filter(c => c.checked).map(c => c.value);
          if (!W.length) return k.melde("Setz mindestens ein Häkchen.", "nein");
          if (W.length == C.length) delete F[s];
          else F[s] = ["in", W];
        } else {
          const t = m.querySelector("input").value.trim();
          const v = K[s][1] == "zeit" ? (/^\d{1,2}:\d{2}$/.test(t) ? t : null) : /^\d+$/.test(t) ? +t : null;
          if (v == null)
            return k.melde(
              K[s][1] == "zeit" ? "Schreib die Uhrzeit so: 22:00" : "Hier fehlt eine Zahl.",
              "nein",
            );
          F[s] = [m.querySelector("select").value, v];
        }
        auf = null;
        male();
        pruefe();
      };
      male();
      hinweis();
    },
  },
  "w22 w222",
);

/* ---------- Hannes und die Taschenlampe: Mittelwert und Median ---------- */
TABSPIEL.neu(
  "taschenlampe",
  {
    titel: "Hannes und die Taschenlampe",
    tipps: () => [
      "Der <b>Mittelwert</b> teilt alles gerecht auf. Ein einziger riesiger Wert zieht ihn mit nach oben.",
      "Der <b>Median</b> ist der Wert in der Mitte, wenn man alle der Größe nach aufstellt. Bei einer geraden Anzahl nimmt man die Mitte zwischen den beiden mittleren.",
    ],
    bau(el, d, gut, k) {
      const S = TABSPIEL;
      const R = d.fragen;
      let i = 0;
      let fehler = 0;
      let h = d.hannes.von;
      el.innerHTML = `<div class="hu-lampe"><div class="hu-saeulen" role="img"></div><div class="hu-lampe-werte"><p class="hu-mw"><small>Mittelwert</small><b></b></p><p class="hu-md"><small>Median</small><b></b></p></div><label class="hu-regler">Taschenlampe von Hannes<input type="range" min="${d.hannes.von}" max="${d.hannes.bis}" value="${d.hannes.von}" step="1"></label><div class="hu-lampe-frage"></div></div>${k.fuss(R.length, "")}`;
      const q = s => el.querySelector(s);
      const male = () => {
        const L = [...d.werte, h].sort((a, b) => a - b);
        const mw = L.reduce((a, b) => a + b, 0) / L.length;
        const m = L.length / 2;
        const md = L.length % 2 ? L[Math.floor(m)] : (L[m - 1] + L[m]) / 2;
        // Die Höhe wächst mit der Wurzel, sonst wären die Glühwürmchen nicht mehr zu sehen
        const hoch = v => Math.max(4, Math.sqrt(v / d.hannes.bis) * 100);
        const paare = [...d.werte.map((v, j) => [d.namen[j], v, ""]), ["Han&shy;nes", h, " hannes"]].sort(
          (a, b) => a[1] - b[1],
        );
        q(".hu-saeulen").innerHTML = paare
          .map(([n, v, x], j) => {
            const mitte = L.length % 2 ? j == Math.floor(m) : j == m - 1 || j == m;
            return `<div class="hu-saeule${x}${mitte ? " mitte222" : ""}"><b>${v}</b><i style="height:${hoch(v).toFixed(1)}%"></i><span>${n}</span></div>`;
          })
          .join("");
        q(".hu-saeulen").setAttribute(
          "aria-label",
          paare.map(([n, v]) => `${n.replace("&shy;", "")}: ${v}`).join(", "),
        );
        q(".hu-mw b").textContent = S.T.text(+mw.toFixed(1));
        q(".hu-md b").textContent = S.T.text(md);
      };
      male();
      const frage = () => {
        const r = R[i];
        q(".hu-regler").hidden = !r.regler;
        q(".hu-lampe-frage").innerHTML = `<p class="wi-auftrag">${r.t}</p>${
          r.ab
            ? ""
            : `<div class="sp-wahl">${k
                .misch(r.wahl)
                .map(
                  w =>
                    `<button type="button" data-w="${w[0] == "*" ? 1 : 0}">${w.replace(/^\*/, "")}</button>`,
                )
                .join("")}</div>`
        }`;
        k.melde("");
      };
      const weiter = t => {
        i++;
        k.stand(i);
        if (i == R.length) {
          k.melde(`${k.sterne(1 - fehler / R.length)} ${t}`, "ja");
          return gut();
        }
        k.melde(t, "ja");
        k.weiter("Weiter", frage);
      };
      q(".hu-regler input").oninput = e => {
        h = +e.target.value;
        male();
        const r = R[i];
        if (r?.ab && h >= r.ab && !el.querySelector(".sp-fuss .weiter")) weiter(r.danach);
      };
      q(".hu-lampe-frage").onclick = e => {
        const b = e.target.closest("button");
        if (!b || b.disabled || el.querySelector(".sp-fuss .weiter")) return;
        const r = R[i];
        if (b.dataset.w == "0") {
          fehler++;
          b.disabled = true;
          return k.melde(r.nein || "Schau noch einmal auf die Säulen.", "nein");
        }
        b.classList.add("ja");
        q(".hu-lampe-frage")
          .querySelectorAll("button")
          .forEach(x => (x.disabled = true));
        weiter(r.danach);
      };
      frage();
    },
  },
  "w22 w222",
);

/* ---------- Münzrollen: GANZZAHL und REST ---------- */
TABSPIEL.neu(
  "rollen",
  {
    titel: "Münzen rollen",
    tipps: () => [
      "Teile: Wie oft passt die Rolle ganz hinein? Was hinter dem Komma kommt, lässt GANZZAHL einfach weg.",
      "REST ist das, was danach noch auf dem Tisch liegt. Rechne: Anzahl − volle Rollen · Münzen je Rolle.",
    ],
    bau(el, d, gut, k) {
      const S = TABSPIEL;
      const R = d.runden;
      let i = 0;
      let fehler = 0;
      el.innerHTML = `<div class="hu-rollen"><div class="hu-tisch222"></div><div class="hu-rollen-rechts"><p class="wi-auftrag"></p><form class="hu-rform"></form></div></div>${k.fuss(R.length, "")}`;
      const q = s => el.querySelector(s);
      function runde() {
        const { n, r, was, danach } = R[i];
        const voll = Math.floor(n / r);
        const rest = n % r;
        const tisch = fertig => {
          q(".hu-tisch222").innerHTML = fertig
            ? `<div class="hu-rollenreihe">${Array.from({ length: voll }, (_, j) => `<span class="hu-rolle" style="--n:${j}"><b>${r}</b></span>`).join("")}</div><div class="hu-haufen">${Array.from({ length: rest }, () => "<i></i>").join("")}</div><p>${voll} ${voll == 1 ? "Rolle" : "Rollen"} und ${rest} einzeln</p>`
            : `<div class="hu-haufen">${Array.from({ length: Math.min(n, 220) }, () => "<i></i>").join("")}</div><p>${n} ${was}</p>`;
        };
        tisch(false);
        q(".hu-rollen .wi-auftrag").innerHTML =
          `<b>${i + 1}.</b> Auf dem Tisch liegen <b>${n} ${was}</b>. In eine Rolle passen genau&nbsp;<b>${r}</b>.`;
        q(".hu-rform").innerHTML =
          `<label><span>${S.formel(`=GANZZAHL(${n}/${r})`)} volle Rollen</span><input type="text" inputmode="numeric" autocomplete="off" aria-label="volle Rollen"></label><label><span>${S.formel(`=REST(${n};${r})`)} bleiben einzeln</span><input type="text" inputmode="numeric" autocomplete="off" aria-label="einzelne Münzen"></label><button class="laden">Prüfen</button>`;
        const E = [...q(".hu-rform").querySelectorAll("input")];
        k.melde("Was liefern die beiden Formeln?");
        let patzer = false;
        q(".hu-rform").onsubmit = e => {
          e.preventDefault();
          const [a, b] = E.map(x => (/^\d+$/.test(x.value.trim()) ? +x.value : null));
          if (a == null || b == null) return k.melde("Trag in beide Felder eine ganze Zahl ein.", "nein");
          if (a != voll || b != rest) {
            if (!patzer) fehler++;
            patzer = true;
            return k.melde(
              a != voll
                ? a * r > n
                  ? `${a} Rollen wären ${a * r} Münzen. So viele sind es gar nicht.`
                  : `Mit ${a} Rollen sind erst ${a * r} Münzen verpackt. Da passt noch eine Rolle.`
                : `Die Rollen stimmen. Darin sind ${voll * r} Münzen. Wie viele von ${n} fehlen noch?`,
              "nein",
            );
          }
          q(".hu-rform")
            .querySelectorAll("input, button")
            .forEach(x => (x.disabled = true));
          tisch(true);
          i++;
          k.stand(i);
          const t = danach || "Stimmt genau.";
          if (i == R.length) {
            k.melde(`${k.sterne(1 - fehler / R.length)} ${t}`, "ja");
            return gut();
          }
          k.melde(t, "ja");
          k.weiter("Nächster Haufen", runde);
        };
      }
      runde();
    },
  },
  "w22 w222",
);

/* ---------- Funk: Welches Werkzeug hilft? ---------- */
TABSPIEL.neu(
  "funk",
  {
    titel: "Funkspruch",
    tipps: () => [
      "Überleg, was jemand braucht: etwas <b>nachschlagen</b>, etwas <b>entscheiden</b>, etwas <b>zählen</b>, falsche Eingaben <b>verhindern</b> oder etwas <b>schützen</b>?",
      "Schau auf die Spickzettel-Seite: Dort stehen alle Funktionen mit einem Satz dazu, was sie tun.",
    ],
    bau(el, d, gut, k) {
      const S = TABSPIEL;
      const R = d.rufe;
      let i = 0;
      let fehler = 0;
      el.innerHTML = `<div class="hu-funk">${S.ruf(R[0].wer, "")}<div class="sp-wahl hu-funkwahl"></div></div>${k.fuss(R.length, "")}`;
      const q = s => el.querySelector(s);
      function ruf() {
        const r = R[i];
        S.sag(el, r.t, r.wer);
        q(".hu-funkwahl").innerHTML = k
          .misch(r.wahl)
          .map(w => `<button type="button" data-w="${w[0] == "*" ? 1 : 0}">${w.replace(/^\*/, "")}</button>`)
          .join("");
        k.melde(r.frage || d.frage || "Was hilft?");
        let patzer = false;
        q(".hu-funkwahl").onclick = e => {
          const b = e.target.closest("button");
          if (!b || b.disabled) return;
          if (b.dataset.w == "0") {
            if (!patzer) fehler++;
            patzer = true;
            b.disabled = true;
            return k.melde(r.nein || "Das hilft hier nicht.", "nein");
          }
          q(".hu-funkwahl").onclick = null;
          b.classList.add("ja");
          q(".hu-funkwahl")
            .querySelectorAll("button")
            .forEach(x => (x.disabled = true));
          i++;
          k.stand(i);
          if (i == R.length) {
            k.melde(`${k.sterne(1 - fehler / R.length)} ${r.danach}`, "ja");
            return gut();
          }
          k.melde(r.danach, "ja");
          k.weiter("Nächster Funkspruch", ruf);
        };
      }
      ruf();
    },
  },
  "w22 w222",
);
