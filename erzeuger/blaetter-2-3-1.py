"""Spickzettel für Modul 2.3.1 (Kein Hahn kräht) zum Ausdrucken, A4 hoch, am besten beidseitig.

Aufruf im Ordner der Webseite: python3 erzeuger/blaetter-2-3-1.py

Ergebnis:
  arbeitsblaetter/IT-2-3-1-spickzettel.pdf   Seite 1: Datenbanksystem, Klassenkarte, Fachwörter, Datentypen, Primärschlüssel,
                                                      Formular, Bericht, Serienbrief
                                             Seite 2: SQL von SELECT bis JOIN, Vergleiche, Platzhalter, häufige Fehler
Aussehen und Helfer kommen aus blaetter-2-2-1.py, die Bilder aus bilder/daten zeichnet bilder-2-3-1.py.
Alle SQL-Beispiele rechnet tests/daten.js mit der echten Datenbank nach.
"""

import html
import importlib.util
import re
from pathlib import Path

from ort import SEITE

_s = importlib.util.spec_from_file_location("spickzettel221", Path(__file__).with_name("blaetter-2-2-1.py"))
_m = importlib.util.module_from_spec(_s)
_s.loader.exec_module(_m)
drucke, fuss, kopf, tabelle = (getattr(_m, n) for n in ("drucke", "fuss", "kopf", "tabelle"))

WORTE = "SELECT DISTINCT FROM WHERE AND OR NOT LIKE BETWEEN IN IS NULL ORDER BY ASC DESC GROUP JOIN ON AS INSERT INTO VALUES UPDATE SET DELETE COUNT SUM AVG MIN MAX TRUE FALSE"
bild = (
    lambda n, h: f'<img src="file://{SEITE}bilder/daten/{n}.svg" alt="" style="height:{h}mm;display:block;margin:0 auto">'
)


def sql(t, block=False):
    """SQL in Farben: Befehle blau, Texte braun"""
    t = html.escape(t, quote=False)
    t = re.sub(
        r"('[^']*')|\b(" + WORTE.replace(" ", "|") + r")\b",
        lambda m: (
            f'<span style="color:#a33d06">{m[1]}</span>' if m[1] else f'<span style="color:#0b4f9e">{m[2]}</span>'
        ),
        t,
    )
    if block:
        return f'<pre style="margin:0;padding:1.6mm 2.4mm;border:.4mm solid #11181b;border-radius:1.6mm;background:#fff;font:700 9.4pt/1.42 Liberation Mono,Courier New,monospace">{t}</pre>'
    return f"<code>{t}</code>"


BEGRIFFE = [
    ("Klasse", "Tabelle (Relation)", "das ganze Gitter", "HINWEISE"),
    ("Attribut", "Feld", "eine Spalte", "Ort"),
    ("Objekt", "Datensatz", "eine Zeile", "Hinweis Nr 7"),
    ("Attributwert", "Wert", "eine Zelle", "Marienplatz"),
]
TYPEN = [
    ("Text", "VARCHAR(30)", "Marienplatz, 80331", "auch Postleitzahl und Telefon"),
    ("Ganze Zahl", "INTEGER", "42", "zählen"),
    ("Kommazahl, Währung", "DECIMAL(10,2)", "1,5 &nbsp; 4,90 €", "messen und bezahlen"),
    ("Datum", "DATE", "15.06.2026", "in SQL: '2026-06-15'"),
    ("Uhrzeit", "TIME", "04:40", "in SQL: '04:40'"),
    ("Ja/Nein", "BOOLEAN", "Ja", "in SQL: TRUE und FALSE"),
    ("AutoWert", "INTEGER", "1, 2, 3 …", "zählt von selbst, ideal als Schlüssel"),
]
VERGLEICHE = [
    ("=", "genau gleich", "Ort = 'Tal'"),
    ("&lt;&gt;", "ungleich", "Ort <> 'Tal'"),
    ("&lt; &nbsp; &gt;", "kleiner, größer", "Gewicht > 1000"),
    ("&lt;= &nbsp; &gt;=", "höchstens, mindestens", "Sicher >= 4"),
    ("BETWEEN", "von … bis", "Sicher BETWEEN 3 AND 5"),
    ("IS NULL", "Feld ist leer", "Zeuge IS NULL"),
]
MUSTER = [
    ("'Glocken%'", "beginnt mit", "Glockensteg"),
    ("'%fink'", "endet mit", "Buchfink"),
    ("'%gold%'", "enthält", "Goldstaub"),
    ("'H_hn'", "1 Zeichen", "Hahn, Huhn"),
]
FEHLER = [
    ("WHERE Ort = Tal", "Texte und Tage brauchen Hochkommas: 'Tal'"),
    ("SELECT Ort, FROM …", "Nach der letzten Spalte kommt kein Komma."),
    ("… WHERE Ort = 'M%'", "Platzhalter gehen nur mit LIKE."),
    ("WHERE Gewicht > 2,5", "Kommazahlen schreibt man mit Punkt: 2.5"),
]
AENDERN = [
    "INSERT INTO SPUREN (Fund, Fundort) VALUES ('Feder', 'Turm')",
    "UPDATE SPUREN SET Geklaert = TRUE WHERE Nr = 3",
    "DELETE FROM SPUREN WHERE Nr = 4",
]
# Für tests/daten.js: jedes Beispiel einmal wirklich ausführen
BEISPIELE = [
    "SELECT Vorname, Gewicht FROM TIERE WHERE Fliegt = TRUE AND Gewicht > 1 ORDER BY Gewicht DESC",
    "SELECT COUNT(*) FROM TIERE",
    "SELECT Ort, COUNT(*) AS Anzahl FROM HINWEISE GROUP BY Ort",
    "SELECT Vorname, Gesehen FROM HINWEISE JOIN TIERE ON HINWEISE.Zeuge = TIERE.Nr",
]


def klassenkarte(name, L, rund=False):
    zeilen = "".join(f"<div>{x}</div>" for x in L)
    return f'<div style="border:.5mm solid #11181b;border-radius:{"3mm" if rund else 0};overflow:hidden;background:#fff"><div style="padding:.6mm 2mm;border-bottom:.5mm solid #11181b;background:{"#cfe8ff" if rund else "#ffe27a"};font-weight:700;text-align:center">{name}</div><div style="padding:.8mm 2.4mm;line-height:1.32">{zeilen}</div></div>'


def seite_1():
    drei = "display:grid;grid-template-columns:1fr 1fr 1fr;gap:5mm"
    return f"""<section>{kopf("Tabeas Spickzettel", "Vom Zettel zur Datenbank", "tabea", "b")}
<div class="karte blau"><h2>Was ist ein Datenbanksystem?</h2><div style="display:grid;grid-template-columns:70mm 1fr;gap:5mm;align-items:center">{bild("dbs", 29)}<div><p><b>Datenbanksystem (DBS) = Datenbestand + DBMS</b></p><p style="margin-top:1mm">Der <b>Datenbestand</b> sind alle gespeicherten Daten. Das <b>DBMS</b> ist das Programm, das sie verwaltet: Es speichert, sucht, prüft und lässt viele gleichzeitig arbeiten, ohne dass etwas verloren geht.</p></div></div></div>
<div class="karte"><h2>In drei Schritten zur Datenbank</h2><div style="{drei}"><p><b>1. Analyse</b><br>Welche Daten brauchen wir wirklich? Nur die speichern: <b>Datensparsamkeit</b>.</p><p><b>2. Modellierung</b><br>Klassenkarte zeichnen. In jedes Feld gehört nur eine Angabe, sie ist <b>atomar</b>.</p><p><b>3. Implementierung</b><br>Erst jetzt die Tabelle im Programm anlegen und füllen.</p></div>
<div style="display:grid;grid-template-columns:38mm 52mm 1fr;gap:5mm;margin-top:2.2mm;align-items:center">{klassenkarte("HINWEIS", ["<u>Nr</u>", "Tag", "Ort"])}{klassenkarte("hinweis7: HINWEIS", ["Nr = 7", "Tag = 15.06.2026", "Ort = Marienplatz"], True)}<p>Links die <b>Klassenkarte</b>, der Bauplan. Der Primärschlüssel ist unterstrichen. Rechts eine <b>Objektkarte</b>, ein Beispiel mit Attributwerten.</p></div></div>
<div style="display:grid;grid-template-columns:112mm 1fr;gap:5mm"><div><h2>Dasselbe, zwei Namen</h2>{tabelle(("im Modell", "in der Datenbank", "sieht aus wie"), [z[:3] for z in BEGRIFFE], (32, 42, None))}</div><div class="karte gelb"><h2>Primärschlüssel</h2><p>Er macht jeden Datensatz <b>eindeutig</b>: Jeder Wert kommt nur einmal vor, er ist nie leer und ändert sich nicht. Passt kein Feld, nimmt man eine laufende Nummer, den <b>AutoWert</b>.</p></div></div>
<div><h2>Datentypen</h2>{tabelle(("Datentyp", "in SQL", "Beispiel", "Gut zu wissen"), TYPEN, (44, 34, 46, None))}</div>
<div class="karte gruen"><h2>Wer macht was?</h2><div style="display:grid;grid-template-columns:1fr 1fr;gap:1mm 6mm"><p><b>Tabelle:</b> speichert alle Datensätze</p><p><b>Formular:</b> hilft beim Eintippen</p><p><b>Abfrage:</b> sucht heraus, was man wissen will</p><p><b>Bericht:</b> ordnet, gruppiert und rechnet zum Drucken</p></div></div>
<div class="karte"><h2>Daten für andere Programme</h2><p>Über <b>Schnittstellen</b> holen sich andere Programme Daten, zum Beispiel als Excel-Datei oder CSV (Text mit Trennzeichen). Word macht daraus einen <b>Serienbrief</b>: ein Text mit Feldern wie «Vorname», dazu die Empfängerliste.</p></div>
{fuss("2.3.1")}</section>"""


def seite_2():
    return f"""<section style="gap:2.7mm">{kopf("Debbies Spickzettel", "So fragt man eine Datenbank: SQL", "debbie")}
<div class="karte"><h2>Der Bauplan einer Abfrage</h2><div style="display:grid;grid-template-columns:82mm 1fr;gap:5mm;align-items:center">{sql("SELECT Vorname, Gewicht\nFROM TIERE\nWHERE Fliegt = TRUE AND Gewicht > 1\nORDER BY Gewicht DESC", True)}<div style="line-height:1.66"><p><b>Was</b> will ich sehen? Spalten, {sql("*")} heißt alle.</p><p><b>Woher?</b> Name der Tabelle</p><p><b>Welche</b> Zeilen? Nur wo das stimmt.</p><p><b>Sortiert</b> wie? DESC: das Größte zuerst</p></div></div><p style="margin-top:1.2mm">Spalten auswählen heißt <b>Projektion</b>, Zeilen auswählen <b>Selektion</b>. Die Tabelle selbst bleibt, wie sie ist.</p></div>
<div style="display:grid;grid-template-columns:110mm 1fr;gap:5mm"><div><h2>Vergleichen</h2>{tabelle(("Zeichen", "heißt", "Beispiel"), [(a, b, sql(c)) for a, b, c in VERGLEICHE], (20, 45, None))}</div>
<div><h2>Platzhalter, nur mit LIKE</h2>{tabelle(("Muster", "heißt", "findet"), [(sql(a), b, c) for a, b, c in MUSTER], (24, 23, None))}<p style="margin-top:1.4mm">{sql("%")} heißt: beliebig viele Zeichen, auch keines.<br>{sql("_")} heißt: genau ein Zeichen.</p></div></div>
<div class="karte blau"><h2>Bedingungen verbinden</h2><div style="display:grid;grid-template-columns:76mm 1fr;gap:5mm;align-items:center">{bild("und-oder", 21)}<div><p><b>AND:</b> Beides muss stimmen. <b>OR:</b> Eines reicht.<br><b>NOT:</b> Das darf nicht stimmen.</p><p style="margin-top:1mm">AND kommt vor OR, so wie Mal vor Plus. Sonst Klammern:<br>{sql("(Ort = 'Tal' OR Ort = 'Isartor') AND Sicher = 5")}</p></div></div></div>
<div class="zwei"><div class="karte gelb"><h2>Zählen und rechnen</h2><p>{sql("SELECT COUNT(*) FROM TIERE")}</p><p style="margin-top:.8mm">Auch {sql("SUM")}, {sql("AVG")}, {sql("MIN")}, {sql("MAX")}. Ohne Doppelte: {sql("DISTINCT")}</p></div>
<div class="karte gelb"><h2>Für jede Gruppe einmal</h2><p>{sql("SELECT Ort, COUNT(*) AS Anzahl")}</p><p style="margin-top:.8mm">{sql("FROM HINWEISE GROUP BY Ort")}</p></div></div>
<div class="karte rot"><h2>Daten ändern: Achtung bei WHERE!</h2>{"".join(f'<p style="margin-bottom:.5mm">{sql(a)}</p>' for a in AENDERN)}<p style="margin-top:.8mm"><b>Ohne WHERE trifft der Befehl alle Zeilen.</b> Sieh vorher mit SELECT und derselben Bedingung nach.</p></div>
<div class="karte"><p><b>Für Schnelle, zwei Tabellen verbinden:</b></p><p style="margin-top:.6mm">{sql("SELECT Vorname, Gesehen FROM HINWEISE JOIN TIERE ON HINWEISE.Zeuge = TIERE.Nr")}</p></div>
<div><h2>Debbie versteht dich nicht?</h2>{tabelle(("So nicht", "Warum?"), [(sql(a), b) for a, b in FEHLER], (58, None))}</div>
{fuss("2.3.1")}</section>"""


if __name__ == "__main__":
    drucke("IT-2-3-1-spickzettel", "Modul 2.3.1: Spickzettel", lambda P: seite_1() + seite_2(), 2, [])
