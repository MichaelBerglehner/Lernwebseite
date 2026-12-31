/* Färbt HTML und CSS in den Lerntexten so ein wie der Editor der Webwerkstatt: Element und Selektor blau,
   Attribut lila, Attributwert grün, Kommentar grau.
   In den Inhalten steht nur <code>&lt;h1&gt;</code> oder ein Block <pre class="code">…</pre>. */
const CODEFARBEN = (() => {
  const e = t => t.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
  const s = (k, t) => (t ? `<span class="${k}">${e(t)}</span>` : "");

  const werte = t =>
    t.replace(
      /(\s+)([a-z][\w-]*)(\s*=\s*)?("[^"]*"?|'[^']*'?|[^\s"'>]+)?|([^\s]+)|(\s+)/gi,
      (m, l, n, g, w, x, r) =>
        n ? l + s("a", n) + (g ? s("t", g) + s("w", w) : e(w || "")) : x ? s("w", x) : r,
    );

  const htmlTeile = t =>
    t.replace(
      /(<!--[\s\S]*?(?:-->|$))|(<!doctype[^>]*>?)|(<\/?[a-z][\w-]*)((?:"[^"]*"?|'[^']*'?|[^"'>])*)(>?)|([^<]+|<)/gi,
      (m, k, d, a, i, z, x) => (k ? s("k", k) : d ? s("d", d) : a ? s("t", a) + werte(i) + s("t", z) : e(x)),
    );

  const paare = t =>
    t.replace(/(\/\*[\s\S]*?\*\/)|([a-z-]+)(\s*:\s*)([^;}]*)|([^;]|;)/gi, (m, k, n, g, w, x) =>
      k ? s("k", k) : n ? s("a", n) + e(g) + s("w", w) : e(x),
    );

  const cssTeile = t =>
    t.replace(
      /(\/\*[\s\S]*?\*\/)|(@[^{]*)(\{)|([^{}\/]+)(\{)([^{}]*)|([\s\S])/g,
      (m, k, m1, a1, sel, a, i, x) =>
        k ? s("k", k) : m1 ? s("d", m1) + a1 : sel ? s("t", sel) + a + paare(i) : e(x),
    );

  // Was ist es? Mit < HTML, mit { oder „name: wert;“ CSS, sonst bleibt der Text, wie er ist
  const bunt = t =>
    /<[a-z!\/]/i.test(t)
      ? htmlTeile(t)
      : /\{/.test(t)
        ? cssTeile(t)
        : /^\s*[a-z-]+\s*:\s+\S|^[a-z-]+:[^:]*;\s*$/i.test(t)
          ? paare(t)
          : /^[.#][a-z][\w-]*$/i.test(t)
            ? s("t", t)
            : /^[a-z-]+=".*"$/.test(t)
              ? werte(" " + t).slice(1)
              : null;

  return w => {
    // Python-Text färbt js/python/farben.js
    if (typeof PYFARBEN != "undefined") PYFARBEN.in(w);
    w.querySelectorAll("code:not(.funk),pre.code").forEach(c => {
      if (c.dataset.bunt) return;
      c.dataset.bunt = 1;
      const w = document.createTreeWalker(c, NodeFilter.SHOW_TEXT);
      const T = [];
      while (w.nextNode()) {
        if (!w.currentNode.parentElement.closest("select,span")) T.push(w.currentNode);
      }
      // Bei Lücken steht der Code in mehreren Stücken: Jedes Stück wird für sich gefärbt
      for (const k of T) {
        const b = T.length > 1 ? (/[<>]/.test(c.textContent) ? htmlTeile(k.data) : e(k.data)) : bunt(k.data);
        if (b == null) continue;
        const x = document.createElement("template");
        x.innerHTML = b;
        k.replaceWith(x.content);
      }
    });
  };
})();
