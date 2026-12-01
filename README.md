# Tafel-App

Digitale Tafel für den Unterricht – fürs **SMART Board**, den **PC** und das **iPad mit Apple Pencil**.
Läuft komplett im Browser, ohne Installation, ohne Anmeldung und ohne Server: Alles wird nur auf dem eigenen Gerät gespeichert.

**Starten:** `Tafel.html` öffnen – oder nach dem Einrichten von GitHub Pages die Adresse des Repositorys aufrufen.

**Neu (Dezember 2026):** neue Bedienung – wahlweise **Dock** (Leiste unten) oder **Randleiste**, umschaltbar unter ⋯ Mehr › Bedienung. Einfügen nach Fächern mit Suche und Favoriten. Wo was jetzt steht: [Anleitung.md](Anleitung.md).

## Was die Tafel kann (Auswahl)

- Schreiben mit Stift oder Finger, Textmarker, Radierer, Formen mit Winkeln, Maßen, Umfang und Fläche
- Geodreieck, Lineal, Winkelmesser, Zirkel, Taschenrechner, Funktionsplotter
- Einfügen: Bilder, PDF, PowerPoint/Word, Emojis, Mathe-Bausteine, 3D-Körper und Netze, Karten, Formeln
- Übungen: Kärtchen sortieren, Reihenfolge, Zuordnen, Lückentext, Memory, Bild-Puzzle, Zuordnungskästen
- Classroom-Werkzeuge: Timer, Zufall, Würfel, Ampel, Gruppen, Umfrage
- Notizen am Rand, Video abspielen und aufnehmen, Präsentationsmodus

Ausführliche Bedienung: [Anleitung.md](Anleitung.md)

## 📥 Für zu Hause herunterladen (Windows-PC)

Damit lassen sich Tafelbilder zu Hause vorbereiten und in der Schule weiterverwenden – es ist dieselbe App wie am Board.

1. Oben auf dieser Seite **Code › Download ZIP** wählen.
2. Die ZIP-Datei **entpacken** (Rechtsklick › „Alle extrahieren…“) – z. B. nach *Dokumente\Tafel-App*. Nicht direkt aus der ZIP-Datei starten.
3. Im entpackten Ordner **`Desktop-Verknüpfung erstellen.bat`** doppelklicken – danach liegt „Tafel-App“ auf dem Desktop.
   Ohne Verknüpfung: `Tafel starten.bat` doppelklicken (öffnet die Tafel in Edge als eigenes Fenster).
4. Beim ersten Start **👤 Anmelden › 📂 Ordner einrichten** – als Ablageordner am besten denselben, den die Schule nutzt (z. B. den IServ-Ordner über das IServ-Laufwerk oder einen synchronisierten Cloud-Ordner). Dann liegen die zu Hause erstellten Tafeln automatisch auch am Board bereit.
   Ohne gemeinsamen Ordner: Tafel über **📁 Tafel ▾ › 📤 Speichern unter …** als Datei sichern und in der Schule wieder öffnen.

Windows fragt beim ersten Start evtl. „Möchten Sie diese Datei öffnen?“ – mit „Öffnen“ bestätigen.
`Tafel starten (ohne SMART Ink).bat` ist nur für Schul-PCs mit SMART-Software gedacht.
`Tafel online starten (ohne SMART Ink).bat` öffnet dieselbe Fassung wie die über diese Webadresse installierte App (gleiche Tafeln und Einstellungen) und schaltet SMART Ink währenddessen aus – die installierte Edge-App selbst kann das nicht.
Wer nichts herunterladen möchte, kann die Tafel auch einfach über die Webadresse öffnen und dort installieren (Edge › „App installieren“).

## Auf dem iPad mit Apple Pencil

1. Die Seite in **Safari** öffnen.
2. **Teilen › „Zum Home-Bildschirm“** – danach die Tafel über das neue Symbol starten. So läuft sie im Vollbild, auch ohne Internet, und Safari löscht die gespeicherten Tafeln nicht nach einigen Tagen.
3. **Apple Pencil schreibt**, der **Finger** verschiebt die Tafel, zoomt (zwei Finger) und bedient Objekte (antippen, ziehen).
   Liegt die Hand beim Schreiben auf dem Display, wird sie ignoriert.

Hinweise:
- Einen gemeinsamen Ablageordner (z. B. OneDrive/IServ) gibt es nur in Edge oder Chrome am PC. Am iPad werden Tafeln im Browser gespeichert; über **⇅ Import / Export** lassen sie sich als Datei sichern und weitergeben.
- „Fenster als Hintergrund“ (Bildschirm teilen) gibt es am iPad nicht – die Kamera als Hintergrund schon.

## Veröffentlichen mit GitHub Pages

1. Neues Repository anlegen und den Inhalt dieses Ordners hochladen (die Dateien aus `.gitignore` bleiben draußen).
2. Im Repository **Settings › Pages › Build and deployment**: *Deploy from a branch*, Branch `main`, Ordner `/ (root)` – speichern.
3. Nach ein bis zwei Minuten ist die Tafel unter `https://<benutzername>.github.io/<repository>/` erreichbar.

Über https funktioniert die Tafel auch offline und lässt sich installieren (am PC: Edge › „App installieren“, am iPad: „Zum Home-Bildschirm“).

## Eine einzige HTML-Datei bauen (optional)

Für Geräte, auf die man keine Ordner kopieren kann: `Einzeldatei bauen.ps1` (Windows PowerShell) erzeugt daneben `Tafel-App GitHub (eine Datei).html` mit allem eingebettet.

## Datenschutz und Lizenz

Keine Anmeldung, kein Tracking, keine Daten an fremde Server. Externe Inhalte (z. B. YouTube-Videos, GeoGebra) werden nur geladen, wenn man sie selbst einfügt.
Ausführlich: [DATENSCHUTZ.md](DATENSCHUTZ.md) – auch in der App unter ⚙ Einstellungen › „🔒 Datenschutz & Lizenz“.

Lizenz: [MIT](LICENSE). Bestandteile Dritter (PDF.js – Apache-2.0, Karten – Natural Earth, gemeinfrei, Abbildungen von Wikimedia Commons u. a.): [LIZENZEN.md](LIZENZEN.md).
Die Belehrungs-Tafeln sind ohne Gewähr – maßgeblich sind die gültigen Erlasse und die Regeln der Schule.
Wer Rechte an einem Inhalt der App hat und mit der Verwendung nicht einverstanden ist: bitte über „Issues“ melden – der Inhalt wird dann geprüft und gegebenenfalls entfernt.
