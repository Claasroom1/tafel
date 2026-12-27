// Tafel-App 2 – 🎮 Spiele, Teil 4: Eckenraten (ganze Klasse läuft in die Ecken · Teams laufen an der Tafel um den Raum)
// Fragen: Deutsch aus deutschfragen.js (Wortarten, Zeitformen, Sinne, Lieblingsplatz), dazu alle Aufgaben aus spiele.js. Alles selbst gezeichnet, offline.
'use strict';
(function () {
const h = T.h, SP = T.SP, { bau, knopf, FARBEN } = SP, PI = Math.PI, D = T.DEUTSCHFRAGEN || {};

/* ---------- Deutsch-Fragen auch für Tauziehen, Tafelfußball und Vier in einer Reihe ---------- */
const istD = q => String(q).startsWith('d:'), satz = q => D[String(q).slice(2)];
const altQuellen = SP.quellen, altQuelle = SP.quelle, altOpt = SP.quelleOpt;
const dListe = alle => Object.entries(D).filter(([, x]) => alle || !x.nurEcken).map(([k, x]) => ['d:' + k, 'Deutsch: ' + x.name]);
SP.quellen = alle => { const l = altQuellen(), i = l.findIndex(x => x[0][0] !== 'm'); l.splice(i < 0 ? l.length : i, 0, ...dListe(alle === true)); return l; };
const dQuelle = (q, niv, roh) => { const l = satz(q)[niv] || satz(q)[2]; let stapel = [], vor = null;
  return { zahlen: false, naechste: () => { if (!stapel.length) { stapel = SP.mische(l.fragen); if (stapel.length > 1 && stapel[stapel.length - 1] === vor) stapel.reverse(); } const x = vor = stapel.pop(); return { f: roh ? x[0] : x[0].replace(/\*(.+?)\*/g, '„$1“'), a: x[1], e: x[2] || '', w: x[3] ? SP.mische([x[1], ...x[3]]) : l.ecken, z: null, kopf: x[4] || l.kopf }; }, wahl: x => x.w }; };
SP.quelle = (O, niv = 2) => istD(O.quelle) && satz(O.quelle) ? dQuelle(O.quelle, niv, false) : altQuelle(O, niv);
SP.quelleOpt = (G, jeTeam = false) => istD(G.O.quelle) ? [G.nivWahl(jeTeam, satz(G.O.quelle).stufen), G.wahl('Aufgaben', 'quelle', SP.quellen())] : altOpt(G, jeTeam);

/* ---------- Eckenraten ---------- */
const BUCH = ['A', 'B', 'C', 'D'], EFARB = ['#c81e4a', '#1d4ed8', '#b45309', '#15803d'];
const HAUT = ['#e8b48c', '#8d5a3b', '#f0c7a0', '#c58a5f', '#6f432a', '#dba27c'], HAAR = ['#3b2a1e', '#15110f', '#b0813f', '#5a3a22', '#100c0a', '#8a4b20'], HOSE = ['#334155', '#1e3a5f', '#4b5563', '#3f3f46'], HEMD = ['#0f766e', '#be123c', '#4338ca', '#a16207', '#0369a1', '#7e22ce', '#4d7c0f', '#c2410c'];
/* Mensch von der Seite: Füße bei x|y, Höhe g, ri = Blickrichtung, ph = Schrittphase, v = Tempo 0…1, froh = Arme hoch */
function mensch(c, x, y, g, ri, ph, v, froh, far, k) {
  const X = p => [x + ri * p[0] * g, y - p[1] * g], hop = froh ? Math.abs(Math.sin(ph)) * 0.09 : v * 0.02 * Math.abs(Math.cos(ph)), haut = HAUT[k % 6], hose = HOSE[k % 4];
  const zug = (l, b, f) => { c.strokeStyle = f; c.lineWidth = b * g; c.lineCap = c.lineJoin = 'round'; c.beginPath(); l.map(X).forEach((q, i) => i ? c.lineTo(...q) : c.moveTo(...q)); c.stroke(); };
  const an = (p, w, l) => [p[0] + Math.sin(w) * l, p[1] - Math.cos(w) * l], hu = [0, 0.48 + hop], sch = [0.05 * v, 0.79 + hop], ko = [sch[0] + 0.02 + 0.02 * v, 0.925 + hop];
  c.fillStyle = 'rgba(0,0,0,.2)'; c.beginPath(); c.ellipse(x, y + 1, 0.2 * g, 0.045 * g, 0, 0, 7); c.fill();
  const bein = (s, dunkel) => { const w = Math.sin(ph + s) * 0.62 * v + (s ? -0.07 : 0.07) * (1 - v), kn = an(hu, w, 0.235), fu = an(kn, w - (0.12 + 0.95 * Math.max(0, Math.cos(ph + s + 0.35 + PI))) * v, 0.205); zug([hu, kn, fu], 0.1, hose); if (dunkel) zug([hu, kn, fu], 0.1, 'rgba(0,0,0,.22)'); zug([fu, [fu[0] + 0.07, fu[1] - 0.005]], 0.06, '#1f2937'); };
  const arm = (s, dunkel) => { const w = froh ? PI - 0.25 + 0.2 * Math.sin(ph * 2 + s) : -Math.sin(ph + s) * 0.75 * v + (s ? -0.06 : 0.1), el = an([sch[0], sch[1] - 0.02], w, 0.155), ha = an(el, froh ? w - 0.25 : w + 0.12 + 1.25 * v, 0.145); zug([el, ha], 0.052, haut); zug([[sch[0], sch[1] - 0.02], el], 0.075, far); if (dunkel) zug([[sch[0], sch[1] - 0.02], el], 0.075, 'rgba(0,0,0,.2)'); c.fillStyle = haut; c.beginPath(); c.arc(...X(ha), 0.034 * g, 0, 7); c.fill(); };
  arm(PI, true); bein(PI, true); bein(0, false); zug([hu, [sch[0], sch[1] - 0.05]], 0.19, far); zug([[sch[0], sch[1]], [ko[0], ko[1] - 0.06]], 0.07, haut);
  const [kx, ky] = X(ko); c.fillStyle = haut; c.beginPath(); c.ellipse(kx, ky, 0.068 * g, 0.085 * g, 0, 0, 7); c.fill(); c.beginPath(); c.arc(kx + ri * 0.068 * g, ky + 0.01 * g, 0.014 * g, 0, 7); c.fill();
  c.fillStyle = HAAR[(k * 5 + 1) % 6]; c.beginPath(); c.ellipse(kx - ri * 0.014 * g, ky - 0.024 * g, 0.078 * g, 0.07 * g, ri * -0.35, PI * 0.93, PI * 2.02); c.fill(); if (k % 2) { c.beginPath(); c.ellipse(kx - ri * 0.058 * g, ky + 0.035 * g, 0.032 * g, 0.085 * g, ri * 0.12, 0, 7); c.fill(); }
  c.fillStyle = '#1f1410'; c.beginPath(); c.arc(kx + ri * 0.036 * g, ky - 0.006 * g, 0.009 * g, 0, 7); c.fill(); arm(0, false);
}
/* Schrift verkleinern, bis der Text in sein Feld passt */
const passt = (el, max, min = 14) => { let f = max; el.style.fontSize = f + 'px'; while (f > min && (el.scrollHeight > el.clientHeight + 1 || el.scrollWidth > el.clientWidth + 1)) el.style.fontSize = --f + 'px'; };

const ecken = () => {
  const G = SP.fenster('ecken', '🏃 Eckenraten', { quelle: 'd:wort', richtung: 'ab', eigen: '', art: 'laufen', zeit: 15, anzahl: 10, runden: 1, raus: 'nein', teams: 4 }), O = G.O;
  const raum = bau('ek-raum'), cv = h('canvas', { class: 'ek-leute' }), kopf = bau('ek-kopf'), text = bau('ek-text'), erkl = bau('ek-erkl'), steuer = bau('ek-steuer'), mitte = bau('ek-mitte', kopf, text, erkl, steuer);
  const E = BUCH.map((b, i) => { const t = h('span', { class: 'ek-antw' }), e = h('button', { class: 'ek-ecke ek-' + i, onclick: () => tippe(i) }, h('b', {}, b), t); e.style.setProperty('--ef', EFARB[i]); return { e, t, wert: '' }; });
  raum.append(...E.map(x => x.e), mitte, cv); G.buehne.classList.add('sp-spalte'); G.buehne.append(G.stand, raum);
  let Q, x = null, nr = 0, offen = false, wer = -1, raus = [], endeUm = 0, ende = false, uhr = null, c, B = 0, H = 0, L = [], gez = -1;
  const klasse = () => O.art === 'laufen', frei = q => istD(q) || String(q)[0] === 'm';
  G.optionen = () => [G.wahl('Spielart', 'art', [['laufen', 'Ganze Klasse läuft in die Ecken'], ['teams', 'Teams laufen an der Tafel']]),
    ...(istD(O.quelle) ? [G.nivWahl(false, satz(O.quelle).stufen)] : String(O.quelle)[0] === 'm' ? [G.nivWahl(false)] : []), G.wahl('Aufgaben', 'quelle', SP.quellen(true)),
    !frei(O.quelle) && G.wahl('Richtung', 'richtung', [['ab', 'links → rechts'], ['ba', 'rechts → links'], ['mix', 'gemischt']]), O.quelle === 'eigen' && G.text('Je Zeile: Frage = Antwort (mindestens 4 Zeilen)', 'eigen', 'dog = Hund\ncat = Katze\n7 · 8 = 56'),
    klasse() ? [G.wahl('Zeit zum Laufen', 'zeit', [[10, '10 Sekunden'], [15, '15 Sekunden'], [20, '20 Sekunden'], [30, '30 Sekunden'], [0, 'ohne Zeit']]), G.wahl('Fragen', 'anzahl', [[5, 5], [10, 10], [15, 15]]), G.wahl('Falsche Ecke', 'raus', [['nein', 'alle spielen weiter'], ['ja', 'wer falsch steht, setzt sich']])] : [G.wahl('Ziel', 'runden', [[1, 'einmal um den Raum'], [2, 'zweimal um den Raum']]), G.teamsWahl(2, 4)]];

  const markiert = t => t.split(/\*(.+?)\*/).map((s, i) => i % 2 ? h('mark', {}, s) : s);
  const groessen = () => { if (!B) return; const u = Math.min(H, B * 0.62); E.forEach(q => passt(q.t, Math.max(18, Math.min(46, u * 0.062)))); passt(text, Math.max(20, Math.min(54, u * 0.078)), 16); };
  function frage() {
    if (klasse() && nr >= O.anzahl) return schluss(); nr++; x = Q.naechste(); offen = false; wer = -1; raus = []; L.forEach(p => { p.froh = false; if (klasse()) p.ziel = null; });
    const w = x.w || Q.wahl(x).slice(); while (w.length < 4) w.push(''); E.forEach((q, i) => { q.wert = w[i]; q.t.textContent = w[i]; q.e.className = 'ek-ecke ek-' + i + (w[i] ? '' : ' leer'); });
    kopf.textContent = (klasse() ? 'Frage ' + nr + ' von ' + O.anzahl + ' · ' : '') + (x.kopf || 'Welche Ecke ist richtig?'); text.replaceChildren(...markiert(x.f + (Q.zahlen && !x.f.includes('=') ? ' = ?' : ''))); erkl.textContent = ''; erkl.className = 'ek-erkl';
    if (klasse()) { gez = -1; endeUm = O.zeit ? performance.now() + O.zeit * 1000 : 0; uhr = O.zeit ? bau('ek-uhr', String(O.zeit)) : null; erkl.textContent = 'Lauft in die Ecke mit der richtigen Antwort!'; steuer.replaceChildren(...[uhr, knopf('Auflösen', loese, 'big prim')].filter(Boolean)); } else waehle();
    groessen();
  }
  /* Teams: erst das schnellste Team antippen, dann seine Antwort */
  function waehle(t) { steuer.replaceChildren(...Array.from({ length: O.teams }, (_, i) => { const b = h('button', { class: 'big ek-team' + (wer === i ? ' on' : ''), disabled: raus.includes(i), onclick: () => { if (offen) return; wer = i; waehle(); } }, G.name(i)); b.style.setProperty('--tf', FARBEN[i]); return b; }), knopf('Weiß keiner', loese)); erkl.textContent = t || (wer < 0 ? 'Wer meldet sich zuerst? Team antippen.' : G.name(wer) + ' antwortet: Ecke antippen.'); }
  function tippe(i) {
    if (klasse() || offen || ende || !E[i].wert) return; if (wer < 0) { waehle('Erst das schnellste Team antippen, dann die Ecke.'); return; }
    if (E[i].wert === x.a) { const t = wer; G.punkte[t]++; G.dran = t; G.standZeigen(); L[t].soll++; loese(t); return; }
    G.ton('treffer'); raus.push(wer); E[i].e.classList.add('fa'); const n = G.name(wer); wer = -1; if (raus.length >= O.teams) { loese(); return; } waehle(n + ' liegt falsch. Wer weiß es?');
  }
  function loese(team = -1) {
    if (offen || !x) return; offen = true; endeUm = 0; if (typeof team !== 'number') team = -1; const r = E.findIndex(q => q.wert === x.a); E.forEach((q, i) => q.e.classList.add(i === r ? 'ri' : 'aus')); G.ton(klasse() || team >= 0 ? 'gut' : 'treffer');
    erkl.className = 'ek-erkl gut'; erkl.textContent = (team >= 0 ? G.name(team) + ' läuft eine Ecke weiter. ' : '') + 'Ecke ' + BUCH[r] + ': ' + (x.e || (/[.!?]$/.test(x.a) ? 'Das ist die richtige Antwort.' : x.a)); if (klasse()) { L.forEach((p, i) => { p.ziel = platz(r, i); }); }
    if (team >= 0 && G.punkte[team] >= 4 * O.runden) { ende = true; steuer.replaceChildren(); G.spaeter(() => fertig(team), 1500); return; }
    const hin = klasse() && O.raus === 'ja' ? h('span', { class: 'ek-hin' }, 'Wer falsch steht, setzt sich.') : ''; steuer.replaceChildren(...[hin, knopf(klasse() && nr >= O.anzahl ? 'Fertig' : 'Nächste Frage', frage, 'big prim')].filter(Boolean)); groessen();
  }
  const leer = () => { x = null; E.forEach((q, i) => { q.wert = q.t.textContent = ''; q.e.className = 'ek-ecke leer ek-' + i; }); };
  const nochmal = () => steuer.replaceChildren(knopf('Noch einmal', G.start, 'big prim'));
  function schluss() { ende = true; leer(); kopf.textContent = O.anzahl + ' Fragen'; text.textContent = 'Geschafft!'; erkl.className = 'ek-erkl'; erkl.textContent = O.raus === 'ja' ? 'Wer steht noch? Applaus!' : 'Gut gelaufen!'; L.forEach(p => { p.ziel = null; p.froh = true; }); nochmal(); G.ton('gut'); groessen(); }
  function fertig(t) { leer(); kopf.textContent = 'Einmal um den Raum'.replace('Einmal', O.runden > 1 ? 'Zweimal' : 'Einmal'); text.textContent = G.name(t) + ' gewinnt!'; erkl.className = 'ek-erkl'; erkl.textContent = ''; L[t].froh = true; nochmal(); G.ton('gut'); groessen(); }
  G.namenNeu = () => { if (!klasse() && !offen && !ende && x) waehle(); };

  /* Figuren: Plätze als Anteil von Breite und Höhe */
  const ECK = [[0.105, 0.5], [0.895, 0.5], [0.895, 0.7], [0.105, 0.7]], platz = (r, i) => [ECK[r][0] + (i % 6 - 2.5) * 0.03, ECK[r][1] + (Math.floor(i / 6) - 0.5) * 0.055 + (r > 1 ? -0.01 : 0)];
  const bummel = i => { const s = i % 2; return [s ? 0.83 + Math.random() * 0.14 : 0.03 + Math.random() * 0.14, 0.45 + Math.random() * 0.26]; };
  const eckP = p => { const a = Math.floor(p), f = p - a, q = ECK[a % 4], z = ECK[(a + 1) % 4]; return [q[0] + (z[0] - q[0]) * f, q[1] + (z[1] - q[1]) * f, z[0] - q[0] || (q[0] < 0.5 ? 1 : -1)]; };
  function schritt(dt) {
    if (klasse()) L.forEach((p, i) => { const z = p.ziel || p.weg, dx = z[0] - p.x, dy = z[1] - p.y, d = Math.hypot(dx, dy), v = p.ziel ? 0.5 : 0.07; p.ruhe -= dt; if (d > 0.006 && (p.ziel || p.ruhe < 0)) { const s = Math.min(d, v * dt); p.x += dx / d * s; p.y += dy / d * s; if (Math.abs(dx) > 0.004) p.ri = dx > 0 ? 1 : -1; p.v = p.ziel ? 1 : 0.5; p.ph += dt * (p.ziel ? 13 : 6); } else { p.v = 0; if (p.ziel) { p.ph += dt * 7; p.froh = true; } else if (d <= 0.006) { p.weg = bummel(i); p.ruhe = 0.5 + Math.random() * 3; } if (p.froh) p.ph += dt * 3; } });
    else L.forEach((p, i) => { const s = p.soll - p.p, lauf = s > 0.002; if (lauf) { p.p = Math.min(p.soll, p.p + dt * 0.75); p.v = 1; p.ph += dt * 12; } else { p.v = 0; p.ph += dt * (p.froh ? 7 : 0); } const [a, b, r] = eckP(p.p); p.x = a + (i - (L.length - 1) / 2) * 0.032; p.y = b + (i % 2) * 0.018; p.ri = lauf ? Math.sign(r) : a < 0.5 ? 1 : -1; });
  }
  function male() { if (!c || !B) return; c.clearRect(0, 0, B, H); const g = Math.min(H * 0.17, B * 0.1); L.slice().sort((a, b) => a.y - b.y).forEach(p => mensch(c, p.x * B, p.y * H, g, p.ri, p.ph, p.v, p.froh, p.f, p.k)); }
  G.neu = () => {
    Q = istD(O.quelle) && satz(O.quelle) ? dQuelle(O.quelle, G.niv(), true) : altQuelle(O, String(O.quelle)[0] === 'm' ? G.niv() : 2); nr = 0; ende = false; G.stand.hidden = klasse();
    L = Array.from({ length: klasse() ? 12 : O.teams }, (_, i) => { const w = bummel(i); return { x: w[0], y: w[1], weg: bummel(i), ruhe: Math.random() * 2, ri: i % 2 ? -1 : 1, ph: i, v: 0, froh: false, f: klasse() ? HEMD[i % 8] : FARBEN[i], k: i, p: i, soll: i, ziel: null }; });
    if (G.W) G.layout(G.W, G.H); frage();
    G.schleife(dt => { schritt(dt); male(); if (endeUm && uhr) { const r = Math.max(0, Math.ceil((endeUm - performance.now()) / 1000)); if (r !== gez) { gez = r; uhr.textContent = r; uhr.classList.toggle('knapp', r <= 5); if (!r) { endeUm = 0; G.ton('treffer'); erkl.textContent = 'Stopp! Alle bleiben stehen.'; } } } });
  };
  G.layout = (W, HH) => { B = Math.floor(W); const s = G.stand.hidden ? 0 : G.stand.offsetHeight + 8; H = Math.floor(G.hoch ? 620 : HH - s); raum.style.height = H + 'px'; cv.hidden = G.hoch; if (!G.hoch) c = SP.leinwand(cv, B, H); groessen(); male(); };
  G._test = { get x() { return x; }, E, L, loese, frage, tippe };
  return G.los();
};

T.SPIELE.unshift({ id: 'ecken', name: 'Eckenraten', em: '🏃', fach: 'Team gegen Team', w: 'vier ecken laufen bewegung deutsch wortarten zeitformen sinne lieblingsplatz beschreiben quiz raten', run: ecken });
{ const i = T.SPIELE.findIndex(s => s.id === 'tau'), [e] = T.SPIELE.splice(0, 1); T.SPIELE.splice(i - 1, 0, e); } /* an den Anfang von „Team gegen Team“ */
document.head.append(h('style', {}, `
.ek-raum{position:relative;border-radius:14px;overflow:hidden;background-color:#d9b98c;background-image:linear-gradient(90deg,rgba(90,55,20,.28) 0 1.5px,transparent 1.5px),linear-gradient(90deg,rgba(255,255,255,.13) 50%,rgba(120,75,30,.09) 50%);background-size:58px 100%,116px 100%;box-shadow:inset 0 0 90px rgba(80,45,10,.28)}:root[data-theme="dark"] .ek-raum{background-color:#6d5638}
.ek-leute{position:absolute;inset:0;pointer-events:none;z-index:1}
.ek-ecke{position:absolute;width:35%;height:27%;display:flex;align-items:center;gap:14px;padding:10px 16px;border:0;border-radius:16px;background:var(--ef);color:#fff;font-family:"Segoe UI",system-ui;text-align:left;box-shadow:0 4px 14px rgba(0,0,0,.28);cursor:pointer;transition:opacity .3s,box-shadow .3s}
.ek-ecke b{flex:none;width:1.5em;height:1.5em;border-radius:50%;background:#fff;color:var(--ef);display:grid;place-items:center;font-size:30px;font-weight:800}.ek-antw{flex:1;min-width:0;max-height:100%;overflow:hidden;font-weight:700;line-height:1.18;overflow-wrap:break-word;hyphens:auto}
.ek-0{left:10px;top:10px}.ek-1{right:10px;top:10px}.ek-2{right:10px;bottom:10px}.ek-3{left:10px;bottom:10px}
.ek-ecke.aus,.ek-ecke.fa{opacity:.32}.ek-ecke.leer .ek-antw{visibility:hidden}.ek-ecke.ri{box-shadow:0 0 0 6px #fff,0 0 0 12px var(--ef)}
.ek-mitte{position:absolute;left:21%;right:21%;top:calc(27% + 26px);bottom:calc(27% + 26px);z-index:2;display:flex;flex-direction:column;align-items:center;gap:6px;padding:10px 18px;box-sizing:border-box;border-radius:18px;background:var(--surface);color:var(--text);box-shadow:0 6px 22px rgba(0,0,0,.3);text-align:center}
.ek-kopf{font-size:17px;font-weight:600;color:var(--muted)}.ek-text{flex:1;min-height:0;width:100%;overflow:hidden;display:block;align-content:center;font-weight:700;line-height:1.2}.ek-text mark{background:#fde047;color:#111;border-radius:6px;padding:0 .18em}
.ek-erkl{font-size:18px;line-height:1.3;min-height:24px}.ek-erkl.gut{font-weight:600;color:#15803d}:root[data-theme="dark"] .ek-erkl.gut{color:#86efac}
.ek-steuer{display:flex;gap:10px;align-items:center;justify-content:center;flex-wrap:wrap}.ek-steuer .big{min-height:48px;padding:6px 18px}.ek-uhr{min-width:74px;font-size:40px;line-height:1;font-weight:800;font-variant-numeric:tabular-nums}.ek-uhr.knapp{color:#dc2626}.ek-hin{font-weight:600}
.ek-steuer .ek-team{background:var(--tf);color:#fff;border-color:var(--tf)}.ek-steuer .ek-team.on{outline:4px solid var(--text);outline-offset:2px}.ek-steuer .ek-team:disabled{opacity:.3}
.sp-buehne.hoch .ek-mitte{left:10px;right:10px;top:10px;bottom:calc(46% + 20px)}.sp-buehne.hoch .ek-ecke{width:calc(50% - 15px);height:22%}.sp-buehne.hoch .ek-ecke b{font-size:20px}.sp-buehne.hoch :is(.ek-0,.ek-1){top:auto;bottom:calc(22% + 20px)}
.da-eng .ek-kopf{font-size:15px}.da-eng .ek-erkl{font-size:16px}.da-eng .ek-steuer .big{min-height:44px;padding:2px 14px;font-size:16px}.da-eng .ek-uhr{font-size:32px}`));
})();
