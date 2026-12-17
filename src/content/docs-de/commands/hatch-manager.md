---
title: Hatch Manager-Befehl — .pat-Muster durchsuchen und hochladen
description: Der Hatch Manager-Befehl öffnet einen Dialog zum Durchsuchen von Hatch-Mustern mit einer Live-Vorschau und zum Hochladen eigener .pat-Musterdateien. Hochgeladene Muster werden im Browser gespeichert und überlagern eingebaute Muster mit demselben Namen.
keywords: [hatch manager, benutzerdefiniertes hatch-muster CAD, pat-datei hochladen, acad.pat, hatch-musterbibliothek, ANSI31, kulmanlab]
group: style
order: 4
---

# Hatch Manager

Der Befehl `Schraffurmanager` öffnet einen Dialog zum Durchsuchen von Hatch-Mustern mit einer Live-Vorschau und zum Hochladen eigener `.pat`-Musterdateien zur Verwendung mit [Hatch](../hatch/).

## Den Hatch Manager öffnen

Geben Sie `Schraffurmanager` im Terminal ein oder klicken Sie unten in der Musterauswahl auf **Schraffurmanager**. Dies ist getrennt von der Musterauswahl, die sich öffnet, wenn Sie auf den **Pattern**-Chip eines Hatch klicken — die Auswahl wählt ein Muster für einen einzelnen Hatch, der Hatch Manager ist, wo Sie `.pat`-Dateien hinzufügen oder entfernen.

## Mustergruppen

| Gruppe | Inhalt |
|--------|--------|
| **User** | Muster, die Sie aus `.pat`-Dateien hinzugefügt haben, nach Namen aufgelistet (wird erst angezeigt, sobald Sie eines hinzugefügt haben) |
| **Standard** | `SOLID` plus die eigene Mustertabelle dieser Zeichnung — jede neue Zeichnung startet mit derselben eingebauten Bibliothek, genau wie ihre Layer und Linientypen |

Klicken Sie auf ein beliebiges Muster in der Liste (oder verwenden Sie `↑`/`↓`), um es rechts in der Vorschau anzuzeigen — eine Vorschau, gezeichnet mit demselben Code, mit dem die Zeichenfläche gefüllt wird, sodass sie genau zeigt, was die Zeichnung anzeigen wird, plus Name, Beschreibung und Linienanzahl des Musters.

## Eine benutzerdefinierte Musterdatei hochladen

1. Klicken Sie in der Fußzeile des Dialogs auf **.pat-Datei hinzufügen**.
2. Wählen Sie eine `.pat`-Datei — das übliche Hatch-Musterformat. Eine einzelne Datei definiert oft viele benannte Muster auf einmal; alle erscheinen als separate Einträge in der Gruppe **User**, nach Namen aufgelistet. Die Datei selbst wird nicht aufbewahrt.
3. Die Muster werden dauerhaft im Browser (IndexedDB) gespeichert und beim nächsten Öffnen von KulmanLab CAD automatisch neu geladen.

Das Hochladen einer Datei, die ein Muster mit demselben Namen wie ein eingebautes definiert, **überlagert** den Standard — dies ist der unterstützte Weg, um maßgebliche Musterdefinitionen zu erhalten: Laden Sie eine echte `acad.pat` hoch, und ihre Versionen von ANSI31 und den anderen Standardnamen übernehmen von KulmanLabs eigenen Näherungen.

Wenn eine Zeichnung auf einen Musternamen verweist, der nicht in Ihrer Bibliothek ist — importiert aus einer DXF, die ein Muster aus einer nicht hochgeladenen `acad.pat` verwendet hat — wird der Hatch dennoch gerendert, mit `ANSI31` als Platzhalter, statt auf eine flache, musterlose Füllung zurückzufallen.

## Ein Muster entfernen

Klicken Sie auf das **×** neben einem Muster in der Gruppe **User**, um es zu entfernen. Jedes Muster wird einzeln entfernt. Jeder Hatch, der es verwendet, fällt auf `ANSI31` zurück, sofern die Zeichnung kein eingebautes Muster mit demselben Namen hat. Eingebaute **Standard**-Muster können nicht entfernt werden.

## Tastaturreferenz

| Taste | Aktion |
|-------|--------|
| `↑` / `↓` | Auswahl in der Musterliste nach oben oder unten bewegen |
| `Escape` | Hatch Manager schließen |

## Verwandte Befehle

- [Hatch](../hatch/) — füllt eine angeklickte Fläche mit dem zuletzt in der Musterauswahl gewählten Muster
- [Font Manager](../font-manager/) — dasselbe Hochlade-/Durchsuch-Muster, für benutzerdefinierte Schriftarten statt Hatch-Muster
