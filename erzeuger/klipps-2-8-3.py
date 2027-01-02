"""Videodateien und Standbilder für Modul 2.8.3: das Drehmaterial zum „Froschkönig“ fürs Handy.

Aufruf im Ordner der Webseite: python3 erzeuger/klipps-2-8-3.py            alle
                               python3 erzeuger/klipps-2-8-3.py brunnen    nur diese
                               python3 erzeuger/klipps-2-8-3.py bilder     nur die Standbilder
                               python3 erzeuger/klipps-2-8-3.py musik      nur die Musik als Video

Ergebnis: medien/film/<name>.mp4, 1280 x 720, 25 Bilder je Sekunde, H.264 und AAC. Oben im Bild liegt die Randlochung, an der der
Film-Check die Klipps erkennt (KLIPP.lochung in js/film/klipps.js).
Dazu kommen Standbilder ohne Lochung für die Texte: bilder/paula/film-<name>.jpg (ein Bild aus jedem Klipp), groesse-<name>.jpg
(die sieben Einstellungsgrößen) und blick-<name>.jpg (drei Perspektiven). Und jedes Musikstück gibt es noch einmal als Video mit
einem stehenden Bild (medien/film/musik-<name>.mp4): Auf dem iPhone kommt Musik so am einfachsten in die Schnitt-App.

Die Bilder malt js/film/klipps.js in einem unsichtbaren Browser (playwright), der Ton kommt aus erzeuger/klang-2-8-3.py. Den Ton
bitte zuerst erzeugen. Braucht ffmpeg."""

import base64
import subprocess
import sys
import tempfile
from pathlib import Path

from playwright.sync_api import sync_playwright

B, H, FPS = 1280, 720, 25
ZIEL = Path("medien/film")
nur = sys.argv[1:]
# Zeitpunkt für das Standbild eines Klipps
STILL = {
    "brunnen": 3.4,
    "kugel": 1.7,
    "weint": 2.6,
    "quak": 3.4,
    "deal": 2.4,
    "flucht": 2.3,
    "tuer": 3.6,
    "teller": 2.6,
    "wurf": 2.0,
    "doch": 3.6,
}
MUSIK = {
    "swing": "Tümpel-Swing",
    "nebel": "Nebel im Schilf",
    "seerose": "Seerose",
    "nachricht": "Tagesquak",
    "hopser": "Hopserlauf",
    "abspann": "Abspann",
}
# Kamerakran: Abstand, Höhe in Grad
GROESSEN = {
    "weit": (15, 4),
    "totale": (8, 4),
    "halbtotale": (3.7, 3),
    "halbnah": (2.2, 3),
    "nah": (1.45, 3),
    "gross": (0.95, 2),
    "detail": (0.5, 2),
}
BLICKE = {"vogel": (4.6, 64), "normal": (3.4, 2), "frosch": (1.9, -44)}

with sync_playwright() as p:
    browser = p.chromium.launch()
    seite = browser.new_page()
    seite.set_content("<canvas></canvas>")
    for datei in ("ki/kern", "film/studio", "film/raum", "film/figuren", "film/klipps", "film/kamera"):
        seite.add_script_tag(content=Path(f"js/{datei}.js").read_text())

    def still(name, js, angaben):
        bild = seite.evaluate(
            """([js, a]) => {
              const c = document.querySelector("canvas");
              [c.width, c.height] = [1280, 720];
              const x = c.getContext("2d");
              new Function("x", "b", "h", "a", js)(x, 1280, 720, a);
              const k = document.createElement("canvas");
              [k.width, k.height] = [560, 315];
              const y = k.getContext("2d");
              y.imageSmoothingQuality = "high";
              y.drawImage(c, 0, 0, 560, 315);
              return k.toDataURL("image/jpeg", 0.86).split(",")[1];
            }""",
            [js, angaben],
        )
        Path(f"bilder/paula/{name}.jpg").write_bytes(base64.b64decode(bild))

    if not nur or "bilder" in nur:
        for name, t in STILL.items():
            still(f"film-{name}", "KLIPP.male(x, b, h, a[0], a[1])", [name, t])
        KRAN = (
            "const B = RAUM.bau(); SET.wald(B, { weit: true }); B.in([0, -1.4, 0], () => FIGUR.axel(B, a[2]));"
            "RAUM.male(x, b, h, KI.Kamera.kran({ ab: a[0], hoch: a[1], rund: 0 }, [0, -1.4]), B.teile, KLIPP.WIESE)"
        )
        for art, L in (("groesse", GROESSEN), ("blick", BLICKE)):
            for name, (ab, hoch) in L.items():
                still(f"{art}-{name}", KRAN, [ab, hoch, {"kostuem": art == "blick"}])
        print("Standbilder fertig")

    if not nur or "musik" in nur:
        for name, titel in MUSIK.items():
            bild = seite.evaluate(
                """([t]) => {
                  const c = document.querySelector("canvas");
                  [c.width, c.height] = [640, 360];
                  const x = c.getContext("2d");
                  KLIPP.male(x, 640, 360, "brunnen", 1.9);
                  x.fillStyle = "rgba(17,24,27,.72)";
                  x.fillRect(0, 0, 640, 360);
                  x.fillStyle = "#ffd21f";
                  x.textAlign = "center";
                  x.font = "700 54px Poppins, sans-serif";
                  x.fillText(t, 320, 185);
                  x.fillStyle = "#fff";
                  x.font = "500 26px Poppins, sans-serif";
                  x.fillText("Musik der Tümpelstudios", 320, 235);
                  return c.toDataURL("image/jpeg", 0.9).split(",")[1];
                }""",
                [titel],
            )
            ziel = ZIEL / f"musik-{name}.mp4"
            standbild = Path(tempfile.gettempdir()) / "musikbild.jpg"
            standbild.write_bytes(base64.b64decode(bild))
            subprocess.run(
                ["ffmpeg", "-v", "error", "-y", "-loop", "1", "-framerate", "5", "-i", str(standbild), "-i", str(ZIEL / f"musik-{name}.mp3"),
                 "-c:v", "libx264", "-preset", "veryfast", "-tune", "stillimage", "-crf", "26", "-pix_fmt", "yuv420p", "-c:a", "aac", "-b:a", "128k",
                 "-shortest", "-movflags", "+faststart", "-map_metadata", "-1", "-metadata", f"title={titel}", str(ziel)],
                check=True,
            )  # fmt: skip
            print(f"musik-{name:10} {ziel.stat().st_size / 1000:6.0f} kB")
    for name, dauer in seite.evaluate("Object.values(KLIPPS).map(k => [k.kuerzel, k.dauer])"):
        if nur and name not in nur:  # auch bei "bilder"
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
