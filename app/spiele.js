// Tafel-App – 🎮 Spiele: eigene Kategorie im Einfügen-Menü, gemeinsamer Rahmen und die Rechen- und Wortspiele
// Hier: Tauziehen, Vier in einer Reihe, Zielzahl, Wörter sortieren. In spielwurf.js: Kegelbahn, Bogenschießen, Schatzsuche. In dart.js: Rechen-Dart.
// Eigene Aufgaben und Vokabeln lassen sich eintippen; Listen aus dem Vokabeltrainer stehen direkt zur Wahl. Alles offline, Einstellungen je Gerät.
'use strict';
(function () {
const h = T.h, SP = T.SP = {};
const bau = SP.bau = (cls, ...k) => h('div', { class: cls }, ...k);
const knopf = SP.knopf = (t, f, cls = 'big') => h('button', { class: cls, onclick: f }, t);
const zf = SP.zufall = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
const aus = SP.aus = l => l[Math.floor(Math.random() * l.length)];
const mische = SP.mische = l => { l = l.slice(); for (let i = l.length - 1; i > 0; i--) { const j = zf(0, i); [l[i], l[j]] = [l[j], l[i]]; } return l; };
const rund = SP.rund = x => Math.round(x * 1e6) / 1e6;
const zahl = SP.zahl = x => String(rund(x)).replace('.', ',').replace('-', '−');
SP.gauss = () => { let u = 0; while (!u) u = Math.random(); return Math.sqrt(-2 * Math.log(u)) * Math.cos(2 * Math.PI * Math.random()); };
const FARBEN = SP.FARBEN = ['#e11d48', '#2563eb', '#f59e0b', '#16a34a'];

/* ---------- Rahmen: Fenster mit Kopf, Einstellungen, Teams ---------- */
SP.fenster = (id, titel, def) => {
  const alle = T.opts.spiele || {}, O = { ton: true, teams: 2, namen: [], niveau: 2, nivT: [], ...def, ...(alle[id] || {}) }; O.namen = (O.namen || []).slice(); O.nivT = (O.nivT || []).slice();
  const kopf = bau('da-kopf'), einst = bau('da-einst'), buehne = bau('sp-buehne'), box = bau('da-box', kopf, einst, buehne); einst.hidden = true;
  const w = T.widget(titel, [box], 10, 60); w.classList.add('da-fenster', 'spiel-' + id); w.tabIndex = -1;
  const G = { id, w, O, kopf, einst, buehne, box, stand: bau('da-stand'), info: bau('da-info'), punkte: [], dran: 0, lauf: 0, W: 0, H: 0, neu: () => {}, layout: () => {}, optionen: () => [] };
  const tabs = bau('da-tabs'), bE = knopf('Einstellungen', () => G.einstZeigen(einst.hidden), 'big da-ein');
  kopf.append(tabs, bE, knopf('Neues Spiel', () => G.start())); G.tabs = tabs;
  G.einstZeigen = an => { einst.hidden = !an; bE.classList.toggle('on', an); einst.style.top = kopf.offsetHeight + 8 + 'px'; };
  buehne.addEventListener('pointerdown', e => { if (!einst.hidden) { G.einstZeigen(false); e.stopPropagation(); e.preventDefault(); } }, true);
  G.merke = () => { T.opts.spiele = { ...(T.opts.spiele || {}), [id]: { ...O } }; T.saveOpts && T.saveOpts(); };
  G.ton = a => { if (O.ton && T._dart && T._dart.klang) T._dart.klang(a); };
  G.sag = (t, a = '') => { G.info.textContent = t; G.info.className = 'da-info ' + a; };
  G.name = i => O.namen[i] || (O.teams > 1 ? 'Team ' + (i + 1) : 'Punkte');
  /* Niveau 1–3; „je Team“: O.niveau = 'team', dann zählt O.nivT */
  G.niv = (i = G.dran) => O.niveau === 'team' ? O.nivT[i] || 2 : +O.niveau || 2;
  G.sterne = i => O.niveau === 'team' ? '★'.repeat(G.niv(i)) : '';
  G.nivWahl = (jeTeam = true, was = []) => { const team = jeTeam && O.teams > 1; if (O.niveau === 'team' && !team) O.niveau = 2; const st = [1, 2, 3].map(n => [n, '★'.repeat(n) + (was[n - 1] ? ' ' + was[n - 1] : '')]);
    return [G.wahl('Niveau', 'niveau', team ? [...st, ['team', 'je Team wählen']] : st), ...(O.niveau === 'team' ? Array.from({ length: O.teams }, (_, i) => { const s = h('select', { class: 'feld' }, ...st.map(([v, n]) => h('option', { value: v }, n))); s.value = String(G.niv(i)); s.onchange = () => { O.nivT[i] = +s.value; G.merke(); G.start(); }; return h('label', {}, h('span', {}, 'Niveau ' + G.name(i)), s); }) : [])]; };
  G.standZeigen = () => { G.stand.replaceChildren(...G.punkte.map((p, i) => { const e = h('div', { class: 'da-team' + (i === G.dran ? ' on' : '') }, h('span', {}, G.name(i) + (G.sterne(i) ? ' ' + G.sterne(i) : '')), h('b', {}, zahl(p))); e.style.setProperty('--tf', FARBEN[i]); return e; })); };
  G.naechstes = () => { G.dran = (G.dran + 1) % O.teams; G.standZeigen(); };
  /* Verzögert ausführen; nach „Neues Spiel“ oder Schließen verfällt es */
  G.spaeter = (f, ms) => { const l = G.lauf; setTimeout(() => { if (w.isConnected && l === G.lauf) f(); }, ms); };
  G.schleife = f => { const l = G.lauf; let a = 0; const b = t => { if (!w.isConnected || l !== G.lauf) return; const dt = a ? Math.min(0.05, (t - a) / 1000) : 0.016; a = t; if (f(dt, t / 1000) !== false) requestAnimationFrame(b); }; requestAnimationFrame(b); };
  G.start = () => { G.lauf++; G.dran = 0; G.punkte = Array.from({ length: O.teams }, () => 0); G.standZeigen(); G.sag(''); G.neu(); };
  /* Bausteine der Einstellungen; k = Schlüssel in O */
  const auto = v => /^-?\d+$/.test(v) ? +v : v;
  G.wahl = (l, k, paare, f) => { const s = h('select', { class: 'feld' }, ...paare.map(([v, n]) => h('option', { value: v }, n))); s.value = String(O[k]); if (s.selectedIndex < 0) { s.selectedIndex = 0; O[k] = auto(s.value); } s.onchange = () => { O[k] = auto(s.value); G.merke(); G.baueEinst(); (f || G.start)(); }; return h('label', {}, h('span', {}, l), s); };
  G.haken = (l, k, f) => { const i = h('input', { type: 'checkbox' }); i.checked = !!O[k]; i.onchange = () => { O[k] = i.checked; G.merke(); (f || G.start)(); }; return h('label', { class: 'da-hk' }, i, l); };
  G.text = (l, k, hinweis, f) => { const t = h('textarea', { class: 'feld sp-text', rows: 6, placeholder: hinweis }); t.value = O[k] || ''; t.onchange = () => { O[k] = t.value; G.merke(); (f || G.start)(); }; return h('label', { class: 'sp-breit' }, h('span', {}, l), t); };
  G.teamsWahl = (von = 1, bis = 4) => [G.wahl('Teams', 'teams', Array.from({ length: bis - von + 1 }, (_, i) => [von + i, von + i])), ...G.namen()];
  G.namen = () => O.teams > 1 ? Array.from({ length: O.teams }, (_, i) => { const e = h('input', { class: 'feld', type: 'text', maxlength: 14, placeholder: 'Team ' + (i + 1), value: O.namen[i] || '' }); e.oninput = () => { O.namen[i] = e.value.trim(); G.merke(); G.standZeigen(); G.namenNeu && G.namenNeu(); }; return h('label', {}, h('span', {}, 'Name ' + (i + 1)), e); }) : [];
  G.baueEinst = () => einst.replaceChildren(...G.optionen().flat(3).filter(Boolean), G.haken('Ton', 'ton', () => {}));
  G.groesse = () => { const eigen = w.classList.contains('groesse'), W = Math.max(300, (eigen ? w.clientWidth : Math.min(1520, innerWidth - 20)) - 32), Hg = (eigen ? w.clientHeight : innerHeight - 70) - 96;
    box.style.width = W + 'px'; G.W = W; G.H = Math.max(280, Math.floor(Hg - kopf.offsetHeight - 8)); G.hoch = W < 720; buehne.classList.toggle('hoch', G.hoch); box.classList.toggle('da-eng', G.hoch || G.H < 610); if (!G.hoch) buehne.style.height = G.H + 'px'; else buehne.style.height = '';
    G.layout(W, G.H); if (!eigen) w.style.left = Math.max(4, (innerWidth - w.offsetWidth) / 2) + 'px'; };
  const beob = new MutationObserver(() => { if (w.classList.contains('groesse')) G.groesse(); }); beob.observe(w, { attributes: true, attributeFilter: ['style'] });
  const gr = () => { if (!w.isConnected) { removeEventListener('resize', gr); return; } G.groesse(); }; addEventListener('resize', gr);
  w.onclose = () => { G.lauf++; beob.disconnect(); removeEventListener('resize', gr); };
  G.los = () => { G.baueEinst(); G.groesse(); G.start(); w._spiel = G; return w; };
  return G;
};
/* Leinwand scharf auf Bildschirmpunkte setzen */
SP.leinwand = (c, B, H) => { const d = Math.min(2, devicePixelRatio || 1); B = Math.floor(B); H = Math.floor(H); c.width = B * d; c.height = H * d; c.style.width = B + 'px'; c.style.height = H + 'px'; const x = c.getContext('2d'); x.setTransform(d, 0, 0, d, 0, 0); return x; };
/* Regler mit − und + */
SP.regler = (name, min, max, step, get, set, txt, neu) => { const r = h('input', { type: 'range', min, max, step, 'aria-label': name }), t = h('output', {}), kn = d => h('button', { class: 'da-pm', 'aria-label': name + (d > 0 ? ' mehr' : ' weniger'), onclick: () => { set(T.clamp(rund(get() + d * step), min, max)); el.neu(); neu && neu(); } }, d > 0 ? '+' : '−');
  r.oninput = () => { set(+r.value); el.neu(); neu && neu(); }; const el = bau('da-regler', h('span', {}, h('b', {}, name), t), h('div', {}, kn(-1), r, kn(1))); el.neu = () => { r.value = get(); t.textContent = txt(get()); }; el.neu(); return el; };
/* Zahlenfeld; zeichen: zusätzliche Tasten; fertig(text) */
SP.tasten = (fertig, { minus = true, komma = true, ok = 'Prüfen' } = {}) => { let v = ''; const an = bau('sp-eingabe', '?'), zeig = () => { an.textContent = v ? v.replace('-', '−') : '?'; };
  const tu = z => { if (z === '⌫') v = v.slice(0, -1); else if (z === '−') v = v[0] === '-' ? v.slice(1) : '-' + v; else if (z === ',') { if (/\d$/.test(v) && !v.includes(',')) v += ','; } else if (v.length < 8) v += z; zeig(); };
  const tk = z => { const b = h('button', { class: 'da-t' }, z); b.addEventListener('pointerdown', e => { e.preventDefault(); tu(z); }); return b; }, okB = h('button', { class: 'big prim' }, ok); okB.addEventListener('pointerdown', e => { e.preventDefault(); if (/\d/.test(v)) { const x = v; v = ''; zeig(); fertig(x); } });
  const el = bau('sp-tasten', an, bau('da-tasten', ...'123456789'.split('').map(tk), minus ? tk('−') : komma ? tk(',') : h('span', {}), tk('0'), tk('⌫')), minus && komma ? bau('da-zwei', tk(','), okB) : okB); el.taste = k => { if (/^[0-9]$/.test(k)) tu(k); else if (k === ',' || k === '.') tu(','); else if (k === '-') tu('−'); else if (k === 'Backspace') tu('⌫'); else if (k === 'Enter') okB.dispatchEvent(new PointerEvent('pointerdown')); else return false; return true; }; return el; };
const wert = SP.wert = s => rund(+String(s).replace(',', '.').replace('−', '-'));

/* ---------- Aufgaben und Vokabeln ---------- */
const A = (f, a) => ({ f, a: zahl(a), z: rund(a) });
/* Je Quelle drei Niveaus: g(1) ★, g(2) ★★, g(3) ★★★; □ = Platzhalteraufgabe */
const LUECKE = (a, b, o, e) => Math.random() < 0.5 ? { ...A('', b), f: `${zahl(a)} ${o} □ = ${zahl(e)}` } : { ...A('', a), f: `□ ${o} ${zahl(b)} = ${zahl(e)}` };
const PM = (a, b, t = 1) => Math.random() < 0.5 ? A(zahl(a / t) + ' + ' + zahl(b / t), (a + b) / t) : A(zahl((a + b) / t) + ' − ' + zahl(b / t), a / t);
const MATHE = {
  plus20: ['Plus und Minus im kleinen Zahlenraum', n => { const m = n === 1 ? 10 : 20, a = zf(n === 1 ? 1 : 3, m - 1), b = zf(1, m - a); return n < 3 ? PM(a, b) : Math.random() < 0.5 ? LUECKE(a, b, '+', a + b) : LUECKE(a + b, b, '−', a); }],
  plus100: ['Plus und Minus bis 100', n => { if (n === 1) { const a = zf(1, 8) * 10, b = Math.random() < 0.5 ? zf(1, 9 - a / 10) * 10 : zf(1, 9); return PM(a + (b < 10 ? zf(0, 9 - b) : zf(0, 9)), b); } const a = zf(12, 79), b = zf(11, Math.max(12, 99 - a)); return n < 3 ? PM(a, b) : Math.random() < 0.5 ? LUECKE(a, b, '+', a + b) : LUECKE(a + b, b, '−', a); }],
  mal: ['Einmaleins', n => { if (n === 1) { const l = [aus([2, 5, 10]), zf(1, 10)]; if (Math.random() < 0.5) l.reverse(); return A(l[0] + ' · ' + l[1], l[0] * l[1]); } if (n === 2) { const a = zf(2, 10), b = zf(2, 10); return A(a + ' · ' + b, a * b); } const a = zf(3, 9), b = zf(11, 20); return Math.random() < 0.3 ? LUECKE(a, b, '·', a * b) : A(a + ' · ' + b, a * b); }],
  teilen: ['Teilen', n => { const a = n === 1 ? aus([2, 5, 10]) : zf(n === 3 ? 3 : 2, n === 3 ? 9 : 10), b = n === 3 ? zf(11, 20) : zf(n === 1 ? 1 : 2, 10); return A(a * b + ' : ' + a, b); }],
  gemischt: ['Alle vier Rechenarten', n => MATHE[aus(['plus100', 'plus100', 'mal', 'teilen'])][1](n)],
  stufen: ['Mal und geteilt durch 10, 100, 1000', n => { const s = aus(n === 1 ? [10, 100] : [10, 100, 1000]); if (n < 3) { const a = zf(2, n === 1 ? 20 : 99); return Math.random() < (n === 1 ? 0.65 : 0.5) ? A(a + ' · ' + s, a * s) : A(a * s + ' : ' + s, a); } const a = zf(11, 989); return Math.random() < 0.5 ? A(zahl(a / 100) + ' · ' + s, a * s / 100) : A(zahl(a / 10) + ' : ' + s, a / 10 / s); }],
  dezimal: ['Dezimalzahlen: plus und minus', n => { if (n === 1) { const e1 = zf(1, 8), e2 = zf(1, 9 - e1); return PM(zf(0, 6) * 10 + e1, zf(0, 3) * 10 + e2, 10); } if (n === 2) return PM(zf(11, 89), zf(11, 89), 10); const a = zf(101, 899), b = zf(11, 89) * (Math.random() < 0.5 ? 10 : 1); return PM(a, b, 100); }],
  negativ: ['Negative Zahlen', n => { if (n === 1) { const a = zf(-6, 6), b = zf(1, 6); return Math.random() < 0.5 ? A(zahl(a) + ' + ' + b, a + b) : A(zahl(a) + ' − ' + b, a - b); } const a = zf(-12, 12), b = zf(2, 15); if (n === 2) return Math.random() < 0.5 ? A(zahl(a) + ' + ' + b, a + b) : A(zahl(a) + ' − ' + b, a - b); const r = zf(1, 4), c = zf(2, 9), e = zf(2, 9); return r === 1 ? A(`${zahl(a)} − (−${b})`, a + b) : r === 2 ? A(`${zahl(a)} + (−${b})`, a - b) : r === 3 ? A(`−${c} · ${e}`, -c * e) : A(`−${c} · (−${e})`, c * e); }],
  prozent: ['Prozent im Kopf', n => { const p = aus(n === 1 ? [10, 50, 100] : n === 2 ? [10, 20, 25, 50, 75] : [5, 15, 30, 35, 40, 60, 80, 90]), g = zf(1, n === 1 ? 10 : 12) * 20; return A(p + ' % von ' + g, g * p / 100); }]
};
const P = s => s.split(';').map(z => z.split('=').map(x => x.trim()));
const WORTE = {
  schule: ['Englisch: school', P('pencil case=Federmappe;rubber=Radiergummi;ruler=Lineal;scissors=Schere;timetable=Stundenplan;subject=Schulfach;homework=Hausaufgaben;exercise book=Heft;break=Pause;classroom=Klassenzimmer;teacher=Lehrkraft;pupil=Schulkind')],
  alltag: ['Englisch: everyday life', P('breakfast=Frühstück;dinner=Abendessen;kitchen=Küche;bathroom=Badezimmer;weather=Wetter;holiday=Ferien;neighbour=Nachbar;village=Dorf;street=Straße;vegetables=Gemüse;clothes=Kleidung;birthday=Geburtstag')],
  verben: ['Englisch: irregular verbs (simple past)', P('go=went;see=saw;eat=ate;buy=bought;take=took;write=wrote;come=came;give=gave;think=thought;bring=brought;swim=swam;speak=spoke;know=knew;find=found;teach=taught;drink=drank')]
};
const vkListen = () => { try { return (JSON.parse(localStorage.getItem('tafelapp.vokabeln.v1')) || []).filter(l => l && l.paare && l.paare.length > 1); } catch (e) { return []; } };
const paare = t => String(t || '').split(/\r?\n/).map(z => z.split(/\s*(?:=|;|\t)\s*/)).filter(p => p[0] && p[1]).map(p => [p[0].trim(), p.slice(1).join(' ').trim()]);
SP.quellen = () => [...Object.entries(MATHE).map(([k, x]) => ['m:' + k, 'Mathe: ' + x[0]]), ...Object.entries(WORTE).map(([k, x]) => ['w:' + k, x[0]]), ...vkListen().map((l, i) => ['v:' + i, 'Vokabeltrainer: ' + (l.name || 'Liste ' + (i + 1))]), ['eigen', 'Eigene Aufgaben oder Vokabeln …']];
/* liefert { zahlen, naechste() → { f, a, z } , wahl(aufgabe) → 4 Antworten } */
SP.quelle = (O, niv = 2) => {
  const [t, k] = String(O.quelle).split(':'); let l = null;
  if (t === 'm' && MATHE[k]) { let vor = ''; return { zahlen: true, naechste: () => { let x, n = 0; do x = MATHE[k][1](niv); while (x.f === vor && n++ < 9); vor = x.f; return x; },
    wahl: x => { const s = new Set([x.a]), nk = (String(x.z).split('.')[1] || '').length, st = k === 'stufen' ? 0 : k === 'dezimal' ? (niv === 3 ? 0.01 : 0.1) : nk ? 0.1 : 1; let n = 0; while (s.size < 4 && n++ < 200) { const y = st ? rund(x.z + aus([-10, -2, -1, 1, 2, 10, 11, -9]) * st) : aus([x.z * 10, x.z / 10, x.z * 100, x.z / 100, x.z + 10]); if (k !== 'negativ' && y < 0) continue; s.add(zahl(y)); } return mische([...s]); } }; }
  if (t === 'w' && WORTE[k]) l = WORTE[k][1]; else if (t === 'v') l = (vkListen()[+k] || {}).paare; else l = paare(O.eigen);
  if (!l || l.length < 2) l = WORTE.schule[1];
  if (O.richtung === 'ba') l = l.map(([a, b]) => [b, a]); else if (O.richtung === 'mix') l = l.map(p => Math.random() < 0.5 ? p : [p[1], p[0]]);
  const zahlen = l.every(p => /^[-−]?\d+(,\d+)?$/.test(p[1])); let stapel = [];
  return { zahlen, naechste: () => { if (!stapel.length) stapel = mische(l); const p = stapel.pop(); return { f: p[0], a: p[1], z: zahlen ? wert(p[1]) : null }; }, wahl: x => { const seite = O.richtung === 'mix' ? l.filter(p => p[1] === x.a || p[0] !== x.a) : l, r = mische([...new Set(seite.map(p => p[1]))].filter(a => a !== x.a && !l.some(p => p[0] === x.f && p[1] === a))).slice(0, [2, 3, 5][niv - 1]); return mische([x.a, ...r]); } };
};
SP.quelleOpt = (G, jeTeam = false) => [G.nivWahl(jeTeam, String(G.O.quelle).startsWith('m:') ? [] : ['3 Antworten', '4 Antworten', '6 Antworten']), G.wahl('Aufgaben', 'quelle', SP.quellen()), !String(G.O.quelle).startsWith('m:') && G.wahl('Richtung', 'richtung', [['ab', 'links → rechts'], ['ba', 'rechts → links'], ['mix', 'gemischt']]),
  G.O.quelle === 'eigen' && G.text('Je Zeile: Frage = Antwort (mindestens 4 Zeilen)', 'eigen', 'dog = Hund\ncat = Katze\n7 · 8 = 56'), String(G.O.quelle).startsWith('m:') && G.wahl('Antwort', 'eingabe', [['wahl', 'auswählen'], ['tasten', 'eintippen']])];
/* Aufgabe mit Antwortknöpfen oder Zahlenfeld; antwort(richtig, knopf) */
SP.frage = (Q, O, x, antwort, zeigeFrage = true) => {
  const el = bau('sp-frage'), t = zeigeFrage ? bau('da-karte', x.f + (Q.zahlen && !x.f.includes('=') ? ' = ?' : '')) : null; if (t) { t.style.fontSize = x.f.length > 26 ? '22px' : x.f.length > 14 ? '28px' : '36px'; el.append(t); }
  if (Q.zahlen && O.eingabe === 'tasten') { const k = SP.tasten(v => antwort(wert(v) === x.z, k), { minus: x.z < 0 || O.quelle === 'm:negativ', komma: O.quelle !== 'm:negativ' }); el.append(k); el.taste = k.taste; }
  else { const W = Q.wahl(x); el.append(bau('sp-antw' + (W.length % 3 ? '' : ' drei'), ...W.map(a => { const b = h('button', { class: 'big' }, a); let zu = false; b.addEventListener('pointerdown', e => { e.preventDefault(); if (zu || el.classList.contains('gesperrt')) return; const r = a === x.a; b.classList.add(r ? 'ri' : 'fa'); zu = true; antwort(r, b); }); return b; }))); }
  return el;
};

/* ---------- Tauziehen ---------- */
const tauziehen = () => {
  const G = SP.fenster('tau', '🪢 Tauziehen', { quelle: 'm:mal', richtung: 'ab', eingabe: 'wahl', eigen: '', weg: 5, folge: 'zugleich' }), O = G.O; O.teams = 2;
  const cv = h('canvas', { class: 'sp-canvas' }), L = bau('sp-seite'), R = bau('sp-seite'); G.buehne.classList.add('sp-spalte'); G.buehne.append(cv, G.info, bau('sp-paar', L, R));
  let Q, pos = 0, soll = 0, ende = false, dran = 0, ruck = [0, 0], zug = 0; const S = [{ el: L }, { el: R }]; let c, B, H;
  G.optionen = () => [SP.quelleOpt(G, true), G.wahl('Spielweise', 'folge', [['zugleich', 'beide gleichzeitig'], ['wechsel', 'abwechselnd']]), G.wahl('Züge bis zum Sieg', 'weg', [[3, 3], [5, 5], [8, 8]]), G.namen()];
  const tn = i => G.name(i) + (G.sterne(i) ? '  ' + G.sterne(i) : ''), kopf = i => { const e = bau('sp-tname', tn(i)); e.style.background = FARBEN[i]; return e; };
  const stelle = i => { const s = S[i]; s.x = s.Q.naechste(); s.f = SP.frage(s.Q, O, s.x, ok => antwort(i, ok)); s.el.replaceChildren(kopf(i), s.f); sperre(); };
  const sperre = () => S.forEach((s, i) => s.f && s.f.classList.toggle('gesperrt', ende || s.warte || O.folge === 'wechsel' && dran !== i));
  function antwort(i, ok) {
    if (ende || S[i].warte || O.folge === 'wechsel' && dran !== i) return; const s = S[i], weiter = () => { s.warte = false; if (!ende) { stelle(i); } };
    if (ok) { soll += i ? 1 : -1; ruck[i] = 1; G.ton('gut'); G.sag(''); if (Math.abs(soll) >= O.weg) { ende = true; G.sag(G.name(i) + ' gewinnt!', 'richtig'); sperre(); G.spaeter(() => S.forEach((s, j) => s.el.replaceChildren(kopf(j), bau('da-karte', i === j ? 'Gewonnen!' : 'Knapp verloren'), knopf('Noch einmal', G.start, 'big prim'))), 900); return; } }
    else G.sag(G.name(i) + ': leider falsch' + (O.folge === 'wechsel' ? '.' : ' – kurze Pause.'), 'falsch');
    if (O.folge === 'wechsel') dran = 1 - dran; s.warte = true; sperre(); G.spaeter(weiter, ok ? 350 : O.folge === 'wechsel' ? 700 : 2200);
  }
  G.namenNeu = () => S.forEach((s, i) => { const k = s.el.querySelector('.sp-tname'); if (k) k.textContent = tn(i); });
  G.neu = () => { S.forEach((s, i) => { s.Q = SP.quelle(O, G.niv(i)); }); Q = S[0].Q; if (G.W) G.layout(G.W, G.H); pos = soll = 0; ende = false; dran = 0; S.forEach(s => { s.warte = false; }); stelle(0); stelle(1); G.sag(O.folge === 'wechsel' ? G.name(0) + ' beginnt.' : 'Jede richtige Antwort zieht das Seil ein Stück.'); G.schleife((dt, t) => { pos += (soll - pos) * Math.min(1, dt * 4); ruck = ruck.map(r => Math.max(0, r - dt * 1.4)); zug = t; male(); }); };
  G.layout = (W, HH) => { B = W; H = Math.floor(G.hoch ? 150 : T.clamp(HH - (O.eingabe === 'tasten' && Q && Q.zahlen ? 372 : 300), 104, 330)); c = SP.leinwand(cv, B, H); male(); };
  /* Person: Füße fest, Körper lehnt sich nach hinten, Hände am Seil. ri = Blickrichtung (+1 nach rechts) */
  function person(x, y, g, ri, lehn, far, hose, haut, haar) {
    const X = (a, b) => [x + ri * a * g, y - b * g], gl = (pts, b, f) => { c.strokeStyle = f; c.lineWidth = b * g; c.lineCap = c.lineJoin = 'round'; c.beginPath(); pts.forEach((p, i) => i ? c.lineTo(...p) : c.moveTo(...p)); c.stroke(); };
    const hx = -0.34 - lehn * 0.5, hy = 0.5 - lehn * 0.14, sx = hx - 0.2 - lehn * 0.42, sy = hy + 0.46 - lehn * 0.16, hand = X(0.12 + sx * 0.25, 0.68);
    c.fillStyle = 'rgba(0,0,0,.18)'; c.beginPath(); c.ellipse(x - ri * 0.2 * g, y + 2, 0.55 * g, 0.06 * g, 0, 0, 7); c.fill();
    gl([X(hx, hy), X(hx * 0.3 + 0.12, 0.33), X(0.16, 0.05)], 0.15, hose); gl([X(0.12, 0.03), X(0.28, 0.06)], 0.1, '#1f2937'); gl([X(sx, sy - 0.05), X((sx + 0.05) / 2 - 0.05, 0.6), hand], 0.09, haut);
    gl([X(hx, hy), X(hx + 0.18, 0.24), X(-0.16, 0.04)], 0.16, hose); gl([X(-0.2, 0.02), X(-0.02, 0.05)], 0.1, '#1f2937'); gl([X(hx, hy + 0.03), X(sx, sy)], 0.25, far);
    const kx = sx - 0.07, ky = sy + 0.25; gl([X(sx, sy + 0.05), X(kx, ky)], 0.1, haut); c.fillStyle = haut; c.beginPath(); c.ellipse(...X(kx, ky + 0.03), 0.115 * g, 0.14 * g, ri * -0.3, 0, 7); c.fill(); c.fillStyle = haar; c.beginPath(); c.ellipse(...X(kx - 0.03, ky + 0.09), 0.125 * g, 0.105 * g, ri * -0.3, Math.PI * 0.95, Math.PI * 2.1); c.fill();
    c.fillStyle = '#1f1410'; c.beginPath(); c.arc(...X(kx + 0.065, ky + 0.045), 0.014 * g, 0, 7); c.fill(); c.fillStyle = haut; c.beginPath(); c.arc(...X(kx + 0.115, ky + 0.01), 0.025 * g, 0, 7); c.fill(); /* Auge, Nase */
    gl([X(sx, sy - 0.02), X(sx * 0.45 - 0.05, 0.62), hand], 0.1, far); c.fillStyle = haut; c.beginPath(); c.arc(...hand, 0.065 * g, 0, 7); c.fill(); return hand;
  }
  function male() {
    if (!c) return; const g = Math.min(H * 0.5, B * 0.11), y = H * 0.86, weg = B * 0.12 / O.weg, off = pos * weg, m = B / 2 + off;
    const hi = c.createLinearGradient(0, 0, 0, H); hi.addColorStop(0, '#9fd0f0'); hi.addColorStop(0.58, '#e3f2fb'); c.fillStyle = hi; c.fillRect(0, 0, B, H); c.fillStyle = '#5d8f57'; c.beginPath(); c.moveTo(0, H * 0.6); for (let x = 0; x <= B + 30; x += 30) c.lineTo(x, H * (0.56 + 0.025 * Math.sin(x * 0.013) + 0.012 * Math.sin(x * 0.05))); c.lineTo(B, H); c.lineTo(0, H); c.fill();
    const ra = c.createLinearGradient(0, H * 0.62, 0, H); ra.addColorStop(0, '#7cb35f'); ra.addColorStop(1, '#4f8a3c'); c.fillStyle = ra; c.fillRect(0, H * 0.64, B, H);
    for (const [v, f] of [[-1, FARBEN[0]], [0, '#fff'], [1, FARBEN[1]]]) { const x = B / 2 + v * B * 0.12; c.strokeStyle = f; c.lineWidth = v ? 5 : 3; c.beginPath(); c.moveTo(x, H * 0.7); c.lineTo(x, H * 0.98); c.stroke(); }
    const ho = y - 0.68 * g, haut = ['#e8b48c', '#8d5a3b', '#f0c7a0', '#c58a5f'], haar = ['#3b2a1e', '#15110f', '#b0813f', '#5a3a22'], hose = ['#334155', '#1e3a5f', '#4b5563', '#3f3f46'];
    const a0 = B * 0.115, d = Math.min(B * 0.076, g * 0.95), n = 4, seil = s => m + s * (a0 + (n - 1) * d + g * 0.7);
    c.lineCap = 'round'; for (const [b, f] of [[0.075 * g, '#7a5a34'], [0.05 * g, '#c9a26a']]) { c.strokeStyle = f; c.lineWidth = b; c.beginPath(); c.moveTo(seil(-1), ho + 0.1 * g); c.lineTo(seil(-1) + g * 0.5, ho); c.lineTo(seil(1) - g * 0.5, ho); c.lineTo(seil(1), ho + 0.1 * g); c.stroke(); } c.setLineDash([3, 6]); c.strokeStyle = 'rgba(80,50,20,.6)'; c.lineWidth = 0.05 * g; c.lineCap = 'butt'; c.beginPath(); c.moveTo(seil(-1) + g * 0.5, ho); c.lineTo(seil(1) - g * 0.5, ho); c.stroke(); c.setLineDash([]);
    c.fillStyle = '#dc2626'; c.beginPath(); c.moveTo(m - 7, ho - 2); c.lineTo(m + 7, ho - 2); c.lineTo(m + 9, ho + 0.34 * g); c.lineTo(m, ho + 0.26 * g); c.lineTo(m - 9, ho + 0.34 * g); c.fill();
    for (let s = 0; s < 2; s++) for (let i = n - 1; i >= 0; i--) { const r = s ? -1 : 1, k = (i + s) % 4, wa = 0.05 * Math.sin(zug * 3 + i * 1.3 + s) + 0.55 * Math.sin(Math.PI * ruck[s]) - 0.14 * Math.sin(Math.PI * ruck[1 - s]); person(m - r * (a0 + i * d), y + (i % 2) * 3, g, r, T.clamp(0.3 + wa, 0.02, 0.95), FARBEN[s], hose[k], haut[k], haar[k]); }
    c.font = '700 17px "Segoe UI", system-ui'; c.textAlign = 'center'; for (const s of [0, 1]) { const n2 = Math.max(0, s ? soll : -soll); c.fillStyle = 'rgba(17,24,39,.75)'; c.fillRect(s ? B - 116 : 12, 10, 104, 28); c.fillStyle = '#fff'; c.fillText(n2 + ' von ' + O.weg, s ? B - 64 : 64, 30); }
  }
  return G.los();
};

/* ---------- Vier in einer Reihe ---------- */
const vier = () => {
  const G = SP.fenster('vier', '🔵 Vier in einer Reihe', { quelle: 'm:mal', richtung: 'ab', eingabe: 'wahl', eigen: '', groesse: 5 }), O = G.O; O.teams = 2;
  const feld = bau('sp-feld'), rechts = bau('da-rechts'), frage = bau('sp-fragebox'); rechts.append(G.stand, G.info, frage); G.buehne.append(feld, rechts);
  let Q, Z = [], wahl = -1, ende = false, reihe = [];
  G.optionen = () => [SP.quelleOpt(G), G.wahl('Spielfeld', 'groesse', [[4, '4 × 4'], [5, '5 × 5'], [6, '6 × 6']]), G.namen()];
  const linie = i => { const n = O.groesse, x = i % n, y = Math.floor(i / n), t = Z[i].t; for (const [dx, dy] of [[1, 0], [0, 1], [1, 1], [1, -1]]) { const l = [i]; for (const s of [1, -1]) for (let k = 1; k < n; k++) { const a = x + dx * k * s, b = y + dy * k * s; if (a < 0 || b < 0 || a >= n || b >= n || Z[b * n + a].t !== t) break; l.push(b * n + a); } if (l.length >= 4) return l; } return null; };
  function male() { const n = O.groesse; feld.style.gridTemplateColumns = `repeat(${n}, 1fr)`; const lang = Math.max(...Z.map(z => z.x.f.length)), fs = T.clamp(feld.clientWidth / n / Math.max(4.6, lang * 0.62), 13, 34);
    feld.replaceChildren(...Z.map((z, i) => { const b = h('button', { class: 'sp-zelle' + (z.t != null ? ' t' + z.t : '') + (i === wahl ? ' wahl' : '') + (reihe.includes(i) ? ' sieg' : ''), 'aria-label': z.t != null ? G.name(z.t) : z.x.f, onclick: () => nimm(i) }, z.t != null ? (z.t ? '✕' : '●') : z.x.f); b.style.fontSize = (z.t != null ? feld.clientWidth / n * (z.t ? 0.5 : 0.85) : fs) + 'px'; return b; })); }
  function nimm(i) { if (ende || Z[i].t != null || G.pause) return; wahl = i; male(); G.sag(G.name(G.dran) + ': Löse die Aufgabe.'); frage.replaceChildren(SP.frage(Q, O, Z[i].x, ok => antwort(i, ok))); }
  function antwort(i, ok) { if (G.pause || ende) return; G.pause = true; frage.firstChild.classList.add('gesperrt');
    if (ok) { Z[i].t = G.dran; G.ton('gut'); const l = linie(i); wahl = -1; if (l) { reihe = l; ende = true; G.punkte[G.dran]++; male(); G.standZeigen(); G.sag(G.name(G.dran) + ' hat vier in einer Reihe!', 'richtig'); fertig(); return; } if (Z.every(z => z.t != null)) { ende = true; male(); G.sag('Alle Felder sind besetzt: unentschieden.'); fertig(); return; } G.sag('Richtig! Das Feld gehört ' + G.name(G.dran) + '.', 'richtig'); }
    else { let k = 0; do Z[i].x = Q.naechste(); while (Z.some((z, j) => j !== i && z.x.f === Z[i].x.f) && k++ < 25); G.sag('Leider falsch. Das Feld bleibt frei und bekommt eine neue Aufgabe.', 'falsch'); wahl = -1; }
    male(); G.spaeter(() => { G.pause = false; G.naechstes(); frage.replaceChildren(); G.sag(G.name(G.dran) + ' ist dran: Wähle ein Feld.'); }, 1300); }
  const fertig = () => { G.pause = false; frage.replaceChildren(knopf('Nächste Runde', () => { const p = G.punkte, d = 1 - G.dran; G.neu(); G.punkte = p; G.dran = d; G.standZeigen(); G.sag(G.name(d) + ' beginnt: Wähle ein Feld.'); }, 'big prim')); };
  G.neu = () => { G.lauf++; Q = SP.quelle(O, G.niv()); const n = O.groesse ** 2, ges = new Set(); Z = Array.from({ length: n }, () => { let x, k = 0; do x = Q.naechste(); while (ges.has(x.f) && k++ < 25); ges.add(x.f); return { x, t: null }; }); wahl = -1; ende = false; reihe = []; G.pause = false; frage.replaceChildren(); male(); G.sag(G.name(G.dran) + ' ist dran: Wähle ein Feld.'); };
  G.layout = (W, H) => { const rb = G.hoch ? W : T.clamp(W * 0.36, 320, 440), s = Math.floor(G.hoch ? Math.min(W, H) : Math.min(H, W - rb - 14)); feld.style.width = feld.style.height = s + 'px'; rechts.style.width = (G.hoch ? W : W - s - 14) + 'px'; if (Z.length) male(); };
  return G.los();
};

/* ---------- Rechenfeld: Zahlen mit + − · : verbinden, bis die Zielzahl erreicht ist ---------- */
const OPS = { '+': (a, b) => a + b, '−': (a, b) => a >= b ? a - b : null, '·': (a, b) => a * b, ':': (a, b) => b && a % b === 0 ? a / b : null };
/* beste Lösung suchen (ganze Zahlen); bei vielen Zahlen mit kleinen Teilmengen beginnen */
SP.loese = (zahlen, ziel) => {
  let best = null, n = 0; const kl = (x, p, re) => x.p < p || re && x.p === p ? '(' + x.s + ')' : x.s; /* nur nötige Klammern */
  const rek = l => { for (const x of l) { const d = Math.abs(x.v - ziel); if (!best || d < best.d || d === best.d && x.s.length < best.s.length) best = { d, s: x.s, v: x.v }; } if (best.d === 0 || l.length < 2 || n++ > 400000) return;
    for (let i = 0; i < l.length; i++) for (let j = 0; j < l.length; j++) { if (i === j) continue; for (const o of '+−·:') { if (i > j && (o === '+' || o === '·')) continue; const v = OPS[o](l[i].v, l[j].v); if (v == null || v === 0 || (o === ':' || o === '·') && l[j].v === 1) continue; rek([...l.filter((_, k) => k !== i && k !== j), { v, p: '+−'.includes(o) ? 1 : 2, s: kl(l[i], '+−'.includes(o) ? 1 : 2) + ' ' + o + ' ' + kl(l[j], '+−'.includes(o) ? 1 : 2, o === '−' || o === ':') }]); if (best.d === 0) return; } } };
  const Z = zahlen.map(v => ({ v, s: String(v), p: 3 }));
  for (let k = 1; k <= Math.min(5, Z.length); k++) { const teil = (a, i) => { if (best && best.d === 0) return; if (a.length === k) { rek(a); return; } for (let j = i; j < Z.length; j++) teil([...a, Z[j]], j + 1); }; teil([], 0); if (best && best.d === 0) break; }
  return best;
};
SP.punkteFuer = d => d === 0 ? 10 : d <= 2 ? 7 : d <= 5 ? 5 : d <= 10 ? 3 : 0;
/* fertig(naechstes Ergebnis) */
SP.rechenfeld = (zahlen, ziel, fertig) => {
  let l = zahlen.map(v => ({ v })), alt = [], a = -1, op = '', weg = []; const el = bau('sp-rechnen');
  const zeig = (m = '') => { el.replaceChildren(bau('sp-chips', ...l.map((x, i) => knopf(zahl(x.v), () => { if (a < 0 || !op) { a = a === i ? -1 : i; op = ''; zeig(); return; } if (i === a) { a = -1; op = ''; zeig(); return; } const v = OPS[op](l[a].v, x.v); if (v == null) { zeig(op === ':' ? zahl(l[a].v) + ' : ' + zahl(x.v) + ' geht nicht auf.' : 'Das Ergebnis wäre kleiner als 0.'); return; }
      alt.push([l, weg]); weg = [...weg, zahl(l[a].v) + ' ' + op + ' ' + zahl(x.v) + ' = ' + zahl(v)]; l = [...l.filter((_, k) => k !== a && k !== i), { v, neu: true }]; a = l.length - 1; op = ''; zeig(); }, 'sp-chip' + (i === a ? ' on' : '') + (x.neu ? ' neu' : '')))),
    bau('sp-ops', ...'+−·:'.split('').map(o => { const b = knopf(o, () => { op = o; zeig(); }, 'da-t' + (op === o ? ' on' : '')); b.disabled = a < 0; return b; })), bau('sp-weg', ...(weg.length ? weg : ['Erst eine Zahl, dann das Rechenzeichen, dann die zweite Zahl antippen.']).map(z => h('div', {}, z))), m ? bau('da-info falsch', m) : '',
    bau('da-zwei', h('button', { class: 'big', disabled: !alt.length, onclick: () => { [l, weg] = alt.pop(); a = -1; op = ''; zeig(); } }, 'Schritt zurück'), knopf('Fertig', () => { const b = l.reduce((x, y) => Math.abs(y.v - ziel) < Math.abs(x - ziel) ? y.v : x, l[0].v); fertig(b, weg); }, 'big prim'))); };
  zeig(); return el;
};

/* ---------- Zielzahl ---------- */
const zielzahl = () => {
  const G = SP.fenster('ziel', '🔢 Zielzahl', { zeit: 0, teams: 2 }), O = G.O;
  const ziel = bau('sp-ziel'), uhr = bau('sp-uhr'), feld = bau('sp-mitte'); G.buehne.classList.add('sp-spalte'); G.buehne.append(G.stand, bau('sp-zielreihe', ziel, uhr), G.info, feld);
  const AZ = () => [4, 5, 6][G.niv() - 1], RM = () => [30, 100, 999][G.niv() - 1];
  G.optionen = () => [G.nivWahl(true, ['4 Zahlen, Ziel bis 30', '5 Zahlen, Ziel bis 100', '6 Zahlen, Ziel bis 999']), G.wahl('Zeit', 'zeit', [[0, 'ohne'], [60, '1 Minute'], [90, '1½ Minuten'], [120, '2 Minuten'], [180, '3 Minuten']]), G.teamsWahl()];
  let Z = [], z = 0, bis = 0;
  /* Zielzahl so bilden, dass sie sicher erreichbar ist */
  const ziehe = () => { for (let v = 0; v < 400; v++) { Z = Array.from({ length: AZ() }, (_, i) => RM() >= 500 && i < 2 ? aus([25, 50, 75, 100]) : zf(1, 10)); if (new Set(Z).size < Z.length - 1) continue; let l = mische(Z).slice(0, AZ() - (Math.random() < 0.5 ? 1 : 0)); while (l.length > 1) { l = mische(l); const [a, b, ...r] = l, x = OPS[aus(['+', '+', '−', '·', '·', ':'])](Math.max(a, b), Math.min(a, b)); if (!x) break; l = [x, ...r]; } z = l[0]; if (l.length === 1 && z > RM() * 0.2 && z > 10 && z <= RM() && !Z.includes(z)) { Z.sort((a, b) => b - a); return; } } Z = [10, 8, 6, 4, 3, 2].slice(0, AZ()); z = Z.reduce((a, b) => a + b); };
  const auswerten = (e, weg) => { G.lauf++; const d = Math.abs(e - z), p = SP.punkteFuer(d); G.punkte[G.dran] += p; G.standZeigen(); G.ton(p ? 'gut' : 'treffer'); uhr.textContent = '';
    G.sag(d ? `Ergebnis ${zahl(e)}: ${zahl(d)} neben der Zielzahl. ${p} Punkte.` : 'Genau getroffen! 10 Punkte.', p ? 'richtig' : 'falsch'); const lo = bau('sp-weg', ...weg.map(x => h('div', {}, x)));
    feld.replaceChildren(lo, bau('da-zwei', d && !T.SCHUELER ? knopf('Lösung zeigen', e2 => { const b = SP.loese(Z, z); lo.replaceChildren(h('div', {}, b.s + ' = ' + b.v)); e2.currentTarget.disabled = true; }) : '', knopf(O.teams > 1 ? 'Weiter: ' + G.name((G.dran + 1) % O.teams) : 'Nächste Zahl', () => { G.naechstes(); G.neu(); }, 'big prim'))); };
  G.neu = () => { G.lauf++; ziehe(); ziel.replaceChildren(h('span', {}, 'Zielzahl'), h('b', {}, String(z))); G.sag('Komm mit den Zahlen möglichst nah an die Zielzahl. Jede Zahl gilt nur einmal.'); let akt = Z[0], w = []; const R = SP.rechenfeld(Z, z, auswerten); feld.replaceChildren(R); uhr.textContent = '';
    if (O.zeit) { bis = performance.now() + O.zeit * 1000; G.schleife(() => { const r = Math.max(0, Math.ceil((bis - performance.now()) / 1000)); uhr.textContent = Math.floor(r / 60) + ':' + String(r % 60).padStart(2, '0'); uhr.classList.toggle('knapp', r <= 10); if (!r) { const b = [...R.querySelectorAll('.big.prim')].pop(); G.sag('Zeit ist um.'); b && b.click(); return false; } }); } };
  G.layout = () => {};
  return G.los();
};

/* ---------- Wörter sortieren ---------- */
const K = s => s.split('|').map(x => { const [n, w] = x.split(':'); return [n.trim(), w.split(',').map(y => y.trim()).filter(Boolean)]; });
const SORT = {
  wortarten: ['Deutsch: Wortarten', n => n === 1 ? K('Nomen:HUND,TISCH,BAUM,KATZE,AUTO,BALL,BROT,HAUS,APFEL,STUHL|Verben:LAUFEN,ESSEN,SPIELEN,LESEN,MALEN,SINGEN,TRINKEN,SCHLAFEN,LACHEN,RUFEN|Adjektive:GROSS,KLEIN,ROT,KALT,SCHNELL,LAUT,NASS,WARM,RUND,ALT') : n === 3 ? K('Nomen:MUT,FREIHEIT,HOFFNUNG,WUT,GESUNDHEIT,ERLAUBNIS,STILLE,NEUGIER,WACHSTUM,EREIGNIS|Verben:VERGLEICHEN,ENTSCHEIDEN,VERMUTEN,ERLAUBEN,BEGEGNEN,VERZICHTEN,BEOBACHTEN,GELINGEN,ZWEIFELN,HOFFEN|Adjektive:MUTIG,GEDULDIG,STILL,SELTSAM,EHRLICH,WÜTEND,SPARSAM,ERFOLGREICH,GLAUBHAFT,EINSAM') : K('Nomen:TISCH,FREUNDSCHAFT,HUND,SCHULE,WOLKE,ANGST,FENSTER,GARTEN,IDEE,FLASCHE|Verben:LAUFEN,DENKEN,SCHREIBEN,HELFEN,SINGEN,BAUEN,LACHEN,TRAGEN,FINDEN,SPRINGEN|Adjektive:SCHNELL,MUTIG,HELL,FREUNDLICH,SCHWER,LEISE,RUND,KALT,NEUGIERIG,BUNT')],
  artikel: ['Deutsch: der, die, das', K('der:Löffel,Baum,Schlüssel,Mond,Teller,Bleistift,Regen,Stuhl|die:Gabel,Sonne,Lampe,Brücke,Tasche,Blume,Uhr,Wand|das:Messer,Haus,Buch,Fahrrad,Heft,Bild,Wasser,Zimmer')],
  signal: ['Englisch: signal words', K('simple past:yesterday,last week,two days ago,in 2015,last summer,an hour ago,when I was six|present perfect:already,ever,never,just,yet,so far,since Monday')],
  zeiten: ['Englisch: tenses', K('simple present:she plays,he goes,they live,it rains,we eat|present progressive:she is playing,he is going,they are living,it is raining,we are eating|simple past:she played,he went,they lived,it rained,we ate')],
  zahlen: ['Mathe: gerade und ungerade Zahlen', n => ['gerade', 'ungerade'].map((n, u) => [n, [...new Set(Array.from({ length: 14 }, () => String(zf(...[[1, 24], [5, 499], [600, 49000]][n - 1]) * 2 + u)))]])],
  brueche: ['Mathe: Brüche und ½', n => n === 1 ? K('kleiner als ½:1/3,1/4,1/5,2/5,1/6,1/8,1/10|genau ½:2/4,3/6,4/8,5/10|größer als ½:2/3,3/4,3/5,4/5,5/6,7/8,9/10') : n === 3 ? K('kleiner als ½:5/11,6/13,7/15,8/17,9/20,11/24,12/25|genau ½:7/14,9/18,11/22,12/24,15/30|größer als ½:6/11,7/13,8/15,9/16,11/20,13/24,13/25') : K('kleiner als ½:1/3,2/5,3/8,1/4,4/9,3/10,2/7|genau ½:2/4,3/6,5/10,4/8,6/12|größer als ½:2/3,3/4,5/8,4/7,7/10,5/9,3/5')],
  tiere: ['NaWi: Tiergruppen', K('Säugetiere:Delfin,Fledermaus,Igel,Wal,Hase,Pferd|Vögel:Pinguin,Strauß,Amsel,Ente,Adler,Specht|Fische:Hai,Forelle,Karpfen,Hering,Lachs,Aal|Insekten:Biene,Ameise,Käfer,Libelle,Fliege,Heuschrecke')]
};
const sortieren = () => {
  const G = SP.fenster('sort', '🧺 Wörter sortieren', { liste: 'wortarten', eigen: '', tp: 'niveau', menge: 12, teams: 2 }), O = G.O, bahn = bau('sp-bahn'); G.buehne.classList.add('sp-spalte'); G.buehne.append(G.stand, G.info, bahn);
  const TP = () => O.tp === 'niveau' ? [14, 9, 6][G.niv() - 1] : +O.tp;
  G.optionen = () => [G.nivWahl(), G.wahl('Wörter', 'liste', [...Object.entries(SORT).map(([k, x]) => [k, x[0]]), ['eigen', 'Eigene Wörter …']]), O.liste === 'eigen' && G.text('Je Zeile ein Korb (2 bis 4) – Korb: Wort, Wort, Wort', 'eigen', 'Obst: Apfel, Birne, Kirsche\nGemüse: Möhre, Gurke, Lauch'), G.wahl('Tempo', 'tp', [['niveau', 'passend zum Niveau'], [14, 'langsam'], [9, 'normal'], [6, 'schnell']]), G.wahl('Anzahl Wörter', 'menge', [[8, 8], [12, 12], [16, 16], [24, 24]]), G.teamsWahl()];
  let korb = [], stapel = [], offen = [], falsch = [], ri = 0, ges = 0, neuIn = 0;
  const eigen = () => String(O.eigen || '').split(/\r?\n/).map(z => { const i = z.indexOf(':'); return i < 1 ? null : [z.slice(0, i).trim(), z.slice(i + 1).split(/[,;]/).map(x => x.trim()).filter(Boolean)]; }).filter(x => x && x[1].length).slice(0, 4);
  const bereit = () => { const q = SORT[O.liste]; let l = q ? (typeof q[1] === 'function' ? q[1](G.niv()) : q[1]) : eigen(); if (l.length < 2) { if (!q) G.sag('Bitte unter Einstellungen mindestens zwei Körbe mit Wörtern eintragen.', 'falsch'); l = SORT.artikel[1]; }
    korb = l.map(([n], i) => { const e = bau('sp-korb', h('b', {}, n), h('span', {}, '')); e.style.setProperty('--tf', FARBEN[i]); return { n, e, z: 0 }; }); stapel = mische(l.flatMap(([, w], i) => mische(w).slice(0, Math.ceil(O.menge / l.length)).map(t => ({ t, k: i })))).slice(0, O.menge); ges = stapel.length; };
  const korbBei = (x, y) => korb.findIndex(k => { const r = k.e.getBoundingClientRect(); return x >= r.left && x <= r.right && y >= r.top - 30 && y <= r.bottom + 20; });
  function neuesWort() { const x = stapel.pop(), e = bau('sp-wort', x.t); bahn.append(e); const b = e.offsetWidth, W = { ...x, e, x: zf(6, Math.max(7, bahn.clientWidth - b - 6)), y: -46, zieh: null }; offen.push(W);
    e.addEventListener('pointerdown', ev => { ev.preventDefault(); if (W.weg || W.zieh) return; try { e.setPointerCapture(ev.pointerId); } catch (q) {} W.zieh = { id: ev.pointerId, dx: ev.clientX - W.x, dy: ev.clientY - W.y }; e.classList.add('zieh'); });
    e.addEventListener('pointermove', ev => { if (!W.zieh || W.zieh.id !== ev.pointerId) return; W.x = ev.clientX - W.zieh.dx; W.y = ev.clientY - W.zieh.dy; setze(W); const i = korbBei(ev.clientX, ev.clientY); korb.forEach((k, j) => k.e.classList.toggle('ueber', i === j)); });
    const los = ev => { if (!W.zieh || W.zieh.id !== ev.pointerId) return; W.zieh = null; e.classList.remove('zieh'); korb.forEach(k => k.e.classList.remove('ueber')); const i = ev.type === 'pointerup' ? korbBei(ev.clientX, ev.clientY) : -1; if (i >= 0) ab(W, i); }; e.addEventListener('pointerup', los); e.addEventListener('pointercancel', los); setze(W); }
  const setze = W => { W.e.style.transform = `translate(${W.x}px,${W.y}px)`; };
  function ab(W, i) { W.weg = true; offen = offen.filter(x => x !== W); const ok = i === W.k; if (ok) { ri++; korb[i].z++; korb[i].e.lastChild.textContent = korb[i].z; G.ton('gut'); } else { falsch.push([W, i]); G.ton('treffer'); } W.e.classList.add(ok ? 'ri' : 'fa'); if (i >= 0) { korb[i].e.classList.add(ok ? 'ok' : 'nein'); setTimeout(() => korb[i].e.classList.remove('ok', 'nein'), 350); } setTimeout(() => W.e.remove(), 420); }
  function schluss() { G.punkte[G.dran] += ri; G.standZeigen(); G.sag(`${ri} von ${ges} richtig sortiert.`, ri === ges ? 'richtig' : ''); const l = falsch.map(([W, i]) => h('div', {}, h('b', {}, W.t), i < 0 ? ' nicht rechtzeitig sortiert' : ' lag bei „' + korb[i].n + '“', T.SCHUELER ? '' : ' → ' + korb[W.k].n));
    bahn.replaceChildren(bau('sp-ergebnis', h('h3', {}, falsch.length ? 'Diese Wörter noch einmal ansehen:' : 'Alles richtig!'), bau('sp-liste', ...l), knopf(O.teams > 1 ? 'Weiter: ' + G.name((G.dran + 1) % O.teams) : 'Noch einmal', () => { G.naechstes(); G.neu(); }, 'big prim'))); }
  function los() { G.lauf++; bahn.replaceChildren(bau('sp-koerbe', ...korb.map(k => k.e))); neuIn = 0.2; const boden = () => bahn.clientHeight - korb[0].e.offsetHeight - 58;
    G.schleife(dt => { neuIn -= dt; if (stapel.length && (neuIn <= 0 || !offen.length)) { neuesWort(); neuIn = TP() * 0.36; } for (const W of offen.slice()) { if (W.zieh) continue; W.y += dt * (boden() + 46) / TP(); if (W.y > boden()) ab(W, -1); else setze(W); } if (!stapel.length && !offen.length) { G.spaeter(schluss, 500); return false; } }); }
  G.neu = () => { G.lauf++; ri = 0; falsch = []; offen = []; G.sag('Zieh jedes Wort in den richtigen Korb, bevor es unten ankommt.'); bereit(); bahn.replaceChildren(bau('sp-ergebnis', h('h3', {}, (O.teams > 1 ? G.name(G.dran) + ': ' : '') + 'Bereit?'), bau('sp-liste', h('div', {}, 'Körbe: ' + korb.map(k => k.n).join(' · '))), knopf('Los geht’s', los, 'big prim')), bau('sp-koerbe', ...korb.map(k => k.e))); };
  G.layout = (W, H) => { bahn.style.height = (G.hoch ? Math.min(560, H - 90) : H - 116) + 'px'; };
  return G.los();
};

/* ---------- Kategorie „Spiele“ ---------- */
T.SPIELE = [
  { id: 'dart', name: 'Rechen-Dart', em: '🎯', fach: 'Zielen und werfen', w: 'dartscheibe pfeile plus minus mal geteilt', run: () => T.dart() },
  { id: 'kegel', name: 'Kegelbahn', em: '🎳', fach: 'Zielen und werfen', w: 'kugel bowling kegeln zielzahl rechnen', run: () => SP.kegeln() },
  { id: 'bogen', name: 'Bogenschießen am Zahlenstrahl', em: '🏹', fach: 'Zielen und werfen', w: 'pfeil dezimalzahlen brüche negative zahlen schätzen', run: () => SP.bogen() },
  { id: 'tau', name: 'Tauziehen (Mathe, Vokabeln)', em: '🪢', fach: 'Team gegen Team', w: 'seil englisch vokabeln quiz', run: tauziehen },
  { id: 'vier', name: 'Vier in einer Reihe', em: '🔵', fach: 'Team gegen Team', w: 'mathe vokabeln quiz strategie', run: vier },
  { id: 'schatz', name: 'Schatzsuche im Koordinatensystem', em: '🗺️', fach: 'Team gegen Team', w: 'punkte koordinaten insel', run: () => SP.schatz() },
  { id: 'ziel', name: 'Zielzahl', em: '🔢', fach: 'Knobeln und üben', w: 'rechnen kopfrechnen zahlen', run: zielzahl },
  { id: 'sort', name: 'Wörter sortieren', em: '🧺', fach: 'Knobeln und üben', w: 'wortarten nomen verben artikel tenses körbe', run: sortieren }
];
const start = id => { const s = T.SPIELE.find(x => x.id === id); if (s) s.run(); };
SP.kacheln = () => { const g = new Map(); for (const s of T.SPIELE) { const b = h('button', { class: 'tile', onclick: s.run }, h('div', { class: 'em' }, s.em), s.name); T.favStern('einfuegen:sp:' + s.id, b); if (!g.has(s.fach)) g.set(s.fach, []); g.get(s.fach).push(b); } return [...g].flatMap(([n, l]) => [h('h4', { class: 'ein-unter' }, n), h('div', { class: 'tiles' }, ...l)]); };
T.FAV_SONDER = T.FAV_SONDER || [];
T.FAV_SONDER.push({ prefix: 'einfuegen:sp:', sym: '🎮', name: id => (T.SPIELE.find(x => x.id === id) || {}).name, run: start });

document.head.append(h('style', {}, `
.sp-buehne{display:flex;gap:14px}.sp-buehne.hoch,.sp-buehne.sp-spalte{flex-direction:column}.sp-buehne.sp-spalte{gap:8px;overflow:hidden auto}.sp-canvas{display:block;border-radius:14px;flex:none;touch-action:none}
.da-einst .sp-breit{flex-basis:100%}.sp-text{width:100%;box-sizing:border-box;font:16px "Segoe UI",system-ui!important;resize:vertical}
.sp-paar{display:grid;grid-template-columns:1fr 1fr;gap:16px;flex:1;min-height:0}.sp-seite{display:flex;flex-direction:column;gap:8px;min-width:0}.sp-tname{color:#fff;font-weight:700;font-size:18px;text-align:center;border-radius:10px;padding:5px}
.sp-frage{display:flex;flex-direction:column;gap:8px}.sp-frage.gesperrt{opacity:.45;pointer-events:none}.sp-antw{display:grid;grid-template-columns:1fr 1fr;gap:8px}.sp-antw.drei{grid-template-columns:repeat(3,1fr)}.sp-antw .big{min-height:62px;font-size:22px;font-weight:600;touch-action:none;overflow-wrap:anywhere}.sp-antw.drei .big{font-size:18px;padding:6px 4px;hyphens:auto}.sp-antw .ri,.sp-wort.ri{background:#15803d!important;color:#fff!important}.sp-antw .fa,.sp-wort.fa{background:#b91c1c!important;color:#fff!important}
.sp-tasten{display:flex;flex-direction:column;gap:6px}.sp-spalte .da-info{text-align:center}.sp-kopfreihe .da-info{text-align:left}.spiel-tau .da-info{min-height:26px}.sp-paar .da-tasten{grid-template-columns:repeat(6,1fr)}.sp-eingabe{text-align:center;font-size:28px;font-weight:700;border-bottom:3px solid var(--acc)}.sp-tasten .da-t{min-height:44px;touch-action:none}
.sp-feld{display:grid;gap:7px;flex:none}.sp-zelle{min-width:0;min-height:0;aspect-ratio:1;border:1px solid var(--line);border-radius:12px;background:var(--surface);color:var(--text);font-family:"Segoe UI",system-ui;font-weight:700;padding:2px;line-height:1.1;cursor:pointer;overflow:hidden;overflow-wrap:anywhere}.sp-zelle.wahl{outline:4px solid var(--acc);outline-offset:-2px}.sp-zelle.t0{background:${FARBEN[0]};color:#fff}.sp-zelle.t1{background:${FARBEN[1]};color:#fff}.sp-zelle.sieg{outline:5px solid #facc15;outline-offset:-3px}
.sp-zielreihe{display:flex;justify-content:center;align-items:center;gap:30px}.sp-ziel{display:flex;flex-direction:column;align-items:center;background:#fff;color:#111;border:1px solid #cbd5e1;border-radius:16px;padding:4px 40px}.sp-ziel span{font-size:16px}.sp-ziel b{font-size:54px;line-height:1;font-variant-numeric:tabular-nums}.sp-uhr{font-size:36px;font-weight:700;font-variant-numeric:tabular-nums}.sp-uhr.knapp{color:#dc2626}
.sp-mitte{width:100%;max-width:760px;margin:0 auto}.sp-rechnen{display:flex;flex-direction:column;gap:10px}.sp-chips{display:flex;flex-wrap:wrap;gap:9px;justify-content:center}.sp-chip{min-width:64px;height:60px;padding:0 14px;border-radius:14px;border:2px solid var(--line);background:var(--surface);color:var(--text);font:700 26px "Segoe UI",system-ui;cursor:pointer}.sp-chip.neu{border-style:dashed;border-color:var(--acc)}.sp-chip.on,.sp-ops .on{background:var(--acc);color:var(--acc-ct,#fff);border-color:var(--acc)}
.sp-ops{display:grid;grid-template-columns:repeat(4,minmax(0,90px));gap:8px;justify-content:center}.sp-ops .da-t{font-size:28px}.sp-ops .da-t:disabled{opacity:.4}.sp-weg{font-size:20px;text-align:center;min-height:56px;font-variant-numeric:tabular-nums}
.sp-bahn{position:relative;overflow:hidden;border-radius:14px;border:1px solid var(--line);background:linear-gradient(#dbeafe,#f8fafc);touch-action:none}:root[data-theme="dark"] .sp-bahn{background:linear-gradient(#1e293b,#0f172a)}.sp-wort{position:absolute;left:0;top:0;z-index:2;padding:9px 18px;border-radius:12px;background:#fff;color:#111;border:2px solid #475569;font:700 24px "Segoe UI",system-ui;cursor:grab;touch-action:none;user-select:none;white-space:nowrap}.sp-wort.zieh{z-index:4;box-shadow:0 10px 22px rgba(0,0,0,.35);cursor:grabbing}.sp-wort.ri,.sp-wort.fa{opacity:0;transition:opacity .4s}
.sp-koerbe{position:absolute;left:0;right:0;bottom:0;display:flex;gap:8px;padding:8px}.sp-korb{flex:1;min-width:0;min-height:84px;display:flex;flex-direction:column;align-items:center;justify-content:center;border:3px solid var(--tf);border-top-style:dashed;border-radius:8px 8px 24px 24px;background:var(--surface);color:var(--text);font-size:20px;text-align:center}.sp-korb.ueber{background:var(--acc-soft)}.sp-korb.ok{background:#15803d;color:#fff}.sp-korb.nein{background:#b91c1c;color:#fff}.sp-korb span{min-height:24px;font-weight:700}
.sp-ergebnis{display:flex;flex-direction:column;align-items:center;gap:10px;padding:20px;font-size:19px;max-height:calc(100% - 40px);box-sizing:border-box}.sp-ergebnis h3{margin:0;font-size:26px}.sp-liste{overflow:auto;min-height:0}`));
})();
