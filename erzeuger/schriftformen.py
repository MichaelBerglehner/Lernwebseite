# Schriftformen fuer die Werkstaetten: Umrisse der Zeichen als Pfade (Einheit 1000 je Geviert, y nach unten)
from ort import *;import json,re
from fontTools.ttLib import TTFont
from fontTools.varLib.instancer import instantiateVariableFont
from fontTools.pens.basePen import BasePen
O='/usr/share/fonts/truetype/google-fonts/ofl/';G='/usr/share/fonts/truetype/google-fonts/'
Z='ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyzÄÖÜäöüßéèàçñ0123456789.,:;!?-–+=*/&()„“‚‘\'"@#%€°§_ '
class Pen(BasePen):
    def __init__(s,gs,f):super().__init__(gs);s.f=f;s.d=[];s.p=None
    def c(s,p):return f'{round(p[0]*s.f)} {round(-p[1]*s.f)}'
    def _moveTo(s,p):s.d.append('M'+s.c(p));s.p=p
    def _lineTo(s,p):s.d.append('L'+s.c(p));s.p=p
    def _curveToOne(s,a,b,p):s.d.append(f'C{s.c(a)} {s.c(b)} {s.c(p)}');s.p=p
    def _closePath(s):s.d.append('Z')
def schrift(datei,achsen=None):
    t=TTFont(datei)
    if achsen:t=instantiateVariableFont(t,achsen)
    f=1000/t['head'].unitsPerEm;cm=t.getBestCmap();gs=t.getGlyphSet();h=t['hmtx'];o={}
    for z in Z:
        n=cm.get(ord(z))
        if not n:continue
        p=Pen(gs,f);gs[n].draw(p);o[z]=[round(h[n][0]*f),''.join(p.d)]
    # Unterschneidung (Kerning) nur fuer Grossbuchstaben und Ziffern-Paare aus GPOS waere zu umfangreich
    k=t['OS/2'];return o,round((getattr(k,'sCapHeight',0) or 700)*f)
S=[('poppins','Poppins',G+'Poppins-Bold.ttf',None),('montserrat','Montserrat',O+'montserrat/Montserrat[wght].ttf',{'wght':800}),('archivo','Archivo Black',O+'archivoblack/ArchivoBlack-Regular.ttf',None),('anton','Anton (schmal)',O+'anton/Anton-Regular.ttf',None),('comic','Comic Relief',O+'comicrelief/ComicRelief-Bold.ttf',None),('bitter','Bitter (mit Serifen)',O+'bitter/Bitter[wght].ttf',{'wght':700}),('crimson','Crimson (Buchschrift)',O+'crimsontext/CrimsonText-SemiBold.ttf',None),('fein','DM Sans (fein)',O+'dmsans/DMSans[opsz,wght].ttf',{'wght':400,'opsz':14})]
out='/* Umrisse der Schriften für Vektorwerkstatt und Pixelwerkstatt. Erzeugt mit erzeuger/schriftformen.py aus freien Schriften (Lizenz: SIL Open Font License).\n   Je Zeichen: Breite und Pfad, 1000 Einheiten sind eine Schriftgröße. */\nconst SCHRIFTEN={\n'
for k,n,d,a in S:
    o,c=schrift(d,a);out+=f'{k}:{{name:{json.dumps(n,ensure_ascii=False)},gross:{c},z:{json.dumps(o,ensure_ascii=False,separators=(",",":"))}}},\n';print(k,len(o),c)
out+='};\n';open((SEITE+'js/werkstatt/schriftformen.js'),'w').write(out);import gzip;print(len(out)//1024,'KB',len(gzip.compress(out.encode()))//1024,'KB gepackt')
