// Nachbau der Arduino-Umgebung für den Test auf dem Computer. Die Funktionen stehen in nano.cpp.
#pragma once
#include <cstdint>
#include <cstdio>
#include <cstdlib>
#include <deque>

typedef uint8_t byte;
#define F(x) x
#define HIGH 1
#define LOW 0
#define INPUT 0
#define OUTPUT 1
#define INPUT_PULLUP 2
#define constrain(x, a, b) ((x) < (a) ? (a) : (x) > (b) ? (b) : (x))
enum { A0 = 14, A1, A2, A3, A4, A5, A6, A7 };

// Zeit in Mikrosekunden. vergeht() bewegt dabei auch den Roboter weiter.
extern double uhr;
void vergeht(double us);
inline unsigned long micros() { vergeht(4); return (unsigned long)uhr; }
inline unsigned long millis() { vergeht(4); return (unsigned long)(uhr / 1000); }
inline void delay(unsigned long ms) { vergeht(ms * 1000.0); }
inline void delayMicroseconds(unsigned us) { vergeht(us); }

void pinMode(int pin, int art);
void digitalWrite(int pin, int wert);
int digitalRead(int pin);
int analogRead(int pin);
unsigned long pulseIn(int pin, int wert, unsigned long hoechstens);
void tone(int pin, unsigned hoehe);
void noTone(int pin);
inline long random(long a, long b) { return b <= a ? a : a + rand() % (b - a); }
inline void randomSeed(long) { srand(1); }

// Die serielle Schnittstelle ist hier die Ein- und Ausgabe des Programms
struct SerielleSchnittstelle {
  std::deque<char> ein;
  void hol();
  void begin(long) {}
  int available() { hol(); return ein.size(); }
  int peek() { hol(); return ein.empty() ? -1 : (unsigned char)ein.front(); }
  int read() {
    int c = peek();
    if (c >= 0) ein.pop_front();
    return c;
  }
  void print(const char *s) { fputs(s, stdout); fflush(stdout); }
  void print(char c) { putchar(c); fflush(stdout); }
  void print(long n) { printf("%ld", n); fflush(stdout); }
  void print(int n) { print((long)n); }
  void print(double x) { printf("%.2f", x); fflush(stdout); }
  void println() { print('\n'); }
  template <class T> void println(T x) { print(x); println(); }
};
extern SerielleSchnittstelle Serial;
