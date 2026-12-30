"""Vorlagen für das Lapbook in Modul 1.4 (Kacheln 12 bis 14) als PDF: arbeitsblaetter/IT-1-4-lapbook.pdf

Seite 1    So baut ihr euer Lapbook
Seite 2    Titelschild und Vogel-Zeichen: Jede Person klebt ihren Vogel auf ihre Klappen
Seite 3 …  neun Klappen zum Ausschneiden. Die Texte und Maße stehen hier, alle Maße sind Millimeter
am Ende    Quellen für die Rückseite

Dicke Linie: schneiden. Blaue Striche: falten. Grau gestreift: kleben.
Aufruf im Ordner der Webseite: python3 erzeuger/lapbook-1-4.py [nr nr …]   Mit Zahlen nur diese Seiten, zur Probe"""

import re
import sys

from playwright.sync_api import sync_playwright

from ort import SEITE

ZIEL = SEITE + "arbeitsblaetter/IT-1-4-lapbook.pdf"
GRUEN, BLAU, ROT = "#3aa01e", "#1d7ca1", "#a5140d"
HELL = {GRUEN: "#e3f3dc", BLAU: "#dceff6", ROT: "#f8dfdc"}
vogel = lambda name: f"file://{SEITE}bilder/vogelpost/{name}.svg"


# ---------- Bausteine: Linien und Texte in Millimetern ----------
class Blatt:
    """Eine Seite. Formen kommen in ein SVG, Texte darüber."""

    def __init__(self, breite=210, hoehe=297):
        self.b, self.h, self.formen, self.texte = breite, hoehe, [], []

    def form(self, text):
        self.formen.append(text)
        return self

    def schnitt(self, d, fuell="#fff"):
        return self.form(f'<path d="{d}" fill="{fuell}" stroke="#111" stroke-width=".7" stroke-linejoin="round"/>')

    def falz(self, d):
        return self.form(f'<path d="{d}" fill="none" stroke="{BLAU}" stroke-width=".55" stroke-dasharray="2.6 1.7"/>')

    def kleben(self, d):
        """Klebefläche mit Schraffur"""
        return self.form(
            f'<path d="{d}" fill="url(#streifen)" stroke="#111" stroke-width=".7" stroke-linejoin="round"/>'
        )

    def linien(self, x, y, breite, anzahl, abstand=8):
        """Linien zum Schreiben, y ist die erste Linie"""
        d = "".join(f"M{x} {y + i * abstand}h{breite}" for i in range(anzahl))
        return self.form(f'<path d="{d}" stroke="#8b989f" stroke-width=".28" fill="none"/>')

    def kreis(self, x, y, r, fuell="#fff", dicke=0.7):
        return self.form(f'<circle cx="{x}" cy="{y}" r="{r}" fill="{fuell}" stroke="#111" stroke-width="{dicke}"/>')

    def loch(self, x, y):
        """Hier kommt die Musterklammer durch"""
        self.kreis(x, y, 2, "#fff", 0.45)
        return self.form(f'<path d="M{x - 3.4} {y}h6.8M{x} {y - 3.4}v6.8" stroke="#111" stroke-width=".3"/>')

    def bild(self, name, x, y, breite, hoehe):
        return self.form(f'<image href="{vogel(name)}" x="{x}" y="{y}" width="{breite}" height="{hoehe}"/>')

    def text(self, x, y, breite, inhalt, groesse=10.5, mehr=""):
        self.texte.append(
            f'<div style="left:{x}mm;top:{y}mm;width:{breite}mm;font-size:{groesse}pt;{mehr}">{inhalt}</div>'
        )
        return self

    def html(self):
        quer = " quer" if self.b > self.h else ""
        return (
            f'<section class="{quer.strip()}"><svg viewBox="0 0 {self.b} {self.h}"><defs><pattern id="streifen" width="3" '
            'height="3" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><rect width="3" height="3" fill="#fff"/>'
            '<path d="M0 0v3" stroke="#b7c0c5" stroke-width="1.5"/></pattern></defs>'
            + "".join(self.formen)
            + "</svg>"
            + "".join(self.texte)
            + '<footer><span>Lernwebseite von Herrn Berglehner, Georg-Büchner-Realschule München</span><span class="zeichen">'
            '<svg viewBox="0 0 12 2"><path d="M0 1h12" stroke="#111" stroke-width="1"/></svg>schneiden'
            f'<svg viewBox="0 0 12 2"><path d="M0 1h12" stroke="{BLAU}" stroke-width=".9" stroke-dasharray="2.6 1.4"/></svg>falten'
            '<svg viewBox="0 0 12 4" class="k"><path d="M1 4L4 0M4 4L7 0M7 4L10 0" stroke="#8b989f" stroke-width="1.2"/></svg>kleben'
            "</span></footer></section>"
        )


def kopf(s, nr, titel, frage, farbe, figur, schritte):
    """Nummer, Name der Klappe, die Frage dazu und was zu tun ist"""
    s.form(f'<circle cx="21" cy="19" r="8.5" fill="{farbe}"/>')
    s.text(12.5, 13.2, 17, f"<b>{nr}</b>", 21, "text-align:center;color:#fff;line-height:1.15")
    s.text(33, 10.5, s.b - 72, f"<b>{titel}</b>", 18, "line-height:1.2")
    s.text(33, 19.6, s.b - 72, frage, 11.5)
    s.bild(figur, s.b - 31, 6, 18.5, 21)
    s.text(12.5, 30, s.b - 25, " ".join(f"<b>{i}.</b> {t}" for i, t in enumerate(schritte, 1)), 9.8, "line-height:1.4")
    return s


# ---------- Seite 1: Anleitung ----------
KLAPPEN = [
    ("Was ist das?", "Briefumschlag", "die Erklärung in eigenen Worten", GRUEN),
    ("Beispiele", "Tasche mit vier Karten", "Name, Zweck, Kosten, Mindestalter", GRUEN),
    ("Der Weg einer Nachricht", "Leporello", "so funktioniert es, mit fünf Fachbegriffen", BLAU),
    ("So ist es aufgebaut", "Bildschirm zum Aufklappen", "Zeichnung mit fünf beschrifteten Teilen", BLAU),
    ("Vorteile und Nachteile", "sechs Türen", "je drei, mit Begründung", ROT),
    ("Früher und heute", "Drehscheibe", "wie wichtig es für uns ist", ROT),
    ("Wichtige Wörter", "Fächer", "fünf Fachwörter erklärt", GRUEN),
    ("Geheime Nachricht", "Rätsel mit Lösung", "ein Wort im ASCII-Code", BLAU),
    ("So schützt du dich", "Treppe", "drei Tipps mit Begründung", ROT),
]


def karton(x, y, zu=0.0, innen=""):
    """Der Karton mit zwei Türen, zu: 0 offen, 1 geschlossen"""
    if zu:
        return (
            f'<g transform="translate({x} {y})" stroke="#111" stroke-width=".8" stroke-linejoin="round">'
            f'<path d="M0 0h40v34h-40z" fill="{BLAU}"/><path d="M0 0h20v34h-20z" fill="#5fb3d1"/><path d="M20 0h20v34h-20z" fill="#5fb3d1"/>'
            f'<rect x="6" y="9" width="28" height="10" rx="1.6" fill="#fff"/><path d="M10 14h20" stroke-width="1.6"/></g>'
        )
    return (
        f'<g transform="translate({x} {y})" stroke="#111" stroke-width=".8" stroke-linejoin="round">'
        '<path d="M0 3L15 0V34L0 37Z" fill="#8ccbe0"/><path d="M15 0H45V34H15Z" fill="#5fb3d1"/><path d="M45 0L60 3V37L45 34Z" fill="#8ccbe0"/>'
        f"{innen}</g>"
    )


def anleitung():
    s = Blatt()
    s.form(f'<rect x="0" y="0" width="210" height="34" fill="{GRUEN}"/>')
    s.text(12.5, 7.5, 150, "<b>So baut ihr euer Lapbook</b>", 24, "color:#fff;line-height:1.15")
    s.text(12.5, 20.5, 150, "Eine große Mappe zum Aufklappen, voll mit kleinen Büchern", 12, "color:#fff")
    s.bild("laubenvogel", 176, 4, 24, 27)
    kaestchen = (
        '<g fill="#fff"><path d="M3 8l8-1.600v9l-8 1.600z"/><circle cx="7.5" cy="26" r="4.5" fill="#ffd94a"/><path d="M19 4h9v9h-9z"/>'
        '<path d="M31 4h10v9h-10z" fill="#ffd94a"/><path d="M19 17h22v6h-22z"/><path d="M26 17v6M34 17v6M19 26h9v5h-9z"/><path d="M49 8l8 1.600v9l-8-1.600z" fill="#ffd94a"/><path d="M49 22l8 1.600v8l-8-1.600z"/></g>'
    )
    schritte = [
        (
            '<g transform="translate(3 5)" stroke="#111" stroke-width=".8"><path d="M0 0h60v34h-60z" fill="#8ccbe0"/>'
            f'<path d="M15 0v34M45 0v34" stroke="{BLAU}" stroke-dasharray="2.6 1.7"/><path d="M5 17q4-7 8.5-3M55 17q-4-7-8.5-3" fill="none"/><path d="M11.5 11l2.3 3-3.700.6M48.5 11l-2.3 3 3.700.6" fill="none"/></g>',
            "Falten",
            "Legt den großen Karton quer hin. Faltet links und rechts je ein Viertel zur Mitte. Jetzt habt ihr einen Schrank mit zwei Türen.",
        ),
        (
            karton(3, 4, 0, kaestchen),
            "Bauen und hinlegen",
            "Schneidet eure Klappen aus, beschriftet und faltet sie. Legt dann alles in den Karton, noch ohne Kleber. Passt es?",
        ),
        (
            karton(3, 4, 0, kaestchen)
            + '<g transform="translate(50 24) rotate(28)" stroke="#111" stroke-width=".8"><rect x="-4" y="0" width="8" height="15" rx="1" fill="#ffe14d"/><rect x="-3" y="-5" width="6" height="5" fill="#fff"/></g>',
            "Kleben",
            "Klebt immer nur die unterste Fläche fest. Sonst geht die Klappe nicht mehr auf. Auf jede Klappe kommt der Vogel der Person, die sie gebaut hat.",
        ),
        (
            karton(13, 5, 1),
            "Titel und Quellen",
            "Auf die Türen kommt der Titel, auf die Rückseite kommen die Quellen und das Schild mit euren Namen.",
        ),
    ]
    for i, (bild, titel, text) in enumerate(schritte):
        x, y = 12.5 + (i % 2) * 94, 41 + (i // 2) * 71
        s.form(f'<rect x="{x}" y="{y}" width="91" height="68" rx="4" fill="#fff" stroke="#111" stroke-width=".7"/>')
        s.form(f'<g transform="translate({x + 12} {y + 1.5})">{bild}</g>')
        s.form(f'<circle cx="{x + 7}" cy="{y + 7}" r="4.6" fill="#111"/>')
        s.text(x + 2.4, y + 4, 9.2, f"<b>{i + 1}</b>", 12, "text-align:center;color:#fff;line-height:1.2")
        s.text(x + 4, y + 43.5, 84, f"<b>{titel}.</b> {text}", 9.6, "line-height:1.36")
    s.text(12.5, 184.5, 185, "<b>Eure neun Klappen</b>", 15)
    s.text(
        12.5,
        192,
        185,
        "Jede Person baut <b>drei</b>, von jeder Farbe eine. Zu zweit nehmt ihr 1 bis 6, zu dritt alle neun.",
        10.5,
    )
    for i, (name, form, inhalt, farbe) in enumerate(KLAPPEN):
        x, y = 12.5 + (i // 2 % 3 if i < 6 else i - 6) * 62.6, 200 + (i % 2 if i < 6 else 2) * 26.3
        s.form(
            f'<rect x="{x}" y="{y}" width="60" height="24.3" rx="3" fill="{HELL[farbe]}" stroke="#111" stroke-width=".6"/>'
        )
        s.form(f'<circle cx="{x + 6.5}" cy="{y + 6.5}" r="4.3" fill="{farbe}"/>')
        s.text(x + 2.2, y + 3.6, 8.6, f"<b>{i + 1}</b>", 11.5, "text-align:center;color:#fff;line-height:1.2")
        s.text(x + 12.5, y + 2.4, 47, f"<b>{name}</b>", 10.4, "line-height:1.2")
        s.text(x + 12.5, y + 7.2, 46, f"{form}: {inhalt}", 8.8, "line-height:1.28")
    return s


# ---------- Seite 2: Titelschild und Zeichen ----------
def schild():
    s = Blatt()
    s.text(12.5, 9.5, 160, "<b>Titel und Zeichen</b>", 20, "line-height:1.2")
    s.text(
        12.5,
        19,
        185,
        "Klebt den Titel nur links auf die Tür, dann lässt sich das Lapbook noch öffnen. Jede Person sucht sich einen Vogel aus und klebt ihn auf <b>jede eigene Klappe</b>.",
        10.2,
    )
    s.schnitt("M16 36H194V86H16Z", HELL[BLAU])
    s.form('<rect x="20" y="40" width="170" height="42" rx="4" fill="#fff" stroke="#111" stroke-width=".5"/>')
    s.bild("taube", 158, 44, 30, 34)
    s.text(26, 43, 90, "Digitale Kommunikation", 12)
    s.linien(26, 68, 128, 1)
    s.text(26, 70.5, 128, "Euer Thema, groß und mit dickem Stift", 8.6, "color:#4b565c")
    for reihe, (tier, name) in enumerate((("pinguin", "Pinguin"), ("eule", "Uhu"), ("henne", "Henne"))):
        y = 108 + reihe * 38
        for i in range(5):
            x = 34 + i * 35.5
            s.kreis(x, y, 16, (HELL[GRUEN], HELL[BLAU], HELL[ROT])[reihe])
            s.bild(tier, x - 11, y - 12.8, 22, 25)
    s.text(12.5, 211, 185, "<b>Für die Rückseite:</b> Wer hat was gebaut?", 11.5)
    s.schnitt("M16 220H194V278H16Z")
    for i, tier in enumerate(("pinguin", "eule", "henne")):
        y = 224 + i * 17.6
        s.bild(tier, 20, y, 13, 14.7)
        s.text(37, y + 4, 40, "Name:", 11)
        s.linien(51, y + 10.5, 72, 1)
        s.text(128, y + 4, 20, "Klappen:", 11)
        s.linien(147, y + 10.5, 42, 1)
    return s


# ---------- Neun Klappen ----------
def briefumschlag():
    s = kopf(
        Blatt(),
        1,
        "Was ist das?",
        "Erkläre euer Thema in eigenen Worten.",
        GRUEN,
        "taube",
        [
            "Schneide das große Quadrat aus.",
            "Falte alle vier Ecken zur Mitte.",
            "Schreib innen in die Mitte deine Erklärung und in jede Ecke ein Stichwort dazu.",
            "Mal außen einen Briefumschlag mit eurer Frage, zum Beispiel „Was ist ein Messenger?“",
        ],
    )
    x, y, r = 105, 173, 92
    s.schnitt(f"M{x} {y - r}L{x + r} {y}L{x} {y + r}L{x - r} {y}Z", HELL[GRUEN])
    h = r / 2
    s.form(f'<rect x="{x - h}" y="{y - h}" width="{r}" height="{r}" fill="#fff"/>')
    s.falz(f"M{x - h} {y - h}h{r}v{r}h{-r}z")
    s.text(x - h + 5, y - h + 4, 82, "<b>Meine Erklärung</b>", 12)
    s.linien(x - h + 5, y - h + 21, 82, 8, 9)
    for dx, dy, b in ((0, -r + 27, 36), (0, r - 27, 36), (-r + 27, 0, 28), (r - 27, 0, 28)):
        s.text(x + dx - b / 2, y + dy - 9, b, "Stichwort:", 9.4, "text-align:center")
        s.linien(x + dx - b / 2, y + dy + 5, b, 1)
    s.text(12.5, 252, 52, "<b>Satzanfang:</b><br>„Mit … kann man …“<br>„Das Besondere daran ist, dass …“", 9.6)
    return s


def tasche():
    s = kopf(
        Blatt(),
        2,
        "Beispiele",
        "Stell vier bekannte Beispiele vor.",
        GRUEN,
        "rabe",
        [
            "Schneide die Tasche aus, falte die drei Klebestreifen nach hinten und kleb sie fest. Oben bleibt sie offen.",
            "Schneide die vier Karten aus und füll sie aus. Auf die Rückseite kannst du etwas zeichnen.",
            "Steck die Karten in die Tasche.",
        ],
    )
    s.kleben("M55 48L43 52V94L55 98Z").kleben("M155 48L167 52V94L155 98Z").kleben("M55 98H155L151 110H59Z")
    s.schnitt("M55 48H155V98H55Z", HELL[GRUEN])
    s.falz("M55 48V98H155V48")
    s.text(60, 57, 90, "<b>Bekannte Beispiele für</b>", 14, "text-align:center")
    s.linien(65, 79, 80, 1)
    for i in range(4):
        x, y = 13 + (i % 2) * 94, 124 + (i // 2) * 74
        s.schnitt(f"M{x} {y}h90v70h-90z")
        s.form(f'<path d="M{x} {y}h90v12h-90z" fill="{HELL[GRUEN]}" stroke="#111" stroke-width=".5"/>')
        s.text(x + 4, y + 3.4, 20, "<b>Name:</b>", 10.5)
        for j, (t, n) in enumerate((("Das kann man damit:", 2), ("Kosten:", 1), ("Erlaubt ab:", 1))):
            yy = y + (15, 38, 53)[j]
            s.text(x + 4, yy, 60, t, 9.6)
            if n == 2:
                s.linien(x + 4, yy + 12, 82, 2, 8)
            else:
                s.linien(x + 26, yy + 5.4, 60, 1)
    return s


def leporello():
    s = kopf(
        Blatt(297, 210),
        3,
        "Der Weg einer Nachricht",
        "So funktioniert euer Thema: Beschreibe Schritt für Schritt, was mit einer Nachricht passiert.",
        BLAU,
        "pinguin",
        [
            "Trag in jedes Feld den passenden Fachbegriff ein und schreib darunter, was dort bei <b>eurem Thema</b> passiert.",
            "Schneide den Streifen aus und falte ihn im Zickzack wie eine Ziehharmonika.",
            "Kleb nur den grauen Streifen fest. Schreib vorne den Titel drauf.",
        ],
    )
    x0, y, b, h = 30, 47, 50, 118
    s.kleben(f"M{x0} {y}H{x0 - 14}V{y + h}H{x0}Z")
    s.schnitt(f"M{x0} {y}h{5 * b}v{h}h{-5 * b}z")
    s.falz("".join(f"M{x0 + i * b} {y}v{h}" for i in range(5)))
    fragen = [
        "Wer schickt die Nachricht ab?",
        "Was macht das Gerät daraus?",
        "Welchen Weg nimmt sie?",
        "Was macht das Gerät am Ziel?",
        "Wer bekommt die Nachricht?",
    ]
    handy = lambda x, y: (
        f'<g transform="translate({x} {y})" stroke="#111" stroke-width=".7"><rect width="13" height="21" rx="2" fill="#11181b"/>'
        '<rect x="1.5" y="2.5" width="10" height="14.5" fill="#fff"/><circle cx="6.5" cy="19" r="1" fill="#fff" stroke="none"/>'
        '<path d="M3 6h2M6 6h1M8 6h2M3 9h1M5 9h2M8 9h2M3 12h2M6 12h1M8 12h1.5" stroke-width=".9"/></g>'
    )
    for i, frage in enumerate(fragen):
        x = x0 + i * b
        s.form(f'<path d="M{x + .4} {y + .4}h{b - .8}v25h{-(b - .8)}z" fill="{HELL[BLAU]}"/>')
        s.text(x + 4, y + 3, 42, f"<b>{i + 1}.</b> Fachbegriff:", 10)
        s.linien(x + 4, y + 20, 42, 1)
        if i == 0:
            s.bild("taube", x + 15, y + 28, 20, 23)
        elif i == 4:
            s.bild("pinguin", x + 15, y + 28, 20, 23)
        elif i == 2:
            s.form(
                f'<g transform="translate({x + 9} {y + 32})" fill="none" stroke="{BLAU}" stroke-width="1.3" stroke-linecap="round">'
                '<path d="M1 11q4-9 8 0t8 0 8 0"/><path d="M27 6l5 5-5 5" stroke="#111"/></g>'
            )
        else:
            s.form(handy(x + 18.5, y + 29))
        s.text(x + 4, y + 54, 43, frage, 9.4, "line-height:1.25")
        s.linien(x + 4, y + 69, 42, 6, 8.5)
    s.text(
        x0,
        172,
        235,
        "<b>Diese Fachbegriffe brauchst du,</b> aber nicht in dieser Reihenfolge: Kanal, Empfänger, Codierung, Sender, Decodierung",
        11,
    )
    s.text(x0, 180, 235, "Schau bei Nummer 3 genau hin: Gehört ein Server dazu? Wo wird die Nachricht gespeichert?", 10)
    return s


def bildschirm():
    s = kopf(
        Blatt(),
        4,
        "So ist es aufgebaut",
        "Was sieht man auf dem Bildschirm, und wozu ist es da?",
        BLAU,
        "adler",
        [
            "Zeichne in das leere Tablet, wie der Bildschirm aussieht. Einfache Formen genügen, bitte keine fremden Logos.",
            "Nummeriere fünf Teile und erklär sie in der Tabelle.",
            "Schneide das Blatt aus und falte es in der Mitte. Gestalte außen eine Titelseite.",
        ],
    )
    s.schnitt("M15 47H195V281H15Z")
    s.falz("M15 164H195")
    s.text(20, 50.5, 170, "<b>Das bedeuten die Nummern</b>", 12.5)
    y = 59
    s.form(f'<path d="M20 {y}h170v9h-170z" fill="{HELL[BLAU]}"/>')
    s.form(
        f'<path d="M20 {y}h170v99h-170zM32 {y}v99M86 {y}v99{"".join(f"M20 {y + 9 + i * 18}h170" for i in range(5))}" '
        'fill="none" stroke="#111" stroke-width=".4"/>'
    )
    for x, t in ((21.5, "Nr."), (34.5, "So heißt der Teil"), (88.5, "Dazu ist er da")):
        s.text(x, y + 2, 90, f"<b>{t}</b>", 9.8)
    for i in range(5):
        s.text(20, y + 14.5 + i * 18, 12, f"<b>{i + 1}</b>", 12, "text-align:center")
    s.form('<rect x="24" y="174" width="162" height="98" rx="7" fill="#c9d3d8" stroke="#111" stroke-width=".7"/>')
    s.form('<rect x="31" y="181" width="148" height="84" fill="#fff" stroke="#111" stroke-width=".5"/>')
    s.form('<circle cx="182.5" cy="223" r="1.6" fill="#fff"/>')
    return s


def tueren():
    s = kopf(
        Blatt(),
        5,
        "Vorteile und Nachteile",
        "Finde je drei und begründe sie mit einem Beispiel.",
        ROT,
        "kakadu",
        [
            "Schreib auf jede Tür ein Stichwort und in das Feld mit derselben Nummer die Begründung.",
            "Schneide beide Teile aus. Schneide die Türen an den dicken Linien ein, nicht am blauen Rand.",
            "Kleb das Türblatt an den grauen Streifen genau auf das andere Blatt.",
        ],
    )
    y, h = 47, 32
    s.kleben(f"M15 {y}H195V{y + 12 + 3 * h}H15Z")
    s.form(f'<path d="M25 {y + 12}H185V{y + 12 + 3 * h}H25Z" fill="#fff"/>')
    s.form(f'<path d="M15 {y}H195V{y + 12}H15Z" fill="{HELL[ROT]}" stroke="#111" stroke-width=".7"/>')
    s.text(25, y + 2.7, 80, "<b>Vorteile</b>", 14, "text-align:center")
    s.text(105, y + 2.7, 80, "<b>Nachteile</b>", 14, "text-align:center")
    s.schnitt(f"M105 {y + 12}V{y + 12 + 3 * h}" + "".join(f"M25 {y + 12 + i * h}H185" for i in range(4)), "none")
    s.falz(f"M25 {y + 12}V{y + 12 + 3 * h}M185 {y + 12}V{y + 12 + 3 * h}")
    for i in range(6):
        links = i % 2 == 0
        x, yy = (25 if links else 105), y + 12 + (i // 2) * h
        farbe = GRUEN if links else ROT
        s.form(f'<circle cx="{x + 11}" cy="{yy + 11}" r="6.5" fill="{farbe}"/>')
        s.form(
            f'<path d="M{x + 7.5} {yy + 11}h7{f"M{x + 11} {yy + 7.5}v7" if links else ""}" stroke="#fff" stroke-width="2" stroke-linecap="round"/>'
        )
        s.text(x + 20, yy + 7, 40, f"<b>{'Vorteil' if links else 'Nachteil'} {i // 2 + 1}</b>", 11)
        s.linien(x + 6, yy + 26.5, 68, 1)
    y = 167
    s.schnitt(f"M15 {y}H195V{y + 12 + 3 * h}H15Z")
    s.text(15, y + 3, 180, "Dieses Blatt kommt unter die Türen", 9, "text-align:center;color:#4b565c")
    for i in range(6):
        x, yy = (25 if i % 2 == 0 else 105), y + 12 + (i // 2) * h
        s.form(f'<path d="M{x} {yy}h80v{h}h-80z" fill="none" stroke="#111" stroke-width=".3"/>')
        s.text(
            x + 3, yy + 1.4, 74, f"{'Vorteil' if i % 2 == 0 else 'Nachteil'} {i // 2 + 1}, denn …", 8.6, "color:#4b565c"
        )
        s.linien(x + 3, yy + 13, 74, 3, 7.7)
    return s


def drehscheibe():
    fragen = [
        ("Früher", "Wie hat man das gemacht, bevor es das gab?"),
        ("Heute", "Wer benutzt es, wie oft und wofür?"),
        ("Schule und Beruf", "Wo braucht man es dort?"),
        ("Und ohne?", "Was wäre anders, wenn es das ab morgen nicht mehr gäbe?"),
    ]
    a = kopf(
        Blatt(),
        6,
        "Früher und heute",
        "Wie wichtig ist euer Thema in unserem Leben?",
        ROT,
        "hahn",
        [
            "Beantworte die vier Fragen auf dieser Scheibe. Bei „Heute“ hilft dir eine Zahl aus einer Studie.",
            "Schneide beide Scheiben aus. Aus der zweiten schneidest du auch das Fenster heraus.",
            "Steck sie in der Mitte mit einer Musterklammer zusammen.",
        ],
    )
    b = Blatt()
    x, y, r = 105, 166, 90
    a.kreis(x, y, r)
    a.form(f'<path d="M{x - r} {y}h{2 * r}M{x} {y - r}v{2 * r}" stroke="#111" stroke-width=".4"/>')
    for i, (titel, frage) in enumerate(fragen):
        # Im Uhrzeigersinn ab links oben. Jedes Feld ist ein Viertel, der Text steht dort, wo es breit genug ist
        links, oben = i in (0, 3), i in (0, 1)
        xx = x - 63 if links else x + 7
        yy = y - 62 if oben else y + 8
        a.text(xx, yy, 56, f"<b>{titel}</b>", 11.5, "line-height:1.2")
        a.text(xx, yy + 5.4, 56, frage, 8.8, "line-height:1.25")
        a.linien(xx, yy + 22, 56, 5, 8)
    a.loch(x, y)
    b.text(12.5, 12, 150, "<b>Zweite Scheibe zu Klappe 6</b>", 14)
    b.text(
        12.5, 20, 160, "Sie kommt oben drauf. Verziere sie, aber lass das Fenster frei und schneide es heraus.", 10.2
    )
    y = 150
    b.kreis(x, y, r, HELL[ROT])
    b.schnitt(f"M{x - 4} {y - 6}V{y - r + 4.5}A{r - 4.5} {r - 4.5} 0 0 0 {x - r + 4.5} {y - 6}Z")
    b.text(x - 62, y - 42, 54, "Fenster:<br>herausschneiden", 10, "text-align:center;color:#4b565c")
    b.text(x + 4, y - 52, 70, "<b>Früher und heute</b>", 17, "line-height:1.2")
    b.text(x - 58, y + 22, 116, "<b>Wie wichtig ist</b>", 14, "text-align:center")
    b.linien(x - 48, y + 45, 96, 1)
    b.text(x - 58, y + 49, 116, "<b>für uns?</b>", 14, "text-align:center")
    b.loch(x, y)
    return [a, b]


def faecher():
    s = kopf(
        Blatt(),
        7,
        "Wichtige Wörter",
        "Erkläre fünf Fachwörter, die man bei eurem Thema kennen muss.",
        GRUEN,
        "nachtigall",
        [
            "Schreib auf jeden Streifen ein Fachwort und erklär es so, dass es die ganze Klasse versteht.",
            "Schneide alle Streifen aus und stich das Loch durch.",
            "Leg sie übereinander, der Titel liegt oben, und steck eine Musterklammer durch. Nur den untersten Streifen festkleben.",
        ],
    )
    for i in range(6):
        y = 49 + i * 38.5
        s.schnitt(
            f"M31 {y}H190a5 5 0 0 1 5 5v24a5 5 0 0 1 -5 5H31a17 17 0 0 1 0 -34z", HELL[GRUEN] if i == 0 else "#fff"
        )
        s.loch(27, y + 17)
        if i == 0:
            s.text(42, y + 8, 146, "<b>Wichtige Wörter</b>", 19, "text-align:center;line-height:1.2")
            s.text(42, y + 19, 146, "zu unserem Thema", 12, "text-align:center")
        else:
            s.text(42, y + 4, 30, "<b>Fachwort:</b>", 10.5)
            s.linien(64, y + 10, 124, 1)
            s.text(42, y + 13.5, 30, "Es bedeutet:", 10.5)
            s.linien(66, y + 19.5, 122, 1)
            s.linien(42, y + 28, 146, 1)
    return s


def geheim():
    s = kopf(
        Blatt(),
        8,
        "Geheime Nachricht",
        "Verstecke ein Wort, das zu eurem Thema passt, im ASCII-Code.",
        BLAU,
        "toni",
        [
            "Such ein Wort mit fünf oder sechs Buchstaben, ohne Umlaute. Codiere jeden Buchstaben mit 8 Bit.",
            "Erkläre, wie man die Nachricht entschlüsselt.",
            "Schneide beide Teile aus und kleb den oberen am grauen Streifen auf den unteren. Außen auf den Deckel kommt der Titel.",
        ],
    )
    y = 48
    s.kleben(f"M15 {y}H195V{y + 10}H15Z")
    s.schnitt(f"M15 {y + 10}H195V{y + 112}H15Z", HELL[BLAU])
    s.falz(f"M15 {y + 10}H195")
    s.text(20, y + 13.5, 170, "<b>Knack den Code!</b>", 15)
    for i in range(6):
        x, yy = 22 + (i % 2) * 87, y + 25 + (i // 2) * 14
        s.text(x - 1, yy + 2.6, 8, f"<b>{i + 1}</b>", 11)
        s.form(f'<path d="M{x + 7} {yy}h72v11h-72z" fill="#fff" stroke="#111" stroke-width=".5"/>')
        s.form(
            f'<path d="{"".join(f"M{x + 7 + j * 9} {yy}v11" for j in range(1, 8))}" stroke="#111" stroke-width=".3"/>'
        )
    s.text(20, y + 69, 170, "<b>So geht es:</b> A hat die Nummer 65, B die 66 und so weiter.", 10.5)
    s.linien(20, y + 84, 170, 4, 8)
    y = 168
    s.schnitt(f"M15 {y}H195V{y + 112}H15Z")
    s.text(20, y + 12, 170, "<b>Lösung</b>", 15)
    s.form(f'<path d="M20 {y + 22}h34v33h-34z" fill="{HELL[BLAU]}"/>')
    s.form(
        f'<path d="M20 {y + 22}h170v33h-170z{"".join(f"M20 {y + 22 + i * 11}h170" for i in (1, 2))}'
        f'{"".join(f"M{54 + i * 22.667:.2f} {y + 22}v33" for i in range(6))}" fill="none" stroke="#111" stroke-width=".45"/>'
    )
    for i, t in enumerate(("Buchstabe Nr.", "Zahl", "Buchstabe")):
        s.text(22, y + 25 + i * 11, 32, f"<b>{t}</b>", 9.8)
    for i in range(6):
        s.text(54 + i * 22.667, y + 25, 22.6, str(i + 1), 10, "text-align:center")
    s.text(20, y + 60, 170, "Das Wort passt zu unserem Thema, weil …", 10.5)
    s.linien(20, y + 75, 170, 4, 9)
    return s


def treppe():
    s = kopf(
        Blatt(),
        9,
        "So schützt du dich",
        "Gib drei Tipps und begründe sie.",
        ROT,
        "kuckuck",
        [
            "Schreib unten auf jede Stufe einen Tipp und darüber, warum er wichtig ist.",
            "Schneide die vier Teile aus und leg sie nach der Größe übereinander, der Titel liegt oben.",
            "Hefte oder kleb sie nur am grauen Streifen zusammen. Jetzt kann man jede Stufe hochklappen.",
        ],
    )
    hoehen = [50, 84, 118, 152]
    orte = [(15, 48), (107, 48), (107, 140), (15, 106)]
    for i, (h, (x, y)) in enumerate(zip(hoehen, orte)):
        s.schnitt(f"M{x} {y}h88v{h}h-88z", HELL[ROT] if i == 0 else "#fff")
        s.kleben(f"M{x} {y}h88v9h-88z")
        if i == 0:
            s.text(x, y + 16, 88, "<b>So schützt<br>du dich</b>", 20, "text-align:center;line-height:1.2")
            continue
        s.form(f'<path d="M{x} {y + h - 34}h88v34h-88z" fill="{HELL[ROT]}" stroke="#111" stroke-width=".5"/>')
        s.text(x + 4, y + h - 31.5, 80, f"<b>Tipp {i}:</b>", 12)
        s.linien(x + 4, y + h - 16, 80, 2, 9.5)
        # Der Bereich darüber ist verdeckt, solange die Stufe davor unten liegt
        oben = hoehen[i - 1] - 34 if i > 1 else 9
        s.text(x + 4, y + oben + 2.5, 80, "Warum ist das wichtig?", 9.6)
        n = int((h - 34 - oben - 12) // 8)
        s.linien(x + 4, y + oben + 15, 80, max(3, n), 8)
        if i > 1:
            s.text(x + 4, y + 14, 80, "Dieser Teil liegt unter den anderen Stufen.", 8.6, "color:#4b565c")
    return s


# ---------- Letzte Seite: Quellen ----------
def quellen():
    s = Blatt()
    s.text(12.5, 9.5, 160, "<b>Unsere Quellen</b>", 20, "line-height:1.2")
    s.text(
        12.5,
        19,
        160,
        "Für die Rückseite des Lapbooks. Jede Person trägt ein, woher ihre Texte und Bilder kommen. Bei Bildern gehört die Lizenz dazu.",
        10.2,
    )
    s.bild("elster", 176, 7, 22, 25)
    s.schnitt("M12 36H198V282H12Z")
    X = [15, 30, 92, 145, 169, 195]
    y, h, n = 40, 20.8, 11
    s.form(f'<path d="M15 {y}h180v10h-180z" fill="{HELL[GRUEN]}"/>')
    s.form(
        f'<path d="M15 {y}h180v{10 + h * n}h-180z{"".join(f"M{x} {y}v{10 + h * n}" for x in X[1:-1])}'
        f'{"".join(f"M15 {y + 10 + i * h}h180" for i in range(n))}" fill="none" stroke="#111" stroke-width=".4"/>'
    )
    for x, bis, t in zip(X, X[1:], ("Klappe", "Titel, Seite oder Urheber", "Link", "gelesen am", "Lizenz")):
        eng = "letter-spacing:-.02em" if x == 15 else ""
        s.text(x + 1.5, y + 2.6, bis - x - 1.5, f"<b>{t}</b>", 9 if x == 15 else 9.6, eng)
    beispiel = (
        "4",
        "Beispiel: Bild „Tablet auf dem Tisch“ von Mia Berger",
        "beispiel.example/tablet",
        "14.01.",
        "CC BY 4.0",
    )
    for x, t, b in zip(X, beispiel, (12, 59, 50, 21, 24)):
        s.text(x + 1.5, y + 13.5, b, t, 9.2, "color:#1d5b10;font-weight:700;line-height:1.25")
    return s


BLAETTER = lambda: [
    anleitung(),
    schild(),
    briefumschlag(),
    tasche(),
    leporello(),
    bildschirm(),
    tueren(),
    *drehscheibe(),
    faecher(),
    geheim(),
    treppe(),
    quellen(),
]
CSS = f"""@font-face{{font-family:Pop;src:url(file://{SEITE}schriften/poppins.woff)}}@font-face{{font-family:Pop;font-weight:700;src:url(file://{SEITE}schriften/poppins-fett.woff)}}
@page{{size:A4;margin:0}}@page quer{{size:A4 landscape;margin:0}}*{{box-sizing:border-box}}body{{margin:0;font-family:Pop,sans-serif;color:#111;line-height:1.35;-webkit-print-color-adjust:exact}}
section{{position:relative;width:210mm;height:296.8mm;overflow:hidden;break-after:page}}section:last-child{{break-after:auto}}.quer{{page:quer;width:297mm;height:209.8mm}}
section>svg{{position:absolute;inset:0;width:100%}}section>div{{position:absolute}}
footer{{position:absolute;left:12.5mm;right:12.5mm;bottom:4mm;display:flex;justify-content:space-between;font-size:7.5pt;color:#444}}.zeichen{{display:flex;align-items:center;gap:1.5mm}}.zeichen svg{{width:9mm;margin-left:3mm}}.zeichen .k{{width:7mm}}"""

if __name__ == "__main__":
    nur = [int(a) for a in sys.argv[1:] if a.isdigit()]
    alle = BLAETTER()
    seiten = [s.html() for i, s in enumerate(alle, 1) if not nur or i in nur]
    with sync_playwright() as p:
        b = p.chromium.launch(
            executable_path="/usr/bin/google-chrome", args=["--no-sandbox", "--allow-file-access-from-files"]
        )
        g = b.new_page()
        open("/tmp/lapbook.html", "w").write(
            f'<!doctype html><html lang="de"><meta charset="utf-8"><title>Lapbook: Vorlagen zu Modul 1.4</title><style>{CSS}</style><body>{"".join(seiten)}</body></html>'
        )
        g.goto("file:///tmp/lapbook.html")
        g.wait_for_timeout(400)
        # Ragt ein Text aus der Seite oder in den Rand, den Drucker nicht bedrucken?
        for t in g.evaluate("""() => [...document.querySelectorAll('section')].flatMap((s, i) => {
                const r = s.getBoundingClientRect(), mm = r.width / (s.classList.contains('quer') ? 297 : 210);
                return [...s.querySelectorAll(':scope > div')].filter(d => {
                    const q = d.getBoundingClientRect();
                    return q.right > r.right - 8 * mm || q.bottom > r.bottom - 9 * mm || q.left < r.left + 7 * mm;
                }).map(d => `Seite ${i + 1}: ${d.textContent.slice(0, 50)}`);
            })"""):
            print("ACHTUNG", t)
        pdf = g.pdf(prefer_css_page_size=True, print_background=True)
        pdf = re.sub(rb"/(CreationDate|ModDate) \(D:\d{14}", rb"/\1 (D:20261230120000", pdf)
        ziel = "/tmp/lapbook-probe.pdf" if nur else ZIEL
        open(ziel, "wb").write(pdf)
        b.close()
    print(len(seiten), "Seiten,", len(pdf) // 1000, "kB", ziel)
