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
