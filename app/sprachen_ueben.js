// Tafel-App 2 – ✍️ Sprachen: Schreibpläne (Bericht, Beschreibung, Inhaltsangabe) und Üben an der Tafel
// (Kommas selbst setzen, Rechtschreibung antippen). Nutzt das Gerüst (geruest.js) und die Übung „Antipp-Text“ (uebungen.js).
'use strict';
(function () {
const h = T.h, GV = T.GERUEST_VORLAGEN, Z = a => a.map(r => r.join(';')).join('\n');
/* ---------- Schreibpläne: Leitfragen und Checkliste stehen gleich da, Satzanfänge nur auf Wunsch (★) ---------- */
const plan = (em, name, titel, aufgaben, zeilen, wort, check) => [em, name, { titel, situation: '', aufgaben: aufgaben.join('\n'), zeilen: Z(zeilen), hilfe: 'frage', hz: {}, wort, zeigeWort: false, check: check.join('\n'), zeigeCheck: true }];
const NEU = [
  plan('📰', 'Schreibplan Bericht', 'Schreibplan: Bericht', ['Fahrradunfall auf dem Schulweg: Berichte für die Versicherung.', 'Euer Klassenausflug: Berichte für die Schulhomepage.', 'Sportfest: Berichte für die Schülerzeitung.'],
    [['Überschrift', 'Was ist passiert, in wenigen Wörtern?', 'Unfall vor der Sporthalle'], ['Einleitung', 'Wer? Was? Wann? Wo?', 'Am Montag, dem …, kam es …'], ['Hauptteil', 'Was geschah nacheinander? Wie und warum?', 'Zunächst … Kurz darauf …'], ['Schluss', 'Welche Folgen gab es?', 'Dadurch …']],
    'zunächst · danach · kurz darauf · gleichzeitig · anschließend · dadurch', ['Alle W-Fragen sind beantwortet.', 'Die Zeitform ist das Präteritum.', 'Die Reihenfolge stimmt.', 'Keine Gefühle, keine eigene Meinung.', 'Keine wörtliche Rede.']),
  plan('🧍', 'Schreibplan Person beschreiben', 'Schreibplan: Personenbeschreibung', ['Ein Kind wird im Freizeitpark gesucht. Beschreibe es für die Durchsage.', 'Beschreibe die Hauptfigur aus eurem Buch.', 'Beschreibe eine erfundene Person so genau, dass ein anderer sie zeichnen kann.'],
    [['Gesamteindruck', 'Geschlecht, Alter, Größe, Figur?', 'Die gesuchte Person ist …'], ['Kopf', 'Haare, Gesichtsform, Augen, Nase, Mund?', 'Das Gesicht ist …'], ['Kleidung', 'Was trägt die Person von oben nach unten?', 'Sie trägt …'], ['Besonderheiten', 'Woran erkennt man die Person sofort?', 'Auffällig ist …']],
    'schulterlang · lockig · schmal · rundlich · kräftig · gestreift · abgetragen', ['Die Zeitform ist das Präsens.', 'Ich beschreibe von oben nach unten.', 'Ich benutze treffende Adjektive.', 'Nicht nur „ist“ und „hat“.', 'Keine Wertung wie „schön“ oder „hässlich“.']),
  plan('🔧', 'Schreibplan Vorgang beschreiben', 'Schreibplan: Vorgangsbeschreibung', ['Beschreibe, wie man einen Fahrradreifen flickt.', 'Beschreibe, wie man Pfannkuchen backt.', 'Erkläre ein Spiel so, dass andere es sofort spielen können.'],
    [['Überschrift', 'Was wird gemacht?', 'So flickt man einen Fahrradreifen'], ['Material', 'Was braucht man alles? Wie viel davon?', 'Man benötigt …'], ['Schritte', 'Was tut man zuerst, danach, zuletzt?', 'Zuerst … Danach …'], ['Ergebnis', 'Woran erkennt man, dass es geklappt hat?', 'Zum Schluss …']],
    'zuerst · danach · währenddessen · sobald · vorsichtig · anschließend · zuletzt', ['Die Zeitform ist das Präsens.', 'Das Material ist vollständig.', 'Kein Schritt fehlt.', 'Ich bleibe bei „man“ oder bei „du“.', 'Die Satzanfänge wechseln.']),
  plan('📖', 'Schreibplan Inhaltsangabe', 'Schreibplan: Inhaltsangabe', ['Schreibe eine Inhaltsangabe zu der Geschichte, die ihr gelesen habt.', 'Schreibe eine Inhaltsangabe zu einem Kapitel eures Buches.'],
    [['Einleitung', 'Autorin oder Autor, Titel, Textsorte, Thema?', 'In der Kurzgeschichte „…“ von … geht es um …'], ['Ausgangslage', 'Wer sind die Figuren? Wo und wann spielt es?', 'Zu Beginn …'], ['Handlung', 'Was sind die wichtigsten Schritte?', 'Daraufhin …'], ['Schluss', 'Wie geht es aus?', 'Am Ende …']],
    'zu Beginn · daraufhin · deshalb · obwohl · während · schließlich', ['Die Zeitform ist das Präsens.', 'Was vorher geschah, steht im Perfekt.', 'Ich benutze eigene Worte.', 'Keine wörtliche Rede.', 'Nur das Wichtigste, keine Einzelheiten.'])
];
/* ---------- Üben: vier oder fünf Sätze werden aus dem Vorrat gezogen ---------- */
const R = (regel, saetze) => saetze.map(s => s + ' Regel: ' + regel);
const KOMMA = {
  aufzaehlung: ['Aufzählung und Gegensatz', [
    ...R('Aufzählung: Komma zwischen den Teilen, nicht vor „und“ oder „oder“.', ['Wir kaufen Äpfel[,] Birnen und Bananen.', 'Mia spielt Fußball[,] Handball und Tennis.', 'Im Zoo sahen wir Löwen[,] Affen[,] Zebras und Giraffen.', 'Der alte Mann war müde[,] hungrig und durstig.', 'Möchtest du Wasser[,] Saft oder Tee?', 'Sie lachten[,] sangen und tanzten bis zum Abend.', 'In meiner Tasche sind Hefte[,] Stifte[,] ein Lineal und ein Apfel.']),
    ...R('Gegensatz: Komma vor „aber“ und „sondern“.', ['Der Hund ist klein[,] aber mutig.', 'Das ist kein Wolf[,] sondern ein Hund.', 'Die Suppe war heiß[,] aber lecker.', 'Wir fahren nicht mit dem Bus[,] sondern mit dem Rad.', 'Der Weg ist kurz[,] aber steil.'])]],
  neben: ['Nebensätze mit weil, dass, wenn', [
    ...R('Nebensatz hinten: Komma vor dem Bindewort.', ['Ich bleibe zu Hause[,] weil ich krank bin.', 'Ali hofft[,] dass seine Mannschaft gewinnt.', 'Wir gehen baden[,] wenn die Sonne scheint.', 'Lena liest weiter[,] obwohl sie müde ist.', 'Weißt du[,] ob der Bus schon weg ist?', 'Tom rannte los[,] als er den Hund sah.', 'Ich schreibe es auf[,] damit ich es nicht vergesse.']),
    ...R('Nebensatz vorn: Komma dort, wo zwei Verben aufeinandertreffen.', ['Wenn es regnet[,] bleiben wir hier.', 'Weil der Bus zu spät kam[,] verpassten wir den Zug.', 'Als die Glocke läutete[,] liefen alle hinaus.', 'Obwohl es kalt war[,] trug er keine Jacke.', 'Bevor du gehst[,] musst du das Licht ausschalten.'])]],
  relativ: ['Relativsätze', [
    ...R('Relativsatz am Ende: Komma vor „der“, „die“ oder „das“.', ['Ich suche das Buch[,] das gestern hier lag.', 'Wir besuchen meine Oma[,] die am Meer wohnt.', 'Er hat einen Hund[,] der sehr laut bellt.', 'Das ist der Junge[,] dem ich geholfen habe.', 'Sie zeigt mir die Bilder[,] die sie gemalt hat.']),
    ...R('Eingeschobener Relativsatz: Komma davor und dahinter.', ['Der Hund[,] der dort bellt[,] gehört Mia.', 'Das Fahrrad[,] das vor der Tür steht[,] ist neu.', 'Die Frau[,] die uns half[,] war Ärztin.', 'Der Kuchen[,] den du gebacken hast[,] schmeckt gut.', 'Die Kinder[,] mit denen ich spiele[,] wohnen nebenan.'])]],
  rede: ['Wörtliche Rede und Anrede', [
    ...R('Wörtliche Rede: Komma vor dem nachgestellten Begleitsatz.', ['„Ich komme mit“[,] sagt Ali.', '„Wo ist mein Heft?“[,] fragt Lena.', '„Pass auf!“[,] ruft der Trainer.', '„Morgen schreiben wir den Test“[,] erklärt Frau Kaya.', '„Das war nicht meine Schuld“[,] murmelt Tom.']),
    ...R('Die Anrede wird durch ein Komma abgetrennt.', ['Mia[,] kommst du mit ins Kino?', 'Kannst du mir helfen[,] Ben?', 'Papa[,] wo sind meine Schuhe?', 'Guten Morgen[,] Frau Schulz!', 'Hört bitte zu[,] Kinder!'])]]
};
const RECHT = {
  gross: ['Groß oder klein?', [
    ...R('Verb als Nomen: Nach „beim“, „zum“, „vom“ und „das“ schreibt man groß.', ['Beim {*L|l}aufen bekomme ich Seitenstiche.', 'Zum {*L|l}esen brauche ich eine Brille.', 'Das {*S|s}ingen macht ihr Spaß.', 'Vom {*S|s}chreiben tut mir die Hand weh.']),
    ...R('Adjektiv als Nomen: Nach „etwas“, „nichts“, „viel“ und „wenig“ schreibt man groß.', ['Ich habe etwas {*S|s}chönes erlebt.', 'Heute gibt es nichts {*N|n}eues.', 'Wir wünschen dir viel {*G|g}utes.']),
    ...R('Verben und Adjektive schreibt man klein.', ['Wir {L|*l}aufen um den See.', 'Der {A|*a}lte Baum steht am Fluss.', 'Sie {S|*s}ingen ein {S|*s}chönes Lied.']),
    ...R('Wörter auf -ung, -heit und -keit sind Nomen.', ['Die {*Ü|ü}bung war leicht.', 'Seine {*K|k}rankheit dauerte zwei Wochen.']),
    ...R('Tageszeiten: als Nomen groß, mit s am Ende klein.', ['Am {*A|a}bend gehen wir ins Kino.', 'Ich trinke {M|*m}orgens immer Kakao.'])]],
  slaut: ['ss oder ß?', [
    ...R('Nach einem kurzen Vokal steht ss.', ['Das Boot fährt auf dem Flu{*ss|ß}.', 'Der Hund i{*ss|ß}t sein Futter.', 'Ich mu{*ss|ß} noch üben.', 'Das Wa{*ss|ß}er ist kalt.', 'Sie hat den Schlü{*ss|ß}el verloren.', 'Heute ist es sehr na{*ss|ß}.']),
    ...R('Nach einem langen Vokal oder nach au, ei, ie steht ß.', ['Wir spielen auf der Stra{ss|*ß}e.', 'Mein Fu{ss|*ß} tut weh.', 'Der Tee ist hei{ss|*ß}.', 'Drau{ss|*ß}en ist es dunkel.', 'Das macht mir gro{ss|*ß}en Spa{ss|*ß}.', 'Sie gie{ss|*ß}t die Blumen.'])]],
  ableiten: ['ä oder e, äu oder eu?', [
    ...R('Es gibt ein verwandtes Wort mit a oder au: Dann schreibst du ä oder äu.', ['Die B{*ä|e}lle liegen im Netz.', 'Die H{*äu|eu}ser sind alt.', 'Im Garten stehen drei B{*äu|eu}me.', 'Er f{*ä|e}hrt mit dem Rad.', 'Nachts habe ich schöne Tr{*äu|eu}me.', 'Die Hexe wohnt im Wald, dort ist es gef{*ä|e}hrlich.', 'Im Herbst fallen die Bl{*ä|e}tter.']),
    ...R('Es gibt kein verwandtes Wort mit a oder au: Dann schreibst du e oder eu.', ['Mein Fr{äu|*eu}nd heißt Ben.', 'Das F{äu|*eu}er brennt hell.', 'Heute sind viele L{äu|*eu}te da.', 'Der H{ä|*e}ld rettet die Stadt.', 'Das W{ä|*e}tter ist schön.'])]],
  verlaengern: ['b/p, d/t, g/k am Wortende', R('Verlängere das Wort, dann hörst du den Buchstaben.', ['Der Hun{*d|t} bellt laut.', 'Auf dem Ber{*g|k} liegt Schnee.', 'Der Kor{*b|p} ist voll.', 'Sein Hem{*d|t} ist blau.', 'Das Zel{d|*t} steht am See.', 'Er blei{*b|p}t zu Hause.', 'Der We{*g|k} ist weit.', 'Das Brot ist har{d|*t}.', 'Der Schran{g|*k} ist schwer.', 'Meine Schwester ist klu{*g|k}.', 'Der Win{*d|t} weht stark.'])],
  dasdass: ['das oder dass?', [
    ...R('Passt „dieses“ oder „welches“? Dann schreibst du „das“.', ['Das Haus, {*das|dass} dort steht, ist alt.', 'Ich weiß nicht, was {*das|dass} bedeutet.', 'Das Buch, {*das|dass} ich lese, ist spannend.', '{*Das|Dass} glaube ich dir nicht.', 'Ist {*das|dass} dein Rad?', 'Das Spiel, {*das|dass} wir gewonnen haben, war schwer.']),
    ...R('Passt kein Ersatzwort? Dann schreibst du „dass“.', ['Ich hoffe, {das|*dass} du kommst.', 'Er sagt, {das|*dass} er müde ist.', 'Schade, {das|*dass} es regnet.', '{Das|*Dass} du da bist, freut mich.', 'Wir glauben, {das|*dass} wir gewinnen.', 'Es ist gut, {das|*dass} ihr helft.'])]]
};
const mische = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
/* so groß, dass alles zwischen Kopfleiste und Dock passt (Höhen gemessen: ★ 4 Sätze mit Regel, ★★ 5 Sätze, ★★★ 4 Sätze mit Schreibfeld) */
const ziehe = (saetze, nv) => mische(saetze).slice(0, nv === 2 ? 5 : 4).join('\n');
/* „Neue Aufgabe“ auf der Tafel: zieht andere Sätze aus demselben Vorrat, Schlüssel z. B. „k:neben“ oder „r:“ (alles gemischt) */
T.uebVorrat = (schl, nv) => { const [a, b] = String(schl || '').split(':'), SETS = { k: KOMMA, r: RECHT }[a]; return SETS ? ziehe(SETS[b] ? SETS[b][1] : Object.values(SETS).flatMap(s => s[1]), nv) : null; };
const los = (saetze, nv, vorrat) => { T.closeDlg(); const r = T.viewRect(), z = T.page().view.z, frei = r.y1 - r.y0 - 300 / z;
  const k = T.clamp(Math.min(1 / z, frei / [0, 690, 560, 880][nv], (r.x1 - r.x0 - 120 / z) / 1300), 0.35, 4);
  T.uebungErzeugen('tipp', ziehe(saetze, nv), { nv, k, vorrat }); };
const fenster = (titel, SETS) => T.openDlg([h('h2', {}, titel),
  h('p', { class: 'hint' }, 'Es kommen vier oder fünf Sätze auf die Tafel, jedes Mal andere. ★ mit Regel · ★★ ohne Hilfe · ★★★ Regel selbst aufschreiben'),
  h('div', { class: 'su-liste' }, ...[...Object.entries(SETS).map(([q, s]) => [...s, q]), ['Alles gemischt', Object.values(SETS).flatMap(s => s[1]), '']].map(([n, s, q]) => h('div', { class: 'su-zeile' }, h('b', {}, n), ...[1, 2, 3].map(nv => h('button', { class: 'big', title: n + ', Niveau ' + nv, onclick: () => los(s, nv, (SETS === KOMMA ? 'k:' : 'r:') + q) }, '★'.repeat(nv)))))),
  h('div', { class: 'acts' }, h('button', { class: 'big', onclick: () => T.closeDlg() }, 'Schließen'))], true);
GV.Sprachen.splice(GV.Sprachen.findIndex(v => /Writing/.test(v[1])), 0, ...NEU,
  ['✏️', 'Kommas setzen', () => fenster('Kommas setzen', KOMMA)], ['🔎', 'Rechtschreibung üben', () => fenster('Rechtschreibung üben', RECHT)]);
GV.NaWi.push(['📋', 'Versuchsprotokoll', () => T.VL.einfuegen('ms_versuch')]); /* dieselbe Vorlage wie unter „Mitschrift“ */
T._ueben = { KOMMA, RECHT, fenster, los }; /* zum Prüfen */
})();
