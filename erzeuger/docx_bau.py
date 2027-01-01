"""Baut Word-Dateien (.docx) Stück für Stück, ohne fremde Vorlage. Helfer für word-1-3.py, word-2-1-1.py und
serienbrief-2-3-1.py.

    d = Dokument("Einladung", design="studio")
    d.absatz("Einladung", schrift="Georgia", groesse=48, farbe=ROT, fett=True, ausrichtung="mitte", nach=6)
    d.tabelle([["Stand", "Klasse"], ["1", "5a"]], breiten=[3, 4])
    d.bild("bilder/studio/torwand.jpg", breite=9, umbruch="quadrat", x=8, y=0, alt="Torwand")
    d.form("rect", 6, 3, x=2, y=1, farbe=BLAU, text="Bühne")
    d.kopf("Sommerfest", ausrichtung="rechts"); d.fuss(["Seite ", SEITE, " von ", SEITEN])
    d.absatz("Vanille\\t1,80 €", tabs=[(14, "dezimal", "punkte")])
    d.absatz("Milch", liste="punkt", ebene=1)
    d.abschnitt(art="continuous"); d.spalten = 3      bis hierher ein Abschnitt, danach drei Spalten
    d.speichere("word/einladung.docx")

Maße in Zentimetern, Schriftgrößen und Abstände in Punkt. Mit design="studio" stehen die Schulfarben oben in der
Farbauswahl von Word. Die Dateien haben deutsche Sprache und öffnen ohne „Kompatibilitätsmodus“.
"""

import zipfile
from datetime import datetime, timezone
from pathlib import Path
from xml.sax.saxutils import escape

from PIL import Image

HIER = Path(__file__).resolve().parent.parent
GRUEN, BLAU, ROT, GOLD = "3AA01E", "1D7CA1", "860A05", "E3A83C"
SEITE = ("feld", "PAGE")
SEITEN = ("feld", "NUMPAGES")
W = "http://schemas.openxmlformats.org/wordprocessingml/2006/main"
NS = (
    f'xmlns:w="{W}" xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships" '
    'xmlns:wp="http://schemas.openxmlformats.org/drawingml/2006/wordprocessingDrawing" '
    'xmlns:a="http://schemas.openxmlformats.org/drawingml/2006/main" '
    'xmlns:pic="http://schemas.openxmlformats.org/drawingml/2006/picture" '
    'xmlns:mc="http://schemas.openxmlformats.org/markup-compatibility/2006" '
    'xmlns:wps="http://schemas.microsoft.com/office/word/2010/wordprocessingShape" '
    'xmlns:w14="http://schemas.microsoft.com/office/word/2010/wordml" mc:Ignorable="w14"'
)
KOPF = '<?xml version="1.0" encoding="UTF-8" standalone="yes"?>\n'
RICHTUNG = {"links": "left", "rechts": "right", "mitte": "center", "block": "both", "dezimal": "decimal"}
FUELLUNG = {"punkte": "dot", "striche": "hyphen", "linie": "underscore"}


def tw(cm):
    return round(cm * 566.929)


def emu(cm):
    return round(cm * 360000)


def rpr(
    schrift=None, groesse=None, farbe=None, fett=False, kursiv=False, unter=False, gross=False, ungeprueft=False, **_
):
    """ungeprueft: Die Rechtschreibprüfung lässt diesen Text in Ruhe"""
    t = ""
    if schrift:
        t += f'<w:rFonts w:ascii="{schrift}" w:hAnsi="{schrift}" w:cs="{schrift}"/>'
    if fett:
        t += "<w:b/><w:bCs/>"
    if kursiv:
        t += "<w:i/><w:iCs/>"
    if gross:
        t += "<w:caps/>"
    if ungeprueft:
        t += "<w:noProof/>"
    if farbe:
        t += f'<w:color w:val="{farbe}"/>'
    if groesse:
        t += f'<w:sz w:val="{round(groesse * 2)}"/><w:szCs w:val="{round(groesse * 2)}"/>'
    if unter:
        t += '<w:u w:val="single"/>'
    return f"<w:rPr>{t}</w:rPr>" if t else ""


def lauf(t, **z):
    """Ein Stück Text. \\t ist ein Tabulator, \\n ein Zeilenwechsel, \\f ein Seitenumbruch, \\v ein Spaltenumbruch.
    ("feld", Anweisung, Ergebnis) ist ein Feld, zum Beispiel ("feld", 'DATE \\\\@ "dd.MM.yyyy"', "01.01.2027")"""
    if isinstance(t, tuple) and t[0] == "feld":
        p = rpr(**z)
        ergebnis = escape(t[2]) if len(t) > 2 else "1"
        return (
            f'<w:r>{p}<w:fldChar w:fldCharType="begin"/></w:r><w:r>{p}<w:instrText xml:space="preserve"> {t[1]} </w:instrText></w:r>'
            f'<w:r>{p}<w:fldChar w:fldCharType="separate"/></w:r><w:r>{p}<w:t>{ergebnis}</w:t></w:r><w:r>{p}<w:fldChar w:fldCharType="end"/></w:r>'
        )
    if isinstance(t, tuple):
        return lauf(t[0], **{**z, **t[1]})
    if t.startswith("<w:"):
        return t
    innen, wort = "", ""

    def ab():
        nonlocal innen, wort
        if wort:
            innen += f'<w:t xml:space="preserve">{escape(wort)}</w:t>'
        wort = ""

    for c in t:
        zeichen = {
            "\t": "<w:tab/>",
            "\n": "<w:br/>",
            "\f": '<w:br w:type="page"/>',
            "\v": '<w:br w:type="column"/>',
            "\u2011": "<w:noBreakHyphen/>",
        }.get(c)
        if zeichen:
            ab()
            innen += zeichen
        else:
            wort += c
    ab()
    return f"<w:r>{rpr(**z)}{innen}</w:r>"


def ppr(
    ausrichtung=None,
    vor=None,
    nach=None,
    zeile=None,
    links=None,
    rechts=None,
    erste=None,
    liste=None,
    rahmen=None,
    fuellung=None,
    neue_seite=False,
    stil=None,
    zusammen=False,
    tabs=None,
    ebene=0,
    nummer=None,
    **_,
):
    """tabs: [(cm, "links", "rechts", "mitte" oder "dezimal", dahinter auf Wunsch "punkte", "striche" oder "linie")]
    ebene: 0 bis 2 bei Listen. nummer: Liste aus Dokument.neue_nummern(), die wieder bei 1 beginnt"""
    t = ""
    if stil:
        t += f'<w:pStyle w:val="{stil}"/>'
    if zusammen:
        t += "<w:keepNext/>"
    if neue_seite:
        t += "<w:pageBreakBefore/>"
    if liste:
        t += (
            f'<w:numPr><w:ilvl w:val="{ebene}"/><w:numId w:val="{nummer or (1 if liste == "punkt" else 2)}"/></w:numPr>'
        )
    if rahmen:
        farbe, dick = rahmen
        t += (
            "<w:pBdr>"
            + "".join(
                f'<w:{k} w:val="single" w:sz="{round(dick * 8)}" w:space="6" w:color="{farbe}"/>'
                for k in ("top", "left", "bottom", "right")
            )
            + "</w:pBdr>"
        )
    if fuellung:
        t += f'<w:shd w:val="clear" w:color="auto" w:fill="{fuellung}"/>'
    if tabs:
        t += "<w:tabs>"
        for cm, art, *fuell in tabs:
            fuell = f' w:leader="{FUELLUNG[fuell[0]]}"' if fuell else ""
            t += f'<w:tab w:val="{RICHTUNG[art]}"{fuell} w:pos="{tw(cm)}"/>'
        t += "</w:tabs>"
    if vor is not None or nach is not None or zeile:
        t += (
            "<w:spacing"
            + (f' w:before="{round(vor * 20)}"' if vor is not None else "")
            + (f' w:after="{round(nach * 20)}"' if nach is not None else "")
        )
        t += (f' w:line="{round(zeile * 240)}" w:lineRule="auto"' if zeile else "") + "/>"
    if liste and links is None:
        links, erste = 1.27 * (ebene + 1), -0.63
    if links is not None or rechts is not None or erste is not None:
        t += (
            "<w:ind"
            + (f' w:left="{tw(links)}"' if links is not None else "")
            + (f' w:right="{tw(rechts)}"' if rechts is not None else "")
        )
        t += (
            "" if erste is None else f' w:hanging="{tw(-erste)}"' if erste < 0 else f' w:firstLine="{tw(erste)}"'
        ) + "/>"
    if ausrichtung:
        t += f'<w:jc w:val="{RICHTUNG[ausrichtung]}"/>'
    return t


def absatz_xml(teile, **f):
    teile = teile if isinstance(teile, list) else [teile]
    z = {k: f.get(k) for k in ("schrift", "groesse", "farbe", "fett", "kursiv", "unter", "gross", "ungeprueft")}
    p = ppr(**f)
    marke = rpr(**z) + f.get("ende", "")
    return f"<w:p>{f'<w:pPr>{p}{marke}</w:pPr>' if p or marke else ''}{''.join(lauf(t, **z) for t in teile if t)}</w:p>"


STILE = f"""{KOPF}<w:styles {NS}><w:docDefaults><w:rPrDefault><w:rPr><w:rFonts w:asciiTheme="minorHAnsi" w:eastAsiaTheme="minorHAnsi" w:hAnsiTheme="minorHAnsi" w:cstheme="minorBidi"/><w:sz w:val="22"/><w:szCs w:val="22"/><w:lang w:val="de-DE" w:eastAsia="en-US" w:bidi="ar-SA"/></w:rPr></w:rPrDefault><w:pPrDefault><w:pPr><w:spacing w:after="160" w:line="259" w:lineRule="auto"/></w:pPr></w:pPrDefault></w:docDefaults>
<w:style w:type="paragraph" w:default="1" w:styleId="Standard"><w:name w:val="Normal"/><w:qFormat/></w:style>
<w:style w:type="paragraph" w:styleId="berschrift1"><w:name w:val="heading 1"/><w:basedOn w:val="Standard"/><w:next w:val="Standard"/><w:uiPriority w:val="9"/><w:qFormat/><w:pPr><w:keepNext/><w:keepLines/><w:spacing w:before="240" w:after="120"/><w:outlineLvl w:val="0"/></w:pPr><w:rPr><w:rFonts w:asciiTheme="majorHAnsi" w:eastAsiaTheme="majorEastAsia" w:hAnsiTheme="majorHAnsi" w:cstheme="majorBidi"/><w:color w:val="2F5496" w:themeColor="accent1" w:themeShade="BF"/><w:sz w:val="32"/><w:szCs w:val="32"/></w:rPr></w:style>
<w:style w:type="character" w:default="1" w:styleId="Absatz-Standardschriftart"><w:name w:val="Default Paragraph Font"/><w:uiPriority w:val="1"/><w:semiHidden/><w:unhideWhenUsed/></w:style>
<w:style w:type="table" w:default="1" w:styleId="NormaleTabelle"><w:name w:val="Normal Table"/><w:uiPriority w:val="99"/><w:semiHidden/><w:unhideWhenUsed/><w:tblPr><w:tblInd w:w="0" w:type="dxa"/><w:tblCellMar><w:top w:w="0" w:type="dxa"/><w:left w:w="108" w:type="dxa"/><w:bottom w:w="0" w:type="dxa"/><w:right w:w="108" w:type="dxa"/></w:tblCellMar></w:tblPr></w:style>
<w:style w:type="numbering" w:default="1" w:styleId="KeineListe"><w:name w:val="No List"/><w:uiPriority w:val="99"/><w:semiHidden/><w:unhideWhenUsed/></w:style>
<w:style w:type="table" w:styleId="Tabellenraster"><w:name w:val="Table Grid"/><w:basedOn w:val="NormaleTabelle"/><w:uiPriority w:val="39"/><w:pPr><w:spacing w:after="0" w:line="240" w:lineRule="auto"/></w:pPr><w:tblPr><w:tblBorders><w:top w:val="single" w:sz="4" w:space="0" w:color="auto"/><w:left w:val="single" w:sz="4" w:space="0" w:color="auto"/><w:bottom w:val="single" w:sz="4" w:space="0" w:color="auto"/><w:right w:val="single" w:sz="4" w:space="0" w:color="auto"/><w:insideH w:val="single" w:sz="4" w:space="0" w:color="auto"/><w:insideV w:val="single" w:sz="4" w:space="0" w:color="auto"/></w:tblBorders></w:tblPr></w:style>
<w:style w:type="paragraph" w:styleId="Listenabsatz"><w:name w:val="List Paragraph"/><w:basedOn w:val="Standard"/><w:uiPriority w:val="34"/><w:qFormat/><w:pPr><w:ind w:left="720"/><w:contextualSpacing/></w:pPr></w:style>
<w:style w:type="paragraph" w:styleId="KeinLeerraum"><w:name w:val="No Spacing"/><w:uiPriority w:val="1"/><w:qFormat/><w:pPr><w:spacing w:after="0" w:line="240" w:lineRule="auto"/></w:pPr></w:style>
<w:style w:type="paragraph" w:styleId="Kopfzeile"><w:name w:val="header"/><w:basedOn w:val="Standard"/><w:uiPriority w:val="99"/><w:unhideWhenUsed/><w:pPr><w:tabs><w:tab w:val="center" w:pos="4536"/><w:tab w:val="right" w:pos="9072"/></w:tabs><w:spacing w:after="0" w:line="240" w:lineRule="auto"/></w:pPr></w:style>
<w:style w:type="paragraph" w:styleId="Fuzeile"><w:name w:val="footer"/><w:basedOn w:val="Standard"/><w:uiPriority w:val="99"/><w:unhideWhenUsed/><w:pPr><w:tabs><w:tab w:val="center" w:pos="4536"/><w:tab w:val="right" w:pos="9072"/></w:tabs><w:spacing w:after="0" w:line="240" w:lineRule="auto"/></w:pPr></w:style>
</w:styles>"""


def _ebenen(art):
    """Drei Ebenen einer Liste, so wie Word sie anlegt"""
    t = ""
    for i in range(3):
        if art == "punkt":
            zeichen, schrift = (("&#61623;", "Symbol"), ("o", "Courier New"), ("&#61607;", "Wingdings"))[i]
            form, dazu = (
                "bullet",
                f'<w:rPr><w:rFonts w:ascii="{schrift}" w:hAnsi="{schrift}" w:hint="default"/></w:rPr>',
            )
        else:
            form, zeichen, dazu = (("decimal", "%1."), ("lowerLetter", "%2."), ("lowerRoman", "%3."))[i] + ("",)
        t += (
            f'<w:lvl w:ilvl="{i}"><w:start w:val="1"/><w:numFmt w:val="{form}"/><w:lvlText w:val="{zeichen}"/><w:lvlJc w:val="left"/>'
            f'<w:pPr><w:ind w:left="{720 * (i + 1)}" w:hanging="360"/></w:pPr>{dazu}</w:lvl>'
        )
    return t


def nummern_xml(neue=0):
    """Nummer 1 ist die Aufzählung, 2 die Nummerierung, ab 3 stehen Nummerierungen, die wieder bei 1 beginnen"""
    t = "".join(
        f'<w:abstractNum w:abstractNumId="{i}"><w:multiLevelType w:val="hybridMultilevel"/>{_ebenen(art)}</w:abstractNum>'
        for i, art in enumerate(("punkt", "nummer"))
    )
    t += (
        '<w:num w:numId="1"><w:abstractNumId w:val="0"/></w:num><w:num w:numId="2"><w:abstractNumId w:val="1"/></w:num>'
    )
    t += "".join(
        f'<w:num w:numId="{3 + i}"><w:abstractNumId w:val="1"/><w:lvlOverride w:ilvl="0"><w:startOverride w:val="1"/></w:lvlOverride></w:num>'
        for i in range(neue)
    )
    return f"{KOPF}<w:numbering {NS}>{t}</w:numbering>"


FARBEN = {
    # Reihenfolge in Word: Text, Hintergrund, Text 2, Hintergrund 2, sechs Akzentfarben, Link, besuchter Link
    "office": ("Office", "000000 FFFFFF 44546A E7E6E6 4472C4 ED7D31 A5A5A5 FFC000 5B9BD5 70AD47 0563C1 954F72"),
    "studio": ("Studio GBR", f"000000 FFFFFF 17212B EEF1EF {ROT} {GRUEN} {BLAU} {GOLD} 5A6672 F6EEDF {BLAU} 5A6672"),
    "flosse": ("Kalte Flosse", f"000000 FFFFFF 22303B E6F6FD {BLAU} A5140D 63B898 FFD23F F7839B 7CC4E4 {BLAU} 5A6672"),
    "abe": ("Detektei Frage", "000000 FFFFFF 3B2A1E FBF3DF 8A5A2B A5140D 1D7CA1 3AA01E E0A800 C9A35E 0B4F9E 5A6672"),
}


def design(art, schriften=("Calibri Light", "Calibri")):
    name, f = FARBEN[art]
    f = f.split()
    k = "dk1 lt1 dk2 lt2 accent1 accent2 accent3 accent4 accent5 accent6 hlink folHlink".split()
    farben = "".join(
        f'<a:{n}>{f"<a:sysClr val={chr(34)}{s}{chr(34)} lastClr={chr(34)}{c}{chr(34)}/>" if (s := {"dk1": "windowText", "lt1": "window"}.get(n)) else f"<a:srgbClr val={chr(34)}{c}{chr(34)}/>"}</a:{n}>'
        for n, c in zip(k, f)
    )
    schrift = "".join(
        f'<a:{n}Font><a:latin typeface="{s}"/><a:ea typeface=""/><a:cs typeface=""/></a:{n}Font>'
        for n, s in zip(("major", "minor"), schriften)
    )
    voll = '<a:solidFill><a:schemeClr val="phClr"/></a:solidFill>'
    linie = "".join(
        f'<a:ln w="{w}" cap="flat" cmpd="sng" algn="ctr">{voll}<a:prstDash val="solid"/><a:miter lim="800000"/></a:ln>'
        for w in (6350, 12700, 19050)
    )
    return (
        f'{KOPF}<a:theme xmlns:a="http://schemas.openxmlformats.org/drawingml/2006/main" name="{name}"><a:themeElements><a:clrScheme name="{name}">{farben}</a:clrScheme>'
        f'<a:fontScheme name="{name}">{schrift}</a:fontScheme><a:fmtScheme name="{name}"><a:fillStyleLst>{voll * 3}</a:fillStyleLst><a:lnStyleLst>{linie}</a:lnStyleLst>'
        f'<a:effectStyleLst>{"<a:effectStyle><a:effectLst/></a:effectStyle>" * 3}</a:effectStyleLst><a:bgFillStyleLst>{voll * 3}</a:bgFillStyleLst></a:fmtScheme></a:themeElements>'
        "<a:objectDefaults/><a:extraClrSchemeLst/></a:theme>"
    )


class Dokument:
    def __init__(self, titel, design="studio", quer=False, raender=(2.5, 2.5, 2.0, 2.5), **standard):
        """raender: oben, rechts, unten, links. standard: Angaben, die für jeden Absatz gelten"""
        self.titel, self.art, self.quer, self.raender, self.standard = titel, design, quer, raender, standard
        self.inhalt, self.medien, self.raender_teile = [], [], {}
        self.nr = self.neue = 0
        self.erste_anders = self.silben = False
        self.seitenrahmen = None
        # Spalten, Abstand dazwischen in cm, Zwischenlinie. mitte: Text steht senkrecht in der Mitte der Seite
        self.spalten, self.abstand, self.linie, self.mitte = 1, 1.25, False, False
        self.beginn = None  # so beginnt dieser Abschnitt: None (neue Seite) oder "continuous"

    # ---------- Text ----------
    def absatz(self, *teile, **f):
        self.inhalt.append(absatz_xml(list(teile) or [""], **{**self.standard, **f}))
        return self

    def neue_nummern(self):
        """Nummerierung, die wieder bei 1 beginnt: d.absatz("…", liste="nummer", nummer=n)"""
        self.neue += 1
        return 2 + self.neue

    def _sect(self, verweise=""):
        """Eigenschaften des Abschnitts, so wie sie gerade eingestellt sind"""
        b, h = (29.7, 21.0) if self.quer else (21.0, 29.7)
        o, r, u, l = map(tw, self.raender)
        rahmen = ""
        if self.seitenrahmen:
            farbe, dick = self.seitenrahmen
            rahmen = (
                '<w:pgBorders w:offsetFrom="page">'
                + "".join(
                    f'<w:{k} w:val="single" w:sz="{round(dick * 8)}" w:space="24" w:color="{farbe}"/>'
                    for k in ("top", "left", "bottom", "right")
                )
                + "</w:pgBorders>"
            )
        spalten = f' w:num="{self.spalten}"' if self.spalten > 1 else ""
        spalten += ' w:sep="1"' if self.linie else ""
        return (
            f'<w:sectPr>{verweise}{f"<w:type w:val={chr(34)}{self.beginn}{chr(34)}/>" if self.beginn else ""}'
            f'<w:pgSz w:w="{tw(b)}" w:h="{tw(h)}"{" w:orient=" + chr(34) + "landscape" + chr(34) if self.quer else ""}/><w:pgMar w:top="{o}" w:right="{r}" w:bottom="{u}" w:left="{l}" w:header="708" w:footer="708" w:gutter="0"/>'
            f'{rahmen}<w:cols{spalten} w:space="{tw(self.abstand) if self.spalten > 1 else 708}"/>{"<w:vAlign w:val=" + chr(34) + "center" + chr(34) + "/>" if self.mitte else ""}{"<w:titlePg/>" if self.erste_anders else ""}<w:docGrid w:linePitch="360"/></w:sectPr>'
        )

    def abschnitt(self, art=None, rand=True, **f):
        """Hier endet ein Abschnitt. Danach lassen sich quer, raender, spalten … für den nächsten neu einstellen.
        art: None beginnt den nächsten auf einer neuen Seite, "continuous" auf derselben. rand: mit Kopf- und Fußzeile
        """
        self.inhalt.append(absatz_xml([""], **{**self.standard, **f, "ende": "@RAND@" * rand + self._sect("@@")}))
        self.beginn = art
        return self

    def tabelle(self, zeilen, breiten, hoehe=None, aussen=None, kopf=None, ausrichtung=None, linien="auto", **f):
        """zeilen: Listen mit Zellen. Eine Zelle ist ein Text oder (Text, {spannt, fuellung, vaus, runter, …})
        Mehrere verschieden gestaltete Absätze in einer Zelle: ({"absaetze": [(Text, {Format}), …]}, {…})
        hoehe: für alle Zeilen oder eine Liste mit einer Höhe je Zeile"""
        rand = ""
        if aussen or linien != "auto":
            a = f'w:val="single" w:sz="{round((aussen or 0.5) * 8)}" w:space="0" w:color="{linien}"'
            i = f'w:val="single" w:sz="4" w:space="0" w:color="{linien}"'
            rand = (
                "<w:tblBorders>"
                + "".join(f"<w:{k} {a}/>" for k in ("top", "left", "bottom", "right"))
                + f"<w:insideH {i}/><w:insideV {i}/></w:tblBorders>"
            )
        t = f'<w:tbl><w:tblPr><w:tblStyle w:val="Tabellenraster"/><w:tblW w:w="{tw(sum(breiten))}" w:type="dxa"/>'
        t += f'<w:jc w:val="{RICHTUNG[ausrichtung]}"/>' if ausrichtung else ""
        t += f'{rand}<w:tblLook w:val="04A0" w:firstRow="1" w:lastRow="0" w:firstColumn="1" w:lastColumn="0" w:noHBand="0" w:noVBand="1"/></w:tblPr>'
        t += "<w:tblGrid>" + "".join(f'<w:gridCol w:w="{tw(b)}"/>' for b in breiten) + "</w:tblGrid>"
        for i, z in enumerate(zeilen):
            cm = hoehe[i] if isinstance(hoehe, list) else hoehe
            h = f'<w:trPr><w:trHeight w:val="{tw(cm)}"/></w:trPr>' if cm else ""
            t += f"<w:tr>{h}"
            sp = 0
            for c in z:
                inhalt, o = c if isinstance(c, tuple) else (c, {})
                o = {**self.standard, **f, **o}
                n = o.get("spannt", 1)
                t += f'<w:tc><w:tcPr><w:tcW w:w="{tw(sum(breiten[sp : sp + n]))}" w:type="dxa"/>'
                t += f'<w:gridSpan w:val="{n}"/>' if n > 1 else ""
                t += {"start": '<w:vMerge w:val="restart"/>', "weiter": "<w:vMerge/>"}.get(o.get("runter"), "")
                t += f'<w:shd w:val="clear" w:color="auto" w:fill="{o["fuellung"]}"/>' if o.get("fuellung") else ""
                t += f'<w:vAlign w:val="{o["vaus"]}"/>' if o.get("vaus") else ""
                o = {k: v for k, v in o.items() if k != "fuellung"}
                t += (
                    "</w:tcPr>"
                    + "".join(
                        absatz_xml(x, **{**o, **mehr})
                        for x, mehr in (
                            inhalt["absaetze"]
                            if isinstance(inhalt, dict)
                            else [(x, {}) for x in (inhalt.split("\n") if isinstance(inhalt, str) else [inhalt])]
                        )
                    )
                    + "</w:tc>"
                )
                sp += n
            t += "</w:tr>"
        self.inhalt.append(t + "</w:tbl>")
        return self

    # ---------- Bilder und Formen ----------
    def anker(self, b, h, umbruch, x, y, graphic, alt="", name="Grafik", rand=0.32):
        self.nr += 1
        docpr = f'<wp:docPr id="{self.nr}" name="{name} {self.nr}"{f" descr={chr(34)}{escape(alt)}{chr(34)}" if alt else ""}/>'
        if umbruch == "zeile":
            return f'<w:r><w:drawing><wp:inline distT="0" distB="0" distL="0" distR="0"><wp:extent cx="{emu(b)}" cy="{emu(h)}"/>{docpr}<wp:cNvGraphicFramePr/>{graphic}</wp:inline></w:drawing></w:r>'
        w = {"quadrat": '<wp:wrapSquare wrapText="bothSides"/>', "obenunten": "<wp:wrapTopAndBottom/>"}.get(
            umbruch, "<wp:wrapNone/>"
        )
        r = emu(rand)
        return (
            f'<w:r><w:drawing><wp:anchor distT="0" distB="0" distL="{r}" distR="{r}" simplePos="0" relativeHeight="{251658240 + self.nr * 1024}" behindDoc="{int(umbruch == "hinter")}" locked="0" layoutInCell="1" allowOverlap="1">'
            f'<wp:simplePos x="0" y="0"/><wp:positionH relativeFrom="column"><wp:posOffset>{emu(x)}</wp:posOffset></wp:positionH><wp:positionV relativeFrom="paragraph"><wp:posOffset>{emu(y)}</wp:posOffset></wp:positionV>'
            f'<wp:extent cx="{emu(b)}" cy="{emu(h)}"/><wp:effectExtent l="0" t="0" r="0" b="0"/>{w}{docpr}<wp:cNvGraphicFramePr/>{graphic}</wp:anchor></w:drawing></w:r>'
        )

    def bild_xml(self, datei, breite, hoehe=None, umbruch="zeile", x=0, y=0, schnitt=(0, 0, 0, 0), alt=""):
        """schnitt: links, oben, rechts, unten in Prozent. Ohne hoehe bleibt das Bild unverzerrt."""
        datei = HIER / datei
        if datei not in self.medien:
            self.medien.append(datei)
        nr = self.medien.index(datei) + 1
        bb, hh = Image.open(datei).size
        l, o, r, u = schnitt
        hoehe = hoehe or breite * hh * (100 - o - u) / (bb * (100 - l - r))
        weg = "".join(f' {k}="{round(v * 1000)}"' for k, v in zip("ltrb", schnitt) if v)
        g = (
            '<a:graphic><a:graphicData uri="http://schemas.openxmlformats.org/drawingml/2006/picture"><pic:pic>'
            f'<pic:nvPicPr><pic:cNvPr id="{nr}" name="{datei.name}"/><pic:cNvPicPr/></pic:nvPicPr><pic:blipFill><a:blip r:embed="rIdBild{nr}"/><a:srcRect{weg}/><a:stretch><a:fillRect/></a:stretch></pic:blipFill>'
            f'<pic:spPr><a:xfrm><a:off x="0" y="0"/><a:ext cx="{emu(breite)}" cy="{emu(hoehe)}"/></a:xfrm><a:prstGeom prst="rect"><a:avLst/></a:prstGeom></pic:spPr></pic:pic></a:graphicData></a:graphic>'
        )
        return self.anker(breite, hoehe, umbruch, x, y, g, alt)

    def bild(self, datei, breite, **f):
        """Ein Bild in einem eigenen Absatz"""
        p = {k: f.pop(k) for k in ("ausrichtung", "vor", "nach") if k in f}
        return self.absatz(self.bild_xml(datei, breite, **f), **p)

    def form_xml(
        self,
        art,
        breite,
        hoehe,
        x=0,
        y=0,
        farbe=None,
        linie=None,
        text=None,
        textfeld=False,
        umbruch="vor",
        dreh=0,
        dick=1,
        vaus="ctr",
        innen=0.25,
        werte=None,
        **z,
    ):
        """text: Text oder Liste von Absätzen (Text, {Format})"""
        fuell = f'<a:solidFill><a:srgbClr val="{farbe}"/></a:solidFill>' if farbe else "<a:noFill/>"
        strich = (
            f'<a:ln w="{round(dick * 12700)}"><a:solidFill><a:srgbClr val="{linie}"/></a:solidFill></a:ln>'
            if linie
            else "<a:ln><a:noFill/></a:ln>"
        )
        z = {"ausrichtung": "mitte", "nach": 0, "zeile": 1, **z}
        T = text if isinstance(text, list) else [text] if text else []
        P = "".join(
            absatz_xml(t[0] if isinstance(t, tuple) else t, **{**z, **(t[1] if isinstance(t, tuple) else {})})
            for t in T
        )
        txt = f"<wps:txbx><w:txbxContent>{P}</w:txbxContent></wps:txbx>" if P else ""
        av = "".join(f'<a:gd name="{n}" fmla="val {w}"/>' for n, w in (werte or {}).items())
        i = emu(innen)
        g = (
            '<a:graphic><a:graphicData uri="http://schemas.microsoft.com/office/word/2010/wordprocessingShape"><wps:wsp>'
            f'<wps:cNvSpPr{" txBox=" + chr(34) + "1" + chr(34) if textfeld else ""}/><wps:spPr><a:xfrm{f" rot={chr(34)}{dreh * 60000}{chr(34)}" if dreh else ""}><a:off x="0" y="0"/><a:ext cx="{emu(breite)}" cy="{emu(hoehe)}"/></a:xfrm>'
            f'<a:prstGeom prst="{art}"><a:avLst>{av}</a:avLst></a:prstGeom>{fuell}{strich}</wps:spPr>{txt}'
            f'<wps:bodyPr rot="0" vert="horz" wrap="square" lIns="{i}" tIns="{i // 2}" rIns="{i}" bIns="{i // 2}" anchor="{vaus}" anchorCtr="0"><a:noAutofit/></wps:bodyPr></wps:wsp></a:graphicData></a:graphic>'
        )
        r = self.anker(breite, hoehe, umbruch, x, y, g, name="Textfeld" if textfeld else "Form")
        inhalt = r[len("<w:r>") : -len("</w:r>")]
        return f'<w:r><mc:AlternateContent><mc:Choice Requires="wps">{inhalt}</mc:Choice></mc:AlternateContent></w:r>'

    def formen(self, *formen, **f):
        """Mehrere Formen, die alle an einem Absatz hängen"""
        return self.absatz(*formen, **f)

    # ---------- Kopf- und Fußzeile ----------
    def _rand(self, art, stil, teile, erste, f):
        """zeilen=True: teile ist eine Liste von Absätzen, jeder ein Text, eine Liste oder (Text, {Format})"""
        bez = f.pop("bilder", [])
        if f.pop("zeilen", False):
            P = [t if isinstance(t, tuple) and isinstance(t[-1], dict) else (t, {}) for t in teile]
            xml = "".join(absatz_xml(t if isinstance(t, list) else [t], stil=stil, **{**f, **o}) for t, o in P)
        else:
            xml = absatz_xml(teile if isinstance(teile, list) else [teile], stil=stil, **f)
        self.raender_teile[(art, "first" if erste else "default")] = (xml, bez)
        return self

    def kopf(self, teile, erste=False, **f):
        return self._rand("header", "Kopfzeile", teile, erste, f)

    def fuss(self, teile, erste=False, **f):
        return self._rand("footer", "Fuzeile", teile, erste, f)

    # ---------- Datei schreiben ----------
    def speichere(self, wohin):
        wohin = HIER / wohin
        wohin.parent.mkdir(parents=True, exist_ok=True)
        R = [
            ("rIdStile", "styles", "styles.xml"),
            ("rIdEinst", "settings", "settings.xml"),
            ("rIdNum", "numbering", "numbering.xml"),
            ("rIdDesign", "theme", "theme/theme1.xml"),
        ]
        Z = {}
        for i, m in enumerate(self.medien, 1):
            R.append((f"rIdBild{i}", "image", f"media/bild{i}{m.suffix}"))
            Z[f"word/media/bild{i}{m.suffix}"] = m.read_bytes()
        verweise = ""
        teile = ""
        for i, ((art, typ), (x, _)) in enumerate(self.raender_teile.items(), 1):
            n = f"{art}{i}.xml"
            R.append((f"rIdRand{i}", art, n))
            k = "hdr" if art == "header" else "ftr"
            Z[f"word/{n}"] = f"{KOPF}<w:{k} {NS}>{x}</w:{k}>"
            verweise += f'<w:{art}Reference w:type="{typ}" r:id="rIdRand{i}"/>'
            teile += f'<Override PartName="/word/{n}" ContentType="application/vnd.openxmlformats-officedocument.wordprocessingml.{art}+xml"/>'
        # Abschnitte mitten im Text bekommen dieselben Kopf- und Fußzeilen, wenn sie welche haben sollen
        text = (
            "".join(self.inhalt)
            .replace("@RAND@<w:sectPr>@@", f"<w:sectPr>{verweise}")
            .replace("<w:sectPr>@@", "<w:sectPr>")
        )
        Z["word/document.xml"] = f"{KOPF}<w:document {NS}><w:body>{text}{self._sect(verweise)}</w:body></w:document>"
        Z["word/styles.xml"], Z["word/theme/theme1.xml"] = STILE, design(self.art)
        Z["word/numbering.xml"] = nummern_xml(self.neue)
        Z["word/settings.xml"] = (
            f'{KOPF}<w:settings {NS}><w:zoom w:percent="100"/>{"<w:autoHyphenation/>" if self.silben else ""}<w:defaultTabStop w:val="708"/><w:hyphenationZone w:val="425"/><w:characterSpacingControl w:val="doNotCompress"/>'
            '<w:compat><w:compatSetting w:name="compatibilityMode" w:uri="http://schemas.microsoft.com/office/word" w:val="15"/><w:compatSetting w:name="overrideTableStyleFontSizeAndJustification" w:uri="http://schemas.microsoft.com/office/word" w:val="1"/>'
            '<w:compatSetting w:name="enableOpenTypeFeatures" w:uri="http://schemas.microsoft.com/office/word" w:val="1"/><w:compatSetting w:name="doNotFlipMirrorIndents" w:uri="http://schemas.microsoft.com/office/word" w:val="1"/></w:compat>'
            '<w:themeFontLang w:val="de-DE"/><w:decimalSymbol w:val=","/><w:listSeparator w:val=";"/></w:settings>'
        )
        O = "http://schemas.openxmlformats.org/officeDocument/2006/relationships/"
        P = "http://schemas.openxmlformats.org/package/2006/"
        verw = (
            f'{KOPF}<Relationships xmlns="{P}relationships">'
            + "".join(f'<Relationship Id="{i}" Type="{O}{a}" Target="{z}"/>' for i, a, z in R)
            + "</Relationships>"
        )
        Z["word/_rels/document.xml.rels"] = verw
        for (art, typ), (x, bilder) in self.raender_teile.items():
            if bilder:
                n = [k for k in Z if k.startswith(f"word/{art}")][0].split("/")[-1]
                Z[f"word/_rels/{n}.rels"] = verw
        Z["_rels/.rels"] = (
            f'{KOPF}<Relationships xmlns="{P}relationships"><Relationship Id="rId1" Type="{O}officeDocument" Target="word/document.xml"/>'
            f'<Relationship Id="rId2" Type="{P}relationships/metadata/core-properties" Target="docProps/core.xml"/><Relationship Id="rId3" Type="{O}extended-properties" Target="docProps/app.xml"/></Relationships>'
        )
        jetzt = datetime(2026, 12, 29, 12, tzinfo=timezone.utc).strftime("%Y-%m-%dT%H:%M:%SZ")
        Z["docProps/core.xml"] = (
            f'{KOPF}<cp:coreProperties xmlns:cp="{P}metadata/core-properties" xmlns:dc="http://purl.org/dc/elements/1.1/" xmlns:dcterms="http://purl.org/dc/terms/" xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance">'
            f'<dc:title>{escape(self.titel)}</dc:title><dc:creator>Lernwebseite Herr Berglehner</dc:creator><dcterms:created xsi:type="dcterms:W3CDTF">{jetzt}</dcterms:created><dcterms:modified xsi:type="dcterms:W3CDTF">{jetzt}</dcterms:modified></cp:coreProperties>'
        )
        Z["docProps/app.xml"] = (
            f'{KOPF}<Properties xmlns="http://schemas.openxmlformats.org/officeDocument/2006/extended-properties"><Application>Microsoft Office Word</Application><AppVersion>16.0000</AppVersion></Properties>'
        )
        M = "application/vnd.openxmlformats-officedocument."
        Z["[Content_Types].xml"] = (
            f'{KOPF}<Types xmlns="{P}content-types"><Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/><Default Extension="xml" ContentType="application/xml"/>'
            '<Default Extension="png" ContentType="image/png"/><Default Extension="jpg" ContentType="image/jpeg"/>'
            f'<Override PartName="/word/document.xml" ContentType="{M}wordprocessingml.document.main+xml"/><Override PartName="/word/styles.xml" ContentType="{M}wordprocessingml.styles+xml"/>'
            f'<Override PartName="/word/settings.xml" ContentType="{M}wordprocessingml.settings+xml"/><Override PartName="/word/numbering.xml" ContentType="{M}wordprocessingml.numbering+xml"/>'
            f'<Override PartName="/word/theme/theme1.xml" ContentType="{M}theme+xml"/>{teile}<Override PartName="/docProps/core.xml" ContentType="application/vnd.openxmlformats-package.core-properties+xml"/>'
            f'<Override PartName="/docProps/app.xml" ContentType="{M}extended-properties+xml"/></Types>'
        )
        # Immer dieselbe Reihenfolge und Uhrzeit, damit sich eine unveränderte Datei nicht ändert
        with zipfile.ZipFile(wohin, "w", zipfile.ZIP_DEFLATED) as z:
            for n in sorted(Z, key=lambda n: (n != "[Content_Types].xml", n != "_rels/.rels", n)):
                info = zipfile.ZipInfo(n, (2026, 12, 29, 12, 0, 0))
                info.compress_type = zipfile.ZIP_DEFLATED
                z.writestr(info, Z[n])
        return wohin
