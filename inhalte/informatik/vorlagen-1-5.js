/* Startbilder und Ziele für Modul 1.5: Vektorwerkstatt und Pixelwerkstatt.

   Aufbau wie in vorlagen-2-8-1.js. Bei Vektorgrafiken sind x und y die Mitte einer Form, b und h Breite und Höhe.
   Die Bilder in bilder/pixakothek/ kommen aus erzeuger/bilder-1-5.py. */
{
  const P = "bilder/pixakothek/";
  const kreis = (x, y, d, fuell, r = {}) => ({ art: "ellipse", x, y, b: d, h: d, fuell, ...r });
  const eckig = (x, y, b, h, fuell, r = {}) => ({ art: "rechteck", x, y, b, h, fuell, ...r });
  const text = (x, y, t, gr, r = {}) => ({ art: "text", x, y, text: t, gr, schrift: "poppins", fuell: "#11181b", ...r });
  const nur = (b, h, ...o) => ({ b, h, ebenen: [{ name: "Ebene 1", o }] });
  const ZIEGEL = "#c86e4b";
  const KUPFER = "#6eb4a0";

  // Das Logo der Pixakothek, (x, y) ist die Mitte, d der Durchmesser
  const logo = (x, y, d) => {
    const k = d / 200;
    const e = (a, c, b, f) => eckig(x + a * k, y + c * k, b * k, b * k, f);
    return {
      art: "gruppe",
      o: [
        kreis(x, y, d, "#1d3f73"),
        e(0, 0, 124, "#ffd21f"),
        e(0, 0, 102, "#ffffff"),
        kreis(x + 9 * k, y - 13 * k, 56 * k, "#e8483b"),
        kreis(x + 9 * k, y - 13 * k, 22 * k, "#ffffff"),
        e(-24, -32, 20, "#e8483b"),
        e(-24, -11, 20, "#f58a2c"),
        e(-24, 10, 20, "#4f9e45"),
        e(-24, 31, 20, "#1a8fd8"),
      ],
    };
  };
  const balken = (x, h, f) => eckig(x, 520 - h / 2, 110, h, f);

  Object.assign(VORLAGEN, {
    // Stunde 2
    figur16: { b: 16, h: 16, farbe: "#ffffff" },

    // Stunde 3: Frauenkirche aus fünf Formen
    kirche15: nur(
      800,
      600,
      kreis(230, 215, 110, KUPFER),
      eckig(230, 380, 100, 300, ZIEGEL),
      kreis(350, 215, 110, KUPFER),
      eckig(350, 380, 100, 300, ZIEGEL),
      eckig(530, 440, 260, 180, ZIEGEL),
    ),

    // Stunde 4: links die Vektorgrafik, rechts dasselbe Logo als Pixelgrafik
    banner15: nur(900, 500, logo(90, 90, 80), {
      art: "bild",
      q: P + "logo-klein.png",
      x: 480,
      y: 90,
      b: 80,
      h: 80,
    }),

    // Stunde 8
    rosiImGarten: {
      b: 900,
      h: 600,
      ebenen: [
        { name: "Hintergrund", bild: P + "garten.jpg" },
        { name: "Rosi", bild: P + "s-rosi.png", b: 330, h: 330, x: 500, y: 262 },
      ],
    },

    // Stunde 9
    halberFalter: {
      b: 900,
      h: 600,
      ebenen: [
        { name: "Hintergrund", farbe: "#cfeefc" },
        { name: "Linke Hälfte", bild: P + "falter-halb.png", x: 130, y: 90 },
      ],
    },

    // Stunde 11
    elefantAusflug: {
      b: 900,
      h: 600,
      ebenen: [
        { name: "Marienplatz", bild: P + "marienplatz.jpg" },
        { name: "Elefant", bild: P + "elefant.jpg", b: 750, h: 500, x: 75, y: 70 },
      ],
    },

    // Stunde 12: drei Säulen, die nicht zu den Zahlen passen. 100 Besucher sind 40 Pixel.
    diagramm15: {
      b: 800,
      h: 600,
      ebenen: [
        {
          name: "Achsen",
          zu: true,
          vor: true,
          o: [
            ...[0, 200, 400, 600, 800, 1000].map(v => eckig(440, 520 - v * 0.4, 640, 2, "#c7d3da")),
            ...[0, 200, 400, 600, 800, 1000].map(v => text(80, 520 - v * 0.4, String(v), 20)),
            eckig(120, 300, 5, 444, "#11181b"),
            eckig(440, 520, 640, 5, "#11181b"),
            text(230, 556, "2024", 24),
            text(430, 556, "2025", 24),
            text(630, 556, "2026", 24),
            text(300, 40, "Besucher in der Pixakothek", 26),
          ],
        },
        { name: "Säulen", o: [balken(230, 60, "#8ed6f8"), balken(430, 180, "#8ed6f8"), balken(630, 408, "#e8483b")] },
      ],
    },
    diagrammZiel15: {
      b: 800,
      h: 600,
      ebenen: [
        { name: "Säulen", o: [balken(230, 392, "#1d7ca1"), balken(430, 400, "#1d7ca1"), balken(630, 408, "#1d7ca1")] },
      ],
    },

    // Stunde 13
    leinwand15: { b: 900, h: 600, farbe: "#ffffff" },
  });
}
