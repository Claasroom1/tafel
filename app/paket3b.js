// Tafel-App – Paket 3b: Bausteine für Vorlagen › 🔬 Naturwissenschaft (alle Zeichnungen selbst erstellt, schematisch)
// Beschriftungsbilder: Pflanzenzelle, Tierzelle, Blüte, Auge, Mikroskop, Herz – Beschriftung als Begriffe, Nummern oder leere Kästchen,
// Legende wahlweise (Nummern, Wortspeicher, Funktionen). Dazu: Teilchenmodell-Bild und Energieflussdiagramm.
// Eigenständig: braucht nur T.BAUSTEINE und T._svg aus bausteine.js.
'use strict';
(function () {
if (!T.BAUSTEINE || !T._svg) return;
const B = T.BAUSTEINE, { doc, ln, tx, rc, f, esc } = T._svg;

// ---------- Helfer ----------
const mess = (t, fs, fett) => { const c = T._mctx || (T._mctx = document.createElement('canvas').getContext('2d')); c.font = `${fett ? 700 : 400} ${fs}px Segoe UI`; return c.measureText(String(t)).width; };
const umbruch = (text, fs, maxW, fett) => {
  const out = [];
  for (const absatz of String(text == null ? '' : text).split(/\n/)) {
    let z = '';
    for (const w of absatz.split(/\s+/).filter(Boolean)) { const t = z ? z + ' ' + w : w; if (z && mess(t, fs, fett) > maxW) { out.push(z); z = w; } else z = t; }
    out.push(z);
  }
  return out;
};
const zufall = s => { s = (Math.abs(Math.round(s)) % 2147483646) + 1; return () => (s = (s * 16807) % 2147483647) / 2147483647; };
const kreisPkt = (cx, cy, r, g) => [cx + r * Math.cos(g * Math.PI / 180), cy + r * Math.sin(g * Math.PI / 180)];
const pk = p => f(p[0]) + ' ' + f(p[1]);

// =====================================================================
// Beschriftungsbilder
// pts: [Begriff, Punkt x, Punkt y, Seite 'l'/'r', Höhe des Kästchens, Funktion]
// =====================================================================
const LBW = 220, LBH = 56;
// Chloroplast: linsenförmig mit Granastapeln (Thylakoide)
const chloro = (x, y, rot) => `<g transform="translate(${x} ${y}) rotate(${rot})"><ellipse rx="19" ry="10" fill="#4ade80" stroke="#166534" stroke-width="2"/>`
  + [-10, -3, 4, 11].map((gx, i) => `<rect x="${gx - 2.5}" y="${i % 2 ? -5 : -3}" width="5" height="${i % 2 ? 8 : 6}" rx="1" fill="#15803d"/>`).join('')
  + '<line x1="-13" y1="0" x2="13" y2="0" stroke="#166534" stroke-width="1"/></g>';
// Zellkern: Kernhülle (doppelt, mit Poren), Kernkörperchen, Chromatin
const kern = (cx, cy, r, seed) => { const z = zufall(seed); let s = `<circle cx="${cx}" cy="${cy}" r="${r}" fill="#ecdffb" stroke="#6b21a8" stroke-width="3"/><circle cx="${cx}" cy="${cy}" r="${r - 4}" fill="none" stroke="#a78bfa" stroke-width="1.5" stroke-dasharray="9 4"/>`;
  for (let i = 0; i < 14; i++) { const w = z() * 6.283, d = (r - 10) * Math.sqrt(z()); s += `<circle cx="${f(cx + d * Math.cos(w))}" cy="${f(cy + d * Math.sin(w))}" r="${f(1.6 + z() * 1.8)}" fill="#a78bfa"/>`; }
  return s + `<circle cx="${f(cx + r * 0.22)}" cy="${f(cy - r * 0.2)}" r="${f(r * 0.27)}" fill="#7e22ce"/>`; };
// Körnchen im Zellplasma (gleichbleibend: fester Startwert)
const koernchen = (n, seed, x0, y0, x1, y1, frei, farbe) => { const z = zufall(seed); let s = '', k = 0;
  for (let i = 0; i < n * 6 && k < n; i++) { const x = x0 + z() * (x1 - x0), y = y0 + z() * (y1 - y0), r = 1.4 + z() * 1.6; if (!frei(x, y)) continue; k++; s += `<circle cx="${f(x)}" cy="${f(y)}" r="${f(r)}" fill="${farbe}"/>`; }
  return s; };
const inPoly = (p, x, y) => { let c = false; for (let i = 0, j = p.length - 1; i < p.length; j = i++) if ((p[i][1] > y) !== (p[j][1] > y) && x < (p[j][0] - p[i][0]) * (y - p[i][1]) / (p[j][1] - p[i][1]) + p[i][0]) c = !c; return c; };
const BILD = {
  pflanzenzelle: { titel: 'Pflanzenzelle', W: 1000, H: 600, unter: 'Pflanzenzelle (Schema, wie im Lichtmikroskop)',
    zeichne: () => {
      const aussen = [[334, 96], [668, 88], [676, 506], [326, 512]], innen = [[349, 111], [653, 104], [661, 491], [341, 497]], pp = p => p.map(q => q.join(',')).join(' ');
      // angeschnittene Nachbarzellen: deren Wände laufen an den Ecken weiter
      let s = [[334, 96, 296, 70], [334, 96, 300, 100], [668, 88, 706, 62], [668, 88, 704, 90], [676, 506, 712, 534], [676, 506, 712, 506], [326, 512, 290, 540], [326, 512, 290, 512], [500, 92, 498, 58], [502, 509, 504, 545]]
        .map(([a, b, c, d]) => ln(a, b, c, d, '#7da35a', 12) + ln(a, b, c, d, '#a3c46c', 6)).join('');
      s += `<polygon points="${pp(aussen)}" fill="#bcd68f" stroke="#4d7c0f" stroke-width="3" stroke-linejoin="round"/>`;
      s += `<polygon points="${pp(aussen.map(([x, y]) => [x + (x < 500 ? 7 : -7), y + (y < 300 ? 7 : -7)]))}" fill="none" stroke="#8fb85c" stroke-width="1.5" stroke-dasharray="14 6"/>`;
      s += `<polygon points="${pp(innen)}" fill="#f1faee" stroke="#15803d" stroke-width="2.5" stroke-linejoin="round"/>`;
      const vak = 'M 452 140 C 520 128 586 134 600 160 C 616 200 614 400 604 446 C 592 474 520 472 452 468 C 428 462 424 430 428 380 C 432 300 420 200 430 168 C 434 150 440 142 452 140 Z';
      s += koernchen(70, 7, 352, 112, 652, 492, (x, y) => inPoly(innen, x, y) && !(x > 420 && x < 612 && y > 126 && y < 478) && Math.hypot(x - 388, y - 232) > 40, '#9bb89a');
      s += `<path d="${vak}" fill="#d3ecfb" stroke="#0369a1" stroke-width="2.5"/>`;
      s += kern(388, 232, 34, 11);
      return s + chloro(384, 330, 15) + chloro(392, 462, -10) + chloro(500, 121, 0) + chloro(580, 121, -4) + chloro(636, 240, 88) + chloro(636, 370, 92) + chloro(520, 482, 2) + chloro(592, 480, -3) + chloro(378, 400, 70);
    },
    pts: [['Zellwand', 338, 200, 'l', 110, 'gibt der Pflanzenzelle Halt und eine feste Form'],
      ['Zellkern', 374, 244, 'l', 230, 'enthält die Erbinformation und steuert die Zelle'],
      ['Zellmembran', 345, 300, 'l', 350, 'grenzt die Zelle ab und regelt, welche Stoffe hinein- und hinausgelangen'],
      ['Zellplasma', 402, 440, 'l', 470, 'füllt die Zelle aus; in ihm laufen viele Stoffwechselvorgänge ab'],
      ['Chloroplast', 636, 240, 'r', 200, 'enthält Blattgrün; hier findet die Fotosynthese statt'],
      ['Vakuole', 540, 330, 'r', 380, 'speichert Zellsaft (Wasser mit gelösten Stoffen) und hält die Zelle prall']] },
  tierzelle: { titel: 'Tierzelle', W: 1000, H: 600, unter: 'Tierzelle (Schema, wie im Lichtmikroskop)',
    zeichne: () => {
      const rand = 'M 360 200 C 400 110 560 100 640 170 C 720 240 690 400 620 460 C 540 520 400 510 350 430 C 300 350 320 260 360 200 Z';
      let s = `<path d="${rand}" fill="#fdf1f6" stroke="#be185d" stroke-width="4"/>`;
      s += `<path d="${rand}" fill="none" stroke="#f9a8d4" stroke-width="1.5" transform="translate(500 300) scale(0.975) translate(-500 -300)"/>`;
      const im = (x, y) => { const a = (x - 505) / 175, b = (y - 305) / 180; return a * a + b * b < 0.8; };
      s += koernchen(90, 5, 330, 120, 690, 490, (x, y) => im(x, y) && Math.hypot(x - 500, y - 300) > 58, '#d6a3bd');
      // einige Bläschen (Vesikel) im Zellplasma
      [[420, 210, 9], [600, 210, 7], [610, 360, 10], [430, 420, 8], [560, 440, 6]].forEach(([x, y, r]) => { s += `<circle cx="${x}" cy="${y}" r="${r}" fill="#fff" stroke="#e79ac0" stroke-width="1.5"/>`; });
      return s + kern(500, 300, 50, 3);
    },
    pts: [['Zellmembran', 322, 308, 'l', 300, 'grenzt die Zelle ab und regelt, welche Stoffe hinein- und hinausgelangen'],
      ['Zellkern', 530, 322, 'r', 230, 'enthält die Erbinformation und steuert die Zelle'],
      ['Zellplasma', 600, 400, 'r', 400, 'füllt die Zelle aus; in ihm laufen viele Stoffwechselvorgänge ab']] },
  bluete: { titel: 'Blüte (Längsschnitt)', W: 1000, H: 660, unter: 'Blüte im Längsschnitt (Schema)',
    zeichne: () => {
      const halb = '<path d="M 452 505 C 380 500 282 400 292 262 C 360 282 432 400 464 500 Z" fill="#f9a8d4" stroke="#be185d" stroke-width="2.5"/>'
        + '<path d="M 470 505 Q 440 420 432 336" fill="none" stroke="#a16207" stroke-width="4"/><ellipse cx="432" cy="322" rx="9" ry="16" fill="#facc15" stroke="#a16207" stroke-width="2"/>'
        + '<path d="M 482 505 Q 468 432 460 366" fill="none" stroke="#a16207" stroke-width="4"/><ellipse cx="460" cy="352" rx="9" ry="16" fill="#facc15" stroke="#a16207" stroke-width="2"/>'
        + '<path d="M 446 512 Q 400 518 358 560 Q 412 556 452 530 Z" fill="#16a34a" stroke="#14532d" stroke-width="2"/>';
      return halb + `<g transform="translate(1000 0) scale(-1 1)">${halb}</g>`
        + '<rect x="492" y="528" width="16" height="102" fill="#4d7c0f"/>'
        + '<path d="M 438 500 Q 500 550 562 500 Z" fill="#65a30d" stroke="#3f6212" stroke-width="2"/>'
        + '<ellipse cx="500" cy="462" rx="36" ry="44" fill="#86efac" stroke="#166534" stroke-width="3"/>'
        + '<ellipse cx="490" cy="456" rx="6" ry="9" fill="#fefce8" stroke="#166534" stroke-width="1.5"/><ellipse cx="510" cy="472" rx="6" ry="9" fill="#fefce8" stroke="#166534" stroke-width="1.5"/>'
        + '<rect x="494" y="302" width="12" height="120" fill="#bbf7d0" stroke="#166534" stroke-width="2"/>'
        + '<ellipse cx="500" cy="294" rx="22" ry="11" fill="#a3e635" stroke="#3f6212" stroke-width="2.5"/>';
    },
    pts: [['Narbe', 480, 292, 'l', 190, 'fängt den Pollen auf (klebrig)'],
      ['Griffel', 494, 370, 'l', 300, 'verbindet Narbe und Fruchtknoten; der Pollenschlauch wächst hindurch'],
      ['Fruchtknoten', 466, 465, 'l', 420, 'enthält die Samenanlagen; wird nach der Befruchtung zur Frucht'],
      ['Kelchblatt', 392, 540, 'l', 550, 'schützt die Blüte, solange sie noch eine Knospe ist'],
      ['Kronblatt', 670, 340, 'r', 250, 'lockt mit Farbe und Duft Insekten an'],
      ['Staubblatt', 555, 419, 'r', 400, 'bildet im Staubbeutel den Pollen']] },
  auge: { titel: 'Auge (Längsschnitt)', W: 1000, H: 560, unter: 'Auge im Längsschnitt (Schema, Licht fällt von links ein)',
    zeichne: () => {
      const cx = 500, cy = 300, R = 180, P = (r, g) => kreisPkt(cx, cy, r, g);
      let s = `<circle cx="${cx}" cy="${cy}" r="${R - 6}" fill="#f0f9ff"/>`;
      s += `<path d="M ${pk(P(R, 210))} A ${R} ${R} 0 1 1 ${pk(P(R, 150))}" fill="none" stroke="#64748b" stroke-width="10"/>`;
      s += `<path d="M ${pk(P(R - 8, 212))} A ${R - 8} ${R - 8} 0 1 1 ${pk(P(R - 8, 148))}" fill="none" stroke="#9f1239" stroke-width="3"/>`;
      s += `<path d="M ${pk(P(R - 13, 222))} A ${R - 13} ${R - 13} 0 1 1 ${pk(P(R - 13, 138))}" fill="none" stroke="#f97316" stroke-width="6"/>`;
      /* Sehnerv: zieht vom blinden Fleck durch die Augenwand nach hinten */
      s += `<path d="M ${pk(P(R - 13, 11))} L ${pk(P(R + 6, 9))} L 760 328 L 760 372 L ${pk(P(R + 6, 21))} L ${pk(P(R - 13, 19))} Z" fill="#fde047" stroke="#a16207" stroke-width="2"/>`;
      const bf = P(R - 13, 15); s += `<circle cx="${f(bf[0])}" cy="${f(bf[1])}" r="8" fill="#fef08a" stroke="#a16207" stroke-width="1.5"/>`;
      /* gelber Fleck: auf der optischen Achse, gegenüber der Pupille (ca. 15° neben dem blinden Fleck) */
      const gf = P(R - 13, 0); s += `<ellipse cx="${f(gf[0])}" cy="${f(gf[1])}" rx="5" ry="11" fill="#facc15" stroke="#a16207" stroke-width="1.5"/>`;
      s += '<path d="M 344 210 Q 248 300 344 390 L 358 390 L 358 210 Z" fill="#e0f2fe"/><path d="M 344 210 Q 248 300 344 390" fill="none" stroke="#0284c7" stroke-width="5"/>';
      s += '<rect x="352" y="212" width="12" height="60" fill="#92400e"/><rect x="352" y="328" width="12" height="60" fill="#92400e"/>';
      s += '<ellipse cx="376" cy="219" rx="11" ry="7" fill="#be123c"/><ellipse cx="376" cy="381" rx="11" ry="7" fill="#be123c"/>';
      s += ln(380, 224, 388, 248, '#94a3b8', 1.5) + ln(372, 225, 382, 251, '#94a3b8', 1.5) + ln(380, 376, 388, 352, '#94a3b8', 1.5) + ln(372, 375, 382, 349, '#94a3b8', 1.5);
      s += '<ellipse cx="392" cy="300" rx="22" ry="54" fill="#fde68a" fill-opacity=".85" stroke="#b45309" stroke-width="2.5"/>';
      return s;
    },
    pts: [['Ziliarmuskel', 376, 219, 'l', 60, 'Ringmuskel; verändert über die Linsenbänder die Form der Linse (nah oder fern sehen)'],
      ['Iris', 358, 240, 'l', 140, 'regelt mit der Pupille, wie viel Licht ins Auge fällt'],
      ['Hornhaut', 304, 264, 'l', 225, 'schützt das Auge vorn und bricht das Licht'],
      ['Pupille', 358, 300, 'l', 320, 'Öffnung in der Iris, durch die das Licht ins Auge fällt'],
      ['Linse', 395, 345, 'l', 430, 'bricht das Licht und stellt das Bild scharf (nah oder fern)'],
      ['Lederhaut', 585, 141, 'r', 50, 'feste, weiße Außenhaut; schützt das Auge'],
      ['Aderhaut', 628, 185, 'r', 115, 'versorgt die Netzhaut mit Blut (Sauerstoff und Nährstoffe)'],
      ['Netzhaut', 653, 232, 'r', 180, 'Lichtsinneszellen wandeln Licht in Signale um'],
      ['Glaskörper', 560, 262, 'r', 245, 'durchsichtige, gallertartige Masse; füllt das Auge aus und hält es in Form'],
      ['gelber Fleck', 667, 300, 'r', 310, 'Stelle des schärfsten Sehens – hier liegen besonders viele Zapfen'],
      ['Sehnerv', 735, 352, 'r', 375, 'leitet die Signale der Netzhaut zum Gehirn'],
      ['blinder Fleck', 661, 343, 'r', 440, 'Austritt des Sehnervs – keine Lichtsinneszellen, hier sieht man nichts']] },
  mikroskop: { titel: 'Mikroskop', W: 1000, H: 700, unter: 'Lichtmikroskop (Schema, Seitenansicht)',
    zeichne: () => '<path d="M 330 640 L 650 640 Q 662 640 660 626 L 650 590 L 340 590 L 320 626 Q 318 640 330 640 Z" fill="#334155"/>'
      + rc(420, 562, 60, 28, 'none', '#475569', 0, 'rx="4"') + '<circle cx="450" cy="556" r="14" fill="#fde047" stroke="#ca8a04" stroke-width="2"/>'
      + ln(450, 536, 450, 466, '#facc15', 3, 'stroke-dasharray="6 6"')
      + '<path d="M 588 590 L 648 590 C 690 470 690 300 640 190 L 584 190 C 628 300 628 470 588 590 Z" fill="#475569"/>'
      + rc(470, 200, 130, 38, 'none', '#475569', 0, 'rx="6"')
      + rc(428, 130, 44, 170, '#334155', '#e2e8f0', 3) + rc(434, 78, 32, 52, '#334155', '#cbd5e1', 3) + '<ellipse cx="450" cy="78" rx="16" ry="5" fill="#bae6fd" stroke="#334155" stroke-width="2"/>'
      + '<path d="M 420 300 L 480 300 L 495 322 L 405 322 Z" fill="#64748b"/>'
      + rc(440, 322, 20, 58, '#334155', '#94a3b8', 2) + rc(443, 380, 14, 8, 'none', '#334155', 0)
      + '<rect x="404" y="320" width="16" height="40" fill="#94a3b8" stroke="#334155" stroke-width="2" transform="rotate(28 412 322)"/>'
      + '<rect x="480" y="320" width="16" height="40" fill="#94a3b8" stroke="#334155" stroke-width="2" transform="rotate(-28 488 322)"/>'
      + rc(340, 420, 280, 18, 'none', '#1e293b', 0, 'rx="3"') + rc(400, 411, 100, 9, '#0284c7', '#e0f2fe', 1.5) + ln(372, 418, 402, 412, '#94a3b8', 3) + ln(528, 418, 498, 412, '#94a3b8', 3)
      + rc(410, 446, 80, 12, 'none', '#64748b', 0, 'rx="3"') + ln(490, 452, 516, 462, '#64748b', 4)
      + '<circle cx="650" cy="430" r="34" fill="#94a3b8" stroke="#334155" stroke-width="3"/><circle cx="650" cy="430" r="15" fill="#cbd5e1" stroke="#334155" stroke-width="3"/>',
    pts: [['Okular', 466, 100, 'r', 90, 'Linse, durch die man schaut; vergrößert das Bild noch einmal (z. B. 10-fach)'],
      ['Tubus', 472, 170, 'r', 190, 'Rohr, das Okular und Objektiv verbindet'],
      ['Grobtrieb', 676, 414, 'r', 340, 'verändert den Abstand stark – zum groben Scharfstellen'],
      ['Feintrieb', 652, 436, 'r', 460, 'verändert den Abstand nur wenig – zum feinen Scharfstellen'],
      ['Objektiv', 440, 352, 'l', 330, 'Linse dicht über dem Präparat; vergrößert zuerst (z. B. 4-, 10-, 40-fach)'],
      ['Objekttisch', 350, 429, 'l', 430, 'Auflage für den Objektträger mit dem Präparat'],
      ['Blende', 412, 452, 'l', 520, 'regelt, wie viel Licht durch das Präparat fällt (Helligkeit, Kontrast)'],
      ['Lichtquelle', 436, 556, 'l', 620, 'beleuchtet das Präparat von unten']] },
  herz: { titel: 'Herz', W: 1000, H: 812, unter: 'Herz von vorn, aufgeschnitten · blau: sauerstoffarmes Blut · rot: sauerstoffreiches Blut',
    zeichne() {
      // Frontalschnitt von vorn (rechte Herzhälfte im Bild links). Hinten → vorn: Lungengefäße rechts, Aorta, Herzmuskel mit vier Räumen, Lungenarterie, Klappen.
      const B = ['#22397f', '#4a6bd0', '#9db4f5'], R = ['#8f1414', '#d5332e', '#ff9d92'], MU = '#6d1720';
      const p = (d, fill, st, w, x = '') => `<path d="${d}" fill="${fill}" stroke="${st || 'none'}" stroke-width="${w || 0}" stroke-linejoin="round" stroke-linecap="round" ${x}/>`;
      const st = (d, c, w, o = 1) => `<path d="${d}" fill="none" stroke="${c}" stroke-width="${f(w)}" stroke-opacity="${o}"/>`, rohr = (d, w, F) => st(d, F[0], w + 5) + st(d, F[1], w) + st(d, F[2], w * .34, .38) + st(d, '#fff', w * .1, .28);
      const ende = (x, y, rx, ry, w, F) => `<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" transform="rotate(${w} ${x} ${y})" fill="${F[0]}" stroke="${F[2]}" stroke-width="2.5"/>`;
      const verlauf = (id, x, y, r, a, b, c) => `<radialGradient id="${id}" gradientUnits="userSpaceOnUse" cx="${x}" cy="${y}" r="${r}"><stop offset="0" stop-color="${a}"/><stop offset=".6" stop-color="${b}"/><stop offset="1" stop-color="${c}"/></radialGradient>`;
      let s = '<defs>' + verlauf('hzM', 470, 440, 330, '#d9777a', '#bf4a50', '#8d2430') + verlauf('hzRA', 350, 360, 150, '#8ea8f0', '#5575d6', '#34509f') + verlauf('hzRV', 415, 520, 210, '#8ea8f0', '#5575d6', '#2f4a98') + verlauf('hzLA', 625, 350, 120, '#ff9288', '#e2504a', '#a92323') + verlauf('hzLV', 590, 520, 200, '#ff9288', '#df4a45', '#a01d20')
        + '<linearGradient id="hzK" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fffaf0"/><stop offset="1" stop-color="#ecd6ac"/></linearGradient></defs>';
      // hinter dem Herzen: rechte Lungenarterie, rechte Lungenvenen, absteigende Aorta, untere Hohlvene
      s += rohr('M 264 217 C 340 206 420 200 520 206', 40, B) + ende(264, 217, 8, 22, -8, B);
      s += rohr('M 252 284 C 290 284 320 292 360 306', 22, R) + ende(252, 284, 5, 13, 0, R) + rohr('M 248 330 C 285 330 320 336 360 346', 22, R) + ende(248, 330, 5, 13, 0, R);
      s += rohr('M 668 170 C 676 230 672 300 660 380', 44, R);
      s += rohr('M 346 736 C 344 690 340 590 352 480', 50, B) + ende(346, 736, 27, 8, 0, B);
      // Körpervene von oben, dann Aorta mit Bogen und drei Abgängen
      const obv = 'M 352 34 C 350 110 356 200 366 330';
      s += rohr('M 486 100 C 474 74 462 50 452 24', 24, R) + ende(452, 24, 14, 5, -20, R) + rohr('M 552 76 C 550 54 550 36 550 14', 22, R) + ende(550, 14, 13, 5, 0, R) + rohr('M 610 92 C 618 70 628 46 638 24', 22, R) + ende(638, 24, 13, 5, 20, R);
      s += rohr('M 550 430 C 520 372 462 318 450 236 C 440 156 490 96 556 92 C 620 90 660 122 668 176', 62, R);
      s += rohr(obv, 50, B) + ende(352, 34, 27, 8, 0, B);
      // Herzmuskel
      const MUSKEL = 'M 350 292 C 298 298 268 376 280 452 C 288 560 372 660 474 706 C 536 734 588 754 620 746 C 684 694 732 594 726 484 C 724 412 718 334 674 298 C 646 278 606 280 580 304 C 566 330 560 350 548 372 L 440 372 C 432 332 424 306 404 298 C 388 292 368 290 350 292 Z';
      s += p(MUSKEL, 'url(#hzM)', MU, 4);
      // feine Muskelfasern an der Schnittfläche der Kammern
      ['M 300 520 C 330 600 410 668 500 706', 'M 712 500 C 714 590 676 672 626 726', 'M 698 500 C 698 580 668 650 630 700', 'M 502 480 C 500 560 530 640 580 708', 'M 514 500 C 516 570 544 640 590 700'].forEach(d => { s += p(d, 'none', '#7d1f2a', 1.6, 'stroke-opacity=".32"'); });
      // Innenräume
      const RA = 'M 342 306 C 304 318 288 390 304 452 Q 308 478 322 484 L 424 462 C 434 420 436 356 418 322 C 402 304 366 300 342 306 Z';
      const RV = 'M 320 488 C 336 570 420 650 536 702 C 498 646 468 580 474 506 C 478 466 500 446 500 388 L 442 388 L 440 440 Q 436 462 424 464 Z';
      const LA = 'M 588 440 C 578 392 578 326 620 310 C 682 300 698 376 668 452 Z';
      const LV = 'M 520 408 L 520 470 C 526 560 566 640 614 694 C 652 640 676 560 670 458 L 588 444 L 580 408 Z';
      s += p(RA, 'url(#hzRA)', MU, 2.5) + p(RV, 'url(#hzRV)', MU, 2.5) + p(LA, 'url(#hzLA)', MU, 2.5) + p(LV, 'url(#hzLV)', MU, 2.5);
      s += p('M 326 486 L 422 464', 'none', '#5575d6', 6) + p('M 592 444 L 665 456', 'none', '#df4a45', 6);
      // Mündungen: Hohlvenen in den rechten, Lungenvenen in den linken Vorhof
      s += `<ellipse cx="366" cy="318" rx="27" ry="11" fill="#2b4391" stroke="#9db4f5" stroke-width="2"/><ellipse cx="342" cy="436" rx="22" ry="15" fill="#2b4391" stroke="#9db4f5" stroke-width="2" transform="rotate(-10 342 436)"/>`;
      s += rohr('M 756 295 C 736 300 706 316 676 338', 24, R) + ende(756, 295, 5, 14, -14, R) + rohr('M 758 357 C 740 358 712 366 680 382', 24, R) + ende(758, 357, 5, 14, -5, R);
      s += '<ellipse cx="670" cy="342" rx="8" ry="13" fill="#8f1414" transform="rotate(-30 670 342)"/><ellipse cx="673" cy="386" rx="8" ry="13" fill="#8f1414" transform="rotate(-18 673 386)"/>';
      // Papillarmuskeln und Balken der Kammerwand
      const zapfen = (x1, y1, x2, y2, sx, sy) => p(`M ${x1} ${y1} Q ${(x1 + sx) / 2 - 3} ${(y1 + sy) / 2} ${sx} ${sy} Q ${(x2 + sx) / 2 + 3} ${(y2 + sy) / 2} ${x2} ${y2} Z`, '#c9565b', MU, 1.8);
      s += zapfen(352, 568, 386, 606, 372, 540) + zapfen(486, 592, 476, 552, 446, 546) + zapfen(534, 566, 552, 618, 566, 548) + zapfen(660, 590, 642, 640, 630, 556);
      s += p('M 400 616 C 420 606 446 616 470 640 M 424 634 C 446 630 470 642 494 666', 'none', '#7f94dd', 2.5, 'stroke-opacity=".75"') + p('M 582 640 C 596 632 618 632 640 622 M 594 660 C 606 654 616 654 626 652', 'none', '#ffb0a8', 2.5, 'stroke-opacity=".6"');
      // Segelklappen mit Sehnenfäden (offen: Blut strömt in die Kammern)
      const faden = (x, y, X, Y) => [-7, 0, 6].map(d => p(`M ${x + d * .5} ${y + d * .4} L ${X + d * .25} ${Y}`, 'none', '#fff6e2', 1.7)).join('');
      s += faden(350, 520, 372, 542) + faden(410, 512, 446, 548) + faden(598, 508, 566, 550) + faden(650, 512, 630, 558);
      s += p('M 318 484 C 332 488 342 502 354 526 C 340 524 324 512 318 484 Z M 428 460 C 418 474 414 490 406 518 C 420 508 432 490 428 460 Z M 584 440 C 594 456 594 480 594 512 C 606 494 606 466 592 442 Z M 672 454 C 664 468 658 490 654 518 C 642 500 648 470 664 452 Z', 'url(#hzK)', '#8a6a3a', 1.8);
      // Lungenarterie: vor der Aorta nach oben, dann nach links
      s += rohr('M 550 412 C 538 372 470 318 451 244', 62, R); /* Aortenwurzel: kommt sichtbar aus der linken Kammer */
      s += rohr('M 471 390 C 470 320 484 236 540 206 C 600 178 670 186 738 202', 56, B) + ende(738, 202, 9, 30, 13, B);
      // Taschenklappen am Ausgang der Kammern
      const tasche = (x, y, b) => p(`M ${x} ${y - 12} C ${x} ${y + 12} ${x + b * .3} ${y + 16} ${x + b * .48} ${y - 6} C ${x + b * .3} ${y + 2} ${x + b * .12} ${y} ${x} ${y - 12} Z M ${x + b} ${y - 12} C ${x + b} ${y + 12} ${x + b * .7} ${y + 16} ${x + b * .52} ${y - 6} C ${x + b * .7} ${y + 2} ${x + b * .88} ${y} ${x + b} ${y - 12} Z`, 'url(#hzK)', '#8a6a3a', 1.8);
      s += tasche(443, 386, 56) + tasche(521, 416, 58);
      // Herzkranzgefäße, im Fett der Herzkranzfurche angeschnitten
      [[291, 482], [708, 452]].forEach(([x, y]) => { s += `<ellipse cx="${x}" cy="${y}" rx="11" ry="17" fill="#f3d37a" stroke="#a9812f" stroke-width="1.5"/><circle cx="${x}" cy="${y - 6}" r="4.8" fill="#d5332e" stroke="#8f1414" stroke-width="1.5"/><circle cx="${x}" cy="${y + 6}" r="4.8" fill="#4a6bd0" stroke="#22397f" stroke-width="1.5"/>`; });
      // Fließrichtung
      const pfeil = (x1, y1, x2, y2) => { const w = Math.atan2(y2 - y1, x2 - x1), a = 13; return p(`M ${x1} ${y1} L ${f(x2 - 8 * Math.cos(w))} ${f(y2 - 8 * Math.sin(w))}`, 'none', '#fff', 5, 'stroke-opacity=".92"') + `<path d="M ${x2} ${y2} L ${f(x2 - a * Math.cos(w - .55))} ${f(y2 - a * Math.sin(w - .55))} L ${f(x2 - a * Math.cos(w + .55))} ${f(y2 - a * Math.sin(w + .55))} Z" fill="#fff" fill-opacity=".92"/>`; };
      s += pfeil(354, 120, 357, 172) + pfeil(344, 700, 342, 650) + pfeil(372, 440, 378, 500) + pfeil(462, 480, 470, 428) + pfeil(474, 330, 484, 282) + pfeil(620, 190, 676, 191) + pfeil(306, 212, 274, 216);
      s += pfeil(738, 301, 708, 316) + pfeil(740, 358, 708, 367) + pfeil(622, 410, 624, 470) + pfeil(556, 500, 550, 446) + pfeil(444, 212, 450, 166) + pfeil(604, 100, 642, 128);
      s += tx(330, 768, '← rechte Körperseite', '#475569', 18, 'middle', 'font-weight="600"') + tx(690, 768, 'linke Körperseite →', '#475569', 18, 'middle', 'font-weight="600"');
      return s;
    },
    pts: [['obere Hohlvene', 353, 84, 'l', 60, 'bringt sauerstoffarmes Blut aus Kopf und Armen zum rechten Vorhof'],
      ['Lungenarterie', 292, 224, 'l', 140, 'führt sauerstoffarmes Blut von der rechten Kammer zur Lunge'],
      ['rechter Vorhof', 326, 386, 'l', 230, 'nimmt sauerstoffarmes Blut aus dem Körper auf'],
      ['Segelklappe', 333, 504, 'l', 330, 'verhindert, dass Blut aus der Kammer in den Vorhof zurückfließt'],
      ['rechte Kammer', 400, 572, 'l', 430, 'pumpt sauerstoffarmes Blut in die Lunge'],
      ['untere Hohlvene', 338, 672, 'l', 560, 'bringt sauerstoffarmes Blut aus dem Unterkörper zum rechten Vorhof'],
      ['Aorta', 640, 122, 'r', 50, 'führt sauerstoffreiches Blut von der linken Kammer in den Körper'],
      ['Taschenklappe', 566, 420, 'r', 150, 'verhindert, dass Blut aus der Arterie in die Kammer zurückfließt'],
      ['Lungenvene', 748, 296, 'r', 255, 'bringt sauerstoffreiches Blut von der Lunge zum linken Vorhof'],
      ['linker Vorhof', 640, 384, 'r', 350, 'nimmt sauerstoffreiches Blut aus der Lunge auf'],
      ['linke Kammer', 612, 580, 'r', 470, 'pumpt sauerstoffreiches Blut in den ganzen Körper (dickste Muskelwand)']] }
};

function bildGen(id, d) {
  const b = BILD[id], W0 = b.W, H0 = b.H, mod = d.beschr || 'nummern', leg = d.legende || 'aus';
  let s = b.zeichne();
  b.pts.forEach(([n, px, py, seite, ay], i) => {
    const bx = seite === 'l' ? 10 : W0 - 10 - LBW, ex = seite === 'l' ? bx + LBW : bx, links = seite === 'l';
    s += ln(px, py, ex, ay, '#1e293b', 2) + `<circle cx="${f(px)}" cy="${f(py)}" r="4.5" fill="#1e293b"/>`;
    s += rc(bx, ay - LBH / 2, LBW, LBH, '#64748b', '#ffffff', 2, `rx="10"${mod === 'begriffe' ? '' : ' stroke-dasharray="8 6"'}`);
    if (mod === 'nummern' || mod === 'beides') { const nx = links ? bx + LBW - 22 : bx + 22; s += `<circle cx="${f(nx)}" cy="${f(ay)}" r="15" fill="#334155"/>` + tx(nx, ay + 1, String(i + 1), '#fff', 17, 'middle', 'font-weight="700"'); }
    if (mod === 'begriffe' || mod === 'beides') { const fs = Math.min(22, (LBW - (mod === 'beides' ? 54 : 20)) / Math.max(1, mess(n, 22, true)) * 22);
      s += tx(links ? bx + LBW - (mod === 'beides' ? 44 : 10) : bx + (mod === 'beides' ? 44 : 10), ay, n, '#1e293b', f(fs), links ? 'end' : 'start', 'font-weight="700"'); }
  });
  if (b.unter) s += tx(W0 / 2, H0 - 16, b.unter, '#64748b', 17, 'middle', 'font-style="italic"');
  // Legende rechts daneben
  let W = W0, H = H0, lg = '';
  if (leg !== 'aus') {
    const LW = leg === 'funktion' ? 600 : 330, x0 = W0 + 10, fs = 20, lh = 26;
    let y = 24; lg += tx(x0 + 16, y + 6, leg === 'wort' ? 'Wortspeicher' : leg === 'funktion' ? 'Begriffe und Funktionen' : 'Legende', '#1e293b', 23, 'start', 'font-weight="700"'); y += 40;
    const liste = leg === 'wort' ? b.pts.map(p => p[0]).sort((a, c) => a.localeCompare(c, 'de')).map(n => [null, n, '']) : b.pts.map((p, i) => [mod === 'nummern' || mod === 'beides' ? i + 1 : null, p[0], leg === 'funktion' ? p[5] : '']);
    liste.forEach(([nr, n, fn]) => {
      const xt = x0 + (nr ? 54 : 18);
      if (nr) lg += `<circle cx="${x0 + 30}" cy="${f(y + 12)}" r="13" fill="#334155"/>` + tx(x0 + 30, y + 13, String(nr), '#fff', 15, 'middle', 'font-weight="700"');
      lg += tx(xt, y + 12, n, '#1e293b', fs, 'start', 'font-weight="700"'); y += lh;
      if (fn) { umbruch(fn, 18, LW - 70).forEach(z => { lg += tx(xt, y + 10, z, '#475569', 18, 'start'); y += 23; }); y += 6; }
      y += 6;
    });
    W = W0 + LW + 20; H = Math.max(H0, y + 20);
    lg = rc(W0 + 10, 4, LW, y + 6, '#cbd5e1', '#f8fafc', 2, 'rx="14"') + lg;
  }
  const hg = rc(1, 1, W0 - 2, H0 - 2, '#cbd5e1', '#ffffff', 2, 'rx="16"');
  return { svg: doc(W, H, hg + s + lg), w: W, h: H };
}
const F_BESCHR = [
  { k: 'beschr', l: 'Beschriftung', typ: 'auswahl', opts: [['nummern', 'Nummern (Begriffe verdeckt)'], ['begriffe', 'Begriffe zeigen'], ['beides', 'Nummern und Begriffe'], ['leer', 'leere Kästchen zum Beschriften']] },
  { k: 'legende', l: 'Legende daneben', typ: 'auswahl', opts: [['aus', 'keine'], ['nummern', 'Nummern mit Begriffen'], ['wort', 'Wortspeicher (ohne Nummern, alphabetisch)'], ['funktion', 'Begriffe mit Funktion']] }
];
T.BESCHRIFTUNG = { BILD, bildGen, F_BESCHR, LBW, LBH }; /* für skelettbilder.js (gleiche Kästchen, Legende, Nummern) */
[['pflanzenzelle', 'bio_pflanzenzelle'], ['tierzelle', 'bio_tierzelle'], ['bluete', 'bio_bluete'], ['auge', 'bio_auge'], ['mikroskop', 'bio_mikroskop'], ['herz', 'bio_herz']].forEach(([id, key]) => {
  B[key] = { name: BILD[id].titel + ' (beschriften)', gruppe: 'NaWi', def: { beschr: 'leer', legende: 'aus' }, felder: F_BESCHR, gen: d => bildGen(id, d) };
});

// =====================================================================
// Teilchenmodell: Kugelbild eines Stoffs im Gefäß (Anordnung aus einer Zahl erzeugt – „Anordnung“ ändern = neue Verteilung)
// =====================================================================
const KB = ['#3b82f6', '#1e3a8a'], KR = ['#ef4444', '#7f1d1d'], KG = ['#a3a3a3', '#404040'];
const TART = [['fest', 'fest', 'fest'], ['fluessig', 'flüssig', 'flüssig'], ['gas', 'gasförmig', 'gasförmig'], ['gasgemisch', 'Gasgemisch (zwei Gase)', 'Gasgemisch'], ['loesung', 'Lösung (z. B. Zuckerwasser)', 'Lösung'], ['ungeloest', 'Zucker in Wasser, noch nicht gelöst', 'Zucker, noch ungelöst'], ['sandwasser', 'Sand in Wasser (Gemenge)', 'Sand in Wasser'], ['leer', 'leeres Gefäß (selbst zeichnen)', '']];
function teilchenPos(art, n, rnd) {
  const r = 13, xa = 20 + r, xb = 250 - r, yb = 260 - r, out = [];
  if (art === 'fest') { const sp = 8, rows = Math.ceil(n / sp); for (let i = 0; i < n; i++) { const c = i % sp, z = Math.floor(i / sp); out.push([xa + 4 + c * 26.5, yb - z * 26.5]); } void rows; return out; }
  if (art === 'gas') { for (let t = 0; out.length < n && t < 5000; t++) { const p = [xa + rnd() * (xb - xa), 44 + rnd() * (yb - 44)]; if (out.every(q => Math.hypot(q[0] - p[0], q[1] - p[1]) > 48)) out.push(p); } return out; }
  /* flüssig: dicht, aber ungeordnet – versetzte Reihen mit leichtem Zittern und einzelnen Lücken */
  let lueck = 0;
  for (let z = 0; z < 10 && out.length < n; z++) {
    const reihe = []; for (let x = xa + (z % 2 ? 13 : 0); x <= xb; x += 27) reihe.push([x, yb - z * 23.5]);
    const rest = n - out.length;
    let nimm = rest >= reihe.length ? reihe.filter(() => !(z > 0 && lueck < 3 && rnd() < 0.12 && ++lueck)) : reihe.map(p => [rnd(), p]).sort((a, b) => a[0] - b[0]).slice(0, rest).map(e => e[1]);
    nimm.forEach(p => out.push([p[0] + (rnd() - 0.5) * 5, p[1] + (rnd() - 0.5) * 4]));
  }
  return out;
}
function teilchenGen(d) {
  const W = 270, H = d.text ? 320 : 286, rnd = zufall(d.anordnung || 1), art = d.art, ball = (x, y, c) => `<circle cx="${f(x)}" cy="${f(y)}" r="13" fill="${c[0]}" stroke="${c[1]}" stroke-width="2"/><circle cx="${f(x - 4)}" cy="${f(y - 4)}" r="3.5" fill="#fff" fill-opacity=".55"/>`;
  let s = rc(1, 1, W - 2, H - 2, '#cbd5e1', '#ffffff', 2, 'rx="14"');
  if (art === 'gas' || art === 'gasgemisch') s += rc(18, 24, 234, 240, 'none', '#f8fafc', 0);
  const n = Math.max(1, Math.min(60, +d.anzahl || ({ fest: 32, fluessig: 30, gas: 10, gasgemisch: 12, loesung: 30, ungeloest: 30, sandwasser: 30, leer: 0 })[art] || 0));
  if (art === 'fest' || art === 'fluessig') teilchenPos(art, n, rnd).forEach(([x, y]) => { s += ball(x, y, KB); });
  else if (art === 'gas' || art === 'gasgemisch') teilchenPos('gas', n, rnd).forEach(([x, y], i) => {
    let a = rnd() * Math.PI * 2; for (let v = 0; v < 12; v++) { const ex = x - Math.cos(a) * 32, ey = y - Math.sin(a) * 32; if (ex > 22 && ex < 248 && ey > 26 && ey < 258) break; a += Math.PI / 6; } s += ln(x - Math.cos(a) * 18, y - Math.sin(a) * 18, x - Math.cos(a) * 30, y - Math.sin(a) * 30, '#94a3b8', 2.5) + ball(x, y, art === 'gasgemisch' && i % 2 ? KR : KB); });
  else if (art === 'loesung') { /* gelöste Teilchen gleichmäßig zwischen den Wasserteilchen verteilt */
    const P = teilchenPos('fluessig', n, rnd), rot = [], idx = P.map((_, i) => i).sort(() => rnd() - 0.5);
    for (const i of idx) { if (rot.length >= Math.round(n / 5)) break; if (rot.every(j => Math.hypot(P[i][0] - P[j][0], P[i][1] - P[j][1]) > 60)) rot.push(i); }
    P.forEach(([x, y], i) => { s += ball(x, y, rot.includes(i) ? KR : KB); });
  } else if (art === 'ungeloest' || art === 'sandwasser') { /* Kristall bzw. Sandkorn als geordneter Block am Boden, Wasser drumherum */
    const blk = []; for (let z = 0; z < 2; z++) for (let c = 0; c < 3; c++) blk.push([46 + c * 26.5, 247 - z * 26.5]);
    teilchenPos('fluessig', n, rnd).filter(([x, y]) => !(x < 46 + 3 * 26.5 && y > 247 - 2 * 26.5 - 6)).forEach(([x, y]) => { s += ball(x, y, KB); });
    blk.forEach(([x, y]) => { s += ball(x, y, art === 'ungeloest' ? KR : KG); });
  }
  s += `<path d="M 16 22 L 16 264 L 254 264 L 254 22" fill="none" stroke="#475569" stroke-width="4" stroke-linejoin="round"/>`;
  if (d.text) s += tx(W / 2, 294, (TART.find(t => t[0] === art) || ['', '', ''])[2], '#1e293b', 20, 'middle', 'font-weight="700"');
  return { svg: doc(W, H, s), w: W, h: H };
}
B.nawi_teilchen = { name: 'Teilchenmodell-Bild', gruppe: 'NaWi', def: { art: 'fest', anordnung: 1, anzahl: 0, text: false },
  felder: [{ k: 'art', l: 'Was zeigt das Bild?', typ: 'auswahl', opts: TART }, { k: 'text', l: 'Bezeichnung darunter zeigen', typ: 'check' },
    { k: 'anordnung', l: 'Anordnung (andere Zahl = andere zufällige Verteilung)', typ: 'zahl', min: 1, max: 999 }, { k: 'anzahl', l: 'Anzahl der Teilchen (0 = passende Anzahl)', typ: 'zahl', min: 0, max: 60 }],
  gen: d => teilchenGen(d) };

// =====================================================================
// Energieflussdiagramm (KC-Sprache: „thermische Energie“, nie „Wärmeenergie“). Pfeilbreite = Anteil.
// =====================================================================
const GERAETE = [ // Wirkungsgrade als typische Schätzwerte
  ['gluehlampe', 'Glühlampe', 'elektrische Energie', 'Strahlungsenergie (Licht)', 5], ['led', 'LED-Lampe', 'elektrische Energie', 'Strahlungsenergie (Licht)', 30],
  ['wasserkocher', 'Wasserkocher', 'elektrische Energie', 'thermische Energie des Wassers', 90], ['motor', 'Elektromotor', 'elektrische Energie', 'Bewegungsenergie', 80],
  ['solar', 'Solarzelle', 'Strahlungsenergie (Licht)', 'elektrische Energie', 20], ['auto', 'Automotor (Benzin)', 'chemische Energie', 'Bewegungsenergie', 25],
  ['mensch', 'Muskeln beim Radfahren', 'chemische Energie', 'Bewegungsenergie', 25], ['kohle', 'Kohlekraftwerk', 'chemische Energie', 'elektrische Energie', 40],
  ['dynamo', 'Fahrraddynamo', 'Bewegungsenergie', 'elektrische Energie', 60]];
function flussGen(d) {
  const g = GERAETE.find(x => x[0] === d.geraet), ein = g ? g[2] : d.ein, wand = g ? g[1] : d.wandler, nutz = g ? g[3] : d.nutz;
  const p = T.clamp(g ? g[4] : +d.prozent || 0, 0, 100), leer = d.leer, BW = 250, BH = 100, GAP = 90, y0 = 46, cy = y0 + BH / 2, T0 = 70, W = 3 * BW + 2 * GAP + 20, H = 500;
  const t1 = Math.max(5, T0 * p / 100), t2 = Math.max(5, T0 * (100 - p) / 100), xW = BW + GAP, xE = 2 * (BW + GAP), xU = xW, yU = 340, mx = xW + BW / 2;
  const kasten = (x, y, t, art) => {
    const farbe = art === 'w' ? ['#ea580c', '#fff7ed'] : art === 'u' ? ['#dc2626', '#fef2f2'] : ['#0284c7', '#f0f9ff'];
    let s = rc(x, y, BW, BH, farbe[0], farbe[1], 3, `rx="14"${leer && art !== 'w' ? ' stroke-dasharray="10 7"' : ''}`);
    if (leer && art !== 'w') return s;
    const zl = umbruch(t, 22, BW - 24, art === 'w'), lh = 27;
    return s + zl.map((z, i) => tx(x + BW / 2, y + BH / 2 + (i - (zl.length - 1) / 2) * lh, z, '#1e293b', 22, 'middle', art === 'w' ? 'font-weight="700"' : '')).join('');
  };
  const band = (x1, x2, yc, t) => { const hl = 22; return `<path d="M ${f(x1)} ${f(yc - t / 2)} L ${f(x2 - hl)} ${f(yc - t / 2)} L ${f(x2 - hl)} ${f(yc - t / 2 - 9)} L ${f(x2)} ${f(yc)} L ${f(x2 - hl)} ${f(yc + t / 2 + 9)} L ${f(x2 - hl)} ${f(yc + t / 2)} L ${f(x1)} ${f(yc + t / 2)} Z" fill="#fb923c" fill-opacity=".85" stroke="#c2410c" stroke-width="1.5"/>`; };
  const bandRunter = (xc, y1, y2, t) => { const hl = 22; return `<path d="M ${f(xc - t / 2)} ${f(y1)} L ${f(xc - t / 2)} ${f(y2 - hl)} L ${f(xc - t / 2 - 9)} ${f(y2 - hl)} L ${f(xc)} ${f(y2)} L ${f(xc + t / 2 + 9)} ${f(y2 - hl)} L ${f(xc + t / 2)} ${f(y2 - hl)} L ${f(xc + t / 2)} ${f(y1)} Z" fill="#fca5a5" fill-opacity=".9" stroke="#b91c1c" stroke-width="1.5"/>`; };
  let s = rc(1, 1, W - 2, H - 2, '#cbd5e1', '#ffffff', 2, 'rx="16"');
  s += band(10 + BW, 10 + xW, cy, T0) + band(10 + xW + BW, 10 + xE, cy, t1) + bandRunter(10 + mx, y0 + BH, yU, t2);
  s += kasten(10, y0, ein, 'e') + kasten(10 + xW, y0, wand, 'w') + kasten(10 + xE, y0, nutz, 'e') + kasten(10 + xU, yU, 'thermische Energie (Umgebung)', 'u');
  if (d.prozent_zeigen) s += tx(10 + BW + GAP / 2, cy - T0 / 2 - 28, '100 %', '#9a3412', 20, 'middle', 'font-weight="700"') + tx(10 + xW + BW + GAP / 2, cy - t1 / 2 - 28, p + ' %', '#9a3412', 20, 'middle', 'font-weight="700"')
    + tx(10 + mx + t2 / 2 + 18, (y0 + BH + yU) / 2, (100 - p) + ' %', '#b91c1c', 20, 'start', 'font-weight="700"');
  s += tx(10 + xE + BW / 2, y0 + BH + 26, 'genutzt', '#0369a1', 18, 'middle', 'font-style="italic"') + tx(10 + xU + BW / 2, yU + BH + 24, 'nicht genutzt – an die Umgebung abgegeben', '#b91c1c', 17, 'middle', 'font-style="italic"');
  return { svg: doc(W, H, s), w: W, h: H };
}
B.nawi_energiefluss = { name: 'Energieflussdiagramm', gruppe: 'NaWi', def: { geraet: 'gluehlampe', ein: 'elektrische Energie', wandler: 'Gerät', nutz: 'genutzte Energieform', prozent: 50, prozent_zeigen: false, leer: true },
  felder: [{ k: 'geraet', l: 'Gerät (typische Wirkungsgrade)', typ: 'auswahl', opts: GERAETE.map(g => [g[0], `${g[1]} (etwa ${g[4]} %)`]).concat([['eigen', 'eigenes Gerät (Felder unten)']]) },
    { k: 'prozent_zeigen', l: 'Anteile in % zeigen', typ: 'check' }, { k: 'leer', l: 'Energieformen leer lassen (zum Ausfüllen)', typ: 'check' },
    { k: 'ein', l: 'Eigenes Gerät: zugeführte Energieform', typ: 'text' }, { k: 'wandler', l: 'Eigenes Gerät: Name des Wandlers', typ: 'text' },
    { k: 'nutz', l: 'Eigenes Gerät: genutzte Energieform', typ: 'text' }, { k: 'prozent', l: 'Eigenes Gerät: genutzter Anteil in %', typ: 'zahl', min: 0, max: 100 }],
  gen: d => flussGen(d) };

T.PAKET3B = { BILD, bildGen, teilchenGen, flussGen }; /* für Tests */
})();
