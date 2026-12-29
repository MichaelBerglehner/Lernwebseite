// Nachbau des Speichers, der auch ohne Strom behält, was darin steht. Er liegt in einer Datei.
#pragma once
#include "Arduino.h"
#include <cstring>

extern byte zellen[1024];
void zellenSpeichern();

struct Festspeicher {
  byte read(int a) { return zellen[a]; }
  void update(int a, byte b) {
    if (zellen[a] == b) return;
    zellen[a] = b;
    vergeht(3400); // so lange braucht der echte Nano für ein Byte
    zellenSpeichern();
  }
  template <class T> void get(int a, T &t) { memcpy(&t, zellen + a, sizeof(T)); }
  template <class T> void put(int a, const T &t) {
    for (size_t i = 0; i < sizeof(T); i++) update(a + i, ((const byte *)&t)[i]);
  }
};
extern Festspeicher EEPROM;
