// Tafel-App 2 – Baukasten für Vorlagen mit Feldern (Stadtplan, Sachaufgaben, Geld im Alltag): Karte mit Kopfzeile, Knöpfe, Felder mit ✏ und 👁.
// T.feldbau(d, P, W) → b: b.kopf(titel, [[id, text, voll], …]), b.feld(id, x, y, w, h, wert, o), b.roh(svg), b.fertig(H). Zeichenhelfer: T.bau (tafelbilder.js).
// Aufgedeckte Felder stehen in d.auf. Schüler-Version (T.SCHUELER): nur ✏, keine Lösungen und keine Lösungsknöpfe (Knopf-Kennung beginnt mit „l_“).
'use strict';
(function () {
const Z = T.bau, { f, tx, ka, auge, bleistift, breite, passe } = Z;
T.feldbau = (d, P, W, farbe = '#1565c0') => {
  const hell = P.ink === '#1a1a1a', schueler = !!T.SCHUELER, auf = new Set(d.auf || []), AK = hell ? farbe : '#8ec5ff', tinte = P.ink, matt = hell ? '#475569' : '#b8c4d2', rand = hell ? '#94a3b8' : '#64748b';
  const b = { hell, schueler, AK, tinte, matt, rand, teile: [], felder: [], s: '', W, farbe };
  b.roh = s => { b.s += s; }; b.offen = id => !schueler && (!!d.alles || auf.has(id));
  b.t = (x, y, s, g = 22, o = {}) => b.roh(tx(x, y, s, g, o.c || tinte, o));
  b.knopf = (id, x, y, w, h, t, voll) => { if (schueler && id.startsWith('l_')) return; b.teile.push({ id, x, y: y - 3, w, h: h + 6 }); b.roh(ka(x, y, w, h, voll ? AK : 'none', AK, 2.5, Math.min(h / 2, 24)) + tx(x + w / 2, y + h / 2 + 1, t, 21, voll ? (hell ? '#fff' : '#10151d') : AK, { m: 1, b: 1 })); };
  /* Einheitliche Leiste für Aufgaben: ['stufe', '★★'] zeigt alle drei Stufen zum Auswählen (Teile stufe_1 bis stufe_3), dann „Neue Zahlen“/„Neue Aufgabe“ (neu), ganz rechts „Alle Lösungen“ (l_alle) */
  b.sterne = (x, y, stufe) => { const br = [46, 62, 82]; let q = x; b.roh(ka(x, y, 190, 48, 'none', AK, 2.5, 24)); br.forEach((w, i) => { const an = i + 1 === stufe; if (an) b.roh(ka(q + 3, y + 3, w - 6, 42, AK, 'none', 0, 21)); b.roh(tx(q + w / 2, y + 25, '★'.repeat(i + 1), 20, an ? (hell ? '#fff' : '#10151d') : AK, { m: 1, b: 1 })); b.teile.push({ id: 'stufe_' + (i + 1), x: q, y: y - 3, w, h: 54 }); q += w; }); };
  b.kopf = (titel, kn = [], y = 20) => { let x = W - 24; for (const [id, t, voll] of kn.slice().reverse()) { if (schueler && id.startsWith('l_')) continue; if (id === 'stufe') { x -= 190; b.sterne(x, y, t.length); x -= 12; continue; } const w = breite(t, 21, 1) + 44; x -= w; b.knopf(id, x, y, w, 48, t, voll); x -= 12; } const [l, g] = passe(titel, x - 60, 56, 32); l.forEach((z, i) => b.t(26, y + 24 + (i - (l.length - 1) / 2) * g * 1.15, z, g, { b: 1 })); };
  /* Feld: o.vor = Text davor im Feld (z. B. „–“), o.gegeben = Wert steht immer da, o.g = Schrift, o.links = linksbündig, o.stark = Ergebnisfeld */
  b.feld = (id, x, y, w, h, wert, o = {}) => { const da = o.gegeben || b.offen(id), g = o.g || 24;
    b.roh(ka(x, y, w, h, o.gegeben ? 'none' : hell ? '#ffffff' : 'rgba(255,255,255,.05)', o.stark ? AK : rand, o.stark ? 3 : 2, 8, da ? '' : 'stroke-dasharray="8 6"'));
    const platz = o.gegeben || schueler ? 10 : 44; if (da) { const [l, gg] = passe(String(wert), w - platz - 14, h - 6, g); l.forEach((z, i) => b.t(o.links ? x + 12 : x + (w - platz) / 2 + 4, y + h / 2 + (i - (l.length - 1) / 2) * gg * 1.2, z, gg, { m: !o.links, b: !o.gegeben })); }
    if (!o.gegeben) { b.felder.push(id); if (!da && w > 110) b.roh(bleistift(x + 8, y + 24, matt)); if (!schueler) { b.roh(auge(x + w - 23, y + h / 2, AK, da)); b.teile.push({ id: 'f_' + id, x: x + w - 46, y, w: 46, h }); } } };
  b.fertig = H => { H = Math.ceil(H); return { w: W, h: H, teile: b.teile, felder: b.felder, svg: T._svg.doc(W, H, ka(1, 1, W - 2, H - 2, P.papier, hell ? '#3a6d99' : '#5b7c99', 2, 18) + b.s) }; };
  return b;
};
/* Antippen eines 👁 oder des Knopfes „Alle Lösungen“ (l_alle); liefert neues d oder null */
T.feldTipp = (B, dd, id) => { const p = T.palette(false);
  if (id.startsWith('f_')) { const k = id.slice(2), a = new Set(dd.alles ? B.gen(dd, p).felder : dd.auf || []); a.has(k) ? a.delete(k) : a.add(k); return { ...dd, alles: false, auf: [...a] }; }
  if (id === 'l_alle') { const n = B.gen(dd, p).felder, a = new Set(dd.auf || []), alle = dd.alles || n.every(k => a.has(k)); return { ...dd, alles: false, auf: alle ? [] : n }; }
  if (id === 'l_weiter') { const a = new Set(dd.auf || []), k = B.gen(dd, p).felder.find(q => !a.has(q)); return k == null ? null : { ...dd, auf: [...a, k] }; }
  return null; };
T.stufeAus = id => (/^stufe_([123])$/.exec(id) || [])[1] || null; /* angetippter Stern: '1', '2', '3' oder null */
T.feldAlle = d => (d.alles || (d.auf || []).length ? 'Verdecken' : 'Alle Lösungen');
T.zufallAus = l => l[Math.floor(Math.random() * l.length)]; T.zufallZahl = (a, b, s = 1) => a + s * Math.floor(Math.random() * (Math.floor((b - a) / s + 1e-9) + 1));
T.euro = (v, st = 2) => v.toLocaleString('de-DE', { minimumFractionDigits: st, maximumFractionDigits: st }) + '\u00a0€';
})();
