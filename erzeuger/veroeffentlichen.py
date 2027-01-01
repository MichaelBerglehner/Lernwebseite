"""Bringt einen Branch auf die Webseite. Damit können Mathematik und Informatik gleichzeitig weitergebaut werden.

Auf GitHub gibt es drei Branches:
    main          Das ist die Webseite. Alles, was hier liegt, ist sofort auf www.herrberglehner.de zu sehen.
    Informatik    Hier wird an Informatik gearbeitet.
    Mathematik    Hier wird an Mathematik gearbeitet.

Aufruf im Ordner der Webseite, auf dem eigenen Branch, wenn alles mit einem Commit gespeichert ist:
    python3 erzeuger/veroeffentlichen.py holen     holt den neuesten Stand von main in den eigenen Branch
    python3 erzeuger/veroeffentlichen.py           holt ihn, erhöht die Versionsnummer und lädt alles auf main

Die Versionsnummer hinter ?v= steht in jeder Seite in vielen Zeilen. Würden beide Branches sie ändern, gäbe es jedes Mal
einen Konflikt. Deshalb ändert sie nur dieses Programm, und beim Zusammenführen rechnet es sie heraus.
Haben beide Seiten wirklich dieselbe Stelle geändert, hört es auf und nennt die Dateien. Auf main kommt dann nichts.
"""

import os
import re
import subprocess
import sys
import tempfile
from collections import Counter
from pathlib import Path

ORT = Path(__file__).resolve().parent.parent
NUMMER = re.compile(r"\?v=\d+")
# Wer keinen Namen eingestellt hat, zum Beispiel ein neuer Chat, speichert als Claude
for feld, wert in {"NAME": "Claude", "EMAIL": "noreply@anthropic.com"}.items():
    if subprocess.run(["git", "config", "user." + feld.lower()], cwd=ORT, capture_output=True).returncode:
        for wer in ("AUTHOR", "COMMITTER"):
            os.environ.setdefault(f"GIT_{wer}_{feld}", wert)


def git(*was, darf_scheitern=False):
    e = subprocess.run(["git", *was], cwd=ORT, capture_output=True)
    if e.returncode and not darf_scheitern:
        sys.exit(f"git {' '.join(was)}\n{e.stderr.decode(errors='replace')}")
    return e


def text(*was):
    return git(*was).stdout.decode("utf-8", "replace").strip()


def seiten():
    """Alle Dateien, in denen eine Versionsnummer steht"""
    return [ORT / f for f in text("grep", "-lE", r"\?v=[0-9]+", "--", "*.html", "*.md", "*.js").splitlines()]


def nummer(fassung):
    """Die Versionsnummer, die in einer Fassung am häufigsten vorkommt"""
    zeilen = text("grep", "-hoE", r"\?v=[0-9]+", fassung, "--", "*.html").splitlines()
    return int(Counter(zeilen).most_common(1)[0][0].split("=")[1])


def setze(n):
    for f in seiten():
        alt = f.read_bytes().decode("utf-8")
        neu = NUMMER.sub(f"?v={n}", alt)
        if neu != alt:
            f.write_bytes(neu.encode("utf-8"))


def ohne_nummern(datei):
    """Führt eine Datei noch einmal zusammen und lässt dabei die Versionsnummern weg. Gibt zurück, ob es geklappt hat"""
    with tempfile.TemporaryDirectory() as t:
        teile = []
        for stufe in (2, 1, 3):  # eigene Fassung, gemeinsamer Vorgänger, Fassung von main
            e = git("show", f":{stufe}:{datei}", darf_scheitern=True)
            if e.returncode:
                return False
            try:
                inhalt = NUMMER.sub("?v=0", e.stdout.decode("utf-8"))
            except UnicodeDecodeError:
                return False
            teile.append(Path(t, str(stufe)))
            teile[-1].write_bytes(inhalt.encode("utf-8"))
        e = git("merge-file", "-p", *map(str, teile), darf_scheitern=True)
        if e.returncode:
            return False
        (ORT / datei).write_bytes(e.stdout)
        git("add", "--", datei)
        return True


def holen():
    zweig = text("branch", "--show-current")
    if zweig in ("", "main"):
        sys.exit("Bitte auf dem eigenen Branch arbeiten: git switch Informatik oder git switch Mathematik")
    if text("status", "--porcelain"):
        sys.exit("Es gibt Änderungen ohne Commit. Bitte erst speichern: git add -A und git commit")
    git("fetch", "-q", "origin")
    quellen = [
        q
        for q in ("origin/" + zweig, "origin/main")
        if not git("rev-parse", "-q", "--verify", q, darf_scheitern=True).returncode
    ]
    for quelle in quellen:
        if not git("merge-base", "--is-ancestor", quelle, "HEAD", darf_scheitern=True).returncode:
            continue  # ist schon drin
        git("merge", "--no-commit", "--no-ff", quelle, darf_scheitern=True)
        offen = [d for d in text("diff", "--name-only", "--diff-filter=U").splitlines() if not ohne_nummern(d)]
        if offen:
            sys.exit(
                f"Hier haben dieser Branch und {quelle} dieselbe Stelle geändert:\n  "
                + "\n  ".join(offen)
                + "\nBitte von Hand zusammenführen, dann git add und git commit, danach noch einmal starten."
                + "\nZurück geht es mit git merge --abort. Auf main wurde nichts geändert."
            )
        setze(nummer("origin/main"))
        git("add", "-A")
        git("commit", "-q", "-m", f"Neuester Stand von {quelle.split('/')[1]} dazugeholt")
        print(f"Dazugeholt: {quelle}")
    return zweig


def veroeffentlichen():
    for _ in range(5):
        zweig = holen()
        geaendert = text("diff", "--name-only", "origin/main", "HEAD").splitlines()
        if not geaendert:
            return print("Auf main ist schon alles da.")
        n = nummer("origin/main")
        if any(d.startswith(("js/", "css/", "inhalte/", "bilder/")) for d in geaendert):
            n += 1
        setze(n)
        if text("status", "--porcelain"):
            git("commit", "-aqm", f"Version {n}")
        git("push", "-q", "origin", "HEAD:refs/heads/" + zweig)
        if not git("push", "-q", "origin", "HEAD:refs/heads/main", darf_scheitern=True).returncode:
            return print(
                f"Auf main: {text('rev-parse', '--short', 'HEAD')}, Version {n}, {len(geaendert)} Dateien. In ein, zwei Minuten ist es auf der Webseite."
            )
        print("Inzwischen kam etwas Neues auf main. Ich hole es und versuche es noch einmal.")
    sys.exit("Es hat fünfmal nicht geklappt. Bitte später noch einmal versuchen.")


if __name__ == "__main__":
    holen() if sys.argv[1:] == ["holen"] else veroeffentlichen()
