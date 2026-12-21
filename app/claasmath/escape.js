// Gemeinsame Helfer für alle Escape-Rooms (klassisches Skript, läuft auch per Doppelklick)
"use strict";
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
// Text mit Brüchen in {…}
const text = t => t.split(/(\{[^}]+\})/).map(s => s[0] === "{" ? br(s.slice(1, -1)) : s);
const wert = t => { const m = t.match(/^(?:(\d+) )?(\d+)\/(\d+)$/); return [(+(m[1] || 0)) * m[3] + +m[2], +m[3]]; };
const gleich = (x, y) => { const [a, b] = wert(x), [c, d] = wert(y); return a * d === c * b; };
function zufall(s) { return () => { s = (s * 1103515245 + 12345) % 2147483648; return s / 2147483648; }; }   // immer dieselbe Folge
const pruef = t => { let h = 7; for (const c of t) h = (h * 131 + c.charCodeAt(0)) % 1000003; return h; };   // Lösungen stehen nicht lesbar im Quelltext

// Zahlenschloss mit zwei Rädern. ziel = pruef(code)
function schloss(ziel, offen) {
  let falsch = 0; const z = [0, 0], felder = [], melde = el("p", { class: "s-melde", role: "status" });
  const rad = i => {
    const f = el("output", { class: "s-zahl" }, "0"); felder.push(f);
    const dreh = n => { z[i] = (z[i] + n + 10) % 10; f.textContent = z[i]; melde.textContent = ""; };
    return el("div", { class: "s-rad" }, el("button", { "aria-label": `Ziffer ${i + 1} höher`, onclick: () => dreh(1) }, "▲"), f, el("button", { "aria-label": `Ziffer ${i + 1} niedriger`, onclick: () => dreh(-1) }, "▼"));
  };
  const auf = el("button", { class: "haupt", onclick: () => {
    if (pruef(z.join("")) === ziel) { auf.disabled = true; k.classList.add("offen"); melde.textContent = "Klack! Das Schloss ist offen."; setTimeout(() => offen(z.join("")), 1000); return; }
    k.classList.remove("ruettel"); void k.offsetWidth; k.classList.add("ruettel"); auf.disabled = true;
    let n = Math.min(40, 5 * 2 ** falsch++); const tick = () => { if (n) { melde.textContent = `Das passt nicht. Das Schloss klemmt noch ${n--} s.`; setTimeout(tick, 1000); } else { auf.disabled = false; melde.textContent = "Rechnet noch einmal nach."; } }; tick();
  } }, "Schloss öffnen");
  const k = el("div", { class: "schloss" }, svg('<svg class="s-buegel" viewBox="0 0 120 60" aria-hidden="true"><path d="M28 60V38a32 30 0 0 1 64 0v22" fill="none" stroke="#8fa5ad" stroke-width="13"/></svg>'),
    el("div", { class: "s-koerper" }, el("div", { class: "s-reihe" }, rad(0), rad(1)), auf), melde);
  k.stelle = c => { [...c].forEach((x, i) => { z[i] = +x; felder[i].textContent = x; }); };
  return k;
}
