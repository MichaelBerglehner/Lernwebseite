"""Spickzettel für Modul 2.2.2 (Hulda passt auf) zum Ausdrucken, A4 hoch, am besten beidseitig.

Aufruf im Ordner der Webseite: python3 erzeuger/blaetter-2-2-2.py

Ergebnis:
  arbeitsblaetter/IT-2-2-2-spickzettel.pdf   Seite 1: UND, ODER, NICHT, mehrstufige und mehrseitige Auswahl, SVERWEIS,
                                                      Fehlermeldungen
                                             Seite 2: Eingaben prüfen, schützen, filtern, auswerten, Zeit und Geld, Tasten
Aussehen und Helfer kommen aus blaetter-2-2-1.py, die Struktogramme zeichnet js/tabelle/plaene.js wie auf der Webseite.
"""

import importlib.util
from pathlib import Path

_s = importlib.util.spec_from_file_location("spickzettel221", Path(__file__).with_name("blaetter-2-2-1.py"))
_m = importlib.util.module_from_spec(_s)
_s.loader.exec_module(_m)
drucke, fuss, kopf, tabelle, tasten, taste, weg = (
    getattr(_m, n) for n in ("drucke", "fuss", "kopf", "tabelle", "tasten", "taste", "weg")
)

c = lambda t: f"<code>{t.replace('<', '&lt;').replace('>', '&gt;')}</code>"
JA = '<b style="color:#216b10">WAHR</b>'
NEIN = '<b style="color:#a5140d">FALSCH</b>'

WAHRHEIT = [
    (JA, JA, JA, JA),
    (JA, NEIN, NEIN, JA),
    (NEIN, JA, NEIN, JA),
    (NEIN, NEIN, NEIN, NEIN),
]
SVERWEIS = [
    ("1", "B4", "<b>Was</b> wird gesucht?"),
    ("2", "$A$5:$E$34", "<b>Wo?</b> Die Liste. Gesucht wird immer in ihrer <b>ersten</b> Spalte."),
    ("3", "2", "<b>Aus welcher Spalte</b> kommt die Antwort? Die Suchspalte ist Nummer 1."),
    ("4", "FALSCH", "<b>Genau</b> dieser Wert. Mit WAHR zählt die letzte Stufe, die nicht größer ist."),
]
FUNKTIONEN = [
    ("RANG", "der wievielte Platz", "=RANG(G5;$G$5:$G$14)"),
    ("KGRÖSSTE, KKLEINSTE", "der 2.-größte, der 3.-kleinste Wert", "=KGRÖSSTE(G5:G14;2)"),
    ("MEDIAN", "der Wert in der Mitte, Ausreißer stören nicht", "=MEDIAN(C5:C14)"),
    ("ZÄHLENWENNS", "zählt, was alle Bedingungen erfüllt", '=ZÄHLENWENNS(D5:D14;">=8";E5:E14;">=8")'),
    ("GANZZAHL, REST", "137 : 25 sind 5 Rest 12", "=GANZZAHL(137/25) &nbsp; =REST(137;25)"),
    ("RMZ", "Rate im Monat: Zins/12; Monate; −Preis", "=RMZ($B$5/12;A8;-$B$4)"),
    ("REST über Mitternacht", "Dauer, auch wenn das Ende am nächsten Tag liegt", "=REST(C5-B5;1)"),
    ("HEUTE", "das Datum von heute, morgen das von morgen", "=B7-HEUTE()"),
    ("ZUFALLSBEREICH", "zieht eine ganze Zahl, mit F9 eine neue", "=ZUFALLSBEREICH(1;200)"),
]
FEHLER = [
    ("#NV", "SVERWEIS findet den Wert nicht. Mit WENNFEHLER kannst du selbst bestimmen, was dann dasteht."),
    ("#######", "Eine Uhrzeit ist kleiner als null. REST(…;1) hilft. Oder die Spalte ist zu schmal."),
    ("#BEZUG!", "Die Spaltennummer bei SVERWEIS ist größer als die Liste breit ist."),
    ("#NAME?", "Ein Text steht ohne Anführungszeichen, oder dein Excel kennt WENNS noch nicht."),
]
TASTEN = [
    ("F4", "Bereich festkleben: $A$5:$E$34"),
    ("F9", "neu ausrechnen, neu auslosen"),
    ("Strg + 1", "Zellen formatieren, Schutz"),
    ("Strg + Z", "rückgängig machen"),
    ("Strg + .", "Datum von heute, bleibt fest"),
    ("Strg + Klick", "getrennte Bereiche markieren"),
]


def seite_1(P):
    wahrheit = tabelle(("A", "B", "UND(A;B)", "ODER(A;B)"), WAHRHEIT)
    teile = "".join(
        f'<tr><td style="width:7mm;text-align:center">{n}</td><td style="width:32mm">{c(t)}</td><td style="font-weight:400">{x}</td></tr>'
        for n, t, x in SVERWEIS
    )
    return f"""<section>{kopf("Huldas Spickzettel", "Entscheiden und nachschlagen", "hulda-zeigt")}
<div class="zwei"><div class="karte"><h2>Wahr oder falsch?</h2>{wahrheit}</div>
<div class="karte"><h2>Was heißt das?</h2><p><b>UND</b> ist streng: Alles muss stimmen.<br><b>ODER</b> ist großzügig: Eines genügt.<br><b>NICHT</b> dreht um: aus WAHR wird FALSCH.</p><p style="margin-top:1.4mm"><b>Zwischen</b> 10 und 20, beide gehören dazu:<br>{c("=UND(D2>=10;D2<=20)")}</p><p style="margin-top:1.4mm"><b>In WENN</b> steht das dort, wo die Prüfung steht:<br>{c('=WENN(UND(B5="ja";C5>=10);"rein";"raus")')}</p></div></div>
<div class="karte"><h2>Mehrstufige Auswahl: eine Frage nach der anderen</h2><div style="display:grid;grid-template-columns:76mm 1fr;gap:5mm;align-items:center">{P[0]}<div><p>{c('=WENN(C5<10;"gelb";WENN(C5<25;"orange";"grün"))')}</p><ol style="margin-top:1.4mm"><li>Das zweite WENN steht dort, wo sonst das Sonst steht.</li><li>Ein <b>=</b> gibt es nur ganz vorn.</li><li>Für jedes WENN( geht am Ende eine Klammer zu.</li><li>Bei „unter“ kommt die <b>kleinste</b> Zahl zuerst, bei „mindestens“ die <b>größte</b>.</li></ol></div></div></div>
<div class="karte"><h2>Mehrseitige Auswahl: eine Frage, viele Antworten</h2><div style="display:grid;grid-template-columns:76mm 1fr;gap:5mm;align-items:center">{P[1]}<p>Jeder Fall hat seine eigene Spalte.<br><b>Sonst</b> fängt alle auf, an die niemand gedacht hat.<br><br><b>WENNS</b> und <b>ERSTERWERT</b> gibt es ab Excel 2019.<br>Bei WENNS steht ganz hinten <b>WAHR</b> für „sonst“.</p></div><p style="margin-top:2mm;line-height:1.55">{c('=WENN(B5="Falter";"Nektar";WENN(B5="Grille";"Salat";"Wasser"))')}<br>{c('=WENNS(B5="Falter";"Nektar";B5="Grille";"Salat";WAHR;"Wasser")')}<br>{c('=ERSTERWERT(B5;"Falter";"Nektar";"Grille";"Salat";"Wasser")')}</p></div>
<div class="karte gelb"><h2>Nachschlagen: {c("=SVERWEIS(B4;$A$5:$E$34;2;FALSCH)")}</h2><table style="background:#fff">{teile}</table><p style="margin-top:1.4mm"><b>Nicht gefunden?</b> {c('=WENNFEHLER(SVERWEIS(…);"unbekannt")')} schreibt „unbekannt“ statt #NV.</p></div>
<div><h2>Hilfe, Excel meckert!</h2>{tabelle(("Meldung", "Das ist los"), FEHLER, (26, None))}</div>
{fuss("2.2.2")}</section>"""


def seite_2():
    return f"""<section>{kopf("Hannes’ Spickzettel", "Prüfen, schützen, filtern, auswerten", "hannes-tippt", "b")}
<div class="zwei"><div class="karte"><h2>Eingaben prüfen</h2><p>Zellen markieren, {weg("Daten", "Datenüberprüfung")}</p><ol style="margin-top:1mm"><li><b>Zulassen:</b> Ganze Zahl, Dezimal, Liste, Zeit oder Textlänge. Die Grenzen gehören bei „zwischen“ dazu.</li><li><b>Eingabemeldung:</b> Das steht da, sobald man die Zelle anklickt.</li><li><b>Fehlermeldung:</b> <b>Stopp</b> lässt nichts durch, Warnung fragt nach, Information sagt nur Bescheid.</li></ol></div>
<div class="karte"><h2>Schützen: zwei Schritte</h2><ol><li>Eingabefelder markieren, {taste("Strg + 1")}, Schutz: Häkchen bei <b>Gesperrt</b> weg. „Ausgeblendet“ versteckt die Formel.</li><li>{weg("Überprüfen", "Blatt schützen")} Erst jetzt wirkt das Schloss.</li></ol><p style="margin-top:1mm"><b>Blätter nicht löschen:</b> {weg("Überprüfen", "Arbeitsmappe schützen")}</p><p style="margin-top:1mm">Blattschutz hilft gegen Versehen, nicht gegen Diebe.</p></div></div>
<div class="karte blau"><h2>Filtern: {weg("Daten", "Filtern")}</h2><div style="display:grid;grid-template-columns:1fr 1fr;gap:5mm"><p><b>Verschiedene Spalten</b> wirken wie <b>UND</b>.<br><b>Häkchen in derselben Spalte</b> wirken wie <b>ODER</b>.<br>Bei Zahlen: {weg("Zahlenfilter", "Größer als")}</p><p>Gefilterte Zeilen sind nur ausgeblendet, nicht gelöscht. {weg("Daten", "Löschen")} zeigt alle wieder.<br>{c("=TEILERGEBNIS(3;B5:B64)")} zählt nur, was zu sehen ist.</p></div></div>
<div><h2>Auswerten, teilen, Zeit und Geld</h2>{tabelle(("Funktion", "Das macht sie", "Beispiel"), [(a, b, c(x).replace("&amp;nbsp;", "&nbsp;")) for a, b, x in FUNKTIONEN], (37, None, 73))}</div>
<div class="zwei"><div class="karte gruen"><h3>Zeit ist eine Zahl</h3><p>Ein Tag ist <b>1</b>, 18:00 Uhr ist 0,75. Mal 1440 sind es Minuten. Summen über 24 Stunden brauchen das Format <code>[h]:mm</code>. Den Wochentag zeigt das Format <code>TTTT</code>.</p></div><div class="karte gruen"><h3>Mittelwert oder Median?</h3><p>Ein riesiger Wert zieht den Mittelwert mit nach oben. Der Median bleibt stehen. Frag immer nach, was mit „im Schnitt“ gemeint ist.</p></div></div>
<div><h2>Tasten</h2>{tasten(TASTEN)}</div>
{fuss("2.2.2")}</section>"""


if __name__ == "__main__":
    drucke(
        "IT-2-2-2-spickzettel",
        "Modul 2.2.2: Spickzettel",
        lambda P: seite_1(P) + seite_2(),
        2,
        (
            """() => PLAENE.struktogramm('=WENN(C5<10;"gelb";WENN(C5<25;"orange";"grün"))', { namen: { C5: "Alter" }, breite: 470 })""",
            """() => PLAENE.fallauswahl("Art", [["Falter", "Nektar"], ["Grille", "Salat"]], "Wasser", { breite: 420 })""",
        ),
    )
