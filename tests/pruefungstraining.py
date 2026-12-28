# Prueft das ganze Pruefungstraining: jede Auswahl, jede Aufgabe mit richtiger und falscher Antwort, Pfeile, Tipps,
# Hoehe der Seiten. Aufruf: pruefungstraining.py [m1,m2,it] [Zahl der Bildschirmgroessen]
import sys
from playwright.sync_api import sync_playwright
from seite import *
nur = sys.argv[1].split(',') if len(sys.argv) > 1 else ['m1', 'm2', 'it']
GR = [(1366, 620, False), (1024, 690, True), (1920, 940, False), (820, 1106, True), (390, 664, True)]
if len(sys.argv) > 2:
    GR = GR[:int(sys.argv[2])]
LAUF = r'''async nur => {
  const warte = () => new Promise(r => setTimeout(r, 3));
  const bad = [], zu = [], stat = { kacheln: 0, aufgaben: 0, seiten: 0, geloest: 0, klein: 9 };
  const da = () => document.querySelector('.folie:not([hidden])');
  const vor = () => document.querySelector('.vor');
  const gross = innerWidth >= 900;
  const bilder = () => Promise.all([...document.images].map(i => i.complete ? 0 : new Promise(r => { i.loading = 'eager'; i.onload = i.onerror = r; })));
  const auf = async h => { location.hash = h; await warte(); await warte(); await bilder(); };

  const allgemein = (ort, e) => {
    if (document.documentElement.scrollWidth > innerWidth) bad.push([ort, 'breit']);
    for (const i of e.querySelectorAll('img')) if (!i.naturalWidth) bad.push([ort, 'Bild fehlt', i.getAttribute('src')]);
    if (/undefined|NaN|\bnan\b|\[object/.test(e.textContent)) bad.push([ort, 'Text', e.textContent.match(/.{0,20}(undefined|NaN|nan|\[object).{0,10}/)?.[0]]);
  };

  // Eine Bildschirmseite: s = Schritt, A = [Frage, Antwort, Loesungsweg, Tipps]
  async function seite(ort, s, A) {
    const e = da();
    const out = () => e.querySelector('.antwort')?.className || '';
    const offen = () => !vor().classList.contains('bereit');
    stat.seiten++;
    dispatchEvent(new Event('resize'));
    await warte();
    if (gross) for (const t of e.querySelectorAll(':scope>.seite,:scope>.feld')) {
      const z = +t.firstElementChild.style.zoom;
      stat.klein = Math.min(stat.klein, z);
      if (z < .9) zu.push([ort, t.className, z]);
      if (t.scrollHeight > t.clientHeight + 2 || t.scrollWidth > t.clientWidth + 2) bad.push([ort, t.className, 'zu hoch oder breit', t.scrollHeight - t.clientHeight, t.scrollWidth - t.clientWidth]);
    }
    allgemein(ort, e);
    if (A) {
      stat.geloest++;
      const a = A[1];
      if (Array.isArray(a)) {
        if (a.filter(z => z[0] == '*').length != 1 || new Set(a.map(z => z.replace('*', ''))).size < a.length) bad.push([ort, 'Stern oder doppelt']);
        e.querySelector('.wahl button:not([data-r])').click();
        if (!/falsch/.test(out())) bad.push([ort, 'falsch ok']);
        e.querySelector('[data-r]').click();
        if (!/gut/.test(out())) bad.push([ort, 'r']);
      } else {
        const I = e.querySelector('.q input'), B = e.querySelector('.q form button');
        I.value = a[0] == '§' && /^§(y|term)/.test(a) ? '7x-99' : '98765';
        B.click();
        if (!/falsch/.test(out())) bad.push([ort, 'falsch ok', a]);
        const V = a[0] == '§' ? [/^§\(/.test(a) ? a.slice(1).replace(/≈/g, '') : a.slice(1).split('|')[0].replace(/^(term:|≈)/, '')] : a.split('~');
        for (const v of V) {
          I.value = v;
          B.click();
          if (!/gut/.test(out())) bad.push([ort, v, e.querySelector('.antwort').textContent]);
          if (/Unterschied/.test(e.querySelector('.antwort').textContent)) bad.push([ort, 'ungenau']);
        }
        if (/^§≈?-?[\d,]+(\||$)/.test(a)) {
          const zahl = a.slice(1).split('|')[0].replace('≈', '');
          const weg = A[2].replace(/\u202f/g, '').replace(/(\d) (?=\d{3}(?!\d))/g, '$1').replace(/−/g, '-');
          if (!weg.includes(zahl)) bad.push([ort, 'Lösung nicht im Weg', zahl, A[2].slice(0, 90)]);
        }
      }
      if (offen()) bad.push([ort, 'Pfeil nicht bereit']);
    }
    const hi = e.querySelector('.hilfe');
    if (hi) for (let q = 0; q < 6; q++) { hi.click(); if (/schließen/.test(hi.textContent)) break; }
    else if (A && ort[0] == 'm') bad.push([ort, 'keine Hilfe']);
    if (hi && gross) { await warte(); for (const t of e.querySelectorAll(':scope>.seite')) if (t.scrollHeight > t.clientHeight + 40) bad.push([ort, 'Hilfe zu hoch', t.scrollHeight - t.clientHeight]); }
    const lo = e.querySelector('.lo');
    if (lo) { stat.geloest++; const pr = e.querySelector('.pr'); lo.click(); if (!offen()) bad.push([ort, 'Lösung zählt']); pr.click(); if (offen()) bad.push([ort, 'nicht gelöst']); }
    if (s?.art == 'finde') { stat.geloest++; e.querySelectorAll('.profil button').forEach(b => b.click()); if (offen()) bad.push([ort, 'finde']); }
    if (s?.art == 'memo') { stat.geloest++; const B = [...e.querySelectorAll('.memo button')]; s.paare.forEach((_, q) => B.filter(z => z.dataset.i == q).forEach(z => z.click())); if (offen()) bad.push([ort, 'memo']); }
    if (s?.art == 'werkzeug') { const r = e.querySelector('input[type=range]'); if (r) for (const v of [r.min, r.max, (+r.min + +r.max) / 2]) { r.value = v; r.oninput?.(); r.dispatchEvent(new Event('input', { bubbles: true })); if (/NaN/.test(e.innerHTML)) bad.push([ort, 'NaN']); } }
    if (e.classList.contains('f-ende')) { const t = e.querySelector('.inhalt').textContent, z = t.match(/(\d+) von (\d+)/); if (z && z[1] != z[2]) bad.push([ort, t.slice(0, 80)]); }
  }

  async function lauf(name, schritt) {
    const F = document.querySelectorAll('.folie').length;
    if (!F) return bad.push([name, 'leer']);
    for (let j = 0; j < F; j++) {
      const e = da(), ort = location.hash.slice(1);
      await seite(ort, ...schritt(ort.split('/')[1] || 'start', j));
      if (j < F - 1) {
        if (vor().disabled) bad.push([ort, 'Pfeil aus']);
        vor().click();
        await warte();
        if (da() == e) { bad.push([ort, 'Pfeil geht nicht']); break; }
      }
    }
  }

  for (const id of nur) {
    const T = { m1: PRUEFUNG_M1, m2: PRUEFUNG_M2, it: PRUEFUNG_IT }[id];
    for (let k = 0; k < T.length; k++) {
      const kachel = id + '-' + (k + 1);
      stat.kacheln++;
      await auf(kachel);
      if (id == 'it') {
        await lauf(kachel, h => { const s = T[k].schritte[parseInt(h) - 1]; return [s, s?.aufgaben ? s.aufgaben[+(h.split('.')[1] || 1) - 1] : null]; });
        continue;
      }
      // Auswahl: zehn Karten in drei Stufen, alles auf einem Bildschirm, Merkwissen im Fenster
      const K = document.querySelector('.a-karte');
      allgemein(kachel, K);
      const S = [...document.querySelectorAll('.a-stufen section')].map(s => s.querySelectorAll('li').length).join();
      if (S != '3,4,3') bad.push([kachel, 'Stufen', S]);
      if (gross && document.documentElement.scrollHeight > innerHeight) bad.push([kachel, 'Auswahl rollt', document.documentElement.scrollHeight - innerHeight]);
      for (const t of K.querySelectorAll('strong,small,.a-los')) if (t.scrollWidth > t.clientWidth + 1 && getComputedStyle(t).display != 'inline') bad.push([kachel, 'abgeschnitten', t.textContent]);
      K.querySelector('.nachschlagen').click();
      const D = document.querySelector('.merkwissen');
      await bilder();
      if (!D.open || (gross && D.scrollHeight > D.clientHeight + 1) || D.scrollWidth > D.clientWidth + 1) bad.push([kachel, 'Merkwissen', D.open, D.scrollHeight - D.clientHeight, D.scrollWidth - D.clientWidth]);
      allgemein(kachel + ' Merkwissen', D);
      D.close();
      for (let n = 0; n < T[k].reihen.length; n++) {
        const name = kachel + '-' + (n + 1), L = [];
        stat.aufgaben++;
        AUSWAHL.teile(T[k].reihen[n]).forEach(s => s.aufgaben ? s.aufgaben.forEach(A => L.push([s, A])) : L.push([s, null]));
        await auf(name);
        if (!document.querySelector('.folie .nachschlagen')) bad.push([name, 'ohne Merkwissen']);
        await lauf(name, (h, j) => L[j] || [null, null]);
        if (document.querySelectorAll('.folie').length != L.length + 1) bad.push([name, 'Zahl der Seiten']);
      }
      await auf(kachel);
      if (document.querySelectorAll('.a-stufen a.ok').length != 10) bad.push([kachel, 'nicht alle Fahnen', document.querySelectorAll('.a-stufen a.ok').length]);
    }
  }
  return { stat, zu: zu.slice(0, 20), bad: bad.slice(0, 40), zahl: bad.length };
}'''
with sync_playwright() as p:
    b = p.chromium.launch(executable_path='/usr/bin/google-chrome', args=['--no-sandbox', '--allow-file-access-from-files'])
    for w, h, t in GR:
        c = b.new_context(viewport=dict(width=w, height=h), has_touch=t, is_mobile=t)
        g = c.new_page()
        er = []
        g.on('pageerror', lambda e: er.append(str(e)))
        g.goto('file://' + SEITE + 'pruefungen.html')
        g.wait_for_timeout(300)
        r = g.evaluate(LAUF, nur)
        print((w, h), r['stat'], 'Fehler:', r['zahl'], er)
        [print('   ', *x) for x in r['bad']]
        [print('    klein', *x) for x in r['zu']]
        c.close()
    b.close()
