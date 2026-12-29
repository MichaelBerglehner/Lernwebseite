"""Modul 1.5 (Die Pixakothek): spielt alle Aufträge in den beiden Werkstätten mit Maus und Tastatur durch, löst alle Spiele
und prüft Spurenakte, Museumssaal, Code, Merken und Urkunde. Dauert etwa vier Minuten.

python3 tests/modul-1-5.py             alles
python3 tests/modul-1-5.py 9 11        nur die Werkstätten in Stunde 9 und 11
python3 tests/modul-1-5.py spiele      nur die Spiele
python3 tests/modul-1-5.py saal        nur Übersicht, Code und Urkunde
"""

import sys

from playwright.sync_api import sync_playwright

from seite import *

WAS = sys.argv[1:]
STUNDEN = [int(x) for x in WAS if x.isdigit()] or ([] if WAS else list(range(1, 15)))
BASIS = server()
AUS = "/tmp/w/"
FEHLER = []


def pruef(name, ist, soll=True):
    ok = ist == soll
    if not ok:
        FEHLER.append(name)
    print(("ok      " if ok else "FALSCH  ") + name + ("" if ok else f": {ist!r} statt {soll!r}"), flush=True)


class Werkstatt:
    """Bedient Pixelwerkstatt und Vektorwerkstatt. Alle Stellen sind Pixel im Bild."""

    def __init__(self, s):
        self.s = s
        self.art = ""

    def innen(self, js):
        name = "PIXEL" if self.art == "pixel" else "VEKTOR"
        return self.s.evaluate(
            "()=>{const i=%s.innen(),S=i.S,P=i.P,D=i.D,A=i.A,O=D?D.ebenen.filter(e=>!e.vor).flatMap(e=>e.o):0;return %s}"
            % (name, js)
        )

    def ort(self, x, y):
        z = self.innen("[S.x,S.y,S.z]")
        r = self.s.locator(".ws-buehne").bounding_box()
        return r["x"] + z[0] + x * z[2], r["y"] + z[1] + y * z[2]

    def zieh(self, *Q, mod=None, n=6):
        Q = [self.ort(*q) for q in Q]
        if mod:
            self.s.keyboard.down(mod)
        self.s.mouse.move(*Q[0])
        self.s.mouse.down()
        for q in Q[1:]:
            self.s.mouse.move(*q, steps=n)
        self.s.mouse.up()
        if mod:
            self.s.keyboard.up(mod)
        self.s.wait_for_timeout(30)

    def klick(self, x, y, mod=None):
        q = self.ort(x, y)
        if mod:
            self.s.keyboard.down(mod)
        self.s.mouse.click(*q)
        if mod:
            self.s.keyboard.up(mod)
        self.s.wait_for_timeout(30)

    def taste(self, *K):
        for k in K:
            self.s.keyboard.press(k)
            self.s.wait_for_timeout(30)

    def knopf(self, k):
        self.s.locator(f'.ws button[data-k="{k}"]:visible').first.click()
        self.s.wait_for_timeout(30)

    def feld(self, k, v, wo=".ws-optionen"):
        f = self.s.locator(f'{wo} [data-k="{k}"] input').first
        f.fill(str(v))
        f.press("Enter")
        self.s.wait_for_timeout(30)

    def regler(self, k, v):
        self.s.evaluate(
            """([k,v])=>{const f=[...document.querySelectorAll(`.ws [data-k="${k}"] input`)].at(-1);
            f.value=v;f.dispatchEvent(new Event("input",{bubbles:true}));f.dispatchEvent(new Event("change",{bubbles:true}))}""",
            [k, v],
        )
        self.s.wait_for_timeout(40)

    def menue(self, m, k):
        self.s.click(f'.ws [data-k="m-{m}"]')
        self.s.click(f'.ws [data-k="{k}"]')
        self.s.wait_for_timeout(60)

    def filter(self, name, menue="farben", **werte):
        self.menue(menue, "fi-" + name)
        for n, v in werte.items():
            self.regler("f-" + n, v)
        self.s.wait_for_timeout(80)
        self.knopf("ok")
        self.s.wait_for_timeout(60)

    def rgb(self, r, g, b):
        if self.s.locator(".ws [data-k=r-farbe]:visible").count():
            self.knopf("r-farbe")
        for k, v in zip("rgb", (r, g, b)):
            f = self.s.locator(f".ws .rgb [data-k={k}]").first
            f.fill(str(v))
            f.press("Enter")
        self.s.wait_for_timeout(30)

    def ebene(self, name, was=".name"):
        """was: .name (auswählen) oder .wk (Auge)"""
        z = self.s.locator(".ws .ebene").filter(has_text=name).first
        z.locator(was).first.click()
        self.s.wait_for_timeout(60)

    def export(self, format="png"):
        self.menue("datei", "d-export")
        self.s.wait_for_timeout(200)
        w = self.s.locator(".ws-dialog .wahl2 button")
        if self.art == "pixel" and format == "jpg":
            w.nth(1).click()
            self.s.wait_for_timeout(200)
        with self.s.expect_download() as d:
            self.s.locator(".ws-dialog .haupt").click()
        self.s.wait_for_timeout(120)
        return d.value.suggested_filename

    def auf(self, stunde, titel):
        nr = self.s.evaluate("([k,t])=>THEMEN.i15.kapitel[k-1].schritte.findIndex(s=>s.titel==t)+1", [stunde, titel])
        assert nr, titel
        self.lage = [stunde, titel, 0]
        self.s.goto(BASIS + f"informatik.html#7-i15-{stunde}/{nr}")
        self.s.reload()
        self.s.wait_for_timeout(300)
        self.art, self.rahmen = self.s.evaluate(
            "([k,n])=>{const s=THEMEN.i15.kapitel[k-1].schritte[n-1];return [s.art,!!s.rahmen]}", [stunde, nr]
        )
        self.s.click(".folie:not([hidden]) .auf")
        self.s.wait_for_selector(".ws-auftrag")
        self.s.wait_for_timeout(500)
        print(f"-- {stunde} {titel} ({self.art})", flush=True)

    def weiter(self, frei=False):
        """Der Auftrag muss gelöst sein. frei: Diesen hakt man selbst ab"""
        self.lage[2] += 1
        ok = False
        for _ in range(12):
            self.s.wait_for_timeout(110)
            ok = self.s.locator(".ws-auftrag.geloest").count() == 1
            if ok:
                break
        text = self.s.inner_text(".ws-auftrag .at")[:60].replace("\n", " ")
        if ok == frei:
            FEHLER.append(f"{self.lage} {text}")
            print("FALSCH ", self.lage, text)
            self.s.screenshot(path=f"{AUS}x15_{self.lage[0]}_{self.lage[2]}.png")
        self.s.click(".ws-auftrag .we")
        self.s.wait_for_timeout(100)

    def zu_frueh(self):
        """Der Auftrag darf noch nicht als gelöst gelten"""
        self.s.wait_for_timeout(200)
        if self.s.locator(".ws-auftrag.geloest").count():
            FEHLER.append(f"zu früh gelöst: {self.lage}")
            print("FALSCH  zu früh gelöst", self.lage)

    def ende(self):
        self.s.wait_for_timeout(200)
        name = f"{self.lage[0]} {self.lage[1]}"
        if self.s.locator(".ws:visible").count():
            pruef(name + ": Fenster geschlossen", False)
            self.s.evaluate("WERKSTATT.schliesse()")
        h = self.s.evaluate(
            '[...document.querySelectorAll(".folie:not([hidden]) .auftraege li")].map(l=>l.classList.contains("ok"))'
        )
        pruef(name, all(h) and self.s.locator(".vor.bereit").count() == 1)
        if self.rahmen:
            b = self.s.evaluate("n=>PIXAKOTHEK.stand().bilder[n]?.length||0", self.lage[0])
            pruef(name + ": eigenes Bild im Rahmen", b > 200)


def werkstaetten(s):
    w = Werkstatt(s)
    s.goto(BASIS + "informatik.html#7-i15")
    s.wait_for_timeout(400)

    if 1 in STUNDEN:
        w.auf(1, "Gib dem Bild eine neue Stimmung")
        w.zu_frueh()
        w.filter("waerme", t=60)
        w.weiter()
        w.taste("Control+z", "Control+y")
        w.weiter()
        w.zu_frueh()
        w.filter("waerme", t=-100)
        w.filter("hell", h=-25)
        w.weiter()
        w.filter("vignette", "filter")
        w.weiter()
        w.weiter(True)
        w.ende()

    if 2 in STUNDEN:
        w.auf(2, "Deine eigene Spielfigur")
        for x, y in (
            [(x, 3) for x in range(4, 12)]
            + [(x, 12) for x in range(4, 12)]
            + [(3, y) for y in range(4, 12)]
            + [(12, y) for y in range(4, 12)]
        ):
            w.klick(x + 0.5, y + 0.5)
        w.weiter()
        w.rgb(255, 210, 31)
        w.knopf("fuellen")
        w.klick(8, 8)
        w.weiter()
        w.zu_frueh()
        w.knopf("pixelstift")
        for farbe, P in (((232, 72, 59), ((6, 9), (7, 9), (8, 9))), ((26, 111, 184), ((5, 6), (10, 6)))):
            w.rgb(*farbe)
            for x, y in P:
                w.klick(x + 0.5, y + 0.5)
        w.weiter()
        w.taste("1")
        w.weiter()
        w.taste("5")
        w.weiter(True)
        w.ende()
        w.auf(2, "Tauscht eure Codes")
        for i in range(8):
            w.klick(i + 0.5, 4.5)
        w.weiter()
        w.weiter(True)
        w.weiter(True)
        w.ende()

    if 3 in STUNDEN:
        w.auf(3, "Baue die Frauenkirche")
        w.knopf("rechteck")
        w.zieh((180, 230), (270, 500))
        w.zu_frueh()
        w.feld("b", 100)
        w.feld("h", 300)
        w.weiter()
        w.rgb(200, 110, 75)
        w.weiter()
        w.knopf("ellipse")
        w.zieh((400, 60), (500, 160), mod="Control")
        w.feld("b", 110)
        w.feld("h", 110)
        w.rgb(110, 180, 160)
        w.weiter()
        w.knopf("auswahl")
        x, y = w.innen("[O[0].x, O[0].y-O[0].h/2-15]")
        a = w.innen("[O[1].x,O[1].y]")
        w.zieh(tuple(a), (x, y))
        w.knopf("r-anordnen")
        w.knopf("unten")
        w.weiter()
        w.taste("Control+a", "Control+g")
        w.weiter()
        w.taste("Control+d")
        t = w.innen("(()=>{const o=O[0].o.find(k=>k.art=='rechteck');return [o.x,o.y]})()")
        w.zieh(tuple(t), (t[0] + 120, t[1]))
        w.weiter()
        w.knopf("rechteck")
        w.zieh((560, 330), (740, 480))
        w.feld("b", 260)
        w.feld("h", 180)
        w.rgb(200, 110, 75)
        w.weiter()
        w.feld("x", t[0] + 120 + 50)
        w.taste("Control+a")
        w.knopf("r-anordnen")
        w.knopf("untenan")
        w.weiter()
        w.weiter(True)
        w.ende()
        w.auf(3, "Ein Tier aus Formen")
        w.knopf("ellipse")
        w.zieh((150, 250), (450, 450))
        w.knopf("ellipse")
        w.zieh((380, 120), (520, 260))
        w.weiter()
        w.taste("Control+a", "Control+g")
        w.weiter()
        w.weiter(True)
        w.ende()

    if 4 in STUNDEN:
        w.auf(4, "Vom Stempel zum Banner")
        w.klick(90, 90)
        w.knopf("fest")
        w.feld("b", 380)
        w.weiter()
        w.klick(480, 90)
        w.feld("b", 380)
        w.weiter()
        for _ in range(8):
            w.knopf("groesser")
        w.weiter()
        w.taste("5")
        w.klick(620, 230)
        w.taste("Delete")
        w.weiter()
        w.knopf("auswahl")
        w.klick(240, 240)
        w.knopf("r-anordnen")
        w.knopf("einzeln")
        w.klick(850, 480)
        w.klick(*w.innen("(()=>{const o=O.find(k=>k.art=='ellipse'&&k.b>300);return [o.x-o.b/2+12,o.y]})()"))
        w.rgb(79, 158, 69)
        w.weiter()
        w.knopf("text")
        w.klick(640, 230)
        s.keyboard.type("Eintritt frei!")
        w.taste("Enter")
        w.weiter()
        w.ende()
        w.auf(4, "Aus Pixel wird Vektor")
        w.knopf("ellipse")
        w.zieh((160, 60), (640, 540), mod="Control")
        w.weiter()
        for i in range(7):
            w.knopf("rechteck")
            w.zieh((250 + 30 * i, 200), (270 + 30 * i, 220 + 10 * i))
        w.weiter()
        for _ in range(8):
            w.knopf("groesser")
        w.weiter()
        w.ende()

    if 5 in STUNDEN:
        w.auf(5, "Zoomen ist nicht Skalieren")
        for _ in range(16):
            w.knopf("groesser")
        w.weiter()
        w.taste("5")
        w.weiter()
        for b in (60, 900):
            w.menue("bild", "b-groesse")
            w.feld("b", b, ".ws-dialog")
            s.locator(".ws-dialog .haupt").click() if s.locator(".ws-dialog .haupt").count() else None
            s.wait_for_timeout(200)
            w.weiter()
        w.taste("Control+z", "Control+z")
        w.weiter()
        w.menue("bild", "b-groesse")
        w.feld("b", 600, ".ws-dialog")
        s.locator(".ws-dialog .haupt").click() if s.locator(".ws-dialog .haupt").count() else None
        w.weiter()
        w.ende()

    if 6 in STUNDEN:
        w.auf(6, "Das farblose Glasfenster")
        for farbe, x, y in (((255, 210, 31), 650, 150), ((26, 111, 184), 60, 570), ((192, 57, 43), 740, 385)):
            w.rgb(*farbe)
            w.klick(x, y)
            w.weiter()
        w.rgb(142, 214, 248)
        for x, y in ((107, 67), (327, 67), (527, 67), (807, 67), (857, 217), (807, 337), (507, 187)):
            w.klick(x, y)
        w.weiter()
        w.knopf("pipette")
        w.klick(740, 385)
        w.knopf("fuellen")
        w.klick(341, 431)
        w.klick(251, 456)
        w.weiter()
        for farbe, P in (
            ((79, 158, 69), ((866, 422),)),
            ((154, 167, 176), ((476, 326), (210, 330))),
            ((138, 90, 51), ((296, 531),)),
            ((240, 220, 190), ((746, 446),)),
        ):
            w.rgb(*farbe)
            for x, y in P:
                w.klick(x, y)
        w.weiter()
        w.ende()

    if 7 in STUNDEN:
        w.auf(7, "Ein Poster mit wenigen Farben")
        w.filter("poster", n=3)
        w.weiter()
        w.filter("hell", k=30)
        w.weiter()
        w.filter("farbton", f=120)
        w.weiter()
        for _ in range(8):
            w.knopf("groesser")
        w.weiter()
        w.weiter(True)
        w.ende()

    if 8 in STUNDEN:
        w.auf(8, "Richtig speichern")
        w.zieh((660, 430), (560, 450))
        w.weiter()
        w.knopf("r-ebenen")
        w.ebene("Hintergrund", ".wk")
        w.weiter()
        print("  ", w.export("png"))
        w.weiter()
        w.zu_frueh()
        w.ebene("Hintergrund", ".wk")
        w.weiter()
        print("  ", w.export("jpg"))
        w.weiter()
        w.ende()

    if 9 in STUNDEN:
        w.auf(9, "Rette das Gemälde")
        w.menue("bild", "b-rechts")
        w.zu_frueh()
        w.taste("Control+z")
        w.menue("bild", "b-links")
        w.weiter()
        w.knopf("form")
        for g in (3, 7):
            w.feld("fw", g)
            w.zu_frueh()
        w.feld("fw", 5)
        s.screenshot(path=AUS + "x15_gerade.png")
        w.weiter()
        w.knopf("zuschneiden")
        w.zieh((130, 130), (1070, 770))
        w.taste("Enter")
        w.zu_frueh()
        w.taste("Control+z")
        w.zieh((156, 156), (1044, 744))
        w.taste("Enter")
        w.weiter()
        w.menue("bild", "b-groesse")
        w.feld("b", 900, ".ws-dialog")
        s.locator(".ws-dialog .haupt").click() if s.locator(".ws-dialog .haupt").count() else None
        w.weiter()
        w.ende()

        w.auf(9, "Ein Bild, drei Zwecke")

        def schnitt(format, k):
            s.select_option(".ws [data-k=format] select", format)
            s.wait_for_timeout(60)
            r = w.innen("[P.b,P.h]")
            v = eval(format.replace(":", "/"))
            b = min(r[0] * 0.8, r[1] * 0.8 * v)
            # Rahmen verkleinern, dann an seinen Platz schieben
            ecke = (r[0] / 2 + b / 2, r[1] / 2 + b / v / 2)
            links, oben_ = r[0] / 2 - b / 2, r[1] / 2 - b / v / 2
            breite = k[2] - k[0]
            w.zieh(ecke, (links + breite, oben_ + breite / v))
            m = (links + breite / 2, oben_ + breite / v / 2)
            w.zieh(m, ((k[0] + k[2]) / 2, (k[1] + k[3]) / 2))
            w.taste("Enter")
            s.wait_for_timeout(120)

        schnitt("1:1", (55, 405, 245, 595))
        s.screenshot(path=AUS + "x15_profil.png")
        w.weiter()
        w.taste("Control+z")
        w.weiter()
        schnitt("9:16", (470, 20, 770, 553))
        s.screenshot(path=AUS + "x15_handy.png")
        w.weiter()
        w.taste("Control+z")
        schnitt("16:9", (520, 330, 900, 544))
        s.screenshot(path=AUS + "x15_titel.png")
        w.weiter()
        w.ende()

        w.auf(9, "Der halbe Schmetterling")
        w.menue("ebene", "e-doppelt")
        w.weiter()
        w.menue("ebene", "e-spiegelh")
        w.weiter()
        w.zieh((250, 250), (540, 254))
        w.zu_frueh()
        # Die gespiegelte Hälfte beginnt bei x = 450. Zwei Pixel daneben ist noch in Ordnung.
        for _ in range(452 - w.innen("P.ebenen[2].x+(P.ebenen[2].c.width-320)/2|0")):
            w.taste("ArrowRight")
        s.screenshot(path=AUS + "x15_falter.png")
        w.weiter()
        w.ende()

        w.auf(9, "Spiegelung im See")
        w.zieh((1, 1), (899, 420))
        w.weiter()
        w.menue("ebene", "e-ausschnitt")
        w.weiter()
        w.menue("ebene", "e-spiegelv")
        w.knopf("verschieben")
        w.zieh((450, 200), (450, 560), mod="Control")
        w.weiter()
        w.knopf("r-ebenen")
        w.regler("e-deck", 40)
        s.screenshot(path=AUS + "x15_see.png")
        w.weiter()
        w.ende()

    if 10 in STUNDEN:
        w.auf(10, "Licht an!")
        w.filter("hell", h=59)
        w.zu_frueh()
        w.taste("Control+z")
        w.filter("hell", h=59, k=93)
        w.weiter()
        w.filter("hell", h=70)
        w.weiter()
        w.taste("Control+z")
        w.weiter()
        w.filter("farbton", s=20)
        w.weiter()
        w.ende()

        w.auf(10, "Der König braucht Pflege")
        w.knopf("quelle")
        w.klick(130, 220)
        w.weiter()
        for y in (270, 290, 310):
            w.zieh((95, y), (165, y))
        w.weiter()
        w.regler("gr", 14)
        w.knopf("quelle")
        w.klick(372, 274)
        for y in (292, 299, 306):
            w.zieh((362, y), (382, y))
        s.screenshot(path=AUS + "x15_loewe.png")
        w.weiter()
        w.regler("gr", 24)
        w.knopf("quelle")
        w.klick(196, 514)
        for y in (540, 550, 560, 570):
            w.zieh((152, y), (184, y))
        w.weiter()
        w.weiter(True)
        w.ende()

        w.auf(10, "Aus eins mach drei")
        w.knopf("quelle")
        w.klick(257, 382)
        w.weiter()
        w.klick(480, 420)
        w.zu_frueh()
        w.klick(660, 380)
        s.screenshot(path=AUS + "x15_enten.png")
        w.weiter()
        w.weiter(True)
        w.ende()

        w.auf(10, "Frieda ist schon weg")
        w.regler("gr", 60)
        w.knopf("quelle")
        w.klick(480, 440)
        for y in range(380, 490, 14):
            w.zieh((715, y), (840, y))
        s.screenshot(path=AUS + "x15_frieda.png")
        w.weiter()
        w.weiter(True)
        w.ende()

    if 11 in STUNDEN:
        w.auf(11, "Rosi ohne Wand")
        w.klick(60, 60)
        w.weiter()
        w.taste("Delete")
        w.weiter()
        w.taste("Control+Shift+a")
        w.weiter()
        print("  ", w.export("png"))
        w.weiter()
        w.ende()

        w.auf(11, "Ella auf dem Marienplatz")
        m = lambda x, y: (75 + x * 0.8333, 70 + y * 0.8333)
        U = (
            (100, 560),
            (70, 420),
            (120, 300),
            (190, 210),
            (330, 190),
            (560, 225),
            (680, 290),
            (725, 380),
            (725, 480),
            (675, 480),
            (670, 575),
            (300, 575),
            (290, 480),
            (220, 480),
            (215, 560),
        )
        w.zieh(*[m(*p) for p in U], m(100, 555), n=4)
        s.screenshot(path=AUS + "x15_lasso.png")
        w.weiter()
        w.taste("Control+i", "Delete")
        w.weiter()
        w.zu_frueh()
        w.taste("Control+Shift+a")
        w.knopf("zauberstab")
        s.locator('.ws [data-k=modusA] [data-w="plus"]').click()
        w.regler("tol", 30)
        for p in ((500, 232), (136, 271), (110, 548), (246, 439), (672, 490), (500, 530), (712, 420)):
            w.klick(*m(*p))
        w.taste("Delete")
        s.screenshot(path=AUS + "x15_ella1.png")
        w.weiter()
        w.taste("Control+Shift+a")
        w.knopf("form")
        w.feld("fb", 450)
        w.weiter()
        w.knopf("eneu")
        w.knopf("erunter")
        w.knopf("pinsel")
        w.rgb(0, 0, 0)
        w.knopf("r-ebenen")
        w.zieh((300, 500), (600, 505))
        w.weiter()
        w.regler("e-deck", 30)
        s.screenshot(path=AUS + "x15_ella2.png")
        w.weiter()
        w.ende()

        w.auf(11, "Hinter der Laterne")
        w.knopf("r-ebenen")
        w.ebene("Ella", ".wk")
        w.ebene("Marienplatz")
        w.weiter()
        w.zieh(
            (715, 265),
            (765, 265),
            (762, 330),
            (748, 335),
            (746, 455),
            (760, 475),
            (720, 475),
            (734, 455),
            (732, 335),
            (716, 330),
            (715, 268),
            n=4,
        )
        w.menue("ebene", "e-ausschnitt")
        w.weiter()
        w.ebene("Ella", ".wk")
        w.knopf("ehoch")
        s.screenshot(path=AUS + "x15_laterne.png")
        w.weiter()
        w.ende()

    if 12 in STUNDEN:
        w.auf(12, "Stell das Diagramm richtig")
        w.klick(230, 490)
        s.wait_for_timeout(60)
        w.zieh((230, 460), (230, 120))
        print("   H:", w.innen("O[0].h"), "Y:", w.innen("O[0].y"))
        s.screenshot(path=AUS + "x15_saeule.png")
        w.weiter()
        w.klick(430, 480)
        w.feld("y", 120)
        w.feld("h", 400)
        w.weiter()
        w.zu_frueh()
        w.taste("Control+a")
        w.rgb(29, 124, 161)
        w.weiter()
        w.taste("Control+g")
        w.weiter()
        w.weiter(True)
        print("  ", w.export())
        w.weiter()
        w.ende()
        w.auf(12, "Lüge mit Absicht")
        for i, h in enumerate((300, 180, 60)):
            w.knopf("rechteck")
            w.zieh((150 + i * 180, 480 - h), (250 + i * 180, 480))
        w.weiter()
        for i, t in enumerate(("Montag: 50", "Dienstag: 48", "Mittwoch: 46", "Achtung, dieses Diagramm täuscht!")):
            w.knopf("text")
            w.klick(200 + i * 180, 520) if i < 3 else w.klick(400, 570)
            s.keyboard.type(t)
            w.taste("Enter")
            if i == 2:
                w.weiter()
        w.weiter()
        w.ende()

    if 13 in STUNDEN:
        w.auf(13, "Baue deine Montage")

        def hol(name):
            w.knopf("sammlung")
            s.locator(".ws-dialog .sammlung button").filter(has_text=name).first.click()
            s.wait_for_timeout(350)

        hol("Olympiapark")
        w.weiter()
        for n in ("UFO", "Dino", "Hai"):
            hol(n)
        w.weiter()
        w.knopf("form")
        w.feld("fb", 200)
        w.weiter()
        w.knopf("eneu")
        w.knopf("erunter")
        w.knopf("pinsel")
        w.zieh((300, 500), (420, 505))
        w.knopf("r-ebenen")
        w.regler("e-deck", 30)
        w.weiter()
        w.ebene("Dino")
        w.filter("hell", h=-10)
        w.weiter()
        w.weiter(True)
        w.knopf("text")
        w.klick(60, 560)
        s.keyboard.type("Montage: Anna")
        w.taste("Enter")
        w.weiter()
        print("  ", w.export("jpg"))
        s.screenshot(path=AUS + "x15_montage.png")
        w.weiter()
        w.ende()

        w.auf(13, "Und jetzt bei Nacht")
        w.filter("hell", h=-60)
        w.filter("waerme", t=-60)
        w.weiter()
        w.knopf("fuellen")
        for x, y in ((55, 293), (87, 293), (111, 350), (152, 293), (190, 290)):
            w.klick(x, y)
        w.weiter()
        w.knopf("r-ebenen")
        w.knopf("eneu")
        w.knopf("pinsel")
        w.klick(740, 300)
        w.regler("e-deck", 40)
        s.screenshot(path=AUS + "x15_nacht.png")
        w.weiter()
        w.ende()

    if 14 in STUNDEN:
        w.auf(14, "Stell selbst eine Falle")
        w.zu_frueh()
        w.knopf("quelle")
        w.klick(100, 120)
        for x in (300, 400, 500):
            w.klick(x, 250)
        w.weiter()
        print("  ", w.export("png"))
        w.weiter()
        w.weiter(True)
        w.ende()


# ---------- Spiele und Labore ----------
class Spiel:
    def __init__(self, s):
        self.s = s

    def q(self, css):
        return self.s.locator(".folie:not([hidden]) .w15 " + css)

    def satz(self):
        return self.q(".satz").first.inner_text()

    def ja(self):
        return "ja" in (self.q(".satz").first.get_attribute("class") or "")

    def tipp(self, x, y, css=".w15-bild"):
        """Klick auf eine Stelle in Prozent"""
        r = self.q(css).first.bounding_box()
        self.s.mouse.click(r["x"] + r["width"] * x / 100, r["y"] + r["height"] * y / 100)
        self.s.wait_for_timeout(40)

    def schieb(self, css, wert, nr=0):
        self.q(css).nth(nr).evaluate("(f,v)=>{f.value=v;f.dispatchEvent(new Event('input',{bubbles:true}))}", str(wert))
        self.s.wait_for_timeout(30)

    def wahl(self, nr, css=".w15-wahl"):
        self.q(f'{css} [data-w="{nr}"]').click()
        self.s.wait_for_timeout(40)

    # Jedes Spiel einmal lösen, dazwischen mindestens ein Fehler
    def bildstellen(self, d):
        self.tipp(1.5, 1.5)
        assert self.q(".w15-ringe span").count() == 0
        if d.get("vorher"):
            self.schieb(".w15-schieb", 0)
        if d.get("geheim"):
            self.tipp(*d["geheim"][:2])
            assert self.q(".geheim").count() == 1 and self.q(".w15-stand .ja").count() == 0
        for i, z in enumerate(d["stellen"]):
            o = z.get("z", z["o"])[-1] if isinstance(z, dict) else z
            self.tipp(o[0], o[1])
            assert self.q(".w15-stand .ja").count() == i + 1, z

    def bildausschnitt(self, d):
        self.q(".los").click()
        assert not self.ja()
        for z in d["ziele"]:
            self.tipp(z["x"], z["y"], ".w15-gross")
            self.q(".los").click()
            assert self.ja(), z

    def pixellupe(self, d):
        self.tipp(1, 1)
        assert not self.ja()
        for text, farbe, tol in d["ziele"]:
            o = self.s.evaluate(
                """async([src,b,h,t])=>{const i=new Image();i.src=src;await i.decode();const c=document.createElement("canvas");
                c.width=b;c.height=Math.round(i.naturalHeight*b/i.naturalWidth);const g=c.getContext("2d");g.imageSmoothingQuality="high";
                g.drawImage(i,0,0,c.width,c.height);const D=g.getImageData(0,0,c.width,c.height).data,z=[1,3,5].map(k=>parseInt(h.slice(k,k+2),16));
                // Die Nachbarn müssen auch passen, sonst trifft der Klick vielleicht den Rand
                const f=k=>Math.max(...z.map((v,j)=>Math.abs(v-(D[k+j]??999)))),w=c.width*4;
                let best=[1e9];for(let k=0;k<D.length;k+=4){const e=Math.max(f(k),f(k-4),f(k+4),f(k-w),f(k+w));if(e<best[0])best=[e,k/4%c.width,Math.floor(k/4/c.width)]}
                return [best[0],(best[1]+.5)/c.width*100,(best[2]+.5)/c.height*100]}""",
                [d["bild"], d.get("breite", 300), farbe, tol],
            )
            assert o[0] <= tol, (text, o)
            self.tipp(o[1], o[2])
            assert self.ja(), (text, o)

    def pixelcode(self, d):
        for i, b in enumerate(d["bilder"]):
            leer = list(b["farben"])[0]
            for f in list(b["farben"])[1:]:
                self.q(f'.w15-farben [data-k="{f}"]').click()
                for y, z in enumerate(b["zeilen"]):
                    for x, c in enumerate(z):
                        if c == f and c != leer:
                            self.q(f'.w15-zeile [data-x="{x}"][data-y="{y}"]').click()
            assert self.q(".fertig").count() == 1, b["name"]
            if i + 1 < len(d["bilder"]):
                self.q(".w15-fuss button").click()

    def bauplan(self, d):
        for text, L in d["ziele"]:
            for id_, was, *w in L:
                nr = [f["id"] for f in d["formen"]].index(id_)
                p = self.q(f'.w15-plan [data-i="{nr}"]')
                if was == "farbe":
                    p.locator("select").select_option(w[0])
                else:
                    p.locator(f'[data-w="{was}"]').fill(str((w[0] + w[1]) // 2))
        assert self.q(".w15-stand .ja").count() == len(d["ziele"])

    def gross(self, d):
        self.schieb("input", 20)
        for i, f in enumerate(d["fragen"]):
            self.wahl((f[2] + 1) % len(f[1]))
            assert not self.ja()
            self.wahl(f[2])

    def beratung(self, d):
        for i, k in enumerate(d["kunden"]):
            n = len(k.get("wahl") or d["wahl"])
            if not i % 2:
                self.wahl((k["richtig"] + 1) % n)
                assert not self.ja()
            self.wahl(k["richtig"])
            if k.get("gruende"):
                self.wahl(k["grund"])
            if i + 1 < len(d["kunden"]):
                self.q(".weiter").click()
        assert f"{len(d['kunden']) // 2} von {len(d['kunden'])}" in self.satz(), self.satz()

    def bilderraten(self, d):
        self.s.wait_for_timeout(300)
        for i, b in enumerate(d["bilder"]):
            self.q(".mehr").click()
            self.q(f'[data-t="{b[2]}"]').click()
            assert not self.ja()
            self.q(f'[data-t="{b[1]}"]').click()
            self.s.wait_for_timeout(100)
            assert self.ja()
            if i + 1 < len(d["bilder"]):
                self.q(".weiter").click()
                self.s.wait_for_timeout(300)

    def zoll(self, d):
        for i, z in enumerate(d["ziele"]):
            self.schieb("input", 0)
            self.q(".w15-fuss button").click()
            assert not self.ja()
            self.schieb("input", [10, 20, 30, 50, 72, 100, 150, 200, 300].index(z[1]))
            self.q(".w15-fuss button").click()

    def lampen(self, d):
        for i, z in enumerate(d["ziele"]):
            for k, v in enumerate(z[2]):
                self.schieb(".w15-schieber input", v, k)
            assert self.q(".w15-farbziele .ja").count() == i + 1, z

    patronen = lampen

    def farbtiefe(self, d):
        self.s.wait_for_timeout(300)
        for z in d["ziele"]:
            self.q(".w15-bit button").filter(has_text=f"{z[1]} Bit").first.click()
            self.s.wait_for_timeout(400)

    def durchsichtig(self, d):
        self.s.wait_for_timeout(400)
        for i in (1, 2, 0):
            self.q(".w15-bit button").nth(i).click()
        for f in d["fragen"]:
            self.wahl((f[2] + 1) % 3)
            assert not self.ja()
            self.wahl(f[2])

    def formate(self, d):
        self.s.wait_for_timeout(1500)
        for f in d["fragen"]:
            if not f["bild"]:
                self.q(".w15-balken button").nth((f["richtig"] + 1) % 5).click()
                assert not self.ja() or "Vergleiche" in self.satz()
            self.q(".w15-bit button").nth(f["bild"]).click()
            self.s.wait_for_timeout(1200)
            self.q(".w15-balken button").nth(f["richtig"]).click()
            self.s.wait_for_timeout(100)
        g = self.q(".w15-balken output").all_inner_texts()
        z = [float(x.replace("MB", "").replace("kB", "").replace(",", ".")) * (1000 if "MB" in x else 1) for x in g]
        print("   Dateigrößen der Zeichnung:", g)
        assert min(z) == z[2] and z[3] > z[1], g

    def spiegelbrief(self, d):
        self.q('[data-t="r"]').click()
        assert "spiegelverkehrt" in self.satz()
        self.q('[data-t="v"]').click()
        for _ in range(4):
            if not self.ja():
                self.q('[data-t="l"]').click()
        assert self.ja()

    def dunkelkammer(self, d):
        x, y, _ = d["orte"][4]
        self.tipp(x, y)
        assert not self.ja()
        self.schieb(".w15-schieber input", 70)
        self.tipp(5, 5)
        assert not self.ja()
        self.tipp(x, y)

    def achse(self, d):
        for z in d["ziele"]:
            self.q(".w15-fuss button").click()
            assert not self.ja()
            self.schieb("input", z[1])
            self.q(".w15-fuss button").click()

    def spur(self, d):
        for f in d["fragen"]:
            if f.get("wahl"):
                self.wahl((f["richtig"] + 1) % len(f["wahl"]))
                assert not self.ja()
                self.wahl(f["richtig"])
            elif f.get("zahl"):
                for z in ("999", f["zahl"]):
                    self.q("form input").fill(z)
                    self.q("form button").click()
            else:
                falsch = next(i for i in self.s.evaluate("Object.keys(PIXAKOTHEK.LEUTE)") if i not in f["wer"])
                self.q(f'[data-id="{falsch}"]').click()
                assert self.q(".w15-karten .nein").count() == 1
                for w in f["wer"]:
                    self.q(f'[data-id="{w}"]').click()
            self.s.wait_for_timeout(40)


def spiele(s):
    s.goto(BASIS + "informatik.html#7-i15")
    s.reload()
    s.wait_for_timeout(500)
    L = s.evaluate(
        "THEMEN.i15.kapitel.flatMap((k,i)=>k.schritte.map((x,j)=>x.art=='spiel'&&x.name in WERKZEUGE&&x.daten?[i+1,j+1,x.titel,x.name,x.daten]:0)).filter(Boolean)"
    )
    sp = Spiel(s)
    for k, n, titel, name, d in L:
        s.goto(BASIS + f"informatik.html#7-i15-{k}/{n}")
        s.wait_for_timeout(450)
        grund = ""
        try:
            getattr(sp, name)(d)
        except AssertionError as e:
            grund = f"Fehler beim Spielen {e}"
        s.wait_for_timeout(120)
        ok = not grund and s.locator(".vor.bereit").count() == 1
        if ok and d.get("spur"):
            zettel = sp.q(".pk-zettel:visible").count() == 1
            ok = zettel and s.evaluate("n=>PIXAKOTHEK.stand().spuren[n]===true", d["spur"])
            grund = "" if ok else "keine Spur"
        # Auch nach dem Lösen, mit Zettel, muss alles auf den Bildschirm passen
        for b, h in ((1366, 620), (1280, 585), (1024, 690), (1366, 768)):
            s.set_viewport_size({"width": b, "height": h})
            s.wait_for_timeout(120)
            zu_viel = s.evaluate(
                "(()=>{const f=document.querySelector('.folie:not([hidden]) .feld');return Math.max(f.scrollHeight-f.clientHeight,f.scrollWidth-f.clientWidth)})()"
            )
            if ok and zu_viel > 1:
                ok, grund = False, f"{zu_viel} Punkte zu groß bei {b} x {h}"
                s.screenshot(path=f"{AUS}x15_spiel_{k}_{n}.png")
        s.screenshot(path=f"{AUS}s15_{k:02}_{n:02}.png")
        pruef(f"Spiel {k}/{n} {name}: {titel}", grund or ok)
    pruef("Alle Spuren gesichert", s.evaluate("Object.keys(PIXAKOTHEK.stand().spuren).length"), 13)
    pruef(
        "Nur Susi bleibt übrig",
        s.evaluate("Object.keys(PIXAKOTHEK.LEUTE).filter(x=>!PIXAKOTHEK.raus().includes(x)).join()"),
        "susi",
    )


# ---------- Übersicht, Code, Merken, Urkunde ----------
def saal(s):
    s.goto(BASIS + "informatik.html#7-i14")
    s.evaluate("localStorage.clear()")
    s.reload()
    s.wait_for_timeout(400)
    fertig = "n=>{const S=PIXAKOTHEK.stand();for(let i=0;i<n;i++)S.fertig[i]=true;[1,2,3,4,5,6,7,8,9,10,11,12,14].forEach(k=>{if(k<=n)S.spuren[k]=true})}"
    zeig = lambda: (
        s.evaluate("location.hash='#7-i14'"),
        s.wait_for_timeout(250),
        s.evaluate("location.hash='#7-i15'"),
        s.wait_for_timeout(350),
    )
    zeig()
    pruef("Am Anfang 14 leere Rahmen", s.locator(".pk-wand li:not(.da)").count(), 14)
    pruef("Am Anfang keine Urkunde", s.locator(".pk-druck").count(), 0)
    s.evaluate(fertig, 11)
    s.evaluate(
        "()=>{const c=document.createElement('canvas');c.width=c.height=16;c.getContext('2d').fillRect(2,2,9,9);PIXAKOTHEK.haenge(2,c);const d=document.createElement('canvas');d.width=900;d.height=600;d.getContext('2d').fillRect(0,0,400,300);PIXAKOTHEK.haenge(9,d)}"
    )
    zeig()
    pruef("Elf Bilder gerettet", s.locator(".pk-wand li.da").count(), 11)
    pruef("Kacheln mit „Gerettet“", s.locator('text="Gerettet"').count(), 11)
    pruef("Noch keine Urkunde", s.locator(".pk-druck").count(), 0)
    pruef("Kleines Bild bleibt pixelig", s.locator(".pk-wand img.px").count(), 1)
    pruef("Sechs Verdächtige durchgestrichen", s.locator(".pk-koepfe .weg").count(), 6)
    s.click(".pk-auf")
    s.wait_for_timeout(150)
    pruef(
        "Akte: elf Spuren, sechs Zeilen grau",
        [s.locator(".pk-spuren li").count(), s.locator(".pk-tafel .weg").count()],
        [11, 6],
    )
    s.click(".pk-akte .zu")
    code = s.evaluate("PIXAKOTHEK.code()")
    # Merken: die Bilder bleiben auf dem Gerät
    s.check(".pk-merk input")
    s.reload()
    s.wait_for_timeout(500)
    pruef(
        "Gemerkt: Bilder und eigene Bilder noch da",
        [s.locator(".pk-wand li.da").count(), s.locator(".pk-wand img[src^=data]").count()],
        [11, 2],
    )
    s.uncheck(".pk-merk input")
    pruef("Nicht mehr gemerkt", s.evaluate("localStorage.getItem('pixakothek15')"), None)
    s.reload()
    s.wait_for_timeout(500)
    pruef("Nach dem Neuladen leer", s.locator(".pk-wand li.da").count(), 0)
    for falsch in ("XXX-XXXX", code[:-1] + ("B" if code[-1] != "B" else "C"), "", "abc"):
        s.fill("#pk-ein", falsch)
        s.click(".pk-code button")
        pruef(f"Falscher Code „{falsch}“ abgelehnt", "stimmt nicht" in s.inner_text(".pk-meldung"))
    s.fill("#pk-ein", code.lower().replace("-", " "))
    s.click(".pk-code button")
    s.wait_for_timeout(300)
    pruef("Willkommen nach dem Laden", "Willkommen zurück! 11 von 14" in s.inner_text(".pk-meldung"))
    pruef("Code geladen", [s.locator(".pk-wand li.da").count(), s.evaluate("PIXAKOTHEK.raus().length")], [11, 6])
    n = s.evaluate(
        """()=>{let gut=0,falsch=0;const S=PIXAKOTHEK.stand();const merk=JSON.stringify(S);for(let i=0;i<400;i++){
        S.fertig=S.fertig.map(()=>Math.random()<.5);S.spuren={};[1,2,3,4,5,6,7,8,9,10,11,12,14].forEach(k=>{if(Math.random()<.5)S.spuren[k]=true});
        const v=JSON.stringify([S.fertig,Object.keys(S.spuren)]),c=PIXAKOTHEK.code();S.fertig=S.fertig.map(()=>false);S.spuren={};
        gut+=PIXAKOTHEK.lies(c)&&JSON.stringify([S.fertig,Object.keys(S.spuren)])==v;
        const z='BCDFGHJKLMNPQRSTVWXYZ23456789',p=[0,1,2,4,5,6,7][i%7],d=c.split('');d[p]=z[(z.indexOf(d[p])+1+i%27)%29];falsch+=PIXAKOTHEK.lies(d.join(''))}
        const m=JSON.parse(merk);S.fertig=m.fertig;S.spuren=m.spuren;return [gut,falsch]}"""
    )
    pruef("400 zufällige Codes richtig gelesen", n[0], 400)
    pruef(f"Tippfehler im Code erkannt ({n[1]} von 400 übersehen)", n[1] <= 12)
    s.evaluate(fertig, 14)
    zeig()
    pruef("Urkunde ab zwölf Bildern", s.locator(".pk-druck").count(), 1)
    s.click(".pk-druck")
    s.fill(".pk-name input", "Anna Beispiel")
    pruef("Urkunde nennt den gelösten Fall", "gelöst" in s.inner_text(".pk-urkunde"))
    s.pdf(path=AUS + "x15_urkunde.pdf", format="A4", print_background=True)
    from pypdf import PdfReader

    pruef("Urkunde ist eine Seite", len(PdfReader(AUS + "x15_urkunde.pdf").pages), 1)
    s.click(".pk-dialog .zu")
    # Letzte Seite einer Kachel
    s.goto(BASIS + "informatik.html#7-i15-6/ende")
    s.wait_for_timeout(500)
    pruef(
        "Letzte Seite zeigt Bild und Code",
        [s.locator(".pk-einzeln img").count(), s.evaluate("PIXAKOTHEK.code()") in s.inner_text(".pk-ende")],
        [1, True],
    )


def main():
    with sync_playwright() as p:
        b = p.chromium.launch(executable_path="/usr/bin/google-chrome", args=["--no-sandbox"])
        s = b.new_page(viewport={"width": 1366, "height": 768}, accept_downloads=True, locale="de-DE")
        s.set_default_timeout(7000)
        s.route("https://**", lambda r: r.abort())
        s.on("pageerror", lambda e: (FEHLER.append("JS " + str(e)), print("JS", e)))
        s.on("dialog", lambda d: d.accept())
        if STUNDEN:
            try:
                werkstaetten(s)
            except Exception as e:
                FEHLER.append("Abbruch")
                print("ABBRUCH", str(e)[:900])
                s.screenshot(path=AUS + "x15_abbruch.png")
        if not WAS or "spiele" in WAS:
            spiele(s)
        if not WAS or "saal" in WAS:
            saal(s)
        b.close()
    print("Fehler:", FEHLER or "keine")
    sys.exit(bool(FEHLER))


if __name__ == "__main__":
    main()
