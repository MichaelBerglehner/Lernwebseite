// Löst Dateimanager und Eingabeaufforderung aus Modul 1.8 (für modul-1-8.py und alle-aufgaben.py).
// Der Weg steht in den Aufträgen selbst: offen, da, weg, korb, auf, versuch, wahl, suche und nach.
({
  async dateimanager(d, {q, A, w, klick, tipp, satz}) {
    const taste = (k, o = {}) => (document.activeElement.closest?.('.dm') || q('.dm')).dispatchEvent(new KeyboardEvent('keydown', {key: k, bubbles: true, cancelable: true, ...o}));
    const k = n => klick(q(`.dm [data-k="${n}"]`)), name = p => p.split('/').pop(), vater = p => p.split('/').slice(0, -1).join('/');
    const zeile = n => A('tr[data-i]').find(z => z.querySelector('.name span')?.textContent.toLowerCase() == n.toLowerCase());
    const doppelt = async z => { for (let i = 0; i < 2; i++) { const y = zeile(z); y.dispatchEvent(new PointerEvent('pointerdown', {bubbles: true})); y.dispatchEvent(new PointerEvent('pointerup', {bubbles: true})); klick(y); } await w(30); };
    const zu = () => { if (!q('.dm-datei').hidden) klick(q('.dm-datei button')); };
    // Zu einem Ordner gehen: Laufwerk links im Baum, dann Doppelklicks
    const geh = async p => { zu(); const T = p.split('/'); klick(q(`.dm-ast[data-p="${T[0]}"] .ast`)); for (const t of T.slice(1)) await doppelt(t); };
    const da = p => { const T = p.replace('/*', '').split('/'); return T.length; };
    const waehle = L => L.forEach((n, i) => zeile(n).dispatchEvent(new MouseEvent('click', {bubbles: true, ctrlKey: i > 0})));
    const nenne = async (n, erst) => { if (erst) { q('.dm-liste input').value = erst; taste('Enter'); satz(); } const f = q('.dm-liste input'); f.value = n; f.dispatchEvent(new KeyboardEvent('keydown', {key: 'Enter', bubbles: true, cancelable: true})); await w(20); satz(); };
    // Was gibt es gerade? Aus der Anzeige, damit wirklich der sichtbare Stand zählt
    const gibt = async p => { await geh(vater(p)); return !!zeile(name(p)); };
    let nr = -1;
    for (let runde = 0; runde < 60; runde++) {
      const i = +q('.dm-auftrag').dataset.nr;
      if (i >= d.auftraege.length) break;
      if (i == nr) throw new Error(`Auftrag ${i + 1} klappt nicht: ${d.auftraege[i].t}`);
      nr = i;
      const a = d.auftraege[i];
      if (a.korb && !a.da) { // löschen
        for (const n of a.korb) { const von = (a.von || [a.wo || d.ort])[0]; await geh(von); waehle([n]); k('weg'); satz(); }
        k('undo'); satz(); await geh(a.wo || d.ort); waehle([a.korb.at(-1)]); taste('Delete'); satz();
        continue;
      }
      if (a.korb && a.da) { zu(); klick(q('.dm-ast[data-p="korb"] .ast')); waehle([name(a.da[0])]); k('weg'); satz(); continue; }
      if (a.korbleer && a.weg) for (const p of a.weg) if (await gibt(p)) { waehle([name(p)]); k('weg'); satz(); }
      if (a.korbleer) { zu(); klick(q('.dm-ast[data-p="korb"] .ast')); k('weg'); satz(); continue; }
      if (a.versuch) { await geh(vater(a.versuch)); await doppelt(name(a.versuch)); satz(); continue; }
      if (a.offen) { await geh(a.offen); satz(); continue; }
      if (a.suche) { zu(); tipp(q('.dm-suche'), 'quatsch'); satz(); tipp(q('.dm-suche'), a.suche); satz(); continue; }
      if (a.nach) { zu(); klick(q(`[data-n="${a.nach}"]`)); waehle([name(a.wahl)]); satz(); continue; }
      if (a.auf && !(await gibt(a.auf))) { // falsche Endung
        const stamm = name(a.auf).replace(/\.\w+$/, ''), alt = A('tr[data-i] .name span').map(s => s.textContent).find(n => n.replace(/\.\w+$/, '') == stamm);
        waehle([alt]); k('name'); await nenne(name(a.auf), 'a?b'); await doppelt(name(a.auf)); satz(); continue;
      }
      if (a.auf) { await doppelt(name(a.auf)); satz(); continue; }
      if (a.quelle) { // ganze Ordner kopieren. Ziel ist alles, was in da nicht unter der Quelle liegt.
        const Z = a.da.map(p => p.replace('/*', '')).filter(p => !p.startsWith(a.quelle));
        await geh(a.quelle); waehle(a.kopie ? [a.kopie] : Z.map(name)); k('kop'); satz(); await geh(a.kopie ? Z[0].split('/')[0] : vater(Z[0])); k('ein'); satz(); continue;
      }
      if (a.da) {
        const fehlt = []; for (const p of a.da) if (!(await gibt(p.replace('/*', '')))) fehlt.push(p);
        const weg = a.weg || [], ordner = fehlt.filter(p => !/\.\w+$/.test(name(p))), dateien = fehlt.filter(p => !ordner.includes(p));
        for (const p of ordner) { await geh(vater(p)); k('neu'); await nenne(name(p), i % 2 ? 'Mathe:1' : ''); }
        const umbenannt = weg.length == 1 && dateien.length == 1 && vater(weg[0]) == vater(dateien[0]) && name(weg[0]) != name(dateien[0]);
        if (umbenannt) { await geh(vater(weg[0])); waehle([name(weg[0])]); taste('F2'); await nenne(name(dateien[0])); continue; }
        const ziele = [...new Set(dateien.map(vater))];
        for (const z of ziele) {
          const L = dateien.filter(p => vater(p) == z).map(name), quelle = weg.length ? vater(weg[0]) : a.quelle || vater(a.da.find(p => !dateien.includes(p) && name(p) == L[0]));
          await geh(quelle); waehle(L); if (weg.length) k('aus'); else taste('c', {ctrlKey: true}); satz(); await geh(z); if (i % 2) k('ein'); else taste('v', {ctrlKey: true}); satz();
        }
        continue;
      }
      if (a.weg) { for (const p of a.weg) if (await gibt(p)) { waehle([name(p)]); k('weg'); satz(); } }
    }
  },
  async terminal(d, {q, A, klick, tipp, satz}) {
    const gib = z => { tipp(q('.dm-konsole input'), z); q('.dm-konsole form').requestSubmit(); satz(); };
    ['help', 'dir', 'foo', 'cd gibtsnicht', 'type müll.txt', 'tree'].forEach(gib);
    for (let r = 0, alt = -1; r < 40; r++) {
      const i = +q('.dm-auftrag').dataset.nr; if (i >= d.auftraege.length) break; if (i == alt) throw new Error('Befehl hilft nicht: ' + d.auftraege[i].tipp); alt = i;
      gib(d.auftraege[i].tipp.match(/Tippe ((?:cd|mkdir|move|copy|del|ren) .*?)(?: und drücke| mit einem|$)/)[1]);
    }
    if (!A('.aus pre').length) throw new Error('Konsole bleibt leer');
  },
})
