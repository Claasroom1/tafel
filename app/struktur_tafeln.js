// Tafel-App 2 – 🧠 Struktur-Vorlagen: Ursachen-Diagramm (Fischgräte), Begriffsnetz, Entscheidungstabelle, Rangfolge (Diamant), Meinungslinie, leerer Kreislauf, leere Pyramide.
// Vorn die gemeinsame Grundlage für diese und die Fachvorlagen (fach_neu1.js, fach_neu2.js): T.vb.neu(kennung, { … }) legt einen Baustein an.
// Bedienung überall gleich: Textfeld antippen = tippen (Fenster), mit dem Stift hineinschreiben geht immer; Knöpfe reagieren auf Finger und Stift; Karten mit Griffpunkten lassen sich ziehen.
'use strict';
(function () {
const B = T.BAUSTEINE, h = T.h, { f, tx, ka, li, pfeil, bleistift, passe, breite, FARBEN } = T.bau, W = 1240, KV = T.KACHEL_VARIANTEN = T.KACHEL_VARIANTEN || {}, KG = T.KACHEL_GRUPPE = T.KACHEL_GRUPPE || {};
const kopie = d => JSON.parse(JSON.stringify(d));
const jetzt = o => T.page().items.find(i => i.id === o.id) || o;
/* Fenster mit einer Zeile Text; weitere Knöpfe: [Beschriftung, dd → neues d] */
function schreibe(o, titel, wert, fn, mehr = []) {
  const inp = h('input', { type: 'text', value: wert || '', style: { width: '100%', fontSize: '26px', padding: '10px 14px' } }), setze = g => { T.closeDlg(); const c = jetzt(o); T.bausteinAendern(c, { f: dd => ({ d: g(dd) }) }); };
  const ok = () => setze(dd => fn(dd, inp.value.trim())); inp.addEventListener('keydown', e => { e.stopPropagation(); if (e.key === 'Enter') ok(); });
  T.openDlg([h('h2', {}, titel), inp, h('div', { class: 'acts' }, ...mehr.map(([l, g]) => h('button', { class: 'big', onclick: () => setze(g) }, l)), h('button', { class: 'big', onclick: () => T.closeDlg() }, 'Abbrechen'), h('button', { class: 'big prim', onclick: ok }, 'Übernehmen'))]); setTimeout(() => { inp.focus(); inp.select(); }, 40);
}
/* Zeichenfläche wie T.feldbau, dazu Textfelder: b.txt(id, x, y, w, h, { g Schrift, m mittig, b fett, c Füllung, tc Textfarbe, linie nur Grundlinie, hinweis }) */
function flaeche(d, P, farbe) {
  const b = T.feldbau(d, P, W, farbe), t = d.t || {}; b.feldF = b.hell ? '#ffffff' : 'rgba(255,255,255,.06)'; b.ton = c => b.hell ? c + '1c' : c + '55';
  b.txt = (id, x, y, w, hh, o = {}) => { const v = t[id], g = o.g || 24;
    if (o.linie) b.roh(li(x, y + hh, x + w, y + hh, b.rand, 2)); else b.roh(ka(x, y, w, hh, o.c || b.feldF, o.rc || b.rand, o.rb || 2, o.r == null ? 8 : o.r, v || o.c ? '' : 'stroke-dasharray="8 6"'));
    if (v) { const [l, gg] = passe(v, w - 18, hh - 6, g); l.forEach((z, i) => b.t(o.m ? x + w / 2 : x + 10, y + hh / 2 + (i - (l.length - 1) / 2) * gg * 1.2 + 1, z, gg, { m: o.m, b: o.b, c: o.tc })); }
    else if (!d.vorschau) { b.roh(bleistift(x + 8, y + Math.min(24, hh / 2 + 7), o.tc || b.matt)); if (o.hinweis) { const [l, gg] = passe(o.hinweis, w - 50, hh - 6, 19); l.forEach((z, i) => b.t(x + 34, y + (hh > 70 ? 18 : hh / 2) + i * gg * 1.2, z, gg, { c: o.tc || b.matt })); } }
    b.teile.push({ id: 'x_' + id, x, y, w, h: hh }); };
  b.titel = (std, kn = []) => { const k0 = b.teile.length; b.kopf(t.titel || std, kn); const x1 = Math.min(W - 24, ...b.teile.slice(k0).map(q => q.x)) - 14; b.teile.push({ id: 'x_titel', x: 20, y: 14, w: Math.max(60, x1 - 20), h: 60 }); };
  b.griff = (x, y, hh, c) => { for (const dy of [-8, 0, 8]) b.roh(`<circle cx="${f(x + 10)}" cy="${f(y + hh / 2 + dy)}" r="2.3" fill="${c}"/>`); };
  return b;
}
const klemme = (v, a, z) => Math.max(a, Math.min(z, v));
/* s: name, kat (Einfügen-Kategorie), gruppe (Überschrift), def, gen(b, d) → Höhe, tip(d, id, o) → neues d oder nichts, bsp (Texte t und Weiteres), menue(d), ziehen, var: [[Kennung, Name, d]], ohneKachel */
function neu(k, s) {
  const gen = (d, P) => { const b = flaeche(d, P, s.farbe), H = s.gen(b, d, P); return b.fertig(H); };
  const hatText = d => Object.values(d.t || {}).some(Boolean);
  B[k] = { name: s.name, gruppe: s.kat, def: { t: {}, ...s.def }, felder: s.felder || [], gen, eigenText: true, stiftKnopf: { test: id => !/^x_/.test(id) },
    tippen: (o, id) => { const c = jetzt(o), dd = kopie({ ...B[k].def, ...c.d });
      if (id.startsWith('x_')) { const q = id.slice(2); return schreibe(c, s.frage && s.frage(q) || (q === 'titel' ? 'Überschrift' : 'Text schreiben'), (dd.t || {})[q] || (q === 'titel' ? s.titel && s.titel(dd) || '' : ''), (e, v) => ({ ...e, t: { ...e.t, [q]: v } })); }
      const r = id === 'bsp' ? { ...dd, ...kopie(s.bsp(dd)) } : s.tip && s.tip(dd, id, c); if (r) T.bausteinAendern(c, { f: () => ({ d: r }) }); },
    schnell: d => [...(s.menue ? s.menue(d) : []), ...(s.bsp ? [{ l: '💡 Beispiel einsetzen', f: dd => ({ d: { ...dd, ...kopie(s.bsp(dd)) } }) }] : []), ...(s.ohneLeer ? [] : [{ l: '🧽 Texte leeren', f: dd => ({ d: { ...dd, t: {}, ...(s.leeren ? s.leeren(dd) : {}) } }) }])] };
  if (s.ziehen) { B[k].ziehen = s.ziehen; B[k].ziehAuswahl = true; B[k].griffTipp = true; }
  const l = T.int.EINF_TEILE[s.kat] = T.int.EINF_TEILE[s.kat] || []; if (!s.ohneKachel) { l.push(k); KG[k] = s.gruppe; }
  for (const [v, name, d, vorschau, gr] of s.var || []) { KV[k + ':' + v] = { name, d, vorschau }; l.push(k + ':' + v); KG[k + ':' + v] = gr || s.gruppe; }
  B[k].leerText = d => !hatText(d); return B[k];
}
const bspKnopf = d => Object.values(d.t || {}).some(Boolean) ? [] : [['bsp', 'Beispiel']];
const zaehler = (n, von, bis) => [...(n > von ? [['minus', '−']] : []), ...(n < bis ? [['plus', '+']] : [])];
T.vb = { neu, schreibe, flaeche, klemme, kopie, jetzt, bspKnopf, zaehler, W };

/* ---------- 1 Ursachen-Diagramm (Fischgräte) ---------- */
const G1 = 'Zusammenhänge zeigen', G2 = 'Bewerten und entscheiden';
neu('st_fisch', { name: 'Ursachen-Diagramm (Fischgräte)', kat: 'Struktur', gruppe: G1, def: { n: 6 }, titel: () => 'Ursachen-Diagramm',
  frage: q => q === 'kopf' ? 'Problem oder Ereignis' : /^k/.test(q) ? 'Bereich' : /^u/.test(q) ? 'Ursache' : '',
  gen: (b, d) => { const m = d.n / 2, sw = 920 / m, y0 = 92, S = 376, kopfX = 972; b.titel('Ursachen-Diagramm', [['n', d.n === 6 ? '4 Bereiche' : '6 Bereiche'], ...bspKnopf(d)]);
    b.roh(li(34, S, kopfX - 24, S, b.tinte, 7) + `<path d="M${kopfX - 2} ${S}l-30 -17v34z" fill="${b.tinte}"/>`); b.txt('kopf', kopfX, S - 100, W - 24 - kopfX, 200, { g: 28, b: 1, m: 1, c: b.ton('#c62828'), rc: '#c62828', rb: 4, r: 16, hinweis: 'Problem' });
    for (let i = 0; i < d.n; i++) { const oben = i < m, x0 = 28 + (i % m) * sw, c = FARBEN[i], xa = x0 + sw - 96, xe = x0 + sw - 22, ya = oben ? y0 + 52 : 2 * S - y0 - 52, vz = oben ? 1 : -1; b.roh(li(xa, ya, xe, S, c, 5));
      b.txt('k' + i, x0, oben ? y0 : 2 * S - y0 - 52, sw - 34, 52, { b: 1, m: 1, c: b.ton(c), rc: c, rb: 3, hinweis: 'Bereich' });
      for (let j = 0; j < 3; j++) { const y = oben ? y0 + 62 + j * 52 : 2 * S - y0 - 62 - 46 - j * 52, yl = y + 46, xk = xa + (xe - xa) * Math.abs(yl - ya) / Math.abs(S - ya); b.txt(`u${i}_${j}`, x0, y, xk - x0, 46, { linie: 1, g: 22 }); } }
    return 2 * S - y0 + 24; },
  tip: (d, id) => id === 'n' && { ...d, n: d.n === 6 ? 4 : 6 },
  bsp: () => ({ n: 6, t: { titel: 'Woher kommt der Müll auf dem Schulhof?', kopf: 'Viel Müll auf dem Schulhof', k0: 'Menschen', u0_0: 'werfen Müll weg', u0_1: 'schauen nicht hin', k1: 'Mülleimer', u1_0: 'zu wenige', u1_1: 'oft voll', k2: 'Verpackung', u2_0: 'viel Plastik', u2_1: 'Einwegbecher', k3: 'Regeln', u3_0: 'kaum bekannt', u3_1: 'niemand prüft', k4: 'Zeit', u4_0: 'kurze Pausen', k5: 'Wetter', u5_0: 'Wind verteilt Müll' } }) });

/* ---------- 2 Begriffsnetz ---------- */
const NH = 640, NY = 96, knGr = k => { const [l, g] = passe(k.t || '', 236, 70, 25), w = Math.max(150, Math.min(290, Math.max(0, ...l.map(z => breite(z, g, 1))) + 52)); return { l, g, w, h: Math.max(62, l.length * g * 1.25 + 26) }; };
const rand = (k, q, zx, zy, plus = 0) => { const dx = zx - k.x, dy = zy - k.y, s = Math.min((q.w / 2 + plus) / Math.max(1e-6, Math.abs(dx)), (q.h / 2 + plus) / Math.max(1e-6, Math.abs(dy))); return [k.x + dx * s, k.y + dy * s]; };
neu('st_netz', { name: 'Begriffsnetz', kat: 'Struktur', gruppe: G1, titel: () => 'Begriffsnetz', def: { kn: [{ i: 1, x: 620, y: 180, t: '' }, { i: 2, x: 280, y: 380, t: '' }, { i: 3, x: 960, y: 380, t: '' }, { i: 4, x: 620, y: 600, t: '' }], pf: [], modus: '' },
  gen: (b, d) => { const an = d.modus === 'pfeil'; b.titel('Begriffsnetz', [['mehr', '+ Begriff'], ['pfeil', an ? 'Fertig' : 'Pfeil ziehen', an], ...(d.kn.some(k => k.t) ? [] : [['bsp', 'Beispiel']])]);
    b.roh(ka(24, NY - 10, W - 48, NH + 10, 'none', b.rand, 1.5, 12)); const m = Object.fromEntries(d.kn.map(k => [k.i, [k, knGr(k)]])), schild = [];
    d.pf.forEach((p, i) => { const A = m[p.a], Z = m[p.b]; if (!A || !Z) return; const gegen = d.pf.some(q => q.a === p.b && q.b === p.a), dx = Z[0].x - A[0].x, dy = Z[0].y - A[0].y, L = Math.hypot(dx, dy) || 1, v = gegen ? 17 : 0, ox = -dy / L * v, oy = dx / L * v, [x1, y1] = rand(A[0], A[1], Z[0].x, Z[0].y), [x2, y2] = rand(Z[0], Z[1], A[0].x, A[0].y, 5);
      b.roh(pfeil(x1 + ox, y1 + oy, x2 + ox, y2 + oy, b.AK, 4)); const q = gegen ? 0.36 : 0.5, mx = x1 + (x2 - x1) * q + ox, my = y1 + (y2 - y1) * q + oy, w = p.t ? breite(p.t, 21) + 22 : 40; schild.push([i, mx, my, w, p.t]); });
    for (const [i, x, y, w, t] of schild) { b.roh(ka(x - w / 2, y - 18, w, 36, b.hell ? '#ffffff' : '#1d2632', b.AK, 1.5, 18)); if (t) b.t(x, y + 1, t, 21, { m: 1 }); else b.roh(bleistift(x - 8, y + 9, b.AK)); b.teile.push({ id: 'p_' + i, x: x - w / 2, y: y - 22, w, h: 44 }); }
    for (const k of d.kn) { const [, q] = m[k.i], x = k.x - q.w / 2, y = k.y - q.h / 2, von = d.von === k.i; b.roh(ka(x, y, q.w, q.h, b.hell ? '#e8f1fc' : '#22344a', von ? '#c2570c' : b.AK, von ? 6 : 3, 14)); b.griff(x, y, q.h, b.AK); if (k.t) q.l.forEach((z, i) => b.t(k.x + 8, k.y + (i - (q.l.length - 1) / 2) * q.g * 1.2 + 1, z, q.g, { m: 1, b: 1 })); else b.roh(bleistift(k.x - 4, k.y + 8, b.matt)); b.teile.push({ id: 'k_' + k.i, x, y, w: q.w, h: q.h, zieh: !an }); }
    if (an) b.t(W / 2, NY + NH + 26, d.von ? 'Jetzt den zweiten Begriff antippen.' : 'Den ersten Begriff antippen.', 22, { m: 1, b: 1, c: b.AK }); return NY + NH + (an ? 52 : 24); },
  tip: (d, id, o) => { if (id === 'mehr') { const i = Math.max(0, ...d.kn.map(k => k.i)) + 1, n = d.kn.length; return { ...d, kn: [...d.kn, { i, x: 200 + (n * 230) % 860, y: 170 + (n * 130) % 480, t: '' }] }; } if (id === 'pfeil') return { ...d, modus: d.modus ? '' : 'pfeil', von: null };
    if (id.startsWith('p_')) { const i = +id.slice(2); schreibe(o, 'Text am Pfeil', d.pf[i].t, (e, v) => ({ ...e, pf: e.pf.map((p, j) => j === i ? { ...p, t: v } : p) }), [['Umdrehen', e => ({ ...e, pf: e.pf.map((p, j) => j === i ? { ...p, a: p.b, b: p.a } : p) })], ['Pfeil löschen', e => ({ ...e, pf: e.pf.filter((_, j) => j !== i) })]]); return; }
    const i = +id.slice(2); if (d.modus !== 'pfeil') { schreibe(o, 'Begriff', d.kn.find(k => k.i === i).t, (e, v) => ({ ...e, kn: e.kn.map(k => k.i === i ? { ...k, t: v } : k) }), [['Begriff löschen', e => ({ ...e, kn: e.kn.filter(k => k.i !== i), pf: e.pf.filter(p => p.a !== i && p.b !== i) })]]); return; }
    if (!d.von) return { ...d, von: i }; if (d.von === i) return { ...d, von: null }; if (d.pf.some(p => p.a === d.von && p.b === i)) return { ...d, von: null };
    const nr = d.pf.length; setTimeout(() => B.st_netz.tippen(jetzt(o), 'p_' + nr), 80); return { ...d, pf: [...d.pf, { a: d.von, b: i, t: '' }], von: null }; },
  ziehen: (d, id, x, y) => { const i = +id.slice(2); return { ...d, kn: d.kn.map(k => { if (k.i !== i) return k; const q = knGr(k); return { ...k, x: Math.round(klemme(x, 30 + q.w / 2, W - 30 - q.w / 2)), y: Math.round(klemme(y, NY + q.h / 2, NY + NH - 10 - q.h / 2)) }; }) }; },
  leeren: () => ({ kn: kopie(B.st_netz.def.kn), pf: [], modus: '', von: null }),
  bsp: () => ({ t: { titel: 'Biene und Blüte' }, modus: '', von: null, kn: [{ i: 1, x: 230, y: 230, t: 'Biene' }, { i: 2, x: 980, y: 230, t: 'Blüte' }, { i: 3, x: 600, y: 430, t: 'Nektar' }, { i: 4, x: 980, y: 620, t: 'Frucht' }, { i: 5, x: 440, y: 640, t: 'Samen' }, { i: 6, x: 190, y: 500, t: 'Honig' }], pf: [{ a: 1, b: 2, t: 'bestäubt' }, { a: 2, b: 3, t: 'bildet' }, { a: 1, b: 3, t: 'sammelt' }, { a: 2, b: 4, t: 'wird zu' }, { a: 4, b: 5, t: 'enthält' }, { a: 3, b: 6, t: 'wird zu' }] }) });

/* ---------- 3 Entscheidungstabelle ---------- */
neu('st_entscheid', { name: 'Entscheidungstabelle', kat: 'Struktur', gruppe: G2, titel: () => 'Entscheidungstabelle', def: { m: 3, n: 4, g: {}, p: {} }, frage: q => /^m/.test(q) ? 'Möglichkeit' : /^k/.test(q) ? 'Kriterium' : '',
  gen: (b, d) => { const { m, n } = d, x1 = 24, wK = 330, wG = 130, x2 = x1 + wK + wG, sw = (W - 24 - x2) / m, zh = 78, y0 = 96; b.titel('Entscheidungstabelle', [['m', m + ' Möglichkeiten'], ['n', n + ' Kriterien'], ...bspKnopf(d)]);
    b.t(x1 + 6, y0 + 40, 'Kriterium', 21, { b: 1, c: b.matt }); b.t(x1 + wK + wG / 2, y0 + 40, 'Wie wichtig?', 19, { m: 1, b: 1, c: b.matt }); for (let j = 0; j < m; j++) b.txt('m' + j, x2 + j * sw + 6, y0, sw - 12, 76, { b: 1, m: 1, g: 25, c: b.ton(FARBEN[j]), rc: FARBEN[j], rb: 3, hinweis: 'Möglichkeit' });
    let y = y0 + 88; const summe = Array(m).fill(0); let da = false, voll = true;
    for (let i = 0; i < n; i++, y += zh) { b.txt('k' + i, x1, y, wK - 12, zh - 10, { b: 1, hinweis: 'Kriterium' }); const g = d.g[i] || 1; b.roh(ka(x1 + wK, y, wG - 12, zh - 10, b.feldF, b.rand, 2, 8)); b.t(x1 + wK + (wG - 12) / 2, y + (zh - 10) / 2 + 1, '×' + '\u00a0' + g, 27, { m: 1, b: 1 }); b.teile.push({ id: 'g_' + i, x: x1 + wK, y, w: wG - 12, h: zh - 10 });
      for (let j = 0; j < m; j++) { const x = x2 + j * sw + 6, w = sw - 12, p = d.p[i + '_' + j], mx = x + w / 2; b.roh(ka(x, y, w, zh - 10, b.feldF, b.rand, 2, 8, p == null ? 'stroke-dasharray="8 6"' : '')); if (p == null) voll = false; else { da = true; summe[j] += p * g; b.t(mx - 46, y + 35, p, 32, { m: 1, b: 1 }); }
        for (let q = 0; q < 3; q++) b.roh(`<circle cx="${f(mx + 4 + q * 27)}" cy="${f(y + 34)}" r="9.5" fill="${p > q ? b.AK : 'none'}" stroke="${p == null ? b.rand : b.AK}" stroke-width="2.5"/>`); b.teile.push({ id: `q_${i}_${j}`, x, y, w, h: zh - 10 }); } }
    b.roh(li(x1, y + 2, W - 24, y + 2, b.tinte, 3)); b.t(x1 + 6, y + 44, 'Punkte zusammen', 25, { b: 1 }); const max = Math.max(...summe), sieger = voll && summe.filter(q => q === max).length === 1; for (let j = 0; j < m; j++) { const x = x2 + j * sw + 6, w = sw - 12, s = sieger && summe[j] === max; b.roh(ka(x, y + 14, w, 62, s ? b.ton('#2e7d32') : b.feldF, s ? '#2e7d32' : b.rand, s ? 5 : 2, 10)); if (da) b.t(x + w / 2, y + 46, summe[j], 34, { m: 1, b: 1 }); if (s) b.t(x + w / 2, y + 94, 'die meisten Punkte', 19, { m: 1, b: 1 }); }
    b.t(x1 + 6, y + 96, 'Feld antippen: 1 = passt wenig, 3 = passt gut', 19, { c: b.matt }); return y + 122; },
  tip: (d, id) => { if (id === 'm') return { ...d, m: d.m >= 4 ? 2 : d.m + 1 }; if (id === 'n') return { ...d, n: d.n >= 6 ? 3 : d.n + 1 }; if (id.startsWith('g_')) { const i = id.slice(2); return { ...d, g: { ...d.g, [i]: (d.g[i] || 1) % 3 + 1 } }; } if (id.startsWith('q_')) { const k = id.slice(2), p = d.p[k]; return { ...d, p: { ...d.p, [k]: p == null ? 1 : (p + 1) % 4 } }; } },
  menue: () => [{ l: '↺ Punkte löschen', f: dd => ({ d: { ...dd, p: {}, g: {} } }) }], leeren: () => ({ p: {}, g: {} }),
  bsp: () => ({ m: 3, n: 4, p: {}, g: {}, t: { titel: 'Wohin geht die Klassenfahrt?', m0: 'Nordsee', m1: 'Harz', m2: 'Berlin', k0: 'Kosten', k1: 'Fahrzeit', k2: 'Programm', k3: 'Unterkunft' } }) });

/* ---------- Karten in Plätze ziehen (Rangfolge) ---------- */
const DP = (() => { const r = []; [1, 2, 3, 2, 1].forEach((n, z) => { for (let i = 0; i < n; i++) r.push([376 + (i - (n - 1) / 2) * 238 - 114, 124 + z * 96, 228, 84]); }); return r; })();
const DV = i => [772 + (i % 2) * 226, 124 + Math.floor(i / 2) * 96, 218, 84];
neu('st_diamant', { name: 'Rangfolge (Diamant)', kat: 'Struktur', gruppe: G2, titel: () => 'Rangfolge: Was ist am wichtigsten?', def: { lage: {}, zug: null },
  gen: (b, d) => { b.titel('Rangfolge: Was ist am wichtigsten?', [...(Object.keys(d.lage).length ? [['zurueck', 'Karten zurück']] : []), ...bspKnopf(d)]); b.t(376, 104, 'am wichtigsten', 21, { m: 1, b: 1, c: b.AK }); b.t(376, 618, 'am wenigsten wichtig', 21, { m: 1, b: 1, c: b.AK }); b.roh(li(746, 100, 746, 620, b.rand, 1.5)); b.t(772, 104, 'Karten', 21, { b: 1, c: b.matt });
    DP.forEach(([x, y, w, hh]) => b.roh(ka(x, y, w, hh, b.feldF, b.rand, 2, 12, 'stroke-dasharray="8 6"'))); const wo = {}; for (const [p, c] of Object.entries(d.lage)) wo[c] = +p; let zugK = '';
    for (let i = 0; i < 9; i++) { let [x, y, w, hh] = wo[i] != null ? DP[wo[i]] : DV(i); const zg = d.zug && d.zug.c === i; if (wo[i] != null || zg) { const q = DV(i); b.roh(ka(q[0], q[1], q[2], q[3], 'none', b.rand, 1, 12, 'stroke-dasharray="3 6" opacity=".5"')); } if (zg) { x = d.zug.x - w / 2; y = d.zug.y - hh / 2; }
      const vor = b.s; b.s = ''; b.roh(ka(x, y, w, hh, b.hell ? '#fff6dc' : '#4a3d1c', zg ? '#c2570c' : b.hell ? '#a87400' : '#e8bd5a', zg ? 5 : 3, 12)); b.griff(x, y, hh, b.hell ? '#a87400' : '#e8bd5a'); const t = d.t['c' + i]; if (t) { const [l, g] = passe(t, w - 36, hh - 10, 24); l.forEach((z, j) => b.t(x + w / 2 + 7, y + hh / 2 + (j - (l.length - 1) / 2) * g * 1.2 + 1, z, g, { m: 1, b: 1 })); } else b.roh(bleistift(x + w / 2, y + hh / 2 + 8, b.matt)); const s = b.s; b.s = vor; if (zg) zugK = s; else b.roh(s); b.teile.push({ id: 'c_' + i, x, y, w, h: hh, zieh: true }); } b.roh(zugK); return 644; },
  tip: (d, id, o) => { if (id === 'zurueck') return { ...d, lage: {} }; const c = id.replace('c_', 'c'); schreibe(o, 'Text der Karte', d.t[c], (e, v) => ({ ...e, t: { ...e.t, [c]: v } })); },
  ziehen: (d, id, x, y, ende) => { const c = +id.slice(2), lage = { ...d.lage }, von = Object.keys(lage).find(p => lage[p] === c); if (!ende) return { ...d, zug: { c, x: Math.round(x), y: Math.round(y) } }; const z = DP.findIndex(([a, e, w, hh]) => x >= a && x <= a + w && y >= e - 6 && y <= e + hh + 6); if (von != null) delete lage[von]; if (z >= 0) { const alt = lage[z]; lage[z] = c; if (alt != null && von != null) lage[von] = alt; } return { ...d, lage, zug: null }; },
  leeren: () => ({ lage: {} }), bsp: () => ({ lage: {}, t: Object.fromEntries([['titel', 'Was macht eine gute Freundschaft aus?'], ...['Ehrlichkeit', 'Vertrauen', 'Humor', 'Zuverlässigkeit', 'gemeinsame Hobbys', 'Zuhören', 'Hilfsbereitschaft', 'gleiche Meinung', 'viel Zeit zusammen'].map((t, i) => ['c' + i, t])]) }) });

/* ---------- 5 Meinungslinie ---------- */
const MX = [90, 1150], MY = 540, markeGr = m => m.t ? Math.min(230, breite(m.t, 22, 1) + 46) : 46;
const klasse = () => { const kl = T.S && T.S.board && T.S.board.klasse; try { const a = JSON.parse(localStorage.getItem('tafelapp.klassen') || '{}')[kl]; return Array.isArray(a) ? a.map(x => String(x || '').trim()).filter(Boolean) : []; } catch (e) { return []; } };
const reihe = l => l.map((t, i) => ({ t, x: 170 + (i % 6) * 180, y: 224 + Math.floor(i / 6) * 50 }));
neu('st_linie', { name: 'Meinungslinie', kat: 'Struktur', gruppe: G2, titel: () => 'Meinungslinie', def: { m: reihe(['', '', '', '', '', '']), vor: null }, frage: q => q === 'these' ? 'Aussage, über die abgestimmt wird' : q === 'li' ? 'Linkes Ende' : q === 're' ? 'Rechtes Ende' : '',
  gen: (b, d) => { b.titel('Meinungslinie', [['mehr', '+ Marke'], ['merk', d.vor ? 'Vorher löschen' : 'Stand merken'], ...bspKnopf(d)]); b.txt('these', 24, 92, W - 48, 84, { g: 30, b: 1, m: 1, hinweis: 'Aussage' });
    b.roh(`<path d="M${MX[0] - 40} ${MY}H${MX[1] + 40}" stroke="${b.tinte}" stroke-width="7" stroke-linecap="round"/><path d="M${MX[0] - 62} ${MY}l28 -16v32zM${MX[1] + 62} ${MY}l-28 -16v32z" fill="${b.tinte}"/>`); for (let i = 0; i <= 4; i++) { const x = MX[0] + (MX[1] - MX[0]) * i / 4; b.roh(li(x, MY - 14, x, MY + 14, b.tinte, i === 2 ? 5 : 3)); }
    const std = { li: 'stimme gar nicht zu', re: 'stimme voll zu' }; for (const [id, x] of [['li', 24], ['re', W - 304]]) { const t = d.t[id] || std[id]; b.roh(ka(x, MY + 30, 280, 58, b.ton(id === 'li' ? '#c2570c' : '#1565c0'), b.rand, 2, 10)); const [l, g] = passe(t, 262, 50, 24); l.forEach((z, i) => b.t(x + 140, MY + 60 + (i - (l.length - 1) / 2) * g * 1.2, z, g, { m: 1, b: 1 })); b.teile.push({ id: 'x_' + id, x, y: MY + 30, w: 280, h: 58 }); } b.t(W / 2, MY + 60, 'unentschieden', 22, { m: 1, c: b.matt });
    if (d.vor) d.vor.forEach((v, i) => { const m = d.m[i]; if (!m) return; const vx = klemme(v.x, ...MX), mx = klemme(m.x, ...MX); b.roh(`<circle cx="${f(vx)}" cy="${MY}" r="10" fill="${b.hell ? '#fff' : '#1d2632'}" stroke="${b.matt}" stroke-width="3"/>`); if (Math.abs(vx - mx) > 30 && m.y > 210) b.roh(pfeil(vx, MY - 16, mx, MY - 16, b.matt, 2.5)); });
    d.m.forEach((m, i) => { const c = FARBEN[i % 6]; if (m.y > 330) b.roh(li(m.x, m.y + 20, klemme(m.x, ...MX), MY, c, 2.5) + `<circle cx="${f(klemme(m.x, ...MX))}" cy="${MY}" r="8" fill="${c}"/>`); });
    d.m.forEach((m, i) => { const w = markeGr(m), c = FARBEN[i % 6]; b.roh(ka(m.x - w / 2, m.y - 21, w, 42, c, b.hell ? '#fff' : '#cbd5e1', 2, 21)); b.t(m.x, m.y + 1, m.t || i + 1, 22, { m: 1, b: 1, c: '#ffffff' }); b.teile.push({ id: 'm_' + i, x: m.x - w / 2, y: m.y - 21, w, h: 42, zieh: true }); }); return MY + 112; },
  tip: (d, id, o) => { if (id === 'mehr') { const i = d.m.length; return { ...d, m: [...d.m, { t: '', x: 170 + (i % 6) * 180, y: 224 + Math.floor(i / 6) % 2 * 50 }] }; } if (id === 'merk') return { ...d, vor: d.vor ? null : d.m.map(m => ({ x: m.x })) }; const i = +id.slice(2); schreibe(o, 'Name oder Kürzel', d.m[i].t, (e, v) => ({ ...e, m: e.m.map((q, j) => j === i ? { ...q, t: v } : q) }), [['Marke löschen', e => ({ ...e, vor: e.vor && e.vor.filter((_, j) => j !== i), m: e.m.filter((_, j) => j !== i) })]]); },
  ziehen: (d, id, x, y) => { const i = +id.slice(2); return { ...d, m: d.m.map((m, j) => { if (j !== i) return m; const w = markeGr(m) / 2; return { ...m, x: Math.round(klemme(x, 26 + w, W - 26 - w)), y: Math.round(klemme(y, 206, MY - 48)) }; }) }; },
  menue: () => [{ l: '↺ Marken zurück', f: dd => ({ d: { ...dd, vor: null, m: reihe(dd.m.map(m => m.t)) } }) }, ...(klasse().length && !T.SCHUELER ? [{ l: '👥 Namen der Klasse', f: dd => ({ d: { ...dd, vor: null, m: reihe(klasse()).map((m, i) => ({ ...m, x: 130 + (i % 8) * 140, y: 222 + Math.floor(i / 8) * 46 })) } }) }] : [])], leeren: dd => ({ vor: null, m: reihe(dd.m.map(() => '')) }),
  bsp: () => ({ t: { titel: 'Meinungslinie', these: 'Das Handy soll in der Pause erlaubt sein.' } }) });

/* ---------- 6 Leerer Kreislauf, leere Pyramide ---------- */
neu('st_kreis', { name: 'Kreislauf (leer)', kat: 'Struktur', gruppe: G1, titel: () => 'Kreislauf', def: { n: 5 }, frage: q => q === 'mitte' ? 'Mitte' : 'Station',
  gen: (b, d) => { const n = d.n, cx = W / 2, cy = 392, rx = n > 6 ? 484 : 450, ry = 246, w = n > 6 ? 226 : 262, hh = 100, pt = a => [cx + rx * Math.sin(a), cy - ry * Math.cos(a)]; b.titel('Kreislauf', [...zaehler(n, 3, 8), ...bspKnopf(d)]); b.roh(`<ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}" fill="none" stroke="${b.AK}" stroke-width="7"/>`);
    for (let i = 0; i < n; i++) { const a = (i + 0.5) * 2 * Math.PI / n, [x, y] = pt(a), [u, v] = pt(a + 0.02), w2 = Math.atan2(v - y, u - x) * 180 / Math.PI; b.roh(`<path d="M22 0L-14 -20V20Z" transform="translate(${f(x)} ${f(y)}) rotate(${f(w2)})" fill="${b.AK}"/>`); }
    b.txt('mitte', cx - 165, cy - 52, 330, 104, { g: 30, b: 1, m: 1, r: 40, hinweis: 'Thema' }); for (let i = 0; i < n; i++) { const [x, y] = pt(i * 2 * Math.PI / n), c = FARBEN[i % 8]; b.roh(ka(x - w / 2, y - hh / 2, w, hh, b.hell ? '#ffffff' : '#1d2632', 'none', 0, 14)); b.txt('s' + i, x - w / 2, y - hh / 2, w, hh, { g: 25, b: 1, m: 1, c: b.ton(c), rc: c, rb: 4, r: 14 }); b.roh(`<circle cx="${f(x - w / 2 + 4)}" cy="${f(y - hh / 2 + 4)}" r="17" fill="${c}"/>`); b.t(x - w / 2 + 4, y - hh / 2 + 5, i + 1, 20, { m: 1, b: 1, c: '#fff' }); } return cy + ry + 74; },
  tip: (d, id) => ({ ...d, n: klemme(d.n + (id === 'plus' ? 1 : -1), 3, 8) }), bsp: () => ({ n: 5, t: { titel: 'Vom Altpapier zum neuen Heft', mitte: 'Papierkreislauf', s0: 'Papier kaufen und benutzen', s1: 'Altpapier sammeln', s2: 'sortieren', s3: 'Fasern in Wasser auflösen', s4: 'neues Papier herstellen' } }) });
neu('st_pyramide', { name: 'Pyramide (leer)', kat: 'Struktur', gruppe: G1, titel: () => 'Pyramide', def: { n: 5 }, frage: q => /^e/.test(q) ? 'Erklärung' : 'Stufe',
  gen: (b, d) => { const n = d.n, y0 = 96, hh = Math.min(118, 560 / n), cx = 380, hw = i => 96 + 260 * i / n; b.titel('Pyramide', [...zaehler(n, 3, 7), ...bspKnopf(d)]);
    for (let i = 0; i < n; i++) { const y = y0 + i * hh, a = hw(i), z = hw(i + 1), c = FARBEN[i % 8]; b.roh(`<path d="M${f(cx - a)} ${f(y)}H${f(cx + a)}L${f(cx + z)} ${f(y + hh - 6)}H${f(cx - z)}Z" fill="${b.ton(c)}" stroke="${c}" stroke-width="4" stroke-linejoin="round"/>` + li(cx + (a + z) / 2 + 6, y + hh / 2 - 3, 770, y + hh / 2 - 3, c, 2.5, 'stroke-dasharray="4 6"')); const v = d.t['p' + i]; if (v) { const [l, g] = passe(v, 2 * a - 20, hh - 14, 26); l.forEach((q, j) => b.t(cx, y + hh / 2 - 3 + (j - (l.length - 1) / 2) * g * 1.2, q, g, { m: 1, b: 1 })); } else b.roh(bleistift(cx - a + 14, y + hh / 2 + 6, b.matt)); b.teile.push({ id: 'x_p' + i, x: cx - a, y, w: 2 * a, h: hh - 6 }); b.txt('e' + i, 770, y + 3, W - 24 - 770, hh - 12, { g: 23 }); } return y0 + n * hh + 18; },
  tip: (d, id) => ({ ...d, n: klemme(d.n + (id === 'plus' ? 1 : -1), 3, 7) }), bsp: () => ({ n: 4, t: { titel: 'Nahrungspyramide im Wald', p0: 'Sperber', e0: 'Endverbraucher, sehr wenige Tiere', p1: 'Kohlmeise', e1: 'frisst Raupen', p2: 'Raupen', e2: 'fressen Blätter', p3: 'Eiche, Buche, Kräuter', e3: 'Erzeuger, größte Masse' } }) });
})();
