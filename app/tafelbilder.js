// Tafel-App 2 – 🧩 Tafelbilder: ein Baustein „tb“ mit 13 Formen (Stern, Spalten, Säulen, Kreislauf, Ablauf, Pyramide, Zeitleiste, Tabelle, Vier Felder, Treppe, Ursachen/Folgen, Kurve, Steckbrief).
// Inhalt als Text (d.text), je Zeile „Überschrift | Stichpunkt; Stichpunkt“, dazu Zeilen „Mitte: …“, „Unten: …“, „Links: …“, „Rechts: …“, „Kurve: leben|welle“. Fertige Themen: tafelbilder_inhalte.js.
// Bedienung: Jedes Feld ist ein sichtbarer Kasten mit ✏ (hineinschreiben) und 👁 (Lösung zeigen/verdecken, d.auf). Nur das 👁 reagiert auf Antippen – der Rest des Feldes bleibt frei zum Schreiben.
// Knöpfe im Kopf: „Weiter“ (nächste Lösung in der Reihenfolge des Themas) und „Alle Lösungen“; unten „Begriffe zuordnen“ (d.zu: Kärtchen in die Felder ziehen, Prüfen).
// d.druck = Fassung für das A4-Blatt (tafelbild_blatt.js).
// Schüler-Version (T.SCHUELER): nur ✏, keine Lösungen.
'use strict';
(function () {
const B = T.BAUSTEINE, W = 1240, R = 24, G = 22;
const FARBEN = ['#1565c0', '#2e7d32', '#c2570c', '#6a1b9a', '#00737d', '#c62828', '#475569', '#8a5a00'];
const f = v => Math.round(v * 10) / 10, esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const messer = document.createElement('canvas').getContext('2d');
const breite = (t, g, fett) => { messer.font = `${fett ? 700 : 400} ${g}px "Segoe UI", system-ui, sans-serif`; return messer.measureText(t).width; };
const stuecke = t => String(t).split(' ').flatMap(w => w.split(/(?<=[A-Za-zÄÖÜäöüß]{3}-)(?=[A-Za-zÄÖÜäöüß]{3})/).map((x, i) => [x, i > 0])); /* Umbruch auch nach einem Bindestrich */
const umbruch = (t, max, g, fett) => { const out = ['']; for (const [w, kleb] of stuecke(t)) { const l = out[out.length - 1], n = l ? l + (kleb ? '' : ' ') + w : w; if (l && breite(n, g, fett) > max) out.push(w); else out[out.length - 1] = n; } return out; };
const tx = (x, y, s, g, c, o = {}) => `<text x="${f(x)}" y="${f(y)}" font-size="${g}" fill="${c}" dominant-baseline="central"${o.m ? ' text-anchor="middle"' : o.e ? ' text-anchor="end"' : ''}${o.b ? ' font-weight="700"' : ''}>${esc(s)}</text>`;
const ka = (x, y, w, h, fu, st = 'none', sw = 2, r = 10, e = '') => `<rect x="${f(x)}" y="${f(y)}" width="${f(w)}" height="${f(h)}" rx="${r}" fill="${fu}" stroke="${st}" stroke-width="${sw}" ${e}/>`;
const li = (x1, y1, x2, y2, c, w = 3, e = '') => `<line x1="${f(x1)}" y1="${f(y1)}" x2="${f(x2)}" y2="${f(y2)}" stroke="${c}" stroke-width="${w}" stroke-linecap="round" ${e}/>`;
const pfeil = (x1, y1, x2, y2, c, w = 4) => { const a = Math.atan2(y2 - y1, x2 - x1), g = 15, p = q => [f(x2 - g * Math.cos(a + q)), f(y2 - g * Math.sin(a + q))]; return li(x1, y1, x2 - 9 * Math.cos(a), y2 - 9 * Math.sin(a), c, w) + `<path data-p="1" d="M${f(x2)} ${f(y2)}L${p(0.45)}L${p(-0.45)}Z" fill="${c}"/>`; };
const haken = (x, y, c) => `<path d="M${f(x - 10)} ${f(y)}l7 8l13 -16" fill="none" stroke="${c}" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>`, kreuz = (x, y, c) => `<path d="M${f(x - 8)} ${f(y - 8)}l16 16m0 -16l-16 16" fill="none" stroke="${c}" stroke-width="5" stroke-linecap="round"/>`;
/* Text in einen Kasten einpassen: Schrift so groß wie möglich (höchstens G) */
const passe = (t, w, h, gm = G) => { let g = gm, l; for (;; g -= 1) { l = umbruch(t, w, g); if ((l.length * g * 1.24 <= h && l.every(q => breite(q, g) <= w)) || g <= 11) return [l, g]; } };
/* gezeichnete Zeichen (auf jedem Gerät gleich) */
const auge = (x, y, c, zu) => `<g fill="none" stroke="${c}" stroke-width="2.4" stroke-linecap="round"><path d="M${f(x - 12)} ${f(y)}Q${f(x)} ${f(y - 14)} ${f(x + 12)} ${f(y)}Q${f(x)} ${f(y + 14)} ${f(x - 12)} ${f(y)}Z"/><circle cx="${f(x)}" cy="${f(y)}" r="3.6" fill="${c}"/>${zu ? `<path d="M${f(x - 11)} ${f(y + 10)}L${f(x + 11)} ${f(y - 10)}"/>` : ''}</g>`;
const bleistift = (x, y, c) => `<path d="M${f(x)} ${f(y)}l2.5 -7l12 -12l4.5 4.5l-12 12zM${f(x + 12)} ${f(y - 16.5)}l4.5 4.5" fill="none" stroke="${c}" stroke-width="1.8" stroke-linejoin="round"/>`;

function lesen(text) {
  const r = { z: [], mitte: '', unten: '', links: '', rechts: '', kurve: 'leben', ab: -1 };
  for (const roh of String(text || '').split('\n')) { const l = roh.trim(); if (!l) continue; const m = /^(Mitte|Unten|Links|Rechts|Kurve):\s*(.*)$/.exec(l);
    if (m) { r[m[1].toLowerCase()] = m[2]; if (m[1] === 'Mitte') r.ab = r.z.length; continue; }
    const c = l.split('|').map(s => s.trim()); r.z.push({ k: c[0], i: (c[1] || '').split(';').map(s => s.trim()).filter(Boolean), c }); }
  return r;
}
const FORMEN = [['stern', 'Stern (Thema in der Mitte)'], ['spalten', 'Spalten'], ['saeulen', 'Säulen mit Dach'], ['kreis', 'Kreislauf'], ['kette', 'Ablauf mit Pfeilen'], ['pyramide', 'Pyramide'], ['zeit', 'Zeitleiste'], ['tabelle', 'Tabelle'], ['vier', 'Vier Felder'], ['treppe', 'Treppe'], ['folgen', 'Ursachen – Ereignis – Folgen'], ['kurve', 'Kurve mit Phasen'], ['liste', 'Steckbrief']];

function zeichne(d, P) {
  const druck = d.druck || null, zu = d.zu && !d.vorschau && !druck ? d.zu : null, quelle = zu ? zeichne({ ...d, zu: null, alles: true }, P).inhalte : [], inhalte = [], dehn = druck ? druck.dehn || 1 : 1;
  const M = lesen(d.text), schueler = !!T.SCHUELER, ohne = !zu && d.form !== 'folgen' && !M.z.slice(d.form === 'tabelle' ? 1 : 0).some(z => z.i.length || z.c.slice(2).some(Boolean)) /* noch kein Inhalt eingetragen: leere Schreibfelder */, leer = zu ? false : druck ? !druck.loes : !!d.leer || schueler || ohne, nurBild = !!d.vorschau || !!druck, hell = P.ink === '#1a1a1a', tinte = P.ink, auf = new Set(d.auf || []);
  const teile = [], flaechen = []; let s = '', nr = 0, offene = 0; const feldFarbe = hell ? '#ffffff' : 'rgba(255,255,255,.07)', rand = hell ? '#64748b' : '#a9b4c4', ton = c => hell ? c + '14' : c + '40', AKZ = hell ? '#1565c0' : '#7cc0ff';
  const platz = leer || nurBild ? 0 : 44; /* rechts im Feld: Platz für 👁 */
  const klein = (inh, bb) => Math.min(G, G * bb / Math.max(1, ...inh.flatMap(stuecke).map(([w]) => breite(w, G)))); /* sehr lange Wörter: Schrift etwas kleiner */
  const hoehe = (inh, b, min = 66) => { if (ohne) min = Math.max(min, d.form === 'tabelle' ? 88 : 104); const n = inh.reduce((a, t) => a + umbruch(t, b - 24 - platz - (inh.length > 1 ? 16 : 0), G).length, 0); return Math.max(min, n * G * 1.28 + 20) * dehn; };
  /* Kärtchen beim Zuordnen: Rand, Griffpunkte links; nach dem Prüfen ✓ oder ✗ (nicht nur Farbe) */
  let richtig = 0; const neueste = (d.auf || [])[(d.auf || []).length - 1], KF = hell ? '#e8f1fc' : '#22344a';
  const karteZ = (x, y, w, h, inh, st = 0) => { const c = st === 1 ? (hell ? '#2e7d32' : '#7fd18a') : st === 2 ? (hell ? '#c62828' : '#ff9b8f') : AKZ, [l, g] = passe(inh.join('; '), w - 30 - (st ? 34 : 0), h - 10, 21); let q = ka(x + 2, y + 2, w - 4, h - 4, KF, c, st ? 4 : 2.5, 9); for (const dy of [-8, 0, 8]) q += `<circle cx="${f(x + 11)}" cy="${f(y + h / 2 + dy)}" r="2.2" fill="${c}"/>`;
    l.forEach((t, i) => { q += tx(x + 21, y + h / 2 + (i - (l.length - 1) / 2) * g * 1.24, t, f(g), tinte); }); return q + (st === 1 ? haken(x + w - 24, y + h / 2, c) : st === 2 ? kreuz(x + w - 24, y + h / 2, c) : ''); };
  /* ein Feld: Kasten zum Hineinschreiben, Lösung über 👁 */
  const feld = (x, y, w, h, inh, mitte) => {
    const id = nr++; flaechen.push([x, y, w, h]); inhalte.push(inh); if (druck && !druck.loes) { let q = ka(x, y, w, h, '#ffffff', rand, 1.8, 8); for (let yy = y + h - 12; yy > y + 24; yy -= 40) q += li(x + 12, yy, x + w - 12, yy, '#c3c9d2', 1.2); return q; }
    if (zu && inh.length) { /* Zuordnen: leeres Ziel oder hineingezogenes Kärtchen */
      const c = (zu.lage || {})[id]; if (c == null || !quelle[c]) return ka(x, y, w, h, feldFarbe, rand, 2, 8, 'stroke-dasharray="8 6"');
      const gut = zu.gepr && String(quelle[c]) === String(inh); if (gut) richtig++; teile.push({ id: 'c' + c, x, y, w, h, zieh: true }); return karteZ(x, y, w, h, quelle[c], zu.gepr ? (gut ? 1 : 2) : 0); }
    if (!inh.length && !leer) { return ka(x, y, w, h, feldFarbe, rand, 1.8, 8) + bleistift(x + 9, y + 26, rand); }
    const offen = !leer && (d.alles || auf.has(id)); let q = ka(x, y, w, h, feldFarbe, rand, 1.8, 8, offen ? '' : 'stroke-dasharray="8 6"');
    if (offen) { offene++; const pk = inh.length > 1, bb = w - 24 - platz - (pk ? 16 : 0), zl = inh.flatMap(t => umbruch(t, bb, G).map((l, i) => [l, pk && !i])), y0 = y + h / 2 - (zl.length - 1) * G * 0.64, gs = f(klein(inh, bb));
      zl.forEach(([l, p], i) => { const yy = y0 + i * G * 1.28; q += (p ? tx(x + 12, yy, '•', G, tinte) : '') + (mitte && !pk ? tx(x + (w - platz) / 2, yy, l, gs, tinte, { m: 1 }) : tx(x + 12 + (pk ? 16 : 0), yy, l, gs, tinte)); }); }
    else q += bleistift(x + 9, y + 26, rand);
    if (offen && !nurBild && !d.alles && id === neueste) q += ka(x, y, w, h, 'none', AKZ, 4, 8); /* zuletzt aufgedeckt */
    if (!leer && !nurBild && !zu) { const cx = x + w - 25, cy = y + h / 2; q += offen ? `<g opacity=".6">${auge(cx, cy, rand, 1)}</g>` : `<circle cx="${f(cx)}" cy="${f(cy)}" r="19" fill="${AKZ}"/>` + auge(cx, cy, hell ? '#fff' : '#10151d'); teile.push({ id: 'f' + id, x: x + w - 50, y: cy - 26, w: 50, h: 52 }); }
    return q;
  };
  const kopfz = (t, w, g = 22) => umbruch(t, w - 20, g, 1), kopfH = (t, w, g) => kopfz(t, w, g).length * 26 + 14;
  const kopf = (x, y, w, h, t, c, r = 10) => { const l = kopfz(t, w), g = Math.min(22, 22 * (w - 16) / Math.max(1, ...l.map(q => breite(q, 22, 1)))); return ka(x, y, w, h, c, 'none', 0, r) + l.map((q, i) => tx(x + w / 2, y + h / 2 + (i - (l.length - 1) / 2) * 26, q, f(g), '#fff', { m: 1, b: 1 })).join(''); };
  /* Kasten = Überschrift + Feld */
  const kastenH = (z, w, min) => (z.k ? kopfH(z.k, w) + 6 : 0) + (z.i.length || leer || !z.k ? hoehe(z.i, w - 12, min) : 0) + 6;
  const kasten = (x, y, w, h, z, c) => { const kh = z.k ? kopfH(z.k, w) : 0; return ka(x, y, w, h, ton(c), c, 2) + (z.k ? kopf(x, y, w, z.i.length || leer ? kh : h, z.k, c) : '') + (z.i.length || leer || !z.k ? feld(x + 6, y + (kh ? kh + 6 : 6), w - 12, h - (kh ? kh + 12 : 12), z.i) : ''); };
  const mitteBox = (cx, cy, w, t) => { const l = umbruch(t, w - 30, 25, 1), h = Math.max(80, l.length * 32 + 34); return { h, s: ka(cx - w / 2, cy - h / 2, w, h, hell ? '#1f2937' : '#e2e8f0', AKZ, 4, 22) + l.map((q, i) => tx(cx, cy + (i - (l.length - 1) / 2) * 32, q, 25, hell ? '#fff' : '#111827', { m: 1, b: 1 })).join('') }; };
  const col = i => FARBEN[i % FARBEN.length], n = M.z.length || 1; let y = 88, H;

  if (d.form === 'stern') {
    const bm = 250, bs = (W - 2 * R - bm - 100) / 2, L = [], Re = []; M.z.forEach((z, i) => (i % 2 ? Re : L).push([z, i])); const hs = l => l.reduce((a, [z]) => a + kastenH(z, bs) + 16, -16), hg = Math.max(hs(L), hs(Re), 150), cy = y + hg / 2, cx = W / 2; const b = mitteBox(cx, cy, bm, M.mitte || d.titel); let hint = '', vorn = '';
    [[L, R, 1], [Re, W - R - bs, -1]].forEach(([l, x, v]) => { let yy = y + (hg - hs(l)) / 2; l.forEach(([z, i]) => { const h = kastenH(z, bs); hint += li(v > 0 ? x + bs : x, yy + h / 2, cx - v * (bm / 2 - 6), cy, col(i), 4); vorn += kasten(x, yy, bs, h, z, col(i)); yy += h + 16; }); });
    s += hint + vorn + b.s; H = y + hg;
  } else if (d.form === 'spalten') {
    const gap = 18, b = (W - 2 * R - gap * (n - 1)) / n; if (M.mitte) { const m = mitteBox(W / 2, 0, 520, M.mitte), cy = y + m.h / 2; M.z.forEach((z, i) => { const x = R + i * (b + gap) + b / 2; s += li(W / 2, cy, W / 2, y + m.h + 18, rand, 3) + li(W / 2, y + m.h + 18, x, y + m.h + 18, rand, 3) + pfeil(x, y + m.h + 18, x, y + m.h + 44, rand, 3); }); s += mitteBox(W / 2, cy, 520, M.mitte).s; y += m.h + 48; }
    const kh = Math.max(...M.z.map(z => kopfH(z.k, b))), zn = Math.max(ohne ? 3 : 1, ...M.z.map(z => z.i.length)), rh = Array.from({ length: zn }, (_, r) => Math.max(60, ...M.z.map(z => z.i[r] ? hoehe([z.i[r]], b - 16, 60) : 0))), ges = kh + 10 + rh.reduce((a, v) => a + v + 8, 0);
    M.z.forEach((z, i) => { const x = R + i * (b + gap); s += ka(x, y, b, ges, ton(col(i)), col(i), 2) + kopf(x, y, b, kh, z.k, col(i)); let yy = y + kh + 10; rh.forEach((h, r) => { if (z.i[r] || ohne) s += feld(x + 8, yy, b - 16, h, z.i[r] ? [z.i[r]] : []); yy += h + 8; }); }); H = y + ges;
  } else if (d.form === 'saeulen') {
    const gap = 20, b = (W - 2 * R - gap * (n - 1) - 40) / n, dh = 104, h = Math.max(...M.z.map(z => kastenH(z, b, 92))); s += `<path d="M${R} ${y + dh}L${W / 2} ${y - 8}L${W - R} ${y + dh}Z" fill="${hell ? '#1f2937' : '#cbd5e1'}"/>` + tx(W / 2, y + dh - 30, M.mitte || d.titel, Math.min(28, 28 * 700 / breite(M.mitte || d.titel, 28, 1)), hell ? '#fff' : '#111827', { m: 1, b: 1 }); y += dh + 8;
    M.z.forEach((z, i) => { s += kasten(R + 20 + i * (b + gap), y, b, h, z, col(i)); }); y += h + 8; s += kopf(R, y, W - 2 * R, 46, M.unten || ' ', '#475569', 4); H = y + 46; M.unten = '';
  } else if (d.form === 'kreis') {
    const b = n > 4 ? 336 : 350, h = Math.max(...M.z.map(z => kastenH(z, b))), rx = W / 2 - R - b / 2, m = mitteBox(0, 0, 250, M.mitte || d.titel), ry = Math.max(h + 44, n % 2 ? 0 : h / 2 + m.h / 2 + 34, 170) / (n === 5 ? 1.0 : n === 3 ? 1.2 : 1), P0 = M.z.map((_, i) => { const a = -Math.PI / 2 + i * 2 * Math.PI / n; return [W / 2 + rx * Math.cos(a), ry * Math.sin(a)]; }), oben = Math.min(...P0.map(p => p[1])), cy = y - oben + h / 2; P0.forEach(p => { p[1] += cy; });
    const kante = (p, q) => { const dx = q[0] - p[0], dy = q[1] - p[1], k = Math.min(dx ? (b / 2 + 8) / Math.abs(dx) : 9, dy ? (h / 2 + 8) / Math.abs(dy) : 9); return [p[0] + dx * k, p[1] + dy * k]; };
    P0.forEach((p, i) => { const q = P0[(i + 1) % n], a = kante(p, q), e = kante(q, p); s += pfeil(a[0], a[1], e[0], e[1], rand, 5); }); M.z.forEach((z, i) => { s += kasten(P0[i][0] - b / 2, P0[i][1] - h / 2, b, h, z, col(i)); });
    s += mitteBox(W / 2, n % 2 ? cy + (n === 3 ? 0 : -ry * 0.02) + (n === 3 ? -ry * 0.02 : 0) : cy, 250, M.mitte || d.titel).s; H = Math.max(...P0.map(p => p[1])) + h / 2;
  } else if (d.form === 'kette') {
    const pr = n <= 4 ? n : n <= 6 ? 3 : 4, gap = 44, b = (W - 2 * R - gap * (pr - 1)) / pr, zn = Math.ceil(n / pr);
    for (let r = 0; r < zn; r++) { const l = M.z.slice(r * pr, r * pr + pr), h = Math.max(...l.map(z => kastenH(z, b))); l.forEach((z, i) => { const re = r % 2, p = re ? pr - 1 - i : i, x = R + p * (b + gap), k = r * pr + i, v = re ? -1 : 1; s += kasten(x, y, b, h, { ...z, k: `${k + 1}  ${z.k}` }, col(k)); if (i < l.length - 1) s += re ? pfeil(x - 5, y + h / 2, x - gap + 5, y + h / 2, rand, 5) : pfeil(x + b + 5, y + h / 2, x + b + gap - 5, y + h / 2, rand, 5); else if (k < n - 1) s += pfeil(x + b / 2, y + h + 4, x + b / 2, y + h + 44, rand, 5); }); y += h + 48; } H = y - 48;
  } else if (d.form === 'pyramide') {
    const bu = 560, bo = 200, cx = R + bu / 2, xf = R + bu + 30, bf = W - R - xf, hs = M.z.map(z => Math.max(72, hoehe(z.i, bf) + 6)), ges = hs.reduce((a, v) => a + v, 0), bei = yy => bo + (bu - bo) * yy / ges; let yy = 0;
    M.z.forEach((z, i) => { const h = hs[i], a = bei(yy), e = bei(yy + h), cy = y + yy + h / 2, l = umbruch(z.k, a - 24, 21, 1); s += `<path d="M${f(cx - a / 2)} ${f(y + yy + 2)}H${f(cx + a / 2)}L${f(cx + e / 2)} ${f(y + yy + h - 2)}H${f(cx - e / 2)}Z" fill="${col(i)}"/>` + l.map((q, j) => tx(cx, cy + (j - (l.length - 1) / 2) * 25, q, f(Math.min(21, 21 * (a - 16) / Math.max(1, breite(q, 21, 1)))), '#fff', { m: 1, b: 1 })).join('') + li(cx + (a + e) / 4 + 5, cy, xf - 4, cy, col(i), 3) + (z.i.length || leer ? feld(xf, y + yy + 4, bf, h - 8, z.i) : ''); yy += h; }); H = y + ges;
  } else if (d.form === 'zeit') {
    const b = n < 2 ? 380 : Math.min(380, (2 * (W - 2 * R) - 14 * (n - 1)) / (n + 1)), X = i => n < 2 ? W / 2 : R + b / 2 + i * (W - 2 * R - b) / (n - 1), ho = z => hoehe(z.i, b, 74), hO = Math.max(...M.z.filter((_, i) => !(i % 2)).map(ho)), hU = Math.max(74, ...M.z.filter((_, i) => i % 2).map(ho)), yl = y + hO + 62; s += pfeil(R - 8, yl, W - 12, yl, rand, 7);
    M.z.forEach((z, i) => { const x = X(i), ob = !(i % 2), h = ho(z), kb = Math.min(b, Math.max(70, breite(z.k, 21, 1) + 26)), l = z.k; s += li(x, yl, x, ob ? yl - 42 : yl + 42, col(i), 3) + `<circle cx="${f(x)}" cy="${f(yl)}" r="9" fill="${col(i)}" stroke="${P.papier}" stroke-width="3"/>` + ka(x - kb / 2, ob ? yl - 52 : yl + 18, kb, 34, col(i), 'none', 0, 17) + tx(x, ob ? yl - 35 : yl + 35, l, f(Math.min(21, 21 * (kb - 14) / breite(l, 21, 1))), '#fff', { m: 1, b: 1 }) + feld(x - b / 2, ob ? yl - 60 - h : yl + 60, b, h, z.i); }); H = yl + 60 + (n > 1 ? hU : 0);
  } else if (d.form === 'tabelle') {
    const kz = M.z[0] ? M.z[0].c : [''], sp = Math.max(1, kz.length), b1 = Math.min(280, Math.max(150, ...M.z.slice(1).map(z => breite(z.k, 22, 1) + 34))), b = (W - 2 * R - b1) / Math.max(1, sp - 1), kh = Math.max(...kz.map((k, i) => kopfH(k || ' ', i ? b - 6 : b1)));
    kz.forEach((k, i) => { s += kopf(i ? R + b1 + (i - 1) * b + 6 : R, y, i ? b - 6 : b1, kh, k || ' ', hell ? '#1f2937' : '#475569'); }); y += kh + 6;
    M.z.slice(1).forEach((z, r) => { const c = z.c.slice(1, sp).map(q => q.split(';').map(t => t.trim()).filter(Boolean)); while (c.length < sp - 1) c.push([]); const h = Math.max(kopfH(z.k, b1), ...c.map(q => hoehe(q, b - 6, 58))); s += kopf(R, y, b1, h, z.k, col(r)); c.forEach((q, i) => { s += feld(R + b1 + i * b + 6, y, b - 6, h, q); }); y += h + 6; }); H = y - 6;
  } else if (d.form === 'vier') {
    const b = (W - 2 * R - 18) / 2; for (let r = 0; r < Math.ceil(n / 2); r++) { const l = M.z.slice(r * 2, r * 2 + 2), h = Math.max(...l.map(z => kastenH(z, b, 110))); l.forEach((z, i) => { s += kasten(R + i * (b + 18), y, b, h, z, col(r * 2 + i)); }); y += h + 18; } H = y - 18;
  } else if (d.form === 'treppe') {
    const b = (W - 2 * R) / n, h = Math.max(...M.z.map(z => hoehe(z.i, b - 12, 74))), st = 52, kh = Math.max(...M.z.map(z => kopfH(z.k, b))), boden = y + h + (n - 1) * st + kh + 26;
    M.z.forEach((z, i) => { const x = R + i * b, yy = y + (n - 1 - i) * st + h + 8; s += ka(x, yy, b + 1, boden - yy, ton(col(i)), 'none', 0, 0) + kopf(x, yy, b, kh, z.k, col(i), 0) + li(x, yy, x, i ? yy + st : boden, col(i), 3) + feld(x + 6, yy - h - 8, b - 12, h, z.i); }); s += li(R, boden, W - R, boden, rand, 4); H = boden;
  } else if (d.form === 'folgen') {
    const bm = 270, bs = (W - 2 * R - bm - 130) / 2, ab = M.ab < 0 ? Math.ceil(n / 2) : M.ab, L = M.z.slice(0, ab), Re = M.z.slice(ab), kh = 40; [[R, M.links || 'Ursachen', '#c2570c'], [W - R - bs, M.rechts || 'Folgen', '#1565c0']].forEach(([x, t, c]) => { s += kopf(x, y, bs, kh, t, c); }); y += kh + 12;
    const norm = z => z.i.length ? z : { k: '', i: [z.k] }, hs = l => l.reduce((a, z) => a + kastenH(norm(z), bs) + 12, -12), hg = Math.max(hs(L), hs(Re), 140), cy = y + hg / 2, xm = W / 2; let v = '';
    [[L, R, 1, '#c2570c'], [Re, W - R - bs, -1, '#1565c0']].forEach(([l, x, q, c]) => { let yy = y + (hg - hs(l)) / 2; l.forEach(z0 => { const z = norm(z0), h = kastenH(z, bs), my = yy + h / 2, zy = cy + (my - cy) * 0.12; s += q > 0 ? pfeil(x + bs + 4, my, xm - bm / 2 - 6, zy, c, 4) : pfeil(xm + bm / 2 + 6, zy, x - 5, my, c, 4); v += kasten(x, yy, bs, h, z, c); yy += h + 12; }); }); s += v + mitteBox(xm, cy, bm, M.mitte || d.titel).s; H = y + hg;
  } else if (d.form === 'kurve') {
    const b = (W - 2 * R) / n, hk = 210, y0 = y + hk, pkt = [], welle = M.kurve === 'welle'; for (let i = 0; i <= 80; i++) { const u = i / 80, v = welle ? 0.5 + 0.4 * Math.sin((u * n / 4 - 0.125) * 2 * Math.PI) : u < 0.62 ? Math.pow(Math.sin(u / 0.62 * Math.PI / 2), 2.2) : 1 - 0.85 * Math.pow((u - 0.62) / 0.38, 1.7); pkt.push(`${f(R + u * (W - 2 * R - 20))} ${f(y0 - 12 - v * (hk - 34))}`); }
    M.z.forEach((z, i) => { s += ka(R + i * b, y, b, hk, ton(col(i)), 'none', 0, 0) + (i ? li(R + i * b, y, R + i * b, y0, rand, 2, 'stroke-dasharray="7 7"') : ''); }); s += pfeil(R, y0, R, y - 6, rand, 3) + pfeil(R, y0, W - R + 8, y0, rand, 3) + `<path d="M${pkt.join('L')}" fill="none" stroke="${hell ? '#c62828' : '#ff9b8f'}" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/>` + tx(R + 12, y + 16, M.links || '', 19, tinte, { b: 1 }) + tx(W - R - 6, y0 - 14, M.rechts || 'Zeit', 19, tinte, { e: 1, b: 1 }); y = y0 + 12;
    const h = Math.max(...M.z.map(z => kastenH(z, b - 10))); M.z.forEach((z, i) => { s += kasten(R + i * b + 5, y, b - 10, h, z, col(i)); }); H = y + h;
  } else { /* liste: Steckbrief */
    const b1 = Math.min(330, Math.max(170, ...M.z.map(z => breite(z.k, 22, 1) + 34))), b = W - 2 * R - b1 - 8; M.z.forEach((z, i) => { const h = Math.max(kopfH(z.k, b1), hoehe(z.i, b, 60)); s += kopf(R, y, b1, h, z.k, col(i)) + feld(R + b1 + 8, y, b, h, z.i); y += h + 8; }); H = y - 8;
  }
  if (M.unten && d.form !== 'saeulen') { const l = umbruch(M.unten, W - 2 * R - 30, 22); H += 14; s += ka(R, H, W - 2 * R, l.length * 29 + 18, hell ? '#fff7dc' : 'rgba(243,191,69,.16)', '#d9a520', 2) + l.map((q, i) => tx(R + 15, H + 23 + i * 29, q, 22, tinte)).join(''); H += l.length * 29 + 18; }
  /* 🧩 Vorrat: gemischte Kärtchen; die Plätze bleiben fest, damit nichts springt */
  let oben = '';
  if (zu || (druck && druck.speicher)) { const mix = (zu ? zu.mix || [] : druck.speicher).filter(c => zu ? quelle[c] && quelle[c].length : inhalte[c] && inhalte[c].length), liegt = new Set(Object.values(zu && zu.lage || {})), soll = mix.length, da = liegt.size; H += 16; const y0 = H; let x = R + 14, yy = H + 46, zh = 0, inner = '';
    for (const c of mix) { const q = zu ? quelle[c] : inhalte[c], t = q.join('; '), w0 = breite(t, 21) + 46, w = Math.min(400, Math.max(90, w0)), h = w0 > 400 ? Math.max(48, passe(t, 370, 999, 21)[0].length * 26 + 14) : 48; if (x + w > W - R - 10) { x = R + 14; yy += zh + 10; zh = 0; }
      if (druck) inner += ka(x, yy, w, h, '#ffffff', '#64748b', 1.8, 8) + (l => l[0].map((z, i) => tx(x + 14, yy + h / 2 + (i - (l[0].length - 1) / 2) * 26, z, l[1], '#111')).join(''))(passe(t, w - 26, h - 8, 21));
      else if (liegt.has(c) || (zu.zug && zu.zug.c === c)) inner += ka(x + 2, yy + 2, w - 4, h - 4, 'none', rand, 1.2, 9, 'stroke-dasharray="3 7" opacity=".6"'); else { inner += karteZ(x, yy, w, h, q); teile.push({ id: 'c' + c, x, y: yy, w, h, zieh: true }); }
      if (zu && zu.zug && zu.zug.c === c) { oben += `<g opacity=".94">${karteZ(zu.zug.x - w / 2, zu.zug.y - h / 2, w, h, q)}</g>`; teile.push({ id: 'c' + c, x: zu.zug.x - w / 2, y: zu.zug.y - h / 2, w, h, zieh: true }); }
      x += w + 10; zh = Math.max(zh, h); }
    H = yy + zh + 14; s += ka(R, y0, W - 2 * R, H - y0, druck ? '#ffffff' : hell ? '#f1f5f9' : 'rgba(255,255,255,.05)', rand, 1.5, 12) + tx(R + 14, y0 + 24, druck ? 'Wortspeicher' : zu.gepr ? `${richtig} von ${soll} richtig` + (richtig === soll ? ' – geschafft!' : '') : da >= soll ? 'Alle Kärtchen liegen. Jetzt prüfen.' : 'Kärtchen in die Felder ziehen', 20, tinte, { b: 1 }) + inner; }
  /* Kopf: Titel, Knopf „Alle Lösungen“; unten die Legende */
  const alleAuf = !leer && nr > 0 && offene >= nr, tb = leer || nurBild ? W - 60 : zu ? W - 440 : W - 474, g = Math.min(32, 32 * tb / Math.max(1, breite(d.titel, 32, 1))); let kopfS = tx(30, 44, d.titel, f(g), tinte, { b: 1 });
  const knopf = (id, x, y0, w, h, t, voll, zeichen) => { const c = voll ? (hell ? '#fff' : '#10151d') : AKZ; teile.push({ id, x, y: y0 - 4, w, h: h + 8 }); return ka(x, y0, w, h, voll ? AKZ : 'none', AKZ, 2.5, h / 2) + (zeichen ? zeichen(x + 28, y0 + h / 2, c) : '') + tx(x + (zeichen ? 50 : 20), y0 + h / 2 + 1, t, 21, c, { b: 1 }); };
  if (zu) kopfS += knopf('zuende', W - R - 370, 20, 180, 48, 'Beenden', 0, (x, y, c) => pfeil(x + 12, y, x - 12, y, c, 4)) + (schueler ? '' : knopf('pruef', W - R - 178, 20, 178, 48, 'Prüfen', 1, haken));
  else if (!leer && !nurBild) { if (!alleAuf) kopfS += knopf('weiter', W - R - 392, 20, 154, 48, 'Weiter', 0, (x, y, c) => pfeil(x - 12, y, x + 12, y, c, 4)); const t = alleAuf ? 'Alle verdecken' : 'Alle Lösungen', w = 226; kopfS += ka(W - R - w, 20, w, 48, alleAuf ? 'none' : AKZ, AKZ, 2.5, 24) + auge(W - R - w + 30, 44, alleAuf ? AKZ : hell ? '#fff' : '#10151d', alleAuf) + tx(W - R - w + 54, 45, t, 21, alleAuf ? AKZ : hell ? '#fff' : '#10151d', { b: 1 }); teile.push({ id: 'alle', x: W - R - w, y: 16, w, h: 56 }); }
  if (zu) H += 20; else if (!nurBild) { const yy = H + 26; s += bleistift(R + 4, yy + 8, tinte) + tx(R + 34, yy, 'ins Feld schreiben', 18, tinte) + (leer ? '' : auge(R + 220, yy, tinte) + tx(R + 240, yy, 'antippen: Lösung zeigen oder verdecken', 18, tinte)); H += 46; if (!leer && inhalte.filter(q => q.length).length > 2) { kopfS += knopf('zu', W - R - 262, yy - 20, 262, 40, 'Begriffe zuordnen', 0, (x, y, c) => ka(x - 14, y - 9, 13, 18, 'none', c, 2.2, 3) + ka(x + 3, y - 9, 13, 18, 'none', c, 2.2, 3, 'stroke-dasharray="3 3"')); H += 12; } } else H += 20;
  H = Math.ceil(H); let bildS = kopfS + s + oben; if (druck) bildS = sw(bildS);
  return { w: W, h: H, teile, svg: T._svg.doc(W, H, druck ? bildS : ka(1, 1, W - 2, H - 2, P.papier, '#3a6d99', 2, 18) + bildS), innen: bildS, nr, offene, flaechen, inhalte, richtig };
}
/* Schwarz-Weiß-Fassung für den Druck: helle Köpfe mit dunkler Schrift, dunkle Linien und Pfeile. */
function sw(s) { const F0 = FARBEN.join('|'); return s
  .replace(/(<path data-p="1"[^>]*fill=")[^"]*"/g, '$1#333"').replace(/(<circle [^>]*fill=")#[0-9a-f]{6}"/g, '$1#333"').replace(new RegExp(`fill="(${F0})14"`, 'g'), 'fill="#ffffff"').replace(new RegExp(`stroke="(${F0})"`, 'g'), 'stroke="#444"').replace(new RegExp(`(<(?:rect|path)[^>]*)fill="(${F0}|#1f2937)"( stroke="none")?`, 'g'), '$1fill="#e6e6e6"').replace(/(<text[^>]*)fill="#fff"/g, '$1fill="#111"').replace(/fill="#fff7dc"/g, 'fill="#ffffff"').replace(/stroke="#(1565c0|d9a520)"/g, 'stroke="#444"'); }
/* „Weiter“ folgt der Reihenfolge im Text: Beim Stern liegen die Felder abwechselnd links und rechts. */
const reihe = (d, n) => { const l = Array.from({ length: n }, (_, i) => i); if (d.form !== 'stern') return l; const li0 = Math.ceil(n / 2); return l.map(i => i % 2 ? li0 + (i - 1) / 2 : i / 2); };
const naechste = dd => { const g = zeichne({ ...dd, vorschau: false }, T.palette(false)), a = new Set(dd.auf || []); if (!dd.alles) for (const i of reihe(dd, g.nr)) if (!a.has(i) && g.inhalte[i].length) { a.add(i); break; } return { d: { ...dd, auf: [...a] } }; };
const mische = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const mitInhalt = d => zeichne({ ...d, zu: null, alles: true, leer: false, druck: null }, T.palette(false)).inhalte.map((q, i) => q.length ? i : -1).filter(i => i >= 0);
const zuNeu = dd => ({ d: { ...dd, leer: false, alles: false, auf: [], zu: { mix: mische(mitInhalt(dd)), lage: {}, gepr: false } } });
const hatInhalt = d => d.form === "folgen" ? !/^Ursache 1/.test(d.text) : lesen(d.text).z.slice(d.form === "tabelle" ? 1 : 0).some(z => z.i.length || z.c.slice(2).some(Boolean)); /* stehen Lösungen im Text? */
const felderZahl = d => zeichne({ ...d, vorschau: false }, T.palette(false)).nr;
B.tb = { name: 'Tafelbild', gruppe: 'Tafelbild', tippenAuswahl: true, def: { form: 'stern', titel: 'Thema', text: 'Mitte: Thema\nTeil 1 |\nTeil 2 |\nTeil 3 |\nTeil 4 |', auf: [], alles: false, leer: false },
  get felder() { return T.SCHUELER && !this.voll ? [{ k: 'titel', l: 'Überschrift', typ: 'text' }] : [{ k: 'titel', l: 'Überschrift', typ: 'text' }, { k: 'form', l: 'Form', typ: 'auswahl', opts: FORMEN }, { k: 'leer', l: 'Leer (ohne Lösungen)', typ: 'check' }, { k: 'text', l: 'Inhalt – je Zeile: Überschrift | Lösung; zweiter Punkt. Eigene Zeilen: „Mitte: …“ und „Unten: …“. Tabelle: Spalten mit | trennen, erste Zeile = Kopf.', typ: 'textarea' }]; }, /* erst beim Öffnen entscheiden: schueler.js lädt später */
  gen: zeichne, ziehAuswahl: true,
  /* Kärtchen ziehen (eingabe.js, Teile mit zieh:true): landet im Feld unter dem Zeiger, sonst zurück in den Vorrat; ein schon belegtes Feld tauscht */
  ziehen: (d, id, sx, sy, ende) => { if (!d.zu) return null; const c = +id.slice(1), alt = d.zu.lage || {}, lage = { ...alt }, von = Object.keys(lage).find(k => lage[k] === c); if (!ende) { if (von != null) delete lage[von]; return { ...d, zu: { ...d.zu, lage, gepr: false, von: d.zu.zug ? d.zu.von : von == null ? null : von, zug: { c, x: Math.round(sx), y: Math.round(sy) } } }; }
    if (!d.zu.zug) return null; const g = zeichne(d, T.palette(false)), ziel = g.flaechen.findIndex(([x, y, w, h], i) => g.inhalte[i].length && sx >= x && sx <= x + w && sy >= y && sy <= y + h), z = { ...d.zu }; delete z.zug; delete z.von;
    if (ziel >= 0) { const b = lage[ziel]; lage[ziel] = c; if (b != null && d.zu.von != null) lage[d.zu.von] = b; } return { ...d, zu: { ...z, lage } }; },
  tippen: (o, id) => /^c\d/.test(id) ? undefined : T.bausteinAendern(o, { f: dd => { if (id === 'weiter') return naechste(dd); if (id === 'zu') return zuNeu(dd); if (id === 'zuende') return { d: { ...dd, zu: null } }; if (id === 'pruef') return { d: { ...dd, zu: { ...dd.zu, gepr: !dd.zu.gepr } } }; const n = felderZahl(dd), a = dd.alles ? new Set(Array.from({ length: n }, (_, i) => i)) : new Set(dd.auf || []); if (id === 'alle') { const voll = dd.alles || a.size >= n; return { d: { ...dd, alles: !voll, auf: [] } }; } const i = +String(id).slice(1); a.has(i) ? a.delete(i) : a.add(i); return { d: { ...dd, alles: false, auf: [...a] } }; } }),
  schnell: d => T.SCHUELER ? (hatInhalt(d) ? [] : [{ l: "✏️ Überschriften und Form ändern", aus: o => { B.tb.voll = true; try { T.editObj(o); } finally { B.tb.voll = false; } } }]).concat(BLATT()) : d.zu ? [{ l: '🎲 Neu mischen', f: zuNeu }, { l: '👁 Lösung zeigen', f: dd => ({ d: { ...dd, zu: { ...dd.zu, zug: undefined, lage: Object.fromEntries(mitInhalt(dd).map(i => [i, i])), gepr: true } } }) }, { l: '✕ Zuordnen beenden', f: dd => ({ d: { ...dd, zu: null } }) }] : [...(d.leer ? [] : [...(d.alles ? [] : [{ l: '➡ Weiter (nächste Lösung)', f: naechste }]), { l: d.alles ? '🙈 Alle verdecken' : '👁 Alle Lösungen', f: dd => ({ d: { ...dd, alles: !dd.alles, auf: [] } }) }]),
    ...(hatInhalt(d) ? [{ l: '🧩 Begriffe zuordnen', f: zuNeu }] : []), ...BLATT(),
    { l: '✏️ Inhalt bearbeiten', aus: o => T.editObj(o) }, { l: d.leer ? '👁 Mit Lösungen' : '📄 Leer (ohne Lösungen)', f: dd => ({ d: { ...dd, leer: !dd.leer, alles: false, auf: [] } }) }] };
function BLATT() { return T.tbBlatt ? [{ l: '🖨 Arbeitsblatt A4', aus: o => T.tbBlatt(o) }] : []; }
/* Welche Felder zeigen ihre Lösung? Für die eigene Handschrift: Sie weicht der Lösung und kommt beim Verdecken wieder (seitentinte.js). */
const offen = d => { const g = zeichne({ ...B.tb.def, ...d }, T.palette(false)), a = new Set(d.auf || []); return g.flaechen.map(([x, y, w, h], i) => ({ r: [x / g.w, y / g.h, w / g.w, h / g.h], auf: !d.leer && !d.zu && (!!d.alles || a.has(i)), art: d.zu && g.inhalte[i].length ? 'z' : !d.leer && (d.alles || a.has(i)) ? 'l' : 's' })); };
T.bau = { f, esc, breite, umbruch, tx, ka, li, pfeil, haken, kreuz, passe, auge, bleistift, FARBEN }; /* Zeichenhelfer für weitere Vorlagen (feldbau.js) */
T.tafelbild = { zeichne, lesen, FORMEN, offen, mische, mitInhalt, hatInhalt };

})();
