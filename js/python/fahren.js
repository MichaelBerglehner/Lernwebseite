/* Python-Werkstatt, Teil 4: bedient den Lauf aus laufen.js.

   PY.sofort(Text, { ein: ["5", "Kai"], grenze, wuerfel, jetzt, buehne })
     führt ein Programm in einem Rutsch aus, zum Beispiel zum Prüfen. Eingaben kommen aus der Liste.
     Ergebnis: { aus: Ausgabe, fehler, gefragt: Zahl der Eingaben, L: der Lauf }

   new PY.Fahrer({ … }) führt es vor den Augen der Klasse aus, mit Pausen, Tempo und Haltepunkten:
     aus(Text)            etwas ausgeben
     ein(Frage)           nach einer Eingabe fragen, gibt ein Promise mit dem Text zurück
     buehne(Ereignis, L)  auf der Bühne bewegt sich etwas, gibt ein Promise zurück (siehe buehne.js)
     zeig(Ereignis, L)    eine Anweisung ist erledigt, siehe laufen.js
     lage(Name)           "laeuft", "wartet" (auf eine Eingabe), "haelt" (Schritt oder Haltepunkt), "aus"
     fertig(Fehler|null)  das Programm ist zu Ende
     tempo()              Millisekunden je Schritt, 0 ist volle Geschwindigkeit */
{
  const { Fehler, Lauf } = PY;

  PY.sofort = (text, o = {}) => {
    let aus = "";
    const erg = { aus: "", fehler: null, gefragt: 0, L: null, offen: false };
    try {
      const L = (erg.L = new Lauf(typeof text == "string" ? PY.lies(text) : text, {
        ...o,
        aus: t => {
          aus += t;
          o.schreib?.(t);
          if (aus.length > 200000) PY.wirf("TimeoutError", "Das Programm hört nicht auf.", "endlos");
        },
      }));
      L.grenze = o.grenze || 1.5e6;
      if (o.spur) {
        L.spur = L.wach = true;
      }
      const g = L.gang();
      let x = g.next();
      while (!x.done) {
        L.halt = L.n + 20000;
        const e = x.value;
        o.zeig?.(e, L);
        if (e.a == "ein") {
          if (erg.gefragt >= (o.ein?.length ?? 0)) {
            erg.offen = true;
            erg.gefragt++;
            break;
          }
          const w = String(o.ein[erg.gefragt++]);
          x = g.next(w);
        } else {
          x = g.next();
        }
      }
    } catch (e) {
      if (!(e instanceof Fehler)) throw e;
      if (e.art != "SystemExit") erg.fehler = e;
    }
    erg.aus = aus;
    return erg;
  };

  PY.Fahrer = class {
    constructor(o) {
      this.o = o;
      this.nr = 0; // jeder Start bekommt eine Nummer. So merkt ein alter Lauf, dass er nicht mehr gefragt ist
      this.lage = "aus";
      this.halte = new Set();
    }

    setz(lage) {
      if (this.lage == lage) return;
      this.lage = lage;
      this.o.lage?.(lage);
    }

    // art: "lauf" bis zum Ende oder "schritt"
    async start(baum, art, dazu = {}) {
      const nr = ++this.nr;
      const L = (this.L = new Lauf(baum, {
        ...dazu,
        ohneFrage: true,
        aus: t => nr == this.nr && this.o.aus(t),
      }));
      L.halte = this.halte;
      this.schrittweise = art == "schritt";
      this.setz("laeuft");
      const g = L.gang();
      let antwort;
      let fehler = null;
      try {
        for (;;) {
          this.wecke(L);
          L.halt = L.n + 2000;
          this.ab = this.ab || performance.now();
          const x = g.next(antwort);
          antwort = undefined;
          if (nr != this.nr) return;
          if (x.done) break;
          const e = x.value;
          if (e.a == "pause") {
            // Höchstens 12 Millisekunden am Stück, dann darf der Browser malen
            if (performance.now() - this.ab > 12) {
              await this.luft();
              this.ab = performance.now();
            }
          } else if (e.a == "ein") {
            this.setz("wartet");
            antwort = await this.o.ein(e.frage);
            if (nr != this.nr) return;
            this.setz("laeuft");
          } else if (e.a == "buehne") {
            await this.o.buehne?.(e, L);
          } else if (e.a == "warte") {
            await this.warte(e.s * 1000);
          } else if (e.a == "vor") {
            this.o.vor?.(e, L);
            if (this.halte.has(e.k.z) && !this.schrittweise) {
              this.schrittweise = true;
              this.wecke(L);
              this.o.halt?.(e, L);
              await this.haelt();
            }
          } else {
            await this.zeig(e, L);
          }
          if (nr != this.nr) return;
        }
      } catch (e) {
        if (nr != this.nr) return;
        if (!(e instanceof Fehler)) {
          console.error(e);
          fehler = new Fehler("SystemError", String(e.message || e), { code: "werkstatt" });
        } else if (e.art != "SystemExit") fehler = e;
      }
      this.ab = 0;
      this.setz("aus");
      this.o.fertig?.(fehler, L);
    }

    // Soll der Lauf jede Anweisung melden?
    wecke(L) {
      L.spur = this.schrittweise || this.o.tempo() > 0;
      L.wach = L.spur || this.halte.size > 0;
    }

    async zeig(e, L) {
      const nr = this.nr;
      const ruhig = this.o.zeig(e, L); // true: nichts zu sehen, gleich weiter
      if (ruhig) return;
      if (this.schrittweise) return this.haelt();
      const ms = this.o.tempo();
      if (ms) await this.warte(ms);
      if (nr != this.nr) return;
    }

    haelt() {
      this.setz("haelt");
      return new Promise(ja => (this.los = ja)).then(() => {
        this.los = null;
        if (this.lage == "haelt") this.setz("laeuft");
      });
    }

    warte(ms) {
      return new Promise(ja => {
        this.abkuerzen = () => {
          clearTimeout(this.uhr);
          ja();
        };
        this.uhr = setTimeout(ja, ms);
      });
    }

    luft() {
      return new Promise(ja => {
        const k = PY.kanal || (PY.kanal = new MessageChannel());
        k.port1.onmessage = () => ja();
        k.port2.postMessage(0);
      });
    }

    schritt() {
      this.schrittweise = true;
      if (this.los) this.los();
      else this.abkuerzen?.();
    }
    weiter() {
      this.schrittweise = false;
      this.los?.();
    }
    stopp() {
      this.nr++;
      this.abkuerzen?.();
      this.los?.();
      this.ab = 0;
      this.setz("aus");
    }
  };
}
