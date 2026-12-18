---
title: Import — DXF- oder JSON-Dateien von Ihrem Computer oder aus Google Drive öffnen
description: "Mit dem Befehl Import öffnen Sie DXF- oder KulmanLab-JSON-Dateien von Ihrem Computer oder aus Google Drive in KulmanLab CAD. Unterstützt Linien, Kreise, Bögen, Ellipsen, Polylinien, Splines, Punkte, Text, Bemaßungen, Führungslinien, Schraffuren, Solids und Blockreferenzen."
keywords: [DXF-Datei importieren, aus Google Drive importieren, DXF im Browser öffnen, CAD-Datei online importieren, DXF-Datei öffnen, DXF-Viewer Browser, JSON CAD importieren, KulmanLab import, kostenloser CAD DXF-Viewer, Zeichnung laden, DXF im Browser]
group: file
order: 1
---

# Import

Der Befehl **Import** lädt eine vorhandene Zeichnung in KulmanLab CAD, von Ihrem Computer oder aus Ihrem Google Drive. Sowohl das Standardformat **DXF** als auch das eigene **JSON**-Format von KulmanLab werden unterstützt.

## So importieren Sie eine Datei

1. Klicken Sie auf die Schaltfläche **Import** in der Symbolleiste (Ordner-Symbol) im Datei-Panel oben auf dem Bildschirm. Ein kleines Menü mit zwei Einträgen öffnet sich: **Von diesem Computer** und **Aus Google Drive**.
2. Wählen Sie **Von diesem Computer** oder geben Sie `Importieren` im Terminal ein. Die Dateiauswahl Ihres Browsers öffnet sich. Navigieren Sie zu Ihrer Zeichnungsdatei und wählen Sie sie aus.
3. Die Zeichnung wird auf die Zeichenfläche geladen, und die Ansicht passt sich automatisch allen Objekten an. Bei großen Dateien läuft unter der Symbolleiste ein Balken, bis die Zeichnung erscheint.

Alternativ können Sie eine Datei direkt auf die Zeichenfläche ziehen und ablegen.

## Aus Google Drive importieren

Wählen Sie im Import-Menü **Aus Google Drive** oder geben Sie `GoogleDriveImport` im Terminal ein.

1. Beim ersten Mal öffnet Google ein Anmeldefenster und bittet um Zugriff. KulmanLab bittet nur um die Dateien, die es selbst öffnet oder speichert, nie um den Rest Ihres Drive.
2. Die eigene Dateiauswahl von Google zeigt die DXF- und JSON-Dateien unter **Meine Ablage** und **Für mich freigegeben**. Wählen Sie eine aus.
3. Die Datei wird heruntergeladen und genau wie eine Datei von Ihrem Computer importiert — dieselben Formate, dieselbe Benennung, derselbe Ladebalken. Das Original in Drive wird nur gelesen, nie verändert.

Eine DXF, die Drive unter einem allgemeinen Dateityp ablegt, wird nicht aufgelistet; laden Sie sie herunter und importieren Sie sie stattdessen **von diesem Computer**.

Schlägt der Import fehl, sagt das Terminal warum: *Die Datei konnte nicht aus Google Drive geöffnet werden — prüfen Sie die Verbindung und versuchen Sie es erneut*, oder *Diese Datei ist in Google Drive nicht mehr verfügbar*, wenn sie verschoben oder gelöscht wurde. Wo Google nicht erreichbar ist, überspringt die Schaltfläche Import das Menü und öffnet direkt die Dateiauswahl.

## Unterstützte Dateiformate

| Format | Erweiterung | Verwendung |
|--------|-------------|------------|
| **DXF** | `.dxf` | Zeichnungen aus FreeCAD, LibreCAD oder anderen CAD-Werkzeugen |
| **JSON** *(nativ)* | `.json` | Zeichnungen, die zuvor aus KulmanLab CAD gespeichert wurden — vollständige Wiedergabetreue |

## Was beim DXF-Import übernommen wird

KulmanLab analysiert die folgenden DXF-Entitätstypen:

| Entitätstyp | DXF-Code | Hinweise |
|-------------|----------|---------|
| Linie | `LINE` | |
| Kreis | `CIRCLE` | |
| Bogen | `ARC` | |
| Ellipse | `ELLIPSE` | |
| Polylinie | `LWPOLYLINE`, `POLYLINE` | Polygon- und Vielflächennetze werden übersprungen |
| Spline | `SPLINE` | |
| Punkt | `POINT` | |
| Text | `TEXT`, `MTEXT` | |
| Bemaßung | `DIMENSION` | |
| Mehrfachführungslinie | `MULTILEADER` | |
| Leader | `LEADER` | Wird als Multileader ohne eigenen Text gelesen; die danebenstehende Beschriftung wird als Text gelesen |
| Hatch | `HATCH` | Mustername, Skalierung und Winkel werden gelesen; ein Name, der nicht in Ihrer Musterbibliothek ist, fällt auf ANSI31 zurück. Siehe [Hatch](../hatch/) |
| Block Reference | `INSERT` | Gezeichnet, wie die Datei sie gespeichert hat: Attributwerte sichtbar, vom Zustand eines dynamischen Blocks ausgeblendete Entitäten weggelassen |
| Solid | `SOLID` | Flache Füllung mit drei oder vier Ecken, etwa die schwarzen Felder eines Maßstabsbalkens |

Layerdefinitionen, Linientyptabellen sowie Text-, Führungslinien- und Bemaßungsstile werden ebenfalls aus der DXF-Datei importiert, sofern vorhanden.

Auch Layouts werden übernommen, jedes mit eigenem Papierformat, eigenen Ansichtsfenstern und Entitäten, und ihre Tabs öffnen sich in der Reihenfolge der Datei. Was auf einem Layout gezeichnet ist — ein Schriftfeld, ein Rahmen, Notizen —, bleibt auf diesem Layout, statt im Modellbereich zu landen.

Entitäten mit nicht unterstützten DXF-Typen werden übersprungen — der Rest der Zeichnung wird trotzdem geladen, und das Terminal listet jeden übersprungenen Typ mit Anzahl auf.

## Dateiname und Speicherung

Die importierte Datei behält ihren ursprünglichen Namen. Ist dieser Name bereits von einer anderen gespeicherten Zeichnung belegt, wird automatisch ein Suffix im Stil von Finder/Explorer angehängt (`myplan (2)`, `myplan (3)`, …), sodass der bestehende Eintrag niemals überschrieben wird. Sie können die Datei anschließend über den [File Manager](../file-manager/#eine-datei-umbenennen) umbenennen.

Die Zeichnung wird nach dem Import automatisch im Browser-Speicher (IndexedDB) gespeichert, sodass sie im Panel [File Manager](../file-manager/) erscheint und Seitenneulades übersteht. Kann der Browser sie nicht speichern (sein Speicher ist voll oder gesperrt), warnt das Terminal einmal, dass Ihre Änderungen beim Schließen des Tabs verloren gehen, und rät, die Zeichnung zu exportieren, um Ihre Arbeit zu behalten.

## Was mit der aktuellen Zeichnung passiert

Beim Import wird die aktuelle Zeichenfläche ersetzt. Es gibt keine Zusammenführung oder Ergänzung. Die zuvor geöffnete Zeichnung ist bereits im Browser-Speicher gesichert und kann über den [File Manager](../file-manager/) wieder geöffnet werden.

## Beim Start

KulmanLab öffnet beim Laden der Seite automatisch die zuletzt bearbeitete Datei. Wenn keine gespeicherten Dateien vorhanden sind, wird eine Standard-Beispielzeichnung geladen.

## Fehlerbehebung

| Problem | Wahrscheinliche Ursache | Lösung |
|---------|------------------------|--------|
| Zeichenfläche ist nach dem Import leer | Die Datei enthält nur Entitätstypen, die nicht gelesen werden | Diese werden übersprungen — das Terminal listet jeden übersprungenen Typ mit Anzahl auf, zum Beispiel `Could not read 3DFACE: 12`. Eine Datei, die gar keine gültige Zeichnung ist, meldet `Could not read <file>: not a valid drawing file` |
| Import-Schaltfläche reagiert nicht | Browser hat die Dateiauswahl blockiert | Klicken Sie die Schaltfläche erneut; manche Browser erfordern eine neue Benutzergeste |
| Bemaßungen sehen falsch aus | DXF aus einem Werkzeug, das nicht standardkonforme Bemaßungsgeometrie schreibt | Aus der Quellanwendung erneut mit einer aktuellen DXF-Version exportieren |

## Verwandte Befehle

- [Export Manager](../export-manager/) — aktuelle Zeichnung als DXF oder JSON speichern, auf Ihrem Computer oder in Google Drive
- [Teilen](../share/) — einen Link senden, der eine Kopie der Zeichnung öffnet
- [File Manager](../file-manager/) — im Browser gespeicherte Zeichnungen durchsuchen und wiederherstellen
- [New File](../new-file/) — eine leere Zeichnung starten
