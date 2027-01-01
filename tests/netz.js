/* Prüft die Simulation des Netzlabors ohne Browser: node tests/netz.js */
const fs = require("fs"),
  vm = require("vm"),
  path = require("path");
const ORT = path.join(__dirname, "..");
const K = vm.createContext({ console, module: undefined, setTimeout });
const lade = f => vm.runInContext(fs.readFileSync(path.join(ORT, f), "utf8"), K, { filename: f });
[
  "js/netz/kern.js",
  "js/netz/paket.js",
  "js/netz/befehle.js",
  "js/netz/stoerung.js",
  "inhalte/informatik/beispiele-2-5-1.js",
].forEach(lade);
const NETZ = vm.runInContext("NETZ", K);
let gut = 0,
  fehler = 0;
const ist = (was, a, b) => {
  const x = JSON.stringify(a),
    y = JSON.stringify(b);
  if (x === y) gut++;
  else {
    fehler++;
    console.log(`FEHLER ${was}\n   ist:  ${x}\n   soll: ${y}`);
  }
};
const netz = plan => new NETZ.Netz(plan);
// Einen Auftrag ausführen und warten, bis alles ruhig ist
const warte = (n, f) => {
  let e = "nichts";
  f(x => (e = x));
  n.laufeAus();
  return e;
};
const ping = (n, a, ip, o) => warte(n, f => n.ping(n.g(a), ip, f, o));

// ---------- Adressen ----------
ist(
  "zahl",
  [NETZ.zahl("192.168.1.10"), NETZ.zahl("256.1.1.1"), NETZ.zahl("1.2.3"), NETZ.zahl("")],
  [3232235786, null, null, null],
);
ist(
  "laenge",
  ["255.255.255.0", "/16", "255.0.0.0", "255.255.255.192", "255.0.255.0", "", "33"].map(NETZ.laenge),
  [24, 16, 8, 26, null, null, null],
);
ist(
  "netz",
  [NETZ.text(NETZ.netzVon("192.168.1.77", 26)), NETZ.text(NETZ.broadcast("192.168.1.77", 26))],
  ["192.168.1.64", "192.168.1.127"],
);
ist(
  "adressFehler",
  ["192.168.1.10", "192.168.1.0", "192.168.1.255", "127.0.0.1", "300.1.1.1"].map(
    ip => !!NETZ.adressFehler(ip, "255.255.255.0"),
  ),
  [false, true, true, true, true],
);
ist("adressFehler /16", NETZ.adressFehler("172.16.1.0", "255.255.0.0"), "");

// ---------- Zwei Geräte am Kabel ----------
{
  const n = netz({
    g: [
      ["pc", "A", 0, 0, { ip: "10.0.0.1/8" }],
      ["pc", "B", 9, 0, { ip: "10.0.0.2/8" }],
    ],
    k: ["A|B"],
  });
  const e = ping(n, "A", "10.0.0.2");
  ist("ping direkt", [e.ok, e.von, e.ttl], [true, "10.0.0.2", 128]);
  ist("MAC verschieden", n.g("A").karten[0].mac != n.g("B").karten[0].mac, true);
  ist("ARP gelernt", n.g("A").r.arp.get("0|10.0.0.2"), n.g("B").karten[0].mac);
  ist("zweites Kabel geht nicht", typeof n.verbinden("A", "B"), "string");
  ist("eigene Adresse", ping(n, "A", "127.0.0.1").ok, true);
  n.g("B").an = false;
  n.neu();
  ist("ausgeschaltet", ping(n, "A", "10.0.0.2").grund, "kabel");
}
// ---------- Switch, Hub, doppelte Adresse, falsches Netz ----------
{
  const n = netz({
    g: [
      ["switch", "S", 0, 0],
      ["pc", "A", 0, 0, { ip: "192.168.1.1/24" }],
      ["pc", "B", 9, 0, { ip: "192.168.1.2/24" }],
      ["pc", "C", 9, 0, { ip: "192.168.2.3/24" }],
      ["pc", "D", 9, 0, { ip: "192.168.1.2/24" }],
      ["pc", "E", 1, 1],
    ],
    k: ["A|S", "B|S", "C|S", "D|S", "E|S"],
  });
  ist("Switch", ping(n, "A", "192.168.1.2").ok, true);
  ist("anderes Netz ohne Gateway", ping(n, "A", "192.168.2.3").grund, "route");
  ist("niemand da", ping(n, "A", "192.168.1.99").grund, "still");
  ist("keine Adresse", ping(n, "E", "192.168.1.1").grund, "adresse");
  ist(
    "doppelt",
    n.doppelte().map(d => [d[0].name, d[1].name, d[2]]),
    [["B", "D", "192.168.1.2"]],
  );
  ist("Tabelle gelernt", n.g("S").r.tabelle.size >= 2, true);
}
// ---------- Switches im Kreis ----------
{
  const n = netz({
    g: [
      ["switch", "S1", 0, 0],
      ["switch", "S2", 0, 0],
      ["switch", "S3", 0, 0],
      ["pc", "A", 0, 0, { ip: "192.168.1.1" }],
      ["pc", "B", 9, 0, { ip: "192.168.1.2" }],
    ],
    k: ["S1|S2", "S2|S3", "S3|S1", "A|S1", "B|S3"],
  });
  ist("ein Kabel gesperrt", n.gesperrt.size, 1);
  ist("Kreis", ping(n, "A", "192.168.1.2").ok, true);
  n.trennen(n.kabel[0]);
  ist("Kreis mit Lücke", [n.gesperrt.size, ping(n, "A", "192.168.1.2").ok], [0, true]);
}
// ---------- Router ----------
const drei = () => ({
  g: [
    ["pc", "A", 0, 0, { ip: "192.168.1.10/24", gateway: "192.168.1.1" }],
    ["pc", "B", 0, 0, { ip: "10.0.0.5/8", gateway: "10.0.0.1" }],
    ["pc", "C", 0, 0, { ip: "172.16.0.9/16", gateway: "172.16.0.1" }],
    ["router", "R1", 0, 0, { ip: ["192.168.1.1/24", "10.0.0.1/8"] }],
    ["router", "R2", 0, 0, { ip: ["10.0.0.2/8", "172.16.0.1/16"] }],
    ["switch", "S", 0, 0],
  ],
  k: ["A|R1:1", "R1:2|S", "B|S", "R2:1|S", "C|R2:2"],
});
{
  const n = netz(drei());
  const e = ping(n, "A", "10.0.0.5");
  ist("über einen Router", [e.ok, e.ttl], [true, 127]);
  const f = ping(n, "A", "172.16.0.9");
  ist("über zwei Router", [f.ok, f.ttl], [true, 126]);
  ist("TTL 1", (({ ok, grund, von }) => [ok, grund, von])(ping(n, "A", "172.16.0.9", { ttl: 1 })), [
    false,
    "TTL",
    "192.168.1.1",
  ]);
  ist("TTL 2", (({ ok, grund, von }) => [ok, grund, von])(ping(n, "A", "172.16.0.9", { ttl: 2 })), [
    false,
    "TTL",
    "10.0.0.2",
  ]);
  ist("Router kennt das Netz nicht", (({ ok, grund, von }) => [ok, grund, von])(ping(n, "A", "8.8.8.8")), [
    false,
    "unerreichbar",
    "192.168.1.1",
  ]);
  ist("niemand im Zielnetz", (({ ok, grund, von }) => [ok, grund, von])(ping(n, "A", "172.16.0.77")), [
    false,
    "unerreichbar",
    "10.0.0.2",
  ]);
  for (const r of ["R1", "R2"]) n.g(r).auto = false;
  n.neu();
  ist("ohne automatische Routen", ping(n, "A", "172.16.0.9").grund, "unerreichbar");
  n.g("R1").routen.push({ netz: "172.16.0.0", maske: "255.255.0.0", ueber: "10.0.0.2" });
  n.neu();
  ist("Hinweg, aber kein Rückweg", ping(n, "A", "172.16.0.9").grund, "zeit");
  n.g("R2").routen.push({ netz: "192.168.1.0", maske: "255.255.255.0", ueber: "10.0.0.1" });
  n.neu();
  ist("Routen von Hand", ping(n, "A", "172.16.0.9").ok, true);
  const k = n.kopie();
  ist("Kopie", ping(k, "C", "192.168.1.10").ok, true);
}
// ---------- DHCP ----------
{
  const n = netz({
    g: [
      [
        "server",
        "D",
        0,
        0,
        {
          ip: "192.168.5.1/24",
          dienste: {
            dhcp: { von: "192.168.5.100", bis: "192.168.5.101", gateway: "192.168.5.1", dns: "192.168.5.2" },
          },
        },
      ],
      ["switch", "S", 0, 0],
      ["pc", "A", 0, 0, { dhcp: true }],
      ["laptop", "B", 0, 0, { dhcp: true }],
      ["laptop", "C", 0, 0, { dhcp: true }],
    ],
    k: ["D|S", "A|S", "B|S", "C|S"],
  });
  n.dhcpNeu();
  n.laufeAus();
  ist("DHCP verteilt", ["A", "B"].map(x => n.konfig(n.g(x)).ip).sort(), ["192.168.5.100", "192.168.5.101"]);
  ist(
    "DHCP Rest",
    [n.konfig(n.g("A")).gateway, n.konfig(n.g("A")).dns, n.konfig(n.g("A")).maske],
    ["192.168.5.1", "192.168.5.2", "255.255.255.0"],
  );
  ist("Bereich leer: Notfall-Adresse", /^169\.254\./.test(n.konfig(n.g("C")).ip), true);
  const a = n.konfig(n.g("A")).ip;
  n.dhcpHole(n.g("A"));
  n.laufeAus();
  ist("gleiche Adresse wie vorher", n.konfig(n.g("A")).ip, a);
  ist("ping mit DHCP", ping(n, "A", "192.168.5.1").ok, true);
  ist("Kopie behält DHCP", ping(n.kopie(), "B", "192.168.5.1").ok, true);
}
// ---------- WLAN ----------
{
  const n = netz({
    g: [
      ["ap", "W", 500, 300, { wlan: "Watt/geheim" }],
      ["tablet", "T", 400, 300, { ip: "192.168.1.5", wlan: "Watt/geheim" }],
      ["handy", "H", 500, 200, { ip: "192.168.1.6", wlan: "Watt/falsch" }],
      ["pc", "P", 600, 300, { ip: "192.168.1.7" }],
    ],
    k: ["W|P"],
  });
  ist("WLAN", [ping(n, "T", "192.168.1.7").ok, ping(n, "H", "192.168.1.7").grund], [true, "kabel"]);
  n.g("T").x = 10;
  n.neu();
  ist("WLAN zu weit weg", ping(n, "T", "192.168.1.7").grund, "kabel");
  ist("Tablet ohne Kabelanschluss", typeof n.verbinden("T", "W"), "string");
}
// ---------- Kabellänge ----------
{
  const n = netz({
    massstab: 2,
    g: [
      ["pc", "A", 0, 0, { ip: "10.0.0.1/8" }],
      ["pc", "B", 300, 0, { ip: "10.0.0.2/8" }],
    ],
    k: ["A|B"],
  });
  ist("Kupfer zu lang", ping(n, "A", "10.0.0.2").grund, "kabel");
  n.kabel[0].art = "glas";
  n.neu();
  ist("Glas geht", ping(n, "A", "10.0.0.2").ok, true);
}
// ---------- DNS, Web, Mail ----------
const gross = () => ({
  g: [
    [
      "pc",
      "A",
      0,
      0,
      {
        ip: "192.168.1.10/24",
        gateway: "192.168.1.1",
        dns: "10.0.0.3",
        post: { adresse: "ada@riff.de", server: "mail.riff.de" },
      },
    ],
    [
      "pc",
      "B",
      0,
      0,
      {
        ip: "192.168.1.11/24",
        gateway: "192.168.1.1",
        dns: "10.0.0.3",
        post: { adresse: "kurt@hai.de", server: "mail.hai.de" },
      },
    ],
    ["switch", "S", 0, 0],
    ["switch", "T", 0, 0],
    ["router", "R", 0, 0, { ip: ["192.168.1.1/24", "10.0.0.1/8"] }],
    [
      "server",
      "Web",
      0,
      0,
      {
        ip: "10.0.0.2/8",
        gateway: "10.0.0.1",
        dienste: {
          web: { seiten: { "index.html": "<h1>Moin</h1>" + "x".repeat(2500), "fisch.html": "Fisch" } },
        },
      },
    ],
    [
      "server",
      "Dns",
      0,
      0,
      {
        ip: "10.0.0.3/8",
        gateway: "10.0.0.1",
        dienste: {
          dns: {
            liste: [
              ["www.watt.de", "10.0.0.2"],
              ["watt.de", "www.watt.de", "CNAME"],
              ["mail.riff.de", "10.0.0.4"],
              ["riff.de", "mail.riff.de", "MX"],
              ["mail.hai.de", "10.0.0.5"],
              ["hai.de", "mail.hai.de", "MX"],
            ],
          },
        },
      },
    ],
    [
      "server",
      "Mail1",
      0,
      0,
      {
        ip: "10.0.0.4/8",
        gateway: "10.0.0.1",
        dns: "10.0.0.3",
        dienste: { mail: { domain: "riff.de", konten: ["ada"] } },
      },
    ],
    [
      "server",
      "Mail2",
      0,
      0,
      {
        ip: "10.0.0.5/8",
        gateway: "10.0.0.1",
        dns: "10.0.0.3",
        dienste: { mail: { domain: "hai.de", konten: ["kurt"] } },
      },
    ],
  ],
  k: ["A|S", "B|S", "R:1|S", "R:2|T", "Web|T", "Dns|T", "Mail1|T", "Mail2|T"],
});
{
  const n = netz(gross());
  const loese = x => warte(n, f => n.loese(n.g("A"), x, f));
  ist(
    "DNS",
    [loese("www.watt.de").ip, loese("WATT.de").ip, loese("gibtsnicht.de").grund],
    ["10.0.0.2", "10.0.0.2", "unbekannt"],
  );
  const hole = (x, g = "A") => warte(n, f => n.hole(n.g(g), x, f));
  ist("Web", (({ ok, status, html }) => [ok, status, html.length])(hole("http://www.watt.de/")), [
    true,
    200,
    2513,
  ]);
  ist("Web Unterseite", hole("www.watt.de/fisch.html").html, "Fisch");
  ist("Web 404", hole("www.watt.de/vogel.html").status, 404);
  ist("Web über IP", hole("10.0.0.2").ok, true);
  ist("kein Webserver dort", hole("10.0.0.3").grund, "abgelehnt");
  ist("Name falsch", hole("www.wtat.de").grund, "unbekannt");
  ist("Tippfehler", hole("www watt de").grund, "adresse");
  ist("auf dem Server selbst", hole("http://localhost/", "Web").ok, true);
  n.g("Dns").dienste.dns.an = false;
  ist("DNS-Dienst aus", hole("www.watt.de").grund, "antwortetNicht");
  n.g("Dns").dienste.dns.an = true;
  n.g("A").dns = "";
  ist("kein DNS eingestellt", hole("www.watt.de").grund, "keinServer");
  n.g("A").dns = "10.0.0.3";
  ist(
    "Mail weg",
    warte(n, f =>
      n.mailSenden(n.g("A"), { an: "kurt@hai.de", betreff: "Hallo", text: "Beiß bitte nicht\nins Kabel" }, f),
    ),
    { ok: true },
  );
  const k = warte(n, f => n.mailAbholen(n.g("B"), f));
  ist(
    "Mail da",
    [k.ok, k.neue[0].von, k.neue[0].betreff, k.neue[0].text],
    [true, "ada@riff.de", "Hallo", "Beiß bitte nicht\nins Kabel"],
  );
  ist("Postfach leer", warte(n, f => n.mailAbholen(n.g("B"), f)).neue.length, 0);
  warte(n, f => n.mailSenden(n.g("A"), { an: "klaus@hai.de", betreff: "Oh", text: "x" }, f));
  ist("Mail kommt zurück", warte(n, f => n.mailAbholen(n.g("A"), f)).neue[0].betreff, "Nicht zugestellt: Oh");
  ist("Anschrift falsch", warte(n, f => n.mailSenden(n.g("A"), { an: "kurt" }, f)).grund, "anschrift");
  ist("alles ruhig", [n.unterwegs.length, n.g("A").r.tcp.size, n.g("Web").r.tcp.size], [0, 0, 0]);
}
// ---------- Zweiter DNS-Server ----------
{
  const p = gross();
  p.g.push([
    "server",
    "Dns2",
    0,
    0,
    {
      ip: "192.168.1.3/24",
      gateway: "192.168.1.1",
      dienste: { dns: { liste: [["drucker.riff.de", "192.168.1.9"]], weiter: "10.0.0.3" } },
    },
  ]);
  p.k.push("Dns2|S");
  const n = netz(p);
  n.g("A").dns = "192.168.1.3";
  const loese = x => warte(n, f => n.loese(n.g("A"), x, f));
  ist(
    "DNS fragt weiter",
    [loese("drucker.riff.de").ip, loese("www.watt.de").ip, loese("nix.de").grund],
    ["192.168.1.9", "10.0.0.2", "unbekannt"],
  );
}
// ---------- Befehlszeile und Paketlupe ----------
{
  const n = netz(gross());
  const tu = (g, z) => {
    const t = [];
    let e = null;
    NETZ.befehl(
      n,
      n.g(g),
      z,
      x => t.push(x),
      x => (e = x),
    );
    n.laufeAus();
    return [t.join("\n"), e];
  };
  if (process.argv.includes("--zeig"))
    [
      "ping 192.168.1.11",
      "ping www.watt.de",
      "ping 192.168.1.99",
      "ping 8.8.8.8",
      "ipconfig",
      "ipconfig /all",
      "arp -a",
      "tracert www.watt.de",
      "nslookup watt.de",
      "nslookup nix.de",
      "route print",
      "help",
      "quatsch",
    ].forEach(z => console.log("C:\\>" + z + "\n" + tu("A", z)[0]));
  ist(
    "ping",
    [/Empfangen = 4, Verloren = 0/.test(tu("A", "ping 192.168.1.11")[0]), tu("A", "ping www.watt.de")[1].ok],
    [true, true],
  );
  ist(
    "ping daneben",
    [/Zielhost nicht erreichbar/.test(tu("A", "ping 192.168.1.99")[0]), tu("A", "ping 192.168.1.99")[1].ok],
    [true, false],
  );
  ist("ipconfig", /192\.168\.1\.10/.test(tu("A", "ipconfig")[0]), true);
  ist("tracert", tu("A", "tracert 10.0.0.2")[1].hops, 2);
  ist(
    "nslookup",
    [tu("A", "nslookup www.watt.de")[1].ip, tu("A", "nslookup nix.de")[1].ok],
    ["10.0.0.2", false],
  );
  ist("arp", /02-4D-45-45-52-02/.test(tu("A", "arp -a")[0]), true);
  ist("unbekannt", tu("A", "pnig x")[1].ok, false);
  // Jedes Paket, das hier unterwegs war, muss sich erklären lassen
  warte(n, f => n.mailSenden(n.g("A"), { an: "kurt@hai.de", betreff: "Hallo", text: "Du" }, f));
  warte(n, f => n.mailAbholen(n.g("B"), f));
  warte(n, f => n.hole(n.g("A"), "www.watt.de", f));
  warte(n, f => n.hole(n.g("A"), "www.watt.de/nix", f));
  const arten = new Set();
  let leer = 0;
  for (const g of n.geraete)
    for (const z of g.r.log) {
      const l = NETZ.lies(z.rahmen);
      arten.add(l.prot);
      if (!l.was || !l.wort || !l.farbe || l.schichten.some(s => !s.klar)) leer++;
    }
  ist(
    "Pakete erklärt",
    [[...arten].sort(), leer],
    [["ARP", "DNS", "HTTP", "ICMP", "POP3", "SMTP", "TCP"], 0],
  );
  if (process.argv.includes("--zeig"))
    n.g("A")
      .r.log.slice(-14)
      .forEach(z =>
        console.log(
          z.richtung,
          NETZ.lies(z.rahmen).prot,
          NETZ.lies(z.rahmen).wort,
          "|",
          NETZ.lies(z.rahmen).was,
        ),
      );
}
// ---------- Beispiele der freien Seite: Alles darin muss laufen ----------
{
  const B = vm.runInContext("BEISPIELE_251", K);
  for (const [name, , plan] of B) {
    const n = netz(JSON.parse(JSON.stringify(plan)));
    n.dhcpNeu();
    n.laufeAus();
    const E = n.geraete.filter(g => NETZ.ARTEN[g.art].ende);
    const klappt = NETZ.klappt(n);
    ist(
      `${name}: jeder erreicht jeden`,
      klappt.filter(z => z[0] == "ping").length,
      E.filter(g => g.art != "drucker").length * (E.length - 1),
    );
    const seiten = n.geraete.flatMap(g =>
      (g.dienste?.dns?.liste || []).filter(z => z.art == "A" && !z.name.startsWith("mail.")),
    ).length;
    ist(
      `${name}: alle Seiten öffnen sich`,
      klappt.filter(z => z[0] == "seite").length,
      E.filter(g => !/drucker|server/.test(g.art)).length * seiten,
    );
  }
  const post = netz(JSON.parse(JSON.stringify(B.find(b => b[0] == "Post für Kurt")[2])));
  ist(
    "Mail an Kurt",
    warte(post, f => post.mailSenden(post.g("Ada"), { an: "kurt@watt.riff", betreff: "a", text: "b" }, f)).ok,
    true,
  );
  ist("Kurt holt ab", warte(post, f => post.mailAbholen(post.g("Kurt"), f)).neue.length, 1);

  // ---------- Störungen: immer spürbar, und mit dem alten Netz geht wieder alles ----------
  let s = 4711;
  const zufall = () => (s = (s * 1103515245 + 12345) % 2147483648) / 2147483648;
  let schlecht = 0,
    arten = new Set();
  for (const [, , plan] of B)
    for (let i = 0; i < 60; i++) {
      const n = netz(JSON.parse(JSON.stringify(plan)));
      n.dhcpNeu();
      n.laufeAus();
      const r = NETZ.stoere(n, 1 + (i % 3), zufall);
      if (!r || !r.saetze.length || !NETZ.fehlt(netz(r.j), r.soll).length || NETZ.fehlt(n, r.soll).length)
        schlecht++;
      r?.saetze.forEach(t =>
        arten.add(
          t
            .replace(/[\d.]+/g, "")
            .split(" ")
            .slice(-4)
            .join(" "),
        ),
      );
    }
  ist("Störungen", schlecht, 0);
  ist("viele verschiedene Störungen", arten.size > 12, true);
  ist("leeres Netz", NETZ.stoere(netz({ g: [["pc", "A", 0, 0]], k: [] })), null);
}

console.log(`${gut} gut, ${fehler} Fehler`);
process.exit(fehler ? 1 : 0);
