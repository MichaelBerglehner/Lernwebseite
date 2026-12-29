/* Verbindung zum echten Ardubot: übersetzt ein Programm in kleine Befehle, schickt es per USB-Kabel auf den Arduino Nano
   und liest Messwerte. Auf dem Roboter muss das Grundprogramm arduino/ardubot/ardubot.ino sein, dort steht auch,
   welche Zeilen hin- und hergehen.

   Der Browser fragt immer nach, bevor er einen USB-Anschluss öffnet (Web Serial). Das können am Computer Chrome, Edge
   und Firefox ab Version 151, auf Tablets und Handys geht es nicht. Dort und als Ersatz gibt es das Programm als
   Arduino-Datei (ARDUBOT.ino).

   ARDUBOT.uebersetze(Skripte)  -> { bytes, wo: Map Stelle -> Baustein }
   ARDUBOT.verbinde(), .schicke(Skripte), .befehl("S"), .fenster(Angaben) */
const ARDUBOT = (() => {
  const { B, jeder, istBaustein } = SPRACHE;
  // Tempo links und rechts in Prozent, passend zur Arena
  const FAHRT = {
    fvor: [100, 100],
    fzur: [-100, -100],
    flinks: [-51, 51],
    frechts: [51, -51],
    fkl: [20, 85],
    fkr: [85, 20],
    stopp: [0, 0],
  };

  /* ---------- Übersetzen ---------- */
  const RECHNE = { "+": 6, "-": 7, "*": 8, "/": 9 };
  const VERGLEICH = { "<": 10, "=": 11, ">": 12, "<=": 13, ">=": 14, "!=": 15 };
  function uebersetze(skripte) {
    const C = [];
    const wo = new Map();
    const V = [];
    const wort = n => C.push(n & 255, (n >> 8) & 255);
    const wert = v => {
      if (!istBaustein(v)) {
        const n = Math.round((parseFloat(v) || 0) * 100);
        if (n % 100 == 0 && Math.abs(n) <= 12700) return C.push(1, (n / 100) & 255);
        if (Math.abs(n) < 32768) return (C.push(2), wort(n));
        return C.push(3, n & 255, (n >> 8) & 255, (n >> 16) & 255, (n >> 24) & 255);
      }
      const { b, w } = v;
      if (b == "wert") return C.push(4, variable(w[0]));
      if (b == "rechne") return (wert(w[0]), wert(w[2]), C.push(RECHNE[w[1]]));
      if (b == "vergleich") return (wert(w[0]), wert(w[2]), C.push(VERGLEICH[w[1]]));
      if (b == "und") return (wert(w[0]), wert(w[2]), C.push(w[1] == "und" ? 16 : 17));
      if (b == "nicht") return (wert(w[0]), C.push(18));
      if (b == "zufall") return (wert(w[0]), wert(w[1]), C.push(19));
      C.push({ cm: 20, linie: 21, hindernis: 22 }[b]);
    };
    const variable = n => {
      if (!V.includes(n)) V.push(n);
      if (V.length > 12) throw new Error("Der Ardubot kann sich höchstens 12 Variablen merken.");
      return V.indexOf(n);
    };
    const setz = (stelle, ziel) => {
      C[stelle] = ziel & 255;
      C[stelle + 1] = ziel >> 8;
    };
    const folge = K => K.forEach(satz);
    const satz = x => {
      const { b, w, k, id } = x;
      const markiere = () => wo.set(C.length, id);
      if (b == "mal") {
        wert(w[0]);
        markiere();
        C.push(0x22, 0, 0);
        const a = C.length;
        folge(k[0]);
        wo.set(C.length, id);
        C.push(0x23);
        wort(a);
        setz(a - 2, C.length);
        return;
      }
      if (b == "solange" || b == "immer") {
        const a = C.length;
        let e = -1;
        if (b == "solange") {
          wert(w[0]);
          markiere();
          C.push(0x21, 0, 0);
          e = C.length - 2;
        }
        folge(k[0]);
        wo.set(C.length, id);
        C.push(0x20);
        wort(a);
        if (e >= 0) setz(e, C.length);
        return;
      }
      if (b == "falls" || b == "sonst") {
        wert(w[0]);
        markiere();
        C.push(0x21, 0, 0);
        const e = C.length - 2;
        folge(k[0]);
        if (b == "sonst") {
          C.push(0x20, 0, 0);
          const s = C.length - 2;
          setz(e, C.length);
          folge(k[1]);
          setz(s, C.length);
        } else {
          setz(e, C.length);
        }
        return;
      }
      if (b == "setze") return (wert(w[1]), markiere(), C.push(5, variable(w[0])));
      if (b == "aendere")
        return (C.push(4, variable(w[0])), wert(w[1]), C.push(6), markiere(), C.push(5, variable(w[0])));
      if (FAHRT[b]) {
        markiere();
        return C.push(0x30, FAHRT[b][0] & 255, FAHRT[b][1] & 255);
      }
      if (b.endsWith("z") && FAHRT[b.slice(0, -1)]) {
        const [l, r] = FAHRT[b.slice(0, -1)];
        wert(w[0]);
        markiere();
        return C.push(0x31, l & 255, r & 255);
      }
      if (b == "warte") return (wert(w[0]), markiere(), C.push(0x32));
      if (b == "hupe") return (wert(w[0]), markiere(), C.push(0x34));
      if (b == "led") return (markiere(), C.push(0x33, w[0] == "gruen" ? 1 : 0, w[1] == "an" ? 1 : 0));
      if (b == "sage") return (wert(w[0]), markiere(), C.push(0x35));
      throw new Error(`Den Baustein „${B[b].t}“ kennt der echte Ardubot nicht.`);
    };
    skripte.filter(s => s.b == "start").forEach(s => folge(s.k[0]));
    if (C.length > 640) throw new Error("Dein Programm ist zu lang für den Ardubot.");
    return { bytes: Uint8Array.from(C), wo };
  }

  /* ---------- Als Datei für die Arduino IDE ---------- */
  // Namen, die in der Datei schon vergeben sind. Umlaute kennt C++ nicht.
  const BELEGT =
    /^(auto|bool|boolean|break|byte|case|char|class|const|continue|default|delete|do|double|else|enum|extern|false|float|for|goto|if|int|long|new|operator|private|public|return|short|signed|static|struct|switch|this|true|typedef|union|unsigned|using|void|while|word|setup|loop|random|min|max|abs|round|delay|tone|programm|motor|motorL|motorR|fahre|warte|stopp|vorwaerts|rueckwaerts|links|rechts|linkskurve|rechtskurve|led|hupe|abstand|linie|hindernis|ROT|GRUEN|HIGH|LOW|A\d|i\d+)$/;
  const cName = n => {
    const t = n.replace(
      /[äöüÄÖÜß]/g,
      c => ({ ä: "ae", ö: "oe", ü: "ue", Ä: "Ae", Ö: "Oe", Ü: "Ue", ß: "ss" })[c],
    );
    return BELEGT.test(t) ? t + "_" : t;
  };
  function ino(skripte, name = "mein-programm") {
    const Z = [];
    const V = new Set();
    skripte.forEach(s =>
      jeder([s], x => ["setze", "aendere", "wert"].includes(x.b) && x.w[0] && V.add(x.w[0])),
    );
    const RANG = { und: 1, vergleich: 3, rechne: 5 };
    const w = (v, mind = 0) => {
      if (!istBaustein(v)) return String(v);
      const { b, w: x } = v;
      let s;
      let r = 9;
      if (b == "wert") s = cName(x[0]);
      else if (b == "rechne") {
        r = "+-".includes(x[1]) ? 5 : 6;
        s = `${w(x[0], r)} ${x[1]} ${w(x[2], r + 1)}`;
        if (x[1] == "/") s = `(float)${w(x[0], 7)} / ${w(x[2], 7)}`;
      } else if (b == "vergleich") {
        r = RANG.vergleich;
        s = `${w(x[0], 4)} ${x[1] == "=" ? "==" : x[1]} ${w(x[2], 4)}`;
      } else if (b == "und") {
        r = x[1] == "und" ? 2 : 1;
        s = `${w(x[0], r)} ${x[1] == "und" ? "&&" : "||"} ${w(x[2], r + 1)}`;
      } else if (b == "nicht") s = `!${w(x[0], 8)}`;
      else if (b == "zufall") s = `random(${w(x[0])}, ${w(x[1])} + 1)`;
      else s = `${B[b].ruf}()`;
      return r < mind ? `(${s})` : s;
    };
    let n = 0;
    const folge = (K, e) =>
      K.forEach(x => {
        const p = "  ".repeat(e);
        const { b, w: a, k } = x;
        if (b == "mal") {
          const i = "i" + ++n;
          Z.push(`${p}for (int ${i} = 0; ${i} < ${w(a[0])}; ${i}++) {`);
          folge(k[0], e + 1);
          Z.push(p + "}");
        } else if (b == "solange" || b == "immer") {
          Z.push(`${p}while (${b == "immer" ? "true" : w(a[0])}) {`);
          folge(k[0], e + 1);
          Z.push(p + "}");
        } else if (b == "falls" || b == "sonst") {
          Z.push(`${p}if (${w(a[0])}) {`);
          folge(k[0], e + 1);
          if (b == "sonst") {
            Z.push(p + "} else {");
            folge(k[1], e + 1);
          }
          Z.push(p + "}");
        } else if (b == "setze") Z.push(`${p}${cName(a[0])} = ${w(a[1])};`);
        else if (b == "aendere") Z.push(`${p}${cName(a[0])} = ${cName(a[0])} + ${w(a[1], 5)};`);
        else if (b == "led")
          Z.push(`${p}led(${a[0] == "gruen" ? "GRUEN" : "ROT"}, ${a[1] == "an" ? "true" : "false"});`);
        else if (b == "sage")
          Z.push(`${p}Serial.println(${istBaustein(a[0]) ? w(a[0]) : JSON.stringify(String(a[0]))});`);
        else Z.push(`${p}${B[b].ruf}(${a.map(v => w(v)).join(", ")});`);
      });
    skripte.filter(s => s.b == "start").forEach(s => folge(s.k[0], 1));
    return `/* ${name}
   Gebaut in der Blockwerkstatt auf der Lernwebseite von Herrn Berglehner.
   Dein Programm steht unten bei „programm“.
   Öffne die Datei in der Arduino IDE, wähle „Arduino Nano“ und den Anschluss, dann „Hochladen“.
   Achtung: Danach ist das Grundprogramm für die USB-Übertragung nicht mehr auf dem Roboter. */

#include <Servo.h>

Servo motorL, motorR;
const int ROT = 6, GRUEN = 7;
${[...V].map(v => `float ${cName(v)} = 0;`).join("\n")}${V.size ? "\n" : ""}
// ---------- Befehle des Ardubot ----------
void motor(Servo &m, int pin, int us) {
  if (us == 1500) { m.detach(); return; }
  m.writeMicroseconds(us);
  if (!m.attached()) m.attach(pin);
}
void fahre(int l, int r) { motor(motorL, 2, 1500 + l * 9 / 10); motor(motorR, 3, 1500 - r * 9 / 10); }
void warte(float s) { delay(s * 1000); }
void stopp() { fahre(0, 0); }
void vorwaerts() { fahre(100, 100); }
void rueckwaerts() { fahre(-100, -100); }
void links() { fahre(-51, 51); }
void rechts() { fahre(51, -51); }
void linkskurve() { fahre(20, 85); }
void rechtskurve() { fahre(85, 20); }
void vorwaerts(float s) { vorwaerts(); warte(s); stopp(); }
void rueckwaerts(float s) { rueckwaerts(); warte(s); stopp(); }
void links(float s) { links(); warte(s); stopp(); }
void rechts(float s) { rechts(); warte(s); stopp(); }
void led(int pin, bool an) { digitalWrite(pin, an ? HIGH : LOW); }
void hupe(float s) { tone(9, 2200); warte(s); noTone(9); }
int abstand() {
  delay(30);
  digitalWrite(4, LOW); delayMicroseconds(3);
  digitalWrite(4, HIGH); delayMicroseconds(10);
  digitalWrite(4, LOW);
  long us = pulseIn(5, HIGH, 23000);
  return us ? us / 58 : 400;
}
bool linie() { return analogRead(A0) > 500; }
bool hindernis() { return digitalRead(8) == LOW; }

// ---------- Dein Programm ----------
void programm() {
${Z.join("\n")}
}

void setup() {
  Serial.begin(115200);
  pinMode(4, OUTPUT); pinMode(5, INPUT); pinMode(6, OUTPUT); pinMode(7, OUTPUT); pinMode(8, INPUT_PULLUP); pinMode(9, OUTPUT);
  delay(3000);
  programm();
  stopp();
}

void loop() {}
`;
  }

  /* ---------- Verbindung ---------- */
  const CHIPS = [0x1a86, 0x2341, 0x2a03, 0x0403, 0x10c4].map(usbVendorId => ({ usbVendorId }));
  let port = null;
  let leser = null;
  let rest = "";
  const hoerer = new Set();
  const S = { an: false, wo: new Map() };
  const kann = () => "serial" in navigator;
  const dekoder = new TextDecoder();
  const melde = z => [...hoerer].forEach(f => f(z));

  async function lies() {
    try {
      while (port?.readable) {
        leser = port.readable.getReader();
        try {
          for (;;) {
            const { value, done } = await leser.read();
            if (done) break;
            rest += dekoder.decode(value, { stream: true });
            const Z = rest.split("\n");
            rest = Z.pop();
            Z.forEach(z => melde(z.trim()));
          }
        } finally {
          leser.releaseLock();
        }
        if (!S.an) break;
      }
    } catch (e) {
      // Kabel abgezogen
    }
    trenne();
  }
  async function befehl(t) {
    if (!port?.writable) throw new Error("Der Ardubot ist nicht verbunden.");
    const s = port.writable.getWriter();
    try {
      await s.write(new TextEncoder().encode(t + "\n"));
    } finally {
      s.releaseLock();
    }
  }
  // Auf eine Zeile warten, die passt
  const warteAuf = (muster, ms) =>
    new Promise((ja, nein) => {
      const f = z => {
        const m = muster.exec(z);
        if (!m) return;
        clearTimeout(t);
        hoerer.delete(f);
        ja(m);
      };
      const t = setTimeout(() => {
        hoerer.delete(f);
        nein(new Error("Der Ardubot antwortet nicht."));
      }, ms);
      hoerer.add(f);
    });

  async function verbinde(alle) {
    if (S.an) return;
    const p = await navigator.serial.requestPort(alle ? {} : { filters: CHIPS });
    await p.open({ baudRate: 115200 });
    port = p;
    S.an = true;
    rest = "";
    p.addEventListener?.("disconnect", trenne);
    lies();
    // Beim Öffnen startet der Nano neu. Deshalb mehrmals anklopfen, bis er sich meldet
    const uhr = setInterval(() => befehl("?").catch(() => {}), 350);
    try {
      await warteAuf(/^ARDUBOT (\d+)/, 7000);
    } catch (e) {
      await trenne();
      throw new Error(
        "Am Kabel meldet sich kein Ardubot. Ist er eingeschaltet? Ist das Grundprogramm drauf?",
      );
    } finally {
      clearInterval(uhr);
    }
    melde("VERBUNDEN");
  }
  async function trenne() {
    if (!port) return;
    const p = port;
    port = null;
    S.an = false;
    try {
      await leser?.cancel();
    } catch (e) {
      // war schon zu
    }
    try {
      await p.close();
    } catch (e) {
      // Kabel ist schon ab
    }
    melde("GETRENNT");
  }
  const pause = ms => new Promise(r => setTimeout(r, ms));
  // Eine Zeile P<hex>*<Prüfsumme> schicken. Ergebnis: "OK 23" oder "FEHLER"
  async function sende(zeile) {
    const w = port?.writable?.getWriter();
    if (!w) throw new Error("Der Ardubot ist nicht verbunden.");
    const E = new TextEncoder();
    try {
      // Zuerst nur das P: Danach misst der Nano nicht mehr und hört zu. Die leere Zeile davor beendet einen Rest.
      await w.write(E.encode("\nP"));
      await pause(60);
      const a = warteAuf(/^(OK \d+|FEHLER)/, 6000);
      a.catch(() => {});
      // In kleinen Stücken, damit der Nano mitkommt
      for (let i = 0; i < zeile.length; i += 32) {
        await w.write(E.encode(zeile.slice(i, i + 32)));
        await pause(6);
      }
      await w.write(E.encode("\n"));
      return (await a)[1];
    } finally {
      w.releaseLock();
    }
  }
  async function schicke(skripte) {
    const { bytes, wo } = uebersetze(skripte);
    const hex = b => b.toString(16).padStart(2, "0");
    const summe = bytes.reduce((s, b) => (s + b) & 255, 0);
    for (
      let versuch = 1;
      (await sende([...bytes].map(hex).join("") + "*" + hex(summe))) == "FEHLER";
      versuch++
    ) {
      if (versuch == 3)
        throw new Error("Bei der Übertragung ist etwas verloren gegangen. Versuche es noch einmal.");
    }
    S.wo = wo;
    return bytes.length;
  }

  /* ---------- Fenster in der Aufgabe ---------- */
  // o: { skripte(), zeig(id), name }
  function fenster(o) {
    const d = document.createElement("dialog");
    d.className = "bw-dialog ab-dialog";
    const speichern = `<button type="button" class="ab-ino">Als Arduino-Datei speichern</button>`;
    d.innerHTML = kann()
      ? `<div class="ab-kopf"><h3>Auf den echten Ardubot</h3><button type="button" class="ab-zu" aria-label="Schließen">×</button></div><ol class="ab-schritte"><li data-s="1"><p>Schalte den Ardubot ein. Verbinde ihn mit dem USB-Kabel.</p><button type="button" class="ab-verb">Verbinden</button></li><li data-s="2"><p>Halte ihn hoch, damit die Räder frei sind.</p><button type="button" class="ab-los">Übertragen</button></li><li data-s="3"><p>Zieh das Kabel ab und stell ihn auf den Boden. Schalte ihn aus und wieder ein. Nach drei Sekunden geht es los!</p></li></ol><p class="ab-status" role="status"></p><div class="ab-werte" hidden><span>Abstand <b data-w="cm">–</b></span><span>Linie <b data-w="linie">–</b></span><span>Hindernis <b data-w="hindernis">–</b></span></div><div class="ab-unten"><button type="button" class="ab-test" disabled>Mit Kabel testen</button><button type="button" class="ab-halt" disabled>Anhalten</button>${speichern}</div>`
      : `<div class="ab-kopf"><h3>Auf den echten Ardubot</h3><button type="button" class="ab-zu" aria-label="Schließen">×</button></div><p>Dieser Browser kann nicht mit dem Ardubot sprechen. Nimm am Computer Chrome, Edge oder Firefox (ab Version 151). Auf Tablets und Handys geht es nicht.</p><div class="ab-unten">${speichern}</div>`;
    document.body.append(d);
    const q = s => d.querySelector(s);
    const sag = (t, art = "") => {
      const p = q(".ab-status");
      if (!p) return;
      p.textContent = t;
      p.className = "ab-status " + art;
    };
    const mal = (fertig = 0) => {
      if (!kann()) return;
      q(".ab-verb").textContent = S.an ? "Verbunden" : "Verbinden";
      q(".ab-verb").disabled = S.an;
      q(".ab-los").disabled = !S.an;
      q(".ab-halt").disabled = !S.an;
      q(".ab-werte").hidden = !S.an;
      if (!S.an) q(".ab-test").disabled = true;
      d.querySelectorAll("li").forEach(l => {
        const n = +l.dataset.s;
        l.classList.toggle("ok", (n == 1 && (S.an || fertig > 1)) || (n == 2 && fertig > 1));
        l.classList.toggle(
          "dran",
          (n == 1 && !S.an && fertig < 2) || (n == 2 && S.an && fertig < 2) || (n == 3 && fertig > 1),
        );
      });
    };
    let uebertragen = 0;
    const hoere = z => {
      if (z == "GETRENNT") {
        mal(uebertragen);
        sag(uebertragen ? "Das Kabel ist ab. Weiter geht es mit Schritt 3." : "Die Verbindung ist getrennt.");
        return;
      }
      const m = /^M,(\d+),(\d+),(\d+),(\d)/.exec(z);
      if (m) {
        q("[data-w=cm]").textContent = +m[1] >= 400 ? "frei" : m[1] + " cm";
        q("[data-w=linie]").textContent = m[2];
        q("[data-w=hindernis]").textContent = +m[4] ? "ja" : "nein";
      }
      if (/^Z\d+/.test(z)) {
        const id = S.wo.get(+z.slice(1));
        if (id) o.zeig?.(id);
      }
      if (/^W,/.test(z)) sag("Der Ardubot meldet: " + z.slice(2).replace(".", ","));
      if (z == "ENDE") sag("Das Programm ist zu Ende.");
    };
    hoerer.add(hoere);
    const versuch = async (f, t) => {
      sag(t);
      try {
        await f();
      } catch (e) {
        if (e.name == "NotFoundError") return sag("Du hast keinen Anschluss ausgewählt.");
        if (e.name == "InvalidStateError" || e.name == "NetworkError")
          return sag(
            "Der Anschluss ist belegt. Ist noch ein anderes Programm oder eine andere Seite damit verbunden?",
            "falsch",
          );
        sag(e.message, "falsch");
      }
      mal(uebertragen);
    };
    if (kann()) {
      q(".ab-verb").onclick = () =>
        versuch(async () => {
          await verbinde();
          await befehl("M1");
          sag("Der Ardubot ist da!", "gut");
        }, "Wähle im Fenster den Anschluss aus. Er heißt oft „USB-SERIAL CH340“ oder „Arduino Nano“.");
      q(".ab-los").onclick = () =>
        versuch(async () => {
          await schicke(o.skripte());
          uebertragen = 2;
          q(".ab-test").disabled = false;
          sag("Dein Programm ist auf dem Ardubot gespeichert.", "gut");
        }, "Wird übertragen …");
      q(".ab-test").onclick = () =>
        versuch(() => befehl("S"), "Das Programm läuft. Halte den Ardubot gut fest!");
      q(".ab-halt").onclick = () => versuch(() => befehl("H"), "Angehalten.");
    }
    q(".ab-ino").onclick = () => {
      const a = document.createElement("a");
      a.href = URL.createObjectURL(new Blob([ino(o.skripte(), o.name)], { type: "text/plain" }));
      a.download = "mein_programm.ino";
      a.click();
      setTimeout(() => URL.revokeObjectURL(a.href), 5000);
    };
    q(".ab-zu").onclick = () => d.close();
    d.onclose = () => {
      hoerer.delete(hoere);
      d.remove();
      o.zu?.();
    };
    mal();
    if (S.an) befehl("M1").catch(() => {});
    d.showModal();
    return d;
  }

  return { uebersetze, ino, kann, verbinde, trenne, schicke, befehl, warteAuf, hoerer, fenster, stand: S };
})();
