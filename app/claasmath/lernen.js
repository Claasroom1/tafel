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
