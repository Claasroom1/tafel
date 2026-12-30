// Tafel-App – 🦋 Achsensymmetrie (Mathe, Kl. 5/6): Erklärung, Animation und Übungsvorlage – gemeinsam für alle Versionen
//   🎬 Animation (Fenster): Figur an der Spiegelachse falten · Punkt für Punkt spiegeln (Senkrechte, gleicher Abstand) · verbinden · Merke
//   📘 Erklärtafeln (Baustein achserkl): Was ist achsensymmetrisch? · Punkt spiegeln · Figur spiegeln · Symmetrieachsen bei Figuren
//   ✏️ Übungsvorlage (Baustein achsvorlage): Karopapier mit Achse und Figur zum Spiegeln bzw. Achse finden, „👁 Lösung“ antippen
// Erreichbar: Einfügen › ➗ Mathe (Kacheln nach „Schrägbild“) und Mathe › 📘 Erklärungen › Geometrie.
// Geometrie: Kästchen-Koordinaten relativ zum Achsenmittelpunkt O (x nach rechts, y nach unten). Spiegeln an
//   senkrechter Achse (x,y)→(−x,y) · waagerechter (x,y)→(x,−y) · schräger Achse x+y=0 („/“) (x,y)→(−y,−x). Gitterpunkte bleiben Gitterpunkte.
'use strict';
(function () {
if (!T.BAUSTEINE || !T._svg) return;
const B = T.BAUSTEINE, NS = 'http://www.w3.org/2000/svg';
const f = v => Math.round(v * 10) / 10, esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const BLAU = '#1565c0', GRUEN = '#2e7d32', ROT = '#d32f2f', ORANGE = '#ef6c00', RAND = '#3a6d99', TINTE = '#1b1f2a', GRAU = '#64748b';
const U = 30, COLS = 30, ROWS = 20, X0 = 40, Y0 = 90, OX = X0 + COLS / 2 * U, OY = Y0 + ROWS / 2 * U, W = X0 * 2 + COLS * U, H = Y0 + ROWS * U + 24;
const txt = (x, y, s, size, col, extra = '') => `<text x="${f(x)}" y="${f(y)}" font-size="${size}" fill="${col}" dominant-baseline="central" font-family="Segoe UI, Arial, sans-serif" ${extra}>${esc(s)}</text>`;
const lin = (a, b, col, w, extra = '') => `<line x1="${f(a[0])}" y1="${f(a[1])}" x2="${f(b[0])}" y2="${f(b[1])}" stroke="${col}" stroke-width="${w}" stroke-linecap="round" ${extra}/>`;
const zug = (pts, col, w, extra = '') => `<polyline points="${pts.map(p => f(p[0]) + ',' + f(p[1])).join(' ')}" fill="none" stroke="${col}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round" ${extra}/>`;
const punkt = (p, col, r = 6) => `<circle cx="${f(p[0])}" cy="${f(p[1])}" r="${r}" fill="${col}"/>`;
const STRICH = 'stroke-dasharray="14 9"';

// ---------- Figuren (für die senkrechte Achse: links davon, x ≤ 0) ----------
// l: Linienzüge (offen oder geschlossen); e: Eckpunkte für „Punkt für Punkt“ (Reihenfolge = Beschriftung A, B, C …)
const FIGUREN = {
  haus: { name: '🏠 Haus', gross: true, l: [[[0, 6], [-5, 6], [-5, 0], [-7, 0], [0, -7]], [[-1, 6], [-1, 3], [0, 3]], [[-4, 1], [-2, 1], [-2, 3], [-4, 3], [-4, 1]]], e: [[-5, 6], [-5, 0], [-7, 0]] },
  tanne: { name: '🌲 Tanne', gross: true, l: [[[0, -8], [-3, -4], [-2, -4], [-5, 0], [-3, 0], [-7, 5], [-1, 5], [-1, 8], [0, 8]]], e: [[-3, -4], [-5, 0], [-7, 5], [-1, 8]] },
  rakete: { name: '🚀 Rakete', gross: true, l: [[[0, -9], [-2, -6], [-2, 4], [-5, 8], [-2, 7], [-1, 9], [0, 9]]], e: [[-2, -6], [-2, 4], [-5, 8], [-1, 9]] },
  schmetterling: { name: '🦋 Schmetterling', gross: true, l: [[[0, -3], [-4, -8], [-9, -6], [-8, -1], [-4, 0], [-8, 4], [-6, 8], [-2, 6], [0, 2]]], e: [[-4, -8], [-9, -6], [-8, -1], [-8, 4], [-6, 8]] },
  fahne: { name: '🚩 Fahne (mit Abstand)', l: [[[-3, 6], [-3, -6], [-9, -4], [-3, -2]]], e: [[-3, 6], [-3, -6], [-9, -4]] },
  dreieck: { name: '🔺 Dreieck (mit Abstand)', l: [[[-2, -5], [-9, -1], [-4, 4], [-2, -5]]], e: [[-2, -5], [-9, -1], [-4, 4]] },
  punkte: { name: '• Punkte A, B, C, D', l: [], e: [[-3, -6], [-8, -2], [-5, 3], [-1, 7]] } };
const ACHSEN = [['senkrecht', '│ senkrecht'], ['waagerecht', '─ waagerecht'], ['schraeg', '╱ schräg']];
const SPIEGEL = { senkrecht: ([x, y]) => [-x, y], waagerecht: ([x, y]) => [x, -y], schraeg: ([x, y]) => [-y, -x] };
const LAGE = { senkrecht: ([x, y]) => [x, y], waagerecht: ([x, y]) => [y, x], schraeg: ([x, y]) => [x - y, x + y] }; /* Figur aus der „senkrechten“ Fassung auf die andere Achse legen (Gitter bleibt Gitter) */
// Figur für eine Achse: Lage + bei „schräg“ entlang der Achse so verschieben, dass Bild und Original mittig liegen; null = passt nicht aufs Blatt
function szene(figK, achse) {
  const F = FIGUREN[figK] || FIGUREN.haus, L = LAGE[achse] || LAGE.senkrecht, S = SPIEGEL[achse] || SPIEGEL.senkrecht;
  let lin0 = F.l.map(z => z.map(L)), ecken = F.e.map(L);
  if (achse === 'schraeg') { /* Verschiebung um s·(1,−1) liegt auf der Achse x+y=0 */
    const alle = lin0.flat().concat(ecken); const ys = alle.flatMap(p => [p[1], S(p)[1]]); const s = Math.round((Math.max(...ys) + Math.min(...ys)) / 2);
    const v = p => [p[0] + s, p[1] - s]; lin0 = lin0.map(z => z.map(v)); ecken = ecken.map(v); }
  const alle = lin0.flat().concat(ecken).flatMap(p => [p, S(p)]);
  if (alle.some(([x, y]) => Math.abs(x) > COLS / 2 || Math.abs(y) > ROWS / 2)) return null;
  return { orig: lin0, bild: lin0.map(z => z.map(S)), ecken: ecken.map(p => ({ p, q: S(p) })), S, achse };
}
const passtFig = achse => Object.keys(FIGUREN).filter(k => szene(k, achse) && !(achse === 'schraeg' && FIGUREN[k].gross)); /* schräg: große Figuren würden um √2 gestreckt – nur die kleinen */
const px = ([x, y]) => [OX + x * U, OY + y * U];
const achsenEnden = a => a === 'waagerecht' ? [[-COLS / 2, 0], [COLS / 2, 0]] : a === 'schraeg' ? [[-ROWS / 2, ROWS / 2], [ROWS / 2, -ROWS / 2]] : [[0, -ROWS / 2], [0, ROWS / 2]];
const fuss = (a, [x, y]) => a === 'waagerecht' ? [x, 0] : a === 'schraeg' ? [(x - y) / 2, (y - x) / 2] : [0, y]; /* Lotfußpunkt auf der Achse */
const halbe = v => { const g = Math.floor(v + 1e-9), r = v - g; return r > 0.25 && r < 0.75 ? (g ? g + '½' : '½') : String(Math.round(v)); };
const abstandText = (a, p) => { const d = a === 'waagerecht' ? Math.abs(p[1]) : a === 'schraeg' ? Math.abs(p[0] + p[1]) / 2 : Math.abs(p[0]);
  return a === 'schraeg' ? halbe(d) + (d === 1 ? ' Kästchen-Diagonale' : ' Kästchen-Diagonalen') : halbe(d) + (d === 1 ? ' Kästchen' : ' Kästchen'); };
const NAMEN = 'ABCDEFGH';
const karo = (x0 = X0, y0 = Y0, cols = COLS, rows = ROWS, u = U) => { let s = `<rect x="${x0}" y="${y0}" width="${cols * u}" height="${rows * u}" fill="#fbfdff" stroke="#c9d8e8" stroke-width="1.5"/>`;
  for (let i = 1; i < cols; i++) s += `<line x1="${x0 + i * u}" y1="${y0}" x2="${x0 + i * u}" y2="${y0 + rows * u}" stroke="#bcd3ea" stroke-width="1"/>`;
  for (let j = 1; j < rows; j++) s += `<line x1="${x0}" y1="${y0 + j * u}" x2="${x0 + cols * u}" y2="${y0 + j * u}" stroke="#bcd3ea" stroke-width="1"/>`; return s; };
const winkelZeichen = (a, fussPx, groesse = 14) => { /* rechter Winkel am Lotfußpunkt: kleines Quadrat + Punkt */
  const e = a === 'waagerecht' ? [1, 0] : a === 'schraeg' ? [Math.SQRT1_2, -Math.SQRT1_2] : [0, 1], n = a === 'waagerecht' ? [0, -1] : a === 'schraeg' ? [-Math.SQRT1_2, -Math.SQRT1_2] : [-1, 0];
  const [x, y] = fussPx, g = groesse, p1 = [x + e[0] * g, y + e[1] * g], p2 = [x + e[0] * g + n[0] * g, y + e[1] * g + n[1] * g], p3 = [x + n[0] * g, y + n[1] * g];
  return zug([p1, p2, p3], ORANGE, 2.5) + punkt([x + (e[0] + n[0]) * g * 0.5, y + (e[1] + n[1]) * g * 0.5], ORANGE, 2.6); };
const flaeche2 = pts => pts.reduce((s, p, i) => { const q = pts[(i + 1) % pts.length]; return s + p[0] * q[1] - q[0] * p[1]; }, 0); /* > 0: im Uhrzeigersinn (y nach unten) */

// ================= ✏️ Übungsvorlage =================
const STUFE_A = ['senkrecht', 'waagerecht', 'schraeg']; /* ★ senkrechte, ★★ waagerechte, ★★★ schräge Achse */
B.achsvorlage = { name: 'Achsensymmetrie üben', gruppe: 'Mathe',
  def: { aufgabe: 'spiegeln', figur: 'haus', achse: 'senkrecht', loesung: false, namen: true },
  felder: [{ k: 'aufgabe', l: 'Aufgabe', typ: 'auswahl', opts: [['spiegeln', 'Figur an der Achse spiegeln'], ['achse', 'Symmetrieachse einzeichnen']] },
    { k: 'figur', l: 'Figur', typ: 'auswahl', opts: Object.entries(FIGUREN).map(([k, F]) => [k, F.name]) },
    { k: 'achse', l: 'Achse', typ: 'auswahl', opts: ACHSEN }, { k: 'namen', l: 'Eckpunkte beschriften (A, B, C …)', typ: 'check' }, { k: 'loesung', l: 'Lösung zeigen', typ: 'check' }],
  gen: d => {
    const achse = ACHSEN.some(a => a[0] === d.achse) ? d.achse : 'senkrecht', sz = szene(passtFig(achse).includes(d.figur) ? d.figur : passtFig(achse)[0], achse), finden = d.aufgabe === 'achse';
    const [a0, a1] = achsenEnden(achse).map(px), teile = [];
    let s = `<rect x="1" y="1" width="${W - 2}" height="${H - 2}" rx="18" fill="#ffffff" stroke="${RAND}" stroke-width="2"/>`;
    s += karo(); /* Überschrift und Knöpfe kommen unten dazu */
    const ZIEL = finden ? null : lin(a0, a1, ROT, 4, STRICH);
    if (ZIEL) s += ZIEL;
    for (const z of sz.orig) s += zug(z.map(px), BLAU, 4.5);
    if (finden) for (const z of sz.bild) s += zug(z.map(px), BLAU, 4.5); /* ganze symmetrische Figur, Achse gesucht */
    const zeigeNamen = d.namen !== false || d.figur === 'punkte';
    sz.ecken.forEach(({ p, q }, i) => { s += punkt(px(p), BLAU, d.figur === 'punkte' ? 7 : 5); if (zeigeNamen) s += namenAn(px(p), NAMEN[i], BLAU, achse, p);
      if (finden) { s += punkt(px(q), BLAU, 5); if (zeigeNamen) s += namenAn(px(q), NAMEN[i] + '′', BLAU, achse, q); } });
    if (d.loesung) {
      if (finden) s += lin(a0, a1, GRUEN, 4, STRICH);
      else { for (const z of sz.bild) s += zug(z.map(px), GRUEN, 4, 'stroke-dasharray="10 7"');
        sz.ecken.forEach(({ q }, i) => { s += punkt(px(q), GRUEN, 5); if (zeigeNamen) s += namenAn(px(q), NAMEN[i] + '′', GRUEN, achse, q); }); } }
    /* dieselbe Leiste wie bei allen Aufgaben: Sterne = Lage der Achse, Neue Aufgabe, Lösungen (Selbstprüfung, deshalb auch in der Schüler-Version) */
    const b = T.feldbau({}, T.palette(false), W); b.kopf(finden ? 'Zeichne die Symmetrieachse ein.' : 'Spiegle die Figur an der roten Achse.', [['stufe', '★'.repeat(STUFE_A.indexOf(achse) + 1)], ['neu', 'Neue Aufgabe'], ['loes', d.loesung ? 'Verdecken' : 'Alle Lösungen', 1]]);
    s += b.s; teile.push(...b.teile);
    return { svg: T._svg.doc(W, H, s), w: W, h: H, teile };
  } };
const neueFigur = (dd, achse) => { const ks = passtFig(achse), l = ks.filter(k => k !== dd.figur); return { ...dd, achse, figur: l.length ? T.zufallAus(l) : ks[0], loesung: false }; };
B.achsvorlage.tippen = (o, id) => T.bausteinAendern(o, { f: dd => { const s = T.stufeAus(id || ''); return { d: s ? (STUFE_A[s - 1] === dd.achse ? dd : neueFigur(dd, STUFE_A[s - 1])) : id === 'neu' ? neueFigur(dd, STUFE_A.includes(dd.achse) ? dd.achse : 'senkrecht') : { ...dd, loesung: !dd.loesung } }; } });
B.achsvorlage.schnell = d => [
  { l: d.loesung ? '🙈 Lösung weg' : '👁 Lösung zeigen', f: dd => ({ d: { ...dd, loesung: !dd.loesung } }) },
  { l: '🔀 Andere Figur', f: dd => { const ks = passtFig(dd.achse || 'senkrecht'), i = ks.indexOf(dd.figur); return { d: { ...dd, figur: ks[(i + 1) % ks.length], loesung: false } }; } },
  { l: '🔄 Andere Achse', f: dd => { const i = ACHSEN.findIndex(a => a[0] === (dd.achse || 'senkrecht')), a = ACHSEN[(i + 1) % ACHSEN.length][0], ks = passtFig(a); return { d: { ...dd, achse: a, figur: ks.includes(dd.figur) ? dd.figur : ks[0], loesung: false } }; } },
  { l: d.aufgabe === 'achse' ? '🪞 Aufgabe: spiegeln' : '📏 Aufgabe: Achse finden', f: dd => ({ d: { ...dd, aufgabe: dd.aufgabe === 'achse' ? 'spiegeln' : 'achse', loesung: false } }) }];
function namenAn([x, y], n, col, achse, p) { /* Beschriftung vom Punkt weg nach außen (weg von der Achse) */
  const v = achse === 'waagerecht' ? [0, Math.sign(p[1]) || -1] : achse === 'schraeg' ? [Math.sign(p[0] + p[1]) || -1, Math.sign(p[0] + p[1]) || -1] : [Math.sign(p[0]) || -1, 0], l = Math.hypot(...v) || 1;
  return txt(x + v[0] / l * 22, y + v[1] / l * 22 - (achse === 'waagerecht' ? 0 : 12), n, 22, col, 'text-anchor="middle" font-weight="700"'); }

// ================= 📘 Erklärtafeln =================
const TW = 1000;
const umbruch = (s, max) => { const z = []; let a = ''; for (const w of String(s).split(' ')) { if (a && (a + ' ' + w).length > max) { z.push(a); a = '    ' + w; } else a = a ? a + ' ' + w : w; } if (a) z.push(a); return z; };
const tafel = (titel, bild, zeilen0, merke0, top = 560) => {
  const zeilen = zeilen0.flatMap(z => umbruch(z, 74)), merke = merke0 && merke0.flatMap(z => umbruch(z, 74).map((x, i) => i ? x.trim() : x));
  const zh = 38, mh = merke ? 30 + merke.length * 34 : 0, HH = top + zeilen.length * zh + (merke ? mh + 26 : 0) + 18;
  let s = `<rect x="1" y="1" width="${TW - 2}" height="${HH - 2}" rx="18" fill="#ffffff" stroke="${RAND}" stroke-width="2"/>` + txt(30, 40, '🦋 Achsensymmetrie: ' + titel, 32, TINTE, 'font-weight="700"') + bild;
  zeilen.forEach((z, i) => { s += txt(30, top + i * zh, z, 23, TINTE); });
  if (merke) { const y = top + zeilen.length * zh + 8;
    s += `<rect x="20" y="${y}" width="${TW - 40}" height="${mh}" rx="14" fill="#fff8e1" stroke="${ORANGE}" stroke-width="2"/>` + txt(36, y + 24, '💡 Merke', 22, '#b45309', 'font-weight="700"');
    merke.forEach((m, i) => { s += txt(150, y + 24 + i * 34, m, 22, TINTE); }); }
  return { svg: T._svg.doc(TW, HH, s), w: TW, h: HH };
};
// kleines Karo-Feld für Tafeln: Mittelpunkt (cx, cy), u Pixel je Kästchen
const feld = (cx, cy, cols, rows, u) => ({ k: karo(cx - cols / 2 * u, cy - rows / 2 * u, cols, rows, u), p: ([x, y]) => [cx + x * u, cy + y * u] });
const ERKL = {
  was: () => { /* links: Haus (symmetrisch, gefaltet gedacht), Mitte: Tanne, rechts: Fahne ✗ */
    let s = ''; const bsp = [['haus', 190, true], ['tanne', 500, true], ['fahne', 810, false]];
    for (const [k, cx, ja] of bsp) { const F = feld(cx, 300, 16, 20, 18), sz = szene(k, 'senkrecht');
      s += F.k; if (ja) { for (const z of sz.orig.concat(sz.bild)) s += zug(z.map(F.p), BLAU, 4); s += lin(F.p([0, -10]), F.p([0, 10]), ROT, 4, STRICH); }
      else for (const z of sz.orig) s += zug(z.map(([x, y]) => F.p([x + 6, y])), BLAU, 4); /* Fahne mittig – egal wo man faltet, die Hälften passen nicht aufeinander */
      s += txt(cx, 525, ja ? '✓ achsensymmetrisch' : '✗ nicht achsensymmetrisch', 22, ja ? GRUEN : ROT, 'text-anchor="middle" font-weight="700"'); }
    return tafel('Was ist das?', s, [
      'Faltet man eine achsensymmetrische Figur entlang der roten Linie, liegen beide Hälften genau aufeinander.',
      'Die Faltlinie heißt Symmetrieachse. Beispiele im Alltag: Schmetterling, Blatt, Gesicht, viele Buchstaben.'],
      ['Eine Figur ist achsensymmetrisch, wenn sie eine Symmetrieachse hat:', 'Die eine Hälfte ist das Spiegelbild der anderen.']); },
  punkt: () => { const F = feld(500, 300, 30, 16, 30), P = [-4, -2], Q = [4, -2], Fu = [0, -2];
    let s = F.k + lin(F.p([0, -8]), F.p([0, 8]), ROT, 4, STRICH) + txt(F.p([0, 7.4])[0] + 14, F.p([0, 7.4])[1], 'Spiegelachse', 20, ROT, 'font-weight="700"');
    s += lin(F.p(P), F.p(Q), ORANGE, 3, 'stroke-dasharray="8 6"') + winkelZeichen('senkrecht', F.p(Fu), 16);
    s += punkt(F.p(P), BLAU, 8) + txt(F.p(P)[0] - 26, F.p(P)[1] - 4, 'P', 28, BLAU, 'font-weight="700"') + punkt(F.p(Q), GRUEN, 8) + txt(F.p(Q)[0] + 26, F.p(Q)[1] - 4, 'P′', 28, GRUEN, 'font-weight="700"');
    s += txt((F.p(P)[0] + F.p(Fu)[0]) / 2, F.p(P)[1] - 26, '4 Kästchen', 20, ORANGE, 'text-anchor="middle" font-weight="700"') + txt((F.p(Q)[0] + F.p(Fu)[0]) / 2, F.p(P)[1] - 26, '4 Kästchen', 20, ORANGE, 'text-anchor="middle" font-weight="700"');
    /* Punkt auf der Achse */ s += punkt(F.p([0, 4]), TINTE, 7) + txt(F.p([0, 4])[0] + 18, F.p([0, 4])[1], 'R = R′', 22, TINTE, 'font-weight="700"');
    return tafel('Einen Punkt spiegeln', s, [
      '1. Durch P eine Senkrechte zur Achse zeichnen (Geodreieck: Mittellinie auf die Achse, lange Kante durch P).',
      '2. Den Abstand von P zur Achse messen (hier 4 Kästchen = 2 cm).',
      '3. Denselben Abstand auf der anderen Seite abtragen – dort liegt der Bildpunkt P′.'],
      ['P und P′ liegen auf einer Senkrechten zur Achse und sind gleich weit von ihr entfernt.', 'Ein Punkt auf der Achse bleibt, wo er ist (R = R′).']); },
  figur: () => { const F = feld(500, 300, 30, 16, 30), sz = szene('dreieck', 'senkrecht');
    let s = F.k + lin(F.p([0, -8]), F.p([0, 8]), ROT, 4, STRICH);
    sz.ecken.forEach(({ p, q }) => { s += lin(F.p(p), F.p(q), ORANGE, 2.5, 'stroke-dasharray="8 6"') + winkelZeichen('senkrecht', F.p([0, p[1]]), 12); });
    s += zug(sz.orig[0].map(F.p), BLAU, 4.5) + zug(sz.bild[0].map(F.p), GRUEN, 4.5);
    sz.ecken.forEach(({ p, q }, i) => { s += punkt(F.p(p), BLAU, 6) + txt(F.p(p)[0] - 22, F.p(p)[1] - 14, NAMEN[i], 24, BLAU, 'font-weight="700" text-anchor="middle"') + punkt(F.p(q), GRUEN, 6) + txt(F.p(q)[0] + 24, F.p(q)[1] - 14, NAMEN[i] + '′', 24, GRUEN, 'font-weight="700" text-anchor="middle"'); });
    const o = flaeche2(sz.ecken.map(e => e.p)) > 0 ? ['im Uhrzeigersinn', 'gegen den Uhrzeigersinn'] : ['gegen den Uhrzeigersinn', 'im Uhrzeigersinn'];
    return tafel('Eine Figur spiegeln', s, [
      '1. Alle Eckpunkte einzeln spiegeln: A → A′, B → B′, C → C′ (Senkrechte, gleicher Abstand).',
      '2. Die Bildpunkte in derselben Reihenfolge verbinden – fertig ist das Spiegelbild.',
      `Umlaufsinn: A → B → C läuft ${o[0]}, A′ → B′ → C′ ${o[1]}.`],
      ['Original und Bild sind deckungsgleich: gleich lange Seiten, gleich große Winkel.', 'Nur der Umlaufsinn kehrt sich um.']); },
  achsen: () => { /* 8 Figuren mit allen Symmetrieachsen */
    const Z = [], c = (i) => [130 + (i % 4) * 245, i < 4 ? 168 : 402], achse = (cx, cy, w, r) => { const a = w * Math.PI / 180; return lin([cx - Math.cos(a) * r, cy - Math.sin(a) * r], [cx + Math.cos(a) * r, cy + Math.sin(a) * r], ROT, 3, 'stroke-dasharray="9 6"'); };
    const form = (pts, cx, cy) => `<polygon points="${pts.map(([x, y]) => f(cx + x) + ',' + f(cy + y)).join(' ')}" fill="#e3f2fd" stroke="${BLAU}" stroke-width="3.5" stroke-linejoin="round"/>`;
    const FS = [
      ['Quadrat', '4 Achsen', (x, y) => form([[-60, -60], [60, -60], [60, 60], [-60, 60]], x, y) + [0, 45, 90, 135].map(w => achse(x, y, w, 92)).join('')],
      ['Rechteck', '2 Achsen', (x, y) => form([[-85, -48], [85, -48], [85, 48], [-85, 48]], x, y) + achse(x, y, 0, 105) + achse(x, y, 90, 70)],
      ['Raute', '2 Achsen', (x, y) => form([[0, -75], [55, 0], [0, 75], [-55, 0]], x, y) + achse(x, y, 0, 80) + achse(x, y, 90, 92)],
      ['Drachenviereck', '1 Achse', (x, y) => form([[0, -80], [55, -25], [0, 75], [-55, -25]], x, y) + achse(x, y, 90, 96)],
      ['gleichschenkliges Trapez', '1 Achse', (x, y) => form([[-45, -50], [45, -50], [90, 50], [-90, 50]], x, y) + achse(x, y, 90, 74)],
      ['Parallelogramm', 'keine Achse', (x, y) => form([[-55, -50], [95, -50], [55, 50], [-95, 50]], x, y)],
      ['gleichseitiges Dreieck', '3 Achsen', (x, y) => { const r = 72, P = [0, 1, 2].map(i => [Math.cos(-Math.PI / 2 + i * 2 * Math.PI / 3) * r, Math.sin(-Math.PI / 2 + i * 2 * Math.PI / 3) * r + 12]);
        return form(P, x, y) + P.map(([px2, py]) => { const w = Math.atan2(py - 12, px2) * 180 / Math.PI; return achse(x, y + 12, w, 86); }).join(''); }],
      ['Kreis', 'unendlich viele', (x, y) => `<circle cx="${x}" cy="${y}" r="62" fill="#e3f2fd" stroke="${BLAU}" stroke-width="3.5"/>` + [0, 30, 60, 90, 120, 150].map(w => achse(x, y, w, 78)).join('')]];
    let s = ''; FS.forEach(([n, a, zeichne], i) => { const [x, y] = c(i); s += zeichne(x, y) + txt(x, y + 118, n, 21, TINTE, 'text-anchor="middle" font-weight="700"') + txt(x, y + 144, a, 20, a === 'keine Achse' ? ROT : GRUEN, 'text-anchor="middle" font-weight="700"'); });
    Z.push('Symmetrieachsen findet man durch Falten: Liegen beide Hälften genau aufeinander, ist die Faltlinie eine Achse.');
    return tafel('Symmetrieachsen bei Figuren', s, Z, ['Eine Figur kann keine, eine oder mehrere Symmetrieachsen haben.', 'Das Parallelogramm hat keine – es ist aber punktsymmetrisch.'], 590); } };
const THEMEN = [['was', 'Was ist achsensymmetrisch?'], ['punkt', 'Einen Punkt spiegeln'], ['figur', 'Eine Figur spiegeln'], ['achsen', 'Symmetrieachsen bei Figuren']];
B.achserkl = { name: 'Achsensymmetrie erklärt', gruppe: 'Mathe', def: { thema: 'was' }, felder: [{ k: 'thema', l: 'Tafel', typ: 'auswahl', opts: THEMEN }],
  gen: d => (ERKL[d.thema] || ERKL.was)() };

// ================= Auswahl-Menü =================
T.achsErklMenue = () => {
  const h = T.h, bild = (k, d) => 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(T.genObj(k, d, false).svg);
  const setze = (k, d) => { T.closeDlg(); const g = T.genObj(k, d, false), r = T.viewRect(), fz = Math.min(1, (r.x1 - r.x0) * 0.8 / g.w, (r.y1 - r.y0) * 0.8 / g.h), [cx, cy] = T.viewCenter();
    T.snap(); T.addItem({ t: 'o', id: T.uid(), k, d, x: cx - g.w * fz / 2, y: cy - g.h * fz / 2, w: g.w * fz, h: g.h * fz, r: 0 }); T.render(); };
  const alle = () => { T.closeDlg(); T.snap(); const S = T.S, start = S.page + 1;
    THEMEN.forEach(([k, l], i) => { const g = T.genObj('achserkl', { thema: k }, false), np = { ...T.newPage('weiss'), titel: 'Achsensymmetrie: ' + l };
      np.items.push({ t: 'o', id: T.uid(), k: 'achserkl', d: { thema: k }, x: 40, y: 30, w: g.w, h: g.h, r: 0 }); S.board.pages.splice(start + i, 0, np); });
    T.gotoPage(start); T.toast(THEMEN.length + ' Seiten zur Achsensymmetrie eingefügt – mit ◀ ▶ blättern.', 3000); };
  const UEB = [['spiegeln', 'haus', 'senkrecht', 'Haus spiegeln'], ['spiegeln', 'fahne', 'senkrecht', 'Fahne (mit Abstand)'], ['spiegeln', 'punkte', 'waagerecht', 'Punkte – waagerechte Achse'], ['spiegeln', 'dreieck', 'schraeg', 'Dreieck – schräge Achse'], ['achse', 'tanne', 'senkrecht', 'Achse finden']];
  T.openDlg([h('h2', {}, '🦋 Achsensymmetrie'),
    h('div', { class: 'row', style: { gap: '8px', margin: '4px 0 10px' } }, h('button', { class: 'big prim', onclick: () => { T.closeDlg(); T.achsAnim(); } }, '🎬 Animation starten'),
      h('span', { class: 'hint', style: { flex: 1 } }, 'Falten, Punkt für Punkt spiegeln, verbinden – Schritt für Schritt mit „Weiter ▶“.')),
    h('h3', {}, '📘 Erklärtafeln'), h('div', { class: 'tiles' }, ...THEMEN.map(([k, l]) => h('button', { class: 'tile', onclick: () => setze('achserkl', { thema: k }) }, h('img', { src: bild('achserkl', { thema: k }), alt: '' }), l))),
    h('h3', {}, '✏️ Zum Üben an der Tafel (Lösung antippen)'), h('div', { class: 'tiles' }, ...UEB.map(([aufgabe, figur, achse, l]) => { const d = { ...B.achsvorlage.def, aufgabe, figur, achse };
      return h('button', { class: 'tile', onclick: () => setze('achsvorlage', d) }, h('img', { src: bild('achsvorlage', d), alt: '' }), l); })),
    h('p', { class: 'hint' }, 'Übung antippen › ☰: andere Figur, andere Achse, „Achse finden“ – mit „✏️ Bearbeiten“ alles einzeln wählbar.'),
    h('div', { class: 'acts' }, h('button', { class: 'big', onclick: T.closeDlg }, 'Schließen'), T.tafelnAufEineSeite ? h('button', { class: 'big', onclick: () => T.tafelnAufEineSeite('achserkl', THEMEN.map(([k]) => ({ thema: k }))) }, '📜 Alle Tafeln auf eine Seite') : '', h('button', { class: 'big prim', onclick: alle }, '📄 Alle Tafeln auf neue Seiten'))]);
};

// ================= 🎬 Animation =================
const sEl = (tag, attr, inhalt) => { const e = document.createElementNS(NS, tag); for (const [k, v] of Object.entries(attr || {})) e.setAttribute(k, v); if (inhalt != null) e.textContent = inhalt; return e; };
const warte = ms => new Promise(r => setTimeout(r, ms));
T.achsAnim = (start = {}) => {
  const h = T.h; let fig = start.figur || 'haus', achse = start.achse || 'senkrecht', schritt = 0, laeuft = false, stopp = 0;
  const wFig = h('select', { class: 'feld', title: 'Figur' }), wAchse = h('select', { class: 'feld', title: 'Achse' }, ...ACHSEN.map(([k, l]) => h('option', { value: k }, l)));
  const tempo = h('select', { class: 'feld', title: 'Tempo' }, h('option', { value: '1.6' }, 'langsam'), h('option', { value: '1' }, 'normal'), h('option', { value: '0.6' }, 'schnell')); tempo.value = '1';
  const weiter = h('button', { class: 'big prim' }, 'Weiter ▶'), alles = h('button', { class: 'big' }, '▶▶ Alles'), neu = h('button', { class: 'big' }, '↺ Neu'), ueben = h('button', { class: 'big', title: 'Dieselbe Figur als Übung auf die Tafel' }, '✏️ Als Übung');
  const info = h('div', { class: 'as-info' }), svg = sEl('svg', { viewBox: `0 0 ${W} ${H}`, width: W, height: H, class: 'as-svg' });
  const wrap = h('div', { class: 'as-wrap' }, svg);
  const w = T.widget('🦋 Achsensymmetrie – animiert', [h('div', { class: 'row', style: { gap: '8px', alignItems: 'center', flexWrap: 'wrap', marginBottom: '8px' } }, wFig, wAchse, tempo, weiter, alles, neu, ueben), info, wrap], Math.max(10, innerWidth / 2 - 520), 60);
  const passe = () => { wrap.style.zoom = String(Math.max(0.4, Math.min(1, (innerWidth - 40) / (W + 30), (innerHeight - 330) / H))); };
  passe(); addEventListener('resize', passe); const altZu = w.onclose; w.onclose = () => { stopp++; removeEventListener('resize', passe); altZu && altZu(); };
  const t = ms => ms * (+tempo.value || 1);
  const sag = (s, farbe) => { info.textContent = s; info.style.borderColor = farbe || BLAU; };
  const fuelleFiguren = () => { wFig.innerHTML = ''; for (const k of passtFig(achse)) wFig.append(h('option', { value: k }, FIGUREN[k].name)); if (!passtFig(achse).includes(fig)) fig = passtFig(achse)[0]; wFig.value = fig; };
  let sz, lagen;
  const anim = (el, frames, ms, verz = 0) => el.animate(frames, { duration: t(ms), delay: t(verz), easing: 'ease-in-out', fill: 'forwards' }).finished.catch(() => {});
  const zeichneLinie = (el, ms) => { const l = el.getTotalLength ? el.getTotalLength() : 400; el.style.strokeDasharray = l; el.style.strokeDashoffset = l; return anim(el, [{ strokeDashoffset: l }, { strokeDashoffset: 0 }], ms); };
  const g = (attr) => { const e = sEl('g', attr); svg.append(e); return e; };
  const html = (el, s) => { el.innerHTML = s; return el; };
  function aufbau() {
    stopp++; laeuft = false; schritt = 0; svg.innerHTML = ''; sz = szene(fig, achse); svg.setAttribute('viewBox', `0 0 ${W} ${H}`); svg.setAttribute('height', H);
    svg.append(sEl('rect', { x: 1, y: 1, width: W - 2, height: H - 2, rx: 18, fill: '#fff', stroke: RAND, 'stroke-width': 2 }));
    html(g({}), karo() + txt(30, 42, '🦋 ' + FIGUREN[fig].name.replace(/^\S+\s/, '') + ' an der Achse spiegeln', 28, TINTE, 'font-weight="700"'));
    const [a0, a1] = achsenEnden(achse).map(px);
    lagen = { achse: html(g({}), lin(a0, a1, ROT, 5, STRICH)), orig: html(g({}), sz.orig.map(z => zug(z.map(px), BLAU, 5)).join('') + sz.ecken.map(({ p }) => punkt(px(p), BLAU, fig === 'punkte' ? 8 : 5)).join('')),
      falt: g({ opacity: 0 }), hilfe: g({}), bild: g({}), merke: g({ opacity: 0 }) };
    sag('Die rote Linie ist die Spiegelachse. „Weiter ▶“: Erst falten wir – dann spiegeln wir Punkt für Punkt.', ROT);
    weiter.disabled = false; alles.disabled = false;
  }
  // ① Falten: jeder Punkt wandert senkrecht zur Achse zu seinem Bildpunkt (wie Papier, das umgeklappt wird) – und wieder zurück
  async function falten(m) {
    sag('① Falten: Wir klappen die Figur an der Achse um. Sie landet genau auf ihrem Spiegelbild – und klappt wieder zurück.', ROT);
    const F = lagen.falt; F.setAttribute('opacity', 1);
    const zeichne = s => { const zw = p => { const q = sz.S(p); return [p[0] + (q[0] - p[0]) * s, p[1] + (q[1] - p[1]) * s]; };
      F.innerHTML = sz.orig.map(z => zug(z.map(zw).map(px), BLAU, 4, 'stroke-opacity=".55"')).join(''); };
    const lauf = (von, bis, ms) => new Promise(res => { const t0 = performance.now(), d = t(ms);
      const go = now => { if (m !== stopp) return res(); const q = Math.min(1, (now - t0) / d), e = q < 0.5 ? 2 * q * q : 1 - Math.pow(-2 * q + 2, 2) / 2; zeichne(von + (bis - von) * e); q < 1 ? requestAnimationFrame(go) : res(); };
      requestAnimationFrame(go); });
    await lauf(0, 1, 1900); if (m !== stopp) return; await warte(t(700)); await lauf(1, 0, 1300); F.setAttribute('opacity', 0);
  }
  // ② Punkt für Punkt: Senkrechte zur Achse, Abstand zählen, gleich weit auf der anderen Seite
  async function punkte(m) {
    for (let i = 0; i < sz.ecken.length; i++) { if (m !== stopp) return;
      const { p, q } = sz.ecken[i], n = NAMEN[i], fu = fuss(achse, p), dist = abstandText(achse, p);
      sag(`② Punkt ${n}: Senkrechte zur Achse zeichnen. ${n} ist ${dist} von der Achse entfernt – ${n}′ liegt genauso weit auf der anderen Seite.`, ORANGE);
      const lab = html(g({}), namenAn(px(p), n, BLAU, achse, p)); lab.style.opacity = 0; anim(lab, [{ opacity: 0 }, { opacity: 1 }], 300);
      const l1 = sEl('line', { x1: px(p)[0], y1: px(p)[1], x2: px(fu)[0], y2: px(fu)[1], stroke: ORANGE, 'stroke-width': 3, 'stroke-linecap': 'round' }); lagen.hilfe.append(l1);
      await zeichneLinie(l1, 700); if (m !== stopp) return;
      const wz = html(g({}), winkelZeichen(achse, px(fu), 13)); wz.style.opacity = 0; await anim(wz, [{ opacity: 0 }, { opacity: 1 }], 250);
      const mid1 = [(px(p)[0] + px(fu)[0]) / 2, (px(p)[1] + px(fu)[1]) / 2], mid2 = [(px(q)[0] + px(fu)[0]) / 2, (px(q)[1] + px(fu)[1]) / 2], o = achse === 'senkrecht' ? [0, -16] : achse === 'waagerecht' ? [30, 0] : [18, -14];
      const zahl = halbe(achse === 'waagerecht' ? Math.abs(p[1]) : achse === 'schraeg' ? Math.abs(p[0] + p[1]) / 2 : Math.abs(p[0]));
      const t1 = html(g({}), txt(mid1[0] + o[0], mid1[1] + o[1], zahl, 22, ORANGE, 'text-anchor="middle" font-weight="700"')); t1.style.opacity = 0; await anim(t1, [{ opacity: 0 }, { opacity: 1 }], 250);
      const l2 = sEl('line', { x1: px(fu)[0], y1: px(fu)[1], x2: px(q)[0], y2: px(q)[1], stroke: ORANGE, 'stroke-width': 3, 'stroke-linecap': 'round', 'stroke-dasharray': '1' }); lagen.hilfe.append(l2);
      await zeichneLinie(l2, 700); if (m !== stopp) return;
      const t2 = html(g({}), txt(mid2[0] + o[0], mid2[1] + o[1], zahl, 22, ORANGE, 'text-anchor="middle" font-weight="700"')); t2.style.opacity = 0; anim(t2, [{ opacity: 0 }, { opacity: 1 }], 250);
      const bp = html(g({}), punkt(px(q), GRUEN, 7) + namenAn(px(q), n + '′', GRUEN, achse, q)); bp.style.opacity = 0; await anim(bp, [{ opacity: 0, transform: 'scale(.3)' }, { opacity: 1, transform: 'scale(1)' }], 400);
      await warte(t(500)); }
  }
  // ③ Verbinden: Bildpunkte in derselben Reihenfolge verbinden (alle Linien des Spiegelbilds)
  async function verbinden(m) {
    sag('③ Die Bildpunkte in derselben Reihenfolge verbinden – fertig ist das Spiegelbild (grün).', GRUEN);
    if (!sz.bild.length) { sag('③ Fertig: Alle Punkte sind gespiegelt (grün). Prüfe: Jeder Bildpunkt liegt genauso weit von der Achse entfernt wie sein Original.', GRUEN); return; }
    for (const z of sz.bild) { if (m !== stopp) return; const e = sEl('polyline', { points: z.map(px).map(p => f(p[0]) + ',' + f(p[1])).join(' '), fill: 'none', stroke: GRUEN, 'stroke-width': 5, 'stroke-linejoin': 'round', 'stroke-linecap': 'round' }); lagen.bild.append(e); await zeichneLinie(e, 1100); }
  }
  // ④ Merke
  async function merke() {
    const M = lagen.merke, y = H - 8, b = W - 80, H2 = H + 210; /* unter dem Karopapier – die Fläche wächst dafür nach unten, nichts wird verdeckt */
    svg.setAttribute('viewBox', `0 0 ${W} ${H2}`); svg.setAttribute('height', H2); svg.querySelector('rect').setAttribute('height', H2 - 2);
    M.innerHTML = `<rect x="40" y="${y}" width="${b}" height="196" rx="16" fill="#fff8e1" stroke="${ORANGE}" stroke-width="2.5"/>` + txt(60, y + 30, '💡 Merke', 24, '#b45309', 'font-weight="700"') +
      ['Punkt und Bildpunkt liegen auf einer Senkrechten zur Achse,', 'gleich weit von der Achse entfernt – auf verschiedenen Seiten.', 'Original und Bild sind deckungsgleich: gleich lange Seiten, gleich große Winkel.', 'Nur der Umlaufsinn kehrt sich um.']
        .map((z, i) => txt(60, y + 66 + i * 32, z, 22, TINTE)).join('');
    sag('④ Merke – zusammen mit dem Bild besprechen. „↺ Neu“ oder eine andere Figur bzw. Achse wählen.', ORANGE);
    await anim(M, [{ opacity: 0 }, { opacity: 1 }], 500);
  }
  const SCHRITTE = [falten, punkte, verbinden, merke];
  async function naechster() {
    if (laeuft || schritt >= SCHRITTE.length) return; laeuft = true; weiter.disabled = true; const m = stopp;
    await SCHRITTE[schritt](m); if (m !== stopp) return; schritt++; laeuft = false; weiter.disabled = schritt >= SCHRITTE.length; alles.disabled = schritt >= SCHRITTE.length;
  }
  weiter.onclick = () => naechster();
  alles.onclick = async () => { const m = stopp; while (schritt < SCHRITTE.length && w.isConnected && m === stopp) { await naechster(); await warte(t(500)); } };
  neu.onclick = () => aufbau();
  wFig.onchange = () => { fig = wFig.value; aufbau(); };
  wAchse.onchange = () => { achse = wAchse.value; fuelleFiguren(); aufbau(); };
  ueben.onclick = () => { const d = { ...B.achsvorlage.def, figur: fig, achse }, gg = T.genObj('achsvorlage', d, false), r = T.viewRect(), fz = Math.min(1, (r.x1 - r.x0) * 0.8 / gg.w, (r.y1 - r.y0) * 0.8 / gg.h), [cx, cy] = T.viewCenter();
    T.snap(); T.addItem({ t: 'o', id: T.uid(), k: 'achsvorlage', d, x: cx - gg.w * fz / 2, y: cy - gg.h * fz / 2, w: gg.w * fz, h: gg.h * fz, r: 0 }); T.render(); T.toast('Übung auf der Tafel – „👁 Lösung“ antippen zum Vergleichen.', 2600); };
  wAchse.value = achse; fuelleFiguren(); aufbau();
  return w;
};
document.head.append(Object.assign(document.createElement('style'), { textContent:
  '.as-info{margin:0 0 8px;padding:8px 14px;border-left:5px solid #1565c0;background:#fff;color:#111;border-radius:10px;font-size:19px;line-height:1.35;min-height:2.7em}' +
  '.as-svg{background:#fff;border:1px solid #cbd5e1;border-radius:14px;display:block}.as-svg g{transform-box:fill-box;transform-origin:center}' }));

// ================= Einhängen =================
// 📘 Erklärungen (Mathe › Erklärungen › Geometrie)
if (Array.isArray(T.RECHENWEGE_EXTRA) && !T.RECHENWEGE_EXTRA.some(x => x.id === 'x:achsanim'))
  T.RECHENWEGE_EXTRA.push({ id: 'x:achsanim', gruppe: 'Geometrie', name: 'Achsensymmetrie – animiert', em: '🦋', da: () => !!T.achsAnim, run: () => T.achsAnim() },
    { id: 'x:achserkl', gruppe: 'Geometrie', name: 'Achsensymmetrie erklärt', k: 'achserkl', da: () => !!T.achsErklMenue, run: () => T.achsErklMenue() });
// ➗ Einfügen › Mathe: eine Kachel hinter „Schrägbild zeichnen“ (bzw. am Ende der Mathe-Kacheln)
const kachelBild = (k, d) => 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(T.genObj(k, d, false).svg);
new MutationObserver(() => document.querySelectorAll('.tiles').forEach(box => {
  if (box.querySelector('.achs-tile') || [...box.children].some(c => /Achsensymmetrie/.test(c.textContent))) return; const kinder = [...box.children], ref = kinder.find(c => /Schrägbild zeichnen|Dreiecke erklärt|Geodreieck erklärt/.test(c.textContent));
  if (!ref || box.closest('#dlg')) return;
  const kachel = (name, k, d, fn) => { const b = document.createElement('button'); b.className = 'tile achs-tile'; b.onclick = fn; const im = document.createElement('img'); im.src = kachelBild(k, d); im.alt = ''; b.append(im, name); return b; };
  const nach = [...kinder].reverse().find(c => /Schrägbild zeichnen|Dreiecke erklärt|Geodreieck erklärt/.test(c.textContent)) || ref;
  nach.after(kachel('Achsensymmetrie erklärt', 'achserkl', { thema: 'was' }, () => T.achsErklMenue())); /* „Achsensymmetrie üben“ steht unter Mathe › Aufgaben (sachaufgaben.js) */
})).observe(document.body, { childList: true, subtree: true });
})();
