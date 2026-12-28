# Training zur freiwilligen IT-Pruefung: erzeugt pruefung-it.js und die Zeichnungen in bilder/pruefung/
import sys;sys.path.insert(0,'/home/claude')
from itbild import *
from apjs import datei,j
K=[];VOR=''
for n in ('1','2','3','4','5','6'):
    try:q=open(f'/home/claude/ap_it{n}.py').read()
    except FileNotFoundError:continue
    exec(q)
datei('/home/claude/lernwebseite/pruefung-it.js','PRUEFUNG_IT','Training für die freiwillige Prüfung in Informationstechnologie: eine Kachel für jedes Modul. Aufbau der Schritte wie in stunde.js und pruef-schritte.js beschrieben.',K,VOR)
