// Tafel-App 2 – 🌦️ Wettersymbole in Bewegung: Regen fällt, Sonne dreht sich, Blitz zuckt, Hoch/Tief zeigen die Drehrichtung des Windes (Nordhalbkugel).
// Gezeichnet wird auf einer eigenen Fläche (cWetter) über der Tafel – so muss die Karte nicht 30-mal je Sekunde neu gemalt werden; aufnahme.js nimmt sie mit auf.
// Export, Vorschau und Drucken nutzen weiter das stehende Bild. „Zug“: Symbol wandert vom gemerkten Start (d.start) zu seinem Platz.
'use strict';
(function () {
const TAU = Math.PI * 2, c = document.createElement('canvas'); c.id = 'cWetter';
c.style.cssText = 'position:fixed;left:0;top:0;width:100vw;height:100vh;pointer-events:none';
document.getElementById('cLive').before(c); T.cv.cWetter = c; const X = c.getContext('2d');
const an = () => T.opts.wetterBewegt !== false;
let zug = null, aktiv = new Set(), sig = '', bemalt = false;

// ---------- Zeichnen in 120 × 120 Einheiten, gleiche Formen wie die stehenden Symbole ----------
const WOLKE = new Path2D('M-34 18a17 17 0 0 1 2 -34a24 24 0 0 1 45 -7a19 19 0 0 1 20 41Z'), TROPFEN = new Path2D('M0 0q-7 11 0 14q7 -3 0 -14'), BLITZ = new Path2D('M64 62L46 90H60L52 112L80 80H66L74 62Z');
const WIND = ['M18 48H78a13 13 0 1 0 -13 -14', 'M18 66H96a13 13 0 1 1 -13 14', 'M18 84H62a11 11 0 1 1 -11 12'].map(p => new Path2D(p));
const mit = (g, fn) => { g.save(); fn(); g.restore(); };
const wolke = (g, x, y, k, f = '#ffffff', r = '#90a4ae') => mit(g, () => { g.translate(x, y); g.scale(k, k); g.lineWidth = 3; g.lineJoin = 'round'; g.fillStyle = f; g.strokeStyle = r; g.fill(WOLKE); g.stroke(WOLKE); });
const sonne = (g, x, y, r, t) => { mit(g, () => { g.translate(x, y); g.rotate(t * 0.35); g.strokeStyle = '#f59e0b'; g.lineWidth = 5; g.lineCap = 'round'; const l = 16 + 2 * Math.sin(t * 2.4); for (let i = 0; i < 8; i++) { const a = i * TAU / 8; g.beginPath(); g.moveTo(Math.cos(a) * (r + 6), Math.sin(a) * (r + 6)); g.lineTo(Math.cos(a) * (r + l), Math.sin(a) * (r + l)); g.stroke(); } });
  g.beginPath(); g.arc(x, y, r, 0, TAU); g.fillStyle = '#fbbf24'; g.fill(); g.strokeStyle = '#f59e0b'; g.lineWidth = 2.5; g.stroke(); };
const fall = (p, i) => (p + i * 0.37) % 1, blende = p => Math.min(1, p * 5, (1 - p) * 4);
const regen = (g, xs, y, t) => xs.forEach((x, i) => { const p = fall(t * 1.1, i); mit(g, () => { g.globalAlpha *= blende(p); g.translate(x - p * 3, y + p * 26); g.fillStyle = '#1e88e5'; g.fill(TROPFEN); }); });
const schnee = (g, xs, y, t) => xs.forEach((x, i) => { const p = fall(t * 0.4, i); mit(g, () => { g.globalAlpha *= blende(p); g.translate(x + 4 * Math.sin(t * 1.6 + i * 2), y + p * 34); g.rotate(t * 0.8 + i); g.strokeStyle = '#4fa3d9'; g.lineWidth = 2.6; g.lineCap = 'round'; for (let k = 0; k < 3; k++) { const a = k * Math.PI / 3; g.beginPath(); g.moveTo(-7 * Math.cos(a), -7 * Math.sin(a)); g.lineTo(7 * Math.cos(a), 7 * Math.sin(a)); g.stroke(); } }); });
const druck = (g, b, f, t, dreh) => { g.beginPath(); g.arc(60, 60, 37, 0, TAU); g.fillStyle = f; g.fill(); g.fillStyle = '#fff'; g.font = '700 50px "Segoe UI", Arial, sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(b, 60, 63);
  mit(g, () => { g.translate(60, 60); g.rotate(dreh * t * 0.8); g.strokeStyle = g.fillStyle = f; g.lineWidth = 4.5; g.lineCap = 'round'; for (let i = 0; i < 3; i++) { g.rotate(TAU / 3); g.beginPath(); g.arc(0, 0, 47, 0, dreh * 1.25, dreh < 0); g.stroke(); mit(g, () => { g.rotate(dreh * 1.25); g.translate(47, 0); g.beginPath(); g.moveTo(-9, 0); g.lineTo(9, 0); g.lineTo(0, dreh * 12); g.closePath(); g.fill(); }); } }); };
const W = {
  sonne: (g, t) => sonne(g, 60, 60, 24, t), heiter: (g, t) => { sonne(g, 74, 44, 20, t); wolke(g, 52 + 3 * Math.sin(t * 0.8), 72, 0.85); },
  wolkig: (g, t) => { wolke(g, 72 - 4 * Math.sin(t * 0.6), 46, 0.8, '#cfd8dc'); wolke(g, 52 + 4 * Math.sin(t * 0.8), 68, 1); },
  regen: (g, t) => { regen(g, [36, 53, 70, 87], 66, t); wolke(g, 60 + 2 * Math.sin(t * 0.7), 46, 1.1, '#b0bec5', '#607d8b'); },
  schauer: (g, t) => { sonne(g, 80, 36, 17, t); regen(g, [42, 59, 76], 72, t); wolke(g, 56 + 2 * Math.sin(t * 0.7), 56, 0.95, '#eceff1'); },
  gewitter: (g, t) => { const p = t % 2.4, hell = p < 0.12 || (p > 0.24 && p < 0.5); mit(g, () => { g.globalAlpha *= p < 0.5 ? (hell ? 1 : 0.15) : Math.max(0.35, 1 - (p - 0.5) * 1.6); g.fillStyle = '#fdd835'; g.strokeStyle = '#c79100'; g.lineWidth = 2; g.lineJoin = 'round'; g.fill(BLITZ); g.stroke(BLITZ); }); wolke(g, 60, 42, 1.1, hell ? '#b9c8d0' : '#78909c', '#455a64'); },
  schnee: (g, t) => { schnee(g, [36, 60, 84], 70, t); wolke(g, 60 + 2 * Math.sin(t * 0.7), 44, 1.1, '#eceff1'); },
  nebel: (g, t) => { g.strokeStyle = '#90a4ae'; g.lineWidth = 7; g.lineCap = 'round'; [38, 54, 70, 86].forEach((y, i) => { const x = 24 + i % 2 * 10 + 8 * Math.sin(t * 0.9 + i * 1.3); g.beginPath(); g.moveTo(x, y); g.lineTo(x + 64, y); g.stroke(); }); },
  wind: (g, t) => { g.strokeStyle = '#546e7a'; g.lineWidth = 5.5; g.lineCap = 'round'; WIND.forEach((w, i) => { mit(g, () => { g.globalAlpha *= 0.3; g.stroke(w); }); g.setLineDash([46, 104]); g.lineDashOffset = -(t * 75 + i * 45) % 150; g.stroke(w); g.setLineDash([]); }); },
  hoch: (g, t) => druck(g, 'H', '#1565c0', t, 1), tief: (g, t) => druck(g, 'T', '#c62828', t, -1), /* Wind um Hoch im, um Tief gegen den Uhrzeigersinn (Nordhalbkugel) */
  temp: (g, t, d) => { g.beginPath(); g.roundRect ? g.roundRect(10, 32, 100, 56, 12) : g.rect(10, 32, 100, 56); g.fillStyle = '#fff'; g.fill(); g.strokeStyle = '#c62828'; g.lineWidth = 3; g.stroke(); g.fillStyle = '#b71c1c'; g.font = '700 30px "Segoe UI", Arial, sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText((String(d.grad == null ? '' : d.grad) || '?') + ' °C', 60, 62); }
};

// ---------- Welche Symbole bewegen sich? Was unter einem anderen Objekt (Abdeckung, Bild …) liegt oder verdeckt ist, bleibt im stehenden Bild ----------
const schneidet = (a, b) => a.x0 < b.x1 && a.x1 > b.x0 && a.y0 < b.y1 && a.y1 > b.y0;
function waehle(pg) {
  const s = new Set(); if (!an() || (T.folieAktiv && T.folieAktiv())) return s;
  const I = pg.items; let alle = null;
  I.forEach((o, i) => { if (o.k !== 'ge_wetter' || !W[(o.d || {}).art || 'sonne'] || o.vorn) return; if (o.auf && T.aufZustand && T.aufZustand(pg, o) !== null) return;
    alle = alle || I.map((q, j) => q.t === 'o' && q.k !== 'ge_wetter' ? [j, q, T.bbox(q)] : null).filter(Boolean);
    const b = T.bbox(o); if (!(zug && o.d.start) && alle.some(([j, q, qb]) => (j > i || q.vorn || q.k === 'abdeckung') && schneidet(b, qb))) return; s.add(o.id); });
  return s;
}
const alt = T.drawObj; T.drawObj = (ctx, o, dark, px) => { if (o.k === 'ge_wetter' && ctx === T.cv.cMainX && aktiv.has(o.id)) return; alt(ctx, o, dark, px); };
const weich = p => p * p * (3 - 2 * p);
function male(jetzt) {
  const S = T.S, pg = S.board && T.page(); aktiv = pg ? waehle(pg) : new Set();
  const neu = [...aktiv].join(); if (neu !== sig) { sig = neu; if (pg) T.render(); }
  if (zug && jetzt - zug.t0 > zug.ms) zug = null;
  const w = Math.round(T.W * T.dpr), h = Math.round(T.H * T.dpr); if (c.width !== w || c.height !== h) { c.width = w; c.height = h; }
  if (bemalt) { X.setTransform(1, 0, 0, 1, 0, 0); X.clearRect(0, 0, w, h); bemalt = false; }
  if (!aktiv.size) return false;
  T.setViewTf(X); const r = T.viewRect(), drag = S.drag && S.sel ? S.drag : null, t = jetzt / 1000; let n = 0;
  X.save(); X.beginPath(); X.rect(r.x0, r.y0, r.x1 - r.x0, r.y1 - r.y0); X.clip();
  for (const o of pg.items) { if (!aktiv.has(o.id)) continue; const zieht = drag && S.sel.ids.has(o.id), d = o.d; let x = o.x + o.w / 2 + (zieht ? drag.dx : 0), y = o.y + o.h / 2 + (zieht ? drag.dy : 0);
    if (d.start && !zieht) { if (zug) { const p = weich(Math.min(1, (jetzt - zug.t0) / zug.ms)); x = d.start[0] + (x - d.start[0]) * p; y = d.start[1] + (y - d.start[1]) * p; } }
    if (d.start && !zug && S.sel && S.sel.ids.has(o.id)) { const a = Math.atan2(y - d.start[1], x - d.start[0]), L = Math.hypot(x - d.start[0], y - d.start[1]) - o.w * 0.55, k = o.w / 120; /* Weg nur beim markierten Symbol zeigen */
      if (L > 12 * k) mit(X, () => { X.translate(d.start[0], d.start[1]); X.rotate(a); X.strokeStyle = X.fillStyle = '#1565c0'; X.lineWidth = 5 * k; X.beginPath(); X.arc(0, 0, 7 * k, 0, TAU); X.fill(); X.setLineDash([14 * k, 9 * k]); X.beginPath(); X.moveTo(10 * k, 0); X.lineTo(L - 12 * k, 0); X.stroke(); X.setLineDash([]); X.beginPath(); X.moveTo(L, 0); X.lineTo(L - 18 * k, -10 * k); X.lineTo(L - 18 * k, 10 * k); X.fill(); }); }
    const R = o.w; if (x + R < r.x0 || x - R > r.x1 || y + R < r.y0 || y - R > r.y1) continue;
    mit(X, () => { if (o.alpha != null) X.globalAlpha = o.alpha; X.translate(x, y); if (o.r) X.rotate(o.r * Math.PI / 180); X.scale(o.w / 120, o.h / 120); X.translate(-60, -60); W[d.art || 'sonne'](X, t + (n++ * 0.73), d); }); }
  X.restore(); bemalt = true; return true;
}
let zuletzt = 0; const takt = jetzt => { let laeuft = false; if (jetzt - zuletzt >= 30) { zuletzt = jetzt; try { laeuft = male(performance.now()); } catch (e) { console.error(e); } } else laeuft = true;
  if (laeuft) requestAnimationFrame(takt); else setTimeout(() => requestAnimationFrame(takt), 200); };
requestAnimationFrame(takt);

// ---------- Bedienung ----------
T.wetter = {
  an, umschalten: () => { T.opts.wetterBewegt = !an(); T.saveOpts(); if (!an()) zug = null; },
  start: o => { T.bausteinAendern(o, { f: dd => ({ d: { ...dd, start: [o.x + o.w / 2, o.y + o.h / 2] } }) }); T.toast('Start gemerkt. Jetzt das Symbol an sein Ziel ziehen, dann „▶ Ziehen lassen“.', 4500); },
  ziehen: () => { const pg = T.page(); if (!pg.items.some(i => i.k === 'ge_wetter' && i.d.start)) { T.toast('Erst ein Symbol antippen und „📍 Start hier merken“ wählen, dann das Symbol an sein Ziel ziehen.', 5000); return; }
    if (!an()) { T.opts.wetterBewegt = true; T.saveOpts(); } if (T.S.sel) { T.S.sel = null; T.renderOver(); } zug = { t0: performance.now(), ms: 6000 }; }
};
})();
