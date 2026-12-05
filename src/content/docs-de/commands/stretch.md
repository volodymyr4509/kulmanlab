---
title: "Stretch-Befehl — Einen Teil einer Form verschieben und den Rest festhalten"
description: "Der Befehl Stretch verschiebt die Punkte der ausgewählten Objekte, die im Auswahlfenster liegen, und lässt die übrigen an ihrem Platz, sodass eine Linie, Polylinie, ein Rechteck, Bogen, Spline oder eine Schraffur die Form ändert."
keywords: ["CAD Stretch-Befehl", "Objekte strecken CAD", "Kreuzen-Auswahl strecken", "Polylinien-Stützpunkte strecken", "Rechteck verbreitern CAD", "kulmanlab"]
group: edit
order: 7
---

# Stretch

Der Befehl `Strecken` verschiebt die Punkte der ausgewählten Objekte, die **innerhalb des Fensters liegen, mit dem Sie sie ausgewählt haben**, und lässt die übrigen, wo sie sind. Damit verlängern Sie ein Teil, verbreitern ein Rechteck oder verschieben ein Ende einer Zeichnung, ohne es neu zu zeichnen.

## Objekte strecken

1. Geben Sie `Strecken` (oder nur `s`) im Terminal ein oder wählen Sie **Stretch** im Dropdown des Edit-Panels.
2. **Wählen Sie mit einem nach links gezogenen Fenster** (Kreuzen-Auswahl) rund um die Punkte, die Sie verschieben möchten. Sie können weitere Fenster hinzufügen; drücken Sie **Enter** oder **Space** zur Bestätigung.
3. **Klicken Sie auf den Basispunkt** oder geben Sie `X,Y` ein und drücken Sie **Enter**.
4. **Klicken Sie auf das Ziel**. Die Punkte innerhalb der Fenster verschieben sich um den Abstand vom Basispunkt zum Ziel, und die Vorschau zeigt das Ergebnis, bevor Sie klicken.

Ein Objekt, das ganz innerhalb eines Fensters liegt, wird als Ganzes verschoben, wie bei [Move](../move/). Das gilt auch für ein Objekt, das Sie durch Anklicken auswählen. Um eine Form zu ändern, muss das Fenster einige ihrer Punkte erfassen und andere außerhalb lassen.

## Zuerst auswählen

Wenn Sie Objekte mit einem Fenster oder Lasso auswählen und dann `Strecken` ausführen, verwendet der Befehl diese Bereiche und geht direkt zum Basispunkt. Enthält die Auswahl etwas, das durch kein Fenster und keinen Klick erklärt wird — nach Alles auswählen oder nach einer Bearbeitung —, wird die Auswahl aufgehoben, und Sie werden aufgefordert, erneut zu wählen.

## Was sich verschiebt

| Objekt | Was Stretch tut |
|--------|-----------------|
| [Line](../line/) | Verschiebt jedes Ende, das innerhalb liegt |
| [Polyline](../polyline/) und [Rectangle](../rectangle/) | Verschiebt die Stützpunkte innerhalb; Bogensegmente behalten ihre Wölbung (Bulge), sodass ein Segment zwischen einem verschobenen und einem nicht verschobenen Stützpunkt die Form ändert |
| [Arc](../arc/) und elliptische Bögen | Liegt ein Ende innerhalb, wird dieses Ende verschoben und der Winkel, den der Bogen überstreicht, beibehalten; liegen beide innerhalb, wird der ganze Bogen verschoben. Ein elliptischer Bogen behält außerdem Richtung und Verhältnis seiner Achsen |
| Splines | Verschiebt die Anpassungspunkte innerhalb, oder die Kontrollpunkte, wenn der Spline keine Anpassungspunkte hat |
| Solid-Füllungen | Verschiebt die Ecken innerhalb |
| [Hatch](../hatch/) | Verschiebt die Ecken der Umgrenzung innerhalb oder folgt den mitgestreckten Formen — siehe unten |
| [Circle](../circle/) und volle [Ellipse](../ellipse/) | Werden als Ganzes verschoben, wenn der Mittelpunkt innerhalb liegt |
| [Text](../text/), [Point](../point/) und Blockreferenzen | Werden als Ganzes verschoben, wenn ihr Einfügepunkt innerhalb liegt |
| [Lineare](../dim-linear/) und [ausgerichtete](../dim-aligned/) Bemaßungen | Verschieben die gemessenen Punkte innerhalb und zeigen den neuen Wert. Die Maßlinie verschiebt sich, wenn eines ihrer Enden innerhalb liegt. Text, der außerhalb des Fensters bleibt, behält seine Lage relativ zur Mitte der Linie |
| [Radius-](../dim-radius/), [Durchmesser-](../dim-diameter/) und [Winkelbemaßungen](../dim-angular/) | Verschieben alle ihre Definitionspunkte und den Text, soweit sie innerhalb liegen, und messen neu |
| [Führungslinien](../leader/) | Verschieben die Pfeilspitzen innerhalb. Der Text und seine Anlandung verschieben sich gemeinsam, wenn eines von beiden innerhalb liegt |

## Eine Schraffur mit ihren Formen strecken

Wählen Sie eine Schraffur zusammen mit den Objekten aus, die ihre Umgrenzung bilden, und ihre Kanten folgen ihnen:

- Eine Kante, die auf einem gestreckten Objekt liegt, folgt diesem Objekt. Zwei solche Kanten treffen sich dort, wo sich ihre Objekte nun kreuzen.
- Eine Kante, deren Objekt an seinem Platz geblieben ist, wird nicht verbogen: Die Ecke wandert an ihr entlang, sodass eine Seite auf einem Kreis auf dem Kreis bleibt.
- Eine Kante, die auf keinem gestreckten Objekt liegt, verschiebt sich über ihre eigenen Ecken.

Das Muster verschiebt sich nur, wenn die gesamte Umgrenzung innerhalb der Fenster liegt.

Objekte auf gefrorenen oder gesperrten Layern können nicht ausgewählt werden und werden daher nicht verändert.

## Richtung und Abstand

Beim Zielschritt rastet die Richtung auf dem mit **ANGL** eingestellten Winkelraster-Schritt ein, wie bei [Move](../move/). Solange sie gesperrt ist, geben Sie einen Abstand ein und drücken Sie **Enter**, um genau so weit zu strecken.

## Tastaturkürzel

| Taste | Aktion |
|-------|--------|
| `Enter` / `Space` | Auswahl bestätigen |
| `0`–`9`, `.`, `-` | X-Koordinate eingeben oder einen Abstand, wenn die Richtung gesperrt ist |
| `,` | X sperren und zur Y-Eingabe wechseln |
| `Backspace` | Letztes getipptes Zeichen löschen |
| `Enter` | Getippte Koordinate oder Abstand bestätigen |
| `Escape` | Abbrechen |

Die Objekte bleiben nach dem Strecken ausgewählt. [Undo](../undo/) nimmt das gesamte Strecken zurück.

---

*Siehe auch: [Move](../move/) zum Verschieben ganzer Objekte, [Scale](../scale/) zum Ändern ihrer Größe und [Extend](../extend/), um eine Linie bis zu einer Begrenzung zu verlängern.*
