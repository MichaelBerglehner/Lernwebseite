# Schreibt die Inhalte des Pruefungstrainings als gut lesbare JS-Datei
import json,re
def j(v):return re.sub(r'\((\d+) Punkte\)','(\\1\u00a0Punkte)',json.dumps(v,ensure_ascii=False))
OP={'−','+','·',':','∘','=','<','>','≤','≥'}
def nb(s,n=27):
    "Kurze Formeln nicht mitten im Rechenzeichen umbrechen"
    if not isinstance(s,str) or '<img' in s:return s
    T=re.split(r'( )',s);o=T[0];k=len(re.sub('<[^>]*>','',T[0]))
    for i in range(1,len(T)-1,2):
        w=T[i+1];l=len(re.sub('<[^>]*>','',w));vor=re.sub('<[^>]*>','',o.replace('\u00a0',' ').split(' ')[-1]);nach=re.sub('<[^>]*>','',w)
        fest=(nach in OP and nach!='=' or vor in OP or '|' in (nach,vor) or re.fullmatch(r'(cm[²³]?|mm[²³]?|LE|FE|km|kg|mg|g|€|Punkte|Tagen?|Minuten)[.,;)?]?',nach) and re.fullmatch(r'[(]?[\d,]+',vor)) and k+1+l<=n
        o+=('\u00a0' if fest else ' ')+w;k=k+1+l if fest else l
    return o
def code(v):return '`'+v.replace('\\','\\\\').replace('`','\\`').replace('${','\\${')+'`'
def schritt(s,e='      '):
    s={**s};
    if 'info' in s:s['info']=nb(s['info'])
    if isinstance(s.get('text'),list):s['text']=[nb(t) for t in s['text']]
    kopf=', '.join(f'{k}: {j(s[k])}' for k in ('art','titel','min','zusatz','name','gross','breit','code','neben','brief','dns','spalten') if k in s);o=f'{e}{{ {kopf},'
    for k in ('info','bild','alt','stopp','datei','start','loesung','braucht','tabelle','ziele','fest','ziel'):
        if k in s:o+=f'\n{e}  {k}: {code(s[k]) if isinstance(s[k],str) and chr(10) in s[k] else j(s[k])},'
    if 'netz' in s:o+=f'\n{e}  netz: {{ geraete: ['+''.join(f'\n{e}    {j(g)},' for g in s['netz']['geraete'])+f'\n{e}  ], kabel: {j(s["netz"]["kabel"])} }},'
    for k in ('text','aufgaben','paare','dinge','zeilen','teile','liste','hilfe','felder','auftraege','tests','dateien'):
        if k in s:o+=f'\n{e}  {k}: '+(j(s[k]) if isinstance(s[k],str) else '[\n'+''.join(f'{e}    {j(z)},\n' for z in s[k])+f'{e}  ]')+','
    for k in ('gruppen','kopf','daten'):
        if k in s:o+=f'\n{e}  {k}: {j(s[k])},'
    return o+f'\n{e}}},\n'
def datei(pfad,name,K,vor=''):
    "Schreibt alle Kacheln einer Pruefung. Der Kopfkommentar der Datei bleibt stehen."
    from ort import ueberschriften
    kopf=re.match(r'/\*.*?\*/\n',open(pfad,encoding='utf-8').read(),re.S)[0];o=''
    if vor:vor=vor.replace('Object.assign(BLAETTER, {','\nObject.assign(BLAETTER, {').replace('const TABELLEN={','\nconst TABELLEN = {')+'\n'
    for k in K:
        o+='  {\n'+f'    titel: {j(k["titel"])}, bild: {j(k["bild"])}, info: {j(k["info"])},\n    material: {j(k["material"])},\n    start: {j(k["start"])},\n    schritte: [\n'+''.join(schritt(s) for s in k['schritte'])+'    ],\n  },\n'
    open(pfad,'w',encoding='utf-8').write(f'{kopf}{vor}const {name} = ['+ueberschriften(o)+'\n];\n')
    for k in K:
        m=sum(s.get('min',0) for s in k['schritte'] if 'zusatz' not in s);n=sum(len(s.get('aufgaben',[0])) for s in k['schritte'] if 'zusatz' not in s);print(f"{k['titel']}: {m} min, {n} Seiten")
        assert 36<=m<=46,k['titel']
