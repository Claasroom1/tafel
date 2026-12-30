// Tafel-App 2 – neue Bedienung: Dock (unten/oben) oder Randleiste (links/rechts), Optionsleiste, Seiten, Einfügen mit Suche, Startseite.
// Wird VOR oberflaeche.js geladen und stellt nur T.bd bereit; auf die inneren Funktionen greift es über T.int zu.
'use strict';
(function () {
const $ = id => document.getElementById(id), h = (...a) => T.h(...a), S = T.S;
const bd = T.bd = {}, I = () => T.int;
const rand = () => !!T.opts.leisteSeite;

/* ---------- Symbole für die Leiste (ein Strich, eine Größe) ---------- */
const P = T.SYM; // symbole.js
bd.leistenSymbole = sv => ({ stift: sv(P.stift), feder: sv(P.feder), marker: sv(P.marker), hervor: sv(P.zeigen), radierer: sv(P.schwamm), auswahl: sv(P.auswahl), hand: sv(P.verschieben), form: sv(P.formen), text: sv(P.text),
  geodreieck: sv(P.geodreieck), einfuegen: sv(P.plus), classroom: sv(P.klasse), undo: sv(P.zurueck), redo: sv(P.vor), wischen: sv(P.besen), aufgaben: sv(P.rechnen), favoriten: sv(P.stern), links: sv(P.links), rechts: sv(P.rechts), plus: sv(P.plus) });
const sym = (n, cls) => h('span', { class: 'sy' + (cls ? ' ' + cls : ''), html: T.symSvg(n) });
bd.sym = sym;
/* Menü-Kachel: Symbol, fetter Titel, kurze Unterzeile (Präsentieren, Video) */
bd.kachel = (n, titel, unter, fn, cls) => h('button', { class: 'pm-k' + (cls ? ' ' + cls : ''), onclick: fn }, sym(n, 'pm-sy'), h('span', { class: 'pm-t' }, h('b', {}, titel), unter ? h('small', {}, unter) : ''));

/* ---------- Rahmen: Kopf links/rechts, Optionsleiste, Seiten ---------- */
let gebaut = false;
function rahmen() {
  if (gebaut) return; gebaut = true;
  addEventListener("scroll", () => { if (scrollX || scrollY) scrollTo(0, 0); if (document.body.scrollLeft || document.body.scrollTop) { document.body.scrollLeft = 0; document.body.scrollTop = 0; } }, { capture: true, passive: true }); /* nichts darf die Seite verschieben */
  const tb = $('topbar'), links = h('div', { id: 'tLinks', class: 'tfeld' }), rechts = h('div', { id: 'tRechts', class: 'tfeld' }), lager = h('div', { id: 'tLager' });
  const beschr = tb.querySelector('.tblabel');
  $('bArchiv').innerHTML = ''; $('bArchiv').append(sym('menue')); $('bArchiv').setAttribute('aria-label', 'Tafel-Menü');
  links.append($('bArchiv'), $('titel'), $('ablageInfo'), $('status'));
  const suche = h('button', { class: 'tb', id: 'bSuche', title: 'Suchen: Vorlagen, Erklärungen, Aufgaben, Werkzeuge, Einstellungen (Strg+K)', onclick: () => bd.suche() }, sym('suche'), h('span', { class: 'tbtxt' }, 'Suchen'));
  const pr = $('bPraes'); pr.innerHTML = ''; pr.append(sym('play'), h('span', { class: 'tbtxt' }, 'Präsentieren'));
  const mehr = h('button', { class: 'tb', id: 'bMehr', title: 'Einstellungen: Ansicht, Bedienung, Hilfe', onclick: e => bd.mehr(e.currentTarget) }, sym('mehr'));
  /* Video und Aufnahme: eigenes Menü direkt neben Präsentieren */
  const vid = $('bVideo'); vid.innerHTML = ''; vid.append(sym('kamera'), h('span', { class: 'tbtxt' }, 'Video')); vid.className = 'tb'; vid.title = 'Video: Tafel aufnehmen, Stop-Motion, Video abspielen, Kamera live';
  const teilen = h('button', { class: 'tb', id: 'bTeilen', title: 'Import / Export: Bild, PDF, Tafel-Datei, PowerPoint …', onclick: e => I().exportPop(e.currentTarget) }, sym('ausgabe'), h('span', { class: 'tbtxt' }, 'Import / Export'));
  /* Vollbild direkt erreichbar (fehlt dort, wo der Browser kein Vollbild kann – dann ist auch der alte Knopf ausgeblendet) */
  const voll = h('button', { class: 'tb', id: 'bVoll', title: 'Vollbild ein/aus (F11)', onclick: () => $('bFull').click() }, sym('vollbild'), h('span', { class: 'tbtxt' }, 'Vollbild'));
  const vollZeigen = () => { voll.style.display = $('bFull').style.display === 'none' ? 'none' : ''; voll.classList.toggle('on', !!document.fullscreenElement); };
  document.addEventListener('fullscreenchange', vollZeigen); new MutationObserver(vollZeigen).observe($('bFull'), { attributes: true, attributeFilter: ['style'] }); vollZeigen();
  const labor = h('button', { class: 'tb', id: 'bLabor', title: 'Digitales Labor öffnen – Versuche aus Physik, Chemie, Biologie und Technik (eigenes Fenster)', onclick: () => bd.laborOeffnen() }, sym('labor'), h('span', { class: 'tbtxt' }, 'Labor')); /* 🔬 Symbol der Labor-App */
  const cmath = h('button', { class: 'tb', id: 'bClaasmath', title: 'Claasmath öffnen – Mathe Klasse 5/6: erklären, üben, Escape-Rooms (eigenes Fenster)', onclick: () => bd.claasmathOeffnen() }, sym('claasmath'), h('span', { class: 'tbtxt' }, 'Claasmath')); /* 🧮 eigene Seite, nur ein Link */
  rechts.append($('stiftInfo'), suche, labor, cmath, teilen, pr, vid, voll, mehr);
  lager.append(beschr, $('bSave'), $('bExport'), $('bAnim'), $('bThema'), $('bSettings'), $('bFull'));
  tb.innerHTML = ''; tb.append(links, h('span', { class: 'spacer' }), rechts, lager);
  document.body.append(h('div', { id: 'kontext' }), h('div', { id: 'seitenPille', class: 'tfeld' }), h('div', { id: 'zoomPille', class: 'tfeld' }), h('div', { id: 'film', class: 'tfeld' }));
  $('nav').append(h('button', { id: 'navFest', onclick: e => bd.festUm(e.currentTarget) }));
  for (const id of ['kontext', 'seitenPille', 'zoomPille', 'film']) $(id).addEventListener('pointerdown', e => e.stopPropagation());
  /* auf der Tafel weiterarbeiten schließt das Optionsfeld und macht die Seitenleiste schmal (nochmals aufs Werkzeug tippen öffnet es wieder) */
  document.addEventListener('pointerdown', e => { if (!e.target || e.target.id !== 'cOver') return; filmGross(false); if (sAuf) { sAuf = false; kSig = ''; bd.kontext(); zahlZeigen(); } if (S.tool !== 'auswahl' && !kAus && !(T.opts.kontextFest && ['stift', 'marker', 'radierer', 'text'].includes(S.tool))) { kAus = true; kSig = ''; bd.kontext(); } }, true); /* 📌 fixierte Stiftleiste bleibt offen */
  document.addEventListener('keydown', e => { if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k' && S.board) { e.preventDefault(); bd.suche(); } });
}
const NAV = ['navFest', 'zoomInfo', 'navAlles', 'navHome', 'navFolie'];
bd.vorLeiste = () => { rahmen(); for (const id of NAV) { const el = $(id); if (el) $('nav').append(el); } for (const id of ['seitenPille', 'zoomPille', 'film']) $(id).innerHTML = ''; };
let selHaken = false;
bd.nachLeiste = () => {
  if (!selHaken && T.placeSelBar) { selHaken = true; const alt = T.placeSelBar; T.placeSelBar = a => { alt(a); bd.kontext(); }; }
  document.body.classList.add('navInLeiste');
  const teile = ['t_prev', 'seiteBtn', 't_next', 't_neu'].map($).filter(Boolean), zoom = NAV.map($).filter(Boolean);
  zoom.forEach(z => z.classList.add('nav-in'));
  festZeigen(); setzeSym('navAlles', 'alles'); setzeSym('navHome', 'start'); if ($('navFolie')) setzeSym('navFolie', 'folie');
  if (rand()) { const liste = h('div', { id: 'filmListe' }); $('film').append(h('div', { class: 'film-kopf' }, h('button', { id: 'filmAuf', class: 'nav-in', onclick: () => filmGross(!$('film').classList.contains('gross')) }, sym('links')), ...teile.slice(0, 3)), liste, teile[3], h('div', { class: 'film-zoom' }, ...zoom)); filmSig = ''; filmGross($('film').classList.contains('gross')); film(); }
  else { /* Dock: Seiten antippen klappt die große Seitenliste darüber auf */
    /* kleines Seitenfeld: Seitenzahl (öffnet die Seitenleiste), neue Seite, Schloss, Zoom – der Rest liegt in der Seitenleiste */
    $('tLager').append(teile[0], teile[1], teile[2], h('button', { id: 'filmAuf', class: 'nav-in', title: 'Alle Seiten: löschen, duplizieren, umsortieren', onclick: () => { const g = !$("film").classList.contains("gross"); if (g) bd.seitenLeiste(false); filmGross(g); } }, sym('hoch2')), ...zoom.filter(z => !['navFest', 'zoomInfo', 'navFolie'].includes(z.id)));
    $('seitenPille').append(h('button', { id: 'seitenAuf', class: 'nav-in', title: 'Seiten: blättern, Hintergrund, alle Seiten, Ansicht', onclick: () => bd.seitenLeiste() }, h('span', { class: 'sa-zahl' }), sym('hoch2')), h('button', { id: 'hgAuf', class: 'nav-in', title: 'Hintergrund und Seiten (kariert, liniert, Farbe …)', 'aria-label': 'Hintergrund', onclick: () => { bd.seitenLeiste(false); I().seitenPop(); } }, sym('palette')), teile[3], $('navFolie') || '', $('navFest'), $('zoomInfo'));
    $('film').append(h('div', { id: 'filmListe' })); filmSig = ''; filmGross(false); zahlZeigen(); }
  heftReiter(); kSig = ''; bd.kontext();
};
let heftBeob = null;
function heftReiter() {
  const r = $('nreiter'); if (!r || !T.hausaufgabenheft) return;
  const setze = () => { if (r.querySelector('.nr.heft') || !r.children.length) return; const t = T.SCHUELER ? 'Hausaufgaben' : 'Aufgaben';
    r.insertBefore(h('button', { class: 'nr heft', title: T.SCHUELER ? 'Hausaufgabenheft und Notizen' : 'Aufgaben und Notizen (Hausaufgaben, To-dos)', onclick: () => T.hausaufgabenheft() }, h('span', {}, t)), r.querySelector('.nr.stoer') || r.querySelector('.nr.plus')); };
  if (!heftBeob) { heftBeob = new MutationObserver(setze); heftBeob.observe(r, { childList: true }); } setze();
}
const setzeSym = (id, n) => { const b = $(id); if (b && b.dataset.sy !== n) { b.dataset.sy = n; b.innerHTML = ''; b.append(sym(n)); } };
/* ---------- Ansicht feststellen (gilt für alle Seiten dieser Tafel, wird mit ihr gespeichert): nur Zoomen sperren ('zoom') oder Zoomen und Verschieben (true) ---------- */
let festToast = 0, festPuls = 0;
const festArt = () => (S.board && S.board.ansichtFest) || false, istFest = () => !!festArt();
/* art: 'zoom' (Vergrößern), 'pan' (Verschieben) oder leer (beides, z. B. Alles zeigen, Zum Anfang). laut: ausdrücklich angetippt – sonst nur kurz das Schloss hervorheben. still: nur fragen */
T.ansichtFest = (laut, art, still) => {
  const m = festArt(); if (!m || (m === 'zoom' && art === 'pan') || (m === 'pan' && art === 'zoom')) return false; if (still) return true; const b = $('navFest'), t = performance.now();
  if (b && t - festPuls > 600) { festPuls = t; b.classList.remove('puls'); void b.offsetWidth; b.classList.add('puls'); }
  if (laut && t - festToast > 2500) { festToast = t; I().toast(m === 'zoom' ? 'Zoomen ist gesperrt. Zum Lösen das Symbol antippen.' : m === 'pan' ? 'Verschieben ist gesperrt. Zum Lösen das Symbol antippen.' : 'Die Ansicht ist festgestellt. Zum Lösen das Schloss antippen.', 2400); }
  return true;
};
const FEST_SYM = { zoom: 'zoomaus', pan: 'schiebaus' };
function festZeigen() {
  const b = $('navFest'); if (!b) return; const m = festArt(), an = !!m, key = m + '|' + rand(); if (b.dataset.k === key) return; b.dataset.k = key;
  b.innerHTML = ''; b.append(sym(FEST_SYM[m] || (an ? 'schloss' : 'offen')), h('span', { class: 'fest-text' }, m === 'zoom' ? 'Zoom gesperrt' : m === 'pan' ? 'Verschieben gesperrt' : an ? 'Festgestellt' : 'Feststellen')); b.classList.toggle('on', an); b.classList.toggle('halb', m === 'zoom' || m === 'pan'); b.setAttribute('aria-pressed', an);
  b.title = m === 'pan' ? 'Verschieben ist gesperrt, Zoomen geht – antippen zum Ändern' : m === 'zoom' ? 'Zoomen ist gesperrt, Verschieben geht – antippen zum Ändern' : an ? 'Zoomen und Verschieben sind gesperrt – antippen zum Ändern' : 'Ansicht sperren: nur Zoomen oder Zoomen und Verschieben';
  for (const id of ['navAlles', 'navHome', 'zoomInfo']) if ($(id)) $(id).classList.toggle('gesperrt', an);
}
bd.festSetzen = m => {
  if (!S.board || festArt() === m) return; if (m) S.board.ansichtFest = m; else delete S.board.ansichtFest;
  S.dirty = true; if (T.onChange) T.onChange(); festZeigen(); kSig = ''; bd.kontext();
  I().toast(m === 'pan' ? 'Verschieben gesperrt – Zoomen geht weiter.' : m === 'zoom' ? 'Zoomen gesperrt – Verschieben geht weiter.' : m ? 'Ansicht festgestellt: Zoomen und Verschieben sind gesperrt.' : 'Ansicht gelöst: Zoomen und Verschieben gehen wieder.', 2200);
};
/* Schloss antippen: drei Möglichkeiten */
bd.festUm = el => {
  if (!S.board) return; if (!el) { bd.festSetzen(istFest() ? false : 'zoom'); return; }
  const m = festArt(), w = (v, s, t, u) => h('button', { class: 'big fest-wahl' + (m === v ? ' on' : ''), onclick: () => { T.closePops(); bd.festSetzen(v); } }, sym(s), h('span', {}, h('b', {}, t), h('small', {}, u)));
  I().openPop(el, h('h4', {}, 'Ansicht dieser Tafel'), h('div', { class: 'fest-liste' }, w(false, 'offen', 'Frei', 'Zoomen und Verschieben'), w('zoom', 'zoomaus', 'Zoom sperren', 'Verschieben geht weiter'), w('pan', 'schiebaus', 'Verschieben sperren', 'Zoomen geht weiter'), w(true, 'schloss', 'Alles sperren', 'kein Zoomen, kein Verschieben')));
};
bd.seiteHinweis = () => '<span class="sy">' + T.symSvg('palette') + '</span>';
/* Seitenvorschau am Rand – nur in Schreibpausen und nur, wenn sich etwas geändert hat */
let filmSig = '';
const filmBilder = new WeakMap();
function film() {
  if (!S.board || !$('filmListe') || (!rand() && !$('film').classList.contains('gross'))) return;
  const p = S.board.pages, sig = S.page + '|' + p.length + '|' + p.map(x => (x.id || '') + x.items.length + x.bg + (x.titel || '')).join(';');
  if (sig === filmSig) return; filmSig = sig;
  const l = $('filmListe'), oben = l.scrollTop; l.innerHTML = '';
  const k = (s, t, fn, aus) => h('button', { class: 'film-k', title: t, 'aria-label': t, disabled: !!aus, onclick: fn }, sym(s));
  const schiebe = (i, d) => { T.snap(); const P = S.board.pages, akt = P[S.page]; [P[i], P[i + d]] = [P[i + d], P[i]]; I().gotoPage(P.indexOf(akt)); filmSig = ''; film(); };
  p.forEach((pg, i) => {
    const key = pg.items.length + '|' + pg.bg + '|' + (pg.items.length ? pg.items[pg.items.length - 1].id : ''), alt = filmBilder.get(pg); let bild = alt && alt.key === key ? alt.bild : null;
    if (!bild) { try { bild = T.seitenBild(pg, 112, 66); bild.style.cssText = ''; filmBilder.set(pg, { key, bild }); const b0 = bild; I().ensureImages(pg).then(() => setTimeout(() => T.wennRuhig('film' + i, () => { try { const n = T.seitenBild(pg, 112, 66), x = b0.getContext('2d'); x.setTransform(1, 0, 0, 1, 0, 0); x.clearRect(0, 0, b0.width, b0.height); x.drawImage(n, 0, 0); } catch (e) {} }, 400), 200)); } catch (e) { bild = h('span'); } }
    l.append(h('div', { class: 'film-seite' + (i === S.page ? ' on' : '') },
      h('button', { class: 'film-bild', title: 'Seite ' + (i + 1) + (pg.titel ? ': ' + pg.titel : ''), onclick: () => { filmGross(true); if (i !== S.page) I().gotoPage(i); } }, bild, h('span', {}, h('b', {}, String(i + 1)), pg.titel ? ' ' + pg.titel : '')),
      h('div', { class: 'film-akt' }, k('hoch', 'Seite nach oben', () => schiebe(i, -1), i === 0), k('runter', 'Seite nach unten', () => schiebe(i, 1), i === p.length - 1),
        k('kopie', 'Seite duplizieren', () => { if (i !== S.page) I().gotoPage(i); I().seiteDuplizieren(); filmSig = ''; film(); }),
        k('muell', 'Seite löschen', async () => {
          if (pg.items.length && !await I().frage('Seite ' + (i + 1) + (pg.titel ? ' „' + pg.titel + '“' : '') + ' löschen?\n\nMit „Zurück“ lässt sie sich wiederherstellen.', { ok: 'Löschen' })) return;
          I().seitenEntfernen([pg]); filmSig = ''; film(); }))));
  });
  l.scrollTop = oben; const on = l.querySelector('.on');
  if (on) { if (on.offsetTop < l.scrollTop) l.scrollTop = on.offsetTop; else if (on.offsetTop + on.offsetHeight > l.scrollTop + l.clientHeight) l.scrollTop = on.offsetTop + on.offsetHeight - l.clientHeight; }
}
/* schmal am Rand; antippen macht die Leiste groß (Löschen, Duplizieren, Umsortieren), auf der Tafel weiterarbeiten macht sie wieder schmal */
function filmGross(an) {
  const f = $('film'); if (!f) return; const b = $('filmAuf'), war = f.classList.contains('gross'); f.classList.toggle('gross', an);
  f.style.cssText = ''; if (an && !rand()) { const r = $('seitenPille').getBoundingClientRect(), oben = r.top > innerHeight / 2; f.style.left = T.clamp(r.left, 8, innerWidth - 292) + 'px'; f.style.right = 'auto'; f.style.bottom = oben ? (innerHeight - r.top + 8) + 'px' : 'auto'; f.style.top = oben ? 'auto' : (r.bottom + 8) + 'px'; f.style.maxHeight = (oben ? r.top - 84 : innerHeight - r.bottom - 20) + 'px'; filmSig = ''; film(); }
  
  if (b) { b.title = an ? 'Seitenleiste schmal' : 'Seitenleiste groß: Seiten löschen, duplizieren, umsortieren'; b.setAttribute('aria-label', b.title); b.setAttribute('aria-expanded', an); }
  if (an && !war) setTimeout(() => { const on = document.querySelector('#filmListe .on'), l = $('filmListe'); if (on && l) l.scrollTop = Math.max(0, on.offsetTop - 40); }, 30);
}
bd.hinweis = () => { if (!gebaut || !S.board) return; festZeigen(); zahlZeigen(); heftReiter(); if (rand() || $('film').classList.contains('gross')) T.wennRuhig('film', film, 500); };
let lage = '';
bd.lageNeu = () => { rahmen(); const l = T.opts.leisteSeite || (T.opts.leisteOben ? 'oben' : 'unten'); if (lage && l !== lage && $('t_stift')) I().buildToolbar(); lage = l; };
/* Umschalter A (Dock) / B (Randleiste) */
bd.setBedienung = art => {
  const o = T.opts;
  if (art === 'rand') { o.leisteSeite = o.randSeite || 'links'; } else { if (o.leisteSeite) o.randSeite = o.leisteSeite; delete o.leisteSeite; o.leisteOben = false; }
  T.saveOpts(); if (I().dockArt) I().schliesseDock(); T.closePops(); I().leisteLage();
  if ($('archiv').style.display !== 'none' && $('archiv').children.length) I().archiv();
  I().toast(art === 'rand' ? 'Bedienung: Randleiste' : 'Bedienung: Dock unten', 1600);
};
bd.bedienWahl = nachher => h('div', { class: 'bedienwahl' }, ...[['dock', 'Dock', 'Leiste unten, Einfügen von unten'], ['rand', 'Randleiste', 'Leiste am Rand, Seiten als Vorschau']].map(([a, n, t]) =>
  h('button', { class: 'bw' + ((rand() ? 'rand' : 'dock') === a ? ' on' : ''), onclick: () => { bd.setBedienung(a); nachher && nachher(); } }, h('span', { class: 'bw-bild ' + a }), h('b', {}, n), h('small', {}, t))));

/* ---------- ⋯ Mehr ---------- */
bd.mehr = el => {
  const z = (s, t, fn, hint) => h('button', { class: 'big mz', title: hint || '', onclick: e => { const a = e.currentTarget; if (fn.length) fn(a); else { T.closePops(); fn(); } } }, sym(s), t);
  const thema = T.opts.thema || 'auto';
  const tq = (v, t) => h('button', { class: 'chip' + (thema === v ? ' on' : ''), onclick: () => { T.setThema(v); bd.mehr(el); bd.mehr(el); } }, t);
  I().openPop(el, h("div", { class: "mehr-liste" }, h("div", { class: "mehr-zwei" },
    z("regler", "Alle Einstellungen", () => I().settingsDialog()), T.hilfe ? z("hilfe", "Hilfe und Lernvideos", () => T.hilfe()) : "",
    z('stern', T.opts.palette ? 'Favoritenleiste ausblenden' : 'Favoritenleiste zeigen', () => T.paletteZeigen && T.paletteZeigen(!T.opts.palette)),
    z("wechsel", "Bedienseite wechseln", () => $("navSeite").click(), "Pult links, Mitte oder rechts")),
    h('h4', {}, 'Ansicht'), h('div', { class: 'row' }, tq('hell', 'Hell'), tq('dunkel', 'Dunkel'), tq('auto', 'Automatisch')),
    h('h4', {}, 'Bedienung'), bd.bedienWahl(() => T.closePops())));
};

/* Vorhang bedeckt die ganze Tafel; die Randleiste bleibt frei */
bd.vorhangFlaeche = () => { const l = T.opts.leisteSeite === 'links' ? $('toolbar').offsetWidth : 0, r = T.opts.leisteSeite === 'rechts' ? $('toolbar').offsetWidth : 0, ox = Math.max(l, T.ox); return [ox, 0, innerWidth - ox - r, innerHeight]; };
/* ---------- Optionsleiste: zeigt nur, was zum gewählten Werkzeug gehört ---------- */
let kSig = '', kAus = false, sAuf = false;
bd.kontextUm = nochmal => { kAus = nochmal ? !kAus : false; sAuf = false; kSig = ''; bd.kontext(); };
/* Dock: Seitenzahl im kleinen Seitenfeld öffnet die Seitenleiste (Blättern, Hintergrund, Seitenliste, Ansicht) an Stelle der Optionsleiste */
const SEITEN_EL = ['t_prev', 'seiteBtn', 't_next', 'filmAuf', 'navAlles', 'navHome'];
bd.seitenLeiste = an => { sAuf = an == null ? !sAuf : !!an; if (sAuf) filmGross(false); kSig = ''; bd.kontext(); zahlZeigen(); };
function zahlZeigen() { const b = $('seitenAuf'); if (!b || !S.board) return; const z = (S.page + 1) + ' / ' + S.board.pages.length, s = b.querySelector('.sa-zahl'); if (s.textContent !== z) s.textContent = z; b.classList.toggle('on', sAuf); b.setAttribute('aria-expanded', sAuf); }
bd.kontext = () => {
  const k = $('kontext'); if (!k || !T.int) return;
  const X = I(), t = S.tool, selN = S.sel ? [...S.sel.ids].join() : '', fk = X.curKind() === 'marker' ? 'marker' : 'stift', gk = X.curKind();
  const seiten = sAuf && !rand() && !!S.board && !document.querySelector('#schnellLeiste');
  const zu = !seiten && (!S.board || (kAus && t !== 'auswahl') || X.formLeisteAuf() || !!document.querySelector('#schnellLeiste') || (t === 'auswahl' && !selN && !X.hatAblage()) || !['stift', 'marker', 'radierer', 'auswahl', 'hand', 'text'].includes(t));
  const sig = zu ? 'zu' : seiten ? 'seiten|' + festArt() : [t, S.stiftArt, S.farbe[fk], S.groesse[gk], S.radModus, T.opts.stiftEffekt, T.opts.formAus, T.opts.doppeltipp, selN, X.hatAblage(), X.leisteFarben(fk).join(), T.opts.leisteSeite, festArt(), !!T.opts.kontextFest, document.documentElement.dataset.theme, t === 'auswahl' && selN ? T.page().items.filter(i => S.sel.ids.has(i.id) && i.fest).length + '' + bd.durchAn() + T.page().items.filter(i => S.sel.ids.has(i.id)).map(i => i.grp || '-').join() : ''].join('|');
  if (sig === kSig) return; kSig = sig;
  for (const id of SEITEN_EL) { const e = $(id); if (e && k.contains(e)) $('tLager').append(e); }
  k.classList.toggle('auf', !zu); k.classList.toggle('seitenleiste', seiten); if (zu) { if (t !== 'radierer') k.querySelectorAll('#farben,#groessen').forEach(e => $('tLager').append(e)); return; }
  const alt = { f: $('farben'), g: $('groessen') };
  for (const e of [alt.f, alt.g]) if (e) $('tLager').append(e);
  k.innerHTML = '';
  const tr = () => h('i', { class: 'tr' }), kn = (txt, on, fn, title, s) => h('button', { class: 'ko' + (on ? ' on' : ''), title: title || '', onclick: fn }, s ? sym(s) : '', txt ? h('span', {}, txt) : '');
  if (seiten) { const el = id => $(id) || '', mit = (id, txt) => { const e = $(id); if (e && txt && !e.querySelector('.sl-t')) e.append(h('span', { class: 'sl-t' }, txt)); return e || ''; };
    k.append(h('div', { class: 'ko-gr' }, el('t_prev'), el('seiteBtn'), el('t_next')), tr(), h('div', { class: 'ko-gr' }, mit('filmAuf', 'Alle Seiten')), tr(),
      h('div', { class: 'ko-gr' }, mit('navAlles', 'Alles zeigen'), mit('navHome', 'Anfang')));
    return; }
  const neu = () => { kSig = ''; X.updateToolbar(); bd.kontext(); };
  const setzeArt = a => () => { S.stiftArt = a; T.opts.stiftArt = a; T.saveOpts(); X.setTool('stift'); neu(); };
  const farben = () => { const f = alt.f; f.innerHTML = ''; f.append(...X.leisteFarben(fk).map(c => h('button', { class: 'sw' + (S.farbe[fk] === c ? ' on sw-aktuell' : '') + (X.sehrDunkel(c) ? ' dunkel' : ''), style: { background: c }, title: 'Farbe', 'aria-label': 'Farbe ' + c, onclick: () => { S.farbe[fk] = c; if (S.tool !== fk && S.tool !== 'text') X.setTool(fk); neu(); T.renderOver(); } })),
    X.leisteFarben(fk).includes(S.farbe[fk]) ? '' : h('button', { class: 'sw on sw-aktuell', style: { background: S.farbe[fk] }, title: 'Aktuelle Farbe', onclick: e => X.farbAuswahl(e.currentTarget, fk) }),
    h('button', { class: 'sw bunt', title: 'Weitere Farben', 'aria-label': 'Weitere Farben', onclick: e => X.farbAuswahl(e.currentTarget, fk) })); return f; };
  const staerken = () => { const g = alt.g; g.innerHTML = ''; g.append(...X.GROESSEN[gk].map((w, n) => { const d = gk === 'radierer' ? 8 + n * 5 : Math.min(26, Math.max(5, gk === 'marker' ? w / 2.6 : w * 1.5));
    return h('button', { class: 'sz' + (S.groesse[gk] === w ? ' on' : ''), title: (gk === 'radierer' ? 'Schwammgröße ' : 'Stärke ') + X.STAERKE_NAME[n], onclick: () => { S.groesse[gk] = w; neu(); } }, h('i', { class: gk === 'radierer' ? 'ring' : '', style: { width: d + 'px', height: d + 'px' } }), h('span', {}, X.STAERKE_NAME[n])); })); return g; };
  const effekte = { schatten: 'Schatten', graffiti: 'Graffiti', neon: 'Neon', regenbogen: 'Regenbogen', glitzer: 'Glitzer', gold: 'Gold', galaxie: 'Galaxie', umriss: 'Umriss' };
  if (t === 'stift' || t === 'marker') {
    if (X.laserAn()) { k.append(h('span', { class: 'ko-text' }, 'Laserpointer: zeigen, die Spur verschwindet'), kn('Laser aus', false, () => { S.stiftArt = S.vorLaser || 'normal'; X.setTool('stift'); neu(); })); return; }
    const mk = t === 'marker';
    k.append(h('div', { class: 'ko-gr' }, kn('Stift', !mk && S.stiftArt !== 'kalli', setzeArt('normal'), 'Druckempfindlicher, runder Stift', 'stift'), kn('Feder', !mk && S.stiftArt === 'kalli', setzeArt('kalli'), 'Kalligrafie-Feder', 'feder'), kn('Textmarker', mk, () => { X.setTool('marker'); neu(); }, 'Durchsichtig, liegt unter der Schrift', 'marker')), tr(), farben(), tr(), staerken(), tr(),
      h('div', { class: 'ko-gr' }, kn('Formen erkennen', !T.opts.formAus, () => { T.opts.formAus = !T.opts.formAus; T.saveOpts(); neu(); I().toast(T.opts.formAus ? 'Formerkennung aus' : 'Formerkennung an: Form zeichnen und den Stift kurz halten', 2600); }, 'Form zeichnen, Stift kurz halten'),
      kn(effekte[T.opts.stiftEffekt] || 'Effekt', !!T.opts.stiftEffekt, e => { const n = e.currentTarget; X.openPop(n, h('h4', {}, 'Effekt für neue Handschrift'), h('div', { class: 'row' }, ...[['', 'Ohne Effekt'], ...Object.entries(effekte)].map(([v, l]) => h('button', { class: 'big' + ((T.opts.stiftEffekt || '') === v ? ' on' : ''), onclick: () => { if (v) T.opts.stiftEffekt = v; else delete T.opts.stiftEffekt; T.saveOpts(); T.closePops(); neu(); } }, l)))); }),
      kn('Doppeltipp', !!T.opts.doppeltipp, e => { const n = e.currentTarget; X.openPop(n, h('h4', {}, 'Zwei kurze Tipper mit dem Stift schalten …'), h('div', { class: 'row', style: { flexDirection: 'column', alignItems: 'stretch' } }, ...(T.DOPPEL_ZIELE || [['', 'aus']]).map(([v, l]) => h('button', { class: 'big' + ((T.opts.doppeltipp || '') === v ? ' on' : ''), onclick: () => { if (v) T.opts.doppeltipp = v; else delete T.opts.doppeltipp; T.saveOpts(); T.closePops(); neu(); } }, l)))); })));
  } else if (t === 'radierer') {
    const modus = m => () => { S.radModus = m; X.setTool('radierer'); neu(); };
    k.append(h('div', { class: 'ko-gr' }, kn('Stellen wegwischen', S.radModus === 'teil', modus('teil')), kn('Ganze Striche', S.radModus === 'strich', modus('strich'))), tr(), staerken(), tr(),
      h('div', { class: 'ko-gr' }, kn('Nur Handschrift', false, () => X.wischeSeite(it => it.t !== 's', 'Handschrift gewischt – Bausteine bleiben stehen.'), 'Alle Handschrift dieser Seite wegwischen'),
      kn('Nur Bausteine', false, () => X.wischeSeite(it => it.t === 's', 'Bausteine und Bilder entfernt – Handschrift bleibt.'), 'Bausteine und Bilder entfernen'), kn('Seite leeren', false, () => X.seiteLeeren(), 'Alles auf dieser Seite löschen – mit „Zurück“ wiederherstellbar', 'besen')));
  } else if (t === 'text') k.append(h('span', { class: 'ko-text' }, 'Auf die Tafel tippen und schreiben'), tr(), farben());
  else if (t === 'hand') k.append(h('span', { class: 'ko-text' }, festArt() === 'pan' ? 'Verschieben gesperrt – nur zoomen' : festArt() === 'zoom' ? 'Zoom gesperrt – Tafel ziehen' : istFest() ? 'Ansicht ist festgestellt' : 'Tafel ziehen'), kn(istFest() ? 'Ansicht lösen' : 'Ansicht sperren', istFest(), e => bd.festUm(e.currentTarget), 'Nur Zoomen oder Zoomen und Verschieben sperren', istFest() ? 'schloss' : 'offen'), kn('Alles zeigen', false, () => T.allesZeigen(), '', 'alles'), kn('Zum Anfang', false, () => T.resetView(), '', 'start'));
  else if (t === 'auswahl') {
    if (selN) { const fest = T.page().items.filter(i => S.sel.ids.has(i.id)).every(i => i.fest);
      if (fest) k.append(kn('Lösen', false, () => { X.setzeFest(false); neu(); }, 'Wieder verschiebbar machen', 'offen'));
      else k.append(h('div', { class: 'ko-gr' }, kn('Duplizieren', false, X.duplicateSel, '', 'kopie'), ...gruppenKnoepfe(kn), kn('Nach vorn', false, () => X.orderSel(1), '', 'hoch'), kn('Nach hinten', false, () => X.orderSel(-1), '', 'runter'), ...(bd.stilGeht() ? [kn('Farbe', false, e => bd.stilPop(e.currentTarget), 'Farbe, Stärke und Linienart ändern', 'palette')] : []), kn('Durchscheinen', bd.durchAn(), () => bd.durchUm(), 'Halb durchsichtig – nochmals antippen: wieder deckend', 'durch'), kn('Fixieren', false, () => { X.setzeFest(true); neu(); }, 'Verrutscht nicht mehr', 'schloss'), kn('Löschen', false, () => { X.deleteSel(); neu(); }, '', 'muell')), tr(), kn('Alle Einstellungen', false, () => X.eigenAuf(), '', 'regler')); }
    if (X.hatAblage()) k.append(kn('Einfügen', false, () => X.einfuegenAblage(), 'Kopiertes einfügen (Strg+V)', 'kopie'));
  }
  if (['stift', 'marker', 'radierer', 'text'].includes(t) && !X.laserAn()) k.append(tr(), kn('Fixieren', !!T.opts.kontextFest, () => { T.opts.kontextFest = !T.opts.kontextFest; T.saveOpts(); kAus = false; kSig = ''; bd.kontext(); I().toast(T.opts.kontextFest ? 'Leiste fixiert – sie bleibt beim Schreiben und Wischen offen.' : 'Leiste schließt sich wieder beim Schreiben und Wischen.', 2200); }, 'Leiste bleibt beim Schreiben und Wischen geöffnet', 'pin')); /* 📌 Stift- und Schwammleiste fixieren */
};

/* Gruppieren: mehrere markierte Striche, Formen … fest zusammenfassen (wird dann immer zusammen gegriffen) bzw. wieder lösen */
function gruppenKnoepfe(kn) {
  const it = S.sel ? T.page().items.filter(i => S.sel.ids.has(i.id)) : [], eineGruppe = it.length > 1 && it[0].grp && it.every(i => i.grp === it[0].grp), r = [];
  if (it.length > 1 && !eineGruppe) r.push(kn('Gruppieren', false, () => bd.gruppieren(true), 'Die markierten Teile fest zusammenfassen – sie werden dann immer zusammen gegriffen', 'kette'));
  if (it.some(i => i.grp)) r.push(kn('Gruppe lösen', false, () => bd.gruppieren(false), 'Gruppe wieder auflösen – Teile einzeln greifen', 'knoten'));
  return r;
}
bd.gruppieren = an => {
  if (!S.sel) return; const g = T.uid(); T.snap();
  T.page().items = T.page().items.map(i => !S.sel.ids.has(i.id) ? i : an ? { ...i, grp: g } : i.grp ? (({ grp, ...rest }) => rest)(i) : i);
  T.render(); T.selMenueNeu && T.selMenueNeu(); T.renderOver(); T.changed && T.changed(); kSig = ''; bd.kontext();
  I().toast(an ? 'Gruppiert – wird jetzt immer zusammen gegriffen.' : 'Gruppe gelöst – Teile lassen sich wieder einzeln greifen.', 2000);
};
/* 🔬 Digitales Labor: lokal (Tafel vom PC gestartet) das Labor im Nachbarordner „Labor-App“, sonst die Online-Fassung */
bd.laborOeffnen = () => {
  const url = location.protocol === 'file:' ? new URL('../Labor-App/Labor.html', location.href).href : 'https://claasroom1.github.io/digitales_labor/Labor.html';
  const w = window.open(url, '_blank'); if (!w) I().toast('Das Labor ließ sich nicht öffnen – bitte Pop-ups für die Tafel erlauben.', 3500);
};
/* 🧮 Claasmath: eigenständige Seite, hier nur ein Link (lokal der Nachbarordner „Claasmath-App“, sonst online) */
bd.claasmathOeffnen = () => {
  const url = location.protocol === 'file:' ? new URL('../Claasmath-App/index.html', location.href).href : 'https://claasroom1.github.io/claasmath/';
  const w = window.open(url, '_blank'); if (!w) I().toast('Claasmath ließ sich nicht öffnen – bitte Pop-ups für die Tafel erlauben.', 3500);
};
/* Durchscheinen: Auswahl halb durchsichtig bzw. wieder deckend (feiner einstellbar unter Alle Einstellungen) */
bd.durchAn = () => { const it = S.sel ? T.page().items.filter(i => S.sel.ids.has(i.id)) : []; return it.length > 0 && it.every(i => i.alpha != null && i.alpha < 1); };
bd.durchUm = () => {
  if (!S.sel) return; const an = bd.durchAn(); T.snap();
  T.page().items = T.page().items.map(i => { if (!S.sel.ids.has(i.id)) return i; const c = { ...i }; if (an) delete c.alpha; else c.alpha = 0.5; return c; });
  T.render(); T.selMenueNeu && T.selMenueNeu(); T.renderOver(); T.changed && T.changed(); kSig = ''; bd.kontext();
};
/* ☰ Kontextmenü: überall dieselben Wörter und Zeichen – gilt für die Knöpfe aller Bausteine (nur Anzeige, die Bausteine selbst bleiben unverändert) */
const MENU_WORT = { 'Namen ein/aus': '🏷 Namen ein/aus', 'Namen': '🏷 Namen ein/aus', 'Städte ein/aus': '🏙 Städte ein/aus', 'Städte': '🏙 Städte ein/aus', 'Flüsse': '💧 Flüsse ein/aus', 'Landschaften': '🏞 Landschaften ein/aus', 'Gradnetz ein/aus': '🌐 Gradnetz ein/aus', 'Gradnetz': '🌐 Gradnetz ein/aus',
  'Bruch zeigen': '½ Bruch ein/aus', 'Klebelaschen ein/aus': '✂ Klebelaschen ein/aus', 'Maße ein/aus': '📏 Maße ein/aus', 'Zeiger ein/aus': '🕒 Zeiger ein/aus', 'Ausgleichsgerade': '📈 Ausgleichsgerade ein/aus', 'alle kleiner': '⤡ alle Felder kleiner', 'Karten kleiner': '⤡ Karten kleiner', 'Ansicht: nebeneinander / umdrehen': '🔁 Ansicht: nebeneinander / umdrehen',
  '⬜ Leer/gefüllt': '⬜ Leer / ausgefüllt', '⬜ Leer / beschriftet': '⬜ Leer / ausgefüllt', '🙈 Leer / ausgefüllt': '⬜ Leer / ausgefüllt', '🧹 Leer ein/aus': '⬜ Leer / ausgefüllt', '💬 Examples on/off': '💬 Beispiele ein/aus', '🔧 Form on/off': '🔧 Form ein/aus', '⬜ Alle Haken weg': '↺ Alle Haken weg', '👁 Lösung': '👁 Lösung zeigen',
  '+5 min': '＋ 5 Minuten', '− Unterpunkte (je Ast einer weniger)': '− Unterpunkt an jedem Ast', '· Umrechnungszahlen ein/aus': '🔢 Umrechnungszahlen ein/aus', '° Gradbereiche ein/aus': '📐 Gradbereiche ein/aus', '▶ Nächstes Netz': '➡ Nächstes Netz', '▶ Nächster Körper': '➡ Nächster Körper', '▶ Nächster': '➡ Nächster Impuls',
  'Zeile niedriger': '↕ Zeile niedriger', 'Spalte schmaler': '↔ Spalte schmaler', 'Feld niedriger': '↕ Feld niedriger', 'Feld kleiner': '⤡ Feld kleiner' };
bd.menuText = t => (typeof t === 'string' && MENU_WORT[t]) || t;
let mzD = null, mzT = ''; /* nur neu bestimmen, wenn der Baustein wirklich geändert wurde */
bd.menuZustand = (o, Bk) => { if (o.d !== mzD) { mzD = o.d; try { mzT = Bk.schnell({ ...Bk.def, ...o.d }).map(a => a.l || '').join() + '|'; } catch (e) { mzT = ''; } } return mzT; };
/* 🎨 Farbe, Stärke, Linienart nachträglich ändern: Handschrift, Marker, Formen, Text – auch mehrere zusammen */
const gewaehlt = () => S.sel && S.board ? T.page().items.filter(i => S.sel.ids.has(i.id) && !i.fest) : [];
const faerbbar = i => i.t === 's' || i.k === 'text';
bd.stilGeht = () => gewaehlt().some(faerbbar);
bd.stilPop = el => {
  const X = I(), alle = gewaehlt().filter(faerbbar); if (!alle.length) return;
  const striche = alle.filter(i => i.t === 's'), marker = striche.length > 0 && striche.length === alle.length && striche.every(i => i.m === 'hl'), linien = striche.filter(i => i.m === 'line'), formen = linien.filter(i => !i.an);
  const setze = (liste, f, zu) => { const ids = new Set(liste.map(i => i.id)); T.snap(); T.page().items = T.page().items.map(i => ids.has(i.id) ? f(i) : i); T.changed && T.changed(); T.render(); T.renderOver(); if (zu) bd.stilPop(el); };
  const farbe = i => i.t === 's' ? i.c : (i.d || {}).c, faerbe = (c, zu) => setze(alle, i => i.t === 's' ? { ...i, c } : { ...i, d: { ...i.d, c } }, zu);
  const W = T.STIFTWAHL, fk = marker ? 'marker' : 'stift', haupt = X.leisteFarben(fk), mehr = (marker ? W.MARKER_MEHR : W.MEHR).filter(c => !haupt.includes(c));
  const sw = (c, g) => h('button', { class: 'sw' + (alle.every(i => farbe(i) === c) ? ' on' : ''), style: { background: c, width: g + 'px', height: g + 'px' }, title: 'Farbe ' + c, onclick: () => faerbe(c, true) });
  const reihe = (...k) => h('div', { class: 'row', style: { gap: '8px', flexWrap: 'wrap', maxWidth: '380px' } }, ...k), titel = t => h('h4', { style: { marginTop: '12px' } }, t);
  const gr = i => X.GROESSEN[i.m === 'hl' ? 'marker' : 'stift'], erste = alle.map(farbe).find(c => /^#[0-9a-f]{6}$/i.test(c || '')) || '#1a1a1a';
  X.openPop(el, h('h4', {}, linien.length === alle.length ? 'Linienfarbe' : 'Farbe'), reihe(...haupt.map(c => sw(c, 48))), h('div', { style: { height: '8px' } }), reihe(...mehr.map(c => sw(c, 36))),
    h('input', { type: 'color', value: erste, title: 'Eigene Farbe', style: { width: '100%', height: '44px', marginTop: '10px' }, onchange: e => faerbe(e.target.value, true) }),
    ...(striche.length ? [titel('Stärke'), reihe(...X.GROESSEN.stift.map((_, n) => h('button', { class: 'big' + (striche.every(i => i.w === gr(i)[n]) ? ' on' : ''), title: 'Stärke ' + X.STAERKE_NAME[n], onclick: () => setze(striche, i => ({ ...i, w: gr(i)[n] }), true) }, X.STAERKE_NAME[n])))] : []),
    ...(linien.length ? [titel('Linienart'), reihe(...[['voll', '━━ durchgezogen'], ['strich', '╍╍ gestrichelt'], ['punktstrich', '─·─ Strichpunkt'], ['punkt', '┈┈ gepunktet']].map(([v, l]) => h('button', { class: 'big' + (linien.every(i => (i.ls || 'voll') === v) ? ' on' : ''), onclick: () => setze(linien, i => { const n = { ...i }; if (v === 'voll') delete n.ls; else n.ls = v; return n; }, true) }, l)))] : []),
    ...(formen.length === alle.length && formen.some(i => i.closed || i.kw || i.fz === 'winkel') ? [h('div', { class: 'stil-form' }, ...T.formFarbZeilen(() => bd.stilPop(el)))] : []));
};
/* ---------- Messen, Klasse, Zeigen: Leiste über dem Dock bzw. Feld neben der Randleiste ---------- */
bd.schnellLage = (el, knopf) => {
  el.classList.toggle('waagerecht', !rand()); $('kontext').classList.remove('auf'); kSig = '';
  if (rand()) return false;
  const r = $('toolbar').getBoundingClientRect(), oben = T.opts.leisteOben; let unten = r.top; if (!oben && !document.body.matches(".seite-links, .seite-rechts")) for (const id of ["seitenPille", "zoomPille"]) { const p = $(id) && $(id).getBoundingClientRect(); if (p && p.height && p.top < r.top) unten = Math.min(unten, p.top); } /* Tablet: über den festen Seiten- und Ansichtsfeldern */ el.style.transform = 'translateX(-50%)'; el.style.left = '50%';
  if (oben) { el.style.bottom = 'auto'; el.style.top = (r.bottom + 8) + 'px'; el.style.maxHeight = (innerHeight - r.bottom - 20) + 'px'; } else { el.style.top = 'auto'; el.style.bottom = (innerHeight - unten + 8) + "px"; el.style.maxHeight = (unten - 70) + 'px'; }
  return true;
};
const crWeg = n => !!T.SCHUELER && /^(Klassenliste|Sitzplan|Phasentimer|Arbeitssymbole|Ampel|Lautstärke|Ruhe)/.test(String(n).replace(/\u00ad/g, '')); /* Schüler-Version */
bd.schnellFavs = (art, f) => art !== 'classroom' ? f : f.length ? f.filter(i => !crWeg(i.slice(10))) : T.SCHUELER ? ['Timer / Stoppuhr', 'Uhr & Datum', 'Namen ziehen', 'Gruppen bilden', 'Würfel', 'Glücksrad'].map(n => 'classroom:' + n) : ['Timer / Stoppuhr', 'Phasentimer', 'Namen ziehen', 'Gruppen bilden', 'Ampel', 'Sitzplan', 'Klassenliste'].map(n => 'classroom:' + n);
bd.dockSchwebt = () => true;

/* ---------- Einfügen: Gruppen, Teile, Favoriten, Zuletzt, Suche ---------- */
const GRUPPEN = [['fav', 'Favoriten', 'stern', []], ['zuletzt', 'Zuletzt benutzt', 'uhr', []], ['mein', 'Meine Sachen', 'ordner', ['Vorlagen', 'Arbeitsblaetter']], ['medien', 'Bild, PDF, Text', 'bild', ['Medien', 'Emojis']], ['qr', 'QR-Code', 'qr', ['+qr']],
  ['mathe', 'Mathe', 'rechnen', ['Mathe', '+erkl', '+mathe', 'Körper', 'Formeln', 'Geld']], ['sprache', 'Sprachen', 'sprache', ['Sprachen', '+englisch']], ['nawi', 'NaWi und Technik', 'kolben', ['NaWi', '+nawi', 'Skelette', 'Technik']],
  ['geschichte', 'Geschichte', 'tempel', ['Geschichte']], ['politik', 'Politik', 'waage', ['Politik']], ['welt', 'Erdkunde', 'welt', ['Gesellschaft']], ['karten', 'Karten', 'karte', ['Karten']], ['wirtschaft', 'Wirtschaft', 'geld', ['Wirtschaft', '+wirtschaft']], ['religion', 'Religion', 'herz', ['Religion']],
  ['musik', 'Musik', 'note', ['Musik']], ['kunst', 'Kunst', 'palette', ['Kunst']], ['sport', 'Sport', 'ball', ['Sport']], ['hauswirtschaft', 'Hauswirtschaft', 'topf', ['Hauswirtschaft', '+hauswirtschaft']], /* Fächer wieder einzeln, jedes mit ☆ */ ['struktur', 'Struktur, Diagramme', 'struktur', ['Struktur', 'Diagramme']],
  ['spiele', 'Spiele', 'spiel', ['+spiele']], ['uebung', 'Übungen', 'haken', ['Uebungen']], ['stunde', 'Stunde und Klasse', 'klasse', ['Stunde', 'Klassenleben', 'Belehrungen', 'Feedback', 'Bewertung', 'Gebete']], ['lernen', 'Lernen und Heft', 'buch', ['Lernen', 'Mitschrift']]];
/* Vorlagen = zum Ausfüllen, Aufgaben = fertige Aufgaben mit Lösung. Diese Kacheln stehen deshalb unter „Aufgaben“ statt unter „Vorlagen“ ihres Fachs. */
const FERTIG = { Mathe: [['Daten und Zufall', ['Vierfeldertafel ausfüllen']]], NaWi: [['Biologie: Vererbung', ['Kreuzungsschema ausfüllen', 'Stammbaum: Erbgang bestimmen']]], Hauswirtschaft: [['Kochen und Rechnen', ['Rezept umrechnen']]],
  Sprachen: [['Deutsch', ['Kommas setzen', 'Rechtschreibung üben', 'Stadtplan: Wegbeschreibung', 'Gedicht: Reimschema bestimmen', 'Rollenkarten für Diskussionen']], ['Englisch', ['Stadtplan: Asking the way', 'Dialogkarten (Einkaufen, Arzt, Restaurant …)', 'Hörverstehen: Listening']]], Wirtschaft: [['Geld im Alltag', ['Gehaltsabrechnung', 'Rechnung', 'Online-Überweisung', 'Handyvertrag vergleichen', 'Ratenkauf']]] };
const FERTIG_IN = { mathe: 'Mathe', nawi: 'NaWi', hauswirtschaft: 'Hauswirtschaft', englisch: 'Sprachen', wirtschaft: 'Wirtschaft' };
const istFertig = (kat, name) => (FERTIG[kat] || []).some(g => g[1].includes(name));
bd.ohneFertige = (l, kat) => { if (FERTIG[kat]) { const box = h('div', {}, ...l); for (const t of box.querySelectorAll('.tile')) if (istFertig(kat, I().kachelName(t))) t.remove();
  for (const d of box.querySelectorAll('details.ein-fach')) { const n = d.querySelectorAll('.tile').length; if (n) d.querySelector('summary small').textContent = n; else d.remove(); } return [...box.childNodes]; } return l; };
const PLUS = { '+wirtschaft': 'Aufgaben', '+hauswirtschaft': 'Aufgaben', '+erkl': 'Erklärungen', '+mathe': 'Aufgaben', '+englisch': 'Aufgaben', '+nawi': 'Aufgaben', '+spiele': 'Spiele', '+qr': 'QR-Code' };
let gruppe = 'mathe', teil = '', letzteKat = null;
const ohneEmoji = s => String(s).replace(/^[^\p{L}\p{N}]+/u, '').trim();
const katName = id => PLUS[id] || ohneEmoji((I().EINF_KAT.find(k => k[0] === id) || [id, id])[1]).replace(/^Bilder & Text$/, 'Bild, PDF, Text').replace(/^Mathe$/, 'Vorlagen').replace(/^Naturwissenschaft$/, 'Vorlagen').replace(/^Sprache$/, 'Vorlagen').replace(/^(Wirtschaft|Hauswirtschaft)$/, 'Vorlagen');
const gruppenListe = () => { const bek = new Set(GRUPPEN.flatMap(g => g[3])), rest = I().EINF_KAT.map(k => k[0]).filter(k => !bek.has(k)); return rest.length ? [...GRUPPEN, ['weiter', 'Weitere', 'mehr', rest]] : GRUPPEN; };
const katFavName = k => { if (k === '+spiele') return 'Spiele (ganze Kategorie)'; if (k === '+qr') return 'QR-Code'; const g = gruppenListe().find(x => x[3].find(y => y[0] !== "+") === k); return g ? g[1] + " (ganze Kategorie)" : katName(k); };
const vorhanden = id => { if (id === '+erkl') return !!(T.RECHENWEGE && T.RECHENWEGE.length); if (id === '+spiele') return !!T.SPIELE; if (id === '+qr') return !!T.qrInhalt; if (id[0] === '+') return !!FERTIG_IN[id.slice(1)] || Object.values(T.AUFGABEN || {}).some(A => I().KAT_FACH(A.kat || '') === id.slice(1)); const t = I().EINF_TEILE[id]; return id === 'Arbeitsblaetter' ? !!T.arbeitsblaetterPanel : id === 'Belehrungen' || !t || t.some(k => T.BAUSTEINE[k.split(':')[0]]); };
const svgBild = s => h('img', { src: 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(s), alt: '', loading: 'lazy' });
/* Inhalt einer Kategorie (auch für Favoriten und Schnelllisten) */
bd.katInhalt = kat => {
  const X = I(), alt = X.einfKat; X.einfKat = kat;
  try { const l = [].concat(X.einfuegenInhaltKat()).slice(1).filter(Boolean); return gliedern(l, kat); } finally { X.einfKat = alt; }
};
/* Viele Kacheln: Fächer mit aufklappbaren Zwischenüberschriften (Reihenfolge der Kacheln = EINF_TEILE, danach die Gerüste). 🧩 Tafelbilder nennen ihre Überschrift selbst (T.KACHEL_GRUPPE). */
const FACH_GRUPPEN = { Struktur: [['Ordnen und Sammeln', /./]], Wirtschaft: [['Grundlagen und Steuern', /./]], NaWi: [['Chemie', /^(periodensystem|nw_aggregat)/], ['Physik', /^(schaltzeichen|nawi_)/], ['Biologie', /./]], Geschichte: [['Quellen und Altertum', /./]], Politik: [['Demokratie und Mitwirkung', /./]], Gesellschaft: [['Mensch und Raum', /^bevoelkerung/], ['Naturraum und Klima', /./]],
  Religion: [['Verantwortung und Werte', /dilemma/], ['Religionen', /./]], Technik: [['Informatik', /^it_(eva|binaer|ascii)/], ['Technik', /./]], Mathe: [['Zahlen, Brüche, Geometrie', /./]], Musik: [['Noten und Instrumente', /./]], Kunst: [['Farbe, Perspektive, Bildanalyse', /./]], Sport: [['Felder, Teams, Turniere', /./]], Hauswirtschaft: [] };
const GERUEST_GRUPPE = { NaWi: 'Forschen und Versuche', Gesellschaft: 'Naturraum und Klima', Mathe: 'Sachaufgaben (Gerüste)' };
const SP_GRUPPEN = ['Deutsch: Wort, Satz und Text', 'Deutsch: Übersichten', 'Deutsch: Schreibpläne', 'Deutsch: Üben an der Tafel', 'Englisch und weitere Sprachen'];
function gliedern(l, kat) {
  if (kat !== 'Sprachen' && !FACH_GRUPPEN[kat]) return l;
  const i = l.findIndex(e => e.classList && e.classList.contains('tiles')); if (i < 0) return l;
  const spr = kat === 'Sprachen', KG = T.KACHEL_GRUPPE || {}, G = FACH_GRUPPEN[kat] || [], gv = (T.GERUEST_VORLAGEN || {})[kat] || [];
  const keys = [...(I().EINF_TEILE[kat] || []).filter(k => T.BAUSTEINE[k.split(':')[0]]).map(k => KG[k] || (spr ? SP_GRUPPEN[k.startsWith('de_uebersicht') ? 1 : /^en_|^vokabeln/.test(k) ? 4 : 0] : (G.find(g => g[1].test(k)) || ['Weitere'])[0])),
    ...gv.map(v => spr ? SP_GRUPPEN[typeof v[2] === 'function' ? 3 : /Writing/.test(v[1]) ? 4 : 2] : GERUEST_GRUPPE[kat] || 'Weitere')];
  const k = [...l[i].children]; if (k.length !== keys.length) return l; /* unerwartet: lieber ungegliedert */
  const namen = [...new Set(spr ? [...SP_GRUPPEN.slice(0, 4), ...keys] : kat === 'NaWi' ? ['Forschen und Versuche', 'Biologie', 'Chemie', 'Physik', ...keys] : keys)].filter(n => keys.includes(n));
  const auf = T.opts.einAuf || {}; /* gemerkt: aufgeklappte Überschriften */
  const teile = namen.map((n, g) => { const x = k.filter((_, j) => keys[j] === n), id = kat + '/' + n, el = h('details', { class: 'ein-fach' }, h('summary', {}, h('span', {}, n), h('small', {}, String(x.length))), h('div', { class: 'tiles' }, ...x));
    el.open = id in auf ? auf[id] : k.length <= 20; el.addEventListener('toggle', () => { T.opts.einAuf = { ...(T.opts.einAuf || {}), [id]: el.open }; T.saveOpts(); }); return el; });
  return [...l.slice(0, i), ...teile, ...l.slice(i + 1)];
}
const rwKachel = (id, name, bild, run) => { const el = h('button', { class: 'tile', onclick: run }, bild, name); T.favStern('einfuegen:rw:' + id, el); return el; };
function erklaerungen() {
  const alle = h("button", { class: "big", title: "Übersicht aller Erklärungen mit eigener Suche", onclick: () => { T.rwZurueck = "einfuegen"; I().zeigeDock("mathe-rechenwege"); } }, sym("buch"), "Übersicht aller Erklärungen"); T.favStern("einfuegen:rwalle", alle);
  const aus = new Map(), dazu = (g, el) => { if (!aus.has(g)) aus.set(g, []); aus.get(g).push(el); };
  for (const r of T.RECHENWEGE || []) dazu(r.gruppe, rwKachel(r.id, r.name, svgBild(r.svg), () => T.rechenwegSchritte(r.id)));
  for (const x of T.RECHENWEGE_EXTRA || []) if (x.da()) dazu(x.gruppe, rwKachel(x.id, x.name, x.k && T.thumb && T.BAUSTEINE[x.k] ? h('img', { src: T.thumb(x.k), alt: '' }) : h('div', { class: 'em' }, x.em || '📘'), () => x.run()));
  return [alle, ...[...aus].flatMap(([g, l]) => [h('h4', { class: 'ein-unter' }, g), h('div', { class: 'tiles' }, ...l)])];
}
const aufgabeOeffnen = (k, fach) => { T.opts.aufTyp = k; T.saveOpts(); I().aufFachSetzen(fach); I().matheWahl = 'gen'; I().zeigeDock('aufgaben'); };
function aufgaben(fach) {
  const X = I(), aus = /^(haus)?wirtschaft$/.test(fach) ? [] : [h('div', { class: 'row ein-kn' }, h('button', { class: 'big', onclick: () => { X.aufFachSetzen(fach); X.matheWahl = 'meine'; X.zeigeDock('aufgaben'); } }, sym('stern'), 'Meine Aufgaben'))];
  if (fach === 'mathe' && T.SACHAUFGABEN) for (const titel of ['Sachaufgaben', 'Achsensymmetrie']) aus.push(h('h4', { class: 'ein-unter' }, titel), h('div', { class: 'tiles' }, ...T.SACHAUFGABEN.filter(a => (a.titel || 'Sachaufgaben') === titel).map(a => { const el = h('button', { class: 'tile', onclick: a.run }, h('img', { src: a.bild(), alt: '' }), a.name); T.favStern('einfuegen:sa:' + a.id, el); return el; })));
  const fk = FERTIG_IN[fach]; if (fk) for (const [titel, namen] of FERTIG[fk]) { const l = namen.map(n => listenKachel('einfuegen:' + fk + ':' + n)).filter(Boolean); for (const e of l) e.querySelector('.tile-art').remove(); if (l.length) aus.push(h('h4', { class: 'ein-unter' }, titel), h('div', { class: 'tiles' }, ...l)); }
  for (const [kat, titel] of T.AUFGABEN_KAT || []) { if (X.KAT_FACH(kat) !== fach) continue; const l = Object.entries(T.AUFGABEN).filter(([, A]) => A.kat === kat); if (!l.length) continue;
    aus.push(h('h4', { class: 'ein-unter' }, titel), h('div', { class: 'auf-kacheln' }, ...l.map(([k, A]) => { const id = 'aufgaben:' + k, an = X.leistenFavs('aufgaben').includes(id);
      return h('div', { class: 'auf-kachel' }, h('button', { onclick: () => aufgabeOeffnen(k, fach) }, h('b', {}, A.name), h('small', {}, 'Jahrgang ' + (A.jg[0] === A.jg[1] ? A.jg[0] : A.jg[0] + ' bis ' + A.jg[1]))), h('button', { class: 'auf-stern' + (an ? ' an' : ''), 'aria-label': 'Favorit', title: 'Favorit', onclick: e => { X.favUmschalten('aufgaben', id); const n = X.leistenFavs('aufgaben').includes(id); e.currentTarget.classList.toggle('an', n); } }, sym('stern'))); }))); }
  return aus;
}
const teilInhalt = id => id === '+erkl' ? erklaerungen() : id === '+spiele' ? T.SP.kacheln() : id === '+qr' ? [h('p', { class: 'hint' }, 'Link oder Text eingeben, dann „Auf die Tafel“. Das geht auch ohne Internet.'), T.qrInhalt().box] : id[0] === '+' ? aufgaben(id.slice(1)) : bd.ohneFertige(bd.katInhalt(id), id);
/* Kachel zu einer Favoriten-/Zuletzt-Kennung */
const katCache = new Map();
bd.leereCache = () => katCache.clear();
const kacheln = kat => { if (!katCache.has(kat)) { const box = h('div', {}, ...bd.katInhalt(kat)); katCache.set(kat, [...box.querySelectorAll('.tile, .formel')].map(el => ({ id: 'einfuegen:' + kat + ':' + (el.classList.contains('formel') ? el.title : I().kachelName(el)), name: el.classList.contains('formel') ? el.title : I().kachelName(el), el, kat }))); } return katCache.get(kat); };
bd.kacheln = kat => kat === '+spiele' ? T.SPIELE.map(s => ({ id: 'einfuegen:sp:' + s.id, name: s.name, el: h('button', { class: 'tile', onclick: s.run }, h('div', { class: 'em' }, s.em), s.name), kat })) : kacheln(kat);
function finde(id) {
  const X = I();
  if (id.startsWith('aufgaben:')) { const k = id.slice(9), A = (T.AUFGABEN || {})[k]; return A ? { id, name: A.name, art: 'Aufgaben', run: () => aufgabeOeffnen(k, X.KAT_FACH(A.kat || '')) } : null; }
  if (id.startsWith('classroom:') || id.startsWith('werkzeuge:')) { const a = id.split(':')[0], x = X.leistenKacheln(a).find(y => y.id === id && !crWeg(y.name)); return x ? { ...x, art: a === 'classroom' ? 'Klasse' : 'Messen', run: () => x.el.click() } : null; }
  const so = (T.FAV_SONDER || []).find(s => id.startsWith(s.prefix));
  if (so) { const r = id.slice(so.prefix.length), n = so.name(r); if (!n) return null; const rw = so.prefix === 'einfuegen:rw:' && (T.RECHENWEGE || []).find(x => x.id === r); return { id, name: n, art: so.prefix === 'einfuegen:rw:' ? 'Erklärung' : so.prefix === 'einfuegen:sp:' ? 'Spiel' : so.prefix === 'einfuegen:ab:' ? 'Arbeitsblatt' : so.prefix === 'einfuegen:sa:' ? 'Aufgaben' : 'Vorlage', bild: rw ? svgBild(rw.svg) : null, sy: so.sym, run: () => so.run(r) }; }
  const kat = id.split(':')[1]; if (!kat || !X.EINF_KAT.some(k => k[0] === kat)) return null;
  let x = kacheln(kat).find(y => y.id === id); if (!x && kat === 'Gesellschaft') for (const k2 of ['Geschichte', 'Politik']) x = x || kacheln(k2).find(y => y.id === id.replace(':Gesellschaft:', ':' + k2 + ':')); /* ältere Favoriten */ return x ? { ...x, art: istFertig(kat, x.name) ? 'Aufgaben' : katName(x.kat || kat) === 'Vorlagen' ? 'Vorlage' : katName(x.kat || kat), run: () => x.el.click() } : null;
}
function merke(id) { const l = (Array.isArray(T.opts.einfZuletzt) ? T.opts.einfZuletzt : []).filter(x => x !== id); l.unshift(id); T.opts.einfZuletzt = l.slice(0, 24); T.saveOpts(); }
function listenKachel(id) { const x = finde(id); if (!x) return '';
  const b = x.bild || (x.el && x.el.querySelector('img') ? x.el.querySelector('img').cloneNode() : x.el && x.el.querySelector('.em') ? x.el.querySelector('.em').cloneNode(true) : h('div', { class: 'em' }, x.sy || sym('rechnen')));
  const el = h('button', { class: 'tile', 'data-fid': id, onclick: x.run }, b, h('span', {}, x.name, h('small', { class: 'tile-art' }, x.art)));
  if (id.startsWith('einfuegen:')) T.favStern(id, el); return el; }
/* Favoriten nach Fach bzw. Bereich gegliedert, darin nach Art (Vorlagen, Erklärungen, Aufgaben …) */
let favTeil = '';
const FAV_ART = { Vorlage: 'Vorlagen', Erklärung: 'Erklärungen', Arbeitsblatt: 'Arbeitsblätter', Eigene: 'Eigene Vorlagen' }, FAV_RANG = ['Vorlagen', 'Erklärungen', 'Aufgaben', 'Arbeitsblätter', 'Eigene Vorlagen'];
function favOrt(id) { // [Gruppe, Art]
  if (id.startsWith('aufgaben:')) { const A = (T.AUFGABEN || {})[id.slice(9)]; const f = A ? I().KAT_FACH(A.kat || '') : 'mathe'; return [f === 'englisch' ? 'sprache' : f, 'Aufgaben']; }
  if (id.startsWith('kat:')) { const g = gruppenListe().find(x => x[3].includes(id.slice(4))); return [g ? g[0] : 'weiter', 'Bereiche']; }
  if (id.startsWith('einfuegen:rw')) return ['mathe', 'Erklärungen'];
  if (id.startsWith('einfuegen:sa:')) return ['mathe', 'Aufgaben'];
  if (id.startsWith('einfuegen:sp:')) return ['spiele', 'Spiele'];
  if (id.startsWith('einfuegen:ab')) return ['mein', 'Arbeitsblätter'];
  if (id.startsWith('einfuegen:vl')) return ['mein', 'Eigene Vorlagen'];
  let kat = id.split(':')[1]; if (kat === 'Gesellschaft') { const x = kacheln(kat).some(y => y.id === id) ? null : ['Geschichte', 'Politik'].find(k2 => kacheln(k2).some(y => y.id === id.replace(':Gesellschaft:', ':' + k2 + ':'))); if (x) kat = x; } const g = gruppenListe().find(x => x[3].includes(kat)), n = istFertig(kat, id.split(':').slice(2).join(':')) ? 'Aufgaben' : katName(kat); return [g ? g[0] : 'weiter', FAV_ART[n] || n];
}
function favoriten() {
  const X = I(), alle = [...X.leistenFavs('einfuegen'), ...X.leistenFavs('aufgaben')], nach = new Map();
  for (const id of alle) { const el = id.startsWith('kat:') ? h('button', { class: 'big', onclick: () => zeigeKat(id.slice(4)) }, katFavName(id.slice(4))) : listenKachel(id); if (!el) continue; // gibt es nicht mehr
    const [g, a] = favOrt(id); if (!nach.has(g)) nach.set(g, new Map()); const m = nach.get(g); if (!m.has(a)) m.set(a, []); m.get(a).push(el); }
  if (!nach.size) return [h('p', { class: 'hint' }, 'Noch keine Favoriten. Den Stern an einer Kachel antippen, dann steht sie hier – nach Fächern geordnet.')];
  const gr = gruppenListe().filter(g => nach.has(g[0])), zahl = g => [...nach.get(g).values()].reduce((s, l) => s + l.length, 0); if (favTeil && !nach.has(favTeil)) favTeil = '';
  const aus = [];
  if (gr.length > 1) aus.push(h('div', { class: 'ein-teile' }, ...[['', 'Alle'], ...gr.map(g => [g[0], g[1] + ' (' + zahl(g[0]) + ')'])].map(([id, n]) => h('button', { class: 'chip' + (favTeil === id ? ' on' : ''), onclick: () => { favTeil = id; X.zeigeDock('einfuegen'); } }, n))));
  for (const g of gr) { if (favTeil && g[0] !== favTeil) continue;
    const m = nach.get(g[0]), arten = [...m.keys()].sort((a, b) => (FAV_RANG.indexOf(a) + 1 || (a === 'Bereiche' ? 0 : 9)) - (FAV_RANG.indexOf(b) + 1 || (b === 'Bereiche' ? 0 : 9)));
    const sek = h('section', { class: 'fav-fach' }, h('h3', {}, sym(g[2]), g[1]));
    for (const a of arten) { const l = m.get(a);
      if (a === 'Bereiche') { sek.append(h('div', { class: 'row ein-kn' }, ...l)); continue; }
      const text = e => (e.querySelector('span:not(.fav-stern)') || e).textContent; l.sort((x, y) => text(x).localeCompare(text(y), 'de'));
      if (arten.filter(x => x !== 'Bereiche').length > 1) sek.append(h('h4', { class: 'ein-unter' }, a));
      if (a === 'Aufgaben' && l.some(e => (e.dataset.fid || '').startsWith('aufgaben:'))) sek.append(h('div', { class: 'row ein-kn' }, h('button', { class: 'big', title: 'Niveau wählen, Thema antippen: 8 Aufgaben liegen auf der Tafel', onclick: () => { X.schliesseDock(); X.leisteOderDock('aufgaben'); } }, sym('rechnen'), 'Gleich 8 Aufgaben auf die Tafel')));
      sek.append(h('div', { class: 'tiles' }, ...l)); }
    aus.push(sek); }
  return aus;
}
const zuletzt = () => { const l = Array.isArray(T.opts.einfZuletzt) ? T.opts.einfZuletzt : []; return l.length ? [h('div', { class: 'tiles' }, ...l.map(listenKachel))] : [h('p', { class: 'hint' }, 'Was Sie einfügen, steht danach hier.')]; };
function zeigeKat(id) { const g = gruppenListe().find(x => x[3].includes(id)); if (g) { gruppe = g[0]; teil = id; } I().einfSuche = ''; if (id[0] !== '+') { I().einfKat = id; letzteKat = id; } I().zeigeDock('einfuegen'); }
bd.zeigeKat = zeigeKat;
bd.zeigeGruppe = g => { gruppe = g; teil = ""; I().einfSuche = ""; letzteKat = I().einfKat; bdErst = true; I().zeigeDock("einfuegen"); };

/* ----- Suche: alles Einfügbare, Klasse, Messen, Zeigen und Funktionen ----- */
const norm = s => I().suchNorm(s).replace(/ae/g, "a").replace(/oe/g, "o").replace(/ue/g, "u");
let index = null, indexBoard = null;
function baueIndex() {
  const X = I(); if (index && indexBoard === (S.board && S.board.fach)) return index; indexBoard = S.board && S.board.fach; index = [];
  const n = norm, dazu = (gr, name, worte, mach) => index.push({ gr, name, t: n(name + ' ' + gr + ' ' + (worte || '')), mach });
  for (const [kat, l] of X.EINF_KAT) { if (!vorhanden(kat) || kat === 'Skelette' && false) continue; const kn = ohneEmoji(l); dazu('Bereiche', kn, '', { run: () => zeigeKat(kat) });
    if (['Vorlagen', 'Arbeitsblaetter', 'Emojis', 'Geld', 'Gebete'].includes(kat)) continue;
    try { for (const x of kacheln(kat)) dazu(istFertig(kat, x.name) ? 'Aufgaben' : kn, x.name, x.el.textContent + ' ' + kn, { id: x.id }); } catch (e) {} }
  for (const r of T.RECHENWEGE || []) dazu('Erklärungen', r.name, r.gruppe + ' erklärung rechenweg mathe schritt', { id: 'einfuegen:rw:' + r.id });
  for (const x of T.RECHENWEGE_EXTRA || []) if (x.da()) dazu('Erklärungen', x.name, x.gruppe + ' erklärung mathe teiler vielfache ggt kgv', { id: 'einfuegen:rw:' + x.id });
  for (const x of T.SPIELE || []) dazu('Spiele', x.name, 'spiel game ' + x.fach + ' ' + x.w, { id: 'einfuegen:sp:' + x.id });
  for (const x of T.SACHAUFGABEN || []) dazu('Aufgaben', x.name, x.titel ? 'mathe geometrie spiegeln' : 'sachaufgabe textaufgabe skizze rechenweg mathe rechenart addition subtraktion multiplikation division dreisatz', { id: 'einfuegen:sa:' + x.id });
  const kt = Object.fromEntries(T.AUFGABEN_KAT || []); for (const [k, A] of Object.entries(T.AUFGABEN || {})) dazu('Aufgaben', A.name, 'aufgaben üben ' + (kt[A.kat] || '') + ' klasse jahrgang ' + A.jg.join(' '), { id: 'aufgaben:' + k });
  for (const x of X.leistenKacheln('classroom')) if (!crWeg(x.name)) dazu('Klasse', x.name, 'classroom', { id: x.id });
  for (const x of X.leistenKacheln('werkzeuge')) dazu('Messen und Rechnen', x.name, 'werkzeuge', { id: x.id });
  for (const b of h('div', {}, ...X.hervorInhalt(() => {}, true, () => {})).querySelectorAll('button')) dazu('Zeigen', ohneEmoji(b.querySelector('b').textContent), 'hervorheben ' + b.textContent, { run: () => b.click() });
  const F = (name, worte, fn) => dazu('Funktionen', name, worte, { run: fn });
  F('Neue Seite', 'seite hinzufügen', X.neueSeite); F('Hintergrund und Seiten', 'kariert liniert punkte noten schwarz grün inhaltsverzeichnis', X.seitenPop); F('Präsentieren', 'vollbild folien', () => $('bPraes').click()); F('Animation', 'effekt reihenfolge', () => $('bAnim').click());
  F('Video und Aufnahme', 'film stop motion kamera youtube', () => $('bVideo').onclick({ currentTarget: $('bVideo') })); F('Import und Export', 'pdf png word powerpoint drucken datei', () => X.exportPop($('bTeilen'))); F('Speichern', 'sichern datei', () => X.speichern(true)); F('Als Vorlage oder Meine Aufgaben speichern', 'vorlage', () => $('bSave').onclick({ currentTarget: $('bMehr') }));
  F('QR-Code', 'qr code link teilen', () => zeigeKat('+qr'));
  F('Claasmath öffnen', 'claasmath mathe üben erklären escape room klasse 5 6', () => bd.claasmathOeffnen());
  F('Digitales Labor öffnen', 'labor versuch versuche experiment physik chemie biologie technik simulation', () => bd.laborOeffnen());
  F('Einstellungen', 'stift finger board leiste pin ordner', () => X.settingsDialog()); F('Vollbild', 'ganzer bildschirm', () => $('bFull').click()); F('Dunkel oder hell', 'ansicht thema nacht', () => $('bThema').click()); F('Dock oder Randleiste wechseln', 'bedienung ansicht umschalten', () => bd.setBedienung(rand() ? 'dock' : 'rand')); F('Favoritenleiste', 'stifte', () => T.paletteZeigen && T.paletteZeigen(!T.opts.palette));
  F('Ansicht sperren oder lösen', 'zoom zoomen verschieben sperren fixieren festhalten schloss feststellen', () => setTimeout(() => bd.festUm($('navFest')), 80)); F('Seite leeren', 'wischen alles löschen', X.seiteLeeren); F('Meine Aufgaben', 'eigene aufgaben sammlung', () => { X.matheWahl = 'meine'; X.zeigeDock('aufgaben'); }); if (T.hilfe) F('Hilfe und Lernvideos', 'anleitung', () => T.hilfe()); if (T.sicherungDialog) F('Sicherung', 'backup wiederherstellen', () => T.sicherungDialog()); if (T.hausaufgabenheft) F('Aufgaben und Notizen', 'heft', () => T.hausaufgabenheft());
  if (T.taschenrechner) F('Taschenrechner', 'rechner', () => T.taschenrechner());
  return index;
}
/* eigene Arbeitsblätter und Vorlagen liegen im Ordner – erst beim Suchen nachladen */
function treffer(q, ziel) {
  const X = I(), woerter = norm(q).split(/\s+/).filter(Boolean), ix = baueIndex(), such = ws => ix.filter(x => ws.every(w => x.t.includes(w)));
  let l = such(woerter); if (!l.length) l = such(woerter.map(w => w.length > 4 ? w.slice(0, -1) : w)); if (!l.length) l = such(woerter.map(w => w.length > 5 ? w.slice(0, -2) : w)); /* „Vokabeln“ findet auch „Vokabeltabelle“ */
  const gr = new Map(); for (const x of l) { if (!gr.has(x.gr)) gr.set(x.gr, []); gr.get(x.gr).push(x); }
  ziel.innerHTML = '';
  const rang = { Bereiche: 0, Erklärungen: 1, Aufgaben: 2, Funktionen: 9 }, sort = [...gr].sort((a, b) => (rang[a[0]] ?? 3) - (rang[b[0]] ?? 3));
  for (const [g, li] of sort) { ziel.append(h('h3', {}, g));
    const knopf = li.filter(x => x.mach.run), kach = li.filter(x => x.mach.id);
    if (knopf.length) ziel.append(h('div', { class: 'row ein-kn' }, ...knopf.map(x => h('button', { class: 'big', onclick: () => { if (g !== 'Bereiche') I().schliesseDock(); x.mach.run(); } }, x.name))));
    if (kach.length) ziel.append(h('div', { class: 'tiles' }, ...kach.slice(0, 40).map(x => listenKachel(x.mach.id)))); }
  if (!l.length) ziel.append(h('p', { class: 'hint' }, 'Nichts gefunden. Anderes Wort versuchen, zum Beispiel „Bruch“, „Timer“ oder „kariert“.'));
}
let sucheT = 0;
bd.einfuegen = () => {
  const X = I();
  if (X.einfKat !== letzteKat) { letzteKat = X.einfKat; const g = gruppenListe().find(x => x[3].includes(X.einfKat)); if (g && bdErst) { gruppe = g[0]; teil = X.einfKat; } bdErst = true; }
  let g = gruppenListe().find(x => x[0] === gruppe) || gruppenListe()[3];
  const teile = g[3].filter(vorhanden); if (teil && !teile.includes(teil)) teil = '';
  const links = h('div', { class: 'ein-links' }, h('div', { class: 'kats gruppen' }, ...gruppenListe().filter(x => !x[3].length || x[3].some(vorhanden)).map(x => { const b = h('button', { class: 'kat' + (x[0] === g[0] && !X.einfSuche ? ' on' : ''), onclick: () => { gruppe = x[0]; teil = ''; X.einfSuche = ''; X.zeigeDock('einfuegen'); } }, sym(x[2]), h('span', {}, x[1]));
    const haupt = x[0] === 'spiele' ? '+spiele' : x[0] === 'qr' ? '+qr' : x[3].find(k => k[0] !== '+' && vorhanden(k)); if (haupt && x[0] !== 'mein') T.favStern('kat:' + haupt, b); /* ☆ ganze Kategorie (wie bisher: Mathe, Sprachen …) in die Favoriten */ return b; })));
  const ergebnis = h('div', { class: 'einf-treffer', style: { display: 'none' } }), normal = h('div', { class: 'einf-normal' });
  const suchen = q => { const an = !!q.trim(); normal.style.display = an ? 'none' : ''; ergebnis.style.display = an ? '' : 'none'; if (an) treffer(q, ergebnis); };
  const feld = h('input', { type: 'search', class: 'feld einf-suche', placeholder: 'In allen Inhalten und Funktionen suchen', value: X.einfSuche, oninput: e => { X.einfSuche = e.target.value; clearTimeout(sucheT); sucheT = setTimeout(() => suchen(X.einfSuche), 120); }, onkeydown: e => { if (e.key === 'Escape') { e.target.value = X.einfSuche = ''; suchen(''); } } });
  const kopf = h('div', { class: 'ein-kopf' }, h('label', { class: 'ein-suchfeld' }, sym('suche'), feld), h('button', { class: 'ko' + (T.opts.einfOffen ? ' on' : ''), title: 'Nach dem Einfügen geöffnet lassen', onclick: e => { T.opts.einfOffen = !T.opts.einfOffen; T.saveOpts(); e.currentTarget.classList.toggle('on', T.opts.einfOffen); } }, sym('pin'), h('span', {}, 'Offen lassen')));
  if (g[0] === 'fav') normal.append(...favoriten().filter(Boolean)); else if (g[0] === 'zuletzt') normal.append(...zuletzt());
  else {
    if (g[0] === 'nawi') normal.append(h('div', { class: 'row', style: { margin: '0 0 12px' } }, h('button', { class: 'big prim', title: 'Das Digitale Labor in einem eigenen Fenster öffnen: Versuche aus Physik, Chemie, Biologie und Technik', onclick: () => bd.laborOeffnen() }, sym('kolben'), 'Digitales Labor öffnen'))); /* 🔬 Link zum Labor */
    if (g[0] === 'mathe') normal.append(h('div', { class: 'row', style: { margin: '0 0 12px' } }, h('button', { class: 'big prim', title: 'Claasmath in einem eigenen Fenster öffnen: Mathe Klasse 5/6 erklären, üben, Escape-Rooms', onclick: () => bd.claasmathOeffnen() }, sym('claasmath'), 'Claasmath öffnen'))); /* 🧮 Link zu Claasmath */
    if (teile.length > 1) normal.append(h('div', { class: 'ein-teile' }, ...[['', 'Alles'], ...teile.map(t => [t, katName(t)])].map(([id, n]) => { const c = h('button', { class: 'chip' + (teil === id ? ' on' : ''), onclick: () => { teil = id; if (id && id[0] !== '+') { X.einfKat = id; letzteKat = id; } X.zeigeDock('einfuegen'); if (id === 'Arbeitsblaetter' && T.arbeitsblaetterFenster) T.arbeitsblaetterFenster(); } }, n); if (id && id[0] !== '+' && id !== teile.find(k => k[0] !== '+')) T.favStern('kat:' + id, c); return c; })));
    const zeig = teil ? [teil] : teile, abs = zeig.map(id => { const s = h('section', { 'data-kat': id }); if (!teil && zeig.length > 1) s.append(h('h3', {}, katName(id))); normal.append(s); return s; });
    const fuelle = i => { if (i >= zeig.length || (i && !normal.isConnected)) return; try { abs[i].append(...teilInhalt(zeig[i])); } catch (e) { console.warn(e); } if (i) sterne(abs[i]); setTimeout(() => fuelle(i + 1), 30); };
    fuelle(0);
  }
  /* Antippen: merken und – wenn nicht angeheftet – schließen, sobald etwas auf der Tafel liegt */
  const box = h('div', { class: 'ein-inhalt' }, normal, ergebnis);
  box.addEventListener('click', e => {
    if (e.target.closest('.fav-stern')) return; const el = e.target.closest('.tile, .formel, .stbtn'); if (!el) return;
    const kat = (el.closest('[data-kat]') || { dataset: {} }).dataset.kat, id = el.dataset.fid || (kat && kat[0] !== '+' ? 'einfuegen:' + kat + ':' + (el.classList.contains('formel') ? el.title : X.kachelName(el)) : null);
    if (id) merke(id);
    if (!T.opts.einfOffen && !el.closest('.ue-listen-inhalt')) setTimeout(() => { if (X.dockArt === 'einfuegen' && !S.stempelWahl) X.schliesseDock(); }, 60);
  });
  if (X.einfSuche) setTimeout(() => suchen(X.einfSuche), 0);
  return [links, kopf, box];
};
let bdErst = false;
const sterne = wurzel => { const f = new Set(I().leistenFavs('einfuegen')), kat = wurzel.dataset.kat; if (!kat || kat[0] === '+') return;
  wurzel.querySelectorAll('.tile').forEach(el => { if (el.querySelector('.fav-stern')) return; T.favStern('einfuegen:' + kat + ':' + I().kachelName(el), el); }); };
bd.suche = () => { const X = I(); if (!S.board) return; if (X.dockArt !== 'einfuegen') X.zeigeDock('einfuegen'); setTimeout(() => { const f = document.querySelector('#dock .einf-suche'); if (f) { f.focus(); f.select(); } }, 60); };

/* ---------- Startseite ---------- */
const bilder = new Map(); let schlange = Promise.resolve(), laeufNr = 0;
bd.miniatur = (wer, fach, name, oeffnen) => {
  const b = h('button', { class: 'mini', title: 'Öffnen', onclick: oeffnen }), key = wer.join('/') + '|' + fach + '|' + name, nr = laeufNr;
  const zeig = u => { b.append(h('img', { src: u, alt: '' })); };
  if (bilder.has(key)) zeig(bilder.get(key));
  else new IntersectionObserver((es, o) => { if (!es.some(e => e.isIntersecting)) return; o.disconnect(); schlange = schlange.then(async () => { try { const r = await T.ablage.read(wer, fach, name), pg = r.board.pages[0]; const bereit = () => Promise.race([I().ensureImages(pg), new Promise(f => setTimeout(f, 900))]); await bereit(); T.seitenBild(pg, 220, 132); await new Promise(f => setTimeout(f, 150)); await bereit(); const c = T.seitenBild(pg, 220, 132), u = c.toDataURL('image/png'); bilder.set(key, u); zeig(u); } catch (e) {} }); }).observe(b);
  return b;
};
bd.startFertig = A => {
  laeufNr++; const kopf = A.querySelector('.kopf'); if (!kopf || kopf.querySelector('.st-suche') ) return;
  const person = A.classList.contains('person');
  if (person && A.querySelector('.cols')) {
    const erg = h('div', { class: 'st-treffer karte', style: { display: 'none' } }); kopf.after(erg); let alle = null, zt = 0;
    const lade = async () => { if (alle) return alle; alle = []; const F = T.ablage, n = T.opts.lehrkraft; try { for (const kl of ['', ...await F.klassen(n)]) { const wer = F.wer(n, kl); for (const f of Object.keys(await F.faecher(wer))) for (const b of await F.boards(wer, f)) alle.push({ kl, f, b, wer }); } } catch (e) {} return alle; };
    const inp = h('input', { type: 'search', placeholder: 'Tafel suchen: Titel, Klasse, Fach', oninput: e => { clearTimeout(zt); const q = e.target.value.trim(); if (!q) { erg.style.display = 'none'; return; } zt = setTimeout(async () => {
      const l = await lade(), w = I().suchNorm(q).split(/\s+/), t = l.filter(x => { const s = I().suchNorm([x.b.titel, x.kl, x.f, x.b.datum].join(' ')); return w.every(y => s.includes(y)); }).sort((a, b) => String(b.b.datum).localeCompare(String(a.b.datum))).slice(0, 30);
      erg.style.display = ''; erg.innerHTML = ''; erg.append(...(t.length ? t.map(x => h('button', { class: 'st-tr', onclick: async () => { if (S.board && !await I().tafelSichern()) return; try { const r = await T.ablage.read(x.wer, x.f, x.b.name); I().ladeTafel(r.board, r.file); } catch (e) { I().toast('Öffnen fehlgeschlagen: ' + e.message, 4000); } } }, h('b', {}, x.b.titel), h('span', {}, [x.kl || 'ohne Klasse', x.f, (x.b.datum || '').split('-').reverse().join('.')].join(' · ')))) : [h('p', { class: 'hint' }, 'Keine Tafel gefunden.')])); }, 200); } });
    const sp = kopf.querySelector('.spacer'), box = h('label', { class: 'st-suche' }, sym('suche'), inp); if (sp) sp.before(box); else kopf.append(box);
  }
  /* kein Dock/Randleiste-Knopf auf der Startseite – umschalten an der Tafel unter ⋯ › Bedienung */
};

/* ---------- Daten der bisherigen Tafel-App übernehmen (nur lesend) ---------- */
bd.datenUebernehmenZeile = () => {
  if (!window.TAFEL2) return '';
  const d = window.TAFEL2 ? window.TAFEL2.alteDaten() : {}, n = Object.keys(d).length;
  return h('div', { class: 'fld' }, h('b', {}, 'Daten der bisherigen Tafel-App'), n ? h('div', { class: 'row', style: { marginTop: '8px' } }, h('button', { class: 'big', onclick: async () => {
    if (!await I().frage('Klassenlisten, Sitzpläne, Übungslisten und Favoriten der bisherigen Tafel-App auf diesem Gerät hierher kopieren?\n\nFehlendes kommt dazu, Vorhandenes bleibt. Die bisherige App wird nicht verändert.', { ok: 'Kopieren' })) return;
    let k = 0; for (const [s, w] of Object.entries(d)) { if (/^tafelapp\.(pers|pin|sicherung)\./.test(s)) continue;
      if (s === 'tafelapp.opts') { try { const a = JSON.parse(w); for (const x of ['leistenFav', 'favoriten', 'leisteFarben', 'aufLoes', 'platz', 'doppeltipp', 'stiftStaerke', 'druck', 'stiftTempo', 'glatt', 'finger', 'palm', 'handRadierer']) if (a[x] != null && (T.opts[x] == null || x === 'leistenFav' && !Object.keys(T.opts[x] || {}).length)) { T.opts[x] = a[x]; k++; } T.saveOpts(); } catch (e) {} continue; }
      if (localStorage.getItem(s) == null) { localStorage.setItem(s, w); k++; } }
    I().updateToolbar(); I().toast(k ? k + ' Einträge übernommen.' : 'Alles war schon da.', 3000); } }, 'Hierher kopieren')) : h('p', { class: 'hint' }, 'Auf diesem Gerät gibt es keine Daten der bisherigen App.'));
};
})();
/* Koordinatensystem nur im positiven Bereich (1. Quadrant) – reicht für Klasse 5; Werte mit ✏️ Bearbeiten änderbar */
(T.KACHEL_VARIANTEN = T.KACHEL_VARIANTEN || {})['koord:positiv'] = { name: 'Koordinatensystem (nur positiv)', d: { xmin: 0, xmax: 10, ymin: 0, ymax: 8 } };
