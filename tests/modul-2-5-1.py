"""Modul 2.5.1 (Meer Netz!): prüft Zeiten, Tipps und Angaben, rechnet jede Aufgabe im Netzlabor mit ihrer loesung nach, löst
danach alle Labore von Hand mit Maus und Tastatur und spielt alle Spiele durch, jedes zuerst mit einem Fehler und dann richtig.
Die Simulation selbst prüft netz.js, Übersicht, Code und Urkunde prüft geschichten.py. Dauert etwa drei Minuten.

python3 tests/modul-2-5-1.py             alles
python3 tests/modul-2-5-1.py 5 9         nur die Labore und Spiele in Kapitel 5 und 9
python3 tests/modul-2-5-1.py texte       nur Zeiten, Tipps und Angaben
python3 tests/modul-2-5-1.py labor       nur die Labore
python3 tests/modul-2-5-1.py spiele      nur die Spiele
python3 tests/modul-2-5-1.py frei        nur die Seite netzlabor.html
python3 tests/modul-2-5-1.py bilder 5    dazu Bilder vom Anfang, aus der Mitte und vom Ende in /tmp/w/m251/spiele
python3 tests/modul-2-5-1.py 1024x690    anderer Bildschirm
"""

import ipaddress
import os
import re
import sys

from playwright.sync_api import sync_playwright

from excelhilfe import Spielhand, angaben, pr, spiele, zahl
from seite import *

WAS = sys.argv[1:]
BILDER = "bilder" in WAS
KAPITEL = [int(x) for x in WAS if x.isdigit()] or list(range(1, 15))
B, H = next((map(int, x.split("x")) for x in WAS if re.fullmatch(r"\d+x\d+", x)), (1366, 768))
ALLES = ["texte", "labor", "spiele", "frei"]
TEILE = [t for t in ALLES if t in WAS] or (ALLES[:3] if any(x.isdigit() for x in WAS) else ALLES)
ORT = "/tmp/w/m251/spiele"
os.makedirs(ORT, exist_ok=True)

# Was für alle Module gilt, prüft angaben() in excelhilfe.py. Hier stehen die Spiele und Labore dieses Moduls
SPIELE = r"""(s, klag, wo) => {
  const d = s.daten || {};
  const genau1 = (L, was) => L.filter(x => x[0] == "*").length == 1 || klag(wo, was + ": nicht genau eine richtige Antwort");
  if (s.name == "aderspiel") d.runden.filter(r => r.art == "tester").forEach((r, n) => genau1(r.wahl, "Kabeltest " + (n + 1)));
  if (s.name == "umschlag") d.stufen.forEach((r, n) => genau1(r.wahl, "Stufe " + (n + 1)));
  if (s.name == "engpass") d.runden.forEach((r, n) => {
    const M = r.strecken.map(x => x[1]), m = Math.min(...M);
    M.filter(x => x == m).length == 1 || klag(wo, "Runde " + (n + 1) + ": zwei Strecken sind gleich eng");
  });
  if (s.name == "duswitch") d.pakete.forEach((r, n) => r.von == r.an && klag(wo, "Paket " + (n + 1) + " geht an sich selbst"));
}"""

LABORE = r"""async () => {
  await NETZSTAND.lade();
  const klagen = [];
  for (const [i, k] of THEMEN.i251.kapitel.entries()) for (const [j, s] of k.schritte.entries()) if (s.art == "netz") {
    const wo = (i + 1) + "/" + (j + 1) + " " + s.titel;
    const el = document.createElement("div");
    el.className = "nl";
    document.body.append(el);
    try {
      s.ziele.forEach((z, n) => {
        if (!z.t) klagen.push(wo + ": Auftrag " + (n + 1) + " hat keinen Text");
        if (z.frage && z.frage.filter(x => x[0] == "*").length != 1) klagen.push(wo + ": Frage " + (n + 1) + " braucht genau eine richtige Antwort");
      });
      NETZLABOR(el, s, {});
      el.labor.n.laufeAus();
      const stand = () => s.ziele.map((z, n) => NETZ.erledigt(el.labor.n, z, n, el.labor.antworten) || !!el.labor.antworten["b" + n]);
      stand().forEach((ok, n) => ok && klagen.push(wo + ": Auftrag " + (n + 1) + " ist schon am Anfang erledigt"));
      el.loese(true);
      stand().forEach((ok, n) => ok || klagen.push(wo + ": Die Lösung erfüllt Auftrag " + (n + 1) + " nicht"));
      const namen = el.labor.n.geraete.map(g => g.name);
      if (new Set(namen).size != namen.length) klagen.push(wo + ": zwei Geräte heißen gleich");
    } catch (e) {
      klagen.push(wo + ": " + e.message);
    }
    el.remove();
  }
  // Der Browser merkt sich angefangene Netze. Passt eines nicht mehr zur Aufgabe, muss das Labor trotzdem aufgehen
  const s = THEMEN.i251.kapitel[0].schritte.find(s => s.art == "netz");
  const gut = { j: JSON.parse(JSON.stringify(s.netz)), antworten: {}, getan: [], gezeigt: false };
  const alte = { leer: {}, "ohne Netz": { j: null }, "unbekanntes Gerät": { j: { v: 1, g: [{ id: "x", art: "fax", x: 5, y: 5 }], k: [] } },
    "Kabel ins Nichts": { j: { v: 1, g: [], k: [{ von: "a", zu: "b", vp: 0, zp: 0 }] } }, "ohne Angaben": { j: gut.j } };
  for (const [name, alt] of Object.entries(alte)) {
    const el = document.createElement("div");
    el.className = "nl";
    document.body.append(el);
    NETZSTAND.netz.probe = alt;
    try {
      NETZLABOR(el, s, { ort: "probe" });
      if (!el.labor.n.geraete.length) klagen.push("gemerktes Netz (" + name + "): Das Labor ist leer");
    } catch (e) {
      klagen.push("gemerktes Netz (" + name + "): " + e.message);
    }
    el.remove();
  }
  delete NETZSTAND.netz.probe;
  return klagen;
}"""


class Labor:
    """Bedient das Netzlabor so wie jemand vor dem Bildschirm"""

    def __init__(self, s, wo):
        self.s, self.wo = s, wo
        self.g = s.locator(".folie:not([hidden]) .nl")
        self.g.locator("[data-tempo]").select_option("12")

    def js(self, t, *a):
        return self.s.evaluate(
            "a => { const el = document.querySelector('.folie:not([hidden]) .nl'), L = el.labor, n = L.n; " + t + " }",
            a,
        )

    def ruhe(self):
        """Warten, bis kein Paket mehr unterwegs ist"""
        for _ in range(160):
            self.s.wait_for_timeout(50)
            if self.js("return !n.schlange.length && !el.querySelector('.laeuft')"):
                self.s.wait_for_timeout(80)
                return
        pr(self.wo + ": kommt zur Ruhe", False)

    def hin(self):
        """Auf dem Handy liegt die Zeichenfläche oft außerhalb des Bildschirms"""
        self.js(
            "const r = el.querySelector('.nl-flaeche').getBoundingClientRect(); if (r.top < 60 || r.bottom > innerHeight - 70) scrollBy(0, r.top - 90); return 0"
        )

    def punkt(self, name):
        self.hin()
        return self.js(
            "const e = el.querySelector(`[data-id='${n.g(a[0]).id}']`).getScreenCTM(); return [e.e, e.f]", name
        )

    def tippe(self, name):
        self.s.mouse.click(*self.punkt(name))

    def werkzeug(self, w):
        self.g.locator(f'[data-w="{w}"]').click()

    def kabel(self, a, b, art="kabel", port=None):
        self.werkzeug(art)
        self.tippe(a)
        self.tippe(b)
        if port is not None:
            self.g.locator(f'.nl-ports [data-p="{port - 1}"]').click()
        self.werkzeug("zeigen")

    def am_kabel(self, a, b):
        """Auf die Mitte eines Kabels tippen"""
        self.hin()
        x = self.js(
            "const [x, y] = a.map(t => n.g(t).id); const i = n.kabel.findIndex(k => (k.von == x && k.zu == y) || (k.von == y && k.zu == x));"
            "const p = el.querySelector(`.nl-k[data-k='${i}'] .nl-hof`), m = p.getScreenCTM(), q = p.getPointAtLength(p.getTotalLength() * 0.6); return [m.a * q.x + m.e, m.d * q.y + m.f]",
            a,
            b,
        )
        self.s.mouse.click(*x)

    def weg(self, a, b):
        self.werkzeug("weg")
        self.am_kabel(a, b)
        self.werkzeug("zeigen")

    def neu(self, art, x=None, y=None):
        """Ein neues Gerät antippen und an seinen Platz schieben"""
        self.g.locator(f'[data-neu="{art}"]').click()
        name = self.js("return n.geraete.at(-1).name")
        if x is not None:
            self.schiebe(name, x, y)
        return name

    def schiebe(self, name, x, y):
        von = self.punkt(name)
        m = self.js("const m = el.querySelector('.nl-flaeche > svg').getScreenCTM(); return [m.a, m.d, m.e, m.f]")
        self.s.mouse.move(*von)
        self.s.mouse.down()
        self.s.mouse.move(m[0] * x + m[2], m[1] * y + m[3], steps=6)
        self.s.mouse.up()

    def reiter(self, name, r=None):
        """Gerät öffnen und den Reiter wählen"""
        if self.js("return n.g(L.wahl)?.name") != name:
            self.tippe(name)
        if r and self.g.locator(".nl-reiter button").count():
            self.g.locator(".nl-reiter").get_by_role("button", name=r, exact=True).click()

    def feld(self, f, wert):
        e = self.g.locator(f'.nl-inhalt [data-f="{f}"]')
        e.fill(wert)
        e.press("Enter")

    def adresse(self, name, **w):
        self.reiter(name, "Adresse")
        for f, v in w.items():
            self.feld(f, v)

    def befehl(self, name, *befehle):
        self.reiter(name, "Befehle")
        for b in befehle:
            self.g.locator(".nl-konsole input").fill(b)
            self.g.locator(".nl-konsole input").press("Enter")
            self.ruhe()
        return self.g.locator(".nl-zeilen").inner_text()

    def ping(self, a, b):
        """Der Reiter mit den Gesichtern aus den ersten Stunden"""
        self.reiter(a)
        self.g.locator(".nl-personen").get_by_role("button", name=b, exact=True).click()
        self.ruhe()
        return self.g.locator(".nl-echo").inner_text()

    def seite(self, name, adresse):
        self.reiter(name, "Browser")
        self.g.locator(".nl-adresszeile input").fill(adresse)
        self.g.locator(".nl-adresszeile button[type=submit]").click()
        self.ruhe()
        return self.g.locator(".nl-stand").inner_text() + " " + self.g.locator(".nl-seite").inner_text()

    def dienst(self, name, d=None, an=None):
        self.reiter(name, "Dienste")
        if d and self.g.locator(f'.nl-dienst.nl-da[data-d1="{d}"]').count() == 0:
            self.g.locator(f'[data-auf="{d}"]').click()
        if an:
            self.g.locator(f'.nl-schalter[data-s="{d}"]').click()

    def eintrag(self, nr, name=None, wert=None):
        """Eintrag in der Liste eines DNS-Servers, gezählt ab 0"""
        for f, v in (("name", name), ("wert", wert)):
            if v is not None:
                self.g.locator(f'[data-d="{nr}.{f}"]').fill(v)
                self.g.locator(f'[data-d="{nr}.{f}"]').press("Enter")

    def dhcp(self, name):
        self.reiter(name, "Adresse")
        self.g.locator('[data-dhcp="1"]').click()
        self.ruhe()

    def wlan(self, name, netz, schluessel):
        self.reiter(name, "WLAN")
        if self.g.locator(".nl-schluessel").is_hidden():
            self.g.locator(f'[data-netz="{netz}"]').click()
        self.g.locator(".nl-schluessel input").fill(schluessel)
        self.g.locator(".nl-schluessel button").click()
        self.ruhe()

    def frage(self, nr, text):
        self.g.locator(f".nl-ziele li:nth-child({nr}) .nl-frage").get_by_role("button", name=text, exact=True).click()

    def lupe(self, name, prot, text):
        """Eine Zeile der Mitschrift öffnen und die Lupe wieder schließen"""
        self.reiter(name, "Mitschrift")
        self.g.locator(".nl-log tr[data-i]", has=self.s.locator(f'b:text-is("{prot}")')).filter(
            has_text=text
        ).first.click()
        t = self.g.locator(".nl-lupe").inner_text()
        self.g.locator(".nl-lupe .nl-zu").last.click()
        return t

    def soll(self, *nr):
        """Genau diese Aufträge sind erledigt"""
        self.s.wait_for_timeout(120)
        ist = self.js(
            "return [...el.querySelectorAll('.nl-ziele li')].flatMap((l, i) => l.classList.contains('ok') ? [i + 1] : [])"
        )
        pr(f"{self.wo}: erledigt ist {list(nr)}", ist == list(nr), ist)


def drin(wo, text, *teile):
    for t in teile:
        pr(f"{wo}: „{t}“", t in text, text[-400:])


# ---------- Alle Labore von Hand ----------
def l1_3(l):
    drin(l.wo, l.ping("Ada", "Klaas"), "mit niemandem verbunden")
    l.soll()
    l.kabel("Ada", "Klaas")
    l.soll(1)
    drin(l.wo, l.ping("Ada", "Klaas"), "Pong!")
    l.frage(3, "Klaas winkt")
    l.soll(1, 2)
    l.frage(3, "Die Lämpchen am Kabel leuchten grün")
    l.soll(1, 2, 3)


def l1_4(l):
    l.neu("switch")
    l.soll(1)
    l.kabel("Ada", "Sven")
    drin(l.wo, l.g.locator(".nl-blase").inner_text(), "Ada")
    l.weg("Ada", "Klaas")
    for x in ("Ada", "Klaas", "Kurt"):
        l.kabel(x, "Sven")
    l.soll(1, 2)
    l.ping("Kurt", "Ada")
    l.soll(1, 2, 3)


def l1_9(l):
    a, b = l.neu("switch", 300, 300), l.neu("switch", 700, 300)
    for x in ("Ada", "Klaas", "Kurt"):
        l.kabel(x, a)
    for x in ("Dennis", "Pauline", "Nele"):
        l.kabel(x, b)
    l.soll()
    l.kabel(a, b)
    l.soll(1, 2)
    l.ping("Ada", "Nele")
    l.soll(1, 2, 3)


def l2_3(l):
    l.kabel("Klaas", "Sven")
    l.soll(1)
    l.kabel("Nele", "Sven")
    drin(l.wo, l.g.locator(".nl-blase").inner_text(), "100")
    l.weg("Nele", "Sven")
    l.kabel("Nele", "Sven", "glas")
    l.soll(1, 2)
    l.neu("ap", 470, 420)
    l.kabel("Sender", "Sven")
    l.ruhe()
    l.soll(1, 2, 3, 4)


def l4_5(l):
    sw = l.neu("switch", 500, 300)
    for x in ("Ada", "Klaas", "Pauline", "Dennis", "Nele"):
        l.kabel(x, sw)
    l.soll(1)
    l.weg("Pauline", sw)
    drin(l.wo, l.ping("Ada", "Pauline"), "Keine Antwort")
    l.soll(1, 2)
    drin(l.wo, l.ping("Ada", "Klaas"), "Pong!")
    l.soll(1, 2, 3)
    l.kabel("Pauline", sw)
    l.soll(1, 2, 3, 4)


def l4_8(l):
    l.kabel("West", "Nord")
    drin(l.wo, l.g.locator(".nl-blase").inner_text(), "Kreis")
    l.soll(1)
    l.weg("Süd", "West")
    l.soll(1, 2)
    drin(l.wo, l.ping("Ada", "Klaas"), "Pong!")
    l.soll(1, 2, 3)


def l5_3(l):
    l.adresse("Klaas", ip="192.168.1.10")
    drin(l.wo, l.g.locator(".nl-meld").inner_text(), "Ada schon")
    l.soll()
    l.adresse("Klaas", ip="192,168,1,11")
    l.soll(1)
    l.adresse("Kurt", ip="192.168.1.12")
    l.soll(1, 2)
    drin(l.wo, l.befehl("Ada", "ping 192.168.1.11"), "Antwort von 192.168.1.11", "Verloren = 0")
    l.befehl("Ada", "ping 192.168.1.12")
    l.soll(1, 2, 3, 4)


def l5_5(l):
    drin(l.wo, l.befehl("Pauline", "ping 192.168.1.24"), "Verloren = 4")
    l.adresse("Klaas", ip="192.168.1.22")
    l.soll(1)
    l.adresse("Kurt", ip="192.168.1.23")
    l.soll(1, 2)
    l.am_kabel("Nele", "Sven")
    l.g.locator("[data-tausch]").click()
    l.soll(1, 2, 3)


def l6_5(l):
    l.befehl("Ada", "ping 172.16.1.20")
    l.soll(1)
    drin(l.wo, l.befehl("Ada", "ping 172.16.2.30"), "Allgemeiner Fehler")
    l.soll(1, 2)
    l.frage(3, "Sein Netzteil ist 172.16.2, der von Ada 172.16.1")
    for x in ("Ada", "Klaas", "Kurt", "Nele"):
        l.adresse(x, maske="255.255.0.0")
    l.soll(1, 2, 3, 4)


def l7_3(l):
    l.reiter("Sven", "Tabelle")
    l.soll(1)
    l.befehl("Ada", "ping 192.168.1.11")
    l.soll(1, 2, 4)
    drin(l.wo, l.lupe("Ada", "ARP", "Wer hat"), "FF-FF-FF-FF-FF-FF")
    l.soll(1, 2, 3, 4)
    drin(l.wo, l.befehl("Ada", "arp -a"), "192.168.1.11")
    l.soll(1, 2, 3, 4, 5)


def l7_5(l):
    l.befehl("Ada", "ping 192.168.1.11")
    l.befehl("Dennis", "ping 192.168.2.11")
    l.soll(1, 2)
    l.frage(3, "beim Hub")
    l.frage(4, "Sie halten Leitungen frei, und nicht jeder bekommt alles mit")
    l.soll(1, 2, 3, 4)


def l8_2(l):
    drin(l.wo, l.befehl("Ada", "ping 10.0.0.10"), "Allgemeiner Fehler")
    l.soll(1)
    l.reiter("Ruth", "Anschlüsse")
    for f, w in (("ip0", "192.168.1.1"), ("maske0", "255.255.255.0"), ("ip1", "10.0.0.1"), ("maske1", "255.0.0.0")):
        l.feld(f, w)
    l.soll(1, 2)
    l.adresse("Ada", gateway="10.0.0.1")
    drin(l.wo, l.g.locator(".nl-meld").inner_text(), "im selben Netz")
    for x, g in (("Ada", "192.168.1.1"), ("Klaas", "192.168.1.1"), ("Waldemar", "10.0.0.1")):
        l.adresse(x, gateway=g)
    l.soll(1, 2, 3)
    drin(l.wo, l.befehl("Ada", "ping 10.0.0.10"), "TTL=127")
    l.soll(1, 2, 3, 4)


def l8_4(l):
    drin(l.wo, l.befehl("Ada", "tracert 172.16.0.5"), "10.1.0.2", "172.16.0.5")
    l.soll(1)
    l.frage(2, "3")
    l.weg("West", "Nord")
    drin(l.wo, l.befehl("Ada", "tracert 172.16.0.5"), "10.2.0.2")
    l.frage(4, "Die Router haben einen anderen Weg gefunden")
    l.soll(1, 2, 3, 4)


def l8_5(l):
    drin(l.wo, l.befehl("Ada", "ping 10.0.0.5"), "Zeitüberschreitung")
    l.adresse("Leuchtturm", gateway="10.0.0.1")
    l.soll(1)
    l.adresse("Nele", gateway="192.168.1.1")
    l.soll(1, 2)


def l8_7(l):
    for name, netz, maske, ueber, da in (
        ("West", "172.16.0.0", "255.255.0.0", "10.0.0.2", [1]),
        ("Ost", "192.168.1.0", "255.255.255.0", "10.0.0.1", [1, 2, 3]),
    ):
        l.reiter(name, "Tabelle")
        for f, w in (("netz", netz), ("maske", maske), ("ueber", ueber)):
            l.g.locator(f'.nl-inhalt [data-f="{f}"]').fill(w)
        l.g.locator(".nl-inhalt [data-neu]").click()
        l.soll(*da)


def l9_3(l):
    l.dhcp("Ada")
    drin(l.wo, l.g.locator('.nl-inhalt [data-f="ip"]').input_value(), "169.254.")
    l.dienst("Pichler", "dhcp")
    for f, w in (("von", "192.168.5.100"), ("bis", "192.168.5.150"), ("gateway", "192.168.5.1")):
        l.feld(f, w)
    l.soll(1)
    l.dienst("Pichler", "dhcp", an=True)
    l.soll(1, 2)
    l.reiter("Ada", "Adresse")
    l.g.locator("[data-hole]").click()
    l.ruhe()
    for x in ("Klaas", "Kurt"):
        l.dhcp(x)
    l.soll(1, 2, 3)
    drin(l.wo, l.befehl("Ada", "ipconfig /all"), "192.168.5.10", "DHCP-Server")
    l.soll(1, 2, 3, 4)


def l9_4(l):
    l.reiter("Mast")
    l.feld("name", "Meer Netz")
    l.feld("schluessel", "moewe1234")
    l.soll(1)
    l.wlan("Waldemar", "Meer Netz", "falsch123")
    drin(l.wo, l.g.locator(".nl-meld").inner_text(), "stimmt nicht")
    l.wlan("Waldemar", "Meer Netz", "moewe1234")
    l.soll(1, 2)
    l.schiebe("Nele", 620, 420)
    l.wlan("Nele", "Meer Netz", "moewe1234")
    l.ruhe()
    l.soll(1, 2, 3, 4)


def l9_8(l):
    l.ruhe()
    l.dienst("Alter Kasten", "dhcp", an=True)
    l.ruhe()
    for x in ("Ada", "Klaas"):
        l.befehl(x, "ipconfig /renew")
    l.soll(1, 2)


def l10_2(l):
    drin(l.wo, l.seite("Ada", "192.168.1.20"), "200 OK", "Schlick")
    l.soll(1)
    drin(l.wo, l.seite("Ada", "www.watt.riff"), "kein DNS-Server")
    l.soll(1, 2)
    l.adresse("Ada", dns="192.168.1.5")
    l.soll(1, 2, 3)
    drin(l.wo, l.seite("Ada", "www.watt.riff"), "Schlick")
    drin(l.wo, l.befehl("Ada", "nslookup www.kino.riff"), "192.168.1.21")
    l.soll(1, 2, 3, 4, 5)


def l10_6(l):
    l.dienst("Dennis", "dns")
    l.eintrag(2, "www.kino.riff", "192.168.1.21")
    l.soll(1)
    l.eintrag(0, wert="192.168.1.20")
    l.soll(1, 2)
    l.eintrag(1, name="www.kiosk.riff")
    l.soll(1, 2, 3)
    drin(l.wo, l.seite("Ada", "www.kino.riff"), "Wrack-Kino")
    l.soll(1, 2, 3, 4)


def l11_2(l):
    drin(l.wo, l.seite("Ada", "www.muschelbank.riff"), "das passende Programm läuft dort nicht")
    l.soll(1)
    l.dienst("Muschelbank", "web", an=True)
    l.soll(1, 2)
    l.g.locator("textarea").fill("<h1>Moin im Riff</h1>")
    l.soll(1, 2, 3)
    drin(l.wo, l.seite("Ada", "www.muschelbank.riff"), "Moin im Riff")
    drin(l.wo, l.seite("Ada", "www.muschelbank.riff/perlen.html"), "404")
    l.soll(1, 2, 3, 4, 5)


def l11_4(l):
    l.seite("Ada", "www.muschelbank.riff")
    l.soll(1)
    drin(l.wo, l.lupe("Ada", "HTTP", "Bitte schick mir die Seite"), "GET /", "80")
    l.soll(1, 2)
    l.frage(3, "80")
    drin(l.wo, l.lupe("Ada", "HTTP", "Hier ist deine Seite"), "200 OK")
    l.frage(5, "DNS und dann TCP")
    l.soll(1, 2, 3, 4, 5)


def l11_8(l):
    l.dienst("Muschelbank", "web")
    l.g.locator("[data-neu]").last.click()
    l.soll(2)
    l.g.locator('[data-datei="index.html"]').click()
    l.g.locator("textarea").fill('<h1>Moin</h1>\n<img src="krake.svg">\n<p><a href="seite2.html">Unsere Perlen</a></p>')
    l.soll(1, 2, 3)
    l.seite("Ada", "192.168.1.30")
    pr(l.wo + ": Bild ist da", l.js("return [...el.querySelectorAll('.nl-seite img')].some(x => x.naturalWidth > 20)"))
    l.g.locator(".nl-seite a").click()
    l.ruhe()
    drin(l.wo, l.g.locator(".nl-seite").inner_text(), "Seite 2")
    l.soll(1, 2, 3, 4)


def l12_6(l):
    l.seite("Ada", "www.muschelbank.riff")
    drin(l.wo, l.lupe("Ada", "DNS", "www.muschelbank.riff"), "Anwendung", "Transport", "UDP", "53")
    l.soll(1, 2)
    l.frage(3, "UDP")
    l.lupe("Ada", "TCP", "Verbindung")
    l.soll(1, 2, 3, 4)
    l.lupe("Ada", "HTTP", "Bitte schick mir die Seite")
    l.frage(5, "Anwendung")
    l.soll(1, 2, 3, 4, 5)


def l13_2(l):
    l.dienst("Postamt", "mail")
    l.feld("domain", "@watt.riff")
    l.feld("konten", "ada, kurt")
    l.dienst("Postamt", "mail", an=True)
    l.soll(1)
    l.reiter("Ada", "E-Mail")
    l.feld("adresse", "ada@watt.riff")
    l.feld("server", "mail.watt.riff")
    l.soll(1, 2)
    l.g.locator('[data-m="neu"]').click()
    l.g.locator('[data-f="an"]').fill("kurt@watt.riff")
    l.g.locator('[data-f="betreff"]').fill("Moin")
    l.g.locator('[data-f="text"]').fill("Wie geht es deinem Zahn?")
    l.g.locator(".nl-brief button").click()
    l.ruhe()
    l.soll(1, 2, 3)
    l.reiter("Kurt", "E-Mail")
    l.g.locator("[data-ab]").click()
    l.ruhe()
    l.g.locator("[data-o]").first.click()
    drin(l.wo, l.g.locator(".nl-post").inner_text(), "ada@watt.riff", "Zahn")
    l.soll(1, 2, 3, 4)


def l13_4(l):
    drin(l.wo, l.befehl("Nele", "ping 192.168.1.10"), "Verloren = 4")
    l.am_kabel("Nele", "Sven")
    l.g.locator("[data-tausch]").click()
    l.soll(1)
    l.adresse("Nele", gateway="192.168.1.1")
    l.soll(1, 2)
    drin(l.wo, l.befehl("Nele", "nslookup www.watt.riff"), "10.0.0.50")
    l.adresse("Nele", dns="10.0.0.5")
    l.soll(1, 2, 3)


def l13_5(l):
    l.reiter("Muschelbank")
    l.g.locator("[data-strom]").click()
    l.soll(1)
    drin(l.wo, l.befehl("Ada", "nslookup www.muschelbank.riff"), "10.0.0.33")
    l.dienst("Dennis", "dns")
    l.eintrag(0, wert="10.0.0.30")
    l.soll(1, 2)
    l.dienst("Muschelbank", "web", an=True)
    l.soll(1, 2, 3)


def l13_7(l):
    l.wlan("Waldemar", "Meer Netz", "moewe1234")
    l.soll(1)
    l.am_kabel("Ruth", "Stern")
    l.g.locator("[data-tausch]").click()
    l.adresse("Museum", gateway="10.0.0.1")
    l.ruhe()
    l.soll(1, 2)
    l.dienst("Pichler", "dhcp")
    l.feld("dns", "10.0.0.5")
    l.befehl("Waldemar", "ipconfig /renew")
    l.soll(1, 2, 3)


def l14_2(l):
    l.ruhe()
    l.kabel("Ruth", "Isar", "glas", 3)
    l.soll(1)
    l.reiter("Isar", "Anschlüsse")
    for f, w in (("ip0", "10.99.0.2"), ("maske0", "255.255.255.0"), ("ip1", "172.16.0.1"), ("maske1", "255.255.0.0")):
        l.feld(f, w)
    l.soll(1, 2)
    l.dienst("Pichler", "dhcp")
    for f, w in (("von", "192.168.1.100"), ("bis", "192.168.1.150"), ("gateway", "192.168.1.1"), ("dns", "10.0.0.5")):
        l.feld(f, w)
    l.dienst("Pichler", "dhcp", an=True)
    l.reiter("Ada", "Adresse")
    l.g.locator("[data-hole]").click()
    l.ruhe()
    l.soll(1, 2, 3)
    l.reiter("Mast", "WLAN")
    l.feld("name", "Meer Netz")
    l.feld("schluessel", "moewe1234")
    l.wlan("Waldemar", "Meer Netz", "moewe1234")
    l.soll(1, 2, 3, 4)
    l.dienst("Dennis", "dns")
    l.eintrag(1, "www.meernetz.riff", "10.0.0.30")
    l.soll(1, 2, 3, 4, 5)
    l.dienst("Meer Netz", "web", an=True)
    l.g.locator("textarea").fill("<h1>Hallo München!</h1>")
    l.soll(1, 2, 3, 4, 5, 6)
    l.adresse("Klasse 9", gateway="172.16.0.1", dns="10.0.0.5")
    drin(l.wo, l.seite("Klasse 9", "www.meernetz.riff"), "Hallo München")
    l.soll(1, 2, 3, 4, 5, 6, 7)


def l14_5(l):
    r = l.neu("router", 500, 300)
    for i in (1, 2):
        sw = l.neu("switch", 500 + (i * 2 - 3) * 200, 300)
        l.kabel(r, sw)
        for j in range(3):
            pc = l.neu("pc", 500 + (i * 2 - 3) * 380, 130 + j * 160)
            l.kabel(pc, sw)
            l.adresse(pc, ip=f"192.168.{i}.1{j}", gateway=f"192.168.{i}.1")
            if i * j == 2:
                ziel = pc
            if i == 1 and j == 0:
                erster = pc
    l.soll(1)
    l.reiter(r, "Anschlüsse")
    l.feld("ip0", "192.168.1.1")
    l.feld("ip1", "192.168.2.1")
    l.soll(1, 2)
    l.befehl(erster, "ping 192.168.2.11")
    l.soll(1, 2, 4)
    sv = l.neu("server", 500, 120)
    l.dienst(sv, "web", an=True)
    l.soll(1, 2, 3, 4)


# ---------- Die Spiele ----------
class Spiel(Spielhand):
    ort = ORT if BILDER else None

    def auswahl(self, L, nein=True):
        """Knöpfe, bei denen die richtige Antwort in den Daten mit * beginnt"""
        knopf = lambda t: self.g.get_by_role(
            "button", name=re.sub("<[^>]+>", "", t).lstrip("*"), exact=True
        ).first.click()
        if nein:
            knopf(next(x for x in L if x[0] != "*"))
            self.nein()
        knopf(next(x for x in L if x[0] == "*"))

    def naechste(self, i, n):
        self.stand(i + 1)
        if i + 1 < n:
            self.weiter()

    def aderspiel(self):
        R = self.d["runden"]
        for i, r in enumerate(R):
            if r["art"] == "stecken":
                self.klick('.nz-bund [data-a="7"]')
                self.nein("falsche Ader")
                for a in range(8):
                    self.klick(f'.nz-bund [data-a="{a}"]')
                    if a == 3:
                        self.bild()
            else:
                self.klick(".nz-los")
                self.s.wait_for_timeout(900)
                self.bild()
                self.g.locator(".nz-wahl").wait_for(state="visible", timeout=12000)
                self.auswahl(r["wahl"])
            self.bild()
            self.naechste(i, len(R))

    def engpass(self):
        R = self.d["runden"]
        for i, r in enumerate(R):
            M = [m for _, m in r["strecken"]]
            self.klick(f'.nz-rohr[data-j="{M.index(max(M))}"]')
            self.nein("weite Stelle")
            self.klick(f'.nz-rohr[data-j="{M.index(min(M))}"]')
            self.klick(f'.nz-wahl [data-m="{max(M)}"]')
            self.nein("zu viel")
            self.bild()
            self.klick(f'.nz-wahl [data-m="{min(M)}"]')
            self.naechste(i, len(R))

    def beisstest(self):
        # Von Hand überlegt, damit der Test nicht denselben Fehler macht wie das Spiel
        alle = ["Klaas", "Pauline", "Dennis", "Nele"]
        SOLL = [["Pauline", "Dennis", "Nele"], [], [], alle, ["Dennis", "Nele"], ["Klaas", "Nele"], alle]
        pr(f"{self.wo}: {len(SOLL)} Runden", len(self.d["runden"]) == len(SOLL))
        for i, soll in enumerate(SOLL):
            falsch = next(x for x in alle if x not in soll) if len(soll) < 4 else None
            if falsch:
                self.klick(f'.nz-tier[data-n="{falsch}"]')
            self.klick(".nz-pruef")
            self.nein()
            if falsch:
                self.klick(f'.nz-tier[data-n="{falsch}"]')
            for n in soll:
                self.klick(f'.nz-tier[data-n="{n}"]')
            self.bild()
            self.klick(".nz-pruef")
            self.bild()
            self.naechste(i, len(SOLL))

    def maskenball(self):
        R = self.d["runden"]
        for i, r in enumerate(R):
            self.klick(".nz-pruef")
            self.nein("nichts angetippt")
            for j, m in enumerate(r["maske"].split(".")):
                if m == "255":
                    self.klick(f'.nz-ip.nz-tipp [data-j="{j}"]')
            self.klick(".nz-pruef")
            netz = ipaddress.ip_network(f"{r['ip']}/{r['maske']}", strict=False)
            for j, (_, ip) in enumerate(r["gaeste"]):
                mit = ipaddress.ip_address(ip) in netz
                if not j:
                    self.klick(f'[data-g="{j}"] [data-w="{int(not mit)}"]')
                    self.nein("falscher Saal")
                    self.bild()
                self.klick(f'[data-g="{j}"] [data-w="{int(mit)}"]')
            self.bild()
            self.naechste(i, len(R))

    def duswitch(self):
        T, R = self.d["tiere"], self.d["pakete"]
        kennt = set()
        for i, r in enumerate(R):
            kennt.add(r["von"])
            alle = [j for j in range(len(T)) if j != r["von"]]
            soll = [r["an"]] if r["an"] in kennt else alle
            falsch = alle if len(soll) == 1 else alle[:1]
            for j in falsch:
                self.klick(f'[data-p="{j}"]')
            self.klick(".nz-pruef")
            self.nein()
            for j in falsch:
                self.klick(f'[data-p="{j}"]')
            for j in soll:
                self.klick(f'[data-p="{j}"]')
            self.bild()
            self.klick(".nz-pruef")
            self.bild()
            self.naechste(i, len(R))

    def durouter(self):
        A, R = self.d["ausgaenge"], self.d["pakete"]
        for i, r in enumerate(R):
            passt = [
                j
                for j, a in enumerate(A)
                if "netz" in a and ipaddress.ip_address(r["an"]) in ipaddress.ip_network(f"{a['netz']}/{a['maske']}")
            ]
            soll = -1 if r.get("ttl", 64) <= 1 else passt[0] if passt else len(A) - 1
            self.klick(f'.nz-wege [data-a="{0 if soll else 1}"]')
            self.nein()
            self.bild()
            self.klick(f'.nz-wege [data-a="{soll}"]')
            self.bild()
            self.naechste(i, len(R))

    def umschlag(self):
        S = self.d["stufen"]
        for i, r in enumerate(S):
            self.auswahl(r["wahl"])
            self.bild()
            self.naechste(i, len(S))

    def kacheln(self):
        for a in ("UDP", "TCP"):
            self.klick(f'section[data-a="{a}"] button')
            self.s.wait_for_timeout(1500)
            self.bild()
            self.g.locator(f'section[data-a="{a}"] button', has_text="Noch einmal").wait_for(timeout=9000)
        pr(f"{self.wo}: Lücken nur bei UDP", self.g.locator(".fehlt").count() == 3, self.g.locator(".fehlt").count())
        self.weiter()
        F = self.d["faelle"]
        for i, (_, soll, _g) in enumerate(F):
            self.klick(f'.nz-faelle [data-w="{"TCP" if soll == "UDP" else "UDP"}"]')
            self.nein()
            self.klick(f'.nz-faelle [data-w="{soll}"]')
            self.bild()
            self.naechste(i, len(F))

    def reihe(self):
        D = self.d["dinge"]
        for i in [1, 0, *range(2, len(D))]:
            self.klick(f'.re-vorrat [data-i="{i}"]')
        pr(f"{self.wo}: falsche Reihenfolge", "falsch" in self.satz(), self.satz())
        for p in (0, 1):
            self.klick(f'.re-plaetze [data-p="{p}"]')
        for i in (0, 1):
            self.klick(f'.re-vorrat [data-i="{i}"]')


# ---------- Seite netzlabor.html ----------
BOESE = {
    "g": [
        {
            "id": "a",
            "art": "pc",
            "name": "<img src=x onerror=boese=1>",
            "x": 300,
            "y": 300,
            "wer": 'ada" onload="boese=1',
            "karten": [{"ip": '"><b onclick=1>', "maske": "x", "mac": "<i>"}],
        },
        {
            "id": "b",
            "art": "server",
            "name": "S",
            "x": 9e9,
            "y": "oben",
            "karten": [{"ip": "10.0.0.1", "maske": "255.0.0.0"}],
            "dienste": {
                "web": {
                    "an": True,
                    "seiten": {
                        "index.html": "<script>boese=1</script><img src=x onerror=boese=1><a href='javascript:boese=1'>Hallo</a>",
                        "../x": "1",
                    },
                }
            },
        },
        {"id": "c", "art": "constructor", "name": "C"},
        {
            "id": "d",
            "art": "laptop",
            "name": "L",
            "x": 500,
            "y": 300,
            "karten": [{"ip": "10.0.0.2", "maske": "255.0.0.0"}],
        },
    ],
    "k": [{"von": "b", "zu": "d", "art": "glas"}, {"von": "a", "zu": "zz"}, None],
}


def frei(s, seite):
    wo = "Netzlabor"
    js = lambda t, a=None: s.evaluate(
        "a => { const el = document.querySelector('.nl'), L = el.labor, n = L?.n; " + t + " }", a
    )
    auf = lambda: (
        s.goto("about:blank"),
        s.goto(seite),
        s.wait_for_function("document.querySelector('.nl')?.labor"),
        s.wait_for_timeout(200),
    )
    auf()
    N = s.evaluate("BEISPIELE_251.map(b => [b[0], b[2].g.length, b[2].k.length])")
    for i, (name, g, k) in enumerate(N):
        s.locator("#beispiel").select_option(str(i))
        s.wait_for_timeout(150)
        pr(f"{wo}: Beispiel {name}", js("return [n.geraete.length, n.kabel.length]") == [g, k])
        if BILDER:
            s.screenshot(path=f"{ORT}/frei-{i + 1}.png")
    s.locator("#beispiel").select_option("0")
    kurt = s.locator("#kurt")
    # Mit dem ersten Zufall geht immer das erste Kabel kaputt
    s.evaluate("window.altZufall = Math.random, Math.random = () => 0, 0")
    s.locator('[data-f="kurt"]').click()
    kurt.locator('[data-n="1"]').click()
    drin(wo, kurt.inner_text(), "Ein Fehler ist im Netz", "2 von 2")
    kurt.locator('[data-k="tipp"]').click()
    drin(wo, kurt.inner_text(), "nicht mehr")
    m = js(
        "const p = el.querySelector('.nl-k .nl-hof'), m = p.getScreenCTM(), q = p.getPointAtLength(p.getTotalLength() * 0.5); return [m.a * q.x + m.e, m.d * q.y + m.f]"
    )
    s.mouse.click(*m)
    s.locator("[data-tausch]").click()
    s.wait_for_timeout(900)
    drin(wo, kurt.inner_text(), "Alles läuft wieder", "war kaputt")
    s.evaluate("Math.random = altZufall, 0")
    s.locator("#beispiel").select_option("3")
    vorher = js("return JSON.stringify(n.json())")
    s.locator('[data-f="kurt"]').click()
    kurt.locator('[data-n="3"]').click()
    pr(wo + ": gestört", js("return JSON.stringify(n.json())") != vorher)
    kurt.locator('[data-k="aufloesen"]').click()
    pr(wo + ": aufgelöst", js("return JSON.stringify(n.json())") == vorher)
    # Speichern und wieder öffnen
    with s.expect_download() as d:
        s.locator('[data-f="sichern"]').click()
    d.value.save_as(ORT + "/netz.json")
    s.locator('[data-f="neu"]').click()
    pr(wo + ": leer", js("return n.geraete.length") == 0)
    s.locator("input[type=file]").set_input_files(ORT + "/netz.json")
    s.wait_for_timeout(300)
    kurz = "const k = j => JSON.stringify([j.g.map(g => [g.art, g.name, g.x, g.y, g.an, g.gateway, g.dns, g.karten.map(k => [k.ip, k.maske, k.dhcp]), g.dienste, g.wlan, g.post, g.routen]), j.k.length]);"
    pr(wo + ": Datei kommt gleich zurück", js(kurz + "return k(n.json()) == k(JSON.parse(a))", vorher))
    s.locator('[data-a="zurueck"]').click()
    pr(wo + ": Rückgängig nach dem Öffnen", js("return n.geraete.length") == 0)
    # Eine böse Datei richtet nichts an
    import json

    open(ORT + "/boese.json", "w", encoding="utf-8").write(json.dumps(BOESE))
    s.locator("input[type=file]").set_input_files(ORT + "/boese.json")
    s.wait_for_timeout(300)
    pr(wo + ": böse Datei, drei Geräte, ein Kabel", js("return [n.geraete.length, n.kabel.length]") == [3, 1])
    for g in range(3):
        js(
            "el.querySelectorAll('.nl-g')[a].dispatchEvent(new KeyboardEvent('keydown', { key: 'Enter', bubbles: true }))",
            g,
        )
        for r in range(s.locator(".nl-reiter button").count()):
            s.locator(".nl-reiter button").nth(r).click()
            s.wait_for_timeout(40)
    s.locator(".nl-reiter").get_by_role("button", name="Browser", exact=True).click()
    s.locator(".nl-adresszeile input").fill("10.0.0.1")
    s.locator(".nl-adresszeile [type=submit]").click()
    s.locator(".nl-seite a").wait_for(timeout=20000)
    s.locator(".nl-seite a").click()
    s.wait_for_timeout(200)
    pr(
        wo + ": nichts ausgeführt",
        s.evaluate("typeof boese") == "undefined" and s.locator(".nl-seite script, .nl-seite img").count() == 0,
    )
    open(ORT + "/kein-netz.json", "w").write("[1, 2")
    s.locator("input[type=file]").set_input_files(ORT + "/kein-netz.json")
    s.wait_for_timeout(200)
    drin(wo, s.locator(".nl-blase").inner_text(), "kann ich nicht lesen")
    # Merken nur mit Häkchen
    pr(wo + ": ohne Häkchen wird nichts gemerkt", s.evaluate("localStorage.length") == 0)
    s.locator("#beispiel").select_option("1")
    s.locator("#merk").check()
    auf()
    pr(wo + ": gemerkt", js("return n.geraete.length") == N[1][1])
    s.locator("#merk").uncheck()
    pr(wo + ": vergessen", s.evaluate("localStorage.length") == 0)


with sync_playwright() as p:
    b = p.chromium.launch()
    s = b.new_page(viewport={"width": B, "height": H}, reduced_motion="reduce")
    fehler = []
    s.on("pageerror", lambda e: fehler.append(str(e) + str(e.stack)[:300]))
    s.on("console", lambda m: m.type == "error" and fehler.append(m.text))
    u = server() + "informatik.html"
    s.goto(u)
    if "texte" in TEILE:
        klagen = [x for x in angaben(s, "i251", SPIELE) if not x.endswith("nichts in Excel")]
        pr("Angaben", not klagen, "\n  ".join(klagen))
        klagen = s.evaluate(LABORE)
        pr("Labore", not klagen, "\n  ".join(klagen))
    if "labor" in TEILE:
        L = s.evaluate(
            "THEMEN.i251.kapitel.flatMap((k, i) => k.schritte.flatMap((x, j) => x.art == 'netz' ? [[i + 1, j + 1, x.titel, x.ziele.length]] : []))"
        )
        for k, n, titel, _z in L:
            if k not in KAPITEL:
                continue
            wo = f"{k}/{n} {titel}"
            s.goto("about:blank")
            s.goto(f"{u}#9-ii-i251-{k}/{n}")
            s.locator(".folie:not([hidden]) .nl [data-tempo]").wait_for()
            s.wait_for_timeout(250)
            l = Labor(s, wo)
            f = globals().get(f"l{k}_{n}")
            pr(wo + ": wird von Hand gelöst", f)
            try:
                f(l)
                s.wait_for_timeout(150)
                pr(wo + ": Seite gilt als gelöst", "Überspringen" not in s.locator(".vor").inner_text())
            except Exception as e:
                pr(wo + " läuft durch", False, str(e)[:600])
                s.screenshot(path=f"{ORT}/fehler-{k}-{n}.png")
            if BILDER:
                s.screenshot(path=f"{ORT}/labor-{k}-{n}.png")
            pr(wo + ": keine Fehler im Browser", not fehler, fehler)
            fehler.clear()
    if "spiele" in TEILE:
        spiele(s, u + "#9-ii-i251", "i251", KAPITEL, Spiel, fehler, ORT)
    if "frei" in TEILE:
        frei(s, u.replace("informatik.html", "netzlabor.html"))
    pr("keine Fehler im Browser", not fehler, fehler)
    b.close()
print(zahl["gut"], "gut,", zahl["schlecht"], "Fehler")
sys.exit(bool(zahl["schlecht"]))
