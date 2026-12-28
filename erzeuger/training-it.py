# Training zur freiwilligen IT-Pruefung: erzeugt inhalte/pruefungen/training-it.js und die Zeichnungen in bilder/pruefung/
from ort import *;import sys
from zeichnen_it import *
from schreiben import datei,j
K=[];VOR=''
for n in ('1','2','3','4','5','6'):
    try:q=open(HIER+f'training-it-{n}.py').read()
    except FileNotFoundError:continue
    exec(q)
datei((SEITE+'inhalte/pruefungen/training-it.js'),'PRUEFUNG_IT',K,VOR)
