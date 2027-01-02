"""Zwei Vorlagen für Lehrkräfte zu Modul 2.8.3 (Sei kein Frosch!): Brief an die Eltern wegen CapCut und Einwilligung zum Filmen.

Aufruf im Ordner der Webseite: python3 erzeuger/word-2-8-3.py

Ergebnis:
  word/IT-2-8-3-elternbrief.docx     darf mein Kind CapCut benutzen?
  word/IT-2-8-3-einwilligung.docx    Einwilligung in Film- und Tonaufnahmen
Beides sind nur Vorlagen: Gelbe Stellen ersetzen und vor dem Austeilen mit der Schulleitung und der oder dem
Datenschutzbeauftragten abstimmen. Stand der Angaben: Januar 2027.
"""

import re

from docx import Document
from docx.enum.text import WD_COLOR_INDEX, WD_TAB_ALIGNMENT, WD_TAB_LEADER
from docx.oxml import OxmlElement
from docx.oxml.ns import qn
from docx.shared import Cm, Pt, RGBColor

from ort import SEITE


def neu(titel):
    d = Document()
    s = d.sections[0]
    s.page_width, s.page_height = Cm(21), Cm(29.7)
    s.left_margin, s.right_margin, s.top_margin, s.bottom_margin = Cm(2.3), Cm(2), Cm(1.6), Cm(1.4)
    for name, groesse, fett, vor, nach in (("Normal", 11, False, 0, 5), ("Heading 1", 16, True, 6, 7), ("Heading 2", 11.5, True, 7, 2)):  # fmt: skip
        st = d.styles[name]
        st.font.name, st.font.size, st.font.bold = "Arial", Pt(groesse), fett
        st.font.color.rgb = RGBColor(0, 0, 0)
        st.element.get_or_add_rPr().get_or_add_rFonts().set(qn("w:eastAsia"), "Arial")
        for a in ("w:asciiTheme", "w:hAnsiTheme"):
            st.element.rPr.rFonts.attrib.pop(qn(a), None)
        st.paragraph_format.space_before, st.paragraph_format.space_after = Pt(vor), Pt(nach)
        st.paragraph_format.line_spacing = 1.08
    sprache = OxmlElement("w:lang")
    sprache.set(qn("w:val"), "de-DE")
    d.styles["Normal"].element.rPr.append(sprache)
    d.core_properties.author, d.core_properties.title = "Lernwebseite Herr Berglehner", titel
    d.core_properties.language = "de-DE"
    return d


def text(p, t):
    """**fett**, [[gelb: bitte ersetzen]]"""
    for teil in re.split(r"(\*\*.+?\*\*|\[\[.+?\]\])", t):
        if teil.startswith("**"):
            p.add_run(teil[2:-2]).bold = True
        elif teil.startswith("[["):
            p.add_run(teil[2:-2]).font.highlight_color = WD_COLOR_INDEX.YELLOW
        elif teil:
            p.add_run(teil)
    return p


def kasten(d, t):
    p = text(d.add_paragraph(), t)
    for r in p.runs:
        r.font.size = Pt(9.5)
    eig = p._p.get_or_add_pPr()
    rahmen = OxmlElement("w:pBdr")
    for seite in ("top", "left", "bottom", "right"):
        e = OxmlElement(f"w:{seite}")
        for k, v in (("val", "single"), ("sz", "8"), ("space", "4"), ("color", "808080")):
            e.set(qn(f"w:{k}"), v)
        rahmen.append(e)
    farbe = OxmlElement("w:shd")
    for k, v in (("val", "clear"), ("color", "auto"), ("fill", "EFEFEF")):
        farbe.set(qn(f"w:{k}"), v)
    eig.append(rahmen)
    eig.append(farbe)
    p.paragraph_format.space_after = Pt(9)
    return p


def punkte(d, liste):
    for t in liste:
        p = text(d.add_paragraph(style="List Bullet"), t)
        p.paragraph_format.space_after = Pt(2.5)


def linien(d, *felder, abstand=17):
    """Linien zum Ausfüllen: [(Text, bis Zentimeter), …] in einer Zeile"""
    p = d.add_paragraph()
    p.paragraph_format.space_before, p.paragraph_format.space_after = Pt(abstand), Pt(0)
    for i, (t, bis) in enumerate(felder):
        p.paragraph_format.tab_stops.add_tab_stop(Cm(bis), WD_TAB_ALIGNMENT.LEFT, WD_TAB_LEADER.LINES)
        p.add_run((" " if i else "") + t + " ")
        p.add_run("\t")


def kreuze(d, liste):
    for t in liste:
        p = d.add_paragraph()
        p.add_run("☐").font.name = "Segoe UI Symbol"
        text(p, f"\t{t}")
        p.paragraph_format.left_indent, p.paragraph_format.first_line_indent = Cm(0.8), Cm(-0.8)
        p.paragraph_format.tab_stops.add_tab_stop(Cm(0.8))
        p.paragraph_format.space_after = Pt(3)


HINWEIS = "**Vorlage für Lehrkräfte.** Gelbe Stellen ersetzen. Vor dem Austeilen mit der Schulleitung und der oder dem Datenschutzbeauftragten der Schule abstimmen. Diesen Kasten danach löschen."


def elternbrief():
    d = neu("Elternbrief: Filmprojekt im Fach Informationstechnologie")
    kasten(d, HINWEIS)
    text(d.add_paragraph(), "[[Name und Anschrift der Schule]]")
    text(d.add_paragraph(), "[[Ort, Datum]]")
    d.add_heading("Filmprojekt in der 10. Klasse: Darf Ihr Kind CapCut benutzen?", 1)
    text(d.add_paragraph(), "Liebe Eltern,")
    text(
        d.add_paragraph(),
        "die Klasse [[10a]] dreht im Fach Informationstechnologie bis [[Datum]] einen eigenen kurzen Film. Aufnehmen und Schneiden gehören zum Lehrplan (Modul 2.8.3, Audio und Video). Geschnitten wird auf dem Handy oder iPad, denn das können die Jugendlichen später auch ohne Schule gebrauchen.",
    )
    text(
        d.add_paragraph(),
        "Viele kennen dafür schon die kostenlose App **CapCut**. Sie gehört zu ByteDance, der Firma hinter TikTok. Wer unter 18 ist, darf sie laut Nutzungsbedingungen nur mit Ihrem Einverständnis benutzen. Deshalb bitte ich Sie um Ihre Entscheidung.",
    )
    d.add_heading("Das sollten Sie wissen", 2)
    punkte(
        d,
        [
            "Ihr Kind lädt die App auf das **eigene Gerät**. Dafür gelten die Nutzungsbedingungen und die Datenschutzerklärung des Anbieters. Bitte lesen Sie beides.",
            "Ein Abo ist **nicht nötig**, auch kein Probeabo.",
            "Im Unterricht laden wir nichts in die Cloud der App und **veröffentlichen nichts**.",
            "Die Nutzung ist **freiwillig**. Es geht genauso mit iMovie (iPhone, iPad) oder mit dem Schneidetisch auf www.herrberglehner.de, der im Browser läuft und keine Videos verschickt. Nachteile hat dadurch niemand.",
            "Ein Gerät je Team genügt. Ihr Kind braucht kein eigenes.",
            "Für diese Stunden ist das Handy im Unterricht ausdrücklich erlaubt. Sonst gelten die Regeln der Schule.",
        ],
    )
    text(
        d.add_paragraph(),
        "Ob Ihr Kind im Film zu sehen oder zu hören sein darf, frage ich gesondert ab. Bei Fragen erreichen Sie mich unter [[E-Mail oder Telefon der Schule]].",
    ).paragraph_format.space_before = Pt(5)
    text(d.add_paragraph(), "Mit freundlichen Grüßen")
    p = text(d.add_paragraph(), "[[Name der Lehrkraft]]")
    p.paragraph_format.space_before, p.paragraph_format.space_after = Pt(20), Pt(4)
    p = d.add_paragraph("Bitte bis ")
    p.add_run("Datum").font.highlight_color = WD_COLOR_INDEX.YELLOW
    p.add_run(" zurückgeben")
    eig = p._p.get_or_add_pPr()
    rahmen = OxmlElement("w:pBdr")
    e = OxmlElement("w:top")
    for k, v in (("val", "dashed"), ("sz", "6"), ("space", "4"), ("color", "606060")):
        e.set(qn(f"w:{k}"), v)
    rahmen.append(e)
    eig.append(rahmen)
    p.paragraph_format.space_before = Pt(10)
    linien(d, ("Name der Schülerin oder des Schülers:", 13.2), ("Klasse:", 16.7), abstand=6)
    d.paragraphs[-1].paragraph_format.space_after = Pt(8)
    kreuze(
        d,
        [
            "Mein Kind **darf CapCut** für dieses Projekt auf dem eigenen Gerät benutzen.",
            "Mein Kind benutzt CapCut **nicht** und arbeitet mit einer Alternative.",
        ],
    )
    linien(d, ("Ort, Datum:", 7.6), ("Unterschrift:", 16.7), abstand=14)
    d.save(f"{SEITE}word/IT-2-8-3-elternbrief.docx")


def einwilligung():
    d = neu("Einwilligung in Film- und Tonaufnahmen")
    kasten(d, HINWEIS)
    d.add_heading("Einwilligung in Film- und Tonaufnahmen", 1)
    text(
        d.add_paragraph(),
        "Im Fach Informationstechnologie drehen Schülerinnen und Schüler der Klasse [[10a]] kurze Filme. Wer darin zu sehen oder zu hören ist, muss vorher zustimmen. Dieser Zettel gilt nur für dieses Projekt im Schuljahr [[2026/27]].",
    )
    d.add_heading("Was mit den Aufnahmen passiert", 2)
    punkte(
        d,
        [
            "**Zweck:** Der Film wird im Unterricht gezeigt und bewertet.",
            "**Wer ihn sieht:** das Team, die Klasse und die Lehrkraft. Er wird **nicht veröffentlicht**, auch nicht in Chats oder sozialen Netzwerken.",
            "**Wo er liegt:** auf den Geräten des Teams und in der BayernCloud Schule (ByCS).",
            "**Wie lange:** bis zur Bewertung, spätestens bis [[Datum]]. Danach löschen alle Beteiligten die Aufnahmen.",
        ],
    )
    d.add_heading("Freiwillig und jederzeit widerrufbar", 2)
    text(
        d.add_paragraph(),
        "Die Einwilligung ist **freiwillig**. Wer Nein sagt, hat keinen Nachteil und übernimmt Aufgaben hinter der Kamera. Ein Ja kann jederzeit ohne Begründung bei der Lehrkraft zurückgenommen werden. Die Aufnahmen werden dann gelöscht, oder die Person wird herausgeschnitten.",
    )
    d.add_heading("Datenschutz", 2)
    text(
        d.add_paragraph(),
        "Verantwortlich ist [[Name und Anschrift der Schule]]. Datenschutzbeauftragte Person: [[Name, E-Mail]]. Rechtsgrundlage ist diese Einwilligung (Art. 6 Abs. 1 Buchst. a DSGVO). Es besteht ein Recht auf Auskunft, Berichtigung, Löschung und Einschränkung der Verarbeitung sowie auf Beschwerde beim Bayerischen Landesbeauftragten für den Datenschutz.",
    )
    d.add_heading("Entscheidung", 2)
    linien(d, ("Name der Person, die aufgenommen wird:", 16.7), abstand=5)
    linien(d, ("Klasse oder Aufgabe im Film:", 16.7), abstand=11)
    d.paragraphs[-1].paragraph_format.space_after = Pt(9)
    kreuze(
        d,
        [
            "**Ja**, im Film zu **sehen und zu hören**.",
            "**Ja**, aber nur zu **hören**.",
            "**Ja**, aber nur so, dass man die Person **nicht erkennt** (zum Beispiel Hände oder Rücken).",
            "**Nein.**",
        ],
    )
    linien(d, ("Ort, Datum:", 16.7), abstand=12)
    linien(d, ("Unterschrift der Person selbst (ab 14 Jahren):", 16.7), abstand=20)
    linien(d, ("Unterschrift der Erziehungsberechtigten (unter 18 Jahren):", 16.7), abstand=20)
    d.save(f"{SEITE}word/IT-2-8-3-einwilligung.docx")


if __name__ == "__main__":
    elternbrief()
    einwilligung()
