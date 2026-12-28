/* Kleine Werkzeuge zum Ausprobieren in den Kacheln, zum Beispiel Morse-Übersetzer, Farbmischer oder Box-Modell.

   In den Inhalten steht dafür ein Schritt mit { art: "werkzeug", name: "morse" }, manchmal dazu daten: {...}.
   Jedes Modul hat hier eine eigene Datei. Sie trägt ihre Werkzeuge in WERKZEUGE ein:
   name: { titel: "Überschrift", bau(el, daten) { ... zeichnet das Werkzeug in das Element el ... } }
   Diese Datei muss vor den anderen geladen werden. */
const WERKZEUGE = {};
