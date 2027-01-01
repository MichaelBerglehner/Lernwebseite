/* Netzlabor, Teil 1: die Simulation. Sie kommt ohne Webseite aus und lässt sich auch mit Node testen (tests/netz.js).

   new NETZ.Netz({
     g: [ ["pc", "Ada", 200, 150, { ip: "192.168.1.10/24", gateway: "192.168.1.1", dns: "192.168.1.5" }],
          ["laptop", "Dennis", 400, 150, { dhcp: true, wlan: "Meer Netz/geheim" }],
          ["switch", "Sven", 300, 300],
          ["router", "Ruth", 500, 300, { ip: ["192.168.1.1/24", "10.0.0.1/8"] }] ],
     k: [ "Ada|Sven", "Ruth:2|Kai", ["Sven", "Ruth:1", { art: "glas", kaputt: true }] ],
     massstab: 2      so viele Meter ist ein Schritt auf der Zeichenfläche lang. Ohne Angabe ist jedes Kabel kurz genug
     einfach: true    Jeder kennt schon alle MAC-Adressen: keine ARP-Fragen, kein Lernen. Für die ersten Stunden
   })
   Die Zeichenfläche ist 1000 breit und 600 hoch. Geräte: pc, laptop, tablet, handy, server, drucker, switch, hub, router, ap.

   Ablauf wie in einem echten Netz: ARP fragt nach der MAC-Adresse, Switches lernen mit, Router leiten nach ihrer Tabelle weiter,
   DHCP läuft über Discover, Offer, Request und Ack, TCP baut erst eine Verbindung auf. Die Zeit ist nur gedacht:
   laufe(bis) rechnet bis zu einem Zeitpunkt, laufeAus() bis nichts mehr passiert. Was gerade im Kabel steckt, steht in unterwegs. */
const NETZ = {};
{
  // ---------- Adressen ----------
  const zahl = ip => {
    const t = /^(\d{1,3})\.(\d{1,3})\.(\d{1,3})\.(\d{1,3})$/.exec(String(ip ?? "").trim());
    if (!t) return null;
    const z = t.slice(1).map(Number);
    return z.some(n => n > 255) ? null : ((z[0] << 24) | (z[1] << 16) | (z[2] << 8) | z[3]) >>> 0;
  };
  const text = n => [24, 16, 8, 0].map(s => (n >>> s) & 255).join(".");
  const maskenzahl = l => (l ? (0xffffffff << (32 - l)) >>> 0 : 0);
  // "255.255.255.0", "/24" oder "24" wird zu 24, Unsinn zu null
  const laenge = m => {
    const s = String(m ?? "").trim();
    if (/^\/?\d{1,2}$/.test(s)) return +s.replace("/", "") <= 32 ? +s.replace("/", "") : null;
    const n = zahl(s);
    if (n == null) return null;
    for (let l = 0; l <= 32; l++) if (maskenzahl(l) == n) return l;
    return null;
  };
  const maskeText = l => text(maskenzahl(l));
  const netzVon = (ip, l) => (zahl(ip) & maskenzahl(l)) >>> 0;
  const broadcast = (ip, l) => (netzVon(ip, l) | ~maskenzahl(l)) >>> 0;
  const gleichesNetz = (a, b, m) => {
    const l = laenge(m);
    return l != null && zahl(a) != null && zahl(b) != null && netzVon(a, l) == netzVon(b, l);
  };
  // Darf ein Gerät diese Adresse bekommen? "" heißt ja, sonst steht da der Grund
  const adressFehler = (ip, m) => {
    const n = zahl(ip),
      l = laenge(m);
    if (!String(ip ?? "").trim()) return "Es fehlt eine IP-Adresse.";
    if (n == null)
      return "Das ist keine IP-Adresse. Sie hat vier Zahlen von 0 bis 255 mit Punkten dazwischen.";
    if (l == null) return "Die Netzmaske stimmt nicht. Oft ist es 255.255.255.0.";
    if (l < 31 && n == netzVon(ip, l))
      return "Das ist die Adresse des ganzen Netzes. Ein Gerät darf sie nicht haben.";
    if (l < 31 && n == broadcast(ip, l))
      return "Das ist die Broadcast-Adresse. Ein Gerät darf sie nicht haben.";
    if (n >>> 24 == 127) return "Adressen mit 127 am Anfang sind für das eigene Gerät reserviert.";
    return "";
  };
  Object.assign(NETZ, {
    zahl,
    text,
    laenge,
    maskeText,
    maskenzahl,
    netzVon,
    broadcast,
    gleichesNetz,
    adressFehler,
  });

  // ---------- Geräte ----------
  const ALLE = "FF-FF-FF-FF-FF-FF";
  const ARTEN = {
    pc: { name: "PC", ende: true },
    laptop: { name: "Laptop", ende: true, funk: true },
    tablet: { name: "Tablet", ende: true, funk: true, nurFunk: true },
    handy: { name: "Handy", ende: true, funk: true, nurFunk: true },
    server: { name: "Server", ende: true },
    drucker: { name: "Drucker", ende: true },
    switch: { name: "Switch", ports: 8, verteiler: true },
    hub: { name: "Hub", ports: 8, verteiler: true },
    ap: { name: "Access Point", ports: 1, verteiler: true },
    router: { name: "Router", ports: 4, router: true },
  };
  NETZ.ARTEN = ARTEN;
  NETZ.ALLE = ALLE;
  const D = 400; // so lange braucht ein Paket durch ein Kabel
  const WARTE = 60000; // dann gibt jemand das Warten auf
  const KUPFER = 100; // so viele Meter schafft ein Kupferkabel
  NETZ.D = D;

  class Netz {
    constructor(plan = {}) {
      this.zeit = 0;
      this.schlange = [];
      this.unterwegs = [];
      this.getan = []; // Befehle, geöffnete Seiten, Mails: dafür gibt es Haken bei den Aufträgen
      this.zeichen = []; // kleine Meldungen über den Geräten: "nicht für mich"
      this.horcher = new Set();
      this.spuren = new WeakMap();
      this.lauf = 0;
      this.massstab = plan.massstab || 0;
      this.einfach = !!plan.einfach;
      this.reichweite = plan.reichweite || 270;
      this.mss = plan.mss || 1000;
      this.geraete = [];
      this.kabel = [];
      this.stumm = true;
      (plan.g || []).forEach(z => (Array.isArray(z) ? this.dazu(...z) : this.aus(z)));
      (plan.k || []).forEach(z => {
        if (typeof z == "string" || Array.isArray(z)) {
          const [a, b, mehr] = Array.isArray(z) ? z : z.split("|");
          const teil = s => {
            const [n, p] = s.split(":");
            return [this.g(n), p ? +p - 1 : undefined];
          };
          const [ga, pa] = teil(a),
            [gb, pb] = teil(b);
          this.verbinden(ga, gb, { ...mehr, vp: pa, zp: pb });
        } else this.kabel.push({ ...z });
      });
      this.stumm = false;
      this.neu();
    }

    // ---------- Aufbau ändern ----------
    g(name) {
      return typeof name == "object" ? name : this.geraete.find(x => x.id == name || x.name == name);
    }
    naechsteMac() {
      let n = 1;
      const da = new Set(this.geraete.flatMap(x => x.karten.map(k => k.mac)));
      let m;
      do m = `02-4D-45-45-52-${(n++).toString(16).toUpperCase().padStart(2, "0")}`;
      while (da.has(m));
      return m;
    }
    dazu(art, name, x, y, m = {}) {
      const A = ARTEN[art];
      let n = 1;
      while (this.geraete.some(q => q.id == "g" + n)) n++;
      if (!name) {
        let i = 1;
        while (this.g(`${A.name} ${i}`)) i++;
        name = `${A.name} ${i}`;
      }
      const g = {
        id: "g" + n,
        art,
        name,
        x,
        y,
        an: m.an !== false,
        karten: [],
        gateway: m.gateway || "",
        dns: m.dns || "",
      };
      if (m.wer) g.wer = m.wer;
      this.geraete.push(g);
      const ips = [].concat(m.ip || []);
      const zahlKarten = A.verteiler ? 0 : A.ports || 1;
      for (let i = 0; i < zahlKarten; i++) {
        const [ip, l] = (ips[i] || "").split("/");
        g.karten.push({
          mac: this.naechsteMac(),
          ip: ip || "",
          maske: l ? maskeText(+l) : ip ? "255.255.255.0" : "",
          dhcp: !!m.dhcp,
        });
      }
      if (A.router) {
        g.routen = (m.routen || []).map(r => ({ ...r }));
        g.auto = m.auto !== false;
      }
      if (A.funk || art == "ap") {
        const [wn, ws] = (m.wlan || "").split("/");
        g.wlan = { name: wn || "", schluessel: ws || "" };
      }
      if (art == "server" || A.router) {
        const d = m.dienste || {};
        const fertig = (o, vor) => ({ ...vor, ...o, an: o ? o.an !== false : false });
        g.dienste = {
          dhcp: fertig(d.dhcp, {
            von: "",
            bis: "",
            maske: "255.255.255.0",
            gateway: "",
            dns: "",
            vergeben: {},
          }),
        };
        if (!A.router) {
          g.dienste.web = fertig(d.web, {
            seiten: { "index.html": "<h1>Hallo!</h1>\n<p>Diese Seite kommt vom Server.</p>" },
          });
          g.dienste.dns = fertig(d.dns, { liste: [], weiter: "" });
          g.dienste.dns.liste = g.dienste.dns.liste.map(z =>
            Array.isArray(z) ? { name: z[0], wert: z[1], art: z[2] || "A" } : { ...z },
          );
          g.dienste.mail = fertig(d.mail, { domain: "", konten: [] });
          g.dienste.mail.konten = g.dienste.mail.konten.map(k =>
            typeof k == "string" ? { name: k, post: [] } : { ...k },
          );
        }
      }
      if (A.ende && art != "drucker") g.post = { adresse: "", server: "", eingang: [], ...(m.post || {}) };
      this.laufzeit(g);
      if (!this.stumm) this.neu();
      return g;
    }
    aus(j) {
      const g = JSON.parse(JSON.stringify(j));
      this.geraete.push(g);
      this.laufzeit(g);
      return g;
    }
    // Was ein Gerät nur im Betrieb weiß. Es wird nicht gespeichert
    laufzeit(g) {
      Object.defineProperty(g, "r", {
        value: {
          arp: new Map(),
          sucht: new Map(),
          tabelle: new Map(),
          pings: new Map(),
          udp: new Map(),
          tcp: new Map(),
          port: 49152,
          log: [],
          dhcp: new Map(),
        },
        writable: true,
        configurable: true,
        enumerable: false,
      });
    }
    json() {
      return JSON.parse(
        JSON.stringify({
          v: 1,
          massstab: this.massstab,
          einfach: this.einfach || undefined,
          reichweite: this.reichweite,
          mss: this.mss,
          g: this.geraete,
          k: this.kabel,
        }),
      );
    }
    kopie() {
      const n = new Netz(this.json());
      n.still = true;
      return n;
    }
    weg_(g) {
      g = this.g(g);
      this.geraete = this.geraete.filter(x => x != g);
      this.kabel = this.kabel.filter(k => k.von != g.id && k.zu != g.id);
      this.unterwegs = this.unterwegs.filter(f => f.von != g.id && f.nach != g.id);
      this.neu();
    }
    ports(g) {
      return ARTEN[g.art].ports || (ARTEN[g.art].nurFunk ? 0 : 1);
    }
    freierPort(g) {
      const da = new Set(this.kabel.flatMap(k => [k.von == g.id ? k.vp : -1, k.zu == g.id ? k.zp : -1]));
      for (let p = 0; p < this.ports(g); p++) if (!da.has(p)) return p;
      return -1;
    }
    // Gibt das Kabel zurück oder einen Satz, warum es nicht geht
    verbinden(a, b, m = {}) {
      a = this.g(a);
      b = this.g(b);
      if (!a || !b) throw new Error("Gerät fehlt: " + JSON.stringify(m));
      if (a == b) return "Ein Kabel braucht zwei verschiedene Geräte.";
      for (const g of [a, b])
        if (ARTEN[g.art].nurFunk) return `${g.name} hat keinen Anschluss für ein Kabel. Hier geht nur WLAN.`;
      if (this.kabel.some(k => (k.von == a.id && k.zu == b.id) || (k.von == b.id && k.zu == a.id)))
        return `${a.name} und ${b.name} sind schon verbunden.`;
      const vp = m.vp ?? this.freierPort(a),
        zp = m.zp ?? this.freierPort(b);
      for (const [g, p] of [
        [a, vp],
        [b, zp],
      ])
        if (p < 0)
          return this.ports(g) == 1
            ? `An ${g.name} steckt schon ein Kabel. Es gibt dort nur einen Anschluss.`
            : `An ${g.name} ist kein Anschluss mehr frei.`;
      const k = { von: a.id, vp, zu: b.id, zp, art: m.art || "kupfer" };
      if (m.kaputt) k.kaputt = true;
      this.kabel.push(k);
      if (!this.stumm) {
        this.neu();
        this.dhcpNeu([a, b]);
      }
      return k;
    }
    trennen(k) {
      this.kabel = this.kabel.filter(x => x != k);
      this.unterwegs = this.unterwegs.filter(f => f.k != k);
      this.neu();
    }
    meter(k) {
      const a = this.g(k.von),
        b = this.g(k.zu);
      return Math.round(Math.hypot(a.x - b.x, a.y - b.y) * this.massstab);
    }
    // Warum überträgt dieses Kabel nichts? "" heißt, alles in Ordnung
    kabelFehler(k) {
      if (k.kaputt) return "Das Kabel ist beschädigt.";
      for (const id of [k.von, k.zu]) if (!this.g(id).an) return `${this.g(id).name} ist ausgeschaltet.`;
      if (this.massstab && k.art == "kupfer" && this.meter(k) > KUPFER)
        return `Zu lang: ${this.meter(k).toLocaleString("de-DE")} m. Ein Kupferkabel schafft höchstens 100 m.`;
      return "";
    }

    /* Nach jeder Änderung: Verbindungen neu aufbauen.
       Funk: Jedes Gerät bucht sich beim nächsten Access Point ein, bei dem Name und Schlüssel stimmen.
       Schleifen: Hängen Switches im Kreis, würden Rundrufe ewig kreisen. Echte Switches sperren deshalb ein Kabel, diese auch. */
    neu() {
      this.stand = (this.stand || 0) + 1;
      this.an = new Map();
      const trag = (k, a, ap, b, bp) => {
        this.an.set(a + ":" + ap, { k, g: b, p: bp });
        this.an.set(b + ":" + bp, { k, g: a, p: ap });
      };
      const gruppe = new Map();
      const wurzel = id => {
        while (gruppe.get(id) && gruppe.get(id) != id) id = gruppe.get(id);
        return id;
      };
      this.gesperrt = new Set();
      for (const k of this.kabel) {
        if (this.kabelFehler(k)) continue;
        if (ARTEN[this.g(k.von).art].verteiler && ARTEN[this.g(k.zu).art].verteiler) {
          const a = wurzel(k.von),
            b = wurzel(k.zu);
          if (a == b) {
            this.gesperrt.add(k);
            continue;
          }
          gruppe.set(a, b);
        }
        trag(k, k.von, k.vp, k.zu, k.zp);
      }
      this.funk = [];
      for (const g of this.geraete) {
        if (!ARTEN[g.art].funk || !g.an || !g.wlan?.name || this.an.has(g.id + ":0")) continue;
        const nah = this.sender(g).filter(
          s => s.ap.wlan.name == g.wlan.name && s.ap.wlan.schluessel == g.wlan.schluessel,
        )[0];
        if (!nah) continue;
        const k = { von: nah.ap.id, vp: "f" + g.id, zu: g.id, zp: 0, art: "funk" };
        this.funk.push(k);
        trag(k, k.von, k.vp, k.zu, 0);
      }
      // Hat sich an den Kabeln etwas geändert, lernen die Switches von vorn
      const plan = [...this.an].map(([s, z]) => s + ">" + z.g + ":" + z.p).join();
      if (plan != this.plan) for (const g of this.geraete) g.r.tabelle.clear();
      this.plan = plan;
      this.routenCache = null;
      this.sage("neu");
    }
    // Access Points in Reichweite, der nächste zuerst
    sender(g) {
      return this.geraete
        .filter(a => a.art == "ap" && a.an && a.wlan.name)
        .map(ap => ({ ap, weit: Math.hypot(ap.x - g.x, ap.y - g.y) }))
        .filter(s => s.weit <= this.reichweite)
        .sort((a, b) => a.weit - b.weit);
    }
    sage(was, ...mehr) {
      this.horcher.forEach(f => f(was, ...mehr));
    }
    verbunden(g, p = 0) {
      return this.an.has(g.id + ":" + p);
    }

    // Alle Anschlüsse, die man ohne Router erreicht: [{ g, p }]
    segment(g, p = 0) {
      const da = new Set([g.id + ":" + p]),
        raus = [{ g, p }],
        offen = [[g, p]];
      while (offen.length) {
        const [x, xp] = offen.pop();
        const n = this.an.get(x.id + ":" + xp);
        if (!n || da.has(n.g + ":" + n.p)) continue;
        const y = this.g(n.g);
        da.add(n.g + ":" + n.p);
        raus.push({ g: y, p: n.p });
        if (ARTEN[y.art].verteiler)
          for (const s of this.an.keys()) {
            const [id, q] = s.split(":");
            if (id != y.id || da.has(s)) continue;
            da.add(s);
            offen.push([y, isNaN(q) ? q : +q]);
          }
      }
      return raus.filter(z => !ARTEN[z.g.art].verteiler);
    }
    // Steckt hinter diesem Anschluss eines Switches die MAC-Adresse?
    dahinter(g, p, mac) {
      const n = this.an.get(g.id + ":" + p);
      if (!n) return false;
      const y = this.g(n.g);
      if (!ARTEN[y.art].verteiler) return y.karten[n.p]?.mac == mac;
      return [...this.an.keys()].some(
        s =>
          s.startsWith(y.id + ":") &&
          s != y.id + ":" + n.p &&
          this.dahinter(y, s.slice(y.id.length + 1), mac),
      );
    }
    // Zwei Geräte im selben Netz mit derselben IP-Adresse
    doppelte() {
      const raus = [];
      for (const g of this.geraete)
        g.karten.forEach((k, i) => {
          const ip = this.konfig(g, i).ip;
          if (!ip || !g.an) return;
          for (const z of this.segment(g, i))
            if (
              z.g != g &&
              z.g.an &&
              this.konfig(z.g, z.p).ip == ip &&
              !raus.some(r => r[0] == z.g && r[1] == g)
            )
              raus.push([g, z.g, ip]);
        });
      return raus;
    }

    // ---------- Zeit ----------
    plane(dt, f) {
      const e = { t: this.zeit + dt, n: this.lauf++, f };
      let i = this.schlange.length;
      while (
        i &&
        (this.schlange[i - 1].t > e.t || (this.schlange[i - 1].t == e.t && this.schlange[i - 1].n > e.n))
      )
        i--;
      this.schlange.splice(i, 0, e);
      this.geplant?.(); // weckt die Zeichenfläche
      return e;
    }
    stopp(e) {
      const i = this.schlange.indexOf(e);
      if (i >= 0) this.schlange.splice(i, 1);
    }
    laufe(bis) {
      let n = 0;
      while (this.schlange.length && this.schlange[0].t <= bis && n++ < 50000) {
        const e = this.schlange.shift();
        this.zeit = Math.max(this.zeit, e.t);
        e.f();
      }
      this.zeit = Math.max(this.zeit, bis);
    }
    laufeAus(hoechstens = 60000) {
      let n = 0;
      while (this.schlange.length && n++ < hoechstens) this.laufe(this.schlange[0].t);
      return n < hoechstens;
    }

    // ---------- Rahmen in die Leitung ----------
    sende(g, p, rahmen) {
      const n = this.an.get(g.id + ":" + p);
      if (!g.karten.length || n) this.merke(g, p, "raus", rahmen);
      if (!n || !g.an) return false;
      // Mehrere Pakete im selben Kabel fahren hintereinander her
      const spur = this.spuren.get(n.k) || {};
      this.spuren.set(n.k, spur);
      const start = Math.max(this.zeit, spur[g.id] || 0);
      spur[g.id] = start + 150;
      const ms = n.k.art == "funk" ? 2 : this.massstab ? this.meter(n.k) / 200000 : 0.0001;
      const f = {
        k: n.k,
        von: g.id,
        nach: n.g,
        start,
        ende: start + D,
        rahmen: { ...rahmen, ms: (rahmen.ms || 0) + ms },
      };
      this.unterwegs.push(f);
      this.plane(f.ende - this.zeit, () => {
        const i = this.unterwegs.indexOf(f);
        if (i < 0) return; // Kabel wurde gezogen
        this.unterwegs.splice(i, 1);
        const ziel = this.g(n.g);
        if (ziel?.an && this.an.get(g.id + ":" + p)?.k == n.k) this.empfange(ziel, n.p, f.rahmen);
      });
      return true;
    }
    merke(g, p, richtung, rahmen) {
      if (ARTEN[g.art].verteiler || this.still) return;
      g.r.log.push({ zeit: this.zeit, p, richtung, rahmen });
      if (g.r.log.length > 400) g.r.log.shift();
    }
    empfange(g, p, r) {
      const A = ARTEN[g.art];
      if (A.verteiler) {
        const andere = [...this.an.keys()]
          .filter(s => s.startsWith(g.id + ":") && s != g.id + ":" + p)
          .map(s => s.slice(g.id.length + 1));
        const raus = q => this.plane(40, () => this.sende(g, isNaN(q) ? q : +q, r));
        if (g.art == "hub") return andere.forEach(raus);
        // Switch und Access Point merken sich, hinter welchem Anschluss der Absender steckt
        if (g.r.tabelle.get(r.von) !== p) {
          g.r.tabelle.set(r.von, p);
          this.sage("gelernt", g, r.von, p);
        }
        const q = this.einfach ? andere.find(s => this.dahinter(g, s, r.an)) : g.r.tabelle.get(r.an);
        if (r.an != ALLE && q != null) return String(q) == String(p) ? undefined : raus(String(q));
        return andere.forEach(raus);
      }
      const k = g.karten[p];
      if (!k) return;
      if (r.an != ALLE && r.an != k.mac) {
        if (!this.still) this.zeichen.push({ g: g.id, was: "nein", zeit: this.zeit });
        return;
      }
      this.merke(g, p, "rein", r);
      if (r.typ == "ARP") this.arp(g, p, r.inhalt);
      else this.ip(g, p, r.inhalt, r);
    }

    // ---------- Schicht 2 und 3: ARP und IP ----------
    konfig(g, i = 0) {
      const k = g.karten[i];
      if (!k) return { ip: "", maske: "", gateway: "", dns: "" };
      if (k.dhcp) return { ip: "", maske: "", gateway: "", dns: "", ...(k.lease || {}) };
      return { ip: k.ip, maske: k.maske, gateway: g.gateway, dns: g.dns };
    }
    eigene(g) {
      return g.karten.map((k, i) => this.konfig(g, i).ip).filter(Boolean);
    }
    gueltig(c) {
      return !adressFehler(c.ip, c.maske);
    }
    rahmen(g, i, an, typ, inhalt, ms) {
      return this.sende(g, i, { von: g.karten[i].mac, an, typ, inhalt, ms });
    }
    arp(g, i, a) {
      const c = this.konfig(g, i);
      if (a.frage) {
        if (!c.ip || a.anIp != c.ip) {
          if (!this.still) this.zeichen.push({ g: g.id, was: "nein", zeit: this.zeit });
          return;
        }
        if (!this.still) this.zeichen.push({ g: g.id, was: "ja", zeit: this.zeit });
        g.r.arp.set(i + "|" + a.vonIp, a.vonMac);
        this.plane(40, () =>
          this.rahmen(g, i, a.vonMac, "ARP", {
            art: "ARP",
            frage: false,
            vonIp: c.ip,
            vonMac: g.karten[i].mac,
            anIp: a.vonIp,
            anMac: a.vonMac,
          }),
        );
        return;
      }
      const s = i + "|" + a.vonIp;
      const w = g.r.sucht.get(s);
      if (!w) return;
      g.r.arp.set(s, a.vonMac);
      g.r.sucht.delete(s);
      this.stopp(w.uhr);
      w.pakete.forEach(z => this.rahmen(g, i, a.vonMac, "IP", z.paket, z.ms));
    }
    zumNachbarn(g, i, ip, paket, sonst, ms) {
      const s = i + "|" + ip;
      const da = this.einfach && this.segment(g, i).find(z => this.konfig(z.g, z.p).ip == ip);
      const mac = da ? da.g.karten[da.p].mac : g.r.arp.get(s);
      if (mac) return this.rahmen(g, i, mac, "IP", paket, ms);
      let w = g.r.sucht.get(s);
      if (!w) {
        w = { pakete: [] };
        g.r.sucht.set(s, w);
        const c = this.konfig(g, i);
        this.rahmen(g, i, ALLE, "ARP", {
          art: "ARP",
          frage: true,
          vonIp: c.ip,
          vonMac: g.karten[i].mac,
          anIp: ip,
          anMac: "",
        });
        w.uhr = this.plane(WARTE / 2, () => {
          g.r.sucht.delete(s);
          w.pakete.forEach(z => z.sonst?.("still"));
        });
      }
      w.pakete.push({ paket, sonst, ms });
    }
    /* Welche Route passt? { i: Karte, ueber: nächste Adresse, netz, l, art } oder { fehler: "kabel" | "adresse" | "route" }.
       Passen mehrere, gewinnt die mit der längsten Netzmaske */
    weg(g, ziel) {
      const z = zahl(ziel);
      const gut = g.karten.map((k, i) => ({ i, c: this.konfig(g, i) })).filter(x => this.gueltig(x.c));
      if (!gut.length) return { fehler: "adresse" };
      const da = gut.filter(x => this.verbunden(g, x.i));
      if (!da.length) return { fehler: "kabel" };
      const passt = this.routen(g, da).filter(r => (z & maskenzahl(r.l)) >>> 0 == r.netz);
      if (!passt.length) return { fehler: "route" };
      return passt.reduce((a, b) => (b.l > a.l ? b : a));
    }
    // Alle Einträge der Weiterleitungstabelle
    routen(g, da) {
      da ||= g.karten
        .map((k, i) => ({ i, c: this.konfig(g, i) }))
        .filter(x => this.gueltig(x.c) && this.verbunden(g, x.i));
      const raus = da.map(x => ({
        netz: netzVon(x.c.ip, laenge(x.c.maske)),
        l: laenge(x.c.maske),
        i: x.i,
        ueber: "",
        art: "direkt",
      }));
      const karte = ip => da.find(x => gleichesNetz(ip, x.c.ip, x.c.maske));
      if (g.routen)
        for (const r of g.routen) {
          const l = laenge(r.maske),
            k = karte(r.ueber);
          if (zahl(r.netz) == null || l == null || !k) continue;
          raus.push({ netz: netzVon(r.netz, l), l, i: k.i, ueber: r.ueber, art: "selbst" });
        }
      if (g.auto)
        for (const r of this.automatisch(g))
          if (!raus.some(x => x.netz == r.netz && x.l == r.l)) raus.push(r);
      const gw = ARTEN[g.art].router ? g.gateway : da[0]?.c.gateway;
      if (gw && karte(gw)) raus.push({ netz: 0, l: 0, i: karte(gw).i, ueber: gw, art: "standard" });
      return raus;
    }
    // Router mit dem Häkchen „automatisch“ erzählen sich gegenseitig, welche Netze sie kennen
    automatisch(g) {
      this.routenCache ||= new Map();
      if (this.routenCache.has(g.id)) return this.routenCache.get(g.id);
      const raus = [],
        gesehen = new Set([g.id]);
      const offen = [{ r: g, erster: null }];
      while (offen.length) {
        const { r, erster } = offen.shift();
        r.karten.forEach((k, i) => {
          const c = this.konfig(r, i);
          if (!this.gueltig(c) || !this.verbunden(r, i)) return;
          const l = laenge(c.maske),
            netz = netzVon(c.ip, l);
          if (erster && !raus.some(x => x.netz == netz && x.l == l))
            raus.push({ netz, l, ...erster, art: "gelernt" });
          for (const s of this.segment(r, i)) {
            if (!s.g.auto || gesehen.has(s.g.id)) continue;
            const sc = this.konfig(s.g, s.p);
            if (!gleichesNetz(sc.ip, c.ip, c.maske)) continue;
            gesehen.add(s.g.id);
            offen.push({ r: s.g, erster: erster || { i, ueber: sc.ip } });
          }
        });
      }
      this.routenCache.set(g.id, raus);
      return raus;
    }
    // sonst(grund) wird gerufen, wenn das Paket gar nicht erst loskommt oder niemand die Adresse hat
    ipSende(g, paket, sonst, ms) {
      if (zahl(paket.an) >>> 24 == 127 || this.eigene(g).includes(paket.an)) {
        paket.von ||= paket.an;
        return void this.plane(20, () => this.ip(g, 0, paket, { ms: 0 }));
      }
      const w = this.weg(g, paket.an);
      if (w.fehler) return void this.plane(20, () => sonst?.(w.fehler));
      paket.von ||= this.konfig(g, w.i).ip;
      this.zumNachbarn(g, w.i, w.ueber || paket.an, paket, sonst, ms);
    }
    ip(g, i, paket, r) {
      const fuerMich =
        paket.an == "255.255.255.255" ||
        zahl(paket.an) >>> 24 == 127 ||
        this.eigene(g).includes(paket.an) ||
        (paket.prot == "UDP" && paket.inhalt.ap == 68);
      if (!fuerMich) {
        if (ARTEN[g.art].router) this.leiteWeiter(g, i, paket, r);
        return;
      }
      const x = paket.inhalt;
      if (paket.prot == "ICMP") this.icmp(g, i, paket, r);
      else if (paket.prot == "UDP") this.udpRein(g, i, paket, r);
      else if (paket.prot == "TCP") this.tcpRein(g, paket, x);
    }
    leiteWeiter(g, i, paket, r) {
      const melde = typ => {
        // Über Fehlermeldungen gibt es keine weitere Fehlermeldung, sonst ginge das ewig so weiter
        if (paket.prot == "ICMP" && paket.inhalt.typ != "Anfrage") return;
        this.ipSende(
          g,
          {
            art: "IP",
            von: this.konfig(g, i).ip,
            an: paket.von,
            ttl: 64,
            prot: "ICMP",
            inhalt: { art: "ICMP", typ, zu: paket },
          },
          null,
          r.ms,
        );
      };
      if (paket.ttl <= 1) return melde("TTL");
      const neu = { ...paket, ttl: paket.ttl - 1 };
      const w = this.weg(g, paket.an);
      if (w.fehler) return melde("unerreichbar");
      this.plane(60, () =>
        this.zumNachbarn(g, w.i, w.ueber || paket.an, neu, () => melde("unerreichbar"), r.ms),
      );
    }

    // ---------- ICMP: ping und tracert ----------
    /* fertig({ ok, von, ms, ttl, grund }), grund: "kabel", "adresse", "route", "still" (niemand hat die Adresse),
       "zeit" (keine Antwort), "TTL" (unterwegs abgelaufen), "unerreichbar" (sagt ein Router) */
    ping(g, ziel, fertig, { ttl = 128 } = {}) {
      const id = ++this.lauf;
      const ende = e => {
        if (!g.r.pings.delete(id)) return;
        this.stopp(uhr);
        fertig(e);
      };
      g.r.pings.set(id, ende);
      const uhr = this.plane(WARTE, () => ende({ ok: false, grund: "zeit" }));
      this.ipSende(
        g,
        { art: "IP", von: "", an: ziel, ttl, prot: "ICMP", inhalt: { art: "ICMP", typ: "Anfrage", id } },
        grund => ende({ ok: false, grund, von: this.eigene(g)[0] }),
      );
    }
    icmp(g, i, paket, r) {
      const x = paket.inhalt;
      if (x.typ == "Anfrage")
        return void this.plane(40, () =>
          this.ipSende(
            g,
            {
              art: "IP",
              von: paket.an,
              an: paket.von,
              ttl: ARTEN[g.art].router ? 255 : 128,
              prot: "ICMP",
              inhalt: { art: "ICMP", typ: "Antwort", id: x.id },
            },
            null,
            r.ms,
          ),
        );
      if (x.typ == "Antwort")
        return g.r.pings.get(x.id)?.({ ok: true, von: paket.von, ttl: paket.ttl, ms: r.ms });
      const alt = x.zu;
      if (alt.prot == "ICMP")
        g.r.pings.get(alt.inhalt.id)?.({ ok: false, grund: x.typ, von: paket.von, ms: r.ms });
      if (alt.prot == "UDP") g.r.udp.get(alt.inhalt.vp)?.fehler?.(x.typ);
      if (alt.prot == "TCP")
        g.r.tcp.get([alt.inhalt.vp, alt.an, alt.inhalt.ap].join("|"))?.aus("unerreichbar");
    }

    // ---------- UDP: DNS und DHCP ----------
    udp(g, { vp, an, ap, dienst, daten, von = "", sonst }) {
      this.ipSende(
        g,
        { art: "IP", von, an, ttl: 128, prot: "UDP", inhalt: { art: "UDP", vp, ap, dienst, daten } },
        sonst,
      );
    }
    udpRein(g, i, paket, r) {
      const x = paket.inhalt;
      if (x.ap == 67 && g.dienste?.dhcp?.an) return this.dhcpServer(g, i, x.daten, r);
      if (x.ap == 68) return this.dhcpClient(g, i, x.daten);
      if (x.ap == 67) return;
      if (x.ap == 53 && g.dienste?.dns?.an) return this.dnsServer(g, paket, x);
      const da = g.r.udp.get(x.ap);
      if (da) return da.antwort(x.daten);
      this.ipSende(g, {
        art: "IP",
        von: paket.an,
        an: paket.von,
        ttl: 128,
        prot: "ICMP",
        inhalt: { art: "ICMP", typ: "Port", zu: paket },
      });
    }
    /* Namen auflösen: fertig({ ok, ip, grund }), grund: "keinServer", "antwortetNicht", "unbekannt" */
    loese(g, name, fertig, { art = "A", server } = {}) {
      name = String(name).trim().toLowerCase();
      if (zahl(name) != null) return void this.plane(1, () => fertig({ ok: true, ip: name, direkt: true }));
      if (name == "localhost")
        return void this.plane(1, () => fertig({ ok: true, ip: "127.0.0.1", direkt: true }));
      const dns = server || g.karten.map((k, i) => this.konfig(g, i).dns).find(Boolean) || "";
      if (zahl(dns) == null) return void this.plane(1, () => fertig({ ok: false, grund: "keinServer" }));
      const vp = g.r.port++;
      const ende = e => {
        if (!g.r.udp.delete(vp)) return;
        this.stopp(uhr);
        fertig({ server: dns, ...e });
      };
      g.r.udp.set(vp, {
        antwort: d =>
          ende(d.ok ? { ok: true, ip: d.wert, name: d.ziel } : { ok: false, grund: d.grund || "unbekannt" }),
        fehler: () => ende({ ok: false, grund: "antwortetNicht" }),
      });
      const uhr = this.plane(WARTE, () => ende({ ok: false, grund: "antwortetNicht" }));
      this.udp(g, {
        vp,
        an: dns,
        ap: 53,
        dienst: "DNS",
        daten: { frage: true, name, typ: art },
        sonst: () => ende({ ok: false, grund: "antwortetNicht" }),
      });
    }
    nachschlagen(liste, name, typ, tiefe = 0) {
      const z = liste.filter(e => String(e.name).trim().toLowerCase() == name);
      const e = z.find(e => (e.art || "A") == typ) || z.find(e => e.art == "CNAME");
      if (!e || tiefe > 5) return null;
      const wert = String(e.wert).trim().toLowerCase();
      if (zahl(wert) != null) return { wert, ziel: name };
      const w = this.nachschlagen(liste, wert, "A", tiefe + 1);
      return w && { wert: w.wert, ziel: wert };
    }
    dnsServer(g, paket, x) {
      const d = g.dienste.dns;
      const zurueck = daten =>
        this.udp(g, {
          vp: 53,
          an: paket.von,
          ap: x.vp,
          von: paket.an,
          dienst: "DNS",
          daten: { frage: false, name: x.daten.name, typ: x.daten.typ, ...daten },
        });
      const e = this.nachschlagen(d.liste, x.daten.name, x.daten.typ);
      if (e) return void this.plane(60, () => zurueck({ ok: true, ...e }));
      if (zahl(d.weiter) == null)
        return void this.plane(60, () => zurueck({ ok: false, grund: "unbekannt" }));
      this.loese(
        g,
        x.daten.name,
        a =>
          zurueck(
            a.ok
              ? { ok: true, wert: a.ip, ziel: a.name }
              : { ok: false, grund: a.grund == "unbekannt" ? "unbekannt" : "antwortetNicht" },
          ),
        {
          art: x.daten.typ,
          server: d.weiter,
        },
      );
    }

    // DHCP: Discover, Offer, Request, Ack
    dhcpNeu(liste = this.geraete, immer) {
      for (const g of liste)
        g.karten.forEach(
          (k, i) =>
            k.dhcp && this.verbunden(g, i) && (immer || !k.lease || k.lease.notfall) && this.dhcpHole(g, i),
        );
    }
    dhcpHole(g, i = 0, fertig) {
      const k = g.karten[i];
      if (g.r.dhcp.has(i)) return;
      delete k.lease;
      const id = ++this.lauf;
      const ende = ok => {
        if (!g.r.dhcp.delete(i)) return;
        this.stopp(uhr);
        if (!ok) {
          // Niemand antwortet: Das Gerät gibt sich selbst eine Notfall-Adresse
          const n = parseInt(k.mac.slice(-2), 16);
          k.lease = {
            ip: `169.254.${100 + (n % 100)}.${10 + ((n * 37) % 200)}`,
            maske: "255.255.0.0",
            gateway: "",
            dns: "",
            notfall: true,
          };
        }
        this.routenCache = null;
        this.sage("adresse", g);
        fertig?.(ok);
      };
      if (!this.verbunden(g, i)) return void this.plane(1, () => fertig?.(false, "kabel"));
      g.r.dhcp.set(i, { id, ende, stufe: 1 });
      const uhr = this.plane(WARTE, () => ende(false));
      this.dhcpRuf(g, i, { was: "Discover", id, mac: k.mac });
    }
    dhcpRuf(g, i, daten) {
      this.rahmen(g, i, ALLE, "IP", {
        art: "IP",
        von: "0.0.0.0",
        an: "255.255.255.255",
        ttl: 128,
        prot: "UDP",
        inhalt: { art: "UDP", vp: 68, ap: 67, dienst: "DHCP", daten },
      });
    }
    // Welche Adresse hat der Server noch frei? null, wenn sein Bereich nicht zum eigenen Netz passt oder leer ist
    dhcpFrei(g, i, mac) {
      const d = g.dienste.dhcp,
        c = this.konfig(g, i);
      const von = zahl(d.von),
        bis = zahl(d.bis);
      if (von == null || bis == null || laenge(d.maske) == null || bis < von) return null;
      if (!this.gueltig(c) || !gleichesNetz(d.von, c.ip, d.maske) || !gleichesNetz(d.bis, c.ip, d.maske))
        return null;
      d.vergeben ||= {};
      const alt = zahl(d.vergeben[mac]);
      if (alt != null && alt >= von && alt <= bis) return text(alt);
      const weg = new Set([...Object.values(d.vergeben), ...this.eigene(g)]);
      const l = laenge(d.maske);
      for (let n = von; n <= bis; n++)
        if (!weg.has(text(n)) && n != netzVon(text(n), l) && n != broadcast(text(n), l)) return text(n);
      return null;
    }
    dhcpServer(g, i, d, r) {
      const s = g.dienste.dhcp,
        c = this.konfig(g, i);
      if (d.was == "Request" && d.server != c.ip) return;
      const ip = this.dhcpFrei(g, i, d.mac);
      if (!ip) return;
      const daten = {
        was: d.was == "Discover" ? "Offer" : "Ack",
        id: d.id,
        mac: d.mac,
        ip,
        maske: s.maske,
        gateway: s.gateway,
        dns: s.dns,
        server: c.ip,
      };
      s.vergeben[d.mac] = ip;
      this.plane(60, () =>
        this.rahmen(
          g,
          i,
          d.mac,
          "IP",
          {
            art: "IP",
            von: c.ip,
            an: ip,
            ttl: 128,
            prot: "UDP",
            inhalt: { art: "UDP", vp: 67, ap: 68, dienst: "DHCP", daten },
          },
          r.ms,
        ),
      );
    }
    dhcpClient(g, i, d) {
      const w = g.r.dhcp.get(i);
      if (!w || w.id != d.id) return;
      if (d.was == "Offer" && w.stufe == 1) {
        w.stufe = 2;
        this.plane(40, () =>
          this.dhcpRuf(g, i, { was: "Request", id: d.id, mac: d.mac, ip: d.ip, server: d.server }),
        );
      }
      if (d.was == "Ack" && w.stufe == 2) {
        g.karten[i].lease = { ip: d.ip, maske: d.maske, gateway: d.gateway, dns: d.dns, server: d.server };
        w.ende(true);
      }
    }

    // ---------- TCP: Webseiten und E-Mail ----------
    /* h: { offen(v), daten(v, text), zu(v), fehler(v, grund) }, grund: "zeit", "abgelehnt", "unerreichbar", "kabel", "adresse", "route", "still" */
    verbinde(g, ip, port, h) {
      const v = this.tcpNeu(g, g.r.port++, ip, port, h);
      v.uhr = this.plane(WARTE, () => v.aus("zeit"));
      v.schick("SYN");
      return v;
    }
    tcpNeu(g, eigen, ip, port, h) {
      const schluessel = [eigen, ip, port].join("|");
      const netz = this;
      const v = {
        g,
        ip,
        port,
        eigen,
        h,
        stufe: "zu",
        seq: 0,
        ack: 0,
        rein: "",
        schick(flags, daten = "", extra = {}) {
          v.gesendet = true;
          netz.ipSende(
            g,
            {
              art: "IP",
              von: v.von || "",
              an: ip,
              ttl: 128,
              prot: "TCP",
              inhalt: { art: "TCP", vp: eigen, ap: port, flags, seq: v.seq, ack: v.ack, daten, ...extra },
            },
            grund => v.aus(grund),
          );
          v.seq += daten.length + (/SYN|FIN/.test(flags) ? 1 : 0);
        },
        // Lange Texte gehen in Stücken durchs Netz
        sende(t, dienst) {
          const teile = [];
          for (let i = 0; i < t.length || !i; i += netz.mss) teile.push(t.slice(i, i + netz.mss));
          teile.forEach((s, n) =>
            v.schick(n == teile.length - 1 ? "PSH, ACK" : "ACK", s, {
              dienst,
              teil: n + 1,
              teile: teile.length,
            }),
          );
        },
        schliesse() {
          if (v.stufe != "offen") return;
          v.stufe = "ende";
          v.schick("FIN, ACK");
        },
        weg() {
          g.r.tcp.delete(schluessel);
          netz.stopp(v.uhr);
        },
        aus(grund) {
          if (!g.r.tcp.has(schluessel)) return;
          v.weg();
          if (v.stufe != "ende") h.fehler?.(v, grund);
        },
      };
      g.r.tcp.set(schluessel, v);
      return v;
    }
    tcpRein(g, paket, x) {
      let v = g.r.tcp.get([x.ap, paket.von, x.vp].join("|"));
      if (!v) {
        if (x.flags != "SYN") return;
        const h = this.dienst(g, x.ap);
        if (!h)
          return void this.plane(40, () =>
            this.ipSende(g, {
              art: "IP",
              von: paket.an,
              an: paket.von,
              ttl: 128,
              prot: "TCP",
              inhalt: { art: "TCP", vp: x.ap, ap: x.vp, flags: "RST, ACK", seq: 0, ack: 1, daten: "" },
            }),
          );
        v = this.tcpNeu(g, x.ap, paket.von, x.vp, h);
        v.von = paket.an;
        v.ack = x.seq + 1;
        v.stufe = "halb";
        v.uhr = this.plane(WARTE * 3, () => v.weg());
        return void this.plane(40, () => v.schick("SYN, ACK"));
      }
      if (/RST/.test(x.flags)) return v.aus("abgelehnt");
      if (x.flags == "SYN, ACK") {
        v.ack = x.seq + 1;
        v.stufe = "offen";
        return void this.plane(40, () => {
          v.schick("ACK");
          v.h.offen?.(v);
        });
      }
      if (v.stufe == "halb") v.stufe = "offen";
      if (x.daten) {
        v.ack = x.seq + x.daten.length;
        v.rein += x.daten;
        if (!/PSH/.test(x.flags)) return;
        const t = v.rein;
        v.rein = "";
        this.plane(60, () => {
          v.gesendet = false;
          // Die Antwort bestätigt den Empfang gleich mit. Gibt es keine, geht eine Quittung allein zurück
          v.h.daten?.(v, t, () => v.gesendet || v.schick("ACK"));
          if (!v.gesendet && !v.wartet) v.schick("ACK");
        });
        return;
      }
      if (/FIN/.test(x.flags)) {
        v.ack = x.seq + 1;
        const ich = v.stufe == "ende";
        this.plane(40, () => {
          v.schick(ich ? "ACK" : "FIN, ACK");
          v.stufe = "ende";
          v.weg();
          v.h.zu?.(v);
        });
      }
    }
    // Welches Programm wartet an diesem Port?
    dienst(g, port) {
      const d = g.dienste || {};
      if (port == 80 && d.web?.an) return { daten: (v, t) => v.sende(this.webAntwort(g, t), "HTTP") };
      if (port == 25 && d.mail?.an) return { daten: (v, t) => this.smtp(g, v, t) };
      if (port == 110 && d.mail?.an) return { daten: (v, t) => this.pop3(g, v, t) };
      return null;
    }

    // ---------- Webseiten ----------
    webAntwort(g, t) {
      let [, pfad] = /^GET (\S+)/.exec(t) || [, "/"];
      pfad =
        decodeURI(pfad)
          .replace(/^\/+/, "")
          .replace(/[?#].*$/, "") || "index.html";
      const seiten = g.dienste.web.seiten;
      const name = Object.keys(seiten).find(n => n.toLowerCase() == pfad.toLowerCase());
      if (name == null)
        return `HTTP/1.1 404 Not Found\nContent-Type: text/html\n\n<h1>404: Nicht gefunden</h1>\n<p>Auf diesem Server gibt es keine Seite mit dem Namen ${pfad.replace(/[<&]/g, "")}.</p>`;
      return `HTTP/1.1 200 OK\nContent-Type: ${/\.html?$/i.test(name) ? "text/html" : "image/svg+xml"}\n\n${seiten[name]}`;
    }
    /* Eine Seite holen: fertig({ ok, status, html, ip, grund }).
       grund: "adresse" (Tippfehler), "keinServer", "antwortetNicht", "unbekannt" (DNS), sonst wie bei verbinde */
    hole(g, adresse, fertig, schritt = () => {}) {
      const t = /^(?:http:\/\/)?([^/:\s]+)(?::(\d+))?(\/\S*)?$/i.exec(String(adresse).trim());
      if (!t) return void this.plane(1, () => fertig({ ok: false, grund: "adresse" }));
      const [, name, port, pfad = "/"] = t;
      schritt("dns", name);
      this.loese(g, name, a => {
        if (!a.ok) return fertig({ ok: false, grund: a.grund, name });
        schritt("tcp", a.ip);
        let fertigJa = false;
        const ende = e => {
          if (fertigJa) return;
          fertigJa = true;
          fertig({ ip: a.ip, name, pfad, ...e });
        };
        this.verbinde(g, a.ip, +port || 80, {
          offen: v => {
            schritt("http");
            v.sende(`GET ${pfad} HTTP/1.1\nHost: ${name}\n\n`, "HTTP");
          },
          daten: (v, s, ack) => {
            const [kopf, ...rest] = s.split("\n\n");
            const status = +(/HTTP\/\S+ (\d+)/.exec(kopf) || [])[1];
            ack();
            v.schliesse();
            ende({ ok: status == 200, status, html: rest.join("\n\n"), kopf });
          },
          fehler: (v, grund) => ende({ ok: false, grund }),
        });
      });
    }

    // ---------- E-Mail ----------
    /* Abschicken: Das Mailprogramm gibt die Mail seinem eigenen Server (SMTP). Der sucht über DNS (MX) den Server des
       Empfängers und reicht sie weiter. Dort liegt sie im Postfach, bis jemand sie abholt (hier mit POP3). */
    mailSenden(g, { an, betreff = "", text: inhalt = "" }, fertig) {
      const p = g.post;
      const ende = e => fertig(e);
      if (!p?.adresse || !p.server) return void this.plane(1, () => ende({ ok: false, grund: "einrichten" }));
      if (!/^[^@\s]+@[^@\s]+$/.test(an))
        return void this.plane(1, () => ende({ ok: false, grund: "anschrift" }));
      const mail = { von: p.adresse, an: an.trim().toLowerCase(), betreff, text: inhalt };
      this.loese(g, p.server, a => {
        if (!a.ok) return ende({ ok: false, grund: a.grund });
        this.smtpGib(g, a.ip, mail, ende);
      });
    }
    smtpGib(g, ip, mail, ende) {
      this.verbinde(g, ip, 25, {
        offen: v =>
          v.sende(
            `MAIL FROM:<${mail.von}>\nRCPT TO:<${mail.an}>\nDATA\nSubject: ${mail.betreff}\n\n${mail.text}`,
            "SMTP",
          ),
        daten: (v, t, ack) => {
          ack();
          v.schliesse();
          ende(/^250/.test(t) ? { ok: true } : { ok: false, grund: "abgelehnt", text: t });
        },
        fehler: (v, grund) => ende({ ok: false, grund }),
      });
    }
    smtp(g, v, t) {
      const m = /^MAIL FROM:<([^>]*)>\nRCPT TO:<([^>]*)>\nDATA\nSubject: ([^\n]*)\n\n([\s\S]*)$/.exec(t);
      if (!m) return v.sende("500 Das verstehe ich nicht", "SMTP");
      const mail = { von: m[1], an: m[2], betreff: m[3], text: m[4] };
      const d = g.dienste.mail;
      const [konto, domain] = mail.an.split("@");
      const inFach = (name, post) => {
        const k = d.konten.find(k => k.name.trim().toLowerCase() == name);
        if (k) (k.post ||= []).push(post);
        return !!k;
      };
      if (domain == d.domain.trim().toLowerCase()) {
        if (!inFach(konto, mail)) return v.sende(`550 Hier gibt es kein Postfach ${konto}`, "SMTP");
        v.sende("250 Ok, liegt im Postfach", "SMTP");
        return this.sage("post", g, mail);
      }
      // Nicht für uns: annehmen und weiterreichen
      const absender = mail.von.split("@");
      if (absender[1] != d.domain.trim().toLowerCase())
        return v.sende("550 Für diese Domain bin ich nicht zuständig", "SMTP");
      v.sende("250 Ok, wird weitergereicht", "SMTP");
      const zurueck = warum => {
        inFach(absender[0], {
          von: "postmaster@" + d.domain,
          an: mail.von,
          betreff: "Nicht zugestellt: " + mail.betreff,
          text: `Deine Mail an ${mail.an} kam nicht an.\n${warum}`,
        });
        this.sage("post", g);
      };
      this.loese(
        g,
        domain,
        a => {
          if (!a.ok)
            return zurueck(
              a.grund == "unbekannt"
                ? `Der DNS-Server kennt keinen Mailserver für ${domain}.`
                : "Der Mailserver erreicht keinen DNS-Server.",
            );
          this.smtpGib(
            g,
            a.ip,
            mail,
            e => e.ok || zurueck(e.text || `Der Mailserver von ${domain} antwortet nicht.`),
          );
        },
        { art: "MX" },
      );
    }
    pop3(g, v, t) {
      const [, name] = /^USER (\S+)/.exec(t) || [];
      const k = g.dienste.mail.konten.find(k => k.name.trim().toLowerCase() == name);
      if (!k) return v.sende("-ERR Dieses Postfach gibt es nicht", "POP3");
      v.sende("+OK " + JSON.stringify(k.post || []), "POP3");
      k.post = [];
    }
    mailAbholen(g, fertig) {
      const p = g.post;
      if (!p?.adresse || !p.server)
        return void this.plane(1, () => fertig({ ok: false, grund: "einrichten" }));
      this.loese(g, p.server, a => {
        if (!a.ok) return fertig({ ok: false, grund: a.grund });
        this.verbinde(g, a.ip, 110, {
          offen: v => v.sende(`USER ${p.adresse.split("@")[0].toLowerCase()}\nRETR`, "POP3"),
          daten: (v, t, ack) => {
            ack();
            v.schliesse();
            if (!/^\+OK/.test(t)) return fertig({ ok: false, grund: "postfach" });
            const neue = JSON.parse(t.slice(4));
            p.eingang.unshift(...neue.reverse());
            fertig({ ok: true, neue });
          },
          fehler: (v, grund) => fertig({ ok: false, grund }),
        });
      });
    }
  }
  NETZ.Netz = Netz;
}
if (typeof module != "undefined") module.exports = NETZ;
