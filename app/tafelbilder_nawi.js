// Tafel-App 2 – 🧩 Tafelbilder für NaWi (Biologie, Chemie, Physik), Technik und Informatik – Kerncurricula Oberschule Niedersachsen.
// Versuche und Bilder dazu liegen im Digitalen Labor; hier geht es um das Ordnen an der Tafel. Schreibweise: tafelbilder.js
'use strict';
(function () {
const F = T.tafelbildDazu;
let K = 'NaWi', U = 'Forschen und Versuche';
F(K, U, 'erkenntnisweg', 'kreis', 'So arbeiten Naturwissenschaften', `
Mitte: Erkenntnisweg
Frage | Was wollen wir herausfinden?
Vermutung | Was erwarten wir?
Versuch | planen, nur eine Sache verändern
Beobachtung | sehen, hören, riechen, messen
Auswertung | Vermutung bestätigt oder widerlegt?`);
F(K, U, 'versuchstafel', 'liste', 'Versuch: Löst sich Zucker in warmem Wasser schneller?', `
Vermutung | Im warmen Wasser geht es schneller.
Material | 2 Bechergläser, Wasser 20 °C und 60 °C, 2 Zuckerwürfel, Stoppuhr
Aufbau und Durchführung | gleiche Wassermenge, gleiche Zuckermenge, Zeit stoppen
Beobachtung | Im warmen Wasser ist der Würfel deutlich früher verschwunden.
Erklärung | Warme Teilchen bewegen sich schneller und trennen den Zucker schneller.`);
F(K, U, 'modell', 'tabelle', 'Modell und Wirklichkeit', `
Modell | Zeigt gut | Zeigt nicht
Globus | Form der Erde, Lage der Kontinente | wahre Größe, Atmosphäre
Teilchenmodell | Abstand und Bewegung der Teilchen | Aufbau und Aussehen der Teilchen
Skelett aus Kunststoff | Form und Lage der Knochen | Muskeln, Blut, lebendes Gewebe`);
U = 'Biologie';
F(K, U, 'lebendig', 'stern', 'Kennzeichen des Lebendigen', `
Mitte: Lebewesen
Bewegung | laufen, fliegen; Blüte dreht sich zum Licht
Reizbarkeit | auf Licht, Schall oder Berührung reagieren
Stoffwechsel | Nahrung und Gase aufnehmen, Stoffe abgeben
Wachstum | größer werden, sich entwickeln
Fortpflanzung | Nachkommen, Samen
Aufbau aus Zellen | eine Zelle oder viele Zellen`);
F(K, U, 'wirbeltiere', 'tabelle', 'Die fünf Wirbeltierklassen', `
Klasse | Haut | Atmung | Fortpflanzung | Temperatur
Säugetiere | Haare | Lunge | lebend, säugen Junge | gleichwarm
Vögel | Federn | Lunge | Eier mit Kalkschale | gleichwarm
Kriechtiere | Hornschuppen | Lunge | Eier mit weicher Schale | wechselwarm
Lurche | feucht, nackt | Kiemen, später Lunge und Haut | Laich im Wasser | wechselwarm
Fische | Schuppen, Schleim | Kiemen | Laich im Wasser | wechselwarm
Unten: Es gibt Ausnahmen: Das Schnabeltier ist ein Säugetier und legt Eier.`);
F(K, U, 'winter', 'tabelle', 'Tiere im Winter', `
Strategie | Was passiert im Körper? | Beispiele
Winterschlaf | Temperatur und Herzschlag sinken stark | Igel, Fledermaus, Murmeltier
Winterruhe | schläft viel, wacht zum Fressen auf | Eichhörnchen, Dachs
Winterstarre | starr, Temperatur wie die Umgebung | Frosch, Eidechse
Aktiv bleiben | Winterfell, Fettpolster | Reh, Fuchs, Hase
Wegziehen | Flug in wärmere Gebiete | Storch, Schwalbe`);
F(K, U, 'wolfhund', 'tabelle', 'Wolf und Hund', `
Merkmal | Wolf (Wildform) | Hund (Haustier)
Zusammenleben | Rudel, meist Familie | Mensch ersetzt das Rudel
Nahrung | jagt Wildtiere | Futter vom Menschen
Aussehen | grau-braun, ähnlich groß | sehr viele Rassen
Bedürfnisse | großes Revier, viel Bewegung | Auslauf, Kontakt, Beschäftigung
Entstehung | Auslese durch die Natur | Zucht durch den Menschen`);
F(K, U, 'pflanzenorgane', 'liste', 'Organe der Blütenpflanze und ihre Aufgaben', `
Blüte | Fortpflanzung, lockt Insekten an
Blatt | Fotosynthese, gibt Wasserdampf ab
Sprossachse (Stängel) | trägt Blätter und Blüten, leitet Wasser und Nährstoffe
Wurzel | hält die Pflanze fest, nimmt Wasser und Mineralstoffe auf`);
F(K, U, 'bluetefrucht', 'kreis', 'Von der Blüte zur neuen Pflanze', `
Mitte: Fortpflanzung
Bestäubung | Pollen gelangt auf die Narbe
Befruchtung | Kern aus dem Pollen verschmilzt mit der Eizelle
Frucht und Samen | Fruchtknoten wird zur Frucht
Verbreitung | durch Wind, Tiere, Wasser oder Schleudern
Keimung | mit Wasser, Luft und passender Wärme`);
F(K, U, 'zelleorganismus', 'treppe', 'Von der Zelle zum Organismus', `
Zelle | Muskelzelle
Gewebe | Muskelgewebe
Organ | Herz
Organsystem | Herz-Kreislauf-System
Organismus | Mensch`);
F(K, U, 'zellvergleich', 'tabelle', 'Pflanzenzelle und Tierzelle', `
Bestandteil | Pflanzenzelle | Tierzelle | Aufgabe
Zellkern | ja | ja | steuert, enthält Erbanlagen
Zellplasma | ja | ja | Raum für Stoffwechsel
Zellmembran | ja | ja | grenzt ab, lässt Stoffe durch
Zellwand | ja | nein | Festigkeit
Chloroplasten | in grünen Teilen | nein | Fotosynthese
Große Vakuole | ja | nein | speichert Zellsaft`);
F(K, U, 'verdauung', 'kette', 'Der Weg der Nahrung', `
Mund | zerkleinern; Speichel beginnt mit dem Abbau von Stärke
Speiseröhre | Muskeln schieben den Brei weiter
Magen | Säure tötet Keime; Abbau von Eiweiß beginnt
Dünndarm | Enzyme aus der Bauchspeicheldrüse, Galle hilft bei Fett; Nährstoffe gehen ins Blut
Dickdarm | entzieht Wasser
Enddarm und After | sammelt und scheidet Unverdauliches aus`);
F(K, U, 'naehrstoffe', 'tabelle', 'Nährstoffe', `
Nährstoff | Aufgabe | Enthalten in
Kohlenhydrate | schnelle Energie | Brot, Nudeln, Kartoffeln, Zucker
Fette | Energiespeicher, Schutz | Öl, Butter, Nüsse
Eiweiße | Baustoff für Muskeln und Zellen | Fisch, Ei, Quark, Linsen
Unten: Dazu kommen Vitamine, Mineralstoffe, Ballaststoffe und Wasser. Sie liefern keine oder kaum Energie.`);
F(K, U, 'blutkreislauf', 'kreis', 'Der doppelte Blutkreislauf', `
Mitte: Blutkreislauf
Linke Herzhälfte | pumpt sauerstoffreiches Blut in den Körper
Körperarterien | führen das Blut vom Herzen weg
Körperzellen | nehmen Sauerstoff auf, geben CO₂ ab
Rechte Herzhälfte | pumpt sauerstoffarmes Blut zur Lunge
Lungenarterien | führen sauerstoffarmes Blut
Lunge | gibt CO₂ ab, nimmt Sauerstoff auf`);
F(K, U, 'blut', 'tabelle', 'Bestandteile des Blutes', `
Bestandteil | Aufgabe
Rote Blutzellen | transportieren Sauerstoff
Weiße Blutzellen | wehren Krankheitserreger ab
Blutplättchen | helfen beim Wundverschluss
Blutplasma | transportiert Nährstoffe, Abfallstoffe, Hormone und Wärme`);
F(K, U, 'oekosystem', 'spalten', 'Ökosystem Wald', `
Mitte: Ökosystem
Unbelebte Umwelt (abiotische Faktoren) | Licht; Temperatur; Wasser; Boden; Wind
Lebewesen (biotische Faktoren) | Pflanzen: Buche, Moos; Tiere: Reh, Specht, Ameise; Pilze und Bakterien; Menschen
Unten: Alles wirkt aufeinander: Große Bäume lassen wenig Licht durch, deshalb wachsen unten Schattenpflanzen.`);
F(K, U, 'stoffkreislauf', 'kreis', 'Kreislauf der Stoffe im Ökosystem', `
Mitte: Stoffkreislauf
Produzenten | grüne Pflanzen stellen Nährstoffe her
Konsumenten | Tiere fressen Pflanzen oder andere Tiere
Destruenten | Pilze und Bakterien zersetzen tote Reste
Mineralstoffe | gelangen in den Boden und in die Wurzeln
Unten: Die Energie läuft nicht im Kreis: Bei jeder Stufe geht ein großer Teil als Wärme verloren.`);
F(K, U, 'reizreaktion', 'kette', 'Vom Reiz zur Reaktion (Ball fangen)', `
Reiz | Licht vom Ball
Sinnesorgan | Auge nimmt den Reiz auf
Sinnesnerv | leitet die Erregung zum Gehirn
Gehirn | erkennt den Ball und entscheidet
Bewegungsnerv | leitet den Befehl zum Muskel
Reaktion | Armmuskeln bewegen die Hände zum Ball`);
F(K, U, 'blutzucker', 'kreis', 'Regelung des Blutzuckers', `
Mitte: Blutzucker im Gleichgewicht
Nach dem Essen | Blutzucker steigt
Insulin | kommt aus der Bauchspeicheldrüse
Zucker wird gespeichert | Leber und Muskeln nehmen ihn auf
Einige Stunden später | Blutzucker sinkt
Glukagon | kommt aus der Bauchspeicheldrüse
Zucker wird freigesetzt | Leber gibt ihn ins Blut ab`);
F(K, U, 'immun', 'kette', 'So wehrt sich der Körper', `
Eindringen | Krankheitserreger überwinden Haut oder Schleimhaut
Fresszellen | nehmen Erreger auf und schlagen Alarm
Abwehrzellen | erkennen die Antigene des Erregers
Antikörper | passen wie ein Schlüssel ins Schloss und verklumpen Erreger
Gesund werden | Fresszellen beseitigen die Reste
Gedächtniszellen | reagieren beim nächsten Mal viel schneller`);
F(K, U, 'mitosemeiose', 'tabelle', 'Mitose und Meiose', `
Merkmal | Mitose | Meiose
Wo? | Körperzellen | Hoden und Eierstöcke
Teilungen | eine | zwei
Ergebnis | 2 Zellen | bis zu 4 Keimzellen
Chromosomen | 46, wie vorher | 23, halber Satz
Erbgut | gleich | neu gemischt
Bedeutung | Wachstum und Erneuerung | Fortpflanzung`);
F(K, U, 'erbgut', 'pyramide', 'Wo steckt das Erbgut? Vom Gen zur Zelle', `
Gen | Abschnitt der DNA mit einer Bauanleitung
DNA | langer Faden, geformt wie eine verdrehte Leiter
Chromosom | aufgewickelte DNA, 46 in jeder Körperzelle
Zellkern | enthält die Chromosomen
Zelle | kleinster Baustein des Körpers`);
F(K, U, 'evolution', 'kette', 'Evolution: Wie sich Arten verändern', `
Vielfalt | Mutation und Neukombination erzeugen Unterschiede
Überschuss | Es gibt mehr Nachkommen, als überleben können
Auslese (Selektion) | Gut angepasste Lebewesen überleben häufiger
Vererbung | Günstige Merkmale gehen an die Nachkommen
Neue Art | nach sehr langer Zeit, oft durch räumliche Trennung`);
F(K, U, 'homolog', 'tabelle', 'Homologe und analoge Organe', `
Merkmal | Homolog | Analog
Bauplan | gleich | verschieden
Funktion | oft verschieden | gleich
Herkunft | gemeinsame Vorfahren | keine gemeinsame Herkunft
Beispiel | Arm des Menschen, Flosse des Wals | Flügel von Vogel und Insekt`);
F(K, U, 'pubertaet', 'spalten', 'Veränderungen in der Pubertät', `
Mädchen | Brüste wachsen; erste Regelblutung; Becken wird breiter
Beide | Schambehaarung; Körper wächst schnell; Haut wird fettiger; Gefühle schwanken
Jungen | Stimmbruch; Bartwuchs; erster Samenerguss
Unten: Beginn und Tempo sind bei jedem Menschen anders.`);
F(K, U, 'verhuetung', 'tabelle', 'Verhütungsmittel im Überblick', `
Mittel | Wirkung | Schutz vor Infektionen
Kondom | Samenzellen gelangen nicht in die Scheide | ja
Pille | Hormone verhindern den Eisprung | nein
Spirale | verhindert Befruchtung oder Einnistung | nein
Pille danach | Notfall: verschiebt den Eisprung | nein
Unten: Beratung: Frauenarztpraxis, Hausarztpraxis und Beratungsstellen, auch vertraulich.`);
U = 'Chemie';
F(K, U, 'stoffsteckbrief', 'liste', 'Stoffsteckbrief: Kupfer', `
Farbe und Glanz | rötlich, metallisch glänzend
Zustand bei 20 °C | fest
Schmelztemperatur | 1 085 °C
Dichte | 8,96 g/cm³
Leitfähigkeit | leitet Strom und Wärme sehr gut
Magnetisch? | nein
Verwendung | Kabel, Rohre, Münzen`);
F(K, U, 'gemische', 'tabelle', 'Reinstoffe und Gemische', `
Art | Merkmal | Beispiele
Reinstoff | nur ein Stoff, feste Schmelz- und Siedetemperatur | Zucker, Eisen, destilliertes Wasser
Homogenes Gemisch | Bestandteile auch mit Mikroskop nicht sichtbar | Salzwasser, Luft, Messing
Heterogenes Gemisch | Bestandteile sichtbar, oft erst mit Mikroskop | Müsli, Milch, Granit, Rauch`);
F(K, U, 'trennverfahren', 'tabelle', 'Trennverfahren', `
Verfahren | Genutzte Eigenschaft | Beispiel
Auslesen | Aussehen | Müll sortieren
Sieben, Filtrieren | Größe der Teilchen | Sand aus Wasser, Kaffeefilter
Magnettrennen | Magnetismus | Eisen aus Schrott
Eindampfen | verschiedene Siedetemperaturen | Salz aus Meerwasser
Destillieren | verschiedene Siedetemperaturen | Trinkwasser aus Salzwasser
Extrahieren | Löslichkeit | Tee kochen
Chromatografie | Haften und Löslichkeit | Farben im Filzstift`);
F(K, U, 'verbrennung', 'tabelle', 'Feuer: Bedingungen und Löschen', `
Feuer braucht | Beispiel | So löscht man
Brennbaren Stoff | Holz, Papier, Benzin | Brennstoff entfernen
Sauerstoff | aus der Luft | ersticken: Löschdecke, Deckel, Schaum
Zündtemperatur | Streichholz, Funke | abkühlen mit Wasser
Unten: Brennendes Fett niemals mit Wasser löschen! Fein zerteilte Stoffe brennen schneller als große Stücke.`);
F(K, U, 'nachweise', 'tabelle', 'Nachweisreaktionen', `
Stoff | Probe | Beobachtung
Sauerstoff | Glimmspanprobe | glimmender Span flammt auf
Kohlenstoffdioxid | Kalkwasserprobe | Kalkwasser wird trüb
Wasserstoff | Knallgasprobe | Knall oder Pfeifen
Wasser | weißes Kupfersulfat | färbt sich blau
Stärke | Iodlösung | färbt sich blauschwarz`);
F(K, U, 'reaktion', 'folgen', 'Chemische Reaktion: Eisen und Schwefel', `
Links: Ausgangsstoffe
Rechts: Produkt
Eisen | grau, magnetisch
Schwefel | gelb, nicht magnetisch
Mitte: Reaktion mit Abgabe von Wärme
Eisensulfid | dunkel, spröde, neuer Stoff mit neuen Eigenschaften
Unten: Kennzeichen: Es entsteht ein neuer Stoff und Energie wird umgesetzt. Die Masse bleibt insgesamt gleich.`);
F(K, U, 'gleichung', 'kette', 'Reaktionsgleichung aufstellen (Magnesium verbrennt)', `
Wortgleichung | Magnesium + Sauerstoff → Magnesiumoxid
Formeln einsetzen | Mg + O₂ → MgO
Sauerstoff ausgleichen | Mg + O₂ → 2 MgO
Magnesium ausgleichen | 2 Mg + O₂ → 2 MgO
Prüfen | links und rechts: je 2 Mg und 2 O
Unten: Nur Zahlen vor den Formeln ändern, niemals die kleinen Zahlen in der Formel.`);
F(K, U, 'exoendo', 'tabelle', 'Exotherme und endotherme Reaktionen', `
Merkmal | Exotherm | Endotherm
Energie | wird abgegeben | wird aufgenommen
Produkte haben | weniger Energie als vorher | mehr Energie als vorher
Beispiel | Verbrennung, Handwärmer | Backpulver erhitzen, Fotosynthese
Unten: Auch viele exotherme Reaktionen brauchen zum Start Aktivierungsenergie.`);
F(K, U, 'atommodelle', 'zeit', 'Atommodelle im Wandel', `
um 1808: Dalton | Atome sind kleinste, unteilbare Kugeln
1904: Thomson | positive Kugel mit eingebetteten Elektronen
1911: Rutherford | winziger positiver Kern, große leere Hülle
1913: Bohr | Elektronen auf festen Bahnen (Schalen)`);
F(K, U, 'atombau', 'tabelle', 'Bausteine des Atoms', `
Teilchen | Ort | Ladung | Masse
Proton | Kern | positiv | etwa 1 u
Neutron | Kern | keine | etwa 1 u
Elektron | Hülle | negativ | fast 0 (rund 1/2000 u)
Unten: Im Atom ist die Zahl der Protonen und Elektronen gleich.`);
F(K, U, 'pselesen', 'liste', 'Periodensystem lesen: Natrium', `
Symbol | Na
Ordnungszahl 11 | 11 Protonen und 11 Elektronen
Atommasse 23 u | 11 Protonen + 12 Neutronen
Hauptgruppe I | 1 Außenelektron
Periode 3 | 3 Schalen mit Elektronen
Metall oder Nichtmetall? | Metall, steht links im Periodensystem`);
F(K, U, 'elementfamilien', 'tabelle', 'Elementfamilien', `
Familie | Außenelektronen | Eigenschaften | Beispiele
Alkalimetalle (I) | 1 | weich, reagieren heftig mit Wasser | Li, Na, K
Erdalkalimetalle (II) | 2 | fester, weniger heftig | Mg, Ca
Halogene (VII) | 7 | reagieren stark, bilden Salze | F, Cl, Br, I
Edelgase (VIII) | 8 (Helium 2) | reagieren fast gar nicht | He, Ne, Ar`);
F(K, U, 'bindungen', 'tabelle', 'Bindungsarten', `
Merkmal | Ionenbindung | Atombindung | Metallbindung
Partner | Metall und Nichtmetall | Nichtmetalle | Metalle
Elektronen | werden übertragen | werden geteilt | frei beweglich
Beispiel | Kochsalz NaCl | Wasser H₂O | Kupfer Cu
Typisch | hoher Schmelzpunkt, Kristall | oft gasförmig oder flüssig | leitet Strom, verformbar`);
F(K, U, 'redox', 'tabelle', 'Oxidation und Reduktion', `
Vorgang | Sauerstoff | Elektronen | Beispiel
Oxidation | wird aufgenommen | werden abgegeben | Magnesium verbrennt
Reduktion | wird abgegeben | werden aufgenommen | Kupferoxid wird zu Kupfer
Redoxreaktion | wechselt den Partner | wechseln den Partner | Eisen aus Eisenerz im Hochofen`);
F(K, U, 'saeurebase', 'tabelle', 'Saure und alkalische Lösungen', `
Merkmal | Saure Lösung | Alkalische Lösung (Lauge)
Teilchen | H₃O⁺-Ionen (kurz H⁺) | OH⁻-Ionen
pH-Wert | kleiner als 7 | größer als 7
Universalindikator | rot bis gelb | blau bis violett
Beispiele | Essig, Zitronensaft, Magensäure | Seifenlauge, Abflussreiniger
Unten: Neutralisation: Saure und alkalische Lösung reagieren zu Wasser und Salz. Neutral bedeutet pH 7.`);
F(K, U, 'phwerte', 'tabelle', 'pH-Werte im Alltag (ungefähr)', `
pH-Wert | Bereich | Beispiel
1 bis 2 | stark sauer | Magensäure, Batteriesäure noch darunter
2 bis 3 | sauer | Zitronensaft, Cola, Essig
5 bis 6 | schwach sauer | Haut, Mineralwasser, Kaffee
7 | neutral | reines Wasser
8 bis 9 | schwach alkalisch | Meerwasser, Natronlösung
13 bis 14 | stark alkalisch | Abflussreiniger`);
F(K, U, 'kohlenstoff', 'kreis', 'Kohlenstoffkreislauf', `
Mitte: Kohlenstoff
CO₂ in der Luft | kleiner Teil der Atmosphäre
Pflanzen | nehmen CO₂ bei der Fotosynthese auf
Tiere und Menschen | nehmen Kohlenstoff mit der Nahrung auf
Atmung und Zersetzung | geben CO₂ wieder ab
Unten: Verbrennen wir Kohle, Öl und Gas, kommt zusätzliches CO₂ in die Luft. Meere speichern einen Teil.`);
F(K, U, 'energietraeger', 'tabelle', 'Fossile Energieträger', `
Stoff | Entstanden aus | Verwendung
Kohle | Pflanzen aus Sumpfwäldern | Kraftwerke, Stahl
Erdöl | winzige Meereslebewesen | Benzin, Diesel, Kunststoff
Erdgas | winzige Meereslebewesen | Heizung, Kraftwerke, Industrie
Unten: Entstehung über Millionen Jahre unter Druck und Wärme. Beim Verbrennen entsteht CO₂.`);
U = 'Physik';
F(K, U, 'energieformen', 'tabelle', 'Energieformen', `
Energieform | Wo steckt sie? | Beispiel
Höhenenergie | in angehobenen Körpern | Wasser im Stausee
Bewegungsenergie | in bewegten Körpern | fahrendes Auto, Wind
Spannenergie | in verformten Körpern | gespannter Bogen
Chemische Energie | in Stoffen | Benzin, Nahrung, Akku
Elektrische Energie | im Stromkreis | Steckdose
Innere Energie | in warmen Körpern | heißer Tee
Lichtenergie | in Strahlung | Sonne`);
F(K, U, 'energiewandler', 'tabelle', 'Energiewandler', `
Wandler | Energie hinein | Gewünschte Energie | Nebenbei
LED-Lampe | elektrisch | Licht | Wärme
Elektromotor | elektrisch | Bewegung | Wärme, Schall
Solarzelle | Licht | elektrisch | Wärme
Generator | Bewegung | elektrisch | Wärme
Muskel | chemisch | Bewegung | Wärme`);
F(K, U, 'reiheparallel', 'tabelle', 'Reihenschaltung und Parallelschaltung', `
Merkmal | Reihenschaltung | Parallelschaltung
Aufbau | Lampen hintereinander | jede Lampe hat einen eigenen Zweig
Eine Lampe fällt aus | alle Lampen gehen aus | die anderen leuchten weiter
Stromstärke | überall gleich | teilt sich auf die Zweige auf
Spannung | teilt sich auf | überall gleich
Beispiel | alte Lichterkette | Steckdosen im Haus`);
F(K, U, 'elektrogroessen', 'tabelle', 'Elektrische Größen', `
Größe | Zeichen | Einheit | Bedeutung oder Formel
Stromstärke | I | Ampere (A) | fließende Elektronen je Sekunde
Spannung | U | Volt (V) | Antrieb des Stroms
Widerstand | R | Ohm (Ω) | R = U : I
Leistung | P | Watt (W) | P = U · I
Energie | E | Kilowattstunde (kWh) | E = P · t`);
F(K, U, 'leiter', 'spalten', 'Leiter und Nichtleiter', `
Leiter | Metalle: Kupfer, Eisen, Aluminium; Graphit (Bleistiftmine); Salzwasser; menschlicher Körper
Nichtleiter (Isolatoren) | Kunststoff; Glas und Porzellan; trockenes Holz; Gummi
Unten: Niemals an der Steckdose experimentieren! 230 V sind lebensgefährlich.`);
F(K, U, 'stromwirkung', 'vier', 'Wirkungen des elektrischen Stroms', `
Wärme | Toaster, Föhn, Bügeleisen
Licht | LED, Leuchtstoffröhre
Magnet | Elektromagnet, Motor, Klingel
Chemisch | Akku laden, Metall verchromen`);
F(K, U, 'licht', 'tabelle', 'Licht trifft auf einen Körper', `
Vorgang | Was passiert? | Beispiel
Reflexion | Licht wird in eine Richtung zurückgeworfen | Spiegel
Streuung | Licht geht in viele Richtungen | Papier, Wand, Nebel
Brechung | Licht ändert beim Übergang die Richtung | Strohhalm im Wasser
Absorption | Licht wird aufgenommen, Körper wird warm | schwarzes T-Shirt
Unten: Reflexionsgesetz: Einfallswinkel = Reflexionswinkel`);
F(K, U, 'linsen', 'tabelle', 'Sammellinse und Zerstreuungslinse', `
Merkmal | Sammellinse | Zerstreuungslinse
Form | in der Mitte dicker | in der Mitte dünner
Paralleles Licht | läuft im Brennpunkt zusammen | läuft auseinander
Hilft bei | Weitsichtigkeit | Kurzsichtigkeit
Beispiel | Lupe, Auge, Kamera | Türspion, Brille`);
F(K, U, 'kraft', 'stern', 'Woran erkennt man eine Kraft?', `
Mitte: Kraft F in Newton (N)
Schneller werden | Ball anstoßen
Langsamer werden | Fahrrad bremsen
Richtung ändern | Kurve fahren
Verformen | Knete drücken, Feder dehnen
Unten: Eine Kraft hat einen Angriffspunkt, eine Richtung und einen Betrag. Man zeichnet sie als Pfeil.`);
F(K, U, 'massekraft', 'tabelle', 'Masse und Gewichtskraft', `
Merkmal | Masse m | Gewichtskraft F
Einheit | Kilogramm (kg) | Newton (N)
Messgerät | Balkenwaage | Kraftmesser
Ort | überall gleich | hängt vom Ort ab
60-kg-Mensch auf der Erde | 60 kg | rund 590 N
60-kg-Mensch auf dem Mond | 60 kg | rund 97 N`);
F(K, U, 'bewegungen', 'tabelle', 'Bewegungen vergleichen', `
Merkmal | Gleichförmig | Gleichmäßig beschleunigt
Geschwindigkeit | bleibt gleich | nimmt gleichmäßig zu
Weg in gleichen Zeiten | gleich groß | wird immer größer
Formel | v = s : t | v = a · t
Weg-Zeit-Diagramm | gerade Linie | gebogene Linie
Beispiel | Rolltreppe | fallender Stein`);
F(K, U, 'anhalteweg', 'tabelle', 'Anhalteweg (Faustformeln, trockene Straße)', `
Tempo | Reaktionsweg | Bremsweg | Anhalteweg
Formel | v : 10 · 3 | (v : 10) · (v : 10) | Summe
30 km/h | 9 m | 9 m | 18 m
50 km/h | 15 m | 25 m | 40 m
70 km/h | 21 m | 49 m | 70 m
100 km/h | 30 m | 100 m | 130 m`);
F(K, U, 'waermetransport', 'spalten', 'Wie Wärme transportiert wird', `
Wärmeleitung | Teilchen geben Bewegung weiter; Löffel im heißen Tee; gut: Metall, schlecht: Luft
Wärmeströmung | warmer Stoff bewegt sich mit; Heizkörper erwärmt Raumluft; Golfstrom
Wärmestrahlung | braucht keinen Stoff; Sonne, Lagerfeuer; dunkle Flächen nehmen mehr auf`);
F(K, U, 'kraftwerk', 'kette', 'Vom Brennstoff zur Steckdose', `
Brennkammer | chemische Energie wird zu innerer Energie
Dampfkessel | Wasser wird zu heißem Dampf mit hohem Druck
Turbine | Dampf dreht die Schaufeln: Bewegungsenergie
Generator | wandelt Bewegung in elektrische Energie
Transformator | erhöht die Spannung für die Fernleitung
Haushalt | Trafo senkt die Spannung auf 230 V`);
F(K, U, 'erneuerbar', 'spalten', 'Energie: erneuerbar oder begrenzt?', `
Erneuerbar | Sonne; Wind; Wasser; Biomasse; Erdwärme
Begrenzt | Braunkohle, Steinkohle; Erdöl; Erdgas; Uran
Unten: Erneuerbare Energien liefern nicht immer gleich viel. Speicher und Stromnetze gleichen das aus.`);
F(K, U, 'motorgenerator', 'tabelle', 'Elektromotor, Generator, Transformator', `
Gerät | Hinein | Heraus | Prinzip
Elektromotor | elektrische Energie | Bewegung | Magnetfelder ziehen sich an und stoßen sich ab
Generator | Bewegung | elektrische Energie | Bewegung von Magnet und Spule erzeugt Spannung (Induktion)
Transformator | Wechselspannung | andere Wechselspannung | zwei Spulen, U₁ : U₂ = n₁ : n₂`);
F(K, U, 'strahlung', 'tabelle', 'Radioaktive Strahlung', `
Strahlung | Besteht aus | Reichweite in Luft | Abschirmung
Alpha α | Heliumkernen | wenige Zentimeter | Papier
Beta β | Elektronen | einige Meter | dünnes Aluminium
Gamma γ | energiereicher Strahlung | sehr groß | dickes Blei, Beton
Unten: Schutz: Abstand halten, Aufenthalt kurz halten, abschirmen, nichts aufnehmen.`);
F(K, U, 'magnet', 'tabelle', 'Dauermagnet und Elektromagnet', `
Merkmal | Dauermagnet | Elektromagnet
Magnetisch | immer | nur bei Stromfluss
Stärke | fest | mehr Strom, mehr Windungen, Eisenkern
Pole vertauschen | umdrehen | Stromrichtung wechseln
Beispiel | Pinnwand, Kompassnadel | Schrottkran, Türöffner
Unten: Gleiche Pole stoßen sich ab, ungleiche Pole ziehen sich an.`);

/* ================= Technik und Informatik ================= */
K = 'Technik'; U = 'Technik';
F(K, U, 'produktplanen', 'kreis', 'Ein Produkt entwickeln', `
Mitte: Produkt
Anforderungen | Was muss es können? Größe, Material, Preis
Ideen und Skizzen | mehrere Lösungen zeichnen
Planen | Zeichnung, Stückliste, Arbeitsschritte
Herstellen | sicher arbeiten, Maße prüfen
Testen und Verbessern | Anforderungen erfüllt?`);
F(K, U, 'stueckliste', 'tabelle', 'Stückliste (Nistkasten)', `
Teil | Anzahl | Maße in mm | Material
Boden | 1 | 120 × 120 × 18 | Fichte
Seitenwand | 2 | 280 × 156 × 18 | Fichte
Vorderwand | 1 | 250 × 120 × 18 | Fichte
Rückwand | 1 | 280 × 120 × 18 | Fichte
Dach | 1 | 200 × 200 × 18 | Fichte
Schraube | 16 | 4 × 40 | Edelstahl`);
F(K, U, 'betriebsanweisung', 'liste', 'Sicher arbeiten: Ständerbohrmaschine', `
Gefahren | sich drehender Bohrer, Späne, mitgerissenes Werkstück
Schutz | Schutzbrille, Haare zusammenbinden, keine Handschuhe, kein Schmuck
Vor dem Start | Werkstück im Schraubstock spannen, Schlüssel abziehen
Beim Arbeiten | nicht pusten, Späne mit Handfeger entfernen
Bei Störung | Not-Aus drücken, Lehrkraft rufen
Nach der Arbeit | ausschalten, Stillstand abwarten, aufräumen`);
F(K, U, 'werkstoffe', 'tabelle', 'Werkstoffe im Vergleich', `
Werkstoff | Eigenschaften | Bearbeitung | Verwendung
Holz | leicht, warm, arbeitet bei Feuchtigkeit | sägen, bohren, schleifen, leimen | Möbel, Dachstuhl
Metall | fest, leitet Wärme und Strom | feilen, biegen, löten | Maschinen, Fahrrad
Kunststoff | leicht, rostet nicht, isoliert | biegen mit Wärme, kleben | Gehäuse, Verpackung`);
F(K, U, 'fertigung', 'tabelle', 'Fertigungsverfahren', `
Gruppe | Was passiert? | Beispiele
Urformen | aus formlosem Stoff entsteht ein Körper | gießen, 3D-Druck
Umformen | Form ändert sich, Material bleibt | biegen, schmieden
Trennen | Material wird abgetrennt | sägen, bohren, feilen
Fügen | Teile werden verbunden | schrauben, leimen, löten
Beschichten | Oberfläche bekommt eine Schicht | lackieren, verzinken
Stoffeigenschaft ändern | Werkstoff wird zum Beispiel härter | härten, brennen von Ton`);
F(K, U, 'verbindungen', 'spalten', 'Verbindungen', `
Lösbar | Schraube und Mutter; Steckverbindung; Klettverschluss; Keil und Splint
Nicht lösbar (ohne Zerstörung) | leimen und kleben; löten und schweißen; nieten`);
F(K, U, 'beanspruchung', 'tabelle', 'Kräfte in Bauteilen', `
Beanspruchung | Wirkung | Beispiel
Zug | wird auseinandergezogen | Seil einer Hängebrücke
Druck | wird zusammengedrückt | Säule, Tischbein
Biegung | wird durchgebogen | Regalbrett, Balken
Schub (Scherung) | Teile werden gegeneinander verschoben | Niet, Papier in der Schere
Verdrehung (Torsion) | wird in sich gedreht | Schraube, Antriebswelle`);
F(K, U, 'bruecken', 'tabelle', 'Brückenbauformen', `
Brücke | So trägt sie | Gut für
Balkenbrücke | Balken liegt auf, wird gebogen | kurze Strecken
Bogenbrücke | Bogen leitet Druck in die Widerlager | Täler, Steinbau
Fachwerkbrücke | Dreiecke machen sie steif | Eisenbahn
Hängebrücke | Tragseile nehmen Zug auf | sehr große Weiten
Schrägseilbrücke | Seile gehen direkt zum Pylon | große Flüsse`);
F(K, U, 'steuernregeln', 'tabelle', 'Steuern und Regeln', `
Merkmal | Steuern | Regeln
Ablauf | offen: Eingang → Ausgang | geschlossener Kreis
Ergebnis wird | nicht überprüft | ständig gemessen und verglichen
Störung | wird nicht ausgeglichen | wird ausgeglichen
Beispiel | Lampe am Bewegungsmelder | Heizung mit Thermostat, Kühlschrank`);
F(K, U, 'regelkreis', 'kreis', 'Regelkreis: Heizung mit Thermostat', `
Mitte: Raum-temperatur
Sollwert | 20 °C sind eingestellt
Vergleichen | Istwert kleiner als Sollwert?
Stellglied | Ventil öffnet oder schließt
Regelstrecke | Heizkörper erwärmt den Raum
Messen | Sensor erfasst den Istwert`.replace('Raum-temperatur', 'Temperatur'));
F(K, U, 'sensoren', 'tabelle', 'Sensoren', `
Sensor | Erfasst | Anwendung
Taster, Endschalter | Berührung | Aufzugtür
LDR (Fotowiderstand) | Helligkeit | Straßenlaterne
NTC (Heißleiter) | Temperatur | Fieberthermometer
Bewegungsmelder | Wärmestrahlung in Bewegung | Außenlicht
Ultraschallsensor | Abstand | Einparkhilfe`);
F(K, U, 'logik', 'tabelle', 'Logische Schaltungen (1 = an, 0 = aus)', `
Eingänge A und B | UND | ODER | A NICHT
A = 0, B = 0 | 0 | 0 | 1
A = 0, B = 1 | 0 | 1 | 1
A = 1, B = 0 | 0 | 1 | 0
A = 1, B = 1 | 1 | 1 | 0
Unten: UND: Schalter in Reihe. ODER: Schalter parallel. NICHT: dreht das Signal um.`);
F(K, U, 'antriebe', 'tabelle', 'Antriebe im Vergleich', `
Antrieb | Energieträger | Vorteil | Nachteil
Benzin, Diesel | Erdöl | schnell getankt, große Reichweite | CO₂ und Abgase
Elektroauto | Strom im Akku | leise, hoher Wirkungsgrad | Ladezeit, Rohstoffe für Akku
Hybrid | Kraftstoff und Strom | spart in der Stadt | schwer, zwei Antriebe
Brennstoffzelle | Wasserstoff | nur Wasserdampf am Auspuff | wenige Tankstellen, viel Energie zur Herstellung`);
F(K, U, 'hausenergie', 'tabelle', 'Wärmeverluste am Haus', `
Stelle | Problem | Technische Lösung
Dach | warme Luft steigt nach oben | Dämmung zwischen den Sparren
Außenwand | große Fläche | Dämmplatten außen
Fenster | einfaches Glas leitet Wärme | Dreifachglas, dichter Rahmen
Keller | kalte Decke | Dämmung unter der Decke
Lüften | warme Luft geht verloren | kurz stoßlüften, Wärmerückgewinnung`);
F(K, U, 'bionik', 'tabelle', 'Bionik: von der Natur lernen', `
Vorbild | Prinzip | Technik
Klette | kleine Haken | Klettverschluss
Lotusblatt | Wasser perlt ab, nimmt Schmutz mit | Fassadenfarbe
Vogelflügel | gewölbte Form gibt Auftrieb | Flugzeugtragfläche
Haihaut | feine Rillen senken den Widerstand | Folie für Flugzeuge
Grashalm | hohl und trotzdem stabil | Rohre, Türme`);
F(K, U, 'regenerativ', 'tabelle', 'Anlagen für erneuerbare Energien', `
Anlage | Energie aus | Vorteil | Grenze
Windrad | Wind | viel Strom, kein CO₂ im Betrieb | braucht Wind und Abstand
Fotovoltaik | Sonnenlicht | auf Dächern möglich | nachts kein Strom
Solarthermie | Sonnenwärme | warmes Wasser | im Winter wenig
Wasserkraft | Flüsse, Stauseen | gleichmäßig, speicherbar | Eingriff in den Fluss
Biogas | Gülle, Pflanzen | immer verfügbar | Flächenbedarf`);
U = 'Informatik';
F(K, U, 'algorithmus', 'tabelle', 'Bausteine eines Algorithmus', `
Baustein | Bedeutung | Beispiel
Sequenz (Folge) | Schritte nacheinander | aufstehen, duschen, frühstücken
Verzweigung | wenn … dann … sonst … | Wenn es regnet, dann Schirm, sonst Mütze.
Wiederholung (Schleife) | mehrmals ausführen | 10-mal Kniebeuge
Variable | Platz für einen Wert | Punkte = 0`);
F(K, U, 'hardsoftnetz', 'spalten', 'Bestandteile eines Informatiksystems', `
Hardware | Prozessor; Speicher; Bildschirm, Tastatur; Sensoren
Software | Betriebssystem; Apps und Programme; Browser
Netzwerk | Router; WLAN und Kabel; Server, Cloud`);
F(K, U, 'internetweg', 'kette', 'Was passiert beim Aufruf einer Webseite?', `
Adresse eingeben | zum Beispiel www.beispiel.de
DNS-Server | findet zum Namen die passende IP-Adresse
Anfrage | Router leiten Datenpakete weiter
Webserver | schickt die Dateien der Seite
Datenpakete | kommen auf verschiedenen Wegen an
Browser | setzt die Seite zusammen und zeigt sie`);
F(K, U, 'dateiformate', 'tabelle', 'Dateiformate', `
Format | Inhalt | Gut geeignet für
JPG | Bild, komprimiert | Fotos
PNG | Bild, ohne Verlust, durchsichtig möglich | Logos, Screenshots
PDF | Dokument mit festem Aussehen | abgeben, drucken
DOCX, ODT | Text zum Bearbeiten | Texte schreiben
MP3 | Ton, komprimiert | Musik, Podcast
MP4 | Video | Filme, Clips`);
F(K, U, 'datenschutz', 'stern', 'Daten schützen', `
Mitte: Meine Daten
Passwort | lang, für jeden Dienst anders, nicht weitergeben
Zwei Schritte | Zwei-Faktor-Anmeldung einschalten
Sparsam sein | nur nötige Angaben machen
Rechte der Apps | Standort, Kamera, Kontakte prüfen
Updates | schließen Sicherheitslücken
Vorsicht bei Links | Absender prüfen, nichts überstürzen`);
F(K, U, 'urheberrecht', 'spalten', 'Bilder und Musik: erlaubt oder nicht?', `
Erlaubt | eigene Fotos veröffentlichen; freie Lizenz (CC) mit Namensnennung; kurzes Zitat mit Quelle; Link teilen
Nicht erlaubt ohne Zustimmung | fremde Fotos hochladen; ganze Lieder ins eigene Video; Bilder von Personen veröffentlichen; fremde Texte als eigene ausgeben`);
})();
