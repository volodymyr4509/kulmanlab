---
title: "Bemaßungsstil-Befehl — benannte Bemaßungsstile erstellen und verwalten"
description: "Benannte CAD-Bemaßungsstile für Pfeile, Hilfslinien, Mittelpunktmarken, Text, Genauigkeit, Ausrichtung und DXF-DIMSTYLE verwalten."
keywords: [DimensionStyle, DIMSTYLE, CAD, DXF, KulmanLab]
group: style
order: 8
---

# Bemaßungsstil

Der Befehl `Bemaßungsstil` öffnet einen Dialog zum Erstellen, Bearbeiten, Anzeigen und Auswählen benannter Bemaßungsstile. Jede neue lineare, ausgerichtete, Radius-, Durchmesser- oder Winkelbemaßung kopiert beim Erstellen den *aktuellen* Stil. Vorhandene Bemaßungen sind nicht live mit dem Stil verknüpft.

## Dialog öffnen

- Geben Sie `Bemaßungsstil` im Terminal ein, **oder**
- klicken Sie auf die Beschriftung des Panels **Beschriftung**, um dessen Einstellungen zu öffnen, und dann auf die Schaltfläche **Bemaßungsstil**.

Die Liste links enthält alle sichtbaren Bemaßungsstile. Ein Häkchen kennzeichnet den aktuellen Stil. Klicken Sie einen Stil an, um ihn zu bearbeiten; mit dem Stift neben seinem Namen benennen Sie ihn um.

## Linien und Pfeile

| Feld | Was es steuert |
|---|---|
| Pfeil 1 / Pfeil 2 | Die beiden Pfeilspitzensymbole. Sie lassen sich getrennt wählen. |
| Pfeilgröße | Größe der Pfeilspitzen in Zeichnungseinheiten. |
| Hilfslinienabstand | Abstand zwischen der bemaßten Geometrie und dem Beginn jeder Hilfslinie. |
| Hilfslinienverlängerung | Strecke, um die jede Hilfslinie über die Maßlinie hinausgeht. |
| Mittelpunktmarkierung / Größe | `Keine`, eine zentrale `Markierung` oder Mittellinien (`Linien`) für Radius- und Durchmesserbemaßungen, samt ihrer Größe. |

## Text

| Feld | Was es steuert |
|---|---|
| Textstil | Einmalige Übernahme von Schrift, Texthöhe, Fett, Kursiv und Textrahmen aus einem benannten [TextStyle](../text-style/). |
| Schrift / Texthöhe | Schriftart und Beschriftungshöhe neuer Bemaßungen. |
| Fett / Kursiv / Text mit Rahmen | Formatierung der Beschriftung und ein optionaler rechteckiger Rahmen. |
| Textabstand | Abstand zwischen Maßlinie und Beschriftung. |
| Textausrichtung | Eine von neun Positionen um die Maßlinie. |
| Text ausgerichtet | Dreht die Beschriftung mit der Maßlinie, statt sie waagerecht zu halten. |
| Einheitenformat | Wie Längen geschrieben werden: Scientific, Decimal, Engineering, Architectural, Fractional oder System. |
| Genauigkeit | Genauigkeit für lineare, ausgerichtete, Radius- und Durchmesserwerte, gelesen so, wie das Längeneinheitenformat sie schreibt. |
| Winkeleinheitenformat | Wie Winkel geschrieben werden: Decimal Degrees, Deg/Min/Sec, Gradians oder Radians. |
| Winkelgenauigkeit | Genauigkeit für Winkelwerte, gelesen so, wie das Winkeleinheitenformat sie schreibt. |

Der Textstil ist eine einmalige Übernahme, keine aktive Verknüpfung. Das Ändern eines übernommenen Feldes ändert den Quelltextstil nicht, und spätere Änderungen am Textstil aktualisieren den Bemaßungsstil nicht.

Die Vorschau verwendet dieselben Renderer wie die Zeichenfläche. Wechseln Sie zwischen Linear-, Radius-, Durchmesser- und Winkelbeispielen, um Pfeile, Mittelpunktmarken, Textlage, Genauigkeit und Rahmen vor dem Speichern zu prüfen.

## Stile erstellen, umbenennen und löschen

- **Duplizieren** kopiert den ausgewählten Stil unter dem nächsten freien Namen (`DimStyle1`, `DimStyle2`, …).
- Benennen Sie ihn mit dem Stift in der Stilzeile um. `Standard` kann nicht umbenannt werden.
- **Löschen** entfernt den ausgewählten Stil nur, wenn er weder `Standard` noch der aktuelle Stil ist.

Namen dürfen nicht leer sein, müssen auch unter verborgenen Stilen eindeutig und DXF-gültig sein. Namen mit `` < > / \ " : ; ? * | , = ` `` werden abgelehnt, und **OK** bleibt deaktiviert, bis jeder sichtbare Stil einen gültigen Namen hat.

Aus DXF importierte annotative Stile sind verborgen, weil die annotative Skalierung noch nicht gerendert wird. Ihre Datensätze bleiben in der Zeichnung und werden beim Export erhalten.

## Aktuellen Stil festlegen

**Aktuell setzen** macht den ausgewählten Stil zum Standard für künftige Bemaßungen. Die Auswahlliste neben **Bemaßungsstil** in den Einstellungen des Panels „Beschriftung“ bietet dieselbe Wahl, ohne den Dialog zu öffnen.

Ein Bemaßungsstil wird beim Erstellen kopiert. Vorhandene Bemaßungen ändern sich nicht, wenn der Quellstil bearbeitet, umbenannt oder gelöscht wird. [Dimension Continue](../dim-continue/) kopiert stattdessen den größten Teil seines Aussehens von der Basisbemaßung.

## Änderungen speichern

Es gibt kein Abbrechen: Änderungen werden während der Arbeit gespeichert — wenn Sie den Stil wechseln, duplizieren, löschen, den aktuellen Stil setzen oder den Dialog schließen. **OK**, die Schaltfläche **✕**, ein Klick auf den Hintergrund und `Escape` schließen ihn alle und behalten die Änderungen. Solange ein Stilname ungültig ist, wird nichts gespeichert; korrigieren Sie ihn also vor dem Schließen.

## DXF-Kompatibilität

KulmanLab importiert und exportiert benannte `DIMSTYLE`-Tabelleneinträge einschließlich getrennter Pfeilspitzen, Pfeilgröße, Abstand und Verlängerung der Hilfslinien, Texthöhe und -abstand, Textanbindung und -ausrichtung, Einheitenformat und Genauigkeit für Längen und Winkel, Typ und Größe der Mittelpunktmarke, Rahmen, Textstil-Verweisen und dem Annotativ-Flag. Beim Import haben objektspezifische `DSTYLE`-Überschreibungen Vorrang vor dem benannten Stil. Schrift, Fett und Kursiv sind keine `DIMSTYLE`-Felder: Sie kommen nur über einen referenzierten, von `Standard` verschiedenen Textstil zurück, der zu ihnen passt.

Beim Export verwenden referenzierte `STYLE`-Datensätze variable Höhe (`40 = 0`) und behalten die zuletzt verwendete Höhe in Gruppe `42`. So überschreibt eine feste Textstilhöhe in anderen CAD-Anwendungen nicht die eigene Texthöhe des Bemaßungsstils.

## Verwandte Befehle

- [Dimension Linear](../dim-linear/)
- [Dimension Aligned](../dim-aligned/)
- [Dimension Continue](../dim-continue/)
- [Dimension Radius](../dim-radius/)
- [Dimension Diameter](../dim-diameter/)
- [Dimension Angular](../dim-angular/)
- [TextStyle](../text-style/)
