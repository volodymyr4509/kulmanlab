---
title: Arc-Befehl — Drei-Punkt-Bögen mit der Umkreismethode zeichnen
description: Der Arc-Befehl zeichnet einen Kreisbogen durch drei Punkte oder auf neun weitere Arten aus Start, Mittelpunkt, Ende, Winkel, Länge, Richtung oder Radius. Start- und End-Griffpunkte ermöglichen das Ziehen der Bogenendpunkte nach der Platzierung. Vollständiger DXF-Austausch als ARC-Elemente.
keywords: [CAD-Bogenbefehl, Drei-Punkt-Bogen CAD, Umkreis-Bogen, Bogen zeichnen CAD, ARC DXF-Element, Bogen-Griffpunkt-Bearbeitung, kulmanlab]
group: shapes
order: 5
---

# Arc

Standardmäßig zeichnet der `Bogen`-Befehl einen Kreisbogen durch drei von Ihnen geklickte Punkte. Dieser Bogen wird als eindeutiger Umkreis berechnet, der alle drei Punkte passiert — Mittelpunkt oder Radius müssen nicht direkt angegeben werden. Der Bogen verläuft vom ersten Klick bis zum dritten Klick, wobei er durch den zweiten Klick geht.

## Einen Bogen zeichnen

1. Geben Sie `Bogen` im Terminal ein oder klicken Sie auf die Schaltfläche **Arc** in der Symbolleiste.
2. **Ersten Punkt klicken** — ein Ende des Bogens. Oder geben Sie `X,Y` ein und drücken Sie **Enter** für eine genaue Koordinate.
3. **Zweiten Punkt klicken** — ein Punkt, durch den der Bogen verlaufen muss (steuert Krümmung und Richtung). Koordinateneingabe funktioniert hier ebenfalls.
4. **Dritten Punkt klicken** — das andere Ende des Bogens. Der Bogen wird platziert und der Befehl endet. Koordinateneingabe funktioniert hier ebenfalls.

```
           ● (2. Klick — Mittelpunkt auf der Kurve)
          / \
         /   \
        ●     ●
     1.       3.
```

Während Sie den dritten Punkt positionieren, verbindet eine Linienvorschau die ersten beiden Klicks. Ab dem zweiten Klick verfolgt eine Live-Bogenvorschau den Mauszeiger.

> **Kollineare Punkte**: Wenn alle drei Punkte auf einer Geraden liegen, kann der Bogen nicht berechnet werden es wird kein Element platziert und der Befehl endet. Führen Sie `Bogen` erneut mit einem zweiten Punkt abseits der Linie aus.

## Weitere Möglichkeiten, einen Bogen zu zeichnen

Der Pfeil an der Schaltfläche **Arc** (oder langes Gedrückthalten der Schaltfläche) listet alle Arten mit je einem Symbol auf: 3 Punkte; Start, Mittelpunkt, Ende / Winkel / Länge; Start, Ende, Winkel / Richtung / Radius; sowie Mittelpunkt, Start, Ende / Winkel / Länge. Die Wahl eines Eintrags beginnt einen Bogen auf diese Art, und die Schaltfläche zeigt sie anschließend an. Der Befehl startet so, wie der letzte Bogen gezeichnet wurde, bis die Seite neu geladen wird.

Standard sind drei Punkte. Bei manchen Abfragen zeigt das Terminal Optionen in eckigen Klammern, etwa `[Mittelpunkt=aus]` — geben Sie den Buchstaben der Option ein, um sie einzuschalten (`[Mittelpunkt=ein]`), und noch einmal, um sie auszuschalten. Kombiniert zeichnen sie den Bogen auf sechs weitere Arten:

| Methode | Einschalten | Letzter Schritt |
|---|---|---|
| Start, Center, End | `M` | Endpunkt |
| Start, Center, Angle | `M`, `W` | Winkel |
| Start, Center, Length | `M`, `L` | Sehnenlänge |
| Start, End, Angle | `E` | Winkel |
| Start, End, Direction | `E`, `R` | Tangentenrichtung |
| Start, End, Radius | `E`, `A` | Radius |

- Im letzten Schritt jeder Methode außer Start, Center, End geben Sie entweder eine Zahl ein und drücken **Enter** oder **Space**, oder Sie bewegen den Cursor und klicken — der Cursor wird als diese Zahl gelesen (eine Richtung bei Winkel oder Tangentenrichtung, ein Abstand bei Sehnenlänge oder Radius).
- Ein positiver Winkel verläuft vom Start entgegen dem Uhrzeigersinn, ein negativer im Uhrzeigersinn. Ein Winkel von 0° oder volle Umdrehungen ergeben keinen Bogen, und das Terminal meldet es.
- Eine positive Sehnenlänge oder ein positiver Radius nimmt den kurzen Weg, eine negative den langen. Eine Sehne länger als der Durchmesser oder ein Radius unter der halben Sehne wird abgelehnt, und das Terminal nennt die Grenze.
- Start, Center, End nutzt nur die Richtung des Endpunkts vom Mittelpunkt aus: Der Bogen läuft vom Start entgegen dem Uhrzeigersinn dorthin, wo diese Richtung den Kreis trifft. Die Tangentenrichtung ist die Richtung in Grad von der X-Achse, in der der Bogen seinen Start verlässt.
- Um den Mittelpunkt vor dem Startpunkt zu wählen, geben Sie bei der allerersten Abfrage `M` ein.

## Koordinateneingabe

Bei jedem der drei Schritte können Sie eine genaue Position eingeben, anstatt zu klicken:

1. X-Wert eingeben.
2. `,` drücken — das Terminal zeigt `[X], [Y{cursor}]`.
3. Y-Wert eingeben.
4. **Enter** drücken, um den Punkt zu platzieren.

## Tastaturübersicht

| Taste | Aktion |
|-------|--------|
| `0`–`9`, `.`, `-` | X-Koordinateneingabe starten oder die Zahl in einem letzten Schritt eingeben, der eine verlangt |
| `,` | X sperren und zu Y-Eingabe wechseln |
| `Backspace` | Zuletzt eingegebenes Zeichen löschen |
| `Enter` / `Space` | Eingegebene Koordinate oder Zahl bestätigen |
| `M` `E` `W` `L` `R` `A` | Option ein- oder ausschalten: `M` Center, `E` End, `W` Angle, `L` Length, `R` Direction, `A` Radius |
| `Escape` | Alle platzierten Punkte verwerfen und beenden |

## Griffpunkt-Bearbeitung — Endpunkte und Radius anpassen

Ein ausgewählter Bogen zeigt drei Griffpunkte:

| Griffpunkt | Position | Funktion |
|------------|----------|----------|
| **Mitte** | Geometrischer Mittelpunkt des Umkreises | Verschiebt den gesamten Bogen; Radius und Winkel bleiben unverändert |
| **Start** | Endpunkt am Startwinkel | Ziehen, um einen neuen Startwinkel und Radius festzulegen |
| **Ende** | Endpunkt am Endwinkel | Ziehen, um einen neuen Endwinkel und Radius festzulegen |

Das Ziehen eines Start- oder End-Griffpunkts positioniert ihn an die Zielposition und berechnet sowohl den Winkel als auch den Radius neu. Der Mittelpunkt und der Winkel des anderen Endes bleiben gleich, sodass sich der gegenüberliegende Endpunkt mit dem neuen Radius nach innen oder außen verschiebt.

## Bögen auswählen

| Methode | Verhalten |
|---------|-----------|
| **Klicken** | Wählt aus, wenn der Klick nahe der Bogenkurve landet (nicht der Sehne) |
| **Nach rechts ziehen** (streng) | Stichpunkte entlang des Bogens müssen alle innerhalb des Rahmens liegen |
| **Nach links ziehen** (Kreuzung) | Jeder Teil des Bogens, der im Rahmen liegt oder ihn kreuzt, wählt ihn aus |

## Unterstützte Bearbeitungsbefehle

| Befehl | Was mit dem Bogen passiert |
|--------|---------------------------|
| [Move](../move/) | Verschiebt den Mittelpunkt; Radius und Winkel unverändert |
| [Copy](../copy/) | Erstellt einen identischen Bogen an einer neuen Position |
| [Rotate](../rotate/) | Dreht den Mittelpunkt und verschiebt Start-/Endwinkel um den Drehbetrag |
| [Mirror](../mirror/) | Spiegelt den Mittelpunkt und invertiert Start-/Endwinkel über die Spiegelachse |
| [Scale](../scale/) | Skaliert die Mittelpunktposition und multipliziert den Radius mit dem Skalierungsfaktor |
| [Offset](../offset/) | Erstellt einen konzentrischen Bogen mit größerem oder kleinerem Radius, gleicher Winkelspanne |
| [Trim](../trim/) | Schneidet an Schnittpunkten einen Teil des Bogens weg |
| [Extend](../extend/) | Verlängert ein Ende entlang seines Kreises bis zu einer Begrenzung |
| [Fillet](../fillet/) | Verbindet den Bogen mit einem Tangentenbogen mit einem anderen Objekt |
| [Delete](../delete/) | Entfernt den Bogen |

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
| Mittelpunkt X / Mittelpunkt Y | Mittelpunkt des Umkreises |
| Radius | Radius des Umkreises |
| Startwinkel | Winkel in Grad, an dem der Bogen beginnt (gemessen von der positiven X-Achse) |
| Endwinkel | Winkel in Grad, an dem der Bogen endet |

## Arc vs Circle — wann welches verwenden

| | Arc | Circle |
|---|-----|--------|
| Spanne | Partiell — vom ersten bis zum dritten Klick | Vollständige 360° |
| Eingabemethode | Drei Punkte auf der Kurve | Mittelpunkt + Radius (klicken oder eingeben) |
| Texteingabe | X,Y für Punkte; bei manchen Arten Winkel, Sehnenlänge, Radius oder Richtung | Radius oder Durchmesser |
| Größe nach Platzierung ändern | Start-/End-Griffpunkte ziehen | Beliebigen Kardinal-Griffpunkt ziehen |
| Geeignet für | Abrundungen, abgerundete Ecken, Bogenpfade | Vollständige Löcher, runde Merkmale |

## DXF — ARC-Element

Bögen werden als `ARC`-Elemente in der DXF-Datei gespeichert, mit Mittelpunktkoordinaten, Radius, Startwinkel und Endwinkel. Alle Eigenschaften — einschließlich Farbe, Ebene, Linientyp, Linientyp-Skalierung und Linienstärke — werden verlustfrei übertragen. Jede DXF-kompatible Anwendung (LibreCAD, FreeCAD usw.) liest diese als Standardbögen.
