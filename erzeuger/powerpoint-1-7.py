"""PowerPoint-Dateien für Modul 1.7: Karls Beispiel, Zwischenstände der München-Präsentation, Karls Katastrophe, Gerüst.

Aufruf im Ordner der Webseite: python3 erzeuger/powerpoint-1-7.py
"""
import copy, datetime, os, re
from ort import SEITE
from lxml import etree
from pptx import Presentation
from pptx.dml.color import RGBColor
from pptx.enum.dml import MSO_THEME_COLOR as TF
from pptx.enum.shapes import MSO_SHAPE
from pptx.oxml.ns import qn
from pptx.util import Emu, Pt

os.chdir(SEITE)
B = "bilder/muenchen/"
NS = 'xmlns:p="http://schemas.openxmlformats.org/presentationml/2006/main" xmlns:a="http://schemas.openxmlformats.org/drawingml/2006/main" xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships"'
cm = lambda x: Emu(int(x * 360000))
LAYOUTS = ["Titelfolie", "Titel und Inhalt", "Abschnittsüberschrift", "Zwei Inhalte", "Vergleich", "Nur Titel", "Leer", "Inhalt mit Überschrift", "Bild mit Überschrift", "Titel und vertikaler Text", "Vertikaler Titel und Text"]
DEUTSCH = {
    "Click to edit Master title style": "Titelmasterformat durch Klicken bearbeiten",
    "Click to edit Master subtitle style": "Master-Untertitelformat bearbeiten",
    "Click to edit Master text styles": "Mastertextformat bearbeiten",
    "Second level": "Zweite Ebene", "Third level": "Dritte Ebene", "Fourth level": "Vierte Ebene", "Fifth level": "Fünfte Ebene",
    "Click icon to add picture": "Bild durch Klicken auf Symbol hinzufügen",
}


def basis(name="München", farben=("1F3A5F", "1A6FB8", "E8483B", "FFD21F", "4F8A3A", "8ED6F8", "B9773F")):
    """Leere Präsentation im Format 16:9 mit deutschen Layouts und eigenem Design"""
    P = Presentation()
    P.slide_width, P.slide_height = Emu(12192000), Emu(6858000)
    M = P.slide_master
    for teil, x in [(l, l._element) for l in P.slide_layouts] + [(M, M._element)]:
        for f in x.iter(qn("a:xfrm")):
            o, e = f.find(qn("a:off")), f.find(qn("a:ext"))
            o.set("x", str(round(int(o.get("x")) * 4 / 3))), e.set("cx", str(round(int(e.get("cx")) * 4 / 3)))
        for t in x.iter(qn("a:t")):
            t.text = DEUTSCH.get(t.text, t.text)
        for r in x.iter(qn("a:rPr"), qn("a:endParaRPr")):
            if r.get("lang"):
                r.set("lang", "de-DE")
    for l, n in zip(P.slide_layouts, LAYOUTS):
        l._element.cSld.set("name", n)
    # Design: Farben und Schriften
    teil = next(r.target_part for r in M.part.rels.values() if r.reltype.endswith("/theme"))
    T = etree.fromstring(teil.blob)
    a = "{http://schemas.openxmlformats.org/drawingml/2006/main}"
    T.set("name", name), T.find(f".//{a}clrScheme").set("name", name), T.find(f".//{a}fontScheme").set("name", name)
    for k, w in zip(("dk2", "accent1", "accent2", "accent3", "accent4", "accent5", "accent6"), farben):
        f = T.find(f".//{a}clrScheme/{a}{k}")
        for c in list(f):
            f.remove(c)
        etree.SubElement(f, f"{a}srgbClr").set("val", w)
    teil._blob = etree.tostring(T, xml_declaration=True, encoding="UTF-8", standalone=True)
    # Titel links, fett und in der Hauptfarbe
    S = M._element.find(qn("p:txStyles"))
    t = S.find(qn("p:titleStyle")).find(qn("a:lvl1pPr"))
    t.set("algn", "l")
    d = t.find(qn("a:defRPr"))
    d.set("sz", "4000"), d.set("b", "1")
    d.find(qn("a:solidFill"))[0].set("val", "accent1")
    for i, g in enumerate((2800, 2400, 2000, 1800, 1800)):
        S.find(qn("p:bodyStyle")).find(qn(f"a:lvl{i+1}pPr")).find(qn("a:defRPr")).set("sz", str(g))
    # Lage von Titel und Text auf dem Master, bei zwei Inhalten rechts mehr Platz für das Bild
    lage(M.placeholders[0], 1.3, .8, 31.2, 2.6), lage(M.placeholders[1], 1.3, 4, 31.2, 13.4)
    z = P.slide_layouts[3].placeholders
    lage(z[1], 1.3, 4, 14.6, 13.4), lage(z[2], 16.7, 4, 15.8, 13.4)
    for q in (z[1], z[2]):
        for i, g in enumerate((2800, 2400, 2000, 1800, 1800)):
            e = q._element.find(".//" + qn(f"a:lvl{i+1}pPr"))
            if e is not None:
                e.find(qn("a:defRPr")).set("sz", str(g))
    # Titelfolie: farbiger Hintergrund, weiße Schrift
    l = P.slide_layouts[0]
    l._element.cSld.insert(0, etree.fromstring(f'<p:bg {NS}><p:bgPr><a:solidFill><a:schemeClr val="accent1"/></a:solidFill><a:effectLst/></p:bgPr></p:bg>'))
    lage(l.placeholders[0], 1.8, 5, 17.5, 5), lage(l.placeholders[1], 1.8, 10.4, 17.5, 2.6)
    for q, g in ((l.placeholders[0], 5400), (l.placeholders[1], 2800)):
        s = q._element.txBody.find(qn("a:lstStyle"))
        for k in list(s):
            s.remove(k)
        s.append(etree.fromstring(f'<a:lvl1pPr {NS} marL="0" indent="0" algn="l"><a:buNone/><a:defRPr sz="{g}" b="{int(g > 4000)}"><a:solidFill><a:schemeClr val="bg1"/></a:solidFill></a:defRPr></a:lvl1pPr>'))
    l.placeholders[0]._element.txBody.find(qn("a:bodyPr")).set("anchor", "b")
    return P


def lage(s, x, y, w, h):
    s.left, s.top, s.width, s.height = cm(x), cm(y), cm(w), cm(h)


def punkte(feld, T):
    f = feld.text_frame
    for i, t in enumerate(T):
        (f.paragraphs[0] if not i else f.add_paragraph()).text = t


def bild(s, datei, x, y, w, alt, h=None):
    q = s.shapes.add_picture(B + datei, cm(x), cm(y), cm(w), h and cm(h))
    q._element.nvPicPr.cNvPr.set("descr", alt), q._element.nvPicPr.cNvPr.set("name", "Grafik " + datei.split(".")[0])
    return q


def titelfolie(P, t, u, b=None, alt=""):
    s = P.slides.add_slide(P.slide_layouts[0])
    s.shapes.title.text, s.placeholders[1].text = t, u
    if b:
        bild(s, b, 20.4, 3.6, 11.8, alt)
    return s


def folie(P, t, T=None, b=None, alt="", breit=14.8):
    """Titel mit Stichpunkten, wenn b angegeben ist, steht rechts ein Bild"""
    s = P.slides.add_slide(P.slide_layouts[3 if b and T else 1 if T else 5])
    s.shapes.title.text = t
    if T:
        punkte(s.placeholders[1], T)
    if b and T:
        e = s.placeholders[2]._element
        e.getparent().remove(e)
    if b:
        bild(s, b, 17.4, 4.4, breit, alt)
    return s


def uebergang(s, art='<p:fade/>', rest=""):
    x = etree.fromstring(f'<p:transition {NS} spd="med"{rest}>{art}</p:transition>')
    e = s._element
    vor = e.find(qn("p:timing"))
    vor.addprevious(x) if vor is not None else e.append(x)


def animation(s, ziele, start="nach", pause=0):
    """Verblassen als Eingang. ziele: [(Nummer der Form, Absatz oder None)], start: klick oder nach"""
    n = [2]

    def nr():
        n[0] += 1
        return n[0]

    def effekt(z, art):
        spid, ab = z
        t = f'<p:tgtEl><p:spTgt spid="{spid}">' + (f'<p:txEl><p:pRg st="{ab}" end="{ab}"/></p:txEl>' if ab is not None else "") + "</p:spTgt></p:tgtEl>"
        t = t.replace("></p:spTgt>", "/>") if ab is None else t
        g = ' grpId="0"'
        return f'<p:par><p:cTn id="{nr()}" presetID="10" presetClass="entr" presetSubtype="0" fill="hold"{g} nodeType="{art}"><p:stCondLst><p:cond delay="{pause}"/></p:stCondLst><p:childTnLst><p:set><p:cBhvr><p:cTn id="{nr()}" dur="1" fill="hold"><p:stCondLst><p:cond delay="0"/></p:stCondLst></p:cTn>{t}<p:attrNameLst><p:attrName>style.visibility</p:attrName></p:attrNameLst></p:cBhvr><p:to><p:strVal val="visible"/></p:to></p:set><p:animEffect transition="in" filter="fade"><p:cBhvr><p:cTn id="{nr()}" dur="500"/>{t}</p:cBhvr></p:animEffect></p:childTnLst></p:cTn></p:par>'

    if start == "klick":
        G = "".join(f'<p:par><p:cTn id="{nr()}" fill="hold"><p:stCondLst><p:cond delay="indefinite"/></p:stCondLst><p:childTnLst><p:par><p:cTn id="{nr()}" fill="hold"><p:stCondLst><p:cond delay="0"/></p:stCondLst><p:childTnLst>{effekt(z, "clickEffect")}</p:childTnLst></p:cTn></p:par></p:childTnLst></p:cTn></p:par>' for z in ziele)
    else:
        i = "".join(f'<p:par><p:cTn id="{nr()}" fill="hold"><p:stCondLst><p:cond delay="{k * (500 + pause)}"/></p:stCondLst><p:childTnLst>{effekt(z, "afterEffect")}</p:childTnLst></p:cTn></p:par>' for k, z in enumerate(ziele))
        G = f'<p:par><p:cTn id="{nr()}" fill="hold"><p:stCondLst><p:cond delay="indefinite"/><p:cond evt="onBegin" delay="0"><p:tn val="2"/></p:cond></p:stCondLst><p:childTnLst>{i}</p:childTnLst></p:cTn></p:par>'
    seite = '<p:cond evt="{}" delay="0"><p:tgtEl><p:sldTgt/></p:tgtEl></p:cond>'
    bau = "".join(f'<p:bldP spid="{q}" grpId="0" {"build" if ab else "animBg"}="{"p" if ab else 1}"/>' for q, ab in dict.fromkeys((z[0], z[1] is not None) for z in ziele))
    x = f'<p:timing {NS}><p:tnLst><p:par><p:cTn id="1" dur="indefinite" restart="never" nodeType="tmRoot"><p:childTnLst><p:seq concurrent="1" nextAc="seek"><p:cTn id="2" dur="indefinite" nodeType="mainSeq"><p:childTnLst>{G}</p:childTnLst></p:cTn><p:prevCondLst>{seite.format("onPrev")}</p:prevCondLst><p:nextCondLst>{seite.format("onNext")}</p:nextCondLst></p:seq></p:childTnLst></p:cTn></p:par></p:tnLst>{f"<p:bldLst>{bau}</p:bldLst>" if bau else ""}</p:timing>'
    s._element.append(etree.fromstring(x))


def schild(s, t, x, y, w, pfeil=None):
    """Textfeld, dazu ein Pfeil (x, y, w, h, Drehung)"""
    f = s.shapes.add_textbox(cm(x), cm(y), cm(w), cm(1.5))
    f.fill.solid()
    f.fill.fore_color.rgb = RGBColor(255, 255, 255)
    f.line.color.theme_color, f.line.width = TF.ACCENT_1, Pt(2)
    f.text_frame.text = t
    f.text_frame.paragraphs[0].runs[0].font.size = Pt(24)
    f.text_frame.paragraphs[0].runs[0].font.bold = True
    X = [f]
    if pfeil:
        a = s.shapes.add_shape(MSO_SHAPE.RIGHT_ARROW, *(cm(q) for q in pfeil[:4]))
        a.rotation = pfeil[4]
        a.fill.solid()
        a.fill.fore_color.theme_color = TF.ACCENT_2
        a.line.color.rgb = RGBColor(0x11, 0x11, 0x11)
        X.append(a)
    return X


def sprung(form, ziel):
    form.click_action.target_slide = ziel


def zurueck(s, ziel):
    a = s.shapes.add_shape(MSO_SHAPE.LEFT_ARROW, cm(29.6), cm(16.6), cm(2.8), cm(1.7))
    a.fill.solid()
    a.fill.fore_color.theme_color = TF.ACCENT_1
    a.line.fill.background()
    a._element.nvSpPr.cNvPr.set("descr", "Zurück zur Karte")
    sprung(a, ziel)


def text_link(absatz, ziel=None, adresse=None):
    r = absatz.runs[0]
    if adresse:
        r.hyperlink.address = adresse
        return
    teil = absatz.part
    rid = teil.relate_to(ziel.part, "http://schemas.openxmlformats.org/officeDocument/2006/relationships/slide")
    r._r.get_or_add_rPr().append(etree.fromstring(f'<a:hlinkClick {NS} r:id="{rid}" action="ppaction://hlinksldjump"/>'))


def speichern(P, name):
    c = P.core_properties
    c.author = c.last_modified_by = "Lernwebseite Herr Berglehner"
    c.title, c.language = name, "de-DE"
    c.created = c.modified = datetime.datetime(2026, 12, 28)
    P.save(f"powerpoint/{name}.pptx")


# ---------- Karl stellt sich vor: das gute Beispiel ----------
P = basis("Berge", ("24432A", "2C7A16", "E8483B", "FFD21F", "1A6FB8", "8ED6F8", "B9773F"))
titelfolie(P, "Das Murmeltier", "Karl stellt sich vor", "karl.png", "Karl, das Murmeltier, mit rotem Koffer")
g = folie(P, "Darum geht es", ["So sehe ich aus", "Hier wohne ich", "Mein langer Winterschlaf"])
a = folie(P, "So sehe ich aus", ["40 bis 50 cm lang", "mindestens 3 kg schwer", "graubraunes Fell, große Zähne"], "karl.png", "Karl von vorne", 12.4)
w = folie(P, "Hier wohne ich", ["in den Alpen, ab 800 m Höhe", "auf Wiesen mit Kräutern", "in einem Bau unter der Erde"], "murmelwiese.png", "Drei Murmeltiere auf einer Wiese in den Bergen")
v = folie(P, "Mein langer Winterschlaf", ["6 bis 7 Monate im Bau", "ganz ohne Futter", "Ich lebe vom Speck."], "winterschlaf.png", "Karl schläft in seinem Bau unter dem Schnee")
folie(P, "Danke fürs Zuhören!", ["Was möchtet ihr noch wissen?"])
q = folie(P, "Quellen", ["Fakten: Wikipedia, Artikel „Alpenmurmeltier“, abgerufen am 28.12.2026", "Bilder: Lernwebseite Herr Berglehner"])
for i, z in enumerate((a, w, v)):
    text_link(g.placeholders[1].text_frame.paragraphs[i], z)
animation(v, [(v.placeholders[1].shape_id, i) for i in range(3)], "klick")
for s in P.slides:
    uebergang(s)
for s, n in ((a, "Zeig dich dabei selbst. Frag: Wer hat schon einmal ein Murmeltier gesehen?"), (w, "Erzähl vom Pfiff, mit dem wir uns warnen."), (v, "Langsam klicken. Nach jedem Punkt kurz warten.")):
    s.notes_slide.notes_text_frame.text = n
speichern(P, "karl-stellt-sich-vor")


# ---------- München für Murmeltiere: so weit ist die Datei nach jeder Stunde ----------
def muenchen(stufe):
    P = basis()
    titelfolie(P, "München für Murmeltiere", "von Frieda", "karl.png" if stufe > 2 else None, "Karl mit seinem Koffer")
    if stufe == 1:
        return speichern(P, "muenchen-1")
    K = folie(P, "Wohin fahren wir?") if stufe > 5 else None
    m = folie(P, "Marienplatz", ["Neues Rathaus, Turm 85 m hoch", "Glockenspiel: 43 Glocken, 32 Figuren", "täglich um 11 und 12 Uhr"], "rathaus.png" if stufe > 2 else None, "Das Neue Rathaus am Marienplatz")
    t = folie(P, "Tierpark Hellabrunn", ["seit 1911 an der Isar", "erster Geozoo der Welt", "fast 500 Tierarten"], "tierpark.png" if stufe > 2 else None, "Ein Elefant im Tierpark")
    if stufe > 2:
        o = folie(P, "Oktoberfest")
        bild(o, "oktoberfest.png", 5.6, 4.1, 21.6, "Riesenrad, Achterbahn und Zelte auf der Theresienwiese")
        R = schild(o, "Riesenrad", 1, 8.2, 5, (5, 9.9, 3.4, 1.3, 20)) + schild(o, "Achterbahn", 27, 7.4, 5.8, (25.2, 9.2, 3.4, 1.3, 150))
    if stufe > 4:
        f = folie(P, "Der FC Hellabrunn läuft auf", ["Tor: Elli Elefant", "Abwehr: Nora Nashorn", "Mittelfeld: Freddy Flamingo", "Sturm: Gina Gepard"], "arena.png", "Das rote Stadion bei Nacht")
        animation(f, [(f.placeholders[1].shape_id, i) for i in range(4)], "nach", 500)
        animation(o, [(q.shape_id, None) for q in R], "klick")
    if stufe > 5:
        bild(K, "stadtplan.png", 3.4, 3.7, 27, "Stadtplan von München mit sieben Orten", 15.2)
        for z, d, x, y in ((m, "rathaus.png", 19, 10.3), (t, "tierpark.png", 22.8, 14.4), (o, "oktoberfest.png", 5.6, 13.6), (f, "arena.png", 20.4, 4.2)):
            q = bild(K, d, x, y, 4.2, "Zur Folie: " + z.shapes.title.text)
            q.line.color.theme_color, q.line.width = TF.ACCENT_1, Pt(3)
            sprung(q, z), zurueck(z, K)
        q = folie(P, "Quellen", ["Fakten: Info-Texte der Lernwebseite Herr Berglehner", "Bilder: Lernwebseite Herr Berglehner", "Mehr über die Stadt: www.muenchen.de"])
        text_link(q.placeholders[1].text_frame.paragraphs[2], adresse="https://www.muenchen.de")
    if stufe > 4:
        for s in P.slides:
            uebergang(s)
    speichern(P, f"muenchen-{stufe}")


for i in (1, 2, 3, 5, 6):
    muenchen(i)


# ---------- Karls Katastrophe: hier stimmt fast nichts ----------
def bunt(absatz, schrift, groesse, farbe):
    for r in absatz.runs:
        r.font.name, r.font.size, r.font.color.rgb = schrift, Pt(groesse), RGBColor.from_string(farbe)


def grund(s, farbe):
    s.background.fill.solid()
    s.background.fill.fore_color.rgb = RGBColor.from_string(farbe)


P = basis("Durcheinander", ("333333", "E8483B", "1A6FB8", "FFD21F", "4F8A3A", "8ED6F8", "B9773F"))
s = titelfolie(P, "Meine Reise nach Müncehn!!!", "von Karl")
grund(s, "4CAF50")
bunt(s.shapes.title.text_frame.paragraphs[0], "Comic Sans MS", 54, "E53935"), bunt(s.placeholders[1].text_frame.paragraphs[0], "Times New Roman", 14, "FFEB3B")
bild(s, "karl.png", 20, 6, 13, "", 5)
uebergang(s, '<p:checker dir="horz"/>')
s = folie(P, "Der Viktualienmarkt", ["Der Viktualienmarkt ist ein großer Markt in der Mitte von München und es gibt ihn schon seit dem Jahr 1807 und man kann dort Obst und Gemüse und Käse und Blumen und Honig und noch viel mehr kaufen, und ich habe dort drei Karotten gegessen, und sie waren sehr gut, und dann habe ich noch eine Breze bekommen, und an Sonntagen hat der Markt zu, und in der Mitte steht ein hoher Maibaum in Weiß und Blau."])
grund(s, "FFFFFF")
bunt(s.placeholders[1].text_frame.paragraphs[0], "Courier New", 14, "FFEE58")
uebergang(s, '<p:wheel spokes="4"/>')
s = folie(P, "Der Tierpark")
grund(s, "FFF9C4")
for n, x, y, w, h in (("tierpark.png", 1, 4, 9, 13), ("tierpark.png", 11, 4, 12, 4), ("rathaus.png", 11, 9, 12, 8), ("oktoberfest.png", 24, 4, 9, 6), ("arena.png", 24, 11, 9, 6)):
    bild(s, n, x, y, w, "", h)
f = s.shapes.add_textbox(cm(1), cm(17.3), cm(31), cm(1.2))
f.text_frame.text = "elefanten gibt es dort auch"
bunt(f.text_frame.paragraphs[0], "Impact", 10, "FFCC80")
uebergang(s, "<p:newsflash/>")
s = folie(P, "Ende", ["Danke!!!!"])
grund(s, "1A237E")
bunt(s.placeholders[1].text_frame.paragraphs[0], "Brush Script MT", 16, "3F51B5"), bunt(s.shapes.title.text_frame.paragraphs[0], "Comic Sans MS", 40, "FFFFFF")
uebergang(s, "<p:dissolve/>")
speichern(P, "karls-katastrophe")

# ---------- Gerüst für die eigene Präsentation (Hilfe) ----------
P = basis()
titelfolie(P, "Hier steht euer Thema", "von … und …")
folie(P, "Darum geht es", ["Unterthema 1", "Unterthema 2", "Unterthema 3"])
for i in (1, 2, 3):
    s = folie(P, f"Unterthema {i}", ["wichtiger Stichpunkt", "wichtiger Stichpunkt", "spannende Zahl oder Tatsache"])
    s.notes_slide.notes_text_frame.text = "Hier steht, was ihr dazu erzählt."
folie(P, "Danke fürs Zuhören!", ["Habt ihr Fragen?"])
folie(P, "Quellen", ["Text: Titel der Seite, Adresse, abgerufen am …", "Bild: Name des Bildes, Name der Person, Lizenz, Adresse"])
speichern(P, "geruest-eigenes-thema")


# ---------- Bilder der Folien für die Webseite: „So kann deine Folie aussehen“ ----------
def folienbilder(name):
    """Alle Folien einer Datei als Bilder. Braucht LibreOffice und pdftoppm. SOFFICE ist der Befehl für LibreOffice."""
    import glob, shlex, subprocess, tempfile
    from PIL import Image

    with tempfile.TemporaryDirectory() as o:
        subprocess.run([*shlex.split(os.environ.get("SOFFICE", "soffice")), "--headless", "--convert-to", "pdf", "--outdir", o, f"powerpoint/{name}.pptx"], check=True, capture_output=True)
        subprocess.run(["pdftoppm", "-r", "72", "-png", f"{o}/{name}.pdf", f"{o}/f"], check=True)
        return [Image.open(f).convert("RGB") for f in sorted(glob.glob(o + "/f-*.png"))]


def sichern(b, name, breite=880):
    b.resize((breite, round(b.height * breite / b.width)), 1).save(f"{B}{name}.jpg", quality=86)


for ziel, datei, nr in (("ziel-1", "muenchen-1", 1), ("ziel-2", "muenchen-2", 2), ("ziel-3", "muenchen-3", 4), ("ziel-5", "muenchen-5", 5), ("ziel-6", "muenchen-6", 2)):
    sichern(folienbilder(datei)[nr - 1], ziel)
K = folienbilder("karls-katastrophe")
from PIL import Image

b = Image.new("RGB", (K[1].width + 20, K[1].height * 2 + 30), "#11181b")
b.paste(K[1], (10, 10)), b.paste(K[2], (10, K[1].height + 20))
sichern(b, "schlecht", 760)
