// Tafel-App 2 – 📚 Deutsch-Übersichten (Einfügen › Sprachen): Wortarten, Verben, Adjektive, Pronomen, Präpositionen, Konjunktionen, Fälle, Satzglieder, das/dass, Beschreiben mit Sinnen,
// Textsorten, Rechtschreibstrategien, Groß/klein, s/ss/ß, Kommaregeln – und 📗 Englisch: unregelmäßige Verben, Pronomen
// Ein Baustein, viele Themen. „Leer zum Ausfüllen“ lässt nur die erste Spalte und die Köpfe stehen. Jeder Text ist ein eigenes <text> (für „Erarbeiten“).
'use strict';
(function () {
const B = T.BAUSTEINE, KV = T.KACHEL_VARIANTEN = T.KACHEL_VARIANTEN || {};
const f = v => Math.round(v * 10) / 10, esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const BLAU = '#1565c0', GRUEN = '#2e7d32', ORANGE = '#c2570c', ROT = '#c62828', LILA = '#6a1b9a', TUERKIS = '#00737d', GRAU = '#475569', PINK = '#ad1457';
const REIHE = [BLAU, ROT, GRUEN, ORANGE, LILA, TUERKIS, PINK, GRAU];
/* t: Titel, sp: [Kopf, Breite], z: Zeilen (erste Zelle „Name|Zusatz“), fuss: Merksatz, eine: erste Spalte einfarbig; *Wort* = fett */
const THEMEN = {
  wortarten: { t: 'Wortarten im Überblick', sp: [['Wortart', 2.3], ['Was macht sie?', 3.4], ['So erkennst du sie', 3.4], ['Beispiele', 3]], z: [
    ['Nomen|Hauptwort', 'benennt Lebewesen, Dinge, Gefühle und Ideen', 'der, die oder das passt davor; großgeschrieben', 'Hund, Haus, Angst'],
    ['Verb|Tunwort', 'sagt, was jemand tut oder was geschieht', 'ich oder du passt davor: ich lese, du liest', 'lesen, rennen, schlafen'],
    ['Adjektiv|Wiewort', 'sagt, wie etwas ist', 'passt zwischen Artikel und Nomen: der *kleine* Hund', 'klein, mutig, bunt'],
    ['Artikel|Begleiter', 'begleitet ein Nomen', 'steht vor dem Nomen', 'der, die, das, ein, eine'],
    ['Pronomen|Fürwort', 'ersetzt oder begleitet ein Nomen', 'oft kannst du einen Namen einsetzen: Sie lacht. *Mia* lacht.', 'ich, sie, mein, dieser'],
    ['Präposition|Verhältniswort', 'nennt zum Beispiel Ort, Zeit oder Grund', 'danach steht ein bestimmter Fall: mit *dem* Hund', 'auf, unter, nach, wegen'],
    ['Konjunktion|Bindewort', 'verbindet Wörter oder Sätze', 'steht zwischen den Teilen oder am Anfang eines Nebensatzes', 'und, aber, weil, dass'],
    ['Adverb|Umstandswort', 'sagt genauer, wo, wann, wie oder warum', 'verändert seine Form nicht', 'hier, gestern, gern, deshalb']] },
  verbarten: { t: 'Verben: Welche gibt es?', sp: [['Art', 2.4], ['Aufgabe', 3.4], ['Verben', 3.4], ['Beispiel', 3.2]], z: [
    ['Vollverb', 'kann allein das Prädikat bilden', 'lesen, spielen, lachen, regnen', 'Ali *liest* ein Buch.'],
    ['Hilfsverb', 'hilft, Zeitformen zu bilden', 'haben, sein, werden', 'Ali *hat* gelesen.'],
    ['Modalverb', 'sagt, ob man etwas kann, darf oder muss', 'können, dürfen, müssen, sollen, wollen, mögen', 'Ali *will* lesen.'],
    ['Trennbares Verb', 'teilt sich im Satz auf', 'aufstehen, einkaufen, mitkommen', 'Ali *steht* früh *auf*.'],
    ['Reflexives Verb', 'steht mit mich, dich oder sich', 'sich freuen, sich beeilen', 'Ali *freut sich*.']], fuss: 'Haben, sein und werden können auch Vollverben sein: Ich *habe* einen Hund.' },
  starkeverben: { t: 'Starke Verben', sp: [['Grundform', 2], ['Präsens', 2.2], ['Präteritum', 2.2], ['Perfekt', 2.8]], eine: ROT, z: 'essen,er isst,er aß,er hat gegessen;fahren,er fährt,er fuhr,er ist gefahren;finden,er findet,er fand,er hat gefunden;gehen,er geht,er ging,er ist gegangen;helfen,er hilft,er half,er hat geholfen;laufen,er läuft,er lief,er ist gelaufen;lesen,er liest,er las,er hat gelesen;nehmen,er nimmt,er nahm,er hat genommen;schreiben,er schreibt,er schrieb,er hat geschrieben;sehen,er sieht,er sah,er hat gesehen;sprechen,er spricht,er sprach,er hat gesprochen;trinken,er trinkt,er trank,er hat getrunken'.split(';').map(z => z.split(',')), fuss: 'Starke Verben wechseln den Vokal. Schwache Verben bleiben gleich: sagen, er sagte, er hat gesagt.' },
  steigerung: { t: 'Adjektive steigern', sp: [['Grundform|Positiv', 2.2], ['Mehr|Komparativ', 2.2], ['Am meisten|Superlativ', 2.6], ['Das fällt auf', 3.2]], eine: GRUEN, z: [
    ['klein', 'kleiner', 'am kleinsten', 'regelmäßig: -er und am -sten'], ['heiß', 'heißer', 'am heißesten', 'nach ß, s, z, d und t oft -esten'], ['alt', 'älter', 'am ältesten', 'a wird zu ä'], ['groß', 'größer', 'am größten', 'o wird zu ö'], ['kurz', 'kürzer', 'am kürzesten', 'u wird zu ü'],
    ['dunkel', 'dunkler', 'am dunkelsten', 'ein e fällt weg'], ['hoch', 'höher', 'am höchsten', 'das c fällt weg'], ['gut', 'besser', 'am besten', 'ganz eigene Formen'], ['viel', 'mehr', 'am meisten', 'ganz eigene Formen']], fuss: 'Vergleiche: genauso groß *wie* du, aber größer *als* du.' },
  pronomen: { t: 'Pronomen im Überblick', sp: [['Art', 2.7], ['Aufgabe', 3.3], ['Wörter', 3.4], ['Beispiel', 3.1]], z: [
    ['Personalpronomen|persönlich', 'steht für Personen oder Dinge', 'ich, du, er, sie, es, wir, ihr, sie', '*Sie* ruft morgen an.'],
    ['Possessivpronomen|besitzanzeigend', 'zeigt, wem etwas gehört', 'mein, dein, sein, ihr, unser, euer', 'Das ist *mein* Heft.'],
    ['Reflexivpronomen|rückbezüglich', 'bezieht sich auf das Subjekt', 'mich, dich, sich, uns, euch', 'Er wäscht *sich*.'],
    ['Demonstrativpronomen|hinweisend', 'zeigt auf etwas Bestimmtes', 'dieser, jener, derselbe', '*Dieses* Buch nehme ich.'],
    ['Relativpronomen|bezüglich', 'leitet einen Relativsatz ein', 'der, die, das, welcher', 'Der Hund, *der* dort bellt, ist alt.'],
    ['Interrogativpronomen|fragend', 'leitet eine Frage ein', 'wer, was, welcher', '*Wer* kommt mit?'],
    ['Indefinitpronomen|unbestimmt', 'nennt keine bestimmte Person oder Sache', 'man, jemand, niemand, etwas', '*Jemand* klopft.']] },
  personal: { t: 'Personalpronomen in den Fällen', sp: [['Nominativ|Wer oder was?', 2.5], ['Dativ|Wem?', 2.2], ['Akkusativ|Wen oder was?', 2.4], ['Possessiv|Wem gehört es?', 2.4]], eine: LILA, z: [
    ['ich', 'mir', 'mich', 'mein'], ['du', 'dir', 'dich', 'dein'], ['er', 'ihm', 'ihn', 'sein'], ['sie|Einzahl', 'ihr', 'sie', 'ihr'], ['es', 'ihm', 'es', 'sein'], ['wir', 'uns', 'uns', 'unser'], ['ihr', 'euch', 'euch', 'euer'], ['sie|Mehrzahl', 'ihnen', 'sie', 'ihr'], ['Sie|höflich', 'Ihnen', 'Sie', 'Ihr']], fuss: 'Beispiel: *Ich* sehe *ihn*. *Er* hilft *mir*. Die höfliche Anrede schreibt man immer groß.' },
  praepositionen: { t: 'Präpositionen und ihr Fall', sp: [['Fall', 2.6], ['Präpositionen', 4.4], ['Beispiele', 4.2]], z: [
    ['Akkusativ|Wen oder was?', 'durch, für, gegen, ohne, um', 'für *den* Hund, ohne *meinen* Schlüssel'], ['Dativ|Wem?', 'aus, bei, mit, nach, seit, von, zu', 'mit *dem* Hund, nach *der* Schule'],
    ['Wechsel|Akkusativ oder Dativ', 'an, auf, hinter, in, neben, über, unter, vor, zwischen', 'Wohin? Ich gehe in *den* Garten. Wo? Ich sitze in *dem* Garten.'], ['Genitiv|Wessen?', 'wegen, während, trotz, statt, außerhalb, innerhalb', 'wegen *des* Regens, während *der* Pause']], fuss: 'Wechselpräpositionen: *Wohin?* mit Akkusativ, *Wo?* mit Dativ. Kurzformen: in dem = im, zu der = zur.' },
  konjunktionen: { t: 'Konjunktionen: Sätze verbinden', sp: [['Bedeutung', 2.6], ['Konjunktionen', 3.4], ['Beispiel', 5]], z: [
    ['Hauptsätze|Verb an Platz 2', 'und, oder, aber, denn, sondern', 'Ich bleibe hier, *denn* es regnet.'], ['Grund|Warum?', 'weil, da', 'Ich bleibe hier, *weil* es regnet.'], ['Zeit|Wann?', 'als, wenn, während, bevor, nachdem, bis', 'Wir gehen los, *bevor* es dunkel wird.'], ['Bedingung|Was muss sein?', 'wenn, falls', 'Ich komme mit, *falls* ich Zeit habe.'],
    ['Gegensatz|Trotzdem?', 'obwohl', 'Er spielt weiter, *obwohl* er müde ist.'], ['Zweck|Wozu?', 'damit', 'Ich schreibe es auf, *damit* ich daran denke.'], ['Folge|Was passiert dann?', 'sodass', 'Es war glatt, *sodass* viele stürzten.'], ['Inhalt|Was?', 'dass, ob', 'Ich glaube, *dass* wir gewinnen.']], fuss: 'Im Nebensatz steht das Verb am Ende. Zwischen Haupt- und Nebensatz steht ein Komma.' },
  faelle: { t: 'Die vier Fälle', sp: [['Fall', 2.5], ['Frage', 2.3], ['männlich', 2.1], ['weiblich', 2.1], ['sächlich', 2.1], ['Mehrzahl', 2.1]], z: [
    ['Nominativ|1. Fall', 'Wer oder was?', '*der* Hund', '*die* Katze', '*das* Pferd', '*die* Hunde'], ['Genitiv|2. Fall', 'Wessen?', '*des* Hundes', '*der* Katze', '*des* Pferdes', '*der* Hunde'], ['Dativ|3. Fall', 'Wem?', '*dem* Hund', '*der* Katze', '*dem* Pferd', '*den* Hunden'], ['Akkusativ|4. Fall', 'Wen oder was?', '*den* Hund', '*die* Katze', '*das* Pferd', '*die* Hunde']], fuss: 'Nur bei männlichen Nomen sehen Nominativ und Akkusativ verschieden aus: *der* Hund, *den* Hund.' },
  satzglieder: { t: 'Satzglieder erfragen', sp: [['Satzglied', 3], ['Frage', 3.4], ['Beispiel', 4.8]], z: [
    ['Subjekt', 'Wer oder was?', '*Mia* schenkt Tom ein Buch.'], ['Prädikat', 'Was tut jemand? Was geschieht?', 'Mia *schenkt* Tom ein Buch.'], ['Dativobjekt', 'Wem?', 'Mia schenkt *Tom* ein Buch.'], ['Akkusativobjekt', 'Wen oder was?', 'Mia schenkt Tom *ein Buch*.'],
    ['Ort|adverbiale Bestimmung', 'Wo? Wohin? Woher?', 'Wir treffen uns *am See*.'], ['Zeit|adverbiale Bestimmung', 'Wann? Wie lange? Wie oft?', 'Wir treffen uns *am Freitag*.'], ['Art und Weise|adverbiale Bestimmung', 'Wie? Womit?', 'Er öffnet die Tür *ganz leise*.'], ['Grund|adverbiale Bestimmung', 'Warum? Weshalb?', '*Wegen des Regens* fällt das Spiel aus.']], fuss: 'Umstellprobe: Was beim Umstellen zusammenbleibt, ist ein Satzglied.' },
  dasdass: { t: '„das“ oder „dass“?', sp: [['Wort', 2.2], ['Probe', 4], ['Beispiel', 4.6]], z: [
    ['das|Artikel', 'Danach kommt ein Nomen. „ein“ oder „dieses“ passt.', '*Das* Haus ist alt. *Dieses* Haus ist alt.'], ['das|Pronomen', '„dieses“ passt. Danach kommt kein Nomen.', '*Das* glaube ich nicht. *Dieses* glaube ich nicht.'], ['das|Relativpronomen', '„welches“ passt.', 'Das Haus, *das* dort steht, ist alt. (…, *welches* dort steht, …)'], ['dass|Konjunktion', 'Kein Ersatzwort passt.', 'Ich weiß, *dass* du recht hast.']], fuss: 'Passt „dieses“, „jenes“ oder „welches“? Dann schreibst du *das* mit einem s.' },
  sinne: { t: 'Beschreiben mit allen Sinnen', sp: [['Sinn', 2], ['Adjektive', 3.3], ['Verben', 3.3], ['So klingt es', 4]], z: [
    ['sehen', 'schummrig, grell, bunt, neblig, blass', 'glitzern, leuchten, schimmern, funkeln', 'Zwischen den Zweigen glitzert der See.'], ['hören', 'leise, schrill, dumpf, gleichmäßig', 'rauschen, knistern, summen, knarren', 'Unter meinen Schritten knirscht der Kies.'], ['riechen', 'würzig, modrig, süßlich, frisch, erdig', 'duften, stinken, in die Nase steigen', 'Es duftet nach Harz und nassem Moos.'], ['fühlen', 'rau, weich, kühl, feucht, stachelig', 'kitzeln, kratzen, wärmen, prickeln', 'Das Gras kitzelt meine nackten Füße.'], ['schmecken', 'salzig, bitter, süß, sauer, scharf', 'schmecken nach, auf der Zunge zergehen', 'Die Luft schmeckt nach Salz.']], fuss: 'Schreibe nicht nur „schön“. Zeige, was du siehst, hörst, riechst und fühlst.' },
  textsorten: { t: 'Textsorten im Vergleich', sp: [['Textsorte', 2.5], ['Aufbau', 4.4], ['Zeitform', 1.7], ['So schreibst du', 3.5]], z: [
    ['Bericht', 'Wer? Was? Wann? Wo? Dann: Wie und warum? Zum Schluss: die Folgen', 'Präteritum', 'sachlich, der Reihe nach, ohne eigene Meinung'],
    ['Personenbeschreibung', 'Gesamteindruck, dann von Kopf bis Fuß, zuletzt Besonderheiten', 'Präsens', 'genau, mit treffenden Adjektiven, ohne Wertung'],
    ['Vorgangsbeschreibung', 'Material, Schritte in der richtigen Reihenfolge, Ergebnis', 'Präsens', 'genau, durchgehend mit „man“ oder „du“'],
    ['Inhaltsangabe', 'Autor, Titel, Textsorte und Thema, dann die wichtigsten Schritte der Handlung', 'Präsens', 'eigene Worte, keine wörtliche Rede, keine Spannung'],
    ['Erzählung', 'Einleitung, Hauptteil mit Höhepunkt, Schluss', 'Präteritum', 'spannend, mit Gefühlen, Gedanken und wörtlicher Rede'],
    ['Stellungnahme', 'Thema und Meinung, Argumente mit Begründung und Beispiel, Schluss', 'Präsens', 'sachlich und überzeugend'],
    ['Formeller Brief', 'Absender, Empfänger, Datum, Betreff, Anrede, Anliegen, Gruß', 'meist Präsens', 'höflich; Sie, Ihnen und Ihr schreibt man groß']] },
  strategien: { t: 'Rechtschreibstrategien', sp: [['Strategie', 2.2], ['So geht es', 3.8], ['Das hilft bei', 3], ['Beispiele', 3.2]], z: [
    ['Schwingen|in Silben sprechen', 'Sprich das Wort langsam in Silben und schreibe mit.', 'vergessenen Buchstaben, doppelten Konsonanten', 'Som-mer, Scho-ko-la-de'],
    ['Verlängern|Wort länger machen', 'Bilde die Mehrzahl, die Grundform oder eine Steigerung.', 'b oder p, d oder t, g oder k', 'Hun*d*: Hunde, er gi*b*t: geben, klu*g*: klüger'],
    ['Ableiten|verwandtes Wort', 'Suche ein verwandtes Wort mit a oder au.', 'ä oder e, äu oder eu', 'B*ä*lle: Ball, H*äu*ser: Haus'],
    ['Zerlegen|in Bausteine', 'Teile das Wort in seine Bausteine.', 'langen und zusammengesetzten Wörtern', 'Fahr-rad, Hand-tuch, ver-reisen'],
    ['Merken|einprägen', 'Schreibe das Wort mehrmals und markiere die schwierige Stelle.', 'Wörtern, die keine Regel erklärt', '*V*ogel, M*ai*, T*h*eater'],
    ['Nachschlagen|Wörterbuch', 'Suche die Grundform: „ging“ steht bei „gehen“.', 'allem, was unsicher bleibt', 'Rhythmus, Interview']] },
  gross: { t: 'Groß oder klein?', sp: [['Fall', 3], ['Regel', 4.4], ['Beispiele', 4.4]], z: [
    ['Satzanfang|groß', 'Das erste Wort im Satz schreibt man groß.', '*Heute* regnet es.'], ['Nomen|groß', 'Ein Artikel passt davor.', 'der *Hund*, die *Angst*, das *Haus*'],
    ['Endungen|groß', 'Wörter auf -ung, -heit, -keit, -nis, -schaft und -tum sind Nomen.', 'die *Zeitung*, die *Freiheit*, das *Ergebnis*'],
    ['Verb als Nomen|groß', 'Achte auf das, beim, zum und vom.', 'beim *Laufen*, zum *Lesen*, das *Singen*'], ['Adjektiv als Nomen|groß', 'Achte auf etwas, nichts, viel und wenig.', 'etwas *Schönes*, nichts *Neues*'],
    ['Höfliche Anrede|groß', 'Sie, Ihnen und Ihr schreibt man in der höflichen Anrede groß.', 'Können *Sie* mir helfen?'], ['Tageszeiten|groß und klein', 'Als Nomen groß, mit s am Ende klein.', 'am *Abend*, heute *Morgen*, aber: *abends*, *morgens*'],
    ['Verben, Adjektive|klein', 'Sie werden kleingeschrieben, wenn sie nicht zu Nomen werden.', 'Er *läuft* sehr *schnell*.']] },
  slaute: { t: 's, ss oder ß?', sp: [['Schreibung', 2], ['Regel', 4], ['So prüfst du', 4], ['Beispiele', 3.4]], z: [
    ['ss', 'nach einem kurzen Vokal', 'Sprich das Wort: Der Vokal davor klingt kurz.', 'Flu*ss*, Ku*ss*, e*ss*en, er mu*ss*'], ['ß', 'nach einem langen Vokal oder nach au, äu, ei, eu und ie', 'Der Vokal klingt lang. Beim Verlängern zischt das s.', 'Stra*ß*e, Fu*ß*, hei*ß*, drau*ß*en'],
    ['s', 'wenn das s summt', 'Verlängere das Wort: Das s summt.', 'Gra*s*: Gräser, Hau*s*: Häuser, le*s*en']], fuss: 'In einer Wortfamilie kann es wechseln: *essen*, aber er *aß*. *Fließen*, aber der *Fluss*.' },
  kommas: { t: 'Kommaregeln', sp: [['Fall', 2.8], ['Regel', 4.6], ['Beispiel', 4.8]], z: [
    ['Aufzählung', 'Komma zwischen den Teilen, aber nicht vor „und“ und „oder“.', 'Wir kaufen Äpfel*,* Birnen und Bananen.'], ['Gegensatz', 'Komma vor „aber“ und „sondern“.', 'Der Hund ist klein*,* aber mutig.'],
    ['Zwei Hauptsätze', 'Komma, wenn kein „und“ oder „oder“ dazwischensteht.', 'Die Sonne scheint*,* wir gehen baden.'], ['Nebensatz hinten', 'Komma vor weil, dass, wenn, ob und obwohl.', 'Ich bleibe hier*,* weil es regnet.'],
    ['Nebensatz vorn', 'Komma dort, wo zwei Verben aufeinandertreffen.', 'Wenn es *regnet, bleiben* wir hier.'], ['Relativsatz', 'Eingeschoben: Komma davor und dahinter.', 'Der Hund*,* der dort bellt*,* gehört Mia.'],
    ['Wörtliche Rede', 'Komma vor dem nachgestellten Begleitsatz.', '„Ich komme mit“*,* sagt Ali.'], ['Anrede', 'Die Anrede wird abgetrennt.', 'Mia*,* kommst du mit?']] }
};
const EN = {
  verben1: { t: 'Irregular verbs 1', sp: [['Infinitive', 2], ['Simple past', 2.2], ['Past participle', 2.2], ['Deutsch', 2.4]], eine: BLAU, z: 'be,was / were,been,sein;come,came,come,kommen;do,did,done,tun;drink,drank,drunk,trinken;eat,ate,eaten,essen;get,got,got,bekommen;give,gave,given,geben;go,went,gone,gehen;have,had,had,haben;make,made,made,machen;read,read,read,lesen;see,saw,seen,sehen;take,took,taken,nehmen;write,wrote,written,schreiben'.split(';').map(z => z.split(',')), fuss: '*Read* spricht man in der zweiten und dritten Form wie „red“.' },
  verben2: { t: 'Irregular verbs 2', sp: [['Infinitive', 2], ['Simple past', 2.2], ['Past participle', 2.2], ['Deutsch', 2.4]], eine: BLAU, z: 'break,broke,broken,brechen;bring,brought,brought,bringen;buy,bought,bought,kaufen;catch,caught,caught,fangen;find,found,found,finden;know,knew,known,wissen;leave,left,left,verlassen;meet,met,met,treffen;run,ran,run,rennen;say,said,said,sagen;speak,spoke,spoken,sprechen;swim,swam,swum,schwimmen;tell,told,told,erzählen;think,thought,thought,denken'.split(';').map(z => z.split(',')) },
  pronomen: { t: 'Pronouns', sp: [['Subject|ich, du …', 2.2], ['Object|mich, mir …', 2], ['Possessive|mein … (mit Nomen)', 2.7], ['Possessive|meins … (allein)', 2.4], ['Reflexive|mich selbst …', 2.4]], eine: LILA, z: [
    ['I', 'me', 'my', 'mine', 'myself'], ['you|Einzahl', 'you', 'your', 'yours', 'yourself'], ['he', 'him', 'his', 'his', 'himself'], ['she', 'her', 'her', 'hers', 'herself'], ['it', 'it', 'its', '–', 'itself'], ['we', 'us', 'our', 'ours', 'ourselves'], ['you|Mehrzahl', 'you', 'your', 'yours', 'yourselves'], ['they', 'them', 'their', 'theirs', 'themselves']], fuss: '*She* knows *him*. This is *my* bag. It is *mine*.' }
};

const messer = document.createElement('canvas').getContext('2d');
const breite = (t, g, fett) => { messer.font = `${fett ? 700 : 400} ${g}px "Segoe UI", system-ui, sans-serif`; return messer.measureText(t).width; };
/* Text in Zeilen brechen; *…* bleibt über Wörter hinweg fett */
const zeilen = (t, max, g) => { const out = [[]]; let x = 0, an = false; for (const roh of String(t).split(' ')) { let fett = an, w = roh; const n = (roh.match(/\*/g) || []).length; const teile = []; roh.split('*').forEach((s, i) => { if (i) an = !an; if (s) teile.push([s, an]); }); const b = teile.reduce((a, [s, q]) => a + breite(s, g, q), 0), l = breite(' ', g); if (x && x + l + b > max) { out.push([]); x = 0; } if (x) { x += l; } out[out.length - 1].push({ x, teile }); x += b; } return out; };
/* „Erarbeiten“ zählt und verdeckt nur <text> ohne <tspan>: je Zeile genau eines (beim Verdecken die ganze Zeile ohne Fett, sonst ihr erstes Stück; der Rest steht in <tspan>) */
const male = (x, y, t, max, g, col, glatt) => zeilen(t, max, g).map((z, i) => { const l = [];
  z.forEach((w, k) => w.teile.forEach(([q, fett], j) => { const b = fett && !glatt, r = (j || !k ? '' : ' ') + q, v = l[l.length - 1]; if (v && v.b === b) v.t += r; else l.push({ b, t: r, x: w.x + w.teile.slice(0, j).reduce((a, [s, f2]) => a + breite(s, g, f2), 0) - (j || !k ? 0 : breite(' ', g)) }); }));
  return l.map((v, n) => { const vorn = v.t.length - v.t.trimStart().length; return `<text x="${f(x + v.x + vorn * breite(' ', g))}" y="${f(y + i * g * 1.32)}" font-size="${g}"${v.b ? ' font-weight="700"' : ''} fill="${col}" dominant-baseline="central">${n ? "<tspan>" : ""}${esc(v.t.trim())}${n ? "</tspan>" : ""}</text>`; }).join(''); }).join('');
/* Kopfzeile und erste Spalte bleiben beim Erarbeiten stehen: <tspan> nimmt sie davon aus */
const fest = (attr, t) => `<text ${attr} dominant-baseline="central"><tspan>${esc(t)}</tspan></text>`;


const W = 1240, G = 23, PAD = 14;
const bauen = (key, name, THEMEN, erstes, zeichen) => {
B[key] = { name, gruppe: 'Sprache', def: { thema: erstes, leer: false },
  felder: [{ k: 'thema', l: 'Thema', typ: 'auswahl', opts: Object.entries(THEMEN).map(([k, x]) => [k, x.t]) }, { k: 'leer', l: 'Leer zum Ausfüllen (nur die erste Spalte steht da)', typ: 'check' }],
  gen: (d, P) => {
    const M = THEMEN[d.thema] || THEMEN[erstes], hell = P.ink === '#1a1a1a', sum = M.sp.reduce((a, s) => a + s[1], 0), X = [20]; M.sp.forEach(s => X.push(X[X.length - 1] + (W - 40) * s[1] / sum));
    const tinte = P.ink, linie = hell ? '#94a3b8' : 'rgba(255,255,255,.35)'; let y = 78, s = '';
    const hk = M.sp.some(q => q[0].includes('|')) ? 66 : 46;
    s += `<rect x="20" y="${y}" width="${W - 40}" height="${hk}" rx="10" fill="${hell ? '#1f2937' : '#cbd5e1'}"/>`; const kf = hell ? '#fff' : '#111827';
    M.sp.forEach(([k], i) => { const [a, b] = k.split('|'); s += fest(`x="${f(X[i] + PAD)}" y="${f(b ? y + 23 : y + hk / 2)}" font-size="23" font-weight="700" fill="${kf}"`, a) + (b ? fest(`x="${f(X[i] + PAD)}" y="${y + 48}" font-size="18" fill="${kf}"`, b) : ''); }); y += hk + 8;
    M.z.forEach((z, r) => {
      const col = M.eine || REIHE[r % REIHE.length], [name, zus] = z[0].split('|'), g1 = Math.min(25, 25 * (X[1] - X[0] - 2 * PAD - 6) / breite(name, 25, true));
      const n = Math.max(1, ...z.slice(1).map((t, i) => zeilen(t, X[i + 2] - X[i + 1] - 2 * PAD, G).length)), rh = Math.max(zus ? 64 : 46, n * G * 1.32 + 16), my = y + rh / 2;
      s += `<rect x="20" y="${f(y)}" width="${W - 40}" height="${f(rh)}" rx="10" fill="${col}" fill-opacity="${hell ? 0.08 : 0.28}"/><rect x="20" y="${f(y)}" width="${f(X[1] - X[0] - 6)}" height="${f(rh)}" rx="10" fill="${col}"/>`;
      s += fest(`x="${f(X[0] + PAD)}" y="${f(zus ? my - 13 : my)}" font-size="${f(g1)}" font-weight="700" fill="#fff"`, name) + (zus ? fest(`x="${f(X[0] + PAD)}" y="${f(my + 15)}" font-size="18" fill="#fff"`, zus) : '');
      z.slice(1).forEach((t, i) => { const x = X[i + 1], b = X[i + 2] - x; if (i) s += `<line x1="${f(x)}" y1="${f(y + 8)}" x2="${f(x)}" y2="${f(y + rh - 8)}" stroke="${linie}" stroke-width="1.5"/>`;
        if (d.leer) s += `<line x1="${f(x + PAD)}" y1="${f(y + rh - 14)}" x2="${f(x + b - PAD)}" y2="${f(y + rh - 14)}" stroke="${linie}" stroke-width="1.5" stroke-dasharray="6 6"/>`;
        else { const m = zeilen(t, b - 2 * PAD, G).length; s += male(x + PAD, my - (m - 1) * G * 0.66, t, b - 2 * PAD, G, tinte, !!d.erarbeiten); } });
      y += rh + 7;
    });
    if (M.fuss && !d.leer) { const m = zeilen(M.fuss, W - 70, 22).length; y += 6; s += male(34, y + 17, M.fuss, W - 70, 22, tinte, !!d.erarbeiten); y += m * 29 + 8; }
    const H = Math.ceil(y + 12);
    return { w: W, h: H, svg: T._svg.doc(W, H, `<rect x="1" y="1" width="${W - 2}" height="${H - 2}" rx="18" fill="${P.papier}" stroke="#3a6d99" stroke-width="2"/><text x="30" y="42" font-size="33" font-weight="700" fill="${tinte}" dominant-baseline="central">${esc(zeichen + ' ' + M.t)}</text>` + s) };
  } };
B[key].schnell = [{ l: '⬜ Leer / ausgefüllt', f: dd => ({ d: { ...dd, leer: !dd.leer } }) }];
};
T.uebersichtBauen = bauen; /* auch für andere Fächer (fach_vorlagen.js) */
bauen('de_uebersicht', 'Deutsch-Übersicht', THEMEN, 'wortarten', '📚'); bauen('en_uebersicht', 'Englisch-Übersicht', EN, 'verben1', '📗');
const KN = { wortarten: 'Übersicht: Wortarten', verbarten: 'Übersicht: Verben', starkeverben: 'Starke Verben', steigerung: 'Adjektive steigern', pronomen: 'Übersicht: Pronomen', personal: 'Personalpronomen (ich, mir, mich)', praepositionen: 'Präpositionen und Fälle', konjunktionen: 'Konjunktionen (weil, dass …)', faelle: 'Die vier Fälle', satzglieder: 'Satzglieder erfragen', dasdass: 'das oder dass?', sinne: 'Beschreiben mit allen Sinnen',
  textsorten: 'Textsorten im Vergleich', strategien: 'Rechtschreibstrategien', gross: 'Groß oder klein?', slaute: 's, ss oder ß?', kommas: 'Kommaregeln' }, KE = { verben1: 'Irregular verbs 1', verben2: 'Irregular verbs 2', pronomen: 'Pronouns' };
for (const k of Object.keys(THEMEN)) KV['de_uebersicht:' + k] = { name: KN[k], d: { thema: k } };
for (const k of Object.keys(EN)) KV['en_uebersicht:' + k] = { name: KE[k], d: { thema: k } };
{ const l = T.int.EINF_TEILE.Sprachen, i = l.indexOf('de_erzaehlkurve'); l.splice(i, 0, ...Object.keys(THEMEN).map(k => 'de_uebersicht:' + k)); l.push(...Object.keys(EN).map(k => 'en_uebersicht:' + k)); }
T._deThemen = THEMEN; T._enThemen = EN; /* zum Prüfen */
})();
