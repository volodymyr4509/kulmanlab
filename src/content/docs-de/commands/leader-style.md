---
title: Befehl Führungsstil — Führungslinienstile verwalten
description: Erstellen Sie CAD-Führungslinienstile mit Pfeilspitze, Anbindung, Abstand, Drehung, Schrift, Höhe und Textrahmen.
keywords: [Führungsstil CAD, Führungslinienstil, MLEADERSTYLE, Pfeilspitze CAD, Textanbindung, DXF Stil, kulmanlab]
group: style
order: 7
---

# LeaderStyle

Der Befehl `Führungsstil` öffnet einen Dialog zum Erstellen, Bearbeiten und Auswählen benannter Führungslinienstile. Jede neue [Führungslinie](../leader/) kopiert beim Erstellen die Linien- und Texteinstellungen des *aktuellen* Stils.

## Dialog öffnen

- Geben Sie `Führungsstil` im Terminal ein, **oder**
- klicken Sie auf die Beschriftung des Panels **Beschriftung**, um dessen Einstellungen zu öffnen, und dann auf die Schaltfläche **Führungslinienstil**.

Die Liste links enthält alle sichtbaren Führungslinienstile. Ein Häkchen kennzeichnet den aktuellen Stil. Klicken Sie einen Stil an, um ihn zu bearbeiten; mit dem Stift neben seinem Namen benennen Sie ihn um.

## Einstellungen der Führungslinie

| Feld | Was es steuert |
|---|---|
| Textanbindung | Wo die Anlandung auf die Beschriftung trifft: Oben, Mitte, Unten oder Unterstrichen |
| Pfeilspitze | Das Symbol an jeder Armspitze, gewählt in der visuellen Pfeilspitzenauswahl |
| Pfeilgröße | Die Größe der Pfeilspitze in Zeichnungseinheiten |
| Abstand zur Anlandung | Abstand zwischen dem Ende der Anlandung und dem Text |
| Textdrehung | Drehung der Beschriftung in Grad; Leeren des Feldes setzt sie auf `0` zurück |

## Texteinstellungen

| Feld | Was es steuert |
|---|---|
| Textstil | Übernimmt Schrift, Texthöhe, Fett und Kursiv aus einem benannten [TextStyle](../text-style/) |
| Schrift | Schriftart der Beschriftung neuer Führungslinien |
| Texthöhe | Beschriftungshöhe in Zeichnungseinheiten |
| Fett / Kursiv | Unabhängige Formatierungsvorgaben |
| Text mit Rahmen | Zeichnet einen rechteckigen Rahmen um die Beschriftung |

Der Textstil ist eine einmalige Übernahme, keine aktive Verknüpfung. Das Ändern eines übernommenen Wertes ändert den Quelltextstil nicht, und spätere Änderungen am Textstil aktualisieren den Führungslinienstil nicht.

Die Vorschau verwendet denselben Renderer wie die Zeichenfläche und aktualisiert sich sofort. Der Zoomwert zeigt den Maßstab, mit dem Pfeil, Anlandung und Text vollständig in die Vorschau eingepasst werden.

## Stile erstellen, umbenennen und löschen

- **Duplizieren** kopiert den ausgewählten Stil unter dem nächsten freien Namen (`Leader1`, `Leader2`, …).
- Benennen Sie ihn mit dem Stift in der Stilzeile um. `Standard` kann nicht umbenannt werden.
- **Löschen** entfernt den ausgewählten Stil nur, wenn er weder `Standard` noch der aktuelle Stil ist.

Namen dürfen nicht leer sein, müssen auch unter verborgenen Stilen eindeutig und DXF-gültig sein. Namen mit `` < > / \ " : ; ? * | , = ` `` werden abgelehnt, und **OK** bleibt deaktiviert, bis jeder sichtbare Stil einen gültigen Namen hat.

Aus DXF importierte annotative Stile sind derzeit verborgen, weil die annotative Skalierung noch nicht gerendert wird. Ihre Datensätze bleiben in der Zeichnung erhalten.

## Aktuellen Stil festlegen

**Aktuell setzen** macht den ausgewählten Stil zum Standard für künftige Führungslinien. Die Auswahlliste neben **Führungslinienstil** in den Einstellungen des Panels „Beschriftung“ bietet dieselbe Wahl, ohne den Dialog zu öffnen.

Ein Führungslinienstil wird beim Erstellen kopiert. Vorhandene Führungslinien sind nicht live verknüpft und ändern sich nicht, wenn ein Stil bearbeitet, umbenannt oder gelöscht wird.

## Änderungen speichern

Es gibt kein Abbrechen: Änderungen werden während der Arbeit gespeichert — wenn Sie den Stil wechseln, duplizieren, löschen, den aktuellen Stil setzen oder den Dialog schließen. **OK**, die Schaltfläche **✕**, ein Klick auf den Hintergrund und `Escape` schließen ihn alle und behalten die Änderungen. Solange ein Stilname ungültig ist, wird nichts gespeichert; korrigieren Sie ihn also vor dem Schließen.

| Taste | Aktion |
|---|---|
| `↑` / `↓` | Durch die Stilliste bewegen, wenn der Fokus nicht in einem Eingabefeld liegt |
| `Escape` | Den Dialog schließen und die Änderungen behalten |

## DXF-Kompatibilität

KulmanLab importiert und exportiert `MLEADERSTYLE`-Datensätze. Name, Pfeilspitze, Pfeilgröße, Anlandungsabstand, Texthöhe, Textanbindung, Rahmen und Annotativ-Flag werden als Felder des benannten Stils übertragen. Beim Export verweist Gruppe `342` auf den TextStyle, dessen Schrift, Fett, Kursiv und Höhe zum Führungslinienstil passen; ohne Treffer wird `Standard` verwendet. Dieser DXF-Verweis macht die Übernahme in der App nicht zu einer Live-Verknüpfung. Die Textdrehung wird nicht im Stildatensatz gespeichert. Die eine Einstellung Textanbindung wird in das linke und das rechte Anbindungsfeld geschrieben, damit sie korrekt bleibt, wenn eine Führungslinie die Seite wechselt.

## Verwandte Befehle

| Befehl | Was er tut |
|---|---|
| [Leader](../leader/) | Zeichnet eine Mehrfachführungslinie mit dem aktuellen Stil |
| [LeaderAdd](../leader-add/) | Fügt einer vorhandenen Führungslinie einen Pfeilspitzen-Arm hinzu |
| [LeaderRemove](../leader-remove/) | Entfernt einen Arm von einer Führungslinie mit mehreren Armen |
| [TextStyle](../text-style/) | Liefert Texteinstellungen über die Schnellübernahme |
