# Schreibt Modul 1.6 auf die Webseite: Excel-Dateien, Stunden, Diagrammbilder, QR-Codes und Arbeitsblaetter
import os,re,json,subprocess,sys,datetime,shutil,math
exec(open('/home/claude/kap16b.py').read().replace("if __name__=='__main__'","if 0"))
os.chdir('/home/claude/lernwebseite');os.makedirs('arbeitsblaetter',exist_ok=True);os.makedirs('excel',exist_ok=True)
from openpyxl import Workbook,load_workbook
from openpyxl.styles import Font,PatternFill,Alignment,Border,Side
from openpyxl.formatting.rule import FormulaRule
from openpyxl.utils import get_column_letter as gl,range_boundaries as rb
EN={'SUMME':'SUM','MITTELWERT':'AVERAGE','ANZAHL':'COUNT'}
en=lambda f:re.sub(r'\b(SUMME|MITTELWERT|ANZAHL)\b',lambda m:EN[m[0]],f).replace(';',',')
def schieb(f,ds,dz):return re.sub(r'(\$?)([A-Z])(\$?)(\d+)(?![A-Za-z0-9(])',lambda m:m[1]+(m[2] if m[1] else chr(ord(m[2])+ds))+m[3]+(m[4] if m[3] else str(int(m[4])+dz)),f)
ZFX={'€':'#,##0.00\\ "€"','%':'0%','0,0':'0.0','0,00':'0.00','0':'0','zeit':'hh:mm','datum':'dd.mm.yyyy','st2:CHF':'0.00\\ "CHF"'}
fl=lambda c:PatternFill('solid',start_color=c,end_color=c);dn=Side(style='thin',color='9AA7B0');RA=Border(left=dn,right=dn,top=dn,bottom=dn)
def mappe(B,loes,nummer=None):
    wb=Workbook();wb.remove(wb.active)
    for d in B:
        w=wb.create_sheet(d['name'])
        if d.get('zusatz'):w.sheet_properties.tabColor='8E5CC4'
        if d['roh']:geheim(w,d,loes);continue
        if 'ueb' in d:uebung(w,d,loes);continue
        R=d['rows'];n=max(len(r) for r in R);k=d['kopf']
        for z,r in enumerate(R,1):
            for s,v in enumerate(r,1):
                c=w.cell(z,s)
                if v not in(None,''):c.value=v
                if z>=k and any(x not in(None,'') for x in r) and not(len(r)==1):c.border=RA
                if z==k:c.font=Font(name='Calibri',bold=True);c.fill=fl('DFE4E8');c.alignment=Alignment(wrap_text=True,vertical='center')
                if z>k and s==1 and isinstance(v,str) and None in r and not any(isinstance(x,(int,float)) for x in r):c.font=Font(name='Calibri',bold=True)
        w['A1'].font=Font(name='Calibri',bold=True,size=16)
        for b,f in d['zf'].items():
            for row in w[b] if ':' in b else ((w[b],),):
                for c in row:c.number_format=ZFX[f]
        for b,f in d['gelb'].items():
            x0,y0,x1,y1=rb(b);e=en(f);a=gl(x0)+str(y0);g=e[1:]
            for y in range(y0,y1+1):
                for x in range(x0,x1+1):
                    c=w.cell(y,x);c.fill=fl('FFF0A3');c.border=RA
                    if loes:c.value=schieb(e,x-x0,y-y0)
                    elif (d.get('vor') or {}).get(gl(x)+str(y)):c.value=en(d['vor'][gl(x)+str(y)])
            w.conditional_formatting.add(b,FormulaRule(formula=[f'AND(ISNUMBER({a}),ABS({a}-({g}))<0.0005)'],fill=fl('BFE8A8'),stopIfTrue=True))
            w.conditional_formatting.add(b,FormulaRule(formula=[f'AND(NOT(ISBLANK({a})),ABS(N({a})-({g}))>=0.0005)'],fill=fl('F9C0BA')))
        for s in range(1,n+1):
            L=[len(str(r[s-1])) for z,r in enumerate(R,1) if z>1 and len(r)>=s and r[s-1] is not None]
            w.column_dimensions[gl(s)].width=d['br'].get(gl(s),max(11,min(24,max(L or [0])+3)))
        x=n+2;T=['Aufgaben']+[f'{i}. {t}' for i,t in enumerate([re.sub(r'<[^>]*>','',t) for t in d['auf']],1)]+(['Gelbe Zellen werden grün, wenn das Ergebnis stimmt.'] if d['gelb'] else [])
        h=max(8,sum(1+len(t)//44 for t in T)+len(T)//2)
        w.merge_cells(start_row=2,start_column=x,end_row=2+h,end_column=x+4);c=w.cell(2,x);c.value='\n'.join(T);c.alignment=Alignment(wrap_text=True,vertical='top');c.fill=fl('E3F1FB');c.font=Font(name='Calibri',size=12)
        w.column_dimensions[gl(n+1)].width=4
        for i in range(5):w.column_dimensions[gl(x+i)].width=10
        w.page_setup.orientation='landscape';w.page_setup.fitToWidth=1;w.page_setup.fitToHeight=0;w.sheet_properties.pageSetUpPr.fitToPage=True
    if nummer:hilfeblatt(wb,nummer)
    return wb
# Hilfe-Blatt am Ende jeder Datei: nur die Themen, die im Kapitel gebraucht werden
SPICK={
'adresse':("Eine Zelle finden","Oben steht der Buchstabe der Spalte, links die Nummer der Zeile.\nZuerst der Buchstabe, dann die Zahl.","C4 = Spalte C, Zeile 4"),
'eingeben':("Etwas eintippen","Zelle anklicken, tippen, Enter drücken.\nÄndern: Zelle doppelt anklicken.\nLöschen: Zelle anklicken, Entf drücken.",""),
'rueck':("Vertippt oder verklickt?","Strg und Z macht den letzten Schritt rückgängig. Das geht mehrmals.","Strg + Z"),
'markieren':("Zellen markieren","Erste Zelle anklicken, Maustaste gedrückt halten und bis zur letzten Zelle ziehen.\nZellen, die nicht nebeneinander liegen: Strg gedrückt halten.",""),
'format':("Schrift und Farbe","Zellen markieren.\nAuf „Start“ klicken: F macht fett, der Farbeimer füllt die Zelle.","F = fett"),
'verbinden':("Zellen verbinden","Zellen markieren.\nAuf „Start“: „Verbinden und zentrieren“.","A1 bis C1 werden eine große Zelle"),
'breite':("Spalten breiter machen","Maus oben zwischen zwei Buchstaben halten, bis ein Doppelpfeil erscheint.\nZiehen oder doppelt klicken.",""),
'rahmen':("Rahmen setzen","Zellen markieren.\nAuf „Start“ neben dem Rahmen-Symbol auf den kleinen Pfeil klicken: „Alle Rahmenlinien“.",""),
'ausfuellen':("Reihen ausfüllen","Zelle anklicken. Unten rechts sitzt ein kleines Quadrat.\nDaran ziehen.\nBei Zahlen zuerst zwei Startwerte tippen und beide markieren.","1, 2 → 3, 4, 5\nMo → Di, Mi, Do"),
'datentyp':("Datentyp einstellen","Zellen markieren.\nAuf „Start“ in der Gruppe „Zahl“ auswählen: Währung, Prozent, Datum …","7,5 → 7,50 €\n0,25 → 25 %"),
'datum':("Komma oder Punkt?","Zahlen haben ein Komma, ein Datum hat Punkte.","3,5 = Zahl\n3.5. = 3. Mai"),
'einheit':("Eine Einheit anhängen","Zellen markieren, Rechtsklick, „Zellen formatieren“, „Benutzerdefiniert“.\nBei „Typ“ den Code eintippen.\n0 ohne Komma, 0,0 eine Stelle, 0,00 zwei Stellen.",'0 "Stück"\n0,0 "kg"'),
'rauten':("##### in der Zelle","Die Spalte ist zu schmal. Mach sie breiter.",""),
'formel':("Eine Formel schreiben","1. Gelbe Zelle anklicken.\n2. = tippen.\n3. Erste Zelle anklicken.\n4. Rechenzeichen tippen.\n5. Nächste Zelle anklicken.\n6. Enter drücken.","'=B2*C2"),
'zeichen':("Rechenzeichen","plus +   minus -   mal *   geteilt /\nPunkt vor Strich gilt. Klammern helfen.","'=(B2+B3)/2"),
'ziehen':("Formel für viele Zeilen","Formel nur einmal schreiben.\nZelle anklicken, unten rechts am kleinen Quadrat nach unten ziehen.","'=B2*C2 wird zu =B3*C3"),
'summe':("Viele Zahlen addieren","=SUMME( tippen, mit der Maus über die Zahlen ziehen, ) tippen, Enter.\nDer Doppelpunkt heißt „bis“.","'=SUMME(B2:B7)"),
'bereich':("Doppelpunkt und Semikolon","Doppelpunkt: alle Zellen von … bis.\nSemikolon: nur diese Zellen.","'=SUMME(B2:B7)\n=SUMME(B2;B7)"),
'funktionen':("Funktionen","SUMME: alles zusammen\nMITTELWERT: Durchschnitt\nANZAHL: Wie viele Zahlen?\nMIN: kleinster Wert\nMAX: größter Wert","'=MITTELWERT(B4:B9)"),
'prozent':("Anteil in Prozent","Teil geteilt durch das Ganze.\nDanach den Datentyp „Prozent“ wählen.","'=B4/B9"),
'fehler':("Fehlermeldungen","#DIV/0!  durch 0 oder eine leere Zelle geteilt\n#NAME?  Funktion falsch geschrieben\n#WERT!  mit Text gerechnet",""),
'absolut':("Eine Adresse festnageln","Steht ein Wert nur einmal da und gilt für alle Zeilen, braucht seine Adresse Dollarzeichen.\nIn der Formel auf die Adresse klicken und F4 drücken.","'=B4*$B$1"),
'diagramm':("Diagramm einfügen","Beschriftungen und Zahlen markieren.\n„Einfügen“, Diagrammart auswählen.\nZwei getrennte Spalten: Strg gedrückt halten.","Vergleich: Säulen\nZeit: Linie\nAnteile: Kreis"),
'teile':("Diagramm verbessern","Diagramm anklicken. Rechts erscheint ein Plus.\nDort schaltest du Titel, Beschriftungen und Legende ein oder aus.",""),
}
THEMA={'01':'adresse eingeben rueck','02':'markieren format verbinden rahmen breite rueck','03':'markieren format verbinden rahmen breite','04':'ausfuellen markieren format rueck','06':'datentyp datum rauten','07':'datentyp einheit rauten rueck','08':'formel zeichen ziehen rueck','09':'ausfuellen formel zeichen datentyp ziehen','10':'summe bereich ziehen','11':'funktionen bereich ziehen','12':'diagramm teile markieren','13':'formel funktionen prozent einheit fehler','14':'formel summe ziehen','15':'formel funktionen ziehen fehler','16':'absolut formel ziehen prozent','17':'formel funktionen absolut einheit diagramm teile','18':'diagramm teile absolut prozent','19':'formel funktionen absolut einheit diagramm','20':'formel funktionen absolut prozent diagramm'}
def hilfeblatt(wb,n):
    w=wb.create_sheet('Hilfe');w.sheet_properties.tabColor='FFD21F';w['A1']='Hilfe';w['A1'].font=Font(name='Calibri',bold=True,size=16);w['A2']='Hier findest du alles, was du für diese Datei brauchst.'
    for s,t in enumerate(('Das willst du tun','So geht es','Beispiel'),1):
        c=w.cell(4,s,t);c.font=Font(name='Calibri',bold=True);c.fill=fl('DFE4E8');c.border=RA
    for z,k in enumerate(THEMA[n].split(),5):
        a,b,e=SPICK[k]
        for s,t in enumerate((a,b,e),1):
            c=w.cell(z,s);text=t[1:] if t.startswith("'") else t;c.value=text;c.alignment=Alignment(wrap_text=True,vertical='top');c.border=RA;c.font=Font(name='Calibri',size=12,bold=s==1)
            if text.startswith('='):c.data_type='s';c.quotePrefix=True
        w.row_dimensions[z].height=17*max(1,sum(1+len(x)//62 for x in b.split('\n')),e.count('\n')+1)+6
    for s,b in(('A',26),('B',62),('C',28)):w.column_dimensions[s].width=b
    w.page_setup.orientation='landscape';w.page_setup.fitToWidth=1;w.page_setup.fitToHeight=0;w.sheet_properties.pageSetUpPr.fitToPage=True
def wert(e):
    """deutsche Eingabe in Wert und Zahlenformat uebersetzen"""
    e=str(e);m=re.fullmatch(r'(-?\d+(?:,\d+)?)\s*(€?)',e)
    if m:v=float(m[1].replace(',','.'));return (int(v) if v==int(v) else v),(ZFX['€'] if m[2] else None)
    m=re.fullmatch(r'(\d+) %',e)
    if m:return int(m[1])/100,'0%'
    m=re.fullmatch(r'(\d+)[./](\d+)[./](\d+)',e)
    if m:return datetime.date(int(m[3])+(2000 if int(m[3])<100 else 0),int(m[2]),int(m[1])),'dd.mm.yyyy'
    m=re.fullmatch(r'(\d+):(\d\d)',e)
    if m:return datetime.time(int(m[1]),int(m[2])),'hh:mm'
    return e,None
def aufgabenfeld(w,x,z,T):
    h=max(8,sum(1+len(t)//44 for t in T)+len(T)//2)
    w.merge_cells(start_row=z,start_column=x,end_row=z+h,end_column=x+4);c=w.cell(z,x);c.value='\n'.join(T);c.alignment=Alignment(wrap_text=True,vertical='top');c.fill=fl('E3F1FB');c.font=Font(name='Calibri',size=12)
    for i in range(5):w.column_dimensions[gl(x+i)].width=10
def uebung(w,d,loes):
    t=d['ueb'];n=t['spalten'];auf=[re.sub(r'<[^>]*>','',a) for a in d['auf']];gelb=False
    for c,e in t['zellen'].items():
        v,f=wert(e);w[c].value=v
        if f:w[c].number_format=f
    felder=lambda b:[c for row in (w[b] if ':' in b else ((w[b],),)) for c in row]
    for b,f in t.get('format',{}).items():
        for c in felder(b):
            if 'fett' in f:c.font=Font(name='Calibri',bold=True)
            if 'grau' in f:c.fill=fl('DFE4E8')
            if 'ganz' in f:c.number_format='0'
    euro=lambda f:any(w[r].number_format==ZFX['€'] for r in re.findall(r'[A-Z]\d+',f.replace('$','')) ) and 'ANZAHL' not in f
    for _,b,p in d['ziele']:
        if 'l' not in p:continue
        l=p['l'];C=felder(b);bezug=isinstance(l,str) and re.match(r'=.*[A-Z]\d',l)
        if not d['ohne']:
            for c in C:c.fill=fl('FFF0A3');gelb=True
        if isinstance(l,str) and l[0]=='=':
            a=C[0].coordinate;g=en(l)[1:];x0,y0=C[0].column,C[0].row;eu=bool(bezug) and euro(l)
            for c in C:
                if eu and c.number_format!='0':c.number_format=ZFX['€']
                if loes:c.value=schieb(en(l),c.column-x0,c.row-y0)
            if d['still']:continue
            w.conditional_formatting.add(b,FormulaRule(formula=[f'AND(ISNUMBER({a}),ABS({a}-({g}))<0.0005)'],fill=fl('BFE8A8'),stopIfTrue=True))
            if bezug:w.conditional_formatting.add(b,FormulaRule(formula=[f'AND(NOT(ISBLANK({a})),ABS(N({a})-({g}))>=0.0005)'],fill=fl('F9C0BA')))
        else:
            for c,e in zip(C,l if isinstance(l,list) else [l]):
                v,f=wert(e);k=c.coordinate
                if loes:
                    c.value=v
                    if f:c.number_format=f
                q=f'ABS({k}-DATE({v.year},{v.month},{v.day}))<0.5' if isinstance(v,datetime.date) else f'ABS({k}-TIME({v.hour},{v.minute},0))<0.001' if isinstance(v,datetime.time) else f'ABS({k}-{v})<0.0005' if isinstance(v,(int,float)) else f'{k}="{v}"'
                w.conditional_formatting.add(k,FormulaRule(formula=[q if isinstance(v,str) else f'AND(ISNUMBER({k}),{q})'],fill=fl('BFE8A8')))
    for s in range(1,n+1):w.column_dimensions[gl(s)].width=max(12,round(t.get('breiten',{}).get(gl(s),84)/7))
    w.column_dimensions[gl(n+1)].width=4
    aufgabenfeld(w,n+2,1,['Aufgaben']+[f'{i}. {a}' for i,a in enumerate(auf,1)]+(['Gelbe Zellen werden grün, wenn sie stimmen.'] if gelb else []))
    w.page_setup.orientation='landscape';w.page_setup.fitToWidth=1;w.page_setup.fitToHeight=0;w.sheet_properties.pageSetUpPr.fitToPage=True
def geheim(w,d,loes):
    import random;r=random.Random(5);A=['C12','F9','B15','H11','D14','A10','G13'];W='ZELLTYP'
    w['A1']='Das geheime Wort';w['A1'].font=Font(name='Calibri',bold=True,size=16)
    w.merge_cells('A3:H5');w['A3']='Suche jede Adresse aus Spalte J im Buchstabenfeld. Schreib den Buchstaben daneben in Spalte K. Richtige Zellen werden grün.';w['A3'].alignment=Alignment(wrap_text=True,vertical='top');w['A3'].fill=fl('E3F1FB')
    for y in range(8,16):
        for x in range(1,9):
            c=w.cell(y,x);c.value=r.choice('ABDFGHIKMNORSUVW');c.alignment=Alignment(horizontal='center',vertical='center');c.border=RA;c.font=Font(name='Calibri',size=14)
        w.row_dimensions[y].height=24
    for a,b in zip(A,W):w[a]=b
    w['J2']='Adresse';w['K2']='Buchstabe'
    for c in(w['J2'],w['K2']):c.font=Font(name='Calibri',bold=True);c.fill=fl('DFE4E8');c.border=RA
    for i,(a,b) in enumerate(zip(A,W)):
        w.cell(3+i,10).value=a;w.cell(3+i,10).border=RA;c=w.cell(3+i,11);c.fill=fl('FFF0A3');c.border=RA;c.alignment=Alignment(horizontal='center')
        if loes:c.value=b
        w.conditional_formatting.add(f'K{3+i}',FormulaRule(formula=[f'K{3+i}="{b}"'],fill=fl('BFE8A8')))
    for x in range(1,9):w.column_dimensions[gl(x)].width=6
    w.column_dimensions['J'].width=12;w.column_dimensions['K'].width=12
shutil.rmtree('/tmp/lx',ignore_errors=True);os.makedirs('/tmp/lx/in')
for n,Bl in DATEI.items():
    Bl.sort(key=lambda d:bool(d.get('zusatz')))
    assert len({d['name'] for d in Bl})==len(Bl),n
    mappe(Bl,False,n).save(f'excel/IT-1-6-{n}.xlsx');mappe(Bl,True).save(f'/tmp/lx/in/{n}.xlsx')
subprocess.run('cd /tmp/lx/in && soffice --headless --convert-to xlsx --outdir ../out *.xlsx',shell=True,capture_output=True,timeout=170)
WERT={n:load_workbook(f'/tmp/lx/out/{n}.xlsx',data_only=True) for n in DATEI}
def kz(c):
    v=WERT[c[1]][c[2]][c[3]].value;assert isinstance(v,(int,float)),(c,v);assert abs(v-round(v,2))<1e-6,(c,v);return ('%g'%round(v,2) if abs(v)<1e5 else str(round(v,2))).replace('.',',')
KZL=[]
for k in K:
    erst=True
    for s in k['schritte']:
        c=s.get('kontrolle',{}).get('code')
        if isinstance(c,tuple) and c[0]=='KZ?':
            v=WERT[c[1]][c[2]][c[3]].value
            if isinstance(v,(int,float)) and abs(v-round(v,2))<1e-9:s['kontrolle']['code']=('KZ',)+c[1:]
            else:del s['kontrolle']
        if s.get('datei'):
            b=s['text'][0].replace('Blatt ','')
            s['text'][0]=(f'Lade die Datei herunter und öffne sie in Excel. Klicke auf „Bearbeitung aktivieren“, falls oben ein gelber Balken erscheint. Öffne dann das Blatt {b}. Kommst du nicht weiter, hilft dir das gelbe Blatt „Hilfe“ ganz rechts.' if erst else f'Wechsle in deiner Excel-Datei zum Blatt {b}.')
            if not erst:s['noch']=True
            erst=False
for k in K:
    for s in k['schritte']:
        c=s.get('kontrolle',{}).get('code')
        if isinstance(c,tuple):s['kontrolle']['code']=kz(c);KZL.append((c[1:],s['kontrolle']['code']))
print(KZL)
json.dump(DIAS,open('/tmp/dias.json','w'))
# Diagrammbilder mit rechenblatt.js zeichnen
open('/tmp/dia.js','w').write(r"""const fs=require('fs'),R=new Function(fs.readFileSync('werkstatt/rechenblatt.js','utf8')+';return RECHENBLATT')(),D=JSON.parse(fs.readFileSync('/tmp/dias.json'));
for(const n in D){const d=D[n];fs.writeFileSync('bilder/informatik/i16-dia-'+n+'.svg',R.diagramm(d.art,d.K,d.V,d.titel,{werte:d.werte}).replace('<svg class="dia"','<svg xmlns="http://www.w3.org/2000/svg"').replace('>','><rect width="520" height="300" fill="#fff"/>'))}""")
subprocess.run(['node','/tmp/dia.js'],check=True)
def schrift(f):
    """nur die benoetigten Buchstaben der Schrift in das Bild einbetten"""
    import base64,io
    from fontTools import subset
    from fontTools.ttLib import TTFont
    s=open(f).read();t=''.join(re.findall(r'>([^<]+)<',s));o=''
    for w,n in((500,'poppins'),(700,'poppins-fett')):
        if w==700 and 'font-weight' not in s:continue
        F=TTFont(f'schriften/{n}.woff');u=subset.Subsetter();u.populate(text=t);u.subset(F);F.flavor='woff';b=io.BytesIO();F.save(b)
        o+=f'@font-face{{font-family:P;font-weight:{w};src:url(data:font/woff;base64,{base64.b64encode(b.getvalue()).decode()})}}'
    s=s.replace('font-family="Poppins,Verdana,sans-serif"','font-family="P,Verdana,sans-serif" font-weight="500"').replace('><rect',f'><style>{o}</style><rect',1);open(f,'w').write(s+'\n')
for n in DIAS:schrift(f'bilder/informatik/i16-dia-{n}.svg')
J=lambda x:json.dumps(x,ensure_ascii=False)
def liste(n,l,e):return f'{e}{n}: [\n'+''.join(f'{e}  {J(x)},\n' for x in l)+f'{e}],\n'
o='i16: {\n  nr: "1.6", titel: "Einführung in die Tabellenkalkulation", bild: "bilder/informatik/i16.svg", info: "Zellen, Formeln, Diagramme", zeichen: "=SUMME(A1:A5)",\n  kapitel: [\n'
for d in K:
    o+='  {\n    '+', '.join(f'{x}: {J(d[x])}' for x in('titel','bild','info'))+',\n    '+(f'arbeitsblatt: {J(d["arbeitsblatt"])}, ' if 'arbeitsblatt' in d else '')+f'material: {J(d["material"])},\n    start: {J(d["start"])},\n    schritte: [\n'
    for s in d['schritte']:
        s={a:b for a,b in s.items() if a!='ab'};kurz={a:b for a,b in s.items() if not isinstance(b,list) or a in('gruppen','kopf')};lang={a:b for a,b in s.items() if a not in kurz}
        o+='      { '+', '.join(f'{a}: {J(b)}' for a,b in kurz.items())+(',\n'+''.join(liste(a,b,'        ') for a,b in lang.items())+'      },\n' if lang else ' },\n')
    o+='    ],\n  },\n'
o+='  ],\n},\n'
s=open('informatik-inhalte.js').read();s,n=re.subn(r'(?ms)^i16: \{\n.*?^\},\n',lambda _:o,s);assert n==1
s=re.sub(r'(?m)^( +Welche Arten von Schritten es gibt, steht oben in stunde\.js\.).*$',r'\1 Die Zeiten (min) ergeben zusammen eine Schulstunde.',s)
open('informatik-inhalte.js','w').write(s)
# QR-Codes
import cv2
for d in K:
    if 'arbeitsblatt' not in d:continue
    u=f'https://michaelberglehner.github.io/Lernwebseite/arbeitsblaetter/{d["arbeitsblatt"]}.pdf'
    m=cv2.QRCodeEncoder.create().encode(u);h,w=m.shape
    # Rand entfernen, dann 3 Module Ruhezone
    ys=[y for y in range(h) if (m[y]==0).any()];xs=[x for x in range(w) if (m[:,x]==0).any()];m=m[ys[0]:ys[-1]+1,xs[0]:xs[-1]+1];n=m.shape[0]
    p=''.join(f'M{x+3} {y+3}h1v1h-1z' for y in range(n) for x in range(n) if m[y,x]==0)
    open(f'arbeitsblaetter/{d["arbeitsblatt"]}.svg','w').write(f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {n+6} {n+6}" shape-rendering="crispEdges"><rect width="100%" height="100%" fill="#fff"/><path d="{p}"/></svg>\n')
# Arbeitsblaetter
CSS='''@font-face{font-family:Pop;src:url(file:///home/claude/lernwebseite/schriften/poppins.woff)}@font-face{font-family:Pop;font-weight:700;src:url(file:///home/claude/lernwebseite/schriften/poppins-fett.woff)}@font-face{font-family:Mono;src:url(file:///home/claude/lernwebseite/schriften/dejavu-mono.woff)}
@page{size:A4;margin:14mm 14mm 16mm}*{box-sizing:border-box}body{margin:0;font:11.5pt/1.45 Pop,sans-serif;color:#111;-webkit-print-color-adjust:exact}
header{border-bottom:1.2mm solid #2c7a16;padding-bottom:3mm;margin-bottom:5mm}header p{margin:0;font-size:10.5pt;color:#2c7a16;font-weight:700}h1{font-size:19pt;line-height:1.2;margin:0 0 3.5mm}.name{display:flex;gap:6mm;color:#111!important;font-weight:400!important}.name span{flex:1;border-bottom:.3mm solid #111}.name span:first-child{flex:2}
section{margin:0 0 6mm;break-inside:avoid}section.lang{break-inside:auto}h2{font-size:13pt;margin:0 0 2mm;display:flex;align-items:center;gap:2.5mm;break-after:avoid}h2 b{display:inline-grid;place-items:center;width:7.5mm;height:7.5mm;border-radius:50%;background:#2c7a16;color:#fff;font-size:11.5pt}h2 i{margin-left:auto;font:400 9.5pt Pop;color:#555}
p{margin:0 0 2mm}table{border-collapse:collapse;width:100%;margin:0 0 3mm;table-layout:fixed}th,td{border:.3mm solid #444;padding:1mm 1.8mm;text-align:left;vertical-align:middle}th{background:#e3f0dc;font-size:10.5pt}
.zl{margin:0 0 3mm}.zl i{display:block;height:8.5mm;border-bottom:.3mm solid #777}.kasten{border:.4mm solid #444;border-radius:3mm;margin:0 0 3mm;display:grid;place-items:center}.mitte{border:.4mm solid #2c7a16;border-radius:99px;padding:2mm 5mm;font-weight:700}
.lt{line-height:2.25;font-size:12pt}.lt u{display:inline-block;border-bottom:.35mm solid #111;height:6mm;text-decoration:none;vertical-align:baseline}
.raster{width:auto;margin-bottom:4mm}.raster td{padding:0;border-color:#666}.raster th{border:0;background:none;font:400 11pt Mono;padding-left:4mm}
.mz{font:12pt/1.7 Mono;overflow-wrap:anywhere;background:#f3f5f6;padding:1.5mm 3mm;border-radius:2mm}.mo{font-family:Mono}.mtab{display:grid;grid-template-columns:repeat(7,1fr);gap:.6mm 3mm;font-size:10.5pt;margin:0 0 3mm;border:.3mm solid #aaa;border-radius:2mm;padding:2mm 3mm}.mtab b{display:inline-block;width:5mm}.mtab em{font:700 12pt/1 Mono;letter-spacing:.3mm}.l{display:inline-block;border-bottom:.35mm solid #111;text-decoration:none;height:5mm;vertical-align:baseline}.zwei{display:flex;gap:10mm}tr,.raster,.mtab,.zwei{break-inside:avoid}.notiz{border:.4mm solid #aaa;border-radius:2mm;overflow:hidden}.notiz svg{margin:0}.raster th{line-height:1}.raster .l{height:3.5mm}.x{}
.drei{display:grid;grid-template-columns:repeat(3,1fr);gap:5mm}.lampe{display:block;width:7mm;height:7mm;border:.4mm solid #111;border-radius:50%;margin:0 auto}
svg{display:block;margin:0 0 2mm}svg text{font:12px Pop}'''
from playwright.sync_api import sync_playwright
logo=re.search(r'<svg[^>]*viewBox[^>]*>.*?</svg>',open('informatik.html').read(),re.S)
seiten={}
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox','--allow-file-access-from-files']);g=b.new_page()
    for i,d in enumerate(K,1):
        if 'arbeitsblatt' not in d:continue
        ab=''.join(f'<section><h2><b>{s["blatt"]}</b> {s["titel"]}<i>Webseite, Schritt {k+1}</i></h2>{s["ab"]}</section>' for k,s in enumerate(d['schritte']) if 'ab' in s)
        ab=re.sub(r'_{4,}',lambda m:f'<u class="l" style="width:{len(m[0])*2.1:.0f}mm"></u>',ab)
        h=f'<!doctype html><html lang="de"><meta charset="utf-8"><title>{d["titel"]}</title><style>{CSS}</style><header><p>Informationstechnologie, Modul 1.6 Tabellenkalkulation, Kapitel {i}</p><h1>{d["titel"]}</h1><p class="name"><span>Name:</span><span>Klasse:</span><span>Datum:</span></p></header>{ab}'
        f=f'arbeitsblaetter/{d["arbeitsblatt"]}.pdf'
        from pypdf import PdfReader
        def druck(mm):
            open('/tmp/ab.html','w').write(h+(f'<section><p><b>Platz für Notizen und Rechnungen</b></p><div class="notiz" style="height:{mm}mm"><svg width="182mm" height="{mm}mm" viewBox="0 0 182 {mm}"><path d="{"".join(f"M{x} 0V{mm}" for x in range(5,182,5))+"".join(f"M0 {y}H182" for y in range(5,mm,5))}" stroke="#b9c9d6" stroke-width=".2"/></svg></div></section>' if mm else ''));g.goto('file:///tmp/ab.html');g.wait_for_timeout(60)
            g.pdf(path=f,prefer_css_page_size=True,print_background=True,display_header_footer=True,header_template='<span></span>',footer_template='<div style="font:8px sans-serif;width:100%;padding:0 14mm;color:#555;display:flex;justify-content:space-between"><span>Lernwebseite von Herrn Berglehner, Georg-Büchner-Realschule München</span><span>Seite <span class="pageNumber"></span> von <span class="totalPages"></span></span></div>')
            return len(PdfReader(f).pages)
        n=druck(0);gut=0
        for mm in range(220,24,-15):
            if druck(mm)==n:gut=mm;break
        if not gut:druck(0)
        seiten[i]=(n,gut)
print(seiten);print(subprocess.run('du -sh arbeitsblaetter',shell=True,capture_output=True,text=True).stdout)
