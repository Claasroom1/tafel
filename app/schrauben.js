// Tafel-App 2 – Technik: Schraubenköpfe und Bits. Ansicht von oben und Schnitt von der Seite; „▶ Kräfte“ setzt das Bit ein, dreht es bis zum Anschlag
// und zeigt, wo und in welche Richtung die Kraft auf die Schraube wirkt. Berührpunkte und Richtungen sind aus den Umrissen berechnet (nicht von Hand gesetzt),
// die Pfeillängen gelten für dasselbe Drehmoment. Das Spiel zwischen Bit und Kopf ist vergrößert gezeichnet. Dazu Vergleich zweier Köpfe und Übersicht.
// Schüler-Version: Kräfte ja, aber Name, Vor- und Nachteile und Unterschiede nur als leere Felder (Knöpfe „l_…“ blendet feldbau.js aus).
'use strict';
(function () {
const B = T.BAUSTEINE, KV = T.KACHEL_VARIANTEN = T.KACHEL_VARIANTEN || {}, ET = T.int.EINF_TEILE, { f, tx, ka, passe } = T.bau;
const R = 165, GR = Math.PI / 180, SPIEL = 5, DK = '#1b1f2a', K = '#2b3440', OR = '#e65100';
const DEFS = T.WERKZEUG_DEFS.replace('</defs>', `<radialGradient id="sK" cx=".36" cy=".3" r=".85"><stop offset="0" stop-color="#fbfcfd"/><stop offset=".45" stop-color="#c9d2db"/><stop offset="1" stop-color="#7f8b97"/></radialGradient><linearGradient id="sV" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#1c232c"/><stop offset="1" stop-color="#4a5663"/></linearGradient><pattern id="sH" width="11" height="11" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><rect width="11" height="11" fill="#dbe2e9"/><path d="M0 0V11" stroke="#8793a0" stroke-width="2"/></pattern></defs>`);

/* ---------- Umrisse: form(s) = Umriss, rundum um s verkleinert ---------- */
const dreh = ([x, y], a) => [x * Math.cos(a) - y * Math.sin(a), x * Math.sin(a) + y * Math.cos(a)], winkel = (n, fn) => Array.from({ length: n }, (_, i) => fn(i * 2 * Math.PI / n));
const schlitzF = (L, b) => s => [[-L + s, -b + s], [L - s, -b + s], [L - s, b - s], [-L + s, b - s]];
const kreuzF = (L, b, ecke) => s => winkel(4, a => [[L - s, -b + s], [L - s, b - s], [b - s + ecke, b - s], [b - s, b - s + ecke]].map(q => dreh(q, a))).flat();
const vieleck = (n, ri, a0) => s => winkel(n, a => dreh([(ri - s) / Math.cos(Math.PI / n), 0], a + a0));
/* Innensechsrund nach den Maßen der Norm (T30): sechs runde Flügel, dazwischen hohle Bögen */
const torxF = ra => s => { const m = ra / 2.8, re = 0.451 * m, c1 = 2.349 * m, c2 = 3.215 * m, d = Math.hypot(c2 * Math.cos(30 * GR) - c1, c2 * Math.sin(30 * GR)), ri = d - re, w = Math.atan2(c2 * Math.sin(30 * GR), c2 * Math.cos(30 * GR) - c1), out = [];
  for (let i = 0; i < 6; i++) { const a = i * 60 * GR; for (let j = -8; j <= 8; j++) { const q = w * j / 8; out.push(dreh([c1 + (re - s) * Math.cos(q), (re - s) * Math.sin(q)], a)); }
    const v = Math.PI + w - 30 * GR, M = [c2, 0]; for (let j = 1; j < 10; j++) { const q = v + (2 * Math.PI - 2 * (v - Math.PI) - 2 * Math.PI) * j / 10; out.push(dreh([M[0] + (ri + s) * Math.cos(q), M[1] + (ri + s) * Math.sin(q)], a + 30 * GR)); } }
  return out; };
/* typ: [Name, Verwendung, Form, Zahl der Kraftstellen, halbe Breite im Schnitt, Vorteile, Nachteile, Kraftsatz] */
const S = {
  schlitz: ['Schlitz', 'Lüsterklemmen, Schalter, ältere Schrauben', schlitzF(R * 0.97, 17), 2, R * 0.97, 'einfache Form, leicht zu reinigen', 'nur zwei Kraftstellen; Klinge wird nicht geführt und rutscht seitlich ab', 'rutscht leicht seitlich ab'],
  ph: ['Kreuzschlitz PH (Phillips)', 'Trockenbau, Elektrogeräte', kreuzF(R * 0.56, 17, 9), 4, R * 0.56, 'vier Kraftstellen; das Bit zentriert sich selbst und rutscht nicht seitlich ab', 'schräge Flanken drücken das Bit bei viel Kraft nach oben heraus', 'wird nach oben herausgedrückt'],
  pz: ['Kreuzschlitz PZ (Pozidriv)', 'Holzschrauben, Möbel', kreuzF(R * 0.56, 17, 1), 4, R * 0.56, 'vier Kraftstellen; fast gerade Flanken, sitzt fester als PH', 'ein PH-Bit passt nicht richtig und beschädigt den Kopf', 'sitzt fester als PH'],
  torx: ['Torx (Innensechsrund)', 'Holzbau, Fahrrad, Auto', torxF(R * 0.52), 6, R * 0.52, 'sechs Kraftstellen; Kraft wirkt fast in Drehrichtung, kaum Herausdrücken', 'genau passende Größe nötig; Schmutz im Kopf stört', 'bleibt sicher im Kopf'],
  inbus: ['Innensechskant (Inbus)', 'Möbel, Fahrrad, Maschinen', vieleck(6, R * 0.44, 30 * GR), 6, R * 0.5, 'sechs Kraftstellen; passt auch an enge Stellen', 'Kraft drückt schräg nach außen; Ecken können rund werden', 'Ecken können rund werden'],
  vierkant: ['Innenvierkant', 'Holzbau, vor allem in Nordamerika', vieleck(4, R * 0.36, 45 * GR), 4, R * 0.36, 'vier Kraftstellen; Bit hält gut im Kopf', 'bei uns selten; Kraft drückt schräg nach außen', 'sitzt fest im Kopf'],
  torxstift: ['Torx mit Stift (Sicherheitsschraube)', 'Spielplätze, öffentliche Gebäude, Geräte', torxF(R * 0.52), 6, R * 0.52, 'nur mit Spezialbit mit Loch zu lösen: Schutz vor Unbefugten', 'passendes Spezialbit nötig', 'bleibt sicher im Kopf'],
  sechskant: ['Außensechskant', 'Maschinen, Metallbau, Räder am Auto', vieleck(6, 124, 30 * GR), 6, 124 / Math.cos(30 * GR), 'Kraft greift weit außen an: langer Hebel, sehr hohes Drehmoment', 'Schlüssel braucht Platz rund um den Kopf; falsche Größe rundet die Ecken ab', 'braucht Platz rund um den Kopf']
};
const ARTEN = Object.keys(S), typ = a => S[a] ? a : 'schlitz';

/* ---------- Berührpunkte berechnen ---------- */
const drin = (P, [x, y]) => { let i = false; for (let a = 0, b = P.length - 1; a < P.length; b = a++) { const [xa, ya] = P[a], [xb, yb] = P[b]; if ((ya > y) !== (yb > y) && x < (xb - xa) * (y - ya) / (yb - ya) + xa) i = !i; } return i; };
const dicht = P => P.flatMap((a, i) => { const b = P[(i + 1) % P.length], n = Math.max(1, Math.ceil(Math.hypot(b[0] - a[0], b[1] - a[1]) / 2)); return Array.from({ length: n }, (_, j) => [a[0] + (b[0] - a[0]) * j / n, a[1] + (b[1] - a[1]) * j / n]); });
const naechste = (P, q) => { let best = null; P.forEach((a, i) => { const b = P[(i + 1) % P.length], dx = b[0] - a[0], dy = b[1] - a[1], l = dx * dx + dy * dy, t = Math.max(0, Math.min(1, ((q[0] - a[0]) * dx + (q[1] - a[1]) * dy) / l)), e = Math.hypot(a[0] + dx * t - q[0], a[1] + dy * t - q[1]); if (!best || e < best.e) best = { e, n: [dy / Math.sqrt(l), -dx / Math.sqrt(l)], i }; }); return best; };
const merk = {};
/* Köpfe mit vier Armen/Ecken: fast kein Spiel, Kraftstellen mitten auf der Flanke, nie vier Pfeile – sonst entsteht das Bild eines Hakenkreuzes! */
const VIER = ['ph', 'pz', 'vierkant'];
const mechanik = (a, sp = VIER.includes(a) ? 1.2 : SPIEL) => { const mk = a + sp; if (merk[mk]) return merk[mk];
  const aussen = a === 'sechskant', kopfU = S[a][2](0), werk = S[a][2](aussen ? -sp : sp), innen = aussen ? kopfU : werk, huelle = aussen ? werk : kopfU, sg = aussen ? -1 : 1, D = dicht(innen), n = S[a][3];
  let al = 0; while (al < 40 && D.every(q => drin(huelle, dreh(q, sg * (al + 0.05) * GR)))) al += 0.05;
  /* der Punkt, der beim Weiterdrehen zuerst anstößt; die übrigen folgen aus der Symmetrie */
  const erst = D.filter(q => !drin(huelle, dreh(q, sg * (al + 0.05) * GR)))[0] || D[0], p0 = aussen ? erst : dreh(erst, al * GR), Hk = aussen ? huelle.map(q => dreh(q, al * GR)) : huelle; let nn = naechste(Hk, p0).n;
  const probe = [p0[0] + nn[0] * 3, p0[1] + nn[1] * 3]; if (drin(Hk, probe) !== aussen) nn = [-nn[0], -nn[1]];
  if (a === 'ph' || a === 'pz') { p0.splice(0, 2, R * 0.4, 17); nn = [0, 1]; }
  const punkte = winkel(n, w => ({ p: dreh(p0, w), n: dreh(nn, w) })), hebel = Math.abs(p0[0] * nn[1] - p0[1] * nn[0]);
  return merk[mk] = { kopfU, werk, al, punkte, hebel, laenge: sp < SPIEL ? 23500 / (n * hebel) : mechanik(a, 0.6).laenge /* Pfeillänge mit wirklichkeitsnahem Spiel */, sinn: Math.sign(p0[0] * nn[1] - p0[1] * nn[0]) }; };
T.SCHRAUBEN = { S, mechanik, bild: a => T._svg.doc(400, 400, DEFS + `<g transform="translate(200 200) scale(1.1)">${oben(a, 0, DK)}</g>`) }; /* bild: Vorschau im Auswahlmenü */

/* ---------- Zeichnen ---------- */
const weg = P => 'M' + P.map(q => f(q[0]) + ' ' + f(q[1])).join('L') + 'Z', pf = (d, fu, st = K, w = 2, e = '') => `<path d="${d}" fill="${fu}" stroke="${st}" stroke-width="${w}" stroke-linejoin="round" ${e}/>`;
const pfeil = (x1, y1, x2, y2, c = OR, w = 8) => { const a = Math.atan2(y2 - y1, x2 - x1), g = 24, q = z => `${f(x2 - g * Math.cos(a + z))} ${f(y2 - g * Math.sin(a + z))}`, z = `M${f(x1)} ${f(y1)}L${f(x2 - 16 * Math.cos(a))} ${f(y2 - 16 * Math.sin(a))}`, s = `M${f(x2)} ${f(y2)}L${q(0.5)}L${q(-0.5)}Z`; return pf(z, 'none', '#ffffff', w + 5, 'stroke-linecap="round"') + pf(s, c, '#ffffff', 5) + pf(z, 'none', c, w, 'stroke-linecap="round"') + pf(s, c, c, 1); };
const phasen = t => { t = Math.max(0, Math.min(1, +t || 0)); return [Math.min(1, t / 0.5), Math.max(0, (t - 0.5) / 0.5), t >= 1]; };
function oben(a, t, drehfarbe) {
  const M = mechanik(a), [ein, zu, da] = phasen(t), aussen = a === 'sechskant', stift = a === 'torxstift', w = zu * M.al; let s = '';
  if (aussen) { s += `<circle r="${R}" fill="url(#sK)" stroke="${K}" stroke-width="2.5"/>` + pf(weg(M.kopfU), 'url(#wB)', K, 3) + `<circle r="98" fill="none" stroke="#8a96a3" stroke-width="2"/>`;
    if (ein) s += `<g opacity="${f(ein)}" transform="rotate(${w.toFixed(2)})"><path fill-rule="evenodd" d="M-186 0A186 186 0 1 1 186 0A186 186 0 1 1 -186 0Z${weg(M.werk)}" fill="#5f6b78" stroke="${K}" stroke-width="2.5"/><circle r="172" fill="none" stroke="#9aa6b3" stroke-width="2"/></g>`; }
  else { s += `<circle r="${R}" fill="url(#sK)" stroke="${K}" stroke-width="2.5"/><circle r="${R - 9}" fill="none" stroke="#ffffff" stroke-width="2" opacity=".6"/>`;
    if (a === 'schlitz') s += `<clipPath id="sS"><circle r="${R - 1}"/></clipPath><g clip-path="url(#sS)">${pf(weg([[-R - 9, -17], [R + 9, -17], [R + 9, 17], [-R - 9, 17]]), 'url(#sV)')}</g>`;
    else s += pf(weg(M.kopfU), 'url(#sV)', K, 2.5);
    if (a === 'ph') s += winkel(4, q => pf(`M${f(dreh([R * 0.53, 0], q)[0])} ${f(dreh([R * 0.53, 0], q)[1])}L0 0`, 'none', '#7d8995', 2)).join('') + `<circle r="9" fill="#11161c"/>`;
    if (a === 'pz') s += winkel(4, q => { const u = dreh([38, 0], q + 45 * GR), v = dreh([R * 0.66, 0], q + 45 * GR); return pf(`M${f(u[0])} ${f(u[1])}L${f(v[0])} ${f(v[1])}`, 'none', K, 3.5); }).join('') + `<circle r="9" fill="#11161c"/>`;
    if (ein) s += `<g opacity="${f(ein)}" transform="rotate(${w.toFixed(2)})">${pf(weg(M.werk), '#b9c4cf', '#55616e', 2)}${stift ? '<circle r="25" fill="#1c232c" stroke="#55616e" stroke-width="2"/>' : ''}</g>`;
    if (stift) s += `<circle r="18" fill="url(#sK)" stroke="${K}" stroke-width="2"/>`; }
  if (zu > 0) { const r = aussen ? 206 : R + 22, e = (-60 + 80 * Math.min(1, zu * 1.2)) * GR, v = -140 * GR, x = r * Math.cos(e), y = r * Math.sin(e), q = (k, o) => { const z = dreh([r + o, 0], e + k); return f(z[0]) + ' ' + f(z[1]); };
    s += pf(`M${f(r * Math.cos(v))} ${f(r * Math.sin(v))}A${r} ${r} 0 ${e - v > Math.PI ? 1 : 0} 1 ${f(x)} ${f(y)}`, 'none', drehfarbe, 5) + pf(`M${q(0.13, 0)}L${q(0, 12)}L${q(0, -12)}Z`, drehfarbe, drehfarbe, 1); }
  if (da) s += M.punkte.map(({ p, n }, i) => (i ? '' : pfeil(p[0], p[1], p[0] + n[0] * M.laenge, p[1] + n[1] * M.laenge)) + `<circle cx="${f(p[0])}" cy="${f(p[1])}" r="8.5" fill="#ffd54a" stroke="${DK}" stroke-width="2.5"/>`).join('');
  return s;
}
/* Schnitt von der Seite, Oberkante des Kopfes bei y = 0 */
function schnitt(a, t, schwach) {
  const [ein] = phasen(t), m = 0.72, KR = R * m, b = S[a][4] * m, auf = (1 - ein) * 60, sh = 36, sp = 3, stift = a === 'torxstift'; let s = '', bit;
  const gewinde = (y0, y1) => { let l = `M${-sh} ${y0}`, r = ''; for (let y = y0; y < y1 - 6; y += 14) { l += `L${-sh - 9} ${y + 7}L${-sh} ${y + 14}`; r = `L${sh + 9} ${y + 14}L${sh} ${y + 7}` + r; } return `${l}L0 ${y1 + 26}${r}L${sh} ${y0}Z`; };
  if (a === 'sechskant') { const w = b; s += pf(gewinde(92, 176), 'url(#sH)') + ka(-w - 20, 76, 2 * w + 40, 17, 'url(#sH)', K, 2, 3) + pf(`M${-w} 76V8L${-w + 10} 0H${w - 10}L${w} 8V76Z`, 'url(#sH)');
    bit = pf(`M${-w - 27} 62V-46L-36 -62V-150H36V-62L${w + 27} -46V62H${w + 4}V-8H${-w - 4}V62Z`, 'url(#wDq)'); }
  else { const tief = a === 'schlitz' ? 30 : 58;
    s += pf(gewinde(84, 176), 'url(#sH)', 'none', 0) + pf(`M${f(-KR)} 0H${f(KR)}V8L${sh} 84V90H${-sh}V84L${f(-KR)} 8Z`, 'url(#sH)', 'none', 0) + pf(`M${f(-KR)} 0V8L${-sh} 84` + gewinde(84, 176).slice(1).replace(/^-?\d+ \d+/, '') .replace(/Z$/, '') + `L${f(KR)} 8V0`, 'none', K, 2);
    const prof = (d, z) => a === 'schlitz' ? [[-KR + 1, 0], [-KR + 1, 8], [-KR + tief - 8, tief], [KR - tief + 8, tief], [KR - 1, 8], [KR - 1, 0]] : a === 'ph' ? [[-b + d, -z], [-b * 0.3 + d * 0.4, tief - 10 - d], [0, tief + 4 - d], [b * 0.3 - d * 0.4, tief - 10 - d], [b - d, -z]] : a === 'pz' ? [[-b + d, -z], [-b * 0.86 + d, tief - 16 - d], [0, tief + 4 - d], [b * 0.86 - d, tief - 16 - d], [b - d, -z]] : [[-b + d, -z], [-b + d, tief - 8 - d], [0, tief + 2 - d], [b - d, tief - 8 - d], [b - d, -z]];
    const offenOben = P => 'M' + P.map(q => f(q[0]) + ' ' + f(q[1])).join('L');
    s += pf(weg(prof(0, 1.5)), '#39434f', 'none', 0) + (a === 'schlitz' ? pf(`M${f(-KR + 20)} ${tief}H${f(KR - 20)}`, 'none', K, 2) : pf(offenOben(prof(0, 0)), 'none', K, 2)) + (a === 'schlitz' ? ka(-KR - 6, -6, 2 * KR + 12, tief + 5, '#ffffff', 'none', 0, 0, 'opacity="0"') : '') + (stift ? pf(`M-13 ${tief - 4}V8Q0 0 13 8V${tief - 4}Z`, 'url(#sH)') : '');
    const L = KR * 0.9;
    bit = a === 'schlitz' ? pf(`M${f(-L)} ${tief - sp}V-34L-34 -74V-150H34V-74L${f(L)} -34V${tief - sp}Z`, 'url(#wSq)') : pf('M' + prof(sp, 24).map(q => f(q[0]) + ' ' + f(q[1])).join('L') + `L40 -52V-150H-40V-52Z`, 'url(#wSq)') + (stift ? pf(`M-17 ${tief - 2}V2H17V${tief - 2}`, '#1c232c', K, 1.5) + pf(`M-13 ${tief - 4 + auf}V${8 + auf}Q0 ${auf} 13 ${8 + auf}V${tief - 4 + auf}Z`, 'url(#sH)', K, 2, ein < 0.75 ? 'opacity="0"' : '') : '');
  }
  s += `<g transform="translate(0 ${f(-auf)})">${bit}${pf('M-14 -146V-82M14 -146V-82', 'none', '#66727f', 1.5)}</g>`;
  if (schwach && ein === 1) { if (a === 'schlitz') s += pfeil(KR * 0.9 + 8, -22, KR * 0.9 + 62, -22, DK, 6) + pfeil(-KR * 0.9 - 8, -22, -KR * 0.9 - 62, -22, DK, 6); if (a === 'ph') s += pfeil(66, -40, 66, -124, DK, 6) + pfeil(-66, -40, -66, -124, DK, 6); }
  return s;
}
const gruppe = (x, y, k, s) => `<g transform="translate(${f(x)} ${f(y)}) scale(${k})">${s}</g>`, leiste = (g, b) => ({ ...g, svg: g.svg.replace(/<\/svg>\s*$/, () => '<g class="leiste">' + b + '</g></svg>') });
const karte = (W, H, P, s, teile, b) => leiste({ w: W, h: H, teile, svg: T._svg.doc(W, H, DEFS + ka(1, 1, W - 2, H - 2, P.papier, '#3a6d99', 2, 18) + s) }, b);
const zeilen = (x, y, w, t, g, c, o) => passe(t, w, 400, g)[0].map((z, i) => tx(x, y + i * g * 1.3, z, g, c, o)).join('');
const wahl = l => l[Math.floor(Math.random() * l.length)];
const AUS = (x, y, c) => pfeil(x, y, x + 50, y, DK, 6) + tx(x + 62, y, 'Bit weicht aus', 20, c), weicht = a => a === 'schlitz' || a === 'ph';
const LEG = (x, y, c, W) => `<circle cx="${x}" cy="${y}" r="8.500" fill="#ffd54a" stroke="${DK}" stroke-width="2.500"/>` + tx(x + 18, y, 'Kraftstelle', 20, c) + pfeil(x + 148, y, x + 204, y) + tx(x + 216, y, 'Kraft beim Festdrehen (' + (W ? 'ein Beispielpfeil, gleiches Drehmoment)' : 'ein Pfeil als Beispiel)'), 20, c);
const knopfKraft = d => phasen(d.t)[2] ? '↺ Von vorn' : '▶ Kräfte';

/* ---------- Ein Kopf ---------- */
const WE = 980;
B.it_kopf = { name: 'Schraubenkopf einzeln', gruppe: 'Technik', def: { art: 'schlitz', namen: false, vor: false, t: 0 },
  felder: [{ k: 'art', l: 'Schraubenkopf', typ: 'auswahl', opts: ARTEN.map(k => [k, S[k][0]]) }, { k: 'namen', l: 'Name und Verwendung zeigen', typ: 'check' }, { k: 'vor', l: 'Vor- und Nachteile zeigen', typ: 'check' }],
  gen: (d, P) => { const SU = !!T.SCHUELER; if (SU) d = { ...d, namen: false, vor: false }; const a = typ(d.art), x = S[a], da = phasen(d.t)[2], b = T.feldbau({}, P, WE), H = d.vor || SU ? 720 : 630, ti = P.ink;
    b.kopf(d.namen ? x[0] : '', [['kraft', knopfKraft(d), 1], ['l_name', 'Name'], ['l_vor', 'Vor- und Nachteile']], 18);
    let s = d.namen ? tx(26, 88, x[1], 21, ti) : ka(26, 20, 300, 48, 'none', '#64748b', 2, 10, 'stroke-dasharray="7 6"') + tx(176, 45, 'Wie heißt er?', 24, ti, { m: 1 });
    s += tx(255, 124, 'Ansicht von oben', 20, ti, { m: 1, b: 1 }) + gruppe(255, 352, 1, oben(a, d.t, ti)) + tx(720, 124, 'Schnitt von der Seite', 20, ti, { m: 1, b: 1 }) + gruppe(720, 372, 1, schnitt(a, d.t, d.vor));
    if (da) s += LEG(40, 600, ti) + (d.vor && weicht(a) ? AUS(770, 600, ti) : '');
    if (d.vor || SU) s += ka(26, 626, 454, 78, 'none', '#2e7d32', 2.5, 10) + ka(500, 626, 454, 78, 'none', '#c62828', 2.5, 10) + tx(42, 665, '+', 38, ti, { b: 1 }) + tx(516, 665, '−', 38, ti, { b: 1 }) + (SU ? [] : [[78, x[5]], [552, x[6]]]).map(([u, t]) => { const [l, g] = passe(t, 390, 68, 21); return l.map((z, i) => tx(u, 665 + (i - (l.length - 1) / 2) * g * 1.2, z, g, ti)).join(''); }).join('');
    return karte(WE, H, P, s, b.teile, b.s); },
  tippen: (o, id) => { if (id === 'kraft') { kraft(o); return; } T.bausteinAendern(o, { f: dd => ({ d: id === 'l_name' ? { ...dd, namen: !dd.namen } : { ...dd, vor: !dd.vor } }) }); } };
/* ▶ Bit einsetzen und drehen; noch einmal = von vorn */
const kraft = o => phasen(o.d.t)[2] ? T.bausteinAendern(o, { f: dd => ({ d: { ...dd, t: 0 } }) }) : T.falteAnimiert(o.d.t ? { ...o, d: { ...o.d, t: 0 } } : o, 1);
const SCHNELL = [{ l: '▶ Kräfte zeigen', aus: o => kraft(o) }];
B.it_kopf.schnell = [...SCHNELL, { l: '🎲 Anderer Kopf', f: dd => ({ d: { ...dd, art: wahl(ARTEN.filter(k => k !== dd.art)), namen: false, vor: false, t: 0 } }) }];

/* ---------- Zwei Köpfe im Vergleich ---------- */
const WV = 1240;
B.it_kopfvergleich = { name: 'Schlitz und Kreuz im Vergleich', gruppe: 'Technik', def: { a: 'schlitz', b: 'ph', t: 0, vor: false },
  felder: [{ k: 'a', l: 'Links', typ: 'auswahl', opts: ARTEN.map(k => [k, S[k][0]]) }, { k: 'b', l: 'Rechts', typ: 'auswahl', opts: ARTEN.map(k => [k, S[k][0]]) }, { k: 'vor', l: 'Unterschiede zeigen', typ: 'check' }],
  gen: (d, P) => { if (T.SCHUELER) d = { ...d, vor: false }; const b = T.feldbau({}, P, WV), ti = P.ink, da = phasen(d.t)[2], H = 690; b.kopf('Schraubenköpfe im Vergleich', [['kraft', knopfKraft(d), 1], ['l_vor', 'Unterschiede']], 18); let s = `<line x1="${WV / 2}" y1="92" x2="${WV / 2}" y2="630" stroke="#94a3b8" stroke-width="2"/>`;
    [d.a, d.b].forEach((q, i) => { const a = typ(q), x = S[a], x0 = i * WV / 2; b.knopf(i ? 'tb' : 'ta', x0 + 110, 90, WV / 2 - 220, 48, x[0]);
      s += gruppe(x0 + 172, 316, 0.78, oben(a, d.t, ti)) + gruppe(x0 + 468, 316, 0.78, schnitt(a, d.t, d.vor));
      [['Kraftstellen', String(x[3])], ['Führung', a === 'schlitz' ? 'keine, rutscht seitlich ab' : a === 'sechskant' ? 'Schlüssel umschließt den Kopf' : 'Bit sitzt in der Mitte'], ['Bei viel Kraft', x[7]]].forEach(([l, w], j) => { const y = 516 + j * 42; s += tx(x0 + 40, y, l + ':', 22, ti, { b: 1 }) + (d.vor ? tx(x0 + 210, y, a === 'schlitz' && j === 2 ? 'Klinge verkantet, Schlitz wird beschädigt' : w, 22, ti) : `<line x1="${x0 + 210}" y1="${y + 13}" x2="${x0 + WV / 2 - 40}" y2="${y + 13}" stroke="#94a3b8" stroke-width="2"/>`); }); });
    if (da) s += LEG(d.vor ? 110 : 230, 658, ti, 1) + (d.vor && (weicht(typ(d.a)) || weicht(typ(d.b))) ? AUS(1000, 658, ti) : '');
    return karte(WV, H, P, s, b.teile, b.s); },
  /* Namen antippen = nächster Kopf */
  tippen: (o, id) => { if (id === 'kraft') { kraft(o); return; } T.bausteinAendern(o, { f: dd => { if (id === 'l_vor') return { d: { ...dd, vor: !dd.vor } }; const k = id === 'ta' ? 'a' : 'b', z = id === 'ta' ? dd.b : dd.a; let n = ARTEN[(ARTEN.indexOf(typ(dd[k])) + 1) % ARTEN.length]; if (n === z) n = ARTEN[(ARTEN.indexOf(n) + 1) % ARTEN.length]; return { d: { ...dd, [k]: n, t: 0 } }; } }); } };
B.it_kopfvergleich.schnell = T.SCHUELER ? SCHNELL : [...SCHNELL, { l: '👁 Unterschiede ein/aus', f: dd => ({ d: { ...dd, vor: !dd.vor } }) }];

/* ---------- Übersicht ---------- */
B.it_koepfe = { name: 'Schraubenköpfe (Übersicht)', gruppe: 'Technik', def: { namen: true, nutzen: true }, felder: [{ k: 'namen', l: 'Namen zeigen', typ: 'check' }, { k: 'nutzen', l: 'Verwendung zeigen', typ: 'check' }],
  gen: (d, P) => { const W = 1340, cw = 318, ch = 330; let s = tx(30, 42, 'Schraubenköpfe', 32, P.ink, { b: 1 });
    ARTEN.forEach((a, i) => { const x = 20 + (i % 4) * 327, y = 78 + Math.floor(i / 4) * 340, zl = (t, yy, h, g, o) => { const [l, gg] = passe(t, cw - 24, h, g); return l.map((z, j) => tx(x + cw / 2, yy + (j - (l.length - 1) / 2) * gg * 1.2, z, gg, DK, { m: 1, ...o })).join(''); }, linie = yy => `<line x1="${x + 40}" y1="${yy}" x2="${x + cw - 40}" y2="${yy}" stroke="#64748b" stroke-width="1.500"/>`;
      s += ka(x, y, cw, ch, '#ffffff', '#94a3b8', 2, 12) + gruppe(x + cw / 2, y + 116, 0.6, oben(a, 0, DK)) + (d.namen ? zl(S[a][0], y + 246, 54, 24, { b: 1 }) : linie(y + 256)) + (d.nutzen ? zl(S[a][1], y + 298, 46, 18.5) : linie(y + 306)); });
    return { w: W, h: 766, svg: T._svg.doc(W, 766, DEFS + ka(1, 1, W - 2, 764, P.papier, '#3a6d99', 2, 18) + s) }; } };
B.it_koepfe.schnell = [{ l: '🏷 Namen ein/aus', f: dd => ({ d: { ...dd, namen: !dd.namen } }) }, { l: '🔧 Verwendung ein/aus', f: dd => ({ d: { ...dd, nutzen: !dd.nutzen } }) }];
for (const k of ['it_kopf', 'it_kopfvergleich']) { B[k].tippenAuswahl = true; B[k].stiftKnopf = /^(kraft|l_name|l_vor|ta|tb)$/; } /* Knöpfe mit Maus, Finger und Stift */
KV['it_koepfe:leer'] = { name: 'Schraubenköpfe (leer zum Beschriften)', d: { namen: false, nutzen: false } };
ET.Technik.splice(ET.Technik.indexOf('it_werkzeug') + 1, 0, 'it_koepfe', 'it_koepfe:leer', 'it_kopf', 'it_kopfvergleich');
})();
