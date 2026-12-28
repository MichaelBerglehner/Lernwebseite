# Mathematik II/III, Kachel 7: Teil B: Pyramide
from gemeinsam import *

GRAU = "#5b6469"


def zwischen(p, q, t):
    return p[0] + (q[0] - p[0]) * t, p[1] + (q[1] - p[1]) * t


# ---------- Bilder ----------
b_a = pyr("m2-7a", alt="Schrägbild der Pyramide ABCDS, die Grundfläche ist ein Drachenviereck")


def mit_p(f, A_, Bq, C, D, M, S):
    p = zwischen(C, S, 0.5)
    f.s(p, M, c=BLAU, w=3).p(*p, "P_n", 17, -3, BLAU)


b_b = pyr("m2-7b", mehr=mit_p, alt="Schrägbild der Pyramide mit einem Punkt Pn auf der Kante CS")


def quadratisch():
    s = lambda x, y, z=0: schraeg(x, y, z)  # noqa: E731
    A_, Bq, C, D, M, S = s(0, 0), s(9, 0), s(9, 9), s(0, 9), s(4.5, 4.5), s(4.5, 4.5, 11)
    f = Figur(-0.4, C[0] + 0.4, -0.4, S[1] + 0.2, 23, 28)
    f.s(A_, D, C, w=2.4, e=STRICH).s(D, S, w=2.4, e=STRICH).s(A_, C, w=2.2, e=STRICH, c=GRAU).s(D, Bq, w=2.2, e=STRICH, c=GRAU).s(M, S, w=2.4, e=STRICH, c=ROT)
    f.s(A_, Bq, C).s(A_, S, Bq).s(S, C)
    f.p(*A_, "A", -12, 14).p(*Bq, "B", 10, 18).p(*C, "C", 15, 4).p(*D, "D", -15, -2).p(*S, "S", 0, -11).p(*M, "M", 15, 14)
    f.t(4.5, 0, "9 cm", 15, dy=22).t(M[0], 3.6, "11 cm", 14, dx=-24)
    return f.bild("m2-7c", "Schrägbild einer Pyramide mit quadratischer Grundfläche: Seite 9 cm, Höhe 11 cm, die Spitze S liegt über dem Mittelpunkt M")


b_c = quadratisch()


def zelt():
    s = lambda x, y, z=0: schraeg(x, y, z, 28, 0.6)  # noqa: E731
    A_, Bq, F, D, C, G = s(0, 0), s(2.4, 0), s(1.2, 0, 1.6), s(0, 3), s(2.4, 3), s(1.2, 3, 1.6)
    f = Figur(-0.15, C[0] + 0.15, -0.2, G[1] + 0.05, 92, 26)
    f.s(Bq, C, G, F, zu=True, fill="#ffb45e").s(A_, Bq, F, zu=True, fill="#ffd9a0").s(A_, D, C, w=2.4, e=STRICH).s(D, G, w=2.4, e=STRICH)
    f.s(F, s(1.2, 0), w=2.4, e=STRICH, c=ROT).s(A_, G, w=2.6, e=STRICH, c=BLAU)
    f.p(*A_, "A", -13, 13).p(*Bq, "B", 12, 16).p(*C, "C", 15, 6).p(*D, "D", -13, -7).p(*F, "F", -12, -8).p(*G, "G", 14, -4)
    f.t(0.75, 0, "2,4 m", 15, dy=22).t(1.2, 0.25, "1,6 m", 15, dx=30).mass(Bq, C, "3 m", -0.17)
    return f.bild("m2-7d", "Schrägbild eines Zelts: ein liegendes Prisma mit dreieckiger Vorderseite, 2,4 m breit, 1,6 m hoch und 3 m lang. Die Strecke von der vorderen Ecke A zur hinteren Spitze G ist gestrichelt.")


b_zelt = zelt()


def dreiseitig():
    A_, M, S = (0, 0), (6, 0), (6, 9)
    Bq, C = schraeg(6, -4, 0), schraeg(6, 4, 0)
    f = Figur(-0.3, C[0] + 0.5, Bq[1], 9, 29, 30)
    f.s(Bq, S, C, zu=True, w=0.1, fill="#ffd21f44").s(A_, C, w=2.4, e=STRICH).s(A_, M, w=2.4, e=STRICH, c=GRAU).s(S, M, w=2.4, e=STRICH, c=ROT).s(Bq, C, w=2.4, e=STRICH)
    f.s(A_, Bq).s(A_, S, Bq).s(S, C)
    f.p(*A_, "A", -13, 6).p(*Bq, "B", 0, 21).p(*C, "C", 14, 2).p(*S, "S", 0, -10).p(*M, "M", 15, 10)
    return f.bild("m2-7e", "Schrägbild einer Pyramide ABCS mit dreieckiger Grundfläche. M halbiert BC, die Spitze S liegt über M.")


b_drei = dreiseitig()


b_x = pyr_schar("m2-7f", 12, 6, 10, 2.4, "Schrägbild der Pyramide ABCDS in Schwarz. In Blau eine veränderte Pyramide: Die Grundfläche ist nach links und rechts länger, die Spitze Sn liegt tiefer.")


def schnitt(f, A_, Bq, C, D, M, S):
    q = [zwischen(p, S, 0.5) for p in (A_, Bq, C, D)]
    f.s(*q, zu=True, c=BLAU, w=2.8, fill="#8ed6f888")
    m = zwischen(M, S, 0.5)
    f.s(M, m, c=ROT, w=3).p(*m, "", r=4).t(M[0], 2.3, "y", 18, ROT, dx=12)


b_schnitt = pyr("m2-7g", mehr=schnitt, alt="Pyramide ABCDS mit einer blauen Schnittfläche parallel zur Grundfläche in der Höhe y")


def flaeche(f, A_, Bq, C, D, M, S):
    f.s(Bq, C, S, zu=True, fill="#ffd21f77").s(M, Bq, c=GRAU, w=2.4, e=STRICH)


b_flaeche = pyr("m2-7h", mehr=flaeche, alt="Pyramide ABCDS, die Seitenfläche BCS ist gelb gefärbt")


def innen(f, A_, Bq, C, D, M, S):
    p, q = zwischen(A_, S, 1 / 3), zwischen(C, S, 1 / 3)
    f.s(p, q, M, zu=True, c=BLAU, w=3, fill="#8ed6f877").p(*p, "P_n", -17, -4, BLAU).p(*q, "Q_n", 18, -4, BLAU)


b_innen = pyr("m2-7i", AC=12, BD=8, h=12, AM=4, u=22, mehr=innen, alt="Pyramide ABCDS mit den Punkten Pn auf AS und Qn auf CS. Das Dreieck PnQnM ist blau gefärbt, PnQn ist parallel zu AC.")

# ---------- Rechnen ----------
hd = 4.5 * W(2)
ks = W(121 + 40.5)
ag = W(1.44 + 9 + 2.56)
zw = asin(1.6 / ag)
gl(zw, atan(1.6 / W(1.44 + 9)))
gl(2 * 1.92 + 2 * 2 * 3 + 7.2, 23.04)
bsc = 2 * atan(4 / 9)
gl(acos((2 * 97 - 64) / (2 * 97)), bsc)
vx = lambda x: (12 + 2 * x) * 6 / 2 * (10 - x) / 3  # noqa: E731
for x in (0, 1, 2, 3.5, 7):
    gl(vx(x), -2 * x * x + 8 * x + 120)
y10, y50 = 8 - 8 * W(0.1), 8 - 8 * 0.5 ** (1 / 3)
gl(40 * ((8 - y10) / 8) ** 2, 4), gl(((8 - y50) / 8) ** 3, 0.5)
BC9, BS9 = W(52), W(80)
w9 = acos((100 + 80 - 52) / (2 * 10 * BS9))
f9 = 0.5 * 10 * BS9 * sin(w9)
# Gegenprobe über das Kreuzprodukt: B(0|-4|0), C(6|0|0), S(0|0|8)
u_, v_ = (6, 4, 0), (0, 4, 8)
kr = (u_[1] * v_[2] - u_[2] * v_[1], u_[2] * v_[0] - u_[0] * v_[2], u_[0] * v_[1] - u_[1] * v_[0])
gl(math.hypot(*kr) / 2, f9)
d9 = 24 / BC9
n9 = atan(8 / d9)
gl(acos(24 / f9 * 0.5), n9)
gl(0.5 * W(32) * W(80 - 8), 24)

drache = f'<b>Angabe:</b> Die Grundfläche der Pyramide ABCDS ist das Drachenviereck ABCD mit der Symmetrieachse AC. {U("AC")} = 10 cm, {U("BD")} = 8 cm, {U("AM")} = 4 cm. Die Spitze S liegt senkrecht über M, {U("MS")} = 8 cm.'

kachel(
    "mathe-2-3/7-pyramide",
    titel="Teil B: Pyramide",
    bild="bilder/pruefung/k-m2-7.svg",
    info="Schrägbild, Winkel im Raum, Volumen mit x",
    material=TR,
    start="Bei der Pyramide geht es immer um rechtwinklige Dreiecke, die im Raum versteckt sind. Wenn du sie findest, ist der Rest wie in der Ebene.",
    wissen=dict(
        bild="m2-7a.svg",
        alt="Schrägbild der Pyramide ABCDS mit der Höhe MS",
        text=[
            "<b>Schrägbild:</b> Strecken nach hinten zeichnest du mit q verkürzt und unter dem Winkel ω. Alles auf der Achse und alles nach oben bleibt gleich lang.",
            "<b>Rechte Winkel finden:</b> Die Höhe [MS] steht auf jeder Strecke der Grundfläche senkrecht, die durch M geht. Zeichne dir das Dreieck einzeln heraus.",
            "<b>Volumen:</b> Pyramide V = ⅓ · G · h, Prisma V = G · h",
            "<b>Drachenviereck und Raute:</b> A = ½ · e · f",
            "<b>Verkleinern:</b> Werden alle Längen k-mal so lang, wird die Fläche k²-mal und das Volumen k³-mal so groß.",
        ],
    ),
    reihen=[
        A("Die Pyramide verstehen", 9, drache, [
            ["Im Schrägbild liegt [AC] auf der Schrägbildachse, q = 0,5 und ω = 45°. Wie lang zeichnest du [BD]?", "§4|cm", "[BD] verläuft nach hinten: 8 cm · 0,5 = 4 cm", ["Alles, was nach hinten geht, wird mit q = 0,5 verkürzt."]],
            ["Wie lang ist [MC]?", "§6|cm", "10 cm − 4 cm = 6 cm", ["[AM] und [MC] ergeben zusammen [AC]."]],
            ["Welches Dreieck ist rechtwinklig, weil [MS] die Höhe ist?", ["*Dreieck MCS mit dem rechten Winkel bei M", "Dreieck ACS mit dem rechten Winkel bei S", "Dreieck BCS mit dem rechten Winkel bei C"], "[MS] steht senkrecht auf der Grundfläche, also auch auf [MC].", ["Wo steht die Höhe auf?"]],
            ["Wie groß ist der Flächeninhalt der Grundfläche?", "§40|cm²", "A = ½ · 10 · 8 = 40", ["Drachenviereck: ½ · e · f"]],
            ["Wie groß ist das Volumen der Pyramide?", ca(320 / 3, "cm³"), f"V = ⅓ · 40 · 8 = {g2(320 / 3)}", ["V = ⅓ · G · h"]],
        ], b_a),
        A("Längen und Winkel", 9, f"<b>Angabe:</b> In der Pyramide ABCDS ist {U('MC')} = 6 cm, {U('AM')} = 4 cm, {U('BD')} = 8 cm und {U('MS')} = 8 cm. M halbiert [BD]. Runde auf zwei Stellen nach dem Komma.", [
            ["Wie lang ist die Kante [CS]?", "§10|cm", "√(6² + 8²) = √100 = 10", ["Satz des Pythagoras im Dreieck MCS"]],
            ["Wie groß ist der Winkel SCM?", ca(atan(8 / 6), "°"), f"tan = 8 : 6, also {g2(atan(8 / 6))}°", ["Der Winkel liegt bei C. Gegenkathete ist [MS], Ankathete ist [MC]."]],
            ["Wie lang ist die Kante [BS]?", ca(W(80), "cm"), f"{U('BM')} = 4 cm, also √(4² + 8²) = √80 = {g2(W(80))}", ["Im Dreieck BMS ist bei M ein rechter Winkel. [BM] ist halb so lang wie [BD]."]],
            ["Wie groß ist der Winkel MAS?", ca(atan(2), "°"), f"tan = 8 : 4 = 2, also {g2(atan(2))}°", ["Jetzt liegt der Winkel bei A. Ankathete ist [AM]."]],
            ["Welche Kante ist am steilsten?", ["*[AS]", "[CS]", "alle sind gleich steil"], f"[AS] hat {g2(atan(2))}° Steigungswinkel, [CS] nur {g2(atan(8 / 6))}°. Je näher der Fußpunkt an M liegt, desto steiler ist die Kante.", ["Vergleiche die beiden Winkel aus den letzten Schritten."]],
        ], b_a),
        A("Quadratische Pyramide", 9, "<b>Angabe:</b> Eine Pyramide hat als Grundfläche ein Quadrat mit 9 cm Seitenlänge. Die Spitze S liegt 11 cm senkrecht über dem Mittelpunkt M des Quadrats.", [
            ["Wie groß ist das Volumen?", "§297|cm³", "V = ⅓ · 81 · 11 = 297", ["V = ⅓ · G · h. Die Grundfläche ist ein Quadrat."]],
            ["Wie lang ist die Diagonale des Quadrats?", ca(2 * hd, "cm"), f"√(9² + 9²) = {g2(2 * hd)}", ["Pythagoras in einer Hälfte des Quadrats"]],
            ["Wie lang ist eine Seitenkante, zum Beispiel [AS]?", ca(ks, "cm"), f"{U('AM')} ist die halbe Diagonale: {g2(hd)}. Also √({g2(hd)}² + 11²) = {g2(ks)}", ["Du brauchst die halbe Diagonale und die Höhe."]],
            ["Welchen Winkel schließt eine Seitenkante mit der Grundfläche ein?", ca(atan(11 / hd), "°"), f"tan = 11 : {g2(hd)}, also {g2(atan(11 / hd))}°", ["Der Winkel liegt bei A im Dreieck AMS."]],
            ["Wie hoch ist eine Seitenfläche, gemessen von der Mitte einer Quadratseite bis S?", ca(W(4.5 ** 2 + 121), "cm"), f"Von M bis zur Seitenmitte sind es 4,5 cm: √(4,5² + 11²) = {g2(W(4.5 ** 2 + 121))}", ["Vom Mittelpunkt bis zur Mitte einer Seite sind es 4,5 cm."]],
        ], b_c),
        A("P wandert auf der Kante", 15, "", [], schritte=[
            dict(art="werkzeug", titel="P wandert auf der Kante", name="pyramide", info="Der Punkt P läuft auf der Kante [CS]. x ist die Länge der Strecke [CP]. Wann ist [MP] am kürzesten? Was passiert mit dem Volumen der Pyramide BCDP?", daten=dict(ac=10, bd=8, am=4, h=8, x=[0, 10, 5]), hilfe=["Beobachte die Länge [MP], während du den Regler von links nach rechts ziehst.", "Am kürzesten ist der Weg, wenn [MP] senkrecht auf [CS] steht."]),
            T(f"<b>Angabe:</b> Punkte P{N} liegen auf der Kante [CS] mit {U(f'CP{N}')} = x cm. Es gilt {U('CS')} = 10 cm, {U('MC')} = 6 cm, {U('MS')} = 8 cm und {U('BD')} = 8 cm.", [
                [f"Wie hoch liegt P{N} über der Grundfläche? Stell einen Term mit x auf.", "§term:0,8x", "sin C = 8 : 10 = 0,8. Also h = x · 0,8 = 0,8x", ["Der Winkel bei C ist immer derselbe. Wie groß ist sein Sinus?", "sin C = [MS] : [CS] = 8 : 10. Und h = x · sin C."]],
                [f"Das Dreieck BCD ist die Grundfläche der Pyramiden BCDP{N}. Wie groß ist sein Flächeninhalt?", "§24|cm²", "½ · 8 · 6 = 24", ["Grundlinie [BD], Höhe [MC]"]],
                [f"Stell das Volumen der Pyramiden BCDP{N} in Abhängigkeit von x auf.", "§term:6,4x", "V(x) = ⅓ · 24 · 0,8x = 6,4x", ["V = ⅓ · G · h mit G = 24 und h = 0,8x"]],
                ["Für welches x ist das Volumen 32 cm³ groß?", "§5", "6,4x = 32, also x = 5", ["Setz den Term gleich 32."]],
                ["Wie lang ist [MP] für x = 5?", "§5|cm", "Kosinussatz mit cos C = 6 : 10 = 0,6: √(6² + 5² − 2 · 6 · 5 · 0,6) = √25 = 5", ["Im Dreieck MCP kennst du 6 cm, 5 cm und den Winkel dazwischen.", "cos C = 6 : 10 = 0,6"]],
                [f"Für welches x ist [MP{N}] am kürzesten?", "§3,6", "Dann steht [MP] senkrecht auf [CS]. Im rechtwinkligen Dreieck MCP gilt x = 6 · cos C = 6 · 0,6 = 3,6", ["Der kürzeste Weg zu einer Strecke steht senkrecht darauf.", "x = 6 · cos C"]],
            ], b_b),
        ]),
        A("Das Zelt", 12, "<b>Angabe:</b> Ein Zelt ist 2,4 m breit, 1,6 m hoch und 3 m lang. Vorne und hinten ist es ein gleichschenkliges Dreieck. Auch der Boden besteht aus Stoff.", [
            ["Wie lang ist die schräge Kante [BF]?", "§2|m", "√(1,2² + 1,6²) = √4 = 2", ["Die Höhe halbiert die Breite. Wie lang sind die beiden Katheten?"]],
            ["Wie viele Kubikmeter Luft passen in das Zelt?", "§5,76|m³", "V = G · h = ½ · 2,4 · 1,6 · 3 = 5,76", ["Das Zelt ist ein liegendes Prisma. Die Grundfläche ist das Dreieck vorne."]],
            ["Wie viel Stoff steckt im Zelt mit Boden?", "§23,04|m²", "Zwei Dreiecke: 2 · 1,92 = 3,84. Zwei Dachflächen: 2 · 2 · 3 = 12. Boden: 2,4 · 3 = 7,2. Zusammen 23,04", ["Fünf Flächen: zwei Dreiecke und drei Rechtecke"]],
            ["Wie steil ist die Zeltwand? Gib den Winkel FBA an.", ca(atan(1.6 / 1.2), "°"), f"tan = 1,6 : 1,2, also {g2(atan(1.6 / 1.2))}°", ["Gegenkathete ist die Höhe, Ankathete die halbe Breite."]],
            ["Wie weit ist es von der vorderen Ecke A zur hinteren Spitze G?", ca(ag, "m"), f"Am Boden: 1,2² + 3² = 10,44. Das ist das Quadrat der Strecke am Boden. Dann nach oben: √(10,44 + 1,6²) = √13 = {g2(ag)}", ["Geh in zwei Schritten: zuerst am Boden bis unter G, dann nach oben.", "Am Boden sind die Katheten 1,2 m und 3 m."]],
            ["Welchen Winkel schließt [AG] mit dem Boden ein?", ca(zw, "°"), f"sin = 1,6 : {g2(ag)}, also {g2(zw)}°. Rechne mit √13 weiter.", ["Im zweiten Dreieck ist [AG] die Hypotenuse und die Zelthöhe die Gegenkathete."]],
        ], b_zelt),
        A("Eine dreiseitige Pyramide", 12, f"<b>Angabe:</b> Die Grundfläche der Pyramide ABCS ist das gleichschenklige Dreieck ABC mit der Basis {U('BC')} = 8 cm. M halbiert [BC], {U('AM')} = 6 cm. S liegt senkrecht über M, {U('MS')} = 9 cm.", [
            ["Wie groß ist das Volumen der Pyramide?", "§72|cm³", "G = ½ · 8 · 6 = 24. V = ⅓ · 24 · 9 = 72", ["Berechne zuerst die Grundfläche ABC."]],
            ["Wie groß ist der Winkel MAS?", ca(atan(1.5), "°"), f"tan = 9 : 6, also {g2(atan(1.5))}°", ["Im Dreieck AMS liegt der rechte Winkel bei M."]],
            ["Wie lang ist die Kante [AS]?", ca(W(117), "cm"), f"√(6² + 9²) = √117 = {g2(W(117))}", ["Satz des Pythagoras im Dreieck AMS"]],
            ["Wie lang ist die Kante [BS]?", ca(W(97), "cm"), f"√(4² + 9²) = √97 = {g2(W(97))}", ["M halbiert [BC]. Wie lang ist [BM]?"]],
            ["Wie groß ist der Winkel BSC?", ca(bsc, "°"), f"Halber Winkel: tan = 4 : 9, also {g2(bsc / 2)}°. Ganzer Winkel: {g2(bsc)}°", ["Das Dreieck BCS ist gleichschenklig. Halbiere es."]],
            ["Wie groß ist der Flächeninhalt der Seitenfläche BCS?", "§36|cm²", "½ · 8 · 9 = 36. [MS] ist auch in diesem Dreieck die Höhe.", ["Grundlinie [BC]. Welche Strecke ist die Höhe dazu?"]],
        ], b_drei),
        A("Die Pyramide verändert sich", 13, f"<b>Angabe:</b> Die Pyramide ABCDS hat eine Raute als Grundfläche. {U('AC')} = 12 cm, {U('BD')} = 6 cm, Höhe {U('MS')} = 10 cm. Jetzt wird [AC] auf beiden Seiten um x cm länger und die Höhe um x cm kürzer.", [
            ["Wie lang ist die neue Diagonale für x = 1?", "§14|cm", "Auf beiden Seiten kommt 1 cm dazu: 12 + 2 · 1 = 14", ["Verlängert wird links und rechts."]],
            ["Wie groß ist das Volumen für x = 1?", "§126|cm³", "G = ½ · 14 · 6 = 42, h = 9. V = ⅓ · 42 · 9 = 126", ["Grundfläche: ½ · 14 · 6. Die Höhe ist nur noch 9 cm."]],
            ["Stell das Volumen in Abhängigkeit von x auf und fasse zusammen.", "§term:-2x²+8x+120", "V(x) = ⅓ · ½ · (12 + 2x) · 6 · (10 − x) = (12 + 2x)(10 − x) = −2x² + 8x + 120", ["V = ⅓ · ½ · (12 + 2x) · 6 · (10 − x)", "⅓ · ½ · 6 = 1. Jetzt nur noch die Klammern ausmultiplizieren."]],
            ["Für welches x ist das Volumen am größten?", "§2", "x = −8 : (−4) = 2. Das Volumen ist dann 128 cm³ groß.", ["Wo liegt der Scheitel? x = −b : (2a)"]],
            ["Für x = 0 ist das Volumen 120 cm³. Für welches andere x ist es genauso groß?", "§4", "−2x² + 8x = 0, also x(−2x + 8) = 0 und x = 4", ["Setz den Term gleich 120. Dann kannst du x ausklammern."]],
            ["Welche Werte darf x haben?", ["*0 < x < 10", "0 < x < 12", "x > 0", "0 < x < 6"], "Die Höhe 10 − x muss größer als 0 sein, also x < 10.", ["Was passiert mit der Höhe, wenn x immer größer wird?"]],
        ], b_x),
        A("Quer durchgeschnitten", 13, "<b>Angabe:</b> Die Pyramide hat 40 cm² Grundfläche und ist 8 cm hoch. Sie wird parallel zur Grundfläche durchgeschnitten. Der Schnitt liegt y cm über der Grundfläche.", [
            ["Wie groß ist die Schnittfläche für y = 4?", "§10|cm²", "Auf halber Höhe sind alle Längen halb so groß, die Fläche also ein Viertel: 40 : 4 = 10", ["Auf halber Höhe sind alle Längen halb so groß. Und die Fläche?"]],
            ["Wie viel Prozent vom Volumen der großen Pyramide hat dann die kleine Pyramide über dem Schnitt?", "§12,5|%", "Längenfaktor 0,5, Volumenfaktor 0,5³ = 0,125 = 12,5 %", ["Das Volumen wächst mit k³."]],
            ["Wie groß ist das Volumen des unteren Teils?", ca(320 / 3 * 0.875, "cm³"), f"Ganze Pyramide: ⅓ · 40 · 8 = {g2(320 / 3)}. Davon bleiben 87,5 %: {g2(320 / 3 * 0.875)}", ["Berechne das Volumen der ganzen Pyramide. Wie viel Prozent davon liegen unter dem Schnitt?"]],
            ["In welcher Höhe y ist die Schnittfläche nur noch 10 % der Grundfläche?", ca(y10, "cm"), f"k² = 0,1, also k = √0,1 = {g4(W(0.1))}. Die kleine Pyramide ist 8 · k = {g2(8 * W(0.1))} hoch, also y = 8 − {g2(8 * W(0.1))} = {g2(y10)}", ["Die Fläche wächst mit k². Welches k gehört zu 10 %?", "8 · k ist die Höhe der kleinen Pyramide. Gefragt ist y."]],
            ["In welcher Höhe y musst du schneiden, damit beide Teile gleich viel Volumen haben?", ca(y50, "cm"), f"k³ = 0,5, also k = ³√0,5 = {g4(0.5 ** (1 / 3))}. Kleine Pyramide: 8 · k = {g2(8 - y50)}. y = 8 − {g2(8 - y50)} = {g2(y50)}", ["Die kleine Pyramide soll die Hälfte vom Volumen haben: k³ = 0,5"]],
        ], b_schnitt),
        A("Schräge Dreiecke im Raum", 14, f"<b>Angabe:</b> Wieder die Pyramide mit {U('AC')} = 10 cm, {U('BD')} = 8 cm, {U('AM')} = 4 cm und {U('MS')} = 8 cm. Die Kante [CS] ist 10 cm lang.", [
            ["Wie lang ist die Kante [BC]?", ca(BC9, "cm"), f"√(4² + 6²) = √52 = {g2(BC9)}", ["In der Grundfläche ist das Dreieck BMC bei M rechtwinklig."]],
            ["Wie lang ist die Kante [BS]?", ca(BS9, "cm"), f"√(4² + 8²) = √80 = {g2(BS9)}", ["Dreieck BMS mit dem rechten Winkel bei M"]],
            ["Wie groß ist der Winkel BSC?", ca(w9, "°"), f"cos ε = (10² + 80 − 52) : (2 · 10 · √80) = {g4(cos(w9))}, also ε = {g2(w9)}°", ["Im Dreieck BCS kennst du alle drei Seiten: Kosinussatz", "Dem Winkel bei S liegt [BC] gegenüber."]],
            ["Wie groß ist der Flächeninhalt der Seitenfläche BCS?", ca(f9, "cm²"), f"½ · 10 · {g2(BS9)} · sin {g2(w9)}° ≈ {g2(f9)}", ["½ · Seite · Seite · Sinus des Winkels dazwischen"]],
            ["Die Seitenfläche ABS ist 24 cm² groß. Wie groß ist die Oberfläche der ganzen Pyramide?", ca(40 + 48 + 2 * f9, "cm²"), f"40 + 2 · 24 + 2 · {g2(f9)} = {g2(40 + 48 + 2 * f9)}", ["Grundfläche und vier Seitenflächen. Je zwei davon sind gleich groß."]],
            ["Welchen Winkel schließt die Seitenfläche BCS mit der Grundfläche ein?", ca(n9, "°"), f"Abstand von M zu [BC]: 4 · 6 : {g2(BC9)} = {g2(d9)}. tan = 8 : {g2(d9)}, also {g2(n9)}°", ["Du brauchst den Abstand von M zu [BC]. Berechne die Fläche des Dreiecks BMC auf zwei Arten.", f"½ · 4 · 6 = ½ · {g2(BC9)} · d"]],
        ], b_flaeche),
        A("Pyramide in der Pyramide", 15, f"<b>Angabe:</b> Die Pyramide ABCDS hat eine 48 cm² große Grundfläche mit {U('AC')} = 12 cm und {U('BM')} = 4 cm. S liegt 12 cm über M. P{N} auf [AS] und Q{N} auf [CS] liegen beide x cm über der Grundfläche.", [
            [f"Wie lang ist [P{N}Q{N}] für x = 6?", "§6|cm", "Auf halber Höhe ist die Strecke halb so lang wie [AC], also 6 cm.", ["x = 6 ist genau die halbe Höhe."]],
            [f"Stell die Länge {U(f'P{N}Q{N}')} in Abhängigkeit von x auf.", "§term:12-x", f"Strahlensatz mit dem Zentrum S: {U(f'P{N}Q{N}')} : 12 = (12 − x) : 12, also 12 − x", ["Strahlensatz: Wie hoch ist das kleine Dreieck mit der Spitze S?", "(12 − x) : 12 = Länge : 12"]],
            [f"Stell den Flächeninhalt der Dreiecke P{N}Q{N}M in Abhängigkeit von x auf.", "§term:-0,5x²+6x", "½ · (12 − x) · x = −0,5x² + 6x", [f"Grundlinie [P{N}Q{N}]. M liegt x cm darunter."]],
            ["Wie groß ist dieser Flächeninhalt höchstens?", "§18|cm²", "x = −6 : (−1) = 6. A = −18 + 36 = 18", ["Such den Scheitel und setz den x-Wert ein."]],
            ["Das größte Dreieck PQM ist die Grundfläche einer Pyramide mit der Spitze B. Wie groß ist ihr Volumen?", "§24|cm³", "[BM] steht senkrecht auf der Ebene ACS, also ist die Höhe 4 cm: ⅓ · 18 · 4 = 24", ["Kipp die Pyramide in Gedanken. Welche Strecke steht senkrecht auf dem Dreieck PQM?"]],
            ["Wie viel Prozent vom Volumen der großen Pyramide sind das?", "§12,5|%", "Große Pyramide: ⅓ · 48 · 12 = 192. 24 : 192 = 0,125 = 12,5 %", ["Berechne das Volumen der großen Pyramide und teile."]],
        ], b_innen),
    ],
)
