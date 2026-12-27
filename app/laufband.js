// Tafel-App 2 – ⏱ Laufband: Timer, Phasentimer und Stoppuhren zeigen kleingemacht (–) die Zeit mit schmalem Balken weiter.
// Beim Phasentimer läuft daneben der Phasenname mit der nächsten Phase durch. Zeit und Balken kommen aus w.band() (oberflaeche.js).
'use strict';
(function () {
const h = T.h; let takt = 0;
const dauer = s => { const z = /^(\d+):(\d+)$/.exec(s || ''); return z ? +z[1] * 60 + +z[2] : null; };
/* Mehrere Stoppuhren (classroom.js) haben kein w.band: längste laufende Zeit anzeigen */
const stoppuhren = w => { const z = [...w._wb.querySelectorAll('.cr-szeit')].map(e => e.textContent.replace(/,\d$/, '')).sort((a, b) => dauer(a) - dauer(b)).pop(); return z ? { zeit: z, anteil: null, lauf: !!w._wb.querySelector('.cr-sstopp'), text: '' } : null; };
const werte = w => w.band ? w.band() : w._wz === '🏁' ? stoppuhren(w) : null;

function bandVon(w) {
  if (w._band) return w._band;
  const zeit = h('b', { class: 'lb-zeit' }), text = h('div', { class: 'lb-text' }), spur = h('div', { class: 'lb-spur' }, text), balken = h('i', { class: 'lb-balken' });
  const el = h('div', { class: 'lb', 'aria-label': 'Restzeit' }, zeit, spur, h('div', { class: 'lb-rinne' }, balken));
  w._head.insertBefore(el, w._knoepfe); w.classList.add('mit-band');
  return w._band = { el, zeit, text, spur, balken };
}
function male(w) {
  const d = werte(w); if (!d) return; const b = bandVon(w);
  if (b.zeit.textContent !== d.zeit) b.zeit.textContent = d.zeit; b.zeit.hidden = !d.zeit;
  if (b.alt !== d.text) { b.alt = d.text; b.text.textContent = d.text; b.spur.hidden = !d.text; b.text.style.animationDuration = Math.max(8, d.text.length * 0.24) + 's'; }
  const rest = dauer(d.zeit), knapp = d.anteil != null && d.lauf && rest <= 10;
  b.el.style.setProperty('--lb', d.farbe || 'var(--acc)');
  b.el.classList.toggle('knapp', knapp || !!d.ende); b.el.classList.toggle('pause', !d.lauf && !d.ende); b.el.classList.toggle('offen', d.anteil == null);
  b.balken.style.transform = 'scaleX(' + (d.anteil == null ? 1 : T.clamp(d.anteil, 0, 1).toFixed(4)) + ')';
}
const kleine = () => [...document.querySelectorAll('.widget.cr-fenster.mini')].filter(werte);
function lauf() { const k = kleine(); k.forEach(male); if (!k.length) { clearInterval(takt); takt = 0; } }
/* – / ▢ gedrückt: Band zeigen; der Takt läuft nur, solange ein kleines Zeitfenster da ist */
document.addEventListener('click', e => { if (!(e.target.closest && e.target.closest('.wk-klein'))) return; lauf(); if (!takt && kleine().length) takt = setInterval(lauf, 250); });

document.head.append(h('style', {}, `
.widget > .wk { border-top-left-radius: inherit; border-top-right-radius: inherit; } .widget.mini > .wk { border-radius: inherit; }
.lb { display: none; }
.widget.mini.mit-band .lb { display: flex; align-items: center; gap: 12px; position: relative; padding: 2px 0 9px; }
.widget.cr-fenster.mini.mit-band .wk > span:first-child { max-width: 20px; text-overflow: clip; flex: none; }
.lb-zeit { font-size: 25px; line-height: 1.1; font-weight: 700; font-variant-numeric: tabular-nums; min-width: 70px; text-align: center; }
.lb-spur { display: block; width: 190px; overflow: hidden; white-space: nowrap; -webkit-mask-image: linear-gradient(90deg, transparent, #000 12%, #000 88%, transparent); mask-image: linear-gradient(90deg, transparent, #000 12%, #000 88%, transparent); }
.lb-text { display: inline-block; padding-left: 190px; font-size: 16px; font-weight: 600; animation: lbLauf 12s linear infinite; }
.lb-spur[hidden], .lb-zeit[hidden] { display: none; }
@keyframes lbLauf { to { transform: translateX(-100%); } }
.lb-rinne { position: absolute; left: 0; right: 0; bottom: 0; height: 5px; border-radius: 3px; overflow: hidden; background: color-mix(in srgb, var(--lb) 22%, transparent); }
.lb-balken { display: block; height: 100%; border-radius: 3px; background: var(--lb); transform-origin: 0 50%; }
.lb.offen .lb-balken { width: 35%; animation: lbHin 2.4s ease-in-out infinite alternate; transform: none !important; margin-left: 0; }
@keyframes lbHin { from { margin-left: 0; } to { margin-left: 65%; } }
.lb.pause .lb-text, .lb.pause .lb-balken { animation-play-state: paused; } .lb.pause .lb-zeit { opacity: .55; }
.lb.knapp { --lb: #dc2626 !important; } .lb.knapp .lb-zeit { color: #dc2626; animation: lbPuls 1s ease-in-out infinite; }
:root[data-theme="dark"] .lb.knapp .lb-zeit { color: #f87171; }
@keyframes lbPuls { 50% { opacity: .45; } }
@media (prefers-reduced-motion: reduce) { .lb-text { animation: none; padding-left: 0; } .lb-balken, .lb.knapp .lb-zeit { animation: none !important; } }
`));

/* 📋 Stundenablauf kleinmachen: „–“ oben rechts → nur der aktuelle Schritt als schmaler Streifen, „▢“ → wieder ganz (stunde.js bleibt unverändert) */
const B = T.BAUSTEINE.stundenablauf; if (!B) return;
const grossGen = B.gen, tippAlt = B.tippen, esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const knopf = (x, y, P, gross) => `<rect x="${x}" y="${y}" width="44" height="40" rx="10" fill="${P.papier}" stroke="#94a3b8" stroke-width="1.5"/>` + (gross ? `<rect x="${x + 14}" y="${y + 12}" width="16" height="16" rx="3" fill="none" stroke="${P.ink}" stroke-width="2.5"/>` : `<path d="M ${x + 13} ${y + 20} h 18" stroke="${P.ink}" stroke-width="3" stroke-linecap="round"/>`);
B.gen = (d, P) => {
  if (!d.klein) { const g = grossGen({ ...d, titel: d.titel }, P), i = g.svg.lastIndexOf('</svg>'); return { ...g, svg: g.svg.slice(0, i) + knopf(g.w - 60, 20, P, false) + g.svg.slice(i), teile: [...g.teile, { id: 'klein', x: g.w - 66, y: 12, w: 60, h: 54 }] }; }
  const sch = String(d.schritte || '').split(/\r?\n/).map(z => z.trim()).filter(Boolean).concat(Array(Math.round(T.clamp(+d.leer || 0, 0, 8))).fill('')), fe = new Set(d.fertig || []), n = sch.findIndex((_, i) => !fe.has(i));
  const t = n < 0 ? 'Alles geschafft' : (n + 1) + '. ' + sch[n], kurz = t.length > 26 ? t.slice(0, 25) + '…' : t, W = 440, H = 64;
  const kasten = n < 0 ? `<path d="M 22 32 l 8 9 l 14 -18" fill="none" stroke="#2e7d32" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>` : `<rect x="18" y="17" width="30" height="30" rx="6" fill="${P.papier}" stroke="${P.ink}" stroke-width="2.5"/>`;
  return { w: W, h: H, teile: [...(n < 0 ? [] : [{ id: 's' + n, x: 6, y: 4, w: 54, h: 56 }]), { id: 'gross', x: W - 62, y: 4, w: 58, h: 56 }],
    svg: T._svg.doc(W, H, `<rect x="1" y="1" width="${W - 2}" height="${H - 2}" rx="16" fill="${P.papier}" stroke="#3a6d99" stroke-width="2"/>` + kasten + `<text x="62" y="33" font-size="23" font-weight="700" fill="${P.ink}" dominant-baseline="central">${esc(kurz)}</text>` + knopf(W - 58, 12, P, true)) };
};
B.tippen = (o, id) => {
  if (id !== 'klein' && id !== 'gross') return tippAlt(o, id);
  const klein = id === 'klein', pg = T.page();
  /* Handschrift im Ablauf geht mit in den Streifen (in d.tinte, relativ zur Ecke) und kommt beim Aufklappen zurück */
  const mit = klein ? pg.items.filter(i => { if (i.t !== 's') return false; const b = T.bbox(i); return T.hitObj(o, (b.x0 + b.x1) / 2, (b.y0 + b.y1) / 2); }) : [], schieb = (it, dx, dy) => ({ ...it, p: it.p.map(q => [T.r1(q[0] + dx), T.r1(q[1] + dy), ...q.slice(2)]) });
  const zurueck = klein ? [] : (o.d.tinte || []).map(i => schieb(i, o.x, o.y));
  T.bausteinAendern(o, { f: dd => { const d = { ...dd, klein }; delete d.tinte; if (mit.length) d.tinte = mit.map(i => schieb(i, -o.x, -o.y)); return { d }; } });
  const weg = new Set(mit.map(i => i.id)), p2 = T.page(); if (weg.size || zurueck.length) { p2.items = p2.items.filter(i => !weg.has(i.id)).concat(zurueck); T.render(); T.renderOver && T.renderOver(); }
};
})();
