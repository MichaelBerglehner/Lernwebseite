"""Geräusche für das Stop-Motion-Studio in Modul 2.8.2 (Filmpalast). Alles ist ausgerechnet, nichts aufgenommen und nichts fremd.
Deshalb darf die Klasse jede Datei frei benutzen.

Aufruf im Ordner der Webseite: python3 erzeuger/klang-2-8-2.py            alles
                               python3 erzeuger/klang-2-8-2.py boing      nur diese Dateien

Ergebnis: medien/film/t-….mp3. Die Namen im Regal stehen bei REGAL in js/trick/kern.js.
Braucht ffmpeg mit libmp3lame."""

import subprocess
import sys
from pathlib import Path

import numpy as np
from scipy.signal import butter, sosfilt

SR = 44100
ZIEL = Path("medien/film")
nur = sys.argv[1:]
wuerfel = np.random.default_rng(282)
KLANG = {}


def zeit(s):
    return np.arange(int(round(s * SR))) / SR


def rausch(s):
    return wuerfel.standard_normal(len(zeit(s)))


def band(x, a, b, ordnung=2):
    return sosfilt(butter(ordnung, [max(20, a), min(SR / 2 - 200, b)], "band", fs=SR, output="sos"), x)


def ton(f):
    """Schwingung mit veränderlicher Tonhöhe, f ist eine Liste von Frequenzen"""
    return np.sin(2 * np.pi * np.cumsum(f) / SR)


def ab(t, tau, an=0.003):
    return np.exp(-t / tau) * np.minimum(1, t / an)


def lege(ziel, x, s, laut=1.0):
    i = int(s * SR)
    x = x[: max(0, len(ziel) - i)]
    ziel[i : i + len(x)] += x * laut
    return ziel


def klang(f):
    KLANG[f.__name__] = f
    return f


@klang
def boing():
    """Feder: Die Tonhöhe schwingt schnell hin und her und wird dabei ruhiger"""
    t = zeit(0.9)
    f = 190 + 150 * np.exp(-t / 0.35) * np.sin(2 * np.pi * (17 - 5 * t) * t) + 60 * np.exp(-t / 0.1)
    return (ton(f) + 0.45 * ton(f * 2.01) + 0.2 * ton(f * 3.02)) * ab(t, 0.3)


@klang
def plopp():
    t = zeit(0.16)
    f = 320 + 900 * (t / 0.16) ** 1.6
    return ton(f) * ab(t, 0.045) + 0.1 * band(rausch(0.16), 900, 5000) * ab(t, 0.008)


@klang
def wusch():
    """Rauschen, das erst heller und dann wieder dunkler wird"""
    t = zeit(0.55)
    r = rausch(0.55)
    aus = np.zeros_like(t)
    for a, b, m, w in (
        (250, 700, 0.12, 0.1),
        (700, 1800, 0.22, 0.09),
        (1800, 5200, 0.29, 0.07),
        (700, 1800, 0.38, 0.09),
    ):
        aus += band(r, a, b) * np.exp(-(((t - m) / w) ** 2)) * (b - a) ** -0.35 * 9
    return aus * np.minimum(1, (0.55 - t) / 0.1)


@klang
def schritte():
    """Vier Schritte auf Holz"""
    aus = np.zeros(int(1.6 * SR))
    for i in range(4):
        t = zeit(0.16)
        x = ton(np.full_like(t, 120 - 14 * (i % 2))) * ab(t, 0.03) + 0.5 * band(rausch(0.16), 500, 2600) * ab(t, 0.012)
        lege(aus, x, 0.06 + i * 0.38, 1 - 0.15 * (i % 2))
    return aus


@klang
def trommel():
    """Trommelwirbel mit Schlag am Ende"""
    aus = np.zeros(int(2.3 * SR))
    s = 0.0
    while s < 1.62:
        t = zeit(0.1)
        x = (band(rausch(0.1), 900, 7000) * 0.5 + 0.5 * ton(np.full_like(t, 185.0))) * ab(t, 0.024)
        lege(aus, x, s, 0.25 + 0.5 * (s / 1.62) ** 1.5)
        s += 0.047 + wuerfel.uniform(-0.004, 0.004)
    t = zeit(0.6)
    lege(
        aus,
        (band(rausch(0.6), 2500, 12000) * 0.6 * ab(t, 0.2) + ton(95 + 60 * np.exp(-t / 0.03)) * ab(t, 0.12) * 1.4),
        1.68,
        1.1,
    )
    return aus


@klang
def tusch():
    """Blech: drei kurze Töne und ein langer Akkord"""
    aus = np.zeros(int(1.9 * SR))

    def blech(f, d):
        t = zeit(d)
        v = f * (1 + 0.004 * np.sin(2 * np.pi * 5.5 * t))
        x = sum(ton(v * k) / k**1.05 for k in range(1, 9))
        return x * np.minimum(1, t / 0.03) * np.minimum(1, (d - t) / 0.07)

    for i, f in enumerate((392.0, 392.0, 392.0)):
        lege(aus, blech(f, 0.13), 0.02 + i * 0.16, 0.5)
    for f in (523.25, 659.25, 783.99):
        lege(aus, blech(f, 1.15), 0.54, 0.42)
    return aus


@klang
def rutsch():
    """Ton rutscht nach oben wie auf einer Kolbenflöte"""
    t = zeit(0.7)
    f = 300 * (4.2 ** (t / 0.7)) * (1 + 0.01 * np.sin(2 * np.pi * 7 * t))
    return (
        (ton(f) + 0.16 * ton(2 * f) + 0.05 * band(rausch(0.7), 1500, 5000))
        * np.minimum(1, t / 0.03)
        * np.minimum(1, (0.7 - t) / 0.06)
    )


@klang
def pfeifen():
    """Etwas fällt von weit oben herunter"""
    t = zeit(1.5)
    f = 1900 * (0.17 ** (t / 1.5))
    return (
        (ton(f) + 0.1 * ton(2 * f)) * np.minimum(1, t / 0.08) * np.minimum(1, (1.5 - t) / 0.05) * (0.6 + 0.4 * t / 1.5)
    )


@klang
def schnarch():
    """Einatmen mit Sägen, ausatmen mit Pfeifen"""
    t = zeit(2.4)
    ein = np.exp(-(((t - 0.6) / 0.33) ** 2))
    aus_ = np.exp(-(((t - 1.7) / 0.34) ** 2))
    saege = np.mod(np.cumsum(38 + 9 * ein) / SR, 1) * 2 - 1
    r = rausch(2.4)
    x = band(saege * 0.9 + r * 0.25, 90, 900) * ein * 1.5
    x += (0.18 * ton(900 - 260 * np.clip((t - 1.3) / 0.9, 0, 1)) + band(r, 1500, 4500) * 0.1) * aus_
    return x


@klang
def rascheln():
    """Laub: viele winzige Knackser"""
    aus = np.zeros(int(1.3 * SR))
    for _ in range(150):
        d = wuerfel.uniform(0.006, 0.03)
        t = zeit(d)
        s = np.clip(wuerfel.normal(0.6, 0.3), 0.01, 1.24)
        m = wuerfel.uniform(1800, 7000)
        lege(aus, band(rausch(d), m * 0.7, m * 1.4) * ab(t, d / 3, 0.001), s, wuerfel.uniform(0.2, 1))
    return aus


for name, f in KLANG.items():
    if nur and name not in nur:
        continue
    y = f()
    y = np.tanh(y / np.max(np.abs(y)) * 1.1)
    y = (y / np.max(np.abs(y)) * 0.72).astype(np.float32)
    ziel = ZIEL / f"t-{name}.mp3"
    subprocess.run(
        ["ffmpeg", "-v", "error", "-y", "-f", "f32le", "-ar", str(SR), "-ac", "1", "-i", "-", "-c:a", "libmp3lame", "-b:a", "96k", "-map_metadata", "-1", str(ziel)],  # fmt: skip
        input=y.tobytes(),
        check=True,
    )
    print(f"{ziel}  {len(y) / SR:.2f} s, {ziel.stat().st_size / 1000:.0f} kB")
