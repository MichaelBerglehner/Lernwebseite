/* Netzlabor: Störungen für die freie Seite netzlabor.html. Kurt baut einen Fehler ein, und man muss ihn finden.

   NETZ.klappt(netz)                 was gerade geht: Pings zwischen Endgeräten und Webseiten, die sich öffnen
   NETZ.stoere(netz, anzahl, zufall) baut so viele Fehler ein und gibt zurück, was vorher ging (soll) und was kaputt ist (saetze).
                                     Jeder Fehler legt mindestens eine Verbindung lahm
   NETZ.fehlt(netz, soll)            was davon noch nicht wieder geht

   Kommt ohne Webseite aus, tests/netz.js rechnet damit. */
{
  const A = NETZ.ARTEN;
  const name = (n, id) => n.g(id)?.name || "?";

  const geht = (n, [was, a, b]) => {
    const g = n.g(a);
    if (!g) return false;
    let ok = false;
    if (was == "ping") {
      const ip = n.g(b) && n.eigene(n.g(b))[0];
      if (!ip) return false;
      n.ping(g, ip, e => (ok = e.ok));
    } else n.hole(g, b, e => (ok = !!e.ok));
    n.laufeAus();
    return ok;
  };
  const alles = n => {
    const E = n.geraete.filter(g => A[g.art].ende);
    const seiten = [
      ...new Set(
        n.geraete.flatMap(g =>
          g.dienste?.dns?.an ? g.dienste.dns.liste.filter(z => z.art == "A").map(z => z.name) : [],
        ),
      ),
    ];
    return E.filter(g => g.art != "drucker").flatMap(g => [
      ...E.filter(x => x != g && n.eigene(x)[0]).map(x => ["ping", g.id, x.id]),
      ...(g.art == "server" ? [] : seiten.map(s => ["seite", g.id, s])),
    ]);
  };
  NETZ.klappt = netz => {
    const n = netz.kopie();
    n.laufeAus();
    return alles(n).filter(z => geht(n, z));
  };
  NETZ.fehlt = (netz, soll) => {
    const n = netz.kopie();
    n.laufeAus();
    return soll.filter(z => !geht(n, z));
  };
  NETZ.sagFehlt = (n, [was, a, b]) =>
    was == "ping"
      ? `${name(n, a)} erreicht ${name(n, b)} nicht mehr.`
      : `Bei ${name(n, a)} öffnet sich ${b} nicht mehr.`;

  // Alle Stellen, an denen Kurt etwas anstellen könnte: [Satz für die Auflösung, Änderung]
  const stellen = (n, zufall) => {
    const S = [];
    const anders = ip => {
      const t = ip.split(".");
      const alt = +t[3];
      do t[3] = 2 + Math.floor(zufall() * 250);
      while (+t[3] == alt);
      return t.join(".");
    };
    for (const k of n.kabel) {
      const a = name(n, k.von),
        b = name(n, k.zu);
      if (k.kaputt) continue;
      S.push([`Das Kabel zwischen ${a} und ${b} war kaputt.`, () => (k.kaputt = true)]);
      S.push([
        `Das Kabel zwischen ${a} und ${b} war herausgezogen.`,
        () => (n.kabel = n.kabel.filter(x => x != k)),
      ]);
    }
    for (const g of n.geraete) {
      if (!g.an) continue;
      if (!A[g.art].ende || g.art == "server") S.push([`${g.name} war ausgeschaltet.`, () => (g.an = false)]);
      const c = g.karten[0];
      if (A[g.art].ende && c && !c.dhcp && c.ip) {
        const t = c.ip.split(".");
        t[2] = String((+t[2] + 7) % 250);
        S.push([`${g.name} hatte die Adresse ${t.join(".")} statt ${c.ip}.`, () => (c.ip = t.join("."))]);
        S.push([
          `${g.name} hatte die Netzmaske 255.255.255.252 statt ${c.maske}.`,
          () => (c.maske = "255.255.255.252"),
        ]);
        if (g.gateway) {
          const neu = anders(g.gateway);
          S.push([`${g.name} hatte das Gateway ${neu} statt ${g.gateway}.`, () => (g.gateway = neu)]);
        }
        if (g.dns) {
          const neu = anders(g.dns);
          S.push([`${g.name} hatte den DNS-Server ${neu} statt ${g.dns}.`, () => (g.dns = neu)]);
        }
      }
      if (A[g.art].router)
        g.karten.forEach((k, i) => {
          if (!k.ip) return;
          const neu = anders(k.ip);
          S.push([
            `${g.name} hatte an Anschluss ${i + 1} die Adresse ${neu} statt ${k.ip}.`,
            () => (k.ip = neu),
          ]);
        });
      if (A[g.art].funk && g.wlan?.name)
        S.push([`${g.name} hatte den falschen WLAN-Schlüssel.`, () => (g.wlan.schluessel += "x")]);
      const d = g.dienste || {};
      if (d.web?.an) S.push([`Der Webserver auf ${g.name} war aus.`, () => (d.web.an = false)]);
      if (d.dns?.an) {
        S.push([`Der DNS-Dienst auf ${g.name} war aus.`, () => (d.dns.an = false)]);
        d.dns.liste.forEach(z => {
          if (z.art != "A") return;
          const neu = anders(z.wert),
            alt = z.wert;
          S.push([
            `${g.name} hatte für ${z.name} die Adresse ${neu} statt ${alt} in der Liste.`,
            () => (z.wert = neu),
          ]);
        });
      }
    }
    return S;
  };
  // Gibt { j, soll, saetze } zurück, j ist das gestörte Netz zum Laden. null: In diesem Netz geht noch zu wenig
  NETZ.stoere = (netz, anzahl = 1, zufall = Math.random) => {
    const soll = NETZ.klappt(netz);
    if (!soll.length) return null;
    let j = netz.json();
    const saetze = [];
    let kaputt = 0;
    for (let versuch = 0; versuch < 60 && saetze.length < anzahl; versuch++) {
      const n = new NETZ.Netz(JSON.parse(JSON.stringify(j)));
      n.still = true;
      const S = stellen(n, zufall);
      if (!S.length) break;
      const [satz, tu] = S[Math.floor(zufall() * S.length)];
      const wer = satz.match(/^(?:Das Kabel zwischen |Der \S+ auf )?(\S+)/)[1];
      if (saetze.some(s => s.includes(wer + " "))) continue; // nicht zweimal am selben Gerät
      tu();
      n.neu();
      const jetzt = NETZ.fehlt(n, soll).length;
      if (jetzt <= kaputt) continue; // das merkt niemand
      kaputt = jetzt;
      j = n.json();
      saetze.push(satz);
    }
    return saetze.length ? { j, soll, saetze } : null;
  };
}
