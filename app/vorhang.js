// Tafel-App 2 – schwarzer Vorhang mit Falten, die sich beim Aufziehen zusammenschieben und nachschwingen.
// Jede Falte hängt an zwei Punkten (oben und unten), die über Federn verbunden sind: Der gezogene Rand läuft vor, der Stoff folgt, der Saum
// schwingt etwas nach. Gerechnet wird nur, solange sich etwas bewegt – steht der Vorhang, kostet er nichts.
'use strict';
(function () {
const N = 24; // Falten über die ganze Breite
let el = null, cv = null, ctx = null, P = null, lauf = 0, letzte = 0, ruhig = 0, ky = 0, vy = 0;
const wenig = matchMedia('(prefers-reduced-motion: reduce)');
const masse = () => { const [ax, ay, aw, ah] = T.bd.vorhangFlaeche(), s = el.style; return { ax, ay, aw, ah, l: parseFloat(s.left) || 0, t: parseFloat(s.top) || 0, w: parseFloat(s.width) || 0, h: parseFloat(s.height) || 0 }; };
// Faltenmuster nicht ganz gleichmäßig – wirkt sonst wie gedruckt
const ANTEIL = (() => { const a = [0]; let s = 0; for (let i = 0; i < N; i++) { s += 1 + 0.28 * Math.sin(i * 2.4) + 0.16 * Math.sin(i * 5.1 + 1); a.push(s); } return a.map(x => x / s); })();

function schritt(m, dt) {
  const gl = m.l, gr = m.l + m.w; let unruhe = 0;
  for (const [reihe, zug, bremse] of [[P.oben, 210, 15], [P.unten, 95, 8]]) { // der Saum ist träger als die Aufhängung
    const x = reihe.x, v = reihe.v; x[0] = gl; x[N] = gr; v[0] = v[N] = 0;
    for (let i = 1; i < N; i++) {
      const ruhe = gl + m.w * ANTEIL[i], nachbar = (x[i - 1] + x[i + 1]) / 2 + m.w * (ANTEIL[i] - (ANTEIL[i - 1] + ANTEIL[i + 1]) / 2);
      v[i] += ((nachbar - x[i]) * zug * 4 + (ruhe - x[i]) * zug * 0.35 - v[i] * bremse) * dt;
    }
    for (let i = 1; i < N; i++) { x[i] += v[i] * dt; unruhe = Math.max(unruhe, Math.abs(v[i])); }
    for (let i = 1; i < N; i++) { const min = x[i - 1] + 1; if (x[i] < min) { x[i] = min; v[i] *= 0.3; } } // Falten schieben sich zusammen, überholen sich aber nie
    for (let i = N - 1; i > 0; i--) { const max = x[i + 1] - 1; if (x[i] > max) { x[i] = max; v[i] *= 0.3; } }
  }
  const ziel = 1 - m.h / Math.max(1, m.ah); vy += ((ziel - ky) * 130 - vy * 13) * dt; ky += vy * dt;
  return Math.max(unruhe, Math.abs(vy) * 300, Math.abs(ziel - ky) * 300);
}
function male(m) {
  const F = 0.5, b = m.aw, hh = m.ah, bp = Math.round(b * F), hp = Math.round(hh * F); if (cv.width !== bp || cv.height !== hp) { cv.width = bp; cv.height = hp; cv.style.width = b + 'px'; cv.style.height = hh + 'px'; } // halbe Auflösung reicht für weichen Stoff und läuft auch am Board flüssig
 
  const w = m.w, h = m.h, o = P.oben.x, u = P.unten.x; ctx.setTransform(F, 0, 0, F, 0, 0); ctx.globalAlpha = 1; ctx.fillStyle = '#060607'; ctx.fillRect(0, 0, b, hh);
  for (let i = 0; i < N; i++) {
    const xo = o[i] - m.l, xo2 = o[i + 1] - m.l, xu = u[i] - m.l, xu2 = u[i + 1] - m.l, ruhe = m.aw * (ANTEIL[i + 1] - ANTEIL[i]), breit = ((xo2 - xo) + (xu2 - xu)) / 2;
    const eng = Math.max(0, Math.min(1, 1 - breit / ruhe)), hell = 30 + 34 * eng + 7 * Math.sin(i * 3.3); // zusammengeschoben: tiefere Falten, hellerer Grat
    const ma = Math.min(xo, xu), mb = Math.max(xo2, xu2), g = ctx.createLinearGradient(ma, 0, Math.max(mb, ma + 1), 0), c = (k) => { const z = Math.round(Math.max(0, k)); return `rgb(${z},${z},${z + (z > 12 ? 2 : 1)})`; };
    g.addColorStop(0, c(2)); g.addColorStop(0.16, c(hell * 0.3)); g.addColorStop(0.42, c(hell)); g.addColorStop(0.56, c(hell * 0.72)); g.addColorStop(0.82, c(hell * 0.18)); g.addColorStop(1, c(1));
    ctx.fillStyle = g; ctx.beginPath(); ctx.moveTo(xo, 0); ctx.bezierCurveTo(xo, h * 0.4, xu, h * 0.6, xu, h); ctx.lineTo(xu2 + 1.5, h); ctx.bezierCurveTo(xu2 + 1.5, h * 0.6, xo2 + 1.5, h * 0.4, xo2 + 1.5, 0); ctx.closePath(); ctx.fill();
  }
  // Von oben oder unten aufgezogen: der Stoff legt sich in weiche Querfalten (Bögen zwischen den Längsfalten)
  const q = Math.max(0, Math.min(1, ky * 1.5));
  if (q > 0.01) for (let r = 0; r < 5; r++) {
    const y = h * (r + 0.4 + 0.12 * Math.sin(r * 2.1)) / 5, sack = Math.min(58, h / 7) * q, dick = Math.max(4, h / 13);
    for (const [dy, farbe, a, k] of [[-dick * 0.55, '#000', 0.5, 1.5], [-dick * 0.2, '#000', 0.4, 0.8], [dick * 0.35, '#96969c', 0.08, 1], [dick * 0.5, '#a8a8ae', 0.07, 0.4]]) {
      ctx.globalAlpha = a * q; ctx.strokeStyle = farbe; ctx.lineWidth = dick * k; ctx.lineJoin = 'round'; ctx.beginPath();
      let i = -(r % 3), x1 = -20, start = true;
      while (i < N) { const sp = 3 + ((i + r * 5 + 40) % 3), j = Math.min(N, i + sp), x2 = j >= N ? w + 20 : (o[Math.max(0, j)] + u[Math.max(0, j)]) / 2 - m.l, tief = 0.55 + 0.45 * Math.sin(i * 1.3 + r * 2.2), y2 = y + dy + 7 * Math.sin(j * 2.7 + r) * q;
        if (start) { ctx.moveTo(x1, y + dy); start = false; } ctx.quadraticCurveTo((x1 + x2) / 2, y + dy + sack * (0.6 + tief), x2, y2); x1 = x2; i = j; }
      ctx.stroke();
    }
  }
  ctx.globalAlpha = 1; // oben und unten etwas dunkler
  const s = ctx.createLinearGradient(0, 0, 0, h); s.addColorStop(0, 'rgba(0,0,0,.6)'); s.addColorStop(0.14, 'rgba(0,0,0,0)'); s.addColorStop(0.8, 'rgba(0,0,0,0)'); s.addColorStop(1, 'rgba(0,0,0,.55)'); ctx.fillStyle = s; ctx.fillRect(0, 0, w, h);
}
function bild(t) {
  lauf = 0; if (!el || !el.isConnected) { el = cv = P = null; return; }
  const m = masse(); let dt = Math.min(0.04, (t - letzte) / 1000 || 0.016), un = 0; letzte = t;
  const n = Math.max(1, Math.ceil(dt / 0.006)); for (let i = 0; i < n; i++) un = schritt(m, dt / n);
  male(m); ruhig = un < 4 ? ruhig + 1 : 0; if (ruhig < 12) lauf = requestAnimationFrame(bild);
}
// wird bei jeder Lageänderung des Vorhangs gerufen
T.vorhangFalten = v => {
  const m0 = el === v && P; el = v;
  { const m = masse(); v.classList.toggle('amBoden', m.t + m.h > m.ah - 150); } // unterer Griff weicht nur den Leisten aus, wenn der Vorhang bis unten reicht
  if (!m0) {
    cv = document.createElement('canvas'); cv.className = 'vstoff'; v.prepend(cv); ctx = cv.getContext('2d', { alpha: false });
    const m = masse(), reihe = () => ({ x: ANTEIL.map(a => m.l + m.w * a), v: new Array(N + 1).fill(0) }); P = { oben: reihe(), unten: reihe() }; ky = 1 - m.h / Math.max(1, m.ah); vy = 0; male(m);
  }
  if (wenig.matches) { const m = masse(); for (const r of [P.oben, P.unten]) { r.x = ANTEIL.map(a => m.l + m.w * a); r.v.fill(0); } ky = 1 - m.h / Math.max(1, m.ah); male(m); return; }
  ruhig = 0; if (!lauf) { letzte = performance.now(); lauf = requestAnimationFrame(bild); }
};
addEventListener('resize', () => { if (el && el.isConnected && T.vorhangPlatz) T.vorhangPlatz(); });
})();
