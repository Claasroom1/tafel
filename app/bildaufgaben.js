// Tafel-App – 📐 Aufgaben mit Bild (Geometrie, Körper, Brüche Kl. 5/6) für den Aufgabengenerator.
// ERZEUGT von _entwicklung/bildaufgaben.pl – hier nichts ändern.
'use strict';
(function () {
const $ = id => document.getElementById(id);
function el(tag, attr, ...kinder) {
  const e = document.createElement(tag);
  for (const [k, v] of Object.entries(attr || {})) {
    if (k.startsWith("on")) e[k] = v; else if (k === "class") e.className = v; else if (v === false || v == null) continue; else e.setAttribute(k, v === true ? "" : v);
  }
  e.append(...kinder.flat().filter(k => k != null && k !== "")); return e;
}
function svg(html) { const d = document.createElement("div"); d.innerHTML = html; return d.firstElementChild; }   // nur für eigene, feste Zeichnungen
// "3/4", "1 4/8" -> gesetzter Bruch
function br(t) {
  const m = String(t).match(/^(?:(\d+) )?(\d+)\/(\d+)$/); if (!m) return document.createTextNode(t);
  return el("span", { class: "br", role: "img", "aria-label": (m[1] ? m[1] + " und " : "") + m[2] + " durch " + m[3] }, m[1] || null, el("span", {}, el("b", {}, m[2]), el("b", {}, m[3])));
}
// Claasmath lernen: gemeinsamer Kern für Erklärseiten, Übungen und Aufgabenblätter.
// Die Themen stehen in themen-*.js. Eine Aufgabe ist ein Objekt mit
//   auftrag, frage (Text, {3/4} = Bruch, ▢ = Lücke, *fett*), l (Lösungen der Lücken), bild, tipp, weg
//   art: leer = Lücken, "wahl" = eine Antwort, "mehrfach" = alle richtigen, "spalten" = Rechnung im Kästchenraster, "zeichnen" = Zeichenbrett
"use strict";
const TAFEL = "https://claasroom1.github.io/Notebook/";
const INK = "#16324a", BLAU = "#2f77a8", HELL = "#cfe6f2", GELB = "#ffc53d", ROT = "#cf3b30", GRUEN = "#2f7d5b", GRAU = "#4c6375";
const GRUPPEN = [["rechnen", "Rechnen", ROT], ["brueche", "Brüche", "#a86a00"], ["geometrie", "Geometrie", BLAU], ["koerper", "Körper", GRUEN]];
const THEMEN = [], thema = o => THEMEN.push(o);
const STERNE = ["", "★", "★★", "★★★"];

// ---------- Zahlen ----------
function wuerfel(s) { s = s >>> 0; return () => { s = s + 0x6D2B79F5 >>> 0; let t = s; t = Math.imul(t ^ t >>> 15, t | 1); t ^= t + Math.imul(t ^ t >>> 7, t | 61); return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
const ri = (r, a, b) => a + Math.floor(r() * (b - a + 1)), aus = (r, l) => l[ri(r, 0, l.length - 1)];
const misch = (r, l) => { l = [...l]; for (let i = l.length - 1; i > 0; i--) { const j = ri(r, 0, i); [l[i], l[j]] = [l[j], l[i]]; } return l; };
const bis = (f, ok) => { for (let i = 0; i < 5000; i++) { const x = f(); if (ok(x)) return x; } throw new Error("Keine passende Aufgabe gefunden"); };
const ggt = (a, b) => b ? ggt(b, a % b) : a, kgv = (a, b) => a / ggt(a, b) * b;
const fz = n => { const [g, k] = String(n).split("."); return (g.length > 4 ? g.replace(/\B(?=(\d{3})+$)/g, "\u202f") : g) + (k ? "," + k : ""); };
const E = (n, u) => (typeof n === "number" ? fz(n) : n) + "\u00a0" + u;
const B = (z, n) => `{${z}/${n}}`;
const kz = (z, n) => { const g = ggt(z, n); return [z / g, n / g]; };
const gem = (z, n) => z % n === 0 ? String(z / n) : z > n ? `{${Math.floor(z / n)} ${z % n}/${n}}` : B(z, n);   // als gemischte Zahl
const erg = (z, n) => gem(...kz(z, n));
const bl = (z, n, form) => ({ z, n, form: form || "gekuerzt" });   // Bruch als Lösung einer Lücke

// ---------- Text mit Brüchen, Lücken und Fettdruck ----------
function satz(t, luecke) {
  const teil = s => { const x = s.split("▢"); return x.length < 2 ? s : x.flatMap((q, i) => i ? [luecke(true), q] : [q]).filter(q => q !== ""); };
  return String(t).split(/(=⟨[^⟩]+⟩|\{[^}]+\}|\d+\u00a0·\u00a0▢|▢|\*[^*]+\*)/).filter(s => s !== "").map(s => {
    if (s === "▢") return luecke(false);
    if (/\u00a0▢$/.test(s)) return el("span", { style: "white-space:nowrap" }, s.slice(0, -1), luecke(false));   // Faktor und Lücke bleiben zusammen
    if (s[0] === "*") return el("b", {}, s.slice(1, -1));
    if (s.startsWith("=⟨")) { const m = s.slice(2, -1); return el("span", { class: "pf", "aria-label": "gleich, " + m }, el("i", { class: "o" }, el("b", {}, m)), "=", el("i", { class: "u" }, el("b", {}, m))); }   // Rechenpfeile oben und unten
    if (s[0] !== "{") return s;
    if (/^\{[\d ]+\/\d+\}$/.test(s)) return br(s.slice(1, -1));
    const [z, n] = s.slice(1, -1).split("/"); return el("span", { class: "br" }, el("span", {}, el("b", {}, teil(z)), el("b", {}, teil(n))));
  });
}

// ---------- Zeichenhelfer (geben SVG-Text zurück) ----------
const bild = (w, h, z, name) => `<svg viewBox="0 0 ${w} ${h}" ${name ? `role="img" aria-label="${name}"` : 'aria-hidden="true"'} font-family="Segoe UI,system-ui,sans-serif" font-weight="600">${z}</svg>`;
const tx = (x, y, t, g = 26, f = INK, a = "middle") => `<text x="${x}" y="${y}" font-size="${g}" fill="${f}" text-anchor="${a}">${t}</text>`;
const pfad = (d, f = "none", s = INK, w = 3, z = "") => `<path d="${d}" fill="${f}" stroke="${s}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round" ${z}/>`;
// Falten: eine Kopie klappt an der Achse durch m (Richtung w in Grad) um, liegt kurz auf dem Spiegelbild und klappt zurück
const falte = (z, m, w) => `<g class="falt" style="transform-origin:${m[0]}px ${m[1]}px;--w:${w}deg">${z}</g>`;
const vieleck = (l, f, s, w) => pfad("M" + l.map(p => p.map(v => +v.toFixed(2)).join(" ")).join("L") + "Z", f, s, w);
function tb(x, y, t, g = 26, f = INK) {   // Bruch als SVG-Text, y = Mitte
  const m = String(t).match(/^(?:(\d+) )?(\d+)\/(\d+)$/); if (!m) return tx(x, y + g * .35, t, g, f);
  const w = Math.max(m[2].length, m[3].length) * g * .6 + 6, dx = m[1] ? m[1].length * g * .3 + 3 : 0;
  return (m[1] ? tx(x - w / 2 - 2, y + g * .35, m[1], g, f) : "") + tx(x + dx, y - g * .2, m[2], g, f) + `<path d="M${x + dx - w / 2} ${y}h${w}" stroke="${f}" stroke-width="${g / 11}"/>` + tx(x + dx, y + g * .95, m[3], g, f);
}
// Streifen mit n Teilen, z davon gefärbt; zeilen = zusätzlich quer geteilt
function streifen(x, y, b, h, z, n, f = GELB, zeilen = 1, dick) {
  let g = `<rect x="${x}" y="${y}" width="${b}" height="${h}" fill="#fff"/><rect x="${x}" y="${y}" width="${b * z / n}" height="${h}" fill="${f}"/>`;
  for (let i = 1; i < zeilen; i++) g += `<path d="M${x} ${y + h * i / zeilen}h${b}" stroke="${INK}" stroke-width="1.600"/>`;
  for (let i = 1; i < n; i++) g += `<path d="M${(x + b * i / n).toFixed(2)} ${y}v${h}" stroke="${INK}" stroke-width="${dick && i % dick ? 1.6 : 3}" ${dick && i % dick ? 'stroke-dasharray="5 4"' : ""}/>`;
  return g + `<rect x="${x}" y="${y}" width="${b}" height="${h}" fill="none" stroke="${INK}" stroke-width="3.500"/>`;
}
function torte(cx, cy, r, z, n, f = GELB) {
  let g = `<circle cx="${cx}" cy="${cy}" r="${r}" fill="#fff"/>`; const p = i => [cx + r * Math.sin(2 * Math.PI * i / n), cy - r * Math.cos(2 * Math.PI * i / n)].map(v => v.toFixed(1)).join(" ");
  if (z >= n) g += `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${f}"/>`; else if (z) g += `<path d="M${cx} ${cy}L${p(0)}A${r} ${r} 0 ${z / n > .5 ? 1 : 0} 1 ${p(z)}Z" fill="${f}"/>`;
  if (n > 1) for (let i = 0; i < n; i++) g += `<path d="M${cx} ${cy}L${p(i)}" stroke="${INK}" stroke-width="3"/>`;
  return g + `<circle cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="${INK}" stroke-width="3.500"/>`;
}
// Rechnung auf Kästchen. zeilen: Texte gleicher Breite, "k:" davor = kleine rote Überträge. o.strich: [[nach Zeile, von, bis]], o.spalte = hervorgehoben, o.rot = {"z,s"}
function kaestchen(zeilen, o = {}) {
  const c = 44; zeilen = zeilen.map(z => Array.isArray(z) ? { k: true, z } : { k: z.startsWith("k:"), z: [...z.replace(/^k:/, "")] }); const n = Math.max(...zeilen.map(z => z.z.length)), w = (n + 2) * c, h = (zeilen.length + 1) * c; let g = `<rect width="${w}" height="${h}" fill="#fff"/>`;
  if (o.spalte != null) g += `<rect x="${(o.spalte + 1) * c}" y="${c / 2}" width="${c}" height="${zeilen.length * c}" fill="#fff0c2"/>`;
  for (let i = 0; i <= n + 2; i++) g += `<path d="M${i * c} 0V${h}" stroke="#d3e2ec" stroke-width="1.500"/>`; for (let i = 0; i <= zeilen.length; i++) g += `<path d="M0 ${(i + .5) * c}H${w}" stroke="#d3e2ec" stroke-width="1.500"/>`;
  zeilen.forEach(({ k, z }, y) => { z.forEach((t, x) => { if (t !== " ") g += tx((x + 1.5) * c, (y + 1.23) * c - (k ? 4 : 0), t, k ? 22 : 31, k || o.rot && o.rot[y + "," + x] ? ROT : INK); }); });
  for (const [y, x] of o.streich || []) g += `<path d="M${(x + 1.22) * c} ${(y + 1.3) * c}L${(x + 1.78) * c} ${(y + .7) * c}" stroke="${ROT}" stroke-width="3"/>`;
  for (const [y, a, b] of o.strich || []) g += `<path d="M${(a + 1) * c} ${(y + 1.5) * c}H${(b + 2) * c}" stroke="${INK}" stroke-width="3.500"/>`;
  for (const [y1, x1, y2, x2] of o.bogen || []) { const p = [(x1 + 1.22) * c, (y1 + .95) * c], q = [(x2 + 1.72) * c, (y2 + .95) * c], m = [q[0] + 4, p[1] + 2], w = Math.atan2(q[1] - m[1], q[0] - m[0]), sp = (d, l) => [q[0] - l * Math.cos(w + d), q[1] - l * Math.sin(w + d)].map(v => v.toFixed(1)).join(" ");
    g += `<path d="M${p[0]} ${p[1]}Q${m[0]} ${m[1]} ${q[0]} ${q[1]}" fill="none" stroke="${ROT}" stroke-width="2.500" stroke-linecap="round"/><path d="M${sp(.5, 11)}L${q[0]} ${q[1]}L${sp(-.5, 11)}" fill="none" stroke="${ROT}" stroke-width="2.500" stroke-linecap="round" stroke-linejoin="round"/>`; }   // Übertrag-Pfeil
  for (const [x, a, b] of o.pfeil || []) { const X = (x + 1.5) * c, u = (b + .62) * c; g += `<path d="M${X} ${(a + 1.38) * c}V${u - 6}" stroke="${ROT}" stroke-width="2.500" stroke-dasharray="6 5"/><path d="M${X - 7} ${u - 10}L${X} ${u}L${X + 7} ${u - 10}" fill="none" stroke="${ROT}" stroke-width="2.500" stroke-linecap="round" stroke-linejoin="round"/>`; }
  return bild(w, h, g, "Rechnung auf Kästchenpapier");
}

// ---------- Geometrie: alles in cm, y nach unten. Papier 14 x 11, gedruckt wird der Ausschnitt 9 x 7 in Originalgröße ----------
const PAPIER = [14, 11], AUSSCHNITT = [2.5, 2, 9, 7], rad = g => g * Math.PI / 180;
const ri2 = w => [Math.cos(rad(w)), Math.sin(rad(w))], geh = (p, w, d) => { const [a, b] = ri2(w); return [p[0] + a * d, p[1] + b * d]; };
const dist = (p, q) => Math.hypot(p[0] - q[0], p[1] - q[1]), winkel = (p, q) => Math.atan2(q[1] - p[1], q[0] - p[0]) * 180 / Math.PI;
const wdiff = (a, b) => { const d = ((a - b) % 180 + 180) % 180; return Math.min(d, 180 - d); };
const lage = (p, q, w) => { const [a, b] = ri2(w); return { quer: (p[0] - q[0]) * -b + (p[1] - q[1]) * a, laengs: (p[0] - q[0]) * a + (p[1] - q[1]) * b }; };   // p bezogen auf die Gerade durch q
const strich = (p, q, f = INK, w = .07, z = "") => `<path d="M${p[0].toFixed(3)} ${p[1].toFixed(3)}L${q[0].toFixed(3)} ${q[1].toFixed(3)}" fill="none" stroke="${f}" stroke-width="${w}" stroke-linecap="round" ${z}/>`;
const neuStrich = (p, q, f = ROT) => strich(p, q, f, .09, 'class="neu" pathLength="1"');
const gt = (p, t, f = INK, g = .58) => `<text x="${p[0].toFixed(2)}" y="${(p[1] + g * .35).toFixed(2)}" font-size="${g}" font-weight="650" text-anchor="middle" fill="${f}" stroke="#fff" stroke-width=".14" paint-order="stroke">${t}</text>`;
const kreuz = (p, name, dx = .32, dy = -.4, f = INK) => { const s = .14; return `<path d="M${p[0] - s} ${p[1] - s}l${2 * s} ${2 * s}M${p[0] + s} ${p[1] - s}l${-2 * s} ${2 * s}" stroke="${f}" stroke-width=".07" stroke-linecap="round"/>` + (name ? gt([p[0] + dx, p[1] + dy], name, f) : ""); };
function ende2(p, w, l = AUSSCHNITT) {   // Schnittpunkte einer Geraden mit dem Ausschnitt
  const [a, b] = ri2(w), t = []; if (Math.abs(a) > 1e-9) t.push([(l[0] - p[0]) / a, 0], [(l[0] + l[2] - p[0]) / a, 0]); if (Math.abs(b) > 1e-9) t.push([(l[1] - p[1]) / b, 0], [(l[1] + l[3] - p[1]) / b, 0]);
  const s = t.map(x => x[0]).filter(x => { const q = geh(p, w, x); return q[0] > l[0] - .01 && q[0] < l[0] + l[2] + .01 && q[1] > l[1] - .01 && q[1] < l[1] + l[3] + .01; }).sort((x, y) => x - y); return [geh(p, w, s[0]), geh(p, w, s[s.length - 1])];
}
function gerade(p, w, name, f = INK, neu) { const [a, b] = ende2(p, w), r = a[0] <= b[0] ? [a, b] : [b, a], m = geh(r[1], winkel(r[1], r[0]), .55), n = geh(m, winkel(r[0], r[1]) - 90, .42); return (neu ? neuStrich(r[0], r[1], f) : strich(r[0], r[1], f)) + (name ? gt([Math.min(n[0], 11.2), Math.max(n[1], 2.35)], name, f) : ""); }
const rechterWinkel = (p, w1, w2, f = GRUEN) => { const a = geh(p, w1, .6), b = geh(p, w2, .6), kr = ((w2 - w1) % 360 + 360) % 360 < 180 ? 1 : 0, m = geh(p, kr ? w1 + 45 : w1 - 45, .32); return `<path d="M${a.join(" ")}A.6 .6 0 0 ${kr} ${b.join(" ")}" fill="none" stroke="${f}" stroke-width=".06"/><circle cx="${m[0]}" cy="${m[1]}" r=".06" fill="${f}"/>`; };
const karo = (s = .5) => { let g = ""; for (let x = 0; x <= PAPIER[0]; x += s) g += `M${x} 0V${PAPIER[1]}`; for (let y = 0; y <= PAPIER[1]; y += s) g += `M0 ${y}H${PAPIER[0]}`; return `<path d="${g}" stroke="#c3d7e4" stroke-width=".02" fill="none"/>`; };
const GEO = (() => {   // Geodreieck: lange Seite von (-8|0) bis (8|0), Spitze (0|-8), Null in der Mitte
  let g = `<path d="M-8 0H8L0 -8Z" fill="#8fd0e8" fill-opacity=".33" stroke="#2b6f8a" stroke-width=".05" stroke-linejoin="round"/>`, d = "", k = "";
  for (let i = 1; i <= 8; i++) d += `M${-(8 - i / 2) + .3} ${-i / 2}H${8 - i / 2 - .3}`; g += `<path d="${d}" stroke="#2b6f8a" stroke-width=".022" stroke-opacity=".6"/>`;
  for (let m = -70; m <= 70; m++) k += `M${m / 10} 0v${m % 10 ? m % 5 ? -.16 : -.27 : -.4}`; g += `<path d="${k}" stroke="#1d3b57" stroke-width=".022"/><path d="M0 0V-7.600" stroke="${ROT}" stroke-width=".05"/>`;
  k = ""; for (let w = 10; w <= 170; w += 5) { const l = w % 10 ? .16 : .3, c = Math.cos(rad(w)), s = -Math.sin(rad(w)); k += `M${(5.3 * c).toFixed(3)} ${(5.3 * s).toFixed(3)}L${((5.3 - l) * c).toFixed(3)} ${((5.3 - l) * s).toFixed(3)}`; } g += `<path d="${k}" stroke="#1d3b57" stroke-width=".025"/>`;
  for (let c = -7; c <= 7; c++) g += `<text x="${c}" y="-.55" font-size=".36" font-weight="650" text-anchor="middle" fill="#1d3b57">${Math.abs(c)}</text>`;
  return g + `<circle r=".09" fill="${ROT}"/>`;
})();
const ausbild = z => `<svg class="aus" viewBox="${AUSSCHNITT.join(" ")}" aria-hidden="true" font-family="Segoe UI,system-ui,sans-serif"><rect x="0" y="0" width="14" height="11" fill="#fff"/>${z}</svg>`;
const papier = (z, name, nah) => `<svg class="papier" viewBox="${nah ? "2.100 1.700 9.800 7.600" : "0 0 " + PAPIER.join(" ")}" role="img" aria-label="${name || "Zeichnung"}" font-family="Segoe UI,system-ui,sans-serif"><rect width="${PAPIER[0]}" height="${PAPIER[1]}" fill="#fff"/>${z}</svg>`;
const druckbild = z => `<svg class="mm" viewBox="${AUSSCHNITT.join(" ")}" style="width:${AUSSCHNITT[2]}cm;height:${AUSSCHNITT[3]}cm" font-family="Segoe UI,system-ui,sans-serif">${z}</svg>`;

// Zeichenbrett. o = {bild, punkte, geraden:[[p,w]], werkzeug:["geo","linie","punkt"], fang:{s,x,y}}
function zeichenbrett(o) {
  const linien = [], punkte = [], reihe = []; let tool = o.werkzeug.includes("linie") ? "linie" : o.werkzeug.includes("punkt") ? "punkt" : null, start = null, zeiger = new Map(), geo = o.werkzeug.includes("geo") ? { x: 7, y: 10.4, w: 0 } : null, geoAn = !!geo;
  const s = svg(papier(`${o.bild}<g class="zeug"></g>${geo ? `<g class="geo" tabindex="0" role="application" aria-label="Geodreieck. Ziehen verschiebt, der runde Griff dreht. Mit der Tastatur: Pfeiltasten und Q, E."><g>${GEO}</g><g class="griff"><circle cx="0" cy="-3.300" r=".62" fill="#fff" stroke="#2b6f8a" stroke-width=".07"/><path d="M-.28 -3.300a.28 .28 0 1 1 .14 .24M-.42 -3.420l.14 .16 .19 -.12" fill="none" stroke="#2b6f8a" stroke-width=".07" stroke-linecap="round" stroke-linejoin="round"/></g></g>` : ""}`, "Zeichenbrett", !geo));
  s.classList.add("brett2"); const zeug = s.querySelector(".zeug"), g = s.querySelector(".geo");
  const setz = () => { if (g) { g.style.display = geoAn ? "" : "none"; g.setAttribute("transform", `translate(${geo.x} ${geo.y}) rotate(${geo.w})`); } };
  const mal = vor => { zeug.innerHTML = linien.map(l => strich(l[0], l[1], ROT, .09)).join("") + punkte.map(p => kreuz(p, "", 0, 0, ROT)).join("") + (vor ? strich(vor[0], vor[1], ROT, .09, 'opacity=".55"') : start && !zeiger.size ? `<circle cx="${start[0]}" cy="${start[1]}" r=".16" fill="${ROT}"/>` : ""); };
  const ort = e => { const m = s.getScreenCTM().inverse(); return [e.clientX * m.a + e.clientY * m.c + m.e, e.clientX * m.b + e.clientY * m.d + m.f]; };
  const fang = (p, kante) => {   // rastet auf Kästchen, an der Kante des Geodreiecks und an Punkten ein
    if (o.fang) { const f = o.fang; return [f.x + Math.round((p[0] - f.x) / f.s) * f.s, f.y + Math.round((p[1] - f.y) / f.s) * f.s]; }
    if (kante) p = geh([geo.x, geo.y], geo.w, lage(p, [geo.x, geo.y], geo.w).laengs);
    for (const q of o.punkte || []) if (dist(p, q) < .32 && (!kante || Math.abs(lage(q, [geo.x, geo.y], geo.w).quer) < .1)) return [...q];
    return p;
  };
  const anKante = p => { if (!geo || !geoAn) return false; const l = lage(p, [geo.x, geo.y], geo.w); return Math.abs(l.quer) < .48 && Math.abs(l.laengs) < 8.2; };
  const magnet = () => {   // hilft beim genauen Anlegen
    const alle = [...(o.geraden || []), ...linien.map(l => [l[0], winkel(l[0], l[1])])]; let mitte = false;
    for (const [p, w] of alle) for (const d of [0, 90]) if (wdiff(geo.w, w + d) < 2.2) { let n = w + d; while (n - geo.w > 90) n -= 180; while (geo.w - n > 90) n += 180; geo.w = n; const l = lage([geo.x, geo.y], p, w); if (Math.abs(l.quer) < .22) { [geo.x, geo.y] = geh(p, w, l.laengs); if (d) mitte = true; } }
    for (const q of o.punkte || []) { const l = lage(q, [geo.x, geo.y], geo.w); if (Math.abs(l.laengs) < 7.5 && Math.abs(l.quer) < .2) { [geo.x, geo.y] = geh([geo.x, geo.y], geo.w + 90, l.quer); if (!mitte && Math.abs(l.laengs) < .25) [geo.x, geo.y] = q; break; } }
  };
  const zu = f => { mal(); if (o.geaendert) o.geaendert(); };
  const linie = (a, b) => { if (dist(a, b) < .4) return false; linien.push([a, b]); reihe.push("l"); return true; };
  s.onpointerdown = e => {
    if (e.button) return; const p = ort(e), t = e.target.closest(".griff") ? "dreh" : e.target.closest(".geo") && !(tool === "linie" && anKante(p)) && !(tool === "punkt" && anKante(p)) ? "geo" : tool;
    if (!t) return; e.preventDefault(); s.setPointerCapture(e.pointerId);
    if (t === "linie" || t === "punkt") { if ([...zeiger.values()].some(z => z.t === t)) return; const k = anKante(p); zeiger.set(e.pointerId, { t, k, a: fang(p, k), p, weit: false }); if (t === "linie") mal([zeiger.get(e.pointerId).a, zeiger.get(e.pointerId).a]); }
    else zeiger.set(e.pointerId, { t, p, w0: geo.w, a0: winkel([geo.x, geo.y], p) });
  };
  s.onpointermove = e => {
    const z = zeiger.get(e.pointerId); if (!z) return; const p = ort(e);
    if (z.t === "linie") { if (dist(p, z.p) > .25) z.weit = true; mal([z.a, fang(p, z.k)]); return; }
    if (z.t === "punkt") return;
    const andere = [...zeiger.entries()].find(([i, q]) => i !== e.pointerId && (q.t === "geo" || q.t === "dreh"));
    if (andere) { const q = andere[1].p, d = winkel(q, p) - winkel(q, z.p); geo.w += d; const [x, y] = [geo.x - q[0], geo.y - q[1]], [c, si] = ri2(d); geo.x = q[0] + x * c - y * si; geo.y = q[1] + x * si + y * c; }
    else if (z.t === "dreh") geo.w = z.w0 + winkel([geo.x, geo.y], p) - z.a0; else { geo.x += p[0] - z.p[0]; geo.y += p[1] - z.p[1]; }
    geo.x = Math.max(.5, Math.min(PAPIER[0] - .5, geo.x)); geo.y = Math.max(.5, Math.min(PAPIER[1] - .1, geo.y)); z.p = p; setz();
  };
  s.onpointerup = s.onpointercancel = e => {
    const z = zeiger.get(e.pointerId); if (!z) return; zeiger.delete(e.pointerId); const p = ort(e);
    if (e.type === "pointercancel") { mal(); return; }
    if (z.t === "punkt") { const q = fang(p, z.k), i = punkte.findIndex(x => dist(x, q) < .2); if (i >= 0) punkte.splice(i, 1); else { punkte.push(q); reihe.push("p"); } zu(); return; }
    if (z.t === "linie") { if (z.weit) { linie(z.a, fang(p, z.k)); start = null; } else if (start) { linie(start, z.a); start = null; } else start = z.a; zu(); return; }
    magnet(); setz();
  };
  if (g) g.onkeydown = e => { const k = { ArrowLeft: [-.1, 0], ArrowRight: [.1, 0], ArrowUp: [0, -.1], ArrowDown: [0, .1] }[e.key]; if (k) { geo.x += k[0]; geo.y += k[1]; } else if (e.key === "q") geo.w -= 1; else if (e.key === "e") geo.w += 1; else return; e.preventDefault(); setz(); };
  const knoepfe = el("div", { class: "werkzeug" }), taste = (t, f, an) => el("button", { type: "button", "aria-pressed": an == null ? false : String(an()), onclick: ev => { f(); leiste(); } }, t);
  const leiste = () => knoepfe.replaceChildren(...[
    o.werkzeug.includes("linie") && taste("Linie", () => { tool = "linie"; start = null; mal(); }, () => tool === "linie"), o.werkzeug.includes("punkt") && taste("Punkt", () => { tool = "punkt"; start = null; mal(); }, () => tool === "punkt"),
    geo && taste("Geodreieck", () => { geoAn = !geoAn; setz(); }, () => geoAn), tool && taste("Rückgängig", () => { start = null; const t = reihe.pop(); if (t === "l") linien.pop(); else if (t === "p") punkte.pop(); zu(); }), tool && taste("Alles löschen", () => { linien.length = punkte.length = reihe.length = 0; start = null; zu(); })].filter(Boolean));
  leiste(); setz(); const e = el("div", { class: "brettfeld" }, s, knoepfe.childNodes.length ? knoepfe : "");
  Object.assign(e, { linien, punkte, svg: s, geo, setz, magnet, zeige: z => { zeug.insertAdjacentHTML("afterend", `<g class="loesung">${z}</g>`); } }); return e;
}

// ---------- Aufgaben anzeigen und prüfen ----------
const lt = l => typeof l === "number" ? fz(l) : l.v != null ? fz(l.v) : typeof l === "string" ? l : l.form === "wert" || l.form === "unecht" ? B(l.z, l.n) : gem(l.z, l.n);   // Lösung als Text
const zahlAus = s => { s = s.replace(/[\s\u202f\u00a0]/g, "").replace(/\.(?=\d{3}(\D|$))/g, "").replace(",", "."); return /^\d+(\.\d+)?$/.test(s) ? +s : NaN; };
const kasten = (o = {}) => el("input", { class: "lk " + (o.k || ""), type: "text", inputmode: "none", autocomplete: "off", maxlength: o.m || 9, "aria-label": o.n || "Antwort" });
function bruchFeld(l) {   // Lücke für einen Bruch, mit Platz für Ganze
  const g = ["unecht", "echt", "wert"].includes(l.form) ? null : kasten({ k: "gz", n: "Ganze", m: 3 }), z = kasten({ n: "Zähler", m: 4 }), n = kasten({ n: "Nenner", m: 4 });
  const e = el("span", { class: "bf" }, g, el("span", { class: "bs" }, z, el("i", {}), n)); e.felder = [g, z, n].filter(Boolean);
  e.pruefe = () => {
    const G = g ? g.value.trim() : "", Z = z.value.trim(), N = n.value.trim(); if (!G && !Z && !N) return "leer"; if (!!Z !== !!N) return "Zu einem Bruch gehören Zähler und Nenner.";
    const a = G ? zahlAus(G) : 0, b = Z ? zahlAus(Z) : 0, c = N ? zahlAus(N) : 1; if ([a, b, c].some(isNaN)) return "Schreibe nur Zahlen in die Felder."; if (!c) return "Der Nenner darf nicht 0 sein.";
    if ((a * c + b) * l.n !== l.z * c) return false; if (l.form === "gemischt" && b >= c && b) return "Der Wert stimmt. Schreibe das Ergebnis noch als gemischte Zahl.";
    if (l.form !== "wert" && l.form !== "unecht" && Z && (ggt(b, c) > 1 || b === 0)) return "Der Wert stimmt. Du kannst den Bruch aber noch kürzen."; return true;
  }; return e;
}
function zahlFeld(l, klein) { const i = kasten({ k: klein ? "kl" : "", n: "Zahl" }), e = klein ? i : el("span", { class: "zf" }, i); e.felder = [i]; e.pruefe = () => { if (!i.value.trim()) return "leer"; const v = zahlAus(i.value); return isNaN(v) ? "Schreibe nur Zahlen in die Felder." : Math.abs(v - (l.v != null ? l.v : l)) < (l.tol || 0) + 1e-9; }; return e; }
// Element mit .pruefe() -> true, false oder Hinweistext, .loese(), .felder
function aufgabeFeld(a, geaendert) {
  const e = el("div", { class: "aufg" }); e.felder = [];
  if (a.auftrag) e.append(el("p", { class: "auftrag" }, satz(a.auftrag))); if (a.bild) e.append(el("div", { class: "abild" }, svg(a.bild)));
  if (a.szene && a.art !== "zeichnen") e.append(zeichenbrett(a.szene));
  if (!a.art) {
    const l = [...a.l], f = []; const s = satz(a.frage, klein => { const x = l.shift(), q = typeof x === "number" || x.v != null ? zahlFeld(x, klein) : bruchFeld(x); f.push(q); return q; });
    e.append(el("p", { class: "frage" }, s)); e.felder = f.flatMap(q => q.felder);
    e.pruefe = () => { const r = f.map(q => q.pruefe()); if (r.includes("leer")) return "Fülle zuerst alle Felder aus."; f.forEach((q, i) => q.felder.forEach(x => x.classList.toggle("falsch", r[i] !== true))); return r.every(x => x === true) || r.find(x => typeof x === "string") || false; };
    e.loesung = () => el("p", { class: "frage" }, loesungsSatz(a));
  } else if (a.art === "wahl" || a.art === "mehrfach") {
    if (a.frage) e.append(el("p", { class: "frage" }, satz(a.frage)));
    const viele = a.art === "mehrfach", g = el("div", { class: "wahl" + (a.bilder ? " bilder" : "") }, a.optionen.map((o, i) => { const b = el("button", { type: "button", "aria-pressed": "false", "aria-label": a.bilder ? "Bild " + "ABCDEFGHI"[i] : false, onclick: () => { if (!viele) for (const x of g.children) x.setAttribute("aria-pressed", "false"); b.setAttribute("aria-pressed", String(b.getAttribute("aria-pressed") !== "true")); b.classList.remove("falsch"); } }, a.bilder ? [svg(o), el("b", {}, "ABCDEFGHI"[i])] : satz(o)); return b; })); e.append(g);
    e.pruefe = () => { const w = [...g.children].map((b, i) => b.getAttribute("aria-pressed") === "true" ? i : -1).filter(i => i >= 0); if (!w.length) return "Tippe zuerst eine Antwort an."; const r = [].concat(a.l); if (w.join() === [...r].sort((x, y) => x - y).join()) return true;
      if (!viele) { g.children[w[0]].classList.add("falsch"); return false; } const f = w.filter(i => !r.includes(i)).length; return f ? false : "Alles, was du gewählt hast, ist richtig. Es fehlt aber noch etwas."; };
    e.loesung = () => a.bilder ? el("p", { class: "frage" }, "Richtig: " + [].concat(a.l).map(i => "ABCDEFGHI"[i]).join(", ")) : el("p", { class: "frage" }, "Richtig: ", satz([].concat(a.l).map(i => a.optionen[i]).join(", ")));
  } else if (a.art === "spalten") {
    const l = [...a.l], f = [], n = a.raster[0].length, t = el("div", { class: "raster", style: `--n:${n}` });
    a.raster.forEach((z, y) => { if (a.uebertrag && y === a.raster.length - 1) for (let x = 0; x < n; x++) t.append(x && x < n - 1 ? el("span", { class: "zelle uez" }, kasten({ k: "ueb", m: 1, n: "Übertrag" })) : el("span", { class: "zelle uez" }));
      [...z].forEach(c => { const q = el("span", { class: "zelle" + (y === a.raster.length - 1 ? " erg" : "") }); if (c === "▢") { const i = kasten({ k: "zi", m: 1, n: "Ziffer" }); i.soll = l.shift(); f.push(i); q.append(i); } else q.append(c === " " ? "" : c); t.append(q); }); });
    e.append(t); e.felder = [...t.querySelectorAll("input")]; e.links = true; e.start = f[f.length - 1];
    e.pruefe = () => { if (f.some(i => !i.value.trim())) return "Fülle zuerst alle Kästchen aus."; const r = f.map(i => i.value.trim() === String(i.soll)); f.forEach((i, k) => i.classList.toggle("falsch", !r[k])); return r.every(Boolean); };
    e.loesung = () => { f.forEach(i => { i.value = i.soll; i.classList.remove("falsch"); }); return el("p", {}, "Die richtigen Ziffern stehen jetzt in den Kästchen."); };
  } else {
    if (a.frage) e.append(el("p", { class: "frage" }, satz(a.frage))); const b = zeichenbrett({ ...a.szene, geaendert }); e.append(b); e.brett = b;
    e.pruefe = () => b.linien.length || b.punkte.length ? a.pruefe(b) : "Zeichne zuerst etwas."; e.loesung = () => { b.zeige(a.loesBild); return el("p", {}, "Die Lösung ist grün eingezeichnet."); };
  }
  return e;
}
const loesungsSatz = a => { const l = [...a.l]; return satz(a.frage, () => { const x = lt(l.shift()); return el("b", { class: "lsg" }, satz(x)); }); };

// Zahlenfeld für Tablet und SMART Board. ziel() liefert die Felder der Aufgabe
function tastenfeld(ziel, fertig) {
  let akt = null; const alt = i => i && i.isConnected && ziel().felder.includes(i);
  document.addEventListener("focusin", e => { if (e.target.classList && e.target.classList.contains("lk")) akt = e.target; });
  const nimm = () => { const z = ziel(); return alt(akt) ? akt : z.start || z.felder[0]; }, zeige = i => { if (i) { akt = i; i.focus({ preventScroll: true }); } };
  const weiter = (i, d) => { const f = ziel().felder.filter(x => !x.classList.contains("ueb") || !ziel().links), k = f.indexOf(i); return f[k + d]; };
  const tipp = c => { const i = nimm(); if (!i) return; i.classList.remove("falsch");
    if (c === "weg") { if (!i.value && !i.classList.contains("ueb")) { const v = weiter(i, ziel().links ? 1 : -1); if (v) { zeige(v); return; } } i.value = i.value.slice(0, -1); }
    else if (i.maxLength === 1) { i.value = c; if (ziel().links && !i.classList.contains("ueb")) { const n = weiter(i, -1); if (n) { zeige(n); return; } } } else if (i.value.length < i.maxLength) i.value += c; zeige(i); };
  const k = (t, c, n) => el("button", { type: "button", "aria-label": n || t, onpointerdown: e => e.preventDefault(), onclick: () => tipp(c) }, t);
  document.addEventListener("input", e => { const i = e.target; if (!i.classList || !i.classList.contains("zi") || !i.value) return; const n = weiter(i, -1); if (n) zeige(n); });
  document.addEventListener("keydown", e => { if (e.key === "Enter" && e.target.classList && e.target.classList.contains("lk")) { e.preventDefault(); const f = ziel().felder, n = f[f.indexOf(e.target) + 1]; if (!ziel().links && n && !n.value) zeige(n); else fertig(); } });
  return el("div", { class: "tasten", role: "group", "aria-label": "Zahlenfeld" }, ..."123456789".split("").map(c => k(c, c)), k(",", ",", "Komma"), k("0", "0"), k("⌫", "weg", "Löschen"),
    el("button", { type: "button", class: "breit", onpointerdown: e => e.preventDefault(), onclick: () => { const f = ziel().felder; zeige(f[(f.indexOf(nimm()) + 1) % f.length]); } }, "Nächstes Feld"));
}

// Zettel zum Nebenrechnen: Kästchenpapier mit Stift
function zettel() {
  const c = el("canvas", { "aria-label": "Zettel zum Schreiben mit Stift, Finger oder Maus" }), x = c.getContext("2d"), z = []; let akt = null, rad = false;
  const mal = () => { const d = devicePixelRatio || 1; x.setTransform(d, 0, 0, d, 0, 0); x.clearRect(0, 0, c.width, c.height); x.lineCap = x.lineJoin = "round"; for (const l of z) { x.globalCompositeOperation = l.rad ? "destination-out" : "source-over"; x.strokeStyle = INK; x.lineWidth = l.rad ? 30 : 3; x.beginPath(); l.p.forEach((p, i) => i ? x.lineTo(...p) : x.moveTo(...p)); if (l.p.length === 1) x.lineTo(l.p[0][0] + .1, l.p[0][1]); x.stroke(); } };
  const mass = () => { const r = c.getBoundingClientRect(), d = devicePixelRatio || 1; if (!r.width) return; c.width = r.width * d; c.height = r.height * d; mal(); }; new ResizeObserver(mass).observe(c);
  const ort = e => { const r = c.getBoundingClientRect(); return [e.clientX - r.left, e.clientY - r.top]; };
  c.onpointerdown = e => { if (akt) return; e.preventDefault(); c.setPointerCapture(e.pointerId); akt = { id: e.pointerId, rad, p: [ort(e)] }; z.push(akt); mal(); }; c.onpointermove = e => { if (akt && e.pointerId === akt.id) { for (const q of e.getCoalescedEvents && e.getCoalescedEvents().length ? e.getCoalescedEvents() : [e]) akt.p.push(ort(q)); mal(); } }; c.onpointerup = c.onpointercancel = e => { if (akt && e.pointerId === akt.id) akt = null; };
  const st = el("button", { type: "button", "aria-pressed": "true", onclick: () => { rad = false; st.setAttribute("aria-pressed", "true"); ra.setAttribute("aria-pressed", "false"); } }, "Stift"), ra = el("button", { type: "button", "aria-pressed": "false", onclick: () => { rad = true; ra.setAttribute("aria-pressed", "true"); st.setAttribute("aria-pressed", "false"); } }, "Radierer");
  return el("div", { class: "zettel" }, el("div", { class: "werkzeug" }, st, ra, el("button", { type: "button", onclick: () => { z.length = 0; mal(); } }, "Leeren")), c);
}

// Themen: Rechnen mit natürlichen Zahlen. zeig(r, weg) baut die Erklärung (r = null: fester Einstieg), aufgabe(stufe, r) eine Übung.
"use strict";
const rechts = (t, n) => String(t).padStart(n, " ");
// ---------- Runden ----------
const STELLE = { 10: "Zehner", 100: "Hunderter", 1000: "Tausender" }, rund = (n, s) => Math.floor(n / s + .5) * s;
function strahlBild(n, s, k) {   // k: 0 Rundungsstelle, 1 Ziffer rechts daneben, 2 Pfeil zum Ergebnis; ohne k nur der Zahlenstrahl
  const a = Math.floor(n / s) * s, x = v => 60 + (v - a) / s * 580, oben = k == null ? 0 : 110; let kopf = "";
  if (oben) { const Z = String(n), w = 54, x0 = 350 - Z.length * w / 2, p = Z.length - 1 - Math.round(Math.log10(s));
    [...Z].forEach((d, i) => { const hi = i === p ? "#fdeccb" : i === p + 1 && k >= 1 ? "#fde0dc" : "#fff"; kopf += `<rect x="${x0 + i * w + 3}" y="8" width="${w - 6}" height="64" rx="8" fill="${hi}" stroke="${i === p || i === p + 1 && k >= 1 ? (i === p ? "#8a5600" : ROT) : "#c4d4df"}" stroke-width="${i === p || i === p + 1 && k >= 1 ? 3 : 2}"/>` + tx(x0 + (i + .5) * w, 52, d, 34); });
    kopf += tx(x0 + (p + .5) * w, 100, "Rundungsstelle", 18, "#8a5600"); if (k >= 1) kopf += pfad(`M${x0 + (p + 1.5) * w} 76v14`, "none", ROT, 3) + tx(x0 + (p + 2.6) * w, 98, d0(n, s) < 5 ? "abrunden" : "aufrunden", 18, ROT, "start"); }
  const e = Math.round(n / s) * s, ende = k === 2 ? (() => { const q = x(e), p = x(n), m = (p + q) / 2, sp = q > p ? -1 : 1; return pfad(`M${p} ${118}Q${m} ${70} ${q + sp * 4} ${120}`, "none", ROT, 3.500) + pfad(`M${q + sp * 4 + sp * 13} ${108}L${q + sp * 4} ${120}L${q + sp * 4 + sp * 2} ${103}`, "none", ROT, 3.500) + `<circle cx="${q}" cy="130" r="11" fill="${GRUEN}"/>`; })() : "";
  return bild(700, 230 + oben, `<g transform="translate(0 ${oben})">` + strahlInnen(n, s, a, x) + ende + "</g>" + kopf, "Zahlenstrahl");
}
const d0 = (n, s) => Math.floor(n % s / (s / 10));
function strahlInnen(n, s, a, x) {
  let z = `<rect x="350" y="70" width="290" height="60" fill="#dff0e6"/><rect x="60" y="70" width="290" height="60" fill="#fdeccb"/>` + pfad("M40 130H665", "none", INK, 4);
  for (let i = 0; i <= 10; i++) z += pfad(`M${60 + i * 58} ${i % 10 ? i === 5 ? 108 : 116 : 98}V142`, "none", INK, i % 5 ? 2.5 : 4);
  return z + tx(60, 180, fz(a), 28) + tx(640, 180, fz(a + s), 28) + tx(350, 180, fz(a + s / 2), 22, GRAU) + tx(205, 58, "abrunden", 22, "#8a5600") + tx(495, 58, "aufrunden", 22, GRUEN) + `<circle cx="${x(n)}" cy="130" r="10" fill="${ROT}"/>` + pfad(`M${x(n)} 150V196`, "none", ROT, 3) + tx(Math.max(60, Math.min(640, x(n))), 222, fz(n), 28, ROT);
}
thema({ id: "runden", titel: "Runden und Überschlagen", gruppe: "rechnen", jg: 5, raum: "nachtexpress",
  kurz: "Zahlen vereinfachen und Ergebnisse schnell abschätzen",
  merke: ["Schau auf die Ziffer *rechts* neben der Rundungsstelle.", "Bei *0, 1, 2, 3, 4* wird abgerundet, bei *5, 6, 7, 8, 9* wird aufgerundet.", "Rechts von der Rundungsstelle stehen danach nur noch Nullen."],
  achtung: ["Runde immer in einem Schritt. 2449 auf Tausender ergibt 2000, denn die Ziffer rechts daneben ist eine 4. Wer erst auf 2450, dann auf 2500 und dann auf 3000 rundet, macht einen Fehler."],
  woerter: [["Überschlag", "Eine Rechnung mit gerundeten Zahlen. So merkst du, ob ein Ergebnis stimmen kann."], ["≈", "Das Zeichen heißt „ungefähr gleich“."]],
  zeig(r) {
    const s = r ? aus(r, [10, 100, 1000]) : 100, n = r ? bis(() => ri(r, s * 2 + 1, s * 9), n => n % s) : 3472, d = Math.floor(n % s / (s / 10)), e = rund(n, s), st = STELLE[s];
    return { kopf: `Runde ${fz(n)} auf ${st}.`, schritte: [
      { t: `Suche die Rundungsstelle. Bei ${fz(n)} steht an der ${st}stelle eine *${Math.floor(n / s) % 10}*.`, bild: strahlBild(n, s, 0) },
      { t: `Schau auf die Ziffer rechts daneben. Das ist die *${d}*.`, bild: strahlBild(n, s, 1) },
      { t: d < 5 ? `${d} gehört zu 0, 1, 2, 3, 4. Also wird *abgerundet*. Die Ziffer an der Rundungsstelle bleibt.` : `${d} gehört zu 5, 6, 7, 8, 9. Also wird *aufgerundet*. Die Rundungsstelle wird um 1 größer.`, z: `${fz(n)} ≈ ${fz(e)}`, bild: strahlBild(n, s, 2) }] };
  },
  aufgabe(st, r) {
    if (st === 3) { const s = aus(r, [100, 1000]), p = r() < .5, [a, b] = bis(() => [ri(r, s * 2, s * 9), ri(r, s, s * 8)], ([a, b]) => a % s && b % s && a % s !== s / 2 && rund(a, s) > rund(b, s)), x = rund(a, s), y = rund(b, s);
      return { auftrag: `Runde beide Zahlen auf ${STELLE[s]} und überschlage.`, frage: `${fz(a)} ${p ? "+" : "−"} ${fz(b)} ≈ ▢`, l: [p ? x + y : x - y], tipp: "Runde zuerst jede Zahl einzeln. Rechne danach.", weg: [`${fz(a)} ≈ ${fz(x)}`, `${fz(b)} ≈ ${fz(y)}`, `${fz(x)} ${p ? "+" : "−"} ${fz(y)} = ${fz(p ? x + y : x - y)}`] }; }
    const s = st === 1 ? 10 : aus(r, [100, 1000]), n = bis(() => ri(r, s + 1, s * (st === 1 ? 60 : 30)), n => n % s), d = Math.floor(n % s / (s / 10));
    return { auftrag: `Runde auf ${STELLE[s]}.`, frage: `${fz(n)} ≈ ▢`, l: [rund(n, s)], tipp: "Welche Ziffer steht rechts neben der Rundungsstelle?", weg: [`Rechts neben der Rundungsstelle steht die ${d}.`, `Also ${d < 5 ? "abrunden" : "aufrunden"}: ${fz(n)} ≈ ${fz(rund(n, s))}`] };
  } });

// ---------- Addieren und Subtrahieren gehören zusammen ----------
const leisten = (g, a, b, t) => bild(700, 210, `<rect x="30" y="30" width="640" height="66" fill="${HELL}" stroke="${INK}" stroke-width="3.500"/><rect x="30" y="102" width="${640 * a / g}" height="66" fill="${GELB}" stroke="${INK}" stroke-width="3.500"/><rect x="${30 + 640 * a / g}" y="102" width="${640 * b / g}" height="66" fill="#fff" stroke="${INK}" stroke-width="3.500"/>` + tx(350, 74, t[0], 30) + tx(30 + 320 * a / g, 146, t[1], 30) + tx(30 + 640 * a / g + 320 * b / g, 146, t[2], 30, t[2] === "?" ? ROT : INK) + tx(350, 200, "oben das Ganze, unten die beiden Teile", 19, GRAU), "Streifenbild");
thema({ id: "umkehren", titel: "Plus und Minus umkehren", gruppe: "rechnen", jg: 5, raum: "nachtexpress",
  kurz: "Fachwörter kennen und fehlende Zahlen finden",
  merke: ["*Addieren* und *Subtrahieren* machen sich gegenseitig rückgängig.", "Fehlt ein Teil, rechne: Ganzes minus bekannter Teil.", "Fehlt das Ganze, addiere die beiden Teile."],
  achtung: ["Das Rechenzeichen in der Aufgabe sagt noch nicht, wie du rechnen musst. Bei ? − 20 = 50 ist das Ganze gesucht, also 50 + 20."],
  woerter: [["Summand + Summand = Summe", "So heißen die Zahlen beim Addieren."], ["Minuend − Subtrahend = Differenz", "So heißen die Zahlen beim Subtrahieren."], ["Umkehraufgabe", "Mit ihr machst du eine Rechnung rückgängig und prüfst dein Ergebnis."]],
  zeig(r) {
    const a = r ? ri(r, 22, 68) : 45, b = r ? bis(() => ri(r, 22, 68), b => b !== a) : 28, g = a + b;
    return { kopf: `${a} + ? = ${g}`, schritte: [
      { t: `Zeichne die Aufgabe als Streifen. Das Ganze ist *${g}*, ein Teil ist *${a}*. Der andere Teil fehlt.`, bild: leisten(g, a, b, [g, a, "?"]) },
      { t: "Nimm den bekannten Teil vom Ganzen weg. Dann bleibt der fehlende Teil übrig.", z: `${g} − ${a} = ${b}`, bild: leisten(g, a, b, [g, a, b]) },
      { t: "Mach die Probe mit der Umkehraufgabe.", z: `${a} + ${b} = ${g}`, bild: leisten(g, a, b, [g, a, b]) }] };
  },
  aufgabe(st, r) {
    const m = st === 1 ? 90 : 700, a = ri(r, m / 9 | 0, m), b = ri(r, m / 9 | 0, m), g = a + b, k = ri(r, 0, 2);
    if (st < 3) { const k2 = st === 1 ? ri(r, 0, 1) : k; return { auftrag: "Welche Zahl fehlt?", frage: [`▢ + ${a} = ${g}`, `${g} − ▢ = ${a}`, `▢ − ${b} = ${a}`][k2], l: [[b, b, g][k2]], tipp: k2 < 2 ? `Das Ganze ist ${g}. Ein Teil ist ${a}.` : "Hier fehlt das Ganze. Die beiden Teile kennst du.", weg: [k2 < 2 ? `${g} − ${a} = ${b}` : `${a} + ${b} = ${g}`] }; }
    const t = [[`Die Summe zweier Zahlen ist ${g}. Ein Summand ist ${a}. Der andere Summand ist ▢.`, b, `${g} − ${a} = ${b}`], [`Der Minuend ist ${g}, die Differenz ist ${b}. Der Subtrahend ist ▢.`, a, `${g} − ${b} = ${a}`], [`Der Subtrahend ist ${b}, die Differenz ist ${a}. Der Minuend ist ▢.`, g, `${a} + ${b} = ${g}`]][k];
    return { auftrag: "Welche Zahl ist gesucht?", frage: t[0], l: [t[1]], tipp: "Schreibe die Aufgabe zuerst mit ? auf. Was ist das Ganze?", weg: [t[2]], breit: true };
  } });

// ---------- Stellenwerttafel mit Hunderterplatten, Zehnerstangen und Einerwürfeln (Bündeln und Entbündeln) ----------
// sp = { H: [...], Z: [...], E: [...] }, je Teil "b" (blau), "o" (orange, zweite Zahl), "x" (wird weggenommen). o.pfeil = ["E", "Z", "10 Einer → 1 Zehner"]
function stangenBild(sp, o = {}) {
  const X = { H: 18, Z: 252, E: 486 }, B = 216, FB = { b: "#7fb6dc", o: "#f6b26b", x: "#f3c2bb", g: "#9fd8b4" }, SB = { b: "#2f6f9f", o: "#b86a14", x: ROT, g: "#2f7d5b" }; let g = "";
  const MASS = { H: [60, 60], Z: [16, 100], E: [26, 26] }, pos = (k, i) => k === "H" ? [X.H + 13 + (i % 3) * 66, 56 + Math.floor(i / 3) * 66] : k === "Z" ? [X.Z + 9 + (i % 10) * 20, 56 + Math.floor(i / 10) * 112] : [X.E + 33 + (i % 5) * 31, 58 + Math.floor(i / 5) * 31 + (i >= 10 ? 10 : 0)];
  const mitte = (k, i) => { const [x, y] = pos(k, i); return [x + MASS[k][0] / 2, y + MASS[k][1] / 2]; };
  const kreuz = (x, y, w, h) => pfad(`M${x - 2} ${y - 2}L${x + w + 2} ${y + h + 2}M${x + w + 2} ${y - 2}L${x - 2} ${y + h + 2}`, "none", ROT, 3);
  const teil = (k, i, c) => { const [x, y] = pos(k, i), [w, h] = MASS[k]; let p = `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${k === "E" ? 3 : 0}" fill="${FB[c]}" stroke="${SB[c]}" stroke-width="${k === "H" ? 2.5 : 2}"/>`;
    if (k === "H") for (let j = 1; j < 10; j++) p += `<path d="M${x + j * 6} ${y}v60M${x} ${y + j * 6}h60" stroke="${SB[c]}" stroke-width=".8" opacity=".55"/>`;
    if (k === "Z") for (let j = 1; j < 10; j++) p += `<path d="M${x} ${y + j * 10}h16" stroke="${SB[c]}" stroke-width=".8" opacity=".6"/>`; return p + (c === "x" ? kreuz(x, y, w, h) : ""); };
  for (const k of ["H", "Z", "E"]) g += `<rect x="${X[k]}" y="8" width="${B}" height="300" rx="14" fill="${k === o.hell ? "#fff3cf" : "#f4f8fb"}" stroke="#c4d4df" stroke-width="2"/>` + tx(X[k] + B / 2, 40, { H: "Hunderter", Z: "Zehner", E: "Einer" }[k], 24, GRAU) + tx(X[k] + B / 2, 296, sp[k].filter(c => c !== "x").length, 30, INK);
  const spaet = new Set((o.neu || []).map(([k, i]) => k + i));   // erscheinen erst nach dem Flug
  for (const k of ["H", "Z", "E"]) sp[k].forEach((c, i) => { const n = [...spaet].indexOf(k + i); g += n < 0 ? `<g>${teil(k, i, c)}</g>` : `<g class="eigen spaet" style="animation-delay:${1150 + n * 45}ms">${teil(k, i, c)}</g>`; });
  if (o.flug) { const [k, liste, c, ziel] = o.flug; for (const i of liste) { const [a, b] = mitte(k, i); g += `<g class="eigen flieg" style="--dx:${(ziel[0] - a).toFixed(1)}px;--dy:${(ziel[1] - b).toFixed(1)}px">${teil(k, i, c)}</g>`; } }
  if (o.pfeil) { const [von, nach, t] = o.pfeil, a = X[von] + B / 2, b = X[nach] + B / 2, r = a < b ? 1 : -1; g += `<path d="M${a} 312Q${(a + b) / 2} 392 ${b} 318" fill="none" stroke="${ROT}" stroke-width="4" stroke-linecap="round"/><path d="M${b + r * 3} 334L${b} 318L${b - r * 15} 328" fill="none" stroke="${ROT}" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>` + `<rect x="${(a + b) / 2 - 125}" y="334" width="250" height="40" rx="20" fill="#fff" stroke="${ROT}" stroke-width="2"/>` + tx((a + b) / 2, 361, t, 24, ROT); }
  return bild(720, 380, g, "Stellenwerttafel mit Platten, Stangen und Würfeln");
}
stangenBild.mitte = (k, i) => ({ H: [18 + 13 + (i % 3) * 66 + 30, 56 + Math.floor(i / 3) * 66 + 30], Z: [252 + 9 + (i % 10) * 20 + 8, 56 + Math.floor(i / 10) * 112 + 50], E: [486 + 33 + (i % 5) * 31 + 13, 58 + Math.floor(i / 5) * 31 + (i >= 10 ? 10 : 0) + 13] })[k];
const ziff = (v, i) => Math.floor(v / 10 ** i) % 10, teileVon = (n, c = "b") => ({ H: Array(ziff(n, 2)).fill(c), Z: Array(ziff(n, 1)).fill(c), E: Array(ziff(n, 0)).fill(c) });
const kopie = sp => ({ H: [...sp.H], Z: [...sp.Z], E: [...sp.E] });
const NAME = { H: ["Hunderter", "Hunderterplatte"], Z: ["Zehner", "Zehnerstange"], E: ["Einer", "Einerwürfel"] };
function stangenPlus(a, b) {
  let sp = teileVon(a); const s = [{ t: `Lege *${a}*: ${ziff(a, 2)} Hunderterplatten, ${ziff(a, 1)} Zehnerstangen und ${ziff(a, 0)} Einerwürfel.`, bild: stangenBild(sp) }];
  const o = teileVon(b, "o"); sp = { H: [...sp.H, ...o.H], Z: [...sp.Z, ...o.Z], E: [...sp.E, ...o.E] }; s.push({ t: `Lege *${b}* dazu, hier orange.`, bild: stangenBild(sp) });
  for (const [k, hoch] of [["E", "Z"], ["Z", "H"], ["H", null]]) { const n = sp[k].length; if (n >= 10 && hoch) { const alt = sp[k].slice(0, 10), zehn = [...Array(10).keys()]; sp[k] = sp[k].slice(10); sp[hoch] = [...sp[hoch], "g"]; const zi = sp[hoch].length - 1;
        s.push({ t: `Bei den ${NAME[k][0]}n liegen *${n}* Teile. Das sind 10 oder mehr. *Bündle* zehn davon zu einer ${NAME[hoch][1]}. Sie wandert nach links, hier grün.`, z: `${n} ${NAME[k][0]} = 1 ${NAME[hoch][0]} und ${n - 10} ${NAME[k][0]}`, bild: stangenBild(sp, { hell: k, pfeil: [k, hoch, `10 ${NAME[k][0]} → 1 ${NAME[hoch][0]}`], neu: [[hoch, zi]], flug: [k, zehn, "b", stangenBild.mitte(hoch, zi)] }).replace(/<g class="eigen flieg"([^>]*)>(<rect[^>]*fill=")[^"]*(" stroke=")[^"]*/g, (m, st, r1, r2) => `<g class="eigen flieg"${st}>${r1}#9fd8b4${r2}#2f7d5b`) }); } else if (k !== "H") s.push({ t: `Bei den ${NAME[k][0]}n liegen *${n}* Teile. Das sind weniger als 10. Hier gibt es nichts zu bündeln.`, bild: stangenBild(sp, { hell: k }) }); }
  sp = teileVon(a + b); s.push({ t: `Zähle ab: ${ziff(a + b, 2)} Hunderter, ${ziff(a + b, 1)} Zehner, ${ziff(a + b, 0)} Einer. Das ist dasselbe wie beim schriftlichen Rechnen mit Übertrag.`, z: `${a} + ${b} = ${a + b}`, bild: stangenBild(sp), ergebnis: a + b }); return s;
}
function stangenMinus(a, b) {
  let sp = teileVon(a); const s = [{ t: `Lege *${a}*: ${ziff(a, 2)} Hunderterplatten, ${ziff(a, 1)} Zehnerstangen und ${ziff(a, 0)} Einerwürfel. Davon nimmst du *${b}* weg.`, bild: stangenBild(sp) }];
  [["E", "Z", 0], ["Z", "H", 1], ["H", null, 2]].forEach(([k, hoch, i]) => { const w = ziff(b, i); if (sp[k].length < w && hoch) { const hi = sp[hoch].length - 1, von = stangenBild.mitte(hoch, hi), farbe = sp[hoch][hi], m0 = sp[k].length; sp[hoch] = sp[hoch].slice(0, -1); sp[k] = [...sp[k], ...Array(10).fill("g")]; const ziel = stangenBild.mitte(k, m0 + 4);
      s.push({ t: `${NAME[k][0]}: ${m0} − ${w} geht nicht. *Entbündle* eine ${NAME[hoch][1]}: Sie wird zu *10 ${NAME[k][0]}n*, hier grün. Jetzt sind es ${sp[k].length}.`, z: `1 ${NAME[hoch][0]} = 10 ${NAME[k][0]}`, bild: stangenBild(sp, { hell: k, pfeil: [hoch, k, `1 ${NAME[hoch][0]} → 10 ${NAME[k][0]}`], neu: Array.from({ length: 10 }, (_, j) => [k, m0 + j]), flug: [hoch, [hi], farbe, ziel] }).replace(/(<g class="eigen flieg")/, "$1").replace(/<g class="eigen flieg"([^>]*)>/, (m, st) => m) }); }
    if (!w) return; const n = sp[k].length; sp[k] = sp[k].map((c, j) => j >= n - w ? "x" : c); s.push({ t: `Nimm *${w}* ${NAME[k][0]} weg. Es bleiben *${n - w}*.`, z: `${n} − ${w} = ${n - w}`, bild: stangenBild(sp, { hell: k }) }); sp[k] = sp[k].filter(c => c !== "x"); });
  s.push({ t: `Zähle, was übrig ist: ${ziff(a - b, 2)} Hunderter, ${ziff(a - b, 1)} Zehner, ${ziff(a - b, 0)} Einer.`, z: `${a} − ${b} = ${a - b}`, bild: stangenBild(sp), ergebnis: a - b }); return s;
}

// ---------- Schriftlich addieren ----------
function plusSchritte(l) {
  const n = String(l.reduce((a, b) => a + b)).length + 1, S = ["Einer", "Zehner", "Hunderter", "Tausender", "Zehntausender"], zif = (v, i) => Math.floor(v / 10 ** i) % 10; let ue = 0; const erg = [], klein = Array(n).fill(" "), s = [];
  const zeig = (i, t, z, b) => s.push({ t, z, bild: kaestchen([...l.map((v, k) => (k === l.length - 1 ? "+" : " ") + rechts(v, n - 1)), "k:" + klein.join(""), rechts(erg.join(""), n)], { spalte: i == null ? null : n - 1 - i, strich: [[l.length, 0, n - 1]], bogen: b ? [[l.length + 1, n - 1 - i, l.length, n - 2 - i]] : [] }) });
  zeig(null, "Schreibe die Zahlen genau untereinander: *Einer unter Einer*, *Zehner unter Zehner* und so weiter.");
  for (let i = 0; i < Math.max(...l.map(v => String(v).length)); i++) {
    const d = l.filter(v => v >= 10 ** i).map(v => zif(v, i)), sum = d.reduce((a, b) => a + b, 0) + ue, alt = ue; erg.unshift(sum % 10); ue = Math.floor(sum / 10); if (ue) klein[n - 2 - i] = ue;
    zeig(i, `Rechne die *${S[i]}*. ` + (ue ? `Schreibe *${sum % 10}* hin. Die *${ue}* überträgst du in die nächste Spalte.` : `Schreibe *${sum % 10}* hin.`), `${d.join(" + ")}${alt ? " + " + alt : ""} = ${sum}`, ue > 0);
  }
  if (ue) { erg.unshift(ue); zeig(Math.max(...l.map(v => String(v).length)), `In der letzten Spalte steht nur noch der Übertrag *${ue}*. Schreibe ihn ins Ergebnis.`); }
  s[s.length - 1].ergebnis = +erg.join(""); return s;
}
const spaltenAufg = (l, op, e) => { const n = Math.max(String(e).length, ...l.map(v => String(v).length)) + 1; return { art: "spalten", raster: [...l.map((v, i) => (i === l.length - 1 ? op : " ") + rechts(v, n - 1)), " " + rechts("▢".repeat(String(e).length), n - 1)], uebertrag: true, l: [...String(e)].map(Number), ergebnis: e }; };
thema({ id: "addieren", titel: "Schriftlich addieren", gruppe: "rechnen", jg: 5, raum: "nachtexpress",
  kurz: "Große Zahlen Spalte für Spalte zusammenrechnen",
  wege: ["Schriftlich", "Mit Stangen und Würfeln"],
  merke: ["Schreibe Einer unter Einer, Zehner unter Zehner, Hunderter unter Hunderter.", "Rechne *von rechts nach links*.", "Ist eine Spalte 10 oder mehr, gibt es einen *Übertrag* in die nächste Spalte links."],
  achtung: ["Zahlen mit verschieden vielen Stellen stehen rechts bündig, nicht links.", "Vergiss den Übertrag nicht. Schreibe ihn klein in die nächste Spalte."],
  woerter: [["Übertrag", "Zehn Einer sind ein Zehner. Er wandert in die nächste Spalte."], ["Summe", "Das Ergebnis einer Addition."]],
  zeig(r, w) { const l = r ? bis(() => [ri(r, 245, 899), ri(r, 135, 799)], l => w !== 1 || l[0] + l[1] < 1000) : [467, 285]; return { kopf: l.join(" + "), schritte: w === 1 ? stangenPlus(...l) : plusSchritte(l) }; },
  aufgabe(st, r) {
    if (st === 3) { const [a, b] = bis(() => [ri(r, 1200, 7900), ri(r, 1100, 8900)], ([a, b]) => a + b < 10000), e = a + b, za = [...String(a)], zb = [...String(b)], ze = [...String(e)], l = [[], [], []]; for (let i = 0; i < 4; i++) { const k = ri(r, 0, 2), z = [za, zb, ze][k]; l[k].push(+z[i]); z[i] = "▢"; }
      return { auftrag: "In jeder Spalte fehlt eine Ziffer. Ergänze sie.", art: "spalten", raster: [" " + za.join(""), "+" + zb.join(""), " " + ze.join("")], uebertrag: true, l: l.flat(), ergebnis: `${fz(a)} + ${fz(b)} = ${fz(e)}`, tipp: "Beginne bei den Einern. Welche Ziffer passt? Achte auf den Übertrag.", weg: [`${fz(a)} + ${fz(b)} = ${fz(e)}`] }; }
    const l = st === 1 ? [ri(r, 124, 899), ri(r, 115, 799)] : [ri(r, 1200, 8900), ri(r, 230, 989), ri(r, 1100, 7900)], e = l.reduce((a, b) => a + b);
    return { auftrag: "Addiere schriftlich.", ...spaltenAufg(l, "+", e), tipp: "Beginne rechts bei den Einern. Der Übertrag kommt in die nächste Spalte links.", weg: [`${l.map(fz).join(" + ")} = ${fz(e)}`] };
  } });

// ---------- Schriftlich subtrahieren, zwei Schreibweisen ----------
const oN = (r, a, b) => bis(() => ri(r, a, b), v => !String(v).includes("0"));   // ohne Null, damit das Entbündeln einfach bleibt
function minusSchritte(a, b, weg) {
  const L = String(a).length, n = L + 1, S = ["Einer", "Zehner", "Hunderter", "Tausender"], A = [...String(a)].reverse().map(Number), C = [...String(b).padStart(L, "0")].reverse().map(Number), Bl = String(b).length, erg = [], klein = Array(n).fill(" "), s = [], strei = []; let ue = 0;
  const zeig = (i, t, z) => { const o = { spalte: i == null ? null : n - 1 - i, streich: weg ? [...strei] : [] }, e = rechts(erg.join(""), n);
    s.push({ t, z, bild: weg ? kaestchen([[...klein], " " + a, "−" + rechts(b, n - 1), e], { ...o, strich: [[2, 0, n - 1]] }) : kaestchen([" " + a, "−" + rechts(b, n - 1), "k:" + klein.join(""), e], { ...o, strich: [[2, 0, n - 1]] }) }); };
  zeig(null, "Schreibe die Zahlen genau untereinander: *Einer unter Einer*, *Zehner unter Zehner*. Die größere Zahl steht oben.");
  for (let i = 0; i < L; i++) {
    if (weg) {   // Entbündeln: oben wird getauscht
      let t = `Rechne die *${S[i]}*. `; if (A[i] < C[i]) { t += `*${A[i]} − ${C[i]}* geht nicht. Tausche ${i === 1 ? "einen Hunderter" : i === 2 ? "einen Tausender" : "einen Zehner"} in zehn ${S[i]}. Dann sind es *${A[i] + 10}* ${S[i]}, und links bleibt eins weniger. `; A[i] += 10; A[i + 1]--; klein[n - 1 - i] = A[i]; klein[n - 2 - i] = A[i + 1]; for (const x of [n - 1 - i, n - 2 - i]) if (!strei.some(q => q[1] === x)) strei.push([1, x]); }
      const d = A[i] - C[i], letzte = i === L - 1 && d === 0 && L > 1; if (!letzte) erg.unshift(d); zeig(i, t + (letzte ? "Hier bleibt nichts übrig. Eine 0 am Anfang schreibst du nicht." : `Schreibe *${d}* hin.`), `${A[i]} − ${C[i]} = ${d}`);
    } else {   // Ergänzen: unten kommt der Übertrag dazu
      const u = C[i] + ue, o = A[i] < u ? A[i] + 10 : A[i], d = o - u, alt = ue; ue = A[i] < u ? 1 : 0; const letzte = i === L - 1 && d === 0; if (!letzte) erg.unshift(d); if (ue) klein[n - 2 - i] = 1;
      zeig(i, `Rechne die *${S[i]}*. ` + (alt ? (i < Bl ? `Unten sind es ${C[i]} und der Übertrag 1, zusammen *${u}*. ` : `Unten steht nur der Übertrag *1*. `) : "") + (ue ? `Von ${u} bis ${A[i]} geht nicht, also ergänze bis *${o}*. ` : `Von ${u} bis ${o}: `) + (letzte ? "Es fehlt nichts. Eine 0 am Anfang schreibst du nicht." : `Es fehlen *${d}*.`) + (ue ? " Schreibe eine kleine *1* in die nächste Spalte." : ""), `${u} + ${d} = ${o}`);
    }
  }
  s[s.length - 1].ergebnis = +erg.join(""); return s;
}
thema({ id: "subtrahieren", titel: "Schriftlich subtrahieren", gruppe: "rechnen", jg: 5, raum: "nachtexpress",
  kurz: "Große Zahlen Spalte für Spalte abziehen",
  wege: ["Ergänzen", "Entbündeln", "Mit Stangen und Würfeln"],
  merke: ["Die größere Zahl steht oben. Einer stehen unter Einern.", "Rechne *von rechts nach links*.", "Ist die obere Ziffer zu klein, hilfst du dir mit einem Zehner. Dafür gibt es zwei Schreibweisen: *Ergänzen* und *Entbündeln*. Nimm die, die ihr im Unterricht benutzt."],
  achtung: ["Rechne nie einfach „große Ziffer minus kleine Ziffer“. Bei 52 − 27 ist 7 − 2 falsch. Oben steht die 2, und die reicht nicht."],
  woerter: [["Differenz", "Das Ergebnis einer Subtraktion."], ["Probe", "Differenz + untere Zahl = obere Zahl. Stimmt das, hast du richtig gerechnet."]],
  zeig(r, w) { const [a, b] = r ? bis(() => [oN(r, 412, 965), oN(r, 125, 789)], ([a, b]) => a - b > 100 && a % 10 < b % 10) : [623, 285]; const s = w === 2 ? stangenMinus(a, b) : minusSchritte(a, b, w === 1); if (w !== 2) s.push({ t: "Mach die *Probe*: Addiere das Ergebnis und die untere Zahl. Es muss die obere Zahl herauskommen.", z: `${a - b} + ${b} = ${a}`, bild: s[s.length - 1].bild }); return { kopf: `${a} − ${b}`, schritte: s }; },
  aufgabe(st, r) {
    if (st === 3) { const [a, b] = bis(() => [ri(r, 3100, 9800), ri(r, 1100, 7900)], ([a, b]) => a - b > 999), e = a - b, Z = [[...String(a)], [...String(b)], [...String(e)]], l = [[], [], []]; for (let i = 0; i < 4; i++) { const k = ri(r, 0, 2); l[k].push(+Z[k][i]); Z[k][i] = "▢"; }
      return { auftrag: "In jeder Spalte fehlt eine Ziffer. Ergänze sie.", art: "spalten", raster: [" " + Z[0].join(""), "−" + Z[1].join(""), " " + Z[2].join("")], uebertrag: true, l: l.flat(), ergebnis: `${fz(a)} − ${fz(b)} = ${fz(e)}`, tipp: "Die beiden unteren Zahlen ergeben zusammen die obere.", weg: [`${fz(a)} − ${fz(b)} = ${fz(e)}`] }; }
    const [a, b] = st === 1 ? bis(() => [ri(r, 312, 989), ri(r, 105, 798)], ([a, b]) => a - b > 20) : bis(() => [ri(r, 2100, 9900), ri(r, 320, 7900)], ([a, b]) => a - b > 200), e = a - b;
    return { auftrag: "Subtrahiere schriftlich.", ...spaltenAufg([a, b], "−", e), tipp: "Beginne rechts bei den Einern. Reicht die obere Ziffer nicht, brauchst du einen Übertrag.", weg: [`${fz(a)} − ${fz(b)} = ${fz(e)}`, `Probe: ${fz(e)} + ${fz(b)} = ${fz(a)}`] };
  } });

// ---------- Einmaleins ----------
function punktfeld(a, b, teil) {   // a Reihen mit b Punkten, die ersten „teil“ Reihen farbig
  const c = Math.min(46, 440 / a), z = []; for (let y = 0; y < a; y++) for (let x = 0; x < b; x++) z.push(`<circle cx="${(70 + (x + .5) * c).toFixed(1)}" cy="${(20 + (y + .5) * c + (y >= teil ? 12 : 0)).toFixed(1)}" r="${(c * .37).toFixed(1)}" fill="${y < teil ? BLAU : GELB}" stroke="${INK}" stroke-width="1.500"/>`);
  const X = 90 + b * c, m = (p, q, o, t) => pfad(`M${X} ${20 + p * c + o + 4}h12V${20 + q * c + o - 4}h-12`, "none", INK, 3) + tx(X + 26, 20 + (p + q) / 2 * c + o + 10, t, 28, INK, "start");
  return bild(700, 480, z.join("") + (teil && teil < a ? m(0, teil, 0, `${teil} · ${b} = ${teil * b}`) + m(teil, a, 12, `${a - teil} · ${b} = ${(a - teil) * b}`) : m(0, a, teil ? 0 : 12, `${a} · ${b} = ${a * b}`)), `${a} Reihen mit je ${b} Punkten`);
}
thema({ id: "einmaleins", titel: "Einmaleins", gruppe: "rechnen", jg: 5, raum: "licht-im-nebel",
  kurz: "Malaufgaben geschickt zerlegen und umkehren",
  merke: ["*Tauschaufgabe:* 7 · 4 ist genauso viel wie 4 · 7.", "*Zerlegen:* Schwere Aufgaben teilst du in zwei leichte. Aufgaben mit 2, 5 und 10 helfen dabei fast immer.", "*Umkehren:* Aus 7 · 4 = 28 folgt 28 : 4 = 7."],
  achtung: ["Beim Zerlegen bleibt eine Zahl ganz. Aus 7 · 8 wird 5 · 8 + 2 · 8, nicht 5 · 8 + 2."],
  woerter: [["Faktor · Faktor = Produkt", "So heißen die Zahlen beim Multiplizieren."], ["Dividend : Divisor = Quotient", "So heißen die Zahlen beim Dividieren."]],
  zeig(r) { const a = r ? ri(r, 6, 9) : 7, b = r ? ri(r, 3, 9) : 8; return { kopf: `${a} · ${b}`, schritte: [
    { t: `${a} · ${b} heißt: *${a} Reihen* mit je *${b} Punkten*.`, bild: punktfeld(a, b, 0) }, { t: `Zerlege die ${a} Reihen in *5* Reihen und *${a - 5}* ${a === 6 ? "Reihe" : "Reihen"}. Beide Aufgaben sind leicht.`, z: `5 · ${b} = ${5 * b}  und  ${a - 5} · ${b} = ${(a - 5) * b}`, bild: punktfeld(a, b, 5) },
    { t: "Zähle beide Teile zusammen.", z: `${5 * b} + ${(a - 5) * b} = ${a * b}`, bild: punktfeld(a, b, 5) }, { t: "Damit kennst du auch die Tauschaufgabe und die beiden Umkehraufgaben.", z: `${a} · ${b} = ${a * b}  |  ${b} · ${a} = ${a * b}  |  ${a * b} : ${b} = ${a}  |  ${a * b} : ${a} = ${b}`, bild: punktfeld(a, b, a) }] }; },
  aufgabe(st, r) {
    const a = st === 1 ? aus(r, [2, 3, 4, 5, 10]) : ri(r, 3, 9), b = ri(r, 2, st === 1 ? 10 : 9), p = a * b, k = ri(r, 0, 2);
    if (st === 3) return { auftrag: "Welche Zahl fehlt?", frage: [`▢ · ${a} = ${p}`, `${p} : ${a} = ▢`, `▢ : ${a} = ${b}`][k], l: [[b, b, p][k]], tipp: k < 2 ? `Wie oft passt die ${a} in die ${p}?` : `Rechne die Umkehraufgabe ${b} · ${a}.`, weg: [k < 2 ? `${b} · ${a} = ${p}` : `${b} · ${a} = ${p}, also ${p} : ${a} = ${b}`] };
    const x = r() < .5 ? [a, b] : [b, a], t = x[0] > 5 && x[0] < 10; return { auftrag: "Rechne im Kopf.", frage: `${x[0]} · ${x[1]} = ▢`, l: [p], tipp: t ? `Rechne 5 · ${x[1]} und dann ${x[0] - 5} · ${x[1]} dazu.` : `Rechne ${x[0]}-mal die ${x[1]} oder nimm die Tauschaufgabe.`, weg: [t ? `5 · ${x[1]} + ${x[0] - 5} · ${x[1]} = ${5 * x[1]} + ${(x[0] - 5) * x[1]} = ${p}` : `${x[0]} · ${x[1]} = ${p}`] };
  } });

// ---------- Schriftlich multiplizieren ----------
function malBild(a, b, zeig, summe) {   // zeig = Anzahl fertiger Teilprodukte
  const kopf = `${a}·${b}`, n = kopf.length + 1, B2 = [...String(b)], z = [" " + kopf]; B2.slice(0, zeig).forEach((d, i) => z.push((i && i === B2.length - 1 ? "+" : " ") + (rechts(a * +d, n - 1 - (B2.length - 1 - i)) + " ".repeat(B2.length - 1 - i))));
  while (z.length < B2.length + 1) z.push(" ".repeat(n)); const st = [[0, 1, n - 1]]; if (B2.length > 1) { z.push(summe ? rechts(a * b, n) : " ".repeat(n)); st.push([B2.length, 0, n - 1]); } return kaestchen(z, { strich: st });
}
function malSchritte(a, b) {
  const s = [{ t: "Schreibe beide Zahlen nebeneinander und ziehe einen Strich darunter.", bild: malBild(a, b, 0) }], Z = [...String(b)];
  Z.forEach((d, i) => { const st = Z.length - 1 - i; let ue = 0; const teil = [...String(a)].reverse().map(x => { const p = x * d + ue, t = `${d} · ${x}${ue ? " + " + ue : ""} = ${p}`; ue = Math.floor(p / 10); return t; });
    s.push({ t: `Rechne *${d} · ${a}*, von rechts nach links. ` + (Z.length > 1 ? `Die letzte Ziffer steht genau unter der *${d}*.` + (st ? ` In Wirklichkeit sind es ${d}0 · ${a}, darum bleibt rechts eine Stelle frei.` : "") : "Merke dir den Übertrag und zähle ihn beim nächsten Mal dazu."), z: teil.join("  |  "), bild: malBild(a, b, i + 1) }); });
  if (Z.length > 1) s.push({ t: "Addiere die beiden Teilergebnisse. Das ist das Ergebnis.", z: `${a} · ${b} = ${fz(a * b)}`, bild: malBild(a, b, Z.length, true) }); s[s.length - 1].ergebnis = a * b; return s;
}
thema({ id: "multiplizieren", titel: "Schriftlich multiplizieren", gruppe: "rechnen", jg: 5, raum: "raumstation-kubus",
  kurz: "Große Zahlen malnehmen, Ziffer für Ziffer",
  merke: ["Rechne Ziffer für Ziffer *von rechts nach links*. Zähle den Übertrag immer dazu.", "Bei zweistelligen Zahlen gibt es zwei Teilergebnisse. Jedes endet unter der Ziffer, mit der du rechnest.", "Am Ende werden die Teilergebnisse addiert."],
  achtung: ["Erst malnehmen, dann den Übertrag addieren. Nicht umgekehrt!", "Eine 0 in der Zahl darfst du nicht auslassen: 4 · 0 = 0, dazu kommt noch der Übertrag."],
  woerter: [["Produkt", "Das Ergebnis einer Multiplikation."], ["Überschlag", "Mit gerundeten Zahlen merkst du schnell, ob das Ergebnis stimmen kann."]],
  zeig(r) { const a = r ? ri(r, 123, 489) : 234, b = r ? bis(() => ri(r, 23, 78), b => b % 10 > 1) : 36; return { kopf: `${a} · ${b}`, schritte: malSchritte(a, b) }; },
  aufgabe(st, r) {
    const a = st === 1 ? ri(r, 112, 489) : st === 2 ? ri(r, 1120, 7890) : ri(r, 123, 789), b = st === 3 ? bis(() => ri(r, 21, 89), b => b % 10) : ri(r, 3, 9);
    return { auftrag: "Multipliziere schriftlich.", frage: `${a} · ${b} = ▢`, l: [a * b], rechne: st === 3 ? 5 : 3, tipp: `Überschlag: ungefähr ${fz(rund(a, 10 ** (String(a).length - 1)) * (b > 9 ? rund(b, 10) : b))}. Rechne von rechts nach links.`, weg: b > 9 ? [`${Math.floor(b / 10) * 10} · ${a} = ${fz(Math.floor(b / 10) * 10 * a)}`, `${b % 10} · ${a} = ${fz(b % 10 * a)}`, `zusammen ${fz(a * b)}`] : [`${a} · ${b} = ${fz(a * b)}`] };
  } });

// ---------- Schriftlich dividieren ----------
function divSchritte(a, b) {
  const A = String(a), Q = a / b, kopf = `${a}:${b}=`, n = kopf.length + String(Q).length + 1, zeilen = [], st = [], s = []; let rest = 0, q = "";
  const zeig = (t, z, o = {}) => s.push({ t, z, bild: kaestchen([" " + (kopf + q).padEnd(n - 1), ...zeilen].concat(Array(Math.max(0, 1 + 2 * String(Q).length - zeilen.length - 1)).fill(" ".repeat(n))), { strich: st, ...o }) });
  zeig("Schreibe die Aufgabe auf. Geteilt wird von *links nach rechts*.");
  [...A].forEach((d, i) => { const v = rest * 10 + +d; if (!q && v < b) { rest = v; return; }
    const f = Math.floor(v / b), p = f * b; if (q) zeilen[zeilen.length - 1] = rechts(v, i + 2).padEnd(n); q += f; rest = v - p; const y = zeilen.length + 1; zeilen.push("−" .concat(rechts(p, i + 1)).padEnd(n)); st.push([y, 0, i + 1]); zeilen.push(rechts(rest, i + 2).padEnd(n));
    const L = zeilen.length, rot = { ["0," + (kopf.length + q.length)]: 1 }; [L - 1, L].forEach(y => [...zeilen[y - 1]].forEach((ch, x) => { if (ch !== " ") rot[y + "," + x] = 1; })); if (L > 2) rot[(L - 2) + "," + (i + 1)] = 1;
    zeig((zeilen.length > 2 ? `Hole die nächste Ziffer herunter, die *${d}*. Jetzt heißt es *${v}*. ` : i ? `In die ${v.toString()[0]} passt die ${b} nicht. Nimm darum zwei Ziffern: *${v}*. ` : "") + `Wie oft passt die ${b} in die ${v}? *${f}-mal*. Schreibe ${f} ins Ergebnis und ziehe ${p} ab. ` + (rest ? `Es bleiben *${rest}*.` : "Es bleibt *nichts* übrig."), `${f} · ${b} = ${p}  |  ${v} − ${p} = ${rest}`, { rot, pfeil: L > 2 ? [[i + 1, 0, L - 2]] : [] }); });
  s.push({ t: "Es ist keine Ziffer mehr da, und der Rest ist 0. Mach die *Probe* mit der Umkehraufgabe.", z: `${Q} · ${b} = ${a}`, bild: s[s.length - 1].bild, ergebnis: +q }); return s;
}
thema({ id: "dividieren", titel: "Schriftlich dividieren", gruppe: "rechnen", jg: 5, raum: "raumstation-kubus",
  kurz: "Große Zahlen teilen, Schritt für Schritt",
  merke: ["Geteilt wird *von links nach rechts*.", "Immer die gleichen vier Schritte: *teilen, malnehmen, abziehen, nächste Ziffer herunterholen*.", "Die Probe ist die Malaufgabe: Ergebnis mal Teiler ergibt die Anfangszahl."],
  achtung: ["Passt die Zahl nach dem Herunterholen gar nicht hinein, gehört eine *0* ins Ergebnis: 612 : 6 = 102."],
  woerter: [["Quotient", "Das Ergebnis einer Division."], ["Rest", "Das, was beim Teilen übrig bleibt."]],
  zeig(r) { const [q, b] = r ? bis(() => [ri(r, 112, 289), ri(r, 3, 8)], ([q, b]) => q * b < 1000 || q * b > 1000 && Math.floor(q * b / 1000) < b) : [234, 4]; return { kopf: `${q * b} : ${b}`, schritte: divSchritte(q * b, b) }; },
  aufgabe(st, r) {
    const b = st === 1 ? ri(r, 2, 6) : st === 2 ? ri(r, 3, 9) : ri(r, 11, 15), q = st === 1 ? bis(() => ri(r, 112, 489), q => q * b < 1000) : st === 2 ? ri(r, 213, 989) : ri(r, 23, 89), a = q * b;
    return { auftrag: "Dividiere schriftlich.", frage: `${a} : ${b} = ▢`, l: [q], rechne: st === 1 ? 7 : 7, tipp: `Die Reihe mit ${b}: ${[1, 2, 3, 4, 5, 6, 7, 8, 9].map(i => i * b).join(", ")}`, weg: divSchritte(a, b).slice(1, -1).map(s => s.z.replace("  |  ", ",  ")).concat(`Probe: ${q} · ${b} = ${fz(a)}`) };
  } });

// ---------- Vorrangregeln ----------
thema({ id: "vorfahrt", titel: "Klammern und Punkt vor Strich", gruppe: "rechnen", jg: 5, raum: "zauberkueche",
  kurz: "In der richtigen Reihenfolge rechnen",
  merke: ["*Zuerst* kommt, was in der *Klammer* steht.", "*Dann* kommen *mal* und *geteilt*. Das sind die Punktrechnungen.", "*Zuletzt* kommen *plus* und *minus*. Das sind die Strichrechnungen.", "Sonst wird von links nach rechts gerechnet."],
  achtung: ["3 + 4 · 5 ist 23 und nicht 35. Die Malaufgabe hat Vorfahrt, auch wenn sie hinten steht.", "20 − 8 − 5 rechnest du von links nach rechts: 12 − 5 = 7."],
  woerter: [["Punktrechnung", "mal und geteilt"], ["Strichrechnung", "plus und minus"]],
  zeig(r) {
    const a = r ? ri(r, 40, 80) : 50, b = r ? ri(r, 2, 6) : 4, c = r ? ri(r, 2, 5) : 3, d = r ? ri(r, 2, 5) : 5, s = c + d;
    const reihe = (t, von, breit) => { const n = t.length; let x = 350 - n * 27, z = `<rect x="${x + von * 54 - 2}" y="28" width="${breit * 54 + 4}" height="86" rx="12" fill="#fff0c2" stroke="${GELB}" stroke-width="5"/>`; t.forEach((q, i) => { z += tx(x + i * 54 + 27, 86, q, 42); }); return bild(700, 145, z); };
    return { kopf: `${a} − ${b} · (${c} + ${d})`, schritte: [
      { t: "Zuerst die *Klammer*.", z: `${c} + ${d} = ${s}`, bild: reihe([a, "−", b, "·", "(", c, "+", d, ")"], 4, 5) }, { t: "Dann die *Punktrechnung*. Mal hat Vorfahrt vor minus.", z: `${b} · ${s} = ${b * s}`, bild: reihe([a, "−", b, "·", s], 2, 3) }, { t: "Zuletzt die *Strichrechnung*.", z: `${a} − ${b * s} = ${a - b * s}`, bild: reihe([a, "−", b * s], 0, 3), ergebnis: a - b * s }] };
  },
  aufgabe(st, r) {
    const a = ri(r, 2, 9), b = ri(r, 2, 9), c = ri(r, 2, 9), g = ri(r, 82, 99), k = ri(r, 0, 3); let f, e, w;
    if (st === 1) [f, e, w] = [[`${g} − ${b} · ${c}`, g - b * c, [`${b} · ${c} = ${b * c}`, `${g} − ${b * c} = ${g - b * c}`]], [`${a} + ${b} · ${c}`, a + b * c, [`${b} · ${c} = ${b * c}`, `${a} + ${b * c} = ${a + b * c}`]], [`(${a} + ${b}) · ${c}`, (a + b) * c, [`${a} + ${b} = ${a + b}`, `${a + b} · ${c} = ${(a + b) * c}`]], [`${a} + ${b * c} : ${c}`, a + b, [`${b * c} : ${c} = ${b}`, `${a} + ${b} = ${a + b}`]]][k];
    else if (st === 2) { const d = ri(r, 2, 9), D = ri(r, 11, 18); [f, e, w] = [[`${a} · ${b} + ${c} · ${d}`, a * b + c * d, [`${a} · ${b} = ${a * b}`, `${c} · ${d} = ${c * d}`, `${a * b} + ${c * d} = ${a * b + c * d}`]], [`${a} · (${D} − ${b})`, a * (D - b), [`${D} − ${b} = ${D - b}`, `${a} · ${D - b} = ${a * (D - b)}`]], [`(${a * c - a} + ${a}) : ${a}`, c, [`${a * c - a} + ${a} = ${a * c}`, `${a * c} : ${a} = ${c}`]], [`${g} − ${a} − ${b * c} : ${c}`, g - a - b, [`${b * c} : ${c} = ${b}`, `${g} − ${a} = ${g - a}`, `${g - a} − ${b} = ${g - a - b}`]]][k]; }
    else { const d = ri(r, 2, 5), h = ri(r, 2, 5), G = ri(r, 95, 150); [f, e, w] = [[`${G} − ${a} · (${d} + ${h})`, G - a * (d + h), [`${d} + ${h} = ${d + h}`, `${a} · ${d + h} = ${a * (d + h)}`, `${G} − ${a * (d + h)} = ${G - a * (d + h)}`]], [`(${a} + ${b}) · (${d + h} − ${h})`, (a + b) * d, [`${a} + ${b} = ${a + b}`, `${d + h} − ${h} = ${d}`, `${a + b} · ${d} = ${(a + b) * d}`]], [`${a} + (${b * d} + ${c * d}) : ${d}`, a + b + c, [`${b * d} + ${c * d} = ${(b + c) * d}`, `${(b + c) * d} : ${d} = ${b + c}`, `${a} + ${b + c} = ${a + b + c}`]]][k % 3]; }
    return { auftrag: "Rechne in der richtigen Reihenfolge.", frage: `${f} = ▢`, l: [e], tipp: f.includes("(") ? "Zuerst die Klammer!" : "Punktrechnung vor Strichrechnung.", weg: w, rechne: st };
  } });

// ---------- Teiler und Vielfache ----------
const teilerVon = n => Array.from({ length: n }, (_, i) => i + 1).filter(i => n % i === 0);
thema({ id: "teiler", titel: "Teiler und Vielfache", gruppe: "rechnen", jg: 6, raum: "licht-im-nebel",
  kurz: "Wichtig für das Kürzen und für den Hauptnenner",
  merke: ["Ein *Teiler* passt ohne Rest in eine Zahl. 4 ist ein Teiler von 12, denn 12 : 4 = 3.", "Ein *Vielfaches* steht in der Malreihe einer Zahl. 12 ist ein Vielfaches von 4, denn 3 · 4 = 12.", "Teiler findest du *in Paaren*: 1 · 12, 2 · 6, 3 · 4."],
  achtung: ["Teiler sind nie größer als die Zahl selbst. Vielfache sind nie kleiner als die Zahl selbst.", "Vergiss die 1 und die Zahl selbst nicht. Sie sind immer Teiler."],
  woerter: [["größter gemeinsamer Teiler (ggT)", "Die größte Zahl, die in beide Zahlen passt. Mit ihr kürzt du in einem Schritt."], ["kleinstes gemeinsames Vielfaches (kgV)", "Die kleinste Zahl, die in beiden Malreihen steht. Sie ist der beste gemeinsame Nenner."], ["Endziffer-Regel", "Endet eine Zahl auf 0, 2, 4, 6 oder 8, ist sie durch 2 teilbar. Bei 0 oder 5 ist sie durch 5 teilbar."], ["Quersummen-Regel", "Zähle alle Ziffern zusammen. Ist das Ergebnis durch 3 teilbar, dann ist es auch die Zahl."]],
  zeig(r) {
    const n = r ? aus(r, [12, 16, 18, 20, 24, 28, 30, 36, 40]) : 24, t = teilerVon(n), p = t.filter(x => x * x <= n), nein = Array.from({ length: Math.floor(Math.sqrt(n)) }, (_, i) => i + 1).filter(x => n % x), zeile = (k, i) => tx(230, 50 + i * 52, `${k} · ${n / k}`, 32, INK, "middle") + tx(470, 50 + i * 52, `= ${n}`, 32), b = m => bild(700, 60 + p.length * 52, p.slice(0, m).map(zeile).join(""));
    return { kopf: `Alle Teiler von ${n}`, schritte: [{ t: "Beginne mit der *1*. Sie passt immer. Ihr Partner ist die Zahl selbst.", bild: b(1) }, { t: `Probiere der Reihe nach 2, 3, 4 und so weiter. Notiere jedes Paar, das genau passt.` + (nein.length ? ` Die ${nein.join(", die ")} ${nein.length > 1 ? "passen" : "passt"} nicht.` : ""), bild: b(p.length) }, { t: "Hör auf, wenn sich die Partner treffen. Danach wiederholen sich die Paare nur noch.", bild: b(p.length) }, { t: `Schreibe alle Zahlen aus den Paaren geordnet auf. ${n} hat *${t.length} Teiler*.`, z: t.join(", "), bild: b(p.length), ergebnis: t.length }] };
  },
  aufgabe(st, r) {
    if (st === 1) { if (r() < .5) { const n = aus(r, [12, 15, 18, 20, 24, 28, 30, 36, 40, 42]), t = teilerVon(n).filter(x => x > 1 && x < n), k = aus(r, t), f = misch(r, Array.from({ length: 9 }, (_, i) => i + 2).filter(x => n % x)).slice(0, 3), o = misch(r, [k, ...f]); return { auftrag: `Welche Zahl ist ein Teiler von ${n}?`, art: "wahl", optionen: o.map(String), l: o.indexOf(k), tipp: `Welche Zahl passt ohne Rest in ${n}?`, weg: [`${n} : ${k} = ${n / k}`] }; }
      const a = ri(r, 3, 9), k = a * ri(r, 3, 10), o = misch(r, [k, ...bis(() => [ri(r, 10, 90), ri(r, 10, 90), ri(r, 10, 90)], l => l.every(x => x % a) && new Set(l).size === 3)]); return { auftrag: `Welche Zahl ist ein Vielfaches von ${a}?`, art: "wahl", optionen: o.map(String), l: o.indexOf(k), tipp: `Welche Zahl steht in der Malreihe von ${a}?`, weg: [`${k / a} · ${a} = ${k}`] }; }
    if (st === 2) { const n = aus(r, [12, 16, 18, 20, 24, 28, 30, 32, 36, 40, 42, 45, 48]), p = teilerVon(n).filter(x => x > 1 && x * x <= n); return { auftrag: `Finde die Partner. So bekommst du alle Teiler von ${n}.`, frage: `${n} = ` + p.map(x => `${x}\u00a0·\u00a0▢`).join(" = "), l: p.map(x => n / x), tipp: "Teile die Zahl durch den ersten Faktor.", weg: [`Alle Teiler von ${n}: ${teilerVon(n).join(", ")}`], breit: true }; }
    if (r() < .5) { const [a, b] = bis(() => { const g = ri(r, 2, 12); return [g * ri(r, 2, 6), g * ri(r, 2, 6)]; }, ([a, b]) => a < b && b <= 72 && ggt(a, b) > 1 && b % a); return { auftrag: "Finde den größten gemeinsamen Teiler.", frage: `ggT von ${a} und ${b}: ▢`, l: [ggt(a, b)], tipp: `Schreibe alle Teiler von ${a} auf. Welcher davon passt auch in ${b}?`, weg: [`Teiler von ${a}: ${teilerVon(a).join(", ")}`, `Teiler von ${b}: ${teilerVon(b).join(", ")}`] }; }
    const [a, b] = bis(() => [ri(r, 3, 12), ri(r, 4, 15)], ([a, b]) => a < b && b % a && kgv(a, b) <= 72), v = kgv(a, b), rh = x => Array.from({ length: v / x }, (_, i) => (i + 1) * x).join(", "); return { auftrag: "Finde das kleinste gemeinsame Vielfache.", frage: `kgV von ${a} und ${b}: ▢`, l: [v], tipp: `Schreibe die Malreihe von ${b} auf. Welche Zahl ist zuerst auch durch ${a} teilbar?`, weg: [`Malreihe von ${a}: ${rh(a)}`, `Malreihe von ${b}: ${rh(b)}`] };
  } });

// Themen: Bruchrechnen
"use strict";
const NENNER = [2, 3, 4, 5, 6, 8, 10, 12];
const echt = (r, l = NENNER) => bis(() => { const n = aus(r, l); return [ri(r, 1, n - 1), n]; }, ([z, n]) => ggt(z, n) === 1);
const zweiStreifen = (l, o = {}) => bild(720, l.length * 118 + 6, l.map(([z, n, t, dick, f], i) => tb(60, 58 + i * 118, t || `${z}/${n}`, 30) + streifen(125, 18 + i * 118, 570, 78, z, n, f || (i % 2 ? "#f2a48f" : GELB), 1, dick)).join(""), o.name || "Bruchstreifen");

thema({ id: "bruch", titel: "Was ist ein Bruch?", gruppe: "brueche", jg: 5, raum: "licht-im-nebel",
  kurz: "Zähler, Nenner und gleich große Teile",
  merke: ["Der *Nenner* steht unten. Er sagt, in wie viele *gleich große* Teile das Ganze geteilt ist.", "Der *Zähler* steht oben. Er sagt, wie viele Teile davon gemeint sind."],
  achtung: ["Die Teile müssen *gleich groß* sein. Sonst ist es kein Bruchbild.", "Je größer der Nenner, desto *kleiner* sind die Teile. Ein Achtel ist weniger als ein Viertel."],
  woerter: [["Bruchstrich", "Der Strich zwischen Zähler und Nenner. Er bedeutet auch „geteilt durch“."], ["Ein Ganzes", "Zähler und Nenner sind gleich, zum Beispiel {4/4} = 1."]],
  zeig(r) { const [z, n] = r ? echt(r, [3, 4, 5, 6, 8]) : [3, 4], k = r ? r() < .5 : true, b = (zz, nn, t) => bild(700, 330, (k ? torte(230, 165, 145, zz, nn) : streifen(40, 85, 400, 160, zz, nn)) + (t ? tb(575, 165, t, 74) : "")); return { kopf: `{${z}/${n}}`, schritte: [
    { t: "Hier ist *ein Ganzes*. Es ist noch nicht geteilt.", bild: b(0, 1) }, { t: `Teile es in *${n} gleich große* Teile. Diese Zahl ist der *Nenner*.`, bild: b(0, n, `?/${n}`.replace("?/", "0/")).replace(/>0<\/text>/, "> </text>") }, { t: `Färbe *${z}* ${z === 1 ? "Teil" : "Teile"} davon. Diese Zahl ist der *Zähler*.`, z: `{${z}/${n}} heißt: ${z} von ${n} gleich großen Teilen`, bild: b(z, n, `${z}/${n}`) }] }; },
  aufgabe(st, r) {
    const [z, n] = echt(r, st === 1 ? [2, 3, 4, 5, 6, 8] : [3, 4, 5, 6, 8]), kreis = r() < .5, eins = (z, n, k) => bild(330, 200, k ? torte(165, 100, 90, z, n) : streifen(15, 40, 300, 120, z, n));
    if (st === 1) return { auftrag: "Welcher Bruch ist gefärbt?", bild: eins(z, n, kreis), frage: "▢", l: [bl(z, n, "wert")], tipp: "Zähle zuerst alle Teile. Das ist der Nenner.", weg: [`${n} gleich große Teile, ${z} davon gefärbt: ${B(z, n)}`] };
    if (st === 2) {   // eins ist richtig, eins hat ungleiche Teile
      const schief = (z, n) => { const g = [0]; for (let i = 1; i < n; i++) g.push(i / n + (i % 2 ? .45 : -.3) / n); g.push(1); let s = `<rect x="15" y="40" width="300" height="120" fill="#fff"/><rect x="15" y="40" width="${300 * g[z]}" height="120" fill="${GELB}"/>`; g.forEach(q => { s += pfad(`M${15 + 300 * q} 40v120`); }); return bild(330, 200, s + `<rect x="15" y="40" width="300" height="120" fill="none" stroke="${INK}" stroke-width="3.500"/>`); };
      const v = [[z, n], [z, n + 1], z * 2 === n ? [z, n + 2] : [n - z, n]], o = misch(r, [[0, eins(...v[0], kreis)], [1, schief(z, n)], [2, eins(...v[1], kreis)], [3, eins(...v[2], !kreis)]]); return { auftrag: `Welches Bild zeigt ${B(z, n)}?`, art: "wahl", bilder: true, optionen: o.map(x => x[1]), l: o.findIndex(x => x[0] === 0), tipp: "Alle Teile müssen gleich groß sein.", weg: [`${n} gleich große Teile, ${z} davon gefärbt`] }; }
    const k = ri(r, 2, 3), N = [2, 3, 4, 5, 6].includes(n) ? n : 4, [a, b] = echt(r, [N]); return { auftrag: "Welcher Bruch ist gefärbt? Gib ihn gekürzt an.", bild: bild(330, 200, streifen(15, 20, 300, 160, a, b, GELB, k)), frage: "▢", l: [bl(a, b, "echt")], tipp: "Zähle die gefärbten Kästchen und alle Kästchen. Kürze danach.", weg: [`${B(a * k, b * k)} = ${B(a, b)}`] };
  } });

thema({ id: "bruchteil", titel: "Bruchteile berechnen", gruppe: "brueche", jg: 5, raum: "zauberkueche",
  kurz: "Zum Beispiel drei Viertel von 20 €",
  merke: ["*Teile* durch den Nenner. Dann kennst du *einen* Teil.", "*Multipliziere* mit dem Zähler. Dann hast du alle Teile, die du brauchst."],
  achtung: ["Teile nicht durch den Zähler. {3/4} von 20 heißt: erst 20 : 4, dann mal 3.", "Mit einer kleineren Einheit geht es oft leichter: {3/4} m sind {3/4} von 100 cm."],
  woerter: [["„von“", "Bei Brüchen bedeutet „von“ dasselbe wie „mal“."]],
  zeig(r) { const [z, n] = r ? echt(r, [3, 4, 5, 6]) : [3, 4], e = r ? ri(r, 2, 9) : 5, g = n * e, b = (m, t) => bild(720, 200, streifen(20, 60, 680, 90, m, n) + (t ? Array.from({ length: n }, (_, i) => tx(20 + 680 * (i + .5) / n, 116, e, 32)).join("") : "") + tx(360, 42, `das Ganze: ${g} €`, 26)); return { kopf: `{${z}/${n}} von ${g} €`, schritte: [
    { t: `Der Streifen steht für das Ganze, also für *${g} €*. Teile ihn in *${n}* gleich große Teile.`, bild: b(0) }, { t: "Rechne aus, wie viel *ein* Teil ist.", z: `${g} € : ${n} = ${e} €`, bild: b(1, true) }, { t: `Nimm *${z}* solche Teile.`, z: `${z} · ${e} € = ${z * e} €`, bild: b(z, true), ergebnis: z * e }] }; },
  aufgabe(st, r) {
    const [z, n] = echt(r, st === 1 ? [2, 3, 4, 5, 10] : [3, 4, 5, 6, 8, 9]);
    if (st < 3) { const e = ri(r, 2, st === 1 ? 9 : 12) * (st === 2 && r() < .4 ? 10 : 1), g = n * e, u = aus(r, ["€", "kg", "km", "Kinder"]); return { auftrag: "Berechne den Bruchteil.", frage: `${B(z, n)} von ${E(g, u)} = ▢\u00a0${u}`, l: [z * e], tipp: `Teile ${g} zuerst durch ${n}.`, weg: [`${g} : ${n} = ${e}`, `${z} · ${e} = ${z * e}`] }; }
    const [g, G, k, d] = aus(r, [["m", 100, "cm", 0], ["km", 1000, "m", 0], ["kg", 1000, "g", 0], ["h", 60, "min", 0], ["l", 1000, "ml", 0]]), [a, b] = echt(r, G === 60 ? [2, 3, 4, 5, 6, 12] : [2, 4, 5, 10]); return { auftrag: "Rechne in die kleinere Einheit um.", frage: `${B(a, b)}\u00a0${g} = ▢\u00a0${k}`, l: [G / b * a], tipp: `1 ${g} sind ${fz(G)} ${k}.`, weg: [`${fz(G)} ${k} : ${b} = ${fz(G / b)} ${k}`, `${a} · ${fz(G / b)} ${k} = ${fz(G / b * a)} ${k}`] };
  } });

thema({ id: "erweitern", titel: "Brüche erweitern", gruppe: "brueche", jg: 5, raum: "licht-im-nebel",
  kurz: "Feiner einteilen, der Wert bleibt gleich",
  merke: ["Multipliziere *Zähler und Nenner mit derselben Zahl*.", "Der Wert bleibt gleich. Es sind mehr Teile, aber jeder Teil ist kleiner."],
  achtung: ["*Multiplizieren*, nicht addieren! {1/2} ist nicht {3/4}, auch wenn oben und unten 2 dazukommt.", "Immer oben *und* unten rechnen."],
  woerter: [["Erweiterungszahl", "Die Zahl, mit der du Zähler und Nenner multiplizierst."]],
  zeig(r) { const [z, n] = r ? echt(r, [2, 3, 4, 5]) : [2, 3], k = r ? ri(r, 2, 4) : 4; return { kopf: `{${z}/${n}} mit ${k} erweitern`, schritte: [
    { t: `Das ist {${z}/${n}}: *${n}* Teile, *${z}* davon gefärbt.`, bild: zweiStreifen([[z, n]]) }, { t: `Teile *jeden* Teil noch einmal in *${k}* kleinere Teile. Es sind jetzt ${n * k} Teile, davon ${z * k} gefärbt.`, bild: zweiStreifen([[z, n], [z * k, n * k, 0, k, GELB]]) }, { t: "Die gefärbte Fläche ist gleich groß geblieben. Gerechnet hast du oben und unten *mal " + k + "*.", z: `{${z}/${n}} =⟨·${k}⟩ {${z * k}/${n * k}}`, bild: zweiStreifen([[z, n], [z * k, n * k, 0, k, GELB]]) }] }; },
  aufgabe(st, r) {
    const [z, n] = echt(r, st === 1 ? [2, 3, 4, 5] : [3, 4, 5, 6, 7, 8, 9]), k = ri(r, 2, st === 1 ? 5 : 9);
    if (st === 1) return { auftrag: `Erweitere mit der angegebenen Zahl.`, frage: `mit ${k}:  ${B(z, n)} = {▢/▢}`, l: [z * k, n * k], tipp: "Rechne oben und unten mal dieselbe Zahl.", weg: [`${z} · ${k} = ${z * k} und ${n} · ${k} = ${n * k}`] };
    if (st === 2) { const o = r() < .6; return { auftrag: "Welche Zahl fehlt?", frage: `${B(z, n)} = ${o ? `{▢/${n * k}}` : `{${z * k}/▢}`}`, l: [o ? z * k : n * k], tipp: o ? `${n} mal wie viel ist ${n * k}?` : `${z} mal wie viel ist ${z * k}?`, weg: [`Erweitert wurde mit ${k}.`, `${B(z, n)} = ${B(z * k, n * k)}`] }; }
    const [a, b, c, d] = bis(() => [...echt(r, [2, 3, 4, 5, 6, 8, 9]), ...echt(r, [2, 3, 4, 5, 6, 8, 9])], l => l[1] !== l[3] && kgv(l[1], l[3]) <= 45), h = kgv(b, d); return { auftrag: "Erweitere beide Brüche auf den kleinsten gemeinsamen Nenner.", frage: `${B(a, b)} = {▢/▢}  und  ${B(c, d)} = {▢/▢}`, l: [a * h / b, h, c * h / d, h], tipp: `Welche Zahl steht in der Malreihe von ${b} und von ${d}?`, weg: [`Der kleinste gemeinsame Nenner ist ${h}.`, `${B(a, b)} = ${B(a * h / b, h)}  und  ${B(c, d)} = ${B(c * h / d, h)}`], breit: true };
  } });

thema({ id: "kuerzen", titel: "Brüche kürzen", gruppe: "brueche", jg: 5, raum: "licht-im-nebel",
  kurz: "Gröber einteilen, der Wert bleibt gleich",
  merke: ["Dividiere *Zähler und Nenner durch dieselbe Zahl*.", "Der Wert bleibt gleich. Es sind weniger Teile, aber jeder Teil ist größer.", "Fertig bist du, wenn nur noch die 1 in beide Zahlen passt."],
  achtung: ["Nicht subtrahieren! Aus {4/6} wird nicht {2/4}.", "Schau nach dem Kürzen noch einmal hin. Oft geht es noch weiter."],
  woerter: [["Kürzungszahl", "Die Zahl, durch die du Zähler und Nenner dividierst."], ["vollständig gekürzt", "Es gibt keine Zahl außer 1, die in Zähler und Nenner passt."]],
  zeig(r) { const [z, n] = r ? echt(r, [2, 3, 4, 5]) : [3, 4], k = r ? ri(r, 2, 4) : 3, Z = z * k, N = n * k, gt = teilerVon(k).filter(x => x > 1); return { kopf: `{${Z}/${N}} kürzen`, schritte: [
    { t: `Das ist {${Z}/${N}}. Welche Zahl passt in *${Z}* und in *${N}*?`, bild: zweiStreifen([[Z, N]]) }, { t: `Es ist die *${k}*. Fasse immer *${k}* kleine Teile zu einem großen Teil zusammen.`, bild: zweiStreifen([[Z, N, 0, k], [z, n, 0, 0, GELB]]) }, { t: `Oben und unten wird *durch ${k}* geteilt.`, z: `{${Z}/${N}} =⟨:${k}⟩ {${z}/${n}}`, bild: zweiStreifen([[Z, N, 0, k], [z, n, 0, 0, GELB]]) }, { t: `Prüfe: In ${z} und ${n} passt nur noch die 1. Der Bruch ist *vollständig gekürzt*.`, bild: zweiStreifen([[z, n]]) }] }; },
  aufgabe(st, r) {
    const [z, n] = echt(r, st === 1 ? [2, 3, 4, 5] : [2, 3, 4, 5, 6, 7, 8, 9]), k = st === 1 ? aus(r, [2, 3, 5]) : aus(r, st === 2 ? [4, 6, 8, 9, 10] : [12, 14, 15, 16, 18, 20, 24]);
    if (st === 1) return { auftrag: "Kürze mit der angegebenen Zahl.", frage: `mit ${k}:  ${B(z * k, n * k)} = {▢/▢}`, l: [z, n], tipp: `Teile oben und unten durch ${k}.`, weg: [`${z * k} : ${k} = ${z} und ${n * k} : ${k} = ${n}`] };
    return { auftrag: "Kürze so weit wie möglich.", frage: `${B(z * k, n * k)} = ▢`, l: [bl(z, n, "echt")], tipp: `Passen ${["2", "3", "5", "7"].filter(p => k % p === 0).map(p => "die " + p).join(" oder ")} in beide Zahlen?`.replace("Passen die 2 in", "Passt die 2 in").replace("Passen die 3 in", "Passt die 3 in").replace("Passen die 5 in", "Passt die 5 in"), weg: [`Die größte Zahl, die in beide passt, ist ${k}.`, `${B(z * k, n * k)} = ${B(z, n)}`] };
  } });

const ganze = (z, n, zeig) => { const g = Math.ceil(z / n), b = Math.min(190, 640 / g - 14); return bild(720, zeig ? 236 : 190, Array.from({ length: g }, (_, i) => { const m = Math.max(0, Math.min(n, z - i * n)), cx = 20 + b / 2 + i * (b + 14); return torte(cx, 95, Math.min(b / 2, 85), m, n, m === n && zeig !== 0 ? "#9ed3b4" : GELB) + (zeig ? tx(cx, 222, m === n ? "1 Ganzes" : `${m}/${n}`.replace(/^(\d+)\/(\d+)$/, "$1 Teil" + (m > 1 ? "e" : "")), 24, m === n ? GRUEN : INK) : ""); }).join(""), `${z} Teile, ${n} Teile sind ein Ganzes`); };
thema({ id: "gemischt", titel: "Gemischte Zahlen", gruppe: "brueche", jg: 5, raum: "licht-im-nebel",
  kurz: "Unechte Brüche und gemischte Zahlen umwandeln",
  merke: ["Ist der Zähler größer als der Nenner, steckt *mehr als ein Ganzes* im Bruch.", "*Bruch in gemischte Zahl:* Teile den Zähler durch den Nenner. Der Rest bleibt als Bruch.", "*Gemischte Zahl in Bruch:* Ganze mal Nenner, dann plus Zähler."],
  achtung: ["{2 1/4} bedeutet 2 + {1/4} und nicht 2 · {1/4}.", "Der Nenner ändert sich beim Umwandeln nicht."],
  woerter: [["unechter Bruch", "Der Zähler ist größer als der Nenner oder gleich groß."], ["gemischte Zahl", "Eine ganze Zahl und ein Bruch zusammen."]],
  zeig(r) { const [z, n] = r ? echt(r, [2, 3, 4, 5, 6]) : [3, 4], g = r ? ri(r, 1, 3) : 2, Z = g * n + z; return { kopf: `{${Z}/${n}} als gemischte Zahl`, schritte: [
    { t: `{${Z}/${n}} sind *${Z}* Teile. Für ein Ganzes brauchst du *${n}* davon.`, bild: ganze(Z, n, 0) }, { t: `Wie oft passt die ${n} in die ${Z}? *${g}-mal*. Das sind die Ganzen, hier grün. Es ${z === 1 ? "bleibt *1* Teil" : `bleiben *${z}* Teile`} übrig.`, z: `${Z} : ${n} = ${g} Rest ${z}`, bild: ganze(Z, n, 1) }, { t: "Schreibe die Ganzen vor den Bruch.", z: `{${Z}/${n}} = {${g} ${z}/${n}}`, bild: ganze(Z, n, 1) }, { t: "Rückwärts geht es so: *Ganze mal Nenner plus Zähler*.", z: `${g} · ${n} + ${z} = ${Z},  also  {${g} ${z}/${n}} = {${Z}/${n}}`, bild: ganze(Z, n, 1) }] }; },
  aufgabe(st, r) {
    const [z, n] = echt(r, st === 1 ? [2, 3, 4, 5] : [3, 4, 5, 6, 7, 8, 9, 10]), g = ri(r, 1, st === 1 ? 4 : 9), Z = g * n + z, hin = st === 1 ? r() < .5 : st === 2 ? r() < .5 : true;
    if (st === 3) { const k = ri(r, 2, 4); return { auftrag: "Schreibe als gemischte Zahl. Kürze, wenn es geht.", frage: `${B(Z * k, n * k)} = ▢`, l: [bl(Z, n, "gemischt")], tipp: "Suche zuerst die Ganzen. Kürze danach den Rest.", weg: [`${Z * k} : ${n * k} = ${g} Rest ${z * k}`, `{${g} ${z * k}/${n * k}} = {${g} ${z}/${n}}`] }; }
    return hin ? { auftrag: "Schreibe als gemischte Zahl.", frage: `${B(Z, n)} = ▢`, l: [bl(Z, n, "gemischt")], tipp: `Wie oft passt die ${n} in die ${Z}?`, weg: [`${Z} : ${n} = ${g} Rest ${z}`, `${B(Z, n)} = {${g} ${z}/${n}}`] } : { auftrag: "Schreibe als unechten Bruch.", frage: `{${g} ${z}/${n}} = {▢/${n}}`, l: [Z], tipp: "Rechne Ganze mal Nenner plus Zähler.", weg: [`${g} · ${n} + ${z} = ${Z}`] };
  } });

thema({ id: "vergleichen", titel: "Brüche vergleichen", gruppe: "brueche", jg: 6, raum: "licht-im-nebel",
  kurz: "Welcher Bruch ist größer?",
  merke: ["*Gleicher Nenner:* Der Bruch mit dem größeren Zähler ist größer.", "*Gleicher Zähler:* Der Bruch mit dem kleineren Nenner ist größer, denn seine Teile sind größer.", "*Sonst:* Bringe beide Brüche auf einen gemeinsamen Nenner und vergleiche die Zähler."],
  achtung: ["Große Zahlen bedeuten nicht automatisch einen großen Bruch. {5/12} ist kleiner als {1/2}."],
  woerter: [["< und >", "Die offene Seite zeigt immer zum größeren Bruch."], ["Vergleich mit {1/2}", "Ein Bruch ist größer als {1/2}, wenn der Zähler mehr als die Hälfte vom Nenner ist. Oft reicht das schon."]],
  zeig(r) { const [a, b, c, d] = r ? bis(() => [...echt(r, [2, 3, 4, 5, 6]), ...echt(r, [2, 3, 4, 5, 6, 8])], l => l[1] !== l[3] && l[0] * l[3] !== l[2] * l[1] && l[0] !== l[2] && kgv(l[1], l[3]) <= 24) : [2, 3, 3, 5], h = kgv(b, d), x = a * h / b, y = c * h / d, v = x < y ? "<" : ">"; return { kopf: `{${a}/${b}} oder {${c}/${d}}?`, schritte: [
    { t: "Die Teile sind verschieden groß. Mit bloßem Auge ist der Unterschied schwer zu sehen.", bild: zweiStreifen([[a, b], [c, d]]) }, { t: `Suche einen gemeinsamen Nenner. *${h}* steht in der Malreihe von ${b} und von ${d}.`, z: `{${a}/${b}} ${h / b > 1 ? `=⟨·${h / b}⟩` : "="} {${x}/${h}}  und  {${c}/${d}} ${h / d > 1 ? `=⟨·${h / d}⟩` : "="} {${y}/${h}}`, bild: zweiStreifen([[x, h], [y, h]]) }, { t: `Jetzt sind alle Teile gleich groß. Vergleiche die Zähler: *${x}* und *${y}*.`, z: `{${x}/${h}} ${v} {${y}/${h}},  also  {${a}/${b}} ${v} {${c}/${d}}`, bild: zweiStreifen([[x, h], [y, h]]) }] }; },
  aufgabe(st, r) {
    if (st === 3) { const l = bis(() => [echt(r, [2, 3, 4, 5, 6]), echt(r, [3, 4, 5, 6, 8]), echt(r, [6, 8, 10, 12])], l => { const h = l.reduce((a, q) => kgv(a, q[1]), 1), w = l.map(q => q[0] * h / q[1]); return h <= 60 && new Set(w).size === 3; }), h = l.reduce((a, q) => kgv(a, q[1]), 1), s = [...l].sort((a, b) => a[0] / a[1] - b[0] / b[1]); const o = misch(r, [[0, 1, 2], [0, 2, 1], [1, 0, 2], [2, 1, 0], [1, 2, 0], [2, 0, 1]]).filter(p => p.join() !== "0,1,2").slice(0, 3).concat([[0, 1, 2]]), m = misch(r, o);
      return { auftrag: "Welche Reihe ist richtig nach der Größe geordnet?", art: "wahl", optionen: m.map(p => p.map(i => B(...s[i])).join(" < ")), l: m.findIndex(p => p.join() === "0,1,2"), tipp: `Ein gemeinsamer Nenner ist ${h}.`, weg: [l.map(q => `${B(...q)} = ${B(q[0] * h / q[1], h)}`).join(",  ")], breit: true }; }
    const [a, b, c, d] = st === 1 ? r() < .5 ? bis(() => { const n = aus(r, [5, 6, 7, 8, 9, 10]); return [ri(r, 1, n - 1), n, ri(r, 1, n - 1), n]; }, l => l[0] !== l[2]) : bis(() => { const z = ri(r, 1, 4); return [z, ri(r, z + 1, 10), z, ri(r, z + 1, 10)]; }, l => l[1] !== l[3]) : bis(() => [...echt(r), ...echt(r, [2, 3, 4, 5, 6, 8, 9, 10])], l => l[1] !== l[3] && l[0] !== l[2] && l[0] * l[3] !== l[2] * l[1] && kgv(l[1], l[3]) <= 60), h = kgv(b, d), g = a * d > c * b;
    return { auftrag: "Welches Zeichen passt?", frage: `${B(a, b)}  ?  ${B(c, d)}`, art: "wahl", optionen: ["<", ">", "="], l: g ? 1 : 0, tipp: b === d ? "Die Teile sind gleich groß. Vergleiche die Zähler." : a === c ? "Gleich viele Teile. Welche Teile sind größer?" : `Ein gemeinsamer Nenner ist ${h}.`, weg: [b === d ? `${a} ${g ? ">" : "<"} ${c}` : a === c ? `${b < d ? B(1, b) : B(1, d)} ist größer als ${b < d ? B(1, d) : B(1, b)}` : `${B(a, b)} = ${B(a * h / b, h)}  und  ${B(c, d)} = ${B(c * h / d, h)}`, `${B(a, b)} ${g ? ">" : "<"} ${B(c, d)}`] };
  } });

// ---------- Addieren und Subtrahieren ----------
function plusMinusWeg(a, b, c, d, op) { const h = kgv(b, d), x = a * h / b, y = c * h / d, e = op === "+" ? x + y : x - y, w = []; if (b !== d) w.push([b !== h && `${B(a, b)} = ${B(x, h)}`, d !== h && `${B(c, d)} = ${B(y, h)}`].filter(Boolean).join("  und  ")); w.push(`${B(x, h)} ${op} ${B(y, h)} = ${B(e, h)}`); if (erg(e, h) !== B(e, h)) w.push(`${B(e, h)} = ${erg(e, h)}`); return w; }
function plusMinusZeig(a, b, c, d, op) {
  const h = kgv(b, d), x = a * h / b, y = c * h / d, plus = op === "+", e = plus ? x + y : x - y, erw = [b !== h && `{${a}/${b}} =⟨·${h / b}⟩ {${x}/${h}}`, d !== h && `{${c}/${d}} =⟨·${h / d}⟩ {${y}/${h}}`].filter(Boolean).join("  und  ");
  const unten = plus ? e > h ? ganze(e, h) : bild(720, 124, tb(60, 58, `${e}/${h}`, 30) + `<rect x="125" y="18" width="570" height="78" fill="#fff"/><rect x="125" y="18" width="${570 * x / h}" height="78" fill="${GELB}"/><rect x="${125 + 570 * x / h}" y="18" width="${570 * y / h}" height="78" fill="#f2a48f"/>` + streifen(125, 18, 570, 78, 0, h).replace(/<rect[^>]*fill="#fff"\/>/, ""))
    : bild(720, 124, tb(60, 58, `${e}/${h}`, 30) + `<rect x="125" y="18" width="570" height="78" fill="#fff"/><rect x="125" y="18" width="${570 * e / h}" height="78" fill="${GELB}"/>` + streifen(125, 18, 570, 78, 0, h).replace(/<rect[^>]*fill="#fff"\/>/, "") + pfad(`M${125 + 570 * e / h + 5} 22L${125 + 570 * x / h - 5} 92M${125 + 570 * e / h + 5} 92L${125 + 570 * x / h - 5} 22`, "none", ROT, 5));
  const s = [{ t: `Die Teile sind *verschieden groß*. ${plus ? "Darum kannst du sie nicht einfach zusammenzählen." : "Darum kannst du sie nicht einfach abziehen."}`, bild: zweiStreifen([[a, b], [c, d]]) }, { t: `Mache die Brüche *gleichnamig*. Der kleinste gemeinsame Nenner ist *${h}*, denn ${h} steht in der Malreihe von ${b} und von ${d}.`, z: erw, bild: zweiStreifen([[x, h], [y, h]]) },
    { t: plus ? "Jetzt sind alle Teile gleich groß. *Addiere die Zähler*. Der Nenner bleibt." : "Jetzt sind alle Teile gleich groß. *Subtrahiere die Zähler*. Der Nenner bleibt.", z: `{${x}/${h}} ${op} {${y}/${h}} = {${e}/${h}}`, bild: unten }];
  if (erg(e, h) !== B(e, h)) s.push({ t: e > h ? (ggt(e, h) > 1 ? "Kürze das Ergebnis und schreibe es als gemischte Zahl." : "Das ist mehr als ein Ganzes. Schreibe das Ergebnis als gemischte Zahl.") : e === h ? "Das ist genau ein Ganzes." : "Das Ergebnis lässt sich noch *kürzen*.", z: `{${e}/${h}} = ${erg(e, h)}`, bild: unten }); s[s.length - 1].wert = [e, h]; return s;
}
const pmPaar = (r, st, op) => bis(() => { let a, b, c, d; if (st === 1) { if (r() < .5) { [a, b] = echt(r, [4, 5, 6, 7, 8, 9, 10]); [c, d] = [ri(r, 1, b - 1), b]; } else { [a, b] = echt(r, [2, 3, 4, 5]); d = b * ri(r, 2, 3); [c, d] = echt(r, [d]); if (r() < .5) [a, b, c, d] = [c, d, a, b]; } } else [a, b, c, d] = [...echt(r), ...echt(r)]; return [a, b, c, d]; }, ([a, b, c, d]) => (st === 1 || b !== d && kgv(b, d) > Math.max(b, d)) && kgv(b, d) <= 40 && (op === "+" ? st === 1 ? a * d + c * b <= b * d : true : a * d > c * b));
const pmGemischt = (r, op) => { const [a, b, c, d] = bis(() => [...echt(r, [2, 3, 4, 5, 6, 8]), ...echt(r, [2, 3, 4, 5, 6, 8])], l => l[1] !== l[3] && kgv(l[1], l[3]) <= 24), g = ri(r, op === "+" ? 1 : 4, 6), k = ri(r, 1, 3), h = kgv(b, d), x = (g * b + a) * h / b, y = (k * d + c) * h / d, e = op === "+" ? x + y : x - y; return { frage: `{${g} ${a}/${b}} ${op} {${k} ${c}/${d}} = ▢`, l: [bl(...kz(e, h))], weg: [`{${g} ${a}/${b}} = ${B(x, h)}  und  {${k} ${c}/${d}} = ${B(y, h)}`, `${B(x, h)} ${op} ${B(y, h)} = ${B(e, h)}`, `${B(e, h)} = ${erg(e, h)}`], breit: true }; };
const PMTIPP = "Mache die Brüche zuerst gleichnamig. Kürze am Ende.";
thema({ id: "bruch-plus", titel: "Brüche addieren", gruppe: "brueche", jg: 6, raum: "licht-im-nebel",
  kurz: "Zum Beispiel {1/2} + {1/4}",
  merke: ["*Gleiche Nenner:* Addiere nur die Zähler. Der Nenner bleibt.", "*Verschiedene Nenner:* Mache die Brüche zuerst gleichnamig.", "Kürze am Ende, wenn es geht."],
  achtung: ["Nenner werden *nie* addiert! {1/2} + {1/4} ist nicht {2/6}. Das wäre ja weniger als {1/2}."],
  woerter: [["gleichnamig", "Beide Brüche haben denselben Nenner."], ["Hauptnenner", "Der kleinste gemeinsame Nenner."]],
  zeig(r) { const q = r ? bis(() => pmPaar(r, 2, "+"), l => kgv(l[1], l[3]) <= 20) : [1, 2, 1, 3]; return { kopf: `{${q[0]}/${q[1]}} + {${q[2]}/${q[3]}}`, schritte: plusMinusZeig(...q, "+") }; },
  aufgabe(st, r) { if (st === 3) return { auftrag: "Addiere und kürze so weit wie möglich.", ...pmGemischt(r, "+"), tipp: "Wandle die gemischten Zahlen zuerst in Brüche um, oder rechne Ganze und Brüche getrennt." }; const [a, b, c, d] = pmPaar(r, st, "+"), h = kgv(b, d); return { auftrag: "Addiere und kürze so weit wie möglich.", frage: `${B(a, b)} + ${B(c, d)} = ▢`, l: [bl(...kz(a * h / b + c * h / d, h))], tipp: b === d ? "Die Nenner sind gleich. Addiere nur die Zähler." : `Ein gemeinsamer Nenner ist ${h}.`, weg: plusMinusWeg(a, b, c, d, "+") }; } });
thema({ id: "bruch-minus", titel: "Brüche subtrahieren", gruppe: "brueche", jg: 6, raum: "licht-im-nebel",
  kurz: "Zum Beispiel {3/4} − {1/3}",
  merke: ["*Gleiche Nenner:* Subtrahiere nur die Zähler. Der Nenner bleibt.", "*Verschiedene Nenner:* Mache die Brüche zuerst gleichnamig.", "Kürze am Ende, wenn es geht."],
  achtung: ["Nenner werden *nie* subtrahiert. {5/6} − {1/3} ist nicht {4/3}.", "Reicht der Bruch nicht, wandle ein Ganzes um: {3 1/4} = {2 5/4}."],
  woerter: [["gleichnamig", "Beide Brüche haben denselben Nenner."], ["Probe", "Ergebnis + abgezogener Bruch = erster Bruch"]],
  zeig(r) { const q = r ? bis(() => pmPaar(r, 2, "-"), l => kgv(l[1], l[3]) <= 20) : [3, 4, 1, 3]; return { kopf: `{${q[0]}/${q[1]}} − {${q[2]}/${q[3]}}`, schritte: plusMinusZeig(...q, "−") }; },
  aufgabe(st, r) { if (st === 3) return { auftrag: "Subtrahiere und kürze so weit wie möglich.", ...pmGemischt(r, "−"), tipp: "Wandle die gemischten Zahlen zuerst in Brüche um." }; const [a, b, c, d] = pmPaar(r, st, "-"), h = kgv(b, d); return { auftrag: "Subtrahiere und kürze so weit wie möglich.", frage: `${B(a, b)} − ${B(c, d)} = ▢`, l: [bl(...kz(a * h / b - c * h / d, h))], tipp: b === d ? "Die Nenner sind gleich. Subtrahiere nur die Zähler." : `Ein gemeinsamer Nenner ist ${h}.`, weg: plusMinusWeg(a, b, c, d, "−") }; } });

// ---------- Multiplizieren und Dividieren ----------
function blech(z, n, a, m, p) {   // a/m färbt Zeilen, z/n färbt Spalten; p: 1 = nur Zeilen, 2 = beide
  const b = 420, h = 280, x = 150, y = 20; let g = `<rect x="${x}" y="${y}" width="${b}" height="${h}" fill="#fff"/><rect x="${x}" y="${y}" width="${b}" height="${h * a / m}" fill="#bcd9f5"/>`; if (p > 1) g += `<rect x="${x}" y="${y}" width="${b * z / n}" height="${h}" fill="#fbe0a0"/><rect x="${x}" y="${y}" width="${b * z / n}" height="${h * a / m}" fill="#4f9a78"/>`;
  for (let i = 1; i < m; i++) g += pfad(`M${x} ${y + h * i / m}h${b}`); if (p > 1) for (let i = 1; i < n; i++) g += pfad(`M${x + b * i / n} ${y}v${h}`);
  return bild(720, 350, g + `<rect x="${x}" y="${y}" width="${b}" height="${h}" fill="none" stroke="${INK}" stroke-width="4"/>` + tb(80, y + h * a / m / 2, `${a}/${m}`, 30) + (p > 1 ? tb(x + b + 60, y + h / 2, `${z}/${n}`, 30) + tx(x + b * z / n / 2, 338, `${z} von ${n} Spalten`, 20, GRAU) : ""), "Rechteckmodell");
}
const malPaar = (r, l1, l2) => [...echt(r, l1), ...echt(r, l2 || l1)];
function malWeg(a, b, c, d) { const w = [`${B(a, b)} · ${B(c, d)} = {${a} · ${c}/${b} · ${d}} = ${B(a * c, b * d)}`]; if (erg(a * c, b * d) !== B(a * c, b * d)) w.push(`${B(a * c, b * d)} = ${erg(a * c, b * d)}`); return w; }
thema({ id: "bruch-mal", titel: "Brüche multiplizieren", gruppe: "brueche", jg: 6, raum: "zauberkueche",
  kurz: "Zähler mal Zähler, Nenner mal Nenner",
  merke: ["*Zähler mal Zähler, Nenner mal Nenner.*", "Kürze, wenn es geht. Am leichtesten geht das schon *vor* dem Ausrechnen.", "Eine ganze Zahl schreibst du als Bruch: 3 = {3/1}."],
  achtung: ["Du brauchst *keinen* gemeinsamen Nenner. Den gibt es nur bei Plus und Minus.", "3 · {2/7} ist {6/7}, nicht {6/21}. Die ganze Zahl kommt nur zum Zähler."],
  woerter: [["„von“", "{2/3} von {3/4} bedeutet {2/3} · {3/4}."], ["über Kreuz kürzen", "Du darfst einen Zähler mit dem Nenner des anderen Bruchs kürzen."]],
  zeig(r) { const [a, b, c, d] = r ? malPaar(r, [2, 3, 4, 5]) : [2, 3, 3, 4], s = [
    { t: `{${a}/${b}} · {${c}/${d}} heißt: {${a}/${b}} *von* {${c}/${d}}. Färbe zuerst *{${c}/${d}}* vom Rechteck, hier in Zeilen.`.replace(/\*(\{[^}]+\})\*/, "$1"), bild: blech(a, b, c, d, 1) }, { t: `Nimm davon {${a}/${b}}. Teile dazu in ${b} Spalten und färbe ${a} davon.`, bild: blech(a, b, c, d, 2) },
    { t: `Der *grüne* Teil ist die Lösung: *${a * c}* von *${b * d}* gleich großen Feldern.`, z: `{${a}/${b}} · {${c}/${d}} = {${a} · ${c}/${b} · ${d}} = {${a * c}/${b * d}}`, bild: blech(a, b, c, d, 2) }]; if (ggt(a * c, b * d) > 1) s.push({ t: "Kürze das Ergebnis.", z: `{${a * c}/${b * d}} = ${erg(a * c, b * d)}`, bild: blech(a, b, c, d, 2) }); s[s.length - 1].wert = [a * c, b * d]; return { kopf: `{${a}/${b}} · {${c}/${d}}`, schritte: s }; },
  aufgabe(st, r) {
    if (st === 3) { const [a, b, c, d] = malPaar(r, [2, 3, 4, 5, 6]), g = ri(r, 1, 3), k = r() < .5 ? ri(r, 1, 2) : 0, x = g * b + a, y = k * d + c; return { auftrag: "Multipliziere und kürze so weit wie möglich.", frage: `{${g} ${a}/${b}} · ${k ? `{${k} ${c}/${d}}` : B(c, d)} = ▢`, l: [bl(...kz(x * y, b * d))], tipp: "Wandle gemischte Zahlen zuerst in Brüche um.", weg: [`{${g} ${a}/${b}} = ${B(x, b)}` + (k ? `  und  {${k} ${c}/${d}} = ${B(y, d)}` : ""), ...malWeg(x, b, y, d)] }; }
    if (st === 1 && r() < .4) { const [a, b] = echt(r, [5, 7, 8, 9, 10]), g = ri(r, 2, 4); return { auftrag: "Multipliziere und kürze so weit wie möglich.", frage: `${g} · ${B(a, b)} = ▢`, l: [bl(...kz(g * a, b))], tipp: "Die ganze Zahl kommt nur zum Zähler.", weg: [`${g} · ${B(a, b)} = ${B(g * a, b)}`].concat(erg(g * a, b) !== B(g * a, b) ? [`${B(g * a, b)} = ${erg(g * a, b)}`] : []) }; }
    const [a, b, c, d] = bis(() => st === 1 ? malPaar(r, [2, 3, 4, 5]) : malPaar(r, [3, 4, 5, 6, 8, 9, 10]), l => st === 1 || ggt(l[0] * l[2], l[1] * l[3]) > 1); return { auftrag: "Multipliziere und kürze so weit wie möglich.", frage: `${B(a, b)} · ${B(c, d)} = ▢`, l: [bl(...kz(a * c, b * d))], tipp: "Zähler mal Zähler, Nenner mal Nenner.", weg: malWeg(a, b, c, d) };
  } });
function divWeg(a, b, c, d) { return [`${b === 1 ? a : B(a, b)} : ${d === 1 ? c : B(c, d)} = ${B(a, b)} · ${B(d, c)} = ${B(a * d, b * c)}`].concat(erg(a * d, b * c) !== B(a * d, b * c) ? [`${B(a * d, b * c)} = ${erg(a * d, b * c)}`] : []); }
thema({ id: "bruch-geteilt", titel: "Brüche dividieren", gruppe: "brueche", jg: 6, raum: "zauberkueche",
  kurz: "Mit dem Kehrwert malnehmen",
  merke: ["Beim Dividieren fragst du: *Wie oft passt der zweite Bruch in den ersten?*", "Rechne so: Multipliziere mit dem *Kehrwert* des zweiten Bruchs.", "Kürze am Ende, wenn es geht."],
  achtung: ["Nur der *zweite* Bruch wird umgedreht. Der erste bleibt, wie er ist.", "Das Ergebnis kann *größer* sein als der erste Bruch. In {3/4} passt {1/8} ja sechsmal."],
  woerter: [["Kehrwert", "Zähler und Nenner tauschen die Plätze. Der Kehrwert von {2/5} ist {5/2}."], ["Geteilt durch eine ganze Zahl", "Der Kehrwert von 3 ist {1/3}."]],
  zeig(r) { const [a, b, k] = r ? [...echt(r, [2, 3, 4, 5]), ri(r, 2, 3)] : [3, 4, 2], d = b * k, e = a * k, bl2 = m => { const X = 125, W = 570, s = W / d, n = m ? e : 1; let z = tb(60, 58, `${a}/${b}`, 30) + streifen(X, 18, W, 78, e, d, GELB, 1, k) + tb(60, 150, `1/${d}`, 26); for (let i = 0; i < n; i++) z += `<rect x="${X + s * i}" y="120" width="${s}" height="60" fill="${BLAU}" stroke="${INK}" stroke-width="3"/>` + (m ? tx(X + s * (i + .5), 160, i + 1, s < 50 ? 20 : 24, "#fff") : ""); z += m ? `<path d="M${X + 2} 194v12H${X + s * e - 2}v-12M${X + s * e / 2} 206v9" fill="none" stroke="${ROT}" stroke-width="3.500" stroke-linejoin="round"/>` + tx(X + s * e / 2, 246, `${e}-mal`, 28, ROT) : tx(X + s + 18, 160, "Wie oft passt dieses Stück?", 24, INK, "start"); return bild(720, 262, z); }; return { kopf: `{${a}/${b}} : {1/${d}}`, schritte: [
    { t: `Die Frage heißt: *Wie oft passt* {1/${d}} *in* {${a}/${b}}?`, bild: bl2(0) }, { t: `Lege Stücke von {1/${d}} darunter. Sie passen genau *${e}-mal*.`, z: `{${a}/${b}} : {1/${d}} = ${e}`, bild: bl2(1) }, { t: `Ohne Bild hilft der *Kehrwert*. Zähler und Nenner tauschen die Plätze, und aus geteilt wird mal.`, z: `{${a}/${b}} : {1/${d}} = {${a}/${b}} · {${d}/1} = {${a * d}/${b}}`, bild: bl2(1) }, { t: "Kürze. Es kommt dasselbe heraus wie im Bild. Der Weg mit dem Kehrwert klappt bei allen Brüchen.", z: `{${a * d}/${b}} = ${e}`, bild: bl2(1), wert: [a * d, b] }] }; },
  aufgabe(st, r) {
    if (st === 1) { const [a, b] = echt(r, [2, 3, 4, 5]); if (r() < .5) { const k = ri(r, 2, 4); return { auftrag: "Dividiere und kürze so weit wie möglich.", frage: `${B(a, b)} : ${B(1, b * k)} = ▢`, l: [bl(a * k, 1)], tipp: `Wie oft passt ${B(1, b * k)} in ${B(a, b)}?`, weg: divWeg(a, b, 1, b * k) }; } const g = ri(r, 2, 5); return { auftrag: "Dividiere und kürze so weit wie möglich.", frage: `${B(a, b)} : ${g} = ▢`, l: [bl(...kz(a, b * g))], tipp: `Der Kehrwert von ${g} ist ${B(1, g)}.`, weg: divWeg(a, b, g, 1) }; }
    if (st === 2) { const [a, b, c, d] = bis(() => malPaar(r, [2, 3, 4, 5, 6, 7, 8, 9]), l => l[2] > 1); return { auftrag: "Dividiere und kürze so weit wie möglich.", frage: `${B(a, b)} : ${B(c, d)} = ▢`, l: [bl(...kz(a * d, b * c))], tipp: `Der Kehrwert von ${B(c, d)} ist ${B(d, c)}.`, weg: divWeg(a, b, c, d) }; }
    const [a, b, c, d] = malPaar(r, [2, 3, 4, 5, 6]), g = ri(r, 1, 3), k = r() < .5 ? 1 : 0, x = g * b + a, y = k * d + c; return { auftrag: "Dividiere und kürze so weit wie möglich.", frage: `{${g} ${a}/${b}} : ${k ? `{${k} ${c}/${d}}` : B(c, d)} = ▢`, l: [bl(...kz(x * d, b * y))], tipp: "Wandle gemischte Zahlen zuerst in Brüche um.", weg: [`{${g} ${a}/${b}} = ${B(x, b)}` + (k ? `  und  {${k} ${c}/${d}} = ${B(y, d)}` : ""), ...divWeg(x, b, y, d)] };
  } });

// Themen: Geometrie der Ebene. Alle Zeichnungen in cm, siehe lernen.js. schritt.geo = [x, y, Drehung] legt das Geodreieck an.
"use strict";
const KEINGEO = [7, 21, 0];
const imFeld = (p, m = .8) => p[0] > AUSSCHNITT[0] + m && p[0] < AUSSCHNITT[0] + AUSSCHNITT[2] - m && p[1] > AUSSCHNITT[1] + m && p[1] < AUSSCHNITT[1] + AUSSCHNITT[3] - m;
const feldPunkt = (r, m) => [ri(r, 30, 110) / 10, ri(r, 25, 85) / 10].map(v => +v.toFixed(1)), punktIn = (r, m) => bis(() => feldPunkt(r), p => imFeld(p, m));
const schraeg = (r, m = 35) => bis(() => ri(r, -m, m), w => Math.abs(w) > 5);

// ---------- Strecke, Strahl, Gerade ----------
const LNAME = { strecke: "Strecke", strahl: "Strahl", gerade: "Gerade" };
const linienBild = (art, A, B, f = INK, neu) => { const w = winkel(A, B), [p, q] = ende2(A, w), s = neu ? neuStrich : strich; return art === "strecke" ? s(A, B, f) : art === "strahl" ? s(A, q, f) : s(p, q, f); };
function linienTyp(l, A, B) {   // was wurde bezogen auf A und B gezeichnet?
  const w = winkel(l[0], l[1]); if (Math.abs(lage(A, l[0], w).quer) > .13 || Math.abs(lage(B, l[0], w).quer) > .13) return null;
  const v = winkel(A, B), L = dist(A, B), t = l.map(p => lage(p, A, v).laengs).sort((a, b) => a - b), a0 = Math.abs(t[0]) < .26, b0 = Math.abs(t[1] - L) < .26, a1 = t[0] < -.55, b1 = t[1] > L + .55;
  return a0 && b0 ? "strecke" : a0 && b1 ? "strahl" : a1 && b0 ? "rueck" : a1 && b1 ? "gerade" : "kurz";
}
const zweiPunkte = (r, min = 3, max = 6, m = 1.5) => bis(() => [punktIn(r, m), punktIn(r, m)], ([a, b]) => dist(a, b) >= min && dist(a, b) <= max && a[0] < b[0] - 1);
const abc = (l, n = "ABCD") => l.map((p, i) => kreuz(p, n[i])).join("");
thema({ id: "linien", titel: "Strecke, Strahl und Gerade", gruppe: "geometrie", jg: 5, raum: "karte-des-kapitaens",
  kurz: "Drei Arten von geraden Linien",
  merke: ["Eine *Strecke* hat einen Anfang und ein Ende. Nur sie kann man messen.", "Ein *Strahl* hat einen Anfang, aber kein Ende.", "Eine *Gerade* hat keinen Anfang und kein Ende."],
  achtung: ["Bei Strahl und Gerade zeichnest du immer nur ein Stück. Zeichne deutlich *über die Punkte hinaus*, dann sieht man, dass es weitergeht."],
  woerter: [["Punkte", "Sie heißen mit Großbuchstaben: A, B, C. Man zeichnet sie als kleines Kreuz."], ["Geraden", "Sie heißen mit Kleinbuchstaben: g, h. Oder nach zwei Punkten: die Gerade AB."]],
  zeig(r) { const [A, C] = r ? zweiPunkte(r) : [[4.5, 7], [8.5, 5]], w = winkel(A, C), P = kreuz(A, "A", .1, .55) + kreuz(C, "B", .1, .55), g = [...A, w]; return { kopf: "Zeichne Strecke, Strahl und Gerade durch A und B.", schritte: [
    { t: "Lege die lange Seite des Geodreiecks genau an *beide Punkte*.", bild: P, geo: g }, { t: "*Strecke AB:* Zeichne von A bis B. Bei beiden Punkten ist Schluss.", bild: linienBild("strecke", A, C, ROT, 1) + P, geo: g }, { t: "*Strahl von A durch B:* Beginne bei A. Zeichne über B hinaus weiter.", bild: linienBild("strahl", A, C, ROT, 1) + P, geo: g }, { t: "*Gerade AB:* Zeichne über beide Punkte hinaus.", bild: linienBild("gerade", A, C, ROT, 1) + P, geo: g }] }; },
  aufgabe(st, r) {
    const [A, C] = zweiPunkte(r), art = aus(r, ["strecke", "strahl", "gerade"]);
    if (st === 1) { const o = ["Strecke", "Strahl", "Gerade"]; return { auftrag: "Strecke, Strahl oder Gerade?", art: "wahl", bild: ausbild(linienBild(art, A, C) + abc([A, C])), optionen: o, l: o.indexOf(LNAME[art]), tipp: "Wo hört die Linie genau an einem Punkt auf?", weg: [{ strecke: "Die Linie hört an beiden Punkten auf.", strahl: "Die Linie beginnt an einem Punkt und geht über den anderen hinaus.", gerade: "Die Linie geht über beide Punkte hinaus." }[art]] }; }
    const text = (a, P, Q) => a === "strahl" ? `den Strahl von ${P} durch ${Q}` : `die ${LNAME[a]} ${P}${Q}`, pr = (b, a, X, Y, n) => { const t = b.linien.map(l => linienTyp(l, X, Y)); if (t.includes(a)) return true; const f = t.find(Boolean); return f === "rueck" ? `Der Strahl soll bei ${n[0]} beginnen und über ${n[1]} hinausgehen.` : f === "kurz" ? "Fast! Die Linie muss genau am Punkt aufhören oder deutlich darüber hinausgehen." : f ? `Du hast ${f === "strahl" ? "einen Strahl" : "eine " + LNAME[f]} gezeichnet. Gesucht ist ${a === "strahl" ? "ein Strahl" : "eine " + LNAME[a]}.` : `Die Linie muss genau durch ${n[0]} und ${n[1]} gehen.`; };
    if (st === 2) return { auftrag: `Zeichne ${text(art, "A", "B")}.`, art: "zeichnen", szene: { bild: abc([A, C]), punkte: [A, C], geraden: [[A, winkel(A, C)]], werkzeug: ["geo", "linie"] }, pruefe: b => pr(b, art, A, C, "AB"), loesBild: linienBild(art, A, C, GRUEN) + abc([A, C]), tipp: { strecke: "Eine Strecke beginnt bei A und endet bei B.", strahl: "Ein Strahl beginnt bei A und geht über B hinaus.", gerade: "Eine Gerade geht über A und B hinaus." }[art] };
    const D = bis(() => punktIn(r, 1.3), p => Math.abs(lage(p, A, winkel(A, C)).quer) > 1.4 && dist(p, A) > 2.2 && dist(p, C) > 2.2), a2 = aus(r, ["strecke", "strahl", "gerade"].filter(x => x !== art)); return { auftrag: `Zeichne ${text(art, "A", "B")} und ${text(a2, "C", "A")}.`, art: "zeichnen", szene: { bild: abc([A, C, D]), punkte: [A, C, D], geraden: [[A, winkel(A, C)], [A, winkel(A, D)]], werkzeug: ["geo", "linie"] }, pruefe: b => { const x = pr(b, art, A, C, "AB"); return x === true ? pr(b, a2, D, A, "CA") : x; }, loesBild: linienBild(art, A, C, GRUEN) + linienBild(a2, D, A, GRUEN) + abc([A, C, D]), tipp: "Zeichne zuerst die eine Linie, dann die andere. Wo beginnt sie, wo hört sie auf?" };
  } });

// ---------- Messen ----------
const streckeIn = (r, l) => { for (let i = 0; i < 500; i++) { const A = punktIn(r, .8), w = ri(r, -40, 40), C = geh(A, w, l); if (imFeld(C, .8)) return [A, C]; } throw new Error("Strecke passt nicht"); };
thema({ id: "messen", titel: "Strecken messen und zeichnen", gruppe: "geometrie", jg: 5, raum: "karte-des-kapitaens",
  kurz: "Genau arbeiten mit dem Geodreieck",
  merke: ["Die *0* liegt beim Geodreieck in der *Mitte* der langen Seite.", "Lege die 0 genau auf den Anfangspunkt. Lies beim Endpunkt ab.", "Zwischen zwei langen Strichen liegt 1 cm. Das sind 10 mm."],
  achtung: ["Miss nicht vom Rand des Geodreiecks aus. Dort ist nicht die 0."],
  woerter: [["1 cm = 10 mm", "3,5 cm sind 3 cm und 5 mm, also 35 mm."]],
  zeig(r) { const L = r ? ri(r, 6, 13) / 2 : 5.5, [A, C] = r ? streckeIn(r, L) : [[4.2, 6.6], geh([4.2, 6.6], -12, 5.5)], w = winkel(A, C), p = kreuz(A, "A", .1, .55), q = kreuz(C, "B", .1, .55); return { kopf: `Zeichne eine Strecke von ${E(L, "cm")}.`, schritte: [
    { t: "Zeichne den Anfangspunkt A.", bild: p, geo: KEINGEO }, { t: "Lege die *0* genau auf A. Drehe das Geodreieck in die Richtung, die du möchtest.", bild: p, geo: [...A, w] }, { t: `Zähle bis *${E(L, "cm")}* und mache dort ein Kreuz. Das ist B.`, bild: p + q, geo: [...A, w] }, { t: "Verbinde A und B an der langen Seite. Zum *Messen* machst du es genauso: 0 auf A legen, bei B ablesen.", bild: neuStrich(A, C) + p + q, geo: [...A, w] }] }; },
  aufgabe(st, r) {
    if (st === 1) { const L = ri(r, 4, 13) / 2, [A, C] = streckeIn(r, L); return { auftrag: "Miss die Strecke AB.", szene: { bild: strich(A, C) + abc([A, C]), punkte: [A, C], geraden: [[A, winkel(A, C)]], werkzeug: ["geo"] }, frage: "AB = ▢\u00a0cm", l: [{ v: L, tol: .1 }], tipp: "Lege die 0 auf A. Lies bei B ab.", weg: [`Die Strecke ist ${E(L, "cm")} lang.`] }; }
    if (st === 2) { const L = ri(r, 25, 68) / 10, A = [3.4, ri(r, 40, 80) / 10]; return { auftrag: `Zeichne von A aus eine Strecke, die ${E(L, "cm")} lang ist.`, art: "zeichnen", szene: { bild: kreuz(A, "A", 0, -.45), punkte: [A], werkzeug: ["geo", "linie"] }, pruefe: b => { const l = b.linien.filter(l => Math.min(dist(l[0], A), dist(l[1], A)) < .2); if (!l.length) return "Die Strecke soll genau bei A beginnen."; if (l.some(q => Math.abs(dist(...q) - L) <= .13)) return true; return `Deine Strecke ist ${E(+dist(...l[l.length - 1]).toFixed(1), "cm")} lang.`; }, loesBild: strich(A, [A[0] + L, A[1]], GRUEN, .09) + kreuz(A, "A", 0, -.45), tipp: "Lege die 0 auf A. Zeichne bis zur richtigen Zahl." }; }
    const [A, C, D, a, b] = bis(() => { const a = ri(r, 4, 10) / 2, b = ri(r, 4, 10) / 2, A = punktIn(r, .9), w = ri(r, -45, 45), C = geh(A, w, a), D = geh(C, w + aus(r, [-1, 1]) * ri(r, 60, 110), b); return [A, C, D, a, b]; }, l => imFeld(l[1], .9) && imFeld(l[2], .9)); return { auftrag: "Wie lang ist der Weg von A über B nach C?", szene: { bild: strich(A, C) + strich(C, D) + abc([A, C, D]), punkte: [A, C, D], geraden: [[A, winkel(A, C)], [C, winkel(C, D)]], werkzeug: ["geo"] }, frage: "Der Weg ist ▢\u00a0cm lang.", l: [{ v: a + b, tol: .2 }], tipp: "Miss beide Strecken einzeln und addiere.", weg: [`${E(a, "cm")} + ${E(b, "cm")} = ${E(a + b, "cm")}`] };
  } });

// ---------- Senkrecht und parallel ----------
const pruefLinie = (b, p, w, was, name) => { const g = b.linien.filter(l => dist(...l) >= 2.5), ri = g.filter(l => wdiff(winkel(...l), w) < 2); if (ri.some(l => Math.abs(lage(p, l[0], winkel(...l)).quer) < .16)) return true; return !g.length ? "Zeichne die Linie etwas länger." : ri.length ? `Die Richtung stimmt. Die Linie geht aber nicht genau durch ${name}.` : `Die Linie ist noch nicht ${was}. Lege das Geodreieck genau an.`; };
const geradeUndPunkt = (r, dmin, dmax, halbe) => bis(() => { const p = punktIn(r, 1.6), w = schraeg(r), d = halbe ? ri(r, dmin * 2, dmax * 2) / 2 : ri(r, dmin * 10, dmax * 10) / 10, A = geh(geh(p, w, ri(r, -15, 15) / 10), w + 90 * aus(r, [-1, 1]), d); return { p, w, A, d }; }, o => imFeld(o.A, 1));
function dreiGeraden(r, soll, was) {   // drei Geraden, genau eine hat die Richtung „soll“ zu g
  const w = schraeg(r, 25), falsch = misch(r, [-9, -6, 6, 9]).slice(0, 2).filter((x, i, l) => l.length), wi = misch(r, [0, ...falsch]), k = wi.indexOf(0), n = ["a", "b", "c"], q = soll === 90 ? [4.4, 7, 9.6] : [3.9, 5.7, 7.4]; let z = "";
  const g = soll === 90 ? [[7, 5.6], w * .5] : [[7, 8.2], w * .25], gw = g[1]; z += gerade(g[0], gw, "g", BLAU); const l = [[g[0], gw]];
  wi.forEach((d, i) => { const m = soll === 90 ? geh(g[0], gw, q[i] - 7) : [7, q[i] - .9], v = gw + soll + d * (soll === 90 ? 1 : .55), a = soll === 90 ? [geh(m, v, -2.1), geh(m, v, 2.1)] : [geh(m, v, -3.4), geh(m, v, 3.4)]; z += strich(...a); const o = a[0][1] < a[1][1] ? a[0] : a[1], e = soll === 90 ? geh(o, 0, .35) : geh(a[1], 0, .4); z += gt(e, n[i]); l.push([m, v]); });
  return { auftrag: `Welche Gerade ist ${was} zu g?`, art: "wahl", szene: { bild: z, geraden: l, werkzeug: ["geo"] }, optionen: n, l: k, wi, gw };
}
thema({ id: "senkrecht", titel: "Senkrecht", gruppe: "geometrie", jg: 5, raum: "karte-des-kapitaens",
  kurz: "Rechte Winkel erkennen und zeichnen",
  merke: ["Zwei Geraden sind *senkrecht* zueinander, wenn sie sich im *rechten Winkel* schneiden.", "Man schreibt: h ⊥ g. Im Bild zeigt ein Viertelkreis mit Punkt den rechten Winkel.", "Zum Zeichnen liegt die *Mittellinie* des Geodreiecks genau auf der Geraden."],
  achtung: ["Senkrecht heißt nicht „von oben nach unten“. Auch schräge Geraden können senkrecht zueinander sein."],
  woerter: [["Mittellinie", "Die Linie von der 0 bis zur Spitze. Hier ist sie rot."], ["Rechter Winkel", "90°, wie die Ecke von einem Blatt Papier."]],
  zeig(r) { const o = r ? geradeUndPunkt(r, 1.5, 2.5) : { p: [6, 6.6], w: -14, A: [7.9, 4] }, { p, w, A } = o, F = geh(p, w, lage(A, p, w).laengs), v = w + (lage(A, p, w).quer < 0 ? 90 : 90), G = gerade(p, w, "g", BLAU), a = kreuz(A, "A"), start = geh(F, w, F[0] > 7 ? -2.4 : 2.4); return { kopf: "Zeichne durch A die Senkrechte zu g.", schritte: [
    { t: "Gegeben sind die Gerade *g* und der Punkt *A*.", bild: G + a, geo: KEINGEO }, { t: "Lege die *rote Mittellinie* genau auf die Gerade g.", bild: G + a, geo: [...start, v] }, { t: "Schiebe das Geodreieck auf g entlang, bis die lange Seite durch *A* geht. Die Mittellinie bleibt dabei auf g.", bild: G + a, geo: [...F, v] }, { t: "Zeichne an der langen Seite entlang. Das ist die Senkrechte *h*.", bild: G + gerade(F, v, "h", ROT, 1) + a, geo: [...F, v] }, { t: "Markiere den *rechten Winkel*. Fertig!", z: "h ⊥ g", bild: G + gerade(F, v, "h", ROT) + rechterWinkel(F, w, w - 90) + a, geo: KEINGEO }], test: { F, A, w, v } }; },
  aufgabe(st, r) {
    if (st === 1) { const a = dreiGeraden(r, 90, "senkrecht"); return { ...a, tipp: "Lege die rote Mittellinie auf g. Welche Gerade liegt genau an der langen Seite?", weg: [`Die Gerade ${"abc"[a.l]} bildet mit g einen rechten Winkel.`] }; }
    const eins = (o, n, P, H) => ({ bild: gerade(o.p, o.w, n, BLAU) + kreuz(o.A, P), l: gerade(o.A, o.w + 90, H, GRUEN) + rechterWinkel(geh(o.p, o.w, lage(o.A, o.p, o.w).laengs), o.w, o.w - 90) });
    if (st === 2) { const auf = r() < .35, o = geradeUndPunkt(r, 1.2, 3); if (auf) o.A = geh(o.p, o.w, ri(r, -12, 12) / 10); const e = eins(o, "g", "A", "h"); return { auftrag: "Zeichne durch A die Senkrechte h zur Geraden g.", art: "zeichnen", szene: { bild: e.bild, punkte: [o.A], geraden: [[o.p, o.w]], werkzeug: ["geo", "linie"] }, pruefe: b => pruefLinie(b, o.A, o.w + 90, "senkrecht zu g", "A"), loesBild: e.l + kreuz(o.A, "A"), tipp: "Lege die rote Mittellinie auf g. Schiebe, bis die lange Seite durch A geht." }; }
    const o = bis(() => geradeUndPunkt(r, 1.4, 2.6), o => o.w > 0), q = bis(() => geradeUndPunkt(r, 1.4, 2.6), q => q.w < -5 && dist(q.A, o.A) > 2 && wdiff(q.w, o.w) > 25 && Math.abs(o.p[1] + Math.tan(rad(o.w)) * (10.8 - o.p[0]) - q.p[1] - Math.tan(rad(q.w)) * (10.8 - q.p[0])) > 1.2 && Math.abs(lage(q.A, o.p, o.w).quer) > .6 && Math.abs(lage(o.A, q.p, q.w).quer) > .6), e = eins(o, "g", "A", ""), f = eins(q, "h", "B", ""); return { auftrag: "Zeichne durch A die Senkrechte zu g und durch B die Senkrechte zu h.", art: "zeichnen", szene: { bild: e.bild + f.bild, punkte: [o.A, q.A], geraden: [[o.p, o.w], [q.p, q.w]], werkzeug: ["geo", "linie"] }, pruefe: b => { const x = pruefLinie(b, o.A, o.w + 90, "senkrecht zu g", "A"); return x === true ? pruefLinie(b, q.A, q.w + 90, "senkrecht zu h", "B") : x; }, loesBild: e.l + f.l + kreuz(o.A, "A") + kreuz(q.A, "B"), tipp: "Zeichne eine Senkrechte nach der anderen. Die Mittellinie liegt immer auf der gegebenen Geraden." };
  } });
thema({ id: "parallel", titel: "Parallel", gruppe: "geometrie", jg: 5, raum: "karte-des-kapitaens",
  kurz: "Geraden mit immer gleichem Abstand",
  merke: ["Zwei Geraden sind *parallel*, wenn sie überall *denselben Abstand* haben. Sie schneiden sich nie.", "Man schreibt: f ∥ g.", "Zum Zeichnen helfen die *feinen Linien* im Geodreieck. Sie sind parallel zur langen Seite."],
  achtung: ["Zwei Linien, die sich im Bild nicht treffen, sind noch nicht parallel. Sie könnten sich weiter draußen schneiden. Prüfe mit dem Geodreieck."],
  woerter: [["Parallele", "Eine Gerade, die parallel zu einer anderen ist."], ["f ∥ g", "Gelesen: f ist parallel zu g."]],
  zeig(r) { const o = r ? geradeUndPunkt(r, 1.5, 3, true) : { p: [7, 4.2], w: -9, A: geh(geh([7, 4.2], -9, -.6), 81, 2.5), d: 2.5 }, { p, w, A, d } = o, unten = lage(A, p, w).quer > 0, v = unten ? w : w + 180, G = gerade(p, w, "g", BLAU), a = kreuz(A, "A", .3, unten ? .45 : -.4), F = geh(p, w, lage(A, p, w).laengs), vor = geh(F, winkel(F, A), Math.max(.5, d - 1)); return { kopf: "Zeichne durch A die Parallele f zu g.", schritte: [
    { t: "Gegeben sind die Gerade *g* und der Punkt *A*.", bild: G + a, geo: KEINGEO }, { t: "Lege das Geodreieck so auf g, dass die *feinen Linien* genau in Richtung von g laufen.", bild: G + a, geo: [...vor, v] }, { t: "Verschiebe es, *ohne es zu drehen*, bis die lange Seite durch *A* geht.", bild: G + a, geo: [...A, v] }, { t: "Prüfe noch einmal: g liegt genau unter einer feinen Linie. Zeichne jetzt an der langen Seite entlang.", bild: G + gerade(A, w, "f", ROT, 1) + a, geo: [...A, v] }, { t: `Fertig! Der Abstand ist überall gleich, hier ${E(d, "cm")}.`, z: "f ∥ g", bild: G + gerade(A, w, "f", ROT) + a + [-1.8, 1.8].map(x => strich(geh(F, w, x), geh(A, w, x), GRUEN, .05, 'stroke-dasharray=".16 .14"')).join(""), geo: KEINGEO }], test: { A, w, v, p, d } }; },
  aufgabe(st, r) {
    if (st === 1) { const a = dreiGeraden(r, 0, "parallel"); return { ...a, tipp: "Lege die lange Seite auf g. Laufen die feinen Linien genau auf einer der Geraden?", weg: [`Die Gerade ${"abc"[a.l]} hat überall denselben Abstand zu g.`] }; }
    if (st === 2) { const o = geradeUndPunkt(r, 1, 3.5, true); return { auftrag: "Zeichne durch A die Parallele f zur Geraden g.", art: "zeichnen", szene: { bild: gerade(o.p, o.w, "g", BLAU) + kreuz(o.A, "A"), punkte: [o.A], geraden: [[o.p, o.w]], werkzeug: ["geo", "linie"] }, pruefe: b => pruefLinie(b, o.A, o.w, "parallel zu g", "A"), loesBild: gerade(o.A, o.w, "f", GRUEN) + kreuz(o.A, "A"), tipp: "Die feinen Linien im Geodreieck müssen zu g passen. Schiebe dann bis A." }; }
    const o = geradeUndPunkt(r, 1.5, 3, true), mitte = bis(() => [ri(r, 60, 80) / 10, ri(r, 50, 60) / 10], () => true), d = o.d, w = ri(r, -14, 14); return { auftrag: `Zeichne eine Parallele zu g im Abstand von ${E(d, "cm")}.`, art: "zeichnen", szene: { bild: gerade(mitte, w, "g", BLAU), geraden: [[mitte, w]], werkzeug: ["geo", "linie"] }, pruefe: b => { const g = b.linien.filter(l => dist(...l) >= 2.5), p = g.filter(l => wdiff(winkel(...l), w) < 2); if (!g.length) return "Zeichne die Linie etwas länger."; if (!p.length) return "Die Linie ist noch nicht parallel zu g."; const a = p.map(l => Math.abs(lage(l[0], mitte, w).quer) / 2 + Math.abs(lage(l[1], mitte, w).quer) / 2); return a.some(x => Math.abs(x - d) < .15) || `Parallel ist sie. Der Abstand ist aber ${E(+a[a.length - 1].toFixed(1), "cm")}.`; }, loesBild: gerade(geh(mitte, w - 90, d), w, "", GRUEN) + gerade(geh(mitte, w + 90, d), w, "", GRUEN), tipp: "Die feinen Linien haben 5 mm Abstand. Zwei Linien weiter ist es 1 cm. Oder miss den Abstand senkrecht zu g.", hinweis: "Es gibt zwei richtige Lösungen, auf jeder Seite von g eine." };
  } });

// ---------- Abstand ----------
thema({ id: "abstand", titel: "Abstand messen", gruppe: "geometrie", jg: 5, raum: "karte-des-kapitaens",
  kurz: "Der kürzeste Weg vom Punkt zur Geraden",
  merke: ["Der *Abstand* ist die *kürzeste* Verbindung von einem Punkt zu einer Geraden.", "Der kürzeste Weg ist immer *senkrecht* zur Geraden."],
  achtung: ["Miss nicht schräg. Jeder schräge Weg ist länger."],
  woerter: [["Lot", "Die senkrechte Strecke vom Punkt zur Geraden."]],
  zeig(r) { const o = r ? geradeUndPunkt(r, 2, 4, true) : { p: [6.6, 7], w: 12, A: geh([7.4, 7.17], -78, 3), d: 3 }, { p, w } = o, d = o.d, F = geh(p, w, lage(o.A, p, w).laengs), P = geh(F, winkel(F, o.A), d), G = gerade(p, w, "g", BLAU), a = kreuz(P, "P"), v = w + 90; return { kopf: "Wie weit ist P von g entfernt?", schritte: [
    { t: "Von P nach g gibt es viele Wege. Gesucht ist der *kürzeste*.", bild: G + [-1.7, -.8, .9, 1.8].map(x => strich(P, geh(F, w, x), "#8aa1b3", .04, 'stroke-dasharray=".16 .14"')).join("") + a, geo: KEINGEO }, { t: "Lege die *rote Mittellinie* auf g. Dann misst die lange Seite senkrecht dazu.", bild: G + a, geo: [...geh(F, w, F[0] > 7 ? -2 : 2), v] }, { t: "Schiebe das Geodreieck auf g entlang, bis die lange Seite durch *P* geht. Die 0 liegt auf g.", bild: G + a, geo: [...F, v] }, { t: `Lies bei P ab: *${E(d, "cm")}*.`, bild: G + neuStrich(F, P) + rechterWinkel(F, w, w - 90) + a, geo: [...F, v] }], test: { F, P, d, w } }; },
  aufgabe(st, r) {
    if (st === 3) { const w = schraeg(r, 25), d = ri(r, 3, 8) / 2, m = [7, 5.5], p = geh(m, w + 90, d / 2), q = geh(m, w - 90, d / 2); return { auftrag: "Die Geraden g und h sind parallel. Miss ihren Abstand.", szene: { bild: gerade(p, w, "g", BLAU) + gerade(q, w, "h", INK), geraden: [[p, w], [q, w]], werkzeug: ["geo"] }, frage: "Abstand: ▢\u00a0cm", l: [{ v: d, tol: .1 }], tipp: "Lege die Mittellinie auf g. Lies ab, wo die lange Seite h trifft.", weg: [`Senkrecht gemessen sind es ${E(d, "cm")}.`] }; }
    const o = geradeUndPunkt(r, 1.5, 4, true); if (st === 1) { o.w = 0; o.p = [7, ri(r, 60, 75) / 10]; o.A = [ri(r, 45, 95) / 10, o.p[1] - o.d]; } return { auftrag: "Miss den Abstand von P zur Geraden g.", szene: { bild: gerade(o.p, o.w, "g", BLAU) + kreuz(o.A, "P"), punkte: [o.A], geraden: [[o.p, o.w]], werkzeug: ["geo"] }, frage: "Abstand: ▢\u00a0cm", l: [{ v: o.d, tol: .1 }], tipp: "Lege die rote Mittellinie auf g. Schiebe, bis die lange Seite durch P geht.", weg: [`Senkrecht gemessen sind es ${E(o.d, "cm")}.`] };
  } });

// ---------- Koordinaten ----------
const KO = { x: 3.1, y: 8.35 }, kp = (x, y) => [KO.x + x, KO.y - y];
const koordBild = (() => { let g = ""; for (let i = 0; i <= 8; i++) g += `M${KO.x + i} ${KO.y}V${KO.y - 6}`; for (let i = 0; i <= 6; i++) g += `M${KO.x} ${KO.y - i}H${KO.x + 8}`; let z = `<path d="${g}" stroke="#b9cfde" stroke-width=".03"/>` + strich([KO.x - .15, KO.y], [KO.x + 8.3, KO.y], INK, .05) + strich([KO.x, KO.y + .15], [KO.x, KO.y - 6.25], INK, .05) + `<path d="M${KO.x + 8.4} ${KO.y}l-.25 -.12v.24zM${KO.x} ${KO.y - 6.35}l-.12 .25h.24z" fill="${INK}"/>`; const t = (x, y, s, f = INK) => `<text x="${x}" y="${y}" font-size=".36" text-anchor="middle" fill="${f}" font-weight="600">${s}</text>`; for (let i = 0; i <= 8; i++) z += t(KO.x + i, KO.y + .45, i); for (let i = 1; i <= 6; i++) z += t(KO.x - .3, KO.y - i + .13, i); return z + t(KO.x + 8.2, KO.y - .22, "x", ROT) + t(KO.x + .28, KO.y - 6.1, "y", ROT); })();
const KTIPP = "Erst nach rechts, dann nach oben.";
thema({ id: "koordinaten", titel: "Koordinatensystem", gruppe: "geometrie", jg: 5, raum: "karte-des-kapitaens",
  kurz: "Punkte finden und eintragen",
  merke: ["Ein Punkt hat zwei Koordinaten: P(x | y).", "*Zuerst nach rechts* (x), *dann nach oben* (y).", "Der Start ist immer der Nullpunkt (0 | 0)."],
  achtung: ["(2 | 5) und (5 | 2) sind verschiedene Punkte. Die Reihenfolge ist wichtig."],
  woerter: [["x-Achse", "Sie geht nach rechts. Manche sagen Rechtsachse."], ["y-Achse", "Sie geht nach oben. Manche sagen Hochachse."], ["Nullpunkt", "Hier treffen sich die Achsen. Er heißt auch Ursprung."]],
  zeig(r) { const x = r ? ri(r, 1, 7) : 5, y = r ? bis(() => ri(r, 1, 5), y => y !== x) : 3, w1 = neuStrich(kp(0, 0), kp(x, 0)), a = strich(kp(0, 0), kp(x, 0), ROT, .09), w2 = neuStrich(kp(x, 0), kp(x, y), GRUEN); return { kopf: `Trage P(${x} | ${y}) ein.`, schritte: [
    { t: "Beginne im *Nullpunkt*. Dort treffen sich die beiden Achsen.", bild: koordBild + `<circle cx="${KO.x}" cy="${KO.y}" r=".17" fill="${ROT}"/>` }, { t: `Die *erste* Zahl ist die ${x}. Gehe *${x} nach rechts*.`, bild: koordBild + w1 }, { t: `Die *zweite* Zahl ist die ${y}. Gehe *${y} nach oben*.`, bild: koordBild + a + w2 }, { t: "Mache dort ein Kreuz und schreibe den Namen daneben.", z: `P(${x} | ${y})`, bild: koordBild + a + strich(kp(x, 0), kp(x, y), GRUEN, .09) + kreuz(kp(x, y), "P", .32, y > 5 ? .5 : -.4) }] }; },
  aufgabe(st, r) {
    if (st === 1) { const [x, y] = bis(() => [ri(r, 0, 8), ri(r, 0, 6)], ([x, y]) => x !== y); return { auftrag: "Lies die Koordinaten ab.", bild: ausbild(koordBild + kreuz(kp(x, y), "P", .32, y > 5 ? .5 : -.4)), frage: "P ( ▢ | ▢ )", l: [x, y], tipp: KTIPP, weg: [`${x} nach rechts, ${y} nach oben: P(${x} | ${y})`] }; }
    if (st === 2) { const l = bis(() => [0, 1, 2].map(() => [ri(r, 0, 6), ri(r, 0, 6)]), l => l.every(p => p[0] !== p[1]) && new Set(l.flatMap(p => [p.join(), [p[1], p[0]].join()])).size === 6); return { auftrag: `Trage die Punkte ein: ${l.map((p, i) => `${"ABC"[i]}(${p[0]} | ${p[1]})`).join(", ")}.`, art: "zeichnen", szene: { bild: koordBild, werkzeug: ["punkt"], fang: { s: 1, x: KO.x, y: KO.y } }, pruefe: b => { const da = b.punkte.map(p => [Math.round(p[0] - KO.x), Math.round(KO.y - p[1])].join()), soll = l.map(p => p.join()); if (da.length === 3 && soll.every(s => da.includes(s))) return true; if (l.some(p => da.includes([p[1], p[0]].join()))) return "Achte auf die Reihenfolge: erst nach rechts, dann nach oben."; const f = da.filter(d => !soll.includes(d)); return f.length ? "Mindestens ein Punkt liegt noch falsch." : "Es fehlt noch ein Punkt."; }, loesBild: l.map((p, i) => kreuz(kp(...p), "ABC"[i], .32, p[1] > 5 ? .5 : -.4, GRUEN)).join(""), tipp: KTIPP }; }
    const l = bis(() => { if (r() < .4) { const x = ri(r, 0, 3), y = ri(r, 0, 2), a = ri(r, 2, 5), b = ri(r, 2, 4); return a !== b ? [[x, y], [x + a, y], [x + a, y + b], [x, y + b]] : [[9, 9]]; } const A = [ri(r, 0, 4), ri(r, 0, 3)], u = [ri(r, 2, 4), ri(r, 0, 2)], v = [ri(r, 0, 2), ri(r, 2, 3)]; return [A, [A[0] + u[0], A[1] + u[1]], [A[0] + u[0] + v[0], A[1] + u[1] + v[1]], [A[0] + v[0], A[1] + v[1]]]; }, l => l.length === 4 && l.every(p => p[0] >= 0 && p[0] <= 8 && p[1] >= 0 && p[1] <= 6) && l[3][0] !== l[3][1]), re = l[0][1] === l[1][1] && l[1][0] === l[2][0]; return { auftrag: `A, B, C und D sind die Ecken von einem ${re ? "Rechteck" : "Parallelogramm"}. Finde den Punkt D.`, bild: ausbild(koordBild + strich(kp(...l[0]), kp(...l[1])) + strich(kp(...l[1]), kp(...l[2])) + l.slice(0, 3).map((p, i) => kreuz(kp(...p), "ABC"[i], p[0] > 7 ? -.32 : .32, p[1] > 5 ? .5 : -.4)).join("")), frage: "D ( ▢ | ▢ )", l: l[3], tipp: "Von A nach D geht es genauso weiter wie von B nach C.", weg: ["Von B nach C: " + [[l[2][0] - l[1][0], "rechts", "links"], [l[2][1] - l[1][1], "oben", "unten"]].filter(q => q[0]).map(([d, a, b]) => `${Math.abs(d)} nach ${d > 0 ? a : b}`).join(" und ") + ".", `Von A aus genauso: D(${l[3].join(" | ")})`] };
  } });

// ---------- Achsensymmetrie ----------
// Figuren auf dem Karopapier: Ecken und Achsen in halben cm um die Mitte
const reg = (n, R) => Array.from({ length: n }, (_, i) => [R * Math.sin(2 * Math.PI * i / n), -R * Math.cos(2 * Math.PI * i / n)]);
const FIGUREN = [["Rechteck", [[-6, -4], [6, -4], [6, 4], [-6, 4]], [0, 90]], ["Quadrat", [[-5, -5], [5, -5], [5, 5], [-5, 5]], [0, 45, 90, 135]], ["Raute", [[0, -5], [7, 0], [0, 5], [-7, 0]], [0, 90]], ["gleichschenkliges Dreieck", [[0, -5], [6, 5], [-6, 5]], [90]], ["Parallelogramm", [[-3, -4], [7, -4], [3, 4], [-7, 4]], []], ["Pfeil", [[0, -6], [5, 0], [2, 0], [2, 6], [-2, 6], [-2, 0], [-5, 0]], [90]], ["Kreuz", [[-2, -6], [2, -6], [2, -2], [6, -2], [6, 2], [2, 2], [2, 6], [-2, 6], [-2, 2], [-6, 2], [-6, -2], [-2, -2]], [0, 45, 90, 135]],
  ["Drachenviereck", [[0, -6], [4, -2], [0, 6], [-4, -2]], [90]], ["gleichschenkliges Trapez", [[-3, -4], [3, -4], [7, 4], [-7, 4]], [90]], ["Buchstabe Z", [[-5, -6], [5, -6], [5, -3], [-1, 3], [5, 3], [5, 6], [-5, 6], [-5, 3], [1, -3], [-5, -3]], []], ["Buchstabe H", [[-5, -6], [-2, -6], [-2, -1], [2, -1], [2, -6], [5, -6], [5, 6], [2, 6], [2, 1], [-2, 1], [-2, 6], [-5, 6]], [0, 90]], ["rechtwinkliges Dreieck", [[-6, 4], [6, 4], [-6, -4]], []]];
const REGEL = [["gleichseitiges Dreieck", 3], ["regelmäßiges Fünfeck", 5], ["regelmäßiges Sechseck", 6]].map(([n, k]) => [n, reg(k, 5.8), Array.from({ length: k }, (_, i) => 90 + 180 * i / k)]);
const figPunkte = l => l.map(p => [7 + p[0] / 2, 5.5 + p[1] / 2]), figBild = (l, f = HELL) => vieleck(figPunkte(l), f, INK, .08), achse = (w, f = ROT, neu) => { const a = geh([7, 5.5], w, -3.35), b = geh([7, 5.5], w, 3.35); return neu ? neuStrich(a, b, f) : strich(a, b, f, .08, 'stroke-dasharray=".28 .18"'); };
const spiegelP = (p, q, w) => { const l = lage(p, q, w); return geh(p, w - 90, 2 * l.quer); };
thema({ id: "symmetrie", titel: "Symmetrieachsen", gruppe: "geometrie", jg: 5, raum: "spiegelkabinett",
  kurz: "Figuren, die sich genau aufeinander falten lassen",
  merke: ["Eine Figur ist *achsensymmetrisch*, wenn beide Hälften beim Falten *genau aufeinander* passen.", "Die Faltlinie heißt *Symmetrieachse*.", "Eine Figur kann keine, eine oder mehrere Symmetrieachsen haben."],
  achtung: ["Gleich große Hälften reichen nicht. Die Diagonale teilt ein Rechteck in zwei gleiche Dreiecke, aber beim Falten passen sie nicht aufeinander.", "Ein Parallelogramm hat meistens keine Symmetrieachse."],
  woerter: [["Spiegelachse", "Ein anderes Wort für Symmetrieachse."], ["Kreis", "Er hat unendlich viele Symmetrieachsen. Jede Linie durch den Mittelpunkt passt."]],
  zeig(r) { const f = r ? aus(r, FIGUREN.filter(f => f[2].length && f[0] !== "Rechteck").concat(REGEL)) : FIGUREN[0], [n, l, a] = f, s = [{ t: `Hier ist die Figur: *${n}*. Stell dir vor, du schneidest sie aus und faltest sie.`, bild: figBild(l) }]; a.forEach((w, i) => s.push({ t: i ? `Hier passt es auch. Das ist die *${i + 1}. Symmetrieachse*.` : "Falte an dieser Linie. Beide Hälften liegen genau aufeinander. Das ist eine *Symmetrieachse*.", bild: figBild(l) + a.slice(0, i).map(x => achse(x)).join("") + (i ? "" : falte(figBild(l, "#f6b8ac"), [7, 5.5], w)) + achse(w, ROT, 1) }));
    const nein = [0, 45, 90, 135, 30, 60].find(w => a.every(x => wdiff(x, w) > 10)), dia = n === "Rechteck" ? winkel([0, 0], [6, -4]) : nein, sp = figPunkte(l).map(p => spiegelP(p, [7, 5.5], dia)); s.push({ t: `Diese Linie ist *keine* Symmetrieachse. Beim Umklappen passt die Figur nicht auf sich selbst. Die gestrichelte Figur zeigt, wo sie landet.`, bild: figBild(l) + falte(figBild(l, "#d5dde4"), [7, 5.5], dia) + `<path d="M${sp.map(p => p.map(v => v.toFixed(2)).join(" ")).join("L")}Z" fill="none" stroke="${GRAU}" stroke-width=".07" stroke-dasharray=".2 .14"/>` + achse(dia, GRAU) }, { t: `Zähle die Symmetrieachsen: *${n}* hat *${a.length}*.`, bild: figBild(l) + a.map(x => achse(x)).join("") }); return { kopf: "Finde alle Symmetrieachsen.", schritte: s, test: { l, a, dia } }; },
  aufgabe(st, r) {
    if (st === 1) { const senk = r() < .5, n = 3, h = 6, hell = bis(() => Array.from({ length: h }, () => Array.from({ length: n }, () => r() < .5 ? 1 : 0)), m => m.flat().reduce((a, b) => a + b) > 6 && m.some(z => z[n - 1])), ja = r() < .5, voll = hell.map(z => [...z, ...[...z].reverse()]); if (!ja) { const y = ri(r, 0, h - 1), x = ri(r, 0, n - 1); voll[y][x] = 1 - voll[y][x]; } let z = karo(); voll.forEach((q, y) => q.forEach((v, x) => { if (v) { const [a, b] = senk ? [x, y] : [y, x]; z += `<rect x="${5.5 + a * .5}" y="${4 + b * .5}" width=".5" height=".5" fill="${BLAU}" stroke="${INK}" stroke-width=".04"/>`; } })); z += senk ? strich([7, 3.2], [7, 7.8], ROT, .08, 'stroke-dasharray=".25 .16"') : strich([4.7, 5.5], [9.3, 5.5], ROT, .08, 'stroke-dasharray=".25 .16"');
      return { auftrag: "Ist die rote Linie eine Symmetrieachse?", art: "wahl", bild: ausbild(z), optionen: ["Ja", "Nein"], l: ja ? 0 : 1, tipp: "Vergleiche Reihe für Reihe. Liegt jedem Kästchen ein gleiches gegenüber?", weg: [ja ? "Jedes Kästchen hat ein Gegenstück." : "Ein Kästchen hat kein Gegenstück."], muster: voll }; }
    if (st === 2) { const [n, l, a] = aus(r, FIGUREN.concat(REGEL)), d = aus(r, [0, 90, 180, 270]), q = l.map(p => { const [c, s] = ri2(d); return [p[0] * c - p[1] * s, p[0] * s + p[1] * c]; }); return { auftrag: "Wie viele Symmetrieachsen hat die Figur?", bild: ausbild(figBild(q)), frage: "Anzahl: ▢", l: [a.length], tipp: "Suche Achsen senkrecht, waagerecht und schräg.", weg: [`${n}: ${a.length === 0 ? "keine Symmetrieachse" : a.length === 1 ? "1 Symmetrieachse" : a.length + " Symmetrieachsen"}`] }; }
    const [n, l, a0] = aus(r, FIGUREN.filter(f => f[2].length)), d = aus(r, [0, 90]), l2 = l.map(p => d ? [-p[1], p[0]] : p), a = a0.map(w => w + d); return { auftrag: "Zeichne alle Symmetrieachsen ein.", art: "zeichnen", szene: { bild: karo() + figBild(l2), werkzeug: ["linie"], fang: { s: .5, x: 0, y: 0 } }, achsen: a, pruefe: b => { const ok = b.linien.map(q => a.findIndex(w => wdiff(w, winkel(...q)) < 1 && Math.abs(lage([7, 5.5], q[0], winkel(...q)).quer) < .05)); if (ok.includes(-1)) return "Mindestens eine Linie ist keine Symmetrieachse."; const v = new Set(ok).size; return v === a.length || "Richtig so weit. Es gibt aber noch mehr Symmetrieachsen."; }, loesBild: a.map(w => achse(w, GRUEN)).join(""), tipp: "Jede Symmetrieachse geht durch die Mitte der Figur. Prüfe auch schräge Linien.", weg: [`${n}: ${a.length === 1 ? "1 Symmetrieachse" : a.length + " Symmetrieachsen"}`] };
  } });

// ---------- Spiegeln ----------
const SPFIG = [[[0, 0], [5, 0], [5, 3], [2, 3], [2, 6], [0, 6]], [[0, 1], [3, 0], [5, 4], [1, 6]], [[0, 0], [4, 2], [4, 6], [1, 5]], [[2, 0], [5, 3], [4, 6], [0, 6], [0, 3]], [[0, 0], [5, 0], [3, 3], [5, 6], [0, 6]], [[0, 2], [2, 2], [2, 0], [5, 3], [2, 6], [2, 4], [0, 4]], [[1, 0], [5, 1], [3, 6]], [[0, 6], [0, 2], [2, 0], [4, 2], [4, 6]]];
const kleineTeile = l => { const s = new Set(); l.forEach(([p, q]) => { const a = p.map(v => Math.round(v * 2)), b = q.map(v => Math.round(v * 2)), g = ggt(Math.abs(b[0] - a[0]), Math.abs(b[1] - a[1])) || 1; for (let i = 0; i < g; i++) { const u = [0, 1].map(k => a[k] + (b[k] - a[k]) / g * i), v = [0, 1].map(k => a[k] + (b[k] - a[k]) / g * (i + 1)); s.add([u.join(), v.join()].sort().join(";")); } }); return s; };
const kanten = l => l.map((p, i) => [p, l[(i + 1) % l.length]]);
thema({ id: "spiegeln", titel: "Spiegelbild zeichnen", gruppe: "geometrie", jg: 5, raum: "spiegelkabinett", wege: ["Mit Kästchen", "Mit Geodreieck"],
  kurz: "Eine Figur an einer Achse spiegeln",
  merke: ["Jeder Punkt und sein Bildpunkt sind *gleich weit* von der Spiegelachse entfernt.", "Die Verbindung von Punkt und Bildpunkt ist *senkrecht* zur Achse.", "Punkte *auf der Achse* bleiben, wo sie sind."],
  achtung: ["Spiegeln ist nicht verschieben. Was links außen war, liegt nachher rechts außen.", "Zähle bis zur *Achse*, nicht bis zur Mitte vom Blatt."],
  woerter: [["Bildpunkt", "Der gespiegelte Punkt. Aus A wird A′. Das liest man „A Strich“."]],
  zeig(r, weg) {
    if (weg === 1) { const w = r ? aus(r, [-1, 1]) * ri(r, 68, 80) : -72, m = [7, 5.5], a = [[-2.6, -1.4], [-1, -.9], [-1.6, 1.3]].map(([q, l]) => geh(geh(m, w, l), w + 90 * (Math.cos(rad(w + 90)) > 0 ? -1 : 1), -q)), n = "ABC", s = a.map(p => spiegelP(p, m, w)), G = gerade(m, w, "g", BLAU), D = vieleck(a, HELL, INK, .07) + a.map((p, i) => kreuz(p, n[i], -.35, i > 1 ? .45 : -.35)).join(""), F = a.map(p => geh(m, w, lage(p, m, w).laengs)), v = w + 90, st = (i, b) => kreuz(s[i], n[i] + "′", .42, i > 1 ? .45 : -.35, ROT);
      const L = a.map((p, i) => +dist(p, F[i]).toFixed(1)); return { kopf: "Spiegle das Dreieck ABC an der Geraden g.", schritte: [{ t: "Gegeben sind das Dreieck und die Spiegelachse *g*. Gespiegelt wird Punkt für Punkt.", bild: G + D, geo: KEINGEO }, { t: "Falte in Gedanken an *g*: Das Dreieck klappt um und landet auf seinem *Spiegelbild*. Mit dem Geodreieck findest du es Punkt für Punkt.", bild: G + falte(vieleck(a, "#fbdcd6", ROT, .07), m, w) + D, geo: KEINGEO }, { t: `Lege die *rote Mittellinie* auf g. Schiebe, bis die lange Seite durch *A* geht. Lies den Abstand ab: *${E(L[0], "cm")}*.`, bild: G + D, geo: [...F[0], v] }, { t: `Zeichne auf der anderen Seite im gleichen Abstand den Bildpunkt *A′*.`, bild: G + D + strich(a[0], s[0], GRAU, .035, 'stroke-dasharray=".14 .12"') + st(0), geo: [...F[0], v] }, { t: `Genauso geht es mit *B*. Der Abstand ist ${E(L[1], "cm")}.`, bild: G + D + st(0) + st(1), geo: [...F[1], v] }, { t: `Und mit *C*. Der Abstand ist ${E(L[2], "cm")}.`, bild: G + D + st(0) + st(1) + st(2), geo: [...F[2], v] }, { t: "Verbinde die Bildpunkte in derselben Reihenfolge. Fertig ist das *Spiegelbild*.", bild: G + D + vieleck(s, "#fbdcd6", ROT, .07) + st(0) + st(1) + st(2), geo: KEINGEO }], test: { a, s, m, w } }; }
    const f = r ? aus(r, [[[0, 0], [4, 1], [2, 5]], [[0, 2], [4, 0], [3, 5]], [[1, 0], [5, 3], [0, 5]]]) : [[0, 0], [4, 1], [2, 5]], ab = r ? ri(r, 1, 2) : 1, a = f.map(([x, y]) => [7 - ab / 2 - (5 - x) / 2, 3.8 + y / 2]), m = [7, 5.5], s = a.map(p => spiegelP(p, m, 90)), n = "ABC", oben = i => a[i][1] < 5.3 ? -.38 : .5, G = karo() + strich([7, 2.1], [7, 8.9], BLAU, .08) + gt([7.35, 2.5], "g", BLAU), D = vieleck(a, HELL, INK, .07) + a.map((p, i) => kreuz(p, n[i], -.3, oben(i))).join(""), st = i => kreuz(s[i], n[i] + "′", .38, oben(i), ROT), k = i => Math.round((7 - a[i][0]) * 2), hin = i => strich(a[i], [7, a[i][1]], GRUEN, .09) + neuStrich([7, a[i][1]], s[i], ROT);
    const kt = x => x === 1 ? "1 Kästchen" : `${x} Kästchen`; return { kopf: "Spiegle das Dreieck ABC an der Achse g.", schritte: [{ t: "Gegeben sind das Dreieck und die Spiegelachse *g*.", bild: G + D }, { t: "Stell dir vor, du faltest das Blatt an *g*. Das Dreieck klappt um und landet auf seinem *Spiegelbild*. Zeichnen musst du es aber *Punkt für Punkt*.", bild: G + falte(vieleck(a, "#fbdcd6", ROT, .07), m, 90) + D }, { t: `Zähle von *A* waagerecht bis zur Achse: *${kt(k(0))}*. Gehe auf der anderen Seite genauso weit. Dort liegt *A′*.`, bild: G + D + hin(0) + st(0) }, { t: `Von *B* bis zur Achse: *${kt(k(1))}*. Zeichne *B′*.`, bild: G + D + st(0) + hin(1) + st(1) }, { t: `Von *C* bis zur Achse: *${kt(k(2))}*. Zeichne *C′*.`, bild: G + D + st(0) + st(1) + hin(2) + st(2) }, { t: "Verbinde die Bildpunkte in derselben Reihenfolge. Fertig ist das *Spiegelbild*.", bild: G + D + vieleck(s, "#fbdcd6", ROT, .07) + st(0) + st(1) + st(2) }], test: { a, s, m, w: 90 } };
  },
  aufgabe(st, r) {
    if (st === 3 && r() < .4) { const o = geradeUndPunkt(r, 1, 2.2, true), S = spiegelP(o.A, o.p, o.w); if (imFeld(S, .4)) return { auftrag: "Spiegle den Punkt A an der Geraden g.", art: "zeichnen", szene: { bild: gerade(o.p, o.w, "g", BLAU) + kreuz(o.A, "A"), punkte: [o.A], geraden: [[o.p, o.w]], werkzeug: ["geo", "punkt"] }, bildpunkte: [S], pruefe: b => b.punkte.some(p => dist(p, S) < .22) || (b.punkte.some(p => Math.abs(lage(p, o.A, o.w + 90).quer) < .2) ? "Die Richtung stimmt. Prüfe den Abstand zur Achse." : "Die Verbindung von A zum Bildpunkt muss senkrecht zu g sein."), loesBild: strich(o.A, S, GRUEN, .04, 'stroke-dasharray=".14 .12"') + kreuz(S, "A′", .4, -.4, GRUEN), tipp: "Lege die rote Mittellinie auf g und die lange Seite durch A. Lies den Abstand ab." }; }
    let f = aus(r, SPFIG); if (r() < .5) f = f.map(([x, y]) => [x, 6 - y]); if (r() < .5) f = f.map(([x, y]) => [5 - x, y]); const xm = Math.max(...f.map(p => p[0])), w = st === 1 ? 90 : st === 2 ? aus(r, [0, 90]) : aus(r, [45, -45]), ab = st === 1 ? ri(r, 1, 3) : ri(r, 0, 2); let l;
    if (w === 90) { const ob = ri(r, 0, 4), re = r() < .3; l = f.map(([x, y]) => [7 - (ab + xm - x) / 2, 3 + ob / 2 + y / 2]); if (re) l = l.map(([x, y]) => [14 - x, y]); } else if (w === 0) { const li = ri(r, 0, 5); l = f.map(([x, y]) => [4 + li / 2 + y / 2, 5.5 - (ab + xm - x) / 2]); if (r() < .3) l = l.map(([x, y]) => [x, 11 - y]); }
    else { const u = f.map(([x, y]) => [4 + x / 2, 2.5 + y / 2]); l = w === -45 ? u : u.map(([x, y]) => [14 - x, y]); }
    const m = w === 90 || w === 0 ? [7, 5.5] : w === -45 ? [6.25, 6.25] : [7.75, 6.25], s = l.map(p => spiegelP(p, m, w)).map(p => p.map(v => Math.round(v * 2) / 2)), [p, q] = ende2(m, w), aufAchse = ([a, b]) => Math.abs(lage(a, m, w).quer) < .01 && Math.abs(lage(b, m, w).quer) < .01, soll = kleineTeile(kanten(s).filter(k => !aufAchse(k)));
    return { auftrag: "Zeichne das Spiegelbild der Figur.", art: "zeichnen", szene: { bild: karo() + vieleck(l, HELL, INK, .08) + strich(p, q, BLAU, .09), werkzeug: ["linie"], fang: { s: .5, x: 0, y: 0 } }, urbild: l, bildpunkte: s, achse: [m, w], pruefe: b => { const da = kleineTeile(b.linien.filter(k => !aufAchse(k))), f = [...da].filter(x => !soll.has(x)).length, fehlt = [...soll].filter(x => !da.has(x)).length; return !f && !fehlt ? true : f ? "Mindestens eine Linie liegt noch falsch. Zähle die Kästchen bis zur Achse nach." : "Bis hierhin richtig. Es fehlt noch etwas."; }, loesBild: vieleck(s, "none", GRUEN, .1), tipp: w === 90 || w === 0 ? "Spiegle zuerst die Ecken. Zähle die Kästchen bis zur Achse." : "Zähle die Diagonalen der Kästchen bis zur Achse. Aus waagerecht wird senkrecht." };
  } });

// ---------- Rechteck ----------
const rechteckBild = (a, b, la, lb, gitter) => { const s = Math.min(420 / a, 230 / b), w = a * s, h = b * s, x = (640 - w) / 2, y = 24; let g = `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${HELL}"/>`; if (gitter) { for (let i = 1; i < a; i++) g += pfad(`M${x + i * s} ${y}v${h}`, "none", BLAU, 2); for (let i = 1; i < b; i++) g += pfad(`M${x} ${y + i * s}h${w}`, "none", BLAU, 2); } return bild(640, 310, g + `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="none" stroke="${INK}" stroke-width="5"/>` + tx(320, y + h + 38, la, 27) + tx(x + w + 14, y + h / 2 + 9, lb, 27, INK, "start"), "Rechteck"); };
thema({ id: "rechteck", titel: "Rechteck: Umfang und Fläche", gruppe: "geometrie", jg: 5, raum: "raumstation-kubus",
  kurz: "Außen herum oder innen drin?",
  merke: ["*Umfang* ist der Weg *außen herum*: u = 2 · a + 2 · b.", "*Flächeninhalt* sagt, wie viel *innen* hineinpasst: A = a · b.", "Umfang misst man in cm oder m, Flächen in cm² oder m²."],
  achtung: ["Beim Umfang zählen *alle vier* Seiten, nicht nur die beiden mit Zahlen.", "Beim Quadrat sind alle Seiten gleich lang: u = 4 · a und A = a · a."],
  woerter: [["1 cm²", "Ein Quadrat, das 1 cm lang und 1 cm breit ist."]],
  zeig(r) { const a = r ? ri(r, 4, 8) : 6, b = r ? ri(r, 2, 4) : 4, B2 = g => rechteckBild(a, b, E(a, "cm"), E(b, "cm"), g); return { kopf: "Berechne Umfang und Flächeninhalt.", schritte: [{ t: `Das Rechteck ist *${E(a, "cm")}* lang und *${E(b, "cm")}* breit.`, bild: B2() }, { t: "*Umfang:* Laufe einmal außen herum. Jede Länge kommt zweimal vor.", z: `u = 2 · ${a} cm + 2 · ${b} cm = ${2 * a + 2 * b} cm`, bild: B2() }, { t: `*Fläche:* Fülle das Rechteck mit cm²-Quadraten. In eine Reihe passen *${a}*, und es gibt *${b}* Reihen.`, bild: B2(1) }, { t: "Rechne Länge mal Breite.", z: `A = ${a} cm · ${b} cm = ${a * b} cm²`, bild: B2(1), ergebnis: a * b }] }; },
  aufgabe(st, r) {
    const a = ri(r, 4, st === 1 ? 9 : 15), b = ri(r, 2, a - 1), U = r() < .5, u = st === 1 ? "cm" : aus(r, ["cm", "m"]);
    if (st < 3) { if (st === 2 && r() < .35) return { auftrag: U ? "Berechne den Umfang des Quadrats." : "Berechne den Flächeninhalt des Quadrats.", bild: rechteckBild(b, b, E(b, u), "", 0), frage: U ? `u = ▢\u00a0${u}` : `A = ▢\u00a0${u}²`, l: [U ? 4 * b : b * b], tipp: "Beim Quadrat sind alle Seiten gleich lang.", weg: [U ? `4 · ${b} = ${4 * b}` : `${b} · ${b} = ${b * b}`] }; return { auftrag: U ? "Berechne den Umfang." : "Berechne den Flächeninhalt.", bild: rechteckBild(a, b, E(a, u), E(b, u), st === 1 && !U), frage: U ? `u = ▢\u00a0${u}` : `A = ▢\u00a0${u}²`, l: [U ? 2 * a + 2 * b : a * b], tipp: U ? "Laufe einmal außen herum." : "Länge mal Breite.", weg: [U ? `2 · ${a} + 2 · ${b} = ${2 * a + 2 * b}` : `${a} · ${b} = ${a * b}`] }; }
    return { auftrag: "Wie lang ist die fehlende Seite?", bild: rechteckBild(a, b, E(a, u), "?", 0), frage: (U ? `u = ${E(2 * a + 2 * b, u)}` : `A = ${E(a * b, u + "²")}`) + `,  b = ▢\u00a0${u}`, l: [b], tipp: U ? "Zieh die beiden bekannten Seiten vom Umfang ab. Was übrig bleibt, sind zwei Seiten." : `Wie oft passt die ${a} in die ${a * b}?`, weg: U ? [`${2 * a + 2 * b} − 2 · ${a} = ${2 * b}`, `${2 * b} : 2 = ${b}`] : [`${a * b} : ${a} = ${b}`] };
  } });

// Themen: Würfel und Quader
"use strict";
// Schrägbild: b, h, t in Einheiten, dazu die Beschriftung der drei Kanten. o.kanten / o.ecken / o.flaeche heben etwas hervor
function quaderBild(b, h, t, lb = "", lh = "", lt = "", o = {}) {
  const s = Math.min(360 / (b + t * .35), 270 / (h + t * .35)), w = b * s, k = h * s, d = t * s * .35, x = (640 - w - d) / 2 - 14, y = (400 - k - d) / 2 + d - 10, P = [[x, y + k], [x + w, y + k], [x + w, y], [x, y], [x + d, y + k - d], [x + w + d, y + k - d], [x + w + d, y - d], [x + d, y - d]];
  const L = (i, j, f, w, z) => `<path d="M${P[i].join(" ")}L${P[j].join(" ")}" stroke="${f}" stroke-width="${w}" stroke-linecap="round" fill="none" ${z || ""}/>`, F = (l, f) => vieleck(l.map(i => P[i]), f, "none", 0);
  let z = F([0, 1, 2, 3], "#bfd9ee") + F([3, 2, 6, 7], "#e3f0fa") + F([1, 5, 6, 2], "#8fb4d3"); if (o.flaeche) z += F(o.flaeche, "#ffc53dcc");
  z += [[0, 4], [4, 5], [4, 7]].map(e => L(...e, INK, 2.5, 'stroke-dasharray="8 7"')).join("") + [[0, 1], [1, 2], [2, 3], [3, 0], [1, 5], [5, 6], [6, 2], [6, 7], [7, 3]].map(e => L(...e, INK, 4)).join("");
  z += (o.kanten || []).map(([e, f]) => L(...e, f, 9)).join(""); if (o.ecken) z += P.map(p => `<circle cx="${p[0]}" cy="${p[1]}" r="10" fill="${ROT}" stroke="#fff" stroke-width="2.500"/>`).join("");
  return bild(640, 400, z + tx(x + w / 2, y + k + 34, lb, 27, lb === "?" ? ROT : INK) + tx(x + w + d + 12, y - d + k / 2 + 9, lh, 27, lh === "?" ? ROT : INK, "start") + tx(x + w + d / 2 + 12, y + k - d / 2 + 24, lt, 27, lt === "?" ? ROT : INK, "start"), "Quader");
}
// Würfelgebäude von schräg oben: h[y][x] = Höhe, hinten steht zuerst. o.zahlen = Höhen auf den Dächern
function bauBild(h, o = {}) {
  const m = o.hoch || Math.max(...h.flat()), t = h.length, b = h[0].length, s = Math.min(330 / (m + (t + b) / 2), 560 / ((t + b) * .866), 84), ox = 320 + (t - b) * s * .433, oy = 200 - ((t + b) / 2 - m) * s / 2, P = (x, y, z) => [ox + (x - y) * s * .866, oy + (x + y) * s * .5 - z * s]; let z = "";
  h.forEach((r, y) => r.forEach((n, x) => { if (!n) z += vieleck([P(x, y, 0), P(x + 1, y, 0), P(x + 1, y + 1, 0), P(x, y + 1, 0)], "#e8eef3", "#9db4c4", 1.5); for (let k = 0; k < n; k++) z += vieleck([P(x, y, k + 1), P(x + 1, y, k + 1), P(x + 1, y + 1, k + 1), P(x, y + 1, k + 1)], o.neu && o.neu(x, y, k) ? "#ffe08f" : "#e3f0fa", INK, 2.5) + vieleck([P(x, y + 1, k + 1), P(x + 1, y + 1, k + 1), P(x + 1, y + 1, k), P(x, y + 1, k)], o.neu && o.neu(x, y, k) ? "#ffc53d" : "#a9cbe6", INK, 2.5) + vieleck([P(x + 1, y + 1, k + 1), P(x + 1, y, k + 1), P(x + 1, y, k), P(x + 1, y + 1, k)], o.neu && o.neu(x, y, k) ? "#d99a1c" : "#6f9ac0", INK, 2.5); }));
  if (o.zahlen) h.forEach((r, y) => r.forEach((n, x) => { const p = P(x + .5, y + .5, n); z += tx(p[0], p[1] + s * .14, n, s * .4, ROT); }));
  return bild(640, 400, z, "Gebäude aus Würfeln");
}
// ---------- Würfel und Quader ----------
const KBR = [[0, 1], [3, 2], [4, 5], [7, 6]], KHO = [[0, 3], [1, 2], [5, 6], [4, 7]], KTI = [[0, 4], [1, 5], [2, 6], [3, 7]];
thema({ id: "wuerfel-quader", titel: "Würfel und Quader", gruppe: "koerper", jg: 5, raum: "raumstation-kubus",
  kurz: "Ecken, Kanten und Flächen",
  merke: ["Würfel und Quader haben *8 Ecken*, *12 Kanten* und *6 Flächen*.", "Beim *Quader* sind alle Flächen Rechtecke. Gegenüberliegende Flächen sind gleich.", "Beim *Würfel* sind alle Flächen gleich große Quadrate. Der Würfel ist ein besonderer Quader."],
  achtung: ["Im Bild sind drei Kanten verdeckt. Man zeichnet sie *gestrichelt*. Sie zählen mit!"],
  woerter: [["Kante", "Hier treffen sich zwei Flächen."], ["Ecke", "Hier treffen sich drei Kanten."], ["Schrägbild", "Eine Zeichnung, die einen Körper räumlich zeigt."]],
  zeig(r) { const [a, b, c] = r ? [ri(r, 5, 8), ri(r, 3, 4), ri(r, 2, 4)] : [6, 4, 3], q = o => quaderBild(a, c, b, E(a, "cm"), E(c, "cm"), E(b, "cm"), o); return { kopf: "Lerne den Quader kennen.", schritte: [{ t: "Ein Quader hat *8 Ecken*.", bild: q({ ecken: 1 }) }, { t: "Er hat *12 Kanten*. Immer *4* davon sind gleich lang und parallel. Gleiche Farbe heißt gleiche Länge.", bild: q({ kanten: [...KBR.map(e => [e, ROT]), ...KHO.map(e => [e, GRUEN]), ...KTI.map(e => [e, "#a86a00"])] }) }, { t: "Er hat *6 Flächen*: vorn und hinten, oben und unten, links und rechts. Die gegenüberliegenden sind gleich.", bild: q({ flaeche: [0, 1, 2, 3] }) }, { t: "So viel Draht brauchst du für alle Kanten zusammen:", z: `4 · ${a} cm + 4 · ${b} cm + 4 · ${c} cm = ${4 * (a + b + c)} cm`, bild: q({ kanten: [...KBR, ...KHO, ...KTI].map(e => [e, ROT]) }) }, { t: "Sind *alle Kanten gleich lang*, ist es ein *Würfel*.", bild: quaderBild(3, 3, 3) }] }; },
  aufgabe(st, r) {
    const a = ri(r, 5, 12), b = ri(r, 3, 9), c = ri(r, 2, 8), k = ri(r, 2, 12);
    if (st === 1) { const x = aus(r, [["Wie viele Ecken hat ein Würfel?", 8, "4 unten und 4 oben"], ["Wie viele Kanten hat ein Quader?", 12, "4 unten, 4 oben und 4 senkrechte"], ["Wie viele Flächen hat ein Quader?", 6, "vorn, hinten, oben, unten, links, rechts"], ["Wie viele Kanten treffen sich in einer Ecke?", 3, "Länge, Breite und Höhe"], ["Wie viele Kanten eines Quaders sind im Bild verdeckt?", 3, "die drei gestrichelten Kanten"], ["Wie viele Flächen des Quaders sind im Bild verdeckt?", 3, "hinten, links und unten"], ["Wie viele Kanten sind genauso lang wie die rote Kante, sie selbst mitgezählt?", 4, "Immer 4 Kanten sind gleich lang."]]); return { auftrag: x[0], bild: quaderBild(6, 3, 4, "", "", "", x[0].includes("rote") ? { kanten: [[[0, 1], ROT]] } : {}), frage: "Anzahl: ▢", l: [x[1]], tipp: "Zähle am Bild. Denke auch an das, was verdeckt ist.", weg: [x[2]] }; }
    if (st === 2) return r() < .5 ? { auftrag: "Wie viel Draht braucht man für alle Kanten zusammen?", bild: quaderBild(3, 3, 3, E(k, "cm")), frage: "Würfel: ▢\u00a0cm", l: [12 * k], tipp: "Ein Würfel hat 12 gleich lange Kanten.", weg: [`12 · ${k} = ${12 * k}`] } : { auftrag: "Wie viel Draht braucht man für alle Kanten zusammen?", bild: quaderBild(a, c, b, E(a, "cm"), E(c, "cm"), E(b, "cm")), frage: "Quader: ▢\u00a0cm", l: [4 * (a + b + c)], tipp: "Jede Länge kommt viermal vor.", weg: [`${a} + ${b} + ${c} = ${a + b + c}`, `4 · ${a + b + c} = ${4 * (a + b + c)}`] };
    return r() < .5 ? { auftrag: "Wie lang ist eine Kante?", bild: quaderBild(3, 3, 3, "?"), frage: `Alle Kanten des Würfels zusammen: ${E(12 * k, "cm")}. Eine Kante: ▢\u00a0cm`, l: [k], tipp: "Ein Würfel hat 12 gleich lange Kanten.", weg: [`${12 * k} : 12 = ${k}`], breit: true } : { auftrag: "Wie hoch ist der Quader?", bild: quaderBild(a, c, b, E(a, "cm"), "?", E(b, "cm")), frage: `Alle Kanten zusammen: ${E(4 * (a + b + c), "cm")}. Höhe: ▢\u00a0cm`, l: [c], tipp: "Teile zuerst durch 4. Das ist Länge plus Breite plus Höhe.", weg: [`${4 * (a + b + c)} : 4 = ${a + b + c}`, `${a + b + c} − ${a} − ${b} = ${c}`], breit: true };
  } });

// ---------- Würfelnetze ----------
const NETZ11 = ["1000/1111/1000", "0100/1111/1000", "0010/1111/1000", "0001/1111/1000", "0100/1111/0100", "0010/1111/0100", "11100/00111", "1100/0111/0100", "1100/0111/0010", "1100/0111/0001", "1100/0110/0011"].map(t => t.split("/").flatMap((z, y) => [...z].flatMap((c, x) => c === "1" ? [[x, y]] : [])));
const rollen = (w, d) => { const [o, u, v, h, l, r] = w; return d === 0 ? [l, r, v, h, u, o] : d === 1 ? [h, v, o, u, l, r] : d === 2 ? [r, l, v, h, o, u] : [v, h, u, o, l, r]; }, RICHT = [[1, 0], [0, 1], [-1, 0], [0, -1]];
function stempel(z) {   // rollt einen Würfel über das Netz, jede Zelle bekommt die Seite, die unten liegt. 0/1, 2/3, 4/5 liegen gegenüber
  const m = {}, st = [[z[0], [0, 1, 2, 3, 4, 5]]], da = new Set(z.map(String)); while (st.length) { const [p, w] = st.pop(); if (m[p] != null) continue; m[p] = w[1]; RICHT.forEach(([x, y], d) => { const q = [p[0] + x, p[1] + y]; if (da.has(String(q)) && m[q] == null) st.push([q, rollen(w, d)]); }); } return z.map(p => m[p]); }
const istNetz = z => new Set(stempel(z)).size === 6;
const drehNetz = (r, z) => { const k = ri(r, 0, 3), s = r() < .5; z = z.map(([x, y]) => { if (s) x = -x; for (let i = 0; i < k; i++) [x, y] = [-y, x]; return [x, y]; }); const a = Math.min(...z.map(p => p[0])), b = Math.min(...z.map(p => p[1])); return z.map(p => [p[0] - a, p[1] - b]); };
const keinNetz = r => bis(() => { const z = [[0, 0]]; while (z.length < 6) { const p = aus(r, z), d = aus(r, RICHT), q = [p[0] + d[0], p[1] + d[1]]; if (!z.some(a => String(a) === String(q))) z.push(q); } return drehNetz(r, z); }, z => !istNetz(z) && Math.max(...z.map(p => p[0])) < 5 && Math.max(...z.map(p => p[1])) < 4);
const quer = z => Math.max(...z.map(p => p[1])) > Math.max(...z.map(p => p[0])) ? z.map(([x, y]) => [y, x]) : z;
function netzBild(z, o = {}) { const w = Math.max(...z.map(p => p[0])) + 1, h = Math.max(...z.map(p => p[1])) + 1, W = o.w || 330, H = o.h || 220, s = Math.min((W - 20) / w, (H - 20) / h, 74), x = (W - w * s) / 2, y = (H - h * s) / 2; return bild(W, H, z.map((p, i) => `<rect x="${x + p[0] * s}" y="${y + p[1] * s}" width="${s}" height="${s}" fill="${o.gold === i ? GELB : "#dcebf7"}" stroke="${INK}" stroke-width="${o.gold === i ? 6 : 3.5}"/>` + (o.t ? tx(x + (p[0] + .5) * s, y + (p[1] + .5) * s + s * .16, o.t[i], s * .46) : "")).join(""), "Netz aus sechs Quadraten"); }
function faltNetz(z, texte, farben) {   // echtes Falten: Schieberegler klappt die Seiten hoch
  const s = 80, da = new Map(z.map((p, i) => [String(p), i])), fertig = new Set(), mitte = z.reduce((a, p) => [a[0] + p[0] / 6, a[1] + p[1] / 6], [0, 0]), start = z.map((p, i) => [dist(p, mitte), i]).sort((a, b) => a[0] - b[0])[0][1];
  const seite = (i, von) => { fertig.add(i); const q = el("div", { class: "fs", style: `width:${s}px;height:${s}px;background:${farben ? farben[i] : "#dcebf7"}ee` + (von == null ? "" : `;left:${RICHT[von][0] * s}px;top:${RICHT[von][1] * s}px;transform-origin:${["0 50%", "50% 0", "100% 50%", "50% 100%"][von]};transform:${["rotateY(calc(var(--w) * -1))", "rotateX(var(--w))", "rotateY(var(--w))", "rotateX(calc(var(--w) * -1))"][von]}`) }, el("span", {}, texte[i])); return q; };
  const wurzel = seite(start), reihe = [[start, wurzel]]; while (reihe.length) { const [i, e] = reihe.shift(); RICHT.forEach(([x, y], d) => { const j = da.get(String([z[i][0] + x, z[i][1] + y])); if (j != null && !fertig.has(j)) { const k = seite(j, d); e.append(k); reihe.push([j, k]); } }); }
  const b = el("div", { class: "fbuehne" }, wurzel), regler = el("input", { type: "range", min: 0, max: 90, value: 0, "aria-label": "Netz falten", oninput: () => b.style.setProperty("--w", regler.value + "deg") }); wurzel.style.left = `calc(50% - ${(mitte[0] - z[start][0] + .5) * s}px)`; wurzel.style.top = `calc(58% - ${(mitte[1] - z[start][1] + .5) * s}px)`;
  let lauf = 0; const knopf = el("button", { type: "button", onclick: () => { const ziel = +regler.value > 45 ? 0 : 90; clearInterval(lauf); lauf = setInterval(() => { const v = +regler.value; if (v === ziel || !b.isConnected) { clearInterval(lauf); return; } regler.value = v + Math.sign(ziel - v) * Math.min(1.5, Math.abs(ziel - v)); regler.oninput(); }, 16); } }, "Auf- und zuklappen");
  return el("div", { class: "falten" }, b, el("div", { class: "werkzeug" }, knopf, regler));
}
thema({ id: "wuerfelnetze", titel: "Würfelnetze", gruppe: "koerper", jg: 5, raum: "raumstation-kubus",
  kurz: "Aus sechs Quadraten wird ein Würfel",
  merke: ["Ein *Würfelnetz* hat *6 Quadrate*, die sich zu einem Würfel falten lassen.", "Beim Falten darf *keine Fläche doppelt* liegen und keine fehlen.", "Liegen drei Quadrate in einer Reihe, sind das *erste und das dritte* gegenüber."],
  achtung: ["Sechs Quadrate allein reichen nicht. Fünf in einer Reihe oder ein Block aus 2 mal 2 Quadraten klappen nie.", "Es gibt genau 11 verschiedene Würfelnetze."],
  woerter: [["Gegenüberliegende Flächen", "Sie berühren sich nie, weder im Netz noch am Würfel."]],
  zeig(r) {
    const gut = !r || r() < .6, z = !r ? quer(NETZ11[4]) : quer(gut ? drehNetz(r, aus(r, NETZ11)) : keinNetz(r)), f = stempel(z), n = z.map((_, i) => i + 1), P = ["#ffd873", "#ffd873", "#a9d8bd", "#a9d8bd", "#f3b3a6", "#f3b3a6"], col = f.map(x => P[x]), doppelt = f.findIndex((x, i) => f.indexOf(x) !== i), reihe = (() => { for (const [i, p] of z.entries()) for (const [x, y] of [[1, 0], [0, 1]]) { const j = z.findIndex(q => q[0] === p[0] + 2 * x && q[1] === p[1] + 2 * y); if (j >= 0 && z.some(q => q[0] === p[0] + x && q[1] === p[1] + y)) return [i + 1, j + 1]; } return null; })();
    const s = [{ t: "Hier liegen *6 Quadrate*. Wird daraus ein Würfel? Stell dir eine Fläche als Boden vor und klappe die anderen hoch.", bild: netzBild(z, { t: n, w: 640, h: 380 }) }, { t: "Probiere es aus! Schiebe den Regler oder tippe auf den Knopf.", dom: () => faltNetz(z, n) }];
    if (gut) { s.push({ t: "Es passt: *Keine Fläche liegt doppelt.* Das ist ein Würfelnetz. Gegenüberliegende Flächen haben hier dieselbe Farbe.", dom: () => faltNetz(z, n, col) }); if (reihe) s.push({ t: `So findest du Gegenüber ohne Falten: *${reihe[0]}* und *${reihe[1]}* liegen in einer Reihe, dazwischen ist genau *eine* Fläche. Also liegen sie sich gegenüber.`, bild: netzBild(z, { t: n, w: 640, h: 380 }) }); }
    else s.push({ t: `Hier liegen die Flächen *${f.indexOf(f[doppelt]) + 1}* und *${doppelt + 1}* aufeinander. Dafür bleibt eine Seite offen. Das ist *kein Würfelnetz*.`, dom: () => faltNetz(z, n, f.map(x => x === f[doppelt] ? "#f3b3a6" : "#dcebf7")) });
    return { kopf: "Ist das ein Würfelnetz?", schritte: s, test: { z, gut, reihe, f } };
  },
  aufgabe(st, r) {
    if (st === 1) { const ja = r() < .5, z = quer(ja ? drehNetz(r, aus(r, NETZ11)) : keinNetz(r)); return { auftrag: "Ist das ein Würfelnetz?", art: "wahl", bild: netzBild(z), optionen: ["Ja", "Nein"], l: ja ? 0 : 1, zellen: [z], tipp: "Wähle eine Fläche als Boden. Klappe im Kopf die anderen hoch.", weg: [ja ? "Alle sechs Seiten des Würfels sind genau einmal da." : "Zwei Flächen liegen aufeinander, eine Seite fehlt."] }; }
    if (st === 2) { const z = quer(drehNetz(r, aus(r, NETZ11))), f = stempel(z), t = misch(r, [1, 2, 3, 4, 5, 6]), i = ri(r, 0, 5), j = f.indexOf(f[i] ^ 1); return { auftrag: "Das Netz wird zu einem Würfel gefaltet. Welche Zahl liegt der dick umrandeten Fläche gegenüber?", bild: netzBild(z, { t, gold: i }), frage: "Gegenüber liegt die ▢.", l: [t[j]], zellen: [z], tipp: "In einer Reihe liegt die übernächste Fläche gegenüber.", weg: [`${t[i]} und ${t[j]} liegen sich gegenüber.`] }; }
    const k = ri(r, 2, 4), l = misch(r, [...misch(r, NETZ11).slice(0, k).map(z => drehNetz(r, z)), ...Array.from({ length: 6 - k }, () => keinNetz(r))]); return { auftrag: "Welche Bilder sind Würfelnetze? Tippe alle an.", papierAuftrag: "Welche Bilder sind Würfelnetze? Kreise alle passenden Buchstaben ein.", art: "mehrfach", bilder: true, optionen: l.map(z => netzBild(z, { w: 240, h: 200 })), zellen: l, l: l.map((z, i) => istNetz(z) ? i : -1).filter(i => i >= 0), tipp: "Suche zuerst die Bilder mit Zweierblock. Die klappen nie.", weg: ["Beim Falten darf keine Fläche doppelt liegen."] };
  } });

// ---------- Würfelgebäude ----------
const gebaeude = (r, t, b, m) => { const h = Array.from({ length: t }, () => Array(b).fill(0)); for (let y = 0; y < t; y++) for (let x = 0; x < b; x++) { const o = Math.min(y ? h[y - 1][x] : m, x ? h[y][x - 1] : m); h[y][x] = x || y ? Math.max(0, o - (r() < .5 ? 0 : 1)) : m; } return h; };
const summe = h => h.flat().reduce((a, b) => a + b, 0);
thema({ id: "wuerfelbauten", titel: "Würfelgebäude", gruppe: "koerper", jg: 5, raum: "raumstation-kubus",
  kurz: "Würfel zählen, auch die verdeckten",
  merke: ["Zähle *Turm für Turm*. Jeder Turm hat eine Höhe.", "Addiere alle Höhen. So vergisst du keinen verdeckten Würfel.", "Der *Bauplan* zeigt das Gebäude von oben. In jedem Feld steht die Höhe."],
  achtung: ["Zähle nicht nur die Würfel, die du siehst. Unter jedem Würfel steht noch ein Turm."],
  woerter: [["Bauplan", "Ein Raster mit Zahlen. Jede Zahl ist die Höhe von einem Turm."]],
  zeig(r) { const h = r ? bis(() => gebaeude(r, 3, 3, 3), h => summe(h) > 9 && summe(h) < 24) : [[3, 2, 1], [2, 2, 1], [1, 1, 0]], t = 3, plan = bild(640, 400, h.map((z, y) => z.map((n, x) => `<rect x="${185 + x * 90}" y="${50 + y * 90}" width="90" height="90" fill="${n ? "#e3f0fa" : "#fff"}" stroke="${INK}" stroke-width="4"/>` + tx(230 + x * 90, 110 + y * 90, n, 42)).join("")).join("") + tx(320, 36, "hinten", 21, GRAU) + tx(320, 352, "vorn", 21, GRAU), "Bauplan"); return { kopf: "Aus wie vielen Würfeln besteht das Gebäude?", schritte: [{ t: "Manche Würfel sind verdeckt. Unter jedem Würfel ist alles gefüllt.", bild: bauBild(h) }, { t: "Schreibe auf jedes Dach, *wie hoch* der Turm ist.", bild: bauBild(h, { zahlen: 1 }) }, { t: "Das ist der *Bauplan*, also der Blick von oben.", bild: plan }, { t: "Addiere alle Höhen, Reihe für Reihe.", z: `${h.map(z => z.reduce((a, b) => a + b)).join(" + ")} = ${summe(h)}`, bild: plan, ergebnis: summe(h) }] }; },
  aufgabe(st, r) {
    if (st < 3) { const h = st === 1 ? bis(() => gebaeude(r, 2, ri(r, 2, 3), ri(r, 2, 3)), h => summe(h) > 4) : bis(() => gebaeude(r, 3, 3, ri(r, 3, 4)), h => summe(h) > 11); return { auftrag: "Aus wie vielen Würfeln besteht das Gebäude?", bild: bauBild(h), frage: "Anzahl: ▢", l: [summe(h)], hoehen: h, tipp: "Zähle Turm für Turm. Unter jedem Würfel ist alles gefüllt.", weg: [`Reihen von hinten nach vorn: ${h.map(z => z.reduce((a, b) => a + b)).join(" + ")} = ${summe(h)}`] }; }
    const h = bis(() => gebaeude(r, 3, ri(r, 2, 3), ri(r, 2, 3)), h => { const v = h.length * h[0].length * Math.max(...h.flat()); return v - summe(h) > 3 && h[h.length - 1][0] > 0 && h[0][h[0].length - 1] > 0; }), a = h[0].length, b = h.length, c = Math.max(...h.flat()); return { auftrag: "Wie viele Würfel fehlen bis zum vollen Quader? Er wird nicht länger, breiter oder höher als das Gebäude.", bild: bauBild(h), frage: "Es fehlen ▢ Würfel.", l: [a * b * c - summe(h)], hoehen: h, tipp: "Wie viele Würfel hat der volle Quader? Zieh ab, was schon da ist.", weg: [`Voller Quader: ${a} · ${b} · ${c} = ${a * b * c}`, `Vorhanden: ${summe(h)}`, `${a * b * c} − ${summe(h)} = ${a * b * c - summe(h)}`] };
  } });

// ---------- Volumen ----------
const voll = (a, b, c) => Array.from({ length: b }, () => Array(a).fill(c));
function winkelkoerper(a, b, h1, a2, h2, u) {   // links hoher Block a2 x h1, rechts niedriger bis a, Höhe h2, Tiefe b
  const s = Math.min(380 / (a + b * .35), 270 / (h1 + b * .35)), d = b * s * .35, x = 110, y = 46 + d, p = (i, j) => [x + i * s, y + j * s], q = (i, j) => [x + i * s + d, y + j * s - d], k = h1 - h2, V = (l, f) => vieleck(l, f, INK, 4); return bild(640, 400, V([p(0, 0), p(a2, 0), p(a2, k), p(a, k), p(a, h1), p(0, h1)], "#bfd9ee") + V([p(0, 0), q(0, 0), q(a2, 0), p(a2, 0)], "#e3f0fa") + V([p(a2, 0), q(a2, 0), q(a2, k), p(a2, k)], "#8fb4d3") + V([p(a2, k), q(a2, k), q(a, k), p(a, k)], "#e3f0fa") + V([p(a, k), q(a, k), q(a, h1), p(a, h1)], "#8fb4d3")
    + tx(x + a * s / 2, y + h1 * s + 32, E(a, u), 25) + tx(x + a2 * s / 2 + d, y - d - 12, E(a2, u), 25) + tx(x - 12, y + h1 * s / 2 + 8, E(h1, u), 25, INK, "end") + tx(x + a * s + d + 10, y + (k + h2 / 2) * s - d + 8, E(h2, u), 25, INK, "start") + tx(x + a * s + d / 2 + 10, y + h1 * s - d / 2 + 24, E(b, u), 25, INK, "start"), "Zusammengesetzter Körper"); }
thema({ id: "volumen", titel: "Volumen", gruppe: "koerper", jg: 6, raum: "raumstation-kubus",
  kurz: "Wie viel passt hinein?",
  merke: ["*Quader:* Volumen = Länge · Breite · Höhe, kurz V = a · b · c.", "*Würfel:* V = a · a · a.", "Volumen misst man in cm³, dm³ oder m³. *1 dm³ ist genau 1 Liter*, das sind 1000 cm³."],
  achtung: ["Alle Kanten brauchen *dieselbe Einheit*. Rechne vorher um.", "cm³ gehört zum Volumen, cm² zur Fläche."],
  woerter: [["Kubikzentimeter (cm³)", "Ein Würfel mit 1 cm langen Kanten."], ["Rauminhalt", "Ein anderes Wort für Volumen."]],
  zeig(r) { const a = r ? ri(r, 3, 5) : 4, b = r ? ri(r, 2, 4) : 3, c = r ? ri(r, 2, 4) : 2, e = Array.from({ length: b }, (_, y) => Array.from({ length: a }, () => y === b - 1 ? 1 : 0)); return { kopf: `Ein Quader: ${a} cm lang, ${b} cm breit, ${c} cm hoch`, schritte: [{ t: `Fülle den Quader mit Würfeln von 1 cm³. In *eine Reihe* passen *${a}* Würfel.`, bild: bauBild(e, { hoch: c, neu: () => 1 }) }, { t: `In *eine Schicht* passen *${b}* Reihen.`, z: `${a} · ${b} = ${a * b}`, bild: bauBild(voll(a, b, 1), { hoch: c, neu: (x, y) => y === b - 1 }) }, { t: `Der Quader ist *${c}* Schichten hoch.`, z: `${a * b} · ${c} = ${a * b * c}`, bild: bauBild(voll(a, b, c), { neu: (x, y, k) => k === c - 1 }) }, { t: "Kurz geschrieben:", z: `V = ${a} cm · ${b} cm · ${c} cm = ${a * b * c} cm³`, bild: quaderBild(a, c, b, E(a, "cm"), E(c, "cm"), E(b, "cm")), ergebnis: a * b * c }] }; },
  aufgabe(st, r) {
    const a = ri(r, 4, 12), b = ri(r, 2, 8), c = ri(r, 2, 8), k = ri(r, 2, 10), u = aus(r, ["cm", "m", "dm"]), Q = (x, y, z) => quaderBild(a, c, b, x, y, z);
    if (st === 1) return r() < .35 ? { auftrag: "Berechne das Volumen des Würfels.", bild: quaderBild(3, 3, 3, E(k, u)), frage: `V = ▢\u00a0${u}³`, l: [k ** 3], tipp: "Alle Kanten sind gleich lang.", weg: [`${k} · ${k} · ${k} = ${fz(k ** 3)}`] } : { auftrag: "Berechne das Volumen des Quaders.", bild: Q(E(a, u), E(c, u), E(b, u)), frage: `V = ▢\u00a0${u}³`, l: [a * b * c], tipp: "Länge mal Breite mal Höhe.", weg: [`${a} · ${b} · ${c} = ${a * b * c}`] };
    if (st === 2) { if (r() < .5) return { auftrag: "Wie hoch ist der Quader?", bild: Q(E(a, u), "?", E(b, u)), frage: `V = ${E(a * b * c, u + "³")},  Höhe = ▢\u00a0${u}`, l: [c], tipp: "Rechne zuerst Länge mal Breite. Wie oft passt das ins Volumen?", weg: [`${a} · ${b} = ${a * b}`, `${a * b * c} : ${a * b} = ${c}`] }; const [x, y, z] = bis(() => [ri(r, 2, 6) * 10, ri(r, 2, 4) * 10, ri(r, 1, 6) * 5], l => l[0] >= l[1]), v = x * y * z / 1000; return { auftrag: "Wie viele Liter passen in das Becken?", bild: quaderBild(x, z, y, E(x, "cm"), E(z, "cm"), E(y, "cm")), frage: "Es passen ▢ Liter hinein.", l: [v], tipp: "1000 cm³ sind 1 Liter.", weg: [`${x} · ${y} · ${z} = ${fz(x * y * z)}, also ${fz(x * y * z)} cm³`, `${fz(x * y * z)} : 1000 = ${fz(v)}`] }; }
    const a2 = ri(r, 2, 5), A = a2 + ri(r, 2, 6), h2 = ri(r, 1, 4), h1 = h2 + ri(r, 2, 5), t = ri(r, 2, 6); return { auftrag: "Berechne das Volumen des Körpers.", bild: winkelkoerper(A, t, h1, a2, h2, "cm"), frage: "V = ▢\u00a0cm³", l: [A * t * h2 + a2 * t * (h1 - h2)], tipp: "Zerlege den Körper in zwei Quader.", weg: [`Unten: ${A} · ${t} · ${h2} = ${A * t * h2}`, `Oben: ${a2} · ${t} · ${h1 - h2} = ${a2 * t * (h1 - h2)}`, `zusammen ${A * t * h2 + a2 * t * (h1 - h2)}`] };
  } });

// ---------- Oberfläche ----------
function mantel(a, b, c, an) {   // Netz des Quaders: a lang, b breit, c hoch. an = hervorgehobene Paare
  const s = Math.min(600 / (2 * a + 2 * b), 360 / (c + 2 * b)), y = (380 - (c + 2 * b) * s) / 2, x = (640 - (2 * a + 2 * b) * s) / 2, F = [["#ffd873", b, 0, a, b, `${a} · ${b}`, 0], ["#ffd873", b, b + c, a, b, `${a} · ${b}`, 0], ["#a9d8bd", b, b, a, c, `${a} · ${c}`, 1], ["#a9d8bd", 2 * b + a, b, a, c, `${a} · ${c}`, 1], ["#f3b3a6", 0, b, b, c, `${b} · ${c}`, 2], ["#f3b3a6", b + a, b, b, c, `${b} · ${c}`, 2]];
  return bild(640, 380, F.map(([f, i, j, w, h, t, k]) => `<rect x="${x + i * s}" y="${y + j * s}" width="${w * s}" height="${h * s}" fill="${an.includes(k) ? f : "#fff"}" stroke="${INK}" stroke-width="3.500"/>` + tx(x + (i + w / 2) * s, y + (j + h / 2) * s + 8, t, Math.min(24, w * s / 3.4))).join(""), "Netz des Quaders"); }
thema({ id: "oberflaeche", titel: "Oberflächeninhalt", gruppe: "koerper", jg: 6, raum: "raumstation-kubus",
  kurz: "Alle Flächen zusammen",
  merke: ["Der *Oberflächeninhalt* ist die Summe *aller sechs* Flächen.", "*Quader:* Es gibt drei verschiedene Flächen, jede zweimal. O = 2 · a · b + 2 · a · c + 2 · b · c.", "*Würfel:* Sechs gleiche Quadrate. O = 6 · a · a."],
  achtung: ["Vergiss die verdeckten Flächen nicht: hinten, unten und links.", "Flächen misst man in cm², nicht in cm³."],
  woerter: [["Netz", "Der aufgeklappte Körper. Hier siehst du alle sechs Flächen nebeneinander."]],
  zeig(r) { const [a, b, c] = r ? [ri(r, 5, 8), ri(r, 3, 4), ri(r, 2, 4)] : [5, 3, 4], x = a * b, y = a * c, z = b * c; return { kopf: `Ein Quader: ${a} cm lang, ${b} cm breit, ${c} cm hoch`, schritte: [{ t: "Von diesem Quader siehst du nur drei Flächen. Drei sind verdeckt.", bild: quaderBild(a, c, b, E(a, "cm"), E(c, "cm"), E(b, "cm")) }, { t: "Klappe ihn auf. *Oben und unten* sind gleich.", z: `2 · ${a} · ${b} = ${2 * x}`, bild: mantel(a, b, c, [0]) }, { t: "*Vorn und hinten* sind gleich.", z: `2 · ${a} · ${c} = ${2 * y}`, bild: mantel(a, b, c, [0, 1]) }, { t: "*Links und rechts* sind gleich.", z: `2 · ${b} · ${c} = ${2 * z}`, bild: mantel(a, b, c, [0, 1, 2]) }, { t: "Addiere alles.", z: `O = ${2 * x} cm² + ${2 * y} cm² + ${2 * z} cm² = ${2 * (x + y + z)} cm²`, bild: mantel(a, b, c, [0, 1, 2]), ergebnis: 2 * (x + y + z) }] }; },
  aufgabe(st, r) {
    const a = ri(r, 4, 10), b = ri(r, 2, 6), c = ri(r, 2, 8), k = ri(r, 2, st === 1 ? 10 : 9), O = 2 * (a * b + a * c + b * c), Q = quaderBild(a, c, b, E(a, "cm"), E(c, "cm"), E(b, "cm"));
    if (st === 1) return { auftrag: "Berechne den Oberflächeninhalt des Würfels.", bild: quaderBild(3, 3, 3, E(k, "cm")), frage: "O = ▢\u00a0cm²", l: [6 * k * k], tipp: "Berechne ein Quadrat und nimm es sechsmal.", weg: [`${k} · ${k} = ${k * k}`, `6 · ${k * k} = ${6 * k * k}`] };
    if (st === 2) return { auftrag: "Berechne den Oberflächeninhalt des Quaders.", bild: Q, frage: "O = ▢\u00a0cm²", l: [O], tipp: "Drei verschiedene Flächen, jede zweimal.", weg: [`2 · ${a} · ${b} = ${2 * a * b}`, `2 · ${a} · ${c} = ${2 * a * c}`, `2 · ${b} · ${c} = ${2 * b * c}`, `zusammen ${O}`] };
    return r() < .5 ? { auftrag: "Wie lang ist eine Kante des Würfels?", bild: quaderBild(3, 3, 3, "?"), frage: `O = ${E(6 * k * k, "cm²")},  Kante = ▢\u00a0cm`, l: [k], tipp: "Teile zuerst durch 6. Welche Zahl mal sich selbst ergibt das?", weg: [`${6 * k * k} : 6 = ${k * k}`, `${k} · ${k} = ${k * k}`] } : { auftrag: "Eine Schachtel hat oben keinen Deckel. Wie viel Pappe braucht man ohne Klebelaschen?", bild: Q, frage: "Es sind ▢\u00a0cm².", l: [O - a * b], tipp: "Ohne Deckel sind es nur fünf Flächen.", weg: [`Boden: ${a} · ${b} = ${a * b}`, `vorn und hinten: 2 · ${a} · ${c} = ${2 * a * c}`, `links und rechts: 2 · ${b} · ${c} = ${2 * b * c}`, `zusammen ${O - a * b}`] };
  } });

(function () {
// ---------- Tafel-App: Aufgaben mit Bild ----------
const h = (...a) => T.h(...a), B0 = T.BAUSTEINE, CM = T.CM, zf = n => Math.floor(Math.random() * n);
const W0 = AUSSCHNITT[2] * CM, H0 = AUSSCHNITT[3] * CM;                 // Zeichenfeld 9 x 7 cm, auf der Tafel in echten Zentimetern
const thm = id => THEMEN.find(t => t.id === id);
const ohne = s => String(s).replace(/\{([^}]+)\}/g, '$1').replace(/\*/g, '').replace(/\u00a0/g, ' ');
const fuell = (t, l) => { const x = [...l]; return ohne(t.replace(/▢/g, () => ohne(lt(x.shift())))); };
const luecken = t => ohne(t.replace(/\{▢\/\d+\}/g, '▢')).replace(/▢/g, '___');
const umbruch = (t, n) => { const z = ['']; for (const w of t.split(' ')) { if (z[z.length - 1] && (z[z.length - 1] + ' ' + w).length > n) z.push(w); else z[z.length - 1] += (z[z.length - 1] ? ' ' : '') + w; } return z.join('\n'); };
// SVG in eine weiße Karte setzen (lesbar auf jeder Tafelfarbe)
const innen = (s, x, y, w, hh) => s.replace(/^<svg([^>]*)>/, (_, a) => `<svg${a.replace(/\s(style|width|height|class|x|y)="[^"]*"/g, '')} x="${x}" y="${y}" width="${w}" height="${hh}">`);
const karte = (w, hh, z) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${hh}" width="${w}" height="${hh}" font-family="Segoe UI,system-ui,sans-serif"><rect x="1" y="1" width="${w - 2}" height="${hh - 2}" rx="10" fill="#fff"/>${z}<rect x="1" y="1" width="${w - 2}" height="${hh - 2}" rx="8" fill="none" stroke="#9fb0bb" stroke-width="2"/></svg>`;
const masse = s => (s.match(/viewBox="([^"]+)"/) || [0, '0 0 330 200'])[1].split(/\s+/).map(Number);
const url = s => 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(s);
const feld = z => karte(W0, H0, innen(ausbild(z), 0, 0, W0, H0));
function eine(id, st) {
  if (EIGEN[id]) return EIGEN[id](st);
  const a = thm(id).aufgabe(st, Math.random), o = { auftrag: ohne(a.papierAuftrag || a.auftrag), frage: '', loesung: '', gross: false };
  if (a.szene) o.bild = [feld(a.szene.bild), W0, H0];
  else if (a.bilder) {
    const [, , bw, bh] = masse(a.optionen[0]), n = a.optionen.length, sp = n > 4 ? 3 : 2, w = 200, hh = Math.round(w * bh / bw), ze = Math.ceil(n / sp);
    o.bild = [karte(sp * (w + 20) + 20, ze * (hh + 46) + 14, a.optionen.map((s, i) => { const x = 20 + (i % sp) * (w + 20), y = 12 + Math.floor(i / sp) * (hh + 46); return innen(s, x, y, w, hh) + `<text x="${x + w / 2}" y="${y + hh + 26}" font-size="24" font-weight="700" fill="${INK}" text-anchor="middle">${'ABCDEFGHI'[i]}</text>`; }).join('')), sp * (w + 20) + 20, ze * (hh + 46) + 14];
  } else if (a.bild) {
    const [, , bw, bh] = masse(a.bild), cm = /class="aus"/.test(a.bild), w = cm ? W0 : bw > 400 ? 380 : 300, hh = cm ? H0 : Math.round(w * bh / bw);
    o.bild = [cm ? karte(w, hh, innen(a.bild, 0, 0, w, hh)) : karte(w + 20, hh + 20, innen(a.bild, 10, 10, w, hh)), cm ? w : w + 20, cm ? hh : hh + 20];
  }
  if (a.art === 'zeichnen') { o.loesBild = feld(a.szene.bild + a.loesBild); o.loesung = 'siehe Zeichnung'; }
  else if (a.optionen) { const l = [].concat(a.l); o.loesung = a.bilder ? l.map(i => 'ABCDEFGHI'[i]).join(', ') : l.map(i => ohne(a.optionen[i])).join(', '); if (!a.bilder) o.frage = a.optionen.map(x => '☐ ' + ohne(x)).join('    '); }
  else { const voll = fuell(a.frage, a.l); o.loesung = voll.length <= 30 ? voll : a.l.map(x => ohne(lt(x))).join('; '); o.frage = a.frage === '▢' ? '' : luecken(a.frage); }
  o.key = o.auftrag + o.frage + o.loesung + (o.bild ? o.bild[0] : ''); return o;
}

// ---------- Themen, die der Tafel fehlten ----------
const BILD = { cmLinien: ['geo', 'linien', 'Strecke, Strahl & Gerade'], cmMessen: ['geo', 'messen', 'Strecken messen & zeichnen'], cmSenkrecht: ['geo', 'senkrecht', 'Senkrechte erkennen & zeichnen'], cmParallel: ['geo', 'parallel', 'Parallele erkennen & zeichnen'],
  cmAbstand: ['geo', 'abstand', 'Abstand messen'], cmKoord: ['geo', 'koordinaten', 'Koordinatensystem: Punkte'], cmSymmetrie: ['geo', 'symmetrie', 'Symmetrieachsen'], cmSpiegeln: ['geo', 'spiegeln', 'Spiegelbild zeichnen'],
  cmKanten: ['geo', 'wuerfel-quader', 'Ecken, Kanten, Flächen'], cmNetze: ['geo', 'wuerfelnetze', 'Würfelnetze'], cmBauten: ['geo', 'wuerfelbauten', 'Würfelgebäude'], cmRechteck: ['geo', 'rechteck', 'Rechteck: Umfang & Fläche mit Bild'], cmVolumen: ['geo', 'volumen', 'Volumen mit Bild'], cmOberfl: ['geo', 'oberflaeche', 'Oberfläche mit Bild'], cmBruch: ['bruch', 'bruch', 'Bruch am Bild erkennen'] };
for (const [k, [kat, id, name]] of Object.entries(BILD)) T.AUFGABEN[k] = { kat, jg: [5, 6], frage: true, name, bild: id };
T.AUFGABEN.cmGemischt = { kat: 'bruch', jg: [5, 6], frage: true, name: 'Gemischte Zahlen & unechte Brüche', gen: s => { const a = thm('gemischt').aufgabe(s, Math.random), hin = a.l[0].z != null; return [luecken(a.frage) + (s === 3 ? '  (gekürzt)' : ''), hin ? ohne(lt(a.l[0])) : `${a.l[0]}/${a.frage.match(/▢\/(\d+)/)[1]}`]; } };
T.AUFGABEN.cmUmkehr = { kat: 'zahl', jg: [5, 6], frage: true, name: 'Umkehraufgaben (Plus & Minus)', gen: s => { const a = thm('umkehren').aufgabe(s, Math.random); return [luecken(a.frage), ohne(lt(a.l[0]))]; } };
T.AUFGABEN.cmUeberschlag = { kat: 'zahl', jg: [5, 6], frage: true, name: 'Überschlagen', gen: s => {
  const st = [0, 10, 100, 1000][s], n = v => v.toLocaleString('de-DE'), z = (a, b) => { let v; do v = a * st + zf((b - a) * st); while (v % st === 0 || v % st === st / 2); return v; }, r = v => Math.round(v / st) * st;
  let a, b; const plus = zf(2); do { a = z(3, 9); b = z(1, 8); } while (r(a) <= r(b)); return [`Überschlage: ${n(a)} ${plus ? '+' : '−'} ${n(b)} ≈ ___`, n(plus ? r(a) + r(b) : r(a) - r(b))]; } };

// Schriftliche Rechnung als Kästchenbild; „▢“ = Kästchen zum Ausfüllen, dahinter die Lösung als Text
const kasten40 = (zeilen, erg) => { const n = zeilen[0].length, c = 40, H = (zeilen.length + 1) * c + 20, W = n * c + 20; let s = '';
  for (let i = 0; i <= n; i++) s += `<path d="M${10 + i * c} 10V${H - 10}" stroke="#d5dfe6" stroke-width="1"/>`; for (let i = 0; i <= zeilen.length + 1; i++) s += `<path d="M10 ${10 + i * c}H${W - 10}" stroke="#d5dfe6" stroke-width="1"/>`;
  zeilen.forEach((z, y) => { const yy = 10 + (y === zeilen.length - 1 ? y + 1 : y) * c; [...z].forEach((q, x) => { if (q === '▢' && !erg) s += `<rect x="${12 + x * c}" y="${yy + 2}" width="36" height="36" rx="4" fill="#fff8e1" stroke="${INK}" stroke-width="2"/>`; else if (q !== ' ' && q !== '▢') s += `<text x="${30 + x * c}" y="${yy + 30}" font-size="28" fill="${INK}" text-anchor="middle">${q}</text>`; }); });
  return [karte(W, H, s + `<path d="M10 ${10 + zeilen.length * c}H${W - 10}" stroke="${INK}" stroke-width="3"/>`), W, H]; };
const zz = (a, b) => a + zf(b - a + 1), wahl1 = l => l[zf(l.length)], rechts = (l, n) => l.map(t => String(t).padStart(n, ' '));
function summanden(s) { const l = s === 1 ? [zz(11, 99), zz(11, 99), zz(11, 99)] : s === 2 ? [zz(101, 999), zz(101, 999), zz(11, 999)] : [zz(1001, 29999), zz(101, 9999), zz(101, 9999), zz(11, 999)], e = l.reduce((a, b) => a + b), n = String(e).length + 1, z = rechts([...l, e], n); z[l.length - 1] = '+' + z[l.length - 1].slice(1);
  return { auftrag: 'Addiere schriftlich.', frage: '', loesung: fz(e), bild: kasten40(z, true), key: l.join() }; }
function ziffern(s) { const plus = s === 1 || zf(2), st = s === 1 ? 2 : s === 2 ? 3 : 4, M = 10 ** (st - 1); let a, b; do { a = zz(M + 1, M * 10 - 1); b = zz(M + 1, M * 10 - 1); } while (plus ? s < 3 && a + b >= M * 10 : a - b < M);
  const e = plus ? a + b : a - b, n = Math.max(String(e).length, st) + 1, z = rechts([a, b, e], n).map(t => [...t]); for (let x = 0; x < n; x++) { const da = [0, 1, 2].filter(y => z[y][x] !== ' '); if (da.length > 1) z[wahl1(da)][x] = '▢'; } z[1][0] = plus ? '+' : '−';
  return { auftrag: 'In jeder Spalte fehlt eine Ziffer. Ergänze sie.', frage: '', loesung: `${fz(a)} ${plus ? '+' : '−'} ${fz(b)} = ${fz(e)}`, bild: kasten40(z.map(t => t.join(''))), key: a + '|' + b }; }
const EIGEN = { summanden, ziffern };
Object.entries({ cmZiffern: ['ziffern', 'Schriftlich: fehlende Ziffern'], cmSumm: ['summanden', 'Schriftlich addieren: mehrere Zahlen'] }).forEach(([k, [id, name]]) => { T.AUFGABEN[k] = { kat: 'zahl', jg: [5, 6], frage: true, name, bild: id }; });
const cm = (id, st) => { const a = thm(id).aufgabe(st, Math.random), v = fuell(a.frage || '', Array.isArray(a.l) ? a.l : []); return { a, frage: luecken(a.frage || ''), voll: v, l: Array.isArray(a.l) ? a.l.map(x => ohne(lt(x))).join('; ') : '' }; };
const echter = N => { let z, n; do { n = wahl1(N); z = zz(1, n - 1); } while (ggt(z, n) > 1); return [z, n]; };
Object.assign(T.AUFGABEN, {
  cmMalPlatz: { kat: 'zahl', jg: [5, 6], frage: true, name: 'Einmaleins mit Platzhalter', gen: s => { const r = s === 1 ? wahl1([2, 5, 10]) : s === 2 ? wahl1([3, 4, 6]) : wahl1([7, 8, 9]), k = zz(2, 10); return wahl1([[`___ · ${r} = ${k * r}`, String(k)], [`${k} · ___ = ${k * r}`, String(r)], [`___ : ${r} = ${k}`, String(k * r)]]); } },
  cmRegeln: { kat: 'zahl', jg: [5, 6], name: 'Rechenregeln (ohne negative Zahlen)', gen: s => { const x = cm('vorfahrt', s); return [x.frage.replace(/\s*=\s*___$/, ''), x.l]; } },
  cmPaare: { kat: 'zahl', jg: [5, 6], frage: true, name: 'Teilerpaare finden', gen: s => { const n = wahl1(s === 1 ? [12, 16, 18, 20] : s === 2 ? [24, 28, 30, 36, 40, 42] : [48, 60, 64, 72, 84, 90, 96]), l = []; for (let i = 2; i * i <= n; i++) if (n % i === 0) l.push(i); return [`${n} = ` + l.map(i => `${i} · ___`).join(' = '), l.map(i => n / i).join('; ')]; } },
  cmErweitern: { kat: 'bruch', jg: [5, 6], frage: true, name: 'Erweitern & Hauptnenner', gen: s => { const [z, n] = echter([2, 3, 4, 5, 6, 8]), k = zz(2, 9); if (s === 1) return [`Erweitere ${z}/${n} mit ${k}:`, `${z * k}/${n * k}`]; if (s === 2) return [`Erweitere ${z}/${n} auf den Nenner ${n * k}:`, `${z * k}/${n * k}`];
    let p, q; do [p, q] = echter([3, 4, 5, 6, 8, 9, 10, 12]); while (q === n); const m = kgv(n, q); return [`Auf den kleinsten gemeinsamen Nenner: ${z}/${n} und ${p}/${q}`, `${z * m / n}/${m} und ${p * m / q}/${m}`]; } },
  cmEinheit: { kat: 'bruch', jg: [5, 6], frage: true, name: 'Bruchteile in kleinere Einheiten', gen: s => { const [g, G, k] = wahl1([['m', 100, 'cm'], ['km', 1000, 'm'], ['kg', 1000, 'g'], ['h', 60, 'min'], ['l', 1000, 'ml']]), [z, n] = echter(s === 1 ? [2, 4] : s === 2 ? [4, 5, 10] : G === 60 ? [3, 5, 6, 10, 12] : [5, 10, 20, 25]); return [`${z}/${n} ${g} = ___ ${k}`, `${fz(G / n * z)} ${k}`]; } },
  cmOrdnen: { kat: 'bruch', jg: [5, 6], frage: true, name: 'Brüche der Größe nach ordnen', gen: s => { let l; do { const n = zz(5, 12), z = zz(1, 5); l = [0, 1, 2].map(() => s === 1 ? [zz(1, n - 1), n] : s === 2 ? [z, zz(z + 1, 12)] : echter([2, 3, 4, 5, 6, 8, 10, 12])); } while (new Set(l.map(x => x[0] / x[1])).size < 3); const t = x => x.join('/'); return [`Ordne, beginne mit dem kleinsten: ${l.map(t).join(' ;  ')}`, [...l].sort((a, b) => a[0] / a[1] - b[0] / b[1]).map(t).join(' < ')]; } },
  cmGemRech: { kat: 'bruch', jg: [6, 7], name: 'Rechnen mit gemischten Zahlen', gen: s => { const x = cm(s === 1 ? 'bruch-plus' : s === 2 ? 'bruch-minus' : wahl1(['bruch-mal', 'bruch-geteilt']), 3); return [x.frage.replace(/\s*=\s*___$/, ''), x.l]; } }
});

// ---------- Satz erzeugen, Vorschau, auf die Tafel legen ----------
const alt = T.erzeugeAufgaben;
T.erzeugeAufgaben = (typ, stufe, anzahl) => {
  const A = T.AUFGABEN[typ]; if (!A || !A.bild) return alt(typ, stufe, anzahl);
  const l = [], da = new Set(); for (let i = 0; l.length < Math.min(anzahl, 8) && i < 300; i++) { const a = eine(A.bild, stufe); if (da.has(a.key)) continue; da.add(a.key); l.push(a); }
  const gleich = l.every(a => a.auftrag === l[0].auftrag);
  return { titel: `${A.name}  ${'★'.repeat(stufe)}`, bilder: l, auftrag: gleich ? l[0].auftrag : '', aufgaben: l.map((a, i) => `${'abcdefgh'[i]})  ${gleich ? '' : a.auftrag + ' '}${a.frage}`), loesungen: l.map((a, i) => `${'abcdefgh'[i]})  ${a.loesung}`) };
};
const bruchText = t => t.split(/(\d+\/\d+)/).map(x => /^\d+\/\d+$/.test(x) ? h('span', { class: 'fr' }, h('span', {}, x.split('/')[0]), h('span', {}, x.split('/')[1])) : x);
T.bildVorschau = (pre, s) => { pre.innerHTML = '';
  pre.append(h('b', {}, s.titel), h('div', {}, s.auftrag), h('div', { style: { display: 'grid', gridTemplateColumns: 'repeat(auto-fill,minmax(190px,1fr))', gap: '12px', marginTop: '8px' } }, ...s.bilder.map((a, i) =>
    h('div', {}, h('div', {}, 'abcdefgh'[i] + ') ', ...(s.auftrag ? [] : bruchText(a.auftrag))), h('img', { src: url(a.bild[0]), alt: '', style: { width: '100%', display: 'block', margin: '4px 0' } }), h('div', {}, ...bruchText(a.frage)))))); // Lösungen: „? Lösung“ auf der Tafel antippen
};
// Lösung als Bild: verdeckte Karte, antippen zeigt die fertige Zeichnung
const lgen = B0.loesung.gen;
B0.loesung.gen = (d, P) => { if (!d.bild) return lgen(d, P); const w = Math.round(W0 * .62), hh = Math.round(H0 * .62);
  return { w, h: hh, svg: d.offen ? d.bild.replace(/^(<svg[^>]*?) width="[^"]*" height="[^"]*"/, `$1 width="${w}" height="${hh}"`) : `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${hh}" width="${w}" height="${hh}"><rect x="2" y="2" width="${w - 4}" height="${hh - 4}" rx="10" fill="#e3efe4" stroke="#7a9a7c" stroke-width="2" stroke-dasharray="6 5"/><text x="${w / 2}" y="${hh / 2 + 8}" font-family="Segoe UI,Arial,sans-serif" font-size="24" font-weight="600" fill="#4e6e50" text-anchor="middle">? Lösung</text></svg>` }; };
T.bildAufgabenLegen = (a, loes, platz, meta, X) => {
  const S = T.S, pg = T.page(), g = T.gridPx(pg), u = g || 40, ink = T.isDark(pg) ? '#ffffff' : '#1a1a1a', r = T.viewRect(), up = v => Math.ceil(v / u - 1e-6) * u, gr = g ? Math.max(22, g * .55) : 28, frei = { wenig: 1, mittel: 2, viel: 5 }[platz] || 2;
  const text = (t, x, y, c, fett, size) => { const d = { text: t, size: size || gr, c: c || ink, fett: !!fett }, m = T.textMetrics(d); return { t: 'o', id: T.uid(), k: 'text', d, x, y, w: m.w, h: m.h, r: 0 }; };
  const pic = (s, x, y, w, hh) => ({ t: 'o', id: T.uid(), k: 'bild', d: { src: url(s) }, x, y, w, h: hh, r: 0 });
  const lsg = (q, x, y, offen) => { const d = q.loesBild ? { text: q.loesung, bild: q.loesBild, offen, size: gr } : { text: q.loesung, offen, size: gr }, m = T.genObj('loesung', d, false); return { t: 'o', id: T.uid(), k: 'loesung', d, x, y, w: m.w, h: m.h, r: 0 }; };
  if (!meta || !meta.ohneSnap) T.snap();
  const items = [], ag = T.uid(), belegt = pg.items.reduce((m, i) => Math.max(m, T.bbox(i).y1), -Infinity);
  const x0 = meta && meta.x0 != null ? meta.x0 : up(r.x0 + 2 * u), y0 = meta && meta.yTop != null ? meta.yTop : up(isFinite(belegt) && belegt > r.y0 + 1.5 * u ? belegt + 2 * u : r.y0 + 1.5 * u);
  const titel = text(a.titel, x0, y0, T.isDark(pg) ? '#c3c3ff' : '#5b5bd6', true, gr * 1.25); items.push(titel); let y = y0 + titel.h + 6;
  if (a.auftrag) { const t = text(umbruch(a.auftrag, 70), x0, y, null, true); items.push(t); y += t.h; } y = up(y + u * .5);
  const n = a.bilder.length, sp = n < 4 ? n : n === 4 ? 2 : n < 7 ? 3 : 4, einzeln = loes !== 'keine' && loes !== 'seite', zuLang = 2.05;
  const zelle = (q, i, x, y) => { const o = [], zch = Math.max(16, Math.floor(q.bild[1] / gr * zuLang)); let yy = y;
    const kopf = text('abcdefgh'[i] + ')' + (a.auftrag ? '' : '  ' + umbruch(q.auftrag, zch)), x, yy, null, !!a.auftrag); o.push(kopf);
    const bx = a.auftrag ? x + up(kopf.w + 6) : x, by = a.auftrag ? yy : up(yy + kopf.h); const b = pic(q.bild[0], bx, by, q.bild[1], q.bild[2]); o.push(b); yy = by + b.h + 8;
    if (q.loesBild) { if (einzeln) o.push(lsg(q, bx + b.w + 16, by, false)); return o; }
    let f = null; if (q.frage) { f = text(umbruch(q.frage, zch), bx, yy); o.push(f); }
    if (einzeln) { const l = lsg(q, bx, yy, false); if (f && f.w + 16 + l.w <= b.w) { l.x = bx + b.w - l.w; } else if (f) l.y = yy + f.h + 6; o.push(l); }
    return o; };
  for (let i = 0; i < n; i += sp) { const z = a.bilder.slice(i, i + sp).map((q, j) => zelle(q, i + j, 0, y)); items.push(...z.flat()); z.forEach((o, j) => o.forEach(it => { it._s = j; })); y = up(Math.max(...z.flat().map(it => it.y + it.h)) + frei * u); }
  let x = x0; for (let j = 0; j < sp; j++) { const l = items.filter(it => it._s === j), w = Math.max(...l.map(it => it.x + it.w)); l.forEach(it => { it.x += x; delete it._s; }); x = up(x + w + u); }
  for (const it of items) it.ag = ag; pg.items.push(...items);
  if (loes === 'seite') { const p = T.newPage(pg.bg); p.abstand = pg.abstand || null; p.items.push(text('Lösungen: ' + a.titel, 2 * u, u, '#2e7d32', true)); let yy = 3 * u; a.bilder.forEach((q, i) => { const k = q.loesBild ? i % 3 : 0; if (q.loesBild) { const w = W0 * .62, hh = H0 * .62; p.items.push(text('abcdefgh'[i] + ')', 2 * u + k * (w + 80), yy, '#2e7d32'), pic(q.loesBild, 2 * u + 40 + k * (w + 80), yy, w, hh)); if (k === 2) yy += hh + u; } else { const t = text('abcdefgh'[i] + ')  ' + q.loesung, 2 * u, yy, '#2e7d32'); p.items.push(t); yy += t.h + 8; } }); S.board.pages.splice(S.page + 1, 0, p); T.toast('Lösungen stehen auf Seite ' + (S.page + 2)); }
  if (meta && meta.typ) pg.aufgabenSatz = { ag, typ: meta.typ, stufe: meta.stufe, anz: meta.anz, loes, platz, x0, yTop: y0 };
  if (meta && meta.ohneSnap) { T.render(); T.renderOver(); X.updateToolbar(); return; }
  X.nachEinfuegen();
  const bb = items.reduce((b, it) => [Math.min(b[0], it.x), Math.min(b[1], it.y), Math.max(b[2], it.x + it.w), Math.max(b[3], it.y + it.h)], [Infinity, Infinity, -Infinity, -Infinity]);
  { /* unter die Leiste „Neue Aufgaben“ */ const v = pg.view; v.z = T.clamp(Math.min(v.z, (T.W - T.ox - 60) / (bb[2] - bb[0]), (T.H - 250) / (bb[3] - bb[1])), .1, 8); v.x = 30 - bb[0] * v.z; v.y = 132 - bb[1] * v.z; T.onZoom && T.onZoom(); T.renderOver(); }
  T.render(); X.updateToolbar();
};
T._bildAufgabe = eine; // für Prüfungen
})();
})();
