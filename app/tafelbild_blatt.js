// Tafel-App 2 – 🖨 Arbeitsblatt A4 zu einem Tafelbild (T.tbBlatt): leeres Blatt zum Ausfüllen, wahlweise Wortspeicher und Lösungsblatt.
// Schwarz-weiß gedacht (helle Köpfe, dunkle Schrift). Hoch- oder Querformat wählt die App so, dass die Schrift am größten bleibt; freie Höhe wird zu Schreibplatz.
// Drucken über den Druckdialog des Geräts (dort auch „Als PDF speichern“). Schüler-Version: nur das leere Blatt.
'use strict';
(function () {
const h = T.h, W = 1240, FORM = { quer: Math.round(1240 * 178 / 273), hoch: Math.round(1240 * 262 / 186) }; /* Blattmaße in Einheiten bei 12 mm Rand */
const kopfzeile = l => `<g font-size="22" fill="#111">${l ? '<text x="6" y="30" font-weight="700">Lösung</text>' : '<text x="6" y="30">Name:</text><path d="M78 34H560M664 34H790M900 34H1234" stroke="#111" stroke-width="1.3"/><text x="580" y="30">Klasse:</text><text x="812" y="30">Datum:</text>'}</g>`;
function blatt(d, form, o) { /* → SVG einer Seite */
  const Hs = FORM[form] - 52, P = T.palette(false), mach = dehn => T.tafelbild.zeichne({ ...T.BAUSTEINE.tb.def, ...d, zu: null, leer: false, vorschau: false, alles: !!o.loes, auf: [], druck: { dehn, loes: !!o.loes, speicher: o.speicher && !o.loes ? o.speicher : null } }, P);
  let g = mach(o.loes ? 1 : 1.15); const k0 = q => Math.min(W / q.w, Hs / q.h); if (!o.loes) for (let q = 1.25; q <= 2.6; q += 0.1) { const n = mach(q); if (k0(n) < W / n.w - 0.001) break; g = n; }
  const k = k0(g); return { k, svg: `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${FORM[form]}" viewBox="0 0 ${W} ${FORM[form]}" font-family="Segoe UI, Arial, sans-serif">${kopfzeile(o.loes)}<g transform="translate(${Math.round((W - g.w * k) / 2)} 48) scale(${Math.round(k * 1000) / 1000})">${g.innen}</g></svg>` };
}
const groesse = (d, form, o) => blatt(d, form, o).k / W * (form === 'quer' ? 273 : 186); /* mm je Einheit */
T.druckeSeiten = async (svgs, quer) => { /* SVG-Seiten drucken; Aufräumen erst nach dem Drucken (am iPad kehrt print() sofort zurück) */
  const d = document.getElementById('druck'), st = h('style', {}, `@page { size: A4 ${quer ? 'landscape' : 'portrait'}; margin: 12mm; } @media print { #druck img { width: 100%; max-height: ${quer ? 180 : 266}mm !important; } #druck img:last-child { break-after: auto; page-break-after: auto; } }`);
  d.innerHTML = ''; document.head.append(st); const bilder = svgs.map(s => h('img', { src: 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(s) })); d.append(...bilder); await Promise.all(bilder.map(i => i.decode().catch(() => {})));
  let weg = false; const auf = () => { if (weg) return; weg = true; d.innerHTML = ''; st.remove(); window.removeEventListener('afterprint', auf); }; window.addEventListener('afterprint', () => setTimeout(auf, 500)); setTimeout(auf, 120000); window.print(); };
T.tbBlatt = o => {
  const d = o.d, schueler = !!T.SCHUELER, inhalt = T.tafelbild.hatInhalt(d), mix = inhalt ? T.tafelbild.mische(T.tafelbild.mitInhalt(d)) : [], w = { speicher: false, loes: inhalt && !schueler }, bild = h('img', { alt: 'Vorschau', style: { width: '100%', maxHeight: '52vh', objectFit: 'contain', background: '#fff', border: '1px solid var(--line)', borderRadius: '8px' } }), info = h('p', { class: 'hint' });
  let form = 'quer'; const neu = () => { const a = { speicher: w.speicher ? mix : null }; form = groesse(d, 'quer', a) >= groesse(d, 'hoch', a) ? 'quer' : 'hoch'; bild.src = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(blatt(d, form, a).svg); info.textContent = `A4 ${form === 'quer' ? 'Querformat' : 'Hochformat'}` + (w.loes ? ', dazu 1 Lösungsblatt' : '') + '. Im Druckfenster geht auch „Als PDF speichern“.'; };
  const wahl = (k, l) => h('label', { class: 'row', style: { gap: '8px', alignItems: 'center' } }, h('input', { type: 'checkbox', checked: w[k] ? 'checked' : null, style: { width: '24px', height: '24px' }, onchange: e => { w[k] = e.target.checked; neu(); } }), l);
  T.openDlg([h('h2', {}, '🖨 Arbeitsblatt A4'), inhalt && !schueler ? h('div', { class: 'row', style: { gap: '22px', marginBottom: '10px' } }, wahl('speicher', 'mit Wortspeicher ★'), wahl('loes', 'mit Lösungsblatt')) : '', bild, info,
    h('div', { class: 'acts' }, h('button', { class: 'big prim', onclick: () => { const s = [blatt(d, form, { speicher: w.speicher ? mix : null }).svg]; if (w.loes) s.push(blatt(d, form, { loes: true }).svg); T.closeDlg(); T.druckeSeiten(s, form === 'quer'); } }, 'Drucken'))]); neu();
};
T._tbBlatt = { blatt, groesse }; /* für Prüfungen */
})();
