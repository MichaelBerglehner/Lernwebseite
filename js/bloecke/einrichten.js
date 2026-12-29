/* Seite ardubot.html: einen Ardubot verbinden, testen und einstellen.
   Welche Zeilen hin- und hergehen, steht oben in arduino/ardubot/ardubot.ino. */
{
  const $ = s => document.querySelector(s);
  // Die zehn Einstellungen in der Reihenfolge des Grundprogramms: Name, kleinster und größter Wert
  const WERTE = [
    ["Mitte links", -120, 120],
    ["Mitte rechts", -120, 120],
    ["Tempo links", 20, 250],
    ["Tempo rechts", 20, 250],
    ["Tempo beim Drehen (%)", 20, 200],
    ["Grenze Schwarz/Weiß", 0, 1023],
    ["Schwarz ergibt kleine Werte (0/1)", 0, 1],
    ["Summer piept von allein (0/1)", 0, 1],
    ["Drehrichtung umdrehen (0/1)", 0, 1],
    ["Trig und Echo tauschen (0/1)", 0, 1],
  ];
  let K = [0, 0, 90, 90, 100, 500, 0, 0, 0, 0];
  let linie = null; // letzter Wert des Liniensensors
  let weiss = null;
  let schwarz = null;

  const sag = (wo, t, art = "") => {
    const e = $(wo);
    e.textContent = t;
    e.className = "ae-status " + art;
  };
  const grenze = (n, x) => Math.max(WERTE[n][1], Math.min(WERTE[n][2], Math.round(x)));

  $("#alle").innerHTML = WERTE.map(
    ([n, a, b], i) => `<label>${n}<input type="number" data-n="${i}" min="${a}" max="${b}"></label>`,
  ).join("");
  const male = () => {
    document.querySelectorAll("[data-n]").forEach(e => (e.value = K[e.dataset.n]));
    document.querySelectorAll("[data-k]").forEach(e => (e.checked = !!K[e.dataset.k]));
  };
  const geaendert = (t = "Noch nicht gespeichert.") => {
    male();
    sag("#gespeichert", t, "offen");
  };
  const frei = ja => {
    $("#verbinden").textContent = ja ? "Verbunden" : "Verbinden";
    $("#verbinden").disabled = ja;
    document.querySelectorAll("#proben button").forEach(b => (b.disabled = !ja));
    $("#einstellen fieldset").disabled = !ja;
  };

  /* ---------- Zeilen vom Ardubot ---------- */
  ARDUBOT.hoerer.add(z => {
    if (z == "GETRENNT") {
      frei(false);
      return sag("#status", "Die Verbindung ist getrennt. Zum Weitermachen wieder verbinden.");
    }
    const m = /^M,(\d+),(\d+),(\d+),(\d)/.exec(z);
    if (m) {
      linie = +m[2];
      $("#w-cm").textContent = +m[1] >= 400 ? "frei" : m[1] + " cm";
      $("#w-linie").textContent = `${linie} (${linie > K[5] != !!K[6] ? "schwarz" : "weiß"})`;
      $("#w-hindernis").textContent = +m[4] ? "ja" : "nein";
    }
    const k = /^K,(.+)/.exec(z);
    if (k) {
      const W = k[1].split(",").map(Number);
      if (W.length == WERTE.length && W.every(Number.isFinite)) K = W;
      male();
    }
  });

  const versuch = async (wo, f) => {
    try {
      await f();
    } catch (e) {
      if (e.name == "NotFoundError") return sag(wo, "Kein Anschluss ausgewählt.");
      if (e.name == "InvalidStateError" || e.name == "NetworkError")
        return sag(
          wo,
          "Der Anschluss ist belegt. Andere Programme und Fenster schließen, dann noch einmal versuchen.",
          "falsch",
        );
      sag(wo, e.message, "falsch");
    }
  };

  /* ---------- Verbinden und testen ---------- */
  frei(false);
  male();
  if (!ARDUBOT.kann()) {
    $(".ae-ohne").hidden = false;
    $("#verbinden").disabled = true;
    sag("#status", "");
  }
  $("#verbinden").onclick = () =>
    versuch("#status", async () => {
      sag("#status", "Im Fenster den Anschluss auswählen …");
      await ARDUBOT.verbinde();
      frei(true);
      sag("#status", "Der Ardubot ist da!", "gut");
      await ARDUBOT.befehl("K?");
      await ARDUBOT.befehl("M1");
      sag("#gespeichert", "");
    });
  $("#proben").onclick = e => {
    const t = e.target.closest("button")?.dataset.t;
    if (!t) return;
    versuch("#status", async () => {
      await ARDUBOT.befehl(t);
      if (t[0] != "U")
        setTimeout(() => ARDUBOT.befehl(t[0] == "T" ? "T0,0" : t.replace(",1", ",0")).catch(() => {}), 1300);
    });
  };

  /* ---------- Einstellen ---------- */
  document.querySelectorAll("[data-k]").forEach(
    e =>
      (e.onchange = () => {
        K[e.dataset.k] = +e.checked;
        geaendert();
      }),
  );
  document.querySelectorAll("[data-n]").forEach(
    e =>
      (e.onchange = () => {
        K[e.dataset.n] = grenze(+e.dataset.n, +e.value || 0);
        geaendert();
      }),
  );
  const messe = farbe => {
    if (linie === null) return;
    if (farbe == "weiss") weiss = linie;
    else schwarz = linie;
    const da = `${weiss === null ? "" : `Weiß: ${weiss}. `}${schwarz === null ? "" : `Schwarz: ${schwarz}. `}`;
    if (weiss === null || schwarz === null) return ($("#linie-text").textContent = da);
    if (Math.abs(weiss - schwarz) < 60) {
      return ($("#linie-text").textContent =
        da + "Der Unterschied ist zu klein. Der Sensor braucht etwa 1 cm Abstand zum Boden.");
    }
    K[5] = Math.round((weiss + schwarz) / 2);
    K[6] = +(schwarz < weiss);
    $("#linie-text").textContent = da + `Grenze: ${K[5]}.`;
    geaendert();
  };
  $("#weiss").onclick = () => messe("weiss");
  $("#schwarz").onclick = () => messe("schwarz");

  document.querySelectorAll("[data-test]").forEach(
    b =>
      (b.onclick = () =>
        versuch("#gespeichert", async () => {
          await speichere();
          await ARDUBOT.schicke(SPRACHE.ausPython(b.dataset.test, "arena"));
          sag(
            "#gespeichert",
            "Übertragen. Jetzt Kabel ab, auf den Boden stellen, aus- und einschalten.",
            "gut",
          );
        })),
  );
  // Weg und Winkel wachsen ungefähr mit dem Tempo. Zwei Durchgänge reichen meistens.
  $("#ausrechnen-weg").onclick = () => {
    const f = 40 / Math.max(5, +$("#strecke").value || 40);
    const z = +$("#zieht").value;
    // Zieht er nach links, ist das rechte Rad zu schnell
    K[2] = grenze(2, K[2] * f * (z > 0 ? 0.95 : 1));
    K[3] = grenze(3, K[3] * f * (z < 0 ? 0.95 : 1));
    $("#strecke").value = 40;
    $("#zieht").value = 0;
    geaendert(`Tempo links ${K[2]}, rechts ${K[3]}. Speichern und noch einmal testen.`);
  };
  $("#ausrechnen-drehen").onclick = () => {
    K[4] = grenze(4, (K[4] * 360) / Math.max(45, +$("#winkel").value || 360));
    $("#winkel").value = 360;
    geaendert(`Tempo beim Drehen ${K[4]} %. Speichern und noch einmal testen.`);
  };
  async function speichere() {
    const a = ARDUBOT.warteAuf(/^K,/, 3000);
    a.catch(() => {});
    await ARDUBOT.befehl("K" + K.join(","));
    await a;
  }
  $("#speichern").onclick = () =>
    versuch("#gespeichert", async () => {
      await speichere();
      sag("#gespeichert", "Gespeichert. Diese Werte bleiben auch ohne Strom erhalten.", "gut");
    });
}
