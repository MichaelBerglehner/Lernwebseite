"""Daten für Modul 2.3.1 (Kein Hahn kräht): die Datenbank der Detektei „Frage & Partner“.

Aufruf im Ordner der Webseite: python3 erzeuger/daten-2-3-1.py

Schreibt inhalte/informatik/daten-2-3-1.js. Darin steht DATENBANKEN.fall mit vier Tabellen:
  TIERE      die Stadtkartei, 120 Tiere. Von Hand geschrieben, nur Anschrift und Geburtstag sind gewürfelt
  HINWEISE   102 Beobachtungen von Sonntag, 14. Juni, bis Mittwoch, 17. Juni 2026. Zeuge ist die Nr aus TIERE
  FAHRTEN    160 Fahrkarten, darunter zwei von einem gewissen G. Ockel
  GAESTE     das Gästebuch der Pension auf der Roseninsel, erst im letzten Kapitel

Der Würfel hat einen festen Anfang, deshalb kommen immer dieselben Daten heraus. Straßen und Tiere sind erfunden, die
Stadtteile und Postleitzahlen stimmen. Am Ende prüft das Programm, ob die Spuren noch eindeutig sind."""

import json
import random
from pathlib import Path

W = random.Random(1908)  # seit 1908 kräht der Hahn im Neuen Rathaus

# ---------- Stadtkartei: Vorname | Nachname | Tierart | Beruf | Gewicht in kg | fliegt ----------
TIERE = """
Abe|Frage|Schweißhund|Detektiv|26|n
Anna|Lyse|Trüffelschwein|Analystin|82|n
Tabea|Lle|Zebra|Archivarin|310|n
Primo|Schlüssel|Feldhamster|Hausmeister|0,4|n
Ulla|Form|Schimmel|Beamtin|480|n
Debbie|Emms|Grottenolm|Datenbankverwalterin|0,02|n
Phil|Ter|Flamingo|Kaffeeröster|3|j
Jo|Ker|Stabschrecke|Platzhalter|0,01|n
Sören|Tier|Elch|Aufräumer|420|n
Bea|Richt|Stockente|Reporterin|1,1|j
Else|Elster|Elster|Semmelausträgerin|0,22|j
Mauro|Segler|Mauersegler|Fensterputzer|0,04|j
Falk|Turm|Turmfalke|Türmer|0,21|j
Megan|Star|Star|Sängerin|0,08|j
Ludwig|Schwan|Schwan|Bootsverleiher|11,5|j
Klara|Gans|Graugans|Rechtsanwältin|3,4|j
Enrico|Erpel|Stockente|Bademeister|1,2|j
Anna|Meise|Kohlmeise|Schornsteinfegerin|0,02|j
Bianca|Meise|Blaumeise|Malerin|0,01|j
Fritzi|Spatz|Haussperling|Kellnerin|0,03|j
Micha|Kauz|Waldkauz|Nachtwächter|0,5|j
Dolly|Dohle|Dohle|Glöcknerin|0,24|j
Raphael|Rabe|Kolkrabe|Zauberer|1,3|j
Heiner|Reiher|Graureiher|Fischverkäufer|1,6|j
Merle|Schwalbe|Mehlschwalbe|Bäckerin|0,02|j
Wendelin|Sittich|Wellensittich|Synchronsprecher|0,04|j
Pia|Pfau|Pfau|Modeschöpferin|4,6|j
Henriette|Huhn|Haushuhn|Eierverkäuferin|2,1|n
Wanja|Hahn|Haushuhn|Klempner|2,9|n
Ben|Fink|Buchfink|Buchhändler|0,02|j
Greta|Fink|Grünfink|Gärtnerin|0,03|j
Rosa|Kehl|Rotkehlchen|Halsärztin|0,02|j
Galina|Nacht|Nachtigall|Opernsängerin|0,02|j
Kira|Nich|Kranich|Kranführerin|5,5|j
Adele|Bar|Weißstorch|Hebamme|3,5|j
Hanno|Bicht|Habicht|Steuerfahnder|1,1|j
Ard|Buss|Mäusebussard|Busfahrer|0,9|j
Zeno|König|Zaunkönig|Zaunbauer|0,01|j
Golda|Ammer|Goldammer|Flötistin|0,03|j
Paolo|Gei|Papagei|Dolmetscher|0,95|j
Gurrtrud|Taube|Stadttaube|Briefträgerin|0,35|j
Kilian|Kiebitz|Kiebitz|Schiedsrichter|0,2|j
Flederike|Maus|Fledermaus|Nachtbusfahrerin|0,01|j
Marie|Käfer|Marienkäfer|Stadtführerin|0,01|j
Mia|Stich|Stechmücke|Krankenschwester|0,01|j
Friedolin|Fliege|Stubenfliege|Kellner|0,01|j
Clara|Licht|Glühwürmchen|Laternenanzünderin|0,01|j
Zita|Falter|Zitronenfalter|Obstverkäuferin|0,01|j
Humbert|Hummel|Erdhummel|Blumenhändler|0,01|j
Lotte|Motte|Kleidermotte|Schneiderin|0,01|j
Mika|Mist|Mistkäfer|Müllwerker|0,01|j
Stine|Tier|Stinktier|Parfümverkäuferin|3,2|n
Muriel|Tier|Murmeltier|Bergführerin|5|n
Günther|Tier|Gürteltier|Gürtelverkäufer|6|n
Isabel|Tier|Schnabeltier|Zoologin|1,8|n
Paul|Tier|Faultier|Matratzentester|5,5|n
Raoul|Tier|Maultier|Möbelpacker|380|n
Wim|Wiesel|Mauswiesel|Fahrradkurier|0,08|n
Igor|Stachel|Igel|Friseur|0,9|n
Theo|Tunnel|Maulwurf|U-Bahn-Planer|0,09|n
Bibiana|Biber|Biber|Schreinerin|24|n
Nils|Hase|Feldhase|Pförtner|3,9|n
Felicitas|Fuchs|Rotfuchs|Steuerberaterin|6,5|n
Eberhard|Wutz|Wildschwein|Straßenkehrer|95|n
Rebecca|Reh|Reh|Lauftrainerin|22|n
Hubert|Hirsch|Rothirsch|Garderobier|165|n
Martin|Marder|Steinmarder|Automechaniker|1,5|n
Leonie|Ratte|Wanderratte|Bibliothekarin|0,3|n
Mona|Maus|Hausmaus|Informatikerin|0,02|n
Korbinian|Kobel|Eichhörnchen|Bäcker|0,35|n
Siebo|Schläfer|Siebenschläfer|Bettenverkäufer|0,12|n
Vroni|Wadl|Dackel|Paketbotin|8|n
Paula|Wohl|Pudel|Bademeisterin|7|n
Arko|Schäfer|Schäferhund|Polizist|34|n
Mimi|Schnurr|Hauskatze|Yogalehrerin|4,2|n
Ferdl|Huf|Haflinger|Kutscher|450|n
Ivo|Ah|Esel|Lastenträger|190|n
Resi|Milch|Kuh|Eisverkäuferin|620|n
Franziska|Bock|Ziege|Beschwerdeannahme|48|n
Wally|Wolle|Schaf|Strickerin|70|n
Elfi|Fant|Elefant|Gepäckträgerin|3200|n
Nastja|Horn|Nashorn|Türsteherin|1800|n
Nils|Pferd|Nilpferd|Schwimmlehrer|1500|n
Halina|Hals|Giraffe|Fensterputzerin|790|n
Erdmute|Männel|Erdmännchen|Wachfrau|0,75|n
Beatrix|Beutel|Känguru|Taschenverkäuferin|55|n
Waltraud|Wasch|Waschbär|Wäscherin|7,5|n
Amanda|Panda|Panda|Köchin|110|n
Werner|Wolf|Wolf|Nachtportier|42|n
Ludger|Luchs|Luchs|Ohrenarzt|21|n
Sina|Spitz|Spitzmaus|Schriftstellerin|0,01|n
Walter|Ross|Walross|Bademeister|1100|n
Golo|Hamster|Goldhamster|Bankangestellter|0,12|n
Ringo|Natter|Ringelnatter|Juwelier|0,25|n
Rocco|Dil|Krokodil|Zahnarzt|320|n
Quentin|Quak|Laubfrosch|Wetteransager|0,01|n
Sally|Mander|Feuersalamander|Feuerwehrfrau|0,04|n
Heide|Echse|Zauneidechse|Turnlehrerin|0,01|n
Eila|Weile|Schildkröte|Rennfahrerin|3,1|n
Goldie|Fisch|Goldfisch|Teichwartin|0,15|n
Alois|Aal|Aal|Versicherungsvertreter|1,9|n
Silvi|Fisch|Silberfischchen|Badputzerin|0,01|n
Undine|Schnell|Weinbergschnecke|Eilbotin|0,03|n
Regina|Wurm|Regenwurm|Bodenforscherin|0,01|n
Holger|Wurm|Holzwurm|Möbelrestaurator|0,01|n
Tassilo|Tausend|Tausendfüßer|Schuhverkäufer|0,01|n
Kelly|Assel|Kellerassel|Kellermeisterin|0,01|n
Flora|Floh|Hundefloh|Flohmarkthändlerin|0,01|n
Hella|Häher|Eichelhäher|Nachrichtensprecherin|0,17|j
Pelle|Kahn|Pelikan|Fährmann|9|j
Enno|Mu|Emu|Milchmann|38|n
Margerita|Strauß|Strauß|Floristin|105|n
Mara|Bu|Marabu|Müllberaterin|5,2|j
Kolja|Bri|Kolibri|Uhrmacher|0,01|j
Leo|Pard|Leopard|Schneider|60|n
Gesa|Pard|Gepard|Sprinterin|50|n
Amadeus|Bär|Ameisenbär|Staubsaugervertreter|32|n
Bruni|Bär|Braunbär|Honigverkäuferin|140|n
Nico|Ala|Koala|Schlafforscher|9|n
Nick|Stör|Stör|Hotelier|45|n
"""

ORTE = [
    ("Altstadt", "80331"),
    ("Lehel", "80538"),
    ("Glockenbachviertel", "80469"),
    ("Maxvorstadt", "80799"),
    ("Schwabing", "80801"),
    ("Neuhausen", "80637"),
    ("Laim", "80687"),
    ("Pasing", "81241"),
    ("Sendling", "81371"),
    ("Giesing", "81539"),
    ("Haidhausen", "81667"),
    ("Bogenhausen", "81679"),
    ("Moosach", "80992"),
    ("Hadern", "81375"),
    ("Trudering", "81825"),
]
STRASSEN = (
    "Nestgasse,Am Futterplatz,Astweg,Höhlenweg,Körndlstraße,Federallee,Pfotenplatz,Schnabelgasse,Krallenweg,Am Ameisenhaufen,"
    "Blätterstraße,Wurzelweg,Zum Bau,Fellstraße,Tatzenring,Gänsemarsch,Katzensprung,Zum Mauseloch,Eselsbrücke,Am Ponyhof"
).split(",")
# Wer wo wohnt, wenn es für den Fall wichtig ist. Zehn Tiere aus der Altstadt bekommen in Kapitel 13 Post
FEST = {
    "Abe Frage": "Altstadt",
    "Debbie Emms": "Altstadt",
    "Dolly Dohle": "Altstadt",
    "Falk Turm": "Altstadt",
    "Marie Käfer": "Altstadt",
    "Mona Maus": "Altstadt",
    "Ferdl Huf": "Altstadt",
    "Siebo Schläfer": "Altstadt",
    "Zita Falter": "Altstadt",
    "Kolja Bri": "Altstadt",
    "Korbinian Kobel": "Pasing",
    "Else Elster": "Pasing",
    "Arko Schäfer": "Laim",
    "Pelle Kahn": "Feldafing",
    "Nick Stör": "Feldafing",
    "Adele Bar": "Feldafing",
    "Greta Fink": "Feldafing",
}
tiere, nr = [], {}
for n, zeile in enumerate(TIERE.strip().split("\n"), 1):
    vor, nach, art, beruf, kg, fliegt = zeile.split("|")
    name = f"{vor} {nach}"
    nr[name] = n
    ort = FEST.get(name) or W.choice([o for o, _ in ORTE[1:]])
    plz = "82340" if ort == "Feldafing" else dict(ORTE)[ort]
    hausnr = str(W.randint(1, 89)) + (W.choice("abc") if W.random() < 0.15 else "")
    tag = f"{W.randint(1962, 2011)}-{W.randint(1, 12):02}-{W.randint(1, 28):02}"
    if name == "Debbie Emms":
        tag = "1931-11-02"  # Grottenolme werden sehr alt
    tiere.append(
        [
            n,
            vor,
            nach,
            art,
            beruf,
            W.choice(STRASSEN),
            hausnr,
            plz,
            ort,
            tag,
            float(kg.replace(",", ".")),
            fliegt == "j",
        ]
    )

# ---------- Hinweise: Ort, dann je Zeile Tag Uhrzeit | Zeuge | gesehen | wie sicher (1 bis 5) ----------
HINWEISE = """
# Marienplatz
14 17:30|Wendelin Sittich|Ich kann den Hahn nachmachen. Soll ich? Kikeriki!|3
14 19:30|Golda Ammer|Else Elster sitzt auf dem Rathaus und schaut den Hahn sehr lange an.|4
14 23:55|Micha Kauz|Alles ruhig. Nur oben im Turm brennt noch Licht.|5
15 02:10|Werner Wolf|Jemand heult den Mond an. Das war ich.|5
15 03:30|Flederike Maus|Oben im Turm packt jemand einen Koffer. Man hört den Reißverschluss.|4
15 04:40|Flederike Maus|Die Tür am Turm geht auf, und zwar von innen. Etwas Goldenes schlüpft heraus.|5
15 04:45|Henriette Huhn|Etwas Schwarz-Weißes saust um den Turm. Bestimmt eine Elster!|2
15 04:52|Micha Kauz|Goldene Schwanzfedern verschwinden auf der Rolltreppe zur S-Bahn.|5
15 10:50|Gurrtrud Taube|Hunderte Leute halten ihr Handy in die Luft und warten.|5
15 11:20|Henriette Huhn|Ein Kind ruft: Wo ist der Hahn? Gute Frage.|5
16 11:15|Megan Star|Ich habe angeboten, für ihn zu singen. Niemand wollte.|5
16 17:20|Golo Hamster|Jemand verkauft Plastikhähne für zwölf Euro. Frechheit.|4
17 08:05|Eberhard Wutz|Beim Kehren gefunden: eine kleine Feder, gelb und glänzend.|4
17 12:15|Vroni Wadl|Immer noch kein Hahn. Ich habe dann selbst gebellt.|5
# Glockenspiel
14 17:12|Marie Käfer|Der Hahn kräht wie immer. Nur ein bisschen müde.|5
15 11:12|Marie Käfer|Die Ritter drehen sich, die Figuren tanzen, aber am Ende bleibt es still.|5
15 12:12|Dolly Dohle|Wieder kein Kikeriki. Alle schauen nach oben.|5
# Glockenbachviertel
14 22:05|Mimi Schnurr|Drei Katzen singen auf dem Dach. Falsch.|5
15 23:10|Leonie Ratte|Laute Musik aus einem Keller. Kein Kikeriki dabei.|4
16 14:00|Lotte Motte|Ein Huhn fragt nach dem Weg zum Rathaus.|3
# Glockensteg
14 15:30|Pelle Kahn|Die Fähre legt ab. Alles wie immer.|5
15 11:05|Pelle Kahn|Jemand ganz in Gold kauft eine Fahrkarte und schläft im Boot sofort ein.|5
16 13:15|Undine Schnell|Paket für einen Herrn G. Ockel auf der Insel. Aufschrift: Schlafmaske, Größe XL.|4
# Roseninsel
14 15:45|Greta Fink|Die Rosen blühen. Zwölf Gäste, alle stehen im Gästebuch.|5
15 11:30|Nick Stör|Ein goldener Gast will ein Zimmer ohne Wecker.|5
16 12:00|Nick Stör|Hinter der goldenen Zimmertür schnarcht es. Um zwölf Uhr mittags!|4
# Viktualienmarkt
15 08:10|Zita Falter|Goldgelbe Bananen, sehr verdächtig! Nein, das war mein eigener Stand.|1
15 09:30|Heiner Reiher|Mir fehlen drei Heringe. Hat der Fall damit zu tun?|2
15 12:40|Fritzi Spatz|Alle reden vom Hahn. Mein Krümel ist auch weg!|3
15 14:15|Friedolin Fliege|In meiner Suppe war ein Gast.|4
16 09:00|Humbert Hummel|Else Elster sitzt traurig am Brunnen. Keiner nimmt ihr mehr eine Semmel ab.|5
16 11:30|Franziska Bock|Ich möchte mich beschweren. Worüber, sage ich noch.|5
16 15:10|Raoul Tier|Zwei Kisten Eier sind umgefallen. Ich war es nicht.|3
17 10:00|Klara Gans|Ganz klar: Ich habe nichts gesehen.|5
17 11:45|Felicitas Fuchs|Ein Hund mit Gamsbart isst schon die dritte Weißwurst.|5
17 13:20|Ivo Ah|Ein Hamster mit vollen Backen klimpert beim Gehen.|4
# Stachus
14 20:15|Mauro Segler|Vom Dach aus gesehen: alles sehr klein.|5
15 07:20|Ard Buss|Stau. Ein Elefant steht an der Ampel und findet seine Fahrkarte nicht.|5
15 18:05|Tassilo Tausend|Mir fehlt ein Schuh. Gemerkt habe ich es erst nach Stunden.|4
16 10:15|Wim Wiesel|Ein Goldhamster hat es furchtbar eilig. Die Bank macht gleich auf.|3
16 16:40|Quentin Quak|Es wird regnen. Mit dem Hahn hat das nichts zu tun.|5
17 09:50|Halina Hals|Ich habe über alle drübergeschaut. Kein Hahn.|5
# Odeonsplatz
14 11:00|Galina Nacht|Jemand pfeift die Melodie vom Glockenspiel, nur rückwärts.|3
15 13:30|Ludwig Schwan|Zwei Löwen aus Stein. Sie haben nichts gesagt.|5
15 22:45|Clara Licht|Ein Schatten mit Kamm an der Wand! Es war eine Hand.|3
16 12:20|Pia Pfau|Alle haben mich angeschaut. Vom Hahn keine Spur.|4
17 14:00|Ringo Natter|In meinem Schaufenster fehlt nichts. Else Elster mag gar keinen Schmuck.|5
# Englischer Garten
14 13:15|Enrico Erpel|Am Eisbach surft ein Dackel. Sehr gut sogar.|5
15 06:30|Rebecca Reh|Beim Laufen niemanden getroffen. Herrlich!|5
15 15:45|Nils Hase|Mein Name ist Hase. Ich weiß von nichts.|1
15 19:20|Undine Schnell|Ich bin vor drei Tagen losgegangen. Da war der Hahn noch da.|5
16 08:20|Regina Wurm|Es hat geregnet. Ich bin kurz hochgekommen und gleich wieder runter.|4
16 13:50|Hanno Bicht|Ein Huhn liegt in der Sonne. Falscher Alarm, es war ein Kissen.|3
17 06:15|Kilian Kiebitz|Foul! Ach so, hier geht es um einen Hahn.|2
17 17:40|Anna Meise|Am Chinesischen Turm kräht jemand. Es war ein Klingelton.|5
# Hofgarten
14 16:20|Erdmute Männel|Im Brunnen glitzert es golden. Könnte ein Fisch gewesen sein.|2
16 17:45|Merle Schwalbe|Im Tempel wird getanzt. Gustl war nicht dabei.|4
17 18:20|Raphael Rabe|Abrakadabra! Nein, er ist immer noch weg.|4
# Olympiapark
14 18:10|Leo Pard|Jemand rennt schneller als ich. Ach, das war meine Schwester.|5
15 16:05|Kira Nich|Von meinem Kran aus sehe ich bis zu den Alpen. Kein Hahn dabei.|5
16 18:30|Ben Fink|Die Sonne geht golden unter. Schön, aber kein Hahn.|3
16 20:50|Isabel Tier|Ein Hahn auf einem Plakat. Zählt das?|4
17 15:30|Elfi Fant|Ich bin auf etwas getreten. Ich schaue lieber nicht nach.|2
# Hauptbahnhof
14 18:40|Beatrix Beutel|Ein Kunde mit Mütze kauft einen kleinen Koffer. Er gähnt dreimal.|4
15 05:14|Werner Wolf|In der S6 sitzt einer mit Sonnenbrille. Um fünf Uhr früh!|4
15 09:45|Elfi Fant|Ich habe elf Koffer getragen. In keinem war ein Hahn.|4
16 07:10|Walter Ross|Der Zug nach Hamburg hat Verspätung. Der Hahn anscheinend auch.|3
16 21:30|Leonie Ratte|Am Kiosk liegen 40 Zeitungen. Auf jeder steht: Wo ist Gustl?|5
17 11:10|Rocco Dil|Im Wartesaal hat jemand geschnarcht. Ich glaube, das war ich.|3
# Tal
14 21:10|Waltraud Wasch|In der Regenrinne liegt ein goldener Ohrring.|3
15 03:05|Micha Kauz|Eine Laterne flackert. Sonst nichts.|5
16 14:25|Kelly Assel|Im Keller war es dunkel und feucht. Sehr schön.|5
17 16:00|Lotte Motte|Neue Wollmäntel im Schaufenster. Lecker!|5
# Isartor
14 14:35|Wally Wolle|Die Uhr am Turm geht rückwärts. Ach so, das muss so sein.|5
15 20:30|Siebo Schläfer|Ich habe leider alles verschlafen.|5
16 06:45|Igor Stachel|Ein Kunde will eine Frisur wie der Hahn. Ich habe Gel bestellt.|4
17 07:40|Mia Stich|Goldstaub auf dem Gehweg. Oder Blütenstaub. Hatschi!|1
# Sendlinger Tor
15 17:15|Flora Floh|Ein Dackel kratzt sich. Ich sage nichts dazu.|5
16 19:00|Alois Aal|Dazu sage ich nichts. Ich winde mich da lieber heraus.|1
17 10:30|Amadeus Bär|Eine Ameisenstraße. Das Mittagessen ist gerettet.|5
# Tierpark Hellabrunn
14 09:40|Amanda Panda|Bambus gegessen. Danach Bambus gegessen.|5
15 11:11|Nils Pferd|Alle Hähne im Tierpark gezählt. Keiner fehlt, keiner ist zu viel.|5
15 16:50|Paul Tier|Ich melde mich, sobald mein Arm oben ist.|3
16 10:05|Margerita Strauß|Ich hatte kurz den Kopf unten. War etwas?|2
16 15:35|Nico Ala|Zzzzzzz.|5
17 13:45|Nastja Horn|Hier kommt keiner rein. Auch kein Hahn.|5
# Deutsches Museum
14 12:30|Wanja Hahn|Ständig ruft jemand an, weil ich Hahn heiße. Ich bin Klempner!|5
16 11:50|Theo Tunnel|Ich habe mich verbuddelt und bin im Museum herausgekommen.|5
17 14:40|Mona Maus|In der Ausstellung ist ein Hahn. Es ist ein Wasserhahn.|5
# Pasing
15 04:35|Korbinian Kobel|Else Elster holt bei mir 60 Semmeln ab, wie jeden Morgen.|5
15 05:26|Merle Schwalbe|In der S6 schläft ein goldener Fahrgast mit dem Schnabel an der Scheibe.|4
15 18:50|Bianca Meise|Am Bahnsteig hängt ein Plakat: Hahn gesucht! Belohnung: ein Sack Körner.|5
17 07:55|Korbinian Kobel|Else Elster trägt wieder Semmeln aus. Pünktlich wie immer.|5
# Laim
15 05:05|Arko Schäfer|Else Elster wirft mir zwei Semmeln vor die Tür. Noch warm!|5
# Ostbahnhof
15 00:40|Flederike Maus|Letzter Bus. An Bord sind zwei Nachtschwärmer und eine Mücke.|5
16 22:15|Mika Mist|Die Mülltonnen stehen draußen. Ein Traum!|5
17 12:50|Ferdl Huf|Die S-Bahn war schneller als ich. Wie jedes Mal.|5
# Starnberg
15 05:46|Mara Bu|Im Zug gähnt jemand so laut, dass ich mitgähnen musste.|4
16 12:40|Kilian Kiebitz|Drei Segelboote, ein Tretboot, kein Hahn.|5
# Feldafing
15 05:57|Adele Bar|Ein goldener Fahrgast steigt aus und fragt nach dem Weg zum See.|4
16 16:10|Adele Bar|Am See ist es wunderbar still. Hier könnte man ewig schlafen.|4
# Tutzing
15 06:03|Ard Buss|Die S6 endet hier. Ausgestiegen ist niemand mit Koffer.|4
"""
hinweise, ort = [], ""
for zeile in HINWEISE.strip().split("\n"):
    if zeile.startswith("# "):
        ort = zeile[2:]
        continue
    wann, wer, was, sicher = zeile.split("|")
    tag, zeit = wann.split(" ")
    hinweise.append([f"2026-06-{tag}", zeit, ort, nr[wer], was, int(sicher)])
# Die Anrufe kamen kreuz und quer herein
W.shuffle(hinweise)
hinweise = [[n, *h] for n, h in enumerate(hinweise, 1)]

# ---------- Fahrkarten ----------
LINIEN = {
    "S1": ["Ostbahnhof", "Marienplatz", "Hauptbahnhof", "Laim", "Moosach"],
    "S3": ["Giesing", "Ostbahnhof", "Marienplatz", "Hauptbahnhof", "Pasing"],
    "S6": [
        "Trudering",
        "Ostbahnhof",
        "Marienplatz",
        "Hauptbahnhof",
        "Laim",
        "Pasing",
        "Starnberg",
        "Feldafing",
        "Tutzing",
    ],
    "U3": ["Olympiapark", "Odeonsplatz", "Marienplatz", "Sendlinger Tor", "Thalkirchen"],
    "U5": ["Laim", "Hauptbahnhof", "Stachus", "Odeonsplatz", "Ostbahnhof"],
    "U6": ["Schwabing", "Odeonsplatz", "Marienplatz", "Sendlinger Tor", "Hadern"],
}
PREIS = [1.9, 1.9, 1.9, 3.8, 3.8, 5.7, 7.6, 7.6, 7.6]


def fahrgast(t):
    return f"{t[1][0]}. {t[2]}"


fahrten = [
    ["2026-06-15", "05:10", "S6", "Marienplatz", "Feldafing", "G. Ockel", 7.6, False],
    ["2026-06-15", "11:10", "Fähre", "Glockensteg", "Roseninsel", "G. Ockel", 5.0, False],
    ["2026-06-16", "09:25", "U3", "Marienplatz", "Thalkirchen", "G. Onkel", 3.8, False],
    ["2026-06-14", "15:30", "Fähre", "Glockensteg", "Roseninsel", "G. Fink", 5.0, False],
    ["2026-06-14", "17:50", "Fähre", "Roseninsel", "Glockensteg", "G. Fink", 5.0, False],
    ["2026-06-16", "13:20", "Fähre", "Glockensteg", "Roseninsel", "U. Schnell", 5.0, False],
    ["2026-06-16", "16:45", "Fähre", "Roseninsel", "Glockensteg", "U. Schnell", 5.0, False],
    ["2026-06-15", "05:10", "S6", "Marienplatz", "Hauptbahnhof", "W. Wolf", 1.9, False],
    ["2026-06-15", "05:10", "S6", "Marienplatz", "Tutzing", "A. Buss", 7.6, False],
    ["2026-06-15", "05:10", "S6", "Marienplatz", "Starnberg", "M. Bu", 7.6, True],
]
# Wer zu schwer für eine Rolltreppe ist oder lieber fliegt, fährt trotzdem gern mit. Nur Feldafing bleibt leer
gaeste = [t for t in tiere if t[10] < 2000 and t[8] != "Feldafing" and t[2] not in ("Elster", "Frage")]
while len(fahrten) < 160:
    linie = W.choice(list(LINIEN))
    halte = [h for h in LINIEN[linie] if h not in ("Feldafing", "Tutzing")]
    a, b = W.sample(range(len(halte)), 2)
    tag = W.choice([14, 15, 15, 16, 16, 17])
    stunde = W.choice([6, 7, 7, 8, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 17, 18, 18, 19, 20, 21, 22])
    z = [
        f"2026-06-{tag}",
        f"{stunde:02}:{W.randint(0, 59):02}",
        linie,
        halte[a],
        halte[b],
        fahrgast(W.choice(gaeste)),
        PREIS[abs(a - b)],
        W.random() < 0.18,
    ]
    fahrten.append(z)
W.shuffle(fahrten)
fahrten = [[n, *f] for n, f in enumerate(fahrten, 1)]

# ---------- Gästebuch der Pension auf der Roseninsel: Name | Anreise | Nächte | Zimmer | Wunsch ----------
GAESTE = """
G. Fink|2026-06-01|30|1|Rosen vor dem Fenster
E. Weile|2026-06-02|21|2|Frühstück ab 11 Uhr, ich brauche länger
P. Wohl|2026-06-05|3|7|Badewanne
H. Hals|2026-06-05|2|9|hohe Decke
S. Spitz|2026-06-06|4|3|Schreibtisch
Q. Quak|2026-06-07|2|5|feuchtes Handtuch
M. Star|2026-06-08|1|8|Applaus
W. Wolle|2026-06-08|5|4|keine Motten
L. Motte|2026-06-09|3|6|Wollpullover
N. Ala|2026-06-10|6|10|nichts, nur Ruhe
R. Milch|2026-06-11|2|11|Blick auf die Wiese
H. Häher|2026-06-12|2|3|Radio
B. Fink|2026-06-12|3|5|Leselampe
T. Tausend|2026-06-13|2|7|großer Schuhschrank
C. Licht|2026-06-13|2|8|kein Nachtlicht nötig
Z. König|2026-06-14|1|9|Zaun
G. Ockel|2026-06-15|5|12|Zimmer ohne Wecker, bitte nie vor 12 Uhr stören
M. Schnurr|2026-06-15|2|6|Sonnenplatz
M. Strauß|2026-06-15|3|7|Blumen, aber bitte andere
P. Pfau|2026-06-16|1|8|großer Spiegel
L. Luchs|2026-06-16|2|9|es ist so laut hier, jemand schnarcht
F. Floh|2026-06-16|4|11|Hundekorb
I. Ah|2026-06-17|1|6|Möhren
A. Meise|2026-06-17|2|3|Meisenknödel
"""
gaestebuch = []
for n, zeile in enumerate(GAESTE.strip().split("\n"), 1):
    name, anreise, naechte, zimmer, wunsch = zeile.split("|")
    gaestebuch.append([n, name, anreise, int(naechte), int(zimmer), wunsch])

# ---------- Stimmen die Spuren? ----------
gold = sorted((h[1], h[2], h[3]) for h in hinweise if "gold" in h[5].lower() and h[6] >= 4)
assert [o for _, _, o in gold] == [
    "Marienplatz",
    "Marienplatz",
    "Pasing",
    "Feldafing",
    "Glockensteg",
    "Roseninsel",
    "Roseninsel",
], gold
assert not any(t[2] == "Ockel" for t in tiere)
assert len(tiere) == 120 and len(hinweise) == 102, (len(tiere), len(hinweise))
assert max(len(h[5]) for h in hinweise) <= 84, max((len(h[5]), h[5]) for h in hinweise)
assert [f[6] for f in fahrten if f[6][:4] == "G. O"].count("G. Ockel") == 2
assert len([f for f in fahrten if f[5] == "Feldafing"]) == 1

TABELLEN = [
    (
        "TIERE",
        "Nr AutoWert schluessel,Vorname Text 30,Nachname Text 30 pflicht,Tierart Text 30,Beruf Text 30,Strasse Text 40,Hausnr Text 6,PLZ Text 5,Wohnort Text 30,Geburtstag Datum,Gewicht Kommazahl,Fliegt Ja/Nein",
        tiere,
    ),
    (
        "HINWEISE",
        "Nr AutoWert schluessel,Tag Datum pflicht,Zeit Uhrzeit pflicht,Ort Text 30 pflicht,Zeuge Ganze Zahl,Gesehen Text 100 pflicht,Sicher Ganze Zahl",
        hinweise,
    ),
    (
        "FAHRTEN",
        "Nr AutoWert schluessel,Tag Datum,Zeit Uhrzeit,Linie Text 10,Von Text 30,Nach Text 30,Fahrgast Text 30,Preis Währung,Fahrrad Ja/Nein",
        fahrten,
    ),
    (
        "GAESTE",
        "Nr AutoWert schluessel,Name Text 30 pflicht,Anreise Datum,Naechte Ganze Zahl,Zimmer Ganze Zahl,Wunsch Text 60",
        gaestebuch,
    ),
]


def j(x):
    x = [int(w) if isinstance(w, float) and w == int(w) else w for w in x] if isinstance(x, list) else x
    return json.dumps(x, ensure_ascii=False, separators=(",", ":"))


aus = [
    "/* Modul 2.3.1: die Datenbank zum Fall. Geschrieben von erzeuger/daten-2-3-1.py, dort ändern und neu erzeugen.",
    "   TIERE ist die Stadtkartei, HINWEISE sammelt, was die Zeugen gesehen haben (Zeuge ist die Nr aus TIERE), FAHRTEN sind die",
    "   verkauften Fahrkarten, GAESTE ist das Gästebuch der Pension auf der Roseninsel. Felder: siehe js/daten/kern.js. */",
    "const DATENBANKEN = {",
    "  fall: {",
    '    name: "Der Fall Gustl",',
    "    tabellen: [",
]
for name, felder, zeilen in TABELLEN:
    aus.append(f"      {{ name: {j(name)}, felder: {j(felder.split(','))}, zeilen: [")
    aus += [f"        {j(z)}," for z in zeilen]
    aus.append("      ] },")
aus += ["    ],", "  },", "};"]
# Nach Kapitel 11: Gretas Hinweis ist da, Flederikes Uhrzeit verbessert, und was nur geraten war, ist gelöscht
aus.append(
    """// Nach Kapitel 11: Gretas Hinweis ist eingetragen, Flederikes Uhrzeit ist verbessert, geratene Hinweise sind gelöscht
DATENBANKEN.danach = () => {
  const j = JSON.parse(JSON.stringify(DATENBANKEN.fall));
  const H = j.tabellen.find(t => t.name == "HINWEISE");
  H.zeilen = H.zeilen.filter(z => z[6] > 1);
  H.zeilen.find(z => z[0] == NR_KOFFER)[2] = "04:30";
  H.zeilen.push([NR_NEU, "2026-06-17", "09:15", "Roseninsel", NR_GRETA, "Zwischen den Rosen sonnt sich ein goldener Hahn.", 5]);
  return j;
};
if (typeof module != "undefined") module.exports = DATENBANKEN;
""".replace(
        "NR_KOFFER", str(next(h[0] for h in hinweise if "packt jemand einen Koffer" in h[5]))
    )
    .replace("NR_NEU", str(len(hinweise) + 1))
    .replace("NR_GRETA", str(nr["Greta Fink"]))
)
ziel = Path("inhalte/informatik/daten-2-3-1.js")
ziel.write_text("\n".join(aus), encoding="utf-8")
print(ziel, ziel.stat().st_size, "Bytes,", ", ".join(f"{n}: {len(z)}" for n, _, z in TABELLEN))
