"""Rollenkarten zu Modul 1.8, Stunde 6 (Von-Neumann-Rechner) als PDF: arbeitsblaetter/IT-1-8-rollenkarten.pdf

Seite 1: Anleitung mit Aufbau und den beiden Programmen
Seite 2 und 3: sieben Rollen und der Befehlszähler
Seite 4: Nummern für die 16 Speicherzellen
Seite 5: Befehlskarten und Zahlenkarten
Die Befehle sind dieselben wie im Modellrechner (js/rechner/modell.js).
Aufruf im Ordner der Webseite: python3 erzeuger/rollenkarten-1-8.py"""

from playwright.sync_api import sync_playwright

from ort import *

U = server()
ZIEL = SEITE + "arbeitsblaetter/IT-1-8-rollenkarten.pdf"
B = "bilder/kabelsalat/"

# Name, Farbe, Bild, wer man ist, was man tut
ROLLEN = [
    (
        "Steuerwerk",
        "#cfe7f3",
        "t-cpu",
        "Du bist der Chef. Nur du darfst reden!",
        [
            "Schick den Bus zu der Zelle, auf die dein <b>Befehlszähler</b> zeigt. Er bringt dir den Befehl.",
            "Lies den Befehl laut vor.",
            "Sag dem Bus, <b>woher</b> und <b>wohin</b> er die Zahl bringen soll.",
            "Schieb den Zähler eins weiter und fang von vorne an. Bei STOPP ist Schluss.",
        ],
    ),
    (
        "Rechenwerk",
        "#cfe7f3",
        "z-chip",
        "Du kannst rechnen, dir aber nur eine einzige Zahl merken.",
        [
            "<b>LADE:</b> Streich deine alte Zahl durch und schreib die neue auf.",
            "<b>ADDIERE:</b> Zähl die neue Zahl dazu. Das Ergebnis ist jetzt deine Zahl.",
            "<b>SPEICHERE:</b> Schreib deine Zahl auf einen Zettel und gib ihn dem Bus.",
        ],
    ),
    (
        "Speicherwerk 1",
        "#fff1c9",
        "t-ram",
        "Dir gehören die Zellen 1 bis 8. Dort liegt das Programm.",
        [
            "Leg die Befehlskarten der Reihe nach in deine Zellen.",
            "Kommt der Bus, zeigst du ihm die Karte. Er merkt sie sich oder schreibt sie ab.",
            "Das Original <b>bleibt liegen</b>.",
        ],
    ),
    (
        "Speicherwerk 2",
        "#fff1c9",
        "t-ram",
        "Dir gehören die Zellen 9 bis 16. Dort liegen die Zahlen.",
        [
            "Bringt der Bus eine Zahl, leg sie in die Zelle, die er nennt. Lag dort schon eine, nimm die alte weg.",
            "Holt der Bus eine Zahl, schreib sie ihm ab. Das Original <b>bleibt liegen</b>.",
        ],
    ),
    (
        "Bus",
        "#dfe5e8",
        "k-usb",
        "Du bringst Befehle und Zahlen von einem zum anderen.",
        [
            "Geh nur los, wenn das Steuerwerk es sagt.",
            "Trag immer nur <b>eine</b> Sache auf einmal.",
            "Du denkst nicht mit und verrätst nichts.",
        ],
    ),
    (
        "Eingabewerk",
        "#d9f0cf",
        "tastatur",
        "Du bringst Zahlen von draußen in den Computer.",
        [
            "Nimm am Anfang die Zahlenkarten für euer Programm und leg sie als Stapel vor dich. Bei Programm A liegt die 12 oben.",
            "<b>LIES:</b> Gib dem Bus die oberste Karte.",
        ],
    ),
    (
        "Ausgabewerk",
        "#f8d3cf",
        "monitor",
        "Du zeigst das Ergebnis.",
        [
            "<b>ZEIGE:</b> Der Bus bringt dir eine Zahl. Schreib sie groß an die Tafel oder halte sie hoch.",
            "Davor sagst du kein Wort.",
        ],
    ),
]
A = ["LIES 9", "LIES 10", "LADE 9", "ADDIERE 10", "SPEICHERE 11", "ZEIGE 11", "STOPP"]
P = ["LIES 9", "LADE 9", "ADDIERE 9", "SPEICHERE 10", "ADDIERE 10", "SPEICHERE 11", "ZEIGE 11", "STOPP"]
ZAHLEN = {"A": ["12", "30"], "B": ["5"]}


def karte(rolle):
    name, farbe, bild, wer, tut = rolle
    schritte = "".join(f"<li>{t}</li>" for t in tut)
    feld = '<p class="merk">Meine Zahl:</p>' if name == "Rechenwerk" else ""
    return f'<article style="--k:{farbe}"><header><h2>{name}</h2><img src="{B}{bild}.svg" alt=""></header><p class="wer">{wer}</p><ol>{schritte}</ol>{feld}</article>'


zaehler = (
    '<article style="--k:#cfe7f3"><header><h2>Befehlszähler</h2><img src="'
    + B
    + 'z-uhr.svg" alt=""></header><p class="wer">Er gehört dem Steuerwerk. Steck eine Büroklammer an die Nummer der nächsten Zelle.</p><div class="zaehler">'
    + "".join(f"<b>{i}</b>" for i in range(1, 9))
    + "</div></article>"
)
befehl = lambda t, p: f'<div class="b {p}"><small>Programm {p}</small><b>{t}</b></div>'
liste = lambda L: "<ol>" + "".join(f"<li>{t}</li>" for t in L) + "</ol>"
rollen = [karte(r) for r in ROLLEN] + [zaehler]

with sync_playwright() as p:
    b = p.chromium.launch(executable_path="/usr/bin/google-chrome", args=["--no-sandbox"])
    g = b.new_page(viewport={"width": 1366, "height": 768})
    g.route("https://**", lambda r: r.abort())
    html = f"""<!DOCTYPE html><html lang="de"><head><meta charset="utf-8"><title>Rollenkarten: Wir sind ein Computer</title><base href="{U}"><link rel="stylesheet" href="css/grundlagen.css"><style>
    @page{{size:A4;margin:0}}
    *{{-webkit-print-color-adjust:exact;print-color-adjust:exact}}
    body{{display:block;font-size:11pt;line-height:1.4;color:#11181b}}
    section{{position:relative;width:210mm;height:296.5mm;padding:12mm;overflow:hidden;break-after:page}} section:last-child{{break-after:auto}}
    .kopf{{display:flex;align-items:center;justify-content:space-between;height:36mm;margin:-12mm -12mm 7mm;padding:0 12mm;background:#2c7a16;color:#fff}}
    .kopf h1{{font-size:28pt;line-height:1.1}} .kopf p{{font-size:12pt;margin-top:1mm}} .kopf img{{height:33mm;margin-bottom:-3mm}}
    h2{{font-size:15pt;margin:0 0 2mm;line-height:1.2}}
    .oben{{display:grid;grid-template-columns:1fr 1.15fr;gap:8mm;align-items:start}} .oben img{{width:100%}}
    .oben ol,.oben ul{{margin:0;padding-left:6mm}} .oben li{{margin-bottom:1.8mm}}
    .programme{{display:grid;grid-template-columns:1fr 1fr;gap:8mm;margin-top:7mm}} .programme div{{padding:5mm 7mm;border:.8mm solid #11181b;border-radius:4mm}}
    .programme .A{{background:#e6f5df}} .programme .B{{background:#dcedf5}} .programme ol{{margin:0;padding-left:7mm;font-weight:700}} .programme p{{margin:0 0 2mm}}
    .kontrolle{{margin-top:7mm;padding:4mm 7mm;border:.6mm dashed #7b868b;border-radius:4mm;font-size:10pt}}
    .karten{{display:grid;grid-template-columns:1fr 1fr;grid-template-rows:1fr 1fr;height:100%;border:.3mm dashed #7b868b}}
    article{{display:flex;flex-direction:column;padding:6mm;border:.3mm dashed #7b868b}}
    article header{{display:flex;align-items:center;justify-content:space-between;margin:0;padding:3mm 5mm;border:.8mm solid #11181b;border-radius:4mm;background:var(--k);color:#11181b}}
    article h2{{margin:0;font-size:18pt}} article header img{{width:19mm;height:17mm;object-fit:contain}}
    .wer{{margin:4mm 0 3mm;font-size:12.5pt;font-weight:700;line-height:1.3}} article ol{{margin:0;padding-left:6mm;font-size:11.5pt}} article li{{margin-bottom:2mm}}
    .merk{{margin:auto 0 0;padding:3mm 4mm 15mm;border:.6mm solid #11181b;border-radius:3mm;font-weight:700}}
    .zaehler{{display:grid;grid-template-columns:repeat(8,1fr);margin-top:auto;border:.8mm solid #11181b;border-radius:3mm;overflow:hidden}} .zaehler b{{padding:7mm 0;font-size:19pt;text-align:center}} .zaehler b+b{{border-left:.5mm solid #11181b}}
    .zellen{{display:grid;grid-template-columns:repeat(4,1fr);grid-template-rows:repeat(4,1fr);height:100%}} .zellen div{{display:grid;place-items:center;align-content:center;border:.3mm dashed #7b868b;font-size:12pt;font-weight:700}} .zellen b{{display:block;font-size:52pt;line-height:1.1}}
    .zellen .prog{{background:#fff8e2}}
    .befehle{{display:grid;grid-template-columns:repeat(3,1fr);grid-template-rows:repeat(7,1fr);height:100%}} .b{{display:grid;place-items:center;align-content:center;gap:1mm;border:.3mm dashed #7b868b}} .b b{{font-size:19pt;line-height:1.1;white-space:nowrap}} .b small{{font-size:9.5pt}}
    .b.A{{background:#e6f5df}} .b.B{{background:#dcedf5}} .b.zahl b{{font-size:34pt}}
    </style></head><body>
    <section><div class="kopf"><div><h1>Wir sind ein Computer</h1><p>Rollenspiel für sieben Personen, etwa 10 Minuten</p></div><img src="{B}heinz.svg" alt=""></div>
    <div class="oben"><div><h2>So baut ihr auf</h2><ol><li>Karten ausschneiden (Seite 2 bis 5).</li><li>Legt die Nummern der Speicherzellen in zwei Reihen auf den Boden: 1 bis 8 und 9 bis 16.</li><li>Verteilt die sieben Rollen. Jeder liest seine Karte und tut <b>nur</b>, was darauf steht.</li><li>Legt die Befehle von Programm A in die Zellen 1 bis 7. Das Eingabewerk nimmt die Zahlen 12 und 30.</li><li>Das Steuerwerk fängt an. Ihr braucht Zettel und Stifte zum Abschreiben.</li></ol></div><img src="{B}modell.svg" alt="Bauplan mit Speicherwerk, Bus, Eingabewerk, Prozessor und Ausgabewerk"></div>
    <div class="programme"><div class="A"><h2>Programm A</h2><p>Eingabe: 12, dann 30</p>{liste(A)}</div><div class="B"><h2>Programm B</h2><p>Eingabe: 5</p>{liste(P)}</div></div>
    <p class="kontrolle"><b>Zur Kontrolle, erst nach dem Spiel lesen:</b> Programm A zählt die beiden Zahlen zusammen und zeigt 42. Programm B verdoppelt zweimal und zeigt 20. Wie oft musste der Bus laufen? Bei A sind es 13 Wege: sieben für die Befehle, sechs für die Zahlen.</p></section>
    <section><div class="karten">{"".join(rollen[:4])}</div></section>
    <section><div class="karten">{"".join(rollen[4:])}</div></section>
    <section><div class="zellen">{"".join(f'<div class="{"prog" if i < 9 else ""}">Zelle<b>{i}</b></div>' for i in range(1, 17))}</div></section>
    <section><div class="befehle">{"".join(befehl(t, "A") for t in A)}{"".join(befehl(t, "B") for t in P)}{"".join(f'<div class="b zahl {k}"><small>Eingabe für Programm {k}</small><b>{z}</b></div>' for k, L in ZAHLEN.items() for z in L)}{'<div class="b"><small>für euer eigenes Programm</small><b>&nbsp;</b></div>' * 3}</div></section>
    </body></html>"""
    g.route(U + "rollenkarten.html", lambda r: r.fulfill(body=html, content_type="text/html; charset=utf-8"))
    g.goto(U + "rollenkarten.html")
    g.wait_for_timeout(700)
    zu_lang = g.evaluate(
        "[...document.querySelectorAll('section,article,.b')].map(s => s.scrollHeight - s.clientHeight)"
    )
    g.pdf(path=ZIEL, prefer_css_page_size=True, print_background=True)
    b.close()
print("fertig" if max(zu_lang) <= 1 else f"Achtung, etwas ist zu voll: {zu_lang}")
