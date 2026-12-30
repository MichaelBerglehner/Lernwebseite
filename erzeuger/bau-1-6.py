# Baut Modul 1.6 (Die Bienen-AG): Excel-Dateien, Diagrammbilder, Inhalte, QR-Codes und Arbeitsblaetter.
# Die Texte stehen in modul-1-6-teil-1.py und modul-1-6-teil-2.py, die Spiele in modul-1-6-spiele.py.
from ort import *;import os,re,json,subprocess,sys,datetime,shutil,math
exec(open(HIER+'modul-1-6-teil-2.py').read().replace("if __name__=='__main__'","if 0"))
os.chdir(SEITE);os.makedirs('arbeitsblaetter',exist_ok=True);os.makedirs('excel',exist_ok=True)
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
    for d in B if nummer else ():tierbild(wb[d['name']],TIER.get((nummer,d['name']),K[int(nummer)-1]['tier']))
    if nummer:hilfeblatt(wb,nummer)
    return wb
# Auf jedem Blatt steht unter den Aufgaben das Tier, das auch auf der Webseite neben der Aufgabe steht
import PIL.Image
from io import BytesIO
from openpyxl.drawing.image import Image as Bild
TIER={('08','Taschengeld'):'dirk',('08','Garten'):'helga',('10','Handykosten'):'dirk',('12','Dirks Tag'):'dirk-schlaeft',('14','Flugbuch'):'emsi',('16','Ferienjob'):'emsi',('16','Anteile'):'honigunde'}
for n,k in enumerate(K,1):
    for s in k['schritte']:
        m=re.match(r'Blatt <b>(.*?)</b>',s['text'][0]) if s.get('datei') and s.get('text') else None
        if m and s.get('figur'):TIER[s['datei'][-2:],m[1]]=s['figur'].split('/')[-1][:-4]
PNG={}
def tierbild(w,name):
    """Zeichnet das Tier einmal mit dem Browser und legt es unter den Kasten mit den Aufgaben"""
    b=BytesIO(PNG[name]);im=Bild(b);im.width,im.height=133,119
    z,x=next((m.max_row,m.min_col) for m in w.merged_cells.ranges if m.min_col==max(q.min_col for q in w.merged_cells.ranges))
    if w.title=='Geheimwort':z,x=11,10  # hier liegt unter dem Kasten das Buchstabenfeld
    w.add_image(im,f'{gl(x)}{z+2}')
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
'einheit':("Eine Einheit anhängen","Zellen markieren, Rechtsklick, „Zellen formatieren“, „Benutzerdefiniert“.\nBei „Typ“ den Code eintippen.\n0 ohne Komma, 0,0 eine Stelle, 0,00 zwei Stellen.",'0 "Gläser"\n0,0 "kg"'),
'rauten':("##### in der Zelle","Die Spalte ist zu schmal. Mach sie breiter.",""),
'formel':("Eine Formel schreiben","1. Gelbe Zelle anklicken.\n2. = tippen.\n3. Erste Zelle anklicken.\n4. Rechenzeichen tippen.\n5. Nächste Zelle anklicken.\n6. Enter drücken.","'=B2*C2"),
'zeichen':("Rechenzeichen","plus +   minus -   mal *   geteilt /\nPunkt vor Strich gilt. Klammern helfen.","'=(B2+B3)/2"),
'ziehen':("Formel für viele Zeilen","Formel nur einmal schreiben.\nZelle anklicken, unten rechts am kleinen Quadrat nach unten ziehen.","'=B2*C2 wird zu =B3*C3"),
'summe':("Viele Zahlen addieren","=SUMME( tippen, mit der Maus über die Zahlen ziehen, ) tippen, Enter.\nDer Doppelpunkt heißt „bis“.","'=SUMME(B2:B7)"),
'bereich':("Doppelpunkt und Semikolon","Doppelpunkt: alle Zellen von … bis.\nSemikolon: nur diese Zellen.","'=SUMME(B2:B7)\n=SUMME(B2;B7)"),
'funktionen':("Funktionen","SUMME: alles zusammen\nMITTELWERT: Durchschnitt\nANZAHL: Wie viele Zahlen?\nMIN: kleinster Wert\nMAX: größter Wert","'=MITTELWERT(B4:B9)"),
'prozent':("Anteil in Prozent","Teil geteilt durch das Ganze.\nDanach den Datentyp „Prozent“ wählen.","'=B4/B9"),
'prozentwert':("Mit Prozent rechnen","Grundwert mal Prozentsatz.\nIn der Zelle muss das Zeichen % stehen, sonst wird das Ergebnis hundertmal zu groß.","7 % von 6 € → =B2*B3"),
'steuer':("Netto und brutto","Netto ist ohne Steuer, brutto mit Steuer.\nSteuer: netto mal Steuersatz.\nBrutto: netto plus Steuer.","6,00 € + 0,42 € = 6,42 €"),
'plan':("Erst den Plan zeichnen","Rechteck: ein Wert. Oval: ein Rechenschritt. Pfeil: Hier geht es weiter.\nLies den Plan von oben nach unten, dann hast du die Formel.",""),
'fehler':("Fehlermeldungen","#DIV/0!  durch 0 oder eine leere Zelle geteilt\n#NAME?  Funktion falsch geschrieben\n#WERT!  mit Text gerechnet",""),
'absolut':("Eine Adresse festkleben","Steht ein Wert nur einmal da und gilt für alle Zeilen, braucht seine Adresse Dollarzeichen.\nIn der Formel auf die Adresse klicken und F4 drücken.","'=B4*$B$1"),
'diagramm':("Diagramm einfügen","Beschriftungen und Zahlen markieren.\n„Einfügen“, Diagrammart auswählen.\nZwei getrennte Spalten: Strg gedrückt halten.","Vergleich: Säulen\nZeit: Linie\nAnteile: Kreis"),
'teile':("Diagramm verbessern","Diagramm anklicken. Rechts erscheint ein Plus.\nDort schaltest du Titel, Beschriftungen und Legende ein oder aus.",""),
}
THEMA={'01':'adresse eingeben rueck','02':'markieren format verbinden rahmen breite rueck','03':'markieren format verbinden rahmen breite','04':'ausfuellen markieren format rueck','06':'datentyp datum rauten','07':'datentyp einheit rauten rueck','08':'formel zeichen ziehen rueck','09':'plan formel zeichen ziehen','10':'summe bereich ziehen','11':'funktionen bereich ziehen','12':'diagramm teile markieren','13':'formel funktionen prozent einheit fehler','14':'formel summe ziehen','15':'prozentwert steuer prozent formel ziehen funktionen','16':'absolut formel ziehen prozent','17':'formel funktionen absolut einheit diagramm teile','18':'diagramm teile absolut prozent','19':'formel funktionen absolut einheit diagramm','20':'formel funktionen absolut prozent diagramm'}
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
    import random;r=random.Random(5);A=['C12','F9','B15','H11','D14','A10','G13','E8','C15'];W='HONIGTOPF'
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
from playwright.sync_api import sync_playwright
with sync_playwright() as p_:
    b_=p_.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox','--allow-file-access-from-files']);g_=b_.new_page(viewport={'width':190,'height':170},device_scale_factor=1.4)
    for name in {k['tier'] for k in K}|set(TIER.values()):
        g_.goto('about:blank');g_.set_content('<body style="margin:0">'+open(f'bilder/bienen/{name}.svg').read());o_=BytesIO();PIL.Image.open(BytesIO(g_.screenshot(omit_background=True))).quantize(96,method=2,dither=0).save(o_,'PNG',optimize=True);PNG[name]=o_.getvalue()
    b_.close()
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
open('/tmp/dia.js','w').write(r"""const fs=require('fs'),R=new Function(fs.readFileSync('erzeuger/rechenblatt.js','utf8')+';return RECHENBLATT')(),D=JSON.parse(fs.readFileSync('/tmp/dias.json'));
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
from bauen import baue
baue('1.6','Tabellenkalkulation',K,'bienen','Platz für Notizen und Rechnungen')
