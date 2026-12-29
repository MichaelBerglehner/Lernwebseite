/* Führt die Programme der Blockwerkstatt aus: Schritt für Schritt, mehrere Skripte gleichzeitig.

   const L = LAUF.neu({ figuren: { wastl: [Skripte] }, welt, zeig, ende, liste });
   L.start();  danach regelmäßig L.takt(Millisekunden);  L.ereignis("taste", "leer");  L.stopp();

   welt ist eine der Welten (welt-raster.js, welt-spur.js, welt-buehne.js, welt-arena.js) mit
     stetig          true: Die Zeit läuft echt weiter (Bühne, Arena). false: Feld für Feld.
     tu(b, w, u)     Befehl ausführen. Ergebnis: Dauer. Feld für Feld in Schritten, sonst in Millisekunden.
     frage(b, w, u)  Sensor ablesen
     schritt(ms, L)  nur wenn stetig: Bewegung weiterrechnen
     fertig(L)       { ok, m }: Ist das Ziel erreicht? m sagt, was noch fehlt.
     lage()          Text, der die Lage in der Welt beschreibt. Damit fallen endlose Programme auf.
   zeig(Baustein, Angaben) wird bei jedem Schritt gerufen, ende({ ok, m, id }) am Schluss.
   erreicht() meldet auf der Bühne alle Ziele, das Programm läuft dann weiter.
   Ein Befehl darf mit throw new LAUF.Halt("Meldung") das Programm anhalten. */
const LAUF = (() => {
  const { B, jeder, istBaustein, komma } = SPRACHE;
  // Am Ende jeder Runde einer Wiederholung wartet ein Skript auf das nächste Bild, wie in Scratch.
  // Alles andere kostet in der Bühne und in der Arena keine Zeit. Sonst würde ein Spiel mit jedem Baustein langsamer.
  const BILD = -1;
  const TAKT = 1000 / 60;

  class Halt extends Error {
    constructor(m, id) {
      super(m);
      this.id = id;
    }
  }

  // Fehlt in einem Feld noch etwas? Ergebnis: null oder { id, m }
  function pruefe(figuren) {
    let f = null;
    Object.values(figuren).forEach(S =>
      jeder(S, x => {
        if (f) return;
        B[x.b].felder.forEach(([a], i) => {
          const w = x.w[i];
          if (f || (w !== null && w !== undefined && w !== "")) return;
          if (a == "s") return;
          f = {
            id: x.id,
            m:
              a == "j"
                ? "Hier fehlt noch die Bedingung. Zieh einen sechseckigen Baustein in die Lücke."
                : a == "v"
                  ? "Hier fehlt noch die Variable."
                  : "Hier fehlt noch eine Zahl.",
          };
        });
      }),
    );
    return f;
  }

  function neu(o) {
    const { welt } = o;
    const zeig = o.zeig || (() => {});
    const L = {
      welt,
      zeit: 0,
      faeden: [],
      vars: {},
      laeuft: false,
      einzeln: false,
      frei: 0,
      tempo: 1,
      schritte: 0,
    };
    const gesehen = new Map();
    const endlos = Object.values(o.figuren).some(S => {
      let n = false;
      jeder(S, x => (n = n || x.b == "immer"));
      return n;
    });

    /* ---------- Werte ---------- */
    const lies = (v, u) => {
      if (!istBaustein(v)) return v;
      const { b, w } = v;
      if (b == "wert") {
        if (!(w[0] in L.vars)) {
          throw new Halt(`Die Variable ${w[0]} hat noch keinen Wert. Setze sie zuerst auf eine Zahl.`, u.id);
        }
        return L.vars[w[0]];
      }
      if (b == "rechne") {
        const x = zahl(w[0], u);
        const y = zahl(w[2], u);
        if (w[1] == "/" && !y) throw new Halt("Durch 0 kann man nicht teilen.", u.id);
        const r = { "+": x + y, "-": x - y, "*": x * y, "/": x / y }[w[1]];
        return Math.round(r * 1e6) / 1e6;
      }
      if (b == "zufall") {
        const x = Math.round(zahl(w[0], u));
        const y = Math.round(zahl(w[1], u));
        return Math.min(x, y) + Math.floor((o.zufall || Math.random)() * (Math.abs(y - x) + 1));
      }
      if (b == "vergleich") {
        let x = lies(w[0], u);
        let y = lies(w[2], u);
        if (typeof x != typeof y) {
          x = String(x);
          y = String(y);
        }
        return {
          "<": x < y,
          "=": x == y,
          ">": x > y,
          "<=": x <= y,
          ">=": x >= y,
          "!=": x != y,
        }[w[1]];
      }
      if (b == "und") return w[1] == "und" ? lies(w[0], u) && lies(w[2], u) : lies(w[0], u) || lies(w[2], u);
      if (b == "nicht") return !lies(w[0], u);
      return welt.frage(
        b,
        w.map(x => lies(x, u)),
        u,
      );
    };
    const zahl = (v, u) => {
      const x = lies(v, u);
      if (typeof x == "number") return x;
      const n = parseFloat(String(x).replace(",", "."));
      if (Number.isNaN(n)) throw new Halt(`Mit „${x}“ kann man nicht rechnen.`, u.id);
      return n;
    };

    /* ---------- Bausteine ausführen ---------- */
    // Vor jedem Baustein: markieren, im Einzelschritt warten
    function* vor(x, u, info) {
      while (L.einzeln && u.n >= L.frei) {
        u.wartet = true;
        yield 0;
      }
      u.wartet = false;
      u.n++;
      u.id = x.id;
      zeig(x, { ...info, u });
    }
    // Zeit in der Feld-für-Feld-Welt; in Bühne und Arena kostet der Ablauf selbst nichts
    const kurz = n => (welt.stetig ? 0 : n * 1000);

    function* folge(K, u) {
      for (const x of K) yield* satz(x, u);
    }

    function* satz(x, u) {
      const { b, w, k } = x;
      if (b == "mal") {
        const n = Math.round(zahl(w[0], ((u.id = x.id), u)));
        if (n < 0) throw new Halt("So oft kann man nichts wiederholen.", x.id);
        u.z.push(0);
        for (let i = 0; i < n; i++) {
          u.z[u.z.length - 1] = i;
          yield* vor(x, u, { runde: i + 1, von: n });
          yield kurz(0.3);
          yield* folge(k[0], u);
          if (welt.stetig) yield BILD;
        }
        u.z.pop();
        zeig(x, { u, vorbei: true });
        return;
      }
      if (b == "solange" || b == "immer") {
        let leer = 0;
        for (let i = 1; ; i++) {
          u.id = x.id;
          const ja = b == "immer" || lies(w[0], u);
          yield* vor(x, u, b == "immer" ? { runde: i } : { wahr: ja, runde: i });
          yield kurz(0.45);
          if (!ja) break;
          const vorher = L.schritte;
          yield* folge(k[0], u);
          if (welt.stetig) {
            yield BILD;
          } else if (L.schritte == vorher && ++leer > 25) {
            throw new Halt("In dieser Wiederholung passiert nichts. So hört sie nie auf.", x.id);
          }
        }
        zeig(x, { u, vorbei: true });
        return;
      }
      if (b == "falls" || b == "sonst") {
        u.id = x.id;
        const ja = lies(w[0], u);
        yield* vor(x, u, { wahr: !!ja });
        yield kurz(0.5);
        yield* folge(ja ? k[0] : k[1] || [], u);
        zeig(x, { u, vorbei: true });
        return;
      }
      yield* vor(x, u);
      if (b == "setze" || b == "aendere") {
        const v = w[0];
        if (b == "aendere" && !(v in L.vars)) {
          throw new Halt(`Die Variable ${v} hat noch keinen Wert. Setze sie zuerst auf eine Zahl.`, x.id);
        }
        L.vars[v] =
          b == "setze" ? lies(w[1], u) : Math.round((zahl(L.vars[v], u) + zahl(w[1], u)) * 1e6) / 1e6;
        L.schritte++;
        welt.variable?.(v, L.vars[v], u);
        o.variable?.(v, L.vars[v]);
        yield kurz(0.7);
        merke(u);
        return;
      }
      const werte = w.map((y, i) => (B[b].felder[i][0] == "z" ? zahl(y, u) : lies(y, u)));
      if (b == "warte") {
        if (werte[0] > 0) yield welt.stetig ? werte[0] * 1000 : kurz(1);
        return;
      }
      L.schritte++;
      const d = welt.tu(b, werte, u, L) ?? 0;
      yield welt.stetig ? d : kurz(d);
      merke(u);
      if (!welt.stetig && endlos && welt.fertig(L).ok) schluss({ ok: true });
    }

    // Kommt dieselbe Lage an derselben Stelle immer wieder, läuft das Programm im Kreis
    function merke(u) {
      if (welt.stetig || !welt.lage) return;
      const s = [welt.lage(), u.id, u.z.join(), JSON.stringify(L.vars)].join("|");
      const n = (gesehen.get(s) || 0) + 1;
      gesehen.set(s, n);
      if (n > 3 || L.schritte > 4000) {
        throw new Halt("Dein Programm läuft immer im Kreis. So wird es nie fertig.", u.id);
      }
    }

    /* ---------- Skripte starten ---------- */
    const faden = (s, figur) => {
      const u = {
        figur,
        skript: s,
        durch: s.b,
        taste: s.b == "taste" ? s.w[0] : "",
        id: s.id,
        z: [],
        n: L.frei - 1,
        bis: L.zeit,
      };
      if (!L.einzeln) u.n = 0;
      u.gen = folge(s.k[0], u);
      L.faeden = L.faeden.filter(f => f.skript != s);
      L.faeden.push(u);
      zeig(s, { u });
      return u;
    };
    L.ereignis = (art, wert, figur) => {
      if (!L.laeuft) return 0;
      let n = 0;
      Object.entries(o.figuren).forEach(([f, S]) =>
        S.forEach(s => {
          if (s.b != art || (art == "taste" && s.w[0] != wert) || (art == "klick" && f != figur)) return;
          faden(s, f);
          n++;
        }),
      );
      return n;
    };

    function schluss(e) {
      if (!L.laeuft) return;
      L.laeuft = false;
      L.faeden = [];
      o.ende?.(e);
    }
    L.stopp = () => schluss({ abbruch: true });
    L.schluss = schluss;

    L.start = () => {
      const f = pruefe(o.figuren);
      welt.neu?.();
      gesehen.clear();
      Object.assign(L, { zeit: 0, faeden: [], vars: {}, schritte: 0, laeuft: true });
      if (f) return schluss({ ok: false, ...f });
      L.ereignis("start");
      if (!L.faeden.length && !welt.stetig) schluss({ ok: false, m: "Dein Programm ist noch leer." });
    };

    // Einen Schritt weiter (Einzelschritt)
    L.schritt = () => {
      L.einzeln = true;
      L.frei = Math.max(0, ...L.faeden.map(u => u.n)) + 1;
    };
    L.weiter = () => (L.einzeln = false);

    L.takt = ms => {
      if (!L.laeuft) return;
      const dt = ms * (welt.stetig ? 1 : L.tempo);
      // Im Einzelschritt steht die Zeit still, solange alle Skripte auf den nächsten Schritt warten
      const still = L.einzeln && L.faeden.length && L.faeden.every(u => u.wartet || u.fertig);
      try {
        if (!still) {
          L.zeit += dt;
          welt.schritt?.(dt, L);
        }
        for (const u of [...L.faeden]) {
          let n = 0;
          while (L.laeuft && !u.fertig && u.bis <= L.zeit) {
            const r = u.gen.next();
            if (r.done) {
              u.fertig = true;
              break;
            }
            if (r.value === BILD || u.wartet) {
              u.bis = L.zeit;
              break;
            }
            u.bis = Math.max(u.bis, L.zeit - dt) + r.value;
            if (++n > 20000) throw new Halt("Dein Programm hört nicht auf.", u.id);
          }
        }
      } catch (e) {
        if (!(e instanceof Halt)) throw e;
        const u = L.faeden.find(f => f.id == e.id);
        return schluss({ ok: false, m: e.message, id: e.id || u?.id || L.faeden.find(f => !f.fertig)?.id });
      }
      if (!L.laeuft) return;
      L.faeden = L.faeden.filter(u => !u.fertig);
      if (welt.stetig) {
        const f = welt.fertig(L);
        // Auf der Bühne darf man weiterspielen, wenn alle Ziele erreicht sind
        if (f.ok && !f.schluss && o.erreicht) {
          if (!L.erreicht) o.erreicht();
          L.erreicht = true;
        } else if (f.ok || f.schluss) {
          schluss({ ok: f.ok, m: f.m });
        }
      } else if (!L.faeden.length) {
        const f = welt.fertig(L);
        schluss({ ok: f.ok, m: f.m });
      }
    };
    return L;
  }

  /* Ohne Bild und ohne Warten bis zum Ende rechnen, zum Beispiel zum Testen der Musterlösungen.
     tasten: [[Millisekunde, "taste" oder "klick", Wert, Figur], …] */
  function sofort({ figuren, welt, tasten = [], zeit = 120000, liste, zufall, dt = TAKT }) {
    let e = null;
    const L = neu({ figuren, welt, liste, zufall, ende: x => (e = x) });
    L.start();
    const T = [...tasten];
    while (!e && L.zeit < (welt.stetig ? zeit : Infinity)) {
      while (T.length && T[0][0] <= L.zeit) {
        const [, art, wert, figur] = T.shift();
        if (art == "taste") welt.taste?.(wert, true);
        if (art == "los") welt.taste?.(wert, false);
        else L.ereignis(art, wert, figur);
      }
      L.takt(welt.stetig ? dt : 1000);
    }
    return e || { ok: false, m: "Die Zeit ist um.", ...welt.fertig(L) };
  }

  return { neu, sofort, pruefe, Halt, komma, TAKT };
})();
