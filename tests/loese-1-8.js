// Löst die Spiele aus Modul 1.8 auf der gerade sichtbaren Seite (für modul-1-8.py und alle-aufgaben.py).
// Jedes Spiel wird wirklich bedient: zuerst mit einem Fehler, dann richtig. Zurück kommen alle Meldungen.
async ([name, daten]) => {
  const w = t => new Promise(r => setTimeout(r, t)), F = document.querySelector('.folie:not([hidden])'), q = s => F.querySelector(s), A = s => [...F.querySelectorAll(s)];
  const tipp = (e, t) => { e.value = t; e.dispatchEvent(new Event('input', {bubbles: true})); };
  const klick = e => e.dispatchEvent(new MouseEvent('click', {bubbles: true}));
  const wann = async (f, ms = 9000) => { for (let i = 0; i < ms / 20 && !f(); i++) await w(20); if (!f()) throw new Error(name + ': wartet vergeblich auf ' + f); };
  const M = [], feld = q('.feld'); // die Karte, in die alles passen muss
  window.ZU_LANG = [];
  const satz = () => { const m = q('.satz'); M.push(m.textContent); if (innerWidth > 900 && feld && feld.scrollHeight - feld.clientHeight > 1) ZU_LANG.push(m.textContent); };
  const LOESER = {
    async fliessband(d) {
      let falsch = 0;
      while (q('.w18-band').dataset.jetzt !== '') {
        const r = d.dinge[q('.w18-band').dataset.jetzt][1];
        if (!falsch++) { klick(q(`[data-k="${(r + 1) % d.kisten.length}"]`)); satz(); continue; }
        klick(q(`[data-k="${r}"]`)); satz();
      }
    },
    async bord(d) {
      klick(q('.feld[data-z]')); satz();
      d.karten.forEach(([, z, s], i) => {
        if (!i) { klick(q('[data-i="0"]')); klick(q(`[data-z="${z}"][data-s="${(s + 1) % d.kopf.length}"]`)); satz(); klick(q(`[data-z="${(z + 1) % d.zeilen.length}"][data-s="${s}"]`)); satz(); klick(q('[data-i="0"]')); }
        klick(q(`[data-i="${i}"]`)); klick(q(`.feld[data-z="${z}"][data-s="${s}"]`)); satz();
      });
    },
    async automat(d) {
      const geld = m => klick(q(`[data-m="${m}"]`)), taste = i => klick(A('.w18-taste')[i]);
      if (!d.fehler) {
        geld(1); taste(0); await w(700); satz(); geld(1); taste(2); satz(); geld(2); taste(1); await w(700); satz();
        return;
      }
      klick(q('[data-w=E]')); satz();
      for (const f of d.fehler) {
        geld(2); satz(); taste(0); await w(700); satz(); taste(0); await w(700);
        klick(q(`[data-w=${f == 'E' ? 'V' : 'E'}]`)); satz(); klick(q(`[data-w=${f}]`)); satz(); if (q('.weiter')) klick(q('.weiter')); satz();
      }
    },
    async stecker(d) {
      const svg = q('.w18-ks svg');
      const zeiger = (art, x, y, ziel) => { const p = new DOMPoint(x, y).matrixTransform(svg.getScreenCTM()); ziel.dispatchEvent(new PointerEvent(art, {bubbles: true, clientX: p.x, clientY: p.y, pointerId: 1})); };
      svg.setPointerCapture = () => {};
      const mitte = e => { const m = e.getAttribute('transform').match(/translate\(([\d.-]+) ([\d.-]+)\)/); return [+m[1], +m[2]]; };
      const zieh = (g, b) => { const s = q(`.w18-stecker[data-g=${g}]`), k = q(`[data-b=${b}]`), [x, y] = mitte(s), X = +k.getAttribute('cx'), Y = +k.getAttribute('cy'); zeiger('pointerdown', x, y, s); zeiger('pointermove', (x + X) / 2, (y + Y) / 2, svg); zeiger('pointermove', X + 3, Y + 2, svg); zeiger('pointerup', X + 3, Y + 2, svg); satz(); };
      zieh('monitor', 'usb1'); zieh('monitor', 'dp2'); zieh('monitor', 'hdmi1');
      const ZIEL = {strom: 'strom', monitor: 'hdmi2', monitor2: 'dp2', tastatur: 'usb1', maus: 'usb2', kopfhoerer: 'gruen', mikrofon: 'rosa', webcam: 'usb3', lan: 'lan', headset: 'usb4', platte: 'usbc', drucker: 'usb4', tablett: 'usb4'};
      for (const g of d.geraete) zieh(g, ZIEL[g]);
      if (A('.w18-stecker.fest').length != d.geraete.length) throw new Error('Nicht alle Stecker sitzen');
    },
    async pcbau() {
      const R = [['cpu', 'sockel'], ['kuehler', 'sockel'], ['ram', 'speicher'], ['mainboard', 'gehaeuse'], ['netzteil', 'unten'], ['ssd', 'schacht'], ['grafikkarte', 'steckplatz'], ['kabel', 'unten'], ['seitenwand', 'schacht']];
      const setz = (t, z) => { klick(q(`.teil[data-t=${t}]`)); klick(q(`.zone[data-z=${z}]`)); satz(); };
      klick(q('.zone')); satz(); setz('ssd', 'schacht'); klick(q('.teil[data-t=ssd]')); setz('cpu', 'speicher'); klick(q('.teil[data-t=cpu]'));
      for (const [t, z] of R) setz(t, z);
    },
    async gedaechtnis() {
      const b = s => { klick(q(s)); satz(); }, schreib = t => { const f = q('textarea'); tipp(f, f.value + t); satz(); };
      b('.oeffnen'); schreib(' Manche finden sie nie wieder.'); b('.speichern'); // zu früh, fängt von vorne an
      b('.oeffnen'); schreib(' Manche finden sie nie wieder.'); b('.strom'); b('.strom'); b('.oeffnen'); schreib(' Daraus wachsen dann Bäume.'); b('.speichern'); b('.strom'); b('.strom'); b('.oeffnen');
      if (!q('.ram textarea').value.includes('Bäume')) throw new Error('Satz ist weg');
    },
    async wunschpc(d) {
      const nimm = (i, j) => klick(q(`[data-i="${i}"][data-j="${j}"]`));
      for (const k of d.kunden) {
        k.mind.forEach((m, i) => m && (klick(q('.fertig')), satz(), nimm(i, m)));
        klick(q('.fertig')); satz();
        for (const n of [0, 1, 2]) { nimm(4, n); if (!q('.watt.zuviel')) break; }
        if (q('.preis.zuviel')) throw new Error(k.name + ': zu teuer ' + q('.preis').textContent);
        if (!q('.fertig').hidden && q('.fertig').textContent == 'Vorschlag zeigen') klick(q('.fertig'));
        satz(); if (!q('.fertig').hidden) klick(q('.fertig'));
      }
    },
    async stationen(d) {
      const geh = i => { klick(q(`.w18-schichten [data-id=${i}]`)); satz(); };
      for (const W of d.wege) {
        geh(W.weg[0][0] == 'maus' ? 'ssd' : 'maus');
        W.weg.forEach(([i], n) => { if (n == 1) geh('browser'); geh(i); });
        if (q('.weiter')) klick(q('.weiter'));
      }
    },
    async zentrale(d) {
      let falsch = 0;
      while (q('.w18-ze').dataset.jetzt !== '') {
        const r = d.anfragen[q('.w18-ze').dataset.jetzt][2];
        if (!falsch++) { klick(q(`[data-a="${(r + 1) % 5}"]`)); satz(); continue; }
        klick(q(`[data-a="${r}"]`)); satz();
      }
    },
    async ramplatz(d) {
      const N = d.bloecke || 16;
      for (const r of d.runden) {
        klick(q('.w18-offen .neu')); satz();
        const fest = r.da.findIndex(p => p[3]); klick(q(`.w18-offen [data-i="${fest}"]`)); satz();
        let frei = N - r.da.reduce((s, p) => s + p[1], 0);
        for (const p of r.da) if (!p[3] && frei < r.wunsch[1]) { klick(A('.w18-offen button').find(b => b.querySelector('b').textContent == p[0])); satz(); frei += p[1]; }
        klick(q('.w18-offen .neu')); satz();
      }
    },
    async jongleur(d) {
      klick(q('.los')); satz();
      const B = A('.w18-prozesse button');
      const tu = b => b.dispatchEvent(new PointerEvent('pointerdown', {bubbles: true}));
      // Mit der Uhr der Seite spielen: immer der kürzeste Balken
      await (async () => { while (q('.los').hidden) { const L = B.map(b => parseFloat(b.querySelector('i').style.width)); tu(B[L.indexOf(Math.min(...L))]); await w(60); } })();
      satz(); if (!/Geschafft/.test(q('.satz').textContent)) throw new Error('Jongleur: ' + q('.satz').textContent);
      klick(q('.auto')); satz();
    },
    async taskmanager(d) {
      const nimm = n => klick(A('[data-p]').find(z => z.dataset.p == n));
      for (const f of d.faelle) {
        nimm(f.prozesse.find(p => p[4])[0]); klick(q('.ende')); satz(); nimm(f.prozesse.find(p => !p[4] && p[0] != f.ziel)[0]); klick(q('.ende')); satz();
        klick(q('[data-n="2"]')); klick(q('[data-n="3"]')); klick(q('[data-n="1"]')); nimm(f.ziel); klick(q('.ende')); satz();
      }
    },
    async wettrechnen(d) {
      for (let r = 0; r < (d.runden || 6); r++) {
        klick(q('.los')); const [a, b] = q('.aufgabe').textContent.match(/\d+/g).map(Number);
        if (r == 1) { await wann(() => !q('.los').hidden); satz(); continue; }
        tipp(q('form input'), a * b + 1); q('form').requestSubmit(); satz(); tipp(q('form input'), a * b); q('form').requestSubmit(); satz();
      }
    },
    async schaetzen(d) {
      d.fragen.forEach((f, i) => { tipp(q('input[type=range]'), i ? f.wert : f.von); klick(q('.ok')); satz(); if (!q('.ok').hidden) klick(q('.ok')); });
    },
    async stromrechner(d) {
      const gib = z => { tipp(q('.w18-eingabe input'), z); q('.w18-eingabe').requestSubmit(); satz(); };
      gib('viel'); d.auftraege.forEach((a, i) => { gib(String(a.wert * 3 + 7)); gib(String(a.wert).replace('.', ',')); });
      klick(q('[data-g="4"]')); tipp(q('input[type=range]'), 5);
    },
    async datenbloecke() {
      const b = n => klick(q(`[data-b="${n}"]`)); b(1); satz(); b(4); satz(); [3, 9, 10, 18].forEach(b); satz(); b(1); satz(); [4, 11, 12, 16].forEach(b); satz(); klick(q('.weiter')); satz(); klick(q('.weiter')); satz();
    },
    async postfach(d) {
      d.mails.forEach((m, i) => {
        klick(q(`[data-j="${i}"]`)); klick(q(`[data-u="${m.falle ? 0 : 1}"]`)); satz(); klick(q(`[data-u="${m.falle ? 1 : 0}"]`)); satz();
        if (m.falle) { klick(q('.w18-text')); satz(); for (const s in m.stellen) { const e = q(`.w18-mail mark[data-s="${s}"]`); if (!e) throw new Error(`${m.betreff}: Stelle ${s} fehlt im Text`); klick(e); satz(); } }
      });
    },
    async wurm(d) {
      d.karten.forEach((k, i) => {
        if (!i) { for (let n = 0; n < 40 && q('.pc.frei'); n++) klick(A('.pc.frei').at(-1)); satz(); klick(q('.neu')); }
        k.loesung.forEach(n => klick(q(`.pc[data-i="${n}"]`))); satz();
        if (!/Gestoppt/.test(q('.satz').textContent)) throw new Error(`Wurm Karte ${i + 1}: ${q('.satz').textContent}`);
        if (q('.weiter')) klick(q('.weiter'));
      });
    },
    async backup(d) {
      const ort = i => { klick(q(`[data-o="${i}"]`)); satz(); };
      ort(0); ort(1); ort(2); klick(q('.los')); await wann(() => /Tausche/.test(q('.satz').textContent)); satz();
      ort(0); ort(1); ort(2); ort(4); klick(q('.los')); await wann(() => !/passieren\?/.test(q('.satz').textContent)); satz();
    },
    async knacker(d) {
      const P = {ziffern: '4711', klein: 'mops'};
      for (const v of d.versuche) {
        tipp(q('form input'), 'x'); q('form').requestSubmit(); satz(); tipp(q('form input'), (P[v.art] + P[v.art]).slice(0, v.n)); q('form').requestSubmit(); await wann(() => q('.weiter'), 20000); satz(); klick(q('.weiter'));
      }
      satz(); const l = n => tipp(q('input[type=range]'), n), t = i => klick(q(`[data-t="${i}"]`)); t(1); t(2); t(3); l(12); satz(); t(0); t(2); t(3); l(20); satz();
    },
    async merksatz(d) {
      const gib = p => { tipp(q('input'), p); q('form').requestSubmit(); satz(); };
      d.beispiele.forEach(([, p]) => { gib('falsch'); gib(p.toLowerCase() == p ? p.toUpperCase() : p.toLowerCase()); gib(p); });
      tipp(q('input'), 'zu kurz'); satz(); tipp(q('input'), 'Mein Dackel frisst jeden Tag 14 Socken und rülpst dann laut!'); satz();
    },
    async passwortspiel() {
      tipp(q('textarea'), 'abc'); satz(); tipp(q('textarea'), 'Maus-EVA-Z3-Heinz.png-3-2-1-6'); satz(); if (!/Unfassbar/.test(q('.satz').textContent)) throw new Error('Passwortspiel: ' + q('.w18-regeln').textContent);
    },
    async einschalten() { klick(q('.wz .knopf')); await wann(() => /Er läuft/.test(q('.satz').textContent), 15000); },
    async steuerwerk(d) {
      let falsch = 0;
      for (let i = 0; i < 80 && q('.mr').dataset.soll; i++) {
        const s = q('.mr').dataset.soll, e = q(`[data-z="${s}"],[data-w="${s}"]`), m = q('.satz').textContent;
        if (!falsch++) { klick(q('[data-z="16"]')); satz(); }
        klick(e); await wann(() => q('.satz').textContent != m || q('.mr').dataset.soll != s); satz();
      }
    },
    async modell(d) {
      const start = async () => { klick(q('.start')); await wann(() => q('.start').textContent == 'Anhalten' || q('.nein,.satz.ja'), 1000).catch(() => {}); await wann(() => q('.start').textContent == 'Start', 60000); satz(); };
      klick(q('.mr-tempo input')); 
      if (d.frage) { klick(q('.start')); satz(); tipp(q('.w18-eingabe input'), d.frage.loesung); q('.w18-eingabe').requestSubmit(); satz(); }
      if (d.loesung) {
        await start(); if (!q('.satz.nein')) throw new Error('Modell: läuft schon ohne Lösung');
        d.loesung.forEach(([b, n], i) => { const s = t => q(`select[data-i="${i}"][data-t=${t}]`); if (!s('b')) return; const setz = (e, v) => { e.value = v; e.dispatchEvent(new Event('change', {bubbles: true})); }; setz(s('b'), b); if (n) setz(s('n'), String(n)); });
        for (let i = d.loesung.length; q(`select[data-i="${i}"][data-t=b]`); i++) { const e = q(`select[data-i="${i}"][data-t=b]`); if (e.value) { e.value = ''; e.dispatchEvent(new Event('change', {bubbles: true})); } }
      }
      await start();
    },
  };
  if (LOESER[name]) await LOESER[name](daten);
  else if (window.LOESE_DATEIEN?.[name]) await LOESE_DATEIEN[name](daten, {q, A, w, klick, tipp, satz});
  else return null;
  satz();
  return M;
}
