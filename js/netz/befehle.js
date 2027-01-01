/* Netzlabor, Teil 3: die Befehlszeile. Ausgaben wie in der Eingabeaufforderung von Windows, dazu auf Wunsch ein Satz,
   was die Meldung bedeutet.

   NETZ.befehl(netz, geraet, "ping 192.168.1.11", schreib, fertig)
     schreib(zeile, art)     art "tipp" ist eine Erklärung, sonst die echte Ausgabe
     fertig(ergebnis)        das steht danach auch in netz.getan, zum Beispiel { was: "ping", bei: "Ada", ziel: "192.168.1.11", ok: true } */
{
  const WARUM = {
    kabel:
      "Das Paket konnte gar nicht losfahren. Hat dieses Gerät eine Verbindung und eine gültige IP-Adresse?",
    route:
      "Das Ziel liegt in einem anderen Netz, und dieses Gerät weiß keinen Weg dorthin. Dafür ist das Standardgateway da.",
    still: "Im eigenen Netz hat sich auf die Frage nach dieser Adresse niemand gemeldet.",
    zeit: "Das Paket fuhr los, aber es kam keine Antwort zurück.",
    unerreichbar: "Diese Meldung kommt von einem Router: Er findet das Ziel nicht.",
  };
  const fuell = t => (t + (t.length % 2 ? " " : "") + " .".repeat(20)).slice(0, 36);
  const zeit = ms => (ms < 1 ? "<1ms" : `=${Math.round(ms)}ms`);
  const NAMEN = {
    keinServer: "Bei diesem Gerät ist kein DNS-Server eingestellt.",
    antwortetNicht: "Der eingestellte DNS-Server antwortet nicht.",
    unbekannt: "Der DNS-Server kennt diesen Namen nicht.",
  };

  const BEFEHLE = {
    ping: {
      hilfe: "ping 192.168.1.11",
      was: "Ist das Gerät da und antwortet es?",
      los(n, g, w, aus, fertig) {
        let anzahl = 4;
        w = w.filter((x, i) => {
          if (x == "-n") return false;
          if (w[i - 1] == "-n") {
            anzahl = Math.min(10, Math.max(1, +x || 4));
            return false;
          }
          return !x.startsWith("-");
        });
        const ziel = w[0];
        if (!ziel) {
          aus("Syntax: ping Zielname oder Adresse");
          return fertig({ ok: false });
        }
        n.loese(g, ziel, a => {
          if (!a.ok) {
            aus(
              `Ping-Anforderung konnte Host "${ziel}" nicht finden. Überprüfen Sie den Namen, und versuchen Sie es erneut.`,
            );
            aus(NAMEN[a.grund] || "", "tipp");
            return fertig({ ziel, ok: false });
          }
          aus("");
          aus(
            a.direkt
              ? `Ping wird ausgeführt für ${a.ip} mit 32 Bytes Daten:`
              : `Ping wird ausgeführt für ${a.name || ziel} [${a.ip}] mit 32 Bytes Daten:`,
          );
          const da = [];
          let offen = anzahl,
            grund = "";
          const eins = nr =>
            n.ping(g, a.ip, e => {
              if (e.ok) {
                da.push(e.ms);
                aus(`Antwort von ${e.von}: Bytes=32 Zeit${zeit(e.ms)} TTL=${e.ttl}`);
              } else if (e.grund == "still" || e.grund == "unerreichbar")
                aus(`Antwort von ${e.von}: Zielhost nicht erreichbar.`);
              else if (e.grund == "TTL")
                aus(`Antwort von ${e.von}: Die Gültigkeitsdauer wurde bei der Übertragung überschritten.`);
              else if (e.grund == "zeit") aus("Zeitüberschreitung der Anforderung.");
              else aus("PING: Fehler bei der Übertragung. Allgemeiner Fehler.");
              if (!e.ok) grund = e.grund == "adresse" ? "kabel" : e.grund;
              // Nach der ersten Antwort folgen die übrigen dicht hintereinander
              if (nr == 1) for (let i = 2; i <= anzahl; i++) n.plane((i - 2) * 220, () => eins(i));
              if (--offen) return;
              const weg = anzahl - da.length;
              aus("");
              aus(`Ping-Statistik für ${a.ip}:`);
              aus(`    Pakete: Gesendet = ${anzahl}, Empfangen = ${da.length}, Verloren = ${weg}`);
              aus(`    (${Math.round((weg / anzahl) * 100)}% Verlust),`);
              if (grund) aus(WARUM[grund] || "", "tipp");
              fertig({ ziel: a.ip, name: ziel, ok: !!da.length });
            });
          eins(1);
        });
      },
    },
    ipconfig: {
      hilfe: "ipconfig",
      was: "Welche Adresse hat dieses Gerät? Mit /all steht auch die MAC-Adresse dabei.",
      los(n, g, w, aus, fertig) {
        const o = (w[0] || "").toLowerCase();
        const zeige = alles => {
          aus("");
          aus("IP-Konfiguration");
          aus("");
          const z = (a, b) => aus(`   ${fuell(a)}: ${b}`);
          if (alles) {
            z("Hostname", g.name);
            aus("");
          }
          g.karten.forEach((k, i) => {
            const c = n.konfig(g, i);
            const funk = n.an.get(g.id + ":" + i)?.k.art == "funk" || NETZ.ARTEN[g.art].nurFunk;
            aus(funk ? "Drahtlos-LAN-Adapter WLAN:" : "Ethernet-Adapter Ethernet:");
            aus("");
            if (alles) {
              z("Physische Adresse", k.mac);
              z("DHCP aktiviert", k.dhcp ? "Ja" : "Nein");
            }
            if (!n.verbunden(g, i)) z("Medienstatus", "Medium getrennt");
            else {
              if (c.notfall) z("IPv4-Adresse (Auto. Konfig.)", c.ip);
              else z("IPv4-Adresse", c.ip || "0.0.0.0");
              z("Subnetzmaske", c.maske || "0.0.0.0");
              z("Standardgateway", c.gateway || "");
              if (alles && k.dhcp && c.server) z("DHCP-Server", c.server);
              if (alles) z("DNS-Server", c.dns || "");
            }
          });
          aus("");
        };
        if (o == "/release") {
          g.karten.forEach(k => k.dhcp && delete k.lease);
          n.sage("adresse", g);
          zeige();
          return fertig({ option: o, ok: true });
        }
        if (o == "/renew") {
          if (!g.karten[0].dhcp) {
            aus("Dieser Vorgang ist nicht möglich: DHCP ist bei diesem Gerät ausgeschaltet.");
            return fertig({ option: o, ok: false });
          }
          return n.dhcpHole(g, 0, ok => {
            if (!ok) {
              aus(
                "Beim Aktualisieren ist ein Fehler aufgetreten: Es konnte keine Verbindung mit dem DHCP-Server hergestellt werden.",
              );
              aus(
                "Kein DHCP-Server hat geantwortet. Das Gerät hat sich selbst eine Adresse gegeben, die mit 169.254 anfängt.",
                "tipp",
              );
            }
            zeige();
            fertig({ option: o, ok });
          });
        }
        if (o && o != "/all") {
          aus(`Fehler: Unbekannte oder unvollständige Befehlszeile. Möglich sind /all, /release und /renew.`);
          return fertig({ ok: false });
        }
        zeige(o == "/all");
        fertig({ option: o, ok: true });
      },
    },
    arp: {
      hilfe: "arp -a",
      was: "Welche MAC-Adressen hat sich dieses Gerät gemerkt?",
      los(n, g, w, aus, fertig) {
        if (w[0] == "-d") {
          g.r.arp.clear();
          aus("Der Zwischenspeicher ist leer.");
          return fertig({ option: "-d", ok: true });
        }
        const liste = [...g.r.arp];
        if (!liste.length) {
          aus("Es wurden keine ARP-Einträge gefunden.");
          aus("Dieses Gerät hat noch mit niemandem gesprochen. Probier erst einen ping.", "tipp");
          return fertig({ ok: true, leer: true });
        }
        aus("");
        aus(`Schnittstelle: ${n.konfig(g).ip}`);
        aus("  Internetadresse       Physische Adresse     Typ");
        liste.forEach(([s, mac]) => aus(`  ${s.split("|")[1].padEnd(22)}${mac.padEnd(22)}dynamisch`));
        aus("");
        fertig({ ok: true });
      },
    },
    tracert: {
      hilfe: "tracert 10.0.0.5",
      was: "Über welche Router läuft der Weg?",
      los(n, g, w, aus, fertig) {
        const ziel = w.find(x => !x.startsWith("-"));
        if (!ziel) {
          aus("Syntax: tracert Zielname oder Adresse");
          return fertig({ ok: false });
        }
        n.loese(g, ziel, a => {
          if (!a.ok) {
            aus(`Der Zielname ${ziel} konnte nicht aufgelöst werden.`);
            aus(NAMEN[a.grund] || "", "tipp");
            return fertig({ ziel, ok: false });
          }
          aus("");
          aus(`Routenverfolgung zu ${a.direkt ? a.ip : `${a.name || ziel} [${a.ip}]`}`);
          aus("über maximal 30 Hops:");
          aus("");
          const schluss = (ok, hops) => {
            aus("");
            aus("Ablaufverfolgung beendet.");
            fertig({ ziel: a.ip, name: ziel, ok, hops });
          };
          let stumm = 0;
          const schritt = nr =>
            n.ping(
              g,
              a.ip,
              e => {
                const t = ms => (ms < 1 ? "<1 ms" : `${Math.round(ms)} ms`).padStart(6) + "  ";
                const vorn = String(nr).padStart(3) + "  ";
                if (e.ok) {
                  aus(vorn + t(e.ms).repeat(3) + e.von);
                  return schluss(true, nr);
                }
                if (e.grund == "TTL") {
                  aus(vorn + t(e.ms).repeat(3) + e.von);
                  stumm = 0;
                  return nr < 30 ? schritt(nr + 1) : schluss(false, nr);
                }
                if (e.grund == "unerreichbar" || e.grund == "still") {
                  aus(vorn + `${e.von}  meldet: Zielhost nicht erreichbar.`);
                  aus(WARUM[e.grund], "tipp");
                  return schluss(false, nr);
                }
                if (e.grund != "zeit") {
                  aus(vorn + "Allgemeiner Fehler.");
                  aus(WARUM[e.grund == "adresse" ? "kabel" : e.grund] || "", "tipp");
                  return schluss(false, nr);
                }
                aus(vorn + "   *        *        *     Zeitüberschreitung der Anforderung.");
                return ++stumm < 3 ? schritt(nr + 1) : schluss(false, nr);
              },
              { ttl: nr },
            );
          schritt(1);
        });
      },
    },
    nslookup: {
      hilfe: "nslookup www.watt.riff",
      was: "Welche IP-Adresse gehört zu diesem Namen?",
      los(n, g, w, aus, fertig) {
        const [name, server] = w;
        if (!name) {
          aus("Syntax: nslookup Name");
          return fertig({ ok: false });
        }
        n.loese(
          g,
          name,
          a => {
            if (a.grund == "keinServer") {
              aus("*** Standardserver wurden nicht gefunden.");
              aus(NAMEN.keinServer, "tipp");
              return fertig({ name, ok: false });
            }
            aus(`Server:   ${a.server || n.konfig(g).dns || "localhost"}`);
            aus("");
            if (a.grund == "antwortetNicht") {
              aus("*** Zeitüberschreitung bei der Anforderung.");
              aus(NAMEN.antwortetNicht, "tipp");
            } else if (!a.ok) {
              aus(`*** ${name} wurde nicht gefunden: Non-existent domain.`);
              aus(NAMEN.unbekannt, "tipp");
            } else {
              aus(`Name:     ${a.name || name}`);
              aus(`Address:  ${a.ip}`);
              if (a.name && a.name != name.toLowerCase()) aus(`Aliases:  ${name}`);
            }
            aus("");
            fertig({ name: name.toLowerCase(), ok: a.ok, ip: a.ip });
          },
          server ? { server } : {},
        );
      },
    },
    route: {
      hilfe: "route print",
      was: "Welche Wege kennt dieses Gerät?",
      los(n, g, w, aus, fertig) {
        aus("");
        aus("IPv4-Routentabelle");
        aus("     Netzwerkziel      Netzwerkmaske          Gateway");
        n.routen(g)
          .sort((a, b) => a.l - b.l)
          .forEach(r =>
            aus(
              NETZ.text(r.netz).padStart(17) +
                NETZ.maskeText(r.l).padStart(19) +
                (r.ueber || "Auf Verbindung").padStart(17),
            ),
          );
        aus("");
        fertig({ ok: true });
      },
    },
    hostname: {
      hilfe: "hostname",
      was: "Wie heißt dieses Gerät?",
      los(n, g, w, aus, fertig) {
        aus(g.name);
        fertig({ ok: true });
      },
    },
    help: {
      hilfe: "help",
      was: "zeigt alle Befehle",
      los(n, g, w, aus, fertig) {
        aus("Diese Befehle gibt es hier:");
        Object.values(BEFEHLE).forEach(b => aus(`  ${b.hilfe.padEnd(23)}${b.was}`));
        aus("  cls                    macht das Fenster leer");
        fertig({ ok: true });
      },
    },
  };
  const AUCH = { traceroute: "tracert", ifconfig: "ipconfig", hilfe: "help", "?": "help" };
  NETZ.BEFEHLE = BEFEHLE;
  NETZ.befehl = (netz, g, zeile, schreib, fertig = () => {}) => {
    const w = zeile.trim().split(/\s+/);
    const name = (AUCH[w[0].toLowerCase()] || w[0].toLowerCase()).replace(/\.exe$/, "");
    const b = BEFEHLE[name];
    const ende = e => {
      const z = { was: name, bei: g.name, zeile: zeile.trim(), ...e };
      netz.getan.push(z);
      netz.sage("getan", z);
      fertig(z);
    };
    if (!b) {
      schreib(`Der Befehl "${w[0]}" ist entweder falsch geschrieben oder konnte nicht gefunden werden.`);
      schreib("Schreib help, dann siehst du alle Befehle.", "tipp");
      return ende({ ok: false });
    }
    b.los(netz, g, w.slice(1), schreib, ende);
  };
}
