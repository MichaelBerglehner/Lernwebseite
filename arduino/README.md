# Ardubot

[`ardubot/ardubot.ino`](ardubot/ardubot.ino) ist das Grundprogramm für den Arduino Nano im Ardubot. Es kommt **einmal** auf jeden Roboter. Danach schicken die Schülerinnen und Schüler ihre Programme aus der Blockwerkstatt per USB-Kabel. Sie bleiben gespeichert, auch wenn der Roboter aus ist.

**Aufspielen, testen, einstellen:** Die Anleitung steht auf der Seite [Ardubots vorbereiten](https://michaelberglehner.github.io/Lernwebseite/ardubot.html). Dort gibt es auch Knöpfe zum Testen der Motoren und Sensoren.

## Etwas ändern

| Was? | Wo in `ardubot.ino`? |
| --- | --- |
| Andere Anschlüsse | ganz oben bei `MOTOR_L = 2, MOTOR_R = 3, …` |
| Tempo, Drehen, Schwarz und Weiß | nicht hier, sondern auf der Seite „Ardubots vorbereiten“. Jeder Ardubot merkt sich seine eigenen Werte. |

Nach einer Änderung muss das Programm mit der Arduino IDE neu auf jeden Roboter. Ändert sich ein Befehl, gehört auch [`js/bloecke/ardubot.js`](../js/bloecke/ardubot.js) dazu, denn dort werden die Programme übersetzt. `python3 tests/ardubot.py` prüft beides zusammen an einem nachgebauten Roboter.
