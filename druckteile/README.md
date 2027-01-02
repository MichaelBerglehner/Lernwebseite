# Teile für den 3D-Drucker

## Modul 2.4.1

Im Ordner `murmelbahn` liegen die Teile aus Modul 2.4.1, in Originalgröße (Millimeter). Bilder und Ideen für den Unterricht stehen auf der Seite [Murmelbahn vorbereiten](https://www.herrberglehner.de/murmelbahn.html).

| Datei | Inhalt |
| --- | --- |
| `zeichenbrett.3mf` | die neun Teile, die am Zeichenbrett gezeichnet werden, fertig verteilt auf 200 × 215 mm |
| `veraenderungen.3mf` | Stufe, Nut, Durchbruch und Abschrägung aus Kapitel 4 |
| `geheimkarten.3mf` | die sechs Karten aus dem Zeichendiktat in Kapitel 5, 10 mm dick |
| `08-weiche.stl` und die anderen | jedes Teil einzeln, die Zahl vorne ist das Kapitel |
| `11-tribuene-farbe-….stl` | die Tribüne in vier Stücken (Kern, vorne, links, oben) für den Druck in mehreren Farben. Alle vier zusammen laden, dann passen sie genau aneinander. |

Alle Teile liegen auf ihrer Vorderseite und brauchen keine Stützen. Erzeugt werden sie mit `erzeuger/druckteile-2-4-1.py` aus denselben Maßen wie die Zeichenblätter.

## Modul 2.4.2

Im Ordner `murmelrennen` liegen die Teile aus Modul 2.4.2. Wie die Klasse daraus eine Murmelbahn baut, steht auf der Seite [Murmelrennen vorbereiten](https://www.herrberglehner.de/murmelrennen.html).

| Datei | Inhalt |
| --- | --- |
| `strecke.3mf` | die dreizehn Teile der Rennstrecke aus den Stunden 1 bis 10, fertig verteilt auf 220 × 236 mm |
| `klassenbahn.3mf` | acht Bahnteile zum Ausprobieren: vier Bahnen, je zwei Teile lang |
| `05-starttor.stl` und die anderen | jedes Teil einzeln, die Zahl vorne ist die Stunde |
| `13-rohling.stl` | Bahnteil ohne Hindernisse, 60 × 60 mm |
| `13-beispiel-….stl` | vier fertige Bahnteile: Schanzen, Trichter, Rampe und Pfosten |

Auch diese Teile brauchen keine Stützen. Erzeugt werden sie mit `erzeuger/druckteile-2-4-2.py` aus den Bauplänen in `inhalte/informatik/modul-2-4-2.js`.

## Modul 2.4.6

Im Ordner `edi` liegen die Teile aus Modul 2.4.6. Wofür sie da sind, steht auf der Seite [Produktentwicklung vorbereiten](https://www.herrberglehner.de/produktentwicklung.html).

| Datei | Inhalt |
| --- | --- |
| `passungslehre.3mf` | Klotz mit sechs Löchern und zwei Bolzen für Stunde 6. Die Ziffer neben dem Loch ist die Luft in Zehntelmillimetern. |
| `musterkoffer.3mf` | Edis Klemmast in zwei Versionen und die sechs Grundformen, fertig verteilt auf 250 × 224 mm |
| `klemmast-v1.stl`, `klemmast-v2.stl` | Edis Sitzplatz: Version 1 bricht, Version 2 hält |
| `form-1-klammer.stl` und die anderen | jede Grundform einzeln: Klammer, Haken, Ständer, Becher, Drehteil, Schild |

Alle Teile liegen schon richtig und brauchen keine Stützen. Erzeugt werden sie mit `erzeuger/druckteile-2-4-6.py` aus den Bauplänen in `inhalte/informatik/kundschaft-2-4-6.js`.

## Mathematik 5: Natürliche Zahlen

Im Ordner `zaehlwerk` liegt Dekas Zählwerk: sechs Räder mit den Ziffern 0 bis 9 auf einer Achse. Wie man es druckt, zusammenbaut, prüft und im Unterricht einsetzt, steht auf der Seite [Zählwerk drucken](https://www.herrberglehner.de/zaehlwerk.html). **Bisher hat es niemand gedruckt**, es ist nur am Computer entworfen und durchgerechnet.

| Datei | Inhalt |
| --- | --- |
| `achse.3mf`, `achse.stl` | die Achse, massiv: 4 Wände, 100 % Füllung |
| `drei-raeder.3mf` | drei Räder, zweimal drucken, einmal für E, Z, H und einmal für T, ZT, HT: 3 Wände, 30 % Füllung |
| `rad.stl` | ein Rad einzeln, alle sechs sind gleich |
| `staender-und-einsatz.3mf` | Ständer (4 Wände) und Einsatz mit den Federn (3 Wände), beide mit 30 % Füllung, zusammen 216 × 68 mm auf der Platte |
| `staender.stl`, `einsatz.stl` | dieselben zwei Teile einzeln |
| `einsatz-weich.stl`, `einsatz-fest.stl` | derselbe Einsatz mit dünneren (1 mm) oder dickeren Federn (1,4 mm), falls die Räder zu fest oder zu leicht klicken |

Auch diese Teile brauchen keine Stützen. Sie kommen nicht aus einem Programm in `erzeuger/`, sondern aus dem 3D-Modell [Dekas Zählwerk](https://claude.ai/artifact/N4dPu8g5sAht9qtgxY4h4p), das in Claude gebaut wurde. Es lässt sich nur mit dem Konto von Herrn Berglehner öffnen. Wer dort etwas ändert, tauscht danach alle Dateien in diesem Ordner aus.
