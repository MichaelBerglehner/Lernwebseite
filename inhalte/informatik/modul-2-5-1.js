/* Probe */
THEMEN.i251.kapitel = [
  { titel: "Probe", bild: "bilder/informatik/i251.svg", info: "x", start: "x",
    schritte: [
      { art: "netz", titel: "Zieh den ersten Faden", min: 8, text: "<p>Ada will mit Klaas reden. Noch liegt kein Kabel zwischen ihnen.</p>",
        netz: { einfach: true, g: [["laptop", "Ada", 250, 200, { ip: "192.168.1.10/24" }], ["pc", "Klaas", 700, 200, { ip: "192.168.1.11/24" }], ["tablet", "Dennis", 500, 430, { ip: "192.168.1.12/24" }]], k: [] },
        ohneAdressen: true, bau: ["kabel", "weg", "switch"], hoechstens: { switch: 1 }, reiter: ["ping"],
        ziele: [
          { t: "Verbinde Ada und Klaas mit einem Kabel.", kabel: [["Ada", "Klaas"]], tipp: "Tippe oben auf „Kabel“, dann auf Ada und danach auf Klaas." },
          { t: "Öffne Ada und pinge Klaas an.", getan: { was: "ping", bei: "Ada", ziel: "Klaas", ok: true } },
        ],
        loesung: (n, h) => { n.verbinden("Ada", "Klaas"); h.tu("Ada", "ping 192.168.1.11"); },
        ende: "Das Lämpchen am Kabel leuchtet grün, wenn die Verbindung steht.",
      },
      { art: "netz", titel: "Zwei Netze", min: 8, text: "<p>Zwei Netze, ein Router. Stell alles ein.</p>",
        netz: { g: [["laptop", "Ada", 120, 180, { ip: "192.168.1.10/24", dns: "10.0.0.3" }], ["pc", "Klaas", 120, 420, { ip: "192.168.1.11/24", gateway: "192.168.1.1", dns: "10.0.0.3" }], ["switch", "Sven", 310, 300], ["router", "Ruth", 500, 300, { ip: ["192.168.1.1/24", "10.0.0.1/8"] }], ["switch", "Svenja", 690, 300], ["server", "Muschel", 880, 160, { ip: "10.0.0.2/8", gateway: "10.0.0.1", dienste: { web: { seiten: { "index.html": "<h1>Moin!</h1><p>Hier ist die <b>Muschelbank</b>. <a href='fische.html'>Fische</a></p>", "fische.html": "<h1>Fische</h1>" } } } }], ["server", "Dennis", 880, 440, { ip: "10.0.0.3/8", gateway: "10.0.0.1", dienste: { dns: { liste: [["www.muschel.de", "10.0.0.2"]] } } }]], k: ["Ada|Sven", "Klaas|Sven", "Sven|Ruth:1", "Ruth:2|Svenja", "Svenja|Muschel", "Svenja|Dennis"] },
        zonen: [["Netz 192.168.1.0", 30, 60, 380, 480], ["Netz 10.0.0.0", 600, 60, 370, 480, "#e3f6dc"]],
        bau: ["kabel", "weg", "pc", "laptop", "switch"], reiter: ["adresse", "befehle", "browser", "tabelle", "anschluss", "dienste", "mitschrift"], auswahl: "Ada", schichten: true, lesezeichen: ["www.muschel.de"],
        ziele: [
          { t: "Gib Ada das richtige Standardgateway.", hat: { Ada: { gateway: "192.168.1.1" } }, tipp: "Das ist die Adresse von Ruth auf Adas Seite." },
          { t: "Ada erreicht den Server Muschel.", erreicht: ["Ada", "Muschel"] },
          { t: "Öffne bei Ada www.muschel.de", getan: { was: "seite", bei: "Ada", ok: true } },
        ],
        loesung: (n, h) => { n.g("Ada").gateway = "192.168.1.1"; n.neu(); n.hole(n.g("Ada"), "www.muschel.de", e => h.getan({ was: "seite", bei: "Ada", adresse: "www.muschel.de", ok: e.ok })); h.warte(); },
      },
    ],
  },
];
