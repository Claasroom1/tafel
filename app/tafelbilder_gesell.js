// Tafel-App 2 – 🧩 Tafelbilder für Geschichte, Politik, Erdkunde, Religion, Werte und Normen – Kerncurricula Oberschule Niedersachsen. Schreibweise: tafelbilder.js
'use strict';
(function () {
const F = T.tafelbildDazu;
/* Geschichte und Politik als eigene Fächer (vorher alles unter „Gesellschaft“, das jetzt Erdkunde heißt) */
const E = T.int.EINF_KAT, ET = T.int.EINF_TEILE, iG = E.findIndex(k => k[0] === 'Gesellschaft');
if (iG >= 0 && !ET.Geschichte) { E[iG][1] = '🌍 Erdkunde'; E.splice(iG, 0, ['Geschichte', '🏛️ Geschichte'], ['Politik', '⚖️ Politik']); const raus = re => { const l = ET.Gesellschaft.filter(k => re.test(k)); ET.Gesellschaft = ET.Gesellschaft.filter(k => !re.test(k)); return l; };
  ET.Geschichte = raus(/^ge_(epochen|quellen|karikatur)/); ET.Politik = raus(/^ge_(gewalten|wahl)/); }
let K = 'Geschichte', U = 'Quellen und Altertum';
F(K, U, 'quellenarten', 'tabelle', 'Woher wissen wir etwas über früher?', `
Quellenart | Beispiele | Stärke | Vorsicht
Schriftquelle | Urkunde, Brief, Tagebuch | Gedanken und Daten | Verfasser hat eine Absicht
Bildquelle | Gemälde, Foto, Plakat | Kleidung, Orte, Stimmung | kann gestellt sein
Sachquelle | Werkzeug, Münze, Gebäude | direkt aus der Zeit | muss gedeutet werden
Mündliche Quelle | Zeitzeugin, Zeitzeuge | persönlich, lebendig | Erinnerung kann täuschen`);
F(K, U, 'steinzeit', 'tabelle', 'Altsteinzeit und Jungsteinzeit', `
Merkmal | Altsteinzeit | Jungsteinzeit
Nahrung | jagen und sammeln | Ackerbau und Viehzucht
Wohnen | Zelte, Höhleneingänge, umherziehend | feste Häuser, Dörfer
Werkzeuge | Faustkeil, Speer | geschliffenes Beil, Sichel, Webstuhl
Vorräte | wenig | Getreide in Tongefäßen
Zusammenleben | kleine Gruppen | größere Dörfer, Arbeitsteilung`);
F(K, U, 'aegypten', 'pyramide', 'Gesellschaft im alten Ägypten', `
Pharao | Herrscher, gilt als göttlich, bestimmt über alles
Wesir | höchster Beamter, leitet die Verwaltung
Priester und Beamte | Tempel, Steuern, Gericht
Schreiber | notieren Ernten und Abgaben
Handwerker, Händler | Werkzeug, Schmuck, Waren
Bauern | größte Gruppe, ernähren alle, bauen mit
Unten: Ganz unten standen Unfreie, zum Beispiel Kriegsgefangene.`);
F(K, U, 'nil', 'folgen', 'Der Nil und die Hochkultur', `
Links: Bedingungen
Regelmäßiges Hochwasser
Fruchtbarer Schlamm auf den Feldern
Wüste schützt vor Angriffen
Mitte: Leben am Nil
Reiche Ernten und Vorräte
Kalender, Schrift und Vermessung
Gemeinsame Arbeit an Dämmen und Kanälen
Ein Staat mit Verwaltung`);
F(K, U, 'griechenland', 'tabelle', 'Demokratie: Athen und Deutschland heute', `
Merkmal | Athen (5. Jahrhundert v. Chr.) | Deutschland heute
Wer darf mitbestimmen? | nur freie Männer mit Bürgerrecht | alle Deutschen ab 18 Jahren (Bundestag)
Ausgeschlossen | Frauen, Sklaven, Zugezogene | Kinder; Menschen ohne deutschen Pass
Entscheidung | direkt in der Volksversammlung | gewählte Abgeordnete
Ämter | oft durch Los | durch Wahl`);
F(K, U, 'rom', 'zeit', 'Rom: vom Dorf zum Weltreich', `
753 v. Chr. | Gründung nach der Sage
um 500 v. Chr. | Republik, Könige vertrieben
44 v. Chr. | Caesar wird ermordet
27 v. Chr. | Augustus wird erster Kaiser
um 117 | größte Ausdehnung
476 | Ende des Weströmischen Reiches`);
U = 'Mittelalter und Neuzeit';
F(K, U, 'staende', 'pyramide', 'Ständegesellschaft im Mittelalter', `
König | an der Spitze, vergibt Land und Ämter
Erster Stand: Geistliche | beten, lehren, schreiben
Zweiter Stand: Adel | kämpft und schützt, besitzt Land
Dritter Stand: Bauern und Bürger | arbeiten und zahlen Abgaben, rund 90 %
Unten: Der Stand hing meist von der Geburt ab. Ein Aufstieg war kaum möglich.`);
F(K, U, 'lehnswesen', 'kette', 'Das Lehnswesen', `
König (Lehnsherr) | verleiht Land und Ämter
Kronvasallen | Herzöge, Grafen, Bischöfe: schwören Treue
Untervasallen | Ritter, Dienstmannen: Kriegsdienst
Bauern | bearbeiten das Land, leisten Abgaben und Dienste
Unten: Von oben nach unten: Land und Schutz. Von unten nach oben: Treue, Rat und Kriegsdienst.`);
F(K, U, 'grundherrschaft', 'spalten', 'Grundherrschaft: Rechte und Pflichten', `
Grundherr gibt | Land zum Bearbeiten; Schutz; Rechtsprechung
Bauern geben | Abgaben: Getreide, Tiere, Eier; Frondienste auf den Feldern des Herrn; Gehorsam
Unten: Hörige Bauern durften das Land nicht ohne Erlaubnis verlassen.`);
F(K, U, 'stadt', 'vier', 'Leben in der mittelalterlichen Stadt', `
Markt | Handel mit Waren; Marktrecht bringt Geld
Zünfte | Zusammenschluss der Handwerker; Regeln für Preis, Qualität, Ausbildung
Mauer und Tore | Schutz; Tore sind nachts geschlossen
Menschen | Patrizier und Handwerksmeister; Gesellen, Mägde, Arme ohne Bürgerrecht
Unten: „Stadtluft macht frei“: Wer Jahr und Tag in der Stadt lebte, konnte frei werden.`);
F(K, U, 'entdeckungen', 'folgen', 'Europäer erobern Amerika (ab 1492)', `
Suche nach dem Seeweg nach Indien
Gier nach Gold und Gewürzen
Neue Technik: Karavelle, Kompass, Karten
Verbreitung des Christentums
Mitte: 1492: Kolumbus landet in Amerika
Millionen Indigene sterben an Krankheiten und Gewalt
Versklavung und Dreieckshandel
Kartoffel, Mais und Tomate kommen nach Europa
Kolonialreiche entstehen`);
F(K, U, 'reformation', 'folgen', 'Die Reformation', `
Ablasshandel: Geld gegen Erlass von Sündenstrafen
Reichtum und Macht vieler Geistlicher
Buchdruck verbreitet Ideen schnell
Mitte: 1517: Luthers 95 Thesen
Spaltung in evangelisch und katholisch
Bibel auf Deutsch
Bauernkrieg 1524/25
1555: Augsburger Religionsfrieden`);
F(K, U, 'dreissig', 'folgen', 'Der Dreißigjährige Krieg (1618–1648)', `
Streit zwischen Protestanten und Katholiken
Kaiser und Fürsten kämpfen um Macht
Anlass: Prager Fenstersturz 1618
Mitte: Krieg in Mitteleuropa
Millionen Tote durch Gewalt, Hunger und Seuchen
Verwüstete Städte und Dörfer
1648: Westfälischer Frieden
Fürsten werden mächtiger, Kaiser schwächer`);
F(K, U, 'absolutismus', 'saeulen', 'Absolutismus: Herrschaft Ludwigs XIV.', `
Mitte: Macht des Königs
Heer | stehendes Heer, immer bereit
Beamte | treu, vom König bezahlt
Wirtschaft | Merkantilismus: viel ausführen, Zölle auf Einfuhren
Hof | Adel lebt in Versailles unter Kontrolle
Kirche | Herrschaft „von Gottes Gnaden“
Unten: Der Dritte Stand zahlt die Steuern.`);
U = 'Revolutionen und Industrie';
F(K, U, 'franzrev', 'folgen', 'Die Französische Revolution', `
Staat ist hoch verschuldet
Nur der Dritte Stand zahlt fast alle Steuern
Missernten, teures Brot
Ideen der Aufklärung
Mitte: 1789: Revolution in Frankreich
Erklärung der Menschen- und Bürgerrechte
Vorrechte des Adels fallen weg
Hinrichtung des Königs und Schreckensherrschaft
Napoleon übernimmt die Macht`);
F(K, U, 'franzrevzeit', 'zeit', 'Französische Revolution: wichtige Stationen', `
Mai 1789 | Generalstände treffen sich
14. Juli 1789 | Sturm auf die Bastille
Aug. 1789 | Menschenrechte erklärt
1792 | Frankreich wird Republik
1793/94 | Schreckensherrschaft
1799 | Napoleon an der Macht`);
F(K, U, 'industrie', 'folgen', 'Industrielle Revolution', `
Links: Voraussetzungen
Erfindungen: Dampfmaschine, Spinnmaschine
Kohle, Eisen und Kapital
Viele Arbeitskräfte vom Land
Eisenbahn verbindet Städte
Mitte: Fabriken verändern das Leben
Mehr und billigere Waren
Städte wachsen sehr schnell
Kinderarbeit, 12 bis 16 Stunden Arbeit
Luft und Flüsse werden verschmutzt`);
F(K, U, 'sozialefrage', 'spalten', 'Lösungen für die Soziale Frage', `
Mitte: Not der Arbeiterfamilien
Arbeiter | Gewerkschaften; Streiks; Parteien, zum Beispiel SPD
Unternehmer | Werkswohnungen; Kranken- und Hilfskassen
Kirchen | Kolping: Gesellenvereine; Wichern: Rauhes Haus
Staat | Kinderarbeit eingeschränkt (Preußen ab 1839); Sozialversicherung ab 1883`);
F(K, U, 'zeit1848', 'zeit', 'Der Weg zum Deutschen Reich', `
1815 | Wiener Kongress, Deutscher Bund
1832 | Hambacher Fest
1848/49 | Revolution, Paulskirche in Frankfurt
1866 | Preußen besiegt Österreich
1870/71 | Krieg gegen Frankreich
18.1.1871 | Kaiserreich in Versailles ausgerufen`);
U = '20. Jahrhundert';
F(K, U, 'ww1', 'folgen', 'Der Erste Weltkrieg', `
Wettrüsten und Bündnisse
Streit um Kolonien und Macht
Übersteigerter Nationalismus
Anlass: Attentat von Sarajevo, 28. Juni 1914
Mitte: Erster Weltkrieg 1914–1918
Rund 17 Millionen Tote
Ende der Kaiserreiche
Versailler Vertrag 1919
Neue Staaten in Europa`);
F(K, U, 'weimar', 'spalten', 'Weimarer Republik (1918–1933)', `
Fortschritte | Frauenwahlrecht; Grundrechte; Achtstundentag; Kunst, Kino, Radio
Belastungen | Versailler Vertrag; Inflation 1923; Weltwirtschaftskrise ab 1929; Putschversuche von rechts und links
Schwächen der Verfassung | Notverordnungen (Artikel 48); viele kleine Parteien; häufig neue Regierungen`);
F(K, U, 'machtueber', 'zeit', 'Zerstörung der Demokratie 1933/34', `
30.1.1933 | Hitler wird Reichskanzler
28.2.1933 | Nach dem Reichstagsbrand: Grundrechte aufgehoben
23.3.1933 | Ermächtigungsgesetz: Regierung macht Gesetze allein
2.5.1933 | Gewerkschaften zerschlagen
14.7.1933 | NSDAP einzige Partei
2.8.1934 | Hitler ist „Führer und Reichskanzler“`);
F(K, U, 'verfolgung', 'treppe', 'Verfolgung der Juden im Nationalsozialismus', `
1933: Ausgrenzung | Boykott jüdischer Geschäfte, Berufsverbote
1935: Entrechtung | Nürnberger Gesetze: keine gleichen Rechte
1938: Gewalt | Novemberpogrom: Synagogen brennen
ab 1941: Verschleppung | Judenstern, Ghettos, Deportationen
bis 1945: Völkermord | rund 6 Millionen ermordete Juden
Unten: Verfolgt und ermordet wurden auch Sinti und Roma, Kranke und Behinderte, Homosexuelle, politische Gegner und viele andere.`);
F(K, U, 'nsideologie', 'stern', 'Merkmale der NS-Ideologie', `
Mitte: NS-Ideologie
Rassismus | falsche Lehre von „höheren“ und „niederen“ Menschen
Antisemitismus | Hass auf Juden, Sündenböcke
Führerprinzip | einer befiehlt, alle gehorchen
„Volksgemeinschaft“ | schließt viele Menschen aus
Eroberung | Krieg um „Lebensraum“ im Osten
Propaganda | Radio, Plakate, Aufmärsche, Jugendverbände`);
F(K, U, 'kalterkrieg', 'tabelle', 'Kalter Krieg: zwei Blöcke', `
Merkmal | Westen | Osten
Führungsmacht | USA | Sowjetunion
Militärbündnis | NATO (1949) | Warschauer Pakt (1955)
Politik | Demokratie, mehrere Parteien | Herrschaft einer Partei
Wirtschaft | Marktwirtschaft | Planwirtschaft
Deutschland | Bundesrepublik | DDR`);
F(K, U, 'teilung', 'zeit', 'Deutsche Teilung und Einheit', `
1945 | Kriegsende, vier Besatzungszonen
1949 | Gründung von Bundesrepublik und DDR
17.6.1953 | Volksaufstand in der DDR
13.8.1961 | Bau der Berliner Mauer
9.11.1989 | Öffnung der Mauer
3.10.1990 | Deutsche Einheit`);
F(K, U, 'mauerfall', 'folgen', 'Warum fiel die Mauer?', `
Unzufriedenheit: fehlende Freiheit, Mangel an Waren
Reformen in der Sowjetunion unter Gorbatschow
Flucht über Ungarn und Prag
Montagsdemonstrationen: „Wir sind das Volk!“
Mitte: 9. November 1989
Freie Wahlen in der DDR im März 1990
Währungsunion im Juli 1990
Einheit am 3. Oktober 1990
Viele Betriebe im Osten schließen`);
F(K, U, 'brdddr', 'tabelle', 'Leben in Bundesrepublik und DDR', `
Bereich | Bundesrepublik | DDR
Wahlen | frei, mehrere Parteien | Einheitsliste, SED bestimmt
Meinung | Meinungs- und Pressefreiheit | Überwachung durch die Stasi
Reisen | frei | in den Westen kaum möglich
Arbeit | Arbeitslosigkeit möglich | Recht auf Arbeit, kaum Arbeitslose
Waren | große Auswahl | oft Mangel, Grundbedarf billig
Kinderbetreuung | wenig Plätze | gut ausgebaut`);
K = 'Politik'; U = 'Demokratie und Mitwirkung';
F(K, U, 'politikzyklus', 'kreis', 'Politikzyklus', `
Mitte: Politik löst Probleme
Problem | Was ist los? Wen betrifft es?
Auseinandersetzung | Wer will was? Welche Interessen?
Entscheidung | Wer beschließt? Welche Regel?
Umsetzung | Behörden führen das Gesetz aus
Bewertung | Wirkt es? Wer ist unzufrieden?`);
F(K, U, 'streitfrage', 'spalten', 'Pro und Kontra: Wahlrecht ab 16', `
Pro | Jugendliche sind von Politik lange betroffen; Interesse wächst durch Beteiligung; in mehreren Bundesländern bei Landtagswahlen schon möglich
Kontra | viele sind mit 16 leicht zu beeinflussen; Volljährigkeit beginnt mit 18; Wissen über Politik fehlt teilweise
Unten: In Niedersachsen gilt bei Kommunalwahlen: Wählen ab 16 Jahren.`);
F(K, U, 'kompromiss', 'kette', 'Vom Konflikt zum Kompromiss', `
Konflikt nennen | Worum geht es genau?
Interessen klären | Was wollen beide Seiten? Was ist ihnen wichtig?
Möglichkeiten sammeln | mehrere Lösungen aufschreiben
Abwägen | Was nützt wem? Was ist gerecht?
Kompromiss | beide geben nach und gewinnen etwas`);
F(K, U, 'gemeinde', 'spalten', 'Politik in der Gemeinde', `
Mitte: Bürgerinnen und Bürger wählen
Rat | beschließt Haushalt und Satzungen; berät in Ausschüssen
Bürgermeisterin oder Bürgermeister | leitet die Verwaltung; vertritt die Gemeinde
Verwaltung | führt Beschlüsse aus; Bürgerbüro, Bauamt
Unten: Pflichtaufgaben: Schulgebäude, Feuerwehr, Abwasser. Freiwillig: Schwimmbad, Bücherei, Jugendzentrum.`);
F(K, U, 'grundrechte', 'tabelle', 'Grundrechte im Grundgesetz', `
Artikel | Recht | Beispiel
Art. 1 | Schutz der Menschenwürde | niemand darf erniedrigt werden
Art. 2 | freie Entfaltung, Leben, Unversehrtheit | keine Gewalt, freie Hobbys
Art. 3 | Gleichheit vor dem Gesetz | kein Nachteil wegen Herkunft
Art. 4 | Glaubensfreiheit | Religion wählen oder keine haben
Art. 5 | Meinungs- und Pressefreiheit | Kritik an der Regierung
Art. 8 | Versammlungsfreiheit | friedliche Demonstration
Art. 12 | freie Wahl des Berufs | Ausbildung selbst aussuchen`);
F(K, U, 'staatsprinzipien', 'saeulen', 'Die Säulen unseres Staates (Art. 20 GG)', `
Mitte: Bundesrepublik Deutschland
Demokratie | Volk wählt
Rechtsstaat | alle sind an Gesetze gebunden
Sozialstaat | Hilfe in Not
Bundesstaat | 16 Länder mit eigenen Aufgaben
Republik | Staatsoberhaupt auf Zeit
Unten: Artikel 1: Die Würde des Menschen ist unantastbar.`);
F(K, U, 'wahlgrundsaetze', 'tabelle', 'Fünf Wahlgrundsätze', `
Grundsatz | Bedeutung
allgemein | alle Deutschen ab 18 Jahren dürfen wählen
unmittelbar | Stimmen gehen direkt an Personen oder Parteien
frei | niemand darf Druck ausüben, auch Nichtwählen ist erlaubt
gleich | jede Stimme zählt gleich viel
geheim | niemand erfährt, was ich gewählt habe`);
F(K, U, 'gesetzgebung', 'kette', 'Wie ein Bundesgesetz entsteht', `
Gesetzentwurf | von Bundesregierung, Bundestag oder Bundesrat
Erste Lesung | Vorstellung im Bundestag
Ausschuss | Fachleute beraten und ändern
Zweite, dritte Lesung | Debatte und Abstimmung
Bundesrat | Länder stimmen zu oder erheben Einspruch
Unterschrift | Regierung und Bundespräsident
Bundesgesetzblatt | Veröffentlichung
In Kraft | Gesetz gilt für alle`);
F(K, U, 'mitmachen', 'stern', 'Politisch mitwirken', `
Mitte: Beteiligung
Wählen | Gemeinde, Land, Bund, Europa
Schule | Klassensprecher, Schülerrat, Schulvorstand
Parteien und Verbände | Mitglied werden, Jugendorganisation
Demonstration | friedlich, vorher anmelden
Petition | Bitte oder Beschwerde ans Parlament
Bürgerinitiative | gemeinsam für ein Ziel vor Ort`);
U = 'Medien und Recht';
F(K, U, 'medien', 'vier', 'Aufgaben der Medien in der Demokratie', `
Informieren | Nachrichten verständlich und richtig berichten
Meinungsbildung | verschiedene Standpunkte zeigen
Kontrolle | Fehler und Skandale aufdecken („vierte Gewalt“)
Unterhaltung | Filme, Musik, Sport`);
F(K, U, 'fakenews', 'treppe', 'Nachrichten prüfen', `
Quelle | Wer hat es veröffentlicht? Impressum?
Datum | aktuell oder alt?
Beleg | Zahlen, Namen, Links zur Quelle?
Vergleich | berichten andere Medien auch darüber?
Bild | Rückwärtssuche: Woher stammt es?`);
F(K, U, 'gericht', 'tabelle', 'Zivilprozess und Strafprozess', `
Merkmal | Zivilprozess | Strafprozess
Worum geht es? | Streit zwischen Privatpersonen | Straftat
Wer klagt? | Klägerin oder Kläger | Staatsanwaltschaft
Gegenüber | Beklagte oder Beklagter | Angeklagte oder Angeklagter
Ergebnis | Urteil oder Vergleich | Strafe oder Freispruch
Beispiel | Mietschulden, Kaufvertrag | Diebstahl, Körperverletzung`);
F(K, U, 'jugendrecht', 'treppe', 'Rechte und Pflichten nach Alter', `
ab 7 Jahren | beschränkt geschäftsfähig, haftet je nach Einsicht
ab 14 Jahren | strafmündig, Religion selbst bestimmen
ab 16 Jahren | Ausweispflicht, Wahlrecht bei Kommunalwahlen in Niedersachsen
ab 18 Jahren | volljährig, voll geschäftsfähig, Bundestagswahl`);
U = 'Europa und Welt';
F(K, U, 'euorgane', 'tabelle', 'Die Organe der Europäischen Union', `
Organ | Wer sitzt dort? | Aufgabe
Europäischer Rat | Staats- und Regierungschefs | gibt die Richtung vor
Europäische Kommission | 27 Mitglieder, eines je Land | schlägt Gesetze vor, setzt sie um
Europäisches Parlament | 720 Abgeordnete, direkt gewählt | beschließt Gesetze und Haushalt mit
Rat der EU | Fachminister der Länder | beschließt Gesetze und Haushalt mit
Europäischer Gerichtshof | Richterinnen und Richter | wacht über das EU-Recht`);
F(K, U, 'euvor', 'spalten', 'Europäische Union: Vorteile und Schwierigkeiten', `
Vorteile | Frieden zwischen den Mitgliedern; Reisen ohne Grenzkontrollen im Schengen-Raum; gemeinsamer Markt; Euro in vielen Ländern
Schwierigkeiten | Entscheidungen dauern lange; Streit über Geld und Asyl; Unterschiede zwischen armen und reichen Ländern; viele Regeln`);
F(K, U, 'gerechtigkeit', 'tabelle', 'Was ist gerecht?', `
Art | Idee | Beispiel
Leistungsgerechtigkeit | Wer mehr leistet, bekommt mehr | Prämie für gute Arbeit
Bedarfsgerechtigkeit | Jeder bekommt, was er braucht | Wohngeld, Nachteilsausgleich
Chancengerechtigkeit | Alle haben gleiche Startchancen | kostenlose Schule
Gleichheit | Alle bekommen dasselbe | eine Stimme je Person`);
F(K, U, 'frieden', 'spalten', 'Wege zur Friedenssicherung', `
Vereinte Nationen (UN) | 193 Staaten; Sicherheitsrat mit 15 Mitgliedern; Blauhelme
NATO | Militärbündnis, 32 Staaten; Angriff auf einen gilt als Angriff auf alle
EU | Zusammenarbeit und Sanktionen; Hilfe beim Wiederaufbau
Hilfsorganisationen | Rotes Kreuz; medizinische Hilfe, Lebensmittel`);
F(K, U, 'klimapolitik', 'spalten', 'Umwelt und Wirtschaft', `
Staat | Gesetze und Verbote; CO₂-Preis; Förderung, zum Beispiel für Dämmung
Unternehmen | sparsame Maschinen; erneuerbare Energie; langlebige Produkte
Verbraucher | weniger Auto fahren; bewusst kaufen; Energie sparen
Unten: Nachhaltigkeit: Umwelt, Wirtschaft und Soziales sollen zusammenpassen.`);
K = 'Gesellschaft'; U = 'Naturraum und Klima';
F(K, U, 'raumanalyse', 'liste', 'Einen Raum untersuchen: Norwegen', `
Lage | Nordeuropa, Skandinavien, am Atlantik
Hauptstadt | Oslo
Einwohner | rund 5,6 Millionen
Landschaft | Fjorde, Gebirge, Hochflächen
Klima | an der Küste mild durch warme Meeresströmung, innen kalt
Wirtschaft | Erdöl, Erdgas, Fisch, Wasserkraft
Besonderheit | Mitternachtssonne im Norden`);
F(K, U, 'wasserkreislauf', 'kreis', 'Der Wasserkreislauf', `
Mitte: Wasser
Verdunstung | Sonne erwärmt das Wasser, Wasserdampf steigt auf
Kondensation | in der Höhe kühlt der Dampf ab, Wolken entstehen
Niederschlag | Regen, Schnee oder Hagel
Abfluss und Versickern | Bäche, Flüsse, Grundwasser fließen ins Meer`);
F(K, U, 'landschaften', 'tabelle', 'Großlandschaften in Deutschland', `
Landschaft | Höhe | Aussehen | Beispiel
Norddeutsches Tiefland | meist unter 200 m | flach bis hügelig, Seen, Küste | Lüneburger Heide
Mittelgebirge | 200 bis 1 500 m | runde Kuppen, Wald | Harz mit Brocken
Alpenvorland | etwa 400 bis 1 000 m | Hügel, Seen, Moore | Chiemsee
Alpen | bis 2 962 m | steile Felsen, Gletscherreste | Zugspitze`);
F(K, U, 'glazial', 'kette', 'Glaziale Serie: Spuren der Eiszeit', `
Grundmoräne | flach bis hügelig, Lehm, Findlinge, Seen
Endmoräne | Hügelkette am Eisrand
Sander | Schmelzwasser lagert Sand ab, magere Böden
Urstromtal | breites Tal, sammelt das Schmelzwasser
Unten: Reihenfolge in Norddeutschland von Nord nach Süd.`);
F(K, U, 'kueste', 'tabelle', 'Nordsee und Ostsee', `
Merkmal | Nordsee | Ostsee
Verbindung | offen zum Atlantik | Binnenmeer mit schmalen Zugängen
Gezeiten | Tidenhub 2 bis 4 m | kaum spürbar
Salzgehalt | etwa 3,5 % | im Westen bis 1,8 %, im Osten unter 1 %
Küste | Watt, Marsch, Inseln | Förden, Bodden, Steilküste
Schutz | Deiche, Buhnen, Sandvorspülung | Buhnen, Dünen, Deiche`);
F(K, U, 'gezeiten', 'kreis', 'Ebbe und Flut', `
Mitte: Tide: etwa 12 h 25 min
Niedrigwasser | tiefster Wasserstand, Watt liegt frei
Flut | Wasser steigt gut 6 Stunden lang
Hochwasser | höchster Wasserstand
Ebbe | Wasser fällt gut 6 Stunden lang
Unten: Ursache: vor allem die Anziehungskraft des Mondes und die Bewegung von Erde und Mond.`);
F(K, U, 'hoehenstufen', 'pyramide', 'Höhenstufen in den Alpen (Nordseite, ungefähr)', `
Schnee und Fels | über 3 000 m: ewiger Schnee, Gletscher
Matten und Fels | 2 300 bis 3 000 m: Gras, Moos, Flechten
Almen | 1 800 bis 2 300 m: Weiden, einzelne Sträucher
Nadelwald | 1 200 bis 1 800 m: Fichte, Lärche
Laub- und Mischwald | bis 1 200 m: Buche, Ackerbau im Tal
Unten: Je 100 m Höhe wird es ungefähr 0,6 °C kälter.`);
F(K, U, 'platten', 'tabelle', 'Plattengrenzen', `
Bewegung | Was passiert? | Folge | Beispiel
auseinander | Magma steigt auf | neuer Meeresboden, Vulkane | Mittelatlantischer Rücken, Island
aufeinander zu: Ozean unter Kontinent | Platte taucht ab (Subduktion) | Tiefseegraben, Vulkane, Beben | Anden
aufeinander zu: zwei Kontinente | Gestein wird gefaltet | hohes Gebirge, Beben | Himalaya
aneinander vorbei | Platten verhaken sich | starke Erdbeben | San-Andreas-Verwerfung`);
F(K, U, 'erdbeben', 'folgen', 'Erdbeben', `
Platten bewegen sich und verhaken sich
Spannung baut sich über Jahre auf
Gestein bricht plötzlich
Mitte: Erdbeben
Häuser und Brücken stürzen ein
Brände, zerstörte Leitungen
Tsunami bei Beben unter dem Meer
Unten: Schutz: erdbebensicher bauen, warnen, üben`);
F(K, U, 'vulkane', 'tabelle', 'Vulkanarten', `
Merkmal | Schichtvulkan | Schildvulkan
Form | steil und kegelförmig | flach und sehr breit
Lava | zähflüssig, viel Gas | dünnflüssig, wenig Gas
Ausbruch | oft explosiv, Asche und Lava | meist ruhig fließend
Beispiel | Vesuv, Fuji | Mauna Loa (Hawaii)`);
F(K, U, 'regenwald', 'pyramide', 'Stockwerke im tropischen Regenwald', `
Urwaldriesen | bis 60 m: viel Sonne und Wind, Greifvögel
Kronendach | bis 40 m: dicht, Affen, Papageien, Orchideen
Mittlere Bäume | bis 20 m: wenig Licht, Schlangen, Frösche
Strauchschicht | bis 5 m: große Blätter, feucht
Boden | fast dunkel, dünne Humusschicht, Insekten, Pilze`);
F(K, U, 'regenwaldabholzung', 'folgen', 'Abholzung des Regenwaldes', `
Rinderweiden und Soja als Tierfutter
Palmöl-Plantagen
Tropenholz
Bodenschätze und Straßenbau
Mitte: Regenwald verschwindet
Tiere und Pflanzen sterben aus
Boden wird unfruchtbar und abgespült
Mehr CO₂ in der Luft
Indigene verlieren ihren Lebensraum`);
F(K, U, 'desertifikation', 'folgen', 'Wüsten breiten sich aus (Sahel)', `
Zu viele Tiere fressen die Pflanzen ab
Bäume werden als Brennholz gefällt
Ackerbau ohne Pause
Lange Dürren
Mitte: Desertifikation
Boden wird weggeweht
Ernten fallen aus, Hunger
Menschen verlassen ihre Heimat
Unten: Hilfe: Bäume pflanzen, Steinwälle anlegen, sparsam bewässern`);
U = 'Mensch und Raum';
F(K, U, 'stadtland', 'tabelle', 'Leben in der Stadt und auf dem Land', `
Bereich | Stadt | Land
Wohnen | teuer, oft Mehrfamilienhaus | günstiger, oft eigenes Haus
Verkehr | Bus und Bahn fahren oft | Auto meist nötig
Einkauf, Arzt | nahe, große Auswahl | weitere Wege
Freizeit | Kino, Museen, viele Vereine | Natur, Dorfvereine
Umwelt | Lärm, schlechtere Luft | ruhiger, mehr Grün`);
F(K, U, 'stadtviertel', 'stern', 'Stadtviertel und ihre Aufgaben', `
Mitte: Stadt
City | Geschäfte, Büros, Banken; hohe Mieten
Wohngebiet | Häuser, Schulen, Spielplätze
Gewerbegebiet | Betriebe, Baumärkte, nahe der Autobahn
Industriegebiet | Fabriken, Bahnanschluss
Erholung | Parks, Sportplätze, Wasser
Stadtrand | Einfamilienhäuser, Pendler`);
F(K, U, 'landwirtschaft', 'tabelle', 'Landwirtschaft im Vergleich', `
Merkmal | Konventionell | Ökologisch
Dünger | auch Mineraldünger | Mist, Kompost, Klee
Pflanzenschutz | chemische Mittel erlaubt | keine chemisch-synthetischen Mittel
Tierhaltung | mehr Tiere auf wenig Fläche | mehr Platz, Auslauf
Ertrag | höher | niedriger
Preis | niedriger | höher`);
F(K, U, 'tourismus', 'spalten', 'Tourismus: Chancen und Probleme', `
Chancen | Arbeitsplätze; Geld für die Region; Straßen und Schwimmbäder auch für Einheimische
Probleme | Müll und Wasserverbrauch; Landschaft wird zugebaut; Jobs oft nur in der Saison; Mieten steigen
Sanfter Tourismus | mit der Bahn anreisen; kleine Unterkünfte; regionale Produkte; Natur schützen`);
F(K, U, 'strukturwandel', 'zeit', 'Strukturwandel im Ruhrgebiet', `
um 1850 | Zechen und Stahlwerke entstehen
um 1955 | Höhepunkt des Bergbaus
ab 1958 | Kohlekrise: Öl und Importkohle sind billiger
ab 1965 | Universitäten, neue Berufe
ab 1990 | Industriedenkmäler, Freizeit, Logistik
2018 | letzte Steinkohlenzeche schließt`);
U = 'Naturraum und Klima';
F(K, U, 'klimawandel', 'folgen', 'Klimawandel', `
Verbrennung von Kohle, Öl und Gas
Abholzung von Wäldern
Viehhaltung und Reisanbau: Methan
Mitte: Verstärkter Treibhauseffekt
Gletscher und Eis schmelzen, Meeresspiegel steigt
Mehr Hitze, Dürre und Starkregen
Tiere und Pflanzen verlieren Lebensraum
Ernten fallen aus`);
F(K, U, 'treibhaus', 'kette', 'So funktioniert der Treibhauseffekt', `
Sonnenstrahlung | gelangt durch die Atmosphäre zur Erde
Erdoberfläche | nimmt Strahlung auf und erwärmt sich
Wärmestrahlung | Erde strahlt Wärme ab
Treibhausgase | Wasserdampf, CO₂, Methan halten einen Teil zurück
Ergebnis | natürlich etwa +15 °C statt −18 °C
Mensch | zusätzliche Gase erwärmen die Erde weiter`);
U = 'Mensch und Raum';
F(K, U, 'entwicklungsstand', 'tabelle', 'Entwicklungsstand eines Landes messen', `
Bereich | Messgröße | Aussage
Wirtschaft | Einkommen je Einwohner | Wohlstand im Durchschnitt
Gesundheit | Lebenserwartung, Kindersterblichkeit | Ärzte, Ernährung, Wasser
Bildung | Jahre in der Schule, Alphabetisierung | Chancen auf Arbeit
Versorgung | Zugang zu sauberem Wasser und Strom | Lebensqualität
HDI | fasst Einkommen, Gesundheit und Bildung zusammen | Wert zwischen 0 und 1`);
F(K, U, 'migration', 'spalten', 'Warum verlassen Menschen ihre Heimat?', `
Druckfaktoren (Push) | Krieg und Verfolgung; Armut und Arbeitslosigkeit; Dürre, Naturkatastrophen
Sogfaktoren (Pull) | Frieden und Sicherheit; Arbeit und höherer Lohn; Bildung; Verwandte vor Ort`);
F(K, U, 'megastadt', 'folgen', 'Verstädterung: Megastädte wachsen', `
Armut auf dem Land
Hoffnung auf Arbeit und Schule
Viele Geburten
Mitte: Über 10 Millionen Menschen
Elendsviertel ohne Wasser und Kanalisation
Stau und schlechte Luft
Viele arbeiten ohne Vertrag
Zentrum für Handel, Bildung und Ideen`);

/* ================= Religion, Werte und Normen ================= */
K = 'Religion'; U = 'Religionen';
F(K, U, 'fuenfsaeulen', 'saeulen', 'Die fünf Säulen des Islam', `
Mitte: Islam
Schahada | Bekenntnis zu dem einen Gott
Salat | Gebet fünfmal am Tag
Zakat | Abgabe für Bedürftige
Saum | Fasten im Ramadan
Haddsch | Pilgerfahrt nach Mekka, wenn möglich
Unten: Grundlage: Koran und Vorbild des Propheten Mohammed`);
F(K, U, 'abraham', 'spalten', 'Judentum, Christentum, Islam', `
Mitte: Abraham / Ibrahim
Judentum | Tora; Synagoge; Schabbat (Freitagabend bis Samstagabend); Pessach, Jom Kippur
Christentum | Bibel; Kirche; Sonntag; Weihnachten, Ostern
Islam | Koran; Moschee; Freitagsgebet; Zuckerfest, Opferfest
Unten: Gemeinsam: Glaube an einen Gott, Gebet, Hilfe für Arme.`);
F(K, U, 'fernoest', 'tabelle', 'Hinduismus und Buddhismus', `
Merkmal | Hinduismus | Buddhismus
Ursprung | Indien, kein einzelner Gründer | Indien, Siddhartha Gautama (Buddha)
Gott oder Götter | viele Gottheiten, zum Beispiel Vishnu und Shiva | kein Schöpfergott im Mittelpunkt
Leben und Tod | Karma und Wiedergeburt | Karma und Wiedergeburt
Ziel | Erlösung (Moksha) | Erwachen (Nirwana)
Zeichen | Om | Rad der Lehre`);
F(K, U, 'evkath', 'tabelle', 'Evangelisch und katholisch', `
Merkmal | Evangelisch | Katholisch
Leitung | gewählte Synoden, Bischöfe | Papst und Bischöfe
Geistliche | Frauen und Männer, dürfen heiraten | nur Männer, Priester leben ehelos
Sakramente | zwei: Taufe und Abendmahl | sieben
Maria und Heilige | Vorbilder | werden verehrt und um Fürbitte gebeten
Gemeinsam | Bibel, Taufe, Vaterunser, Ostern | Bibel, Taufe, Vaterunser, Ostern`);
F(K, U, 'gotteshaus', 'tabelle', 'Gotteshäuser vergleichen', `
Merkmal | Synagoge | Kirche | Moschee
Wichtigster Ort | Toraschrein | Altar | Gebetsnische (Mihrab)
Ausrichtung | nach Jerusalem | oft nach Osten | nach Mekka
Verkündigung | Lesepult (Bima) | Kanzel oder Ambo | Kanzel (Minbar)
Verhalten | Kopfbedeckung für Männer | ruhig sein | Schuhe ausziehen
Leitung | Rabbinerin, Rabbiner | Pfarrerin, Pfarrer, Priester | Imam`);
U = 'Bibel und Christentum';
F(K, U, 'bibel', 'spalten', 'Aufbau der Bibel', `
Altes Testament | fünf Bücher Mose; Geschichtsbücher; Psalmen und Weisheit; Propheten; Sprache: vor allem Hebräisch
Neues Testament | vier Evangelien; Apostelgeschichte; Briefe; Offenbarung; Sprache: Griechisch
Unten: Bibelstelle lesen: Lk 10,25–37 = Lukasevangelium, Kapitel 10, Verse 25 bis 37`);
F(K, U, 'jesus', 'zeit', 'Stationen im Leben Jesu', `
Geburt | Betlehem, zwischen 7 und 4 v. Chr.
Kindheit | Nazaret in Galiläa
Taufe | durch Johannes im Jordan
Wirken | predigt, heilt, sammelt Jünger
Kreuzigung | Jerusalem, um 30
Auferstehung | Glaube der Christen, Ostern`);
F(K, U, 'umweltjesu', 'tabelle', 'Gruppen zur Zeit Jesu', `
Gruppe | Merkmale | Haltung zu den Römern
Pharisäer | kennen und befolgen die Tora genau | halten Abstand
Sadduzäer | Priester, reiche Familien | arbeiten mit ihnen zusammen
Zeloten | kämpfen für die Freiheit | wollen sie mit Gewalt vertreiben
Zöllner | nehmen Abgaben ein, unbeliebt | arbeiten für sie`);
F(K, U, 'gleichnis', 'kette', 'Gleichnis: Der barmherzige Samariter', `
Überfall | Räuber verletzen einen Mann und lassen ihn liegen
Priester | sieht ihn und geht vorbei
Levit | sieht ihn und geht vorbei
Samariter | hat Mitleid, verbindet die Wunden
Herberge | bringt ihn unter und bezahlt
Bedeutung | Nächster ist, wer meine Hilfe braucht`);
F(K, U, 'schoepfung', 'tabelle', 'Schöpfung und Naturwissenschaft', `
Blick | Biblische Erzählung | Naturwissenschaft
Frage | Wozu gibt es die Welt? | Wie ist die Welt entstanden?
Antwort | Gott hat sie gewollt, sie ist gut | Urknall, Entwicklung der Arten
Sprache | Bilder, Lied, Erzählung | Messungen, Theorien
Folge für uns | Verantwortung für die Schöpfung | Verständnis der Zusammenhänge`);
F(K, U, 'mose', 'kette', 'Mose und der Auszug aus Ägypten', `
Unterdrückung | Israeliten müssen in Ägypten schwer arbeiten
Berufung | Gott spricht am brennenden Dornbusch
Plagen | Pharao will das Volk nicht gehen lassen
Auszug | Weg durch das Schilfmeer
Sinai | zehn Gebote
Ziel | Weg durch die Wüste ins Gelobte Land`);
F(K, U, 'kirchehilft', 'spalten', 'Kirche hilft', `
Diakonie (evangelisch) | Pflegeheime; Kitas; Beratung bei Schulden und Sucht
Caritas (katholisch) | Krankenhäuser; Hilfe für Familien; Flüchtlingshilfe
Weltweit | Brot für die Welt; Misereor; Katastrophenhilfe`);
U = 'Ich und die anderen';
F(K, U, 'identitaet', 'stern', 'Wer bin ich?', `
Mitte: Ich
Körper | Aussehen, Alter, Gesundheit
Fähigkeiten | Stärken, Schwächen, Talente
Gefühle | Freude, Angst, Wut
Beziehungen | Familie, Freunde, Klasse
Herkunft | Sprache, Kultur, Heimat
Werte und Ziele | Was ist mir wichtig?`);
F(K, U, 'freundschaft', 'saeulen', 'Was trägt eine Freundschaft?', `
Mitte: Freundschaft
Vertrauen | Geheimnisse bewahren
Zeit | gemeinsam etwas erleben
Ehrlichkeit | auch Kritik freundlich sagen
Hilfe | da sein, wenn es schwer ist
Unten: Respekt: Jeder darf anders sein.`);
F(K, U, 'konflikt', 'treppe', 'Streit lösen', `
Stopp | durchatmen, niemanden verletzen
Erzählen | jede Seite spricht, die andere hört zu
Gefühle nennen | Ich-Botschaft statt Vorwurf
Lösungen suchen | gemeinsam sammeln
Einigen | Abmachung treffen und später prüfen`);
F(K, U, 'gefuehle', 'tabelle', 'Mit Gefühlen umgehen', `
Gefühl | Zeichen im Körper | Das kann helfen
Wut | Hitze, Fäuste, laute Stimme | Pause, tief atmen, Bewegung
Angst | Herzklopfen, Bauchweh | mit jemandem sprechen, kleine Schritte
Trauer | Tränen, Müdigkeit | Zeit geben, Nähe, Erinnerungen teilen
Freude | Lachen, Energie | teilen, bewusst genießen`);
F(K, U, 'rollen', 'stern', 'Soziale Rollen und Erwartungen', `
Mitte: Eine Person
Schülerin, Schüler | pünktlich sein, lernen
Kind in der Familie | mithelfen, erzählen
Freundin, Freund | zuhören, zusammenhalten
Mitglied im Verein | trainieren, Team unterstützen
Unten: Rollenkonflikt: Zwei Erwartungen passen nicht zusammen, zum Beispiel Training und Familienfeier.`);
F(K, U, 'vorurteil', 'kette', 'Vom Vorurteil zur Ausgrenzung', `
Beobachtung | Ein Mensch verhält sich auf eine bestimmte Weise
Verallgemeinerung | „Die sind alle so.“
Vorurteil | Urteil ohne die Person zu kennen
Diskriminierung | schlechtere Behandlung, Beleidigung
Gegenmittel | kennenlernen, nachfragen, widersprechen`);
F(K, U, 'sucht', 'kette', 'Der Weg in die Sucht', `
Genuss oder Neugier | erster Konsum, Gruppe
Gewöhnung | immer häufiger, größere Menge
Missbrauch | gegen Stress oder Kummer
Abhängigkeit | Kontrolle verloren, Entzugserscheinungen
Hilfe | Vertrauensperson, Beratungsstelle, Therapie`);
U = 'Verantwortung und Werte';
F(K, U, 'goldeneregel', 'tabelle', 'Die Goldene Regel', `
Ausprägung | Formulierung | Beispiel
Verbietend | Was ich nicht will, tue ich anderen nicht an | niemanden auslachen
Gebietend | Was ich mir wünsche, tue ich für andere | Neue in der Klasse einbeziehen
Grenze | Andere wünschen sich nicht immer dasselbe wie ich | nachfragen
Unten: Die Regel findet sich in vielen Religionen und Kulturen.`);
F(K, U, 'wertenormen', 'tabelle', 'Werte, Normen, Sanktionen', `
Begriff | Bedeutung | Beispiel
Wert | Vorstellung davon, was wichtig ist | Ehrlichkeit
Norm | Regel, die einen Wert schützt | Du sollst nicht lügen
Gesetz | Norm, die der Staat festlegt | Betrug ist strafbar
Sanktion | Folge bei Einhaltung oder Verstoß | Lob, Tadel, Strafe`);
F(K, U, 'gewissen', 'stern', 'Was prägt mein Gewissen?', `
Mitte: Gewissen
Familie | Erziehung, Vorbilder
Religion, Weltanschauung | Gebote, Überzeugungen
Freunde | Anerkennung, Gruppendruck
Erfahrungen | eigene Fehler, Mitgefühl
Gesellschaft | Gesetze, Schule, Medien`);
F(K, U, 'ethikansatz', 'tabelle', 'Wie entscheide ich richtig?', `
Ansatz | Leitfrage | Beispiel: Freund hat gestohlen
Folgen | Was bringt am meisten Gutes für alle? | Schaden für den Laden, Strafe, Vertrauen
Pflicht | Welche Regel gilt immer? | nicht stehlen, nicht lügen
Tugend | Wie handelt ein guter Mensch? | mutig ansprechen, Rückgabe begleiten`);
F(K, U, 'menschenrechte', 'spalten', 'Menschenrechte', `
Freiheitsrechte | Leben und Sicherheit; Meinung; Religion
Politische Rechte | wählen; sich versammeln; faires Gericht
Soziale Rechte | Bildung; Arbeit und Erholung; Gesundheit
Unten: Allgemeine Erklärung der Menschenrechte: 10. Dezember 1948, Vereinte Nationen`);
F(K, U, 'kinderrechte', 'stern', 'Kinderrechte (UN-Konvention 1989)', `
Mitte: Kinderrechte
Gleichheit | kein Kind darf benachteiligt werden
Gesundheit | Ärzte, sauberes Wasser, Nahrung
Bildung | Schule für alle
Spiel und Freizeit | Erholung, Kultur
Schutz | vor Gewalt, Krieg und Ausbeutung
Mitsprache | eigene Meinung äußern`);
F(K, U, 'trauer', 'kreis', 'Phasen der Trauer (nach Verena Kast)', `
Mitte: Trauer
Nicht wahrhaben wollen | Schock, Leere
Gefühle brechen auf | Wut, Angst, Weinen, Schuld
Suchen und sich trennen | Erinnerungen, Orte besuchen
Neuer Bezug zur Welt | neue Pläne, Verlust gehört zum Leben
Unten: Jeder Mensch trauert anders. Reihenfolge und Dauer sind verschieden.`);
})();
