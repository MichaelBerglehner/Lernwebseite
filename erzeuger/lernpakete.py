"""Baut Lernpakete für ByCS (SCORM 1.2). Ein Lernpaket öffnet ein Modul der Lernwebseite im ByCS-Kurs und speichert
dort, wie weit jedes Kind ist. Die Aufgaben selbst stecken nicht im Paket, sie kommen immer frisch von der Webseite.

python erzeuger/lernpakete.py                       alle Module in den Ordner lernpakete/
python erzeuger/lernpakete.py ZIELORDNER i14 i16    nur diese, in einen anderen Ordner
SEITE=http://… python erzeuger/lernpakete.py …      andere Adresse, zum Testen

Die Seite im Paket ist erzeuger/lernpaket/index.html. Was gespeichert wird, steht in js/lernen/lernstand.js.
Für Lehrkräfte ist alles in lernpakete/README.md erklärt.
"""

import json
import os
import re
import subprocess
import sys
import zipfile
from html import escape
from pathlib import Path

HIER = Path(__file__).resolve().parent
SEITE = os.environ.get("SEITE", "https://www.herrberglehner.de/")

# Kennung und Name. Die Klasse steht in inhalte/informatik/klassen.js
MODULE = {
    "i11": "1.1 Tippberg",
    "i12": "1.2 Ardubot-Führerschein",
    "i13": "1.3 Studio GBR",
    "i14": "1.4 Vogelpost",
    "i15": "1.5 Pixakothek",
    "i16": "1.6 Bienen-AG",
    "i17": "1.7 Linie 1.7",
    "i18": "1.8 Café Kabelsalat",
    "i19": "1.9 Digitaler Dschungel",
    "i211": "2.1.1 Pola bleibt cool",
    "i221": "2.2.1 Wiebke ist unschuldig",
    "i222": "2.2.2 Hulda passt auf",
    "i231": "2.3.1 Kein Hahn kräht",
    "i241": "2.4.1 Murmelbahn",
    "i242": "2.4.2 Filomena spinnt",
    "i246": "2.4.6 Edi erfindet",
    "i251": "2.5.1 Meer Netz",
    "i261": "2.6.1 Pythia versteht dich",
    "i273": "2.7.3 Sitz, Platz, KI",
    "i281": "2.8.1 Das ist Kuhnst",
    "i282": "2.8.2 Filmpalast",
    "i283": "2.8.3 Sei kein Frosch",
    "i284": "2.8.4 Justina will zum Mond",
    "i285": "2.8.5 Vier im Bau",
}

MANIFEST = """<?xml version="1.0" encoding="UTF-8"?>
<manifest identifier="lernwebseite-{was}" version="1.0"
  xmlns="http://www.imsproject.org/xsd/imscp_rootv1p1p2"
  xmlns:adlcp="http://www.adlnet.org/xsd/adlcp_rootv1p2"
  xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance"
  xsi:schemaLocation="http://www.imsproject.org/xsd/imscp_rootv1p1p2 imscp_rootv1p1p2.xsd http://www.adlnet.org/xsd/adlcp_rootv1p2 adlcp_rootv1p2.xsd">
  <metadata><schema>ADL SCORM</schema><schemaversion>1.2</schemaversion></metadata>
  <organizations default="kurs">
    <organization identifier="kurs">
      <title>{titel}</title>
      <item identifier="modul" identifierref="seite" isvisible="true"><title>{titel}</title></item>
    </organization>
  </organizations>
  <resources>
    <resource identifier="seite" type="webcontent" adlcp:scormtype="sco" href="index.html"><file href="index.html"/></resource>
  </resources>
</manifest>
"""


def klassen():
    """Erste Klasse, in der ein Modul vorkommt, zum Beispiel {"i14": "8-i"}"""
    js = (HIER.parent / "inhalte/informatik/klassen.js").read_text(encoding="utf-8")
    aus = subprocess.run(
        ["node", "-e", js + ";console.log(JSON.stringify(KLASSEN))"], capture_output=True, text=True, check=True
    ).stdout
    wo = {}
    for klasse, module in json.loads(aus).items():
        for m in module:
            wo.setdefault(m if isinstance(m, str) else m[0], klasse)
    return wo


def dateiname(titel):
    """1.8 Café Kabelsalat → lernpaket-1-8-cafe-kabelsalat.zip"""
    t = titel.lower()
    for a, b in {"ä": "ae", "ö": "oe", "ü": "ue", "ß": "ss", "é": "e"}.items():
        t = t.replace(a, b)
    return f"lernpaket-{re.sub('[^a-z0-9]+', '-', t)}.zip"


def baue(ordner, was, titel, klasse):
    seite = (HIER / "lernpaket/index.html").read_text(encoding="utf-8")
    for k, v in {"SEITE": SEITE, "WO": f"informatik.html#{klasse}-{was}", "WAS": was, "TITEL": escape(titel)}.items():
        seite = seite.replace(f"§{k}§", v)
    # Nach einem Klick dürfen Bilderkenner und Trickstudio die Kamera, Tonstudio und Trickstudio das Mikrofon benutzen
    GERAETE = {"i273": "camera", "i282": "camera; microphone; autoplay", "i283": "microphone; autoplay"}
    if geraet := GERAETE.get(was):
        alt, neu = 'serial; usb"', f'serial; usb; {geraet}"'
        assert seite.count(alt) == 1
        seite = seite.replace(alt, neu)
    ziel = ordner / dateiname(titel)
    with zipfile.ZipFile(ziel, "w") as z:
        for name, text in {
            "imsmanifest.xml": MANIFEST.format(was=was, titel=escape(titel)),
            "index.html": seite,
        }.items():
            # Immer dasselbe Datum: Ohne Änderung kommt genau dieselbe Datei heraus
            info = zipfile.ZipInfo(name, (2026, 12, 31, 12, 0, 0))
            info.compress_type = zipfile.ZIP_DEFLATED
            info.external_attr = 0o644 << 16
            z.writestr(info, text)
    return ziel


def main():
    ordner = Path(sys.argv[1]) if len(sys.argv) > 1 else HIER.parent / "lernpakete"
    ordner.mkdir(parents=True, exist_ok=True)
    wo = klassen()
    for was in sys.argv[2:] or MODULE:
        ziel = baue(ordner, was, MODULE[was], wo[was])
        print(f"{ziel.name}  ({ziel.stat().st_size / 1000:.1f} kB)")


if __name__ == "__main__":
    main()
