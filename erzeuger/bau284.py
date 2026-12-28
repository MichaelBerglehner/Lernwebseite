# Baut Modul 2.8.4: Inhalte, QR-Codes, Arbeitsblaetter (gleich wie bau14.py)
import os,re,json,subprocess,sys
exec(open('/home/claude/kap284.py').read())
os.chdir('/home/claude/lernwebseite');os.makedirs('arbeitsblaetter',exist_ok=True)
J=lambda x:json.dumps(x,ensure_ascii=False)
def liste(n,l,e):return f'{e}{n}: [\n'+''.join(f'{e}  {J(x)},\n' for x in l)+f'{e}],\n'
# Loesungen fuer den Test getrennt speichern
L={}
for n,d in enumerate(K,1):
    for i,s in enumerate(d['schritte']):
        if 'auftraege' in s:L[f'{n}/{i}']=[a.get('l') for a in s['auftraege']];s['auftraege']=[{a:b for a,b in x.items() if a!='l'} for x in s['auftraege']]
os.makedirs('/tmp/w',exist_ok=True);json.dump(L,open('/tmp/w/l284.json','w'),ensure_ascii=False)
o='i284: {\n  nr: "2.8.4", titel: "Webdesign", bild: "bilder/informatik/i284.svg", info: "HTML für Inhalt, CSS für Aussehen", zeichen: "&lt;/&gt;",\n  kapitel: [\n'
for d in K:
    o+='  {\n    '+', '.join(f'{x}: {J(d[x])}' for x in('titel','bild','info'))+',\n    '+''.join(f'{x}: {J(d[x])}, ' for x in('ohne','arbeitsblatt','blattname','blatttext') if x in d)+f'material: {J(d["material"])},\n    start: {J(d["start"])},\n    schritte: [\n'
    for s in d['schritte']:
        s={a:b for a,b in s.items() if a!='ab'};kurz={a:b for a,b in s.items() if not isinstance(b,list) or a in('gruppen','kopf')};lang={a:b for a,b in s.items() if a not in kurz}
        o+='      { '+', '.join(f'{a}: {J(b)}' for a,b in kurz.items())+(',\n'+''.join(liste(a,b,'        ') for a,b in lang.items())+'      },\n' if lang else ' },\n')
    o+='    ],\n  },\n'
o+='  ],\n},\n'
s=open('informatik-inhalte.js').read();s,n=re.subn(r'(?ms)^i284: \{\n.*?^\},\n',lambda _:o,s);assert n==1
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
CSS='''@font-face{font-family:Pop;src:url(file:///home/claude/lernwebseite/schriften/poppins.woff)}@font-face{font-family:Pop;font-weight:700;src:url(file:///home/claude/lernwebseite/schriften/poppins-fett.woff)}@font-face{font-family:Mono;src:url(file:///home/claude/lernwebseite/schriften/dejavu-mono.woff)}@font-face{font-family:MonoN;src:url(file:///home/claude/lernwebseite/schriften/dejavu-mono-normal.woff)}
@page{size:A4;margin:14mm 14mm 16mm}*{box-sizing:border-box}body{margin:0;font:11.5pt/1.45 Pop,sans-serif;color:#111;-webkit-print-color-adjust:exact}
header{border-bottom:1.2mm solid #2c7a16;padding-bottom:3mm;margin-bottom:5mm}header p{margin:0;font-size:10.5pt;color:#2c7a16;font-weight:700}h1{font-size:19pt;line-height:1.2;margin:0 0 3.5mm}.name{display:flex;gap:6mm;color:#111!important;font-weight:400!important}.name span{flex:1;border-bottom:.3mm solid #111}.name span:first-child{flex:2}
section{margin:0 0 6mm;break-inside:avoid}section.lang{break-inside:auto}h2{font-size:13pt;margin:0 0 2mm;display:flex;align-items:center;gap:2.5mm;break-after:avoid}h2 b{display:inline-grid;place-items:center;width:7.5mm;height:7.5mm;border-radius:50%;background:#2c7a16;color:#fff;font-size:11.5pt}h2 i{margin-left:auto;font:400 9.5pt Pop;color:#555}
p{margin:0 0 2mm}table{border-collapse:collapse;width:100%;margin:0 0 3mm;table-layout:fixed}th,td{border:.3mm solid #444;padding:1mm 1.8mm;text-align:left;vertical-align:middle}th{background:#e3f0dc;font-size:10.5pt}
.zl{margin:0 0 3mm}.zl i{display:block;height:8.5mm;border-bottom:.3mm solid #777}.kasten{border:.4mm solid #444;border-radius:3mm;margin:0 0 3mm;display:grid;place-items:center}.mitte{border:.4mm solid #2c7a16;border-radius:99px;padding:2mm 5mm;font-weight:700}
.lt{line-height:2.25;font-size:12pt}.lt u{display:inline-block;border-bottom:.35mm solid #111;height:6mm;text-decoration:none;vertical-align:baseline}
.raster{width:auto;margin-bottom:4mm}.raster td{padding:0;border-color:#666}.raster th{border:0;background:none;font:400 11pt Mono;padding-left:4mm}
.mz{font:12pt/1.7 Mono;overflow-wrap:anywhere;background:#f3f5f6;padding:1.5mm 3mm;border-radius:2mm}.mo{font-family:Mono}.mtab{display:grid;grid-template-columns:repeat(7,1fr);gap:.6mm 3mm;font-size:10.5pt;margin:0 0 3mm;border:.3mm solid #aaa;border-radius:2mm;padding:2mm 3mm}.mtab b{display:inline-block;width:5mm}.mtab em{font:700 12pt/1 Mono;letter-spacing:.3mm}.l{display:inline-block;border-bottom:.35mm solid #111;text-decoration:none;height:5mm;vertical-align:baseline}.zwei{display:flex;gap:10mm}tr,.raster,.mtab,.zwei{break-inside:avoid}.notiz{border:.4mm solid #aaa;border-radius:2mm;overflow:hidden}.notiz svg{margin:0}.raster th{line-height:1}.raster .l{height:3.5mm}.x{}code{font:700 10.5pt Mono}pre.code{font:400 10pt/1.5 MonoN;background:#f3f5f6;border-radius:2mm;padding:2mm 3.5mm;margin:0 0 3mm;white-space:pre-wrap;break-inside:avoid}code .t,pre .t{color:#0b5aa8}code .a,pre .a{color:#8a2c93}code .w,pre .w{color:#1f6b0f}code .k,pre .k,pre .d,code .d{color:#555}img.gross{display:block;width:100%;max-height:92mm;object-fit:contain;margin:0 0 3mm}
.drei{display:grid;grid-template-columns:repeat(3,1fr);gap:5mm}.lampe{display:block;width:7mm;height:7mm;border:.4mm solid #111;border-radius:50%;margin:0 auto}
svg{display:block;margin:0 0 2mm}svg text{font:12px Pop}'''
from playwright.sync_api import sync_playwright
logo=re.search(r'<svg[^>]*viewBox[^>]*>.*?</svg>',open('informatik.html').read(),re.S)
seiten={}
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox','--allow-file-access-from-files']);g=b.new_page()
    for i,d in enumerate(K,1):
        if not any('ab' in s for s in d['schritte']):continue   # Kapitel 15: Die Angabe baut probe284.py
        ab=''.join(f'<section><h2><b>{s["blatt"]}</b> {s["titel"]}<i>Webseite, Schritt {k+1}</i></h2>{s["ab"]}</section>' for k,s in enumerate(d['schritte']) if 'ab' in s)
        ab=re.sub(r'_{4,}',lambda m:f'<u class="l" style="width:{len(m[0])*2.1:.0f}mm"></u>',ab)
        h=f'<!doctype html><html lang="de"><meta charset="utf-8"><title>{d["titel"]}</title><style>{CSS}</style><header><p>Informationstechnologie, Modul 2.8.4 Webdesign, Kapitel {i}</p><h1>{d["titel"]}</h1><p class="name"><span>Name:</span><span>Klasse:</span><span>Datum:</span></p></header>{ab}'
        f=f'arbeitsblaetter/{d["arbeitsblatt"]}.pdf'
        from pypdf import PdfReader
        def druck(mm):
            open('/tmp/ab.html','w').write(h.replace('</title>','</title><script src="file:///home/claude/lernwebseite/codefarben.js"></script>')+(f'<section><p><b>Platz für Notizen</b></p><div class="notiz" style="height:{mm}mm"><svg width="182mm" height="{mm}mm" viewBox="0 0 182 {mm}"><path d="{"".join(f"M{x} 0V{mm}" for x in range(5,182,5))+"".join(f"M0 {y}H182" for y in range(5,mm,5))}" stroke="#b9c9d6" stroke-width=".2"/></svg></div></section>' if mm else '')+'<script>CODEFARBEN(document)</script>');g.goto('file:///tmp/ab.html');g.wait_for_timeout(60)
            g.pdf(path=f,prefer_css_page_size=True,print_background=True,display_header_footer=True,header_template='<span></span>',footer_template='<div style="font:8px sans-serif;width:100%;padding:0 14mm;color:#555;display:flex;justify-content:space-between"><span>Lernwebseite von Herrn Berglehner, Georg-Büchner-Realschule München</span><span>Seite <span class="pageNumber"></span> von <span class="totalPages"></span></span></div>')
            return len(PdfReader(f).pages)
        n=druck(0);gut=0
        for mm in range(220,24,-15):
            if druck(mm)==n:gut=mm;break
        if not gut:druck(0)
        seiten[i]=(n,gut)
print(seiten);print(subprocess.run('du -sh arbeitsblaetter',shell=True,capture_output=True,text=True).stdout)
