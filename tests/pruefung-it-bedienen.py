# Bedient die neuen Schritte wie ein Schueler: Programm tippen, Eingaben, Endlosschleife, Netz reparieren, Abfrage stellen, Formel, Punkte
from seite import *
from playwright.sync_api import sync_playwright
U=('file://'+SEITE+'pruefungen.html'+'#')
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox','--allow-file-access-from-files']);c=b.new_context(viewport=dict(width=1366,height=650));g=c.new_page();er=[];g.on('pageerror',lambda e:er.append(str(e)))
    def auf(h):g.goto('about:blank');g.goto(U+h);g.wait_for_timeout(350)
    F='.folie:not([hidden]) ';txt=lambda s:g.inner_text(F+s)
    auf('it-6/7');g.click(F+'textarea');k=g.keyboard
    k.type('ziel = int(input("Ziel: "))');k.press('Enter');k.type('rate = int(input("Rate: "))');k.press('Enter');k.type('betrag = 0');k.press('Enter');k.type('monate = 0');k.press('Enter');k.type('while betrag < ziel:');k.press('Enter');k.type('betrag = betrag + rate');k.press('Enter');k.type('monate = monate + 1');k.press('Enter');k.press('Backspace');k.type('print("Monate:", monate)')
    print(repr(g.input_value(F+'textarea')));g.click(F+'.lauf');g.wait_for_timeout(100);print('fragt:',repr(txt('.py-aus')),g.evaluate("document.activeElement.getAttribute('aria-label')"));k.type('100');k.press('Enter');g.wait_for_timeout(80);k.type('30');k.press('Enter');g.wait_for_timeout(120);print('Ausgabe:',repr(txt('.py-aus')));g.click(F+'.pr');print('Prüfen:',txt('.antwort'));g.screenshot(path='/tmp/w/t1.png')
    # Endlosschleife und Stopp
    g.fill(F+'textarea','import time\nwhile True:\n    print("Hallo")\n    time.sleep(1)\n');g.click(F+'.lauf');g.wait_for_timeout(500);print('Knopf',txt('.lauf'));g.click(F+'.lauf');g.wait_for_timeout(200);print('gestoppt',repr(txt('.py-aus')),txt('.lauf'))
    g.fill(F+'textarea','x = 1\nwhile x > 0:\n    x = x + 1\n');g.click(F+'.lauf');g.wait_for_timeout(1500);print('endlos',repr(txt('.py-aus')),'markiert',txt('.py-nr .falsch'));g.screenshot(path='/tmp/w/t2.png')
    k2=g.locator(F+'textarea');k2.fill('');k2.click();k.press('Tab');k.type('x');print('Tab',repr(g.input_value(F+'textarea')));k.press('Escape');k.press('Tab');print('Esc, Tab →',g.evaluate("document.activeElement.className+document.activeElement.tagName"))
    # Pfeiltasten im Editor blaettern nicht
    k2.click();k.press('ArrowRight');print('bleibt',g.url.split('#')[1])
    # Netz
    auf('it-5/5');print(txt('.konsole'));g.click(F+'.netzping button');print('Ping:',txt('.konsole'));g.screenshot(path='/tmp/w/t3.png');g.click(F+'[data-g=p2]');g.fill(F+'.netzfeld input[data-k=gw]','192.168.1.1');g.click(F+'[data-g=w]');g.fill(F+'.netzfeld input[data-k=gw]','10.0.0.1');g.click(F+'.netzping button');print('Ping:',txt('.konsole'));g.click(F+'.pr');print('Prüfen:',txt('.antwort'));g.screenshot(path='/tmp/w/t4.png')
    g.focus(F+'[data-g=r]');k.press('Enter');print('Router:',txt('.netzfeld')[:60].replace('\n',' '),g.is_disabled(F+'.netzfeld input'))
    # Abfrage
    auf('it-3/6');S=lambda q,i:F+f'[data-q={q}][data-i="{i}"]';g.select_option(S('f',0),'Name');g.select_option(S('f',1),'Gewicht');g.fill(S('k',1),'>20');g.select_option(S('f',2),'Tierart');g.fill(S('k',2),'Hund');g.click(F+'.pr');print('Abfrage:',txt('.antwort'));g.fill(S('k',1),'>=20');g.click(F+'.pr');print(txt('.antwort'));g.uncheck(S('z',2));g.click(F+'.pr');print(txt('.antwort'));g.select_option(S('s',1),'ab');g.click(F+'.pr');print(txt('.antwort'));g.screenshot(path='/tmp/w/t5.png');g.fill(S('k',1),'viel');g.click(F+'.lauf');print(txt('.antwort'))
    # Formel
    auf('it-2/2.4');g.fill(F+'.formel input','=B3*B1');k.press('Enter');print('Formel:',txt('.antwort'));g.fill(F+'.formel input','=B3*$B$1');k.press('Enter');print(txt('.antwort'));g.screenshot(path='/tmp/w/t6.png')
    auf('it-5/12');[x.check() for x in g.locator(F+'.punktliste input').all()];print(txt('.summe'));print('Fehler',er);b.close()
from PIL import Image
L=[Image.open(f'/tmp/w/t{i}.png').convert('RGB') for i in range(1,7)];o=Image.new('RGB',(2740,1970),'#888')
for i,x in enumerate(L):o.paste(x,((i%2)*1374,(i//2)*658))
o.save('/tmp/w/ti.png')
