---
title: "Dimension Diameter — Kreis- und Bogendurchmesser beschriften"
description: "Der Dimension Diameter-Befehl platziert eine Durchmesserbemaßung (mit dem Durchmessersymbol als Präfix) durch den Mittelpunkt eines Bogens oder Kreises. Bewegen Sie den Mauszeiger, um die Bemaßungslinie in beliebigem Winkel zu drehen. Vollständiger DXF-Austausch als DIMENSION-Durchmesserelemente."
keywords: [CAD-Durchmesserbemaßung, dimdiameter, Kreisdurchmesser beschriften, Bogendurchmesserbemaßung, Durchmessersymbol CAD, kulmanlab]
group: markup
order: 8
---

# Dimension Diameter

Der Befehl `Durchmesserbemaßung` (Alias `ddi`) platziert eine Durchmesserbemaßung auf einem Bogen oder Kreis. Befindet sich der Cursor innerhalb des Kreises, erstreckt sich die Bemaßungslinie über den gesamten Durchmesser — durch den Mittelpunkt zwischen zwei diametral gegenüberliegenden Bogenpunkten. Befindet er sich außerhalb, wird sie zu einer Führungslinie vom nahen Bogenpunkt zur Beschriftung. Die Beschriftung lautet `⌀<Wert>`. Um stattdessen nur den Radius vom Mittelpunkt bis zur Kante zu beschriften, verwenden Sie [Dimension Radius](../dim-radius/).

## Aufbau einer Durchmesserbemaßung

```
  ●──────────── ⌀10.00 ─────────────●
  (entfernter Bogenpunkt)              (naher Bogenpunkt / Textseite)
```

- **Bemaßungslinie** — mit der Beschriftung innen erstreckt sie sich über den gesamten Durchmesser mit Pfeilspitzen an beiden Bogenpunkten; mit der Beschriftung außen ist sie eine Führungslinie mit einer einzigen Pfeilspitze am nahen Bogenpunkt.
- **Naher Bogenpunkt** — der Umfangspunkt auf der Mauszeiger-Seite (wo die Textbeschriftung sitzt).
- **Entfernter Bogenpunkt** — der diametral gegenüberliegende Punkt.
- **Beschriftung** — `⌀` gefolgt vom Durchmesserwert.

## Eine Durchmesserbemaßung platzieren

1. Geben Sie `Durchmesserbemaßung` (oder `ddi`) im Terminal ein oder klicken Sie auf die Schaltfläche **Dimension Diameter** in der Symbolleiste.
2. **Bogen oder Kreis klicken**, um ihn auszuwählen.
3. **Mauszeiger bewegen**, um die Bemaßungslinie in den gewünschten Winkel zu drehen.
4. **Klicken**, um die Bemaßung zu platzieren.

Es können nur **Arc**- und **Circle**-Elemente ausgewählt werden.

## Tastaturübersicht

| Taste | Aktion |
|-------|--------|
| `Escape` | Abbrechen |

## Dimension Diameter vs Dimension Radius

| | Dimension Diameter | Dimension Radius |
|---|-------------------|-----------------|
| Misst | Vollständigen Durchmesser (2 × Radius) | Radius (Mittelpunkt bis Kante) |
| Bemaßungslinie | Kante → Kante durch den Mittelpunkt, oder eine Führungslinie vom Bogen, wenn die Beschriftung außen liegt | Radiale Führungslinie vom Bogen zur Beschriftung |
| Beschriftungspräfix | `⌀` | `R` |
| Pfeilspitzen | Zwei mit der Beschriftung innen, eine mit ihr außen | Eine (am Bogenpunkt) |
| Geeignet für | Vollständige Kreisbohrung oder Wellenbemaßungen | Beschriftung einer Seite eines gekrümmten Merkmals |

## Beschriftung bearbeiten — simple mode

**Doppelklicken** Sie auf eine platzierte Durchmesserbemaßung, um den Texteditor im **simple** mode zu öffnen. Der Editor ist mit dem aktuellen angezeigten Wert vorbelegt (z. B. `⌀10.00`), sodass Sie den Cursor positionieren und ihn direkt bearbeiten können.

| Feature | Verhalten |
|---------|-----------|
| Bold / Italic / Font / Height | Gilt für die **gesamte** Beschriftung auf einmal |
| Zeichenweise Formatierung | Nicht unterstützt |
| `Enter` | Übernimmt den Wert und schließt den Editor |
| Mehrzeilig | Nicht unterstützt |

Siehe [Texteditor — simple mode](../../interface/text-editor/#simple-mode) für die vollständige Referenz.

## DXF — DIMENSION-Durchmesserelement

Durchmesserbemaßungen werden als `DIMENSION`-Elemente mit Durchmesser-Geometrietyp gespeichert, mit beiden Bogenpunkt-Positionen und dem gemessenen Durchmesserwert (2 × Radius). Alle Eigenschaften werden verlustfrei übertragen.


## Einheitenformat und Genauigkeit

Die Eigenschaft **Unit Format** im Eigenschaftenfenster legt fest, wie das Maß geschrieben wird: Scientific, Decimal (Standard), Engineering, Architectural, Fractional oder System, das dem Zahlenformat Ihres Systems folgt. **Precision** listet ihre Auswahl so auf, wie das gewählte Format sie schreibt — etwa Bruchteile eines Zolls bei Architectural und Fractional. Das Einheitenformat einer DXF wird eingelesen, und neue Bemaßungen übernehmen beide Einstellungen vom aktuellen [DimensionStyle](../dimension-style/). Brüche werden in einer Zeile geschrieben, nicht gestapelt.

## Bemaßungsstil

Neue Bemaßungen kopieren den aktuellen [Bemaßungsstil](../dimension-style/) mit Pfeilen, Hilfslinien, Text, Genauigkeit, Ausrichtung, Abstand und Rahmen. Die Werte werden beim Erstellen kopiert; spätere Stiländerungen wirken sich nicht auf vorhandene Bemaßungen aus.
