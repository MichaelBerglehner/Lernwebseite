// Löst die Werkzeuge aus Modul 1.7 und 1.2 auf der gerade sichtbaren Seite (für modul-1-7.py und alle-aufgaben.py)
async ([name, daten]) => {
  const w = t => new Promise(r => setTimeout(r, t)), F = document.querySelector('.folie:not([hidden])'), q = s => F.querySelector(s), A = s => [...F.querySelectorAll(s)], T = window.TEST17;
  const tipp = (e, t) => { e.value = t; e.dispatchEvent(new Event('input', {bubbles: true})); };
  const M = [], feld = q('.feld');
  window.ZU_LANG = [];
  const satz = () => { M.push(q('.satz').textContent); if (innerWidth > 900 && feld.scrollHeight - feld.clientHeight > 1) ZU_LANG.push(q('.satz').textContent); };
  if (name == 'ppfenster') {
    A('.pf-teil').forEach(e => e.dispatchEvent(new MouseEvent('click', {bubbles: true}))); satz(); q('.quiz').click();
    q('[data-k=notizen]').dispatchEvent(new MouseEvent('click', {bubbles: true})); satz();
    for (const [, k] of T.FRAGEN_PP) { q(`[data-k=${k}]`).dispatchEvent(new MouseEvent('click', {bubbles: true})); await w(1200); }
  }
  if (name == 'entdecke') {
    const klick = i => { A('.ed-teil')[i].dispatchEvent(new MouseEvent('click', {bubbles: true})); satz(); };
    daten.teile.forEach((_, i) => klick(i)); q('.quiz').click();
    klick((daten.fragen[0][1] + 1) % daten.teile.length);
    for (const [, i] of daten.fragen) { klick(i); await w(1200); }
  }
  if (name == 'reihe') {
    const leg = L => L.forEach(t => A('.re-vorrat button').find(b => !b.hidden && b.innerHTML == t).click());
    leg([...daten.dinge].reverse()); satz(); A('.re-plaetze button').forEach(b => b.click()); leg(daten.dinge);
  }
  if (name == 'streichen') for (const s of daten.saetze) {
    q('.ok').click(); satz();
    A('.st-satz button').forEach(b => { if (!s.muss.includes(b.textContent.replace(/[.,]/g, ''))) b.click(); });
    q('.ok').click(); satz(); if (!q('.ok').hidden) q('.ok').click();
  }
  if (name == 'letztereihe') {
    satz(); const [g, p] = A('input'); tipp(g, 28); tipp(p, 4); satz(); q('[data-n=grund][data-w=Dunkelblau]').click(); satz(); q('[data-w=hinten]').click();
  }
  if (name == 'suchlabor') {
    const such = t => { tipp(q('.su-feld input'), t); q('.su-feld').requestSubmit(); satz(); };
    such('Tor München'); such('Quatschwort'); such('Tor'); q('.weiter').click(); such('Tor München'); such('Stadttore'); such('Stadttore München'); q('.weiter').click(); such('Tor - Fußball'); such('Tor -Fußball'); q('.weiter').click();
    such('Georg Büchner'); such('"Georg Büchner"'); q('.weiter').click(); such('Hellabrunn eröffnet'); const f = z => { tipp(q('.su-antwort input'), z); q('.su-antwort').requestSubmit(); satz(); }; f('1907'); f('1911');
  }
  if (name == 'detektiv') for (const f of T.FAELLE) {
    A('.dt-fragen li')[4].querySelector('button').click(); satz(); q('.dt-zweite button').click();
    A('.dt-fragen li').forEach((l, i) => l.querySelector(`[data-w="${1 - f.soll[i]}"]`).click()); satz();
    A('.dt-fragen li').forEach((l, i) => l.querySelector(`[data-w="${f.soll[i]}"]`).click());
    q(`[data-u="${(f.urteil + 1) % 3}"]`).click(); satz(); q(`[data-u="${f.urteil}"]`).click(); satz(); if (!q('.weiter').hidden) q('.weiter').click();
  }
  if (name == 'lizenz') for (const [, L] of T.LIZENZEN) {
    q('.ok').click(); satz(); L.forEach(k => q(`[data-k=${k}]`).click()); satz(); q('.ok').click(); satz(); if (!q('.ok').hidden) q('.ok').click();
  }
  if (name == 'mindmap') {
    A('.mm-ast > button')[0].click(); satz();
    for (const [t, a] of daten.karten) { const k = A('.mm-karten button').find(b => b.innerHTML == t); k.click(); A('.mm-ast > button')[(a + 1) % 4].click(); A('.mm-ast > button')[a].click(); }
  }
  satz();
  return M;
}
