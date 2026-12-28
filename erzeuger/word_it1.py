# Word-Dateien fuer Kachel 1 (Textverarbeitung): Rohtexte und fertige Loesungen
import os,subprocess
from docx import Document
from docx.shared import Cm,Pt,RGBColor
from docx.enum.text import WD_TAB_ALIGNMENT as TA,WD_TAB_LEADER as TL,WD_BREAK
from docx.enum.section import WD_SECTION
from docx.oxml.ns import qn
from docx.oxml import OxmlElement
Z='/home/claude/lernwebseite/uebung/pruefung/';os.makedirs(Z,exist_ok=True)
def neu(schrift,gr,rand):
    d=Document();s=d.sections[0];s.page_width,s.page_height=Cm(21),Cm(29.7);s.top_margin,s.bottom_margin,s.left_margin,s.right_margin=[Cm(x) for x in rand]
    n=d.styles['Normal'];n.font.name=schrift;n.font.size=Pt(gr);n.element.rPr.rFonts.set(qn('w:eastAsia'),schrift);n.paragraph_format.space_after=Pt(0);n.paragraph_format.space_before=Pt(0);n.paragraph_format.line_spacing=1.0
    l=n.element.rPr.find(qn('w:lang'))
    if l is None:l=OxmlElement('w:lang');n.element.rPr.append(l)
    l.set(qn('w:val'),'de-DE');d.core_properties.author='Lernwebseite Herr Berglehner';d.core_properties.language='de-DE';return d
def feld(p,code):
    for t,x in (('begin',None),(None,code),('separate',None),('t','1'),('end',None)):
        r=p.add_run()._r
        if t=='t':e=OxmlElement('w:t');e.text=x
        elif t:e=OxmlElement('w:fldChar');e.set(qn('w:fldCharType'),t)
        else:e=OxmlElement('w:instrText');e.set(qn('xml:space'),'preserve');e.text=f' {x} '
        r.append(e)
ABS=['Lena Beispiel','Musterstraße 12','80999 München','Telefon 089 99998123','lena.beispiel@example.org'];AN=['Gärtnerei Grünzeug GmbH','Frau Petra Linde','Gartenweg 3','12345 Blumenstadt']
T=['mit großem Interesse habe ich auf Ihrer Webseite gelesen, dass Sie Praktikumsplätze anbieten. Ich möchte gerne den Beruf der Gärtnerin kennenlernen und bewerbe mich um einen Platz vom 12. bis 23. April 2027.','Zurzeit besuche ich die 9. Klasse der Realschule. Meine Lieblingsfächer sind Biologie und Sport. Seit zwei Jahren kümmere ich mich mit anderen um den Schulgarten. Dort habe ich gelernt, wie man Gemüse aussät, pikiert und auspflanzt. Ich arbeite gerne im Freien, auch wenn es regnet.','Über eine Einladung zu einem Gespräch freue ich mich sehr. In den nächsten 14 Tagen erreichen Sie mich jeden Nachmittag ab 15:00 Uhr.']
BETR='Bewerbung um einen Praktikumsplatz als Gärtnerin'
# ---------- a) Brief ----------
d=neu('Calibri',12,(2,2,2,2))
for t in ABS+['23. Februar 2027']+AN+['Betreff: '+BETR+'.','Sehr geehrte Frau Linde,']+T+['Mit freundlichen Grüßen','Lena Beispiel','Anlagen','Lebenslauf','Zwischenzeugnis']:d.add_paragraph(t)
d.save(Z+'Brief-Rohtext.docx')
d=neu('Arial',11,(2,2,2.5,2))
def abs_(t='',fett=False,tab=None):
    p=d.add_paragraph()
    if tab:p.paragraph_format.tab_stops.add_tab_stop(Cm(tab),TA.RIGHT)
    r=p.add_run(t);r.bold=fett;return p
abs_(ABS[0]+'\t23. Februar 2027',tab=16.5)
for t in ABS[1:]:abs_(t)
for _ in range(4):abs_()
for t in AN:abs_(t)
for _ in range(4):abs_()
abs_(BETR,True);abs_();abs_();abs_('Sehr geehrte Frau Linde,');abs_()
for t in T:abs_(t.replace('14 Tagen','14\u00a0Tagen').replace('15:00 Uhr','15:00\u00a0Uhr').replace('12. bis','12.\u00a0bis'));abs_()
abs_('Mit freundlichen Grüßen')
for _ in range(3):abs_()
abs_(ABS[0]);abs_();abs_('Anlagen',True);abs_('Lebenslauf');abs_('Zwischenzeugnis')
d.save('/tmp/w/Brief-Loesung.docx')
# ---------- b) Infoblatt ----------
H='Schnupperwoche in der Gärtnerei';PL=[('Montag','Rundgang, Pflanzen gießen','0,00 €'),('Dienstag','Balkonkästen bepflanzen','12,50 €'),('Mittwoch','Fahrt zum Großmarkt','9,80 €'),('Donnerstag','Ein Hochbeet bauen','105,00 €'),('Freitag','Abschluss mit Grillfest','6,00 €')]
BER=['Gärtnerinnen und Gärtner arbeiten draußen und im Gewächshaus. Sie säen, topfen um, gießen und schneiden Pflanzen zurück. Auch Maschinen gehören zum Alltag, zum Beispiel ein kleiner Traktor.','Es gibt sieben Fachrichtungen. Dazu gehören Zierpflanzenbau, Gemüsebau, Obstbau, Baumschule und der Garten- und Landschaftsbau. Die Ausbildung dauert drei Jahre.','Wer sich für den Beruf interessiert, sollte gerne anpacken, Geduld mitbringen und sich nicht vor schmutzigen Händen scheuen. Gute Noten in Biologie helfen in der Berufsschule.']
SCH=['Erde lockern und Steine entfernen','Rillen ziehen, etwa einen Zentimeter tief','Samen gleichmäßig verteilen','Mit Erde bedecken und leicht andrücken','Vorsichtig gießen']
CH=['Feste Schuhe und Kleidung, die schmutzig werden darf','Trinkflasche und Brotzeit','Sonnenschutz oder Regenjacke','Telefonnummer der Eltern']
d=neu('Calibri',12,(2,2,2,2))
for t in [H,'So sieht die Woche aus','Tag Programm Kosten']+[' '.join(z) for z in PL]+['Der Beruf']+BER+['Säen in fünf Schritten']+SCH+['Checkliste']+CH:d.add_paragraph(t)
d.save(Z+'Infoblatt-Rohtext.docx')
d=neu('Calibri',12,(2,2,2.5,2))
for n,g,v,na in (('Heading 1',22,0,10),('Heading 2',15,14,6)):
    s=d.styles[n];s.font.name='Calibri';s.font.size=Pt(g);s.font.bold=True;s.font.color.rgb=RGBColor(0x1f,0x7a,0x2e);s.element.rPr.rFonts.attrib.clear();s.font.name='Calibri';s.paragraph_format.space_before=Pt(v);s.paragraph_format.space_after=Pt(na)
d.add_heading(H,1);d.add_heading('So sieht die Woche aus',2)
def zeile(z,fett=False):
    p=d.add_paragraph();ts=p.paragraph_format.tab_stops;ts.add_tab_stop(Cm(4),TA.LEFT)
    if fett:ts.add_tab_stop(Cm(15.6),TA.RIGHT)
    else:ts.add_tab_stop(Cm(15),TA.DECIMAL,TL.DOTS)
    r=p.add_run('\t'.join(z));r.bold=fett
zeile(('Tag','Programm','Kosten'),True)
for z in PL:zeile(z)
d.add_heading('Der Beruf',2)
def spalten(s,n):
    c=s._sectPr.find(qn('w:cols'))
    if c is None:c=OxmlElement('w:cols');s._sectPr.append(c)
    c.set(qn('w:num'),str(n));c.set(qn('w:space'),'567')
    if n>1:c.set(qn('w:sep'),'1')
    elif c.get(qn('w:sep')):del c.attrib[qn('w:sep')]
s2=d.add_section(WD_SECTION.CONTINUOUS);spalten(d.sections[0],1);spalten(s2,2)
for i,t in enumerate(BER):d.add_paragraph(t).paragraph_format.space_after=Pt(6)
s3=d.add_section(WD_SECTION.CONTINUOUS);spalten(s3,1)
d.add_heading('Säen in fünf Schritten',2)
for t in SCH:d.add_paragraph(t,style='List Number')
h=d.add_heading('Checkliste',2);h.paragraph_format.page_break_before=True
for t in CH:d.add_paragraph(t,style='List Bullet')
f=d.sections[0].footer.paragraphs[0]
for t in list(f.paragraph_format.tab_stops):pass
f.style=d.styles['Normal'];f.paragraph_format.tab_stops.add_tab_stop(Cm(16.5),TA.RIGHT);f.add_run('Lena Beispiel\tSeite ');feld(f,'PAGE');f.add_run(' von ');feld(f,'NUMPAGES')
d.save('/tmp/w/Infoblatt-Loesung.docx')
import shutil
for n in ('Brief','Infoblatt'):
    subprocess.run(['soffice','--headless','--convert-to','pdf','--outdir','/tmp/w',f'/tmp/w/{n}-Loesung.docx'],capture_output=True)
    shutil.copy(f'/tmp/w/{n}-Loesung.pdf',Z+f'{n}-Vorlage.pdf')
for n in ('Brief-Rohtext','Infoblatt-Rohtext'):subprocess.run(['soffice','--headless','--convert-to','pdf','--outdir','/tmp/w',f'{Z}{n}.docx'],capture_output=True)
