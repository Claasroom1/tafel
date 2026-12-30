// Tafel-App 2 – 💼 Wirtschaft: vereinfachte Steuererklärung (Arbeitnehmer, Steuerklasse I, ohne Kinder, Kirchensteuer und Soli).
// Links die Unterlagen einer erfundenen Person, rechts das Formular: Spalte „Eintrag“ zum Hineinschreiben, „Kontrolle“ zum Antippen (d.auf).
// Steuerwerte je Vorlage in d.werte (⚙ Steuerwerte), zuletzt gewählte gelten für neue (T.opts.steuerWerte). Voreinstellungen in FASSUNGEN:
// „geltend“ = § 32a EStG, wie er am 27.12.2026 auch für 2027 galt; „entwurf“ = Einkommensteuerreformgesetz 2027, Bundesrats-Drucksache 507/26 (noch nicht beschlossen).
// Der Tarif entsteht aus den Eckwerten (Steuersatz am Anfang 14 %, ab der zweiten Stufe 23,97 %, dann 42 %, 45 % und ggf. 47 %) – bei eigenen Werten; für die beiden Fassungen gelten die amtlichen Konstanten.
// Alle Texte als <tspan> (fe) – sie bleiben auch in der Schüler-Version stehen.
'use strict';
(function () {
const B = T.BAUSTEINE, KV = T.KACHEL_VARIANTEN = T.KACHEL_VARIANTEN || {};
const FASSUNGEN = {
  geltend: { titel: '2027, geltendes Recht (Stand 12/2026)', g: 12348, e2: 17799, ab42: 69879, ab45: 277826, ab47: 0, pausch: 1230, km: 0.38, home: 6, homeMax: 1260, sonder: 36, amt: [914.51, 173.1, 1034.87, 11135.63, 19470.38, 0] },
  entwurf: { titel: '2027, Gesetzentwurf', g: 12564, e2: 17799, ab42: 70601, ab45: 250000, ab47: 280000, pausch: 1430, km: 0.38, home: 6, homeMax: 1260, sonder: 36, amt: [952.24, 170.74, 993.86, 11241.73, 18741.7, 24341.68] } }; /* amt: Konstanten im Wortlaut des Gesetzes */
const werteVon = d => ({ ...FASSUNGEN.geltend, ...(d && d.werte) }), c2 = v => Math.round(v * 100) / 100;
function tarif(x, w) { x = Math.floor(x); const G = w.g, E = Math.max(w.e2, G + 1), D = Math.max(w.ab42 - 1, E + 1), F = w.ab45 ? Math.max(w.ab45 - 1, D) : Infinity, H = w.ab47 ? Math.max(w.ab47 - 1, F) : Infinity;
  if (x <= G) return 0; const y = (x - G) / 1e4, z = (x - E) / 1e4, amt = Object.values(FASSUNGEN).find(f => ['g', 'e2', 'ab42', 'ab45', 'ab47'].every(k => f[k] === w[k])), k1 = c2(498.5 / ((E - G) / 1e4)), k2 = c2(901.5 / ((D - E) / 1e4)), yE = (E - G) / 1e4, zD = (D - E) / 1e4;
  if (amt) { const [a, b, c, m, n, q] = amt.amt; return Math.floor(x <= E ? (a * y + 1400) * y : x <= D ? (b * z + 2397) * z + c : x <= F ? 0.42 * x - m : x <= H ? 0.45 * x - n : 0.47 * x - q); }
  const C = c2((k1 * yE + 1400) * yE), m1 = c2(0.42 * D - ((k2 * zD + 2397) * zD + C)), m2 = c2(m1 + 0.03 * F), m3 = c2(m2 + 0.02 * H);
  return Math.max(0, Math.floor(x <= E ? (k1 * y + 1400) * y : x <= D ? (k2 * z + 2397) * z + C : x <= F ? 0.42 * x - m1 : x <= H ? 0.45 * x - m2 : 0.47 * x - m3)); }
const steuer = (zvE, w) => tarif(Math.floor(Math.max(0, zvE) / 100) * 100, w); /* vereinfacht: auf volle 100 € abrunden, dann in der Tabelle ablesen */
/* Lohnsteuer, wie sie der Betrieb Monat für Monat abzieht (als würde das ganze Jahr so gearbeitet) */
const lohnFuer = (voll, monate, w) => Math.round(steuer(voll - w.pausch - w.sonder - Math.round(voll * 0.195 / 10) * 10, w) * monate / 12);
const BLAU = '#1565c0', GRUEN = '#2e7d32', ORANGE = '#c2570c', ROT = '#c62828', GRAU = '#64748b';
const f = v => Math.round(v * 10) / 10, esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const fe = (x, y, s, g, c, o = {}) => `<text x="${f(x)}" y="${f(y)}" font-size="${g}" fill="${c}" dominant-baseline="central"${o.m ? ' text-anchor="middle"' : o.e ? ' text-anchor="end"' : ''}${o.b ? ' font-weight="700"' : ''}><tspan>${esc(s)}</tspan></text>`;
const ka = (x, y, w, h, fu, st = 'none', sw = 2, r = 8, e = '') => `<rect x="${f(x)}" y="${f(y)}" width="${f(w)}" height="${f(h)}" rx="${r}" fill="${fu}" stroke="${st}" stroke-width="${sw}" ${e}/>`;
const li = (x1, y1, x2, y2, c, w = 1.5, e = '') => `<line x1="${f(x1)}" y1="${f(y1)}" x2="${f(x2)}" y2="${f(y2)}" stroke="${c}" stroke-width="${w}" ${e}/>`;
const ganz = v => Math.round(v).toLocaleString('de-DE').replace(/\./g, '\u00a0'), euro = v => ganz(v) + '\u00a0€';
const komma = v => Number.isInteger(+v) ? String(v) : (+v).toFixed(2).replace('.', ',');
const num = s => { const v = parseFloat(String(s == null ? '' : s).replace(/[\s€]/g, '').replace(/\.(?=\d{3}(\D|$))/g, '').replace(',', '.')); return isFinite(v) && v > 0 ? v : 0; };
const wahl = a => a[Math.floor(Math.random() * a.length)], zw = (a, b, s) => a + s * Math.floor(Math.random() * ((b - a) / s + 1));

function rechne(d) {
  const WERTE = werteVon(d), r = { brutto: Math.round(num(d.brutto)), fahrt: Math.round(num(d.km) * num(d.tage) * WERTE.km), home: Math.min(WERTE.homeMax, Math.round(num(d.home)) * WERTE.home), mittel: Math.round(num(d.mittel)) };
  r.wkSumme = r.fahrt + r.home + r.mittel; r.wk = Math.max(WERTE.pausch, r.wkSumme); r.arbeit = Math.max(0, r.brutto - r.wk); r.weitere = Math.round(num(d.weitere));
  r.vers = Math.round(num(d.vers)); r.spende = Math.max(WERTE.sonder, Math.round(num(d.spende))); r.zvE = Math.max(0, r.arbeit + r.weitere - r.vers - r.spende);
  r.est = steuer(r.zvE, WERTE); r.lohn = Math.round(num(d.lohn)); r.erg = r.lohn - r.est; return r;
}

/* ---------- Neue Fälle: ★ nur einen Teil des Jahres gearbeitet, Pauschbetrag genügt (Erstattung) · ★★ lange Wege, Arbeitsmittel, Spende · ★★★ zusätzlich Nebeneinkünfte (oft Nachzahlung) oder nur ein Teil des Jahres gearbeitet ---------- */
const NAMEN = ['Kim', 'Robin', 'Alex', 'Sascha', 'Charlie', 'Toni', 'Luca', 'Noa', 'Mika', 'Jona'];
const BERUFE = [['Pflege', 32000, 42000], ['Tischlerei', 28000, 38000], ['Kfz-Werkstatt', 29000, 39000], ['Einzelhandel', 25000, 33000], ['Büro', 28000, 40000], ['Bäckerei', 25000, 33000], ['Elektrobetrieb', 30000, 42000], ['Hotel', 24000, 32000], ['Lager', 27000, 34000], ['Malerbetrieb', 27000, 36000]];
function fall(niveau, w) {
  const [b, von, bis] = wahl(BERUFE), teil = niveau === '1' || (niveau === '3' && Math.random() < 0.3), voll = zw(von, bis, 100), monate = teil ? wahl([5, 6, 7, 8]) : 12, brutto = Math.round(voll * monate / 12 / 100) * 100;
  const vers = Math.round(brutto * 0.195 / 10) * 10, buero = b === 'Büro', d = { voll: String(voll), name: wahl(NAMEN), beruf: b, monate: String(monate), brutto, vers, spende: 0, weitere: 0, home: 0, mittel: 0 };
  d.tage = teil ? 100 : wahl([150, 200]);
  if (niveau === '1') { d.km = zw(2, 9, 1); d.mittel = wahl([0, 40, 60, 80, 120]); }
  else { d.km = zw(teil ? 28 : 18, 48, 1); d.mittel = zw(60, 480, 20); d.spende = wahl([0, 60, 100, 120, 150]); if (buero && !teil) { d.tage = 150; d.home = wahl([30, 40, 50]); } }
  if (niveau === '3' && !teil) d.weitere = zw(1200, 4800, 100);
  d.lohn = lohnFuer(voll, monate, w);
  for (const k of ['brutto', 'vers', 'spende', 'weitere', 'home', 'mittel', 'tage', 'km', 'lohn']) d[k] = String(d[k]);
  return d;
}

const START = { name: 'Kim', beruf: 'Tischlerei', monate: '12', brutto: '32000', voll: '32000', lohn: '', vers: '6240', km: '25', tage: '200', home: '0', mittel: '180', spende: '60', weitere: '0' };
START.lohn = String(lohnFuer(32000, 12, FASSUNGEN.geltend));
const z = (k, l) => ({ k, l, typ: 'text' });
B.wi_steuer = { name: 'Steuererklärung (vereinfacht)', gruppe: 'Gesellschaft', def: { ...START, niveau: '2', hilfe: true, leer: false, auf: [] },
  felder: [z('name', 'Name (erfunden)'), z('beruf', 'arbeitet in: …'), z('monate', 'Monate gearbeitet'), z('brutto', 'Bruttolohn im Jahr in €'), z('lohn', 'Schon gezahlte Lohnsteuer in €'), z('vers', 'Versicherungsbeiträge in €'), z('km', 'Weg zur Arbeit in km (eine Strecke)'), z('tage', 'Tage im Betrieb'), z('home', 'Tage im Homeoffice'), z('mittel', 'Arbeitsmittel, Fortbildung in €'), z('spende', 'Spenden in €'), z('weitere', 'Nebeneinkünfte in €'),
    { k: 'hilfe', l: 'Rechenhilfen zeigen', typ: 'check' }, { k: 'leer', l: 'Leeres Formular (ohne Fall)', typ: 'check' }],
  gen: (d, P) => {
    const W = 1240, w = werteVon(d), r = rechne(d), auf = new Set(d.auf || []), leer = !!d.leer, schueler = !!d.erarbeiten, teile = [], ton = c => c + (P.ink === '#1a1a1a' ? '14' : '40'); let s = '', leiste = '';
    s += fe(30, 42, 'Steuererklärung', 32, P.ink, { b: 1 }) + ['Werte ' + w.titel, 'vereinfacht, alleinstehend, ohne Kirchensteuer'].map((q, i) => { const m = T._mctx || (T._mctx = document.createElement('canvas').getContext('2d')); m.font = '17px "Segoe UI"'; return fe(296, 32 + i * 24, q, Math.min(17, Math.floor(17 * (leer ? 900 : 330) / m.measureText(q).width * 2) / 2), P.ink); }).join('');
    if (!leer) { const b = T.feldbau({}, P, W); b.kopf('', [['stufe', '★'.repeat(+d.niveau || 2)], ['neu', 'Neue Zahlen'], ...(schueler ? [] : [['l_alle', auf.size ? 'Verdecken' : 'Alle Lösungen', 1]])], 18); leiste = '<g class="leiste">' + b.s + '</g>'; teile.push(...b.teile); }
    /* Unterlagen */
    const karte = (y, titel, zeilen, c) => { const h = 40 + zeilen.length * 31; s += ka(20, y, 440, h, P.papier, c, 2) + ka(20, y, 440, 32, c) + fe(34, y + 17, titel, 19, '#fff', { b: 1 });
      zeilen.forEach(([n, w], i) => { const yy = y + 51 + i * 31; s += fe(34, yy, n, 19, P.ink) + (leer ? li(320, yy + 11, 446, yy + 11, GRAU, 1.5, 'stroke-dasharray="5 5"') : fe(446, yy, w, 20, P.ink, { e: 1, b: 1 })); }); return y + h + 12; };
    let y = 84; const mon = Math.round(num(d.monate)) || 12;
    s += leer ? fe(24, y + 14, 'Unterlagen von', 21, P.ink, { b: 1 }) + li(190, y + 26, 446, y + 26, GRAU, 1.5, 'stroke-dasharray="5 5"') : fe(24, y + 14, `Unterlagen von ${d.name} (${d.beruf})`, 21, P.ink, { b: 1 }); y += 38;
    y = karte(y, 'Bescheinigung vom Betrieb', [['Bruttolohn' + (leer || mon === 12 ? '' : ` (${mon} Monate)`), euro(r.brutto)], ['einbehaltene Lohnsteuer', euro(r.lohn)], ['Versicherungsbeiträge', euro(r.vers)]], BLAU);
    y = karte(y, 'Arbeitsweg und Homeoffice', [['eine Strecke', T.zahl ? T.zahl(num(d.km), 1) + ' km' : num(d.km) + ' km'], ['Tage im Betrieb', ganz(num(d.tage))], ['Tage im Homeoffice', ganz(num(d.home))]], ORANGE);
    y = karte(y, 'Belege und Quittungen', [['Arbeitsmittel, Fortbildung', euro(r.mittel)], ['Spenden', euro(num(d.spende))], ['Nebeneinkünfte', euro(r.weitere)]], GRUEN);
    /* Auszug Steuertabelle: 5 Zeilen, die richtige steht je nach Fall an anderer Stelle */
    const stufe = Math.floor(r.zvE / 100) * 100, pos = (r.brutto / 100 + num(d.km)) % 5 | 0, tab = leer ? [15000, 20000, 25000, 30000, 35000] : Array.from({ length: 5 }, (_, i) => Math.max(0, stufe - pos * 100) + i * 100);
    s += ka(20, y, 440, 32, GRAU) + fe(34, y + 17, 'Steuertabelle (Auszug)', 19, '#fff', { b: 1 }) + ka(20, y, 440, 222, 'none', GRAU, 2);
    s += fe(230, y + 49, 'zu versteuern', 18, P.ink, { e: 1, b: 1 }) + fe(430, y + 49, 'Einkommensteuer', 18, P.ink, { e: 1, b: 1 });
    tab.forEach((v, i) => { const yy = y + 78 + i * 27; s += li(34, yy - 14, 446, yy - 14, GRAU, 0.8) + fe(230, yy, euro(v), 19, P.ink, { e: 1 }) + fe(430, yy, euro(tarif(v, w)), 19, P.ink, { e: 1 }); });
    s += fe(34, y + 207, leer ? 'Werte dazwischen schätzen.' : 'Vorher auf volle 100 € abrunden.', 17, P.ink); const yL = y + 234;
    /* Formular */
    const X = 480, xE = schueler || leer ? 1040 : 930, bE = schueler || leer ? 180 : 146, xK = 1086, zh = 45; let yy = 84;
    s += ka(X, yy, W - 20 - X, 34, '#1f2937') + fe(X + 14, yy + 18, 'Formular', 20, '#fff', { b: 1 }) + fe(X + 118, yy + 18, schueler || leer ? '– Eintrag selbst schreiben' : '– Eintrag schreiben, ? antippen', 16, '#dbe6f3') + fe(xE + bE / 2, yy + 18, 'Eintrag', 18, '#fff', { m: 1, b: 1 }) + (schueler || leer ? '' : fe(xK + 67, yy + 18, 'Kontrolle', 18, '#fff', { m: 1, b: 1 })); yy += 38;
    const Z = [['brutto', '', 'Bruttolohn', '', BLAU], ['fahrt', '', 'Fahrten zur Arbeit', 'km · Tage · ' + komma(w.km) + ' €', ORANGE], ['home', '', 'Homeoffice', 'Tage · ' + komma(w.home) + ' €', ORANGE], ['mittel', '', 'Arbeitsmittel, Fortbildung', '', ORANGE], ['wkSumme', '', 'Summe Werbungskosten', 'Zeile 2 + 3 + 4', ORANGE],
      ['wk', '−', 'Werbungskosten', 'Zeile 5, mindestens ' + euro(w.pausch), ORANGE], ['arbeit', '=', 'Einkünfte aus Arbeit', 'Zeile 1 − 6', BLAU], ['weitere', '+', 'Nebeneinkünfte', '', GRUEN], ['vers', '−', 'Versicherungsbeiträge', '', GRUEN], ['spende', '−', 'Spenden', 'mindestens ' + euro(w.sonder), GRUEN],
      ['zvE', '=', 'Zu versteuern', 'Zeile 7 + 8 − 9 − 10', BLAU], ['est', '', 'Einkommensteuer', 'Steuertabelle', GRAU], ['lohn', '', 'Schon gezahlte Lohnsteuer', '', GRAU]];
    Z.forEach(([k, op, name, hilf, c], i) => { const fett = /^(arbeit|zvE)$/.test(k); s += ka(X, yy, W - 20 - X, zh - 4, ton(c), 'none', 0, 6) + ka(X, yy, 40, zh - 4, c, 'none', 0, 6) + fe(X + 20, yy + 21, i + 1, 19, '#fff', { m: 1, b: 1 }) + (op ? fe(X + 58, yy + 21, op, 24, P.ink, { m: 1, b: 1 }) : '') + fe(X + 76, yy + 21, name, 20, P.ink, { b: fett });
      if (hilf && d.hilfe !== false) s += fe(xE - 10, yy + 21, hilf, 16, P.ink, { e: 1 });
      s += ka(xE, yy + 3, bE, zh - 10, P.papier, GRAU, 1.5, 6);
      if (!schueler && !leer) { s += auf.has(k) ? fe(xK + 124, yy + 21, euro(r[k]), 20, P.ink, { e: 1, b: 1 }) : ka(xK + 6, yy + 5, 122, zh - 14, 'none', GRAU, 1.5, 6, 'stroke-dasharray="5 5"') + fe(xK + 67, yy + 21, '?', 20, P.ink, { m: 1, b: 1 }); teile.push({ id: k, x: xK, y: yy, w: 134, h: zh - 4 }); }
      yy += zh; });
    /* Ergebnis: größer als gezahlt oder kleiner? */
    yy += 6; const offen = auf.has('erg') && !schueler && !leer, plus = r.erg >= 0, cE = !offen ? '#1f2937' : plus ? GRUEN : ROT;
    s += ka(X, yy, W - 20 - X, 96, P.papier, cE, 3) + ka(X, yy, 40, 96, cE, 'none', 0, 6) + fe(X + 20, yy + 48, 14, 19, '#fff', { m: 1, b: 1 });
    s += fe(X + 56, yy + 26, d.hilfe !== false ? 'Ergebnis: Unterschied zwischen Zeile 12 und 13' : 'Ergebnis', 21, P.ink, { b: 1 });
    if (offen) s += fe(X + 56, yy + 66, r.erg === 0 ? 'genau richtig gezahlt: 0 €' : plus ? `↩ Erstattung: ${euro(r.erg)} kommen zurück.` : `↪ Nachzahlung: ${euro(-r.erg)} sind noch zu zahlen.`, 25, cE, { b: 1 });
    else [['Erstattung', X + 56], ['Nachzahlung', X + 236]].forEach(([n, x]) => { s += ka(x, yy + 54, 24, 24, P.papier, GRAU, 2, 4) + fe(x + 34, yy + 67, n, 20, P.ink); });
    if (!offen) s += ka(xE, yy + 46, bE, 40, P.papier, GRAU, 1.5, 6);
    if (!schueler && !leer) { if (!offen) s += ka(xK + 6, yy + 48, 122, 36, 'none', GRAU, 1.5, 6, 'stroke-dasharray="5 5"') + fe(xK + 67, yy + 67, '?', 20, P.ink, { m: 1, b: 1 }); teile.push({ id: 'erg', x: offen ? X + 44 : xK, y: yy + 40, w: offen ? W - 64 - X : 134, h: 56 }); }
    const H = Math.max(yL, yy + 96 + 20);
    return { w: W, h: H, teile, svg: T._svg.doc(W, H, ka(1, 1, W - 2, H - 2, P.papier, '#3a6d99', 2, 18) + s + leiste) };
  },
  tippen: (o, id) => T.bausteinAendern(o, { f: dd => { const n = T.stufeAus(id) || (id === 'neu' ? dd.niveau || '2' : null); if (n) return { d: id !== 'neu' && n === dd.niveau ? dd : { ...dd, ...fall(n, werteVon(dd)), niveau: n, leer: false, auf: [] } };
    if (id === 'l_alle') return { d: { ...dd, auf: (dd.auf || []).length ? [] : ALLE.slice() } }; const a = new Set(dd.auf || []); a.has(id) ? a.delete(id) : a.add(id); return { d: { ...dd, auf: [...a] } }; } }) };
B.wi_steuer.tippenAuswahl = true;
const ALLE = ['brutto', 'fahrt', 'home', 'mittel', 'wkSumme', 'wk', 'arbeit', 'weitere', 'vers', 'spende', 'zvE', 'est', 'lohn', 'erg'];
Object.defineProperty(B.wi_steuer.def, 'werte', { enumerable: true, get: () => ({ ...(T.opts && T.opts.steuerWerte || FASSUNGEN.geltend) }) }); /* zuletzt gewählte Werte für neue Vorlagen */
/* ⚙ Steuerwerte: Fassung wählen oder jeden Wert selbst ändern */
const WFELDER = [['g', 'Grundfreibetrag (bis dahin 0 € Steuer)', '€'], ['e2', 'Zweite Stufe beginnt nach', '€'], ['ab42', '42 % ab', '€'], ['ab45', '45 % ab', '€'], ['ab47', '47 % ab (0 = gibt es nicht)', '€'], ['pausch', 'Pauschbetrag für Werbungskosten', '€'], ['km', 'Entfernungspauschale je km', '€'], ['home', 'Homeoffice je Tag', '€'], ['homeMax', 'Homeoffice höchstens im Jahr', '€'], ['sonder', 'Pauschbetrag für Sonderausgaben', '€']];
function werteDialog(o) {
  const h = T.h, w = werteVon(o.d), ein = {}, titel = h('input', { type: 'text', class: 'feld', value: w.titel });
  const zeilen = WFELDER.map(([k, l, e]) => h('label', { style: { display: 'flex', alignItems: 'center', gap: '8px', textAlign: 'left', margin: '4px 0' } }, h('span', { style: { flex: 1 } }, l), ein[k] = h('input', { type: 'text', inputmode: 'decimal', class: 'feld', style: { width: '120px', height: '42px', textAlign: 'right' }, value: k === 'km' || k === 'home' ? komma(w[k]) : ganz(w[k]), oninput: () => { if (Object.values(FASSUNGEN).some(f => f.titel === titel.value)) titel.value = 'eigene Werte'; } }), e));
  const setze = f => { for (const [k] of WFELDER) ein[k].value = k === 'km' || k === 'home' ? komma(f[k]) : ganz(f[k]); titel.value = f.titel; };
  T.openDlg([h('h2', {}, '⚙ Steuerwerte'), h('div', { class: 'row', style: { gap: '8px', flexWrap: 'wrap' } }, h('button', { class: 'big', onclick: () => setze(FASSUNGEN.geltend) }, '2027: geltendes Recht'), h('button', { class: 'big', onclick: () => setze(FASSUNGEN.entwurf) }, '2027: Gesetzentwurf')),
    h('p', { class: 'hint' }, 'Stand 27.12.2026: Das Reformgesetz für 2027 ist noch nicht beschlossen, bis dahin gelten die bisherigen Beträge weiter. Die Werte gelten auch für neue Vorlagen.'),
    h('label', { class: 'fld' }, 'Bezeichnung oben auf dem Blatt', titel), h('div', { style: { display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(330px, 1fr))', columnGap: '24px' } }, ...zeilen),
    h('div', { class: 'acts' }, h('button', { class: 'big', onclick: T.closeDlg }, 'Abbrechen'), h('button', { class: 'big prim', onclick: () => {
      const n = { titel: titel.value.trim() || 'eigene Werte' }; for (const [k] of WFELDER) n[k] = num(ein[k].value);
      if (!(n.g < n.e2 && n.e2 < n.ab42 && (!n.ab45 || n.ab42 < n.ab45) && (!n.ab47 || (n.ab45 && n.ab45 < n.ab47)))) { T.toast('Die Stufen müssen von oben nach unten größer werden.', 4000); return; }
      T.opts.steuerWerte = n; T.saveOpts(); T.closeDlg();
      T.bausteinAendern(o, { f: dd => { const voll = num(dd.voll), mon = num(dd.monate) || 12, passt = voll && Math.round(voll * mon / 12 / 100) * 100 === num(dd.brutto) && num(dd.lohn) === lohnFuer(voll, mon, werteVon(dd)); return { d: { ...dd, werte: n, ...(passt ? { lohn: String(lohnFuer(voll, mon, n)) } : {}), auf: [] } }; } }); /* Lohnsteuer des Betriebs mitziehen, wenn sie nicht selbst eingetragen wurde */
    } }, 'Übernehmen'))]);
}
const neu = n => ({ l: '🎲 Neuer Fall ' + '★'.repeat(+n), f: dd => ({ d: { ...dd, ...fall(n, werteVon(dd)), niveau: n, leer: false, auf: [] } }) });
B.wi_steuer.schnell = d => [neu('1'), neu('2'), neu('3'), ...(d.leer ? [] : [{ l: (d.auf || []).length ? '🙈 Kontrolle verdecken' : '👁 Kontrolle aufdecken', f: dd => ({ d: { ...dd, auf: (dd.auf || []).length ? [] : ALLE.slice() } }) }]),
  { l: '💡 Rechenhilfen ein/aus', f: dd => ({ d: { ...dd, hilfe: dd.hilfe === false } }) }, { l: '🔢 Eigene Zahlen eingeben', aus: o => T.editObj(o) }, { l: '⚙ Steuerwerte ändern', aus: o => werteDialog(o) }, { l: '⬜ Leer / ausgefüllt', f: dd => ({ d: { ...dd, leer: !dd.leer, auf: [] } }) }];
KV['wi_steuer:leer'] = { name: 'Steuererklärung – leeres Formular', d: { leer: true } };
T.int.EINF_TEILE.Wirtschaft.push('wi_steuer', 'wi_steuer:leer');
T._steuer = { rechne, tarif, fall, FASSUNGEN }; /* für Prüfungen */
})();
