/* Ardubot – Grundprogramm für den Arduino Nano

   Dieses Programm kommt EINMAL auf jeden Roboter, mit der Arduino IDE. Danach schicken die Kinder ihre eigenen Programme
   aus der Blockwerkstatt per USB-Kabel. Sie bleiben gespeichert, auch wenn der Roboter aus ist.

   Beim Einschalten: Beide LEDs leuchten drei Sekunden. In dieser Zeit wartet der Ardubot auf den Computer.
   Meldet sich keiner, piept er kurz und startet das gespeicherte Programm. Der Reset-Knopf auf dem Nano startet es neu.

   Anschlüsse (wie in der Bauanleitung)
     D2 linker Motor      D3 rechter Motor      (360-Grad-Servos, in Fahrtrichtung gesehen)
     D4 Trig, D5 Echo     Ultraschallsensor. Sind die Kabel vertauscht, hilft eine Einstellung.
     D6 rote LED          D7 grüne LED
     D8 Hindernissensor   D9 Summer
     A0 Liniensensor      A1 Infrarotsensor

   Gesprochen wird über die serielle Schnittstelle mit 115200 Baud, eine Zeile je Befehl:
     ?            meldet sich mit "ARDUBOT 1" und wartet dann auf Befehle
     P<hex>*<xx>  neues Programm, hinter dem Stern die Prüfsumme. Antwort: OK <Länge> oder FEHLER
     S            Programm starten            H  anhalten
     M1 / M0      Messwerte schicken an/aus:  M,<cm>,<A0>,<A1>,<Hindernis>
     T<l>,<r>     Motoren testen, -100 bis 100
     L<n>,<0/1>   LED 0 = rot, 1 = grün       U<ms>  hupen
     K?           Einstellungen lesen         K<10 Zahlen mit Komma>  Einstellungen speichern

   Nötig ist nur die Bibliothek "Servo". Sie gehört zur Arduino IDE. */

#include <EEPROM.h>
#include <Servo.h>

const byte MOTOR_L = 2, MOTOR_R = 3, TRIG = 4, ECHO = 5, LED_ROT = 6, LED_GRUEN = 7, HINDERNIS = 8, SUMMER = 9;
const byte LINIE = A0, INFRAROT = A1;

// ---------- Einstellungen, im EEPROM ab Adresse 0 ----------
struct Einstellung {
  byte kennung;      // 0xCA, sonst gelten die Werte unten
  int8_t nullL;      // Mitte des Servos: so viele Mikrosekunden neben 1500
  int8_t nullR;
  byte tempoL;       // volles Tempo: Mikrosekunden Abstand vom Stillstand
  byte tempoR;
  byte dreh;         // Tempo beim Drehen auf der Stelle, in Prozent
  int schwelle;      // Liniensensor: ab hier gilt es als schwarz
  byte umgekehrt;    // 1: Schwarz ergibt kleine Werte
  byte summer;       // 0: Ton erzeugen (Lautsprecher), 1: nur einschalten (Summer, der von allein piept)
  byte tausch;       // 1: Drehrichtung beider Motoren umdrehen
  byte sensor;       // 1: Trig und Echo sind vertauscht
} ein = {0xCA, 0, 0, 90, 90, 100, 500, 0, 0, 0, 0};

// ---------- Programm der Kinder, im EEPROM ab Adresse 32 ----------
const int PROG = 32, MAX = 640;
byte prog[MAX];
int laenge = 0;

// Rechnen mit zwei Nachkommastellen: 1,5 ist 150
long stapel[16];
byte hoehe = 0;
long var[12];
int schleife[8];
byte tiefe = 0;
int pc = 0;               // Stelle im Programm
bool laeuft = false;
bool verbunden = false;   // Der Computer hört zu
unsigned long warteBis = 0;
bool wartet = false, danachStopp = false, hupt = false;
bool messen = false;
unsigned long letzteMessung = 0, letzteMeldung = 0, testEnde = 0;

Servo motorL, motorR;

// ---------- Aktoren ----------
// Ein 360-Grad-Servo steht nur dann ganz sicher still, wenn er kein Signal bekommt. Deshalb wird er zum Anhalten getrennt.
void motor(Servo &m, byte pin, int tempo, int us) {
  if (!tempo) {
    if (m.attached()) m.detach();
    return;
  }
  m.writeMicroseconds(us);  // erst den Wert setzen, dann anschließen, sonst zuckt das Rad
  if (!m.attached()) m.attach(pin);
  m.writeMicroseconds(us);
}

void motoren(int l, int r) {  // -100 bis 100
  if (ein.tausch) { l = -l; r = -r; }
  motor(motorL, MOTOR_L, l, 1500 + ein.nullL + (long)l * ein.tempoL / 100);
  motor(motorR, MOTOR_R, r, 1500 + ein.nullR - (long)r * ein.tempoR / 100);  // spiegelverkehrt eingebaut
}

// Beim Drehen auf der Stelle gilt das eigene Dreh-Tempo aus den Einstellungen
void fahre(int l, int r) {
  if (l == -r) { l = (long)l * ein.dreh / 100; r = (long)r * ein.dreh / 100; }
  motoren(l, r);
}

void led(byte n, bool an) { digitalWrite(n ? LED_GRUEN : LED_ROT, an ? HIGH : LOW); }

void hupe(bool an) {
  hupt = an;
  if (ein.summer) digitalWrite(SUMMER, an ? HIGH : LOW);
  else if (an) tone(SUMMER, 2200);
  else noTone(SUMMER);
}

void allesAus() {
  motoren(0, 0);
  led(0, false);
  led(1, false);
  hupe(false);
}

// ---------- Sensoren ----------
long messeEcho() {
  byte t = ein.sensor ? ECHO : TRIG, e = ein.sensor ? TRIG : ECHO;
  pinMode(t, OUTPUT);
  pinMode(e, INPUT);
  digitalWrite(t, LOW);
  delayMicroseconds(3);
  digitalWrite(t, HIGH);
  delayMicroseconds(10);
  digitalWrite(t, LOW);
  return pulseIn(e, HIGH, 23000UL);
}

int abstandCm() {  // 400 bedeutet: nichts zu sehen
  static unsigned long zuletzt = 0;
  static int alt = 400;
  if (millis() - zuletzt < 45) return alt;  // Der Schall braucht Zeit zum Ausklingen
  long us = messeEcho();
  zuletzt = millis();
  alt = us ? (int)(us / 58) : 400;
  return alt;
}

bool aufLinie() {
  bool drueber = analogRead(LINIE) > ein.schwelle;
  return ein.umgekehrt ? !drueber : drueber;
}

bool hindernis() { return digitalRead(HINDERNIS) == LOW; }

// ---------- Programm ausführen ----------
void rein(long v) { if (hoehe < 16) stapel[hoehe++] = v; }
long raus() { return hoehe ? stapel[--hoehe] : 0; }
int zahl16() { int16_t z = prog[pc] | (prog[pc + 1] << 8); pc += 2; return z; }

void starte() {
  if (!laenge) return;
  allesAus();
  pc = 0; hoehe = 0; tiefe = 0; wartet = false; danachStopp = false;
  for (byte i = 0; i < 12; i++) var[i] = 0;
  laeuft = true;
}

void halte() {
  laeuft = false; wartet = false;
  allesAus();
}

void warte(long hundertstel) {  // Sekunden mal 100
  warteBis = millis() + (hundertstel > 0 ? hundertstel * 10 : 0);
  wartet = true;
}

void melde(long x) {  // -1,5 kommt als -150 und geht als W,-1.50 an den Computer
  if (!verbunden) return;
  Serial.print(F("W,"));
  if (x < 0) { Serial.print('-'); x = -x; }
  Serial.print(x / 100);
  if (x % 100) { Serial.print('.'); Serial.print(x % 100 / 10); Serial.print(x % 10); }
  Serial.println();
}

void schritt() {
  if (wartet) {
    if ((long)(millis() - warteBis) < 0) return;
    wartet = false;
    if (danachStopp) { motoren(0, 0); danachStopp = false; }
    if (hupt) hupe(false);
  }
  if (pc >= laenge) {  // fertig: Motoren und Summer aus, die LEDs bleiben, wie sie sind
    laeuft = false;
    motoren(0, 0);
    hupe(false);
    if (verbunden) Serial.println(F("ENDE"));
    return;
  }
  int hier = pc;
  byte b = prog[pc++];
  // Dem Computer sagen, welcher Baustein gerade dran ist
  if (b >= 0x20 && verbunden && millis() - letzteMeldung > 70) {
    letzteMeldung = millis();
    Serial.print('Z');
    Serial.println(hier);
  }
  long x, y;
  switch (b) {
    case 0x01: rein((long)(int8_t)prog[pc++] * 100); break;
    case 0x02: rein(zahl16()); break;
    case 0x03: { long z = 0; for (byte i = 0; i < 4; i++) z |= (long)prog[pc++] << (8 * i); rein(z); break; }
    case 0x04: rein(var[prog[pc++] % 12]); break;
    case 0x05: x = raus(); var[prog[pc++] % 12] = x; break;
    case 0x06: y = raus(); x = raus(); rein(x + y); break;
    case 0x07: y = raus(); x = raus(); rein(x - y); break;
    case 0x08: y = raus(); x = raus(); rein((long)((long long)x * y / 100)); break;
    case 0x09: y = raus(); x = raus(); rein(y ? (long)((long long)x * 100 / y) : 0); break;
    case 0x0A: y = raus(); x = raus(); rein(x < y); break;
    case 0x0B: y = raus(); x = raus(); rein(x == y); break;
    case 0x0C: y = raus(); x = raus(); rein(x > y); break;
    case 0x0D: y = raus(); x = raus(); rein(x <= y); break;
    case 0x0E: y = raus(); x = raus(); rein(x >= y); break;
    case 0x0F: y = raus(); x = raus(); rein(x != y); break;
    case 0x10: y = raus(); x = raus(); rein(x && y); break;
    case 0x11: y = raus(); x = raus(); rein(x || y); break;
    case 0x12: rein(!raus()); break;
    case 0x13: y = raus(); x = raus(); rein(random(x / 100, y / 100 + 1) * 100); break;
    case 0x14: rein((long)abstandCm() * 100); break;
    case 0x15: rein(aufLinie()); break;
    case 0x16: rein(hindernis()); break;
    case 0x20: pc = zahl16(); break;
    case 0x21: { int z = zahl16(); if (!raus()) pc = z; break; }
    case 0x22: {  // Schleife mit fester Anzahl beginnen
      int z = zahl16();
      x = raus() / 100;
      if (x <= 0) pc = z;
      else if (tiefe < 8) schleife[tiefe++] = x;
      break;
    }
    case 0x23: {  // nächste Runde
      int z = zahl16();
      if (tiefe && --schleife[tiefe - 1] > 0) pc = z;
      else if (tiefe) tiefe--;
      break;
    }
    case 0x30: { int8_t l = prog[pc++], r = prog[pc++]; fahre(l, r); break; }
    case 0x31: { int8_t l = prog[pc++], r = prog[pc++]; fahre(l, r); warte(raus()); danachStopp = true; break; }
    case 0x32: warte(raus()); break;
    case 0x33: led(prog[pc], prog[pc + 1]); pc += 2; break;
    case 0x34: hupe(true); warte(raus()); break;
    case 0x35: melde(raus()); break;
    default: halte(); break;
  }
}

// ---------- Mit dem Computer reden ----------
byte ziffer(char c) { return c >= 'a' ? c - 'a' + 10 : c >= 'A' ? c - 'A' + 10 : c - '0'; }

char kopf = 0;           // erster Buchstabe der Zeile
int stelle = 0;          // gelesene Hex-Ziffern
byte summe = 0, soll = 0;
bool stern = false;
int teil[11];
byte teile = 0;
bool minus = false, frage = false;

void zahlFertig() {
  if (minus) teil[teile] = -teil[teile];
  minus = false;
}

void zeileFertig() {
  zahlFertig();
  if (kopf == '?') {
    verbunden = true;
    Serial.println(F("ARDUBOT 1"));
  } else if (kopf == 'P') {
    int n = stelle / 2;
    if (!stern || summe != soll || n > MAX) {
      laenge = 0;
      Serial.println(F("FEHLER"));
    } else {
      laenge = n;
      EEPROM.update(PROG, 0xAB);
      EEPROM.update(PROG + 1, n & 255);
      EEPROM.update(PROG + 2, n >> 8);
      EEPROM.update(PROG + 3, summe);
      for (int i = 0; i < n; i++) EEPROM.update(PROG + 4 + i, prog[i]);
      Serial.print(F("OK "));
      Serial.println(n);
    }
  } else if (kopf == 'S') {
    starte();
    Serial.println(laenge ? F("LOS") : F("LEER"));
  } else if (kopf == 'H') {
    halte();
    Serial.println(F("HALT"));
  } else if (kopf == 'M') {
    messen = teil[0];
  } else if (kopf == 'T') {
    laeuft = false;
    fahre(constrain(teil[0], -100, 100), constrain(teil[1], -100, 100));
    testEnde = millis() + 4000;  // hält von allein an, falls das Kabel abgeht
  } else if (kopf == 'L') {
    led(teil[0], teil[1]);
  } else if (kopf == 'U') {
    hupe(true);
    delay(constrain(teil[0], 10, 2000));
    hupe(false);
  } else if (kopf == 'K') {
    if (!frage && teile >= 9) {
      ein.nullL = teil[0]; ein.nullR = teil[1]; ein.tempoL = teil[2]; ein.tempoR = teil[3]; ein.dreh = teil[4];
      ein.schwelle = teil[5]; ein.umgekehrt = teil[6]; ein.summer = teil[7]; ein.tausch = teil[8]; ein.sensor = teil[9];
      EEPROM.put(0, ein);
      motoren(0, 0);
    }
    int w[10] = {ein.nullL, ein.nullR, ein.tempoL, ein.tempoR, ein.dreh, ein.schwelle, ein.umgekehrt, ein.summer, ein.tausch, ein.sensor};
    Serial.print('K');
    for (byte i = 0; i < 10; i++) { Serial.print(','); Serial.print(w[i]); }
    Serial.println();
  }
}

void hoere() {
  while (Serial.available()) {
    char c = Serial.read();
    if (c == '\r') continue;
    if (c == '\n') {
      if (kopf) zeileFertig();
      kopf = 0;
      continue;
    }
    if (!kopf) {
      kopf = c;
      stelle = 0; summe = 0; soll = 0; stern = false; teile = 0; minus = false; frage = false;
      for (byte i = 0; i < 11; i++) teil[i] = 0;
      if (c == 'P') halte();
      continue;
    }
    if (kopf == 'P') {
      if (c == '*') { stern = true; continue; }
      if (stern) { soll = soll * 16 + ziffer(c); continue; }
      int i = stelle / 2;
      if (i < MAX) {
        prog[i] = stelle % 2 ? prog[i] * 16 + ziffer(c) : ziffer(c);
        if (stelle % 2) summe += prog[i];
      }
      stelle++;
    } else if (c == '?') {
      frage = true;
    } else if (c == '-') {
      minus = true;
    } else if (c == ',') {
      zahlFertig();
      if (teile < 10) teile++;
    } else if (c >= '0' && c <= '9') {
      teil[teile] = teil[teile] * 10 + (c - '0');
    }
  }
}

void ladeProgramm() {
  laenge = 0;
  if (EEPROM.read(PROG) != 0xAB) return;
  int n = EEPROM.read(PROG + 1) | (EEPROM.read(PROG + 2) << 8);
  if (n < 1 || n > MAX) return;
  byte s = 0;
  for (int i = 0; i < n; i++) s += (prog[i] = EEPROM.read(PROG + 4 + i));
  if (s == EEPROM.read(PROG + 3)) laenge = n;
}

void setup() {
  Serial.begin(115200);
  pinMode(LED_ROT, OUTPUT);
  pinMode(LED_GRUEN, OUTPUT);
  pinMode(SUMMER, OUTPUT);
  pinMode(HINDERNIS, INPUT_PULLUP);
  Einstellung e;
  EEPROM.get(0, e);
  if (e.kennung == 0xCA) ein = e;
  motoren(0, 0);
  randomSeed(analogRead(A7) + micros());
  ladeProgramm();
  led(0, true);
  led(1, true);
  unsigned long t = millis();
  while (millis() - t < 3000 && !verbunden) hoere();
  led(0, false);
  led(1, false);
  if (!verbunden) {
    hupe(true); delay(120); hupe(false);
    if (laenge) starte();
    else for (byte i = 0; i < 6; i++) { led(0, i % 2 == 0); delay(200); }  // rot blinken: noch kein Programm da
  }
}

void loop() {
  hoere();
  if (laeuft) schritt();
  if (testEnde && !laeuft && millis() > testEnde) { motoren(0, 0); testEnde = 0; }
  // Nicht messen, solange eine Zeile unterwegs ist: Der Puffer fasst nur 63 Zeichen, das Echo dauert bis zu 23 Millisekunden
  if (messen && !laeuft && !kopf && millis() - letzteMessung > 150) {
    letzteMessung = millis();
    Serial.print(F("M,"));
    Serial.print(abstandCm());
    Serial.print(',');
    Serial.print(analogRead(LINIE));
    Serial.print(',');
    Serial.print(analogRead(INFRAROT));
    Serial.print(',');
    Serial.println(hindernis() ? 1 : 0);
  }
}
