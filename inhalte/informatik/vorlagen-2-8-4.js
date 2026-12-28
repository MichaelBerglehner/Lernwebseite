/* Vorlagen für die Webwerkstatt (Modul 2.8.4). Eine Vorlage ist eine Liste von Dateien: {"index.html": Text,
   "bilder/rakete.jpg": "@Ort der Datei"}.
   Ein Schritt in modul-2-8-4.js nennt sie bei start (damit geht es los), ziel („So soll es aussehen“) oder
   ersatz (für alle, die ihre ZIP-Datei nicht dabeihaben).
   G baut das Grundgerüst: Titel, Inhalt des Körpers, zusätzliche Zeilen für den Kopf. Ganz unten steht die
   Bildersammlung für eigene Webseiten. */
const WEBVORLAGEN = (() => {
  const G = (titel, koerper, kopf = "") => `<!DOCTYPE html>
<html lang="de">
<head>
  <meta charset="utf-8">${kopf}
  <title>${titel}</title>
</head>
<body>
${koerper}
</body>
</html>
`;

  const STIL = `
  <link rel="stylesheet" href="style.css">`;
  const HANDY = `
  <meta name="viewport" content="width=device-width, initial-scale=1">`;
  const W = "@bilder/werkstatt/";
  const B = "@bilder/web/";
  const V = { leer: { "index.html": "" }, geruest: { "index.html": G("Titel", "  <h1>Überschrift</h1>") } };

  /* ---------- Kapitel 1 bis 3: erste Schritte ---------- */
  V.ag = {
    "index.html": G(
      "Weltraum-AG",
      `  <h1>Weltraum-AG</h1>
  <p>Wir bauen Raketen und beobachten Sterne.</p>
  <img src="bilder/rakete.jpg" alt="Eine Rakete steht nachts auf der Startrampe">
  <h2>Unser nächstes Treffen</h2>
  <p>Mittwoch um <strong>14 Uhr</strong> im Physiksaal</p>
  <p>Mitmachen können alle ab Klasse 7.</p>`,
      HANDY + STIL,
    ),
    "style.css": `body {
  background-color: #123a7a;
  color: white;
  font-family: Verdana, sans-serif;
  padding: 20px;
}

h1 {
  color: #ffe14d;
  font-size: 44px;
}

img {
  max-width: 100%;
  border-radius: 12px;
}
`,
    "bilder/rakete.jpg": W + "rakete.jpg",
  };

  V.erste = {
    "index.html": G(
      "Meine erste Seite",
      `  <!-- Meine erste Webseite -->
  <h1>Hallo, ich bin Alex</h1>
  <p>Ich spiele seit drei Jahren Volleyball und lerne gerade Gitarre.</p>
  <h2>Mein Lieblingsort</h2>
  <p>Am liebsten bin ich an der Isar, wenn die Sonne scheint.</p>`,
    ),
  };

  V.heil = {
    "index.html": G(
      "Volleyball am Nachmittag",
      `  <h1>Volleyball am Nachmittag</h1>
  <p>Wir spielen jeden Donnerstag in der großen Halle.</p>
  <h2>Mitmachen</h2>
  <p>Bring Sportschuhe mit hellen Sohlen mit.</p>
  <h2>Fragen?</h2>
  <p>Frag im Sekretariat nach.</p>`,
    ),
  };

  V.kaputt = {
    "index.html": `<!DOCTYPE html>
<html lang="de">
<head>
  <meta charset="utf-8">
  <title>Volleyball am Nachmittag<title>
</head>
<body>
  <h1>Volleyball am Nachmittag</h2>
  <p>Wir spielen jeden Donnerstag in der großen Halle.<p>
  <h2>Mitmachen</h2
  <p>Bring Sportschuhe mit hellen Sohlen mit.</p>
  <h2>Fragen?<h2/>
  p>Frag im Sekretariat nach.</p>
</body>
</html>
`,
  };

  const nachtText = `  <p>Am 14. Dezember beobachten wir Sternschnuppen. Treffpunkt ist um 19 Uhr auf dem Sportplatz.</p>`;
  const nachtFett = nachtText.replace("19 Uhr", "<strong>19 Uhr</strong>");

  V.nacht0 = {
    "index.html": G(
      "Sternennacht",
      `  <p>Sternennacht an der Schule</p>
${nachtText}
  <p>Das nimmst du mit</p>
  <p>Taschenlampe, Decke, warme Jacke</p>
  <p>So läuft der Abend ab</p>
  <p>Begrüßung, Teleskope aufbauen, Planeten suchen, Sternschnuppen zählen</p>
  <p>Wir treffen uns nur bei klarem Himmel.</p>
  <p>Realschule am Park, Sternstraße 5, 80000 Musterstadt</p>`,
    ),
  };

  V.nacht1 = {
    "index.html": G(
      "Sternennacht",
      `  <h1>Sternennacht an der Schule</h1>
${nachtFett}
  <h2>Das nimmst du mit</h2>
  <ul>
    <li>Taschenlampe</li>
    <li>Decke</li>
    <li>warme Jacke</li>
  </ul>
  <h2>So läuft der Abend ab</h2>
  <ol>
    <li>Begrüßung</li>
    <li>Teleskope aufbauen</li>
    <li>Planeten suchen</li>
    <li>Sternschnuppen zählen</li>
  </ol>
  <p>Wir treffen uns <em>nur</em> bei klarem Himmel.</p>
  <p>Realschule am Park<br>Sternstraße 5<br>80000 Musterstadt</p>`,
    ),
  };

  V.nacht2 = {
    "index.html": G(
      "Sternennacht",
      `  <header>
    <h1>Sternennacht an der Schule</h1>
  </header>
  <main>
  ${nachtFett}
    <section>
      <h2>Das nimmst du mit</h2>
      <ul>
        <li>Taschenlampe</li>
        <li>Decke</li>
        <li>warme Jacke</li>
      </ul>
    </section>
    <section>
      <h2>So läuft der Abend ab</h2>
      <ol>
        <li>Begrüßung</li>
        <li>Teleskope aufbauen</li>
        <li>Planeten suchen</li>
        <li>Sternschnuppen zählen</li>
      </ol>
    </section>
    <p>Wir treffen uns <em>nur</em> bei klarem Himmel.</p>
  </main>
  <footer>
    <p>Realschule am Park<br>Sternstraße 5<br>80000 Musterstadt</p>
  </footer>`,
    ),
  };

  /* ---------- Kapitel 4 bis 14: die eigene Webseite ---------- */
  V.mein0 = {
    "index.html": G(
      "Titel deiner Webseite",
      `  <header>
    <h1>Titel deiner Webseite</h1>
  </header>
  <main>
    <p>Hier steht, worum es geht.</p>
  </main>
  <footer>
    <p>Eine Webseite von …</p>
  </footer>`,
    ),
  };

  /* Beispiel für eine eigene Webseite. Sie wächst mit: Eine Zeile, die mit §7 beginnt, gibt es ab Kapitel 7,
     mit §-7 nur bis dahin. Daraus entstehen beispiel4 bis beispiel14 (Stand am Ende des Kapitels). */
  const NAV = `§5     <nav>
§5       <ul>
§5         <li><a href="index.html">Start</a></li>
§5         <li><a href="rezepte.html">Rezepte</a></li>
§5         <li><a href="kontakt.html">Mitmachen</a></li>
§5       </ul>
§5     </nav>`;

  const FUSS = `  <footer>
    <p>Eine Webseite von Mia</p>
  </footer>
</body>
</html>
`;

  const KOPF = t => `<!DOCTYPE html>
<html lang="de">
<head>
  <meta charset="utf-8">
§13   <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>${t}</title>
§9   <link rel="stylesheet" href="style.css">
</head>
<body>
  <header>
    <h1>${t}</h1>
${NAV}
  </header>
`;

  const BEISPIEL = {
    "index.html": [
      4,
      KOPF("Backen für Anfänger") +
        `  <main>
    <p>Hier findest du einfache Rezepte für alle, die noch nie gebacken haben. Du brauchst keine besonderen Geräte.</p>
§6     <figure>
§6       <img src="bilder/kuchen.svg" alt="Geburtstagskuchen mit rosa Guss und drei Kerzen">
§6       <figcaption>Dieser Kuchen klappt immer. Zeichnung: Lernwebseite Herr Berglehner</figcaption>
§6     </figure>
    <section>
      <h2>Das brauchst du immer</h2>
      <p>Diese Dinge sollten in jeder Küche stehen:</p>
      <ul>
        <li>eine große Schüssel</li>
        <li>eine Waage</li>
        <li>einen Schneebesen</li>
      </ul>
    </section>
    <section>
      <h2>Mein wichtigster Tipp</h2>
§10       <p class="wichtig">Lies das ganze Rezept einmal durch, bevor du anfängst.</p>
      <p>Stell alle Zutaten bereit, dann vergisst du nichts.</p>
    </section>
  </main>
` +
        FUSS,
    ],

    "rezepte.html": [
      5,
      KOPF("Zwei Rezepte") +
        `  <main>
§12     <div class="karten">
§-11     <section>
§11     <section class="karte">
      <h2>Muffins</h2>
§6       <img src="bilder/kuchen.svg" alt="Kuchen mit rosa Guss, aus dem Teig werden auch Muffins">
      <ol>
        <li>Butter und Zucker verrühren</li>
        <li>Eier, Mehl und Milch dazugeben</li>
        <li>Teig in die Förmchen füllen</li>
      </ol>
    </section>
§-11     <section>
§11     <section class="karte">
      <h2>Pizza</h2>
§6       <img src="bilder/pizza.svg" alt="Runde Pizza mit Salami, Oliven und Basilikum">
      <ol>
        <li>Teig ausrollen</li>
        <li>Mit Tomatensoße bestreichen</li>
        <li>Belegen, wie du magst</li>
      </ol>
    </section>
§12     </div>
§7     <table>
§7       <caption>Backzeiten</caption>
§7       <tr>
§7         <th>Gebäck</th>
§7         <th>Temperatur</th>
§7         <th>Zeit</th>
§7       </tr>
§7       <tr>
§7         <td>Muffins</td>
§7         <td>180 °C</td>
§7         <td>20 Minuten</td>
§7       </tr>
§7       <tr>
§7         <td>Pizza</td>
§7         <td>220 °C</td>
§7         <td>15 Minuten</td>
§7       </tr>
§7     </table>
  </main>
` +
        FUSS,
    ],

    "kontakt.html": [
      5,
      KOPF("Mitmachen") +
        `  <main>
    <p>Hast du auch ein gutes Rezept? Dann schreib mir.</p>
§10     <p class="wichtig">Gib keine Adresse und keine Telefonnummer an.</p>
§8     <form>
§8       <label for="name">Dein Spitzname</label>
§8       <input type="text" id="name" name="name" required>
§8       <label for="art">Was ist es?</label>
§8       <select id="art" name="art">
§8         <option>Kuchen</option>
§8         <option>Herzhaftes</option>
§8       </select>
§8       <label for="rezept">Dein Rezept</label>
§8       <textarea id="rezept" name="rezept" rows="5"></textarea>
§8       <button>Abschicken</button>
§8     </form>
  </main>
` +
        FUSS,
    ],

    "style.css": [
      9,
      `body {
  background-color: #fff6e9;
  color: #3a2413;
  font-family: Verdana, sans-serif;
  line-height: 1.6;
§11   margin: 0;
}

h1 {
  color: #a3262a;
  font-size: 38px;
}

h2 {
  color: #a3262a;
}
§10 
§10 nav a {
§10   color: #a3262a;
§10   text-decoration: none;
§10 }
§10 
§10 nav a:hover {
§10   text-decoration: underline;
§10 }
§10 
§10 .wichtig {
§10   background-color: #ffe08a;
§11   padding: 12px 16px;
§11   border-radius: 8px;
§10 }
§11 
§11 header, main, footer {
§11   max-width: 900px;
§11   margin: 0 auto;
§11   padding: 0 20px;
§11 }
§11 
§11 .karte {
§11   background-color: white;
§11   border: 2px solid #a3262a;
§11   border-radius: 12px;
§11   padding: 16px;
§11   margin-bottom: 20px;
§11 }
§12 
§12 nav ul {
§12   display: flex;
§12   gap: 24px;
§12   list-style: none;
§12   padding: 0;
§12 }
§12 
§12 .karten {
§12   display: grid;
§12   grid-template-columns: 1fr 1fr;
§12   gap: 20px;
§12 }
§12 
§12 img {
§12   max-width: 100%;
§12 }
§13 
§13 @media (max-width: 600px) {
§13   .karten {
§13     grid-template-columns: 1fr;
§13   }
§13 }
`,
    ],

    "bilder/kuchen.svg": [6, B + "kuchen.svg"],
    "bilder/pizza.svg": [6, B + "pizza.svg"],
  };

  for (let n = 4; n < 15; n++) {
    V["beispiel" + n] = Object.fromEntries(
      Object.entries(BEISPIEL)
        .filter(([, [ab]]) => ab <= n)
        .map(([d, [, t]]) => [
          d,
          t
            .split("\n")
            .filter(z => {
              const k = +(/^§(-?\d+)/.exec(z)?.[1] || 0);
              return k < 0 ? n < -k : n >= k;
            })
            .map(z => z.replace(/^§-?\d+ /, ""))
            .join("\n"),
        ]),
    );
  }

  /* ---------- Kapitel 5: Links ---------- */
  const nav = `    <nav>
      <ul>
        <li><a href="index.html">Start</a></li>
        <li><a href="team.html">Team</a></li>
        <li><a href="raketen.html">Raketen</a></li>
      </ul>
    </nav>`;

  const seite = (titel, inhalt, n, kopf) =>
    G(
      titel,
      `  <header>
    <h1>${titel}</h1>${n ? "\n" + nav : ""}
  </header>
  <main>
${inhalt}
  </main>
  <footer>
    <p>Weltraum-AG der Realschule am Park</p>
  </footer>`,
      kopf,
    );

  const start = (team = "Lerne unser Team kennen") => `    <p>Wir bauen Raketen und beobachten Sterne.</p>
    <h2>Wer wir sind</h2>
    <p>${team}</p>
    <h2>Unser nächstes Treffen</h2>
    <p>Mittwoch um <strong>14 Uhr</strong> im Physiksaal</p>`;

  const team = (zurueck = "") => `    <p>Bei uns hat jeder eine Aufgabe.</p>
    <ul>
      <li>Lena baut die Raketen.</li>
      <li>Emir kümmert sich um die Teleskope.</li>
      <li>Sofia schreibt die Berichte.</li>
    </ul>${zurueck}`;

  const raketen = (
    oben = "",
    id = "",
    esa = "",
  ) => `    <p>Drei Raketen, vom Bastelbogen bis zum großen Vorbild.</p>${oben}
    <h2>Die Papierrakete</h2>
    <p>Du brauchst nur ein Blatt Papier und einen Strohhalm.</p>
    <p>Rolle das Papier um den Halm, klebe es fest und knicke die Spitze um. Dann pustest du kräftig.</p>
    <p>Mit drei Flügeln am unteren Ende fliegt sie viel gerader. Probiere aus, wie groß die Flügel sein müssen.</p>
    <h2>Die Wasserrakete</h2>
    <p>Eine Plastikflasche, etwas Wasser und eine Luftpumpe genügen.</p>
    <p>Die Luft drückt das Wasser nach unten hinaus, und die Flasche schießt nach oben. Das ist das Rückstoßprinzip.</p>
    <p>Wir starten sie nur auf dem Sportplatz, mit Schutzbrille und viel Abstand.</p>
    <h2${id}>Die Ariane 6</h2>
    <p>Sie ist die große europäische Rakete und flog 2024 zum ersten Mal.</p>
    <p>Gestartet wird sie in Südamerika, in Französisch-Guayana. In der Nähe des Äquators hilft die Drehung der Erde beim Start mit.</p>${esa}`;

  V.links0 = {
    "index.html": seite("Weltraum-AG", start()),
    "team.html": seite("Unser Team", team()),
    "raketen.html": seite("Unsere Raketen", raketen()),
  };

  const linkTeam = '<a href="team.html">Lerne unser Team kennen</a>';
  const linkZurueck = '\n    <p><a href="index.html">Zurück zur Startseite</a></p>';

  const raketenFertig = raketen(
    '\n    <p><a href="#ariane">Direkt zur Ariane 6</a></p>',
    ' id="ariane"',
    '\n    <p><a href="https://www.esa.int">Mehr bei der Europäischen Weltraumorganisation ESA</a></p>',
  );

  V.links1 = {
    "index.html": seite("Weltraum-AG", start(linkTeam), true),
    "team.html": seite("Unser Team", team(linkZurueck), true),
    "raketen.html": seite("Unsere Raketen", raketenFertig, true),
  };

  const raum = (t, x, L) =>
    G(
      t,
      `  <h1>${t}</h1>
  <p>${x}</p>
  <ul>
${L.map(([z, n]) => `    <li><a href="${z}">${n}</a></li>`).join("\n")}
  </ul>`,
      STIL,
    );

  V.abenteuer = {
    "index.html": raum(
      "Stromausfall",
      "Du wachst in deiner Koje auf. Auf der Raumstation ist es dunkel und still. Nur ein rotes Licht blinkt im Gang.",
      [
        ["labor.html", "Du gehst nach links ins Labor"],
        ["schleuse.html", "Du gehst nach rechts zur Luftschleuse"],
      ],
    ),
    "labor.html": raum(
      "Im Labor",
      "Auf dem Tisch liegt eine Taschenlampe. Hinter dem Schrank hörst du ein leises Kratzen.",
      [
        ["maschine.html", "Du nimmst die Lampe und suchst den Maschinenraum"],
        ["index.html", "Du gehst lieber zurück"],
      ],
    ),
    "schleuse.html": raum(
      "An der Luftschleuse",
      "Durch das Fenster siehst du die Erde. Auf dem Boden liegt ein Zettel: „Der Hauptschalter ist im Maschinenraum.“",
      [
        ["maschine.html", "Du suchst den Maschinenraum"],
        ["index.html", "Du gehst zurück in den Gang"],
      ],
    ),
    "maschine.html": raum(
      "Im Maschinenraum",
      "Du findest den Hauptschalter und legst ihn um. Das Licht geht an. Geschafft!",
      [["index.html", "Noch einmal spielen"]],
    ),
    "style.css": `body {
  background-color: #10162f;
  color: #e8edf5;
  font-family: Verdana, sans-serif;
  font-size: 18px;
  line-height: 1.7;
  padding: 24px;
}

h1 {
  color: #ff8a5c;
}

a {
  color: #8ed6f8;
}
`,
  };

  /* ---------- Kapitel 6: Bilder, Ton und Video ---------- */
  const medien = (a = "", b = "", t = "", f = "", kopf = "") => ({
    "index.html": G(
      "Der Raketenstart",
      `  <header>
    <h1>Der Raketenstart</h1>
  </header>
  <main>
    <h2>Auf der Startrampe</h2>
    <p>Kurz vor dem Start leuchten alle Scheinwerfer.</p>${a}
    <h2>Das Ziel</h2>
    <p>Fast jeder Lichtpunkt auf diesem Foto ist eine eigene Galaxie.</p>${b}
    <h2>Der Countdown</h2>
    <p>Fünf, vier, drei, zwei, eins, los!</p>${t}
    <h2>Unser Film</h2>
    <p>So stellen wir uns den Start vor.</p>${f}
  </main>`,
      kopf,
    ),
    "bilder/rakete.jpg": W + "rakete.jpg",
    "bilder/weltall.jpg": W + "weltall.jpg",
    "bilder/saturn.svg": B + "saturn.svg",
    "medien/countdown.mp3": "@medien/countdown.mp3",
    "medien/start.mp4": "@medien/start.mp4",
  });

  const fertigeMedien = [
    '\n    <img src="bilder/rakete.jpg" alt="Beleuchtete Rakete auf der Startrampe bei Nacht">',
    `
    <figure>
      <img src="bilder/weltall.jpg" alt="Viele bunte Galaxien vor schwarzem Himmel">
      <figcaption>Foto: NASA/ESA</figcaption>
    </figure>`,
    '\n    <audio src="medien/countdown.mp3" controls></audio>',
    '\n    <video src="medien/start.mp4" controls width="480"></video>',
  ];

  V.medien0 = medien();
  V.medien1 = medien(...fertigeMedien);

  V.medien2 = medien(
    ...fertigeMedien.slice(0, 3),
    fertigeMedien[3].replace("controls", 'controls poster="bilder/rakete.jpg"'),
    '\n  <link rel="icon" href="bilder/saturn.svg">',
  );

  /* ---------- Kapitel 7: Tabellen ---------- */
  const TABSTIL = `/* Diese Datei ist schon fertig. Sie zeichnet die Linien der Tabelle. */
body {
  font-family: Verdana, sans-serif;
  padding: 16px;
}

table {
  border-collapse: collapse;
}

th, td {
  border: 2px solid #123a7a;
  padding: 8px 14px;
  text-align: left;
}

th {
  background-color: #dbe8fb;
}

caption {
  font-weight: bold;
  padding: 8px;
}
`;

  const zeile = (...z) => `    <tr>\n${z.map(x => "      " + x).join("\n")}\n    </tr>`;

  const planetenText = `  <h1>Planeten im Vergleich</h1>
  <p>Die Erde hat am Äquator einen Durchmesser von 12 756 km und braucht 365 Tage für einen Umlauf um die Sonne.</p>
  <p>Der Mars hat einen Durchmesser von 6 792 km und braucht 687 Tage.</p>
  <p>Der Jupiter hat einen Durchmesser von 142 984 km und braucht 4 331 Tage.</p>`;

  V.planeten0 = { "index.html": G("Planeten", planetenText, STIL), "style.css": TABSTIL };

  V.planeten1 = {
    "index.html": G(
      "Planeten",
      planetenText +
        `
  <table>
    <caption>Drei Planeten im Vergleich</caption>
${zeile("<th>Planet</th>", "<th>Durchmesser</th>", "<th>Umlaufzeit</th>")}
${zeile("<th>Erde</th>", "<td>12 756 km</td>", "<td>365 Tage</td>")}
${zeile("<th>Mars</th>", "<td>6 792 km</td>", "<td>687 Tage</td>")}
${zeile("<th>Jupiter</th>", "<td>142 984 km</td>", "<td>4 331 Tage</td>")}
${zeile('<td colspan="3">Quelle: NASA</td>')}
  </table>`,
      STIL,
    ),
    "style.css": TABSTIL,
  };

  const plan = (a, b) =>
    G(
      "Stundenplan",
      `  <h1>Mein Stundenplan</h1>
  <table>
    <caption>Montag bis Mittwoch</caption>
${zeile("<th>Stunde</th>", "<th>Montag</th>", "<th>Dienstag</th>", "<th>Mittwoch</th>")}
${zeile("<th>1</th>", ...a)}
${zeile("<th>2</th>", ...b)}
  </table>`,
      STIL,
    );

  V.stunden0 = {
    "index.html": plan(
      ["<td>Sport</td>", "<td>Mathe</td>", "<td>Deutsch</td>"],
      ["<td>Sport</td>", "<td>Englisch</td>", "<td>IT</td>"],
    ),
    "style.css": TABSTIL,
  };

  V.stunden1 = {
    "index.html": plan(
      ['<td rowspan="2">Sport</td>', "<td>Mathe</td>", "<td>Deutsch</td>"],
      ["<td>Englisch</td>", "<td>IT</td>"],
    ).replace(
      "  </table>",
      zeile('<td colspan="4">Pause</td>') +
        "\n" +
        zeile("<th>3</th>", "<td>Musik</td>", "<td>Physik</td>", "<td>Kunst</td>") +
        "\n  </table>",
    ),
    "style.css": TABSTIL,
  };

  /* ---------- Kapitel 8: Formulare ---------- */
  const FORMSTIL = `/* Diese Datei ist schon fertig. Sie ordnet die Felder untereinander an. */
body {
  font-family: Verdana, sans-serif;
  line-height: 1.5;
  padding: 16px;
}

label {
  display: block;
  margin-top: 14px;
  font-weight: bold;
}

input, select, textarea, button {
  font: inherit;
  padding: 6px 10px;
}

button {
  display: block;
  margin-top: 18px;
}
`;

  const formular = f => ({
    "index.html": G(
      "Anmeldung",
      `  <h1>Anmeldung zur Sternennacht</h1>
  <p>Wir freuen uns auf dich! Fülle bitte alle Felder aus.</p>
  <form>
${f}    <button>Anmelden</button>
  </form>`,
      STIL,
    ),
    "style.css": FORMSTIL,
  });

  V.form0 = formular("");

  V.form1 = formular(`    <label for="vorname">Vorname</label>
    <input type="text" id="vorname" name="vorname" required>
    <label for="mail">E-Mail</label>
    <input type="email" id="mail" name="mail" required>
    <label for="gaeste">Wie viele kommt ihr?</label>
    <input type="number" id="gaeste" name="gaeste" min="1" max="5">
    <label for="essen">Was möchtest du trinken?</label>
    <select id="essen" name="essen">
      <option>Tee</option>
      <option>Kakao</option>
      <option>Wasser</option>
    </select>
    <label><input type="checkbox" name="fernglas"> Ich bringe ein Fernglas mit</label>
`);

  V.quiz0 = {
    "index.html": G(
      "Quiz",
      `  <h1>Das Planeten-Quiz</h1>
  <form>
    <fieldset>
      <legend>Welcher Planet ist der größte?</legend>
      <label><input type="radio" name="frage1" value="Mars"> Mars</label>
      <label><input type="radio" name="frage1" value="Jupiter"> Jupiter</label>
      <label><input type="radio" name="frage1" value="Erde"> Erde</label>
    </fieldset>
    <details>
      <summary>Lösung</summary>
      <p>Jupiter</p>
    </details>
    <button>Fertig</button>
  </form>`,
      STIL,
    ),
    "style.css": FORMSTIL.replace("  font-weight: bold;\n", ""),
  };

  /* ---------- Kapitel 9 und 10: CSS, Klassen, Selektoren ---------- */
  const agSeiten = (kopf, termin = "") => ({
    "index.html": seite(
      "Weltraum-AG",
      `    <p>Wir bauen Raketen und beobachten Sterne.</p>
    <h2>Termine</h2>
    <p${termin}>Mittwoch, 14 Uhr: Wir bauen eine Wasserrakete.</p>
    <p${termin}>Freitag, 19 Uhr: Wir beobachten den Mond.</p>
    <h2>Mitmachen</h2>
    <p>Komm einfach vorbei oder <a href="team.html">frag jemanden aus dem Team</a>.</p>`,
      true,
      kopf,
    ),
    "team.html": seite("Unser Team", team(), true, kopf),
    "raketen.html": seite(
      "Unsere Raketen",
      `    <p>Unsere Wasserrakete flog beim letzten Mal 38 Meter hoch.</p>
    <img src="bilder/rakete.svg" alt="Gezeichnete Rakete fliegt am Mond vorbei">`,
      true,
      kopf,
    ),
    "bilder/rakete.svg": B + "rakete.svg",
  });

  const CSS1 = `body {
  background-color: #123a7a;
  color: white;
  font-family: Verdana, sans-serif;
  line-height: 1.6;
}

h1 {
  color: #ffe14d;
  font-size: 44px;
}

a {
  color: skyblue;
}
`;

  V.css0 = agSeiten("");
  V.css1 = { ...agSeiten(STIL), "style.css": CSS1.replace("\na {\n  color: skyblue;\n}\n", "") };
  V.css1["style.css"] = "/* Farben der Weltraum-AG */\n" + CSS1;
  V.klassen0 = { ...agSeiten(STIL), "style.css": CSS1 };

  const CSS2 =
    CSS1 +
    `
.termin {
  background-color: #ffe14d;
  color: #123a7a;
}

nav a {
  color: white;
  text-decoration: none;
}

nav a:hover {
  color: #ffe14d;
}

h1, h2 {
  font-family: Georgia, serif;
}
`;

  V.klassen1 = { ...agSeiten(STIL, ' class="termin"'), "style.css": CSS2 };

  const liste = `  <h1>Startliste</h1>
  <table>
    <tr>
      <th>Platz</th>
      <th>Rakete</th>
      <th>Höhe</th>
    </tr>
${[
  ["1", "Silberpfeil", "41 m"],
  ["2", "Kometa", "38 m"],
  ["3", "Blitz", "35 m"],
  ["4", "Luna", "29 m"],
  ["5", "Hopser", "12 m"],
]
  .map(z => `    <tr>\n${z.map(x => `      <td>${x}</td>`).join("\n")}\n    </tr>`)
  .join("\n")}
  </table>
  <h2>Links</h2>
  <ul>
    <li><a href="https://www.esa.int">ESA</a></li>
    <li><a href="index.html">Startliste</a></li>
    <li><a href="https://www.dlr.de">DLR</a></li>
  </ul>`;

  const LISTSTIL = `body {
  font-family: Verdana, sans-serif;
  padding: 16px;
}

table {
  border-collapse: collapse;
}

th, td {
  padding: 8px 18px;
  text-align: left;
}
`;

  V.profi0 = { "index.html": G("Startliste", liste, STIL), "style.css": LISTSTIL };

  V.profi1 = {
    "index.html": G("Startliste", liste, STIL),
    "style.css":
      LISTSTIL +
      `
tr:nth-child(even) {
  background-color: #dbe8fb;
}

td:first-child {
  font-weight: bold;
}

a[href^="https"] {
  color: #a3262a;
}
`,
  };

  /* ---------- Kapitel 11: Box-Modell ---------- */
  const karte = (n, b, t, mit) =>
    `      <section class="karte">
${mit ? `        <img src="bilder/${b}.svg" alt="Gezeichneter Planet ${n}">\n` : ""}        <h2>${n}</h2>
        <p>${t}</p>
      </section>`.replace(/^ {2}/gm, mit ? "  " : "");

  const PLANETEN = [
    ["Erde", "erde", "Unser Zuhause. Nur hier kennen wir Leben."],
    ["Mars", "mars", "Rostiger Staub färbt den Planeten rot."],
    ["Jupiter", "jupiter", "Der größte Planet. Sein roter Fleck ist ein riesiger Sturm."],
  ];

  const boxHtml = G(
    "Planeten",
    `  <header>
    <h1>Unsere Nachbarn im All</h1>
  </header>
  <main>
${PLANETEN.map(([n, b, t]) => karte(n, b, t)).join("\n")}
  </main>`,
    STIL,
  );

  const BOX0 = `body {
  background-color: #123a7a;
  color: white;
  font-family: Verdana, sans-serif;
  line-height: 1.6;
}

h1 {
  color: #ffe14d;
}

.karte {
  background-color: white;
  color: #123a7a;
}
`;

  V.box0 = { "index.html": boxHtml, "style.css": BOX0 };

  V.box1 = {
    "index.html": boxHtml,
    "style.css": BOX0.replace(
      "  color: #123a7a;\n}",
      `  color: #123a7a;
  padding: 20px;
  border: 4px solid #ffe14d;
  border-radius: 16px;
  margin-bottom: 24px;
}

main {
  max-width: 700px;
  margin: 0 auto;
}`,
    ),
  };

  const kunst = (z, c) => ({
    "index.html": G(
      "Weltraum aus Boxen",
      `  <h1>Weltraum aus Boxen</h1>
  <div class="himmel">
    <div class="planet"></div>${z}
  </div>`,
      STIL,
    ),
    "style.css": `.himmel {
  background-color: #10162f;
  height: 360px;
  padding: 40px;
}
${c}`,
  });

  V.kunst0 = kunst(
    "",
    `
.planet {
  background-color: #ff8a5c;
  width: 200px;
  height: 200px;
}
`,
  );

  V.kunst1 = kunst(
    '\n    <div class="mond"></div>',
    `
.planet {
  background-color: #ff8a5c;
  width: 200px;
  height: 200px;
  border-radius: 50%;
  border: 6px solid #ffd21f;
  box-shadow: 0 0 40px #ff8a5c;
}

.mond {
  background-color: #e8edf5;
  width: 60px;
  height: 60px;
  border-radius: 50%;
  margin-left: 260px;
}
`,
  );

  /* ---------- Kapitel 12 und 13: Layout und Handy ---------- */
  const layoutHtml = kopf =>
    G(
      "Planeten",
      `  <header>
    <h1>Unsere Nachbarn im All</h1>
    <nav>
      <ul>
        <li><a href="index.html">Planeten</a></li>
        <li><a href="#quelle">Quelle</a></li>
      </ul>
    </nav>
  </header>
  <main>
    <div class="karten">
${PLANETEN.map(([n, b, t]) => karte(n, b, t, true)).join("\n")}
    </div>
  </main>
  <footer id="quelle">
    <p>Zeichnungen: Lernwebseite Herr Berglehner</p>
  </footer>`,
      kopf,
    );

  const LAY0 = `body {
  background-color: #123a7a;
  color: white;
  font-family: Verdana, sans-serif;
  line-height: 1.6;
  margin: 0;
  padding: 24px;
}

h1 {
  color: #ffe14d;
}

nav a {
  color: white;
}

.karte {
  background-color: white;
  color: #123a7a;
  padding: 20px;
  border-radius: 16px;
}
`;

  const LAY1 =
    LAY0 +
    `
nav ul {
  display: flex;
  gap: 24px;
  list-style: none;
  padding: 0;
}

header {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.karten {
  display: grid;
  grid-template-columns: 1fr 1fr 1fr;
  gap: 20px;
}
`;

  const PB = {
    "bilder/erde.svg": B + "erde.svg",
    "bilder/mars.svg": B + "mars.svg",
    "bilder/jupiter.svg": B + "jupiter.svg",
  };

  const BILD = `
.karte img {
  width: 100%;
}
`;

  V.layout0 = { "index.html": layoutHtml(STIL), "style.css": LAY0, ...PB };
  V.layout1 = { "index.html": layoutHtml(STIL), "style.css": LAY1 + BILD, ...PB };

  const HANDYCSS = `
@media (max-width: 600px) {
  .karten {
    grid-template-columns: 1fr;
  }

  header {
    display: block;
  }
}
`;

  V.handy0 = { "index.html": layoutHtml(STIL), "style.css": LAY1, ...PB };

  V.handy1 = {
    "index.html": layoutHtml(HANDY + STIL),
    "style.css":
      LAY1 +
      `
img {
  max-width: 100%;
}
` +
      HANDYCSS,
    ...PB,
  };

  V.handy2 = {
    "index.html": layoutHtml(HANDY + STIL),
    "style.css": V.handy1["style.css"].replace(
      "\n@media",
      `
@media (max-width: 900px) {
  .karten {
    grid-template-columns: 1fr 1fr;
  }
}

@media`,
    ),
    ...PB,
  };

  const GAL = ["katze", "hund", "berge", "meer", "fahrrad", "gitarre", "pizza", "stadt"];

  const galHtml = G(
    "Galerie",
    `  <h1>Meine Bilder</h1>
  <div class="galerie">
${GAL.map(b => `    <img src="bilder/${b}.svg" alt="Zeichnung: ${b[0].toUpperCase() + b.slice(1)}">`).join("\n")}
  </div>`,
    HANDY + STIL,
  );

  const GB = Object.fromEntries(GAL.map(b => ["bilder/" + b + ".svg", B + b + ".svg"]));

  V.galerie0 = {
    "index.html": galHtml,
    "style.css": `body {
  font-family: Verdana, sans-serif;
  padding: 16px;
}
`,
    ...GB,
  };

  V.galerie1 = {
    "index.html": galHtml,
    "style.css": `body {
  font-family: Verdana, sans-serif;
  padding: 16px;
}

.galerie {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(180px, 1fr));
  gap: 16px;
}

.galerie img {
  width: 100%;
  border-radius: 12px;
}
`,
    ...GB,
  };

  /* ---------- Kapitel 14: Probelauf für den Leistungsnachweis ---------- */
  V.probe = {
    "index.html": G(
      "Sommerfest",
      `  <header>
    <h1>Sommerfest der Klasse 9b</h1>
    <p>Am 17. Juli ab 16 Uhr im Schulgarten</p>
  </header>
  <main>
    <img src="bilder/zelt.svg" alt="Orangefarbenes Zelt neben einem Lagerfeuer">
    <h2>Das ist geplant</h2>
    <ul>
      <li>Grillen</li>
      <li>Musik</li>
      <li>Fußballturnier</li>
    </ul>
    <h2>Wer bringt was mit?</h2>
    <table>
      <tr>
        <th>Gruppe</th>
        <th>Aufgabe</th>
      </tr>
      <tr>
        <td>1</td>
        <td>Getränke</td>
      </tr>
      <tr>
        <td>2</td>
        <td>Salate</td>
      </tr>
    </table>
    <p class="hinweis">Bei Regen feiern wir in der <a href="https://www.example.org">Turnhalle</a>.</p>
  </main>`,
      STIL,
    ),
    "style.css": `body {
  background-color: #fff6e9;
  color: #3a2413;
  font-family: Verdana, sans-serif;
  max-width: 700px;
  margin: 0 auto;
  padding: 20px;
}

h1 {
  color: #1f6b0f;
}

.hinweis {
  background-color: #ffe08a;
  padding: 12px;
  border-radius: 8px;
}
`,
    "bilder/zelt.svg": B + "zelt.svg",
  };

  V.probe0 = { "index.html": "", "style.css": "", "bilder/zelt.svg": B + "zelt.svg" };
  return V;
})();

/* Bildersammlung für eigene Webseiten: [Name, Datei, Quelle für die Bildunterschrift]. Die Zeichnungen dürfen
   Schülerinnen und Schüler frei verwenden. */
const WEBSAMMLUNG = [
  ["Fußball", "fussball"],
  ["Skateboard", "skateboard"],
  ["Fahrrad", "fahrrad"],
  ["Gitarre", "gitarre"],
  ["Kopfhörer", "kopfhoerer"],
  ["Gamepad", "gamepad"],
  ["Kamera", "kamera"],
  ["Computer", "computer"],
  ["Bücher", "buecher"],
  ["Katze", "katze"],
  ["Hund", "hund"],
  ["Blume", "blume"],
  ["Pizza", "pizza"],
  ["Kuchen", "kuchen"],
  ["Berge", "berge"],
  ["Meer", "meer"],
  ["Stadt", "stadt"],
  ["Zelt", "zelt"],
  ["Rakete", "rakete"],
  ["Teleskop", "teleskop"],
  ["Astronautin", "astronautin"],
  ["Team", "team"],
  ["Erde", "erde"],
  ["Saturn", "saturn"],
]
  .map(([n, d]) => [n, "bilder/web/" + d + ".svg", "Zeichnung: Lernwebseite Herr Berglehner"])
  .concat([
    ["Katze (Foto)", "bilder/werkstatt/katze.jpg", "Foto: Stéfan van der Walt, CC0"],
    ["Kaffee (Foto)", "bilder/werkstatt/kaffee.jpg", "Foto: Rachel Michetti, CC0"],
    ["Rakete (Foto)", "bilder/werkstatt/rakete.jpg", "Foto: SpaceX"],
    ["Weltall (Foto)", "bilder/werkstatt/weltall.jpg", "Foto: NASA/ESA"],
  ]);
