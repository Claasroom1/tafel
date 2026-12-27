// Tafel-App 2 – 🧩 Tafelbilder für Mathe, Deutsch, Englisch, Musik, Kunst, Sport und Hauswirtschaft – Kerncurricula Oberschule Niedersachsen. Schreibweise: tafelbilder.js
'use strict';
(function () {
const F = T.tafelbildDazu;
if (!T.int.EINF_KAT.some(k => k[0] === 'Hauswirtschaft')) T.int.EINF_KAT.push(['Hauswirtschaft', '🍳 Hauswirtschaft']);

/* ================= Mathe ================= */
let K = 'Mathe', U = 'Tafelbilder: Zahlen und Terme';
F(K, U, 'grundrechenarten', 'tabelle', 'Die vier Grundrechenarten', `
Rechenart | Beispiel | Fachwörter | Ergebnis heißt
Addition (+) | 12 + 5 = 17 | Summand + Summand | Summe
Subtraktion (−) | 12 − 5 = 7 | Minuend − Subtrahend | Differenz
Multiplikation (·) | 12 · 5 = 60 | Faktor · Faktor | Produkt
Division (:) | 12 : 4 = 3 | Dividend : Divisor | Quotient`);
F(K, U, 'rechengesetze', 'tabelle', 'Rechengesetze', `
Gesetz | Regel | Beispiel
Vertauschen (Kommutativgesetz) | a + b = b + a und a · b = b · a | 4 · 7 = 7 · 4 = 28
Verbinden (Assoziativgesetz) | (a + b) + c = a + (b + c) | (17 + 8) + 2 = 17 + 10 = 27
Verteilen (Distributivgesetz) | a · (b + c) = a · b + a · c | 6 · 23 = 6 · 20 + 6 · 3 = 138
Unten: Vertauschen und Verbinden gelten nicht bei Minus und Geteilt.`);
F(K, U, 'vorzeichen', 'tabelle', 'Rechnen mit negativen Zahlen', `
Aufgabe | Regel | Beispiel
+ (− Zahl) | wird zu minus | 5 + (−3) = 5 − 3 = 2
− (− Zahl) | wird zu plus | 5 − (−3) = 5 + 3 = 8
plus · minus | Ergebnis negativ | 4 · (−2) = −8
minus · minus | Ergebnis positiv | (−4) · (−2) = 8
minus : plus | Ergebnis negativ | (−8) : 2 = −4`);
F(K, U, 'potenzen', 'tabelle', 'Potenzen und Wurzeln', `
Schreibweise | Bedeutung | Beispiel
aⁿ | n-mal den Faktor a | 2⁵ = 2 · 2 · 2 · 2 · 2 = 32
a² | Quadratzahl | 9² = 81
√a | Zahl, die quadriert a ergibt | √81 = 9
10ⁿ | 1 mit n Nullen | 10⁶ = 1 000 000
aᵐ · aⁿ | Hochzahlen addieren | 2³ · 2² = 2⁵ = 32`);
F(K, U, 'terme', 'tabelle', 'Aus Wörtern wird ein Term', `
In Worten | Term | Wert für x = 5
das Doppelte einer Zahl | 2 · x | 10
eine Zahl vermehrt um 7 | x + 7 | 12
drei weniger als eine Zahl | x − 3 | 2
die Hälfte einer Zahl | x : 2 | 2,5
das Dreifache, vermindert um 4 | 3 · x − 4 | 11`);
F(K, U, 'gleichungloesen', 'kette', 'Gleichung lösen: 3x + 5 = 20', `
Aufschreiben | 3x + 5 = 20
Minus 5 auf beiden Seiten | 3x = 15
Geteilt durch 3 auf beiden Seiten | x = 5
Probe | 3 · 5 + 5 = 20 ✓`);
F(K, U, 'binom', 'tabelle', 'Binomische Formeln', `
Formel | Regel | Beispiel
Erste | (a + b)² = a² + 2ab + b² | (x + 3)² = x² + 6x + 9
Zweite | (a − b)² = a² − 2ab + b² | (x − 4)² = x² − 8x + 16
Dritte | (a + b) · (a − b) = a² − b² | (x + 5) · (x − 5) = x² − 25`);
F(K, U, 'sachaufgabe', 'treppe', 'Sachaufgaben lösen', `
Lesen | Was ist passiert?
Gegeben | wichtige Zahlen herausschreiben
Gesucht | Was will die Frage wissen?
Rechnen | Skizze, Überschlag, Rechnung
Antwort | Einheit dabei? Passt die Größe?`);
U = 'Tafelbilder: Zuordnungen und Prozente';
F(K, U, 'propantiprop', 'tabelle', 'Proportional und antiproportional', `
Merkmal | Proportional | Antiproportional
Doppelt so viel | doppelter Wert | halber Wert
Bleibt gleich | Quotient (y : x) | Produkt (x · y)
Graph | Gerade durch den Nullpunkt | Kurve (Hyperbel)
Beispiel | 2 Hefte 3 €, 4 Hefte 6 € | 2 Maler 6 Tage, 4 Maler 3 Tage`);
F(K, U, 'prozentformeln', 'tabelle', 'Grundwert, Prozentwert, Prozentsatz', `
Gesucht | Formel | Beispiel
Prozentwert W | W = G · p : 100 | 15 % von 80 €: 80 · 15 : 100 = 12 €
Grundwert G | G = W · 100 : p | 12 € sind 15 %: 12 · 100 : 15 = 80 €
Prozentsatz p % | p = W · 100 : G | 12 € von 80 €: 12 · 100 : 80 = 15 %`);
F(K, U, 'zinsen', 'tabelle', 'Zinsrechnung (800 € zu 3 %)', `
Zeitraum | Formel | Rechnung
1 Jahr | Z = K · p : 100 | 800 · 3 : 100 = 24 €
5 Monate | Z = Jahreszinsen · m : 12 | 24 · 5 : 12 = 10 €
90 Tage | Z = Jahreszinsen · t : 360 | 24 · 90 : 360 = 6 €
2 Jahre mit Zinseszins | K · 1,03 · 1,03 | 800 · 1,03² = 848,72 €`);
F(K, U, 'linfunktion', 'tabelle', 'Lineare Funktion y = m · x + b', `
Teil | Bedeutung | Bei y = 2x + 1
b | Schnittpunkt mit der y-Achse | b = 1, Punkt (0 | 1)
m | Steigung | m = 2: 1 nach rechts, 2 nach oben
m größer als 0 | Gerade steigt | steigt
m kleiner als 0 | Gerade fällt | trifft nicht zu
Nullstelle | y = 0 einsetzen | 2x + 1 = 0, also x = −0,5`.replace('(0 | 1)', '(0 / 1)'));
F(K, U, 'quadfunktion', 'tabelle', 'Quadratische Funktion y = a · (x − d)² + e', `
Teil | Wirkung auf die Parabel | Bei y = 2 · (x − 3)² + 1
a größer als 0 | nach oben geöffnet | ja, a = 2
a kleiner als 0 | nach unten geöffnet | nein
Betrag von a | über 1: schmaler, unter 1: breiter | schmaler als Normalparabel
d | Verschiebung nach links oder rechts | 3 nach rechts
e | Verschiebung nach oben oder unten | 1 nach oben
Scheitelpunkt | S (d / e) | S (3 / 1)`);
U = 'Tafelbilder: Geometrie';
F(K, U, 'flaechen', 'tabelle', 'Umfang und Flächeninhalt', `
Figur | Umfang u | Flächeninhalt A
Quadrat | 4 · a | a · a
Rechteck | 2 · a + 2 · b | a · b
Parallelogramm | 2 · a + 2 · b | g · h
Dreieck | a + b + c | g · h : 2
Trapez (a parallel zu c) | a + b + c + d | (a + c) · h : 2
Kreis | 2 · π · r | π · r²`);
F(K, U, 'volumen', 'tabelle', 'Volumen und Oberfläche', `
Körper | Volumen V | Oberfläche O
Würfel | a · a · a | 6 · a · a
Quader | a · b · c | 2ab + 2ac + 2bc
Prisma | Grundfläche · Höhe | 2 · Grundfläche + Mantel
Zylinder | π · r² · h | 2 · π · r² + 2 · π · r · h
Pyramide | Grundfläche · h : 3 | Grundfläche + Mantel
Kegel | π · r² · h : 3 | π · r² + π · r · s
Kugel | 4 · π · r³ : 3 | 4 · π · r²`);
F(K, U, 'winkelbez', 'tabelle', 'Winkel an Geraden', `
Winkelpaar | Lage | Regel
Scheitelwinkel | liegen sich an der Kreuzung gegenüber | gleich groß
Nebenwinkel | liegen nebeneinander auf einer Geraden | zusammen 180°
Stufenwinkel | gleiche Lage an zwei parallelen Geraden | gleich groß
Wechselwinkel | versetzte Lage an zwei parallelen Geraden | gleich groß
Dreieck | alle drei Innenwinkel | zusammen 180°
Viereck | alle vier Innenwinkel | zusammen 360°`);
F(K, U, 'pythagoras', 'kette', 'Satz des Pythagoras: Hypotenuse berechnen', `
Gegeben | Katheten a = 6 cm und b = 8 cm, rechter Winkel
Formel | a² + b² = c²
Einsetzen | 6² + 8² = 36 + 64 = 100
Wurzel ziehen | c = √100 = 10 cm`);
F(K, U, 'trigonometrie', 'tabelle', 'Sinus, Kosinus, Tangens (rechtwinkliges Dreieck)', `
Name | Formel | Beispiel mit Seiten 3, 4, 5 cm
sin α | Gegenkathete : Hypotenuse | 3 : 5 = 0,6
cos α | Ankathete : Hypotenuse | 4 : 5 = 0,8
tan α | Gegenkathete : Ankathete | 3 : 4 = 0,75
Winkel α | sin⁻¹ auf dem Taschenrechner | sin⁻¹(0,6) ≈ 36,9°`);
F(K, U, 'symmetrie', 'tabelle', 'Abbildungen', `
Abbildung | Das braucht man | Das passiert
Achsenspiegelung | Spiegelachse | Punkte liegen gleich weit auf der anderen Seite
Punktspiegelung | Punkt Z | Figur dreht sich um 180°
Drehung | Punkt Z und Winkel | Figur dreht sich um Z
Verschiebung | Pfeil | Figur rutscht in Pfeilrichtung`);
U = 'Tafelbilder: Daten und Zufall';
F(K, U, 'mittelwerte', 'tabelle', 'Daten auswerten: 3, 5, 5, 7, 10', `
Kennwert | So geht es | Ergebnis
Minimum, Maximum | kleinster und größter Wert | 3 und 10
Spannweite | Maximum − Minimum | 10 − 3 = 7
Mittelwert | Summe : Anzahl | 30 : 5 = 6
Median | Wert in der Mitte der geordneten Liste | 5
Modalwert | häufigster Wert | 5`);
F(K, U, 'haeufigkeit', 'tabelle', 'Häufigkeiten: 20 Kinder nach dem Haustier gefragt', `
Haustier | Absolute Häufigkeit | Bruch | Prozent
Hund | 8 | 8/20 | 40 %
Katze | 6 | 6/20 | 30 %
Kaninchen | 2 | 2/20 | 10 %
keines | 4 | 4/20 | 20 %`);
F(K, U, 'wahrscheinlichkeit', 'tabelle', 'Wahrscheinlichkeit', `
Zufallsversuch | Günstige von allen Ergebnissen | Wahrscheinlichkeit
Würfel: eine 6 | 1 von 6 | 1/6 ≈ 16,7 %
Würfel: gerade Zahl | 3 von 6 | 1/2 = 50 %
Münze: Zahl | 1 von 2 | 1/2 = 50 %
Würfel: Zahl unter 7 | 6 von 6 | 1 = 100 % (sicher)
Würfel: eine 7 | 0 von 6 | 0 = 0 % (unmöglich)`);

/* ================= Sprachen ================= */
K = 'Sprachen'; U = 'Deutsch: Lesen und Literatur';
F(K, U, 'textverstehen', 'treppe', 'Einen Sachtext verstehen', `
Überfliegen | Überschrift, Bilder, Absätze
Fragen | Was weiß ich? Was will ich wissen?
Genau lesen | Schlüsselwörter markieren, Wörter klären
Gliedern | jeder Absatz bekommt eine Überschrift
Wiedergeben | wichtigste Informationen in Stichworten`);
F(K, U, 'gedicht', 'tabelle', 'Fachwörter zum Gedicht', `
Fachwort | Bedeutung | Beispiel oder Hinweis
Vers | eine Zeile | Zeilen zählen
Strophe | Abschnitt aus mehreren Versen | Leerzeile dazwischen
Paarreim | a a b b | Haus, Maus, Wald, bald
Kreuzreim | a b a b | Haus, Wald, Maus, bald
Umarmender Reim | a b b a | Haus, Wald, bald, Maus
Lyrisches Ich | Stimme im Gedicht | nicht der Autor selbst`);
F(K, U, 'stilmittel', 'tabelle', 'Sprachliche Bilder und Stilmittel', `
Stilmittel | Merkmal | Beispiel
Vergleich | mit „wie“ | stark wie ein Bär
Metapher | Bild ohne „wie“ | Wüstenschiff (Kamel)
Personifikation | Dinge handeln wie Menschen | Der Wind flüstert.
Alliteration | gleicher Anlaut | Milch macht müde Männer munter
Wiederholung (Anapher) | gleicher Anfang | Ich kam, ich sah, ich siegte
Übertreibung (Hyperbel) | stark übertrieben | tausendmal gesagt`);
F(K, U, 'ballade', 'saeulen', 'Merkmale der Ballade', `
Mitte: Ballade
Gedicht (lyrisch) | Verse, Strophen, oft Reime
Erzählung (episch) | Handlung mit Erzähler
Drama (dramatisch) | Dialoge und Spannung
Unten: Beispiel: „Der Erlkönig“ von Goethe`);
F(K, U, 'kurzgeschichte', 'stern', 'Merkmale der Kurzgeschichte', `
Mitte: Kurzgeschichte
Anfang | unvermittelt, ohne Einleitung
Schluss | offen
Personen | wenige, Alltagsmenschen
Zeit und Ort | kurzer Zeitraum, ein Ort
Handlung | ein wichtiger Moment, Wendepunkt
Sprache | knapp, alltäglich`);
F(K, U, 'fabelmaerchen', 'tabelle', 'Fabel, Märchen, Sage', `
Merkmal | Fabel | Märchen | Sage
Figuren | Tiere mit menschlichen Eigenschaften | Könige, Hexen, sprechende Tiere | Helden, Riesen, Geister
Ort und Zeit | meist unbestimmt | unbestimmt: „Es war einmal“ | oft ein wirklicher Ort
Typisch | Lehre am Ende | Zahlen 3 und 7, gutes Ende | erklärt etwas, wahrer Kern
Beispiel | Der Fuchs und der Rabe | Rotkäppchen | Der Rattenfänger von Hameln`);
F(K, U, 'erzaehler', 'tabelle', 'Wer erzählt die Geschichte?', `
Erzählform | Merkmal | Beispiel
Ich-Erzähler | gehört zur Handlung, kennt nur eigene Gedanken | Ich öffnete die Tür.
Er/Sie: personal | sieht alles mit den Augen einer Figur | Lena hörte Schritte. War das Tom?
Er/Sie: auktorial | weiß alles, kommentiert | Lena ahnte nicht, was bald geschah.
Er/Sie: neutral | wie eine Kamera, ohne Gefühle | Lena öffnete die Tür.`);
F(K, U, 'charakter', 'liste', 'Eine Figur untersuchen: Rotkäppchen', `
Name und Alter | Rotkäppchen, junges Mädchen
Aussehen | rote Kappe aus Samt
Familie, Umgebung | Mutter, kranke Großmutter, Dorf am Wald
Verhalten | freundlich, spricht mit dem Wolf, kommt vom Weg ab
Eigenschaften | hilfsbereit, leichtgläubig
Entwicklung | hört am Ende auf die Warnung der Mutter`);
U = 'Deutsch: Schreiben und Sprechen';
F(K, U, 'inhaltsangabe', 'kette', 'Aufbau der Inhaltsangabe', `
Einleitung | Titel, Autor, Textsorte, Thema
Hauptteil | wichtige Ereignisse in der richtigen Reihenfolge
Schluss | Wirkung oder Absicht des Textes
Unten: Präsens, eigene Worte, keine wörtliche Rede, keine Spannung.`);
F(K, U, 'bewerbungsbrief', 'kette', 'Aufbau einer Bewerbung', `
Absender, Datum | eigene Adresse, Telefon, E-Mail
Empfänger | Firma, Ansprechperson
Betreff | Bewerbung um einen Ausbildungsplatz als …
Einstieg | Interesse am Beruf und am Betrieb
Hauptteil | Stärken mit Beispielen, Praktikum
Schluss | Bitte um ein Gespräch, Gruß, Unterschrift
Unten: Anlagen: Lebenslauf und Zeugnisse`);
F(K, U, 'zeitung', 'tabelle', 'Texte in der Zeitung', `
Textart | Inhalt | Eigene Meinung?
Nachricht, Meldung | kurz, das Wichtigste zuerst | nein
Bericht | ausführlicher, beantwortet die W-Fragen | nein
Reportage | erlebt vor Ort, anschaulich | teilweise
Interview | Fragen und Antworten | die der befragten Person
Kommentar | bewertet ein Ereignis | ja
Leserbrief | Reaktion aus dem Publikum | ja`);
F(K, U, 'argument', 'kette', 'Aufbau eines Arguments', `
Behauptung (These) | Schuluniformen sind sinnvoll.
Begründung | Alle sind gleich gekleidet, Marken spielen keine Rolle.
Beispiel oder Beleg | An vielen Schulen in England ist das üblich.
Schlussfolgerung | Weniger Ausgrenzung wegen der Kleidung`);
F(K, U, 'kommunikation', 'vier', 'Vier Seiten einer Nachricht (Schulz von Thun): „Die Ampel ist grün!“', `
Sachinhalt | Die Ampel zeigt Grün.
Selbstkundgabe | Ich habe es eilig.
Beziehung | Du brauchst meine Hilfe beim Fahren.
Appell | Fahr los!`);
F(K, U, 'aktivpassiv', 'tabelle', 'Aktiv und Passiv', `
Zeit | Aktiv | Passiv
Präsens | Der Koch schneidet das Brot. | Das Brot wird geschnitten.
Präteritum | Der Koch schnitt das Brot. | Das Brot wurde geschnitten.
Perfekt | Der Koch hat das Brot geschnitten. | Das Brot ist geschnitten worden.
Futur I | Der Koch wird das Brot schneiden. | Das Brot wird geschnitten werden.
Unten: Aktiv: Wer handelt, ist wichtig. Passiv: Der Vorgang ist wichtig.`);
F(K, U, 'indirekterede', 'tabelle', 'Direkte und indirekte Rede', `
Form | Direkte Rede | Indirekte Rede (Konjunktiv I)
Aussage | Tim sagt: „Ich bin krank.“ | Tim sagt, er sei krank.
Frage | Sie fragt: „Hast du Zeit?“ | Sie fragt, ob er Zeit habe.
Vergangenheit | Er sagt: „Ich war dort.“ | Er sagt, er sei dort gewesen.
Aufforderung | Sie sagt: „Komm mit!“ | Sie sagt, er solle mitkommen.`);
U = 'Englisch: Tafelbilder';
F(K, U, 'en_simpleprog', 'tabelle', 'Simple present and present progressive', `
Point | Simple present | Present progressive
Use | habits, facts | happening right now
Form | verb, he/she/it + s | am / is / are + verb + ing
Example | She plays football every day. | She is playing football now.
Question | Does she play football? | Is she playing football?
Negative | She doesn’t play football. | She isn’t playing football.
Signal words | always, often, every day | now, at the moment, look!`);
F(K, U, 'en_pastperfect', 'tabelle', 'Simple past and present perfect', `
Point | Simple past | Present perfect
Use | finished time in the past | past with a link to now
Form | verb + ed or 2nd form | have / has + 3rd form
Example | I saw the film yesterday. | I have seen the film twice.
Question | Did you see it? | Have you ever seen it?
Signal words | yesterday, last week, in 2020, ago | already, just, never, since, for, yet`);
F(K, U, 'en_if', 'tabelle', 'If-clauses', `
Type | If-clause | Main clause | Example
Type 1: possible | simple present | will + infinitive | If it rains, we will stay at home.
Type 2: unlikely | simple past | would + infinitive | If I won a million, I would travel.
Type 3: impossible | past perfect | would have + 3rd form | If I had known, I would have helped.`);
F(K, U, 'en_comparison', 'tabelle', 'Comparison of adjectives', `
Adjectives | Positive | Comparative | Superlative
Short words | small | smaller | the smallest
Ending in y | happy | happier | the happiest
Long words | beautiful | more beautiful | the most beautiful
Irregular | good | better | the best
Irregular | bad | worse | the worst`);
F(K, U, 'en_passive', 'tabelle', 'The passive', `
Tense | Active | Passive
Simple present | They make cars here. | Cars are made here.
Simple past | They built the bridge in 1890. | The bridge was built in 1890.
Present perfect | They have sold the house. | The house has been sold.
Will-future | They will open the shop soon. | The shop will be opened soon.`);
F(K, U, 'en_modals', 'tabelle', 'Modal verbs', `
Verb | Meaning | Example
can | ability, permission | I can swim. You can go now.
must | something is necessary | You must wear a helmet.
mustn’t | it is not allowed | You mustn’t smoke here.
needn’t | it is not necessary | You needn’t hurry.
should | advice | You should drink more water.
may | permission (polite), possibility | May I come in?`);
F(K, U, 'en_letter', 'kette', 'Parts of a formal email', `
Subject | Application for a summer job
Greeting | Dear Ms Brown, / Dear Sir or Madam,
Reason | why you are writing
Details | important facts, your questions
Ending | thanks, asking for an answer
Closing | Yours sincerely, / Yours faithfully, + full name`);
F(K, U, 'en_mediation', 'treppe', 'Mediation: Deutsch – Englisch', `
Auftrag | Für wen? Was will die Person wissen?
Lesen | nur passende Informationen markieren
Vereinfachen | Fachwörter umschreiben
Übertragen | eigene Sätze, nicht Wort für Wort
Prüfen | alles Wichtige drin? Verständlich?`);
F(K, U, 'en_picture', 'vier', 'Describing a picture', `
General | photo, drawing, cartoon, poster; place and time
Position | in the foreground, in the background; on the left, in the middle, on the right
People and actions | present progressive: is standing, are laughing
Message and opinion | mood, purpose; effect on the viewer`);
F(K, U, 'en_usauk', 'tabelle', 'British and American English', `
German | British English | American English
Herbst | autumn | fall
Wohnung | flat | apartment
U-Bahn | underground (London) | subway
Kekse | biscuits | cookies
Hose | trousers | pants
Farbe | colour | color
Mitte | centre | center`);

/* ================= Musik ================= */
K = 'Musik'; U = 'Tafelbilder';
F(K, U, 'songaufbau', 'kette', 'Aufbau eines Popsongs', `
Intro | Einleitung, oft ohne Gesang
Strophe | erzählt, Text wechselt
Pre-Chorus | führt zum Refrain hin
Refrain | gleicher Text, Ohrwurm
Bridge | neuer Teil, Abwechslung
Outro | Schluss, wird oft leiser`);
F(K, U, 'blues', 'tabelle', 'Bluesschema mit 12 Takten (in C)', `
Zeile | Takt 1 | Takt 2 | Takt 3 | Takt 4
Takte 1 bis 4 | C | C | C | C
Takte 5 bis 8 | F | F | C | C
Takte 9 bis 12 | G | F | C | C (oder G)
Unten: Stufen: C = Tonika (I), F = Subdominante (IV), G = Dominante (V)`);
F(K, U, 'dynamik', 'tabelle', 'Lautstärke (Dynamik)', `
Zeichen | Italienisch | Bedeutung
pp | pianissimo | sehr leise
p | piano | leise
mp | mezzopiano | mittelleise
mf | mezzoforte | mittellaut
f | forte | laut
ff | fortissimo | sehr laut
crescendo | cresc. oder Gabel < | lauter werden
decrescendo | decresc. oder Gabel > | leiser werden`);
F(K, U, 'intervalle', 'tabelle', 'Intervalle (von c aus)', `
Intervall | Töne | Abstand in Halbtönen
Prime | c – c | 0
Große Sekunde | c – d | 2
Große Terz | c – e | 4
Quarte | c – f | 5
Quinte | c – g | 7
Große Sexte | c – a | 9
Große Septime | c – h | 11
Oktave | c – c’ | 12`);
F(K, U, 'durmoll', 'tabelle', 'Dur und Moll', `
Merkmal | Dur | Moll
Klang | wirkt oft hell | wirkt oft dunkel
Dreiklang | große Terz unten, kleine Terz oben | kleine Terz unten, große Terz oben
Beispiel | C-Dur: c – e – g | c-Moll: c – es – g
Halbtonschritte der Tonleiter | zwischen 3./4. und 7./8. Ton | zwischen 2./3. und 5./6. Ton (natürlich)`);
F(K, U, 'musikepochen', 'zeit', 'Epochen der Musik (ungefähr)', `
1600–1750 | Barock: Bach, Vivaldi, Händel
1730–1820 | Klassik: Mozart, Haydn, Beethoven
1800–1900 | Romantik: Schubert, Clara Schumann
ab 1900 | Neue Musik: Schönberg, Strawinsky
ab 1920 | Blues und Jazz: Armstrong
ab 1955 | Rock und Pop: Elvis, Beatles`);
F(K, U, 'musikhoeren', 'stern', 'Musik beschreiben', `
Mitte: Hörbeispiel
Tempo | langsam, mittel, schnell
Lautstärke | leise, laut, wechselnd
Instrumente | Streicher, Bläser, Schlagzeug, Stimme
Melodie | steigt, fällt, springt
Rhythmus | gleichmäßig, betont, synkopisch
Wirkung | ruhig, fröhlich, bedrohlich`);
F(K, U, 'formen', 'tabelle', 'Musikalische Formen', `
Form | Aufbau | Merkmal
Liedform | A B A | Anfang kehrt wieder
Rondo | A B A C A | Thema A kommt immer zurück
Variation | A A1 A2 A3 | Thema wird verändert
Kanon | Stimmen setzen nacheinander ein | alle singen dieselbe Melodie
Strophenlied | A A A | gleiche Melodie, neuer Text`);

/* ================= Kunst ================= */
K = 'Kunst';
F(K, U, 'kunstepochen', 'zeit', 'Kunststile (Beginn ungefähr)', `
um 1420 | Renaissance: Leonardo da Vinci, Dürer
um 1600 | Barock: Rembrandt, Rubens
um 1870 | Impressionismus: Monet
um 1905 | Expressionismus: Kirchner, Münter
um 1907 | Kubismus: Picasso, Braque
um 1924 | Surrealismus: Dalí, Magritte
um 1955 | Pop-Art: Warhol, Lichtenstein`);
F(K, U, 'raummittel', 'tabelle', 'So entsteht Raum im Bild', `
Mittel | So geht es
Überschneidung | Vorderes verdeckt Hinteres
Größe | nah groß, fern klein
Höhe im Bild | nah unten, fern weiter oben
Farbe | vorn kräftig und warm, hinten blass und bläulich
Schärfe | vorn genau, hinten verschwommen
Fluchtpunkt | Linien laufen auf einen Punkt zu
Licht und Schatten | Körper wirken plastisch`);
F(K, U, 'kontraste', 'tabelle', 'Farbkontraste', `
Kontrast | Merkmal | Beispiel
Hell-Dunkel | große Unterschiede in der Helligkeit | Gelb und Violett
Kalt-Warm | Temperatur der Farben | Blau und Orange
Komplementär | gegenüber im Farbkreis | Rot und Grün
Qualität | leuchtend neben trüb | reines Rot neben Graurot
Quantität | große neben kleiner Fläche | kleiner roter Punkt auf Grün`);
F(K, U, 'drucktechniken', 'tabelle', 'Drucktechniken', `
Technik | Was druckt? | Beispiel
Hochdruck | erhabene Teile | Linolschnitt, Stempel, Holzschnitt
Tiefdruck | vertiefte Linien | Radierung, Kupferstich
Flachdruck | eine Ebene, Fett und Wasser stoßen sich ab | Lithografie
Durchdruck | Farbe geht durch ein Sieb | Siebdruck, Schablone`);
F(K, U, 'grafik', 'vier', 'Mittel der Zeichnung', `
Punkt | dicht oder locker, klein oder groß
Linie | dünn, dick, gerade, geschwungen
Fläche | Schraffur, Kreuzschraffur, Muster
Hell und Dunkel | Druck des Stifts, Härte, Verwischen`);
F(K, U, 'plakat', 'stern', 'Ein gutes Plakat', `
Mitte: Plakat
Blickfang | ein großes Bild oder Wort
Schrift | groß, höchstens zwei Schriftarten
Farbe | wenige Farben, starker Kontrast
Text | kurz: Was, wann, wo?
Aufbau | Freiraum lassen, klare Ordnung
Fernwirkung | aus fünf Metern lesbar`);

/* ================= Sport ================= */
K = 'Sport';
F(K, U, 'aufwaermen', 'kette', 'Aufwärmen in vier Schritten', `
Puls erhöhen | locker laufen, Fangspiel
Gelenke bewegen | Arme und Hüfte kreisen
Dehnen und Aktivieren | dynamisch, kurze Kraftübungen
Sportart vorbereiten | passende Bewegungen, langsam schneller werden
Unten: Dauer: ungefähr 10 bis 15 Minuten`);
F(K, U, 'kondition', 'stern', 'Motorische Fähigkeiten', `
Mitte: Fitness
Ausdauer | lange laufen, schwimmen, Rad fahren
Kraft | springen, stützen, werfen
Schnelligkeit | sprinten, schnell reagieren
Beweglichkeit | dehnen, turnen
Koordination | Gleichgewicht, Rhythmus, Orientierung`);
F(K, U, 'puls', 'tabelle', 'Puls und Belastung', `
Situation | Puls je Minute (ungefähr) | Gefühl
Ruhe | 60 bis 90 | entspannt
Lockeres Laufen | 130 bis 150 | Reden ist möglich
Schnelles Laufen | 160 bis 180 | nur einzelne Wörter
Sprint | über 180 | außer Atem
Unten: Puls 15 Sekunden zählen, dann mal 4 rechnen.`);
F(K, U, 'pech', 'tabelle', 'Erste Hilfe bei Sportverletzungen: PECH', `
Buchstabe | Maßnahme | Wirkung
P | Pause: Sport sofort beenden | keine weitere Verletzung
E | Eis: kühlen, Tuch dazwischen | weniger Schmerz und Schwellung
C | Compression: elastischer Verband | bremst die Schwellung
H | Hochlagern | Blut fließt leichter zurück
Unten: Bei starken Schmerzen, Fehlstellung oder Bewusstlosigkeit: Notruf 112.`);
F(K, U, 'fairplay', 'saeulen', 'Fair spielen', `
Mitte: Fairplay
Regeln | einhalten, auch ohne Schiedsrichter
Respekt | Gegner und Team achten
Hilfe | Verletzten aufhelfen, Schwächere einbeziehen
Haltung | gewinnen und verlieren können
Unten: Die Entscheidung der Schiedsrichterin oder des Schiedsrichters gilt.`);
F(K, U, 'sportspiele', 'tabelle', 'Ballspiele im Vergleich (Halle und Feld)', `
Spiel | Spieler je Team | Spielzeit (Erwachsene) | Tor oder Punkt
Fußball | 11 | 2 × 45 Minuten | Tor zählt 1
Handball | 7 | 2 × 30 Minuten | Tor zählt 1
Basketball | 5 | 4 × 10 Minuten | 1, 2 oder 3 Punkte
Volleyball | 6 | 3 Gewinnsätze | Satz bis 25, Entscheidungssatz bis 15`);
F(K, U, 'technikanalyse', 'kette', 'Bewegung in Phasen: Weitsprung', `
Anlauf | steigern bis zur höchsten Geschwindigkeit
Absprung | mit einem Bein vom Balken, Knie hoch
Flug | Körper strecken, Arme nach oben
Landung | Beine vor, Knie beugen, nach vorn fallen`);

/* ================= Hauswirtschaft ================= */
K = 'Hauswirtschaft'; U = 'Küche und Arbeit';
F(K, U, 'hygiene', 'spalten', 'Hygiene in der Küche', `
Person | Hände gründlich waschen; Haare zusammenbinden; Schmuck ablegen; saubere Schürze; Wunden abdecken
Lebensmittel | Obst und Gemüse waschen; Rohes und Gegartes trennen; Kühlkette einhalten; Geflügel ganz durchgaren
Arbeitsplatz | Bretter heiß spülen; Tücher häufig wechseln; Abfall sofort entsorgen; Flächen reinigen`);
F(K, U, 'kuechensicherheit', 'tabelle', 'Unfälle in der Küche vermeiden', `
Gefahr | Vorbeugen | Erste Hilfe
Schnitt | Krallengriff, scharfes Messer, Brett auf feuchtem Tuch | Pflaster oder Verband
Verbrennung | Topflappen, Stiele nach innen drehen | kurz mit handwarmem bis kühlem Wasser kühlen
Fettbrand | Fett nie allein lassen | Deckel auflegen, Herd aus, niemals Wasser
Sturz | Verschüttetes sofort aufwischen | ruhig lagern, Hilfe holen
Strom | keine nassen Hände, Stecker ziehen | Strom abschalten, 112`);
F(K, U, 'garverfahren', 'tabelle', 'Garverfahren', `
Verfahren | So geht es | Temperatur | Beispiel
Kochen | in viel Wasser | rund 100 °C | Nudeln
Dünsten | im eigenen Saft, wenig Fett und Wasser | knapp 100 °C | Gemüse
Dämpfen | über Wasserdampf | rund 100 °C | Kartoffeln, Fisch
Braten | in der Pfanne mit wenig Fett | 140 bis 200 °C | Schnitzel
Backen | heiße Luft im Ofen | 150 bis 250 °C | Brot, Kuchen
Frittieren | schwimmend in Fett | höchstens 175 °C | Pommes`);
F(K, U, 'arbeitsplan', 'tabelle', 'Arbeitsplan: Nudeln mit Tomatensoße', `
Zeit | Person 1 | Person 2
10:00 | Arbeitsplatz vorbereiten | Zutaten abwiegen
10:05 | Wasser aufsetzen | Zwiebeln und Knoblauch schneiden
10:15 | Nudeln kochen | Zwiebeln dünsten, Tomaten dazugeben
10:25 | Nudeln abgießen | Soße abschmecken
10:30 | Tisch decken | anrichten
10:50 | abwaschen | abtrocknen, Herd reinigen`);
F(K, U, 'masse', 'tabelle', 'Maße und Abkürzungen im Rezept', `
Abkürzung | Bedeutung | Menge (ungefähr)
TL | Teelöffel | 5 ml
EL | Esslöffel | 15 ml, etwa 10 g Mehl
Pr. | Prise | zwischen zwei Fingern
Msp. | Messerspitze | Menge auf der Messerspitze
1 Tasse | Tasse | 125 bis 150 ml
1/8 l | ein Achtelliter | 125 ml`);
F(K, U, 'tischdecken', 'liste', 'Den Tisch decken', `
Teller | eine Daumenbreite vom Rand
Gabel | links
Messer | rechts, Schneide zum Teller
Suppenlöffel | rechts neben dem Messer
Dessertlöffel | über dem Teller
Glas | rechts oben, über der Messerspitze
Serviette | links neben der Gabel oder auf dem Teller`);
U = 'Ernährung und Gesundheit';
F(K, U, 'ernaehrungspyramide', 'pyramide', 'Ernährungspyramide', `
Extras | 1 Portion: Süßes, Chips, Limonade
Fette und Öle | 2 Portionen: Öl, Butter, Margarine
Milch, Fleisch, Fisch, Ei | 3 Portionen Milchprodukte, 1 Portion Fleisch, Fisch, Ei oder Hülsenfrüchte
Brot, Getreide, Beilagen | 4 Portionen, am besten Vollkorn
Gemüse, Salat, Obst | 5 Portionen: 3 Gemüse, 2 Obst
Getränke | 6 Portionen: Wasser, ungesüßter Tee
Unten: Modell für einen Tag. Eine Portion passt ungefähr in die eigene Hand.`);
F(K, U, 'naehrstoffehw', 'tabelle', 'Inhaltsstoffe unserer Lebensmittel', `
Stoff | Aufgabe | Enthalten in
Kohlenhydrate | Energie | Brot, Reis, Kartoffeln
Eiweiß | Aufbau von Muskeln und Zellen | Quark, Linsen, Fisch
Fett | Energie, hilft Vitamine aufzunehmen | Rapsöl, Nüsse, Butter
Vitamine | schützen und regeln | Obst, Gemüse
Mineralstoffe | Knochen, Blut, Nerven | Milch, Vollkorn, Mineralwasser
Ballaststoffe | Verdauung, machen satt | Vollkorn, Hülsenfrüchte
Wasser | Transport, Temperatur | Getränke, Gurke, Melone`);
F(K, U, 'etikett', 'stern', 'Was steht auf der Verpackung?', `
Mitte: Etikett
Zutatenliste | größte Menge steht zuerst
Allergene | hervorgehoben, zum Beispiel Milch, Nüsse
Datum | mindestens haltbar bis / zu verbrauchen bis
Nährwerte | Energie, Fett, Zucker, Salz je 100 g
Füllmenge | Gewicht oder Volumen
Hersteller | Name und Anschrift`);
F(K, U, 'mhd', 'tabelle', 'Mindesthaltbar oder verbrauchen?', `
Merkmal | Mindestens haltbar bis | Zu verbrauchen bis
Bedeutung | bis dahin garantiert der Hersteller die Qualität | danach nicht mehr essen
Nach dem Datum | sehen, riechen, schmecken: oft noch gut | wegwerfen, Gefahr durch Keime
Beispiel | Joghurt, Nudeln, Käse | Hackfleisch, frisches Geflügel`);
U = 'Einkauf, Vorrat und Haushalt';
F(K, U, 'konservieren', 'tabelle', 'Lebensmittel haltbar machen', `
Verfahren | Prinzip | Beispiel
Kühlen | Keime vermehren sich langsamer | Milch, Wurst
Einfrieren | Wasser ist gefroren, Keime ruhen | Beeren, Brot
Trocknen | Wasser fehlt | Apfelringe, Kräuter
Einkochen | Hitze tötet Keime, Glas ist luftdicht | Kirschen, Bohnen
Einlegen | Säure, Salz oder Zucker hemmt Keime | Gurken, Marmelade
Räuchern | Rauch und Wasserverlust | Schinken, Fisch`);
F(K, U, 'kuehlschrank', 'pyramide', 'Was gehört wohin im Kühlschrank?', `
Oben | rund 8 °C: Käse, Marmelade, zubereitete Speisen
Mitte | rund 5 °C: Joghurt, Quark, Milch
Unten | rund 2 bis 3 °C: Fleisch, Fisch
Gemüsefach | rund 8 bis 10 °C: Salat, Möhren, Äpfel
Unten: In die Tür: Getränke, Eier, Butter. Nicht hinein: Tomaten, Bananen, Kartoffeln.`);
F(K, U, 'siegel', 'tabelle', 'Siegel beim Einkauf', `
Siegel | Bedeutung
EU-Bio-Logo | ökologische Landwirtschaft, mindestens 95 % Bio-Zutaten
Fairtrade | Mindestpreise und bessere Arbeitsbedingungen
MSC | Fisch aus zertifizierter Fischerei
Tierhaltung 1 bis 5 | Haltungsform der Tiere, 5 = Bio
Blauer Engel | umweltfreundliches Produkt, zum Beispiel Papier
Regionalfenster | Herkunft und Ort der Verarbeitung`);
F(K, U, 'reste', 'kreis', 'Weniger Lebensmittel wegwerfen', `
Mitte: Nichts verschwenden
Planen | Wochenplan und Einkaufszettel
Einkaufen | nur nötige Mengen, nicht hungrig
Lagern | Altes nach vorn, richtig kühlen
Kochen | passende Portionen
Reste verwerten | Auflauf, Suppe, einfrieren`);
F(K, U, 'waesche', 'tabelle', 'Wäsche richtig pflegen', `
Schritt | Wichtig
Sortieren | nach Farbe, Material und Temperatur
Etikett lesen | Waschbottich: waschen, Bügeleisen: bügeln
Temperatur | Buntes 30 bis 40 °C, Handtücher 60 °C
Dosieren | nach Wasserhärte und Verschmutzung
Trocknen | an der Luft spart Strom`);
F(K, U, 'budget', 'spalten', 'Haushaltsbudget planen', `
Feste Ausgaben | Miete; Strom und Heizung; Versicherungen; Handy
Veränderliche Ausgaben | Lebensmittel; Kleidung; Freizeit; Geschenke
Rücklagen | Reparaturen; Urlaub; Notfall
Unten: Einnahmen − Ausgaben = Rest zum Sparen`);
})();
