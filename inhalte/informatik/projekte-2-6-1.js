/* Modul 2.6.1: Projekte für die Stunden 13 und 14. Die Texte und Programme sind selbst geschrieben.

   n       Name
   t       worum es geht
   bild    Bild auf der Karte
   schwer  1 bis 3 Sterne
   uebt    was man dabei übt
   muster  so könnte das fertige Programm aussehen (Ausgabe)
   eva     Beispiele für Eingabe, Verarbeitung und Ausgabe, erscheinen als Tipps
   start   kleines Startprogramm für alle, die Hilfe brauchen. Es läuft schon, ist aber noch nicht fertig
   mehr    Ideen für Schnelle */
const PROJEKTE_261 = {
  tresor: {
    n: "Ottos Tresor", bild: "bilder/figuren/otto.svg", schwer: 1,
    t: "Otto bewacht einen Tresor. Nur wer den Code kennt, kommt hinein. Nach drei falschen Versuchen gibt es Alarm.",
    uebt: "while, if, einen Zähler",
    muster: `Code? 1234
Falsch! Noch 2 Versuche.
Code? 4711
Der Tresor ist offen.
Darin liegt: ein altes Käsebrot.`,
    eva: ["Der Code, den jemand eintippt.", "Vergleichen mit dem richtigen Code. Die Versuche zählen. Entscheiden: offen oder Alarm?", "„Falsch!“ mit den restlichen Versuchen. Am Ende der Inhalt des Tresors oder „Alarm!“"],
    start: `# Ottos Tresor
CODE = "4711"

versuch = input("Code? ")

# Solange der Code falsch ist und noch Versuche übrig sind:
# melden und noch einmal fragen

# Zum Schluss: Ist der Tresor offen, oder gibt es Alarm?
print("Dein Versuch war", versuch)
`,
    mehr: ["Der Inhalt des Tresors ist jedes Mal zufällig.", "Otto gibt einen Hinweis: Wie viele Ziffern stimmen schon?", "Wer drin ist, darf einen neuen Code festlegen."],
  },
  futter: {
    n: "Futterrechner", bild: "bilder/figuren/kai-hunger.svg", schwer: 1,
    t: "Jedes Tier braucht anderes Futter. Dein Programm rechnet aus, wie viel es heute bekommt und was das kostet.",
    uebt: "Zahlen eingeben, elif, eine eigene Funktion",
    muster: `Welches Tier? Kai
Wie schwer (kg)? 30
Futter: 600 g Fisch
Kosten: 8.4 Euro`,
    eva: ["Name oder Art des Tiers und sein Gewicht.", "Je nach Tier ein anderes Futter wählen. Menge und Preis berechnen.", "Futter, Menge in Gramm und Preis in Euro."],
    start: `# Futterrechner
def menge(gewicht):
    return gewicht * 20

tier = input("Welches Tier? ")
gewicht = float(input("Wie schwer (kg)? "))

# Je nach Tier gibt es anderes Futter: if, elif, else

print("Futter:", menge(gewicht), "g")
`,
    mehr: ["Fang Tippfehler bei den Zahlen mit try und except ab.", "Rechne aus, wie lange ein Sack mit 25 kg reicht.", "Frag nach allen Tieren und gib am Ende eine Einkaufsliste aus."],
  },
  orakel: {
    n: "Frag Pythia", bild: "bilder/figuren/pythia-redet.svg", schwer: 2,
    t: "Pythia als Wahrsagerin: Man stellt eine Frage, und sie antwortet geheimnisvoll. Oder frech. Schluss ist erst, wenn man sich verabschiedet.",
    uebt: "Listen, Zufall, while",
    muster: `Frage: Schreiben wir morgen Ex?
Pythia: Meine Zunge sagt: nein.
Frage: Sicher?
Pythia: Frag lieber Otto.
Frage: Tschüss
Pythia: Bis bald. Ich wusste, dass du gehst.`,
    eva: ["Fragen, eine nach der anderen. „Tschüss“ beendet das Programm.", "Eine zufällige Antwort aus einer Liste ziehen. Prüfen, ob jemand gehen will.", "Pythias Antwort."],
    start: `# Frag Pythia
from random import choice

antworten = ["Ja, zisch!", "Meine Zunge sagt: nein.", "Frag lieber Otto."]

frage = input("Frage: ")
print("Pythia:", choice(antworten))

# Das soll weitergehen, bis jemand "Tschüss" sagt
`,
    mehr: ["Pythia merkt, wenn du kein Fragezeichen setzt.", "Auf bestimmte Wörter antwortet sie immer gleich.", "Sie zählt mit und wird nach zehn Fragen müde."],
  },
  rennen: {
    n: "Käferrennen", bild: "bilder/python/kaefer-doppelpunktfloh.svg", schwer: 2,
    t: "Zwei oder mehr Käfer krabbeln um die Wette. In jeder Runde entscheidet der Zufall, wie weit. Wer ist zuerst im Ziel?",
    uebt: "while, Zufall, Texte vervielfachen",
    muster: `........R
...........B

...........R
.............B

Blau gewinnt!`,
    eva: ["Vielleicht ein Tipp, wer gewinnt.", "Pro Runde für jeden Käfer würfeln und weiterrücken. Prüfen, ob einer im Ziel ist.", "Die Rennbahn nach jeder Runde. Am Ende der Sieger."],
    start: `# Käferrennen
from random import randint

ZIEL = 20
rot = 0
blau = 0

# Eine Runde: Jeder Käfer krabbelt 1 bis 3 Felder weiter
rot += randint(1, 3)
blau += randint(1, 3)
print("." * rot + "R")
print("." * blau + "B")

# Das wiederholt sich, solange keiner im Ziel ist. Und wer gewinnt?
`,
    mehr: ["Vor dem Start darf man wetten.", "Manchmal schläft ein Käfer eine Runde lang.", "Drei Rennen hintereinander, am Ende gibt es eine Siegerliste."],
  },
  kunst: {
    n: "Hildes Kunstautomat", bild: "bilder/figuren/hilde.svg", schwer: 2,
    t: "Hilde zeichnet auf Bestellung. Man wünscht sich Farben, Formen und Größen, und sie macht ein Kunstwerk daraus.",
    uebt: "Funktionen mit Parametern, verschachtelte Schleifen",
    muster: `Farbe (auf Englisch)? purple
Wie viele Ecken? 6
Wie viele Blätter? 12
Hilde legt los …`,
    eva: ["Farbe, Zahl der Ecken, Zahl der Wiederholungen.", "Winkel ausrechnen: 360 geteilt durch die Zahl der Ecken oder Blätter.", "Hildes Bild und ein Satz dazu."],
    start: `# Hildes Kunstautomat
from turtle import *

def vieleck(ecken, laenge):
    for i in range(ecken):
        forward(laenge)
        left(360 / ecken)

farbe = input("Farbe (auf Englisch)? ")
ecken = int(input("Wie viele Ecken? "))

speed(0)
pencolor(farbe)
vieleck(ecken, 60)

# Jetzt drehen und wiederholen, bis eine Blume daraus wird
`,
    mehr: ["Jedes Blatt bekommt eine andere Farbe aus einer Liste.", "Zeichne eine ganze Wiese an zufälligen Stellen mit goto.", "Signiere das Bild mit write."],
  },
  abenteuer: {
    n: "Nachts in der Station", bild: "bilder/python/szene-stromausfall.svg", schwer: 3,
    t: "Du bist nachts eingeschlossen. Links rauscht Wasser, rechts klappert etwas. Schreib ein Textabenteuer mit mehreren Räumen und verschiedenen Enden.",
    uebt: "if und elif, Funktionen, eine Liste als Rucksack",
    muster: `Du stehst am Empfang. Es ist dunkel.
links oder rechts? links
Vor dir liegt Kais Teich.
Etwas schmatzt.
füttern oder rennen? füttern
Kai lächelt. Glaubst du jedenfalls.`,
    eva: ["Entscheidungen: links oder rechts, bleiben oder rennen.", "Je nach Antwort geht es in einen anderen Raum. Jeder Raum ist eine Funktion.", "Was man sieht und hört. Am Ende eins von mehreren Enden."],
    start: `# Nachts in der Station
def teich():
    print("Vor dir liegt Kais Teich. Etwas schmatzt.")
    # Was kann man hier tun?

def gang():
    print("Im Gang klappert es. Ein Roboter?")
    # Und hier?

print("Du stehst am Empfang. Es ist dunkel.")
wahl = input("links oder rechts? ")
if wahl == "links":
    teich()
else:
    gang()
`,
    mehr: ["Ein Rucksack als Liste: Ohne Taschenlampe geht es im Gang nicht weiter.", "Der Zufall entscheidet, ob Otto dich erwischt.", "Zeichne eine Karte aller Räume als Ablaufplan."],
  },
  eigen: {
    n: "Deine eigene Idee", bild: "bilder/figuren/pythia-freut.svg", schwer: 3,
    t: "Vokabeltrainer, Quiz über deinen Verein, Notenrechner, Witze-Automat? Sprich deine Idee kurz mit deiner Lehrkraft ab. Klein anfangen, dann ausbauen!",
    uebt: "was du dir vornimmst",
    muster: "",
    eva: ["Was tippt man ein? Beantworte das zuerst.", "Welche Rechnung oder Entscheidung steckt dahinter?", "Was steht am Ende auf dem Bildschirm?"],
    start: `# Mein Programm:
# Geschrieben von:

name = input("Wie heißt du? ")
print("Hallo", name)
`,
    mehr: ["Baue etwas mit Zufall ein.", "Speichere mehrere Dinge in einer Liste.", "Fang falsche Eingaben mit try und except ab."],
  },
};

// Was gerade gewählt ist. Gemerkt wird es in PYSTAND.prog, siehe js/python/aufgabe.js
const PROJEKT_261 = {
  hier: () => PROJEKTE_261[PYSTAND.prog.projektwahl],
  // Eigener Titel aus der Projektmappe, sonst der Name des Projekts
  titel() {
    try {
      const t = JSON.parse(PYSTAND.prog.mappe || "{}").titel?.trim();
      if (t) return t;
    } catch (e) {
      // dann eben der Name des Projekts
    }
    return PROJEKT_261.hier()?.n || "Mein Projekt";
  },
};
