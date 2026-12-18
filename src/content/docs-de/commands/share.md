---
title: "Teilen — Einen Link senden, der eine Kopie Ihrer Zeichnung öffnet, über Google Drive"
description: "Das Fenster Teilen speichert die Zeichnung in Ihrem Google Drive und erstellt einen Link. Jeder mit dem Link öffnet in KulmanLab eine eigene Kopie, ohne Anmeldung, und Ihre Zeichnung ändert sich nie."
keywords: [CAD-Zeichnung teilen, DXF-Link teilen, Zeichnung online teilen, Google Drive CAD teilen, CAD-Datei per Link senden, KulmanLab teilen, CAD-Zeichnung per Link ansehen, Per Link teilen]
group: file
order: 5
---

# Teilen

Der Befehl `Teilen` erstellt einen Link zur aktuellen Zeichnung. Schalten Sie **Per Link teilen** ein, dann speichert KulmanLab die Zeichnung in Ihrem Google Drive und gibt Ihnen einen Link; wer ihn öffnet, erhält **eine eigene Kopie** in seinem Browser, ohne Anmeldung. Nichts, was er ändert, erreicht Ihre Zeichnung.

## So teilen Sie eine Zeichnung

1. Klicken Sie oben rechts auf dem Bildschirm auf **Über Google Drive teilen**, oder geben Sie `Teilen` im Terminal ein. Das Fenster **Teilen** öffnet sich.
2. Schalten Sie **Per Link teilen** ein. Beim ersten Mal öffnet Google ein Anmeldefenster und bittet um Zugriff auf die Dateien, die KulmanLab in Ihrem Drive speichert.
3. KulmanLab speichert die Zeichnung und zeigt den Link an. Klicken Sie auf **Kopieren** und senden Sie ihn an alle, die die Zeichnung sehen sollen.

Schließen Sie das Fenster mit dem ✕, mit einem Klick außerhalb oder mit `Escape`. Der Link funktioniert auch nach dem Schließen weiter.

## Was das Fenster zeigt

- **Die Zeichnung.** Ihr Dateiname mit der Anzahl ihrer **Objekte**, **Layer** und **Layouts** sowie ihrer **Größe**, damit Sie sehen, was geteilt wird.
- **Per Link teilen.** Der Schalter. Aus: Die Zeichnung ist nicht geteilt. Ein: Jeder mit dem Link kann eine Kopie öffnen.
- **Eine kurze Erklärung.** Die Zeichnung wird als Datei im Ordner KulmanLab in Ihrem Google Drive gespeichert, und KulmanLab sieht nur die Dateien, die es dort selbst gespeichert hat. Der Link öffnet sich in KulmanLab ohne Anmeldung, jeder bekommt eine eigene Kopie, und wenn Sie das Teilen ausschalten oder die Datei löschen, öffnet der Link die Zeichnung nicht mehr.
- **Synchronisierungsstatus und der Link,** sobald das Teilen eingeschaltet ist (unten).

## Den Link aktuell halten

Ein Link öffnet die Zeichnung **so, wie sie bei der letzten Synchronisierung war**, nicht wie sie jetzt ist. Ist das Teilen eingeschaltet, zeigt das Fenster *Mit Google Drive synchronisiert* mit der Uhrzeit und vergleicht die Datei anhand ihres Inhalts mit Ihrer Zeichnung:

| Meldung | Bedeutung |
|---|---|
| Der Link öffnet die Zeichnung, wie sie jetzt ist. | Seit der letzten Synchronisierung hat sich nichts geändert. |
| Die Zeichnung hat sich seitdem geändert. Synchronisieren Sie, um die Änderungen zu teilen. | Sie haben sie bearbeitet. Die Schaltfläche **Jetzt synchronisieren** wird hervorgehoben. |

Klicken Sie auf **Jetzt synchronisieren**, um die Zeichnung erneut in dieselbe Drive-Datei zu speichern. Der Link selbst ändert sich nie.

Die Datei ist ein JSON der Zeichnung, dieselbe Datei, die der [Exportmanager](../export-manager/) in Drive schreibt, wenn Sie diese Zeichnung als JSON exportieren; ein Export dort aktualisiert also auch, was der Link öffnet.

## Was die andere Person sieht

Der Link lädt KulmanLab, liest die Datei aus Drive und behält sie als **neue Zeichnung im eigenen Browser**. Das Terminal sagt ihr: *<Datei> geöffnet, mit Ihnen geteilt: Es ist Ihre eigene Kopie in diesem Browser, das Original bleibt unverändert.* Die Adressleiste kehrt zur eigenen Adresse der App zurück, und die Zeichnung wird wie jede andere im [Dateimanager](../file-manager/) gespeichert.

Ein Link, der in einen Tab eingefügt wird, in dem KulmanLab schon geöffnet ist, öffnet die Zeichnung ebenfalls dort. Wurde der Link ausgeschaltet oder die Datei gelöscht, erscheint die Warnung *Die geteilte Zeichnung lässt sich nicht mehr öffnen*, und die zuletzt verwendete Zeichnung öffnet sich wie gewohnt. Schlägt die Verbindung fehl, rät die Warnung, sie zu prüfen und den Link erneut zu öffnen.

## Das Teilen beenden

Schalten Sie **Per Link teilen** aus oder löschen Sie die Datei aus Ihrem Google Drive. Der Link öffnet die Zeichnung dann nicht mehr. Bereits erstellte Kopien bleiben bei ihren Besitzern.

## Wenn das Teilen fehlschlägt

| Meldung | Was zu tun ist |
|---|---|
| Google hat für diese Datei keinen öffentlichen Link erlaubt | Arbeits- und Schulkonten sperren das Teilen außerhalb der Organisation oft. Verwenden Sie ein privates Konto oder [exportieren](../export-manager/) Sie die Datei und senden Sie sie stattdessen. |
| Der Zugriff auf Google Drive wurde nicht erlaubt | Sie haben das Google-Fenster geschlossen oder abgelehnt. Schalten Sie den Schalter erneut ein und erlauben Sie den Zugriff. |
| Das Google-Anmeldefenster wurde blockiert | Erlauben Sie Pop-ups für die Website und versuchen Sie es erneut. |

## Gut zu wissen

- Die Datei in Drive ist auf **jeder mit dem Link kann ansehen** gesetzt. Geben Sie den Link nur an Personen weiter, die die Zeichnung sehen sollen.
- Das Teilen braucht Google. In Ländern, in denen Google nicht erreichbar ist, werden die Schaltfläche Teilen und der Befehl `Teilen` nicht angezeigt.

## Verwandte Befehle

- [Exportmanager](../export-manager/) — DXF oder JSON auf Ihrem Computer oder in Google Drive speichern
- [Import](../import/) — eine Zeichnung von Ihrem Computer oder aus Google Drive öffnen
- [Dateimanager](../file-manager/) — im Browser gespeicherte Zeichnungen, auch geöffnete geteilte Kopien
