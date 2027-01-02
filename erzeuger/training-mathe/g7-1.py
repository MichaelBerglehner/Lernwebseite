# Grundwissentest Mathematik 7, Kachel 1: Brüche und Dezimalzahlen
from fractions import Fraction as F

from grund import *

kachel(
    "gwt-7/1-brueche",
    titel="Brüche und Dezimalzahlen",
    bild="bilder/mathe/rat.svg",
    info="Plus, minus, mal und geteilt",
    material=OHNE,
    start="Mit Brüchen und Kommazahlen beginnt jeder Test. Kürz dein Ergebnis am Schluss, und mach bei Kommazahlen einen Überschlag.",
    videos=[
        ["Brüche mit gleichem Nenner", "XMZ4paTYGO0", "2:22"],
        ["Brüche mit verschiedenen Nennern", "3mRhvmTkLI0", "1:50"],
        ["Brüche malnehmen", "gCUgPabokfA", "2:49"],
        ["Durch einen Bruch teilen", "k0xA_0dIX5o", "2:34"],
        ["Dezimalzahlen: plus und minus", "NYIGlDJrTVQ", "3:01"],
        ["Dezimalzahlen: mal", "J8WERdjIMBY", "2:59"],
        ["Dezimalzahlen: geteilt", "pfg96twCsGo", "3:28"],
    ],
    wissen=dict(
        text=[
            "<b>Plus und minus:</b> Mach die Brüche gleichnamig. Dann rechnest du nur mit den Zählern: {1/2} + {1/3} = {3/6} + {2/6} = {5/6}",
            "<b>Mal:</b> Zähler mal Zähler, Nenner mal Nenner. Kürz am besten vorher.",
            "<b>Geteilt:</b> Nimm mal mit dem Kehrbruch: {2/3} : {5/7} = {2/3} · {7/5}",
            "<b>Komma bei plus und minus:</b> Schreib Komma unter Komma.",
            "<b>Komma bei mal:</b> Rechne zuerst ohne Komma. Das Ergebnis hat so viele Stellen nach dem Komma wie beide Zahlen zusammen.",
            "<b>Komma bei geteilt:</b> Verschieb das Komma bei beiden Zahlen gleich weit, bis die zweite keines mehr hat: 2,4 : 0,06 = 240 : 6",
        ],
    ),
    reihen=[
        A("Brüche: plus und minus", 6, "Schreib dein Ergebnis so: 3/4. Kürz es, so weit es geht.", [
            ["Berechne: ${2/9} + {5/9}$", "§7/9", "Der Nenner bleibt: {2/9} + {5/9} = {7/9}", ["Die Nenner sind gleich. Zähle nur die Zähler zusammen."], F(2, 9) + F(5, 9)],
            ["Berechne: ${1/2} + {1/8}$", "§5/8", "{1/2} = {4/8}, also {4/8} + {1/8} = {5/8}", ["Mach aus {1/2} Achtel."], F(1, 2) + F(1, 8)],
            ["Berechne: ${5/6} − {1/3}$", "§1/2", "{1/3} = {2/6}, also {5/6} − {2/6} = {3/6} = {1/2}", ["{1/3} = {2/6}", "Am Ende kannst du noch kürzen."], F(5, 6) - F(1, 3)],
            ["Berechne: ${2/5} + {1/4}$", "§13/20", "{2/5} = {8/20} und {1/4} = {5/20}, zusammen {13/20}", ["Welche Zahl ist durch 5 und durch 4 teilbar?"], F(2, 5) + F(1, 4)],
            ["Berechne: ${7/10} − {1/2}$", "§1/5", "{1/2} = {5/10}, also {7/10} − {5/10} = {2/10} = {1/5}", ["Mach aus {1/2} Zehntel. Am Ende kannst du kürzen."], F(7, 10) - F(1, 2)],
        ]),
        A("Dezimalzahlen: plus und minus", 6, "Schreib Komma unter Komma. Fehlt hinten eine Stelle, ergänzt du eine 0.", [
            ["Berechne: $2,35 + 1,4$", "§3,75", "2,35 + 1,40 = 3,75", ["1,4 ist dasselbe wie 1,40."], 2.35 + 1.4],
            ["Berechne: $6 − 1,7$", "§4,3", "6,0 − 1,7 = 4,3", ["6 ist dasselbe wie 6,0."], 6 - 1.7],
            ["Berechne: $0,85 + 0,25$", "§1,1", "85 Hundertstel + 25 Hundertstel sind 110 Hundertstel: 1,10 = 1,1", ["Denk an Geld: 85 Cent und 25 Cent"], 0.85 + 0.25],
            ["Berechne: $9,2 − 3,85$", "§5,35", "9,20 − 3,85 = 5,35", ["Schreib 9,20. Jetzt haben beide Zahlen zwei Stellen nach dem Komma."], 9.2 - 3.85],
            ["Tim rechnet so. Was hat er falsch gemacht? $3,5 + 1,25 = 4,30$", ["*Er hat 5 und 25 addiert, als wären beide gleich viel wert.", "Er hat die Ganzen falsch addiert.", "Er hat das Komma vergessen."], "Die 5 steht für 5 Zehntel, also 50 Hundertstel. Richtig ist 3,50 + 1,25 = 4,75.", ["Schreib die Zahlen genau untereinander, Komma unter Komma."], abs(3.5 + 1.25 - 4.75) < 1e-9],
        ]),
        A("Dezimalzahlen: mal", 6, "Rechne zuerst ohne Komma. Danach zählst du die Stellen.", [
            ["Berechne: $0,3 · 0,4$", "§0,12", "3 · 4 = 12. Zusammen zwei Stellen nach dem Komma: 0,12", ["Jede Zahl hat eine Stelle nach dem Komma, zusammen sind es zwei."], 0.3 * 0.4],
            ["Berechne: $1,5 · 0,6$", "§0,9", "15 · 6 = 90. Zwei Stellen nach dem Komma: 0,90 = 0,9", ["15 · 6 = 90. Wo kommt das Komma hin?"], 1.5 * 0.6],
            ["Berechne: $7,3 · 0,1$", "§0,73", "Mal 0,1 ist geteilt durch 10: 0,73", ["Mal 0,1 macht die Zahl zehnmal kleiner."], 7.3 * 0.1],
            ["Berechne: $1,1^2$", "§1,21", "1,1 · 1,1: 11 · 11 = 121, mit zwei Stellen nach dem Komma 1,21", ["1,1^2 = 1,1 · 1,1"], 1.1**2],
            ["Berechne: $0,25 · 8$", "§2", "25 · 8 = 200. Zwei Stellen nach dem Komma: 2,00 = 2", ["0,25 ist ein Viertel. Was ist ein Viertel von 8?"], 0.25 * 8],
        ]),
        A("Brüche: mal und geteilt", 8, "Kürz vor dem Malnehmen. Schreib dein Ergebnis so: 3/4", [
            ["Berechne: ${2/3} · {4/5}$", "§8/15", "{2 · 4/3 · 5} = {8/15}", ["Zähler mal Zähler, Nenner mal Nenner"], F(2, 3) * F(4, 5)],
            ["Berechne: ${3/4} · {2/9}$", "§1/6", "3 und 9 kürzt du durch 3, 2 und 4 durch 2: {1/2} · {1/3} = {1/6}", ["3 und 9 lassen sich kürzen, 2 und 4 auch."], F(3, 4) * F(2, 9)],
            ["Berechne: ${3/5} : {2/3}$", "§9/10", "{3/5} · {3/2} = {9/10}", ["Dreh den zweiten Bruch um und nimm mal."], F(3, 5) / F(2, 3)],
            ["Berechne: $1{1/2} · {2/3}$", "§1", "1{1/2} = {3/2}, und {3/2} · {2/3} = 1", ["Mach aus 1{1/2} zuerst einen Bruch mit dem Nenner 2."], F(3, 2) * F(2, 3)],
            ["Berechne: ${5/6} : 5$", "§1/6", "{5/6} · {1/5} = {1/6}", ["Wie groß ist jeder Teil, wenn du 5 Sechstel in 5 Teile teilst?"], F(5, 6) / 5],
            ["Wie oft passt {1/3} in die 4?", "§12", "4 : {1/3} = 4 · 3 = 12", ["In 1 Ganzes passt {1/3} dreimal."], 4 / F(1, 3)],
        ]),
        A("Durch Kommazahlen teilen", 7, "Nimm beide Zahlen mal 10 oder mal 100. Das Ergebnis ändert sich dabei nicht.", [
            ["Berechne: $6 : 0,5$", "§12", "60 : 5 = 12", ["Ein halber passt zweimal in 1. Wie oft passt er in 6?"], 6 / 0.5],
            ["Berechne: $2,4 : 0,8$", "§3", "24 : 8 = 3", ["Nimm beide Zahlen mal 10."], 2.4 / 0.8],
            ["Berechne: $3 : 0,06$", "§50", "300 : 6 = 50", ["Damit die 6 ohne Komma dasteht, nimmst du beide Zahlen mal 100."], 3 / 0.06],
            ["Berechne: $1,8 : 0,15$", "§12", "180 : 15 = 12", ["Nimm beide Zahlen mal 100: 180 : 15"], 1.8 / 0.15],
            ["Welche Aufgabe hat dasselbe Ergebnis wie 4,2 : 0,07?", ["*420 : 7", "42 : 7", "4,2 : 7", "4200 : 7"], "Beide Zahlen mal 100: 420 : 7 = 60", ["Um wie viele Stellen musst du das Komma bei 0,07 verschieben?"], abs(4.2 / 0.07 - 60) < 1e-9],
            ["Wie oft kannst du mit 1,5 Liter Wasser ein Glas mit 0,25 Litern füllen?", "§6", "1,5 : 0,25 = 150 : 25 = 6", ["4 Gläser sind 1 Liter."], 1.5 / 0.25],
        ]),
        A("Was fehlt?", 7, "Rechne rückwärts oder probiere.", [
            ["Welcher Bruch gehört in das Kästchen? $☐ + {1/4} = {5/8}$", "§3/8", "{5/8} − {2/8} = {3/8}", ["Rechne {5/8} − {1/4}."], F(5, 8) - F(1, 4)],
            ["Welche Zahl gehört in das Kästchen? ${2/3} · {☐/4} = {1/2}$", "§3", "{2 · 3/3 · 4} = {6/12} = {1/2}. Es ist die 3.", ["Der Nenner vom Ergebnis ist 3 · 4 = 12. Welcher Zähler macht daraus {1/2}?"], F(1, 2) * 12 / 2],
            ["Welche Zahl gehört in das Kästchen? ${3/4} + {☐/8} = {9/8}$", "§3", "{3/4} = {6/8}. Bis {9/8} fehlen {3/8}.", ["Mach aus {3/4} Achtel."], 9 - 6],
            ["Welche Zahl gehört in das Kästchen? $4 · {☐/10} = 2$", "§5", "4 · {5/10} = {20/10} = 2", ["2 sind {20/10}. Wie viele Zehntel sind das bei jedem der 4?"], 2 * 10 / 4],
            ["Welche Zahl gehört in das Kästchen? $0,4 · ☐ = 2$", "§5", "2 : 0,4 = 20 : 4 = 5", ["Rechne 2 : 0,4."], 2 / 0.4],
            ["Welche Zahl gehört in das Kästchen? $☐ : 0,3 = 5$", "§1,5", "5 · 0,3 = 1,5", ["Rechne 5 · 0,3."], 5 * 0.3],
        ]),
        A("Mit Minus", 8, "Rechne mit Brüchen und Kommazahlen wie mit ganzen Zahlen. Negative Brüche schreibst du so: −3/4", [
            ["Berechne: $−{1/5} + {4/5}$", "§3/5", "−1 + 4 = 3, also {3/5}", ["Der Nenner ist gleich. Rechne −1 + 4."], F(-1, 5) + F(4, 5)],
            ["Berechne: ${1/10} − {1/2}$", "§-2/5", "{1/10} − {5/10} = −{4/10} = −{2/5}", ["{1/2} = {5/10}, und 1 − 5 = −4."], F(1, 10) - F(1, 2)],
            ["Berechne: $−{2/3} · {1/5}$", "§-2/15", "{2 · 1/3 · 5} = {2/15}. Minus mal Plus ist Minus: −{2/15}", ["Welches Vorzeichen hat Minus mal Plus?"], F(-2, 3) * F(1, 5)],
            ["Berechne: $0,5 − 1,2$", "§-0,7", "1,2 − 0,5 = 0,7. Weil mehr abgezogen wird als da ist: −0,7", ["5 − 12 = −7. Und mit Komma?"], 0.5 - 1.2],
            ["Berechne: $(−0,2) · (−0,3)$", "§0,06", "2 · 3 = 6, zwei Stellen nach dem Komma: 0,06. Minus mal Minus ist Plus.", ["Zwei Zahlen mit je einer Stelle nach dem Komma ergeben zwei Stellen."], -0.2 * -0.3],
            ["Berechne: $−1,5 : 0,5$", "§-3", "15 : 5 = 3. Minus geteilt durch Plus ist Minus: −3", ["Wie oft passt 0,5 in 1,5?"], -1.5 / 0.5],
        ]),
        A("Wo ist das Komma?", 8, "Nutze immer, dass 312 · 45 = 14 040 ist. Ein Überschlag hilft dir.", [
            ["Setz das Komma im Ergebnis: $31,2 · 4,5 = ☐$", "§140,4", "Zusammen zwei Stellen nach dem Komma: 140,40 = 140,4", ["Überschlag: 30 · 4,5 = 135"], 31.2 * 4.5],
            ["Setz das Komma im Ergebnis: $3,12 · 4,5 = ☐$", "§14,04", "Zusammen drei Stellen nach dem Komma: 14,040 = 14,04", ["Überschlag: 3 · 4,5 = 13,5"], 3.12 * 4.5],
            ["Welche Zahl gehört in das Kästchen? $312 · ☐ = 140,4$", "§0,45", "140,4 ist 100-mal kleiner als 14 040. Also muss auch die 45 hundertmal kleiner werden: 0,45", ["Aus 14 040 wird 140,4. Wie viele Stellen ist das Komma gewandert?"], 140.4 / 312],
            ["Welche Aufgabe hat das Ergebnis 1,404?", ["*3,12 · 0,45", "31,2 · 0,45", "0,312 · 45", "3,12 · 4,5"], "14 040 mit vier Stellen nach dem Komma ist 1,4040. 3,12 und 0,45 haben zusammen vier Stellen.", ["Wie viele Stellen nach dem Komma brauchen beide Zahlen zusammen? Denk an die 0 am Ende von 14 040."], abs(3.12 * 0.45 - 1.404) < 1e-9],
            ["Bei 25 · 48 = 1200 fehlen die Kommas. Welche Aufgabe hat das Ergebnis 0,12?", ["*0,25 · 0,48", "2,5 · 4,8", "0,25 · 4,8", "2,5 · 0,48"], "0,25 · 0,48 = 0,1200 = 0,12. Zusammen sind es vier Stellen nach dem Komma.", ["Ein Viertel von etwa 0,5 ist ungefähr 0,12."], abs(0.25 * 0.48 - 0.12) < 1e-9],
        ]),
        A("Alles zusammen", 9, "Auch bei Brüchen und Kommazahlen gilt: Klammer, dann Punkt, dann Strich.", [
            ["Berechne: ${1/2} + {1/2} · {1/3}$", "§2/3", "{1/2} · {1/3} = {1/6}, dann {3/6} + {1/6} = {4/6} = {2/3}", ["Zuerst kommt das Malnehmen."], F(1, 2) + F(1, 2) * F(1, 3)],
            ["Berechne: $({3/4} − {1/2}) : {1/8}$", "§2", "In der Klammer: {1/4}. Dann {1/4} · 8 = 2", ["In der Klammer kommt {1/4} heraus.", "Wie oft passt ein Achtel in ein Viertel?"], (F(3, 4) - F(1, 2)) / F(1, 8)],
            ["Berechne: $3,6 − 0,6 · 4$", "§1,2", "0,6 · 4 = 2,4 und 3,6 − 2,4 = 1,2", ["Rechne zuerst 0,6 · 4."], 3.6 - 0.6 * 4],
            ["Berechne: $(2,1 + 0,9) : 0,1$", "§30", "3 : 0,1 = 30 : 1 = 30", ["Wie oft passt 0,1 in die 3?"], (2.1 + 0.9) / 0.1],
            ["Berechne und schreib das Ergebnis als Dezimalzahl: $0,75 + {1/2}$", "§1,25", "{1/2} = 0,5, also 0,75 + 0,5 = 1,25", ["Mach aus {1/2} eine Dezimalzahl."], 0.75 + 0.5],
            ["Berechne: $1 − {2/3} · {3/4}$", "§1/2", "{2/3} · {3/4} = {6/12} = {1/2}, dann 1 − {1/2} = {1/2}", ["Das Malnehmen kommt zuerst."], 1 - F(2, 3) * F(3, 4)],
        ]),
        A("Brüche im Alltag", 9, "Schreib zuerst auf, was du rechnen musst: plus, minus, mal oder geteilt?", [
            ["In einer Kanne sind {3/4} Liter Tee. In jede Tasse passt {1/8} Liter. Wie viele Tassen kannst du füllen?", "§6", "{3/4} : {1/8} = {3/4} · 8 = 6", ["Mach aus {3/4} Achtel. Wie viele sind es?"], F(3, 4) / F(1, 8)],
            ["Ein Brett ist 2,4 m lang. Davon werden 5 Stücke mit je 0,35 m abgesägt. Wie viel bleibt übrig?", "§0,65|m", "5 · 0,35 = 1,75 und 2,4 − 1,75 = 0,65", ["Wie lang sind die 5 Stücke zusammen?"], 2.4 - 5 * 0.35],
            ["Emma liest am Samstag {1/4} von ihrem Buch, am Sonntag {2/5}. Welcher Bruchteil fehlt ihr noch?", "§7/20", "{1/4} + {2/5} = {5/20} + {8/20} = {13/20}. Es fehlen {7/20}.", ["Wie viel hat sie schon gelesen? Der Hauptnenner ist 20."], 1 - F(1, 4) - F(2, 5)],
            ["Für 4 Personen brauchst du {2/3} Liter Milch. Du kochst für 6 Personen. Wie viele Liter brauchst du?", "§1|l", "6 Personen sind 1{1/2}-mal so viele: {2/3} · {3/2} = 1", ["Wie viel braucht man für 2 Personen?"], F(2, 3) * F(6, 4)],
            ["Ein Liter Heizöl wiegt 0,85 kg. Wie schwer sind 20 Liter?", "§17|kg", "0,85 · 20 = 8,5 · 2 = 17", ["Rechne 0,85 · 10 und verdopple das Ergebnis."], 0.85 * 20],
        ]),
    ],
)
