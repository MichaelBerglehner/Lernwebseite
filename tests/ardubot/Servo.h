// Nachbau der Bibliothek Servo: merkt sich nur, welchen Puls ein Motor bekommt
#pragma once
#include "Arduino.h"

extern int puls[20]; // Mikrosekunden je Pin, 0 = abgeschaltet

struct Servo {
  int pin = -1, us = 1500;
  bool an = false;
  bool attached() { return an; }
  void attach(int p) { pin = p; an = true; puls[p] = us; }
  void detach() { an = false; puls[pin] = 0; }
  void writeMicroseconds(int u) {
    us = u;
    if (an) puls[pin] = u;
  }
};
