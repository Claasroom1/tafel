// Tafel-App 2 – 📐 Zeichnen mit dem Geodreieck – animiert (Mathe › Erklärungen › Geometrie)
// Vier Abläufe Schritt für Schritt wie bei „Runden – animiert“: Strecke, Senkrechte, Parallele, Winkel.
// Das Geodreieck gleitet und dreht sich auf seinen Platz, der Stift zeichnet an der Zeichenkante entlang.
// Selbst gezeichnet (SVG), kein fremdes Material. Nutzt die ba-…-Stile aus bruchanim.js.
'use strict';
(function () {
const h = T.h, NS = 'http://www.w3.org/2000/svg';
const svgEl = (tag, attr, text) => { const e = document.createElementNS(NS, tag); for (const [k, v] of Object.entries(attr || {})) e.setAttribute(k, v); if (text != null) e.textContent = text; return e; };
const TX = (x, y, s, g, f, w = 700) => svgEl('text', { x, y, 'text-anchor': 'middle', 'dominant-baseline': 'central', 'font-size': g, 'font-weight': w, fill: f || '#111', 'font-family': 'Segoe UI, system-ui' }, s);
const U = 40, B = 940, H = 540; /* 40 Pixel = 1 cm */
const ROT = '#d32f2f', BLAU = '#1d4ed8', GRUEN = '#15803d', STIFT = '#1e293b';
const rad = g => g * Math.PI / 180;
const dir = g => ({ x: Math.cos(rad(g)), y: -Math.sin(rad(g)) }); /* Richtung g° gegen den Uhrzeiger, von rechts aus */
const plus = (p, v, cm) => ({ x: p.x + v.x * cm * U, y: p.y + v.y * cm * U });
const komma = z => String(z).replace('.', ',');

/* Geodreieck in cm, y nach unten: Zeichenkante (-8|0) bis (8|0), Spitze (0|-8), Nullpunkt (0|0) */
function geodreieck() {
  const g = svgEl('g', {}), L = (x1, y1, x2, y2, col, w) => { const l = svgEl('line', { x1, y1, x2, y2, stroke: col, 'stroke-width': w, 'stroke-linecap': 'round' }); g.append(l); return l; };
  g.append(svgEl('polygon', { points: '-8,0 8,0 0,-8', fill: 'rgba(186,220,250,.62)', stroke: '#3a6d99', 'stroke-width': 0.05, 'stroke-linejoin': 'round' }));
  const par = {};
  for (let k = 0.5; k <= 4; k += 0.5) par[k] = L(-(8 - k) + 0.25, -k, (8 - k) - 0.25, -k, 'rgba(40,80,120,.42)', k % 1 ? 0.018 : 0.03);
  const mitte = L(0, 0, 0, -7.6, 'rgba(40,80,120,.7)', 0.035);
  for (let mm = -75; mm <= 75; mm++) { const x = mm / 10, l = mm % 10 === 0 ? 0.42 : mm % 5 === 0 ? 0.28 : 0.16; L(x, 0, x, -l, '#1d3b57', mm % 10 === 0 ? 0.035 : 0.02); }
  for (let cm = -7; cm <= 7; cm++) g.append(TX(cm, -0.72, String(Math.abs(cm)), 0.36, '#1d3b57', 600));
  const R = 5.35;
  for (let w = 0; w <= 180; w++) { const l = w % 10 === 0 ? 0.32 : w % 5 === 0 ? 0.22 : 0.12, c = Math.cos(rad(w)), s = Math.sin(rad(w)); L(R * c, -R * s, (R - l) * c, -(R - l) * s, '#1d3b57', w % 5 ? 0.012 : 0.02); }
  for (let w = 20; w <= 160; w += 10) { const c = Math.cos(rad(w)), s = Math.sin(rad(w)); g.append(TX(4.75 * c, -4.75 * s, String(w), 0.27, '#1d3b57', 600), TX(4.18 * c, -4.18 * s, String(180 - w), 0.21, '#64748b', 500)); }
  const bogen = svgEl('path', { d: '', fill: 'none', stroke: ROT, 'stroke-width': 0.09, 'stroke-linecap': 'round' }); g.append(bogen);
  const null_ = svgEl('circle', { cx: 0, cy: 0, r: 0.12, fill: ROT }); g.append(null_);
  const gelb = svgEl('path', { d: '', fill: 'none', stroke: '#facc15', 'stroke-width': 0.42, opacity: 0.75 }); g.insertBefore(gelb, g.children[1]); /* Markierung auf der Winkelskala (unter den Strichen) */
  return { g, par, mitte, bogen, null_, gelb };
}

const ABLAEUFE = {
  strecke: { name: 'Strecke zeichnen', feld: ['Länge in cm', 2, 7, 0.5, 5] },
  senkrecht: { name: 'Senkrechte zeichnen', feld: null },
  parallel: { name: 'Parallele zeichnen', feld: ['Abstand in cm', 1, 4, 0.5, 2] },
  winkel: { name: 'Winkel zeichnen (Punkt markieren)', feld: ['Winkel in Grad', 10, 170, 5, 50] },
  winkel2: { name: 'Winkel zeichnen (Geodreieck drehen)', feld: ['Winkel in Grad', 10, 170, 5, 40] }
};

T.geoAnim = (start = 'strecke') => {
  const fA = h('select', { class: 'feld', style: { fontSize: '17px' } }, ...Object.entries(ABLAEUFE).map(([k, a]) => h('option', { value: k }, a.name))); fA.value = start;
  const fLab = h('b', {}), fZ = h('input', { class: 'feld', type: 'number', style: { width: '90px', fontSize: '18px' } });
  const tempo = h('select', { class: 'feld', title: 'Tempo' }, h('option', { value: '1.6' }, 'langsam'), h('option', { value: '1' }, 'normal'), h('option', { value: '0.6' }, 'schnell')); tempo.value = '1';
  const weiter = h('button', { class: 'big prim' }, 'Weiter ▶'), alles = h('button', { class: 'big' }, '▶▶ Alles'), neu = h('button', { class: 'big' }, '↺ Neu');
  const aufgabe = h('span', { class: 'ba-aufgabe' }), jetzt = h('span', { class: 'ba-jetzt' }), info = h('div', { class: 'ba-info' });
  const svg = svgEl('svg', { viewBox: `0 0 ${B} ${H}`, width: B, height: H, class: 'ba-svg geo-anim' });
  const w = T.widget('📐 Zeichnen mit dem Geodreieck', [h('div', { class: 'row', style: { gap: '8px', alignItems: 'center', flexWrap: 'wrap', marginBottom: '8px' } }, fA, fLab, fZ, neu, h('span', { style: { flex: 1 } }), tempo, weiter, alles),
    h('div', { class: 'ba-gross' }, aufgabe, jetzt), info, h('div', { class: 'ba-wrap' }, svg)], Math.max(10, innerWidth / 2 - 480), 60);
  const wrap = w.querySelector('.ba-wrap'), passe = () => { wrap.style.zoom = String(Math.max(0.45, Math.min(1, (innerWidth - 40) / (B + 30), (innerHeight - 300) / H))); };
  passe(); addEventListener('resize', passe); const zuAlt = w.onclose; w.onclose = () => { removeEventListener('resize', passe); zuAlt && zuAlt(); };

  const sag = (s, f) => { info.textContent = s; info.style.borderColor = f || 'var(--acc,#4f46e5)'; };
  const t = ms => ms * (+tempo.value || 1);
  let lauf = 0, schritte = [], k = 0, besch = false, papier, oben, G, geo;
  const aktiv = n => n === lauf && w.isConnected;
  const warte = ms => new Promise(r => setTimeout(r, t(ms)));
  const bewege = (ms, f) => { const n = lauf; return new Promise(res => { const d = Math.max(1, t(ms)), t0 = performance.now();
    const st = now => { if (!aktiv(n)) return res(); const p = Math.min(1, (now - t0) / d), e = p < 0.5 ? 2 * p * p : 1 - Math.pow(-2 * p + 2, 2) / 2; f(e); if (p < 1) requestAnimationFrame(st); else res(); }; requestAnimationFrame(st); }); };
  const setzeG = () => { geo.g.setAttribute('transform', `translate(${G.x} ${G.y}) rotate(${G.r}) scale(${U})`); geo.g.setAttribute('opacity', G.o); };
  const geoZu = (z, ms = 1300) => { const a = { ...G }; return bewege(ms, e => { for (const k of Object.keys(z)) G[k] = a[k] + (z[k] - a[k]) * e; setzeG(); }); };
  const zeichne = async (a, b, farbe = STIFT, breite = 4, gestr) => {
    const l = svgEl('line', { x1: a.x, y1: a.y, x2: a.x, y2: a.y, stroke: farbe, 'stroke-width': breite, 'stroke-linecap': 'round' }); if (gestr) l.setAttribute('stroke-dasharray', '8 8');
    const spitze = svgEl('circle', { cx: a.x, cy: a.y, r: 7, fill: '#f59e0b', stroke: '#92400e', 'stroke-width': 2 }); oben.append(l, spitze);
    const len = Math.hypot(b.x - a.x, b.y - a.y);
    await bewege(Math.max(600, len * 3.2), e => { const x = a.x + (b.x - a.x) * e, y = a.y + (b.y - a.y) * e; l.setAttribute('x2', x); l.setAttribute('y2', y); spitze.setAttribute('cx', x); spitze.setAttribute('cy', y); });
    l.setAttribute('x2', b.x); l.setAttribute('y2', b.y); spitze.remove(); return l;
  };
  const kreuz = (p, name, dx = -18, dy = -20, farbe = ROT) => { const s = 7; oben.append(svgEl('line', { x1: p.x - s, y1: p.y - s, x2: p.x + s, y2: p.y + s, stroke: farbe, 'stroke-width': 3, 'stroke-linecap': 'round' }), svgEl('line', { x1: p.x - s, y1: p.y + s, x2: p.x + s, y2: p.y - s, stroke: farbe, 'stroke-width': 3, 'stroke-linecap': 'round' }));
    if (name) oben.append(TX(p.x + dx, p.y + dy, name, 26, farbe)); };
  const gerade = (p, g, von, bis, name, farbe = BLAU) => { papier.append(svgEl('line', { x1: plus(p, dir(g), von).x, y1: plus(p, dir(g), von).y, x2: plus(p, dir(g), bis).x, y2: plus(p, dir(g), bis).y, stroke: farbe, 'stroke-width': 4, 'stroke-linecap': 'round' }));
    if (name) { const q = plus(p, dir(g), bis - 0.4), n = dir(g + 90); papier.append(TX(q.x + n.x * 22, q.y + n.y * 22, name, 26, farbe, 700)); } };
  const hebe = (el, an, farbe = ROT, breite = 0.07) => { if (!el.dataset.alt) el.dataset.alt = el.getAttribute('stroke') + '|' + el.getAttribute('stroke-width'); const [s, b] = el.dataset.alt.split('|'); el.setAttribute('stroke', an ? farbe : s); el.setAttribute('stroke-width', an ? breite : b); };
  const puls = async () => { for (let i = 0; i < 2; i++) { await bewege(260, e => geo.null_.setAttribute('r', 0.12 + 0.18 * e)); await bewege(260, e => geo.null_.setAttribute('r', 0.3 - 0.18 * e)); } };
  const weg = () => geoZu({ x: G.x + 260, y: G.y + 420, o: 0 }, 1000);
  const ein = (z, ms) => { Object.assign(G, { x: z.x + 220, y: z.y + 360, r: z.r, o: 0 }); setzeG(); return geoZu({ x: z.x, y: z.y, o: 1 }, ms); };
  const rechterWinkel = (p, g1, g2) => { const a = plus(p, dir(g1), 0.5), c = plus(a, dir(g2), 0.5), b = plus(p, dir(g2), 0.5);
    oben.append(svgEl('path', { d: `M${a.x} ${a.y} L${c.x} ${c.y} L${b.x} ${b.y}`, fill: 'none', stroke: GRUEN, 'stroke-width': 3 }), svgEl('circle', { cx: (p.x + c.x) / 2, cy: (p.y + c.y) / 2, r: 3, fill: GRUEN })); };
  const winkelBogen = (p, von, bis, r, farbe = GRUEN) => { const a = plus(p, dir(von), r), b = plus(p, dir(bis), r); oben.append(svgEl('path', { d: `M${a.x} ${a.y} A${r * U} ${r * U} 0 ${bis - von > 180 ? 1 : 0} 0 ${b.x} ${b.y}`, fill: 'none', stroke: farbe, 'stroke-width': 3 })); };

  /* ---------- die vier Abläufe: je [Ansage, Handlung] ---------- */
  function strecke(L) {
    const A = { x: 330, y: 380 }, Bp = plus(A, dir(0), L);
    aufgabe.textContent = `Zeichne eine Strecke AB mit ${komma(L)} cm.`;
    return [
      ['Markiere den Anfangspunkt A.', async () => kreuz(A, 'A', -2, 30)],
      ['Lege das Geodreieck an: Die 0 liegt genau auf A.', async () => { await ein({ x: A.x, y: A.y, r: 0 }); await puls(); }],
      [`Zeichne an der Zeichenkante entlang bis ${komma(L)} cm.`, async () => { await zeichne(A, Bp); }],
      [`Markiere bei ${komma(L)} cm den Endpunkt B.`, async () => kreuz(Bp, 'B', 2, 30)],
      [`Nimm das Geodreieck weg. Fertig: AB = ${komma(L)} cm.`, async () => { await weg(); oben.append(TX((A.x + Bp.x) / 2, A.y - 22, `${komma(L)} cm`, 24, GRUEN)); }]];
  }
  function senkrecht() {
    const phi = 10, d = dir(phi), n = dir(phi + 90), G0 = { x: 470, y: 380 }, F = plus(G0, d, -1.5), P = plus(F, n, 4);
    aufgabe.textContent = 'Zeichne die Senkrechte zu g durch P.';
    return [
      ['Gegeben sind die Gerade g und der Punkt P.', async () => { gerade(G0, phi, -9, 9, 'g'); kreuz(P, 'P', 22, -14, BLAU); }],
      ['Lege das Geodreieck so an, dass die Mittellinie genau auf g liegt.', async () => { hebe(geo.mitte, true); await ein({ ...plus(F, d, 3.2), r: 90 - phi }); }],
      ['Schiebe es an g entlang, bis die Zeichenkante durch P geht.', async () => { await geoZu({ ...F }, 1400); }],
      ['Zeichne an der Zeichenkante entlang – durch P bis über g hinaus.', async () => { await zeichne(plus(P, n, 1.2), plus(F, n, -1.5), ROT); }],
      ['Nimm das Geodreieck weg. Fertig: h steht senkrecht auf g (h ⊥ g).', async () => { await weg(); hebe(geo.mitte, false); rechterWinkel(F, phi, phi + 90); const q = plus(P, n, 0.9); oben.append(TX(q.x - 26, q.y, 'h', 26, ROT)); }]];
  }
  function parallel(a) {
    const phi = 8, d = dir(phi), n = dir(phi + 90), G0 = { x: 470, y: 330 }, N0 = plus(G0, n, -a);
    aufgabe.textContent = `Zeichne eine Parallele zu g im Abstand ${komma(a)} cm.`;
    return [
      ['Gegeben ist die Gerade g.', async () => gerade(G0, phi, -10, 10, 'g')],
      ['Lege das Geodreieck so an, dass seine Zeichenkante parallel zu g liegt.', async () => ein({ ...plus(N0, n, -1.4), r: -phi })],
      [`Schiebe es nach oben, bis die ${komma(a)}-cm-Linie genau auf g liegt.`, async () => { hebe(geo.par[a], true, ROT, 0.06); await warte(500); await geoZu({ ...N0 }, 1400); }],
      ['Zeichne an der Zeichenkante entlang.', async () => { await zeichne(plus(N0, d, -7.2), plus(N0, d, 7.2), ROT); }],
      [`Nimm das Geodreieck weg. Fertig: h ist parallel zu g (h ∥ g), Abstand ${komma(a)} cm.`, async () => { await weg(); hebe(geo.par[a], false);
        const p = plus(G0, d, 4.5), q = plus(p, n, -a); await zeichne(p, q, GRUEN, 3, true); rechterWinkel(q, phi, phi + 90); oben.append(TX(p.x + 50, (p.y + q.y) / 2, `${komma(a)} cm`, 22, GRUEN));
        const r = plus(N0, d, 7.6); oben.append(TX(r.x + 6, r.y + 24, 'h', 26, ROT)); }]];
  }
  function winkel(al) {
    const S = { x: 470, y: 400 }, Q = plus(S, dir(al), 5.65);
    aufgabe.textContent = `Zeichne einen Winkel α = ${al}°.`;
    return [
      ['Markiere den Scheitelpunkt S und zeichne den ersten Schenkel.', async () => { kreuz(S, 'S', -6, 30, STIFT); await zeichne(S, plus(S, dir(0), 7.5)); }],
      ['Lege das Geodreieck an: die 0 auf S, die Zeichenkante auf den Schenkel.', async () => { await ein({ x: S.x, y: S.y, r: 0 }); await puls(); }],
      [`Zähle auf der Skala, die am Schenkel bei 0 beginnt, bis ${al}°.`, async () => { const R = 5.35; await bewege(Math.max(900, al * 18), e => { const g = al * e; geo.bogen.setAttribute('d', `M${R} 0 A${R} ${R} 0 0 0 ${R * Math.cos(rad(g))} ${-R * Math.sin(rad(g))}`); }); }],
      [`Markiere bei ${al}° einen Punkt.`, async () => kreuz(Q, '', 0, 0)],
      ['Nimm das Geodreieck weg und lege es neu an: Zeichenkante durch S und den Punkt.', async () => { geo.bogen.setAttribute('d', ''); await geoZu({ o: 0 }, 500); Object.assign(G, { r: -al }); setzeG(); await geoZu({ o: 1 }, 700); }],
      ['Zeichne den zweiten Schenkel von S aus durch den Punkt.', async () => { await zeichne(S, plus(S, dir(al), 7.5)); }],
      [`Nimm das Geodreieck weg. Fertig: α = ${al}°.`, async () => { await weg(); winkelBogen(S, 0, al, 1.3); const m = plus(S, dir(al / 2), 1.85); oben.append(TX(m.x, m.y, "α", 24, GRUEN), TX(S.x + 150, S.y + 36, `α = ${al}°`, 26, GRUEN)); }]];
  }

  /* andere Art: 0 auf S, Geodreieck um S drehen, bis der Schenkel die Skala bei α schneidet – dann direkt an der Kante zeichnen */
  function winkel2(al) {
    const S = { x: 330, y: 250 }, R = 4.18;
    aufgabe.textContent = `Zeichne einen Winkel α = ${al}°.`;
    return [
      ['Markiere den Scheitelpunkt S und zeichne den ersten Schenkel.', async () => { kreuz(S, 'S', -24, 4, STIFT); await zeichne(S, plus(S, dir(0), 7.5)); }],
      ['Lege das Geodreieck an: die 0 auf S, die Zeichenkante auf den Schenkel.', async () => { await ein({ x: S.x, y: S.y, r: 180 }); await puls(); }],
      [`Halte die 0 auf S fest und drehe das Geodreieck, bis der Schenkel die Skala bei ${al}° schneidet.`, async () => {
        await bewege(Math.max(1200, al * 22), e => { const w = al * e; G.r = 180 - w; setzeG(); const r2 = 180 - w;
          geo.gelb.setAttribute('d', w < 0.5 ? '' : `M${-R} 0 A${R} ${R} 0 0 1 ${R * Math.cos(rad(r2))} ${-R * Math.sin(rad(r2))}`); }); }],
      [`Gezählt wird auf der Skala, die an deiner Zeichenkante mit 0 beginnt: Der Schenkel geht genau durch ${al}.`, async () => { await puls(); }],
      ['Zeichne an der Zeichenkante entlang den zweiten Schenkel von S aus.', async () => { await zeichne(S, plus(S, dir(al), 6)); }],
      [`Nimm das Geodreieck weg. Fertig: α = ${al}°.`, async () => { geo.gelb.setAttribute('d', ''); await weg(); winkelBogen(S, 0, al, 1.3); const m = plus(S, dir(al / 2), 1.85); oben.append(TX(m.x, m.y, 'α', 24, GRUEN), TX(S.x + 150, S.y + 36, `α = ${al}°`, 26, GRUEN)); }]];
  }

  const feldSetzen = () => { const f = ABLAEUFE[fA.value].feld; fLab.style.display = fZ.style.display = f ? '' : 'none'; if (f) { fLab.textContent = f[0]; Object.assign(fZ, { min: f[1], max: f[2], step: f[3] }); fZ.value = f[4]; } };
  function starte() {
    lauf++; besch = false; svg.innerHTML = '';
    svg.append(svgEl('rect', { x: 0, y: 0, width: B, height: H, rx: 12, fill: '#fff', stroke: '#cbd5e1', 'stroke-width': 2 }));
    const gitter = svgEl('g', { stroke: '#e2e8f0', 'stroke-width': 1 }); for (let x = 20; x < B; x += 20) gitter.append(svgEl('line', { x1: x, y1: 2, x2: x, y2: H - 2 })); for (let y = 20; y < H; y += 20) gitter.append(svgEl('line', { x1: 2, y1: y, x2: B - 2, y2: y })); svg.append(gitter);
    papier = svgEl('g', {}); geo = geodreieck(); oben = svgEl('g', {}); svg.append(papier, geo.g, oben); G = { x: -999, y: -999, r: 0, o: 0 }; setzeG();
    const f = ABLAEUFE[fA.value].feld; let z = f ? +String(fZ.value).replace(',', '.') : 0;
    if (f) { if (!(z >= f[1] && z <= f[2])) { z = Math.min(f[2], Math.max(f[1], z || f[4])); } z = Math.round(z / f[3]) * f[3]; fZ.value = z; }
    schritte = fA.value === 'strecke' ? strecke(z) : fA.value === 'senkrecht' ? senkrecht() : fA.value === 'parallel' ? parallel(z) : fA.value === 'winkel2' ? winkel2(z) : winkel(z);
    k = 0; jetzt.textContent = `Schritt 0 von ${schritte.length}`; jetzt.style.color = '#475569';
    sag('„Weiter ▶“: Schritt für Schritt zeichnen. „▶▶ Alles“ zeigt den ganzen Ablauf.'); weiter.disabled = alles.disabled = false;
  }
  async function schritt() {
    if (besch || k >= schritte.length) return false; besch = true; const n = lauf;
    const [text, tu] = schritte[k]; k++; jetzt.textContent = `Schritt ${k} von ${schritte.length}`; jetzt.style.color = BLAU; sag(text);
    try { await tu(); } catch (e) { console.warn(e); }
    if (!aktiv(n)) return false; besch = false;
    if (k >= schritte.length) { weiter.disabled = alles.disabled = true; jetzt.style.color = GRUEN; info.style.borderColor = GRUEN; }
    return true;
  }
  weiter.onclick = () => schritt();
  alles.onclick = async () => { const n = lauf; alles.disabled = true; while (aktiv(n) && await schritt()) await warte(900); };
  neu.onclick = starte; fA.onchange = () => { feldSetzen(); starte(); }; fZ.onchange = starte;
  feldSetzen(); starte();
};
/* in die Erklärungen (Geometrie) einhängen – vor „Geodreieck erklärt“ */
const X = T.RECHENWEGE_EXTRA;
if (X && !X.some(x => x.id === 'x:geoanim')) { const i = X.findIndex(x => x.id === 'x:geoerkl'); X.splice(i < 0 ? X.length : i, 0, { id: 'x:geoanim', gruppe: 'Geometrie', name: 'Zeichnen mit dem Geodreieck – animiert', em: '📐', da: () => !!T.geoAnim, run: () => T.geoAnim() }); }
})();
/* bruchanim.js dreht Gruppen um ihre Mitte – hier muss das Geodreieck um seinen Nullpunkt (0|0) drehen */
document.head.append(T.h('style', {}, '.ba-svg.geo-anim g,.ba-svg.geo-anim circle,.ba-svg.geo-anim text{transform-box:view-box;transform-origin:0 0}'));
