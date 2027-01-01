// Tafel-App 2 – gemeinsames Schwebemenü: Steckt hinter einer Kachel eine Auswahl (Werkzeuge, Einheiten, Würfelnetze, Erklärtafeln …),
// öffnet sich sofort dasselbe Fenster wie bei Wettersymbolen und Schaltzeichen: Bild antippen = auf die Tafel, neben das zuletzt eingefügte;
// bleibt offen bis ×. Neue Vorlage mit Auswahl: einen Eintrag in MENUES ergänzen, mehr ist nicht nötig.
// dazu = weitere Vorlagen im selben Fenster, mehr = Knöpfe für ganze Tafeln, bild = eigenes Vorschaubild.
'use strict';
(function () {
const h = T.h, B = T.BAUSTEINE, KM = T.KACHEL_MENUES = T.KACHEL_MENUES || {}, offen = {};
const HINWEIS = 'Antippen setzt das Bild auf die Tafel, das nächste kommt daneben. Das Fenster bleibt offen, bis × getippt wird.';

/* ---------- Platz suchen: neben dem letzten, sonst nächste Reihe; ist die Tafel voll, rückt die Ansicht nach unten ---------- */
function platziere(o, w) {
  const pg = T.page(), v = pg.view, z = v.z, r = T.viewRect(), L = w.getBoundingClientRect(), ab = 20 / z;
  const links = r.x0 + 30 / z, oben = r.y0 + 70 / z, unten = r.y1 - 90 / z, rechts = L.left > innerWidth / 2 ? Math.min(r.x1, (L.left - T.ox - v.x) / z) - ab : r.x1 - 60 / z;
  const k = Math.min(1, Math.max(0.3, Math.min((rechts - links) / o.w, (unten - oben) / o.h))), B_ = o.w * k, H_ = o.h * k;
  const flaeche = (r.x1 - r.x0) * (r.y1 - r.y0), andere = pg.items.filter(i => i.id !== o.id).map(i => T.bbox(i)).filter(b => isFinite(b.x0) && (b.x1 - b.x0) * (b.y1 - b.y0) < flaeche * 0.6);
  const frei = (x, y) => !andere.some(b => x < b.x1 + 4 / z && x + B_ > b.x0 - 4 / z && y < b.y1 + 4 / z && y + H_ > b.y0 - 4 / z), passt = (x, y) => x + B_ <= rechts + 1 && y + H_ <= unten + 1;
  const alt = w._letztes && pg.items.find(i => i.id === w._letztes); let ziel = null;
  if (alt && passt(alt.x + alt.w + ab, alt.y) && frei(alt.x + alt.w + ab, alt.y)) ziel = [alt.x + alt.w + ab, alt.y];
  if (!ziel && alt && passt(links, alt.y + alt.h + ab) && frei(links, alt.y + alt.h + ab)) ziel = [links, alt.y + alt.h + ab];
  for (let y = oben; !ziel && y + H_ <= unten + 1; y += Math.max(H_ / 4, 20 / z)) for (let x = links; x + B_ <= rechts + 1; x += Math.max(B_ / 6, 20 / z)) if (frei(x, y)) { ziel = [x, y]; break; }
  if (!ziel && !alt) ziel = [links + Math.max(0, (rechts - links - B_) / 2), oben + Math.max(0, (unten - oben - H_) / 2)]; /* volle Tafel: wie sonst in die Mitte */
  if (!ziel) { const y = Math.max(alt.y + alt.h, ...andere.map(b => b.y1)) + ab; ziel = [links, y]; v.y -= (y + H_ > unten ? y - oben : 0) * z; }
  T.replaceItem({ ...o, x: ziel[0], y: ziel[1], w: B_, h: H_ }); w._letztes = o.id;
  T.nachEinfuegen([]); T.S.sel = null; T.render(); T.renderOver && T.renderOver(); /* nicht markieren: Griffe lägen über dem Nachbarn */
}
function fenster(id, titel, inhalt) {
  let w = offen[id];
  if (w && w.isConnected) { w.querySelector('.schwebe-inhalt').replaceChildren(...inhalt); return w; }
  w = T.widget(titel, [h('div', { class: 'schwebe-inhalt aw-menue' }, ...inhalt)], Math.max(20, innerWidth - 470), 120);
  w.classList.add('schwebemenue'); offen[id] = w; w.onclose = () => { delete offen[id]; }; T.schwebeMini && T.schwebeMini(w, id); return w;
}
const nachVorn = id => { const w = offen[id]; if (!w || !w.isConnected) return false; w.style.zIndex = 9999; return true; };
const hinweis = t => h('p', { class: 'hint', style: { margin: '6px 0 0', maxWidth: '376px' } }, t);

/* ---------- Vorlagen mit Auswahlfeld ---------- */
/* f = Feld · b = Breite auf dem Bildschirm · d = weitere Werte zur Auswahl · name = kurzer Name · gruppen = Zwischenüberschriften */
const kurz = s => s.replace(/ \(.*\)$/, '');
const MENUES = {
  it_werkzeug: { titel: '🛠️ Werkzeuge', f: 'art', b: 340, kopf: 'Werkzeuge', dazu: ['it_kopf'] },
  it_kopf: { titel: '🔩 Schraubenköpfe und Bits', f: 'art', b: 620, kopf: 'Schraubenköpfe und Bits', name: kurz, bild: a => T.SCHRAUBEN.bild(a), mehr: [['it_kopfvergleich', 'Schlitz und Kreuz vergleichen']] },
  ma_einheiten: { titel: '📏 Einheiten umrechnen', f: 'groesse', d: g => ({ wert: g === 'laenge' ? '3,5' : '3', von: g === 'flaeche' ? 3 : 1, nach: g === 'flaeche' ? 5 : g === 'laenge' ? 3 : 2 }) },
  nawi_energiefluss: { titel: '⚡ Energiefluss', f: 'geraet', name: kurz },
  wuerfelnetz: { titel: '🎲 Würfelnetze', f: 'netz', b: 300, name: s => s.replace(/^kein Netz: /, ''), gruppen: [['Würfelnetze', k => /^\d+$/.test(k)], ['Kein Würfelnetz (zum Prüfen)', k => !/^\d+$/.test(k)]] },
  satzbau: { titel: '🧱 Satzbau', f: 'art' },
  rechnen: { titel: '🧮 Schriftlich rechnen', f: 'art' },
  stellenwert: { titel: '🔢 Stellenwerttafel', f: 'bereich' },
  blitzlicht: { titel: '💡 Blitzlicht', f: 'art', name: s => s.replace(/^[^\p{L}]+/u, '') }
};
T.auswahlMenue = k0 => {
  const id = 'aw-' + k0; if (!MENUES[k0] || !B[k0] || nachVorn(id)) return;
  const setze = (k, M, d) => { const g = T.genObj(k, d, false), z = T.page().view.z, r = T.viewRect(), m = M.b ? M.b / z / g.w : Math.min(1, (r.x1 - r.x0) * 0.7 / g.w, (r.y1 - r.y0) * 0.7 / g.h);
    const o = { t: 'o', id: T.uid(), k, d, x: 0, y: 0, w: g.w * m, h: g.h * m, r: 0 }; T.snap(); T.page().items.push(o); platziere(o, offen[id]); };
  const bild = svg => h('img', { src: 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svg), alt: '' }), sub = (t, l) => [t ? h('h3', {}, t) : '', h('div', { class: 'sz-gitter' }, ...l)];
  const teil = k => { const M = MENUES[k], daten = a => ({ ...B[k].def, [M.f]: a, ...(M.d ? M.d(a) : {}) }), name = M.name || (s => s), opts = B[k].felder.find(q => q.k === M.f).opts;
    const kachel = ([a, l]) => h('button', { class: 'sz-k', title: l + ' – antippen: auf die Tafel', onclick: () => setze(k, M, daten(a)) }, bild(M.bild ? M.bild(a) : T.genObj(k, daten(a), false).svg), h('span', {}, name(l)));
    return [...(M.gruppen || [[M.kopf && (M.dazu || k !== k0) ? M.kopf : '', () => true]]).flatMap(([t, fn]) => sub(t, opts.filter(q => fn(q[0])).map(kachel))),
      ...(M.mehr || []).map(([kk, l]) => h('button', { class: 'big aw-mehr', onclick: () => setze(kk, {}, { ...B[kk].def }) }, l)), ...(M.dazu || []).filter(q => B[q]).flatMap(teil)]; };
  fenster(id, MENUES[k0].titel, [...teil(k0).filter(Boolean), hinweis(HINWEIS)]);
};
for (const k of Object.keys(MENUES)) KM[k] = () => T.auswahlMenue(k);

/* ---------- Bisherige Auswahl-Dialoge (Erklärtafeln, Bruchstücke): gleicher Inhalt, aber im selben Schwebemenü ---------- */
function alsSchwebemenue(fn, id) {
  const urspr = T[fn]; if (!urspr) return;
  const zeige = teile => {
    const l = [].concat(teile).flat().filter(Boolean), h2 = l.find(e => e.tagName === 'H2'), acts = l.find(e => e.classList && e.classList.contains('acts')), rest = l.filter(e => e !== h2 && e !== acts && !(e.tagName === 'P' && e.classList.contains('hint')));
    for (const e of rest) for (const g of e.classList && e.classList.contains('tiles') ? [e] : []) { g.className = 'sz-gitter'; for (const t of g.querySelectorAll('.tile')) { t.className = 'sz-k'; for (const n of [...t.childNodes]) if (n.nodeType === 3 && n.nodeValue.trim()) n.replaceWith(h('span', {}, n.nodeValue)); } }
    const kn = acts ? [...acts.children].filter(b => !/^(Schließen|Abbrechen)$/.test(b.textContent.trim())) : [];
    const hints = l.filter(e => e.tagName === 'P' && e.classList.contains('hint'));
    const w = fenster(id, h2 ? h2.textContent : '', [...rest, kn.length ? h('div', { class: 'row aw-knoepfe' }, ...kn) : '', ...hints].filter(Boolean));
    if (w._aw) return; w._aw = true;
    /* Während eines Tipps im Fenster landen neue Dialog-Inhalte wieder hier; ein einzelnes neues Bild bekommt einen freien Platz */
    w.addEventListener('click', () => { const a = T.openDlg, pg = T.page(), vor = new Set(pg.items.map(i => i.id)); T.openDlg = zeige;
      setTimeout(() => { if (T.openDlg === zeige) T.openDlg = a; if (T.page() !== pg) return; const neu = pg.items.filter(i => !vor.has(i.id)); if (neu.length === 1 && neu[0].t === 'o') platziere(neu[0], w); }, 0); }, true);
  };
  T[fn] = (...a) => { if (T.openDlg !== zeige && nachVorn(id)) return; const o = T.openDlg; T.openDlg = zeige; try { return urspr(...a); } finally { T.openDlg = o; } };
}
alsSchwebemenue('geoErklMenue', 'aw-geo'); alsSchwebemenue('schraegErklMenue', 'aw-schraeg'); alsSchwebemenue('dreieckErklMenue', 'aw-dreieck'); alsSchwebemenue('achsErklMenue', 'aw-achse'); alsSchwebemenue('bruchstueckeMenue', 'aw-bruch');
})();
