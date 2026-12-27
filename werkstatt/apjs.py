# Schreibt die Inhalte des Pruefungstrainings als gut lesbare JS-Datei
import json
def j(v):return json.dumps(v,ensure_ascii=False)
def schritt(s,e='      '):
    kopf=', '.join(f'{k}: {j(s[k])}' for k in ('art','titel','min','zusatz','name','gross','breit','code','neben') if k in s);o=f'{e}{{ {kopf},'
    for k in ('info','bild','alt','stopp','datei','start','ziel'):
        if k in s:o+=f'\n{e}  {k}: {j(s[k])},'
    for k in ('text','aufgaben','paare','dinge','zeilen','teile','liste','hilfe','felder','auftraege'):
        if k in s:o+=f'\n{e}  {k}: '+(j(s[k]) if isinstance(s[k],str) else '[\n'+''.join(f'{e}    {j(z)},\n' for z in s[k])+f'{e}  ]')+','
    for k in ('gruppen','kopf','daten'):
        if k in s:o+=f'\n{e}  {k}: {j(s[k])},'
    return o+f'\n{e}}},\n'
def datei(pfad,name,kopf,K):
    o=f'/* {kopf} */\nconst {name}=[\n'
    for k in K:
        o+='  {\n'+f'    titel: {j(k["titel"])}, bild: {j(k["bild"])}, info: {j(k["info"])},\n    material: {j(k["material"])},\n    start: {j(k["start"])},\n    schritte: [\n'+''.join(schritt(s) for s in k['schritte'])+'    ],\n  },\n'
    open(pfad,'w').write(o+'];\n')
    for k in K:
        m=sum(s.get('min',0) for s in k['schritte'] if 'zusatz' not in s);n=sum(len(s.get('aufgaben',[0])) for s in k['schritte'] if 'zusatz' not in s);print(f"{k['titel']}: {m} min, {n} Seiten")
        assert 36<=m<=46,k['titel']
