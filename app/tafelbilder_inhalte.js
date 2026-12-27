// Tafel-App 2 – 🧩 Tafelbilder: fertige Themen nach den Kerncurricula für die Oberschule in Niedersachsen (cuvo.nibis.de, gelesen am 27.12.2026).
// F(Kategorie, Zwischenüberschrift, Kennung, Form, Titel, Inhalt, Kachelname?) – Schreibweise des Inhalts siehe tafelbilder.js.
'use strict';
(function () {
const KV = T.KACHEL_VARIANTEN = T.KACHEL_VARIANTEN || {}, ET = T.int.EINF_TEILE, KG = T.KACHEL_GRUPPE = T.KACHEL_GRUPPE || {};
const F = T.tafelbildDazu = (kat, gruppe, id, form, titel, text, name) => { const k = 'tb:' + id; if (KV[k]) console.warn('Tafelbild doppelt: ' + id); KV[k] = { name: name || titel, d: { form, titel, text: text.trim() }, vorschau: { alles: true, vorschau: true } }; (ET[kat] = ET[kat] || []).push(k); KG[k] = gruppe; };

/* ================= Leere Formen für eigene Tafelbilder ================= */
let K = 'Struktur', U = 'Eigenes Tafelbild (leere Formen)';
const leer4 = 'Punkt 1 |\nPunkt 2 |\nPunkt 3 |\nPunkt 4 |';
F(K, U, 'leer_stern', 'stern', 'Thema', 'Mitte: Thema\n' + leer4 + '\nPunkt 5 |\nPunkt 6 |', 'Leer: Stern');
F(K, U, 'leer_spalten', 'spalten', 'Vergleich', 'Seite A |\nSeite B |', 'Leer: zwei Spalten (Vergleich)');
F(K, U, 'leer_drei', 'spalten', 'Thema', 'Mitte: Oberbegriff\nTeil 1 |\nTeil 2 |\nTeil 3 |', 'Leer: Oberbegriff mit drei Spalten');
F(K, U, 'leer_tabelle', 'tabelle', 'Vergleich', 'Merkmal | A | B\nMerkmal 1 | |\nMerkmal 2 | |\nMerkmal 3 | |\nMerkmal 4 | |', 'Leer: Vergleichstabelle');
F(K, U, 'leer_kette', 'kette', 'Ablauf', 'Schritt |\nSchritt |\nSchritt |\nSchritt |\nSchritt |\nSchritt |', 'Leer: Ablauf mit Pfeilen');
F(K, U, 'leer_kreis', 'kreis', 'Kreislauf', 'Mitte: Kreislauf\n' + leer4, 'Leer: Kreislauf');
F(K, U, 'leer_folgen', 'folgen', 'Ursachen und Folgen', 'Ursache 1\nUrsache 2\nUrsache 3\nMitte: Ereignis\nFolge 1\nFolge 2\nFolge 3', 'Leer: Ursachen – Ereignis – Folgen'); KV['tb:leer_folgen'].d.leer = true;
F(K, U, 'leer_zeit', 'zeit', 'Zeitleiste', 'Jahr |\nJahr |\nJahr |\nJahr |\nJahr |', 'Leer: Zeitleiste');
F(K, U, 'leer_pyramide', 'pyramide', 'Pyramide', 'Stufe 4 |\nStufe 3 |\nStufe 2 |\nStufe 1 |', 'Leer: Pyramide');
F(K, U, 'leer_treppe', 'treppe', 'Schritt für Schritt', 'Stufe 1 |\nStufe 2 |\nStufe 3 |\nStufe 4 |', 'Leer: Treppe');
F(K, U, 'leer_saeulen', 'saeulen', 'Säulen', 'Mitte: Thema\nSäule 1 |\nSäule 2 |\nSäule 3 |\nSäule 4 |\nUnten: Grundlage', 'Leer: Säulen mit Dach');
F(K, U, 'leer_vier', 'vier', 'Vier Felder', 'Feld 1 |\nFeld 2 |\nFeld 3 |\nFeld 4 |', 'Leer: vier Felder');
F(K, U, 'leer_liste', 'liste', 'Steckbrief', 'Name |\nMerkmal |\nMerkmal |\nMerkmal |\nBesonderheit |', 'Leer: Steckbrief');

/* ================= Wirtschaft ================= */
K = 'Wirtschaft'; U = 'Marketing';
F(K, U, 'marketing4p', 'stern', 'Marketing-Mix: die vier P', `
Mitte: Marketing-Mix
Produkt (Product) | Qualität und Design; Marke und Verpackung; Garantie und Service
Preis (Price) | Verkaufspreis; Rabatte und Aktionen; Preis der Konkurrenz
Vertrieb (Place) | Laden, Onlineshop, Markt; Lager und Lieferung
Werbung (Promotion) | Anzeigen, Plakate, Videos; soziale Medien; Sponsoring`);
F(K, U, 'aida', 'treppe', 'AIDA: So wirkt Werbung', `
A – Attention | Aufmerksamkeit wecken: große Bilder, Farben, Musik
I – Interest | Interesse wecken: Nutzen zeigen, neugierig machen
D – Desire | Wunsch auslösen: Gefühle, Vorbilder, Vorteile
A – Action | Zum Kauf führen: „Jetzt bestellen“, Rabatt, Link`);
F(K, U, 'werbung', 'liste', 'Eine Werbung untersuchen', `
Produkt | Laufschuh „Sprint“ (erfundenes Beispiel)
Zielgruppe | sportliche Jugendliche und junge Erwachsene
Bild und Farben | Läuferin im Sonnenaufgang, viel Orange, Bewegung
Text und Slogan | „Lauf los.“ – kurz, Aufforderung
Versprechen | Freiheit, Erfolg und gute Laune
Was fehlt? | Preis, Material, Herstellungsort`);
F(K, U, 'zielgruppe', 'stern', 'Zielgruppe beschreiben', `
Mitte: Zielgruppe
Person | Alter, Beruf, Familie
Wohnort | Stadt oder Land, Region
Einkommen | verfügbares Geld, Taschengeld
Interessen | Hobbys, Werte, Vorbilder
Einkaufen | online oder im Laden; spontan oder geplant
Medien | Apps, Radio, Zeitung, Plakate`);
F(K, U, 'marktforschung', 'kette', 'Marktforschung: vom Problem zur Entscheidung', `
Frage klären | Was wollen wir wissen?
Methode wählen | Umfrage, Interview, Beobachtung, Test
Daten sammeln | genug Personen aus der Zielgruppe befragen
Auswerten | zählen, Diagramme zeichnen, vergleichen
Entscheiden | Produkt, Preis oder Werbung anpassen
Überprüfen | Verkaufszahlen vorher und nachher vergleichen`);
F(K, U, 'swot', 'vier', 'SWOT-Analyse: Eisdiele am Schulzentrum', `
Stärken (Strengths) | eigene Herstellung; kurzer Weg für Schulklassen
Schwächen (Weaknesses) | nur wenige Sitzplätze; im Winter kaum Umsatz
Chancen (Opportunities) | neues Baugebiet in der Nähe; Trend zu veganem Eis
Risiken (Threats) | Supermarkt verkauft billiger; Milch und Energie werden teurer
Unten: Stärken und Schwächen liegen im Betrieb. Chancen und Risiken kommen von außen.`);
F(K, U, 'lebenszyklus', 'kurve', 'Produktlebenszyklus', `
Links: Umsatz
Kurve: leben
Einführung | wenig Umsatz; viel Werbung, noch kein Gewinn
Wachstum | Umsatz steigt schnell; erste Konkurrenz
Reife | höchster Gewinn; Markt ist bekannt
Sättigung | Umsatz wächst nicht mehr; Preise sinken
Rückgang | Umsatz fällt; verbessern oder einstellen`);
F(K, U, 'kalkulation', 'tabelle', 'Verkaufspreis berechnen (Rucksack)', `
Schritt | Rechnung | Betrag
Einkaufspreis | gegeben | 40,00 €
+ Kosten des Geschäfts | 50 % von 40 € | 20,00 €
= Selbstkosten | 40 € + 20 € | 60,00 €
+ Gewinn | 10 % von 60 € | 6,00 €
= Nettopreis | 60 € + 6 € | 66,00 €
+ Umsatzsteuer | 19 % von 66 € | 12,54 €
= Ladenpreis | 66 € + 12,54 € | 78,54 €`);
F(K, U, 'kaufentscheidung', 'stern', 'Was beeinflusst unsere Kaufentscheidung?', `
Mitte: Kaufen oder nicht?
Geld | Preis, Einkommen, Rabatt
Freunde und Familie | Meinung, Gruppendruck, Gewohnheit
Werbung | Slogan, Bilder, Influencer
Qualität | Haltbarkeit, Testberichte, Garantie
Umwelt und Soziales | Herkunft, Verpackung, Arbeitsbedingungen
Gefühl | Laune, Belohnung, Marke`);
U = 'Verbraucher und Markt';
F(K, U, 'geld', 'saeulen', 'Aufgaben des Geldes', `
Mitte: Geld
Tauschmittel | Ware gegen Geld statt Ware gegen Ware
Wertmaßstab | Preise lassen sich vergleichen
Wertaufbewahrung | sparen und später ausgeben
Unten: Geld funktioniert nur, wenn alle ihm vertrauen.`);
F(K, U, 'geschaeftsfaehig', 'treppe', 'Ab wann darf ich Verträge schließen?', `
0 bis 6 Jahre: geschäftsunfähig | Verträge sind ungültig (nichtig).
7 bis 17 Jahre: beschränkt geschäftsfähig | Eltern müssen zustimmen. Ausnahme: Kauf mit eigenem Taschengeld (§ 110 BGB).
ab 18 Jahren: voll geschäftsfähig | Verträge gelten. Volle Verantwortung.`);
F(K, U, 'kaufvertrag', 'spalten', 'Der Kaufvertrag', `
Mitte: Angebot + Annahme = Vertrag
Pflichten beim Verkaufen | Ware ohne Mängel übergeben; Eigentum übertragen; Geld annehmen
Pflichten beim Kaufen | vereinbarten Preis bezahlen; Ware annehmen
Unten: Ein Kaufvertrag gilt auch mündlich, zum Beispiel beim Bäcker.`);
F(K, U, 'vertragsarten', 'tabelle', 'Vertragsarten', `
Vertrag | Worum geht es? | Beispiel
Kaufvertrag | Sache gegen Geld, Eigentum wechselt | Fahrrad kaufen
Mietvertrag | Sache gegen Geld nutzen | Wohnung mieten
Leihvertrag | Sache kostenlos nutzen und zurückgeben | Buch vom Freund
Darlehensvertrag | Geld bekommen und zurückzahlen | Kredit für ein Auto
Arbeitsvertrag | Arbeit gegen Lohn | Stelle im Supermarkt
Werkvertrag | fertiges Ergebnis gegen Geld | Reparatur in der Werkstatt`);
F(K, U, 'bargeldlos', 'tabelle', 'Bargeldlos bezahlen', `
Zahlungsart | Wer löst die Zahlung aus? | Passt gut für
Überweisung | Zahler, jedes Mal einzeln | einzelne Rechnung
Dauerauftrag | Bank, immer gleicher Betrag | Miete, Taschengeld
Lastschrift | Empfänger bucht ab | Handyrechnung, Strom
Girocard | Zahler mit Karte und PIN | Einkauf im Laden
Kreditkarte | Zahler, Abrechnung später | Reisen, Onlinekauf
Bezahldienst im Netz | Zahler mit App oder Passwort | Onlineshop`);
F(K, U, 'onlinekauf', 'tabelle', 'Rechte beim Einkaufen', `
Recht | Was heißt das? | Dauer
Widerruf | Onlinekauf ohne Grund zurückgeben | 14 Tage nach Erhalt
Gewährleistung | Verkäufer haftet für Mängel, Pflicht nach Gesetz | 2 Jahre, bei Gebrauchtem oft 1 Jahr
Garantie | freiwilliges Versprechen, meist vom Hersteller | steht in den Bedingungen
Umtausch im Laden | nur freiwillig, wenn die Ware in Ordnung ist | legt das Geschäft fest`);
F(K, U, 'versicherungen', 'tabelle', 'Versicherungen für Privatpersonen', `
Versicherung | Wofür zahlt sie? | Wichtig für
Privathaftpflicht | Schäden, die ich anderen zufüge | alle
Kfz-Haftpflicht | Schäden durch mein Fahrzeug | alle Fahrzeughalter (Pflicht)
Hausrat | Möbel und Geräte nach Brand oder Einbruch | Haushalte mit teuren Dingen
Berufsunfähigkeit | Rente, wenn der Beruf nicht mehr geht | Berufstätige
Unfall | bleibende Schäden nach einem Unfall | Menschen mit riskantem Hobby`);
F(K, U, 'marktformen', 'tabelle', 'Marktformen', `
Marktform | Anbieter | Macht über den Preis | Beispiel
Monopol | einer | sehr groß | Wasserwerk im Ort
Oligopol | wenige | groß, aber alle beobachten sich | Tankstellen, Mobilfunk
Polypol | viele | sehr klein | Wochenmarkt`);
F(K, U, 'preiswirkung', 'tabelle', 'Was passiert mit dem Preis?', `
Änderung am Markt | Menge | Preis
Nachfrage steigt | mehr Menschen wollen kaufen | steigt
Nachfrage sinkt | weniger Menschen wollen kaufen | sinkt
Angebot steigt | mehr Ware ist da | sinkt
Angebot sinkt | weniger Ware ist da | steigt
Unten: Die Regel gilt, wenn sonst alles gleich bleibt.`);
F(K, U, 'nachhaltigkauf', 'vier', 'Bewusst einkaufen: vier Fragen', `
Brauche ich das? | leihen, tauschen, reparieren, gebraucht kaufen
Woher kommt es? | Region und Saison; lange Transportwege
Wie wurde es hergestellt? | fairer Lohn, sichere Arbeit; Siegel prüfen
Was bleibt übrig? | wenig Verpackung; lange nutzbar, gut zu recyceln`);
U = 'Unternehmen';
F(K, U, 'unternehmensziele', 'spalten', 'Ziele von Unternehmen', `
Wirtschaftlich (ökonomisch) | Gewinn machen; Umsatz steigern; Marktanteil ausbauen
Umwelt (ökologisch) | Energie sparen; Abfall vermeiden; umweltfreundliche Rohstoffe
Menschen (sozial) | sichere Arbeitsplätze; fairer Lohn; gutes Betriebsklima
Unten: Zielkonflikt: Umweltschutz kostet zunächst Geld und senkt den Gewinn.`);
F(K, U, 'grundfunktionen', 'kette', 'Vom Rohstoff zum Kunden: Grundfunktionen im Betrieb', `
Beschaffung | Rohstoffe, Maschinen und Personal besorgen
Produktion | Waren herstellen oder Dienst leisten
Absatz | werben, verkaufen, ausliefern
Unten: Lager, Verwaltung und Finanzen unterstützen alle drei Bereiche.`);
F(K, U, 'produktionsfaktoren', 'tabelle', 'Produktionsfaktoren', `
Blick auf | Faktor 1 | Faktor 2 | Faktor 3
Volkswirtschaft | Arbeit | Boden (Natur) | Kapital
Betrieb | Arbeit | Betriebsmittel | Werkstoffe
Bäckerei | Bäckerin, Verkäufer | Ofen, Knetmaschine | Mehl, Hefe, Strom`);
F(K, U, 'rechtsformen', 'tabelle', 'Rechtsformen von Unternehmen', `
Rechtsform | Mindestkapital | Leitung | Haftung
Einzelunternehmen | keines | Inhaberin oder Inhaber | auch mit Privatvermögen
OHG | keines | alle Gesellschafter | auch mit Privatvermögen
KG | keines | Komplementär | Komplementär voll, Kommanditist mit Einlage
GmbH | 25 000 € | Geschäftsführung | nur Firmenvermögen
UG | ab 1 € | Geschäftsführung | nur Firmenvermögen
AG | 50 000 € | Vorstand | nur Firmenvermögen`);
F(K, U, 'organigramm', 'spalten', 'Aufbau eines Betriebs (Organigramm)', `
Mitte: Geschäftsführung
Einkauf | Material bestellen; Lager
Produktion | Fertigung; Qualität prüfen
Verkauf | Marketing; Kundendienst
Verwaltung | Personal; Buchhaltung`);
F(K, U, 'arbeitsplatz', 'liste', 'Einen Arbeitsplatz erkunden', `
Beruf und Tätigkeit | Tischlerin: messen, sägen, schleifen, montieren
Arbeitsort | Werkstatt und Baustelle
Arbeitszeit | 7:00 bis 16:00 Uhr, keine Schicht
Werkzeuge, Maschinen | Kreissäge, Hobel, Akkuschrauber, Computer
Anforderungen | genau arbeiten, Kraft, räumliches Denken
Belastungen | Lärm, Staub, schweres Heben
Ausbildung | drei Jahre, dual`);
U = 'Arbeit und Beruf';
F(K, U, 'arbeitsteilung', 'spalten', 'Arbeitsteilung', `
Familie | kochen, putzen, einkaufen; Pflege und Erziehung
Beruf | Bäcker, Ärztin, Mechaniker; jeder kann etwas besonders gut
Betrieb | ein Produkt, viele Arbeitsschritte
Welt | Rohstoff, Herstellung und Verkauf in verschiedenen Ländern
Unten: Vorteil: schneller und billiger. Nachteil: eintönige Arbeit und Abhängigkeit von anderen.`);
F(K, U, 'ausbildungsvertrag', 'spalten', 'Ausbildungsvertrag: Rechte und Pflichten', `
Mitte: Ausbildungsvertrag
Pflichten des Betriebs | Ziel des Berufs vermitteln; Vergütung zahlen; für die Berufsschule freistellen; Zeugnis ausstellen
Pflichten der Auszubildenden | sorgfältig lernen und arbeiten; Berufsschule besuchen; Ausbildungsnachweis führen; Weisungen befolgen
Unten: Probezeit: mindestens 1 Monat, höchstens 4 Monate.`);
F(K, U, 'dual', 'spalten', 'Duale Ausbildung', `
Betrieb | praktische Arbeit; 3 bis 4 Tage in der Woche; Vertrag und Vergütung
Berufsschule | Theorie und allgemeine Fächer; 1 bis 2 Tage oder Blockunterricht; Noten und Zeugnis
Unten: Gemeinsames Ziel: Abschlussprüfung, zum Beispiel vor der Handwerkskammer oder der IHK.`);
F(K, U, 'jugendschutz', 'tabelle', 'Jugendarbeitsschutzgesetz (unter 18 Jahre)', `
Thema | Regel
Arbeitszeit | höchstens 8 Stunden am Tag und 40 Stunden in der Woche, 5-Tage-Woche
Pausen | 30 Minuten bei mehr als 4½ Stunden, 60 Minuten bei mehr als 6 Stunden
Nachtruhe | keine Arbeit von 20 bis 6 Uhr, Ausnahmen in einigen Berufen
Urlaub | unter 16: 30, unter 17: 27, unter 18: 25 Werktage
Verboten | gefährliche Arbeiten und Akkordarbeit
Berufsschule | frei für den Unterricht, Zeit wird angerechnet`);
F(K, U, 'lohnformen', 'tabelle', 'Lohnformen', `
Lohnform | Bezahlt wird | Vorteil | Nachteil
Zeitlohn | die Arbeitszeit | sicheres Einkommen | Leistung zählt kaum
Akkordlohn | die Stückzahl | mehr Leistung, mehr Geld | Druck, Fehler, Unfälle
Prämienlohn | Grundlohn plus Prämie | Belohnung für Qualität | Prämie ist unsicher`);
F(K, U, 'bruttonetto', 'kette', 'Vom Brutto zum Netto', `
Bruttolohn | Lohn laut Vertrag
− Steuern | Lohnsteuer, je nach Mitgliedschaft Kirchensteuer
− Sozialversicherung | Beiträge für Krankheit, Pflege, Rente und Arbeitslosigkeit
= Nettolohn | Betrag, der auf dem Konto ankommt
Unten: Der Betrieb zahlt etwa die Hälfte der Sozialversicherung zusätzlich. Die Unfallversicherung zahlt er allein.`);
F(K, U, 'tarif', 'kette', 'Ablauf eines Tarifkonflikts', `
Forderung | Gewerkschaft fordert zum Beispiel mehr Lohn
Verhandlung | Gewerkschaft und Arbeitgeber verhandeln
Warnstreik | kurze Streiks erhöhen den Druck
Schlichtung | neutrale Person macht einen Vorschlag
Urabstimmung | Mitglieder stimmen ab, meist 75 % Ja nötig
Streik | Arbeit ruht, Betrieb kann aussperren
Einigung | Kompromiss, zweite Urabstimmung
Tarifvertrag | gilt für die Laufzeit, Friedenspflicht`);
F(K, U, 'mitbestimmung', 'spalten', 'Mitbestimmung im Betrieb', `
Mitte: Betriebsrat (ab 5 Beschäftigten)
Mitbestimmen | Arbeitszeit und Pausen; Urlaubsplan; Überwachung durch Technik
Mitwirken | wird vor Kündigungen angehört; berät bei neuen Arbeitsplätzen
Informiert werden | wirtschaftliche Lage; Personalplanung
Unten: Für Jugendliche und Auszubildende gibt es die Jugend- und Auszubildendenvertretung (JAV).`);
F(K, U, 'bewerbung', 'treppe', 'Der Weg zum Ausbildungsplatz', `
Sich kennen | Stärken, Interessen, Fächer
Berufe erkunden | Praktikum, Berufsberatung, BIZ
Stelle suchen | Börsen im Netz, Betriebe fragen
Bewerben | Anschreiben, Lebenslauf, Zeugnis
Sich vorstellen | vorbereiten, pünktlich sein, Fragen stellen`);
U = 'Staat und Wirtschaft';
F(K, U, 'sozialversicherung', 'saeulen', 'Die fünf Säulen der Sozialversicherung', `
Mitte: Sozialversicherung
Kranken (1883) | Arzt, Krankenhaus, Medikamente
Unfall (1884) | Unfälle bei Arbeit, Schule und auf dem Weg
Rente (1889) | Rente im Alter
Arbeitslosen (1927) | Geld und Hilfe bei der Stellensuche
Pflege (1995) | Hilfe bei Pflegebedarf
Unten: Solidarprinzip: Alle zahlen ein, wer Hilfe braucht, bekommt sie.`);
F(K, U, 'staatsaufgaben', 'stern', 'Der Staat im Wirtschaftsgeschehen', `
Mitte: Staat
Er erhebt Steuern | Lohnsteuer, Umsatzsteuer
Er macht Gesetze | Arbeitsschutz, Verbraucherschutz
Er produziert | Bildung, Sicherheit, Straßen
Er konsumiert | kauft Schulbücher, Polizeiautos
Er verteilt um | Kindergeld, Grundsicherung, BAföG
Er schützt Wettbewerb | Kartellamt verbietet Preisabsprachen`);
F(K, U, 'wirtschaftsordnung', 'tabelle', 'Wirtschaftsordnungen im Vergleich', `
Merkmal | Freie Marktwirtschaft | Soziale Marktwirtschaft | Planwirtschaft
Eigentum | privat | privat, verpflichtet gegenüber der Allgemeinheit | Staat
Preise | Angebot und Nachfrage | Angebot und Nachfrage, Staat setzt Regeln | Staat legt fest
Planung | Unternehmen und Haushalte | Unternehmen und Haushalte | zentrale Behörde
Rolle des Staates | hält sich heraus | gleicht aus und schützt | lenkt alles
Soziale Sicherung | jeder sorgt für sich | Sozialversicherung | Staat sorgt für alle`);
F(K, U, 'konjunktur', 'kurve', 'Konjunkturzyklus', `
Links: Wirtschaftsleistung
Kurve: welle
Aufschwung | mehr Aufträge; Betriebe stellen ein
Hochkonjunktur | Betriebe ausgelastet; Preise steigen stark
Abschwung | weniger Aufträge; Kurzarbeit
Tiefstand | viele Arbeitslose; wenig Investitionen`);
F(K, U, 'viereck', 'vier', 'Magisches Viereck: Ziele der Wirtschaftspolitik', `
Stabile Preise | Inflation nahe 2 % im Jahr
Viel Beschäftigung | möglichst wenige Arbeitslose
Außenhandel im Gleichgewicht | Exporte und Importe halten sich etwa die Waage
Stetiges Wachstum | Wirtschaftsleistung steigt angemessen
Unten: „Magisch“, weil sich nie alle vier Ziele gleichzeitig ganz erreichen lassen.`);
F(K, U, 'inflation', 'folgen', 'Inflation: Ursachen und Folgen', `
Energie und Rohstoffe werden teurer
Nachfrage ist größer als das Angebot
Löhne und Kosten der Betriebe steigen
Mitte: Inflation: Geld verliert an Wert
Für 100 € gibt es weniger Ware
Ersparnisse verlieren an Kaufkraft
Zentralbank erhöht die Zinsen`);
F(K, U, 'steuern', 'tabelle', 'Welche Steuer geht wohin?', `
Steuer | Wer zahlt? | Geht an
Lohnsteuer | Arbeitnehmerinnen und Arbeitnehmer | Bund, Land und Gemeinde
Umsatzsteuer | alle beim Einkaufen (19 % oder 7 %) | Bund, Land und Gemeinde
Gewerbesteuer | Unternehmen | vor allem Gemeinde
Grundsteuer | Besitzer von Grundstücken und Häusern | Gemeinde
Kfz-Steuer | Halter von Fahrzeugen | Bund`);
F(K, U, 'demografie', 'folgen', 'Demografischer Wandel', `
Weniger Geburten als früher
Menschen leben länger
Geburtenstarke Jahrgänge gehen in Rente
Mitte: Bevölkerung wird älter
Weniger Beitragszahler je Rentner
Fachkräfte fehlen
Mehr Bedarf an Pflege und Ärzten`);
U = 'Region, Europa und Welt';
F(K, U, 'standort', 'spalten', 'Standortfaktoren', `
Harte Faktoren (messbar) | Verkehrsanbindung; Preis der Grundstücke; Steuern und Förderung; Rohstoffe und Energie; Fachkräfte
Weiche Faktoren (Empfinden) | Freizeit und Kultur; Schulen und Kitas; Landschaft; Ruf der Region; Sicherheit`);
F(K, U, 'region', 'vier', 'Unser Wirtschaftsraum', `
Verkehr | Autobahn, Bahn, Hafen, Radwege
Menschen | Alter, Berufe, Zuzug und Wegzug
Betriebe | große Arbeitgeber, Handwerk, Ausbildungsplätze
Umwelt und Einrichtungen | Schulen, Krankenhaus, Natur, Luft`);
F(K, U, 'sektoren', 'spalten', 'Strukturwandel: die drei Sektoren', `
Primärer Sektor | Rohstoffe gewinnen; Landwirtschaft, Fischerei, Forst; Anteil stark gesunken
Sekundärer Sektor | Rohstoffe verarbeiten; Industrie und Handwerk; Anteil gesunken
Tertiärer Sektor | Dienste leisten; Handel, Pflege, Schule, Verkehr; Anteil stark gestiegen`);
F(K, U, 'binnenmarkt', 'vier', 'EU-Binnenmarkt: die vier Freiheiten', `
Waren | kein Zoll zwischen EU-Ländern
Personen | überall wohnen, lernen und arbeiten
Dienstleistungen | Aufträge in anderen EU-Ländern annehmen
Kapital | Geld überweisen und anlegen ohne Grenzen`);
F(K, U, 'welthandel', 'stern', 'Warum handeln Länder miteinander?', `
Mitte: Welthandel
Rohstoffe | Öl, Erze und seltene Metalle gibt es nicht überall
Klima | Kaffee, Bananen, Kakao
Kosten | niedrigere Löhne oder größere Mengen
Können | besonderes Wissen, Maschinen, Technik`);
F(K, U, 'globalisierung', 'folgen', 'Globalisierung', `
Billiger Transport, zum Beispiel mit Containerschiffen
Internet und schnelle Kommunikation
Weniger Zölle, freierer Handel
Unternehmen suchen neue Märkte
Mitte: Globalisierung: Die Welt wächst zusammen
Große Auswahl und niedrige Preise
Neue Arbeitsplätze, andere fallen weg
Schlechte Arbeitsbedingungen in manchen Ländern
Mehr Verkehr und mehr CO₂`);
F(K, U, 'jeans', 'kette', 'Die Reise einer Jeans (Beispiel)', `
Baumwolle | Anbau und Ernte, zum Beispiel in Indien
Garn und Stoff | spinnen und weben, zum Beispiel in der Türkei
Färben | mit Indigo, zum Beispiel in China
Nähen | in Fabriken, zum Beispiel in Bangladesch
Verkaufen | Geschäfte und Onlineshops in Deutschland
Danach | Secondhand, Altkleider, Recycling`);
})();
