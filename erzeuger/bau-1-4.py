"""Baut Modul 1.4 (Die Vogelpost): Inhalte, QR-Codes und Arbeitsblätter. Die Texte stehen in modul-1-4.py."""

from bauen import baue
from ort import HIER

exec(open(HIER + "modul-1-4.py").read())
baue("1.4", "Informationsaustausch", K, "vogelpost", "Platz für Notizen und Rechnungen")  # noqa: F821
