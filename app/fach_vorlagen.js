// Tafel-App 2 – Vorlagen für Mathe (Einheitentreppe, Vierecke, Winkelarten, Teilbarkeit, Dreisatz), Klasse (Projektplan, Streit klären),
// Erdkunde (Gradnetz, Aufbau der Erde, Wettersymbole) und Technik (Zeichenblatt, Linienarten und Bemaßung).
// Texte in t() lassen sich mit „Erarbeiten“ verdecken; fe() bleibt immer stehen (<tspan>).
'use strict';
(function () {
const B = T.BAUSTEINE, KV = T.KACHEL_VARIANTEN = T.KACHEL_VARIANTEN || {}, ET = T.int.EINF_TEILE, GV = T.GERUEST_VORLAGEN;
const f = v => Math.round(v * 10) / 10, esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const BLAU = '#1565c0', GRUEN = '#2e7d32', ORANGE = '#c2570c', ROT = '#c62828', LILA = '#6a1b9a', TUERKIS = '#00737d', GRAU = '#64748b', DK = '#1b1f2a';
const at = (x, y, g, c, o) => `x="${f(x)}" y="${f(y)}" font-size="${g}" fill="${c}" dominant-baseline="central"${o.m ? ' text-anchor="middle"' : o.e ? ' text-anchor="end"' : ''}${o.b ? ' font-weight="700"' : ''}`;
const t = (x, y, s, g, c, o = {}) => `<text ${at(x, y, g, c, o)}>${esc(s)}</text>`, fe = (x, y, s, g, c, o = {}) => `<text ${at(x, y, g, c, o)}><tspan>${esc(s)}</tspan></text>`;
const ka = (x, y, w, h, fu, st = 'none', sw = 2, r = 10, e = '') => `<rect x="${f(x)}" y="${f(y)}" width="${f(w)}" height="${f(h)}" rx="${r}" fill="${fu}" stroke="${st}" stroke-width="${sw}" ${e}/>`;
const li = (x1, y1, x2, y2, c, w = 2, e = '') => `<line x1="${f(x1)}" y1="${f(y1)}" x2="${f(x2)}" y2="${f(y2)}" stroke="${c}" stroke-width="${w}" ${e}/>`;
const pf = (d, fu, st = 'none', w = 2, e = '') => `<path d="${d}" fill="${fu}" stroke="${st}" stroke-width="${w}" stroke-linejoin="round" ${e}/>`;
const spitze = (x, y, a, c, g = 11) => { const p = q => [f(x - g * Math.cos(a + q)), f(y - g * Math.sin(a + q))]; return `<path d="M${f(x)} ${f(y)}L${p(0.42)}L${p(-0.42)}Z" fill="${c}"/>`; };
const doc = T._svg.doc, blatt = (W, H, titel, s, P) => ({ w: W, h: H, svg: doc(W, H, ka(1, 1, W - 2, H - 2, P.papier, '#3a6d99', 2, 18) + `<text x="30" y="42" font-size="32" font-weight="700" fill="${P.ink}" dominant-baseline="central">${esc(titel)}</text>` + s) });
const tsd = s => s.replace(/\./g, '\u00a0'), zahl = (v, n = 8) => tsd((+v).toLocaleString('de-DE', { maximumFractionDigits: n })), num = (s, std) => { const v = parseFloat(String(s == null ? '' : s).replace(/\s/g, '').replace(/\.(?=\d{3}(\D|$))/g, '').replace(',', '.')); return isFinite(v) ? v : std; };
const wahl = a => a[Math.floor(Math.random() * a.length)], um = (l, k) => ({ l, f: dd => ({ d: { ...dd, [k]: !dd[k] } }) });
const tippe = (o, fn) => T.bausteinAendern(o, { f: dd => ({ d: fn({ ...dd }) }) });

/* Aufgabenleiste wie bei der Vierfeldertafel: Sterne, Neue Zahlen, Alle Lösungen */
const mitLeiste = (g, P, d, offen) => { const b = T.feldbau({}, P, g.w); b.kopf('', [['stufe', '★'.repeat(+d.niveau || 2)], ['neu', 'Neue Zahlen'], ...(d.erarbeiten ? [] : [['l_alle', offen ? 'Verdecken' : 'Alle Lösungen', 1]])], 18); return { ...g, svg: g.svg.replace(/<\/svg>\s*$/, () => '<g class="leiste">' + b.s + '</g></svg>'), teile: [...(g.teile || []), ...b.teile] }; };

/* ---------- Mathe: Einheitentreppe ---------- */
const GROESSEN = { laenge: ['Länge', ['km', 'm', 'dm', 'cm', 'mm'], [1000, 10, 10, 10], ['Kilometer', 'Meter', 'Dezimeter', 'Zentimeter', 'Millimeter']],
  flaeche: ['Fläche', ['km²', 'ha', 'a', 'm²', 'dm²', 'cm²', 'mm²'], [100, 100, 100, 100, 100, 100], ['', 'Hektar', 'Ar', '', '', '', '']],
  volumen: ['Volumen', ['m³', 'dm³', 'cm³', 'mm³'], [1000, 1000, 1000], ['Kubikmeter', '1 dm³ = 1 Liter', '1 cm³ = 1 ml', 'Kubikmillimeter']],
  masse: ['Gewicht', ['t', 'kg', 'g', 'mg'], [1000, 1000, 1000], ['Tonne', 'Kilogramm', 'Gramm', 'Milligramm']],
  zeit: ['Zeit', ['d', 'h', 'min', 's'], [24, 60, 60], ['Tag', 'Stunde', 'Minute', 'Sekunde']] };
const GS = d => GROESSEN[d.groesse] || GROESSEN.laenge, idx = (v, n, std) => { const i = Math.round(+v); return i >= 0 && i < n ? i : std; };
const naechsteGroesse = dd => { const k = Object.keys(GROESSEN), g = k[(k.indexOf(dd.groesse) + 1) % k.length]; return { ...dd, groesse: g, von: g === 'flaeche' ? 3 : 1, nach: g === 'flaeche' ? 5 : 2, wert: '3', zielDran: false }; };
/* ★ Nachbareinheit, ganze Zahlen · ★★ ein oder zwei Stufen, auch Kommazahlen · ★★★ zwei oder drei Stufen, Kommazahlen */
const einheitNeu = (dd, n = dd.niveau || '2') => { const [, E, F] = GS(dd), zeit = dd.groesse === 'zeit', sch = Math.min(F.length, n === '1' ? 1 : n === '2' || zeit ? wahl([1, 2]) : wahl([2, 3])), a = Math.floor(Math.random() * (F.length - sch + 1)), b = a + sch, k = F.slice(a, b).reduce((x, y) => x * y, 1);
  const v = wahl(zeit ? (n === '1' ? [2, 3, 4, 5, 10] : n === '2' ? [2, 3, 5, 6, 7] : [1.5, 2.5, 0.5, 3.5]) : n === '1' ? [2, 3, 4, 5, 7, 8, 12, 20] : n === '2' ? [2, 7, 12, 0.5, 1.5, 2.4, 25] : [0.4, 1.25, 3.07, 0.75, 6.2, 12.5]), ab = Math.random() < 0.55; return { ...dd, niveau: n, wert: zahl(ab ? v : v * k).replace(/\s/g, ''), von: ab ? a : b, nach: ab ? b : a, zielDran: false, ergebnis: false }; };
B.ma_einheiten = { name: 'Einheitentreppe', gruppe: 'Mathe', def: { groesse: 'laenge', wert: '3,5', von: 1, nach: 3, faktoren: true, ergebnis: true },
  felder: [{ k: 'groesse', l: 'Größe', typ: 'auswahl', opts: Object.entries(GROESSEN).map(([k, g]) => [k, g[0]]) }, { k: 'wert', l: 'Zahl zum Umrechnen', typ: 'text' }, { k: 'faktoren', l: 'Umrechnungszahlen zeigen', typ: 'check' }, { k: 'ergebnis', l: 'Ergebnis zeigen', typ: 'check' }],
  gen: (d, P) => {
    const [name, E, F, lang] = GS(d), n = E.length, W = 1120, w = (W - 60) / n, dy = n > 5 ? 40 : 56, y0 = 160, yB = y0 + (n - 1) * dy + 100, von = idx(d.von, n, 0), nach = idx(d.nach, n, 1), teile = []; let s = '';
    const lo = Math.min(von, nach), hi = Math.max(von, nach), runter = nach > von;
    E.forEach((e, i) => { const x = 30 + i * w, y = y0 + i * dy, an = i === von || i === nach, c = i === von ? BLAU : i === nach ? GRUEN : '#b9c6d6';
      s += ka(x, y, w, yB - y, an ? c : (P.ink === '#1a1a1a' ? '#e8eef5' : '#cfd8e3'), '#ffffff', 2, 4) + fe(x + w / 2, y + 34, e, 34, an ? '#fff' : DK, { m: 1, b: 1 }) + (lang[i] ? fe(x + w / 2, y + 68, lang[i], n > 5 ? 17 : 19, an ? '#fff' : '#334155', { m: 1 }) : '');
      teile.push({ id: 'e' + i, x, y, w, h: yB - y }); });
    F.forEach((k, i) => { const xa = 30 + (i + 0.62) * w, xb = 30 + (i + 1.42) * w, ya = y0 + i * dy - 8, yb = y0 + (i + 1) * dy - 8, imWeg = i >= lo && i < hi, ro = imWeg && runter, hoch = imWeg && !runter;
      s += `<path d="M${f(xa)} ${f(ya)}C${f(xa + 12)} ${f(ya - 44)} ${f(xb)} ${f(ya - 40)} ${f(xb)} ${f(yb - 6)}" fill="none" stroke="${BLAU}" stroke-width="${ro ? 6 : 3}" opacity="${ro || !imWeg ? 1 : 0.35}"/>` + spitze(xb, yb, Math.PI / 2, BLAU, 15) + (d.faktoren ? t((xa + xb) / 2 + 12, ya - 50, '· ' + zahl(k), 24, P.ink, { m: 1, b: 1 }) : '');
      const ua = 30 + (i + 1.4) * w, ub = 30 + (i + 0.6) * w;
      s += `<path d="M${f(ua)} ${f(yB + 8)}C${f(ua)} ${f(yB + 48)} ${f(ub)} ${f(yB + 48)} ${f(ub)} ${f(yB + 16)}" fill="none" stroke="${ORANGE}" stroke-width="${hoch ? 6 : 3}" opacity="${hoch || !imWeg ? 1 : 0.35}"/>` + spitze(ub, yB + 8, -Math.PI / 2, ORANGE, 15) + (d.faktoren ? t((ua + ub) / 2, yB + 60, ': ' + zahl(k), 24, P.ink, { m: 1, b: 1 }) : ''); });
    const v = num(d.wert, 1), fak = F.slice(lo, hi).reduce((a, k) => a * k, 1), erg = runter ? v * fak : v / fak, yE = yB + 92; let gl = von === nach ? '' : zahl(+erg.toPrecision(9));
    const kb = Math.max(...E.map(q => q.length)) * 20 + 56, knopf = (x, q, c, id) => { teile.push({ id, x: x - 4, y: yE, w: kb + 8, h: 66 }); return ka(x, yE + 8, kb, 50, c, 'none', 0, 10) + fe(x + (kb - 22) / 2, yE + 34, q, 32, '#fff', { m: 1, b: 1 }) + pf(`M${f(x + kb - 27)} ${yE + 29}l8 9l8 -9`, 'none', '#fff', 3.5); };
    const bz = T._mctx || (T._mctx = document.createElement('canvas').getContext('2d')); bz.font = '700 34px "Segoe UI"'; const lang0 = bz.measureText(gl).width, glB = Math.min(lang0, W / 2 - 60 - kb), glG = f(34 * (lang0 ? glB / lang0 : 1));
    s += ka(30, yE, W - 60, 66, P.ink === '#1a1a1a' ? '#f1f5f9' : 'rgba(255,255,255,.1)', 'none', 0, 12) + knopf(W / 2 - 62 - kb, E[von], BLAU, 'uv') + fe(W / 2 - 76 - kb, yE + 34, zahl(v), 34, P.ink, { e: 1, b: 1 }) + fe(W / 2 - 34, yE + 34, '=', 34, P.ink, { m: 1, b: 1 }) + (d.ergebnis && von !== nach ? t(W / 2, yE + 34, gl, glG, P.ink, { b: 1 }) : ka(W / 2 - 4, yE + 10, 150, 46, 'none', GRAU, 2, 8, 'stroke-dasharray="6 5"'));
    const xn = W / 2 + (d.ergebnis && von !== nach ? Math.max(146, glB) + 14 : 160); s += knopf(xn, E[nach], GRUEN, 'un');
    teile.push({ id: 'erg', x: W / 2 - 10, y: yE, w: xn - W / 2, h: 66 });
    s += ka(W - 250, 86, 220, 46, 'none', GRAU, 2, 10) + fe(W - 150, 110, name, 24, P.ink, { m: 1, b: 1 }) + pf(`M${W - 60} 105l8 9l8 -9`, 'none', P.ink, 3); teile.push({ id: 'gr', x: W - 250, y: 82, w: 220, h: 54 });
    return mitLeiste({ ...blatt(W, yE + 84, '📏 Einheiten umrechnen', s, P), teile }, P, d, d.ergebnis);
  },
  /* Einheit in der Rechenzeile antippen = nächste Einheit (uv = blau, un = grün); oben rechts = nächste Größe; Stufe antippen: abwechselnd Start und Ziel */
  tippen: (o, id) => tippe(o, d => { if (id === 'neu') return einheitNeu(d); if (T.stufeAus(id)) return T.stufeAus(id) === (d.niveau || '2') ? d : einheitNeu(d, T.stufeAus(id)); if (id === 'erg' || id === 'l_alle') return { ...d, ergebnis: !d.ergebnis }; if (id === 'gr') return naechsteGroesse(d);
    const n = GS(d)[1].length, v = idx(d.von, n, 0), z = idx(d.nach, n, 1), weiter = (a, b) => { const q = (a + 1) % n; return q === b ? (q + 1) % n : q; };
    if (id === 'uv') return { ...d, von: weiter(v, z), zielDran: false }; if (id === 'un') return { ...d, nach: weiter(z, v), zielDran: false };
    const i = +id.slice(1); return d.zielDran ? { ...d, nach: i, zielDran: false } : { ...d, von: i, zielDran: true }; }) };
B.ma_einheiten.schnell = [{ l: '🎲 Neue Aufgabe', f: dd => ({ d: einheitNeu(dd) }) },
  um('👁 Ergebnis ein/aus', 'ergebnis'), um('· Umrechnungszahlen ein/aus', 'faktoren'),
  { l: '➡ Nächste Größe', f: dd => { const k = Object.keys(GROESSEN), g = k[(k.indexOf(dd.groesse) + 1) % k.length]; return { d: { ...dd, groesse: g, von: g === 'flaeche' ? 3 : 1, nach: 2 + (g === 'flaeche' ? 3 : 0), wert: '3', zielDran: false } }; } }];

/* ---------- Mathe: Vierecke ---------- */
const strichl = (a, b, n, c) => { const [mx, my] = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2], L = Math.hypot(b[0] - a[0], b[1] - a[1]), u = [(b[0] - a[0]) / L, (b[1] - a[1]) / L]; let s = ''; for (let i = 0; i < n; i++) { const o = (i - (n - 1) / 2) * 7, x = mx + u[0] * o, y = my + u[1] * o; s += li(x - u[1] * 8, y + u[0] * 8, x + u[1] * 8, y - u[0] * 8, c, 2.5); } return s; };
const rw = (p, a, b, c) => { const n = q => { const L = Math.hypot(q[0] - p[0], q[1] - p[1]); return [(q[0] - p[0]) / L * 16, (q[1] - p[1]) / L * 16]; }, [u, v] = [n(a), n(b)]; return pf(`M${f(p[0] + u[0])} ${f(p[1] + u[1])}L${f(p[0] + u[0] + v[0])} ${f(p[1] + u[1] + v[1])}L${f(p[0] + v[0])} ${f(p[1] + v[1])}`, 'none', c, 2) + `<circle cx="${f(p[0] + (u[0] + v[0]) * 0.45)}" cy="${f(p[1] + (u[1] + v[1]) * 0.45)}" r="2" fill="${c}"/>`; };
const VIER = [ /* Name, Ecken A B C D (unten links beginnend), Striche je Seite, rechte Winkel, Eigenschaften, u, A, Zusatzlinien, Seitennamen */
  ['Quadrat', [[-60, 60], [60, 60], [60, -60], [-60, -60]], [1, 1, 1, 1], 1, ['4 gleich lange Seiten', '4 rechte Winkel'], 'u = 4 · a', 'A = a · a', '', ['a', 'a', 'a', 'a']],
  ['Rechteck', [[-90, 52], [90, 52], [90, -52], [-90, -52]], [1, 2, 1, 2], 1, ['gegenüberliegende Seiten gleich lang', '4 rechte Winkel'], 'u = 2 · a + 2 · b', 'A = a · b', '', ['a', 'b', 'a', 'b']],
  ['Parallelogramm', [[-105, 50], [55, 50], [105, -50], [-55, -50]], [1, 2, 1, 2], 0, ['gegenüberliegende Seiten parallel', 'gegenüberliegende Winkel gleich groß'], 'u = 2 · a + 2 · b', 'A = a · h', 'h', ['a', 'b', 'a', 'b']],
  ['Raute', [[-95, 0], [0, 62], [95, 0], [0, -62]], [1, 1, 1, 1], 0, ['4 gleich lange Seiten', 'Diagonalen stehen senkrecht aufeinander'], 'u = 4 · a', 'A = e · f : 2', 'ef', ['a', 'a', 'a', 'a']],
  ['Drachen', [[-98, 0], [40, 62], [98, 0], [40, -62]], [1, 2, 2, 1], 0, ['zweimal zwei gleich lange Nachbarseiten', 'Diagonalen stehen senkrecht aufeinander'], 'u = 2 · a + 2 · b', 'A = e · f : 2', 'ef', ['a', 'b', 'b', 'a']],
  ['Trapez', [[-105, 50], [105, 50], [50, -50], [-68, -50]], [0, 0, 0, 0], 0, ['2 Seiten sind parallel', 'Höhe h steht senkrecht auf a und c'], 'u = a + b + c + d', 'A = (a + c) : 2 · h', 'h', ['a', 'b', 'c', 'd']]];
B.ma_vierecke = { name: 'Vierecke', gruppe: 'Mathe', def: { eig: true, formeln: true }, felder: [{ k: 'eig', l: 'Eigenschaften zeigen', typ: 'check' }, { k: 'formeln', l: 'Formeln für Umfang u und Flächeninhalt A zeigen', typ: 'check' }],
  gen: (d, P) => { const W = 1240, cw = 390, ch = 230 + (d.eig ? 66 : 0) + (d.formeln ? 70 : 0); let s = '';
    VIER.forEach(([n, p, str, re, eig, u, A, zus, sn], i) => { const x = 20 + (i % 3) * 402, y = 78 + Math.floor(i / 3) * (ch + 12), cx = x + cw / 2, cy = y + 132, c = [BLAU, GRUEN, ORANGE, LILA, ROT, TUERKIS][i], q = p.map(a => [a[0] + cx, a[1] + cy]);
      s += ka(x, y, cw, ch, '#ffffff', c, 2.5, 14) + t(cx, y + 28, n, 26, c, { m: 1, b: 1 }) + pf('M' + q.map(a => a.map(f).join(' ')).join('L') + 'Z', c + '22', c, 3.5);
      q.forEach((a, j) => { const b = q[(j + 1) % 4], v = q[(j + 3) % 4]; if (str[j]) s += strichl(a, b, str[j], c); if (re) s += rw(a, b, v, DK);
        const mx = (a[0] + b[0]) / 2, my = (a[1] + b[1]) / 2, L = Math.hypot(b[0] - a[0], b[1] - a[1]), nx = -(b[1] - a[1]) / L, ny = (b[0] - a[0]) / L; s += fe(mx + nx * 20, my + ny * 20, sn[j], 21, DK, { m: 1, b: 1 }); });
      if (zus === 'h') { const hx = cx - 40; s += li(hx, cy - 50, hx, cy + 50, DK, 2.5, 'stroke-dasharray="7 5"') + fe(hx + 15, cy, 'h', 21, DK, { m: 1, b: 1 }) + rw([hx, cy + 50], [hx - 20, cy + 50], [hx, cy], DK); }
      if (zus === 'ef') { const kx = q[1][0]; s += li(q[0][0], cy, q[2][0], cy, DK, 2, 'stroke-dasharray="7 5"') + li(kx, q[1][1], kx, q[3][1], DK, 2, 'stroke-dasharray="7 5"') + fe(q[0][0] + 45, cy - 12, 'e', 20, DK, { m: 1, b: 1 }) + fe(kx - 13, cy + 28, 'f', 20, DK, { m: 1, b: 1 }) + rw([kx, cy], [kx + 20, cy], [kx, cy - 20], DK); }
      let yy = y + 236; if (d.eig) { eig.forEach((e, k) => { s += fe(x + 14, yy + k * 27, '•', 20, c) + t(x + 30, yy + k * 27, e, 19, DK); }); yy += 66; }
      if (d.formeln) s += ka(x + 12, yy - 14, cw - 24, 66, c + '18', 'none', 0, 8) + t(x + 26, yy + 4, u, 22, DK, { b: 1 }) + t(x + 26, yy + 34, A, 22, DK, { b: 1 }); });
    return blatt(W, 78 + 2 * (ch + 12) + 8, '🔷 Vierecke', s, P); } };
B.ma_vierecke.schnell = [um('📋 Eigenschaften ein/aus', 'eig'), um('🧮 Formeln ein/aus', 'formeln')];

/* ---------- Mathe: Winkelarten ---------- */
const WINKEL = [['spitzer Winkel', 'zwischen 0° und 90°', 50], ['rechter Winkel', 'genau 90°', 90], ['stumpfer Winkel', 'zwischen 90° und 180°', 130], ['gestreckter Winkel', 'genau 180°', 180], ['überstumpfer Winkel', 'zwischen 180° und 360°', 250], ['Vollwinkel', 'genau 360°', 360]];
B.ma_winkel = { name: 'Winkelarten', gruppe: 'Mathe', def: { namen: true, grad: true }, felder: [{ k: 'namen', l: 'Namen zeigen', typ: 'check' }, { k: 'grad', l: 'Gradbereiche zeigen', typ: 'check' }],
  gen: (d, P) => { const W = 1100, cw = 344; let s = '';
    WINKEL.forEach(([n, b, g], i) => { const x = 20 + (i % 3) * 358, y = 78 + Math.floor(i / 3) * 312, c = [BLAU, GRUEN, ORANGE, LILA, ROT, TUERKIS][i], sx = x + (g < 90 ? 100 : g === 90 ? 120 : cw / 2), sy = y + (g < 180 ? 178 : g === 180 ? 150 : 118), a = g * Math.PI / 180, r = 46, L = g < 180 ? 125 : 110, e = [sx + r * Math.cos(a), sy - r * Math.sin(a)], S = [sx + L * Math.cos(a), sy - L * Math.sin(a)];
      s += ka(x, y, cw, 300, '#ffffff', c, 2.5, 14);
      s += g === 360 ? `<circle cx="${f(sx)}" cy="${f(sy)}" r="${r}" fill="${c}33" stroke="${c}" stroke-width="3"/>` : `<path d="M${f(sx)} ${f(sy)}L${f(sx + r)} ${f(sy)}A${r} ${r} 0 ${g > 180 ? 1 : 0} 0 ${f(e[0])} ${f(e[1])}Z" fill="${c}33"/><path d="M${f(sx + r)} ${f(sy)}A${r} ${r} 0 ${g > 180 ? 1 : 0} 0 ${f(e[0])} ${f(e[1])}" fill="none" stroke="${c}" stroke-width="3"/>`;
      if (g === 90) s += `<circle cx="${f(sx + 18)}" cy="${f(sy - 18)}" r="4" fill="${c}"/>`;
      s += li(sx, sy, sx + L, sy, DK, 4, 'stroke-linecap="round"') + (g === 360 ? '' : li(sx, sy, S[0], S[1], DK, 4, 'stroke-linecap="round"')) + `<circle cx="${f(sx)}" cy="${f(sy)}" r="6" fill="${DK}"/>`;
      if (d.namen) s += t(x + cw / 2, y + 234, n, 25, c, { m: 1, b: 1 }); if (d.grad) s += t(x + cw / 2, y + 268, b, 21, DK, { m: 1 }); });
    return blatt(W, 78 + 2 * 312 + 6, '📐 Winkelarten', s, P); } };
B.ma_winkel.schnell = [um('🏷 Namen ein/aus', 'namen'), um('° Gradbereiche ein/aus', 'grad')];

/* ---------- Mathe: Teilbarkeitsregeln mit Probierzahl ---------- */
const quer = z => String(z).split('').reduce((a, b) => a + +b, 0);
const TEILER = [[2, 'Die letzte Ziffer ist 0, 2, 4, 6 oder 8.', z => 'letzte Ziffer ' + z % 10], [3, 'Die Quersumme ist durch 3 teilbar.', z => 'Quersumme ' + quer(z)], [4, 'Die Zahl aus den letzten beiden Ziffern ist durch 4 teilbar.', z => 'letzte Ziffern ' + String(z % 100).padStart(2, '0')], [5, 'Die letzte Ziffer ist 0 oder 5.', z => 'letzte Ziffer ' + z % 10],
  [6, 'Die Zahl ist durch 2 und durch 3 teilbar.', z => (z % 2 ? 'nicht ' : '') + 'durch 2, ' + (z % 3 ? 'nicht ' : '') + 'durch 3'], [9, 'Die Quersumme ist durch 9 teilbar.', z => 'Quersumme ' + quer(z)], [10, 'Die letzte Ziffer ist 0.', z => 'letzte Ziffer ' + z % 10]];
/* ★ zwei- und dreistellig · ★★ drei- und vierstellig · ★★★ fünfstellig */
const teilbarNeu = (d, n = d.niveau || '2') => { const m = wahl([2, 3, 4, 5, 6, 9, 10, 12, 36, 45, 60, 90]), [a, b] = { 1: [30, 400], 2: [400, 9999], 3: [10000, 99999] }[n], lo = Math.ceil(a / m), hi = Math.floor(b / m); return { ...d, niveau: n, zahl: String(m * (lo + Math.floor(Math.random() * (hi - lo + 1)))), auf: [] }; };
B.ma_teilbar = { name: 'Teilbarkeitsregeln', gruppe: 'Mathe', def: { zahl: '2316', offen: [], regeln: true }, felder: [{ k: 'zahl', l: 'Zahl zum Prüfen', typ: 'text' }, { k: 'regeln', l: 'Regeln zeigen', typ: 'check' }],
  gen: (d, P) => { const W = 1160, z = Math.max(1, Math.round(Math.abs(num(String(d.zahl).replace(/[.\s]/g, ''), 2316)))), auf = new Set(d.auf || []), teile = [], C = [BLAU, GRUEN, ORANGE, ROT, LILA, TUERKIS, GRAU]; let s = ka(20, 78, W - 40, 48, '#1f2937') + fe(36, 102, 'teilbar durch', 22, '#fff', { b: 1 }) + fe(210, 102, 'Regel', 22, '#fff', { b: 1 }) + fe(800, 102, 'Prüfe: ' + zahl(z), 24, '#ffe08a', { b: 1 });
    TEILER.forEach(([n, r, w], i) => { const y = 134 + i * 66, ja = z % n === 0, c = C[i]; s += ka(20, y, W - 40, 58, c + (P.ink === '#1a1a1a' ? '14' : '44')) + ka(20, y, 160, 58, c) + fe(100, y + 30, n, 32, '#fff', { m: 1, b: 1 }) + (d.regeln ? t(206, y + 30, r, 21, P.ink) : li(206, y + 44, 770, y + 44, GRAU, 1.5, 'stroke-dasharray="6 6"')) + li(784, y + 8, 784, y + 50, GRAU, 1.5);
      if (auf.has(i)) s += `<circle cx="820" cy="${y + 29}" r="18" fill="${ja ? GRUEN : ROT}"/>` + (ja ? pf(`M811 ${y + 30}l7 8l12 -16`, 'none', '#fff', 4) : pf(`M812 ${y + 21}l16 16M828 ${y + 21}l-16 16`, 'none', '#fff', 4)) + fe(850, y + 30, w(z), 20, P.ink); else s += ka(800, y + 9, 316, 40, 'none', GRAU, 2, 8, 'stroke-dasharray="6 5"') + fe(958, y + 30, 'ja oder nein?', 19, P.ink, { m: 1 });
      teile.push({ id: 'p' + i, x: 786, y, w: 354, h: 58 }); });
    return mitLeiste({ ...blatt(W, 134 + 7 * 66 + 10, '➗ Teilbarkeitsregeln', s, P), teile }, P, d, auf.size); },
  tippen: (o, id) => tippe(o, d => { if (id === 'neu') return teilbarNeu(d); if (T.stufeAus(id)) return T.stufeAus(id) === (d.niveau || '2') ? d : teilbarNeu(d, T.stufeAus(id)); if (id === 'l_alle') return { ...d, auf: (d.auf || []).length ? [] : TEILER.map((_, i) => i) }; const s = new Set(d.auf || []), i = +id.slice(1); s.has(i) ? s.delete(i) : s.add(i); return { ...d, auf: [...s] }; }) };
B.ma_teilbar.schnell = [{ l: '🎲 Neue Zahlen', f: dd => ({ d: teilbarNeu(dd) }) }, { l: '👁 Alles aufdecken / verdecken', f: dd => ({ d: { ...dd, auf: (dd.auf || []).length ? [] : TEILER.map((_, i) => i) } }) }, um('📋 Regeln ein/aus', 'regeln')];

/* ---------- Mathe: Dreisatz-Tabelle ---------- */
B.ma_dreisatz = { name: 'Dreisatz-Tabelle', gruppe: 'Mathe', def: { g1: 'Hefte', g2: 'Preis in €', a: '3', b: '4,50', c: '5', anti: false, zu: [], leer: false },
  felder: [{ k: 'g1', l: 'Linke Spalte', typ: 'text' }, { k: 'g2', l: 'Rechte Spalte (gesucht)', typ: 'text' }, { k: 'a', l: 'gegeben links', typ: 'text' }, { k: 'b', l: 'gegeben rechts', typ: 'text' }, { k: 'c', l: 'gesucht für', typ: 'text' }, { k: 'anti', l: 'antiproportional (je mehr, desto weniger)', typ: 'check' }, { k: 'leer', l: 'Leer zum Ausfüllen', typ: 'check' }],
  gen: (d, P) => { const W = 1000, a = num(d.a, 3) || 1, b = num(d.b, 1), c = num(d.c, 5) || 1, e1 = d.anti ? b * a : b / a, e2 = d.anti ? e1 / c : e1 * c, zu = new Set(d.zu || []), teile = [], X = [260, 500, 740], Y = [150, 240, 330]; let s = '';
    const R = v => (Math.abs(v - Math.round(v * 100) / 100) > 1e-9 ? '≈ ' : '') + zahl(v, 2), geld = /€/.test(d.g2) ? v => (Math.abs(v - Math.round(v * 100) / 100) > 1e-9 ? '≈ ' : '') + tsd(v.toLocaleString('de-DE', { minimumFractionDigits: Number.isInteger(v) ? 0 : 2, maximumFractionDigits: 2 })) : R;
    s += ka(X[0], 82, 240, 52, BLAU, '#fff', 2, 8) + ka(X[1], 82, 240, 52, GRUEN, '#fff', 2, 8) + fe(X[0] + 120, 108, d.leer ? '' : d.g1, 24, '#fff', { m: 1, b: 1 }) + fe(X[1] + 120, 108, d.leer ? '' : d.g2, 24, '#fff', { m: 1, b: 1 });
    const feld = (id, x, y, w, h, txt, g, col, m) => { teile.push({ id, x, y, w, h }); if (d.leer) return ''; return zu.has(id) ? ka(x + w / 2 - 38, y + h / 2 - 21, 76, 42, 'none', GRAU, 2, 8, 'stroke-dasharray="6 5"') + fe(x + w / 2, y + h / 2, '?', 26, GRAU, { m: 1, b: 1 }) : (/^(l|r0)/.test(id) ? fe : t)(x + w / 2, y + h / 2, txt, g, col, { m: 1, b: 1 }); }; /* Gegebenes bleibt beim Erarbeiten stehen */
    Y.forEach((y, i) => { s += ka(X[0], y, 240, 76, P.papier, BLAU, 2, 8) + ka(X[1], y, 240, 76, P.papier, GRUEN, 2, 8); s += feld('l' + i, X[0], y, 240, 76, zahl([a, 1, c][i]), 34, P.ink) + feld('r' + i, X[1], y, 240, 76, geld([b, e1, e2][i]), 34, P.ink); });
    [0, 1].forEach(i => { const y1 = Y[i] + 46, y2 = Y[i + 1] + 30, zl = i ? '· ' + zahl(c) : ': ' + zahl(a), zr = d.anti ? (i ? ': ' + zahl(c) : '· ' + zahl(a)) : zl, col = i ? ORANGE : LILA;
      s += `<path d="M${X[0] - 6} ${y1}C${X[0] - 70} ${y1 + 6} ${X[0] - 70} ${y2 - 6} ${X[0] - 18} ${y2}" fill="none" stroke="${col}" stroke-width="4"/>` + spitze(X[0] - 5, y2, 0.12, col, 17) + `<path d="M${X[2] + 6} ${y1}C${X[2] + 70} ${y1 + 6} ${X[2] + 70} ${y2 - 6} ${X[2] + 18} ${y2}" fill="none" stroke="${col}" stroke-width="4"/>` + spitze(X[2] + 5, y2, Math.PI - 0.12, col, 17);
      s += feld('pl' + i, 40, (y1 + y2) / 2 - 28, 150, 56, zl, 30, P.ink) + feld('pr' + i, 812, (y1 + y2) / 2 - 28, 150, 56, zr, 30, P.ink); });
    s += fe(W / 2, 438, d.anti ? 'antiproportional: Rechts rechnet man umgekehrt.' : 'proportional: Rechts rechnet man genauso wie links.', 22, P.ink, { m: 1 });
    return { ...blatt(W, 468, '⚖️ Dreisatz', s, P), teile }; },
  tippen: (o, id) => tippe(o, d => { const s = new Set(d.zu || []); s.has(id) ? s.delete(id) : s.add(id); return { ...d, zu: [...s] }; }) };
B.ma_dreisatz.schnell = [{ l: '🙈 Rechnung verdecken / zeigen', f: dd => ({ d: { ...dd, zu: (dd.zu || []).length ? [] : ['r1', 'r2', 'pl0', 'pl1', 'pr0', 'pr1'] } }) }, { l: '⇅ proportional / antiproportional', f: dd => ({ d: { ...dd, ...(dd.anti ? { anti: false, g1: 'Hefte', g2: 'Preis in €', a: '3', b: '4,50', c: '5' } : { anti: true, g1: 'Personen', g2: 'Stunden', a: '4', b: '6', c: '3' }) } }) }, um('⬜ Leer / ausgefüllt', 'leer')];
ET.Mathe.push('ma_einheiten', 'ma_vierecke', 'ma_winkel', 'ma_teilbar', 'ma_dreisatz');

/* ---------- Klasse: Projektplan und Streit klären ---------- */
B.kl_projekt = { name: 'Projektplan', gruppe: 'Klassenleben', def: { projekt: '', ziel: '', aufgaben: '', zeilen: 6, fertig: [] }, felder: [{ k: 'projekt', l: 'Projekt', typ: 'text' }, { k: 'ziel', l: 'Fertig bis', typ: 'text' }, { k: 'aufgaben', l: 'Aufgaben (je Zeile: Aufgabe; Wer; Bis wann)', typ: 'liste' }],
  gen: (d, P) => { const A = String(d.aufgaben || '').split(/\r?\n/).filter(z => z.trim()).map(z => z.split(';').map(q => q.trim())), n = Math.max(A.length, T.clamp(+d.zeilen || 6, 2, 14)), W = 1160, X = [20, 610, 850, 1040], fertig = new Set(d.fertig || []), teile = []; let s = fe(30, 96, 'Projekt:', 23, P.ink, { b: 1 }) + (d.projekt ? fe(130, 96, d.projekt, 23, P.ink) : li(130, 110, 690, 110, GRAU, 1.5)) + fe(720, 96, 'Fertig bis:', 23, P.ink, { b: 1 }) + (d.ziel ? fe(845, 96, d.ziel, 23, P.ink) : li(845, 110, 1130, 110, GRAU, 1.5));
    s += ka(20, 128, W - 40, 44, '#1f2937') + ['Was ist zu tun?', 'Wer?', 'Bis wann?', 'Fertig'].map((k, i) => fe(X[i] + 14, 151, k, 22, '#fff', { b: 1 })).join('');
    for (let i = 0; i < n; i++) { const y = 178 + i * 64, z = A[i] || [], ok = fertig.has(i); s += ka(20, y, W - 40, 58, ok ? '#2e7d3233' : i % 2 ? '#1565c012' : '#1565c022') + [1, 2, 3].map(k => li(X[k], y + 6, X[k], y + 52, GRAU, 1.2)).join('') + [0, 1, 2].map(k => z[k] ? fe(X[k] + 14, y + 30, z[k], 21, P.ink) : '').join('');
      s += ka(X[3] + 34, y + 12, 34, 34, ok ? GRUEN : P.papier, ok ? GRUEN : GRAU, 2.5, 7) + (ok ? pf(`M${X[3] + 41} ${y + 29}l8 9l13 -18`, 'none', '#fff', 4.5) : ''); teile.push({ id: 'z' + i, x: X[3], y, w: 100, h: 58 }); }
    return { ...blatt(W, 178 + n * 64 + 12, '🗂️ Projektplan', s, P), teile }; },
  tippen: (o, id) => tippe(o, d => { const s = new Set(d.fertig || []), i = +id.slice(1); s.has(i) ? s.delete(i) : s.add(i); return { ...d, fertig: [...s] }; }) };
B.kl_projekt.schnell = [{ l: '＋ Zeile', f: dd => ({ d: { ...dd, zeilen: Math.min(14, (+dd.zeilen || 6) + 1) } }) }, { l: '− Zeile', f: dd => ({ d: { ...dd, zeilen: Math.max(2, (+dd.zeilen || 6) - 1) } }) }];
T.uebersichtBauen('kl_streit', 'Streit klären', { schritte: { t: 'Streit klären in fünf Schritten', sp: [['Schritt', 2.6], ['Das passiert', 4.2], ['Diese Fragen helfen', 4.6]], z: [
  ['1. Beruhigen|Stopp', 'Alle machen eine Pause, bis niemand mehr wütend redet.', 'Brauche ich noch Zeit? Wer kann uns helfen?'],
  ['2. Erzählen|nacheinander', 'Jede Seite erzählt. Die andere hört zu und unterbricht nicht.', 'Was ist passiert? Was habe ich selbst getan?'],
  ['3. Verstehen|Gefühle', 'Jede Seite sagt mit eigenen Worten, was die andere gesagt hat.', 'Wie ging es dir dabei? Was war dir wichtig?'],
  ['4. Lösungen suchen|sammeln', 'Alle Vorschläge zählen. Bewertet wird erst danach.', 'Was kann ich tun? Was wünsche ich mir von dir?'],
  ['5. Vereinbaren|festhalten', 'Beide Seiten einigen sich auf eine Lösung und schreiben sie auf.', 'Ist das fair für beide? Wann prüfen wir, ob es klappt?']], fuss: 'Bei Gewalt, Drohungen oder Mobbing sofort eine Lehrkraft holen.' } }, 'schritte', '🤝');
ET.Klassenleben.push('kl_projekt', 'kl_streit');

/* ---------- Erdkunde: Gradnetz auf der (vereinfachten) Weltkarte; 1° = 4 px ---------- */
const STAEDTE = [['Berlin', 52.5, 13.4], ['New York', 40.7, -74], ['Kairo', 30, 31.2], ['Sydney', -33.9, 151.2], ['Rio de Janeiro', -22.9, -43.2], ['Tokio', 35.7, 139.7], ['Kapstadt', -33.9, 18.4], ['Quito', -0.2, -78.5], ['Moskau', 55.8, 37.6], ['Mumbai', 19.1, 72.9], ['Mexiko-Stadt', 19.4, -99.1], ['Nairobi', -1.3, 36.8]];
const grad = (v, p, m) => Math.round(Math.abs(v)) + '°' + (Math.round(v) === 0 ? '' : v > 0 ? ' ' + p : ' ' + m);
B.ge_gradnetz = { name: 'Gradnetz: Koordinaten ablesen', gruppe: 'Gesellschaft', def: { la: 50, lo: 10, ort: '', zeig: true, zahlen: true }, felder: [{ k: 'zeig', l: 'Koordinaten zeigen', typ: 'check' }, { k: 'zahlen', l: 'Gradzahlen am Rand zeigen', typ: 'check' }],
  gen: (d, P) => { const x0 = 80, y0 = 112, X = lo => x0 + (lo + 180) * 4, Y = la => y0 + (84 - la) * 4, W = 1600, K = T.karteSVG('karte_welt', { farbig: true }, { ...P, ink: '#1a1a1a', papier: '#fff' }, (w, h, o) => o, esc), teile = []; let s = `<g transform="translate(${x0} ${y0})" opacity=".85">${K.svg}</g>`;
    for (let lo = -180; lo <= 180; lo += 10) { const h = lo % 30 === 0; s += li(X(lo), y0, X(lo), y0 + 656, lo === 0 ? ROT : '#475569', lo === 0 ? 3.5 : h ? 1.6 : 0.6, h ? '' : 'opacity=".55"'); if (h && d.zahlen) s += fe(X(lo), y0 - 16, grad(lo, 'O', 'W').replace('180° O', '180°').replace('180° W', '180°'), 19, P.ink, { m: 1, b: lo === 0 }); }
    for (let la = -80; la <= 80; la += 10) { const h = la % 30 === 0; s += li(x0, Y(la), x0 + 1440, Y(la), la === 0 ? ROT : '#475569', la === 0 ? 3.5 : h ? 1.6 : 0.6, h ? '' : 'opacity=".55"'); if ((h || Math.abs(la) === 80) && d.zahlen) s += fe(x0 - 10, Y(la), grad(la, 'N', 'S'), 19, P.ink, { e: 1, b: la === 0 }); }
    s += ka(X(-178), Y(0) - 28, 96, 24, '#ffffffdd', 'none', 0, 5) + fe(X(-176), Y(0) - 16, 'Äquator', 20, ROT, { b: 1 }) + ka(X(0) + 6, y0 + 628, 128, 24, '#ffffffdd', 'none', 0, 5) + fe(X(0) + 11, y0 + 640, 'Nullmeridian', 20, ROT, { b: 1 });
    const la = T.clamp(+d.la || 0, -80, 84), lo = T.clamp(+d.lo || 0, -180, 180), px = X(lo), py = Y(la);
    if (d.zeig) s += li(px, py, px, Y(0), BLAU, 5, 'stroke-dasharray="12 7"') + li(px, py, X(0), py, GRUEN, 5, 'stroke-dasharray="12 7"');
    s += `<circle cx="${f(px)}" cy="${f(py)}" r="12" fill="#ffd54f" stroke="${DK}" stroke-width="4"/>`; if (d.ort) { const li2 = lo > 120; const bw = d.ort.length * 13 + 16; s += ka(li2 ? px - 18 - bw : px + 18, py - 44, bw, 32, '#fff', DK, 1.5, 6) + fe(li2 ? px - 26 : px + 26, py - 28, d.ort, 22, DK, { b: 1, e: li2 }); }
    const yE = y0 + 680; s += fe(x0, yE + 24, d.ort || 'Punkt', 28, P.ink, { b: 1 }); s += d.zeig ? t(x0 + 250, yE + 24, 'Breite: ' + grad(la, 'Nord', 'Süd'), 28, P.ink, { b: 1 }) + t(x0 + 600, yE + 24, 'Länge: ' + grad(lo, 'Ost', 'West'), 28, P.ink, { b: 1 }) : fe(x0 + 250, yE + 24, 'Breite: ____    Länge: ____', 28, P.ink, { b: 1 });
    for (let i = 0; i < 37; i++) for (let j = 0; j < 17; j++) teile.push({ id: `g${i}_${j}`, x: X(-180 + i * 10) - 20, y: Y(80 - j * 10) - 20, w: 40, h: 40 }); teile.push({ id: 'zeig', x: x0 + 240, y: yE, w: 900, h: 50 });
    return { ...blatt(W, yE + 62, '🌐 Gradnetz: Koordinaten ablesen', s, P), teile }; },
  tippen: (o, id) => tippe(o, d => { if (id === 'zeig') return { ...d, zeig: !d.zeig }; const [i, j] = id.slice(1).split('_').map(Number); return { ...d, lo: -180 + i * 10, la: 80 - j * 10, ort: '', zeig: false }; }) };
B.ge_gradnetz.schnell = [{ l: '🎲 Neuer Punkt', f: dd => ({ d: { ...dd, lo: 10 * (Math.floor(Math.random() * 33) - 16), la: 10 * (Math.floor(Math.random() * 13) - 6), ort: '', zeig: false } }) }, { l: '🏙 Stadt suchen', f: dd => { const s = wahl(STAEDTE.filter(x => x[0] !== dd.ort)); return { d: { ...dd, ort: s[0], la: s[1], lo: s[2], zeig: false } }; } }, um('👁 Koordinaten ein/aus', 'zeig')];

/* ---------- Erdkunde: Aufbau der Erde. Radien maßstäblich (6371 km = 300 px); Küsten aus der Weltkarte, orthografisch projiziert ---------- */
const kugel = (cx, cy, R, l0, b0) => { const K = T.karteSVG('karte_welt', { farbig: false }, { ink: '#000000', papier: '#fff' }, (w, h, o) => o, esc), r = Math.PI / 180, B0 = b0 * r; let s = '';
  for (const m of K.svg.matchAll(/<polygon points="([^"]+)"/g)) { const roh = m[1].split(' ').map(p => { const [x, y] = p.split(',').map(Number); return [x / 4 - 180, 84 - y / 4]; }), dicht = [];
    roh.forEach((a, i) => { const b = roh[(i + 1) % roh.length], n = Math.max(1, Math.ceil(Math.hypot(b[0] - a[0], b[1] - a[1]) / 4)); for (let k = 0; k < n; k++) dicht.push([a[0] + (b[0] - a[0]) * k / n, a[1] + (b[1] - a[1]) * k / n]); });
    let sicht = 0; const q = dicht.map(([lo, la]) => { const L = (lo - l0) * r, p = la * r, c = Math.sin(B0) * Math.sin(p) + Math.cos(B0) * Math.cos(p) * Math.cos(L); let x = Math.cos(p) * Math.sin(L), y = Math.cos(B0) * Math.sin(p) - Math.sin(B0) * Math.cos(p) * Math.cos(L); if (c < 0) { const h = Math.hypot(x, y) || 1; x /= h; y /= h; } else sicht++; return f(cx + R * x) + ' ' + f(cy - R * y); });
    if (sicht > 2) s += `<path d="M${q.join('L')}Z" fill="url(#gLand)" stroke="#5d7a3a" stroke-width="1"/>`; } return s; };
const SCHALEN = [['Erdkruste', '0 bis etwa 35 km (unter Ozeanen 5 bis 10 km)', 'fest', 6371, '#6d4c41'], ['Oberer Erdmantel', 'bis etwa 660 km', 'fest, in Teilen zähplastisch', 6336, '#d8431f'], ['Unterer Erdmantel', 'bis etwa 2 900 km', 'fest, sehr heiß', 5711, '#ef6c1a'], ['Äußerer Erdkern', 'bis etwa 5 150 km', 'flüssig: Eisen und Nickel', 3480, '#f9a825'], ['Innerer Erdkern', 'bis 6 371 km', 'fest: Eisen und Nickel, über 5 000 °C', 1220, '#fff3b0']];
let globus = null;
B.ge_erdaufbau = { name: 'Aufbau der Erde', gruppe: 'Gesellschaft', def: { leer: false }, felder: [{ k: 'leer', l: 'Leer zum Beschriften', typ: 'check' }],
  gen: (d, P) => { const W = 1240, H = 740, cx = 340, cy = 405, R = 300, a0 = -62 * Math.PI / 180, a1 = 40 * Math.PI / 180; if (globus == null) globus = kugel(cx, cy, R, 5, 22);
    let s = `<defs><radialGradient id="gMeer" cx=".35" cy=".3" r=".8"><stop offset="0" stop-color="#6db7ea"/><stop offset=".6" stop-color="#2374b8"/><stop offset="1" stop-color="#0b3560"/></radialGradient><linearGradient id="gLand" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#a7b77a"/><stop offset="1" stop-color="#7a944c"/></linearGradient><radialGradient id="gSch" cx=".35" cy=".3" r=".8"><stop offset=".45" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".5"/></radialGradient></defs>`;
    s += `<circle cx="${cx}" cy="${cy}" r="${R}" fill="url(#gMeer)"/>` + globus + `<circle cx="${cx}" cy="${cy}" r="${R}" fill="url(#gSch)"/>`;
    const sek = (r, c, st) => `<path d="M${cx} ${cy}L${f(cx + r * Math.cos(a0))} ${f(cy + r * Math.sin(a0))}A${f(r)} ${f(r)} 0 0 1 ${f(cx + r * Math.cos(a1))} ${f(cy + r * Math.sin(a1))}Z" fill="${c}" stroke="${st}" stroke-width="1.2"/>`;
    SCHALEN.forEach(([, , , km, c], i) => { s += sek(i ? km / 6371 * R : R, c, '#4e342e'); });
    s += `<path d="M${f(cx + R * Math.cos(a0))} ${f(cy + R * Math.sin(a0))}L${cx} ${cy}L${f(cx + R * Math.cos(a1))} ${f(cy + R * Math.sin(a1))}" fill="none" stroke="#3e2723" stroke-width="2.5"/>`;
    const rm = [299, 283, 216, 110, 32], wi = [-48, -31, -8, 6, 20]; SCHALEN.forEach(([n, tief, zu], i) => { const y = 92 + i * 126, a = wi[i] * Math.PI / 180, px = cx + rm[i] * Math.cos(a), py = cy + rm[i] * Math.sin(a), c = ['#6d4c41', '#c43c1c', '#b84c0a', '#8a5a00', '#6b5b00'][i];
      s += `<path d="M${f(px)} ${f(py)}L${690} ${y + 52}L716 ${y + 52}" fill="none" stroke="${P.ink}" stroke-width="2.2"/><circle cx="${f(px)}" cy="${f(py)}" r="6" fill="#fff" stroke="${DK}" stroke-width="2.5"/>` + ka(716, y, 500, 108, '#ffffff', c, 2.5, 12);
      if (!d.leer) s += t(734, y + 24, n, 25, c, { b: 1 }) + t(734, y + 56, tief, 20, DK) + t(734, y + 84, zu, 20, DK); });
    return blatt(W, H, '🌍 Aufbau der Erde', s, P); } };
B.ge_erdaufbau.schnell = [um('⬜ Leer / beschriftet', 'leer')];

/* ---------- Erdkunde: Wettersymbole zum Hinlegen ---------- */
const wolke = (x, y, k, a = '#ffffff', b = '#90a4ae') => `<path transform="translate(${x} ${y}) scale(${k})" d="M-34 18a17 17 0 0 1 2 -34a24 24 0 0 1 45 -7a19 19 0 0 1 20 41Z" fill="${a}" stroke="${b}" stroke-width="3" stroke-linejoin="round"/>`;
const sonne = (x, y, r) => { let s = ''; for (let i = 0; i < 8; i++) { const a = i * Math.PI / 4; s += li(x + Math.cos(a) * (r + 6), y + Math.sin(a) * (r + 6), x + Math.cos(a) * (r + 16), y + Math.sin(a) * (r + 16), '#f59e0b', 5, 'stroke-linecap="round"'); } return s + `<circle cx="${x}" cy="${y}" r="${r}" fill="#fbbf24" stroke="#f59e0b" stroke-width="2.5"/>`; };
const tropfen = l => l.map(([x, y]) => `<path d="M${x} ${y}q-7 11 0 14q7 -3 0 -14" fill="#1e88e5"/>`).join('');
const flocke = (x, y) => [0, 60, 120].map(g => { const a = g * Math.PI / 180; return li(x - 8 * Math.cos(a), y - 8 * Math.sin(a), x + 8 * Math.cos(a), y + 8 * Math.sin(a), '#4fa3d9', 2.6, 'stroke-linecap="round"'); }).join('');
const WETTER = { sonne: ['sonnig', () => sonne(60, 60, 24)], heiter: ['heiter', () => sonne(74, 44, 20) + wolke(52, 72, 0.85)], wolkig: ['bewölkt', () => wolke(72, 46, 0.8, '#cfd8dc') + wolke(52, 68, 1)], regen: ['Regen', () => wolke(60, 46, 1.1, '#b0bec5', '#607d8b') + tropfen([[36, 76], [54, 84], [72, 76], [88, 84]])],
  schauer: ['Schauer', () => sonne(80, 36, 17) + wolke(56, 56, 0.95, '#eceff1') + tropfen([[42, 82], [60, 88], [76, 82]])], gewitter: ['Gewitter', () => wolke(60, 42, 1.1, '#78909c', '#455a64') + `<path d="M64 62L46 90H60L52 112L80 80H66L74 62Z" fill="#fdd835" stroke="#c79100" stroke-width="2" stroke-linejoin="round"/>`], schnee: ['Schnee', () => wolke(60, 44, 1.1, '#eceff1') + flocke(38, 84) + flocke(60, 96) + flocke(82, 84)],
  nebel: ['Nebel', () => [38, 54, 70, 86].map((y, i) => li(24 + i % 2 * 10, y, 88 + i % 2 * 10, y, '#90a4ae', 7, 'stroke-linecap="round"')).join('')], wind: ['Wind', () => pf('M18 48H78a13 13 0 1 0 -13 -14M18 66H96a13 13 0 1 1 -13 14M18 84H62a11 11 0 1 1 -11 12', 'none', '#546e7a', 5.5, 'stroke-linecap="round"')],
  hoch: ['Hochdruck', () => `<circle cx="60" cy="60" r="40" fill="#1565c0"/>` + fe(60, 61, 'H', 52, '#fff', { m: 1, b: 1 })], tief: ['Tiefdruck', () => `<circle cx="60" cy="60" r="40" fill="#c62828"/>` + fe(60, 61, 'T', 52, '#fff', { m: 1, b: 1 })], temp: ['Temperatur', d => ka(10, 32, 100, 56, '#ffffff', '#c62828', 3, 12) + fe(60, 61, (String(d.grad == null ? '' : d.grad) || '?') + ' °C', 30, '#b71c1c', { m: 1, b: 1 })] };
B.ge_wetter = { name: 'Wettersymbole', gruppe: 'Gesellschaft', def: { art: 'sonne', grad: '18' }, felder: [{ k: 'art', l: 'Symbol', typ: 'auswahl', opts: Object.entries(WETTER).map(([k, w]) => [k, w[0]]) }, { k: 'grad', l: 'Temperatur in °C', typ: 'text' }], gen: d => ({ w: 120, h: 120, svg: doc(120, 120, (WETTER[d.art] || WETTER.sonne)[1](d)) }) };
B.ge_wetter.schnell = [{ l: '📍 Start hier merken', aus: o => T.wetter.start(o) }, { l: '▶ Ziehen lassen', aus: () => T.wetter.ziehen() }, { l: '✕ Weg löschen', f: dd => { const d = { ...dd }; delete d.start; return { d }; } }, { l: '➡ Nächstes Symbol', f: dd => { const k = Object.keys(WETTER); return { d: { ...dd, art: k[(k.indexOf(dd.art) + 1) % k.length] } }; } }];
/* 🌦️ Schwebemenü wie bei den Schaltzeichen: Symbol antippen = auf die Tafel, neben das zuletzt eingefügte; bleibt offen bis × */
let wFenster = null, wLetztes = null, wGrad = 18;
const wetterMenue = () => {
  if (wFenster && wFenster.isConnected) { wFenster.style.zIndex = 9999; return; }
  const el = (tag, a, ...k) => { const e = Object.assign(document.createElement(tag), a); e.append(...k); return e; };
  const bild = art => 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(T.genObj('ge_wetter', { art, grad: String(wGrad) }, false).svg);
  const setze = art => { const pg = T.page(), z = pg.view.z, r = T.viewRect(), alt = wLetztes && pg.items.find(i => i.id === wLetztes.id), karte = [...pg.items].reverse().find(i => i.k === 'karte'), s = alt ? alt.w : 90 / z;
    const L = wFenster.getBoundingClientRect(), rechts = L.left > innerWidth / 2 ? Math.min(r.x1, (L.left - T.ox - pg.view.x) / z) : r.x1; let x, y, x0;
    const start = karte ? karte.x + karte.w + 24 / z : r.x0 + (r.x1 - r.x0) * 0.12, platz = start + s <= rechts;
    if (alt) { x0 = wLetztes.x0; x = alt.x + alt.w * 1.08; y = alt.y; if (x + s > rechts) { x = Math.min(x0, alt.x); y = alt.y + alt.h * 1.08; } if (y + s > r.y1 - 110 / z) { x = x0; y = r.y0 + 90 / z; } }
    else { x = x0 = platz ? start : r.x0 + 40 / z; y = r.y0 + 90 / z; }
    const o = { t: 'o', id: T.uid(), k: 'ge_wetter', d: { art, grad: String(wGrad) }, x, y, w: s, h: s, r: 0 }; T.snap(); T.addItem(o); wLetztes = { id: o.id, x0 }; T.nachEinfuegen([]); if (T.S.sel) T.S.sel = null; T.render(); T.renderOver && T.renderOver(); /* nicht markieren: Griffe lägen sonst über dem Nachbarsymbol */ };
  const tBild = el('img', { src: bild('temp'), alt: '' }), stelle = n => { wGrad = Math.max(-40, Math.min(50, wGrad + n)); tBild.src = bild('temp'); };
  const gitter = el('div', { className: 'sz-gitter' }, ...Object.entries(WETTER).map(([art, w]) => el('button', { className: 'sz-k', title: w[0] + ' – antippen: auf die Tafel', onclick: () => setze(art) }, art === 'temp' ? tBild : el('img', { src: bild(art), alt: '' }), el('span', { textContent: w[0] }))));
  const reihe = el('div', { className: 'row', style: 'justify-content:center;align-items:center;gap:8px;margin-top:8px' }, el('span', { textContent: 'Temperatur:' }), ...[[-5, '−5'], [-1, '−1'], [1, '+1'], [5, '+5']].map(([n, l]) => el('button', { textContent: l, title: 'Temperatur ändern', style: 'min-width:52px;min-height:44px;border:0;border-radius:10px;background:#fff;color:#1a1a1a;font-size:17px;font-weight:700', onclick: () => stelle(n) })));
  const kn = (txt, title, fn) => el('button', { textContent: txt, title, style: 'min-height:44px;padding:0 14px;border:0;border-radius:10px;background:#fff;color:#1a1a1a;font-size:15px;font-weight:700', onclick: fn }), bt = () => T.wetter.an() ? '⏸ Bewegung aus' : '▶ Bewegung an';
  const bew = kn(bt(), 'Regen fällt, Sonne dreht sich …', () => { T.wetter.umschalten(); bew.textContent = bt(); });
  const reihe2 = el('div', { style: 'display:flex;justify-content:center;gap:8px;margin-top:8px' }, bew, kn('▶ Ziehen lassen', 'Symbole mit gemerktem Start wandern an ihren Platz', () => { T.wetter.ziehen(); bew.textContent = bt(); }));
  wFenster = T.widget('🌦️ Wettersymbole', [gitter, reihe, reihe2, el('p', { className: 'hint', style: 'margin:6px 0 0;max-width:360px', textContent: 'Antippen setzt das Symbol auf die Tafel. Soll es wandern: Symbol antippen, „📍 Start hier merken“, dann ans Ziel ziehen.' })], Math.max(20, innerWidth - 470), 120);
  wFenster.onclose = () => { wFenster = null; wLetztes = null; }; wFenster.classList.add('schwebemenue'); T.schwebeMini && T.schwebeMini(wFenster, 'wetter'); };
(T.KACHEL_MENUES = T.KACHEL_MENUES || {}).ge_wetter = wetterMenue;
const wetterkarte = () => { const r = T.viewRect(), z = T.page().view.z, dK = { ...B.karte.def, ...T.KARTEN_STIL_DEF.stumm, gebiet: 'de' }, los = () => { const g = T.genObj('karte', dK, false), h = (r.y1 - r.y0) - 210 / z, it = { t: 'o', id: T.uid(), k: 'karte', d: dK, x: r.x0 + 40 / z, y: r.y0 + 70 / z, w: g.w * h / g.h, h, r: 0 };
    T.snap(); T.addItem(it); T.nachEinfuegen([it.id]); T.render(); wLetztes = null; wetterMenue(); }; T.ladeKarte('de').then(los).catch(() => T.toast('Kartendaten konnten nicht geladen werden.')); };
ET.Gesellschaft.push(
'ge_gradnetz', 'ge_erdaufbau', 'ge_erdaufbau:leer', 'ge_wetter'); KV['ge_erdaufbau:leer'] = { name: 'Aufbau der Erde (leer)', d: { leer: true } };
(GV.Gesellschaft = GV.Gesellschaft || []).push(['🌦️', 'Wetterkarte zum Belegen', wetterkarte]);

/* ---------- Technik: Zeichenblatt mit Rahmen und Schriftfeld (1 mm = 5 px) ---------- */
B.it_zeichenblatt = { name: 'Zeichenblatt mit Schriftfeld', gruppe: 'Technik', def: { raster: 'karo', hoch: false, titel: '', massstab: '1 : 1', material: '' }, felder: [{ k: 'raster', l: 'Raster', typ: 'auswahl', opts: [['ohne', 'ohne'], ['karo', 'Karo 5 mm'], ['iso', 'Dreiecksraster (räumlich zeichnen)']] }, { k: 'hoch', l: 'Hochformat', typ: 'check' }, { k: 'titel', l: 'Benennung (Werkstück)', typ: 'text' }, { k: 'massstab', l: 'Maßstab', typ: 'text' }, { k: 'material', l: 'Werkstoff', typ: 'text' }],
  gen: d => { const [bm, hm] = d.hoch ? [210, 297] : [297, 210], W = bm * 5, H = hm * 5, x0 = 100, y0 = 50, x1 = W - 50, y1 = H - 50; let s = `<rect width="${W}" height="${H}" fill="#fff" stroke="#94a3b8" stroke-width="2"/><defs><clipPath id="zb"><rect x="${x0}" y="${y0}" width="${x1 - x0}" height="${y1 - y0}"/></clipPath></defs><g clip-path="url(#zb)">`;
    if (d.raster === 'karo') { for (let x = x0; x <= x1; x += 25) s += li(x, y0, x, y1, '#9fc5e8', 0.9); for (let y = y0; y <= y1; y += 25) s += li(x0, y, x1, y, '#9fc5e8', 0.9); }
    if (d.raster === 'iso') { const a = 30, k = a * Math.sqrt(3) / 2, L = x1 - x0, q = Math.tan(Math.PI / 6); for (let x = x0; x <= x1; x += k) s += li(x, y0, x, y1, '#9fc5e8', 0.9); for (let y = y0 - L; y <= y1 + L; y += a) s += li(x0, y, x1, y + L * q, '#9fc5e8', 0.9) + li(x0, y, x1, y - L * q, '#9fc5e8', 0.9); }
    const sw = 800, sh = 150, sx = x1 - sw, sy = y1 - sh, spalte = sw / 4, F = (x, y, w, h, l, v) => ka(x, y, w, h, '#fff', DK, 2, 0) + fe(x + 10, y + 16, l, 16, '#475569') + (v ? fe(x + 12, y + h - 24, v, 24, DK, { b: 1 }) : '');
    s += '</g>' + ka(x0, y0, x1 - x0, y1 - y0, 'none', DK, 3.5, 0);
    s += F(sx, sy, spalte, 75, 'Name') + F(sx, sy + 75, spalte / 2, 75, 'Klasse') + F(sx + spalte / 2, sy + 75, spalte / 2, 75, 'Datum') + F(sx + spalte, sy, spalte * 2, 150, 'Benennung', d.titel) + F(sx + spalte * 3, sy, spalte, 75, 'Maßstab', d.massstab) + F(sx + spalte * 3, sy + 75, spalte, 75, 'Werkstoff', d.material) + ka(sx, sy, sw, sh, 'none', DK, 3.5, 0);
    return { w: W, h: H, svg: doc(W, H, s) }; } };
B.it_zeichenblatt.schnell = [{ l: '▦ Raster wechseln', f: dd => ({ d: { ...dd, raster: { ohne: 'karo', karo: 'iso', iso: 'ohne' }[dd.raster] || 'karo' } }) }, um('⟳ Hoch / quer', 'hoch')];
KV['it_zeichenblatt:iso'] = { name: 'Zeichenblatt mit Dreiecksraster', d: { raster: 'iso' } };

/* ---------- Technik: Linienarten und Bemaßung ---------- */
B.it_linien = { name: 'Linienarten und Bemaßung', gruppe: 'Technik', def: { leer: false }, felder: [{ k: 'leer', l: 'Leer zum Beschriften', typ: 'check' }],
  gen: (d, P) => { const W = 1240, H = 640; let s = ka(20, 80, 590, 540, '#ffffff', BLAU, 2.5, 14) + ka(630, 80, 590, 540, '#ffffff', GRUEN, 2.5, 14) + fe(40, 108, 'Linienarten', 25, BLAU, { b: 1 }) + fe(650, 108, 'Bemaßung', 25, GRUEN, { b: 1 }); const Z = (...a) => d.leer ? '' : t(...a);
    [['Volllinie, breit', 'sichtbare Kanten und Umrisse', 6, ''], ['Volllinie, schmal', 'Maßlinien, Maßhilfslinien, Schraffur', 2, ''], ['Strichlinie', 'verdeckte Kanten', 3, '18 9'], ['Strichpunktlinie', 'Mittellinien, Symmetrieachsen', 2, '30 7 4 7'], ['Freihandlinie', 'Bruchkanten, abgebrochene Teile', 2, 'f']].forEach(([n, e, w, m], i) => { const y = 162 + i * 94;
      s += (m === 'f' ? pf(`M44 ${y}q14 -13 28 0t28 0t28 0t28 0t28 0t28 0`, 'none', DK, w) : li(44, y, 212, y, DK, w, m ? `stroke-dasharray="${m}"` : '')) + Z(236, y - 14, n, 22, DK, { b: 1 }) + Z(236, y + 16, e, 19, DK) + (i < 4 ? li(40, y + 47, 590, y + 47, '#cbd5e1', 1) : ''); });
    /* Platte 80 × 50 mit Bohrung Ø 20, 1 mm = 4,2 px */
    const m = 4.2, x = 745, y = 190, w = 80 * m, h = 50 * m, cx = x + 30 * m, cy = y + 25 * m, r = 10 * m, mb = (x1, y1, x2, y2, txt, senk) => li(x1, y1, x2, y2, DK, 1.6) + (senk ? spitze(x1, y1, -Math.PI / 2, DK, 13) + spitze(x2, y2, Math.PI / 2, DK, 13) : spitze(x1, y1, Math.PI, DK, 13) + spitze(x2, y2, 0, DK, 13)) + (d.leer ? '' : senk ? `<text x="${f(x1 - 14)}" y="${f((y1 + y2) / 2)}" transform="rotate(-90 ${f(x1 - 14)} ${f((y1 + y2) / 2)})" text-anchor="middle" dominant-baseline="central" font-size="22" fill="${DK}">${txt}</text>` : t((x1 + x2) / 2, y1 - 14, txt, 22, DK, { m: 1 }));
    s += ka(x, y, w, h, '#e2e8f0', DK, 5, 0) + `<circle cx="${cx}" cy="${cy}" r="${r}" fill="#fff" stroke="${DK}" stroke-width="5"/>` + li(cx - r - 16, cy, cx + r + 16, cy, DK, 1.6, 'stroke-dasharray="20 5 3 5"') + li(cx, cy - r - 16, cx, cy + r + 16, DK, 1.6, 'stroke-dasharray="20 5 3 5"');
    s += [x, x + w].map(q => li(q, y + h + 3, q, y + h + 92, DK, 1.6)).join('') + li(cx, y + h + 3, cx, y + h + 48, DK, 1.6) + mb(x, y + h + 42, cx, y + h + 42, '30') + mb(x, y + h + 84, x + w, y + h + 84, '80') + li(x - 3, y, x - 52, y, DK, 1.6) + li(x - 3, y + h, x - 52, y + h, DK, 1.6) + mb(x - 44, y, x - 44, y + h, '50', 1);
    const q = Math.SQRT1_2; s += li(cx + r * q, cy - r * q, x + w - 90, y + 32, DK, 1.6) + li(x + w - 90, y + 32, x + w - 24, y + 32, DK, 1.6) + spitze(cx + r * q, cy - r * q, Math.PI - Math.atan2((cy - r * q) - (y + 32), (x + w - 90) - (cx + r * q)), DK, 13) + Z(x + w - 57, y + 17, 'Ø 20', 22, DK, { m: 1 });
    [['Maße stehen in Millimetern, ohne „mm“.'], ['Die Maßzahl steht über der Maßlinie.'], ['Jedes Maß wird nur einmal eingetragen.']].forEach(([e], i) => { s += fe(652, 528 + i * 30, '•', 20, GRUEN) + Z(670, 528 + i * 30, e, 20, DK); });
    return blatt(W, H, '📐 Technisches Zeichnen', s, P); } };
B.it_linien.schnell = [um('⬜ Leer / beschriftet', 'leer')];
for (const k of ['ma_einheiten', 'ma_teilbar', 'ma_dreisatz', 'kl_projekt', 'ge_gradnetz']) B[k].tippenAuswahl = true; /* auch mit dem Auswahl-Werkzeug (Maus) antippen, siehe eingabe.js */
ET.Technik.push('it_zeichenblatt', 'it_zeichenblatt:iso', 'it_linien');
})();
