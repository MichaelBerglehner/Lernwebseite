/* Ein Ardubot, der nur im Computer existiert. Er führt das echte Grundprogramm aus und fährt in derselben Arena
   (150 x 100 cm) wie der virtuelle Ardubot in der Blockwerkstatt.

   Aufruf: nano Speicherdatei echt|schnell Ende_ms x y Winkel Welt.txt
     echt      läuft so schnell wie in Wirklichkeit, die Befehle kommen über die Standardeingabe
     schnell   rechnet voraus und hört nach Ende_ms auf. Dann steht in der Fehlerausgabe, wo er steht.
   Welt.txt: W x y Breite Höhe = Wand, S x y = schwarzer Punkt auf dem Boden */
#include "Arduino.h"
#include "EEPROM.h"
#include "Servo.h"
#include <cmath>
#include <fcntl.h>
#include <poll.h>
#include <string>
#include <time.h>
#include <unistd.h>
#include <vector>

SerielleSchnittstelle Serial;
Festspeicher EEPROM;
byte zellen[1024];
int puls[20];
double uhr = 0;

static bool echtzeit = false;
static double start = 0, ende_ms = 0;
static std::string datei;
static double X = 20, Y = 50, W = 0; // Ort in cm und Blickrichtung
static int pins[20];
struct Wand { double x, y, b, h; };
struct Punkt { double x, y; };
static std::vector<Wand> waende;
static std::vector<Punkt> schwarz;

void zellenSpeichern() {
  if (FILE *f = fopen(datei.c_str(), "wb")) {
    fwrite(zellen, 1, sizeof zellen, f);
    fclose(f);
  }
}

// ---------- Fahren: 90 Mikrosekunden neben der Mitte sind volles Tempo, 20 cm in der Sekunde ----------
static double tempo(int pin, int richtung) { return puls[pin] ? (puls[pin] - 1500) * richtung / 90.0 * 20 : 0; }

static void fahr(double us) {
  double t = us / 1e6, l = tempo(2, 1), r = tempo(3, -1), v = (l + r) / 2, dreh = (l - r) / 13;
  W += dreh * t;
  X += cos(W - dreh * t / 2) * v * t;
  Y += sin(W - dreh * t / 2) * v * t;
}

static double jetzt() {
  timespec t;
  clock_gettime(CLOCK_MONOTONIC, &t);
  return t.tv_sec * 1e6 + t.tv_nsec / 1e3;
}

void vergeht(double us) {
  if (echtzeit) {
    while (us > 50 && jetzt() - start < uhr + us) usleep(200);
    double d = jetzt() - start - uhr;
    if (d > 0) {
      fahr(d);
      uhr += d;
    }
  } else {
    for (double d; us > 0; us -= d) {
      d = us > 1000 ? 1000 : us;
      fahr(d);
      uhr += d;
    }
  }
  if (ende_ms && uhr / 1000 > ende_ms) {
    fprintf(stderr, "%.1f %.1f %.1f %d %d\n", X, Y, W * 180 / M_PI, pins[6], pins[7]);
    exit(0);
  }
}

// ---------- Sensoren ----------
// Abstand bis zur nächsten Wand in Richtung w
static double strahl(double x, double y, double w) {
  double dx = cos(w), dy = sin(w), best = 400;
  for (auto &m : waende) {
    double t1 = (m.x - x) / dx, t2 = (m.x + m.b - x) / dx, s1 = (m.y - y) / dy, s2 = (m.y + m.h - y) / dy;
    if (t1 > t2) std::swap(t1, t2);
    if (s1 > s2) std::swap(s1, s2);
    double von = fmax(t1, s1), bis = fmin(t2, s2);
    if (von <= bis && bis > 0) best = fmin(best, fmax(0, von));
  }
  return best;
}

void pinMode(int, int) {}
void digitalWrite(int pin, int wert) { pins[pin] = wert; }
void tone(int, unsigned) {}
void noTone(int) {}

int digitalRead(int pin) {
  if (pin != 8) return 0; // D8: Hindernissensor schräg vorne
  return strahl(X + cos(W) * 4 - sin(W) * 5, Y + sin(W) * 4 + cos(W) * 5, W + .7) < 11 ? LOW : HIGH;
}

int analogRead(int pin) {
  if (pin != A0) return pin == A1 ? 300 : 512;
  for (auto &p : schwarz) // A0: Liniensensor unter dem Bauch
    if (hypot(p.x - X - cos(W) * 4, p.y - Y - sin(W) * 4) < 1.8) return 870;
  return 120;
}

unsigned long pulseIn(int pin, int, unsigned long hoechstens) {
  double cm = 400; // D5: Ultraschall, ein Kegel aus fünf Strahlen
  for (double a : {-.2, -.1, 0., .1, .2}) cm = fmin(cm, strahl(X + cos(W) * 5, Y + sin(W) * 5, W + a));
  double us = cm * 58.3;
  if (pin != 5 || us > hoechstens) {
    vergeht(hoechstens);
    return 0;
  }
  vergeht(us);
  return us;
}

// Wie beim echten Nano: Ein Zeichen braucht 87 Mikrosekunden, und nur 63 passen in den Puffer.
// Was ankommt, während er zu lange mit etwas anderem beschäftigt ist, geht verloren.
void SerielleSchnittstelle::hol() {
  static std::deque<char> leitung;
  static double bis = 0; // bis hierhin ist die Leitung abgearbeitet
  char b[2048];
  pollfd p{0, POLLIN, 0};
  if (poll(&p, 1, 0) > 0) {
    int n = ::read(0, b, sizeof b);
    if (n == 0 && echtzeit) exit(0);
    for (int i = 0; i < n; i++) leitung.push_back(b[i]);
  }
  for (; !leitung.empty() && uhr - bis >= 87; bis += 87) {
    if (ein.size() < 63) ein.push_back(leitung.front());
    else fprintf(stderr, "Zeichen verloren\n");
    leitung.pop_front();
  }
  if (leitung.empty()) bis = uhr;
}

#include "../../arduino/ardubot/ardubot.ino"

int main(int, char **v) {
  memset(zellen, 255, sizeof zellen);
  datei = v[1];
  if (FILE *f = fopen(v[1], "rb")) {
    if (!fread(zellen, 1, sizeof zellen, f)) return 1;
    fclose(f);
  }
  echtzeit = std::string(v[2]) == "echt";
  ende_ms = atof(v[3]);
  X = atof(v[4]);
  Y = atof(v[5]);
  W = atof(v[6]) * M_PI / 180;
  start = jetzt();
  if (FILE *f = fopen(v[7], "r")) {
    char art;
    double p, q, b, h;
    while (fscanf(f, " %c %lf %lf", &art, &p, &q) == 3) {
      if (art == 'S') schwarz.push_back({p, q});
      else if (fscanf(f, "%lf %lf", &b, &h) == 2) waende.push_back({p, q, b, h});
    }
    fclose(f);
  }
  setup();
  for (;;) {
    loop();
    vergeht(echtzeit ? 60 : 150);
  }
}
