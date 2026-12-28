"""Pfade und Helfer für die Tests. SEITE ist der Ordner der Webseite, er endet mit einem Schrägstrich."""
import functools
import http.server
import os
import threading

__all__ = ["SEITE", "server"]
SEITE = os.path.dirname(os.path.dirname(os.path.abspath(__file__))) + "/"
os.makedirs("/tmp/w", exist_ok=True)  # hier landen Bildschirmfotos


def server(ordner=SEITE):
    """Startet einen kleinen Webserver und liefert seine Adresse."""

    class Still(http.server.SimpleHTTPRequestHandler):
        def log_message(self, *a):
            pass

    s = http.server.ThreadingHTTPServer(("127.0.0.1", 0), functools.partial(Still, directory=ordner))
    threading.Thread(target=s.serve_forever, daemon=True).start()
    return f"http://127.0.0.1:{s.server_port}/"
