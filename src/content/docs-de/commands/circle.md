---
title: Circle-Befehl — Mittelpunkt, Durchmesser, 2P und 3P
description: Der Circle-Befehl zeichnet einen Kreis aus Mittelpunkt und Radius oder Durchmesser, aus den zwei Enden eines Durchmessers oder durch drei Punkte. Griffpunkte ändern seine Größe durch Ziehen, und er wird als CIRCLE-Element über DXF übertragen.
keywords: [CAD-Kreisbefehl, Kreis zeichnen CAD, Kreisradius-Eingabe, Kreis-Griffpunkt-Größenänderung, CIRCLE DXF-Element, dimradius Kreis, kulmanlab]
group: shapes
order: 4
---

# Circle

Der `Kreis`-Befehl zeichnet einen Kreis auf eine von vier Arten; zu Beginn gilt Mittelpunkt und Radius. Nachdem der Mittelpunkt geklickt wurde, können Sie den Radius entweder durch Klicken eines zweiten Punktes auf der Zeichenfläche oder durch Eingabe einer genauen Zahl festlegen — beide Optionen sind gleichzeitig verfügbar.

## Einen Kreis zeichnen

1. Geben Sie `Kreis` im Terminal ein oder klicken Sie auf die Schaltfläche **Circle** in der Symbolleiste.
2. **Mittelpunkt klicken**, oder geben Sie `X,Y` ein und drücken Sie **Enter** für eine genaue Koordinate.
3. Radius festlegen — entweder:
   - **Beliebigen Punkt klicken** auf der Zeichenfläche — der Abstand vom Mittelpunkt wird zum Radius, oder
   - **Radius eingeben** und **Enter** drücken für einen genauen Wert.

Der Kreis wird sofort platziert und der Befehl endet.

```
  Mittelpunkt ●
               \  Radiuslinie Vorschau
                \
                 ● ← hier klicken, oder eine Zahl eingeben
```

In der Radius-Phase zeigt die Live-Vorschau den Kreis im aktuellen Mauszeiger-Abstand und zeichnet auch eine Radiuslinie vom Mittelpunkt zum aktuellen Punkt.

## Mittelpunkt-Koordinateneingabe

Anstatt zu klicken, können Sie die Mittelpunktposition eingeben:

1. X-Wert eingeben.
2. `,` drücken — das Terminal zeigt `[X], [Y{cursor}]`.
3. Y-Wert eingeben.
4. **Enter** drücken, um den Mittelpunkt zu platzieren und zur Radiuseingabe zu wechseln.

## Texteingabe für Radius

Nachdem der Mittelpunkt platziert wurde, baut die Texteingabe sofort einen Radiuswert auf:

| Taste | Aktion |
|-------|--------|
| `0`–`9`, `.` | Ziffer zum Radiuswert hinzufügen |
| `Backspace` | Zuletzt eingegebenes Zeichen löschen |
| `Enter` | Kreis mit dem eingegebenen Radius platzieren |

Der akkumulierte Wert wird in der Terminal-Eingabeaufforderung angezeigt (nach `Radius eingeben oder [Durchmesser=aus]:`). Die Vorschau aktualisiert sich, um den eingegebenen Radius zu zeigen, während der Mauszeiger die Richtung der Radiuslinie steuert.

## Weitere Möglichkeiten, einen Kreis zu zeichnen

| Art | Wie | Dann wählen |
|---|---|---|
| Mittelpunkt, Radius | Standard | Mittelpunkt, dann Radius |
| Mittelpunkt, Durchmesser | bei der Radius-Abfrage `D` drücken | Mittelpunkt, dann Durchmesser |
| 2 Punkte | bei der ersten Abfrage `2P` eingeben | die zwei Enden eines Durchmessers |
| 3 Punkte | bei der ersten Abfrage `3P` eingeben | drei Punkte auf dem Kreis |

Sie können die Art auch über den Pfeil an der Schaltfläche **Circle** wählen oder indem Sie die Schaltfläche gedrückt halten. Der Befehl startet so, wie der letzte Kreis gezeichnet wurde, bis die Seite neu geladen wird. Drei Punkte auf einer Geraden ergeben keinen Kreis, daher können Sie den dritten neu wählen. Die Buchstaben der Optionen folgen der Sprache der Oberfläche.

## Tastaturübersicht

| Taste | Aktion |
|-------|--------|
| `0`–`9`, `.`, `-` | X-Koordinateneingabe starten (Punktauswahl) oder Radius-Ziffer (Radiusabfrage; kein `-`) |
| `,` | X sperren und zu Y-Eingabe wechseln (Mittelpunkt-Phase) |
| `2P`, `3P` | Zur Zeichenart 2 Punkte oder 3 Punkte wechseln (erste Abfrage) |
| `D` | Durchmesser statt Radius angeben (Radius-Abfrage) |
| `Backspace` | Zuletzt eingegebenes Zeichen löschen |
| `Enter` / `Space` | Eingegebene Koordinate oder Radius bestätigen |
| `Escape` | Abbrechen und zurücksetzen |

## Griffpunkt-Bearbeitung — Radius ändern

Ein ausgewählter Kreis zeigt fünf Griffpunkte:

| Griffpunkt | Position | Funktion |
|------------|----------|----------|
| **Mitte** | Mittelpunkt | Verschiebt den gesamten Kreis; Radius bleibt unverändert |
| **Links** | Linkster Punkt (Mittelpunkt − Radius) | Ziehen, um neuen Radius = Abstand zum Mittelpunkt zu setzen |
| **Rechts** | Rechtster Punkt (Mittelpunkt + Radius) | Ziehen, um neuen Radius = Abstand zum Mittelpunkt zu setzen |
| **Oben** | Oberster Punkt | Ziehen, um neuen Radius = Abstand zum Mittelpunkt zu setzen |
| **Unten** | Unterster Punkt | Ziehen, um neuen Radius = Abstand zum Mittelpunkt zu setzen |

Alle vier Kardinal-Griffpunkte verhalten sich identisch — der neue Radius entspricht dem Abstand vom Mittelpunkt zur Zielposition. Der Mittelpunkt bleibt fest.

## Kreise auswählen

| Methode | Verhalten |
|---------|-----------|
| **Klicken** | Wählt aus, wenn der Klick nahe dem Umfang landet |
| **Nach rechts ziehen** (streng) | Das gesamte Begrenzungsquadrat (Mittelpunkt ± Radius) muss innerhalb des Rahmens liegen |
| **Nach links ziehen** (Kreuzung) | Jeder Teil des Umfangs, der die Rahmengrenze kreuzt oder berührt, wählt den Kreis aus |

## Unterstützte Bearbeitungsbefehle

| Befehl | Was mit dem Kreis passiert |
|--------|---------------------------|
| [Move](../move/) | Verschiebt den Mittelpunkt; Radius unverändert |
| [Copy](../copy/) | Erstellt einen identischen Kreis an einem neuen Mittelpunkt |
| [Rotate](../rotate/) | Dreht den Mittelpunkt um den Basispunkt; Radius unverändert |
| [Mirror](../mirror/) | Spiegelt den Mittelpunkt über die Spiegelachse; Radius unverändert |
| [Scale](../scale/) | Skaliert die Mittelpunktposition und multipliziert den Radius mit dem Skalierungsfaktor |
| [Offset](../offset/) | Erstellt einen konzentrischen Kreis mit größerem oder kleinerem Radius |
| [Trim](../trim/) | Schneidet einen Teil des Kreises zwischen Schnittpunkten weg; zurück bleibt ein Bogen |
| [Fillet](../fillet/) | Verbindet den Kreis mit einem Tangentenbogen mit einem anderen Objekt |
| [Delete](../delete/) | Entfernt den Kreis |

## Eigenschaften

**Allgemein**

| Eigenschaft | Standard | Bedeutung |
|-------------|---------|-----------|
| Farbe | 256 (ByLayer) | ACI-Farbindex |
| Ebene | `0` | Ebenenzuweisung |
| Linientyp | ByLayer | Benanntes Linientypenmuster |
| Linientyp-Skalierung | 1 | Skalierungsfaktor des Linientypmusters |
| Linienstärke | ByLayer | Strichbreite auf dem Bildschirm und im Druck |

**Geometrie**

| Eigenschaft | Bedeutung |
|-------------|-----------|
| Mittelpunkt X / Mittelpunkt Y | Koordinaten des Mittelpunkts |
| Radius | Kreisradius in Zeichnungseinheiten |

## Circle vs Arc — wann welches verwenden

| | Circle | Arc |
|---|--------|-----|
| Spanne | Vollständige 360° | Partiell — durch Start- und Endwinkel definiert |
| Wie zeichnen | Mittelpunkt + Radius | Drei Punkte auf der Kurve oder [andere Arten](../arc/) |
| Texteingabe | Radius oder Durchmesser | Winkel, Sehnenlänge, Radius oder Richtung, je nach Art |
| Griffpunkt-Größenänderung | 4 Kardinalpunkte | Start- und Endpunkte (Winkel + Radius) |
| Bemaßung | Radius: [Dim Radius](../dim-radius/) · Durchmesser: [Dim Diameter](../dim-diameter/) | [Dim Radius](../dim-radius/) · [Dim Diameter](../dim-diameter/) |
| Geeignet für | Vollständige Löcher, Lochkreise, runde Merkmale | Abrundungen, Teilkurven, Bogenpfade |

## DXF — CIRCLE-Element

Kreise werden als `CIRCLE`-Elemente in der DXF-Datei gespeichert. Mittelpunktkoordinaten, Radius, Farbe, Ebene, Linientyp, Linientyp-Skalierung und Linienstärke werden alle verlustfrei übertragen. Jede DXF-kompatible Anwendung liest diese als Standardkreise.
