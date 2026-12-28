/* Prüfungstraining Mathematik II/III, Kachel 6: Teil B: Trapez und Kreis

   Zehn Aufgaben: 1 bis 3 leicht, 4 bis 7 mittel, 8 bis 10 schwer. Wie du etwas änderst oder eine neue Aufgabe
   schreibst, steht in der Datei README.md im Ordner darüber. */

PRUEFUNG_M2.push({
  titel: "Teil B: Trapez und Kreis",
  bild: "bilder/pruefung/k-m2-6.svg",
  info: "Sinussatz, Kosinussatz, Kreissektor",
  material: "Formelsammlung, Taschenrechner, Geodreieck, Papier und Stift",
  start: "Ein Viereck, ein Kreisbogen und viele kleine Teilaufgaben: Hier brauchst du Sinus, Kosinus und Tangens, den Sinussatz, den Kosinussatz und den Kreissektor.",

  wissen: {
    bild: "m2-6d.svg",
    alt: "Dreieck ABC mit den Seiten a, b, c und den Winkeln α, β, γ. Jede Seite liegt der Ecke mit dem gleichen Buchstaben gegenüber.",
    text: [
      "<b>Rechtwinkliges Dreieck:</b> sin = Gegenkathete : Hypotenuse, cos = Ankathete : Hypotenuse, tan = Gegenkathete : Ankathete",
      "<b>Kosinussatz:</b> Du kennst zwei Seiten und den Winkel dazwischen, oder alle drei Seiten. a² = b² + c² − 2bc · cos α",
      "<b>Sinussatz:</b> Du kennst eine Seite und den Winkel gegenüber, dazu noch etwas. a : sin α = b : sin β",
      "<b>Fläche:</b> A = ½ · b · c · sin α",
      "<b>Kreissektor:</b> A = φ : 360° · r²π, Bogen b = φ : 360° · 2rπ",
    ],
  },

  reihen: [
    // ---------- 1: Sinussatz oder Kosinussatz? (leicht) ----------
    {
      titel: "Sinussatz oder Kosinussatz?", min: 9,
      schritte: [
        {
          art: "ordnen", titel: "Sinussatz oder Kosinussatz?",
          info: "Was ist im Dreieck gegeben? Entscheide, womit du anfängst.",
          gruppen: ["Kosinussatz", "Sinussatz"],
          dinge: [
            ["zwei Seiten und der Winkel dazwischen", 0],
            ["alle drei Seiten", 0],
            ["eine Seite und zwei Winkel", 1],
            ["zwei Seiten und der Winkel gegenüber der längeren", 1],
          ],
          hilfe: [
            "Kennst du ein Paar aus Seite und gegenüberliegendem Winkel? Dann passt der Sinussatz.",
          ],
        },
        {
          bild: "m2-6e.svg",
          alt: "Dreieck ABC mit b = 6 cm, c = 8 cm und 50 Grad bei A. Die Seite a ist gesucht.",
          info: "<b>Angabe:</b> b = 6 cm, c = 8 cm, α = 50°. Runde auf zwei Stellen nach dem Komma.",
          aufgaben: [
            ["Wie lang ist die Seite a?", "§≈6,19|cm", "a² = 6² + 8² − 2 · 6 · 8 · cos 50° = 38,29, also a = 6,19", ["Zwei Seiten und der Winkel dazwischen: Kosinussatz", "a² = b² + c² − 2bc · cos α. Wurzel nicht vergessen."]],
            ["Wie groß ist der Flächeninhalt des Dreiecks?", "§≈18,39|cm²", "A = ½ · 6 · 8 · sin 50° = 18,39", ["A = ½ · b · c · sin α"]],
          ],
        },
        {
          bild: "m2-6f.svg",
          alt: "Dreieck ABC mit a = 7 cm, 40 Grad bei A und 65 Grad bei B. Die Seite b ist gesucht.",
          info: "<b>Angabe:</b> a = 7 cm, α = 40°, β = 65°.",
          aufgaben: [
            ["Wie lang ist die Seite b?", "§≈9,87|cm", "b : sin 65° = 7 : sin 40°, also b = 7 · sin 65° : sin 40° = 9,87", ["Du kennst das Paar a und α: Sinussatz", "b : sin β = a : sin α"]],
            ["Wie groß ist der Winkel γ?", "§75|°", "γ = 180° − 40° − 65° = 75°", ["Die Winkel im Dreieck ergeben zusammen 180°."]],
          ],
        },
      ],
    },

    // ---------- 2: Ein Dreieck ganz berechnen (leicht) ----------
    {
      titel: "Ein Dreieck ganz berechnen", min: 10,
      bild: "m2-6g.svg",
      alt: "Dreieck ABC mit AB = 9 cm, AC = 5 cm und 70 Grad bei A",
      info: "<b>Angabe:</b> Im Dreieck ABC gilt: <span class=\"ueber\">AB</span> = 9 cm, <span class=\"ueber\">AC</span> = 5 cm, Winkel BAC = 70°. Runde auf zwei Stellen nach dem Komma.",
      aufgaben: [
        ["Wie lang ist die Seite [BC]?", "§≈8,67|cm", "a² = 5² + 9² − 2 · 5 · 9 · cos 70° = 75,22, also a = 8,67", ["Du kennst zwei Seiten und den Winkel dazwischen: Kosinussatz"]],
        ["Wie groß ist der Winkel CBA?", "§≈32,80|°", "sin β : 5 = sin 70° : 8,67, also sin β = 0,5417 und β = 32,80°", ["Jetzt kennst du ein Paar: 70° liegt der Seite [BC] gegenüber.", "sin β = 5 · sin 70° : 8,67"]],
        ["Wie groß ist der Winkel ACB?", "§≈77,20|°", "γ = 180° − 70° − 32,80° = 77,20°", ["Die Winkel im Dreieck ergeben zusammen 180°."]],
        ["Wie lang ist die Höhe von C auf [AB]?", "§≈4,70|cm", "h = 5 · sin 70° = 4,70", ["Fäll von C das Lot auf [AB]. [AC] ist dann die Hypotenuse."]],
        ["Wie groß ist der Flächeninhalt?", "§≈21,14|cm²", "A = ½ · 9 · 4,70 ≈ 21,14", ["A = ½ · Grundlinie · Höhe"]],
      ],
    },

    // ---------- 3: Das Trapez ABCD (leicht) ----------
    {
      titel: "Das Trapez ABCD", min: 13,
      bild: "m2-6a.svg",
      alt: "Trapez ABCD mit AB = 11 cm, AD = 6 cm, CD = 5 cm und 65 Grad bei A, dazu die Diagonale BD",
      info: "<b>Angabe:</b> Im Trapez ABCD mit [AB] ∥ [CD] gilt: <span class=\"ueber\">AB</span> = 11 cm, <span class=\"ueber\">AD</span> = 6 cm, <span class=\"ueber\">CD</span> = 5 cm, Winkel BAD = 65°. Runde auf zwei Stellen nach dem Komma.",
      aufgaben: [
        ["Wie groß ist der Winkel ADC?", "§115|°", "[AB] und [CD] sind parallel. Die Winkel bei A und D ergeben zusammen 180°: 180° − 65° = 115°", ["Zwischen zwei Parallelen ergeben die Winkel an einem Schenkel zusammen 180°."]],
        ["Wie hoch ist das Trapez?", "§≈5,44|cm", "h = 6 · sin 65° = 5,44", ["Fäll von D das Lot auf [AB]. Dann hast du ein rechtwinkliges Dreieck mit der Hypotenuse 6 cm."]],
        ["Wie lang ist die Diagonale [BD]?", "§≈10,06|cm", "Kosinussatz: <span class=\"ueber\">BD</span>² = 6² + 11² − 2 · 6 · 11 · cos 65°, also <span class=\"ueber\">BD</span> = √101,21 = 10,06", ["Im Dreieck ABD kennst du zwei Seiten und den Winkel dazwischen.", "<span class=\"ueber\">BD</span>² = 6² + 11² − 2 · 6 · 11 · cos 65°. Wurzel nicht vergessen."]],
        ["Wie groß ist der Winkel ABD?", "§≈32,72|°", "Sinussatz: sin β : 6 = sin 65° : 10,06, also sin β = 0,5405 und β = 32,72°", ["Jetzt kennst du ein Paar: 65° liegt [BD] gegenüber.", "sin β = 6 · sin 65° : 10,06"]],
        ["Wie groß ist der Flächeninhalt des Trapezes?", "§≈43,50|cm²", "A = ½ · (11 + 5) · 5,44 ≈ 43,50", ["A = ½ · (a + c) · h"]],
      ],
    },

    // ---------- 4: Der Kreisbogen kommt dazu (mittel) ----------
    {
      titel: "Der Kreisbogen kommt dazu", min: 13,
      bild: "m2-6b.svg",
      alt: "Dasselbe Trapez mit einem Kreisbogen um A durch D, der AB in E schneidet",
      info: "<b>Angabe:</b> Wieder das Trapez mit <span class=\"ueber\">AB</span> = 11 cm, <span class=\"ueber\">AD</span> = 6 cm, <span class=\"ueber\">CD</span> = 5 cm und 65° bei A. Es ist 5,44 cm hoch, sein Flächeninhalt ist 43,50 cm². Der Kreis um A mit dem Radius 6 cm geht durch D und schneidet [AB] in E.",
      aufgaben: [
        ["Wie lang ist der Bogen von E nach D?", "§≈6,81|cm", "b = 65 : 360 · 2 · 6 · π = 6,81", ["b = φ : 360° · 2rπ mit φ = 65° und r = 6 cm"]],
        ["Wie groß ist der Flächeninhalt des Kreissektors AED?", "§≈20,42|cm²", "A = 65 : 360 · 6² · π = 20,42", ["A = φ : 360° · r²π"]],
        ["Wie viel Prozent der Trapezfläche liegen außerhalb des Sektors?", "§≈53,06|%", "(43,50 − 20,42) : 43,50 = 0,5306 = 53,06 %", ["Zieh zuerst die Sektorfläche von der Trapezfläche ab.", "Teile den Rest durch die ganze Trapezfläche."]],
        ["Wie lang ist die Seite [BC]?", "§≈6,45|cm", "Waagrecht: 11 − 5 − 6 · cos 65° = 3,46. Senkrecht: 5,44. Pythagoras: <span class=\"ueber\">BC</span> = 6,45", ["Fäll von C das Lot auf [AB]. Wie lang ist das Stück bis B?", "11 − 5 − 6 · cos 65°. Dann Pythagoras mit der Höhe."]],
        ["Wie lang ist der Umfang der Figur, die von [EB], [BC], [CD] und dem Bogen begrenzt wird?", "§≈23,25|cm", "5 + 6,45 + 5 + 6,81 ≈ 23,25", ["<span class=\"ueber\">EB</span> = 11 cm − 6 cm. Zähl alle vier Stücke zusammen."]],
      ],
    },

    // ---------- 5: Dreieck mit Kreis (mittel) ----------
    {
      titel: "Dreieck mit Kreis", min: 13,
      bild: "m2-6c.svg",
      alt: "Dreieck ABC mit AB = 9 cm, BC = 7 cm und AC = 8 cm. Ein Kreisbogen um B berührt die Seite AC in F.",
      info: "<b>Angabe:</b> Im Dreieck ABC gilt: <span class=\"ueber\">AB</span> = 9 cm, <span class=\"ueber\">BC</span> = 7 cm, <span class=\"ueber\">AC</span> = 8 cm. Der Kreis um B berührt die Seite [AC] im Punkt F.",
      aufgaben: [
        ["Wie groß ist der Winkel β?", "§≈58,41|°", "cos β = (9² + 7² − 8²) : (2 · 9 · 7) = 0,5238, also β = 58,41°", ["Alle drei Seiten sind bekannt: Kosinussatz nach cos β umstellen.", "8² = 9² + 7² − 2 · 9 · 7 · cos β"]],
        ["Wie groß ist der Winkel BAC?", "§≈48,19|°", "cos α = (9² + 8² − 7²) : (2 · 9 · 8) = 0,6667, also α = 48,19°", ["Dem Winkel bei A liegt [BC] gegenüber.", "7² = 9² + 8² − 2 · 9 · 8 · cos α"]],
        ["Wie groß ist der Flächeninhalt des Dreiecks?", "§≈26,83|cm²", "A = ½ · 9 · 7 · sin 58,41° = 26,83", ["A = ½ · a · c · sin β"]],
        ["Wie groß ist der Radius des Kreises?", "§≈6,71|cm", "[BF] ist die Höhe auf [AC]: 26,83 = ½ · 8 · r, also r = 6,71", ["Der Radius zum Berührpunkt steht senkrecht auf [AC]. Er ist also eine Höhe im Dreieck.", "Stell A = ½ · 8 · r nach r um."]],
        ["Wie viel Fläche des Dreiecks liegt außerhalb des Kreissektors?", "§≈3,89|cm²", "Sektor: 58,41 : 360 · 6,71² · π ≈ 22,94. Rest: 26,83 − 22,94 = 3,89", ["Berechne zuerst den Sektor mit dem Winkel β und dem Radius r."]],
      ],
    },

    // ---------- 6: Drachenviereck mit Sektor (mittel) ----------
    {
      titel: "Drachenviereck mit Sektor", min: 14,
      bild: "m2-6i.svg",
      alt: "Drachenviereck ABCD mit der Symmetrieachse AC = 10 cm, AB = AD = 6 cm und 80 Grad bei A. Um A ist ein Kreisbogen durch B und D gezeichnet.",
      info: "<b>Angabe:</b> [AC] ist die Symmetrieachse des Drachenvierecks ABCD. <span class=\"ueber\">AC</span> = 10 cm, <span class=\"ueber\">AB</span> = <span class=\"ueber\">AD</span> = 6 cm, Winkel BAD = 80°. Der Kreisbogen um A geht durch B und D.",
      aufgaben: [
        ["Wie lang ist die Seite [BC]?", "§≈6,64|cm", "Halber Winkel: 40°. <span class=\"ueber\">BC</span>² = 6² + 10² − 2 · 6 · 10 · cos 40° = 44,07, also <span class=\"ueber\">BC</span> = 6,64", ["Schau nur auf das Dreieck ABC. Der Winkel bei A ist dort halb so groß.", "Kosinussatz mit 6 cm, 10 cm und 40°"]],
        ["Wie lang ist die Diagonale [BD]?", "§≈7,71|cm", "Halbe Diagonale: 6 · sin 40° = 3,86. Verdoppelt: 7,71", ["Die Achse [AC] halbiert [BD] und steht senkrecht darauf.", "Im halben Dreieck ABD ist 6 cm die Hypotenuse."]],
        ["Wie groß ist der Flächeninhalt des Drachenvierecks?", "§≈38,57|cm²", "A = ½ · 10 · 7,71 ≈ 38,57", ["A = ½ · e · f"]],
        ["Wie groß ist der Winkel DCB?", "§≈71,03|°", "sin = 3,86 : 6,64, also halber Winkel 35,52° und ganzer Winkel 71,03°", ["Im rechtwinkligen Dreieck neben C ist [BC] die Hypotenuse und die halbe Diagonale die Gegenkathete.", "Zum Schluss verdoppeln."]],
        ["Wie groß ist der Flächeninhalt des Kreissektors?", "§≈25,13|cm²", "A = 80 : 360 · 6² · π = 8π = 25,13", ["A = φ : 360° · r²π mit φ = 80° und r = 6 cm"]],
        ["Wie viel Prozent des Drachenvierecks bedeckt der Sektor?", "§≈65,17|%", "25,13 : 38,57 ≈ 0,6517 = 65,17 %", ["Teile die Sektorfläche durch die Fläche des Drachenvierecks."]],
      ],
    },

    // ---------- 7: Zwei Diagonalen (mittel) ----------
    {
      titel: "Zwei Diagonalen", min: 13,
      bild: "m2-6j.svg",
      alt: "Parallelogramm ABCD mit AB = 9 cm, AD = 5 cm und 60 Grad bei A, dazu beide Diagonalen",
      info: "<b>Angabe:</b> Im Parallelogramm ABCD gilt: <span class=\"ueber\">AB</span> = 9 cm, <span class=\"ueber\">AD</span> = 5 cm, Winkel BAD = 60°.",
      aufgaben: [
        ["Wie hoch ist das Parallelogramm über [AB]?", "§≈4,33|cm", "h = 5 · sin 60° = 4,33", ["Fäll von D das Lot auf [AB]."]],
        ["Wie groß ist sein Flächeninhalt?", "§≈38,97|cm²", "A = 9 · 4,33 = 38,97. Genauer geht es mit A = 9 · 5 · sin 60°.", ["A = Grundlinie · Höhe"]],
        ["Wie lang ist die Diagonale [BD]?", "§≈7,81|cm", "<span class=\"ueber\">BD</span>² = 9² + 5² − 2 · 9 · 5 · cos 60° = 106 − 45 = 61, also <span class=\"ueber\">BD</span> = 7,81", ["Kosinussatz im Dreieck ABD"]],
        ["Wie groß ist der Winkel CBA?", "§120|°", "Nebeneinanderliegende Winkel im Parallelogramm ergeben zusammen 180°: 180° − 60° = 120°", ["[AD] und [BC] sind parallel."]],
        ["Wie lang ist die Diagonale [AC]?", "§≈12,29|cm", "Im Dreieck ABC: <span class=\"ueber\">AC</span>² = 9² + 5² − 2 · 9 · 5 · cos 120° = 106 + 45 = 151, also <span class=\"ueber\">AC</span> = 12,29", ["Kosinussatz im Dreieck ABC mit dem Winkel 120°", "cos 120° ist negativ. Minus mal minus wird plus."]],
        ["Unter welchem spitzen Winkel schneiden sich die Diagonalen?", "§≈54,30|°", "A = ½ · e · f · sin ε, also sin ε = 2 · 38,97 : (7,81 · 12,29) ≈ 0,8121 und ε = 54,30°", ["Du kennst den Flächeninhalt und beide Diagonalen.", "A = ½ · e · f · sin ε. Löse nach sin ε auf."]],
      ],
    },

    // ---------- 8: Ein geschickter Hilfspunkt (schwer) ----------
    {
      titel: "Ein geschickter Hilfspunkt", min: 13,
      bild: "m2-6h.svg",
      alt: "Dasselbe Trapez mit der gestrichelten Strecke FC. F liegt auf AB, und FC ist parallel zu AD.",
      info: "<b>Angabe:</b> Noch einmal das Trapez ABCD mit [AB] ∥ [CD], <span class=\"ueber\">AB</span> = 11 cm, <span class=\"ueber\">AD</span> = 6 cm, <span class=\"ueber\">CD</span> = 5 cm und 65° bei A. Der Punkt F liegt auf [AB], und [FC] ist parallel zu [AD].",
      aufgaben: [
        ["Wie lang ist [FB]?", "§6|cm", "AFCD ist ein Parallelogramm, also ist [AF] 5 cm lang. 11 − 5 = 6", ["AFCD ist ein Parallelogramm. Wie lang ist dann [AF]?"]],
        ["Welche Besonderheit hat das Dreieck FBC?", ["Es ist gleichseitig, weil alle Seiten 6 cm lang sind.", "*Es ist gleichschenklig, weil [FB] und [FC] beide 6 cm lang sind.", "Es ist rechtwinklig, weil [FC] die Höhe ist."], "[FC] ist so lang wie [AD], also 6 cm. [BC] ist mit 6,45 cm kürzer.", ["Wie lang ist [FC]? Denk an das Parallelogramm."]],
        ["Wie groß ist der Winkel CBA?", "§57,5|°", "Der Winkel BFC ist 65° groß (Stufenwinkel zu A). Die Basiswinkel sind gleich: (180° − 65°) : 2 = 57,5°", ["[FC] ist parallel zu [AD]. Wie groß ist dann der Winkel BFC?", "In einem gleichschenkligen Dreieck sind die Basiswinkel gleich groß."]],
        ["Wie groß ist der Winkel DCB?", "§122,5|°", "Die Winkel bei B und C ergeben zusammen 180°: 180° − 57,5° = 122,5°", ["[AB] und [CD] sind parallel."]],
        ["Wie lang ist die Diagonale [AC]?", "§≈9,29|cm", "Winkel ADC = 115°. <span class=\"ueber\">AC</span>² = 6² + 5² − 2 · 6 · 5 · cos 115° = 86,36, also <span class=\"ueber\">AC</span> = 9,29", ["Kosinussatz im Dreieck ACD. Wie groß ist der Winkel bei D?"]],
        ["Welchen Anteil an der Trapezfläche hat das Dreieck FBC?", "§37,5|%", "Dreieck: ½ · 6 · h = 3h. Trapez: ½ · (11 + 5) · h = 8h. 3 : 8 = 0,375 = 37,5 %", ["Schreib beide Flächen mit derselben Höhe h auf. Du musst h nicht ausrechnen."]],
      ],
    },

    // ---------- 9: Wie hoch ist der Berg? (schwer) ----------
    {
      titel: "Wie hoch ist der Berg?", min: 14,
      bild: "m2-6k.svg",
      alt: "Zwei Punkte A und B liegen 200 m auseinander auf dem Weg zu einem Berg. Von A sieht man den Gipfel S unter 35 Grad, von B unter 50 Grad.",
      info: "<b>Angabe:</b> Anna misst in A und in B, unter welchem Winkel sie den Gipfel S sieht. A und B liegen 200 m auseinander, und der Weg führt genau auf den Berg zu.",
      aufgaben: [
        ["Wie groß ist der Winkel ABS?", "§130|°", "Nebenwinkel zu 50°: 180° − 50° = 130°", ["Der Winkel liegt im Dreieck ABS bei B. Er ist der Nebenwinkel zu 50°."]],
        ["Wie groß ist der Winkel ASB?", "§15|°", "180° − 35° − 130° = 15°", ["Die Winkel im Dreieck ABS ergeben zusammen 180°."]],
        ["Wie weit ist es in gerader Linie von B zum Gipfel?", "§≈443,23|m", "Sinussatz: <span class=\"ueber\">BS</span> : sin 35° = 200 : sin 15°, also <span class=\"ueber\">BS</span> = 443,23", ["Der Seite [AB] liegt der Winkel 15° gegenüber. Damit hast du ein Paar für den Sinussatz."]],
        ["Wie hoch liegt der Gipfel über dem Weg?", "§≈339,53|m", "h = 443,23 · sin 50° = 339,53", ["Im rechtwinkligen Dreieck rechts ist [BS] die Hypotenuse."]],
        ["Wie weit ist es von B waagrecht bis unter den Gipfel?", "§≈284,90|m", "443,23 · cos 50° = 284,90", ["Gesucht ist die Ankathete zum Winkel 50°."]],
        ["Anna geht von B weiter auf den Berg zu, bis sie S unter 60° sieht. Wie weit geht sie?", "§≈88,87|m", "Dort sind es waagrecht noch 339,53 : tan 60° = 196,03. Also geht sie 284,90 − 196,03 = 88,87", ["Die Höhe bleibt gleich. Wie weit ist es waagrecht, wenn der Winkel 60° ist?", "tan 60° = h : Abstand"]],
      ],
    },

    // ---------- 10: Was bleibt in der Mitte? (schwer) ----------
    {
      titel: "Was bleibt in der Mitte?", min: 14,
      bild: "m2-6l.svg",
      alt: "Gleichseitiges Dreieck mit 8 cm Seitenlänge. Um jede Ecke ist ein Kreisbogen mit 4 cm Radius gezeichnet, in der Mitte bleibt ein kleines Stück frei.",
      info: "<b>Angabe:</b> Das Dreieck ABC ist gleichseitig mit 8 cm Seitenlänge. Um jede Ecke ist ein Kreis mit 4 cm Radius gezeichnet. Weiß bleibt nur das Stück in der Mitte.",
      aufgaben: [
        ["Wie hoch ist das Dreieck?", "§≈6,93|cm", "h = √(8² − 4²) = √48 = 6,93", ["Die Höhe halbiert die Grundlinie. Nimm den Satz des Pythagoras."]],
        ["Wie groß ist der Flächeninhalt des Dreiecks?", "§≈27,71|cm²", "A = ½ · 8 · 6,93 ≈ 27,71", ["A = ½ · Grundlinie · Höhe"]],
        ["Wie groß ist der Flächeninhalt aller drei Kreissektoren zusammen?", "§≈25,13|cm²", "Jeder Sektor hat 60°, alle drei zusammen 180°: ½ · 4² · π = 8π = 25,13", ["Wie groß ist jeder Winkel im gleichseitigen Dreieck?", "3 · 60° = 180°. Das ist ein halber Kreis."]],
        ["Wie viel Prozent des Dreiecks bleiben weiß?", "§≈9,31|%", "27,71 − 25,13 = 2,58. 2,58 : 27,71 = 0,0931, also 9,31 %. Rechne mit den genauen Werten weiter.", ["Dreieck minus alle Sektoren. Teile durch die Fläche des Dreiecks."]],
        ["Wie lang ist der Rand des weißen Stücks?", "§≈12,57|cm", "Drei Bögen mit je 60° sind ein halber Kreis: ½ · 2 · 4 · π = 4π = 12,57", ["Der Rand besteht aus drei Kreisbögen."]],
        ["Wie groß müsste der Radius sein, damit die Sektoren genau die halbe Dreiecksfläche bedecken?", "§≈2,97|cm", "½ · r² · π = ½ · 27,71, also r² = 27,71 : π = 8,82 und r = 2,97", ["Alle drei Sektoren zusammen haben den Flächeninhalt ½ · r²π.", "Setz das gleich der halben Dreiecksfläche und löse nach r auf."]],
      ],
    },
  ],
});
