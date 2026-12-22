// Tafel-App – 🎯 Rechen-Dart: Dartscheibe für Addition, Subtraktion, Multiplikation und Division
// Winkel, Richtung und Wurfstärke einstellen, Scheibe antippen (Finger, Stift, Maus) = werfen.
// Der Wurf ist gerechnet: Abstand 2,37 m, Fallbeschleunigung 9,81 m/s², dazu bei jedem Wurf eine kleine zufällige Abweichung der Hand.
// Selbst gezeichnet (Canvas), kein fremdes Material. Erreichbar: Einfügen › Spiele (Kategorie in spiele.js), auch über die Suche.
'use strict';
(function () {
const h = T.h, PI = Math.PI, rad = g => g * PI / 180;
const ABST = 2.37, G = 9.81;                                   /* Meter; Abwurf auf Höhe der Scheibenmitte */
const V0 = 8, VP = 0.12, vVon = p => V0 + VP * p;              /* Stärke 0–100 % = 8–20 m/s */
const WMIN = -5, WMAX = 18, QMAX = 6;
const RING = { bull: 0.0085, bull2: 0.021, d3i: 0.095, d3a: 0.109, d2i: 0.156, d2a: 0.17, rand: 0.2255 }; /* Ringe etwas breiter als beim Original – besser zu treffen */
const FARBEN = ['#e11d48', '#2563eb', '#f59e0b', '#16a34a'];
const rund = x => Math.round(x * 1e6) / 1e6;
const zahl = x => String(rund(x)).replace('.', ',').replace('-', '−');
const gauss = () => { let u = 0; while (!u) u = Math.random(); return Math.sqrt(-2 * Math.log(u)) * Math.cos(2 * PI * Math.random()); };
const wuerfle = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
const mische = l => { l = l.slice(); for (let i = l.length - 1; i > 0; i--) { const j = wuerfle(0, i); [l[i], l[j]] = [l[j], l[i]]; } return l; };

/* Zahlen auf der Scheibe (im Uhrzeigersinn ab oben) und in der Mitte [außen, innen] */
const R10 = [10, 3, 7, 1, 9, 5, 2, 8, 4, 6];
const SCHEIBE = {
  klein: { n: 'Zahlen 1 bis 10', f: R10, m: [11, 12] },
  klassisch: { n: 'Zahlen 1 bis 20', f: [20, 1, 18, 4, 13, 6, 10, 15, 2, 17, 3, 19, 7, 16, 8, 11, 14, 9, 12, 5], m: [25, 50] },
  zehner: { n: 'Zehnerzahlen bis 100', f: R10.map(x => x * 10), m: [150, 200] },
  dezimal: { n: 'Dezimalzahlen bis 5', f: R10.map(x => x / 2), m: [7.5, 10] }
};
const ARTEN = { plus: ['+', 'Addition'], minus: ['−', 'Subtraktion'], mal: ['·', 'Multiplikation'], geteilt: [':', 'Division'] };
const TEILEN = { klein: 'Kleines Einmaleins', gross: 'Ergebnisse 11 bis 20', rest: 'Mit Rest' };
const HAND = { ruhig: ['ruhige Hand', 0.22], normal: ['normale Hand', 0.45], zittrig: ['zittrige Hand', 0.95] };
const STARTZAHL = [50, 100, 180, 301, 501, 1000];

/* ---------- Flugbahn ---------- */
const hoehe = (s, w, v) => s * Math.tan(rad(w)) - G * s * s / (2 * v * v * Math.cos(rad(w)) ** 2);
const ziel = (w, q, v) => [ABST * Math.tan(rad(q)), hoehe(ABST, w, v)];
/* welcher Winkel trifft bei dieser Stärke die Höhe y? (flache Bahn) */
const winkelFuer = (y, v) => { let a = WMIN, b = WMAX; if (hoehe(ABST, a, v) > y) return a; if (hoehe(ABST, b, v) < y) return b; for (let i = 0; i < 30; i++) { const m = (a + b) / 2; hoehe(ABST, m, v) < y ? a = m : b = m; } return (a + b) / 2; };
T._dart = { klang: a => klang(a), hoehe, ziel, winkelFuer, treffer: (...a) => treffer(...a), SCHEIBE };

/* Feld zur Lage (Meter, y nach oben). draht: Abstand zum nächsten Draht */
function treffer(x, y, f) {
  const r = Math.hypot(x, y), n = f.length, br = 2 * PI / n; let a = Math.atan2(x, y); if (a < 0) a += 2 * PI;
  const i = Math.floor((a + br / 2) / br) % n;
  let draht = Math.min(...[RING.bull, RING.bull2, RING.d3i, RING.d3a, RING.d2i, RING.d2a].map(k => Math.abs(r - k)));
  if (r > RING.bull2 && r < RING.d2a) { const inn = ((a + br / 2) % br), d = Math.min(inn, br - inn) * r; draht = Math.min(draht, d); }
  if (r <= RING.bull) return { art: 'mitte', mitte: 1, draht };
  if (r <= RING.bull2) return { art: 'mitte', mitte: 0, draht };
  if (r > RING.d2a) return { art: 'aus', wand: r > RING.rand, draht };
  return { art: 'feld', i, mal: r >= RING.d2i ? 2 : r >= RING.d3i && r <= RING.d3a ? 3 : 1, draht };
}

/* ---------- Klang ---------- */
let ac = null;
function klang(art) {
  try { ac = ac || new (window.AudioContext || window.webkitAudioContext)(); if (ac.state === 'suspended') ac.resume(); const t = ac.currentTime, g = ac.createGain(); g.connect(ac.destination);
    if (art === 'draht' || art === 'gut') { (art === 'gut' ? [660, 880] : [2300, 3100]).forEach((fr, i) => { const o = ac.createOscillator(), g2 = ac.createGain(), t0 = t + (art === 'gut' ? i * 0.12 : 0); o.frequency.value = fr; g2.gain.setValueAtTime(0.0001, t0); g2.gain.exponentialRampToValueAtTime(0.12, t0 + 0.01); g2.gain.exponentialRampToValueAtTime(0.0001, t0 + 0.28); o.connect(g2); g2.connect(ac.destination); o.start(t0); o.stop(t0 + 0.3); }); return; }
    const l = art === 'wurf' ? 0.35 : 0.13, b = ac.createBuffer(1, ac.sampleRate * l, ac.sampleRate), d = b.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = (Math.random() * 2 - 1) * (art === 'wurf' ? Math.sin(PI * i / d.length) : Math.exp(-i / d.length * 7));
    const q = ac.createBufferSource(), f = ac.createBiquadFilter(); q.buffer = b; f.type = art === 'wurf' ? 'bandpass' : 'lowpass'; f.frequency.value = art === 'wurf' ? 900 : 420; g.gain.value = art === 'wurf' ? 0.05 : 0.9; q.connect(f); f.connect(g); q.start(t);
  } catch (e) {}
}

/* ---------- Scheibe zeichnen ---------- */
function maleScheibe(c, B, H, M, f, dpr, felderTxt) {
  c.setTransform(dpr, 0, 0, dpr, 0, 0); const cx = B / 2, cy = H / 2, R = r => r * M;
  const w = c.createRadialGradient(cx, cy * 0.7, 10, cx, cy, Math.max(B, H) * 0.75); w.addColorStop(0, '#6b5a4c'); w.addColorStop(1, '#2f2722'); c.fillStyle = w; c.fillRect(0, 0, B, H);
  c.strokeStyle = 'rgba(0,0,0,.16)'; c.lineWidth = 1.5; for (let x = cx % 74; x < B; x += 74) { c.beginPath(); c.moveTo(x, 0); c.lineTo(x, H); c.stroke(); } /* Holzwand */
  const kreis = (r, fu) => { c.beginPath(); c.arc(cx, cy, R(r), 0, 2 * PI); c.fillStyle = fu; c.fill(); };
  c.save(); c.shadowColor = 'rgba(0,0,0,.65)'; c.shadowBlur = 26; c.shadowOffsetY = 12; c.shadowOffsetX = 6; kreis(RING.rand, '#111'); c.restore();
  const rg = c.createRadialGradient(cx, cy, R(RING.d2a), cx, cy, R(RING.rand)); rg.addColorStop(0, '#1b1b1d'); rg.addColorStop(0.85, '#26262a'); rg.addColorStop(1, '#0b0b0c'); kreis(RING.rand, rg);
  const n = f.f.length, br = 2 * PI / n, a0 = i => -PI / 2 + (i - 0.5) * br;
  const teil = (i, r1, r2, fu) => { c.beginPath(); c.arc(cx, cy, R(r2), a0(i), a0(i) + br); c.arc(cx, cy, R(r1), a0(i) + br, a0(i), true); c.closePath(); c.fillStyle = fu; c.fill(); };
  for (let i = 0; i < n; i++) { const g = i % 2, fe = g ? '#efe3c4' : '#1d1c1b', ri = g ? '#1f7a43' : '#c0282d'; teil(i, 0, RING.d2a, fe); teil(i, RING.d3i, RING.d3a, ri); teil(i, RING.d2i, RING.d2a, ri); }
  kreis(RING.bull2, '#1f7a43'); kreis(RING.bull, '#c0282d');
  /* Sisalfasern */
  c.save(); c.beginPath(); c.arc(cx, cy, R(RING.d2a), 0, 2 * PI); c.clip(); for (let k = 0; k < 5200; k++) { const a = Math.random() * 2 * PI, r = R(RING.d2a) * Math.sqrt(Math.random()); c.fillStyle = Math.random() < 0.5 ? 'rgba(255,255,255,.07)' : 'rgba(0,0,0,.09)'; c.fillRect(cx + r * Math.cos(a), cy + r * Math.sin(a), 1.6, 1.6); } c.restore();
  /* Draht: dunkler Schatten, heller Glanz */
  for (const [dx, col, lw] of [[1.1, 'rgba(0,0,0,.5)', 1.8], [0, '#c9ced6', 1.3]]) { c.strokeStyle = col; c.lineWidth = lw; for (const r of [RING.bull, RING.bull2, RING.d3i, RING.d3a, RING.d2i, RING.d2a]) { c.beginPath(); c.arc(cx + dx, cy + dx, R(r), 0, 2 * PI); c.stroke(); }
    for (let i = 0; i < n; i++) { const a = a0(i); c.beginPath(); c.moveTo(cx + dx + R(RING.bull2) * Math.cos(a), cy + dx + R(RING.bull2) * Math.sin(a)); c.lineTo(cx + dx + R(RING.d2a + 0.006) * Math.cos(a), cy + dx + R(RING.d2a + 0.006) * Math.sin(a)); c.stroke(); } }
  c.strokeStyle = 'rgba(210,215,225,.5)'; c.lineWidth = 1.5; c.beginPath(); c.arc(cx, cy, R(RING.rand - 0.004), 0, 2 * PI); c.stroke();
  const lang = Math.max(...felderTxt.map(t => t.length)), gr = R(n > 10 ? (lang > 2 ? 0.026 : 0.034) : lang > 3 ? 0.032 : lang > 2 ? 0.036 : 0.044);
  c.fillStyle = '#fff'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.font = `700 ${gr}px "Segoe UI", system-ui, sans-serif`;
  felderTxt.forEach((t, i) => { const a = -PI / 2 + i * br; c.fillText(t, cx + R(0.1975) * Math.cos(a), cy + R(0.1975) * Math.sin(a) + gr * 0.04); });
  const l = c.createRadialGradient(cx - R(0.08), cy - R(0.12), 10, cx, cy, R(0.24)); l.addColorStop(0, 'rgba(255,255,255,.13)'); l.addColorStop(1, 'rgba(0,0,0,.14)'); kreis(RING.rand, l); /* Licht von oben links */
}

/* ---------- Pfeil zeichnen (räumlich: Spitze p, Richtung zum Pfeilende a) ---------- */
const AUGE = 3.2, schraeg = z => z <= 0 ? z : 0.5 * (1 - Math.exp(-z / 0.5)); /* Blick leicht von links oben */
function bildPunkt(L, p) { const k = AUGE / (AUGE - Math.min(p[2], 2.6)), s = schraeg(p[2]); return [L.cx + L.M * k * (p[0] + 0.34 * s), L.cy - L.M * k * (p[1] - 0.3 * s), L.M * k]; }
function malePfeil(c, L, p, a, farbe, dreh = 0, schatten = true) {
  const P = (t, o) => { const q = [p[0] + a[0] * t, p[1] + a[1] * t, p[2] + a[2] * t]; return bildPunkt(L, o ? [q[0] + o[0], q[1] + o[1], q[2] + o[2]] : q); };
  if (schatten && p[2] < 0.5) { c.save(); c.globalAlpha = 0.38 * (1 - p[2] / 0.5); c.strokeStyle = '#000'; c.fillStyle = '#000'; c.lineCap = 'round'; const S = t => { const z = p[2] + a[2] * t; return [L.cx + L.M * (p[0] + a[0] * t + 0.3 * z), L.cy - L.M * (p[1] + a[1] * t - 0.62 * z)]; };
    c.lineWidth = L.M * 0.006; c.beginPath(); c.moveTo(...S(0)); c.lineTo(...S(0.115)); c.stroke(); const e = S(0.135); c.beginPath(); c.ellipse(e[0], e[1], L.M * 0.013, L.M * 0.017, 0.4, 0, 2 * PI); c.fill(); c.restore(); }
  const st = (t1, t2, w1, w2, fu) => { const A = P(t1), E = P(t2), nx = -(E[1] - A[1]), ny = E[0] - A[0], l = Math.hypot(nx, ny) || 1, ux = nx / l, uy = ny / l, r1 = w1 * A[2], r2 = w2 * E[2];
    let g = fu; if (Array.isArray(fu)) { g = c.createLinearGradient(A[0] - ux * r1, A[1] - uy * r1, A[0] + ux * r1, A[1] + uy * r1); fu.forEach((x, i) => g.addColorStop(i / (fu.length - 1), x)); }
    c.fillStyle = g; c.beginPath(); c.moveTo(A[0] - ux * r1, A[1] - uy * r1); c.lineTo(E[0] - ux * r2, E[1] - uy * r2); c.arc(E[0], E[1], r2, Math.atan2(-uy, -ux), Math.atan2(uy, ux), false); c.lineTo(A[0] + ux * r1, A[1] + uy * r1); c.arc(A[0], A[1], r1, Math.atan2(uy, ux), Math.atan2(-uy, -ux), false); c.fill(); };
  st(-0.004, 0.034, 0.0006, 0.0014, ['#666d78', '#e8ecf2', '#59606b']);
  st(0.032, 0.082, 0.0034, 0.0036, ['#2b2f36', '#aab2bf', '#f4f6fa', '#7b8390', '#23262c']);
  c.strokeStyle = 'rgba(20,22,26,.55)'; for (let t = 0.04; t < 0.078; t += 0.006) { const q = P(t); c.lineWidth = 0.0009 * q[2]; c.beginPath(); c.arc(q[0], q[1], 0.0033 * q[2], -0.6, 2.4); c.stroke(); } /* Griffrillen */
  st(0.082, 0.118, 0.002, 0.0019, ['#111', farbe, '#111']);
  /* vier Flügel */
  let u = [a[1], -a[0], 0], n = Math.hypot(...u); u = n < 1e-3 ? [1, 0, 0] : u.map(x => x / n); const v = [a[1] * u[2] - a[2] * u[1], a[2] * u[0] - a[0] * u[2], a[0] * u[1] - a[1] * u[0]];
  for (let k = 0; k < 4; k++) { const w = dreh + PI / 4 + k * PI / 2, r = [0, 1, 2].map(i => u[i] * Math.cos(w) + v[i] * Math.sin(w)), o = m => r.map(x => x * m), q = [P(0.108), P(0.12, o(0.018)), P(0.147, o(0.019)), P(0.153, o(0.005)), P(0.15)];
    c.beginPath(); q.forEach((z, i) => i ? c.lineTo(z[0], z[1]) : c.moveTo(z[0], z[1])); c.closePath(); c.globalAlpha = 0.94; c.fillStyle = farbe; c.fill(); c.fillStyle = k % 2 ? 'rgba(255,255,255,.22)' : 'rgba(0,0,0,.2)'; c.fill(); c.globalAlpha = 1; c.strokeStyle = 'rgba(0,0,0,.45)'; c.lineWidth = 1; c.stroke(); }
}

/* ---------- Fenster ---------- */
T.dart = start => {
  const O = { art: 'plus', scheibe: { plus: 'klassisch', minus: 'klassisch', mal: 'klein' }, teilen: 'klein', pfeile: 3, startzahl: 301, ringe: false, teams: 2, namen: [], runden: 0, hand: 'normal', hilfe: true, ton: true, ...(T.opts.dart || {}) };
  O.scheibe = { ...O.scheibe }; O.namen = (O.namen || []).slice(); if (ARTEN[start]) O.art = start;
  const merke = () => { T.opts.dart = { ...O }; T.saveOpts && T.saveOpts(); }, ton = a => { if (O.ton) klang(a); };
  const Z = { w: 2, q: 0, p: 40 };                              /* Winkel, Richtung, Stärke */
  let steck = [], wuerfe = [], dran = 0, runde = 1, punkte = [], phase = 'zielen', flug = null, eingabe = '', teiler = 0, felder = null, aufgabe = null, meldung = '', L = null, ende = false, uhr = 0;

  const bau = (cls, ...k) => h('div', { class: cls }, ...k);
  const cS = h('canvas', { class: 'da-scheibe', 'aria-label': 'Dartscheibe: antippen wirft den Pfeil' }), grund = document.createElement('canvas'), fest = document.createElement('canvas');
  const cB = h('canvas', { class: 'da-seite', title: 'Pfeil ziehen: Winkel und Wurfstärke einstellen' });
  const tabs = bau('da-tabs'), stand = bau('da-stand'), karte = bau('da-karte'), info = bau('da-info'), einst = bau('da-einst'), rechnen = bau('da-rechnen');
  const regler = (name, min, max, step, get, set, txt) => { const r = h('input', { type: 'range', min, max, step, 'aria-label': name }), t = h('output', {}), kn = d => h('button', { class: 'da-pm', 'aria-label': name + (d > 0 ? ' mehr' : ' weniger'), onclick: () => { set(T.clamp(rund(get() + d * step), min, max)); zeige(); } }, d > 0 ? '+' : '−');
    r.oninput = () => { set(+r.value); zeige(); }; const el = bau('da-regler', h('span', {}, h('b', {}, name), t), h('div', {}, kn(-1), r, kn(1))); el.neu = () => { r.value = get(); t.textContent = txt(get()); }; return el; };
  const rW = regler('Winkel', WMIN, WMAX, 0.1, () => Z.w, v => Z.w = v, v => v.toFixed(1).replace('.', ',').replace('-', '−') + '°');
  const rP = regler('Wurfstärke', 0, 100, 1, () => Z.p, v => Z.p = v, v => Math.round(v) + ' %');
  const rQ = regler('Richtung', -QMAX, QMAX, 0.1, () => Z.q, v => Z.q = v, v => Math.abs(v) < 0.05 ? 'gerade' : Math.abs(v).toFixed(1).replace('.', ',') + '° nach ' + (v < 0 ? 'links' : 'rechts'));
  const werfen = h('button', { class: 'big prim da-wurf', onclick: () => wirf() }, 'Werfen');
  const zielen = bau('da-zielen', cB, rW, rP, rQ, werfen);
  const rechts = bau('da-rechts', stand, karte, info, zielen, rechnen);
  const bEin = h('button', { class: 'big da-ein', onclick: () => { einst.hidden = !einst.hidden; bEin.classList.toggle('on', !einst.hidden); einst.style.top = kopf.offsetHeight + 8 + 'px'; } }, 'Einstellungen');
  const kopf = bau('da-kopf', tabs, bEin, h('button', { class: 'big', onclick: () => neuesSpiel() }, 'Neues Spiel'));
  const mitte = bau('da-mitte', cS, rechts), box = bau('da-box', kopf, einst, mitte); einst.hidden = true;
  const w = T.widget('🎯 Rechen-Dart', [box], 10, 60); w.classList.add('da-fenster'); w.tabIndex = -1;

  /* ----- Größe ----- */
  function layout() {
    const eigen = w.classList.contains('groesse'), W = Math.max(300, (eigen ? w.clientWidth : Math.min(1280, innerWidth - 20)) - 32), Hmax = (eigen ? w.clientHeight : innerHeight - 70) - 96;
    box.style.width = W + 'px'; const hoch = W < 720, oben = kopf.offsetHeight + 8;
    const rb = hoch ? W : T.clamp(W * 0.36, 320, 440), B = Math.floor(hoch ? W : W - rb - 14), H = Math.floor(hoch ? Math.min(W, Hmax * 0.6) : Math.max(280, Hmax - oben));
    mitte.style.flexDirection = hoch ? 'column' : 'row'; rechts.style.width = rb + 'px'; rechts.style.maxHeight = hoch ? 'none' : H + 'px'; box.classList.toggle('da-eng', hoch || H < 610);
    const dpr = Math.min(2, devicePixelRatio || 1); for (const c of [cS, grund, fest]) { c.width = B * dpr; c.height = H * dpr; } cS.style.width = B + 'px'; cS.style.height = H + 'px';
    const Hb = hoch ? 150 : T.clamp(H - (H < 610 ? 400 : 480), 80, 190); cB.width = rb * dpr; cB.height = Hb * dpr; cB.style.width = rb + 'px'; cB.style.height = Hb + 'px';
    L = { B, H, cx: B / 2, cy: H / 2, M: Math.min(B, H) / 2 / 0.25, dpr, rb, Hb }; maleGrund(); maleFest(); zeichne(); maleSeite();
    if (!eigen) w.style.left = Math.max(4, (innerWidth - w.offsetWidth) / 2) + 'px';
  }
  const scheibe = () => O.art === 'geteilt' || (O.art === 'mal' && wuerfe.length > 0 && O.scheibe.mal !== 'klassisch') ? SCHEIBE.klein : SCHEIBE[O.scheibe[O.art]] || SCHEIBE.klassisch;
  /* Division: nach dem ersten Pfeil (Teiler) stehen passende Zahlen auf der Scheibe */
  function teilbar() { const zus = O.teilen === 'gross' ? 10 : 0, rest = () => O.teilen === 'rest' && teiler > 1 ? wuerfle(1, teiler - 1) : 0, z = k => (k + zus) * teiler + rest(); felder = { f: mische(R10).map(z), m: [z(11), z(12)] }; }
  const aktuell = () => felder || scheibe();
  const maleGrund = () => { const f = aktuell(); maleScheibe(grund.getContext('2d'), L.B, L.H, L.M, f, L.dpr, f.f.map(zahl)); };
  function maleFest() { const c = fest.getContext('2d'); c.setTransform(1, 0, 0, 1, 0, 0); c.drawImage(grund, 0, 0); c.setTransform(L.dpr, 0, 0, L.dpr, 0, 0); for (const s of steck) { c.fillStyle = 'rgba(0,0,0,.6)'; c.beginPath(); c.arc(L.cx + s.p[0] * L.M, L.cy - s.p[1] * L.M, 2.4, 0, 2 * PI); c.fill(); malePfeil(c, L, s.p, s.a, s.farbe, s.dreh); } }

  /* ----- Bild ----- */
  function zeichne() {
    if (!L) return; const c = cS.getContext('2d'); c.setTransform(1, 0, 0, 1, 0, 0); c.drawImage(fest, 0, 0); c.setTransform(L.dpr, 0, 0, L.dpr, 0, 0);
    if (phase === 'zielen' && O.hilfe && !flug) { const [x, y] = ziel(Z.w, Z.q, vVon(Z.p)), px = L.cx + x * L.M, py = L.cy - y * L.M, r = Math.max(12, 1.6 * streuung() * L.M * ABST * PI / 180);
      const yy = T.clamp(py, 16, L.H - 16), xx = T.clamp(px, 16, L.B - 16); c.lineWidth = 5; for (const col of ['rgba(0,0,0,.55)', '#fde047']) { c.strokeStyle = col; c.beginPath(); if (yy === py && xx === px) { c.arc(px, py, r, 0, 2 * PI); for (const [a, b] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) { c.moveTo(px + a * (r - 5), py + b * (r - 5)); c.lineTo(px + a * (r + 9), py + b * (r + 9)); } } else { const a = Math.atan2(py - yy, px - xx); c.moveTo(xx + 12 * Math.cos(a + 2.5), yy + 12 * Math.sin(a + 2.5)); c.lineTo(xx + 10 * Math.cos(a), yy + 10 * Math.sin(a)); c.lineTo(xx + 12 * Math.cos(a - 2.5), yy + 12 * Math.sin(a - 2.5)); } c.stroke(); c.lineWidth = 2.5; } }
    if (flug) { if (flug.ab) { const f = flug.ab; malePfeil(c, L, f.p, f.a, f.farbe, f.dreh, false); } else if (flug.lage) malePfeil(c, L, flug.lage.p, flug.lage.a, flug.farbe, flug.lage.dreh); }
  }
  const streuung = () => { const v = vVon(Z.p); return HAND[O.hand][1] * (1 + 0.6 * Math.abs(v - 14) / 6); }; /* sehr schwach oder sehr fest geworfen = ungenauer */
  /* Seitenansicht: echter Maßstab, Abwurf links, Scheibe rechts */
  const seite = () => { const m = (L.rb - 96) / ABST; return { m, x0: 62, y0: L.Hb * 0.5 }; };
  function maleSeite(u) {
    if (!L) return; const c = cB.getContext('2d'), { m, x0, y0 } = seite(), dunkel = document.documentElement.dataset.theme === 'dark', tx = dunkel ? '#e5e7eb' : '#1f2937', xs = x0 + ABST * m; c.setTransform(L.dpr, 0, 0, L.dpr, 0, 0);
    c.fillStyle = dunkel ? '#1c2233' : '#eef3fa'; c.fillRect(0, 0, L.rb, L.Hb);
    c.fillStyle = dunkel ? '#4b5563' : '#b9a48f'; c.fillRect(xs + 5, 0, L.rb - xs, L.Hb); c.fillStyle = '#111'; c.fillRect(xs - 1, y0 - RING.rand * m, 6, 2 * RING.rand * m); c.fillStyle = '#c0282d'; c.fillRect(xs - 2, y0 - 2, 7, 4);
    c.strokeStyle = dunkel ? '#64748b' : '#94a3b8'; c.lineWidth = 1; c.setLineDash([4, 4]); c.beginPath(); c.moveTo(x0, y0); c.lineTo(xs, y0); c.stroke(); c.setLineDash([]);
    const F = flug && !flug.ab ? flug : null, wi = F ? F.w : Z.w, v = F ? F.v : vVon(Z.p), Y = s => y0 - hoehe(s, wi, v) * m, bis = F ? (u || 0) * ABST : O.hilfe && phase === 'zielen' ? ABST : 0;
    if (bis) { c.strokeStyle = '#e11d48'; c.lineWidth = 2.5; if (!F) c.setLineDash([7, 6]); c.beginPath(); for (let i = 0; i <= 40; i++) { const s = bis * i / 40; i ? c.lineTo(x0 + s * m, Y(s)) : c.moveTo(x0, y0); } c.stroke(); c.setLineDash([]); }
    if (F) { const s = bis, a = Math.atan2(Y(s) - Y(s - 0.02), 0.02 * m); c.save(); c.translate(x0 + s * m, Y(s)); c.rotate(a); c.strokeStyle = tx; c.lineWidth = 3; c.beginPath(); c.moveTo(0, 0); c.lineTo(-18, 0); c.stroke(); c.fillStyle = FARBEN[dran]; c.beginPath(); c.moveTo(-13, 0); c.lineTo(-22, -5); c.lineTo(-19, 0); c.lineTo(-22, 5); c.fill(); c.restore(); }
    else { const a = -rad(Z.w), l = 40 + Z.p * 0.75, ex = x0 + l * Math.cos(a), ey = y0 + l * Math.sin(a); c.strokeStyle = c.fillStyle = '#2563eb'; c.lineWidth = 6; c.lineCap = 'round'; c.beginPath(); c.moveTo(x0, y0); c.lineTo(ex - 8 * Math.cos(a), ey - 8 * Math.sin(a)); c.stroke(); c.lineCap = 'butt';
      c.save(); c.translate(ex, ey); c.rotate(a); c.beginPath(); c.moveTo(6, 0); c.lineTo(-14, -10); c.lineTo(-14, 10); c.fill(); c.restore(); c.lineWidth = 2; c.beginPath(); c.arc(x0, y0, 34, Math.min(0, a), Math.max(0, a)); c.stroke(); }
    c.fillStyle = '#d6a27c'; c.strokeStyle = '#8b5e3c'; c.lineWidth = 1.5; c.beginPath(); c.moveTo(0, y0 + 26); c.lineTo(38, y0 + 10); c.lineTo(38, y0 - 8); c.lineTo(54, y0 - 9); c.quadraticCurveTo(64, y0 - 6, 58, y0 - 1); c.lineTo(62, y0 + 4); c.quadraticCurveTo(58, y0 + 11, 50, y0 + 12); c.lineTo(6, y0 + 46); c.lineTo(0, y0 + 48); c.closePath(); c.fill(); c.stroke(); /* Hand */
    c.fillStyle = tx; c.font = '600 13px "Segoe UI", system-ui'; c.textAlign = 'center'; c.textBaseline = 'alphabetic'; c.fillText('Abstand 2,37 m', (x0 + xs) / 2, L.Hb - 7);
  }

  /* ----- Werfen ----- */
  function wirf() {
    if (phase !== 'zielen' || flug || ende) return; const s = streuung(), v = vVon(Z.p) * (1 + 0.018 * gauss());
    flug = { w: Z.w + s * gauss(), q: Z.q + s * 0.9 * gauss(), v, farbe: FARBEN[dran], t0: performance.now(), dauer: T.clamp(8600 / v, 430, 1000), dreh: Math.random() * PI, wack: 0.05 + Math.random() * 0.05, wp: Math.random() * 6 };
    meldung = ''; ton('wurf'); zeige(); requestAnimationFrame(bild);
  }
  const achse = (q, st) => { const n = [-Math.sin(q), -st, Math.cos(q)], l = Math.hypot(...n); return n.map(x => x / l); }; /* zeigt von der Spitze zum Pfeilende */
  function bild(t) {
    if (!w.isConnected || !flug) return; const F = flug;
    if (F.ab) { const d = (t - F.ab.t0) / 1000; F.ab.p = [F.ab.x + F.ab.vx * d, F.ab.y + 0.35 * d - 2.6 * d * d, 0.02 + 0.5 * d]; const k = 7 * d; F.ab.a = [Math.sin(k) * 0.5, Math.sin(k), Math.cos(k)]; if (d < 0.6) { zeichne(); requestAnimationFrame(bild); return; } flug = null; gelandet(null); return; }
    const u = Math.min(1, (t - F.t0) / F.dauer), s = u * ABST, x = s * Math.tan(rad(F.q)), y = hoehe(s, F.w, F.v), st = Math.tan(rad(F.w)) - G * s / (F.v * Math.cos(rad(F.w))) ** 2, wa = F.wack * Math.exp(-3 * u) * Math.sin(F.wp + 26 * u);
    F.lage = { p: [x, y, ABST - s], a: achse(rad(F.q) + wa, st + wa * 0.7), dreh: F.dreh + 3 * u };
    zeichne(); maleSeite(u); if (u < 1) { requestAnimationFrame(bild); return; }
    const T0 = treffer(x, y, aktuell().f);
    if (T0.art !== 'aus' && T0.draht < 0.0011 && Math.random() < 0.45) { ton('draht'); F.ab = { t0: t, x, y, vx: (Math.random() - 0.5) * 0.3, p: [x, y, 0.02], a: F.lage.a, farbe: F.farbe, dreh: F.dreh }; meldung = 'Am Draht abgeprallt!'; requestAnimationFrame(bild); return; }
    ton('treffer'); const sicht = Math.abs(x) < L.B / 2 / L.M + 0.05 && Math.abs(y) < L.H / 2 / L.M + 0.05;
    steck.push({ p: [x, y, 0], a: achse(rad(F.q) + 0.05 * gauss(), st - 0.1 + 0.05 * gauss()), farbe: F.farbe, dreh: F.lage.dreh }); flug = null; maleFest(); gelandet(T0, sicht);
  }
  const weiterSpaeter = (f, ms) => { clearTimeout(uhr); uhr = setTimeout(() => { if (w.isConnected) f(); }, ms); };
  function gelandet(t) {
    const f = aktuell(), wert = !t || t.art === 'aus' ? 0 : t.art === 'mitte' ? f.m[t.mitte] : f.f[t.i], rechnenMal = O.art === 'mal' || O.art === 'geteilt', mal = t && t.art === 'feld' && O.ringe && !rechnenMal ? t.mal : 1;
    if (t) meldung = wert ? 'Treffer: ' + (mal > 1 ? mal + ' · ' : '') + zahl(wert) : 'Daneben';
    if (rechnenMal && !wert) { meldung += ' – noch einmal werfen'; phase = 'zielen'; zeige(); return; }
    wuerfe.push({ wert, mal });
    if (O.art === 'geteilt' && wuerfe.length === 1) { teiler = wert; phase = 'warten'; zeige(); weiterSpaeter(() => { teilbar(); steck = []; phase = 'zielen'; meldung = 'Neue Zahlen auf der Scheibe'; maleGrund(); maleFest(); zeige(); }, 1300); return; }
    if (O.art === 'mal' && wuerfe.length === 1 && O.scheibe.mal !== 'klein' && O.scheibe.mal !== 'klassisch') { phase = 'warten'; zeige(); weiterSpaeter(() => { steck = []; phase = 'zielen'; maleGrund(); maleFest(); zeige(); }, 1300); return; }
    if (wuerfe.length >= anzahl()) { phase = 'warten'; zeige(); weiterSpaeter(aufgabeStellen, 900); return; }
    phase = 'zielen'; zeige();
  }
  const anzahl = () => O.art === 'mal' || O.art === 'geteilt' ? 2 : O.pfeile;
  const glied = x => x.mal > 1 ? x.mal + ' · ' + zahl(x.wert) : zahl(x.wert), summe = () => rund(wuerfe.reduce((s, x) => s + x.wert * x.mal, 0));
  function aufgabeStellen() {
    const a = O.art, s = summe(); let text, erg, rest = null;
    if (a === 'plus') { text = wuerfe.map(glied).join(' + '); erg = s; }
    else if (a === 'minus') { text = [zahl(punkte[dran]), ...wuerfe.map(glied)].join(' − '); erg = rund(punkte[dran] - s); if (erg < 0) { meldung = ''; phase = 'fertig'; aufgabe = null; sag('Überworfen! ' + text + ' geht nicht. ' + name(dran) + ' bleibt bei ' + zahl(punkte[dran]) + '.', 'falsch'); zeige(); return; } }
    else if (a === 'mal') { text = zahl(wuerfe[0].wert) + ' · ' + zahl(wuerfe[1].wert); erg = rund(wuerfe[0].wert * wuerfe[1].wert); }
    else { const n = wuerfe[1].wert; text = n + ' : ' + teiler; erg = Math.floor(n / teiler); rest = n % teiler; }
    if ((a === 'plus' || a === 'minus') && !s) { phase = 'fertig'; aufgabe = null; sag('Kein Treffer in dieser Runde.', 'falsch'); zeige(); return; }
    aufgabe = { text, erg, rest: O.teilen === 'rest' && a === 'geteilt' ? rest : null }; eingabe = ''; meldung = ''; phase = 'rechnen'; sag('Rechne aus und tippe das Ergebnis ein.'); zeige(); try { w.focus({ preventScroll: true }); } catch (e) {}
  }
  const loesungText = () => zahl(aufgabe.erg) + (aufgabe.rest != null ? ' R ' + aufgabe.rest : '');
  function pruefe() {
    if (phase !== 'rechnen' || !eingabe) return; const [e, r] = eingabe.split('R').map(x => x.trim() === '' ? NaN : +x.replace(',', '.'));
    if (aufgabe.rest != null && r === undefined && aufgabe.rest > 0) { sag('Hier bleibt ein Rest. Tippe zum Beispiel 4 R 2.', 'falsch'); return; }
    if (rund(e) !== aufgabe.erg || (aufgabe.rest != null && (r || 0) !== aufgabe.rest)) { sag('Noch nicht richtig. Rechne noch einmal.', 'falsch'); eingabe = ''; zeige(); return; }
    ton('gut'); werte(true);
  }
  function werte(richtig) {
    if (O.art === 'minus') { punkte[dran] = aufgabe.erg; } else if (richtig) punkte[dran] = rund(punkte[dran] + aufgabe.erg);
    aufgabe.offen = true; phase = 'fertig';
    if (O.art === 'minus' && aufgabe.erg === 0) { ende = true; sag(name(dran) + ' ist genau bei 0 und gewinnt!', 'richtig'); }
    else sag(richtig ? 'Richtig! ' + (O.art === 'minus' ? 'Noch ' + zahl(punkte[dran]) + ' bis 0.' : zahl(aufgabe.erg) + (aufgabe.erg === 1 ? ' Punkt dazu.' : ' Punkte dazu.')) : 'Lösung: ' + loesungText(), richtig ? 'richtig' : '');
    zeige();
  }
  function naechster() {
    clearTimeout(uhr); dran++; if (dran >= O.teams) { dran = 0; runde++; }
    if (O.runden && runde > O.runden && O.art !== 'minus') { ende = true; dran = 0; const m = Math.max(...punkte), s = punkte.map((p, i) => p === m ? name(i) : '').filter(Boolean); wuerfe = []; aufgabe = null; phase = 'fertig'; sag(O.teams > 1 ? (s.length > 1 ? 'Unentschieden: ' + s.join(' und ') : s[0] + ' gewinnt') + ' mit ' + zahl(m) + ' Punkten!' : 'Geschafft! ' + zahl(m) + ' Punkte.', 'richtig'); zeige(); return; }
    leeren(); zeige();
  }
  function leeren() { clearTimeout(uhr); steck = []; wuerfe = []; aufgabe = null; eingabe = ''; meldung = ''; flug = null; felder = null; teiler = 0; phase = 'zielen'; sag(''); if (L) { maleGrund(); maleFest(); } }
  function neuesSpiel() { ende = false; dran = 0; runde = 1; punkte = Array.from({ length: O.teams }, () => O.art === 'minus' ? O.startzahl : 0); leeren(); zeige(); }
  const name = i => O.namen[i] || (O.teams > 1 ? 'Team ' + (i + 1) : 'Punkte');
  let infoT = '', infoA = ''; const sag = (t, a = '') => { infoT = t; infoA = a; };

  /* ----- Anzeige ----- */
  const taste = (t, f, cls) => h('button', { class: 'da-t' + (cls ? ' ' + cls : ''), onclick: f }, t);
  const tippe = z => { if (phase !== 'rechnen') return; if (z === '⌫') eingabe = eingabe.slice(0, -1); else if (z === 'R' ? eingabe && !eingabe.includes('R') : z === ',' ? !eingabe.includes(',') && eingabe : true) if (eingabe.length < 9) eingabe += z === 'R' ? ' R ' : z; if (z === '⌫' && / R$/.test(eingabe)) eingabe = eingabe.slice(0, -2); zeige(); };
  w.addEventListener('keydown', e => { if (e.target.tagName === 'INPUT' && e.target.type !== 'range' || phase !== 'rechnen') return; const k = e.key; if (/^[0-9]$/.test(k)) tippe(k); else if (k === ',' || k === '.') tippe(','); else if (/^r$/i.test(k)) aufgabe.rest != null && tippe('R'); else if (k === 'Backspace') tippe('⌫'); else if (k === 'Enter' && e.target.tagName !== 'BUTTON') pruefe(); else return; e.preventDefault(); e.stopPropagation(); });
  function aufgabenText() {
    if (aufgabe) return [aufgabe.text + ' = ', h('span', { class: 'da-erg' + (aufgabe.offen ? ' ok' : '') }, aufgabe.offen ? loesungText() : eingabe || '?')];
    const leer = '□', W = i => wuerfe[i] ? glied(wuerfe[i]) : leer; if (O.art === 'geteilt') return [W(1) + ' : ' + W(0)]; if (O.art === 'mal') return [W(0) + ' · ' + W(1)];
    const l = Array.from({ length: O.pfeile }, (_, i) => W(i)); return [(O.art === 'minus' ? [zahl(punkte[dran]), ...l] : l).join(O.art === 'minus' ? ' − ' : ' + ')];
  }
  const hinweis = () => { if (phase !== 'zielen') return ''; const n = `Pfeil ${wuerfe.length + 1} von ${anzahl()}: `;
    return n + (O.art === 'geteilt' ? (wuerfe.length ? 'Triff die Zahl, die geteilt wird.' : 'Triff den Teiler.') : 'Winkel und Stärke einstellen, dann die Scheibe antippen.'); };
  function zeige() {
    tabs.replaceChildren(...Object.entries(ARTEN).map(([k, [z, n]]) => h('button', { class: 'da-tab' + (O.art === k ? ' on' : ''), 'aria-pressed': String(O.art === k), onclick: () => { if (O.art === k) return; O.art = k; merke(); baueEinst(); neuesSpiel(); layout(); } }, h('b', {}, z), h('span', {}, n))));
    stand.replaceChildren(...punkte.map((p, i) => h('div', { class: 'da-team' + (i === dran && !ende ? ' on' : '') }, h("span", {}, name(i)), h("b", {}, zahl(p)))));
    [...stand.children].forEach((e, i) => e.style.setProperty("--tf", FARBEN[i]));
    karte.replaceChildren(...aufgabenText()); karte.style.fontSize = karte.textContent.length > 24 ? '22px' : karte.textContent.length > 16 ? '27px' : '36px';
    const it = infoT || [meldung && meldung + (/[!.]$/.test(meldung) ? "" : "."), hinweis()].filter(Boolean).join(" "); info.textContent = it; info.className = 'da-info ' + infoA;
    zielen.hidden = phase === 'rechnen' || phase === 'fertig'; werfen.disabled = phase !== 'zielen' || !!flug; rechnen.hidden = !zielen.hidden;
    if (phase === 'rechnen') rechnen.replaceChildren(bau('da-tasten', ...'123456789'.split('').map(z => taste(z, () => tippe(z))), aufgabe.rest != null ? taste('Rest', () => tippe('R')) : taste(',', () => tippe(',')), taste('0', () => tippe('0')), taste('⌫', () => tippe('⌫'))), bau('da-zwei', h('button', { class: 'big prim', onclick: pruefe, disabled: !eingabe }, 'Prüfen'),
      T.SCHUELER ? h('button', { class: 'big', onclick: naechster }, 'Überspringen') : h('button', { class: 'big', onclick: () => werte(false) }, 'Lösung zeigen')));
    if (phase === 'fertig') rechnen.replaceChildren(h('button', { class: 'big prim', onclick: () => ende ? neuesSpiel() : naechster() }, ende ? 'Neues Spiel' : O.teams > 1 ? 'Weiter: ' + name((dran + 1) % O.teams) : 'Nächste Runde'));
    for (const r of [rW, rP, rQ]) r.neu(); zeichne(); maleSeite();
  }

  /* ----- Einstellungen ----- */
  function baueEinst() {
    const wahl = (l, paare, wert, f) => { const s = h('select', { class: 'feld' }, ...paare.map(([k, n]) => h('option', { value: k }, n))); s.value = String(wert); s.onchange = () => { f(s.value); merke(); }; return h('label', {}, h('span', {}, l), s); };
    const haken = (l, k, f) => { const i = h('input', { type: 'checkbox' }); i.checked = !!O[k]; i.onchange = () => { O[k] = i.checked; merke(); (f || zeige)(); }; return h('label', { class: 'da-hk' }, i, l); };
    const pm = O.art === 'plus' || O.art === 'minus';
    /* Niveau: stellt Scheibe, Ringe und Startzahl passend ein; danach frei änderbar */
    const NIV = { plus: [['klein', false], ['klassisch', false], ['klassisch', true]], minus: [['klein', false, 50], ['klassisch', false, 180], ['klassisch', true, 501]], mal: [['klein'], ['klassisch'], ['dezimal']], geteilt: [['klein'], ['gross'], ['rest']] }[O.art];
    const passt = n => O.art === 'geteilt' ? O.teilen === n[0] : O.scheibe[O.art] === n[0] && (!pm || !!O.ringe === n[1]) && (O.art !== 'minus' || O.startzahl === n[2]), istN = NIV.findIndex(passt) + 1;
    einst.replaceChildren(...[
      wahl('Niveau', [...(istN ? [] : [[0, 'eigene Auswahl']]), [1, '★'], [2, '★★'], [3, '★★★']], istN, v => { const n = NIV[v - 1]; if (!n) return; if (O.art === 'geteilt') O.teilen = n[0]; else O.scheibe[O.art] = n[0]; if (pm) O.ringe = n[1]; if (n[2]) O.startzahl = n[2]; baueEinst(); neuesSpiel(); layout(); }),
      O.art === 'geteilt' ? wahl('Aufgaben', Object.entries(TEILEN), O.teilen, v => { O.teilen = v; baueEinst(); neuesSpiel(); }) : wahl(O.art === 'mal' ? 'Zahlen (1. Pfeil)' : 'Scheibe', Object.entries(SCHEIBE).map(([k, s]) => [k, s.n]), O.scheibe[O.art], v => { O.scheibe[O.art] = v; baueEinst(); neuesSpiel(); }),
      O.art === 'minus' && wahl('Startzahl', STARTZAHL.map(x => [x, x]), O.startzahl, v => { O.startzahl = +v; baueEinst(); neuesSpiel(); }),
      pm && wahl('Pfeile je Runde', [1, 2, 3, 4, 5].map(x => [x, x]), O.pfeile, v => { O.pfeile = +v; neuesSpiel(); }),
      wahl('Teams', [1, 2, 3, 4].map(x => [x, x]), O.teams, v => { O.teams = +v; baueEinst(); neuesSpiel(); layout(); }),
      O.art !== 'minus' && wahl('Runden', [[0, 'ohne Ende'], [3, 3], [5, 5], [10, 10]], O.runden, v => { O.runden = +v; neuesSpiel(); }),
      wahl('Streuung', Object.entries(HAND).map(([k, x]) => [k, x[0]]), O.hand, v => { O.hand = v; zeige(); }),
      ...(O.teams > 1 ? Array.from({ length: O.teams }, (_, i) => { const e = h('input', { class: 'feld', type: 'text', maxlength: 14, placeholder: 'Team ' + (i + 1), value: O.namen[i] || '' }); e.oninput = () => { O.namen[i] = e.value.trim(); merke(); zeige(); }; return h('label', {}, h('span', {}, 'Name ' + (i + 1)), e); }) : []),
      haken('Zielhilfe zeigen', 'hilfe'), pm && haken('Ringe zählen doppelt und dreifach', 'ringe', () => { baueEinst(); neuesSpiel(); }), haken('Ton', 'ton')].filter(Boolean));
  }

  /* ----- Finger, Stift, Maus ----- */
  { let d = null; /* Scheibe: tippen = werfen; ziehen = Zielpunkt verschieben (mit Zielhilfe) */
    cS.addEventListener('pointerdown', e => { e.preventDefault(); if (d) return; if (!einst.hidden) { bEin.click(); return; } try { cS.setPointerCapture(e.pointerId); } catch (x) {} d = { id: e.pointerId, x: e.clientX, y: e.clientY, z: ziel(Z.w, Z.q, vVon(Z.p)), zog: false }; });
    cS.addEventListener('pointermove', e => { if (!d || e.pointerId !== d.id) return; const dx = e.clientX - d.x, dy = e.clientY - d.y; if (!d.zog && Math.hypot(dx, dy) < 14) return; d.zog = true; if (!O.hilfe || phase !== 'zielen' || flug) return;
      Z.q = T.clamp(Math.atan((d.z[0] + dx / L.M) / ABST) * 180 / PI, -QMAX, QMAX); Z.w = winkelFuer(d.z[1] - dy / L.M, vVon(Z.p)); zeige(); });
    const los = e => { if (!d || e.pointerId !== d.id) return; const t = !d.zog; d = null; if (t && e.type === 'pointerup') wirf(); }; cS.addEventListener('pointerup', los); cS.addEventListener('pointercancel', los); }
  { let an = false; const setze = e => { if (phase !== 'zielen' || flug) return; const r = cB.getBoundingClientRect(), { x0, y0 } = seite(), x = (e.clientX - r.left) * L.rb / r.width - x0, y = (e.clientY - r.top) * L.Hb / r.height - y0, l = Math.hypot(x, y); if (l < 12) return;
      Z.w = T.clamp(Math.round(Math.atan2(-y, Math.max(1, x)) * 1800 / PI) / 10, WMIN, WMAX); Z.p = T.clamp(Math.round((l - 40) / 0.75), 0, 100); zeige(); };
    cB.addEventListener('pointerdown', e => { e.preventDefault(); an = true; try { cB.setPointerCapture(e.pointerId); } catch (x) {} setze(e); }); cB.addEventListener('pointermove', e => { if (an) setze(e); }); const aus = () => { an = false; }; cB.addEventListener('pointerup', aus); cB.addEventListener('pointercancel', aus); }

  const beob = new MutationObserver(() => { if (w.classList.contains('groesse')) layout(); }); beob.observe(w, { attributes: true, attributeFilter: ['style'] });
  const gr = () => { if (!w.isConnected) { removeEventListener('resize', gr); return; } layout(); }; addEventListener('resize', gr);
  w.onclose = () => { clearTimeout(uhr); beob.disconnect(); removeEventListener('resize', gr); };
  baueEinst(); neuesSpiel(); layout();
  w._dart = { Z, O, get steck() { return steck; }, get wuerfe() { return wuerfe; }, get phase() { return phase; }, get aufgabe() { return aufgabe; }, get punkte() { return punkte; } }; /* zum Prüfen */
  return w;
};

document.head.append(h('style', {}, `
.da-fenster .wb{overflow:auto}.da-box{display:flex;flex-direction:column;gap:8px}.da-box [hidden]{display:none!important}
.da-kopf{display:flex;gap:8px;flex-wrap:wrap;align-items:center}.da-kopf .big{min-height:46px;padding:4px 14px;font-size:16px}
.da-tabs{display:flex;gap:4px;flex:1;flex-wrap:wrap}.da-tab{display:flex;align-items:center;gap:8px;min-height:46px;padding:4px 14px;border:1px solid var(--line);border-radius:12px;background:var(--surface);color:var(--text);font:600 16px "Segoe UI",system-ui;cursor:pointer}.da-tab b{font-size:24px;line-height:1}.da-tab.on{background:var(--acc);border-color:var(--acc);color:var(--acc-ct,#fff)}
.da-box{position:relative}.da-einst{position:absolute;z-index:5;left:0;right:0;background:var(--surface);box-shadow:0 12px 30px rgba(0,0,0,.35);display:flex;flex-wrap:wrap;gap:8px 14px;padding:10px 12px;border:1px solid var(--line);border-radius:12px;align-items:end}.da-einst label{display:flex;flex-direction:column;gap:3px;font-size:14px}.da-einst .feld{font-size:16px;padding:7px 9px}.da-einst input[type=text]{width:120px}.da-einst .da-hk{flex-direction:row;align-items:center;gap:8px;min-height:40px;font-size:16px}.da-hk input{width:22px;height:22px}
.da-mitte{display:flex;gap:14px}.da-scheibe{border-radius:14px;touch-action:none;cursor:crosshair;flex:none;display:block}.da-seite{border-radius:12px;touch-action:none;cursor:grab;display:block}
.da-rechts{display:flex;flex-direction:column;gap:8px;overflow:hidden auto;flex:none}.da-eng .da-regler{display:grid;grid-template-columns:1fr 1.7fr;gap:8px;align-items:center}.da-eng .da-regler>span{flex-direction:column;font-size:15px;line-height:1.15}.da-eng .da-regler input{height:30px}.da-eng .da-pm{width:36px}.da-eng .da-t{min-height:44px}
.da-stand{display:flex;gap:6px}.da-team{flex:1;min-width:0;padding:4px 10px;border-radius:10px;border:2px solid var(--line);display:flex;flex-direction:column}.da-team span{font-size:14px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.da-team b{font-size:24px;line-height:1.1;font-variant-numeric:tabular-nums}.da-team.on{border-color:var(--tf);box-shadow:inset 0 0 0 1px var(--tf)}
.da-karte{min-height:58px;display:flex;align-items:center;justify-content:center;flex-wrap:wrap;white-space:pre-wrap;text-align:center;padding:4px 10px;border-radius:12px;background:#fff;color:#111;border:1px solid #cbd5e1;font-weight:700;line-height:1.2}.da-erg{color:#1d4ed8}.da-erg.ok{color:#15803d}
.da-info{font-size:16px;line-height:1.3;min-height:42px}.da-info.richtig{color:#15803d;font-weight:700}.da-info.falsch{color:#c2410c;font-weight:700}:root[data-theme="dark"] .da-info.richtig{color:#86efac}:root[data-theme="dark"] .da-info.falsch{color:#fdba74}
.da-zielen,.da-rechnen{display:flex;flex-direction:column;gap:6px}.da-regler>span{display:flex;justify-content:space-between;font-size:16px}.da-regler output{font-variant-numeric:tabular-nums}.da-regler>div{display:flex;gap:8px;align-items:center}.da-regler input{flex:1;min-width:0;height:34px;accent-color:var(--acc);touch-action:none}.da-pm{width:42px;height:38px;border-radius:10px;border:1px solid var(--line);background:var(--surface);color:var(--text);font-size:22px;line-height:1;cursor:pointer}
.da-wurf{font-size:20px}.da-wurf:disabled,.da-rechnen .big:disabled{opacity:.5}
.da-zwei{display:grid;grid-template-columns:1fr 1fr;gap:6px}.da-zwei .big{padding:8px 6px}
.da-tasten{display:grid;grid-template-columns:repeat(3,1fr);gap:6px}.da-t{min-height:52px;border-radius:12px;border:1px solid var(--line);background:var(--surface);color:var(--text);font:600 22px "Segoe UI",system-ui;cursor:pointer}`));

})();
