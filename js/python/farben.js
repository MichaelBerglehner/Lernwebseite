/* Färbt Python-Text so ein wie die Entwicklungsumgebung IDLE: Schlüsselwörter orange, Texte grün, eingebaute Funktionen
   lila, eigene Funktionen blau, Kommentare rot. Diese kleine Datei kommt mit der Seite, der Rest der Python-Werkstatt
   wird erst geladen, wenn man sie braucht.

   PYFARBEN(Text)     Liste mit einem HTML-Stück je Zeile
   PYFARBEN.luecke(Text)   [Zeile, von, bis] der ersten Lücke im Programm, null: alle gefüllt. Texte und Kommentare zählen nicht
   In den Inhalten:   <code class="pyc">print("Hallo")</code> oder <pre class="code pyc">…</pre> */
const PYFARBEN = (() => {
  const esc = t => t.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
  const WORT = new Set(
    "False None True and as assert async await break class continue def del elif else except finally for from global if import in is lambda nonlocal not or pass raise return try while with yield".split(
      " ",
    ),
  );
  const DA = new Set(
    "abs all any bin bool chr dict divmod enumerate filter float format hex input int isinstance len list map max min oct open ord pow print range repr reversed round set sorted str sum tuple type zip".split(
      " ",
    ),
  );
  const TEIL =
    /(#[^\n]*)|([rbfuRBFU]{0,2}(?:"""[\s\S]*?(?:"""|$)|'''[\s\S]*?(?:'''|$)))|([rbfuRBFU]{0,2}(?:"(?:[^"\\\n]|\\.)*"?|'(?:[^'\\\n]|\\.)*'?))|(___+)|(\d[\d_]*\.?\d*(?:[eE][+-]?\d+)?)|([A-Za-z_\u00c0-\u024f][\w\u00c0-\u024f]*)|([\s\S])/g;

  const stueck = (k, t) =>
    t
      .split("\n")
      .map(z => (z ? `<i class="pyc-${k}">${esc(z)}</i>` : ""))
      .join("\n");
  // Auch in Texten sind genau drei Unterstriche eine Lücke. Zeichenkunst wie "/___\\" bleibt, wie sie ist
  const luecken = t =>
    /[\\/|()<>]/.test(t)
      ? stueck("s", t)
      : stueck("s", t).replace(/_+/g, m =>
          m.length == 3 ? '</i><i class="pyc-l">___</i><i class="pyc-s">' : m,
        );
  // In f"…{name}…" ist der Teil in den Klammern normaler Programmtext
  const ftext = t =>
    t
      .split(/(\{\{|\}\}|\{[^{}\n]*\})/)
      .map((x, i) =>
        i % 2 && x.length > 2
          ? `<i class="pyc-s">{</i>${bunt(x.slice(1, -1))}<i class="pyc-s">}</i>`
          : luecken(x),
      )
      .join("");

  function bunt(text) {
    let davor = "";
    let punkt = false;
    return text.replace(TEIL, (m, k, lang, kurz, luecke, zahl, name, rest, wo) => {
      const alt = davor;
      const nachPunkt = punkt;
      if (m.trim()) {
        davor = name || "";
        punkt = m == ".";
      }
      if (k) return stueck("k", k);
      if (lang || kurz) return /^[rR]?[fF]/.test(m) ? ftext(m) : lang ? stueck("s", m) : luecken(m);
      if (luecke) return `<i class="pyc-l">${luecke}</i>`;
      if (zahl) return `<i class="pyc-z">${zahl}</i>`;
      if (name) {
        if (nachPunkt) return esc(name);
        if (WORT.has(name)) return `<i class="pyc-w">${name}</i>`;
        if (alt == "def" || alt == "class") return `<i class="pyc-d">${esc(name)}</i>`;
        if (DA.has(name) && !/^\s*=[^=]/.test(text.slice(wo + name.length)))
          return `<i class="pyc-f">${name}</i>`;
        return esc(name);
      }
      return esc(rest);
    });
  }

  const farben = text => bunt(text).split("\n");
  farben.luecke = text => {
    for (const m of text.matchAll(TEIL)) {
      if (!m[4]) continue;
      const davor = text.slice(0, m.index).split("\n");
      return [davor.length, davor.at(-1).length, davor.at(-1).length + m[4].length];
    }
    return null;
  };
  farben.in = w =>
    w.querySelectorAll("code.pyc,pre.pyc").forEach(e => {
      if (e.dataset.bunt) return;
      e.dataset.bunt = 1;
      e.innerHTML = bunt(e.textContent);
    });
  return farben;
})();
