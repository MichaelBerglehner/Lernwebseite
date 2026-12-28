# Probeprüfung zum Modul 2.8.4: Prüfungsdatei (ZIP), Angabe und Musterlösung (PDF). Thema und Aufgaben sind frei erfunden.
# Aufruf: python3 probepruefung-2-8-4.py   Ergebnis: uebung/probepruefung.zip, uebung/probepruefung-loesung.pdf, arbeitsblaetter/IT-2-8-4-15.pdf
from ort import *;import os,io,re,json,html,zipfile,shutil,sys
from playwright.sync_api import sync_playwright
from PIL import Image
W=SEITE;T='/tmp/w/probe/';ZEIT,PUNKTE=35,40;I,C='index.html','style.css'
ERLAUBT='Erlaubt sind die Vorschläge beim Tippen und der Prüfer. **Nicht erlaubt** sind andere Webseiten, alte Dateien, KI und das Handy.'
S1=['Formular ausfüllen','Einführung besuchen','Mit einem Hund spazieren gehen'];KOPF=['Name','Alter','Mag gern'];Z=[['Bello','3 Jahre','Bälle'],['Luna','7 Jahre','Kuscheln']]
P1='Am 8. Mai darfst du hinter die Kulissen schauen. Um 10 Uhr geht es los, der Eintritt ist frei.';TIPP='Tipp: Zieh feste Schuhe an und bring Wasser mit.'
F=dict(hg='#fff3dc',farbe='#3b2a14',h='#b3480f',box='#d9f0d0',rand='#2f6b1f')
z='\n'.join
START={I:f'''<!DOCTYPE html>
<html lang="de">
<head>
  <meta charset="utf-8">
  <title></title>
</head>
<body>
  <header>
    Ein Tag im Tierheim
  </header>
  <main>
    {P1}

    <img src="hund.svg" alt="Bild">
    Luna wartet auf dich

    <div class="spalten">
      <section>
        So kannst du helfen
{z("        "+x for x in S1)}
      </section>
      <section>
        Unsere Hunde
{z("        "+", ".join(r) for r in Z)}
      </section>
    </div>

    {TIPP}

    <p>Du willst mitmachen? Das Formular findest du <a href="kontakt.html">hier</a>.</p>
  </main>
  <footer>
    <p>Eine Übung zum Modul Webdesign</p>
  </footer>
</body>
</html>
''',C:'''/* Diese zwei Regeln gibt es schon. Du darfst sie ergänzen. */
body {
  font-family: Verdana, sans-serif;
  max-width: 760px;
  margin: 0 auto;
}

th, td {
  text-align: left;
  padding: 6px 16px 6px 0;
}
''','kontakt.html':'''<!DOCTYPE html>
<html lang="de">
<head>
  <meta charset="utf-8">
  <title>Kontakt</title>
</head>
<body>
  <h1>Kontakt</h1>
  <p>Diese Seite ist schon fertig. Hier musst du nichts ändern.</p>
  <form>
    <p><label for="name">Name</label> <input type="text" id="name" name="name" required></p>
    <p><label for="tag">Wann hast du Zeit?</label> <input type="date" id="tag" name="tag"></p>
    <button>Absenden</button>
  </form>
  <p><a href="index.html">Zurück zur Startseite</a></p>
</body>
</html>
''','bilder/hund.svg':'@bilder/web/hund.svg'}
LOESUNG={**START,I:f'''<!DOCTYPE html>
<html lang="de">
<head>
  <meta charset="utf-8">
  <title>Tag im Tierheim</title>
  <link rel="stylesheet" href="style.css">
</head>
<body>
  <header>
    <h1>Ein Tag im Tierheim</h1>
    <nav>
      <ul>
        <li><a href="#helfen">Helfen</a></li>
        <li><a href="kontakt.html">Kontakt</a></li>
      </ul>
    </nav>
  </header>
  <main>
    <p>{P1.replace("10 Uhr","<strong>10 Uhr</strong>")}</p>

    <figure>
      <img src="bilder/hund.svg" alt="Brauner Hund mit rotem Halsband">
      <figcaption>Luna wartet auf dich</figcaption>
    </figure>

    <div class="spalten">
      <section>
        <h2 id="helfen">So kannst du helfen</h2>
        <ol>
{z(f"          <li>{x}</li>" for x in S1)}
        </ol>
      </section>
      <section>
        <h2>Unsere Hunde</h2>
        <table>
          <tr>
{z(f"            <th>{x}</th>" for x in KOPF)}
          </tr>
{z("          <tr>"+chr(10)+z(f"            <td>{x}</td>" for x in r)+chr(10)+"          </tr>" for r in Z)}
        </table>
      </section>
    </div>

    <p class="tipp">{TIPP}</p>

    <!-- Das ist gut für die Barrierefreiheit: Blinde Menschen lassen sich
         oft nur die Links vorlesen. Bei „hier“ weiß man dann nicht,
         wohin der Link führt. -->
    <p>Du willst mitmachen? Öffne <a href="kontakt.html">das Formular zum Mitmachen</a>.</p>
  </main>
  <footer>
    <p>Eine Übung zum Modul Webdesign</p>
  </footer>
</body>
</html>
''',C:f'''/* Diese zwei Regeln gibt es schon. Du darfst sie ergänzen. */
body {{
  font-family: Verdana, sans-serif;
  max-width: 760px;
  margin: 0 auto;
  background-color: {F["hg"]};
  color: {F["farbe"]};
  line-height: 1.6;
}}

th, td {{
  text-align: left;
  padding: 6px 16px 6px 0;
}}

h1, h2 {{
  color: {F["h"]};
}}

.tipp {{
  background-color: {F["box"]};
  padding: 14px;
  border: 2px dashed {F["rand"]};
  border-radius: 8px;
}}

nav ul {{
  display: flex;
  gap: 20px;
  list-style: none;
}}

.spalten {{
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 24px;
}}
'''}
# Aufgaben: Titel, Punkte, Kapitel zum Üben, Text, Bedingungen (siehe web.js)
def w(zahl,text,/,**b):return dict(**b,w=zahl,m=text)
def el(s,/,**r):return dict(el=s,seite=I,**r)
def st(s,eig,/,**r):return dict(stil=s,eig=eig,seite=I,**r)
LI='^('+'|'.join(S1)+')$'
AUFGABEN=[
 ('Überschriften',4,[2],'Im Browser-Tab soll **Tag im Tierheim** stehen. **Ein Tag im Tierheim** wird die Hauptüberschrift. **So kannst du helfen** und **Unsere Hunde** werden Überschriften der zweiten Stufe.',
  [w(1,'Titel im Tab: Tag im Tierheim',**el('title',ist='Tag im Tierheim')),w(1,'`h1`: Ein Tag im Tierheim',**el('h1',ist='Ein Tag im Tierheim')),w(1,'`h2`: So kannst du helfen',**el('h2',ist='So kannst du helfen')),w(1,'`h2`: Unsere Hunde',**el('h2',ist='Unsere Hunde'))]),
 ('Absätze',3,[2,3],'Der Text ab **Am 8. Mai** und der Satz ab **Tipp** werden je ein Absatz. Hebe **10 Uhr** als wichtig hervor.',
  [w(1,'erster Absatz mit `p`',**el('p',text=r'^Am 8\. Mai.*frei\.$')),w(1,'Tipp als Absatz mit `p`',**el('p',text=r'^Tipp:.*mit\.$')),w(1,'10 Uhr mit `strong` hervorgehoben',**el('strong',text='^(um )?10 Uhr$'))]),
 ('Liste',3,[3],'Die drei Schritte unter **So kannst du helfen** haben eine feste Reihenfolge. Mache daraus die passende Liste.',
  [w(1,'nummerierte Liste mit `ol`, weil die Reihenfolge wichtig ist',**el('ol > li',text=LI)),w(1,'mindestens zwei Einträge mit `li`',**el('ol > li, ul > li',text=LI,n=2)),w(1,'alle drei Einträge mit `li`',**el('ol > li, ul > li',text=LI,n=3))]),
 ('Tabelle',5,[7],'Unter **Unsere Hunde** stehen zwei Zeilen mit je drei Angaben. Mache daraus eine Tabelle. In der Kopfzeile stehen **Name**, **Alter** und **Mag gern**.',
  [w(1,'Tabelle mit drei Zeilen (`tr`)',**el('table tr',n=3)),w(1,'drei Kopfzellen mit `th`',**el('tr:first-child > th',n=3)),w(1,'Spalten heißen Name, Alter, Mag gern',und=[el(f'tr > :nth-child({i+1})',ist=x) for i,x in enumerate(KOPF)])]+
  [w(1,f'Zeile für {r[0]} mit drei Zellen',und=[el(f'tr > :nth-child({i+1})',ist=x) for i,x in enumerate(r)]) for r in Z]),
 ('Bild',4,[5,6],'Das Bild ist nicht zu sehen. Repariere den Pfad. Der Alternativtext **Bild** hilft niemandem, schreibe einen besseren. **Luna wartet auf dich** wird die Bildunterschrift.',
  [w(1,'Bild ist zu sehen: `src="bilder/hund.svg"`',**el('img[src="bilder/hund.svg"], img[src="./bilder/hund.svg"]')),w(1,'Alternativtext beschreibt, was man sieht',code=r'<img\b[^>]*\balt\s*=\s*"(?!\s*(bild|foto|hund|luna wartet auf dich)\s*\.?")[^"]{8,}"',seite=I),w(1,'Bildunterschrift mit `figcaption`',**el('figcaption',text=r'^Luna wartet auf dich\.?$')),w(1,'Bild und Unterschrift stehen zusammen in einem `figure`',und=[el('figure img'),el('figure figcaption')])]),
 ('Menü',3,[5],'Baue im Kopfbereich unter der Hauptüberschrift ein Menü als Liste mit zwei Links. **Helfen** springt zur Überschrift **So kannst du helfen**, die dafür die `id` `helfen` bekommt. **Kontakt** führt zu `kontakt.html`.',
  [w(1,'`nav` mit einer Liste aus zwei Links im `header`',**el('header nav ul > li a, header nav ol > li a',n=2)),w(1,'Helfen springt zur Überschrift (`href="#helfen"` und `id="helfen"`)',und=[el('a[href="#helfen"], a[href="index.html#helfen"]',ist='Helfen'),el('#helfen',text='^So kannst du helfen')]),w(1,'Kontakt führt zu `kontakt.html`',**el('a[href="kontakt.html"], a[href="./kontakt.html"]',ist='Kontakt'))]),
 ('Stilvorlage',2,[9],'Die Datei `style.css` gibt es schon. Verbinde `index.html` mit ihr.',
  [w(2,'`link` im `head`, der zu `style.css` führt',**el('link[rel~="stylesheet"][href="style.css"], link[rel~="stylesheet"][href="./style.css"]'))]),
 ('Farben und Zeilen',4,[9,10],f'Ab hier arbeitest du in `style.css`. Ergänze die Regel für `body`: Hintergrund `{F["hg"]}`, Schriftfarbe `{F["farbe"]}`, Zeilenabstand `1.6`. Überschriften der ersten und zweiten Stufe bekommen die Farbe `{F["h"]}`.',
  [w(1,f'Hintergrund `{F["hg"]}`',oder=[st('body','background-color',ist=F['hg']),st('html','background-color',ist=F['hg'])]),w(1,f'Schriftfarbe `{F["farbe"]}`',**st('body','color',ist=F['farbe'])),w(1,'Zeilenabstand `1.6`',**st('body','line-height',min=25.6,max=25.6)),w(1,f'beide Stufen in `{F["h"]}`',und=[st('h1','color',ist=F['h'],eins=True),st('h2','color',ist=F['h'],eins=True)])]),
 ('Kasten',5,[10,11],f'Gib dem Absatz mit dem **Tipp** die Klasse `tipp`. Er bekommt den Hintergrund `{F["box"]}`, `14px` Innenabstand, einen gestrichelten Rahmen (`2px`, `{F["rand"]}`) und `8px` runde Ecken.',
  [w(1,'Absatz hat `class="tipp"`',**el('p.tipp',text='^Tipp')),w(1,f'Hintergrund `{F["box"]}`',**st('.tipp','background-color',eins=True,ist=F['box'])),w(1,'Innenabstand `14px`',und=[st('.tipp','padding-top',eins=True,min=14,max=14),st('.tipp','padding-left',eins=True,min=14,max=14)]),
   w(1,f'Rahmen `2px dashed {F["rand"]}`',und=[st('.tipp','border-top-style',eins=True,ist='dashed'),st('.tipp','border-left-style',eins=True,ist='dashed'),st('.tipp','border-top-width',eins=True,min=2,max=2),st('.tipp','border-top-color',eins=True,ist=F['rand'])]),w(1,'runde Ecken `8px`',**st('.tipp','border-top-left-radius',eins=True,min=8,max=8))]),
 ('Anordnung',4,[12],'Die Menüpunkte stehen nebeneinander, mit `20px` Abstand und ohne Listenpunkte. Die zwei Abschnitte im Element mit der Klasse `spalten` stehen als Raster nebeneinander: zwei gleich breite Spalten, `24px` Abstand.',
  [w(1,'Menüpunkte nebeneinander, zum Beispiel mit `display: flex`',oder=[st('nav ul, nav ol','display',ist='(inline-)?(flex|grid)',eins=True),st('nav li','display',ist='inline(-block|-flex)?',eins=True),st('nav li','float',ist='left',eins=True)]),
   w(1,'`20px` Abstand (`gap`) und keine Listenpunkte (`list-style: none`)',und=[dict(oder=[st('nav ul, nav ol','column-gap',min=20,max=20,eins=True)]+[st('nav li, nav a',x,min=20,max=20,eins=True) for x in ('margin-right','margin-left','padding-right','padding-left')]),dict(oder=[st('nav li','list-style-type',ist='none',eins=True),st('nav li','display',ist='inline(-block|-flex)?|block|flex',eins=True)])]),
   w(1,'zwei gleich breite Spalten (`display: grid` und `grid-template-columns: 1fr 1fr`)',und=[st('.spalten','display',ist='(inline-)?grid'),st('.spalten','grid-template-columns',ist=r'(\S+) \1')]),w(1,'`24px` Abstand mit `gap`',**st('.spalten','column-gap',min=24,max=24))]),
 ('Verbessern und begründen',3,[4,5],'In `index.html` heißt ein Link nur **hier**. Das ist kein guter Linktext. Verbessere den Satz. Erkläre in einem Kommentar darüber, wem ein guter Linktext hilft und warum.',
  [w(1,'Linktext sagt, wohin der Link führt',und=[el('main a[href="kontakt.html"]',text=r'^(?!(klicke?n?|dr[üu]cke?n?|bitte|einfach|hier|link|mehr|infos?|weiter|auf|diesen|[ .!:])+$).{6,}'),el('main a',text='^hier$',genau=0)]),
   w(1,'Kommentar nennt, wem das hilft',code=r'<!--(?:(?!-->)[\s\S])*(barriere|blind|vorles|vorgelesen|screenreader|sehbehind|sehschw|(nicht|schlecht|kaum) (gut )?sehen|sehen k)(?:(?!-->)[\s\S])*-->',seite=I),
   w(1,'**Entscheide selbst:** In meinem Kommentar steht auch der Grund. Zum Beispiel: Viele lassen sich nur die Links vorlesen, und bei „hier“ weiß dann niemand, wohin der Link führt.',selbst=True)])]
assert sum(a[1] for a in AUFGABEN)==PUNKTE and all(sum(b['w'] for b in a[4])==a[1] for a in AUFGABEN),[(a[0],a[1],sum(b['w'] for b in a[4])) for a in AUFGABEN]
JSON=dict(titel='Probeprüfung Webdesign',modul='2.8.4',uebung=True,datei='probepruefung',thema='9-i-i284',loesung='uebung/probepruefung-loesung.pdf',zeit=ZEIT,punkte=PUNKTE,erlaubt=ERLAUBT,ordner='tierheim',probe='<h1>P</h1><h2>P</h2><nav><ul><li><a href="#">P</a></li><li><a href="#">P</a></li></ul></nav><p class="tipp">P</p>',zielbild='zielbild.png',geraet='monitor',
  aufgaben=[dict(titel=t,punkte=p,kapitel=k,text=x,p=b) for t,p,k,x,b in AUFGABEN])
inhalt=lambda t:open(W+t[1:],'rb').read() if t.startswith('@') else t.encode()
def schreibe(ordner,d):
    shutil.rmtree(ordner,ignore_errors=True)
    for n,t in d.items():os.makedirs(os.path.dirname(os.path.join(ordner,n)),exist_ok=True);open(os.path.join(ordner,n),'wb').write(inhalt(t))
def packe(d,bild,**j):
    b=io.BytesIO()
    with zipfile.ZipFile(b,'w',zipfile.ZIP_DEFLATED) as q:
        def rein(n,x):i=zipfile.ZipInfo(n,(2026,1,1,0,0,0));i.compress_type=zipfile.ZIP_DEFLATED;i.external_attr=0o644<<16;q.writestr(i,x)   # festes Datum: gleiche Inhalte ergeben die gleiche Datei
        for n,t in d.items():rein(n,inhalt(t))
        rein('pruefung.json',json.dumps({**JSON,**j},ensure_ascii=False,indent=1));rein('zielbild.png',bild)
    return b.getvalue()
FO=f'file://{W}schriften/'
CSS=f'''@font-face{{font-family:Pop;src:url({FO}poppins.woff)}}@font-face{{font-family:Pop;font-weight:700;src:url({FO}poppins-fett.woff)}}@font-face{{font-family:Mono;src:url({FO}dejavu-mono-normal.woff)}}@font-face{{font-family:Mono;font-weight:700;src:url({FO}dejavu-mono.woff)}}'''+'''
@page{size:A4;margin:14mm 16mm 16mm}*{box-sizing:border-box}body{margin:0;font:11pt/1.42 Pop,sans-serif;color:#111;-webkit-print-color-adjust:exact}
.schule{display:flex;justify-content:space-between;margin:0 0 3mm;font-size:10pt;color:#333}h1{font-size:19pt;line-height:1.2;margin:0}.titel{display:flex;justify-content:space-between;align-items:flex-end;gap:8mm;padding-bottom:3mm;border-bottom:1mm solid #2c7a16}.erg{font-size:11pt;white-space:nowrap;border:.35mm solid #111;border-radius:2mm;padding:1.6mm 3mm}
h2{font-size:12.5pt;margin:5mm 0 2mm;display:flex;justify-content:space-between;break-after:avoid}h2 i{font-style:normal;font-size:11pt}p{margin:0 0 2mm}ol,ul{margin:0 0 2.5mm;padding-left:5.5mm}li{margin-bottom:.8mm}.regeln{border:.35mm solid #111;border-radius:2.5mm;padding:3mm 4mm 2mm;background:#eef6e8;margin-top:4mm}
table.auf{width:100%;border-collapse:collapse}table.auf td{border:.3mm solid #666;padding:1.7mm 2.4mm;vertical-align:top}table.auf td:first-child{width:9mm;text-align:center;font-weight:700}table.auf td:last-child{width:19mm;text-align:right;white-space:nowrap;vertical-align:bottom}tr{break-inside:avoid}
code{font:400 .92em Mono;background:#eef1f3;border-radius:1mm;padding:0 .8mm;white-space:nowrap}.ziel{border:.35mm solid #111;border-radius:2mm;overflow:hidden;break-inside:avoid;width:fit-content;margin:auto}.ziel img{display:block;width:150mm}.neu{break-before:page}
table.t{width:100%;border-collapse:collapse;margin-bottom:3mm;font-size:10pt;line-height:1.36}table.t th,table.t td{border:.3mm solid #777;padding:1.2mm 2mm;text-align:left;vertical-align:top}table.t th{background:#e3f0dc}.r{text-align:right!important;white-space:nowrap}table.t ul{margin:0;list-style:none;padding:0;columns:2;column-gap:5mm}table.t li{margin:0 0 .5mm;padding-left:5mm;position:relative;break-inside:avoid}table.t .lang{column-span:all}table.t code{font-size:.88em;white-space:normal}table.t li::before{content:"";position:absolute;left:0;top:1mm;width:3mm;height:3mm;border:.3mm solid #111;border-radius:.6mm}
pre{margin:0;font:400 8.6pt/1.42 Mono;white-space:pre-wrap;overflow-wrap:anywhere}.zwei{columns:2;column-gap:7mm}h3{margin:0 0 2mm;font:700 11pt Mono}pre .t{color:#0b5aa8}pre .a{color:#8a2c93}pre .w{color:#1f6b0f}pre .k,pre .d{color:#5b6469}pre .k{font-style:italic}'''
md=lambda t:re.sub(r'`(.+?)`',r'<code>\1</code>',re.sub(r'\*\*(.+?)\*\*',r'<b>\1</b>',html.escape(t,quote=False)))
kopf='<p class="schule"><span>Lernwebseite von Herrn Berglehner</span><span>Informationstechnologie, Modul 2.8.4 Webdesign</span></p>'
def angabe():
    q=lambda i:f'<tr><td>{i+1}</td><td><b>{AUFGABEN[i][0]}</b><br>{md(AUFGABEN[i][3])}</td><td>/ {AUFGABEN[i][1]}</td></tr>';p=lambda a,e:sum(x[1] for x in AUFGABEN[a:e]);teil=lambda t,a,e,k='':f'<h2 class="{k}">{t} <i>{p(a,e)} Punkte</i></h2><table class="auf">{"".join(q(i) for i in range(a,e))}</table>'
    return kopf+f'''<div class="titel"><h1>Probeprüfung Webdesign</h1><span class="erg">Punkte: &emsp;&emsp;/ {PUNKTE}</span></div>
<div class="regeln"><p><b>Arbeitszeit: {ZEIT} Minuten.</b> Du baust die Seite, die du am Ende der Angabe siehst. Der Text ist schon da.</p>
<ol><li>Lade die Datei <code>probepruefung.zip</code> herunter. Du findest sie in der Kachel <b>Probeprüfung</b>.</li><li>Öffne die Webwerkstatt: <b>michaelberglehner.github.io/Lernwebseite/werkstatt.html</b>. Wähle dort <b>Datei</b>, <b>Öffnen</b> und nimm die ZIP-Datei.</li><li>Speichere alle 10 Minuten mit <b>Strg + S</b>.</li><li>Klicke am Ende bei der letzten Aufgabe auf <b>Auswerten</b>.</li></ol>
<p>{md(ERLAUBT)} Die Aufgaben stehen auch unten in der Webwerkstatt. Kommst du bei einer nicht weiter, nimm die nächste.</p></div>
{teil("Teil 1: HTML",0,6)}{teil("Teil 2: CSS",6,10,"neu")}{teil("Teil 3: Verbessern",10,11)}
<h2>So soll die Seite am Ende aussehen</h2><div class="ziel"><img src="file://{T}zielbild.png"></div>'''
def loesung():
    zeile=lambda i,a:f'<tr><td><b>{i+1}. {a[0]}</b></td><td><ul>{"".join(f"<li{' class=lang' if b.get('selbst') else ''}>{md(b['m'])}"+(" (2 Punkte)" if b["w"]==2 else "")+"</li>" for b in a[4])}</ul></td><td class="r">{a[1]}</td></tr>'
    e=lambda t:html.escape(t,quote=False)
    FEHLER=['Ein End-Tag fehlt oder hat keinen Schrägstrich: `<h2>Unsere Hunde<h2>`','In CSS fehlt am Ende der Zeile das Semikolon oder am Ende der Regel die Klammer.','In HTML steht die Klasse ohne Punkt (`class="tipp"`), in CSS mit Punkt (`.tipp`).','Beim Rahmen fehlt eine der drei Angaben: Dicke, Art, Farbe.','Der Alternativtext ist nur „Bild“ oder der Dateiname. Er soll beschreiben, was man sieht.','Die Seite ist fertig, aber nicht gespeichert.']
    return kopf+f'''<div class="titel"><h1>Probeprüfung: Lösung und Punkte</h1></div><p style="margin-top:4mm">Jedes Kästchen zählt einen Punkt, wenn nichts anderes dabeisteht.</p>
<table class="t"><colgroup><col style="width:35mm"><col><col style="width:16mm"></colgroup><tr><th>Aufgabe</th><th>Richtig ist</th><th class="r">Punkte</th></tr>{"".join(zeile(i,a) for i,a in enumerate(AUFGABEN))}<tr><td><b>Summe</b></td><td></td><td class="r"><b>{PUNKTE}</b></td></tr></table>
<h2 class="neu">So kann der Code aussehen</h2><h3>index.html</h3><div class="zwei"><pre class="code">{e(LOESUNG[I])}</pre></div>
<div class="neu"><h3>style.css</h3><div class="zwei"><pre class="code">{e(LOESUNG[C])}</pre></div></div><p style="margin-top:4mm">Andere Wege sind genauso richtig, zum Beispiel <code>background</code> statt <code>background-color</code> oder <code>inline-block</code> statt <code>flex</code> beim Menü.</p>
<h2>Fehler, die oft Punkte kosten</h2><ul>{"".join(f"<li>{md(x)}</li>" for x in FEHLER)}</ul>'''
def main():
    from pypdf import PdfReader
    os.makedirs(W+'uebung',exist_ok=True);schreibe(T+'loesung',{**LOESUNG,C:LOESUNG[C].replace('Verdana,','DejaVu Sans, Verdana,')});schreibe(T+'start',START)   # Verdana gibt es hier nicht, DejaVu Sans sieht fast gleich aus
    with sync_playwright() as p:
        b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox','--allow-file-access-from-files']);s=b.new_page(viewport={'width':1280,'height':800})
        s.goto(f'file://{T}loesung/{I}');s.wait_for_timeout(250);s.screenshot(path=T+'z.png',full_page=True);m=Image.open(T+'z.png').convert('RGB');q=m.quantize(128,method=Image.Quantize.MEDIANCUT,dither=Image.Dither.NONE);o=io.BytesIO();q.save(o,'PNG');bild=o.getvalue();open(T+'zielbild.png','wb').write(bild);print('Zielbild',m.size,len(bild)//1000,'kB')
        d=packe(START,bild);open(W+'uebung/probepruefung.zip','wb').write(d);open(T+'musterloesung.zip','wb').write(packe(LOESUNG,bild,name='Musterlösung',nr=1));print('ZIP',len(d)//1000,'kB')
        g=b.new_page()
        for f,h,t in((W+'arbeitsblaetter/IT-2-8-4-15.pdf',angabe(),'Probeprüfung Webdesign, Angabe'),(W+'uebung/probepruefung-loesung.pdf',loesung(),'Probeprüfung Webdesign, Lösung und Punkte')):
            open('/tmp/w/pp.html','w').write(f'<!doctype html><html lang="de"><meta charset="utf-8"><title>{t}</title><style>{CSS}</style><script src="file://{W}codefarben.js"></script>{h}<script>CODEFARBEN(document)</script>');g.goto('file:///tmp/w/pp.html');g.wait_for_timeout(200)
            g.pdf(path=f,prefer_css_page_size=True,print_background=True,display_header_footer=True,header_template='<span></span>',footer_template=f'<div style="font:8px sans-serif;width:100%;padding:0 16mm;color:#444;display:flex;justify-content:space-between"><span>{t}</span><span>Seite <span class="pageNumber"></span> von <span class="totalPages"></span></span></div>');print(f.split('/')[-1],len(PdfReader(f).pages),'Seiten',os.path.getsize(f)//1000,'kB')
        b.close()
if __name__=='__main__':main()
