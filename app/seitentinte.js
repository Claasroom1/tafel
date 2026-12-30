/* ✏️ Mit dem Stift in Vorlagen: (Tafel-App 2)
   1. Kleine Knöpfe und Felder in Vorlagen (↻ umdrehen, Lösung, Smileys, Häkchen …) reagieren auch auf einen kurzen Stift-Tipp.
      Wer mit dem Stift zieht, schreibt ganz normal – auch auf dem Knopf.
   2. Karten zum Umdrehen: Jede Seite behält ihre eigene Handschrift. Beim Umdrehen wird die Schrift der alten Seite
      in der Karte aufbewahrt und die der neuen Seite wieder hingelegt (Rückgängig stellt beides zurück).
      Gilt für 🃏 Lernkarten zum Umdrehen (Vorlage) und für Karteikarten aus den Übungen. */
(() => {
  const B = T.BAUSTEINE;

  // ---------- 1. Stift-Tipp auf Knöpfe ----------
  /* je Vorlage: welche Teile sind Knöpfe (Stift-Tipp = antippen). Zeilen/Felder, in die man schreibt, bleiben außen vor. */
  const KNOPF = {
    ln_karten: /^dreh\d+$/, achsvorlage: /./, ln_kompetenz: /_/, ln_tagebuch: /_/, ln_lernzeit: /^ok\d+$/,
    ms_mindmap: /^u\d+$/, ms_lernplan: /^k\d+$/, al_auftrag: /^so_/, al_stationen: /^ok\d+$/, al_tagesplan: /^(ok|sy)\d+$/,
    it_binaer: /^b\d+$/, blitzlicht: /^o\d+$/, ma_einheiten: /^(e\d+|uv|un|gr|neu|l_alle|stufe_\d)$/, ma_teilbar: /^(p\d+|neu|l_alle|stufe_\d)$/, kl_projekt: /^z\d+$/, tb: /./, wi_steuer: /./, sachaufgabe: /./, stadtplan: /./, gehalt: /./, rechnungsblatt: /./, ueberweisung: /./, vertrag: /./

  };
  /* Aufgaben: die Leiste oben (Sterne, Neue Zahlen, Alle Lösungen) lässt sich überall auch mit dem Auswahl-Werkzeug antippen */
  for (const k of ['ma_vier', 'de_gedicht', 'de_rollen', 'en_dialog', 'en_hoeren', 'nw_kreuzung', 'nw_stammbaum', 'hw_rezept', 'gehalt', 'rechnungsblatt', 'ueberweisung', 'vertrag', 'sachaufgabe', 'stadtplan', 'achsvorlage', 'wi_steuer', 'ma_einheiten', 'ma_teilbar', 'zahlenmauer']) if (B[k]) B[k].tippenAuswahl = true;
  /* aufgerufen aus eingabe.js, wenn der Stift schreiben würde. schreib() startet den normalen Strich. */
  T.stiftKnopf = (P, o, wx, wy, schreib) => {
    const re0 = o && (KNOPF[o.k] || (B[o.k] || {}).stiftKnopf), erarb = o && o.d && o.d.erarbeiten, re = (re0 || erarb) && { test: id => !!(re0 && re0.test(id)) || (!!erarb && id === 'talle') }, Bt = re && B[o.k]; /* talle = Knopf „Alle Lösungen“ (erarbeiten.js) */ if (!Bt || !Bt.tippen || !T.teilAtAlle) return null;
    const tid = T.teilAtAlle(o, wx, wy, id => re.test(id) && (!Bt.tippenFuer || Bt.tippenFuer(id))); if (!tid) return null;
    let w = null; const t0 = performance.now();
    return {
      move(Q, ev) { if (!w && Math.hypot(Q.x - Q.sx, Q.y - Q.sy) >= 7) w = schreib(); if (w && w.move) w.move(Q, ev); },
      up(Q, ev) { if (w) { if (w.up) w.up(Q, ev); return; }
        if (performance.now() - t0 < 900) Bt.tippen(T.page().items.find(i => i.id === o.id) || o, tid); },
      cancel(Q) { if (w && w.cancel) w.cancel(Q); }
    };
  };

  // ---------- 2. Handschrift je Kartenseite ----------
  const r4 = v => Math.round(v * 10000) / 10000;
  const norm = (o, x, y) => { const [lx, ly] = T.objLocal(o, x, y); return [(lx + o.w / 2) / o.w, (ly + o.h / 2) / o.h]; };
  const welt = (o, u, v) => { const lx = u * o.w - o.w / 2, ly = v * o.h - o.h / 2, a = (o.r || 0) * Math.PI / 180, c = Math.cos(a), s = Math.sin(a);
    return [o.x + o.w / 2 + lx * c - ly * s, o.y + o.h / 2 + lx * s + ly * c]; };
  const drin = (r, u, v) => u >= r[0] && u <= r[0] + r[2] && v >= r[1] && v <= r[1] + r[3];
  /* wechsel: [{ r: [u, v, bu, bv] (Bereich, 0…1 bezogen auf die Karte), alt: 'Schlüssel alte Seite', neu: 'Schlüssel neue Seite' }]
     oAlt = Karte vorher (Lage für die Schrift auf der Tafel), oNeu = Karte nachher (bereits auf der Seite). Kein snap – das macht der Aufrufer. */
  T.seitenTinte = (oAlt, oNeu, wechsel) => {
    if (!wechsel.length) return; const pg = T.page(), lager = { ...(oNeu.tinte || oAlt.tinte || {}) }, weg = new Set(), neu = [];
    for (const it of pg.items) { if (it.t !== 's' || !it.p || !it.p.length) continue; const b = T.bbox(it), cx = (b.x0 + b.x1) / 2, cy = (b.y0 + b.y1) / 2;
      if (!T.hitObj(oAlt, cx, cy)) continue; const [u, v] = norm(oAlt, cx, cy), wz = wechsel.find(z => drin(z.r, u, v)); if (!wz) continue;
      weg.add(it.id); (lager[wz.alt] = (lager[wz.alt] || []).slice()).push({ ...it, w: it.w / oAlt.w, p: it.p.map(q => { const [u2, v2] = norm(oAlt, q[0], q[1]); return [r4(u2), r4(v2), q[2]]; }) }); }
    for (const z of wechsel) { const L = lager[z.neu]; if (!L || !L.length) continue; delete lager[z.neu];
      for (const s of L) neu.push({ ...s, w: s.w * oNeu.w, p: s.p.map(q => { const [x, y] = welt(oNeu, q[0], q[1]); return [T.r1(x), T.r1(y), q[2]]; }) }); }
    for (const k of Object.keys(lager)) if (!lager[k] || !lager[k].length) delete lager[k];
    pg.items = pg.items.filter(i => !weg.has(i.id)).map(i => i.id === oNeu.id ? { ...i, tinte: Object.keys(lager).length ? lager : undefined } : i).concat(neu);
  };

  /* 🃏 Lernkarten zum Umdrehen (lern_tafeln.js): Lage der einzelnen Karten wie dort berechnet */
  const kartenLage = (d, g) => { const A = [4, 6, 8].includes(+d.anzahl) ? +d.anzahl : 6, cols = A / 2, cw = (g.w - 40 - (cols - 1) * 20) / cols,
      ch = Math.round(T.clamp(+d.kh || 260, 180, 600));
    return Array.from({ length: A }, (_, i) => { const x = 20 + (i % cols) * (cw + 20), y = 140 + Math.floor(i / cols) * (ch + 20);
      return [x / g.w, y / g.h, cw / g.w, ch / g.h]; }); };
  const alt = T.bausteinAendern;
  T.bausteinAendern = (o, akt) => {
    if (o && o.k === 'tb' && !akt.aus && T.tafelbild) { /* 🧩 Tafelbild: eigene Schrift im Feld macht der Lösung Platz und kommt beim Verdecken wieder */
      const vorher = T.tafelbild.offen(o.d); alt(o, akt); const n = T.page().items.find(i => i.id === o.id); if (!n || n === o || n.d.text !== o.d.text || n.d.form !== o.d.form) return;
      const nachher = T.tafelbild.offen(n.d); if (nachher.length !== vorher.length) return;
      T.seitenTinte(o, n, vorher.map((v, i) => ({ r: v.r, alt: v.art + i, neu: nachher[i].art + i }
)).filter(z => z.alt !== z.neu)); T.render(); T.renderOver && T.renderOver(); return; }
    if (!o || o.k !== 'ln_karten' || akt.aus) return alt(o, akt);
    const dA = { ...B.ln_karten.def, ...o.d }; alt(o, akt);
    const n = T.page().items.find(i => i.id === o.id); if (!n || n === o) return;
    const dN = { ...B.ln_karten.def, ...n.d }; if (dA.art !== 'drehen' && dN.art !== 'drehen') return;
    const gA = T.genObj(o.k, o.d, false), lA = kartenLage(dA, gA), uA = new Set(dA.umgedreht || []), uN = new Set(dN.umgedreht || []);
    const s = (u, i, d) => d.art === 'drehen' && u.has(i) ? 'r' + i : 'v' + i;
    /* Ansicht gewechselt (nebeneinander ↔ umdrehen) oder Anzahl geändert: Schrift bleibt einfach liegen */
    if (dA.art !== dN.art || +dA.anzahl !== +dN.anzahl || (+dA.kh || 0) !== (+dN.kh || 0)) return;
    T.seitenTinte(o, n, lA.map((r, i) => ({ r, alt: s(uA, i, dA), neu: s(uN, i, dN) })).filter(z => z.alt !== z.neu));
    T.render(); T.renderOver && T.renderOver();
  };

  /* 🗂 Karteikarten aus den Übungen (uebungen.js): ganze Karte = eine Seite */
  const ganz = [[0, 0, 1, 1]];
  const kartenWechsel = (vorher) => { const pg = T.page();
    for (const c of vorher) { const n = pg.items.find(i => i.id === c.id); if (!n || n === c) continue;
      const a = c.d.gedreht ? 'h' : 'v', b = n.d.gedreht ? 'h' : 'v', bewegt = n.x !== c.x || n.y !== c.y;
      if (a !== b || bewegt) T.seitenTinte(c, pg.items.find(i => i.id === c.id), [{ r: ganz[0], alt: a, neu: b }]); } };
  if (T.karteWenden) { const kw = T.karteWenden;
    T.karteWenden = o => { if (!o || !o.d || o.d.tipp) return kw(o); const vorher = [o]; kw(o); kartenWechsel(vorher); T.render(); }; }
  if (T.uebungAktion) { const ua = T.uebungAktion;
    T.uebungAktion = knopf => { const vorher = knopf && knopf.d && knopf.d.typ === 'karten' ? T.page().items.filter(i => i.k === 'ukarte' && i.d && i.d.wende) : [];
      ua(knopf); if (vorher.length) { kartenWechsel(vorher); T.render(); T.renderOver && T.renderOver(); } }; }
})();
