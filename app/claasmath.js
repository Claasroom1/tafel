// Tafel-App – 🧮 Erklärungen aus Claasmath (Kl. 5/6), die der Tafel-App noch fehlten: Schritt für Schritt mit Bildern, Pfeilen und Animationen
// Die Erklärungen liegen als Kopie in app/claasmath (holen: _entwicklung/claasmath-holen.ps1) und laufen in einem Fenster – auch ohne Internet.
// Erreichbar: Mathe › 📘 Erklärungen bzw. Vorlagen › Mathe › 📘 Erklärungen / Rechenwege, in den passenden Gruppen; auch über die Suche.
'use strict';
(function () {
  if (!T.RECHENWEGE_EXTRA) return;
  const h = T.h;
  const LISTE = [
    ['Kopfrechnen (Kl. 5/6)', [['umkehren', 'Plus und Minus umkehren', '🔁']]],
    ['Brüche & Dezimalzahlen (Kl. 6/7)', [['bruch', 'Was ist ein Bruch?', '🍰'], ['bruchteil', 'Bruchteile berechnen', '🍰'], ['gemischt', 'Gemischte Zahlen', '🍰'], ['vergleichen', 'Brüche vergleichen', '⚖️'], ['bruch-mal', 'Brüche multiplizieren', '✖️'], ['bruch-geteilt', 'Brüche dividieren', '➗']]],
    ['Geometrie', [['linien', 'Strecke, Strahl und Gerade', '📏'], ['messen', 'Strecken messen und zeichnen', '📏'], ['abstand', 'Abstand messen', '📐'], ['koordinaten', 'Koordinatensystem', '🗺️'], ['rechteck', 'Rechteck: Umfang und Fläche', '▭']]],
    ['Körper (Kl. 5/6)', [['wuerfel-quader', 'Würfel und Quader', '🧊'], ['wuerfelnetze', 'Würfelnetze', '🧊'], ['wuerfelbauten', 'Würfelgebäude', '🧊'], ['volumen', 'Volumen', '🧊'], ['oberflaeche', 'Oberflächeninhalt', '🧊']]]
  ];
  const oeffne = (id, name) => {
    const f = h('iframe', { src: 'app/claasmath/thema.html?tafel#' + id, title: name, style: { display: 'block', border: '0', borderRadius: '10px', background: '#fff', width: Math.min(1180, innerWidth - 60) + 'px', height: Math.min(760, innerHeight - 150) + 'px' } });
    const w = T.widget('🧮 ' + name, [f], Math.max(10, innerWidth / 2 - Math.min(1180, innerWidth - 60) / 2 - 12), 60);
    return w;
  };
  T.claasmathErklaerung = oeffne;
  for (const [gruppe, l] of LISTE) for (const [id, name, em] of l) T.RECHENWEGE_EXTRA.push({ id: 'x:cm-' + id, gruppe, name, em, da: () => true, run: () => oeffne(id, name) });
})();
