/* Probe */
THEMEN.i231.kapitel = [
  { titel: "Probe", bild: "bilder/informatik/i231.svg", info: "Probe", material: "PC", start: "Los.",
    schritte: [
      { art: "daten", titel: "Hinweise anschauen", min: 5, text: "<p>Schau dich in der Tabelle um.</p>", bank: "fall", nur: ["HINWEISE"], teile: ["tabelle"], fest: ["entwurf", "daten"],
        ziele: [{ t: "Wie viele Datensätze hat HINWEISE?", antwort: "102", tipp: "Steht unter der Tabelle." }, { t: "Wo war Hinweis Nr 3?", frage: ["Tal", "*Pasing"] }] },
      { art: "daten", titel: "Abfrage im Baukasten", min: 5, text: "<p>Was war am Marienplatz los?</p>", bank: "fall", nur: ["HINWEISE"], teile: ["abfrage"],
        ziele: [{ t: "Zeige von allen Hinweisen nur <b>Ort</b> und <b>Gesehen</b>.", abfrage: "SELECT Ort, Gesehen FROM HINWEISE", tipp: "Tippe bei „Was?“ auf die Spalten." }, { t: "Zeige Zeit und Gesehen vom <b>Marienplatz</b>.", abfrage: "SELECT Zeit, Gesehen FROM HINWEISE WHERE Ort = 'Marienplatz'" }],
        loesung: (W, D) => { W.st.abfrage.sql = "SELECT Ort, Gesehen FROM HINWEISE"; } },
      { art: "daten", titel: "Abfrage in SQL", min: 5, text: "<p>Schreib selbst.</p>", bank: "fall", nur: ["HINWEISE", "TIERE"], teile: ["tabelle", "abfrage"], fest: ["bau", "daten", "entwurf"], start: { abfrage: { sql: "SELECT Ort, Gesehen\nFRM HINWEISE\nWHERE Sicher > 3" } },
        ziele: [{ t: "Alles vom Tal", abfrage: "SELECT * FROM HINWEISE WHERE Ort = 'Tal'" }] },
      { art: "daten", titel: "Tabelle SPUREN anlegen", min: 5, text: "<p>Leg die Tabelle an.</p>", bank: { tabellen: [{ name: "SPUREN", felder: ["Nr AutoWert schluessel", "Fundort Text 30 pflicht", "Fund Text 50", "Gefunden Datum", "Wert Währung", "Echt Ja/Nein"], zeilen: [[1, "Turmstube", "Feder", "2026-06-15", 0.5, true], [2, "Treppe", "Fahrkarte", "2026-06-15", 7.6, false]] }] }, teile: ["tabelle"], start: { tabelle: { sicht: "entwurf" } },
        ziele: [{ t: "Tabelle SPUREN", tabelle: { name: "SPUREN", felder: ["Nr AutoWert schluessel", "Fund Text pflicht"] }, tipp: "Haken bei Pflicht." }] },
      { art: "daten", titel: "Formular bauen", min: 5, text: "<p>Ein Formular für HINWEISE.</p>", bank: () => ({ ...DATENBANKEN.fall, formulare: [{ name: "Zeugen", tabelle: "HINWEISE", titel: "Zeugenaussage", text: "Bitte vollständig ausfüllen.", teile: [{ feld: "Tag", text: "An welchem Tag?", art: "datum" }, { feld: "Zeit", text: "Um wie viel Uhr?", art: "zeit" }, { feld: "Ort", text: "Wo war das?", art: "liste", werte: ["Marienplatz", "Tal"] }, { feld: "Gesehen", art: "lang", text: "Was hast du gesehen?" }, { feld: "Sicher", art: "regler", text: "Wie sicher bist du?", von: 1, bis: 5 }] }] }), teile: ["formular", "tabelle"],
        ziele: [{ t: "Formular", formular: { tabelle: "HINWEISE", felder: { Ort: "liste", Zeuge: "text" } }, tipp: "…" }] },
      { art: "daten", titel: "Bericht", min: 5, text: "<p>Ein Bericht.</p>", bank: () => ({ ...DATENBANKEN.fall, berichte: [{ quelle: "HINWEISE", titel: "Alle Hinweise nach Ort", spalten: ["Tag", "Zeit", "Gesehen"], gruppe: "Ort", ordnung: [{ feld: "Zeit" }], zaehl: true, fuss: "Detektei Frage & Partner", stand: true }] }), teile: ["bericht"],
        ziele: [{ t: "Bericht nach Tag", bericht: { gruppe: "Tag" }, tipp: "…" }] },
      { art: "daten", titel: "Serienbrief", min: 5, text: "<p>Ein Brief.</p>", bank: () => ({ ...DATENBANKEN.fall, abfragen: [{ name: "Altstadt", sql: "SELECT Vorname, Nachname, Strasse, Hausnr, PLZ, Fliegt FROM TIERE WHERE Wohnort = 'Altstadt'" }], briefe: [{ quelle: "Altstadt", kopf: "Detektei Frage & Partner, Viktualienmarkt, München", text: "«Vorname» «Nachname»\n«Strasse» «Hausnr»\n«PLZ» München\n\nHallo «Vorname»,\n\nam Samstag um 12 Uhr kräht Gustl wieder.\n«Wenn Fliegt = Ja: Komm direkt zum Turm geflogen! | Sonst: Nimm die S-Bahn bis Marienplatz.»\n\nDeine Detektei" }] }), teile: ["brief"], export: true,
        ziele: [{ t: "Brief", brief: { felder: ["Vorname", "Wohnort"] }, tipp: "…" }] },
      { art: "daten", titel: "Frei", min: 5, bank: "fall", teile: ["tabelle", "abfrage", "formular", "bericht", "brief"], frei: true },
    ] },
];
