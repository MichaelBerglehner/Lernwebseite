# Spielt alle Auftraege von Modul 2.8.1 mit Maus und Tastatur durch
import sys,math
from playwright.sync_api import sync_playwright
U='file:///home/claude/lernwebseite/informatik.html'
nur=[int(x) for x in sys.argv[1:]] or list(range(1,15))
bad=[];gut=0
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox','--allow-file-access-from-files']);s=b.new_page(viewport={'width':1366,'height':650},accept_downloads=True)
    s.set_default_timeout(6000);s.route('https://**',lambda r:r.abort());s.on('pageerror',lambda e:(bad.append('JS '+str(e)),print('JS',e)));s.on('dialog',lambda d:d.accept());art=['']
    P=lambda:'PIXEL' if art[0]=='pixel' else 'VEKTOR'
    I=lambda js:s.evaluate('()=>{const i=%s.innen(),{S}=i,D=i.D,O=D?D.ebenen.filter(e=>!e.vor).flatMap(e=>e.o):0,A=i.A,PP=i.P;return %s}'%(P(),js))
    def pt(x,y):
        S=I('S');r=s.locator('.ws-buehne').bounding_box();return (r['x']+S['x']+x*S['z'],r['y']+S['y']+y*S['z'])
    def zieh(*Q,mod=None,n=5):
        Q=[pt(*q) for q in Q]
        if mod:s.keyboard.down(mod)
        s.mouse.move(*Q[0]);s.mouse.down()
        for q in Q[1:]:s.mouse.move(*q,steps=n)
        s.mouse.up()
        if mod:s.keyboard.up(mod)
        s.wait_for_timeout(15)
    def klick(x,y,mod=None,dop=False):
        q=pt(x,y)
        if mod:s.keyboard.down(mod)
        (s.mouse.dblclick if dop else s.mouse.click)(*q)
        if mod:s.keyboard.up(mod)
        s.wait_for_timeout(15)
    T=lambda *k:[s.keyboard.press(x) for x in k]
    def feld(k,v,wo='.ws-optionen'):f=s.locator(f'{wo} [data-k="{k}"] input').first;f.fill(str(v));f.press('Enter')
    def kn(k):s.locator(f'.ws [data-k="{k}"]:visible').first.click()
    def farbe(c,ziel=None):
        if s.locator('[data-k=r-farbe]').count():s.click('.ws [data-k=r-farbe]')
        if ziel:kn(ziel)
        s.locator(f'.ws .palette:visible [data-c="{c}"]').click()
    def reg(k,v):s.evaluate('([k,v])=>{const f=[...document.querySelectorAll(`.ws [data-k="${k}"] input`)].at(-1);f.value=v;f.dispatchEvent(new Event("input"));f.dispatchEvent(new Event("change"))}',[k,v])
    def menue(m,k):s.click(f'.ws [data-k="m-{m}"]');s.click(f'.ws [data-k="{k}"]')
    def dlg(t=None):s.locator('.ws-dialog .haupt').click();s.wait_for_timeout(120)
    def lade():
        with s.expect_download() as d:dlg()
        return d.value.suggested_filename
    schr=[0,0,0]
    def auf(k,titel):
        nr=s.evaluate('([k,t])=>THEMEN.i281.kapitel[k-1].schritte.findIndex(s=>s.titel==t)+1',[k,titel]);schr[:]=[k,nr,0]
        s.goto(U+f'#10-iiib-i281-{k}/{nr}');s.reload();s.wait_for_timeout(150);art[0]=s.evaluate('([k,n])=>THEMEN.i281.kapitel[k-1].schritte[n-1].art',[k,nr])
        s.click('.folie:not([hidden]) .auf');s.wait_for_selector('.ws-auftrag');s.wait_for_timeout(250)
        z=s.evaluate('([k,n])=>THEMEN.i281.kapitel[k-1].schritte[n-1].auftraege.flatMap(a=>a.zeig||[])',[k,nr]);schr.append(None);print(f'-- {k}/{nr} {titel} ({art[0]})',flush=True)
    def weiter(frei=False):
        global gut
        schr[2]+=1;s.wait_for_timeout(120);t=s.inner_text('.ws-auftrag .at')[:60]
        ok=s.locator('.ws-auftrag.geloest').count()==1
        if not ok and not frei:
            bad.append((tuple(schr[:3]),t));print('   NICHT GELOEST',schr[:3],t);s.screenshot(path=f'/tmp/w/x_{schr[0]}_{schr[1]}_{schr[2]}.png')
        else:gut+=1
        s.click('.ws-auftrag .we');s.wait_for_timeout(60)
    def ende():
        if s.locator('.ws').count():bad.append((tuple(schr[:2]),'Fenster noch offen'));s.evaluate('WERKSTATT.schliesse()')
        s.wait_for_timeout(80);n=s.evaluate('[...document.querySelectorAll(".folie:not([hidden]) .auftraege li")].map(l=>l.classList.contains("ok"))');v=s.evaluate('document.querySelector(".vor").classList.contains("bereit")')
        if not all(n):bad.append((tuple(schr[:2]),'Haken fehlen',n))
        if not v:bad.append((tuple(schr[:2]),'Pfeil nicht bereit'))
    Vek=lambda k:s.evaluate('k=>VEKTOR.waehle(k)',k)
    s.goto(U+'#10-iiib-i281');s.wait_for_timeout(200)
    try:
      if 1 in nur:
        auf(1,'Ein Herz aus Pixeln');H=s.evaluate('VORLAGEN.herzRand.ebenen[0].pixel');
        for y,z in enumerate(H):
            for x,c in enumerate(z):
                if c=='r':klick(x+.5,y+1.5)
        weiter();kn('fuellen');klick(7.5,7.5);weiter();T('1');weiter();ende()
        auf(1,'Dasselbe Herz aus Formen');T('r');zieh((100,100),(220,220),mod='Control');feld('b',160);feld('h',160);weiter();feld('w',45);weiter()
        T('e');zieh((20,20),(140,140),mod='Control');feld('b',160);feld('h',160);weiter();T('Control+d');zieh((60,60),(300,60));weiter()
        o=I('O.map(o=>[o.id,o.x,o.y])');q=o[0]
        for i,dx in((1,-56),(2,56)):
            Vek([I(f'O[{i}].id')]);f=I(f'[O[{i}].x,O[{i}].y]');zieh(tuple(f),(q[1]+dx,q[2]-56))
        weiter();T('Control+a');kn('r-code');weiter();ende()
        auf(1,'Dein eigenes Pixelbild');klick(5,5);weiter(1);weiter(1);menue('datei','d-export');lade();weiter();ende()
      if 3 in nur:
        auf(3,'Lerne die Pixelwerkstatt kennen');menue('farben','fi-farbton');reg('f-f',150);kn('ok');weiter();T('Control+z');weiter()
        for k in('relief','bleistift'):menue('filter','fi-'+k);kn('ok');s.wait_for_timeout(60)
        T('Control+z','Control+z');weiter();kn('ellipse');zieh((170,10),(410,240));menue('filter','fi-verpixeln');kn('ok');weiter()
        T('Escape');kn('eneu');kn('pinsel');zieh((250,60),(270,30),(240,10));weiter();kn('r-ebenen');reg('e-deck',50);weiter();s.click('.ws .ebene:first-child .wk');s.wait_for_timeout(50);s.click('.ws .ebene:first-child .wk');weiter();ende()
      if 4 in nur:
        auf(4,'Rette das Foto');zieh((130,5),(445,285));T('Enter');weiter();menue('farben','fi-tonwerte');reg('f-w',150);reg('f-m',120);s.wait_for_timeout(80);kn('ok');weiter();menue('farben','fi-waerme');reg('f-t',35);kn('ok');weiter();menue('filter','fi-scharf');kn('ok');weiter()
        menue('datei','d-export');s.wait_for_timeout(150);s.click('.ws-dialog .wahl2 button:nth-child(2)');s.wait_for_timeout(200);print('   ',lade());s.screenshot(path='/tmp/w/y4a.png');weiter();ende()
        auf(4,'Farbe nur in den Augen');kn('edoppelt');weiter();menue('farben','fi-sw');weiter();kn('maskeNeu');weiter();kn('pinsel');kn('r-farbe');kn('schwarz')
        for cx,cy,rx,ry in((171,116,24,20),(319,137,14,18)):
            zieh(*[(cx+rx*f*math.cos(a/3),cy+ry*f*math.sin(a/3)) for f in(.3,.9) for a in range(0,20)],n=2)
        s.screenshot(path='/tmp/w/y4b.png');weiter();kn('weiss');zieh((171,160),(200,165));weiter(1);ende()
        auf(4,'Gestalte ein Filmplakat');kn('zuschneiden');s.select_option('.ws [data-k=format] select','9:16');kn('schneide');weiter();menue('farben','fi-waerme');reg('f-t',40);kn('ok');weiter();kn('text');klick(100,60);s.keyboard.type('Start!');T('Enter');weiter();menue('datei','d-export');lade();s.screenshot(path='/tmp/w/y4c.png');weiter();ende()
      if 5 in nur:
        auf(5,'Der Aufkleber muss weg');kn('quelle');klick(516,215);weiter()
        for y in(268,283,298,313,330):zieh((508,y),(584,y),n=4)
        s.screenshot(path='/tmp/w/y5a.png');weiter();weiter(1);T('Control+z','Control+z','Control+y','Control+y');weiter();ende()
        auf(5,'Ein Weltall in der Tasse');s.click('.ws .ebene:first-child .wk');weiter();kn('ellipse');zieh((203,96),(369,193));weiter();menue('auswahl','a-weich');feld('weich',4,'.ws-dialog');dlg();weiter();s.click('.ws .ebene:first-child .wk');s.click('.ws .ebene:first-child .name');kn('maskeNeu');weiter();s.screenshot(path='/tmp/w/y5b.png');weiter(1);s.select_option('.ws [data-k=e-modus] select','screen');weiter();ende()
        auf(5,'Raketenstart aus der Tasse');kn('lasso');zieh((290,110),(312,110),(316,385),(284,385),(288,112),n=6);weiter();kn('maskeNeu');weiter();kn('form');zieh((301,250),(290,140));weiter();s.click('.ws .ebene:first-child [data-k=maske]');kn('pinsel');zieh((285,200),(305,280));weiter(1);s.click('.ws .ebene:first-child .daum');menue('farben','fi-waerme');reg('f-t',40);kn('ok');s.screenshot(path='/tmp/w/y5c.png');weiter();ende()
      if 6 in nur:
        auf(6,'Deine ersten Formen');kn('ellipse');zieh((200,100),(350,250),mod='Control');feld('b',200);feld('h',200);weiter()
        for k,v in(('r',255),('g',184),('b',28)):
            f=s.locator(f'.ws .rgb [data-k={k}]');f.fill(str(v));f.press('Enter')
        weiter();farbe('#000000','kontur');feld('dicke',10,'.ws-seite');weiter();feld('x',50);feld('y',50);weiter();kn('rechteck');zieh((300,150),(420,270),mod='Control');feld('b',200);feld('h',200);farbe('#1a6fb8','fuellung');kn('kontur');kn('keine');weiter()
        kn('stern');feld('ecken',6);zieh((480,30),(560,110));weiter();klick(100,150);zieh((100,150),(180,180));kn('r-anordnen');kn('oben');weiter();T('Control+a','Control+g');weiter();ende()
        auf(6,'Baue eine Ampel');kn('rechteck');zieh((90,30),(250,400));feld('b',180);feld('h',420);feld('rundung',40);farbe('#4d4d4d','fuellung');weiter();kn('ellipse');zieh((150,80),(240,170),mod='Control');feld('b',110);feld('h',110);farbe('#c8102e');weiter()
        T('Control+d');farbe('#ffb81c');m=I('[O[1].x,O[1].y]');zieh(tuple(m),(m[0],m[1]+90));T('Control+d');farbe('#4caf50');zieh((m[0],m[1]+90),(m[0]+13,m[1]+230));weiter()
        Vek(I('O.map(o=>o.id)'));kn('r-anordnen');kn('mitteh');weiter();Vek(I('O.slice(1).map(o=>o.id)'));kn('verteilv');weiter()
        # Kreise passend zum Ziel setzen, dann gruppieren und am Blatt ausrichten
        for i,y in((1,65),(2,195),(3,325)):Vek([I(f'O[{i}].id')]);feld('y',y)
        Vek([I('O[0].id')]);feld('y',40);Vek(I('O.map(o=>o.id)'));T('Control+g');kn('mitteh');kn('mittev');weiter();ende()
        auf(6,'Flaggen bauen');farbe('#ffffff','fuellung');kn('rechteck');zieh((10,10),(100,100));feld('b',300);feld('h',200);feld('x',0);feld('y',0);kn('ellipse');zieh((100,50),(180,130),mod='Control');feld('b',120);feld('h',120);farbe('#c8102e');kn('r-anordnen');kn('mitteh');kn('mittev');weiter()
        T('Control+a','Delete');farbe('#ffffff','fuellung');kn('rechteck');zieh((10,10),(100,60));feld('b',300);feld('h',100);feld('x',0);feld('y',0);T('Control+d');farbe('#c8102e');feld('y',100);farbe('#123a7a');T('Control+z') if False else None
        Vek([I('O[1].id')]);farbe('#c8102e');Vek([]);farbe('#123a7a');kn('kurve');klick(0,0);klick(150,100);klick(0,200);klick(0,0);s.screenshot(path='/tmp/w/y6c.png');weiter();T('Control+s');lade();weiter();ende()
      if 7 in nur:
        auf(7,'Eine Blüte bauen');kn('ellipse');zieh((100,100),(180,280));feld('b',80);feld('h',180);weiter();feld('x',210);feld('y',70);weiter();kn('r-anordnen');kn('kranz');feld('anzahl',8,'.ws-dialog');s.select_option('.ws-dialog select','blatt');dlg();weiter();Vek([]);farbe('#ffb81c','fuellung');kn('ellipse');zieh((400,400),(480,480),mod='Control');feld('b',100);feld('h',100);feld('x',200);feld('y',200);weiter();s.screenshot(path='/tmp/w/y7a.png');weiter(1);ende()
        auf(7,'Eine Fliese');kn('rechteck');zieh((10,10),(300,300));feld('b',400);feld('h',400);feld('x',0);feld('y',0);weiter();kn('ellipse');zieh((60,60),(300,300),mod='Control');feld('b',280);feld('h',280);farbe('#ffe14d');feld('anfang',0);feld('ende',90);weiter();feld('x',0);feld('y',0);weiter()
        T('Control+d','h');zieh((330-280+20,60),(330,60));z=I('[A,O.map(o=>[o.art,o.x,o.y,o.von,o.bis,o.w,o.sp])]');feld('x',260);feld('y',0);ids=I('O.slice(1).map(o=>o.id)');Vek(ids);T('Control+d','v');feld('y',260);weiter();Vek([]);farbe('#8ed6f8');kn('ellipse');zieh((150,150),(250,250),mod='Control');feld('b',120);feld('h',120);feld('x',140);feld('y',140);s.screenshot(path='/tmp/w/y7b.png');weiter();ende()
        auf(7,'Aus Fliesen wird ein Boden');T('Control+a','Control+g');weiter()
        for i in range(3):T('Control+d');zieh((100+200*i,160),(303+200*i,163))
        weiter();T('Control+a');T('Control+d');zieh((100,160),(103,358));T('Control+a','Control+d');zieh((100,160),(97,562));s.screenshot(path='/tmp/w/y7c.png');weiter();ende()
        auf(7,'Dein Tassendekor')
        kn('ellipse');zieh((50,50),(100,100));kn('ellipse');zieh((60,60),(90,90));T('Control+a','Control+g');weiter()
        for i in(1,2):T('Control+d');zieh((75+200*(i-1),75),(75+200*i,75))
        T('Control+a');kn('r-anordnen');kn('verteilh');weiter();weiter(1);T('Control+s');lade();weiter();ende()
      if 8 in nur:
        auf(8,'Kurven formen')
        for i,(ende_,ziele) in enumerate((((60,210),((60,40),(360,40))),((440,210),((440,20),(740,400))),((250,440),((480,260),(320,260))))):
            klick(*{0:(210,187),1:(590,187),2:(400,417)}[i]);klick(*ende_)
            for j,z in enumerate(ziele):
                a=I(f'O[{i}].T[0].k[{j}].{"ea"[j]}');klick(*(ende_ if j==0 else I(f'[O[{i}].T[0].k[1].x,O[{i}].T[0].k[1].y]')));zieh(tuple(a),z)
            if i==2:s.screenshot(path='/tmp/w/y8a.png')
            weiter()
            if i<2:klick(20,480)
        ende()
        auf(8,'Vom Kreis zum Tropfen');kn('ellipse');zieh((100,220),(300,420),mod='Control');feld('b',220);feld('h',220);feld('x',90);feld('y',210);weiter();kn('r-pfad');kn('inpfad');kn('knoten');weiter();klick(200,210);zieh((200,210),(203,60),mod='Control');weiter();kn('k-ecke')
        for g,z in(('a',(175,170)),('e',(225,170))):
            q=I(f'O[0].T[0].k.find(k=>k.y<100).{g}');zieh(tuple(q),z)
        s.screenshot(path='/tmp/w/y8b.png');k=I('O[0].T[0].k.map(k=>[k.x,k.y,k.a,k.e])');print('   ',k)
        for g in('a','e'):
            q=I(f'O[0].T[0].k.find(k=>k.y<100).{g}');zieh(tuple(q),(175 if q[0]<200 else 225,170))
        # seitliche Griffe nach oben verlaengern
        for x in(90,310):
            klick(x,320);n=I(f'O[0].T[0].k.find(k=>Math.abs(k.x-{x})<3)');g='e' if n['e'][1]<320 else 'a';
            zieh(tuple(n[g]),(x,235))
        s.screenshot(path='/tmp/w/y8b.png');print('    Deckung',s.evaluate('VEKTOR.deckung("tropfen")'));weiter();ende()
        auf(8,'Vom Kreis zum Herz');kn('ellipse');zieh((100,100),(400,400),mod='Control');feld('b',340);feld('h',340);feld('x',80);feld('y',90);kn('r-pfad');kn('inpfad');weiter();kn('knoten');klick(250,90);zieh((250,90),(250,160),mod='Control');kn('k-ecke')
        for z in((210,70),(290,70)):
            q=I('O[0].T[0].k.find(k=>Math.abs(k.y-160)<4&&Math.abs(k.x-250)<4)');g='a' if abs(q['a'][0]-z[0])<abs(q['e'][0]-z[0]) else 'e';zieh(tuple(q[g]),z)
        weiter();klick(250,430);kn('k-ecke')
        for z in((200,350),(300,350)):
            q=I('O[0].T[0].k.find(k=>Math.abs(k.y-430)<4&&Math.abs(k.x-250)<4)');g='a' if abs(q['a'][0]-z[0])<abs(q['e'][0]-z[0]) else 'e';zieh(tuple(q[g]),z)
        weiter()
        klick(80,260);klick(420,260,mod='Shift');zieh((420,260),(420,190),mod='Control')
        for x in(80,420):
            for y in(80,290):
                klick(x,190);q=I(f'O[0].T[0].k.find(k=>Math.abs(k.x-{x})<4)');g='a' if (q['a'][1]<190)==(y<190) else 'e';zieh(tuple(q[g]),(x,y))
        s.screenshot(path='/tmp/w/y8c.png');print('    Deckung',s.evaluate('VEKTOR.deckung("herzPfad")'));weiter();ende()
        auf(8,'Ein Blatt mit zwei Knoten');kn('kurve');klick(70,430);klick(430,70);klick(70,430);kn('knoten');zieh((250,250),(166,166));zieh((250,250),(336,331));print('    Deckung',s.evaluate('VEKTOR.deckung("blatt")'));s.screenshot(path='/tmp/w/y8d.png');weiter();kn('kurve');klick(70,430);zieh((360,140),(400,100));T('Enter');weiter();Vek(I('O.map(o=>o.id)'));T('Control+g');T('Control+d','Control+d');weiter();ende()
      if 9 in nur:
        auf(9,'Mond, Wolke und Halbkreis');kn('ellipse');zieh((50,100),(250,300),mod='Control');kn('ellipse');zieh((120,70),(290,240),mod='Control');zieh((20,20),(330,340));kn('r-pfad');kn('minus');weiter()
        for a,z in(((350,180),(450,280)),((420,140),(540,260)),((510,190),(600,280))):kn('ellipse');zieh(a,z)
        kn('rechteck');zieh((360,230),(600,290));zieh((335,120),(620,310));kn('plus');weiter();klick(450,250,dop=True);weiter();kn('auswahl');kn('ellipse');zieh((640,100),(780,240),mod='Control');kn('rechteck');zieh((630,170),(795,260));zieh((625,80),(815,290));kn('minus');s.screenshot(path='/tmp/w/y9a.png');weiter();ende()
        auf(9,'Der Schlüssel');kn('ellipse');zieh((80,110),(200,230),mod='Control');feld('b',200);feld('h',200);feld('x',70);feld('y',100);kn('ellipse');zieh((400,50),(450,100),mod='Control');feld('b',100);feld('h',100);feld('x',120);feld('y',150);T('Control+a');kn('r-pfad');kn('minus');weiter()
        for a,z in(((250,175),(610,225)),((470,225),(510,285)),((550,225),(610,305))):kn('rechteck');zieh(a,z)
        weiter();T('Control+a');kn('plus');s.screenshot(path='/tmp/w/y9b.png');print('    Deckung',s.evaluate('VEKTOR.deckung("schluessel")'));weiter();ende()
        auf(9,'Haus und Welle')
        for q in((160,60),(290,180),(290,370),(30,370),(30,180),(160,60)):klick(*q)
        weiter();kn('kurve');zieh((360,220),(400,130));zieh((490,220),(530,310));zieh((620,220),(660,130));zieh((750,220),(790,310));T('Enter');print('    Abstand',s.evaluate('VEKTOR.linienAbstand("welle")'));weiter();farbe('#1a6fb8','kontur');feld('dicke',8,'.ws-seite');s.screenshot(path='/tmp/w/y9c.png');weiter();ende()
        auf(9,'Zeichne den Wal');K=s.evaluate('PFADE.lies(VORLAGEN.wal.ebenen[0].o[0].d)[0].k')
        for i,k in enumerate(K):zieh((k['x'],k['y']),tuple(k['e'])) if k.get('e') and k['t']!='e' else klick(k['x'],k['y'])
        klick(K[0]['x'],K[0]['y']);s.screenshot(path='/tmp/w/y9d.png');print('    Deckung',s.evaluate('VEKTOR.deckung("wal")'),I('O.map(o=>o.art)'))
        # Feinarbeit mit dem Knotenwerkzeug: Griffe setzen
        s.evaluate('()=>{const {D}=VEKTOR.innen(),o=D.ebenen.at(-1).o[0],K=PFADE.lies(VORLAGEN.wal.ebenen[0].o[0].d)[0].k;o.T=[{zu:true,k:K}]}');kn('auswahl');Vek([I('O[0].id')]);T('ArrowRight');weiter();klick(300,300,dop=True);weiter();weiter(1);ende()
      if 10 in nur:
        auf(10,'Bereite das Blatt vor');s.click('.ws .ebene:first-child .wk:last-child');s.keyboard.type('Skizze');T('Enter');weiter();reg('e-deck',40);weiter();s.click('.ws .ebene:first-child .wk:nth-child(2)');weiter();kn('e-neu');s.click('.ws .ebene:first-child .wk:last-child');s.keyboard.type('Zeichnung');T('Enter');weiter();ende()
        s.click('.vor');s.wait_for_timeout(100);s.click('.folie:not([hidden]) .auf');s.wait_for_timeout(250);schr[:3]=[10,4,0];print('   weiter mit derselben Datei:',I('D.ebenen.map(e=>e.name)'))
        kn('kurve')
        for q in((300,130),(160,50),(130,300),(300,545),(300,130)):klick(*q)
        weiter();kn('knoten');zieh((230,90),(232,104));zieh((145,175),(146,160));zieh((215,422),(176,478));klick(130,300);kn('k-rund');s.screenshot(path='/tmp/w/y10a.png');print('    Deckung',s.evaluate('VEKTOR.deckung("euleHalb")'));weiter();kn('auswahl');T('Control+d','h');zieh((200,300),(372,300),mod='Control');weiter();T('Control+a');kn('r-pfad');kn('plus');s.screenshot(path='/tmp/w/y10b.png');print('    Deckung',s.evaluate('VEKTOR.deckung("euleKoerper")'),I('O.length'));kn('r-farbe');reg('deck',100);weiter();ende()
        s.click('.vor');s.wait_for_timeout(100);s.click('.folie:not([hidden]) .auf');s.wait_for_timeout(250);schr[:3]=[10,5,0]
        Vek([]);farbe('#ffffff','fuellung');farbe('#000000','kontur');kn('ellipse');zieh((167,160),(297,290),mod='Control');Vek([]);farbe('#000000','fuellung');kn('ellipse');zieh((216,202),(272,258),mod='Control');weiter();ids=I('O.filter(o=>o.art=="ellipse").map(o=>o.id)');Vek(ids);T('Control+g','Control+d','h');zieh((180,225),(320,225),mod='Control');weiter()
        Vek([]);farbe('#d9a066','fuellung');kn('ellipse');zieh((205,340),(395,540));Vek([]);farbe('#f58220');kn('stern');s.click('.ws [data-k=sternart] button:nth-child(2)');feld('ecken',3);zieh((270,280),(330,335));T('v');s.screenshot(path='/tmp/w/y10c.png');weiter()
        Vek([I('O.find(o=>o.art=="pfad").id')]);T('Control+d');farbe('#ffe14d','kontur');feld('dicke',40,'.ws-seite');kn('runde');kn('r-anordnen');kn('unten');s.screenshot(path='/tmp/w/y10d.png');weiter();T('Control+s');lade();weiter();ende()
        auf(10,'Deine eigene Skizze')
        with s.expect_file_chooser() as f:menue('datei','d-bild')
        f.value.set_files('/home/claude/lernwebseite/bilder/werkstatt/skizze-eule.png');s.wait_for_timeout(400);weiter();kn('r-ebenen');reg('e-deck',40);s.click('.ws .ebene:first-child .wk:nth-child(2)');kn('e-neu');weiter();kn('kurve')
        for q in((300,120),(150,200),(180,450),(300,500),(300,120)):klick(*q)
        T('Control+d','h');kn('auswahl');zieh((220,300),(372,300),mod='Control');T('Control+a');kn('r-pfad');kn('plus');s.screenshot(path='/tmp/w/y10e.png');print('    Objekte',I('O.length'));weiter();T('Control+s');lade();weiter();ende()
      if 12 in nur:
        auf(12,'Zeichne dein Logo')
        with s.expect_file_chooser() as f:menue('datei','d-bild')
        f.value.set_files('/home/claude/lernwebseite/bilder/werkstatt/skizze-eule.png');s.wait_for_timeout(400);weiter();kn('r-ebenen');reg('e-deck',40);s.click('.ws .ebene:first-child .wk:nth-child(2)');kn('e-neu');weiter();kn('ellipse');zieh((100,100),(500,500),mod='Control');weiter();kn('rechteck');zieh((80,300),(520,520));T('Control+a');kn('r-pfad');kn('minus');weiter();kn('r-anordnen');kn('mitteh');weiter();T('Control+s');lade();weiter();ende()
        s.goto(U+'#10-iiib-i281-13/3');s.wait_for_timeout(150);s.click('.folie:not([hidden]) .auf');s.wait_for_timeout(250);schr[:3]=[13,3,0];art[0]='vektor';print('   Logo noch da:',I('O.length'))
        kn('ellipse');zieh((250,250),(300,300));weiter();farbe('#1a6fb8','fuellung');weiter();kn('text');klick(300,560);s.keyboard.type('GBR');T('Enter');weiter();reg('bogen',120);weiter();weiter(1);T('Control+s');lade();menue('datei','d-export');s.wait_for_timeout(200);lade();weiter();ende()
        auf(13,'Dein Logo in Schwarzweiß');farbe('#000000','fuellung');kn('kontur');kn('keine');kn('ellipse');zieh((100,100),(300,300));weiter();weiter(1)
        for i in(0,1):menue('datei','d-export');s.wait_for_timeout(200);lade()
        weiter();ende()
    except Exception as e:
        print('ABBRUCH',schr[:3],str(e)[:600]);s.screenshot(path='/tmp/w/abbruch.png');bad.append(('Abbruch',schr[:3]))
    print('geloest',gut,'Fehler',bad);b.close()
