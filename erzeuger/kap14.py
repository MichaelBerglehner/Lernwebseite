import json,re
K=[]
def k(titel,info,start,merke,bsp,auf,werkzeug=None,auftrag=None,raetsel=False,ende=None):
    d=dict(titel=titel,bild=f"bilder/informatik/i14-{len(K)+1}.svg",info=info,start=start,merke=merke)
    if bsp:d['beispiel']=bsp
    if werkzeug:d['werkzeug']=werkzeug
    d['aufgaben']=auf
    if auftrag:d['auftrag']=auftrag
    if raetsel:d['raetsel']=True;d['ende']=ende
    d['videos']=[];K.append(d)
k("Nachricht und Kommunikation","Sender, Kanal, Empfänger",
 "Dein Handy vibriert, die Ampel wird rot, jemand winkt dir zu. Überall bekommst du Nachrichten. Aber wann weißt du danach wirklich etwas Neues?",
 ["Eine Nachricht ist das, was übertragen wird: Wörter, ein Bild, ein Ton oder ein Zeichen.","Zur Information wird sie erst, wenn der Empfänger sie versteht und etwas Neues erfährt.","Kommunikation: Ein Sender codiert seine Nachricht und schickt sie über einen Kanal. Der Empfänger decodiert sie.","Beispiele für Kanäle: Luft (Sprache), Kabel (Festnetz), Funk (WLAN), Licht (Blinkzeichen)"],
 ["Zwei Kinder nutzen Funkgeräte","Sender: Kind 1 spricht ins Gerät. Das Gerät wandelt die Sprache in Funksignale um (codieren).","Kanal: Funkwellen","Empfänger: Das zweite Gerät macht aus den Signalen wieder Sprache (decodieren). Kind 2 hört zu."],
 [["Du schreibst Emre eine Nachricht. Wer ist der Sender?",["*du","Emre","das WLAN"],"Du schickst die Nachricht ab, Emre empfängt sie."],
  ["Emre und du seid im selben WLAN. Was ist hier der Kanal?",["dein Daumen","*Funkwellen","der Text"],"WLAN überträgt Daten mit Funkwellen."],
  ["Du bekommst einen Brief auf Finnisch und kannst kein Finnisch. Was hast du bekommen?",["*eine Nachricht, aber keine Information","eine Information, aber keine Nachricht","weder noch"],"Die Nachricht ist angekommen. Weil du sie nicht verstehst, erfährst du nichts Neues."],
  ["Wie heißt es, wenn der Empfänger die Signale wieder verständlich macht?",["codieren","*decodieren","kopieren"],"Codieren heißt verschlüsselt darstellen, decodieren heißt zurückübersetzen."],
  ["Im Schwimmbad ist es so laut, dass du deine Freundin nicht verstehst. Wo liegt das Problem?",["beim Sender","*im Kanal","beim Alphabet"],"Der Lärm stört die Übertragung durch die Luft, also den Kanal."],
  ["Die Klassenleitung sagt zweimal hintereinander: „Morgen ist Wandertag.“ Was ist beim zweiten Mal neu für dich?",["*nichts","der Wandertag","der Sender"],"Die Nachricht kommt zweimal an, neu ist die Information nur beim ersten Mal."]])
k("Analog und digital","Stufenlos oder in Schritten",
 "Am Lautstärkeregler einer alten Stereoanlage kannst du beliebig fein drehen. Am Handy springt die Lautstärke von Stufe zu Stufe. Genau das ist der Unterschied zwischen analog und digital.",
 ["Analog: Werte ändern sich stufenlos, jeder Zwischenwert ist möglich.","Digital: Es gibt nur feste Stufen, dazwischen ist nichts.","Digitalisieren heißt: messen, auf feste Stufen runden und als Zahlen speichern.","Digitale Daten lassen sich ohne Verlust kopieren und schnell verschicken. Dafür brauchst du Geräte und Strom und musst die Daten schützen."],
 ["Temperatur digitalisieren","Analoges Thermometer: Die Flüssigkeit steht irgendwo zwischen 21 °C und 22 °C.","Messen und auf eine Dezimale runden: 21,4 °C","Speichern: die Zahl 21,4"],
 [["Was zeigt Werte analog an?",["*Uhr mit gleitendem Sekundenzeiger","Stoppuhr am Handy","Punktestand auf der Anzeigetafel"],"Der Zeiger gleitet durch alle Zwischenwerte."],
  ["Was zeigt Werte digital an?",["Lineal","Flüssigkeitsthermometer","*Kilometerzähler mit Ziffern"],"Ziffern springen von einem Wert zum nächsten."],
  ["Eine Digitalwaage zeigt nur ganze Gramm. Etwas wiegt genau 12,7 g. Welche Zahl zeigt sie, wenn sie richtig rundet?","13","12,7 liegt näher an 13 als an 12."],
  ["Was passiert beim Digitalisieren eines Fotos auf Papier?",["Das Papier wird dünner","*Farben werden Punkt für Punkt gemessen und als Zahlen gespeichert","Das Foto wird schärfer als vorher"],"Der Scanner misst viele einzelne Punkte."],
  ["Was ist ein Vorteil digitaler Daten?",["Sie gehen nie verloren","*Kopien sind genauso gut wie das Original","Man braucht keinen Strom"],"Beim Kopieren werden nur Zahlen übertragen. Verloren gehen können die Daten trotzdem, zum Beispiel bei einem Defekt."],
  ["Du misst eine Stunde lang jede Minute die Temperatur, das erste Mal nach einer Minute. Wie viele Messwerte speicherst du?","60","Eine Stunde hat 60 Minuten, also 60 Messungen."]])
k("Codieren mit Morse","Punkte und Striche übersetzen",
 "Vor dem Telefon schickten Menschen Nachrichten als kurze und lange Stromsignale durch ein Kabel. Aus nur zwei Zeichen wurden ganze Texte.",
 ["Ein Code ist eine Vorschrift, die Zeichen durch andere Zeichen ersetzt.","Der Morsecode benutzt kurze Signale (·), lange Signale (−) und Pausen.","Sender und Empfänger müssen denselben Code kennen.","Codes im Alltag: Strichcode, QR-Code, Blindenschrift, Emojis"],
 ["Das Wort EIS morsen","E = ·","I = ··","S = ···","Zwischen den Buchstaben machst du eine Pause: ·  ··  ···"],
 [["Decodiere: ··· −−− ···","SOS","··· ist S und −−− ist O. SOS ist das bekannteste Notsignal."],
  ["Decodiere: −− ·− ··−","MAU","−− ist M, ·− ist A und ··− ist U."],
  ["Decodiere: −··· ·· −","BIT","−··· ist B, ·· ist I und − ist T."],
  ["Wie heißt der Morsecode für A?",["*·−","−·","··"],"A ist kurz lang, N ist lang kurz."],
  ["Warum sind die Pausen beim Morsen wichtig?",["damit der Strom abkühlt","*damit man die Buchstaben auseinanderhalten kann","damit es besser klingt"],"Ohne Pause könnte ·· ein I sein oder zweimal E."],
  ["Welcher Code besteht aus schwarzen und weißen Quadraten?",["*QR-Code","Morsecode","Strichcode"],"Ein QR-Code speichert Daten in einem Muster aus Quadraten, der Strichcode in Strichen."]],"morse")
k("Das Dualsystem","Zählen mit 0 und 1",
 "In einem Computer gibt es nur zwei Zustände: Strom an oder Strom aus. Trotzdem kann er mit riesigen Zahlen rechnen. Ihm reichen dafür zwei Ziffern.",
 ["Unser Dezimalsystem hat zehn Ziffern: 0 bis 9. Das Dualsystem (Binärsystem) hat zwei: 0 und 1.","Die Stellenwerte verdoppeln sich von rechts nach links: 1, 2, 4, 8, 16, 32, 64, 128.","Eine 1 heißt: Der Stellenwert zählt mit. Eine 0 heißt: Er zählt nicht mit.","Zählen: 0, 1, 10, 11, 100, 101, 110, 111, 1000 …","Eine kleine Zahl zeigt das System: 101₂ = 5₁₀"],
 ["Welche Zahl ist 1001₂?","Stellenwerte: 8, 4, 2, 1","8 und 1 sind eingeschaltet","8 + 1 = 9"],
 [["Welche Ziffern gibt es im Dualsystem?",["1 und 2","*0 und 1","0 bis 9"],"Zwei Ziffern genügen: 0 und 1."],
  ["Welcher Stellenwert kommt links neben der 16?","32","Die Stellenwerte verdoppeln sich: 16 · 2 = 32."],
  ["Welche Dualzahl folgt auf 111?","1000","111₂ ist 7. Die nächste Zahl ist 8 = 1000₂."],
  ["Welche Dualzahl steht direkt vor 1010?","1001","1010₂ ist 10, davor kommt 9 = 1001₂."],
  ["Wie heißt die größte Zahl mit vier Dualstellen im Dezimalsystem?","15","1111₂ = 8 + 4 + 2 + 1 = 15."],
  ["Welche Zahl kann keine Dualzahl sein?",["1100","*1201","10000"],"Die Ziffer 2 gibt es im Dualsystem nicht."]],"schalter")
k("Zahlen umwandeln","Dezimal in dual und zurück",
 "Du tippst 13 in den Taschenrechner. Bevor er rechnet, macht er daraus 1101. Diesen Trick lernst du jetzt.",
 ["Dual in dezimal: Schreibe die Stellenwerte darüber und addiere alle, unter denen eine 1 steht.","Dezimal in dual: Teile immer wieder durch 2 und notiere den Rest, bis 0 herauskommt.","Die Reste liest du von unten nach oben.","Schnelle Probe: Ungerade Zahlen enden im Dualsystem immer mit 1."],
 ["Wandle 13 ins Dualsystem um","13 : 2 = 6 Rest 1","6 : 2 = 3 Rest 0","3 : 2 = 1 Rest 1","1 : 2 = 0 Rest 1","Von unten nach oben: 13₁₀ = 1101₂"],
 [["Wandle 110₂ ins Dezimalsystem um.","6","4 + 2 + 0 = 6."],
  ["Wandle 10101₂ ins Dezimalsystem um.","21","16 + 4 + 1 = 21."],
  ["Wandle 100110₂ ins Dezimalsystem um.","38","32 + 4 + 2 = 38."],
  ["Wandle 10₁₀ ins Dualsystem um.","1010","10 : 2 = 5 R 0, 5 : 2 = 2 R 1, 2 : 2 = 1 R 0, 1 : 2 = 0 R 1. Von unten gelesen: 1010."],
  ["Wandle 45₁₀ ins Dualsystem um.","101101","45 = 32 + 8 + 4 + 1, also 101101."],
  ["Welche Zahl endet im Dualsystem mit einer 1?",["28","*37","50"],"Nur ungerade Zahlen brauchen den Stellenwert 1."]],"training")
k("Texte, Bilder und Töne","Alles wird zu 0 und 1",
 "Ein Emoji, ein Lied und dieser Satz sehen im Speicher gleich aus: eine lange Kette aus 0 und 1. Erst das Programm weiß, was daraus werden soll.",
 ["Text: Jedes Zeichen hat eine Nummer. Im ASCII-Code ist A = 65, B = 66 und so weiter. Diese Nummer wird dual gespeichert.","Bild: Es besteht aus Pixeln. Bei Schwarz-Weiß genügt ein Bit pro Pixel: 1 = schwarz, 0 = weiß.","Ton: Die Lautstärke der Schallwelle wird viele tausend Mal pro Sekunde gemessen. Jeder Messwert wird eine Zahl.","Emojis und Schriften aller Sprachen stehen im Unicode."],
 ["Den Buchstaben C speichern","A = 65, B = 66, C = 67","67 = 64 + 2 + 1","Als 8 Bit: 01000011"],
 [["A hat die Nummer 65. Welche Nummer hat E?","69","A 65, B 66, C 67, D 68, E 69."],
  ["Decodiere mit ASCII: 01000010","B","64 + 2 = 66, das ist B."],
  ["Decodiere das Wort: 01001001 01010100","IT","64 + 8 + 1 = 73 ist I, 64 + 16 + 4 = 84 ist T."],
  ["Ein Schwarz-Weiß-Bild ist 10 Pixel breit und 8 Pixel hoch. Wie viele Bit braucht es?","80","10 · 8 = 80 Pixel mit je einem Bit."],
  ["Eine Bildzeile heißt 00111100. Wie viele Pixel sind schwarz (1 = schwarz)?","4","Es stehen vier Einsen in der Zeile."],
  ["Was passiert, wenn man Ton pro Sekunde öfter misst?",["Die Datei wird kleiner","*Der Klang wird genauer, die Datei größer","Das Lied wird schneller"],"Mehr Messwerte bilden die Schallwelle genauer ab, brauchen aber mehr Speicher."]],"pixel")
k("Bit und Byte","Speichergrößen vergleichen",
 "„Speicher fast voll!“ Aber wie viele Fotos passen eigentlich auf 64 GB? Dafür musst du die Einheiten kennen.",
 ["Ein Bit ist die kleinste Einheit: 0 oder 1.","8 Bit = 1 Byte. In ein Byte passt zum Beispiel ein Buchstabe im ASCII-Code.","1 Kilobyte (KB) = 1000 Byte, 1 Megabyte (MB) = 1000 KB, 1 Gigabyte (GB) = 1000 MB, 1 Terabyte (TB) = 1000 GB","Mit n Bit kannst du 2ⁿ verschiedene Werte darstellen, mit 8 Bit also 256.","Manche Programme rechnen mit 1024 statt 1000. Dann heißen die Einheiten genau genommen Kibibyte (KiB), Mebibyte (MiB) und so weiter."],
 ["Wie viele Fotos mit 4 MB passen auf 64 GB?","64 GB = 64 000 MB","64 000 : 4 = 16 000","Es passen etwa 16 000 Fotos."],
 [["Wie viele Byte sind 24 Bit?","3","24 : 8 = 3."],
  ["Wie viele KB sind 3 MB?","3000","3 · 1000 = 3000."],
  ["Wie viele MB sind 2,5 GB?","2500","2,5 · 1000 = 2500."],
  ["Was ist am größten?",["900 MB","*1 GB","800 000 KB"],"1 GB = 1000 MB. 800 000 KB sind nur 800 MB."],
  ["Wie viele verschiedene Werte gibt es mit 4 Bit?","16","2 · 2 · 2 · 2 = 16, nämlich 0 bis 15."],
  ["Ein Lied hat 5 MB. Wie viele Lieder passen auf einen Stick mit 8 GB?","1600","8 GB = 8000 MB. 8000 : 5 = 1600."]])
k("Digital kommunizieren","E-Mail, Messenger und Co.",
 "Entschuldigung an die Schule, Treffpunkt mit Freunden, Frage im Online-Spiel: Nicht jeder Weg passt zu jeder Nachricht.",
 ["Bei digitaler Kommunikation ist der Kanal ein Computernetz, meist das Internet.","E-Mail: gut für Offizielles und Dateien. Dazu gehören Betreff, Anrede und Gruß.","Messenger: schnell und persönlich. Soziale Netzwerke: Viele können mitlesen.","Mimik und Tonfall fehlen. Lies deine Nachricht noch einmal, bevor du sie abschickst.","Gespeicherte Nachrichten kann man weiterleiten oder als Screenshot festhalten."],
 ["E-Mail an eine Lehrkraft","Betreff: Frage zur Hausaufgabe, Klasse 8b","Anrede: Sehr geehrte Frau Yilmaz,","Dein Anliegen in zwei bis drei Sätzen","Gruß: Mit freundlichen Grüßen und dein voller Name"],
 [["Du willst dich um ein Praktikum bewerben. Welcher Weg passt?",["Sprachnachricht","*E-Mail","Kommentar unter einem Foto"],"Eine Bewerbung ist offiziell. In der E-Mail kannst du Anschreiben und Lebenslauf anhängen."],
  ["In welches Feld gehören Adressen, die die anderen nicht sehen sollen?",["An","Cc","*Bcc"],"Bcc steht für „blind carbon copy“, also unsichtbare Kopie."],
  ["Was fehlt bei einer Textnachricht im Vergleich zum Gespräch?",["*Tonfall und Mimik","der Sender","die Sprache"],"Deshalb wird Ironie in Textnachrichten oft falsch verstanden."],
  ["Eine unbekannte Person im Online-Spiel fragt nach deiner Adresse. Was tust du?",["*nicht antworten, blockieren und Erwachsenen Bescheid geben","nur die Straße nennen","erst nach ihrer Adresse fragen"],"Du weißt nicht, wer dahintersteckt. Private Daten gibst du nie heraus."],
  ["Welcher Betreff ist am besten?",["Hallo","WICHTIG!!!","*Krankmeldung Ben Huber, 8a, 14. Januar"],"Man erkennt sofort, worum es geht und wen es betrifft."],
  ["Du bekommst einen Anhang von einem unbekannten Absender. Was tust du?",["öffnen und nachsehen","*nicht öffnen","an Freunde weiterleiten"],"In unbekannten Anhängen kann Schadsoftware stecken."]],
 auftrag=["Arbeitet zu zweit und wählt einen Dienst aus: E-Mail, Messenger, soziales Netzwerk, Lernplattform oder Online-Spiel.","Erstellt dazu einen Steckbrief auf einer Seite: Wofür nutzt man ihn? Wer kann mitlesen? Was ist praktisch? Worauf muss man aufpassen?","Gebt für jedes Bild und jede Information die Quelle an.","Stellt euren Steckbrief in zwei Minuten vor."])
k("Urheberrecht und Bildrechte","Was darf ich benutzen?",
 "Ein cooles Bild aus der Bildersuche, ein Hit als Hintergrundmusik, ein Foto vom Klassenausflug: Was davon darfst du einfach veröffentlichen?",
 ["Wer ein Bild, einen Text oder ein Lied selbst schafft, ist Urheber. Der Schutz entsteht automatisch, auch ohne ©.","Fremde Werke darfst du nur mit Erlaubnis oder passender Lizenz veröffentlichen.","Der Schutz endet in Deutschland 70 Jahre nach dem Tod des Urhebers.","Creative-Commons-Lizenzen (CC) erlauben die Nutzung unter Bedingungen. CC BY heißt: Namen nennen.","Recht am eigenen Bild: Fotos von Personen veröffentlichst du in der Regel nur mit deren Einwilligung. Bei Jüngeren müssen auch die Eltern zustimmen."],
 ["Ein Bild richtig angeben (Lizenz CC BY)","Titel und Urheber: „Alpensee“ von Mia Berger","Lizenz: CC BY 4.0","Quelle: Link zur Seite"],
 [["Du malst ein Bild. Wann ist es geschützt?",["erst nach einer Anmeldung","*sofort und automatisch","erst mit ©-Zeichen"],"Das Urheberrecht entsteht, sobald du das Werk schaffst."],
  ["Du findest ein Foto über die Bildersuche. Darfst du es auf deine öffentliche Webseite stellen?",["ja, es ist ja im Internet","ja, wenn du es verkleinerst","*nur mit Erlaubnis oder passender Lizenz"],"Dass man etwas findet, heißt nicht, dass man es benutzen darf."],
  ["Was verlangt die Lizenz CC BY?",["Geld bezahlen","*den Urheber nennen","nichts"],"BY steht für die Namensnennung."],
  ["Du möchtest ein Gruppenfoto deiner Freunde posten. Wen fragst du?",["niemanden","nur die Person in der Mitte","*alle, die zu erkennen sind"],"Jede Person hat ein Recht am eigenen Bild."],
  ["Eine Malerin starb 1950. Nach wie vielen Jahren endet der Schutz ihrer Bilder?","70","In Deutschland gilt der Schutz 70 Jahre nach dem Tod, gerechnet bis zum Jahresende."],
  ["Welche Musik darfst du sicher für dein öffentliches Video nutzen?",["einen aktuellen Hit, aber nur 10 Sekunden","*ein Stück, das du selbst komponiert und aufgenommen hast","ein Lied, das du gekauft hast"],"Eine „10-Sekunden-Regel“ gibt es nicht, und der Kauf erlaubt nur das private Anhören."]])
k("Datenschutz","Deine Daten gehören dir",
 "Name, Schule, Lieblingsplatz, Urlaubsfotos: Einzeln wirkt das harmlos. Zusammen verrät es, wer du bist, wo du bist und wann niemand zu Hause ist.",
 ["Personenbezogene Daten sind Angaben, mit denen man eine Person erkennen kann: Name, Adresse, Foto, Standort oder Handynummer.","Du bestimmst selbst, wer deine Daten bekommt und wofür.","Datensparsamkeit: Gib nur an, was wirklich nötig ist.","Prüfe in Apps die Einstellungen: Profil privat stellen, Standort ausschalten, Berechtigungen begrenzen.","Schütze jedes Konto mit einem eigenen, langen Passwort."],
 ["Ein Profil sicherer machen","Vorher: Lena Muster, 14, Realschule Musterstadt, Fußball immer dienstags um 17 Uhr","Nachher: Spitzname, kein Alter, keine Schule, keine festen Zeiten","Profil auf „privat“ stellen"],
 [["Was sind personenbezogene Daten?",["*deine Handynummer","das Wetter von heute","der Name deiner Stadtbücherei"],"Über deine Handynummer kann man dich erkennen und erreichen."],
  ["Eine Taschenlampen-App will auf deine Kontakte zugreifen. Was tust du?",["zulassen","*ablehnen","die Kontakte vorher löschen"],"Für Licht braucht die App keine Kontakte."],
  ["Was bedeutet Datensparsamkeit?",["wenig Datenvolumen verbrauchen","*nur nötige Angaben machen","Dateien verkleinern"],"Was du nicht angibst, kann auch niemand missbrauchen."],
  ["Du postest live: „Zwei Wochen Italien, alle dabei!“ Was ist daran riskant?",["Das Foto braucht viel Speicher","*Fremde erfahren, dass zu Hause niemand ist","Italien ist kein Problem"],"Zeige Urlaubsbilder lieber erst nach der Rückkehr, und nur Freunden."],
  ["Welches Profil ist am sichersten?",["öffentlich mit vollem Namen","öffentlich mit Spitzname","*privat mit Spitzname"],"Bei einem privaten Profil sehen nur die Leute deine Beiträge, die du zulässt."],
  ["Eine Mail fordert dich auf, dein Passwort über einen Link zu bestätigen. Was tust du?",["schnell bestätigen","*nicht klicken und die Mail löschen oder melden","ein falsches Passwort eingeben"],"Das ist typisch für Phishing. Seriöse Anbieter fragen nicht per Mail nach deinem Passwort."]])
k("Das Rätsel im Serverraum","Sechs Schlösser, alles aus 1.4",
 "Freitag, 13 Uhr: Die Tür zum Serverraum ist zugefallen, und drinnen blinkt der Schulserver. Sechs Schlösser trennen dich vom Hauptschalter. Löse eins nach dem anderen. Stift und Papier helfen dir.",
 ["Morse: C −·−·, H ····, I ··, L ·−··, T −","Stellenwerte: 32, 16, 8, 4, 2, 1","ASCII: A = 65, B = 66, C = 67 und so weiter","1 GB = 1000 MB"],None,
 [["Schloss 1: Im Dunkeln blinkt eine Lampe: ·−·· ·· −·−· ···· −. Welches Wort ist das?","LICHT","·−·· ist L, ·· ist I, −·−· ist C, ···· ist H und − ist T."],
  ["Schloss 2: Es wird hell. An einem Schrank steht 10110₂. Welche Schranknummer ist das im Dezimalsystem?","22","16 + 4 + 2 = 22."],
  ["Schloss 3: Der Schlüssel liegt im nächsten Schrank, also in Nummer 23. Gib die Nummer dual ein.","10111","Auf 10110 folgt 10111."],
  ["Schloss 4: Auf dem Bildschirm steht 01001111 01001011. Was heißt das im ASCII-Code?","OK","64 + 8 + 4 + 2 + 1 = 79 ist O, 64 + 8 + 2 + 1 = 75 ist K."],
  ["Schloss 5: Auf einem Stick mit 2 GB liegen Filme mit je 500 MB. Wie viele passen darauf?","4","2 GB = 2000 MB. 2000 : 500 = 4."],
  ["Schloss 6: Addiere deine Ergebnisse von Schloss 2 und Schloss 5 und gib die Summe dual ein.","11010","22 + 4 = 26 = 16 + 8 + 2, also 11010."]],raetsel=True,ende="Geschafft! Der Hauptschalter klickt, der Server läuft wieder, und das Wochenende ist gerettet.")
def mo(x):
    if isinstance(x,list):return [mo(y) for y in x]
    return re.sub(r'[·−]+(?:\s+[·−]+)*',lambda m:f'<b class="mo">{m[0]}</b>',x)
for d in(K[2],K[10]):
    d['merke']=mo(d['merke'])
    if 'beispiel' in d:d['beispiel']=mo(d['beispiel'])
    d['aufgaben']=[[mo(a[0]),a[1],mo(a[2])] for a in d['aufgaben']]
J=lambda x:json.dumps(x,ensure_ascii=False)
o='i14: {\n  nr: "1.4", titel: "Informationsaustausch", bild: "bilder/informatik/i14.svg", info: "Codieren, Dualsystem, Datenschutz", zeichen: "01101",\n  kapitel: [\n'
for d in K:
    o+='  {\n    '+', '.join(f'{x}: {J(d[x])}' for x in('titel','bild','info'))+f',\n    start: {J(d["start"])},\n    merke: [\n'+''.join(f'      {J(m)},\n' for m in d['merke'])+'    ],\n'
    if 'beispiel' in d:o+=f'    beispiel: {J(d["beispiel"])},\n'
    if 'werkzeug' in d:o+=f'    werkzeug: {J(d["werkzeug"])},\n'
    o+='    aufgaben: [\n'+''.join(f'      {J(a)},\n' for a in d['aufgaben'])+'    ],\n'
    if 'auftrag' in d:o+='    auftrag: [\n'+''.join(f'      {J(a)},\n' for a in d['auftrag'])+'    ],\n'
    if 'raetsel' in d:o+=f'    raetsel: true, ende: {J(d["ende"])},\n'
    o+='    videos: [],\n  },\n'
o+='  ],\n},\n'
s=open('informatik-inhalte.js').read()
s,n=re.subn(r'(?ms)^i14: \{\n.*?^\},\n',lambda _:o,s);assert n==1
if 'kapitel ' not in s[:2500]:s=s.replace('   Themen ohne "merke"','   kapitel            = Ein Modul mit eigenen Kapitelkacheln (Muster: i14). Jedes Kapitel hat titel, bild, info, start (Einstieg), merke, beispiel, aufgaben, videos,\n                        dazu wenn gewünscht auftrag (Liste), werkzeug ("morse", "schalter", "training" oder "pixel") und raetsel: true (Aufgaben erscheinen nacheinander).\n   Themen ohne "merke"',1)
open('informatik-inhalte.js','w').write(s)
