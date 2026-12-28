# ================= 2 Tabellenkalkulation =================
from ort import *;import copy
LA=[['Anna',12,1.5],['Ben',8,2.0],['Cem',15,1.0],['Dilara',10,2.5],['Emil',6,1.5]]
def lauf(sp,extra=(),fuss=()):
    "Tabelle Sponsorenlauf mit den Spalten Name, Runden, je Runde und weiteren"
    return [['km je Runde',0.8]]+[['Name','Runden','je Runde']+[s for s in sp]]+[[*z,*[f(z) if f else None for f in sp.values()]] for z in LA]+[list(f) for f in fuss]
sp_=lambda z:round(z[1]*z[2],2)
BLA={
 'lauf1':dict(name='Lauf',zellen=lauf({'Spende':None}),kopf=[2],format={'C':'€','D':'€'}),
 'lauf2':dict(name='Lauf',zellen=lauf({'Spende':sp_},fuss=[['Summe',None,None,None],['Mittelwert',None]]),kopf=[2],format={'C':'€','D':'€'}),
 'lauf3':dict(name='Lauf',zellen=lauf({'Spende':sp_,'Strecke':None}),kopf=[2],format={'C':'€','D':'€'}),
 'lauf4':dict(name='Lauf',zellen=lauf({'Spende':sp_,'Anteil':None},fuss=[['Summe',51,None,83.0]]),kopf=[2],format={'C':'€','D':'€','E':'%'}),
 'lauf5':dict(name='Lauf',zellen=lauf({'Ergebnis':None}),kopf=[2],format={'C':'€'}),
 'best':dict(name='Bestellung',zellen=[['Artikel','Anzahl','Kosten'],['T-Shirt',25,None],['Kappe',18,None],['Flasche',30,None]],kopf=[1],format={'C':'€'},andere={'Preise':dict(zellen=[['Artikel','Preis'],['T-Shirt',7.9],['Kappe',4.5],['Flasche',3.2]],kopf=[1],format={'B':'€'})}),
 'lager':dict(name='Lager',zellen=[['Getränk','Bestand','Minimum','Hinweis'],['Wasser',40,60,None],['Apfelsaft',35,20,None],['Eistee',24,24,None],['Spezi',12,30,None]],kopf=[1]),
 'gold':dict(name='Lauf',zellen=lauf({'Medaille':None}),kopf=[2],format={'C':'€'}),
}
assert sum(sp_(z) for z in LA)==83.0-0 or print('Summe',sum(sp_(z) for z in LA))
VOR+='Object.assign(BLAETTER, {\n'+''.join(f'  {n}: {j(b)},\n' for n,b in BLA.items())+'});\n'
X=lambda b,z,f:f'<div class="excel" data-b="{b}" data-z="{z}"></div>{f}'
fo=lambda f,z,b:f'§{f}|{z}|{b}'
def dfd(name,K,b,h,alt,Pf):
    "Datenflussdiagramm: K = {id:(art 'r'/'o', x, y, Text)}, Pf = Pfeile"
    o=''
    for a,c in Pf:
        x0,y0=K[a][1:3];x1,y1=K[c][1:3];y0+=18;y1-=20;x1+=0 if x0==x1 else -13 if x0<x1 else 13;w=math.atan2(y1-y0,x1-x0);sx=x1-math.cos(w)*0;sy=y1;o+=P(f'M{x0} {y0}L{sx:.1f} {sy:.1f}M{sx-11*math.cos(w-.45):.1f} {sy-11*math.sin(w-.45):.1f}L{sx:.1f} {sy:.1f} {sx-11*math.cos(w+.45):.1f} {sy-11*math.sin(w+.45):.1f}','none',3)
    for art,x,y,t in K.values():
        w=max(56,breite(t,18)+26);o+=(f'<rect x="{x-w/2:.0f}" y="{y-18}" width="{w:.0f}" height="36" fill="#d6ecfb" stroke="{INK}" stroke-width="3"/>' if art=='r' else f'<ellipse cx="{x}" cy="{y}" rx="{w/2+4:.0f}" ry="20" fill="#ffe9a8" stroke="{INK}" stroke-width="3"/>')+text(x,y+6.5,t,18,halo=None)
    return speicher(name,b,h,o,alt)
d1=dfd('it-2a',dict(a=('r',70,28,'A1'),b=('r',190,28,'B1'),p=('o',130,108,'+'),c=('r',250,108,'C1'),m=('o',190,188,'•'),e=('r',190,264,'D1')),320,292,'Datenflussdiagramm: A1 und B1 gehen in Plus. Das Ergebnis und C1 gehen in Mal. Das Ergebnis steht in D1.',[('a','p'),('b','p'),('p','m'),('c','m'),('m','e')])
d2=dfd('it-2b',dict(a=('r',90,28,'B2:B9'),s=('o',90,108,'SUMME'),c=('r',230,108,'C1'),m=('o',160,188,':'),e=('r',160,264,'D1')),320,292,'Datenflussdiagramm: B2 bis B9 gehen in SUMME. Das Ergebnis wird durch C1 geteilt und steht in D1.',[('a','s'),('s','m'),('c','m'),('m','e')])
K.append(dict(titel='Tabellenkalkulation',bild='bilder/pruefung/k-it-2.svg',info='Modul 2.2.1',material='Einen Computer mit Excel oder LibreOffice Calc. Alles bis zum letzten Auftrag geht auch am Tablet.',
start='Beim Sponsorenlauf läuft jeder für einen guten Zweck. Du rechnest die Spenden aus, entscheidest mit WENN und machst am Ende alles in einer echten Excel-Datei.',schritte=[
dict(art='lies',titel='Das hilft dir',min=2,text=['Jede Formel beginnt mit <b>=</b>. Rechne mit Zellen, nicht mit abgetippten Zahlen.','<b>B4</b> wandert beim Ausfüllen mit: In der nächsten Zeile wird daraus B5. <b>$B$1</b> bleibt immer B1. Das Dollarzeichen setzt du mit der Taste F4.','<b>=WENN(Bedingung; Dann; Sonst)</b> entscheidet zwischen zwei Möglichkeiten. Texte stehen in Anführungszeichen, zum Beispiel =WENN(B4&gt;=10;"ja";"nein").','<b>=B2*Preise!B2</b> holt den zweiten Wert vom Blatt „Preise“.']),
dict(art='aufgaben',titel='Formeln schreiben',min=11,info='Schreib die Formel für die Zelle mit dem grünen Rand. Sie soll auch noch stimmen, wenn man sie über alle gelben Zellen zieht.',aufgaben=[
 [X('lauf1','D3:D7','Spende: Runden mal Betrag je Runde. Welche Formel gehört in D3?'),fo('=B3*C3','D3:D7','lauf1'),'=B3*C3, denn in B3 stehen die Runden und in C3 der Betrag je Runde.',['Klick in Gedanken zuerst auf die Runden von Anna, dann auf ihren Betrag.','Malnehmen schreibt man mit *']],
 [X('lauf2','D8','Wie viel Geld kommt insgesamt zusammen? Welche Formel gehört in D8?'),fo('=SUMME(D3:D7)','D8','lauf2'),'=SUMME(D3:D7). Der Doppelpunkt bedeutet „bis“.',['Du brauchst die Funktion SUMME und den Bereich von D3 bis D7.']],
 [X('lauf2','B9','Wie viele Runden wurden im Durchschnitt gelaufen? Welche Formel gehört in B9?'),fo('=MITTELWERT(B3:B7)','B9','lauf2'),'=MITTELWERT(B3:B7)',['Die Funktion heißt MITTELWERT.']],
 [X('lauf3','E3:E7','Strecke in km: Runden mal Rundenlänge. Welche Formel gehört in E3?'),fo('=B3*$B$1','E3:E7','lauf3'),'=B3*$B$1. Die Rundenlänge steht nur in B1. Ohne die Dollarzeichen würde Excel in der nächsten Zeile B2 nehmen.',['Die Rundenlänge steht in B1.','B1 darf beim Ausfüllen nicht mitwandern. Setz Dollarzeichen.']],
 [X('lauf4','E3:E7','Welchen Anteil an der gesamten Spende hat jeder? Welche Formel gehört in E3?'),fo('=D3/$D$8','E3:E7','lauf4'),'=D3/$D$8. Das Ergebnis zeigt Excel mit dem Format Prozent an.',['Anteil = Teil geteilt durch das Ganze','Das Ganze steht in D8 und muss fest bleiben.']],
 [X('best','C2:C4','Die Preise stehen auf einem eigenen Blatt. Welche Formel gehört in C2?'),fo('=B2*Preise!B2','C2:C4','best'),'=B2*Preise!B2. Vor dem Ausrufezeichen steht der Name des Blatts.',['So holst du einen Wert von einem anderen Blatt: Blattname!Zelle']]]),
dict(art='aufgaben',titel='Entscheiden mit WENN',min=7,info='Achte auf „mindestens“ und „mehr als“. In der Tabelle gibt es immer jemanden, der genau an der Grenze liegt.',aufgaben=[
 [X('lauf5','D3:D7','Wer mindestens 10 Runden schafft, bekommt eine „Urkunde“, alle anderen „Teilnahme“. Welche Formel gehört in D3?'),fo('=WENN(B3>=10;"Urkunde";"Teilnahme")','D3:D7','lauf5'),'=WENN(B3&gt;=10;"Urkunde";"Teilnahme")',['Mindestens 10 heißt 10 oder mehr: &gt;=10','=WENN(B3&gt;=10; … ; … )']],
 [X('lauf5','D3:D7','Für mehr als 12 Runden gibt es 5 € extra, sonst nichts. Welche Formel gehört in D3?'),fo('=WENN(B3>12;5;0)','D3:D7','lauf5'),'=WENN(B3&gt;12;5;0). Zahlen stehen ohne Anführungszeichen.',['„Mehr als 12“ heißt &gt;12. Anna mit genau 12 Runden bekommt nichts.','Zahlen brauchen keine Anführungszeichen.']],
 [X('lager','D2:D5','Ist der Bestand kleiner als das Minimum, soll „nachbestellen“ erscheinen, sonst „ok“. Welche Formel gehört in D2?'),fo('=WENN(B2<C2;"nachbestellen";"ok")','D2:D5','lager'),'=WENN(B2&lt;C2;"nachbestellen";"ok")',['Vergleiche B2 mit C2.']],
 ['In B5 steht 8. Was zeigt die Formel =WENN(B5&gt;=10;B5*2;B5) an?','8','8 &gt;= 10 ist falsch. Also gilt der dritte Teil: B5, das ist 8.',['Ist die Bedingung wahr oder falsch?']]]),
dict(art='paare',titel='Benutzerdefinierte Zahlenformate',min=3,info='In der Zelle steht immer dieselbe Zahl: 7,5. Was zeigt Excel mit dem Format an?',paare=[['0,00 "€"','7,50 €'],['0,0 "km"','7,5 km'],['0 "Stück"','8 Stück'],['0 %','750 %'],['00,00','07,50'],['0,000 "kg"','7,500 kg']],hilfe=['Jede 0 ist eine Stelle, die immer angezeigt wird.','Bei Prozent wird die Zahl mit 100 malgenommen.']),
dict(art='ordnen',titel='Welches Diagramm passt?',min=2,info='Säulen vergleichen, Linien zeigen einen Verlauf, Kreise zeigen Anteile an einem Ganzen.',gruppen=['Säulen','Linie','Kreis'],dinge=[['Die Strecken der fünf Läufer vergleichen',0],['Die Temperatur während des Laufs von 8 bis 12 Uhr',1],['60 % der Spenden für das Tierheim, 40 % für die Schule',2],['Spenden der letzten zehn Jahre',1],['Anteil jeder Klasse an allen Spenden',2],['Verkaufte Getränke je Sorte',0]]),
dict(art='aufgaben',titel='Datenflussdiagramme',min=2,info='Folge den Pfeilen von oben nach unten. In den Ovalen steht, was mit den Werten passiert.',aufgaben=[
 [d1+'Welche Formel steht in D1?',['*=(A1+B1)*C1','=A1+B1*C1','=A1*B1+C1','=(A1+C1)*B1'],'Zuerst wird addiert, danach malgenommen. Weil sonst Punkt vor Strich gilt, braucht man die Klammer.',['Was passiert zuerst, Plus oder Mal?','Punkt vor Strich: Damit zuerst addiert wird, braucht es eine Klammer.']],
 [d2+'Welche Formel steht in D1?',['=SUMME(B2:B9;C1)','*=SUMME(B2:B9)/C1','=C1/SUMME(B2:B9)','=SUMME(B2:B9/C1)'],'Zuerst die Summe von B2 bis B9, dann wird sie durch C1 geteilt.',['Der linke Pfeil kommt zuerst.']]]),
dict(art='excel',titel='Wie in der Prüfung: a) Formeln (9 Punkte)',name='Arbeite in Excel',min=8,datei_='x',text=['Öffne die Datei und arbeite auf dem Blatt <b>Lauf</b>. Gelbe Zellen werden grün, wenn dein Ergebnis stimmt.','<ol><li>Berechne in Spalte E die Spende jedes Kindes. Zieh die Formel bis Zeile 15.</li><li>Berechne in Spalte F die Strecke in km. Die Rundenlänge steht auf dem Blatt „Daten“.</li><li>Berechne in Zeile 17 die Summen und in Zeile 18 die Mittelwerte.</li><li>Berechne in E20, wie viel nach Abzug der Kosten übrig bleibt. Die Kosten stehen auf dem Blatt „Daten“.</li></ol>'],hilfe=['Wert von einem anderen Blatt: Tippe =, klick unten auf das Blatt „Daten“ und dort auf die Zelle.','Wird es ab Zeile 5 rot? Dann ist die Zelle vom Blatt „Daten“ mitgewandert. Setz mit F4 Dollarzeichen.']),
dict(art='auftrag',titel='b) Auswerten und gestalten (6 Punkte)',name='Arbeite in Excel',min=5,liste=['Schreib in Spalte G mit WENN: Wer mindestens so viele Runden geschafft hat, wie auf dem Blatt „Daten“ steht, bekommt <b>Urkunde</b>, sonst <b>Teilnahme</b>.','Zeig die Strecken mit der Einheit an, zum Beispiel <b>9,6 km</b>. Nimm ein benutzerdefiniertes Zahlenformat.','Färb mit einer <b>bedingten Formatierung</b> alle Strecken ab 10 km grün.'],hilfe=['Texte in der Formel brauchen Anführungszeichen, zum Beispiel "Urkunde".','Rechtsklick, „Zellen formatieren“, „Benutzerdefiniert“, Typ: 0,0 "km"','„Start“, „Bedingte Formatierung“, „Regeln zum Hervorheben von Zellen“. Dort gibt es nur „Größer als“. Bei „Weitere Regeln“ findest du auch „größer oder gleich“.']),
dict(art='auftrag',titel='c) Sortieren und Diagramm (5 Punkte)',name='Arbeite in Excel',min=4,liste=['Sortiere die Kinder nach der Spende: Die höchste Spende steht ganz oben. Summe und Mittelwert bleiben unten stehen.','Erstelle ein <b>Säulendiagramm</b> mit den Namen und den Spenden.','Gib dem Diagramm den Titel <b>Sponsorenlauf 2027</b> und beschrifte die senkrechte Achse mit <b>Spende in Euro</b>.','Verschieb das Diagramm auf ein eigenes Blatt.'],hilfe=['Markiere A3 bis G15, also ohne die Summen. Dann „Daten“, „Sortieren“.','Zwei getrennte Spalten markierst du mit gedrückter Strg-Taste: A3 bis A15 und E3 bis E15.','Klick das Diagramm an: Das Plus daneben schaltet Titel und Achsentitel ein.','Rechtsklick auf das Diagramm, „Diagramm verschieben“, „Neues Blatt“.']),
dict(art='punkte',titel='Zähl deine Punkte',min=1,info='Vergleiche am Ende mit der fertigen Datei.',liste=[['Spalte E: Die Spenden sind alle grün',2],['Spalte F: Die Strecken sind alle grün',3],['Summen und Mittelwerte sind grün',2],['E20: Der Rest ist grün',2],['Spalte G: WENN stimmt in jeder Zeile',3],['Die Einheit km steht als Zahlenformat in Spalte F',1],['Strecken ab 10 km werden von selbst grün gefärbt',2],['Richtig sortiert, Summen stehen noch unten',2],['Das Diagramm hat Titel und Achsentitel und steht auf einem eigenen Blatt',3]],dateien=[['Fertige Datei zum Vergleichen','uebung/pruefung/Sponsorenlauf-Loesung.xlsx']]),
dict(art='aufgaben',titel='WENN im WENN',zusatz='Für Schnelle',info='Bei drei Möglichkeiten steht im „Sonst“ einfach das nächste WENN.',aufgaben=[
 [X('gold','D3:D7','Ab 15 Runden gibt es „Gold“, ab 10 Runden „Silber“, sonst „Bronze“. Welche Formel gehört in D3?'),fo('=WENN(B3>=15;"Gold";WENN(B3>=10;"Silber";"Bronze"))','D3:D7','gold'),'=WENN(B3&gt;=15;"Gold";WENN(B3&gt;=10;"Silber";"Bronze"))',['Fang mit der höchsten Grenze an: =WENN(B3&gt;=15;"Gold"; … )','Statt der Punkte kommt ein zweites WENN. Am Ende stehen zwei Klammern.']],
 [X('lauf2','D9','Wie groß ist der Unterschied zwischen der höchsten und der niedrigsten Spende? Welche Formel gehört in D9?'),fo('=MAX(D3:D7)-MIN(D3:D7)','D9','lauf2'),'=MAX(D3:D7)-MIN(D3:D7)',['MAX findet den größten Wert, MIN den kleinsten.']],
 [X('lauf5','D3:D7','Einen Preis gibt es ab 10 Runden, aber nur, wenn je Runde auch mindestens 2 € gespendet werden. Zeige „Preis“ oder „kein Preis“.'),fo('=WENN(UND(B3>=10;C3>=2);"Preis";"kein Preis")','D3:D7','lauf5'),'=WENN(UND(B3&gt;=10;C3&gt;=2);"Preis";"kein Preis")',['Zwei Bedingungen zugleich: UND(Bedingung 1; Bedingung 2)']]])]))
for s in K[-1]['schritte']:
    if s.pop('datei_',None):s['art']='auftrag';s['dateien']=[['Sponsorenlauf.xlsx herunterladen','uebung/pruefung/Sponsorenlauf.xlsx']];s['text'],t=s['text'][:1],s['text'][1];s['liste']=re.findall(r'<li>(.*?)</li>',t)
# ---------- Excel-Datei ----------
from openpyxl import Workbook
from openpyxl.styles import Font,PatternFill,Alignment,Border,Side
from openpyxl.formatting.rule import FormulaRule,CellIsRule
from openpyxl.chart import BarChart,Reference
from openpyxl.utils import get_column_letter as gl
KI=[('Anna','9a',12,1.5),('Ben','9b',8,2),('Cem','9a',15,1),('Dilara','9c',10,2.5),('Emil','9b',6,1.5),('Finja','9c',14,1.2),('Goran','9a',9,3),('Hannah','9b',11,2),('Ilias','9c',18,0.8),('Jule','9a',13,2.2),('Kerem','9b',7,2.5),('Lea','9c',16,1.8)]
def lauf_xlsx(loes):
    fl=lambda c:PatternFill('solid',start_color=c,end_color=c);dn=Side(style='thin',color='9AA7B0');ra=Border(left=dn,right=dn,top=dn,bottom=dn);wb=Workbook();w=wb.active;w.title='Lauf';d=wb.create_sheet('Daten')
    d['A1']='Angaben zum Lauf';d['A1'].font=Font(name='Calibri',bold=True,size=16)
    for r,(a,b,f) in enumerate([('Länge einer Runde',0.8,'0.0\\ "km"'),('Runden für eine Urkunde',10,'0'),('Kosten für Getränke und Urkunden',64.5,'#,##0.00\\ "€"')],3):d.cell(r,1,a).border=ra;c=d.cell(r,2,b);c.border=ra;c.number_format=f
    d.column_dimensions['A'].width=36;d.column_dimensions['B'].width=14
    w['A1']='Sponsorenlauf 2027';w['A1'].font=Font(name='Calibri',bold=True,size=16)
    for s,t in enumerate(['Name','Klasse','Runden','Spende je Runde','Spende','Strecke','Ergebnis'],1):c=w.cell(3,s,t);c.font=Font(name='Calibri',bold=True);c.fill=fl('DFE4E8');c.border=ra;c.alignment=Alignment(wrap_text=True,vertical='center')
    F={}
    R=sorted(KI,key=lambda z:-z[2]*z[3]) if loes else KI
    for r,z in enumerate(R,4):
        for s,v in enumerate(z,1):c=w.cell(r,s,v);c.border=ra
        w.cell(r,4).number_format='#,##0.00\\ "€"';F[f'E{r}']=f'=C{r}*D{r}';F[f'F{r}']=f'=C{r}*Daten!$B$3';F[f'G{r}']=f'=IF(C{r}>=Daten!$B$4,"Urkunde","Teilnahme")'
    w['A17']='Summe';w['A18']='Mittelwert';w['A20']='Rest nach Abzug der Kosten'
    for s in 'CEF':F[s+'17']=f'=SUM({s}4:{s}15)';F[s+'18']=f'=AVERAGE({s}4:{s}15)'
    F['E20']='=E17-Daten!B5'
    for r in (17,18,20):w.cell(r,1).font=Font(name='Calibri',bold=True)
    for a,f in F.items():
        c=w[a];c.fill=fl('FFF0A3');c.border=ra
        if a[0]=='E':c.number_format='#,##0.00\\ "€"'
        elif a[0]=='F':c.number_format='0.0\\ "km"' if loes else '0.0'
        elif a[0]=='C' and a=='C18':c.number_format='0.0'
        if loes:c.value=f
    # Regeln duerfen nicht auf andere Blaetter zeigen: Hilfszellen in der ausgeblendeten Spalte AA
    for r,z in enumerate(('B3','B4','B5'),1):w.cell(r,27,f'=Daten!{z}')
    w.column_dimensions['AA'].hidden=True
    HI=lambda f:f.replace('Daten!$B$3','$AA$1').replace('Daten!$B$4','$AA$2').replace('Daten!B5','$AA$3')
    for b in ('E4:E15','F4:F15','C17:C18','E17:F18','E20'):
        # jede Zelle bekommt ihre eigene Regel ueber die erste Zelle des Bereichs
        a=b.split(':')[0]
        for zeile in ([a] if b in('E4:E15','F4:F15','E20') else [x for x in ('C17','C18','E17','E18') if x[0]==a[0]]):
            g=HI(F[zeile][1:]);be=b if b in('E4:E15','F4:F15','E20') else (zeile if zeile[0]=='C' else f'E{zeile[1:]}:F{zeile[1:]}')
            w.conditional_formatting.add(be,FormulaRule(formula=[f'AND(ISNUMBER({zeile}),ABS({zeile}-({g}))<0.0005)'],fill=fl('BFE8A8'),stopIfTrue=False))
            w.conditional_formatting.add(be,FormulaRule(formula=[f'AND(NOT(ISBLANK({zeile})),ABS(N({zeile})-({g}))>=0.0005)'],fill=fl('F9C0BA')))
    w.conditional_formatting.add('G4:G15',FormulaRule(formula=[f'AND(NOT(ISBLANK(G4)),G4={HI(F["G4"][1:])})'],fill=fl('BFE8A8')));w.conditional_formatting.add('G4:G15',FormulaRule(formula=[f'AND(NOT(ISBLANK(G4)),G4<>{HI(F["G4"][1:])})'],fill=fl('F9C0BA')))
    for s,b in zip('ABCDEFG',(27,9,10,13,13,12,14)):w.column_dimensions[s].width=b
    w.row_dimensions[3].height=32
    T=['Aufgaben','a) 1. Spalte E: Berechne die Spende jedes Kindes.','2. Spalte F: Berechne die Strecke in km. Die Rundenlänge steht auf dem Blatt „Daten“.','3. Zeile 17: Summen, Zeile 18: Mittelwerte.','4. E20: Was bleibt übrig, wenn du die Kosten abziehst? Sie stehen auf dem Blatt „Daten“.','b) 5. Spalte G: „Urkunde“ oder „Teilnahme“ mit WENN. Die Grenze steht auf dem Blatt „Daten“.','6. Zeig die Strecken mit der Einheit km an.','7. Färb Strecken ab 10 km mit einer bedingten Formatierung grün.','c) 8. Sortiere nach der Spende, die höchste zuerst.','9. Säulendiagramm mit Namen und Spenden, mit Titel und Achsentitel, auf einem eigenen Blatt.','Gelbe Zellen werden grün, wenn das Ergebnis stimmt.']
    if not loes:
        w.merge_cells('I3:N20');c=w['I3'];c.value='\n'.join(T);c.alignment=Alignment(wrap_text=True,vertical='top');c.fill=fl('E3F1FB');c.font=Font(name='Calibri',size=12)
    else:
        w.conditional_formatting.add('F4:F15',CellIsRule(operator='greaterThanOrEqual',formula=['10'],font=Font(name='Calibri',bold=True,color='1F7A2E')))
        cs=wb.create_sheet('Diagramm');ch=BarChart();ch.type='col';ch.title='Sponsorenlauf 2027';ch.y_axis.title='Spende in Euro';ch.add_data(Reference(w,min_col=5,min_row=3,max_row=15),titles_from_data=True);ch.set_categories(Reference(w,min_col=1,min_row=4,max_row=15));ch.legend=None;ch.x_axis.delete=False;ch.y_axis.delete=False;ch.y_axis.number_format='0';ch.width=24;ch.height=13;ch.gapWidth=60;cs.add_chart(ch,'B2');cs.sheet_view.showGridLines=False
    w.page_setup.orientation='landscape';w.page_setup.fitToWidth=1;w.page_setup.fitToHeight=0;w.sheet_properties.pageSetUpPr.fitToPage=True;w.freeze_panes='A4'
    wb.properties.creator='Lernwebseite Herr Berglehner';wb.save((SEITE+'uebung/pruefung/Sponsorenlauf')+('-Loesung' if loes else '')+'.xlsx')
lauf_xlsx(False);lauf_xlsx(True)
