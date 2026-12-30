// Tafel-App 2 – 📌 Stundenziel (Klasse führen): schmale Zeile, die auf jeder Seite stehen bleibt und am Ende abgehakt wird. Liegt in der Tafel-Datei (board.ziel = {t, fertig, x, y, klein}).
'use strict';
(function () {
const h = T.h, CR = T.CR = T.CR || {}, S = T.S; let el = null, sig = '';
const css = document.createElement('style'); css.textContent = `
#stundenziel{position:fixed;z-index:9;left:14px;top:62px;max-width:min(860px,calc(100vw - 90px));display:flex;align-items:center;gap:6px;padding:4px 6px 4px 4px;border-radius:14px;background:#fff8e1;color:#3b2f0b;border:2px solid #d9b44a;box-shadow:0 2px 8px #0002;font-size:20px;font-weight:600;touch-action:none;user-select:none;-webkit-user-select:none}
#stundenziel .sz-text{padding:6px 4px;cursor:grab;overflow-wrap:anywhere;line-height:1.25}#stundenziel small{font-weight:500;font-size:15px;opacity:.75;margin-right:6px}
#stundenziel button{flex:none;width:44px;height:44px;border:0;border-radius:10px;background:none;color:inherit;font-size:20px;cursor:pointer;display:grid;place-items:center}#stundenziel button:hover{background:#0001}
#stundenziel .sz-haken i{width:28px;height:28px;border:3px solid currentColor;border-radius:7px;display:grid;place-items:center;font-style:normal;font-weight:800;color:#fff}
#stundenziel.fertig{background:#e6f4e7;border-color:#3f8f46;color:#173d1a}#stundenziel.fertig .sz-haken i{background:#2e7d32;border-color:#2e7d32}
:root[data-theme="dark"] #stundenziel{background:#3a321a;border-color:#a88a35;color:#f8ecc4}:root[data-theme="dark"] #stundenziel.fertig{background:#1d3a20;border-color:#5fae66;color:#d8f0da}
@media print{#stundenziel{display:none}}@media (max-width:700px){#stundenziel{font-size:17px}}`; document.head.append(css);
const setze = z => { if (!S.board) return; if (z) S.board.ziel = z; else delete S.board.ziel; T.changed(); zeige(); };
const platz = z => { if (!el) return; const r = el.getBoundingClientRect(), x = z.x == null ? 14 : z.x * innerWidth, y = z.y == null ? 62 : z.y * innerHeight; el.style.left = Math.max(4, Math.min(innerWidth - r.width - 4, x)) + 'px'; el.style.top = Math.max(4, Math.min(innerHeight - r.height - 4, y)) + 'px'; };
function zeige() { const z = S.board && S.board.ziel, s = z ? JSON.stringify(z) : ''; if (s === sig && !!el === !!s) return; sig = s; if (el) { el.remove(); el = null; } if (!z || !z.t) return;
  const text = h('div', { class: 'sz-text' }, z.klein ? 'Stundenziel' : h('span', {}, h('small', {}, 'Stundenziel'), String(z.t)));
  el = h('div', { id: 'stundenziel', class: z.fertig ? 'fertig' : '' }, h('button', { class: 'sz-haken', title: z.fertig ? 'Haken wegnehmen' : 'Geschafft: abhaken', 'aria-label': 'Abhaken', onclick: () => setze({ ...z, fertig: !z.fertig }) }, h('i', {}, z.fertig ? '✓' : '')), text,
    h('button', { title: z.klein ? 'Ganz zeigen' : 'Klein machen', 'aria-label': z.klein ? 'Ganz zeigen' : 'Klein machen', onclick: () => setze({ ...z, klein: !z.klein }) }, z.klein ? '▸' : '◂'), z.klein ? '' : h('button', { title: 'Ändern oder entfernen', 'aria-label': 'Ändern oder entfernen', onclick: () => CR.stundenziel() }, '✎'));
  let a = null; text.addEventListener('pointerdown', e => { const r = el.getBoundingClientRect(); a = { x: e.clientX - r.left, y: e.clientY - r.top, sx: e.clientX, sy: e.clientY, weg: false }; try { text.setPointerCapture(e.pointerId); } catch (x) {} e.preventDefault(); });
  text.addEventListener('pointermove', e => { if (!a) return; if (!a.weg && Math.hypot(e.clientX - a.sx, e.clientY - a.sy) < 8) return; a.weg = true; platz({ x: (e.clientX - a.x) / innerWidth, y: (e.clientY - a.y) / innerHeight }); });
  text.addEventListener('pointerup', () => { if (!a) return; const w = a.weg; a = null; if (w) { const r = el.getBoundingClientRect(); setze({ ...z, x: +(r.left / innerWidth).toFixed(4), y: +(r.top / innerHeight).toFixed(4) }); } else if (z.klein) setze({ ...z, klein: false }); else CR.stundenziel(); }); text.addEventListener('pointercancel', () => { a = null; platz(z); });
  document.body.append(el); platz(z); }
CR.stundenziel = () => { if (!S.board) return; const z = S.board.ziel, inp = h('input', { type: 'text', value: z ? z.t : '', maxlength: 160, placeholder: 'zum Beispiel: Brüche mit gleichem Nenner addieren', style: { width: '100%', fontSize: '22px', padding: '12px' } });
  const ok = () => { const t = inp.value.trim(); T.closeDlg(); setze(t ? { ...(z || {}), t, fertig: z && z.t === t ? !!z.fertig : false, klein: false } : null); }; inp.addEventListener('keydown', e => { if (e.key === 'Enter') ok(); });
  T.openDlg([h('h2', {}, 'Stundenziel'), h('p', { class: 'hint' }, 'Die Zeile bleibt auf allen Seiten dieser Tafel stehen. Am Ende der Stunde abhaken.'), inp, h('div', { class: 'acts' }, z ? h('button', { class: 'big', onclick: () => { T.closeDlg(); setze(null); } }, 'Entfernen') : '', h('button', { class: 'big', onclick: () => T.closeDlg() }, 'Abbrechen'), h('button', { class: 'big prim', onclick: ok }, 'Anheften'))]); setTimeout(() => inp.focus(), 40); };
T.stundenzielZeigen = zeige; const alt = T.onBoardLoaded; T.onBoardLoaded = (...a) => { const r = alt && alt(...a); zeige(); return r; }; const altP = T.onPage; T.onPage = (...a) => { const r = altP && altP(...a); zeige(); return r; };
addEventListener('resize', () => { if (S.board && S.board.ziel) platz(S.board.ziel); });
})();
