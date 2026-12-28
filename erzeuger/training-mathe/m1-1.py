# Mathematik I, Kachel 1: Teil A: ohne Taschenrechner
from gemeinsam import *

# ---------- Bilder ----------
s3 = 2 * W(3)
f = Figur(-0.6, 7.1, -0.35, 3.75, u=62, rand=12)
f.s((0, 0), (2, 0), (0, s3), zu=True, fill="#eaf4fc").recht((0, 0), 0).winkel((2, 0), 120, 180, 0.5).winkel((0, s3), 270, 300, 0.75).t(1.3, 0.2, "60°", 16).t(0.27, 2.35, "30°", 16)
f.mass((2, 0), (0, 0), "1", ab=0.25, size=22).mass((0, 0), (0, s3), "√3", ab=0.36, size=22).mass((0, s3), (2, 0), "2", ab=0.27, size=22)
f.s((3.4, 0), (6.6, 0), (3.4, 3.2), zu=True, fill="#fff6d8").recht((3.4, 0), 0).winkel((6.6, 0), 135, 180, 0.62).winkel((3.4, 3.2), 270, 315, 0.62).t(5.62, 0.2, "45°", 16).t(3.72, 2.3, "45°", 16)
f.mass((6.6, 0), (3.4, 0), "1", ab=0.25, size=22).mass((3.4, 0), (3.4, 3.2), "1", ab=0.22, size=22).mass((3.4, 3.2), (6.6, 0), "√2", ab=0.32, size=22)
f.bild("m1-1a")
k = Koord(-4, 6, -3, 7, u=31)
k.s((-2, -1), (4, 1), (1, 6), zu=True, f="#cfe8f8").p(-2, -1, "A(−2 | −1)", -2, 22).p(4, 1, "B(4 | 1)", 26, 20).p(1, 6, "C(1 | 6)", 36, 2)
b_dreieck = k.bild("m1-1b", "Dreieck ABC im Koordinatensystem mit A(−2 | −1), B(4 | 1) und C(1 | 6)")
b_rad = baum("m1-1c", [("r", "1/4", [("r", "1/4"), ("b", "3/4")]), ("b", "3/4", [("r", "1/4"), ("b", "3/4")])], b=390, h=290, alt="Baumdiagramm: Zweimal drehen, jedes Mal rot mit der Wahrscheinlichkeit ein Viertel und blau mit drei Vierteln")
al = 72
b_ = 8 * sin(30) / sin(30 + al)
Bq = (b_ * cos(al), b_ * sin(al))
f = Figur(0, 8, 0, 5, u=38)
f.s((0, 0), (8, 0), Bq, zu=True, fill="#eaf6e4").winkel((0, 0), 0, al, 0.9, "α").winkel((8, 0), 150, 180, 1.5, "30°", nr=1.05).p(0, 0, "A", -8, 20).p(8, 0, "C", 8, 20).p(*Bq, "B_n", -2, -10).mass((8, 0), (0, 0), "8 cm", ab=0.5)
b_winkel = f.bild("m1-1d", "Dreieck mit den Ecken A, C und B n. AC ist 8 cm lang, der Winkel bei C misst 30°, der Winkel bei A heißt α.")
h_ = 3 * tan(50)
f = Figur(-3.4, 4.2, -0.4, 8, u=34)
f.s((-3, 0), (3, 0), (3, 4), (0, 4 + h_), (-3, 4), fill="#fff6d8", zu=True).s((-3, 4), (3, 4), w=2.4, e=STRICH)
achse(f, (0, -0.35), (0, 4 + h_ + 0.3)).winkel((-3, 4), 0, 50, 0.95, "α").t(-1.5, 0, "3 cm", 16, dy=18).t(3, 2, "4 cm", 16, dx=26, dy=5)
b_dreh = f.bild("m1-1e", "Achsenschnitt: ein Rechteck, 4 cm hoch, darauf ein gleichschenkliges Dreieck. Der Radius ist 3 cm, der Winkel zwischen Mantellinie und Kreisfläche heißt α.")
k = Koord(-3, 7, -3, 7, u=31)
k.s((-2, -2), (4, 0), (6, 6), (0, 4), zu=True, f="#fff0c8").s((-2, -2), (6, 6), c=BLAU, w=2.4, e=STRICH).s((4, 0), (0, 4), c=BLAU, w=2.4, e=STRICH)
k.p(-2, -2, "A", -12, 14).p(4, 0, "B", 14, 20).p(6, 6, "C", 14, -2).p(0, 4, "D", -14, -11).p(2, 2, "M", 17, 12)
b_raute = k.bild("m1-1f", "Raute ABCD im Koordinatensystem mit A(−2 | −2), B(4 | 0), C(6 | 6) und D(0 | 4), dazu die Diagonalen mit dem Schnittpunkt M")
f = Figur(-7, 8, -0.8, 7, u=28, rand=16)
f.s((-6, 0), (6, 0), (6, 6), (0, 0), (-6, 6), zu=True, fill="#cfe3f5").s((-6, 6), (6, 6), w=2.4, e=STRICH)
achse(f, (0, -0.8), (0, 7)).p(0, 0).p(0, 6, "M", 15, -8).t(3, 0, "6 cm", 16, dy=21).t(6, 3, "6 cm", 16, dx=30, dy=5).t(-3.4, 2.2, "s", 18, ORANGE, dx=-4)
b_zyl = f.bild("m1-1g", "Achsenschnitt: ein Zylinder, 6 cm Radius und 6 cm hoch. Von oben ist ein Kegel herausgebohrt, der mit seiner Spitze den Boden berührt.")
b_urne = baum("m1-1h", [("r", "?", [("r", "?"), ("b", "?")]), ("b", "?", [("r", "?"), ("b", "?")])], b=390, h=290, alt="Leeres Baumdiagramm für zweimal Ziehen, r für rot und b für blau")

# ---------- Probe ----------
gl((6 * 7 - 3 * 2) / 2, 18), gl(8 ** (2 / 3), 4), gl(log(2, 48) - log(2, 3), 4), gl(log(5, 0.04), -2), gl(9 ** 1.5, 27)
gl(sin(75), (W(6) + W(2)) / 4), gl(cos(2 * asin(0.6)), 0.28), gl(4 / 10 * 3 / 9, 2 / 15), gl(2 * 4 * 6 / 90, 8 / 15), gl(1 - 30 / 90, 2 / 3)
gl(216 - 72, 2 / 3 * 216), gl(36 + 72 + 6 * W(72), 36 * (3 + W(2)))

kachel(
    "mathe-1/1-ohne-taschenrechner",
    titel="Teil A: ohne Taschenrechner",
    bild="bilder/pruefung/k-m1-1.svg",
    info="Dreiecke, genaue Werte, Zufall, Winkel",
    material=PF,
    start="In Teil A geht es um schnelles, sicheres Rechnen: Flächen, besondere Winkel, Logarithmen und Wahrscheinlichkeiten. Alles ohne Taschenrechner.",
    wissen=dict(
        bild="m1-1a.svg",
        alt="Links ein halbes gleichseitiges Dreieck mit den Seiten 1, Wurzel 3 und 2 und den Winkeln 60° und 30°. Rechts ein halbes Quadrat mit den Seiten 1, 1 und Wurzel 2 und zwei Winkeln von 45°.",
        text=[
            "Aus diesen Dreiecken liest du ab: <b>sin 30° = ½</b>, <b>cos 30° = ½√3</b>, <b>sin 45° = ½√2</b>, <b>tan 45° = 1</b>, <b>tan 60° = √3</b>",
            "<b>sin (180° − φ) = sin φ</b> und <b>cos (180° − φ) = −cos φ</b>",
            f"<b>Fläche aus zwei Vektoren:</b> Ist {Vp('AB')} = {Vk('a', 'b')} und {Vp('AC')} = {Vk('c', 'd')}, dann gilt A = ½ · (a · d − c · b).",
            "<b>Logarithmus:</b> log₂ 8 = 3, weil 2³ = 8 ist.",
        ],
    ),
    reihen=[
        A("Dreieck mit Vektoren", 9, "Lies die Punkte ab und rechne. Ein Vektor ist immer Spitze minus Fuß.", [
            [f"Welche Koordinaten hat der Vektor {Vp('AB')}?", "§(6|2)", "4 − (−2) = 6 und 1 − (−1) = 2, also (6 | 2)", ["Spitze minus Fuß: Koordinaten von B minus Koordinaten von A"]],
            [f"Welche Koordinaten hat der Vektor {Vp('AC')}?", "§(3|7)", "1 − (−2) = 3 und 6 − (−1) = 7, also (3 | 7)", ["C minus A"]],
            ["Wie groß ist der Flächeninhalt des Dreiecks ABC?", "§18|FE", "A = ½ · (6 · 7 − 3 · 2) = ½ · 36 = 18", ["½ · (a · d − c · b) mit den Vektoren (6 | 2) und (3 | 7)"]],
            ["Welche Koordinaten hat der Schwerpunkt S?", "§(1|2)", "x: (−2 + 4 + 1) : 3 = 1 und y: (−1 + 1 + 6) : 3 = 2, also S(1 | 2)", ["Addiere die drei x-Koordinaten und teile durch 3. Bei y genauso."]],
            ["M ist der Mittelpunkt von [AB]. In welchem Verhältnis teilt S die Strecke [CM]?", ["1 : 1", "*2 : 1", "3 : 1", "3 : 2"], "Der Schwerpunkt teilt jede Seitenhalbierende von der Ecke aus im Verhältnis 2 : 1.", ["Der Schwerpunkt liegt näher an der Seite als an der Ecke."]],
            [f"Berechne das Skalarprodukt von {Vp('AB')} und {Vp('AC')}.", "§32", "6 · 3 + 2 · 7 = 32. Das ist nicht 0, also ist bei A kein rechter Winkel.", ["x mal x plus y mal y"]],
        ], b_dreieck),
        A("Genaue Werte", 9, "Denk an das halbe gleichseitige Dreieck und an das halbe Quadrat. Du findest beide unter „Das hilft dir“.", [
            ["Ein rechtwinkliges Dreieck hat eine 10 cm lange Hypotenuse und einen Winkel von 30°. Wie lang ist die Seite gegenüber von diesem Winkel?", "§5|cm", "10 cm · sin 30° = 10 cm · ½ = 5 cm", ["Gegenkathete = Hypotenuse · sin 30°"]],
            ["Wie hoch ist ein gleichseitiges Dreieck mit 6 cm Seitenlänge?", ["*3√3 cm", "6√3 cm", "3√2 cm", "3 cm"], "h = 6 cm · sin 60° = 6 cm · ½√3 = 3√3 cm", ["Die Höhe teilt das Dreieck in zwei Hälften mit den Winkeln 30° und 60°."]],
            ["Zwei Seiten eines Dreiecks sind 10 cm und 8 cm lang. Dazwischen liegt ein Winkel von 150°. Wie groß ist der Flächeninhalt?", "§20|cm²", "A = ½ · 10 · 8 · sin 150° = 40 · ½ = 20 cm²", ["A = ½ · b · c · sin α", "sin 150° = sin 30°"]],
            ["Für welche Winkel φ zwischen 0° und 180° gilt sin φ = ½? Gib beide an.", "§30;150|°", "sin 30° = ½ und sin (180° − 30°) = sin 150° = ½", ["Einen Winkel kennst du. Der andere ist 180° minus dieser Winkel."]],
            ["Für welchen Winkel φ zwischen 0° und 180° gilt cos φ = −½?", "§120|°", "cos 60° = ½, also cos (180° − 60°) = cos 120° = −½", ["Für welchen Winkel ist der Kosinus +½?"]],
            ["Berechne log₃ 81.", "§4", "3⁴ = 81, also log₃ 81 = 4", ["Drei hoch wie viel ist 81?"]],
            ["Löse die Gleichung 2<sup>x − 1</sup> = 32.", "§6", "32 = 2⁵, also x − 1 = 5 und x = 6", ["Schreib 32 als Potenz von 2."]],
        ]),
        A("Schloss und Glücksrad", 8, "", [], schritte=[
            T("<b>Angabe:</b> Ein Zahlenschloss hat vier Ringe mit den Ziffern 0 bis 9.", [
                ["Wie viele Einstellungen hat das Zahlenschloss?", "§10000", f"10 · 10 · 10 · 10 = {de(10000)}", ["Für jeden Ring gibt es 10 Möglichkeiten."]],
                ["Wie viele Einstellungen haben vier verschiedene Ziffern?", "§5040", "10 · 9 · 8 · 7 = 5040", ["Für den zweiten Ring bleiben nur noch 9 Ziffern übrig."]],
            ]),
            T("<b>Angabe:</b> Ein Glücksrad zeigt mit der Wahrscheinlichkeit ¼ rot (r), sonst blau (b). Es wird zweimal gedreht.", [
                ["Wie wahrscheinlich ist zweimal rot?", "§1/16", f"{B(1, 4)} · {B(1, 4)} = {B(1, 16)}", ["Entlang eines Pfades wird malgenommen."]],
                ["Wie wahrscheinlich ist genau einmal rot?", "§3/8", f"{B(1, 4)} · {B(3, 4)} + {B(3, 4)} · {B(1, 4)} = {B(6, 16)} = {B(3, 8)}", ["Es gibt zwei Pfade: rot blau und blau rot."]],
                ["Wie wahrscheinlich ist mindestens einmal rot?", "§7/16", f"1 − {B(3, 4)} · {B(3, 4)} = 1 − {B(9, 16)} = {B(7, 16)}", ["Das Gegenteil ist: zweimal blau."]],
            ], b_rad),
        ]),
        A("Potenzen und Logarithmen", 9, "Alles im Kopf. Schreib die Zahlen als Potenzen von 2, 3 oder 5.", [
            ["Berechne 8<sup>⅔</sup>.", "§4", "Zuerst die dritte Wurzel aus 8, das ist 2. Dann hoch 2: 2² = 4", ["Der Nenner 3 heißt: dritte Wurzel. Der Zähler 2 heißt: hoch 2."]],
            ["Berechne 16<sup>−½</sup>.", "§1/4", f"16<sup>½</sup> = 4. Das Minus im Exponenten heißt Kehrbruch: {B(1, 4)}", ["Hoch ½ heißt Wurzel. Ein Minus im Exponenten heißt Kehrbruch."]],
            ["Berechne log₂ 48 − log₂ 3.", "§4", "log₂ (48 : 3) = log₂ 16 = 4", ["Beim Abziehen werden die Zahlen im Logarithmus geteilt."]],
            ["Berechne log₅ 0,04.", "§-2", f"0,04 = {B(1, 25)} = 5⁻², also −2", ["0,04 = 4/100. Kürze und schreib den Bruch als Potenz von 5."]],
            ["Löse die Gleichung 9<sup>x</sup> = 27.", "§1,5", "3<sup>2x</sup> = 3³, also 2x = 3 und x = 1,5", ["9 und 27 sind beide Potenzen von 3."]],
            ["Vereinfache (a³)² : a⁻². Welcher Exponent steht dann bei a?", "§8", "a⁶ : a⁻² = a<sup>6 + 2</sup> = a⁸, der Exponent ist 8", ["Potenz hoch Potenz: Exponenten malnehmen. Geteilt: Exponenten abziehen.", "6 − (−2) = ?"]],
        ]),
        A("Die Raute", 9, "<b>Angabe:</b> A(−2 | −2), B(4 | 0), C(6 | 6) und D(0 | 4) sind die Ecken eines Vierecks.", [
            [f"{Vp('AB')} ist (6 | 2). Welche Koordinaten hat der Vektor {Vp('DC')}?", "§(6|2)", "6 − 0 = 6 und 6 − 4 = 2, also auch (6 | 2). Das Viereck ist mindestens ein Parallelogramm.", ["C minus D"]],
            ["Welche Koordinaten hat der Schnittpunkt M der Diagonalen?", "§(2|2)", "Mitte von [AC]: ((−2 + 6) : 2 | (−2 + 6) : 2) = (2 | 2)", ["Im Parallelogramm halbieren sich die Diagonalen."]],
            [f"Berechne das Skalarprodukt von {Vp('AC')} = (8 | 8) und {Vp('BD')} = (−4 | 4).", "§0", "8 · (−4) + 8 · 4 = 0", ["x mal x plus y mal y"]],
            ["Welches Viereck ist ABCD?", ["ein Rechteck", "*eine Raute", "ein Quadrat", "ein Drachenviereck, aber keine Raute"], "Die Diagonalen halbieren sich und stehen senkrecht aufeinander, sind aber verschieden lang. Also ist es eine Raute und kein Quadrat.", ["Das Skalarprodukt ist 0. Was heißt das für die Diagonalen?"]],
            ["Wie groß ist der Flächeninhalt?", "§32|FE", "e = 8√2 und f = 4√2. A = ½ · 8√2 · 4√2 = ½ · 32 · 2 = 32", ["A = ½ · e · f. Die Diagonalen sind 8√2 und 4√2 lang.", "√2 · √2 = 2"]],
            ["Wie lang ist eine Seite?", ["*2√10 LE", "√8 LE", "8 LE", "4√10 LE"], "√(6² + 2²) = √40 = √(4 · 10) = 2√10", [f"Wie lang ist der Vektor {Vp('AB')}?"]],
        ], b_raute),
        A("Ein Winkel, der sich ändert", 9, f"<b>Angabe:</b> In den Dreiecken AB{N}C ist {U('AC')} = 8 cm. Der Winkel bei C misst 30°, der Winkel bei A heißt α.", [
            [f"Wie groß ist der Winkel bei B{N}?", ["*150° − α", "180° − α", "30° + α", "60° − α"], "Winkelsumme: 180° − 30° − α = 150° − α", ["Alle drei Winkel ergeben zusammen 180°."]],
            ["sin (150° − α) ist dasselbe wie …", ["*sin (30° + α)", "cos (30° + α)", "−sin (30° + α)", "sin (60° + α)"], "sin (180° − x) = sin x mit x = 30° + α", ["180° − (150° − α) = ?"]],
            [f"Wie lang ist [B{N}C] in Abhängigkeit von α?", ["8 · sin 30° : sin α", "*8 · sin α : sin (30° + α)", "8 · sin (30° + α) : sin α", "8 · sin α : sin 30°"], f"Sinussatz: {U(f'B{N}C')} : sin α = 8 cm : sin (150° − α)", [f"[B{N}C] liegt gegenüber von α. Welche Seite liegt gegenüber von B{N}?"]],
            [f"Wie lang ist [AB{N}] in Abhängigkeit von α?", ["8 : sin (30° + α)", "4 · sin (30° + α)", "*4 : sin (30° + α)", "4 : sin α"], "8 · sin 30° : sin (30° + α) = 8 · ½ : sin (30° + α) = 4 : sin (30° + α)", [f"[AB{N}] liegt gegenüber von 30° und sin 30° = ½."]],
            [f"Für welchen Winkel α ist [AB{N}] am kürzesten?", "§60|°", f"4 : sin (30° + α) ist am kleinsten, wenn sin (30° + α) = 1 ist, also bei 30° + α = 90° und α = 60°. Dann ist {U(f'AB{N}')} = 4 cm.", ["Der Bruch wird klein, wenn der Nenner groß ist. Wie groß kann ein Sinus höchstens werden?"]],
        ], b_winkel),
        A("Drehkörper mit Winkel α", 8, "<b>Angabe:</b> Auf einem Zylinder sitzt ein Kegel. Beide haben den Radius 3 cm, der Zylinder ist 4 cm hoch. Der Winkel zwischen Mantellinie und Kreisfläche heißt α.", [
            ["Welches Volumen hat der Zylinder?", ["*36π cm³", "12π cm³", "24π cm³", "36 cm³"], "V = r² · π · h = 9 · π · 4 = 36π cm³", ["V = r² · π · h"]],
            ["Wie hoch ist der Kegel in Abhängigkeit von α?", ["3 · sin α cm", "*3 · tan α cm", "6 · tan α cm", "3 : tan α cm"], "tan α = h : 3 cm, also h = 3 · tan α cm", ["Such das rechtwinklige Dreieck mit der Kathete 3 cm."]],
            ["Welches Volumen hat der ganze Körper?", ["*9π · (4 + tan α) cm³", "36π · tan α cm³", "9π · (4 + 3 · tan α) cm³", "3π · (12 + tan α) cm³"], "36π + ⅓ · 9π · 3 · tan α = 36π + 9π · tan α = 9π · (4 + tan α)", ["Kegel: ⅓ · r² · π · h. Zähl beide Volumen zusammen und klammere 9π aus."]],
            ["Für α = 45° ist das Volumen ein Vielfaches von π. Welche Zahl steht vor π?", "§45", "9π · (4 + tan 45°) = 9π · 5 = 45π", ["tan 45° = 1"]],
            ["Für welchen Winkel α ist das Volumen 9π · (4 + √3) cm³?", "§60|°", "tan α = √3, also α = 60°", ["Vergleiche mit 9π · (4 + tan α)."]],
        ], b_dreh),
        A("Kegel aus dem Zylinder", 10, "<b>Angabe:</b> Ein Zylinder ist 6 cm hoch und hat 6 cm Radius. Von oben wird ein Kegel mit demselben Radius herausgebohrt, bis die Spitze den Boden erreicht.", [
            ["Das Volumen des Zylinders ist ein Vielfaches von π. Welche Zahl steht vor π?", "§216", "V = 6² · π · 6 = 216π cm³", ["V = r² · π · h"]],
            ["Welche Zahl steht beim herausgebohrten Kegel vor π?", "§72", "V = ⅓ · 216π = 72π cm³", ["Der Kegel hat dieselbe Grundfläche und dieselbe Höhe wie der Zylinder."]],
            ["Es bleiben 144π cm³ übrig. Welcher Körper hat dasselbe Volumen?", ["eine Kugel mit r = 6 cm", "*eine Halbkugel mit r = 6 cm", "ein Kegel mit r = 6 cm und h = 6 cm", "eine Halbkugel mit r = 3 cm"], "Halbkugel: ⅔ · 6³ · π = 144π cm³. Das hat schon Archimedes entdeckt.", ["Halbkugel: V = ⅔ · r³ · π"]],
            ["Wie lang ist die Mantellinie s des Kegels?", ["*6√2 cm", "12 cm", "6√3 cm", "3√2 cm"], "s² = 6² + 6² = 72, also s = √(36 · 2) = 6√2 cm", ["Radius und Höhe sind beide 6 cm lang. Das ist ein halbes Quadrat."]],
            ["Welche Oberfläche hat der Restkörper?", ["*36π · (3 + √2) cm²", "36π · (2 + √2) cm²", "108π cm²", "36√2 · π cm²"], "Boden 36π, Zylindermantel 72π, Kegelmantel 6 · π · 6√2 = 36√2 · π. Zusammen 36π · (3 + √2) cm²", ["Boden, Zylindermantel und innen der Kegelmantel", "2 · 6 · π · 6 = 72π und 6 · π · 6√2"]],
        ], b_zyl),
        A("Wie viele blaue Kugeln?", 11, "<b>Angabe:</b> In einer Urne liegen 4 rote (r) und n blaue (b) Kugeln. Zwei Kugeln werden ohne Zurücklegen gezogen.", [
            ["Wie wahrscheinlich ist es, dass die erste Kugel rot ist?", ["*4 : (n + 4)", "4 : n", "n : (n + 4)", "4 : (n + 3)"], "Es sind n + 4 Kugeln, 4 davon sind rot.", ["Wie viele Kugeln liegen insgesamt in der Urne?"]],
            ["Wie wahrscheinlich sind zwei rote Kugeln?", ["*12 : ((n + 4)(n + 3))", "16 : (n + 4)²", "12 : (n + 4)", "7 : (2n + 7)"], "4 : (n + 4) · 3 : (n + 3) = 12 : ((n + 4)(n + 3))", ["Beim zweiten Zug fehlt eine rote Kugel. Wie viele sind noch da?"]],
            [f"Zwei rote Kugeln kommen mit der Wahrscheinlichkeit {B(2, 15)}. Wie groß muss (n + 4)(n + 3) dann sein?", "§90", f"12 : 90 = {B(2, 15)}, also muss (n + 4)(n + 3) = 90 sein.", [f"Erweitere {B(2, 15)} so, dass im Zähler 12 steht."]],
            ["Wie viele blaue Kugeln sind in der Urne?", "§6", "(n + 4)(n + 3) = 90 = 10 · 9, also n = 6. Die zweite Lösung n = −13 passt nicht.", ["Welche zwei Zahlen, die nebeneinander liegen, ergeben mal genommen 90?"]],
            ["Wie wahrscheinlich sind jetzt zwei verschiedene Farben?", "§8/15", f"{B(4, 10)} · {B(6, 9)} + {B(6, 10)} · {B(4, 9)} = {B(48, 90)} = {B(8, 15)}", ["Es gibt zwei Pfade: rot blau und blau rot."]],
            ["Wie wahrscheinlich ist mindestens eine rote Kugel?", "§2/3", f"Gegenteil: zweimal blau, {B(6, 10)} · {B(5, 9)} = {B(1, 3)}. Also 1 − {B(1, 3)} = {B(2, 3)}", ["Rechne mit dem Gegenteil: zweimal blau"]],
        ], b_urne),
        A("Ohne Taschenrechner knobeln", 13, "Hier brauchst du mehr als einen Schritt.", [
            ["φ ist ein stumpfer Winkel mit sin φ = 0,6. Wie groß ist cos φ?", "§-0,8", "cos² φ = 1 − 0,36 = 0,64. Im stumpfen Bereich ist der Kosinus negativ: −0,8", ["sin² φ + cos² φ = 1", "Welches Vorzeichen hat der Kosinus zwischen 90° und 180°?"]],
            ["Es gilt cos 2φ = 1 − 2 · sin² φ. Wie groß ist cos 2φ, wenn sin φ = 0,6 ist?", "§0,28", "1 − 2 · 0,36 = 1 − 0,72 = 0,28", ["Setz sin φ = 0,6 ein. Quadriere zuerst."]],
            ["Vereinfache (sin φ + cos φ)² − 2 · sin φ · cos φ.", "§1", "sin² φ + 2 · sin φ · cos φ + cos² φ − 2 · sin φ · cos φ = sin² φ + cos² φ = 1", ["Binomische Formel: (a + b)² = a² + 2ab + b²"]],
            ["75° = 45° + 30°. Welcher Wert ist sin 75°?", ["*¼ · (√6 + √2)", "¼ · (√6 − √2)", "½ · (√2 + 1)", "½√3 + ½"], "sin 45° · cos 30° + cos 45° · sin 30° = ½√2 · ½√3 + ½√2 · ½ = ¼ · (√6 + √2)", ["sin (α + β) = sin α · cos β + cos α · sin β", "Setz die genauen Werte für 45° und 30° ein."]],
            ["Für welche Zahl x gilt log₂ (x − 1) = 3?", "§9", "x − 1 = 2³ = 8, also x = 9", ["Schreib die Gleichung als Potenz."]],
            ["Ein gleichseitiges Dreieck hat den Flächeninhalt 9√3 cm². Wie lang ist eine Seite?", "§6|cm", "A = ½ · a · a · sin 60° = ¼√3 · a², also a² = 36 und a = 6 cm", ["A = ½ · a · a · sin 60°"]],
        ]),
    ],
)
