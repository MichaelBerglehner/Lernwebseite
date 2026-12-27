# Schreibt die Inhalte des Pruefungstrainings als gut lesbare JS-Datei
import json,re
def j(v):return re.sub(r'\((\d+) Punkte\)','(\\1\u00a0Punkte)',json.dumps(v,ensure_ascii=False))
def code(v):return '`'+v.replace('\\','\\\\').replace('`','\\`').replace('${','\\${')+'`'
def schritt(s,e='      '):
    kopf=', '.join(f'{k}: {j(s[k])}' for k in ('art','titel','min','zusatz','name','gross','breit','code','neben','brief','dns','spalten') if k in s);o=f'{e}{{ {kopf},'
    for k in ('info','bild','alt','stopp','datei','start','loesung','braucht','tabelle','ziele','fest','ziel'):
        if k in s:o+=f'\n{e}  {k}: {code(s[k]) if isinstance(s[k],str) and chr(10) in s[k] else j(s[k])},'
    if 'netz' in s:o+=f'\n{e}  netz: {{ geraete: ['+''.join(f'\n{e}    {j(g)},' for g in s['netz']['geraete'])+f'\n{e}  ], kabel: {j(s["netz"]["kabel"])} }},'
    for k in ('text','aufgaben','paare','dinge','zeilen','teile','liste','hilfe','felder','auftraege','tests','dateien'):
        if k in s:o+=f'\n{e}  {k}: '+(j(s[k]) if isinstance(s[k],str) else '[\n'+''.join(f'{e}    {j(z)},\n' for z in s[k])+f'{e}  ]')+','
    for k in ('gruppen','kopf','daten'):
        if k in s:o+=f'\n{e}  {k}: {j(s[k])},'
    return o+f'\n{e}}},\n'
def datei(pfad,name,kopf,K,vor=''):
    o=f'/* {kopf} */\n{vor}const {name}=[\n'
    for k in K:
        o+='  {\n'+f'    titel: {j(k["titel"])}, bild: {j(k["bild"])}, info: {j(k["info"])},\n    material: {j(k["material"])},\n    start: {j(k["start"])},\n    schritte: [\n'+''.join(schritt(s) for s in k['schritte'])+'    ],\n  },\n'
    open(pfad,'w').write(o+'];\n')
    for k in K:
        m=sum(s.get('min',0) for s in k['schritte'] if 'zusatz' not in s);n=sum(len(s.get('aufgaben',[0])) for s in k['schritte'] if 'zusatz' not in s);print(f"{k['titel']}: {m} min, {n} Seiten")
        assert 36<=m<=46,k['titel']
