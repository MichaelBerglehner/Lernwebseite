"""Videodateien für Modul 2.8.3: das Drehmaterial zum „Froschkönig“ fürs Handy.

Aufruf im Ordner der Webseite: python3 erzeuger/klipps-2-8-3.py            alle
                               python3 erzeuger/klipps-2-8-3.py brunnen    nur diese

Ergebnis: medien/film/<name>.mp4, 1280 x 720, 25 Bilder je Sekunde, H.264 und AAC. Oben im Bild liegt die Randlochung, an der der
Film-Check die Klipps erkennt (KLIPP.lochung in js/film/klipps.js).

Die Bilder malt js/film/klipps.js in einem unsichtbaren Browser (playwright), der Ton kommt aus erzeuger/klang-2-8-3.py. Den Ton
bitte zuerst erzeugen. Braucht ffmpeg."""

import base64
import subprocess
import sys
from pathlib import Path

from playwright.sync_api import sync_playwright

B, H, FPS = 1280, 720, 25
ZIEL = Path("medien/film")
nur = sys.argv[1:]

with sync_playwright() as p:
    browser = p.chromium.launch()
    seite = browser.new_page()
    seite.set_content("<canvas></canvas>")
    for datei in ("raum", "figuren", "klipps"):
        seite.add_script_tag(content=Path(f"js/film/{datei}.js").read_text())
    for name, dauer in seite.evaluate("Object.values(KLIPPS).map(k => [k.kuerzel, k.dauer])"):
        if nur and name not in nur:
            continue
        ziel = ZIEL / f"{name}.mp4"
        ffmpeg = subprocess.Popen(
            ["ffmpeg", "-v", "error", "-y", "-f", "image2pipe", "-c:v", "mjpeg", "-framerate", str(FPS), "-i", "-", "-i", str(ZIEL / f"{name}.mp3"),
             "-c:v", "libx264", "-preset", "veryfast", "-crf", "23", "-pix_fmt", "yuv420p", "-profile:v", "high", "-g", "25",
             "-c:a", "aac", "-b:a", "96k", "-ar", "44100", "-t", str(dauer), "-movflags", "+faststart", "-map_metadata", "-1", str(ziel)],
            stdin=subprocess.PIPE,
        )  # fmt: skip
        for i in range(round(dauer * FPS)):
            bild = seite.evaluate(
                """([n, t, b, h]) => {
                  const c = document.querySelector("canvas");
                  [c.width, c.height] = [b, h];
                  const x = c.getContext("2d");
                  KLIPP.male(x, b, h, n, t);
                  KLIPP.lochung(x, b, h, n, t);
                  return c.toDataURL("image/jpeg", 0.96).split(",")[1];
                }""",
                [name, i / FPS, B, H],
            )
            ffmpeg.stdin.write(base64.b64decode(bild))
        ffmpeg.stdin.close()
        if ffmpeg.wait():
            sys.exit(f"ffmpeg meldet einen Fehler bei {name}")
        print(f"{name:10} {dauer:5.1f} s  {ziel.stat().st_size / 1000:6.0f} kB")
    browser.close()
