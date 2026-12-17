---
title: New File — Eine leere Zeichnung in KulmanLab CAD starten
description: Der Befehl New File löscht die Zeichenfläche und öffnet eine neue leere Zeichnung. Ein Dateiname mit Zeitstempel wird automatisch generiert und im Browser-Speicher gespeichert.
keywords: [neue CAD-Datei, neue Zeichnung, leere Zeichenfläche CAD, neue Zeichnung online erstellen, neue DXF starten, KulmanLab neue Datei, Zeichenfläche zurücksetzen, Zeichnung löschen]
group: file
order: 2
---

# New File

Der Befehl **New File** löscht die Zeichenfläche und startet eine neue leere Zeichnung. Ein eindeutiger Dateiname mit einem Zeitstempel wird automatisch generiert.

## So erstellen Sie eine neue Datei

Klicken Sie auf die Schaltfläche **New File** in der Symbolleiste (Neue-Seite-Symbol) im Datei-Panel. Die Zeichenfläche wird sofort geleert — ohne Eingabeaufforderungen oder Bestätigungsdialoge.

## Was die neue Datei enthält

Eine neu erstellte Datei beginnt mit:

- **Keinen Entitäten** auf der Zeichenfläche.
- **Einem Standard-Layer** namens `0` mit weißer Farbe und Linientyp `Continuous`.
- **Ein Layout-Tab**, `layout1`, ein A4-Blatt mit einem Ansichtsfenster.
- Einem **generierten Dateinamen**, `kulman.dxf` — oder `kulman (2).dxf`, `kulman (3).dxf`, … falls dieser Name bereits vergeben ist.

Aktueller Layer, Farbe, Linientyp, Linienstärke und Stile werden auf ihre Standardwerte zurückgesetzt, egal was die letzte Zeichnung verwendet hat.

Die Datei wird automatisch im Browser-Speicher gespeichert und erscheint im [File Manager](../file-manager/) und kann jederzeit [umbenannt](../file-manager/#eine-datei-umbenennen) werden.

## Die vorherige Zeichnung bleibt erhalten

Das Klicken auf **New File** leert die Zeichenfläche ohne Rückfrage, aber nichts geht verloren: Die zuvor geöffnete Zeichnung ist bereits im Browser-Speicher gesichert und kann über den [File Manager](../file-manager/) wieder geöffnet werden. Um eine Kopie außerhalb des Browsers aufzubewahren, [exportieren](../export-manager/) Sie sie.

## Wann New File vs. Import verwenden

| Situation | Empfohlene Aktion |
|-----------|------------------|
| Eine Zeichnung von Grund auf beginnen | **New File** |
| Eine vorhandene DXF- oder JSON-Datei öffnen | [Import](../import/) |
| Eine Zeichnung kopieren, um an einer Variante zu arbeiten | Aktuelle Datei [exportieren](../export-manager/), dann die Kopie [importieren](../import/) |

## Verwandte Befehle

- [Import](../import/) — eine vorhandene DXF- oder JSON-Zeichnung öffnen
- [Export Manager](../export-manager/) — die Zeichnung herunterladen, bevor Sie neu beginnen
- [File Manager](../file-manager/) — eine frühere Zeichnung aus dem Browser-Speicher wiederherstellen
