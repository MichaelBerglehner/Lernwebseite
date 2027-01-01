/* Netzlabor, Teil 4: Ist ein Auftrag erledigt?

   Jedes Ziel hat einen Text t, auf Wunsch einen tipp, und genau eine dieser Prüfungen:
     kabel: [["Ada", "Ruth:2"], …]          zwischen den beiden steckt ein Kabel, auf Wunsch in diesem Anschluss. Mit art: "glas" genau dieses
     zusammen: ["Ada", "Klaas"]             beide hängen im selben Netz, egal über wie viele Switches
     hat: { Ada: "192.168.1.10/24" }        Adresse und Maske. Auch { ip, maske, gateway, dns, dhcp }, beim Router mit Karte: "Ruth:2"
     imNetz: ["192.168.1.0/24", "Ada", …]   jedes Gerät hat eine eigene gültige Adresse aus diesem Netz
     erreicht: ["Ada", "Klaas", …]          ping klappt vom ersten zu allen anderen (wird unsichtbar ausprobiert)
     nicht: ["Ada", "Kurt"]                 ping klappt nicht
     seite: ["Ada", "www.watt.riff", "Moin"]  Ada kann diese Seite öffnen, und darin steht dieser Text
     mail: ["Ada", "Kurt"]                  eine Mail von Ada an Kurt kommt an
     dhcp: ["Ada", …]                       das Gerät hat seine Adresse von einem DHCP-Server
     dienst: ["Pichler", "dhcp"]            dieser Dienst läuft auf dem Gerät
     funk: ["Ada", …]                       das Gerät ist über WLAN verbunden
     zahl: { switch: 1 }                    mindestens so viele Geräte dieser Art stehen da
     getan: { was: "ping", bei: "Ada", ziel: "Klaas", ok: true }      jemand hat diesen Befehl benutzt, siehe netz.getan
     frage: ["Antwort A", "*Antwort B"]     kleine Frage zum Antippen, der Stern steht vor der richtigen Antwort
     wenn: n => …                           eigene Prüfung, n ist das Netz
   Mit bleibt: true gilt ein Ziel für immer als erledigt, auch wenn man danach etwas umbaut. */
{
  // Etwas in einer Kopie ausprobieren, ohne dass es jemand sieht
  const probier = (n, f) => {
    const k = n.kopie();
    let e = { ok: false };
    f(k, x => (e = x));
    k.laufeAus();
    return e;
  };
  const ip = (n, name) => {
    if (NETZ.zahl(name) != null) return name;
    const [g, p] = name.split(":");
    const x = n.g(g);
    return x ? (p ? n.konfig(x, p - 1).ip : n.eigene(x)[0]) : "";
  };
  const ping = (n, a, b) => {
    const ziel = ip(n, b);
    return !!n.g(a) && !!ziel && probier(n, (k, f) => k.ping(k.g(a), ziel, f)).ok;
  };
  const gleich = (a, b) => String(a ?? "").trim() == String(b ?? "").trim();

  const P = {
    kabel: (n, liste, z) =>
      liste.every(L => {
        // „Ruth:2“ verlangt genau diesen Anschluss
        const [a, b] = L.map(x => x.split(":"));
        const passt = ([name, p], g, port) => n.g(name)?.id == g && (!p || p - 1 == port);
        return n.kabel.some(
          k =>
            ((passt(a, k.von, k.vp) && passt(b, k.zu, k.zp)) ||
              (passt(a, k.zu, k.zp) && passt(b, k.von, k.vp))) &&
            (!z.art || k.art == z.art) &&
            !n.kabelFehler(k),
        );
      }),
    zusammen: (n, [a, ...rest]) => !!n.g(a) && rest.every(b => n.segment(n.g(a)).some(s => s.g == n.g(b))),
    hat: (n, soll) =>
      Object.entries(soll).every(([name, w]) => {
        const [gn, p] = name.split(":");
        const g = n.g(gn);
        if (!g) return false;
        const c = { ...n.konfig(g, p ? p - 1 : 0), dhcp: g.karten[p ? p - 1 : 0].dhcp };
        if (NETZ.ARTEN[g.art].router) c.gateway = g.gateway;
        if (typeof w == "string") {
          const [i, l] = w.split("/");
          return gleich(c.ip, i) && (!l || NETZ.laenge(c.maske) == +l);
        }
        return Object.entries(w).every(([f, v]) =>
          f == "maske" ? NETZ.laenge(c.maske) == NETZ.laenge(v) : f == "dhcp" ? c.dhcp == v : gleich(c[f], v),
        );
      }),
    imNetz: (n, [netz, ...namen]) => {
      const [adr, l] = netz.split("/");
      const ips = namen.map(x => {
        const [gn, p] = x.split(":");
        const g = n.g(gn);
        return g ? n.konfig(g, p ? p - 1 : 0) : {};
      });
      return (
        ips.every(
          c =>
            c.ip &&
            !NETZ.adressFehler(c.ip, c.maske) &&
            NETZ.laenge(c.maske) == +l &&
            NETZ.netzVon(c.ip, +l) == NETZ.zahl(adr),
        ) && new Set(ips.map(c => c.ip)).size == ips.length
      );
    },
    erreicht: (n, [a, ...rest]) => rest.every(b => ping(n, a, b)),
    nicht: (n, [a, ...rest]) => !!n.g(a) && rest.every(b => !!ip(n, b) && !ping(n, a, b)),
    seite: (n, [a, adresse, drin]) => {
      const e = !!n.g(a) && probier(n, (k, f) => k.hole(k.g(a), adresse, f));
      return !!e.ok && (!drin || e.html.toLowerCase().includes(drin.toLowerCase()));
    },
    mail: (n, [a, b]) => {
      const ga = n.g(a),
        gb = n.g(b);
      if (!ga?.post || !gb?.post?.adresse) return false;
      const k = n.kopie();
      let ok = false;
      k.mailSenden(k.g(a), { an: gb.post.adresse, betreff: "Probe", text: "Probe 4711" }, e => (ok = e.ok));
      k.laufeAus();
      if (!ok) return false;
      let da = false;
      k.mailAbholen(k.g(b), e => (da = e.ok && e.neue.some(m => m.text == "Probe 4711")));
      k.laufeAus();
      return da;
    },
    dhcp: (n, namen) =>
      namen.every(x => {
        const k = n.g(x)?.karten[0];
        return !!(k?.dhcp && k.lease && !k.lease.notfall);
      }),
    dienst: (n, [g, d]) => !!n.g(g)?.dienste?.[d]?.an,
    funk: (n, namen) => namen.every(x => n.funk.some(f => f.zu == n.g(x)?.id)),
    zahl: (n, soll) =>
      Object.entries(soll).every(([art, z]) => n.geraete.filter(g => g.art == art).length >= z),
    getan: (n, soll) =>
      n.getan.some(e =>
        Object.entries(soll).every(([f, v]) => {
          if (f == "ziel") return e.ziel == v || e.name == v || e.ziel == ip(n, v);
          if (typeof v == "function") return v(e[f], e);
          return typeof v == "string" ? String(e[f] ?? "").toLowerCase() == v.toLowerCase() : e[f] === v;
        }),
      ),
    wenn: (n, f) => !!f(n),
  };
  NETZ.PRUEFUNGEN = P;
  // antworten: { Nummer des Ziels: true }, weil Fragen angetippt werden
  NETZ.erledigt = (netz, z, nr, antworten = {}) => {
    if (z.frage) return !!antworten[nr];
    const art = Object.keys(P).find(a => z[a] !== undefined);
    if (!art) throw new Error("Ziel ohne Prüfung: " + z.t);
    try {
      return P[art](netz, z[art], z);
    } catch (e) {
      console.error(e);
      return false;
    }
  };
}
