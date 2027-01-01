/* PDF-Check in Modul 2.1.1: Stimmt der Name der Datei, hat sie genug Seiten, ist sie klein genug für eine E-Mail?
   Die Datei wird im Browser gelesen und nicht hochgeladen. Der Inhalt der Seiten interessiert hier nicht.

   In den Inhalten steht: { art: "pdf", titel, min, auftraege: [{ t, tipp, p: { name, sauber, seiten, groesse } }] }
   Liste, Tipps und das Feld für die Datei baut js/lernen/dateicheck.js. */
{
  const text = u => {
    let t = "";
    for (let i = 0; i < u.length; i += 32768) t += String.fromCharCode(...u.subarray(i, i + 32768));
    return t;
  };
  const SEITE = /\/Type\s*\/Page(?![a-zA-Z])/g;
  const entpacke = async u => {
    const s = new Blob([u]).stream().pipeThrough(new DecompressionStream("deflate"));
    return new Uint8Array(await new Response(s).arrayBuffer());
  };
  async function lies(datei) {
    const u = new Uint8Array(await datei.arrayBuffer());
    const t = text(u);
    if (!t.startsWith("%PDF")) throw new Error("kein PDF");
    let seiten = (t.match(SEITE) || []).length;
    // Manche Programme packen die Liste der Seiten zusammen mit anderen Angaben ein
    if (!seiten && window.DecompressionStream) {
      for (const m of t.matchAll(/\/Type\s*\/ObjStm[\s\S]{0,300}?stream\r?\n/g)) {
        const ab = m.index + m[0].length;
        const bis = t.indexOf("endstream", ab);
        try {
          seiten += (text(await entpacke(u.subarray(ab, bis))).match(SEITE) || []).length;
        } catch (e) {
          // Dieses Stück ist anders verpackt, dann zählt nur der Rest
        }
      }
    }
    return { name: datei.name.replace(/\.pdf$/i, ""), seiten, groesse: u.length };
  }
  const mb = n => String(Math.round((n / 1048576) * 10) / 10).replace(".", ",");

  DATEICHECK.art("pdf", {
    name: "Arbeite in Word",
    check: "PDF-Check",
    programm: "PDF",
    endung: "pdf",
    mime: "application/pdf",
    alt: /\.(docx?|dotx|odt)$/i,
    altText:
      "Das ist noch die Word-Datei. Mach zuerst ein PDF daraus: {Datei > Exportieren > PDF/XPS-Dokument erstellen}",
    unter: "So kann es aussehen.",
    lies,
    regeln: {
      // name: [["Angebot", "Hinweis"], …]    das kommt im Dateinamen vor
      name: (d, L) => {
        const f = L.find(([r]) => !new RegExp(r, "i").test(d.name));
        return !f || `Die Datei heißt „${d.name}“. ${f[1]}`;
      },
      // sauber: true    keine Leerzeichen und Umlaute, kein „Dokument1“, kein „neu-final-2“
      sauber: d => {
        if (/^(dokument|unbenannt|neu)\s*\d*$/i.test(d.name))
          return `„${d.name}“ sagt niemandem etwas. Gib der Datei einen richtigen Namen.`;
        if (/\s/.test(d.name)) return "Im Namen sind Leerzeichen. Nimm stattdessen _ oder -.";
        if (/[äöüß]/i.test(d.name))
          return "Im Namen ist ein Umlaut oder ß. Manche Computer zeigen dafür Zeichensalat. Schreib ae, oe, ue oder ss.";
        return (
          !/(final|endversion|neu|\(\d\))/i.test(d.name) ||
          "„final“, „neu“ oder „(2)“ gehören nicht in den Namen. Was soll die Firma damit?"
        );
      },
      // seiten: [1, 2]
      seiten: (d, [von, bis]) =>
        !d.seiten ||
        (d.seiten >= von && d.seiten <= (bis || von)) ||
        `Die Datei hat ${d.seiten} ${d.seiten == 1 ? "Seite" : "Seiten"}. Es sollen ${von}${bis && bis != von ? " bis " + bis : ""} sein.`,
      // groesse: 5      höchstens so viele MB
      groesse: (d, n) =>
        d.groesse <= n * 1048576 ||
        `Die Datei ist ${mb(d.groesse)} MB groß, höchstens ${n} MB sollen es sein. Mach die Bilder kleiner: {Bildformat > Bilder komprimieren}`,
    },
  });
}
