/* Python-Werkstatt, Teil 12: der Spickzettel. Er wächst mit: In Stunde 5 steht nur, was bis dahin dran war.
   Dieselben Einträge stehen im PDF (erzeuger/spickzettel-2-6-1.py liest diese Datei).

   Eintrag: [ab welcher Stunde, Überschrift, Beispiel, Erklärung, Text zum Einfügen]
   Beim Klick kommt der Text zum Einfügen in den Editor, ___ sind Lücken. Fehlt er, kommt das Beispiel. */
const PYSPICK = (() => {
  const E = [
    [
      1,
      "Happs steuern",
      "from happs import *\nvor()\nlinks()\nrechts()\nfuettern()",
      "Die erste Zeile holt die Befehle. Danach steht in jeder Zeile einer.",
    ],
    [2, "Etwas ausgeben", 'print("Hallo!")', "Text steht immer zwischen Anführungszeichen.", 'print("___")'],
    [2, "Leere Zeile", "print()", ""],
    [2, "Kommentar", "# Das liest Pythia nicht", "Eine Notiz für Menschen.", "# ___"],
    [3, "Etwas merken", 'tier = "Kai"\nalter = 12', "Links der Name, rechts der Wert.", "___ = ___"],
    [
      3,
      "Wert ausgeben",
      'print("Alter:", alter)',
      "Das Komma trennt Text und Variable.",
      'print("___", ___)',
    ],
    [
      3,
      "Werte im Text",
      'print(f"{tier} ist {alter} Jahre alt.")',
      "Mit f davor werden die geschweiften Klammern ersetzt.",
      'print(f"___ {___} ___")',
    ],
    [
      3,
      "Datentypen",
      '"12"   # str, Text\n12     # int, ganze Zahl\n3.5    # float, Kommazahl\nTrue   # bool, wahr oder falsch',
      "type(x) verrät dir den Typ.",
      "type(___)",
    ],
    [
      4,
      "Text eingeben",
      'name = input("Wie heißt du? ")',
      "Eine Eingabe ist immer ein Text.",
      '___ = input("___ ")',
    ],
    [
      4,
      "Zahl eingeben",
      'alter = int(input("Wie alt? "))\npreis = float(input("Preis: "))',
      "int für ganze Zahlen, float für Kommazahlen.",
      '___ = int(input("___ "))',
    ],
    [
      4,
      "Rechnen",
      "7 + 2   # 9\n7 - 2   # 5\n7 * 2   # 14\n7 / 2   # 3.5\n7 // 2  # 3, geteilt ohne Rest\n7 % 2   # 1, der Rest\n7 ** 2  # 49, hoch 2",
      "Kommazahlen schreibt man mit Punkt.",
      "",
    ],
    [4, "Runden", "round(3.14159, 2)  # 3.14", "", "round(___, 2)"],
    [
      5,
      "Wenn, sonst",
      'if temperatur < 28:\n    print("Lampe an")\nelse:\n    print("Lampe aus")',
      "Doppelpunkt am Ende, darunter einrücken.",
      "if ___:\n    ___\nelse:\n    ___",
    ],
    [
      5,
      "Vergleichen",
      "==  gleich        !=  ungleich\n<   kleiner       >   größer\n<=  kleiner oder gleich\n>=  größer oder gleich",
      "Ein = speichert, zwei == vergleichen.",
      "",
    ],
    [
      6,
      "Mehrere Fälle",
      'if grad < 18:\n    farbe = "braun"\nelif grad < 30:\n    farbe = "grün"\nelse:\n    farbe = "gelb"',
      "Der erste Fall, der stimmt, gewinnt.",
      "if ___:\n    ___\nelif ___:\n    ___\nelse:\n    ___",
    ],
    [
      6,
      "Verknüpfen",
      'alter >= 6 and alter < 18\ntag == "Sa" or tag == "So"\nnot satt',
      "and: beides stimmt. or: mindestens eins stimmt.",
      "",
    ],
    [
      7,
      "Wiederholen",
      "for i in range(4):\n    print(i)      # 0 1 2 3",
      "range hört immer eins vorher auf.",
      "for i in range(___):\n    ___",
    ],
    [
      7,
      "Zählen von bis",
      "for i in range(1, 11):\n    print(i)      # 1 bis 10",
      "range(0, 11, 2) zählt in Zweierschritten.",
      "for i in range(___, ___):\n    ___",
    ],
    [
      7,
      "Hilde zeichnet",
      'from turtle import *\nforward(100)\nleft(90)\npencolor("green")\npensize(5)',
      "Farben heißen auf Englisch.",
      "from turtle import *\n",
    ],
    [
      7,
      "Stift und Füllung",
      'penup()\npendown()\nfillcolor("gold")\nbegin_fill()\nend_fill()\ncircle(50)',
      "penup hebt den Stift, dann zeichnet Hilde nicht.",
      "",
    ],
    [
      8,
      "Solange",
      "hunger = 5\nwhile hunger > 0:\n    hunger = hunger - 1",
      "In der Schleife muss sich etwas ändern.",
      "while ___:\n    ___",
    ],
    [8, "Weiterzählen", "zaehler += 1\nsumme += zahl", "Kurz für zaehler = zaehler + 1", "___ += 1"],
    [
      8,
      "Zufall",
      "from random import randint\nwurf = randint(1, 6)",
      "Beide Grenzen gehören dazu.",
      "from random import randint\n",
    ],
    [
      8,
      "Schleife verlassen",
      'while True:\n    antwort = input()\n    if antwort == "stopp":\n        break',
      "",
      "while True:\n    ___\n    if ___:\n        break",
    ],
    [
      9,
      "Happs schaut",
      "frei()      # ist vorne frei?\nhungrig()   # hat hier jemand Hunger?\nam_ziel()   # ist hier die Ladestation?\nlinks_frei(), rechts_frei()",
      "Die Antwort ist True oder False.",
      "",
    ],
    [
      9,
      "Bis zum Ziel",
      "while not am_ziel():\n    if frei():\n        vor()\n    else:\n        links()",
      "",
      "while not am_ziel():\n    ___",
    ],
    [
      10,
      "Fehler abfangen",
      'try:\n    zahl = int(input("Zahl: "))\nexcept ValueError:\n    print("Das war keine Zahl.")',
      "Geht oben etwas schief, kommt der Teil unter except dran.",
      "try:\n    ___\nexcept ValueError:\n    ___",
    ],
    [
      11,
      "Eigene Funktion",
      'def begruesse(name):\n    print("Hallo", name)\n\nbegruesse("Kai")',
      "def erklärt nur. Erst der Aufruf führt sie aus.",
      "def ___(___):\n    ___\n",
    ],
    [
      11,
      "Mit Ergebnis",
      "def flaeche(a, b):\n    return a * b\n\nx = flaeche(3, 4)   # 12",
      "return gibt einen Wert zurück.",
      "def ___(___):\n    return ___\n",
    ],
    [
      12,
      "Liste",
      'tiere = ["Kai", "Ecki", "Otto"]\ntiere[0]          # "Kai"\nlen(tiere)        # 3\ntiere.append("Leon")',
      "Gezählt wird ab 0.",
      "___ = [___, ___, ___]",
    ],
    [12, "Liste durchgehen", "for tier in tiere:\n    print(tier)", "", "for ___ in ___:\n    ___"],
    [12, "In der Liste?", 'if "Otto" in tiere:\n    print("Otto ist da")', "", "if ___ in ___:\n    ___"],
    [12, "Praktisch bei Zahlen", "sum(zahlen)   max(zahlen)   min(zahlen)", "", ""],
  ];
  const zeile = ([ab, t, code, text], i) =>
    `<li><b>${t}</b><button type="button" class="pys-code" data-n="${i}" title="In den Editor einfügen"><pre class="code pyc">${PYFARBEN(code).join("\n")}</pre></button>${text ? `<p>${text}</p>` : ""}</li>`;
  return {
    E,
    code: n => E[n][4] || (E[n][4] === "" ? E[n][2].split("\n")[0].replace(/\s*#.*$/, "") : E[n][2]),
    html(bis) {
      const L = E.map((e, i) => [e, i]).filter(([e]) => e[0] <= bis);
      const neu = bis > 14 ? L : L.filter(([e]) => e[0] == Math.min(bis, 12));
      const alt = L.filter(x => !neu.includes(x)).reverse();
      const liste = L => `<ul class="pys">${L.map(([e, i]) => zeile(e, i)).join("")}</ul>`;
      return `${neu.length ? `${alt.length ? "<h3>Heute neu</h3>" : ""}${liste(neu)}` : ""}${alt.length ? `<h3>Kennst du schon</h3>${liste(alt)}` : ""}<p class="pyw-klein">Ein Klick auf ein Beispiel setzt es in deinen Editor.</p>`;
    },
  };
})();
