"""Ton für Modul 2.8.3 (Sei kein Frosch!): Stimmen, Geräusche und Musik. Alles ist ausgerechnet, nichts aufgenommen und nichts
fremd. Deshalb darf die Klasse jede Datei frei benutzen.

Aufruf im Ordner der Webseite: python3 erzeuger/klang-2-8-3.py              alles
                               python3 erzeuger/klang-2-8-3.py brunnen      nur diese Dateien

Ergebnis:
  medien/film/<klipp>.mp3        Ton zu den Klipps aus js/film/klipps.js
  medien/film/ansage.mp3 …       Aufnahmen für das Tonstudio
  medien/film/musik-….mp3        sechs Musikstücke, medien/film/g-….mp3 Geräusche
  js/film/klangdaten.js          wann welches Wort zu hören ist

Die Stimmen: Eine kleine Sprachsynthese setzt Laute aneinander. Jeder Vokal hat drei Formanten, das sind Frequenzen, die der
Mund verstärkt. Die Laute stehen in LAUTE, die Sätze in der Schreibweise von SAMPA, zum Beispiel „f R O S“ für Frosch.
Braucht ffmpeg mit libmp3lame."""

import json
import subprocess
import sys
from pathlib import Path

import numpy as np
from scipy.signal import butter, sosfilt, sosfiltfilt

SR = 44100
ZIEL = Path("medien/film")
nur = sys.argv[1:]
wuerfel = np.random.default_rng(283)


# ================= Werkzeuge =================
def n(s):
    return int(round(s * SR))


def zeit(s):
    return np.arange(n(s)) / SR


def rausch(s):
    return wuerfel.standard_normal(n(s))


def band(x, a, b, ordnung=2):
    a, b = max(20, a), min(SR / 2 - 200, b)
    return sosfilt(butter(ordnung, [a, b], "band", fs=SR, output="sos"), x)


def tief(x, f, ordnung=2):
    return sosfilt(butter(ordnung, f, "low", fs=SR, output="sos"), x)


def hoch(x, f, ordnung=2):
    return sosfilt(butter(ordnung, f, "high", fs=SR, output="sos"), x)


def huelle(s, auf=0.01, ab=0.05):
    t = zeit(s)
    return np.minimum(1, t / max(auf, 1e-4)) * np.minimum(1, (s - t) / max(ab, 1e-4))


def abkling(s, tau):
    t = zeit(s)
    return np.exp(-t / tau) * np.minimum(1, t / 0.002)


def dazu(ziel, x, ab, laut=1.0):
    i = n(ab)
    if i >= len(ziel):
        return ziel
    x = x[: len(ziel) - i]
    ziel[i : i + len(x)] += x * laut
    return ziel


def norm(x, spitze=0.7):
    return x / max(1e-9, np.max(np.abs(x))) * spitze


def sanft(x):
    return np.tanh(x * 1.1) / np.tanh(1.1)


# ================= Stimme =================
# Vokale und klingende Laute: F1, F2, F3, Dauer in ms, Lautstärke
LAUTE = {
    "a": (750, 1250, 2500, 95, 1),
    "a:": (760, 1230, 2500, 190, 1),
    "e:": (400, 2200, 2850, 180, 0.9),
    "E": (560, 1850, 2600, 95, 0.95),
    "E:": (590, 1780, 2550, 330, 1),
    "@": (470, 1500, 2500, 60, 0.7),
    "i:": (300, 2300, 3000, 170, 0.8),
    "I": (380, 2050, 2750, 80, 0.85),
    "o:": (410, 800, 2600, 185, 0.95),
    "O": (570, 1000, 2600, 95, 1),
    "u:": (320, 760, 2500, 170, 0.85),
    "U": (400, 950, 2500, 80, 0.85),
    "y:": (310, 1700, 2300, 165, 0.8),
    "9": (520, 1500, 2350, 100, 0.95),
    "6": (620, 1300, 2500, 75, 0.75),
    "m": (280, 1000, 2200, 75, 0.34),
    "n": (280, 1650, 2600, 65, 0.34),
    "l": (360, 1300, 2750, 60, 0.5),
    "R": (460, 1150, 2350, 62, 0.42),
    "j": (290, 2200, 2900, 60, 0.55),
    "v": (300, 1000, 2300, 55, 0.3),
}
ZWEI = {"aI": ("a", "I"), "aU": ("a", "U"), "OY": ("O", "I")}
# Rauschen: von, bis (Hz), Dauer, Lautstärke, stimmhaft
REIB = {
    "f": (1500, 8500, 85, 0.1, 0),
    "s": (4800, 9500, 95, 0.2, 0),
    "z": (4800, 9500, 70, 0.1, 0.25),
    "S": (2100, 6200, 110, 0.24, 0),
    "C": (3000, 6500, 90, 0.14, 0),
    "x": (1100, 3200, 95, 0.17, 0),
    "h": (700, 2800, 55, 0.09, 0),
}
# Verschlusslaute: Ort von F2 und F3, Knall von bis, Dauer der Pause, Knall laut, stimmhaft
KNALL = {
    "p": (900, 2200, 500, 1800, 60, 0.3, 0),
    "b": (900, 2200, 400, 1400, 45, 0.16, 1),
    "t": (1750, 2700, 3000, 7000, 60, 0.3, 0),
    "d": (1750, 2700, 2500, 5500, 42, 0.16, 1),
    "k": (2000, 2450, 1500, 3400, 62, 0.34, 0),
    "g": (2000, 2450, 1300, 2800, 45, 0.18, 1),
}


def sprich(saetze, f0=230, mund=1.3, quak=0.3, tempo=1.0, melodie=0.14):
    """saetze: Liste aus Wörtern (Text, Laute) und Pausen (Zahl in Sekunden). Ergebnis: Ton und Zeiten der Wörter"""
    teile, woerter, t = [], [], 0.0
    for w in saetze:
        if isinstance(w, (int, float)):
            teile.append(("pause", w * 1000))
            t += w
            continue
        text, laute, *o = w
        o = o[0] if o else {}
        ab = t
        for z in laute.split():
            lang = o.get("lang", 1) / tempo
            for y in ZWEI.get(z, (z,)):
                if y in LAUTE:
                    f1, f2, f3, d, a = LAUTE[y]
                    d = d * lang * (0.8 if z in ZWEI else 1)
                    teile.append(("klang", d, (f1, f2, f3), a, o.get("hoch", 0)))
                elif y in REIB:
                    d = REIB[y][2] / tempo
                    teile.append(("reib", d, y))
                else:
                    d = (KNALL[y][4] + 32) / tempo
                    teile.append(("knall", d, y))
                t += d / 1000
        woerter.append(
            {"t": text, "von": round(ab, 3), "bis": round(t, 3), **({"art": o["art"]} if "art" in o else {})}
        )
    gesamt = n(t + 0.06)
    # Verlauf von Formanten, Lautstärke und Tonhöhe
    F = np.full((3, gesamt), np.nan)
    A = np.zeros(gesamt)
    H = np.zeros(gesamt)
    R_ = np.zeros(gesamt)
    i = 0
    for k, e in enumerate(teile):
        d = n(e[1] / 1000)
        s = slice(i, min(gesamt, i + d))
        m = s.stop - s.start
        if e[0] == "klang":
            for j in range(3):
                F[j, s] = e[2][j]
            A[s] = e[3]
            H[s] = e[4]
        elif e[0] == "reib":
            a, b, _, laut, stimme = REIB[e[2]]
            R_[s] += (
                band(wuerfel.standard_normal(m + 400), a * min(mund, 1.15), b)[400:]
                * laut
                * np.sin(np.linspace(0, np.pi, m)) ** 0.5
            )
            A[s] = stimme
        elif e[0] == "knall":
            f2, f3, a, b, _, laut, stimme = KNALL[e[2]]
            zu = int(m * KNALL[e[2]][4] / (KNALL[e[2]][4] + 32))
            kn = m - zu
            A[i : i + zu] = 0.07 * stimme
            R_[i + zu : i + m] += (
                band(wuerfel.standard_normal(kn + 400), a * min(mund, 1.15), b)[400:]
                * laut
                * np.exp(-np.arange(kn) / n(0.009 if stimme else 0.016))
            )
            A[i + zu : i + m] = 0.25 * stimme
            for j, f in enumerate((260, f2, f3)):
                F[j, i + zu : i + m] = f
        i += d
    glatt = lambda x, ms: np.convolve(
        x, np.hanning(n(ms / 1000)) / np.hanning(n(ms / 1000)).sum(), "same"
    )  # noqa: E731
    for j in range(3):  # Lücken füllen, dann verschleifen
        ok = ~np.isnan(F[j])
        F[j] = np.interp(np.arange(gesamt), np.flatnonzero(ok), F[j][ok]) if ok.any() else 500
        F[j] = glatt(np.pad(F[j], n(0.03), "edge"), 46)[n(0.03) : n(0.03) + gesamt] * mund
    A = glatt(A, 24)
    u = np.arange(gesamt) / gesamt
    hoehe = f0 * (1 + melodie * (0.9 - 1.9 * u)) * 2 ** (glatt(H, 90) / 12)
    hoehe *= 1 + 0.012 * np.sin(2 * np.pi * 5.3 * np.arange(gesamt) / SR)
    phase = 2 * np.pi * np.cumsum(hoehe) / SR
    y = np.zeros(gesamt)
    g, bb = (1, 0.62, 0.34), (95, 125, 190)
    for k in range(1, int(7500 / f0)):
        fk = k * hoehe
        env = sum(g[j] / (1 + ((fk - F[j]) / (bb[j] * mund)) ** 2) for j in range(3)) + 0.012
        y += np.sin(k * phase + 0.4 * k * k) * env * k**-0.55 * (fk < 9000)
    t_ = np.arange(gesamt) / SR
    y *= A * (1 + quak * np.sign(np.sin(2 * np.pi * 27 * t_)) * 0.6 + quak * 0.4 * np.sin(2 * np.pi * 54 * t_))
    y = norm(y, 0.62) + R_ * 1.15
    return sanft(y), woerter


FROSCH = dict(f0=165, mund=1.12, quak=0.45)  # Axel im Kostüm
PAULA = dict(f0=245, mund=1.3, quak=0.22)
GRAZIA = dict(f0=300, mund=1.22, quak=0.0, melodie=0.25)
ANKE = dict(f0=120, mund=1.0, quak=0.7)


# ================= Geräusche =================
def g_klappe():
    y = np.zeros(n(0.35))
    for ab, k in ((0, 1), (0.011, 0.6)):
        dazu(y, band(rausch(0.12), 900, 5200) * abkling(0.12, 0.014), ab, 1.1 * k)
        dazu(y, np.sin(2 * np.pi * 420 * zeit(0.12)) * abkling(0.12, 0.02), ab, 0.7 * k)
    return norm(y, 0.9)


def blase(f=420, s=0.09, mehr=2.2):
    t = zeit(s)
    return np.sin(2 * np.pi * f * (t + (mehr - 1) * t * t / (2 * s))) * huelle(s, 0.006, 0.05)


def g_platsch():
    y = np.zeros(n(1.3))
    x = rausch(0.7)
    dazu(y, band(x, 500, 5200) * abkling(0.7, 0.11), 0, 0.9)
    dazu(y, band(rausch(0.9), 250, 1400) * abkling(0.9, 0.22), 0.03, 0.9)
    dazu(y, np.sin(2 * np.pi * (150 * zeit(0.25) - 130 * zeit(0.25) ** 2)) * abkling(0.25, 0.07), 0, 0.5)
    for i in range(11):
        dazu(
            y,
            blase(wuerfel.uniform(350, 900), wuerfel.uniform(0.04, 0.09)),
            0.16 + i * 0.075 + wuerfel.uniform(0, 0.04),
            0.2,
        )
    return norm(y, 0.85)


def g_blubb(s=3.6):
    y = np.zeros(n(s))
    for i in range(10):
        dazu(
            y,
            blase(wuerfel.uniform(260, 520), wuerfel.uniform(0.08, 0.16), 2.6),
            0.5 + i * 0.3 + wuerfel.uniform(0, 0.1),
            0.5,
        )
    return norm(y, 0.5)


def g_klopfen():
    y = np.zeros(n(1.1))
    for i in range(3):
        k = np.sin(2 * np.pi * 168 * zeit(0.22)) * abkling(0.22, 0.045) + 0.6 * np.sin(
            2 * np.pi * 335 * zeit(0.22)
        ) * abkling(0.22, 0.022)
        dazu(y, k + 0.5 * band(rausch(0.22), 400, 2400) * abkling(0.22, 0.008), 0.02 + i * 0.32, 1)
    return norm(y, 0.9)


def g_knarz(s=1.0):
    t = zeit(s)
    f = 62 + 46 * np.sin(np.pi * t / s) + 10 * np.sin(2 * np.pi * 3.1 * t)
    p = np.cumsum(f) / SR
    stoss = np.where(np.diff(np.floor(p), prepend=0) > 0, 1.0, 0.0)
    y = sum(band(stoss, c * 0.93, c * 1.07) * g for c, g in ((620, 1), (1180, 0.8), (2050, 0.5)))
    return norm(y * huelle(s, 0.05, 0.15), 0.42)


def g_patsch():
    y = np.zeros(n(0.6))
    dazu(y, np.sin(2 * np.pi * (115 * zeit(0.3) - 140 * zeit(0.3) ** 2)) * abkling(0.3, 0.07), 0, 1)
    dazu(y, band(rausch(0.35), 250, 2600) * abkling(0.35, 0.035), 0, 0.9)
    dazu(y, band(rausch(0.3), 700, 4200) * abkling(0.3, 0.05), 0.045, 0.35)
    return norm(y, 0.95)


def g_rutsch(s=1.3):
    t = zeit(s)
    y = np.sin(2 * np.pi * np.cumsum(880 - 420 * t / s + 26 * np.sin(2 * np.pi * 21 * t)) / SR) * huelle(s, 0.08, 0.3)
    return norm(y, 0.2)


def g_knusper(s=0.55, dicht=70):
    y = np.zeros(n(s))
    for _ in range(int(dicht * s)):
        d = wuerfel.uniform(0.004, 0.014)
        dazu(
            y, band(rausch(0.03), 2200, 9500) * abkling(0.03, d), wuerfel.uniform(0, s - 0.04), wuerfel.uniform(0.3, 1)
        )
    return norm(y * huelle(s, 0.02, 0.08), 0.75)


def g_schlurf(s=0.9):
    t = zeit(s)
    x = rausch(s)
    y = band(x, 500, 1500) * (1 - t / s) + band(x, 1400, 3600) * t / s
    return norm(y * (1 + 0.7 * np.sign(np.sin(2 * np.pi * 23 * t))) * huelle(s, 0.08, 0.06), 0.6)


def g_ruelps():
    y, _ = sprich([("", "E: O o: O", {"lang": 1.1})], f0=78, mund=0.85, quak=0.95, melodie=0.25)
    return norm(y, 0.8)


def g_vogel(s):
    y = np.zeros(n(s))
    t0 = 0.2
    while t0 < s - 0.5:
        f = wuerfel.uniform(3000, 4300)
        for i in range(wuerfel.integers(2, 5)):
            t = zeit(0.075)
            dazu(
                y,
                np.sin(2 * np.pi * (f * t + 7500 * t * t * wuerfel.choice((-1, 1)))) * huelle(0.075, 0.012, 0.03),
                t0 + i * 0.1,
                0.5,
            )
        t0 += wuerfel.uniform(0.7, 1.7)
    return y


def g_atmo(s, laut=0.02):
    return band(rausch(s), 120, 900) * laut * (1 + 0.3 * np.sin(2 * np.pi * 0.23 * zeit(s)))


def g_schluchz():
    a, _ = sprich([("", "h u: h u:", {"lang": 1.15})], f0=330, mund=1.25, quak=0, melodie=0.5)
    b, _ = sprich([("", "h u:", {"lang": 1.5})], f0=360, mund=1.25, quak=0, melodie=0.7)
    y = np.zeros(n(1.7))
    dazu(y, a, 0)
    dazu(y, b, 0.95)
    return norm(y, 0.5)


def g_schritt():
    return norm(band(rausch(0.09), 200, 1300) * abkling(0.09, 0.018), 0.4)


def g_hops():
    t = zeit(0.2)
    return norm(np.sin(2 * np.pi * (230 * t + 900 * t * t)) * huelle(0.2, 0.01, 0.1), 0.35)


def g_bling():
    y = np.zeros(n(1.1))
    for i, f in enumerate((1318.5, 1975.5, 2637)):
        dazu(y, np.sin(2 * np.pi * f * zeit(0.9)) * abkling(0.9, 0.24), i * 0.05, 0.5)
    return norm(y, 0.45)


def g_applaus(s=4.0):
    y = np.zeros(n(s))
    for _ in range(int(s * 120)):
        ab = wuerfel.uniform(0, s - 0.06)
        f = wuerfel.uniform(900, 1900)
        dazu(y, band(rausch(0.05), f * 0.7, f * 1.9) * abkling(0.05, 0.008), ab, wuerfel.uniform(0.3, 1))
    return norm(y * huelle(s, 0.5, 1.4), 0.7)


# ================= Musik =================
NOTEN = {"C": 0, "D": 2, "E": 4, "F": 5, "G": 7, "A": 9, "H": 11}


def hz(note):
    """C4 = mittleres C, Cis mit #, B mit b: „Hb“"""
    i = NOTEN[note[0]] + note.count("#") - note.count("b")
    return 440 * 2 ** ((i - 9 + 12 * (int(note[-1]) - 4)) / 12)


def holz(f, s=0.5):  # Marimba
    return (
        np.sin(2 * np.pi * f * zeit(s)) + 0.28 * np.sin(2 * np.pi * 3.93 * f * zeit(s)) * abkling(s, 0.035)
    ) * abkling(s, 0.16)


def zupf(f, s=0.5):
    return sum(np.sin(2 * np.pi * k * f * zeit(s)) * k**-1.2 * abkling(s, 0.26 / k**0.7) for k in range(1, 9)) * 0.7


def bass(f, s=0.4):
    return (
        (
            np.sin(2 * np.pi * f * zeit(s))
            + 0.45 * np.sin(4 * np.pi * f * zeit(s))
            + 0.2 * np.sin(6 * np.pi * f * zeit(s))
        )
        * abkling(s, 0.3)
        * huelle(s, 0.004, 0.04)
    )


def klari(f, s=0.5):
    t = zeit(s)
    v = 1 + 0.004 * np.sin(2 * np.pi * 5.2 * t) * np.minimum(1, t / 0.25)
    p = 2 * np.pi * f * np.cumsum(v) / SR
    return (
        sum(np.sin(k * p) * g for k, g in ((1, 1), (3, 0.36), (5, 0.15), (2, 0.06), (7, 0.05)))
        * huelle(s, 0.025, 0.06)
        * 0.6
    )


def flaeche(f, s=2.0):
    t = zeit(s)
    y = sum(
        np.sin(2 * np.pi * k * f * d * t + i) * k**-1.5 for k in range(1, 7) for i, d in enumerate((0.997, 1.0, 1.0032))
    )
    return y * huelle(s, min(0.5, s * 0.3), min(0.6, s * 0.35)) * 0.32


def blech(f, s=0.5):
    t = zeit(s)
    return (
        sum(np.sin(2 * np.pi * k * f * t) * k**-0.9 * np.minimum(1, t / (0.012 * k)) for k in range(1, 9))
        * huelle(s, 0.012, 0.07)
        * 0.42
    )


def trommel():
    t = zeit(0.22)
    return np.sin(2 * np.pi * (52 * t + 11 * np.exp(-t / 0.018) * -0.1 + 0)) * abkling(0.22, 0.07) + 0.3 * abkling(
        0.22, 0.004
    )


def wirbel():
    return band(rausch(0.16), 900, 7000) * abkling(0.16, 0.045) * 0.8 + 0.4 * np.sin(
        2 * np.pi * 190 * zeit(0.16)
    ) * abkling(0.16, 0.03)


def rassel(s=0.05):
    return hoch(rausch(s), 6500) * abkling(s, 0.014) * 0.35


class Band_:
    """Zwei Kanäle. spiel(instrument, note oder Liste, Schlag, Länge in Schlägen, laut, seite -1 bis 1)"""

    def __init__(self, tempo, schlaege, nach=1.0):
        self.s = 60 / tempo
        self.y = np.zeros((2, n(schlaege * self.s + nach)))

    def ton(self, x, schlag, laut=0.3, seite=0.0):
        for k, g in enumerate((np.cos((seite + 1) * np.pi / 4), np.sin((seite + 1) * np.pi / 4))):
            dazu(self.y[k], x, schlag * self.s, laut * g * 1.3)

    def spiel(self, wer, noten, schlag, lang=1.0, laut=0.3, seite=0.0, mehr=0.0):
        for t in [noten] if isinstance(noten, str) else noten:
            self.ton(wer(hz(t), lang * self.s + mehr), schlag, laut, seite)

    def melodie(self, wer, text, ab, laut=0.3, seite=0.0, mehr=0.0):
        """„E5:1 G5:.5 -:1“: Ton und Länge in Schlägen"""
        for z in text.split():
            note, d = z.split(":")
            if note != "-":
                self.spiel(wer, note, ab, float(d), laut, seite, mehr)
            ab += float(d)
        return ab

    def fertig(self, hall=0.16, spitze=0.72):
        y = self.y
        # Ein wenig Raum: vier Echos je Kanal, tief gefiltert
        nass = np.zeros_like(y)
        for k in range(2):
            for d, g in ((0.031, 0.6), (0.047, 0.5), (0.073, 0.42), (0.109, 0.3)):
                i = n(d * (1 + 0.07 * k))
                nass[k, i:] += y[1 - k][:-i] * g
            nass[k] = tief(nass[k], 3800)
        y = hoch(y + hall * nass, 38)
        return sanft(norm(y, 1.0) * 1.05) * spitze


def m_swing():
    """Tümpel-Swing: fröhlich, 112 Schläge, 16 Takte"""
    b = Band_(112, 64)
    AK = ["C", "A-", "D-", "G", "C", "A-", "D-", "G", "F", "F", "C", "A", "D-", "G", "C", "G"]
    T = {
        "C": ("C3", "E3", "G3", "A3", ("E4", "G4", "C5")),
        "A-": ("A2", "C3", "E3", "G3", ("C4", "E4", "A4")),
        "D-": ("D3", "F3", "A3", "G#3", ("D4", "F4", "A4")),
        "G": ("G2", "H2", "D3", "F3", ("D4", "F4", "H4")),
        "F": ("F2", "A2", "C3", "D3", ("C4", "F4", "A4")),
        "A": ("A2", "C#3", "E3", "G3", ("C#4", "E4", "G4")),
    }
    for i, a in enumerate(AK):
        *B, A = T[a]
        for j in range(4):
            b.spiel(bass, B[j], i * 4 + j, 0.9, 0.34)
            b.ton(rassel(), i * 4 + j + 0.66, 0.35, 0.4)
            if j % 2:
                b.spiel(zupf, A, i * 4 + j, 0.3, 0.1, -0.35)
                b.ton(wirbel(), i * 4 + j, 0.1, 0.1)
    M = (
        "G4:.66 A4:.34 C5:1 E5:.66 D5:.34 C5:1 A4:.66 C5:.34 A4:1 G4:2 "
        "F4:.66 G4:.34 A4:1 D5:.66 C5:.34 A4:1 H4:.66 A4:.34 G4:1 D4:2 "
    )
    M2 = (
        "A4:.66 C5:.34 F5:1 E5:.66 D5:.34 C5:1 A4:1 C5:1 F4:2 E5:.66 D5:.34 C5:1 G4:2 A4:.66 C#5:.34 E5:1 G5:2 "
        "F5:.66 E5:.34 D5:1 A4:1 C5:1 H4:.66 D5:.34 G5:1 F5:1 D5:1 C5:1 E4:.66 G4:.34 C5:2 -:4"
    )
    ab = b.melodie(klari, M, 0, 0.26, 0.15)
    ab = b.melodie(holz, M, ab, 0.34, 0.25, 0.3)
    b.melodie(klari, M2, ab, 0.26, 0.15)
    return b.fertig()


def m_nebel():
    """Nebel im Schilf: spannend, 84 Schläge"""
    b = Band_(84, 40, 2)
    for i in range(10):
        g = ("D2", "D2", "Hb1", "A1")[i % 4]
        b.spiel(flaeche, g, i * 4, 4.4, 0.42)
        b.spiel(flaeche, ("A3", "D4") if i % 2 else ("F3", "A3"), i * 4, 4.4, 0.13 + i * 0.012, -0.3)
        for j in range(8):
            if i >= 2:
                b.spiel(bass, "D3" if j % 4 else "D2", i * 4 + j / 2, 0.25, 0.1 + 0.02 * i, 0.2)
        if i >= 1:
            b.spiel(holz, ("A5", "G#5", "F5", "E5")[i % 4], i * 4 + 1.5, 1, 0.22, 0.5, 0.8)
            b.spiel(holz, ("D5", "D5", "Hb4", "C#5")[i % 4], i * 4 + 2.25, 1, 0.16, -0.5, 0.8)
        if i >= 6:
            for j in range(4):
                b.ton(trommel(), i * 4 + j, 0.5)
        b.ton(tief(rausch(3.2), 700) * huelle(3.2, 1.5, 1.5), i * 4, 0.05, 0.6 * (-1) ** i)
    return b.fertig(0.3)


def m_seerose():
    """Seerose: ruhig, 72 Schläge"""
    b = Band_(72, 32, 2.5)
    AK = [
        ("F2", "A3", "C4", "F4", "A4"),
        ("D2", "A3", "D4", "F4", "A4"),
        ("Hb1", "Hb3", "D4", "F4", "Hb4"),
        ("C2", "G3", "C4", "E4", "G4"),
    ]
    for i in range(8):
        g, *A = AK[i % 4]
        b.spiel(flaeche, (g, A[0], A[2]), i * 4, 4.5, 0.15)
        for j in range(8):
            b.spiel(
                zupf, [A[0], A[1], A[2], A[3], A[2], A[1], A[2], A[1]][j], i * 4 + j / 2, 1, 0.2, 0.35 * (-1) ** j, 0.9
            )
    b.melodie(klari, "-:16 C5:2 A4:1 F4:1 D5:2 C5:1 A4:1 Hb4:1.5 C5:.5 D5:1 F5:1 E5:3 -:1", 0, 0.2, 0.1)
    return b.fertig(0.34)


def m_nachricht():
    """Tagesquak: Erkennungsmelodie für Nachrichten, 126 Schläge"""
    b = Band_(126, 16, 1.6)
    for j in range(28):
        b.spiel(zupf, "D4" if j % 2 else "D5", j / 2, 0.25, 0.14, 0.3 * (-1) ** j)
    b.melodie(blech, "D4:.75 G4:.75 A4:.5 D5:2 C5:.75 A4:.75 G4:.5 A4:2 D4:.75 G4:.75 A4:.5 D5:1 E5:1 D5:4", 0, 0.34)
    b.melodie(blech, "D3:4 C3:4 Hb2:2 C3:2 D3:4", 0, 0.3, -0.2)
    for j in range(14):
        b.ton(trommel(), j, 0.55)
        if j % 2:
            b.ton(wirbel(), j, 0.2)
    return b.fertig(0.2)


def m_hopser():
    """Hopserlauf: Verfolgungsjagd, 152 Schläge"""
    b = Band_(152, 64)
    G = ["G2", "G2", "C3", "C3", "G2", "G2", "D3", "D3"] * 2
    AK = {"G2": ("H3", "D4", "G4"), "C3": ("C4", "E4", "G4"), "D3": ("C4", "D4", "F#4")}
    for i, g in enumerate(G):
        for j in range(4):
            b.spiel(bass, g if j % 2 == 0 else AK[g][1][0] + "3", i * 4 + j, 0.45, 0.33)
            b.spiel(zupf, AK[g], i * 4 + j + 0.5, 0.2, 0.09, -0.3)
            b.ton(rassel(), i * 4 + j + 0.5, 0.4, 0.4)
            b.ton(trommel() if j % 2 == 0 else wirbel(), i * 4 + j, 0.4 if j % 2 == 0 else 0.16)
    M = "G4:.5 A4:.5 H4:.5 D5:.5 H4:.5 A4:.5 G4:1 E5:.5 D5:.5 C5:.5 A4:.5 C5:1 D5:1 "
    M = "H4:.5 D5:.5 G5:1 F#5:.5 D5:.5 H4:1 G4:.5 H4:.5 D5:1 H4:2 C5:.5 E5:.5 G5:1 E5:.5 C5:.5 G4:1 C5:.5 D5:.5 E5:1 C5:2 "
    M2 = "H4:.5 A4:.5 G4:1 D5:.5 C5:.5 H4:1 G5:.5 F#5:.5 E5:.5 D5:.5 H4:2 A4:.5 H4:.5 C5:.5 D5:.5 F#5:1 A5:1 D5:1 F#4:1 G4:1 -:1 "
    ab = b.melodie(holz, M + M2, 0, 0.4, 0.2, 0.25)
    b.melodie(klari, M + M2, ab, 0.27, 0.1)
    return b.fertig(0.12)


def m_abspann():
    """Abspann: feierlich, 92 Schläge"""
    b = Band_(92, 32, 2.2)
    AK = [("C3", "E4", "G4", "C5"), ("G2", "D4", "G4", "H4"), ("A2", "E4", "A4", "C5"), ("F2", "F4", "A4", "C5")] * 2
    AK[6], AK[7] = ("F2", "F4", "A4", "C5"), ("C3", "E4", "G4", "C5")
    for i, (g, *A) in enumerate(AK):
        b.spiel(flaeche, [g, *A], i * 4, 4.4, 0.13)
        b.spiel(bass, g, i * 4, 2, 0.32)
        b.spiel(bass, g, i * 4 + 2.5, 1, 0.24)
        for j in range(8):
            b.spiel(zupf, A[(j * 2) % 3], i * 4 + j / 2, 0.5, 0.11, 0.4 * (-1) ** j, 0.3)
        for j in (0, 2):
            b.ton(trommel(), i * 4 + j, 0.42)
            b.ton(wirbel(), i * 4 + j + 1, 0.13)
    b.melodie(
        blech,
        "G4:1.5 A4:.5 C5:2 H4:1.5 A4:.5 G4:2 C5:1.5 D5:.5 E5:2 F5:1 E5:1 C5:2 E5:1.5 D5:.5 C5:2 D5:1.5 C5:.5 H4:2 A4:1 C5:1 F5:1 D5:1 C5:4",
        0,
        0.24,
        0.1,
    )
    return b.fertig(0.24)


# ================= Was gebraucht wird =================
STUECKE, WORTE = {}, {}


def stueck(name):
    def w(f):
        STUECKE[name] = f
        return f

    return w


def misch(s, *L, atmo=0.02, voegel=0.0):
    y = g_atmo(s, atmo)
    if voegel:
        dazu(y, g_vogel(s), 0, voegel)
    for ab, x, laut in L:
        dazu(y, x, ab, laut)
    return sanft(y)


@stueck("brunnen")
def _():
    return misch(
        8,
        (0.88, g_klappe(), 0.9),
        (2.2, g_hops(), 0.5),
        (3.9, g_hops(), 0.5),
        (6.0, g_platsch(), 1),
        (6.2, sprich([("", "a h a", {"lang": 1.5, "hoch": 5})], **GRAZIA)[0], 0.5),
        voegel=0.12,
    )


@stueck("kugel")
def _():
    return misch(4.5, (0.1, g_blubb(3.9), 1), atmo=0.03)


@stueck("weint")
def _():
    return misch(5, (0.63, g_klappe(), 0.9), (1.25, g_schluchz(), 0.9), (3.1, g_schluchz(), 0.9), voegel=0.08)


@stueck("quak")
def _():
    a, _ = sprich(
        [("", "k v a k"), 0.16, ("", "h a l o:"), 0.1, ("", "z u: x s t"), ("", "d u:"), ("", "v a s", {"hoch": 3})],
        **FROSCH,
    )
    return misch(6, (0.78, g_klappe(), 0.9), (1.9, g_platsch(), 0.8), (3.0, g_bling(), 0.8), (3.5, a, 0.9), voegel=0.08)


@stueck("deal")
def _():
    a, _ = sprich([("", "k u: g @ l"), ("", "g e: g @ n"), ("", "f R OY n t S a f t", {"hoch": 2})], **FROSCH)
    b, _ = sprich([("", "h m m m", {"lang": 1.6}), ("", "j a:", {"hoch": 2})], **GRAZIA)
    c, _ = sprich(
        [("", "n a", {"lang": 1.5}), ("", "g u: t"), 0.1, ("", "f O n"), ("", "m i: 6"), ("", "aU s")], **GRAZIA
    )
    return misch(
        10, (0.6, a, 0.9), (2.55, b, 0.75), (3.95, g_knusper(0.6), 0.9), (4.75, g_knusper(0.5), 1), (5.35, g_schlurf(0.5), 0.9), (5.75, g_ruelps(), 0.7), (7.0, c, 0.8), (8.4, g_hops(), 0.5), (9.1, g_bling(), 0.6),
        *[(3.95 + i * 0.35, g_schritt(), 0.9) for i in range(8)], voegel=0.08,
    )  # fmt: skip


@stueck("flucht")
def _():
    a, _ = sprich(
        [("", "v a 6 t @", {"hoch": 4}), 0.5, ("", "m aI n @"), ("", "k u: g @ l", {"hoch": 3})],
        **{**FROSCH, "f0": 185},
    )
    return misch(
        6,
        *[(0.6 + i * 0.315, g_schritt(), 0.9) for i in range(15)],
        *[(1.36 + i * 0.683, g_hops(), 0.7) for i in range(7)],
        (1.15, a, 0.85),
        voegel=0.08,
    )


@stueck("tuer")
def _():
    a, _ = sprich(
        [("", "h a l o:", {"hoch": 4}), 0.14, ("", "f E 6 S p R O x @ n"), ("", "I s t"), ("", "f E 6 S p R O x @ n")],
        **{**FROSCH, "tempo": 1.18},
    )
    return misch(
        6.5,
        (0.45, g_klopfen(), 1),
        (1.55, g_klopfen()[: n(0.75)], 0.9),
        (2.4, g_knarz(0.95), 1),
        (3.85, a, 0.9),
        atmo=0.01,
    )


@stueck("teller")
def _():
    a, _ = sprich([("", "i: g I t", {"hoch": 5}), 0.12, ("", "i: g I t i: g I t", {"hoch": 3})], **GRAZIA)
    return misch(6, *[(0.15 + i * 1.2566, g_schlurf(0.55), 0.8) for i in range(5)], (2.5, a, 0.85), atmo=0.01)


@stueck("wurf")
def _():
    a, _ = sprich([("", "R aU s", {"hoch": 6, "lang": 1.7})], **GRAZIA)
    b, _ = sprich([("", "a: a:", {"hoch": 7, "lang": 1.2})], **{**FROSCH, "f0": 230})
    return misch(
        6,
        (1.15, a, 0.9),
        (1.9, b, 0.8),
        (2.5, g_patsch(), 1.1),
        (3.2, g_rutsch(1.35), 1),
        (4.6, g_hops()[::-1], 0.6),
        atmo=0.01,
    )


@stueck("doch")
def _():
    a, _ = sprich([("", "z aI"), ("", "k aI n"), ("", "f R O S", {"lang": 1.1})], **ANKE)
    b, _ = sprich([("", "d O x", {"lang": 2.0, "hoch": 1})], **PAULA)
    return misch(6, (1.6, a, 0.7), (3.4, b, 1), (4.5, g_bling(), 0.5), voegel=0.1)


AEH = {"art": "aeh"}


@stueck("ansage")
def _():
    y, w = sprich(
        [0.35, ("Servus", "z E 6 v U s", {"hoch": 2}), 0.1, ("äh", "E:", {**AEH, "lang": 1.5, "hoch": -3}), 0.16,
         ("und willkommen", "U n t v I l k O m @ n"), ("am See!", "a m z e:", {"hoch": 1}), 0.3,
         ("äääh", "E: E:", {**AEH, "lang": 1.5, "hoch": -4}), 0.2,
         ("Heute", "h OY t @", {"hoch": 1}), ("drehen wir", "d R e: @ n v i: 6"), 0.12, ("ähm", "E: m m", {**AEH, "lang": 1.25, "hoch": -3}), 0.18,
         ("einen Film", "aI n @ n f I l m", {"hoch": 1}), 0.08, ("über einen Frosch.", "y: b 6 aI n @ n f R O S"), 0.4],
        **PAULA,
    )  # fmt: skip
    WORTE["ansage"] = w
    return y + g_atmo(len(y) / SR, 0.008)


@stueck("stoerung")
def _():
    """Paula gibt die Kommandos, Gerd Äusch isst dabei Chips"""
    y, w = sprich(
        [0.3, ("Ruhe", "R u: @", {"hoch": 1}), ("bitte!", "b I t @", {"hoch": 2}), 1.0, ("Ton", "t o: n", {"hoch": 1}), ("ab!", "a p", {"lang": 1.4}), 1.05,
         ("Kamera", "k a m @ R a", {"hoch": 1}), ("läuft!", "l OY f t", {"lang": 1.2}), 1.1, ("Und", "U n t"), ("bitte!", "b I t @", {"hoch": 3}), 0.9],
        **PAULA,
    )  # fmt: skip
    ab = lambda i: w[i]["bis"]  # noqa: E731
    for i, x, name, laut in (
        (1, g_knusper(0.6), "Chips", 0.9),
        (3, g_schlurf(0.62), "Schlürfen", 0.9),
        (5, g_ruelps(), "Rülpser", 0.95),
    ):
        t = ab(i) + 0.2
        dazu(y, x, t, laut)
        w.append({"t": name, "von": round(t, 3), "bis": round(t + len(x) / SR, 3), "art": "stoer"})
    WORTE["stoerung"] = sorted(w, key=lambda z: z["von"])
    return y + g_atmo(len(y) / SR, 0.008)


WETTER = [
    0.4, ("Am Abend", "a m a: b @ n t", {"hoch": 1}), ("kommt", "k O m t"), ("Regen.", "R e: g @ n", {"lang": 1.15}), 0.35,
    ("Das", "d a s"), ("freut", "f R OY t", {"hoch": 2}), ("alle", "a l @"), ("Frösche.", "f R 9 S @", {"lang": 1.1}), 0.5,
]  # fmt: skip


@stueck("wetter")
def _():
    y, w = sprich(WETTER, **PAULA)
    WORTE["wetter"] = w
    return y + g_atmo(len(y) / SR, 0.006)


@stueck("brummen")
def _():
    """Derselbe Satz, dazu Netzbrummen unten und ein Pfeifen oben"""
    y, w = sprich(WETTER, **PAULA)
    WORTE["brummen"] = w
    t = np.arange(len(y)) / SR
    brumm = (
        np.sin(2 * np.pi * 50 * t) * 0.5 + np.sin(2 * np.pi * 100 * t) * 0.8 + np.sin(2 * np.pi * 150 * t + 1) * 0.55
    )
    pfeif = np.sin(2 * np.pi * 7600 * t) * (1 + 0.1 * np.sin(2 * np.pi * 3 * t))
    return norm(y * 0.62 + brumm * 0.13 + pfeif * 0.07, 0.8)


@stueck("leise")
def _():
    """Ein Interview: Grazia ganz nah am Mikrofon, Axel weit weg"""
    a, w = sprich(
        [0.3, ("Wie ist das", "v i: I s t d a s", {"hoch": 1}), ("Wasser?", "v a s 6", {"hoch": 4}), 0.3], **GRAZIA
    )
    b, v = sprich(
        [0.1, ("Nass.", "n a s", {"lang": 1.3}), 0.15, ("Sehr nass.", "z e: 6 n a s", {"lang": 1.1}), 0.4], **FROSCH
    )
    d = len(a) / SR
    WORTE["leise"] = w + [
        {**x, "von": round(x["von"] + d, 3), "bis": round(x["bis"] + d, 3), "art": "leise"} for x in v
    ]
    # Genug Luft nach oben: Sechsmal „Lauter“ (18 dB) darf Axel nicht übersteuern
    y = np.concatenate([a * 0.85, b * 0.11])
    return sanft(y) + g_atmo(len(y) / SR, 0.004)


for name, f in {
    "swing": m_swing,
    "nebel": m_nebel,
    "seerose": m_seerose,
    "nachricht": m_nachricht,
    "hopser": m_hopser,
    "abspann": m_abspann,
}.items():
    STUECKE["musik-" + name] = f
for name, f in {
    "klappe": g_klappe, "platsch": g_platsch, "klopfen": g_klopfen, "knarz": g_knarz, "patsch": g_patsch, "knusper": g_knusper, "bling": g_bling,
    "applaus": g_applaus, "quak": lambda: sprich([("", "k v a k", {"lang": 1.4})], **FROSCH)[0],
}.items():  # fmt: skip
    STUECKE["g-" + name] = f


def sichere(name, y):
    y = np.atleast_2d(np.asarray(y, dtype=np.float32))
    kbit = "128k" if y.shape[0] == 2 else "80k"
    roh = np.clip(y, -1, 1).T.astype("<f4").tobytes()
    subprocess.run(
        ["ffmpeg", "-v", "error", "-y", "-f", "f32le", "-ar", str(SR), "-ac", str(y.shape[0]), "-i", "-", "-c:a", "libmp3lame", "-b:a", kbit,
         "-map_metadata", "-1", "-metadata", f"title={name}", "-metadata", "artist=Tümpelstudios, lernwebseite", str(ZIEL / f"{name}.mp3")],
        input=roh, check=True,
    )  # fmt: skip


if __name__ == "__main__":
    ZIEL.mkdir(parents=True, exist_ok=True)
    dauer = {}
    for name, f in STUECKE.items():
        wuerfel = np.random.default_rng(283 + sum(map(ord, name)))
        if nur and name not in nur:
            continue
        y = f()
        dauer[name] = round(np.atleast_2d(y).shape[1] / SR, 3)
        sichere(name, y)
        print(
            f"{name:16} {dauer[name]:6.2f} s  Spitze {np.max(np.abs(y)):.2f}  Mittel {np.sqrt(np.mean(np.square(y))):.3f}"
        )
    if not nur:
        Path("js/film/klangdaten.js").write_text(
            "/* Wann welches Wort zu hören ist, in Sekunden. Kommt aus erzeuger/klang-2-8-3.py, bitte nur dort ändern.\n"
            "   art: aeh = Füllwort, stoer = Störgeräusch, leise = zu leise aufgenommen */\n"
            f"const KLANGDATEN = {json.dumps({'dauer': dauer, 'worte': WORTE}, ensure_ascii=False, indent=1)};\n"
            'if (typeof module != "undefined") module.exports = KLANGDATEN;\n'
        )
