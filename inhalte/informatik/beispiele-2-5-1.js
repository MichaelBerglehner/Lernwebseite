/* Fertige Netze für die Seite netzlabor.html (js/netz/frei.js). Den Aufbau eines Netzes erklärt js/netz/kern.js.
   [Name, Satz dazu, Netz] */
const BEISPIELE_251 = [
  [
    "Zwei Computer",
    "Das kleinste Netz der Welt. Tippe auf Ada und gib unter „Befehle“ ping 192.168.1.11 ein.",
    {
      g: [
        ["laptop", "Ada", 300, 300, { ip: "192.168.1.10/24", wer: "ada" }],
        ["pc", "Klaas", 700, 300, { ip: "192.168.1.11/24", wer: "klaas" }],
      ],
      k: ["Ada|Klaas"],
    },
  ],
  [
    "Computerraum",
    "Ein Stern mit Drucker. Zieh ein Kabel heraus und probier, wer sich noch erreicht.",
    {
      g: [
        ["switch", "Switch", 500, 290],
        ["pc", "Lehrkraft", 500, 90, { ip: "192.168.1.10/24" }],
        ["pc", "PC 1", 130, 130, { ip: "192.168.1.11/24" }],
        ["pc", "PC 2", 130, 300, { ip: "192.168.1.12/24" }],
        ["pc", "PC 3", 130, 470, { ip: "192.168.1.13/24" }],
        ["pc", "PC 4", 870, 130, { ip: "192.168.1.14/24" }],
        ["pc", "PC 5", 870, 300, { ip: "192.168.1.15/24" }],
        ["pc", "PC 6", 870, 470, { ip: "192.168.1.16/24" }],
        ["drucker", "Drucker", 660, 450, { ip: "192.168.1.20/24" }],
      ],
      k: ["Lehrkraft|Switch", "PC 1|Switch", "PC 2|Switch", "PC 3|Switch", "PC 4|Switch", "PC 5|Switch", "PC 6|Switch", "Drucker|Switch"],
    },
  ],
  [
    "Zu Hause",
    "Router, Switch, Access Point und DHCP-Server stecken daheim in einem einzigen Kasten. Hier siehst du sie einzeln.",
    {
      reichweite: 230,
      g: [
        ["router", "Router", 480, 250, { ip: ["192.168.0.1/24", "100.64.0.2/24"], gateway: "100.64.0.1", dienste: { dhcp: { von: "192.168.0.20", bis: "192.168.0.200", gateway: "192.168.0.1", dns: "203.0.113.5" } } }],
        ["switch", "Switch", 290, 250],
        ["ap", "WLAN", 290, 430, { wlan: "Zuhause/sehr-geheim" }],
        ["pc", "PC", 100, 130, { dhcp: true }],
        ["drucker", "Drucker", 100, 300, { ip: "192.168.0.10/24", gateway: "192.168.0.1" }],
        ["handy", "Handy", 120, 480, { dhcp: true, wlan: "Zuhause/sehr-geheim" }],
        ["tablet", "Tablet", 440, 480, { dhcp: true, wlan: "Zuhause/sehr-geheim" }],
        ["router", "Anbieter", 680, 250, { ip: ["100.64.0.1/24", "203.0.113.1/24"] }],
        ["switch", "Rechenzentrum", 830, 330],
        ["server", "DNS", 900, 130, { ip: "203.0.113.5/24", gateway: "203.0.113.1", dienste: { dns: { liste: [["www.watt.riff", "203.0.113.20"]] } } }],
        ["server", "Webserver", 880, 480, { ip: "203.0.113.20/24", gateway: "203.0.113.1", dienste: { web: { seiten: { "index.html": "<h1>Watt-Museum</h1>\n<p>Heute: 300 Sorten Schlick.</p>" } } } }],
      ],
      k: ["Router:1|Switch", "Switch|WLAN", "PC|Switch", "Drucker|Switch", "Router:2|Anbieter:1", "Anbieter:2|Rechenzentrum", "DNS|Rechenzentrum", "Webserver|Rechenzentrum"],
    },
  ],
  [
    "Schule mit zwei Netzen",
    "Unterricht und Verwaltung haben eigene Netze. Der Router verbindet sie.",
    {
      g: [
        ["router", "Router", 500, 300, { ip: ["172.16.0.1/16", "10.1.0.1/16"] }],
        ["switch", "Unterricht", 280, 300],
        ["switch", "Verwaltung", 720, 300],
        ["pc", "Raum 101", 90, 120, { ip: "172.16.1.1/16", gateway: "172.16.0.1", dns: "172.16.0.5" }],
        ["pc", "Raum 102", 90, 300, { ip: "172.16.1.2/16", gateway: "172.16.0.1", dns: "172.16.0.5" }],
        ["tablet", "Tablet 9a", 110, 500, { ip: "172.16.9.1/16", gateway: "172.16.0.1", dns: "172.16.0.5", wlan: "Schule/pausenbrot" }],
        ["ap", "WLAN", 300, 480, { wlan: "Schule/pausenbrot" }],
        ["server", "Schulserver", 330, 110, { ip: "172.16.0.5/16", gateway: "172.16.0.1", dienste: { web: { seiten: { "index.html": "<h1>Vertretungsplan</h1>\n<p>Heute fällt nichts aus. Leider.</p>" } }, dns: { liste: [["plan.schule.lan", "172.16.0.5"]] } } }],
        ["pc", "Sekretariat", 900, 150, { ip: "10.1.0.10/16", gateway: "10.1.0.1", dns: "172.16.0.5" }],
        ["pc", "Schulleitung", 900, 320, { ip: "10.1.0.11/16", gateway: "10.1.0.1", dns: "172.16.0.5" }],
        ["drucker", "Drucker", 860, 490, { ip: "10.1.0.20/16", gateway: "10.1.0.1" }],
      ],
      k: ["Router:1|Unterricht", "Router:2|Verwaltung", "Raum 101|Unterricht", "Raum 102|Unterricht", "WLAN|Unterricht", "Schulserver|Unterricht", "Sekretariat|Verwaltung", "Schulleitung|Verwaltung", "Drucker|Verwaltung"],
    },
  ],
  [
    "Kleines Internet",
    "Drei Router im Kreis. Öffne bei Ada www.watt.riff, zieh danach ein Kabel zwischen zwei Routern heraus und lade noch einmal.",
    {
      g: [
        ["router", "Nord", 500, 110, { ip: ["192.168.1.1/24", "10.12.0.1/16", "10.13.0.1/16"] }],
        ["router", "West", 290, 330, { ip: ["192.168.2.1/24", "10.12.0.2/16", "10.23.0.1/16"] }],
        ["router", "Ost", 710, 330, { ip: ["192.168.3.1/24", "10.13.0.2/16", "10.23.0.2/16"] }],
        ["laptop", "Ada", 230, 100, { ip: "192.168.1.10/24", gateway: "192.168.1.1", dns: "192.168.3.5", wer: "ada" }],
        ["pc", "Nele", 85, 250, { ip: "192.168.2.10/24", gateway: "192.168.2.1", dns: "192.168.3.5", wer: "nele" }],
        ["server", "Museum", 90, 520, { ip: "192.168.2.20/24", gateway: "192.168.2.1", dienste: { web: { seiten: { "index.html": "<h1>Watt-Museum</h1>\n<p>Heute: 300 Sorten Schlick.</p>" } } } }],
        ["switch", "Switch West", 170, 430],
        ["switch", "Switch Ost", 830, 430],
        ["server", "Dennis", 915, 250, { ip: "192.168.3.5/24", gateway: "192.168.3.1", wer: "dennis", dienste: { dns: { liste: [["www.watt.riff", "192.168.2.20"], ["www.kino.riff", "192.168.3.20"]] } } }],
        ["server", "Kino", 915, 520, { ip: "192.168.3.20/24", gateway: "192.168.3.1", dienste: { web: { seiten: { "index.html": "<h1>Wrack-Kino</h1>\n<p>Popcorn mit Algen oder ohne.</p>" } } } }],
      ],
      k: ["Nord:1|Ada", "Nord:2|West:2", "Nord:3|Ost:2", "West:3|Ost:3", "West:1|Switch West", "Ost:1|Switch Ost", "Nele|Switch West", "Museum|Switch West", "Dennis|Switch Ost", "Kino|Switch Ost"],
    },
  ],
  [
    "Post für Kurt",
    "Alles ist eingerichtet. Öffne bei Ada „E-Mail“ und schreib an kurt@watt.riff.",
    {
      g: [
        ["switch", "Sven", 500, 300, { wer: "sven" }],
        ["laptop", "Ada", 160, 160, { ip: "192.168.1.10/24", dns: "192.168.1.5", wer: "ada", post: { adresse: "ada@watt.riff", server: "mail.watt.riff" } }],
        ["laptop", "Kurt", 160, 440, { ip: "192.168.1.11/24", dns: "192.168.1.5", wer: "kurt", post: { adresse: "kurt@watt.riff", server: "mail.watt.riff" } }],
        ["server", "Dennis", 830, 160, { ip: "192.168.1.5/24", wer: "dennis", dienste: { dns: { liste: [["mail.watt.riff", "192.168.1.40"], ["watt.riff", "mail.watt.riff", "MX"]] } } }],
        ["server", "Postamt", 830, 440, { ip: "192.168.1.40/24", dns: "192.168.1.5", dienste: { mail: { domain: "watt.riff", konten: ["ada", "kurt"] } } }],
      ],
      k: ["Ada|Sven", "Kurt|Sven", "Dennis|Sven", "Postamt|Sven"],
    },
  ],
];
