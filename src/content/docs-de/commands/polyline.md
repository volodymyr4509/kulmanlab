---
title: Befehl polyline — Mehrsegment-Pfade als einzelne Entität zeichnen
description: Der Befehl polyline zeichnet beliebig viele verbundene gerade oder Bogensegmente, die als eine LWPOLYLINE-Entität gespeichert werden. Der Bogenmodus erzeugt tangential fortgesetzte Bogensegmente. Scheitelpunkt- und Segment-Mittelpunkt-Griffpunkte ermöglichen die Umformung jedes Teils des Pfades nach der Erstellung.
keywords: [CAD polyline Befehl, Polylinie zeichnen CAD, mehrsegmentiger Pfad CAD, LWPOLYLINE DXF, Polylinie umformen, Scheitelpunkt-Griffpunkt CAD, Polylinie versetzen, kulmanlab]
group: shapes
order: 2
---

# Polyline

Der Befehl `Polylinie` zeichnet einen verbundenen Pfad aus beliebig vielen geraden oder Bogensegmenten, der als eine einzige `LWPOLYLINE`-Entität gespeichert wird. Da der gesamte Pfad ein Objekt ist, wählt das Auswählen alle Segmente gleichzeitig aus — verschieben, drehen oder skalieren Sie die gesamte Form in einem einzigen Vorgang. Dies ist der wesentliche Unterschied zu verketteten [Linien](../line/), wo jedes Segment eine unabhängige Entität ist.

Polylinien können auch **geschlossen** werden: Der Befehl [Rectangle](../rectangle/) verwendet dieselbe `LWPOLYLINE`-Entität mit einem gesetzten Schließen-Flag.

## Eine Polylinie zeichnen

1. Geben Sie `Polylinie` im Terminal ein oder klicken Sie auf die Schaltfläche **Polyline** in der Symbolleiste.
2. **Klicken Sie auf den ersten Punkt** oder geben Sie `X,Y` ein und drücken Sie **Enter** für eine genaue Koordinate.
3. **Klicken Sie auf jeden weiteren Punkt** — jeder Klick fügt ein Segment hinzu. Koordinateneingabe funktioniert bei jedem Schritt.
4. Drücken Sie **Enter** oder **Space** zum Beenden (erfordert mindestens 2 platzierte Punkte).

```
  ●──────●
  1.     2.
          \
           \  Segment 3 (im Gange — Cursor hier)
            ●  ← klicken zum Hinzufügen, Enter/Space zum Beenden
```

Das Drücken von **Escape** jederzeit verwirft alle platzierten Punkte und beendet den Befehl.

## Schließen und Zurück

- **Zurück** (`Z`), ab dem ersten Segment, nimmt das letzte Segment zurück und fährt vom Scheitelpunkt davor fort.
- **Schließen** (`S`), ab dem zweiten Segment, führt ein weiteres Segment zurück zum ersten Scheitelpunkt und beendet eine geschlossene Polylinie. Im Bogenmodus ist das schließende Segment ein Bogen tangential zum letzten.

Die Buchstaben folgen der Sprache der Oberfläche.

## Ein Bogensegment zeichnen

Drücken Sie an jedem Punkt nach dem ersten Scheitelpunkt **B**, um den Bogenmodus umzuschalten — dasselbe Inline-Optionsmuster, das Rotates Copy-Option verwendet. Die Eingabeaufforderung zeigt den aktuellen Status als `[Bogen=ein]` / `[Bogen=aus]`; erneutes Drücken von **B** schaltet ihn zurück, sodass sich gerade und Bogensegmente frei in einer Polylinie mischen lassen.

Bei aktiviertem Bogenmodus ist jedes neue Segment ein tangential fortgesetzter Bogen — er beginnt tangential zu dem, was direkt davor kam (die Richtung des vorherigen Liniensegments oder die Endtangente des vorherigen Bogens); das allererste Segment verläuft standardmäßig nach Osten, da nichts vorhanden ist, wozu es tangential sein könnte.

## Koordinateneingabe

Anstatt zu klicken, geben Sie eine genaue Position für jeden Scheitelpunkt ein:

1. Geben Sie den X-Wert ein.
2. Drücken Sie `,` — das Terminal zeigt `[X], [Y{cursor}]`.
3. Geben Sie den Y-Wert ein.
4. Drücken Sie **Enter**, um den Scheitelpunkt zu platzieren.

## Winkelsperre und genaue Segmentlänge

Dieselbe Winkelsperr-Logik wie beim Befehl [Line](../line/#winkelsperre-und-genaue-längeneingabe) gilt zwischen zwei aufeinanderfolgenden Punkten. Bei gesperrter Achse:

| Taste | Aktion |
|-------|--------|
| `0`–`9`, `.` | Ziffer zur Segmentlänge anhängen |
| `-` | Negative Länge — kehrt die Richtung entlang der Achse um (nur als erstes Zeichen) |
| `Backspace` | Letztes getipptes Zeichen löschen |
| `Enter` | Nächsten Punkt in der getippten Entfernung platzieren |

Die aktuell angesammelte Länge erscheint in Echtzeit in der Terminal-Eingabeaufforderung. Das Klicken bei gesperrter Achse projiziert auf die Achse, sodass der neue Scheitelpunkt genau auf ihr liegt.

## Tastaturkürzel

| Taste | Aktion |
|-------|--------|
| `0`–`9`, `.`, `-` | X-Koordinateneingabe starten oder Segmentlänge bei Winkelsperre |
| `,` | X sperren und zu Y-Eingabe wechseln |
| `B` | Bogenmodus für das nächste Segment umschalten (nach dem ersten Scheitelpunkt, ohne laufende Eingabe) |
| `Z` | Letztes Segment zurücknehmen (ab dem ersten Segment, ohne laufende Eingabe) |
| `S` | Polylinie schließen und beenden (ab dem zweiten Segment, ohne laufende Eingabe) |
| `Backspace` | Letztes getipptes Zeichen löschen |
| `Enter` | Getippte Koordinate oder Länge bestätigen, oder Polylinie beenden wenn nichts getippt und ≥ 2 Punkte vorhanden |
| `Space` | Polylinie beenden (wie Enter, wenn keine Eingabe läuft) |
| `Escape` | Alle Punkte verwerfen und beenden |

## Griffpunkt-Bearbeitung — Scheitelpunkte und Segment-Mittelpunkte

Eine ausgewählte Polylinie zeigt zwei Arten von Griffpunkten:

| Griffpunkt | Position | Funktion |
|------------|----------|----------|
| **Scheitelpunkt** | An jedem platzierten Punkt | Ziehen zum Neupositionieren dieses Scheitelpunkts; alle verbundenen Segmente strecken sich mit |
| **Segment-Mittelpunkt** | Mitte jedes Segments | Bei einem geraden Segment ziehen, um **beide** Endpunkte zusammen zu verschieben, wobei Segmentlänge und Winkel erhalten bleiben; bei einem Bogensegment ziehen, um es zu biegen |

Der Segment-Mittelpunkt-Griffpunkt ermöglicht das seitliche Verschieben eines einzelnen geraden Segments ohne Längenänderung. Bei einer [Linie](../line/) aktiviert der Mittelpunkt-Griffpunkt stattdessen den Move-Befehl für die gesamte Entität.

Bei einem **Bogensegment** formt das Ziehen eines der beiden Endpunkt-Scheitelpunkte den Bogen um: sein Bulge (eingeschlossener Winkel) bleibt konstant, und er wird durch die neue Position neu eingepasst. Das Ziehen seines Mittelpunkt-Griffpunkts biegt stattdessen den Bogen: beide Endpunkte bleiben an ihrem Platz, und der Bogen verläuft durch den gezogenen Punkt.

Es gibt keinen einzelnen Griffpunkt zum „Verschieben der gesamten Polylinie". Um den gesamten Pfad zu verschieben, verwenden Sie den Befehl [Move](../move/).

## Polylinien auswählen

| Methode | Verhalten |
|---------|-----------|
| **Klicken** | Wählt die Polylinie aus, wenn der Klick innerhalb des Trefferbereichs eines Segments liegt |
| **Rechts ziehen** (streng) | Der gesamte Pfad, Bögen eingeschlossen, muss innerhalb des Rahmens liegen |
| **Links ziehen** (schneidend) | Jedes Segment, das die Rahmengrenze schneidet, wählt die gesamte Polylinie aus |

Da eine Polylinie eine Entität ist, wählt eine schneidende Auswahl, die ein beliebiges Segment berührt, alle Segmente aus.

## Unterstützte Bearbeitungsbefehle

Polylinien unterstützen jede allgemeine Transformation sowie Offset, Trim, Extend, Fillet und Chamfer (bei Chamfer zählen nur gerade Segmente):

| Befehl | Wirkung auf die Polylinie |
|--------|--------------------------|
| [Move](../move/) | Verschiebt alle Scheitelpunkte um die gleiche Verschiebung |
| [Copy](../copy/) | Erstellt eine identische Polylinie an einer neuen Position |
| [Rotate](../rotate/) | Dreht alle Scheitelpunkte um den gewählten Basispunkt |
| [Mirror](../mirror/) | Spiegelt alle Scheitelpunkte über die Spiegelachse |
| [Scale](../scale/) | Skaliert alle Scheitelpunkte gleichmäßig vom Basispunkt aus |
| [Offset](../offset/) | Erstellt eine parallele Polylinie in einem festen senkrechten Abstand |
| [Trim](../trim/) | Entfernt den Abschnitt zwischen zwei Schnittpunkten, bei geraden wie Bogensegmenten gleichermaßen |
| [Extend](../extend/) | Verlängert das erste oder letzte Segment bis zur nächsten Begrenzung |
| [Fillet](../fillet/) | Rundet eine Ecke zwischen zwei **benachbarten** Segmenten, gerade oder Bogen, mit einem Tangentenbogen ab, der als neues Bulge-Segment in die Polylinie eingefügt wird |
| [Chamfer](../chamfer/) | Fast eine Ecke zwischen zwei benachbarten geraden Segmenten ab |
| [Explode](../explode/) | Zerlegt die Polylinie in eigenständige Linien- und Bogen-Entitäten, eine pro Segment |
| [Delete](../delete/) | Entfernt die Polylinie aus der Zeichnung |

Wird eines der Segmente einer Polylinie gegen etwas anderes als sein eigenes Nachbarsegment gefillet, bleibt es keine einfache Änderung an Ort und Stelle — siehe [Fillet](../fillet/) für das Ergebnis (Zusammenführung zu einer einzigen neuen Polylinie, verbunden durch den Fillet-Bogen).

## Eigenschaften

Wenn eine Polylinie ausgewählt ist, zeigt das Eigenschaftenpanel:

**Allgemein**

| Eigenschaft | Standard | Bedeutung |
|-------------|---------|-----------|
| Farbe | 256 (ByLayer) | ACI-Farbindex |
| Layer | `0` | Layer-Zuweisung |
| Linientyp | ByLayer | Benanntes Linientypenmuster |
| Linientypskala | 1 | Skalierungsfaktor des Linientypmusters |
| Linienstärke | ByLayer | Strichbreite auf dem Bildschirm und im Druck |

**Geometrie**

| Eigenschaft | Bedeutung |
|-------------|-----------|
| Geschlossen | Ob der letzte Scheitelpunkt mit dem ersten verbindet |
| Scheitelpunkte | Koordinatenliste aller Scheitelpunkte |

## Polylinie vs. Linie — wann welche verwenden

| | Polylinie | Linie |
|---|----------|-------|
| Entitätsanzahl | Eine `LWPOLYLINE` für den gesamten Pfad | Eine `LINE` pro Segment |
| Geschlossene Form | Ja (Schließen-Flag) | Nein |
| Bogensegmente | Ja, pro Segment über den `Arc`-Umschalter | Nein — ein gebogenes Segment benötigt eine separate [Arc](../arc/)-Entität |
| Trim / Extend | Ja | Ja — Segment für Segment |
| Segment-Mittelpunkt-Griffpunkt | Verschiebt das gesamte Segment | Aktiviert Move für die Entität |
| Am besten für | Umrisse, Konturen, Formen, die ganz bleiben | Konstruktionslinien, Geometrie zum Trimmen |

## DXF — LWPOLYLINE-Entität

Polylinien werden als `LWPOLYLINE`-Entitäten in der DXF-Datei gespeichert. Alle Eigenschaften — Scheitelpunktkoordinaten, Schließen-Flag, Farbe, Layer, Linientyp, Linientypskala und Linienstärke — machen den Roundtrip verlustfrei. Mit dem Befehl [Rectangle](../rectangle/) gezeichnete Rechtecke werden ebenfalls als `LWPOLYLINE` (geschlossen, vier Scheitelpunkte) gespeichert und sind auf DXF-Ebene nicht zu unterscheiden.

`LWPOLYLINE`-Entitäten aus jeder DXF-kompatiblen Anwendung (LibreCAD, FreeCAD usw.) werden als vollständig bearbeitbare Polylinien im Editor eingelesen.
