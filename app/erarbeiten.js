// Tafel-App – 🙈 Erarbeiten: Bildtafeln (Wirtschaft, Klassenleben & Lernen, Präsentieren, Arbeits-/Sozialverhalten, Dreiecke, Geodreieck, Schrägbild)
// mit der Klasse erarbeiten. Kontextmenü „🙈 Erarbeiten“: Alle Texte außer der Überschrift verschwinden (ein gestricheltes Feld bleibt – Platz zum Hineinschreiben, unten steht, wie es geht);
// mit dem Finger antippen deckt ein Feld auf (nochmals = wieder zu), „➡ Nächstes“ deckt der Reihe nach auf, „👁 Alles aufdecken“ zeigt alles.
'use strict';
(function () {
const B = T.BAUSTEINE;
const ZIELE = k => !['ge_wetter', 'it_kopf', 'it_kopfvergleich'].includes(k) && (/^(wi_|kl_|de_|en_|ma_|nw_|it_|ge_|re_|me_|be_|mu_notenwerte|mu_takt|mu_instrumente|ku_)/.test(k) || ['dreieckerkl', 'geoerkl', 'schraegerkl'].includes(k));
const attr = (a, n) => { const m = a.match(new RegExp('(?:^|\\s)' + n + '="([^"]*)"')); return m ? m[1] : null; };
const messer = document.createElement('canvas').getContext('2d');
const textBreite = (t, gr, fett) => { messer.font = `${fett ? 700 : 400} ${gr}px "Segoe UI", system-ui, sans-serif`; return messer.measureText(t).width; };
const ent = s => s.replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"').replace(/&amp;/g, '&');
/* Texte im SVG finden (der erste ist die Überschrift und bleibt stehen) und ihre ungefähre Fläche schätzen */
function texte(svg) {
  const out = [], re = /<text ([^>]*)>([^<]*)<\/text>/g; let m;
  const leiste = svg.indexOf('<g class="leiste">'); /* Aufgabenleiste (Sterne, Neue Zahlen …) bleibt immer lesbar */
  while ((m = re.exec(svg))) {
    if (leiste >= 0 && m.index > leiste) break;
    const a = m[1], t = ent(m[2]); if (!t.trim()) continue;
    const x = +attr(a, 'x') || 0, y = +attr(a, 'y') || 0, gr = +attr(a, 'font-size') || 20, anker = attr(a, 'text-anchor') || 'start', fett = /font-weight="(700|bold)"/.test(a);
    const w = Math.max(gr, textBreite(t, gr, fett) + 4), hh = gr * 1.25, x0 = anker === 'middle' ? x - w / 2 : anker === 'end' ? x - w : x;
    const tr = attr(a, 'transform'), quer = !!(tr && /rotate\(\s*-?90/.test(tr));
    out.push({ start: m.index, ende: m.index + m[0].length, x0, y0: y - hh / 2, w, h: hh, tr, quer, x, y, gr, anker, fett });
  }
  return out;
}
/* Zeilen, die zusammengehören (gleiche Ausrichtung, Größe und dichter Abstand), bilden ein gemeinsames Feld. Ergebnis: Listen von Nummern, ohne Überschrift */
function felder(T0) {
  const out = []; for (let i = 1; i < T0.length; i++) { const t = T0[i], l = out[out.length - 1], v = l && T0[l[l.length - 1]];
    if (v && !t.tr && !v.tr && v.anker === t.anker && Math.abs(v.x - t.x) < 2 && v.gr === t.gr && v.fett === t.fett && t.y - v.y > t.gr * 0.8 && t.y - v.y < t.gr * 1.5) l.push(i); else out.push([i]); }
  return out;
}
/* gleiche Zeichen wie bei den 🧩 Tafelbildern (tafelbilder.js) */
const auge = (x, y, c) => `<g fill="none" stroke="${c}" stroke-width="2.4" stroke-linecap="round"><path d="M${x - 12} ${y}Q${x} ${y - 14} ${x + 12} ${y}Q${x} ${y + 14} ${x - 12} ${y}Z"/><circle cx="${x}" cy="${y}" r="3.6" fill="${c}"/></g>`;
const bleistift = (x, y, c) => `<path d="M${x} ${y}l2.5 -7l12 -12l4.5 4.5l-12 12zM${x + 12} ${y - 16.5}l4.5 4.5" fill="none" stroke="${c}" stroke-width="1.8" stroke-linejoin="round"/>`;
/* Hinweiszeile unter der Tafel: was man tun kann, dazu der Knopf „Alle Lösungen“ */
function hinweis(g, P) {
  const m = /^(<svg[^>]*?viewBox=")([\d.-]+) ([\d.-]+) ([\d.]+) ([\d.]+)"/.exec(g.svg); if (!m) return g;
  const [x0, y0, w, hh] = m.slice(2).map(Number), hell = !P || !P.ink || P.ink === '#1a1a1a', f = Math.max(0.6, Math.min(1.6, w / 1000)), zh = 54 * f, tinte = hell ? '#1a1a1a' : '#e8edf4', akz = hell ? '#1565c0' : '#7cc0ff', schueler = !!T.SCHUELER, W = w / f;
  let s = `<rect x="0.5" y="2" width="${W - 1}" height="50" rx="10" fill="${hell ? '#eef4fb' : '#263240'}"/>` + bleistift(14, 38, tinte) + `<text x="42" y="28" font-size="19" fill="${tinte}" dominant-baseline="central">ins Feld schreiben</text>`; const teile = [];
  if (!schueler) { if (W > 560) s += auge(236, 27, tinte) + `<text x="256" y="28" font-size="19" fill="${tinte}" dominant-baseline="central">Feld antippen: Lösung</text>`; const b = 192, bx = W - b - 6; s += `<rect x="${bx}" y="7" width="${b}" height="40" rx="20" fill="${akz}"/>` + auge(bx + 26, 27, hell ? '#fff' : '#10151d') + `<text x="${bx + 46}" y="28" font-size="19" font-weight="700" fill="${hell ? '#fff' : '#10151d'}" dominant-baseline="central">Alle Lösungen</text>`; teile.push({ id: 'talle', x: x0 + bx * f, y: y0 + hh + 2 * f, w: b * f, h: 50 * f }); }
  let kopf = g.svg.slice(0, g.svg.indexOf('>') + 1); const rest = g.svg.slice(kopf.length); kopf = kopf.replace(/viewBox="[^"]*"/, `viewBox="${x0} ${y0} ${w} ${hh + zh}"`).replace(/(\sheight=")([\d.]+)"/, (q, a, v) => a + (+v * (hh + zh) / hh) + '"');
  return { ...g, h: g.h * (hh + zh) / hh, svg: kopf + rest.replace(/<\/svg>\s*$/, `<g transform="translate(${x0} ${y0 + hh}) scale(${f})">${s}</g></svg>`), teile: [...(g.teile || []), ...teile] };
}
function verdeckt(g, d, P) {
  const T0 = texte(g.svg); if (T0.length < 2) return g;
  const offen = new Set(d.offen || []), teile = []; let svg = '', pos = 0;
  const vb = /viewBox="([\d.-]+) [\d.-]+ ([\d.]+)/.exec(g.svg), xMax = vb ? +vb[1] + +vb[2] - 4 : Infinity;
  felder(T0).forEach(nr => {
    const i = nr[0], l = nr.map(n => T0[n]), t = { ...l[0], x0: Math.min(...l.map(q => q.x0)) }; t.w = Math.min(xMax, Math.max(...l.map(q => q.x0 + q.w))) - t.x0; t.h = l[l.length - 1].y0 + l[l.length - 1].h - t.y0; if (l.length === 1 && t.quer) t.w = l[0].w;
    const id = 't' + i; if (!offen.has(i)) {
      for (const q of l) { svg += g.svg.slice(pos, q.start); pos = q.ende; }
      /* sichtbares Feld zum Hineinschreiben */
      const trans = t.tr ? ` transform="${t.tr}"` : '';
      svg += `<rect x="${t.x0 - 3}" y="${t.y0 + 1}" width="${t.w + 6}" height="${t.h - 2}" rx="5" fill="${(P && P.papier) || '#ffffff'}" fill-opacity=".88" stroke="#64748b" stroke-width="1.4" stroke-dasharray="6 4"${trans}/>`;
    }
    /* Tippfläche (bei senkrechtem Text um 90° gedreht um x/y) */
    teile.push(t.quer ? { id, x: t.x - t.h / 2, y: t.y - t.w / 2, w: t.h, h: t.w } : { id, x: t.x0 - 4, y: t.y0, w: t.w + 8, h: t.h });
  });
  svg += g.svg.slice(pos);
  return hinweis({ ...g, svg, teile: (g.teile || []).concat(teile) }, P);
}
const alleNr = (k, d) => { const g = B[k].__gen(d, T.palette ? T.palette(false) : {}); return felder(texte(g.svg)).map(l => l[0]); };
function einrichten(k) {
  const Bk = B[k]; if (!Bk || Bk.__gen || Bk.eigenText) return; /* eigenText = eigene Felder und Lösungen (struktur_tafeln.js) */
  Bk.__gen = Bk.gen;
  Bk.gen = (d, P) => { const g = Bk.__gen(d, P); return d.erarbeiten ? verdeckt(g, d, P) : g; };
  const tipAlt = Bk.tippen;
  Bk.tippen = (o, id) => {
    if (id === 'talle') return T.bausteinAendern(o, { f: dd => ({ d: { ...dd, erarbeiten: false, offen: [] } }) });
    if (!o.d.erarbeiten || !/^t\d+$/.test(id)) return tipAlt && tipAlt(o, id);
    const i = +id.slice(1); T.bausteinAendern(o, { f: dd => { const s = new Set(dd.offen || []); s.has(i) ? s.delete(i) : s.add(i); return { d: { ...dd, offen: [...s] } }; } });
  };
  const sAlt = Bk.schnell;
  Bk.schnell = d => {
    const eigen = typeof sAlt === 'function' ? sAlt(d) : (sAlt || []);
    if (k === 'wi_steuer') return eigen; /* hat eine eigene Kontrollspalte */
    const knoepfe = d.erarbeiten
      ? [{ l: '➡ Nächstes aufdecken', f: dd => { const alle = alleNr(k, { ...dd, erarbeiten: false }), s = new Set(dd.offen || []), n = alle.find(i => !s.has(i)); if (n == null) { T.toast && T.toast('Alles ist aufgedeckt.', 1500); return { d: dd }; } s.add(n); return { d: { ...dd, offen: [...s] } }; } },
         { l: '👁 Alles aufdecken', f: dd => ({ d: { ...dd, erarbeiten: false, offen: [] } }) },
         { l: '🙈 Alles wieder verdecken', f: dd => ({ d: { ...dd, offen: [] } }) }]
      : [{ l: '🙈 Erarbeiten (alles verdecken)', f: dd => ({ d: { ...dd, erarbeiten: true, offen: [] } }) }];
    return knoepfe.concat(eigen);
  };
}
Object.keys(B).filter(ZIELE).forEach(einrichten);
T.erarbeitenEinrichten = einrichten; /* für später hinzukommende Vorlagen */
})();
