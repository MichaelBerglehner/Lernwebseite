/* Wann welches Wort zu hören ist, in Sekunden. Kommt aus erzeuger/klang-2-8-3.py, bitte nur dort ändern.
   art: aeh = Füllwort, stoer = Störgeräusch, leise = zu leise aufgenommen */
const KLANGDATEN = {
 "dauer": {
  "brunnen": 8.0,
  "kugel": 4.5,
  "weint": 5.0,
  "quak": 6.0,
  "deal": 10.0,
  "flucht": 6.0,
  "tuer": 6.5,
  "teller": 6.0,
  "wurf": 6.0,
  "doch": 6.0,
  "ansage": 8.463,
  "stoerung": 7.022,
  "wetter": 4.116,
  "brummen": 4.116,
  "leise": 3.37,
  "musik-swing": 35.286,
  "musik-nebel": 30.571,
  "musik-seerose": 29.167,
  "musik-nachricht": 9.219,
  "musik-hopser": 26.263,
  "musik-abspann": 23.07,
  "g-klappe": 0.35,
  "g-platsch": 1.3,
  "g-klopfen": 1.1,
  "g-knarz": 1.0,
  "g-patsch": 0.6,
  "g-knusper": 0.55,
  "g-bling": 1.1,
  "g-applaus": 4.0,
  "g-quak": 0.458
 },
 "worte": {
  "ansage": [
   {
    "t": "Servus",
    "von": 0.35,
    "bis": 0.82
   },
   {
    "t": "äh",
    "von": 0.92,
    "bis": 1.415,
    "art": "aeh"
   },
   {
    "t": "und willkommen",
    "von": 1.575,
    "bis": 2.396
   },
   {
    "t": "am See!",
    "von": 2.396,
    "bis": 2.816
   },
   {
    "t": "äääh",
    "von": 3.116,
    "bis": 4.106,
    "art": "aeh"
   },
   {
    "t": "Heute",
    "von": 4.306,
    "bis": 4.653
   },
   {
    "t": "drehen wir",
    "von": 4.653,
    "bis": 5.394
   },
   {
    "t": "ähm",
    "von": 5.514,
    "bis": 6.114,
    "art": "aeh"
   },
   {
    "t": "einen Film",
    "von": 6.294,
    "bis": 6.924
   },
   {
    "t": "über einen Frosch.",
    "von": 7.004,
    "bis": 8.003
   }
  ],
  "stoerung": [
   {
    "t": "Ruhe",
    "von": 0.3,
    "bis": 0.592
   },
   {
    "t": "bitte!",
    "von": 0.592,
    "bis": 0.901
   },
   {
    "t": "Chips",
    "von": 1.101,
    "bis": 1.701,
    "art": "stoer"
   },
   {
    "t": "Ton",
    "von": 1.901,
    "bis": 2.243
   },
   {
    "t": "ab!",
    "von": 2.243,
    "bis": 2.468
   },
   {
    "t": "Schlürfen",
    "von": 2.668,
    "bis": 3.288,
    "art": "stoer"
   },
   {
    "t": "Kamera",
    "von": 3.518,
    "bis": 3.999
   },
   {
    "t": "läuft!",
    "von": 3.999,
    "bis": 4.416
   },
   {
    "t": "Rülpser",
    "von": 4.616,
    "bis": 5.452,
    "art": "stoer"
   },
   {
    "t": "Und",
    "von": 5.516,
    "bis": 5.753
   },
   {
    "t": "bitte!",
    "von": 5.753,
    "bis": 6.062
   }
  ],
  "wetter": [
   {
    "t": "Am Abend",
    "von": 0.4,
    "bis": 1.054
   },
   {
    "t": "kommt",
    "von": 1.054,
    "bis": 1.41
   },
   {
    "t": "Regen.",
    "von": 1.41,
    "bis": 1.909
   },
   {
    "t": "Das",
    "von": 2.259,
    "bis": 2.523
   },
   {
    "t": "freut",
    "von": 2.523,
    "bis": 2.902
   },
   {
    "t": "alle",
    "von": 2.902,
    "bis": 3.117
   },
   {
    "t": "Frösche.",
    "von": 3.117,
    "bis": 3.556
   }
  ],
  "brummen": [
   {
    "t": "Am Abend",
    "von": 0.4,
    "bis": 1.054
   },
   {
    "t": "kommt",
    "von": 1.054,
    "bis": 1.41
   },
   {
    "t": "Regen.",
    "von": 1.41,
    "bis": 1.909
   },
   {
    "t": "Das",
    "von": 2.259,
    "bis": 2.523
   },
   {
    "t": "freut",
    "von": 2.523,
    "bis": 2.902
   },
   {
    "t": "alle",
    "von": 2.902,
    "bis": 3.117
   },
   {
    "t": "Frösche.",
    "von": 3.117,
    "bis": 3.556
   }
  ],
  "leise": [
   {
    "t": "Wie ist das",
    "von": 0.3,
    "bis": 1.056
   },
   {
    "t": "Wasser?",
    "von": 1.056,
    "bis": 1.376
   },
   {
    "t": "Nass.",
    "von": 1.836,
    "bis": 2.139,
    "art": "leise"
   },
   {
    "t": "Sehr nass.",
    "von": 2.289,
    "bis": 2.911,
    "art": "leise"
   }
  ]
 }
};
if (typeof module != "undefined") module.exports = KLANGDATEN;
