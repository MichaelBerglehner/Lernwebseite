/* Netzlabor, Teil 2: Pakete lesbar machen. Wird von der Paketlupe, der Mitschrift und der Zeichenfläche benutzt.

   NETZ.lies(rahmen) -> { prot, farbe, wort, was, von, an, schichten }
     prot        Name des Protokolls, das ganz innen steckt: "ARP", "ICMP", "DHCP", "DNS", "TCP", "HTTP", "SMTP", "POP3"
     wort        ein, zwei Wörter für das Päckchen auf der Zeichenfläche
     was         ein ganzer Satz: Was sagt das Gerät damit?
     schichten   von innen nach außen: [{ name: "Anwendung", prot, kopf: [["Feld", "Wert"]], text, klar }] */
{
  const FARBEN = {
    ARP: "#ffd21f",
    ICMP: "#7ed957",
    DHCP: "#ff9f43",
    DNS: "#4fc3f7",
    TCP: "#cfd8dc",
    HTTP: "#ff8a80",
    SMTP: "#c39bf0",
    POP3: "#c39bf0",
    UDP: "#4fc3f7",
  };
  const PORTS = { 25: "SMTP", 53: "DNS", 67: "DHCP-Server", 68: "DHCP-Gerät", 80: "HTTP", 110: "POP3" };
  const port = p => (PORTS[p] ? `${p} (${PORTS[p]})` : String(p));
  const kurz = (t, n) => (t.length > n ? t.slice(0, n - 1) + "…" : t);

  const dhcp = d =>
    ({
      Discover: ["Discover", "Hallo, ich bin neu hier. Wer gibt mir eine Adresse?"],
      Offer: ["Offer", `Du kannst ${d.ip} haben.`],
      Request: ["Request", `Danke, ${d.ip} nehme ich!`],
      Ack: ["Ack", `Abgemacht, ${d.ip} gehört jetzt dir.`],
    })[d.was];
  const dns = d =>
    d.frage
      ? [
          "Frage",
          d.typ == "MX" ? `Welcher Server nimmt Mails für ${d.name} an?` : `Welche Adresse hat ${d.name}?`,
        ]
      : d.ok
        ? [
            "Antwort",
            d.typ == "MX"
              ? `Mails für ${d.name} nimmt ${d.ziel} mit der Adresse ${d.wert} an.`
              : `${d.name} hat die Adresse ${d.wert}.`,
          ]
        : ["unbekannt", `Den Namen ${d.name} kenne ich nicht.`];
  const anwendung = x => {
    const t = x.daten,
      teil = x.teile > 1 ? ` Das ist Teil ${x.teil} von ${x.teile}.` : "";
    const erste = t.split("\n")[0];
    if (x.dienst == "HTTP") {
      if (/^GET/.test(t)) return ["GET", `Bitte schick mir die Seite ${erste.split(" ")[1]}`];
      if (/^HTTP\/\S+ 200/.test(t)) return ["200 OK", "Hier ist deine Seite." + teil];
      if (/^HTTP\/\S+ 404/.test(t)) return ["404", "Diese Seite habe ich nicht."];
      return [`Teil ${x.teil}`, "Hier geht die Seite weiter." + teil];
    }
    if (x.dienst == "SMTP") {
      if (/^MAIL/.test(t))
        return ["Mail", `Bitte nimm diese Mail an ${(/RCPT TO:<([^>]*)>/.exec(t) || [])[1]} an.`];
      return /^250/.test(t) ? ["250 Ok", "Angenommen."] : [erste.slice(0, 3), erste.slice(4) + "."];
    }
    if (/^USER/.test(t)) return ["Post?", `Ist Post für ${erste.slice(5)} da?`];
    return /^\+OK/.test(t)
      ? ["Post", "Hier ist alles, was im Postfach lag."]
      : ["Fehler", "Dieses Postfach gibt es nicht."];
  };
  const tcp = x =>
    ({
      SYN: ["SYN", "Darf ich eine Verbindung zu dir aufbauen?"],
      "SYN, ACK": ["SYN, ACK", "Ja, gern. Hörst du mich auch?"],
      ACK: ["ACK", x.ack > 1 && x.seq > 1 ? "Ist alles angekommen." : "Ja. Die Verbindung steht."],
      "FIN, ACK": ["FIN", "Ich bin fertig und lege auf."],
      "RST, ACK": ["RST", "An diesem Port wartet hier kein Programm."],
    })[x.flags] || [x.flags, ""];
  const icmp = x =>
    ({
      Anfrage: ["Ping!", "Bist du da?"],
      Antwort: ["Pong!", "Ja, ich bin da."],
      TTL: ["Ende", "Dein Paket ist hier bei mir abgelaufen."],
      unerreichbar: ["Fehler", `${x.zu?.an} kann ich nicht erreichen.`],
      Port: ["Fehler", "An diesem Port wartet hier kein Programm."],
    })[x.typ];

  NETZ.FARBEN = FARBEN;
  NETZ.lies = r => {
    const unten = {
      name: "Netzzugang",
      prot: "Ethernet",
      kopf: [
        ["Ziel-MAC", r.an == NETZ.ALLE ? `${r.an} (an alle)` : r.an],
        ["Absender-MAC", r.von],
      ],
      klar: r.an == NETZ.ALLE ? "Geht an alle im selben Netz." : "Geht an das nächste Gerät auf dem Weg.",
    };
    if (r.typ == "ARP") {
      const a = r.inhalt;
      const was = a.frage
        ? `Wer hat ${a.anIp}? Bitte melde dich bei ${a.vonIp}.`
        : `${a.vonIp} habe ich. Meine MAC-Adresse ist ${a.vonMac}.`;
      return {
        prot: "ARP",
        farbe: FARBEN.ARP,
        wort: a.frage ? "Wer hat?" : "Ich!",
        was,
        von: a.vonIp || r.von,
        an: a.frage ? "alle" : a.anIp,
        schichten: [
          {
            name: "Internet",
            prot: "ARP",
            kopf: [
              ["gesuchte IP", a.frage ? a.anIp : a.vonIp],
              ["MAC dazu", a.frage ? "unbekannt" : a.vonMac],
            ],
            klar: was,
          },
          unten,
        ],
      };
    }
    const p = r.inhalt,
      x = p.inhalt;
    const mitte = {
      name: "Internet",
      prot: "IP",
      kopf: [
        ["Ziel-IP", p.an],
        ["Absender-IP", p.von],
        ["TTL", p.ttl],
      ],
      klar: "Von wem kommt das Paket, und wer soll es am Ende bekommen?",
    };
    const raus = (prot, [wort, was], schichten) => ({
      prot,
      farbe: FARBEN[prot],
      wort,
      was,
      von: p.von,
      an: p.an,
      schichten: [...schichten, mitte, unten],
    });
    if (p.prot == "ICMP") {
      const t = icmp(x);
      return raus("ICMP", t, [
        {
          name: "Internet",
          prot: "ICMP",
          kopf: [["Art", x.typ == "TTL" ? "Zeit abgelaufen" : x.typ]],
          klar: t[1],
        },
      ]);
    }
    const kopf = [
      ["Ziel-Port", port(x.ap)],
      ["Absender-Port", port(x.vp)],
    ];
    if (p.prot == "UDP") {
      const t = (x.dienst == "DNS" ? dns : dhcp)(x.daten);
      return raus(x.dienst, t, [
        { name: "Anwendung", prot: x.dienst, kopf: [], text: t[1], klar: t[1] },
        { name: "Transport", prot: "UDP", kopf, klar: "Ohne Verbindung und ohne Quittung, dafür schnell." },
      ]);
    }
    const oben = {
      name: "Transport",
      prot: "TCP",
      kopf: [...kopf, ["Zeichen", x.flags], ["Nummer", x.seq], ["Quittung bis", x.ack]],
    };
    if (!x.daten) {
      const t = tcp(x);
      return raus("TCP", t, [{ ...oben, klar: t[1] }]);
    }
    const t = anwendung(x);
    const text =
      x.dienst == "POP3" && /^\+OK/.test(x.daten)
        ? "+OK\n" +
          JSON.parse(x.daten.slice(4))
            .map(m => `Von: ${m.von}\nBetreff: ${m.betreff}\n${m.text}`)
            .join("\n\n")
        : x.daten;
    return raus(x.dienst, t, [
      { name: "Anwendung", prot: x.dienst, kopf: [], text: kurz(text, 600), klar: t[1] },
      {
        ...oben,
        klar:
          x.teile > 1
            ? `Teil ${x.teil} von ${x.teile}. Dank der Nummer passt am Ende alles zusammen.`
            : "Mit Nummer und Quittung, damit nichts verloren geht.",
      },
    ]);
  };
}
