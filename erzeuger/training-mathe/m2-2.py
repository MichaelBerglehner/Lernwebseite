# Mathematik II/III, Kachel 2: Teil A: Rechnen und Schätzen
from gemeinsam import *

# ---------- Bilder ----------


def mensch(x, y, h):
    "Erwachsener, h Pixel groß, steht auf y"
    k = h / 88
    q = lambda d: re.sub(r"-?\d+(\.\d+)?", lambda m: f"{float(m[0]) * k:.1f}", d)  # noqa: E731
    o = kreis(0, -78 * k, 12 * k, "#f2c49b", 3 * k ** 0.5) + P(q("M-12 -62H12Q18 -62 18 -54V-32H11V0H-11V-32H-18V-54Q-18 -62 -12 -62Z"), "#1766b0", 3 * k ** 0.5) + P(q("M0 -26V0"), "none", 2.4 * k ** 0.5)
    o += P(q("M-11 -81Q-10 -92 1 -92 11 -91 12 -81 6 -86 0 -85 -6 -85 -11 -81Z"), "#4a2f1d", 2 * k ** 0.5)
    return f'<g transform="translate({x} {y})">{o}</g>'


def silo():
    o = P("M0 330H440V362H0Z", "#d9c79c", 0) + P("M0 330H440", "none", 3)
    o += P("M250 64V322Q250 338 318 338T386 322V64", "#dfe8ee", 4) + '<ellipse cx="318" cy="64" rx="68" ry="18" fill="#c3d2dc" stroke="#11181b" stroke-width="4"/>' + "".join(P(f"M250 {y}Q250 {y + 16} 318 {y + 16}T386 {y}", "none", 2.4, "#8fa3b0") for y in (140, 220))
    return speicher("m2-2a", 440, 362, o + mensch(150, 336, 88), "Ein Erwachsener steht neben einem runden Silo. Der Silo ist etwa dreimal so hoch wie der Mensch.")


def tank():
    "Kugeltank: 1 m sind 24,4 Pixel, die Kugel hat 10 m Durchmesser"
    o = P("M0 316H470V350H0Z", "#cfe6c2", 0) + P("M0 316H470", "none", 3)
    o += "".join(P(f"M{x} 316L{x + d} 226", "none", 7, "#5b6469") for x, d in ((196, 14), (374, -14), (285, 0)))
    o += kreis(285, 172, 122, "#dfe8ee", 4) + P("M163 172Q163 204 285 204T407 172", "none", 2.4, "#8fa3b0") + P("M285 50Q225 60 225 172T285 294", "none", 2.4, "#8fa3b0") + P("M205 100Q230 74 262 68", "none", 7, "#fff")
    o += P("M112 316V262M88 316V262M88 270H112M88 284H112M88 298H112M88 312H112", "none", 0)
    return speicher("m2-2e", 470, 350, o + mensch(92, 318, 44), "Ein Erwachsener steht neben einem kugelförmigen Tank auf Stützen. Die Kugel ist mehr als fünfmal so hoch wie der Mensch.")


b_silo, b_tank = silo(), tank()
k = Koord(-4, 4, -3, 3, 40)
k.s((-3, 0), (0, -2), (3, 0), (0, 2), zu=True, f="#8ed6f855", c=BLAU).s((-3, 0), (3, 0), c=INK, w=2.2, e=STRICH).s((0, -2), (0, 2), c=INK, w=2.2, e=STRICH)
k.p(-3, 0, "A", -14, -8).p(0, -2, "B", 16, 12).p(3, 0, "C", 14, -10).p(0, 2, "D", 16, -4)
b_raute = k.bild("m2-2b", "Viereck ABCD im Koordinatensystem mit A(−3 | 0), B(0 | −2), C(3 | 0) und D(0 | 2)")
b_baum = baum("m2-2c", [("b", "3/5", [("b", "2/4"), ("r", "?")]), ("r", "2/5", [("b", "3/4"), ("r", "1/4")])], alt="Baumdiagramm: 3/5 blau und 2/5 rot, danach 2/4 blau und Fragezeichen rot sowie 3/4 blau und 1/4 rot")


def pyr(name, ACx=6, BDx=4, hx=5, w=45, q=0.5, alt="", fuss=0.4):
    "Schrägbild einer Pyramide über einem Drachenviereck mit AC auf der Achse"
    m = ACx * fuss
    A_, C = (0, 0), (ACx, 0)
    Bq, D = schraeg(m, -BDx / 2, 0, w, q), schraeg(m, BDx / 2, 0, w, q)
    M, S = (m, 0), (m, hx)
    f = Figur(min(0, Bq[0]), max(ACx, D[0]), Bq[1], hx, 40, 30)
    f.s(A_, D, C, w=2.4, e=STRICH).s(A_, C, w=2.4, e=STRICH).s(Bq, D, w=2.4, e=STRICH).s(S, M, w=2.4, e=STRICH, c=ROT).s(S, D, w=2.4, e=STRICH).s(A_, Bq, C).s(A_, S, Bq).s(S, C)
    f.p(*A_, "A", -13, 6).p(*Bq, "B", 0, 20).p(*C, "C", 13, 6).p(*D, "D", 14, -6).p(*S, "S", 0, -10).p(*M, "M", 14, 18)
    return f.bild(name, alt)


b_schraeg = pyr("m2-2d", alt="Schrägbild einer Pyramide mit der Diagonalen AC auf der Schrägbildachse und der Höhe MS")
f = Figur(-1, 6.2, -0.3, 4.6, u=52, rand=16)
f.s((-1, 0), (6.2, 0)).s((-0.45, 0), (-0.45, 4.6), (0, 4.6), (0, 0), zu=True, fill="#e8c9a0").s((3, 0), (0, 4), c="#b0702a", w=9).s((3, 0), (0, 4), c="#ffd9a0", w=4).recht((0, 0), 0)
f.t(1.5, 0, "3 m", 17, dy=-10).t(1.75, 2.15, "5 m", 17, dx=22).t(0, 2, "?", 20, dx=17)
b_leiter = f.bild("m2-2f", "Eine 5 Meter lange Leiter lehnt an einer Wand. Unten steht sie 3 Meter von der Wand entfernt.")

# ---------- Probe ----------
gl(3 / 5 * 2 / 4 + 3 / 5 * 2 / 4 + 2 / 5 * 3 / 4 + 2 / 5 * 1 / 4, 1), gl(4 / 3 * 3 * 125, 500), gl(4 * 25 * 3, 300), gl(3 * (17 - 4), 2 * 17 + 5), gl(56 / 0.7, 80)

kachel(
    "mathe-2-3/2-rechnen-und-schaetzen",
    titel="Teil A: Rechnen und Schätzen",
    bild="bilder/pruefung/k-m2-2.svg",
    info="Terme, Schätzaufgabe, Pythagoras, Raute, Baumdiagramm",
    material=PF,
    start="Teil A ist bunt gemischt: ein Term, eine Schätzaufgabe, eine kleine Begründung, ein Baumdiagramm. Hier kommt von allem etwas.",
    wissen=dict(
        text=[
            "<b>Schätzen:</b> Such im Bild etwas, dessen Größe du kennst. Ein Erwachsener ist etwa 1,8 m groß. Rechne mit einfachen Zahlen, zum Beispiel π ≈ 3. Schreib auf, wie du auf die Größen kommst.",
            "<b>Pythagoras:</b> Im rechtwinkligen Dreieck gilt a² + b² = c². Umgekehrt auch: Stimmt a² + b² = c², dann ist das Dreieck rechtwinklig.",
            "<b>Baumdiagramm:</b> Entlang eines Pfads multiplizieren, passende Pfade addieren. An jeder Verzweigung ergeben die Äste zusammen 1.",
            "<b>Raute:</b> Die Diagonalen halbieren sich und stehen senkrecht aufeinander. A = ½ · e · f",
            "<b>Schrägbild:</b> Strecken nach hinten zeichnest du unter dem Winkel ω und mit q verkürzt. Alles auf der Achse und alles nach oben bleibt gleich lang.",
            "<b>In der Prüfung:</b> Schreib jeden Zwischenschritt auf, auch dafür gibt es Punkte. Kommst du nicht weiter, nimm die nächste Aufgabe und komm am Ende zurück.",
        ],
    ),
    reihen=[
        A("Terme und Gleichungen", 9, "Alles ohne Taschenrechner. Achte auf Vorzeichen vor Klammern.", [
            ["Vereinfache: (x − 2)² − (x + 1)(x − 1)", "§term:-4x+5", "x² − 4x + 4 − (x² − 1) = x² − 4x + 4 − x² + 1 = −4x + 5", ["(x − 2)² = x² − 4x + 4 und (x + 1)(x − 1) = x² − 1", "Das Minus vor der Klammer dreht beide Vorzeichen um."]],
            ["Löse die Gleichung: 2(x − 3) = 5x + 9", "§-5", "2x − 6 = 5x + 9, also −3x = 15 und x = −5", ["Löse zuerst die Klammer auf. Bring dann alle x auf eine Seite."]],
            ["Löse die Gleichung: x² − 5x + 6 = 0. Gib beide Lösungen an.", "§2;3", "x = (5 ± √(25 − 24)) : 2 = (5 ± 1) : 2, also x = 3 oder x = 2", ["Setz a = 1, b = −5 und c = 6 in die Lösungsformel ein.", "Unter der Wurzel steht 25 − 24 = 1."]],
            ["Berechne: 3 · 10⁴ · 2 · 10⁻²", "§600", "3 · 2 · 10⁴⁻² = 6 · 10² = 600", ["Zahlen zusammen, Zehnerpotenzen zusammen: Exponenten addieren."]],
            ["Welche Zahl ist gleich √50 + √8?", ["*7√2", "√58", "10√2", "29"], "√50 = √(25 · 2) = 5√2 und √8 = √(4 · 2) = 2√2, zusammen 7√2.", ["Zieh aus 50 und aus 8 eine Quadratzahl heraus."]],
            ["Ein Preis steigt um 20 % und sinkt danach um 20 %. Wie viel Prozent vom alten Preis sind es am Ende?", "§96|%", "1,2 · 0,8 = 0,96, also 96 %. Der Preis ist etwas niedriger als am Anfang.", ["Rechne mit 100 €: Zuerst 20 % dazu, dann 20 % vom neuen Preis weg."]],
        ]),
        A("Rechtwinklig oder nicht?", 8, "", [], schritte=[
            T("Der Satz des Pythagoras gilt auch umgekehrt: Stimmt a² + b² = c², dann ist das Dreieck rechtwinklig.", [
                ["Ein Dreieck hat die Seiten 9 cm, 12 cm und 15 cm. Ist es rechtwinklig?", ["*ja, weil 9² + 12² = 15²", "ja, weil 9 + 12 > 15", "nein, weil 9 + 12 ≠ 15"], "81 + 144 = 225 = 15²", ["Quadriere alle drei Seiten."]],
                ["Ein Dreieck hat die Seiten 5 cm, 7 cm und 9 cm. Ist es rechtwinklig?", ["ja, weil 5² + 7² = 9²", "*nein, weil 5² + 7² ≠ 9²", "nein, weil 5 + 7 > 9"], "25 + 49 = 74, aber 9² = 81.", ["Vergleiche 5² + 7² mit 9²."]],
                ["Im Dreieck ABC gilt a² + b² = c². Wo liegt der rechte Winkel?", ["bei A", "bei B", "*bei C"], "Der rechte Winkel liegt der längsten Seite gegenüber. Gegenüber von c liegt C.", ["c ist die längste Seite. Welche Ecke liegt ihr gegenüber?"]],
                ["Ein Quadrat hat 5 cm lange Seiten. Wie lang ist seine Diagonale?", ["*5√2 cm", "10 cm", "√10 cm", "25 cm"], "d² = 5² + 5² = 50, also d = √50 = √(25 · 2) = 5√2 cm", ["Die Diagonale teilt das Quadrat in zwei rechtwinklige Dreiecke.", "√50 = √(25 · 2)"]],
            ]),
            T("Eine 5 m lange Leiter lehnt an der Wand. Unten steht sie 3 m von der Wand entfernt.", [
                ["Wie hoch reicht die Leiter?", "§4|m", "h² = 5² − 3² = 25 − 9 = 16, also h = 4 m", ["Die Leiter ist die Hypotenuse. Gesucht ist eine Kathete."]],
            ], b_leiter),
        ]),
        A("Baumdiagramm ergänzen", 9, "<b>Angabe:</b> In einer Schachtel liegen 3 blaue (b) und 2 rote (r) Stifte. Lea nimmt nacheinander zwei Stifte heraus und legt sie nicht zurück.", [
            ["Welche Wahrscheinlichkeit gehört an die Stelle des Fragezeichens?", "§1/2", "Ein blauer Stift ist weg. Von den 4 übrigen sind 2 rot: 2/4 = 1/2.", ["Nach dem ersten Zug sind noch 4 Stifte da. Wie viele davon sind rot?"]],
            ["Wie groß ist die Wahrscheinlichkeit, dass beide Stifte blau sind?", "§3/10", f"Entlang des Pfads multiplizieren: {B(3, 5)} · {B(2, 4)} = {B(6, 20)} = {B(3, 10)}", ["1. Pfadregel: Entlang eines Pfads wird multipliziert."]],
            ["Wie groß ist die Wahrscheinlichkeit für zwei verschiedene Farben?", "§3/5", f"b-r und r-b: {B(3, 5)} · {B(2, 4)} + {B(2, 5)} · {B(3, 4)} = {B(6, 20)} + {B(6, 20)} = {B(12, 20)} = {B(3, 5)}", ["Es gibt zwei Pfade: zuerst blau, dann rot. Und umgekehrt.", "2. Pfadregel: Die Wahrscheinlichkeiten der Pfade werden addiert."]],
            ["Wie groß ist die Wahrscheinlichkeit für zwei rote Stifte?", "§1/10", f"{B(2, 5)} · {B(1, 4)} = {B(2, 20)} = {B(1, 10)}. Probe: {B(3, 10)} + {B(6, 10)} + {B(1, 10)} = 1", ["Nimm den untersten Pfad im Baumdiagramm."]],
            ["Jetzt legt Lea den ersten Stift wieder zurück. Wie groß ist dann die Wahrscheinlichkeit für zwei blaue Stifte?", "§9/25", f"Beim zweiten Zug sind wieder alle 5 Stifte da: {B(3, 5)} · {B(3, 5)} = {B(9, 25)}", ["Wie viele Stifte liegen beim zweiten Zug in der Schachtel? Wie viele davon sind blau?"]],
        ], b_baum),
        A("Schätzen: der Silo", 9, "<b>Angabe:</b> Schätze, wie viele Liter in den Silo passen. Du musst zeigen, wie du auf die Größen kommst.", [
            ["Was nimmst du als Vergleich?", ["*den Erwachsenen, etwa 1,8 m groß", "den Erwachsenen, etwa 2,5 m groß", "die Bildbreite, etwa 1 m"], "Ein Erwachsener ist etwa 1,8 m groß. Das ist der Maßstab für das ganze Bild.", ["Von welcher Sache im Bild kennst du die Größe?"]],
            ["Der Silo ist etwa dreimal so hoch wie der Mensch. Wie hoch ist er ungefähr?", ["1,8 m", "3,6 m", "*5,4 m", "18 m"], "3 · 1,8 m = 5,4 m", ["Nimm die Größe des Menschen mal 3."]],
            ["Rechne mit gerundeten Werten: Radius 1,5 m, Höhe 5 m und π ≈ 3. Wie groß ist das Volumen?", "§33,75|m³", "V = r² · π · h ≈ 1,5² · 3 · 5 = 2,25 · 15 = 33,75", ["V = r² · π · h", "1,5² = 2,25. Dann mal 3 und mal 5."]],
            ["Runde auf 34 m³. Wie viele Liter sind das?", "§34000|Liter", "1 m³ = 1000 Liter, also 34 · 1000 = " + de(34000) + " Liter", ["In einen Würfel mit 1 m Kantenlänge passen 1000 Liter."]],
        ], b_silo),
        A("Begründen: Ist das eine Raute?", 8, "<b>Angabe:</b> Begründe, dass das Viereck ABCD eine Raute ist.", [
            ["Welche Begründung ist richtig und vollständig?", ["*Die Diagonalen halbieren sich und stehen senkrecht aufeinander.", "Die Diagonalen halbieren sich und sind gleich lang.", "Gegenüberliegende Seiten sind parallel.", "Alle Winkel sind gleich groß."], "Beide Diagonalen schneiden sich in (0 | 0), werden dort halbiert und liegen auf den Achsen, die senkrecht aufeinander stehen. Parallele Seiten allein reichen nicht, die hat jedes Parallelogramm.", ["Schau dir die gestrichelten Diagonalen an. Wo schneiden sie sich?"]],
            ["Wie groß ist der Flächeninhalt der Raute (in Flächeneinheiten)?", "§12", "A = ½ · e · f = ½ · 6 · 4 = 12", ["A = ½ · e · f mit den Längen der Diagonalen"]],
            ["Wie lang ist eine Seite der Raute?", ["*√13", "5", "√5", "6"], "Die halben Diagonalen sind 3 und 2 lang: √(3² + 2²) = √13", ["Eine Seite ist die Hypotenuse. Wie lang sind die beiden Katheten auf den Achsen?"]],
            ["D wandert auf der y-Achse nach (0 | 5). A, B und C bleiben. Welches Viereck entsteht?", ["eine Raute", "*ein Drachenviereck", "ein Trapez", "ein Parallelogramm"], "[AC] wird noch halbiert und die Diagonalen stehen senkrecht. [BD] wird aber nicht mehr halbiert.", ["Welche Diagonale wird jetzt nicht mehr halbiert?"]],
            ["Wann ist eine Raute sogar ein Quadrat?", ["Wenn alle Seiten gleich lang sind", "*Wenn sie einen rechten Winkel hat", "Wenn sich die Diagonalen halbieren"], "Gleich lange Seiten hat jede Raute. Mit einem rechten Winkel sind alle vier Winkel 90° groß.", ["Zwei der Antworten gelten für jede Raute."]],
        ], b_raute),
        A("Schrägbild zeichnen", 7, "<b>Angabe:</b> Zeichne ein Schrägbild der Pyramide ABCDS. [AC] liegt auf der Schrägbildachse, q = 0,5 und ω = 45°.", [
            ["Die Diagonale BD ist in Wirklichkeit 8 cm lang und verläuft nach hinten. Wie lang zeichnest du sie?", "§4|cm", "Strecken nach hinten werden mit q multipliziert: 8 cm · 0,5 = 4 cm", ["q sagt dir, wie stark Strecken nach hinten verkürzt werden."]],
            ["Unter welchem Winkel zur Schrägbildachse zeichnest du BD?", "§45|°", "Das ist der Winkel ω = 45°.", ["Wofür steht das ω in der Angabe?"]],
            ["M halbiert BD. Wie lang ist die Strecke von M nach D im Schrägbild?", "§2|cm", "In Wirklichkeit sind es 4 cm, gezeichnet 4 cm · 0,5 = 2 cm.", ["Halbiere zuerst die 8 cm. Auch diese Strecke geht nach hinten."]],
            ["Die Höhe MS ist 7 cm lang. Wie lang zeichnest du sie?", "§7|cm", "Strecken nach oben und Strecken auf der Schrägbildachse bleiben gleich lang, also 7 cm.", ["Geht die Höhe nach hinten oder nach oben?"]],
            ["Welche Kanten zeichnest du gestrichelt?", ["*die Kanten, die man von vorne nicht sieht", "alle Kanten der Grundfläche", "die Kanten zur Spitze"], "Verdeckte Kanten sind gestrichelt, hier [AD], [DC] und [DS].", ["Stell dir vor, die Pyramide ist aus Holz und steht vor dir."]],
        ], b_schraeg),
        A("Zehnerpotenzen und Prozent", 9, "Rechne im Kopf oder schriftlich. Schreib große und kleine Zahlen mit Zehnerpotenzen.", [
            ["Wie schreibt man 0,00047 mit einer Zehnerpotenz?", ["*4,7 · 10⁻⁴", "4,7 · 10⁻³", "47 · 10⁻⁴", "4,7 · 10⁴"], "Das Komma wandert 4 Stellen nach rechts: 0,00047 = 4,7 · 10⁻⁴", ["Wie viele Stellen muss das Komma wandern, bis 4,7 dasteht?"]],
            ["Ein Haar ist 8 · 10⁻⁵ m dick. Wie viele Millimeter sind das?", "§0,08|mm", "1 m = 10³ mm, also 8 · 10⁻⁵ · 10³ = 8 · 10⁻² = 0,08 mm", ["1 m hat 1000 mm, also 10³ mm.", "Exponenten addieren: −5 + 3 = −2"]],
            ["Licht legt in einer Sekunde etwa 3 · 10⁸ m zurück. Wie viele Kilometer sind das?", "§300000|km", f"1 km = 10³ m, also 3 · 10⁸⁻³ = 3 · 10⁵ = {de(300000)} km", ["Teile durch 1000, also durch 10³."]],
            ["25 % einer Zahl sind 15. Wie heißt die Zahl?", "§60", "25 % sind ein Viertel. Die ganze Zahl ist 4 · 15 = 60.", ["25 % ist der vierte Teil."]],
            ["Eine Jacke kostet mit 30 % Rabatt noch 56 €. Wie viel hat sie vorher gekostet?", "§80|€", "56 € sind 70 %. 10 % sind 8 €, also sind 100 % = 80 €.", ["56 € sind nicht 30 %, sondern der Rest: 70 %.", "Wie viel sind 10 %?"]],
            ["Welcher Bruch ist gleich 12,5 %?", "§1/8", f"12,5 % ist die Hälfte von 25 %, also die Hälfte von {B(1, 4)}: {B(1, 8)}", ["25 % = 1/4. Was ist die Hälfte davon?"]],
        ]),
        A("Schätzen: der Kugeltank", 12, "<b>Angabe:</b> In dem Kugeltank wird Gas gespeichert. Schätze, wie groß er ist. Rechne mit π ≈ 3.", [
            ["Der Mensch ist etwa 1,8 m groß. Welchen Durchmesser hat die Kugel ungefähr?", ["5 m", "*10 m", "20 m", "50 m"], "Der Mensch passt gut fünfmal übereinander neben die Kugel: 5,5 · 1,8 m ≈ 10 m", ["Miss im Bild: Wie oft passt der Mensch neben die Kugel?"]],
            ["Wie groß ist das Volumen der Kugel mit 10 m Durchmesser? Rechne mit π ≈ 3.", "§500|m³", "r = 5 m. V = ⁴⁄₃ · r³ · π ≈ ⁴⁄₃ · 125 · 3 = 4 · 125 = 500 m³", ["Gegeben ist der Durchmesser. Du brauchst den Radius.", "⁴⁄₃ · 3 = 4. Dann mal 5³."]],
            ["Wie viele Liter Gas passen hinein?", "§500000|Liter", f"1 m³ = 1000 Liter, also 500 · 1000 = {de(500000)} Liter", ["1 m³ = 1000 Liter"]],
            ["Ein Tankwagen fasst 25 m³. Wie viele Tankwagen füllen den Tank?", "§20", "500 : 25 = 20", ["Teile das Volumen des Tanks durch das Volumen eines Wagens."]],
            ["Der Tank wird neu gestrichen. Wie groß ist seine Oberfläche?", "§300|m²", "O = 4 · r² · π ≈ 4 · 25 · 3 = 300 m²", ["O = 4 · r² · π mit r = 5 m"]],
            ["1 Liter Farbe reicht für 6 m². Wie viele Liter Farbe braucht man?", "§50|Liter", "300 : 6 = 50", ["Teile die Oberfläche durch 6."]],
        ], b_tank),
        A("Formeln und Verhältnisse", 11, "Hier musst du eine Formel umstellen, vergleichen oder geschickt zählen.", [
            ["Der Radius eines Kreises wird verdoppelt. Auf das Wievielfache wächst sein Flächeninhalt?", "§4", "A = r² · π. Aus r wird 2r und aus r² wird (2r)² = 4r². Der Flächeninhalt ist 4-mal so groß.", ["Setz in A = r² · π für r den Term 2r ein."]],
            ["Ein Würfel hat 150 cm² Oberfläche. Wie lang ist eine Kante?", "§5|cm", "Ein Würfel hat 6 gleiche Quadrate: 150 : 6 = 25 cm². Also a = √25 = 5 cm", ["Wie viele Flächen hat ein Würfel? Wie groß ist eine davon?"]],
            ["Löse nach h auf: V = ⅓ · G · h. Was ist h?", ["*3V : G", "V : (3G)", "G : (3V)", "⅓ · V · G"], "Mal 3: 3V = G · h. Durch G: h = 3V : G", ["Multipliziere zuerst beide Seiten mit 3."]],
            ["Ein Zylinder und ein Kegel haben dieselbe Grundfläche und dasselbe Volumen. Der Zylinder ist 4 cm hoch. Wie hoch ist der Kegel?", "§12|cm", "⅓ · G · h = G · 4, also h = 3 · 4 = 12 cm", ["Ein Kegel hat bei gleicher Höhe nur ein Drittel vom Volumen des Zylinders."]],
            ["Eine Kugel und ein Zylinder haben beide den Radius r. Der Zylinder ist 2r hoch. Welcher Bruchteil vom Zylindervolumen ist die Kugel?", "§2/3", f"Zylinder: r²π · 2r = 2πr³. Kugel: ⁴⁄₃ · πr³. Geteilt: {B(4, 3)} : 2 = {B(2, 3)}", ["Stell beide Volumenformeln auf und teile."]],
            ["Wie viele zweistellige Zahlen kannst du aus den Ziffern 1, 2, 3, 4 und 5 bilden, wenn keine Ziffer doppelt vorkommt?", "§20", "Für die erste Stelle gibt es 5 Möglichkeiten, für die zweite noch 4: 5 · 4 = 20", ["Wie viele Möglichkeiten hast du für die erste Ziffer? Wie viele bleiben für die zweite?"]],
        ]),
        A("Wo steckt der Fehler?", 11, "Jede Rechnung enthält einen typischen Fehler. Finde ihn und verbessere ihn.", [
            ["Lena rechnet so:<br>(1) 3(x − 4) = 2x + 5<br>(2) 3x − 4 = 2x + 5<br>(3) x = 9<br>In welcher Zeile steckt der erste Fehler?", ["Zeile 1", "*Zeile 2", "Zeile 3"], "Beim Auflösen der Klammer muss auch die 4 mit 3 multipliziert werden: 3x − 12", ["Vergleiche jede Zeile mit der Zeile davor."]],
            ["Wie lautet die richtige Lösung von 3(x − 4) = 2x + 5?", "§17", "3x − 12 = 2x + 5, also x = 17", ["Löse die Klammer richtig auf: 3x − 12"]],
            ["Tim schreibt: (x + 5)² = x² + 25. Was fehlt auf der rechten Seite?", ["*10x", "5x", "10", "nichts, es stimmt"], "(x + 5)² = x² + 2 · 5 · x + 25 = x² + 10x + 25", ["Probier es mit x = 1 aus: Stimmt 36 = 26?"]],
            ["Ein Kreis hat 10 cm Durchmesser. Mia rechnet A = 10² · π. Welche Zahl gehört richtig vor das π?", "§25", "Mia hat den Durchmesser eingesetzt. Mit r = 5 cm gilt A = 5² · π = 25π cm².", ["In der Formel steht der Radius."]],
            ["Ben sagt: Zweimal 10 % Rabatt sind zusammen 20 %. Wie viel Prozent Rabatt sind es wirklich?", "§19|%", "0,9 · 0,9 = 0,81. Es bleiben 81 %, der Rabatt ist also 19 %.", ["Rechne mit 100 €. Der zweite Rabatt gilt für den schon kleineren Preis."]],
            ["Aylin rechnet √(9 + 16) = 3 + 4 = 7. Was ist das richtige Ergebnis?", "§5", "Zuerst addieren, dann die Wurzel ziehen: √25 = 5", ["Was steht unter der Wurzel, wenn du zuerst addierst?"]],
        ]),
    ],
)
