"""Spickzettel für Modul 2.5.1 (Meer Netz!) zum Ausdrucken, A4 hoch, am besten beidseitig.

Aufruf im Ordner der Webseite: python3 erzeuger/blaetter-2-5-1.py

Ergebnis:
  arbeitsblaetter/IT-2-5-1-spickzettel.pdf   Seite 1: Kabel und Funk, Geräte, Topologien, Tempo, IP-Adresse und Netzmaske
                                             Seite 2: Gateway, Dienste, Schichten, TCP und UDP, Befehle, Fehlersuche
Aussehen und Helfer kommen aus blaetter-2-2-1.py, die Gerätebilder zeichnet js/netz/bilder.js wie im Netzlabor.
"""

import importlib.util
from pathlib import Path

from ort import SEITE

_s = importlib.util.spec_from_file_location("spickzettel221", Path(__file__).with_name("blaetter-2-2-1.py"))
_m = importlib.util.module_from_spec(_s)
_s.loader.exec_module(_m)
drucke, fuss, kopf, tabelle = (getattr(_m, n) for n in ("drucke", "fuss", "kopf", "tabelle"))

c = lambda t: f"<code>{t}</code>"
bild = (
    lambda n, h: f'<img src="file://{SEITE}bilder/netz/{n}.svg" alt="" style="height:{h}mm;display:block;margin:0 auto">'
)

GERAETE = [
    ("pc", "Endgerät", "PC, Laptop, Tablet, Drucker, Server: Hier sitzt jemand, oder hier wird etwas angeboten."),
    ("switch", "Switch", "verbindet Geräte in <b>einem</b> Netz. Er liest MAC-Adressen und merkt sich, wer wo steckt."),
    ("router", "Router", "verbindet <b>verschiedene</b> Netze. Er liest IP-Adressen und kennt den Weg."),
    ("ap", "Access Point", "bringt Geräte per WLAN ins Netz."),
]
MEDIEN = [
    ("Kupferkabel", "elektrische Signale", "höchstens 100 m", "günstig, zuverlässig, für feste Plätze"),
    ("Glasfaser", "Licht", "viele Kilometer", "sehr schnell, stört sich nicht an Strom"),
    ("Funk (WLAN)", "Funkwellen", "im Haus etwa 30 m", "beweglich, aber alle teilen sich den Sender"),
]
MASKEN = [
    ("255.0.0.0", "/8", "10 | 1.2.3", "16 777 214"),
    ("255.255.0.0", "/16", "172.16 | 4.20", "65 534"),
    ("255.255.255.0", "/24", "192.168.1 | 10", "254"),
]
DIENSTE = [
    ("DHCP", "verteilt IP-Adressen automatisch: <b>D</b>iscover, <b>O</b>ffer, <b>R</b>equest, <b>A</b>ck", "67"),
    ("DNS", "übersetzt Namen in IP-Adressen, wie eine Auskunft", "53"),
    ("HTTP, HTTPS", "holt Webseiten. Mit dem S ist das Gespräch verschlüsselt.", "80, 443"),
    ("SMTP", "verschickt E-Mails", "25"),
    ("IMAP, POP3", "holt E-Mails ab. IMAP lässt sie auf dem Server liegen.", "143, 110"),
]
BEFEHLE = [
    ("ping 192.168.1.11", "Antwortet dieses Gerät?"),
    ("tracert 10.0.0.5", "Über welche Router geht es?"),
    ("ipconfig", "meine Adresse, Maske, Gateway"),
    ("ipconfig /all", "dazu MAC, DHCP- und DNS-Server"),
    ("ipconfig /renew", "neue Adresse vom DHCP-Server"),
    ("arp -a", "bekannte MAC-Adressen"),
    ("nslookup www.watt.riff", "IP-Adresse zum Namen"),
    ("help", "zeigt alle Befehle im Netzlabor"),
]
SUCHE = [
    ("1", "Kabel, WLAN", "Leuchten die Lämpchen?"),
    ("2", "Eigene Adresse", "ipconfig. 169.254 vorn heißt: Kein DHCP-Server hat geantwortet."),
    ("3", "Nachbar", "ping auf ein Gerät im eigenen Netz"),
    ("4", "Gateway", "ping auf den Router, dann weiter"),
    ("5", "Name", "Nummer geht, Name nicht? Dann ist es das DNS."),
    ("6", "Dienst", "Läuft das Programm auf dem Server?"),
]


def seite_1(P):
    geraete = "".join(
        f'<div style="display:grid;grid-template-columns:15mm 1fr;gap:2.5mm;align-items:center"><div>{p}</div><p><b>{n}</b> {t}</p></div>'
        for p, (_, n, t) in zip(P, GERAETE)
    )
    zahl = (
        lambda t, f: f'<b style="display:inline-block;min-width:13mm;padding:.6mm 1mm;border-radius:1mm;text-align:center;background:{f};font:700 11pt Liberation Mono,monospace">{t}</b>'
    )
    reihe = (
        lambda a, n, was: "".join(
            zahl(x, "#ffe17a" if i < n else "#cfe8ff") + (" " if i < 3 else "") for i, x in enumerate(a.split("."))
        )
        + f' <span style="margin-left:2mm">{was}</span>'
    )
    return f"""<section>{kopf("Annettes Spickzettel", "Kabel, Geräte und Adressen", "annette", "b")}
<div><h2>Worüber reisen die Daten?</h2>{tabelle(("Medium", "Signal", "Reichweite", "Gut zu wissen"), MEDIEN, (30, 36, 36, None))}</div>
<div class="karte blau"><h2>Wer macht was?</h2><div style="display:grid;grid-template-columns:1fr 1fr;gap:2mm 6mm">{geraete}</div></div>
<div class="karte"><h2>Baupläne (Topologien)</h2><div style="display:grid;grid-template-columns:84mm 1fr;gap:5mm;align-items:center">{bild("topologien", 46)}<ul style="margin:0;padding-left:4mm"><li><b>Stern:</b> Ein kaputtes Kabel trifft nur ein Gerät. Fällt der Switch aus, steht alles.</li><li><b>Baum:</b> mehrere Sterne zusammen, wie in der Schule</li><li><b>Ring:</b> Reißt ein Kabel, geht es andersherum weiter.</li><li><b>Bus:</b> Ein Bruch legt alle lahm.</li><li><b>Vermascht:</b> sehr sicher, aber viele Kabel. Bei n Geräten n · (n − 1) : 2</li></ul></div></div>
<div class="karte gelb"><h2>Wie lange dauert ein Download?</h2><p><b>Mbit/s durch 8 ergibt MB pro Sekunde.</b> Beispiel: 250 MB mit 100 Mbit/s. 100 : 8 = 12,5 MB in einer Sekunde, also 250 : 12,5 = <b>20 Sekunden</b>.</p><p style="margin-top:1mm">Es zählt immer die <b>engste Stelle</b>. In Wirklichkeit dauert es etwas länger: Der Durchsatz ist kleiner als die Übertragungsrate.</p></div>
<div class="karte"><h2>IP-Adresse und Netzmaske</h2><div style="display:grid;grid-template-columns:1fr 1fr;gap:5mm"><div style="display:grid;gap:1.4mm"><p>{reihe("192.168.1.10", 3, "Adresse")}</p><p>{reihe("255.255.255.0", 3, "Maske")}</p><p>255 heißt: gehört zum <b>Netz</b>. 0 heißt: gehört zum <b>Gerät</b>.</p></div><p>Stimmt der Netzteil überein, reden zwei Geräte <b>direkt</b>. Sonst brauchen sie einen Router.<br><b>Nicht erlaubt</b> für Geräte: hinten alles 0 (Netzadresse) und hinten alles 255 (Broadcast, geht an alle).</p></div>
<div style="margin-top:2mm">{tabelle(("Maske", "kurz", "Beispiel Netz | Gerät", "So viele Geräte"), MASKEN, (42, 20, 56, None))}</div>
<p style="margin-top:1.6mm"><b>Private Adressen</b> für zu Hause und die Schule: 10.… &nbsp; 172.16 bis 172.31 &nbsp; 192.168.…</p></div>
{fuss("2.5.1")}</section>"""


def seite_2():
    return f"""<section>{kopf("Ruths Spickzettel", "Wege, Dienste und Störungen", "ruth")}
<div class="zwei"><div class="karte"><h2>Standardgateway</h2><p>Die Adresse des Routers <b>in meinem eigenen Netz</b>. Dorthin schickt mein Gerät alles, was in ein fremdes Netz soll. Auch der Rückweg braucht ein Gateway!</p><p style="margin-top:1mm"><b>TTL:</b> Jeder Router zieht 1 ab. Bei 0 wird das Paket weggeworfen.</p></div>
<div class="karte"><h2>MAC-Adresse</h2><p>Der feste Name der Netzwerkkarte, 48 Bit, zum Beispiel {c("02-4D-45-45-52-0A")}. Sie gilt nur bis zum nächsten Gerät.</p><p style="margin-top:1mm"><b>ARP</b> fragt alle im Netz: „Wer hat 192.168.1.11?“ und bekommt die MAC-Adresse.</p></div></div>
<div><h2>Dienste und ihre Ports</h2>{tabelle(("Dienst", "Aufgabe", "Port"), DIENSTE, (30, None, 22))}</div>
<div class="karte blau"><h2>Umschlag im Umschlag: die vier Schichten</h2><div style="display:grid;grid-template-columns:88mm 1fr;gap:5mm;align-items:center">{bild("schichten", 31)}<div><p>Beim Sender packt jede Schicht einen Umschlag darum. Der Empfänger packt von außen nach innen aus.</p><p style="margin-top:1.4mm"><b>TCP</b> nummeriert, wartet auf Quittungen und schickt Verlorenes noch einmal: Dateien, Webseiten, Mails.<br><b>UDP</b> schickt einfach los: Videoanruf, Online-Spiel, DNS.</p></div></div></div>
<div class="zwei"><div class="karte gelb"><h2>Was passiert bei www.…?</h2><ol><li><b>DNS:</b> Name wird zur IP-Adresse</li><li><b>TCP:</b> Verbindung aufbauen (SYN, SYN ACK, ACK)</li><li><b>HTTP:</b> {c("GET /")} bittet um die Seite</li><li><b>Antwort:</b> {c("200 OK")} und die Seite</li></ol></div>
<div class="karte gelb"><h2>Antworten des Webservers</h2><p>{c("200")} alles gut<br>{c("403")} Zutritt verboten<br>{c("404")} Seite gibt es nicht<br>{c("500")} Der Server hat selbst einen Fehler.</p></div></div>
<div><h2>Befehle (Windows-Taste, cmd, Enter)</h2><div class="tasten">{"".join(f"<div>{c(a)}<span>{b}</span></div>" for a, b in BEFEHLE)}</div></div>
<div class="karte rot"><h2>Störungsdienst: von unten nach oben</h2><div style="display:grid;grid-template-columns:1fr 1fr;grid-template-rows:repeat(3,auto);grid-auto-flow:column;gap:1mm 6mm">{"".join(f'<p style="display:grid;grid-template-columns:5mm 1fr"><b>{a}</b><span><b>{b}:</b> {x}</span></p>' for a, b, x in SUCHE)}</div><p style="margin-top:1.4mm"><b>Erst prüfen, dann ändern.</b> Und immer nur eine Sache auf einmal.</p></div>
{fuss("2.5.1")}</section>"""


if __name__ == "__main__":
    drucke(
        "IT-2-5-1-spickzettel",
        "Modul 2.5.1: Spickzettel",
        lambda P: seite_1(P) + seite_2(),
        2,
        [f"async () => {{ await NETZSTAND.lade(); return NETZ.symbol('{g}') }}" for g, *_ in GERAETE],
    )
