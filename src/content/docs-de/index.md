---
title: KulmanLab CAD — Befehlsreferenz
description: KulmanLab CAD Befehlsreferenz — vollständige Anleitung zu allen Zeichen-, Bearbeitungs-, Beschriftungs-, Ebenen-, Mess- und Dateibefehlen in KulmanLab CAD.
keywords: [KulmanLab, KulmanLab CAD, CAD-Befehle, kostenloses Browser-CAD, DXF-Editor online, Zeichenbefehle, kulmanlab-Befehle]
group: overview
order: 1
---

# KulmanLab CAD — Befehlsreferenz

Willkommen bei der **KulmanLab CAD** Befehlsreferenz. [KulmanLab CAD](https://kulmanlab.com) ist ein kostenloses, browserbasiertes CAD-Werkzeug zum Zeichnen, Bearbeiten und Exportieren von DXF-Dateien — keine Installation erforderlich. Verwenden Sie die Seitenleiste, um alle verfügbaren Befehle nach Bereich gegliedert zu durchsuchen.

## Formen

| Befehl | Funktion |
|--------|----------|
| [Line](./commands/line/) | Gerade Linie zwischen zwei Punkten zeichnen |
| [Polyline](./commands/polyline/) | Mehrsegmentigen offenen Pfad zeichnen |
| [Rectangle](./commands/rectangle/) | Achsenparalleles Rechteck zeichnen |
| [Polygon](./commands/polygon/) | Ein regelmäßiges Vieleck aus Mittelpunkt oder Kante zeichnen |
| [Circle](./commands/circle/) | Kreis aus Mittelpunkt und Radius oder Durchmesser oder durch zwei oder drei Punkte zeichnen |
| [Arc](./commands/arc/) | Bogen durch drei Punkte oder aus Startpunkt, Mittelpunkt, Endpunkt, Winkel, Länge, Richtung oder Radius zeichnen |
| [Ellipse](./commands/ellipse/) | Ellipse durch Mittelpunkt und zwei Achsen zeichnen |
| [Hatch](./commands/hatch/) | Den Bereich um einen angeklickten Punkt mit einem Muster füllen |
| [Spline CV](./commands/spline-cv/) | Spline durch Platzieren von Kontrollpunkten zeichnen |
| [Spline Fit](./commands/spline-fit/) | Spline zeichnen, der durch geklickte Punkte verläuft |
| [Point](./commands/point/) | Punkte an geklickten oder eingegebenen Positionen setzen |
| [Point Divide](./commands/point-divide/) | Punkte setzen, die ein Objekt in gleiche Längen teilen |
| [Point Interval](./commands/point-interval/) | Punkte in festem Abstand entlang eines Objekts setzen |

## Bearbeiten

| Befehl | Funktion |
|--------|----------|
| [Move](./commands/move/) | Ausgewählte Elemente an eine neue Position verschieben |
| [Copy](./commands/copy/) | Ausgewählte Elemente an eine neue Position kopieren |
| [Rotate](./commands/rotate/) | Ausgewählte Elemente um einen Basispunkt drehen |
| [Mirror](./commands/mirror/) | Ausgewählte Elemente an einer Linie spiegeln |
| [Scale](./commands/scale/) | Ausgewählte Elemente um einen Basispunkt skalieren |
| [Align](./commands/align/) | Elemente mit Punktpaaren verschieben, drehen und optional skalieren |
| [Stretch](./commands/stretch/) | Die Punkte im Auswahlfenster verschieben und den Rest festhalten |
| [Delete](./commands/delete/) | Ausgewählte Elemente aus der Zeichnung entfernen |
| [Trim](./commands/trim/) | Linie, Bogen, Kreis, Ellipse, Polylinie oder Spline an Schnittpunkten kürzen |
| [Extend](./commands/extend/) | Linie, Bogen, Ellipse oder offene Polylinie bis zur nächsten Begrenzung verlängern |
| [Offset](./commands/offset/) | Parallele Kopie eines Elements in einem bestimmten Abstand erstellen |
| [Fillet](./commands/fillet/) | Ecke zwischen zwei Linien, Bögen, Kreisen oder Polylinien-Segmenten mit einem Tangentenbogen abrunden |
| [Chamfer](./commands/chamfer/) | Gerade diagonale Ecke zwischen zwei Linien oder Polylinien schneiden |
| [Explode](./commands/explode/) | Eine Polylinie in Linien und Bögen zerlegen, oder einen Block in das, was er zeichnet |
| [Clipboard Copy](./commands/clipboard-copy/) | Auswahl in die Zwischenablage des Systems kopieren |
| [Clipboard Paste](./commands/clipboard-paste/) | Elemente aus der Zwischenablage des Systems einfügen |
| [Undo](./commands/undo/) | Letzte Aktion rückgängig machen |
| [Redo](./commands/redo/) | Zuletzt rückgängig gemachte Aktion wiederherstellen |
| [Array Grid](./commands/array-grid/) | Elemente in einem rechteckigen Raster aus Zeilen und Spalten wiederholen |
| [Array Polar](./commands/array-polar/) | Objekte rund um einen Mittelpunkt wiederholen |

## Beschriftung

| Befehl | Funktion |
|--------|----------|
| [Text](./commands/text/) | Textbeschriftung auf der Zeichenfläche platzieren |
| [Leader](./commands/leader/) | Mehrfach-Hinweislinie mit Pfeilspitze und Text zeichnen |
| [LeaderAdd](./commands/leader-add/) | Zusätzlichen Arm zu einer vorhandenen Mehrfach-Hinweislinie hinzufügen |
| [LeaderRemove](./commands/leader-remove/) | Arm von einer vorhandenen Mehrfach-Hinweislinie entfernen |
| [Dimension Linear](./commands/dim-linear/) | Horizontale oder vertikale Bemaßung hinzufügen |
| [Dimension Aligned](./commands/dim-aligned/) | An zwei Punkte ausgerichtete Bemaßung hinzufügen |
| [Dimension Continue](./commands/dim-continue/) | Neue Bemaßung an die letzte anschließen |
| [Dimension Radius](./commands/dim-radius/) | Radiusbemaßung für einen Kreis oder Bogen hinzufügen |
| [Dimension Diameter](./commands/dim-diameter/) | Durchmesserbemaßung für einen Kreis oder Bogen hinzufügen |
| [Dimension Angular](./commands/dim-angular/) | Winkelbemaßung für zwei Linien, einen Bogen oder einen Kreis hinzufügen |

## Ebene

| Befehl | Funktion |
|--------|----------|
| [LayerManager](./commands/layer-manager/) | Ebenen hinzufügen und für jede Freeze, Lock, Plot, Farbe, Linienstärke und Linientyp bearbeiten |
| [LayerMakeCurrent](./commands/layer-make-current/) | Aktuelle Ebene auf die Ebene des angeklickten Elements setzen |
| [LayerMatch](./commands/layer-match/) | Ausgewählte Elemente der Ebene eines Quellelements zuweisen |
| [LayerIsolate](./commands/layer-isolate/) | Alle Ebenen außer denen der ausgewählten Elemente einfrieren |
| [LayerUnfreezeAll](./commands/layer-unfreeze-all/) | Alle Ebenen in einem Schritt auftauen |
| [Isolate](./commands/isolate/) | Alles außer den gewählten Objekten ausblenden |
| [Hide](./commands/hide/) | Die gewählten Objekte ausblenden |
| [Unisolate](./commands/unisolate/) | Alles wieder anzeigen, was Isolate und Hide ausgeblendet haben |

## Layouts

| Befehl | Funktion |
|--------|----------|
| [ViewportRectangle](./commands/viewport-rectangle/) | Ansichtsfenster in einem Papier-Layout durch Auswahl zweier Ecken erstellen |
| [ViewportCopy](./commands/viewport-copy/) | Ansichtsfenster an eine neue Position duplizieren |
| [PageManager](./commands/page-manager/) | Papiergröße und Maßstab für ein Layout bearbeiten |

## Blöcke

| Befehl | Funktion |
|--------|----------|
| [Block Create](./commands/block-create/) | Einen Block aus Objekten erstellen |
| [Block Insert](./commands/block-insert/) | Einen aus Vorschauen der Blöcke der Zeichnung gewählten Block platzieren |

## Navigation

| Befehl | Funktion |
|--------|----------|
| [Pan](./commands/pan/) | Klicken und ziehen, um das Ansichtsfenster zu verschieben |
| [Zoom In](./commands/zoom-in/) | Ansichtsfenster vergrößern |
| [Zoom Out](./commands/zoom-out/) | Ansichtsfenster verkleinern |
| [Fit](./commands/fit/) | Alle Elemente in das Ansichtsfenster einpassen |
| [Object Snap Settings](./commands/object-snap-settings/) | Zeichnungseinstellungen: Objektfang, Spurverfolgung, Raster und Eingabe in einem Fenster |
| [Options](./commands/options/) | Design, Akzentfarbe, Leuchten beim Überfahren, Sprache und DXF-Einheit |
| [Help](./commands/help/) | Kontaktadresse und die technischen Angaben, die ein Fehlerbericht braucht |

## Messen

| Befehl | Funktion |
|--------|----------|
| [Measure](./commands/measure/) | Abstände, Längen, Winkel und Flächen um den Cursor ablesen |
| [Distance](./commands/distance/) | Abstand zwischen zwei Punkten messen |
| [Angle](./commands/angle/) | Winkel zwischen drei Punkten messen |
| [Area](./commands/area/) | Fläche und Umfang eines Polygons messen |

## Stile

| Befehl | Funktion |
|--------|----------|
| [Match Properties](./commands/match-properties/) | Farbe, Ebene und andere Eigenschaften von einem Element auf andere übertragen |
| [Font Manager](./commands/font-manager/) | Schriftarten durchsuchen, auswählen und eigene TTF-Dateien hochladen |
| [FontAdd](./commands/font-add/) | Eigene TTF-Schriftart direkt aus dem Terminal hochladen |
| [Hatch Manager](./commands/hatch-manager/) | Die Hatch-Musterbibliothek durchsuchen und .pat-Dateien hochladen |
| [HatchAdd](./commands/hatch-add/) | Eine .pat-Musterdatei aus dem Terminal hochladen |
| [Textstil](./commands/text-style/) | Benannte Textstile für neuen Text erstellen und verwalten |
| [Führungsstil](./commands/leader-style/) | Benannte Multileader-Stile erstellen und verwalten |
| [Bemaßungsstil](./commands/dimension-style/) | Benannte Stile für neue Bemaßungen erstellen und verwalten |

## Datei

| Befehl | Funktion |
|--------|----------|
| [Import](./commands/import/) | DXF- oder JSON-Zeichnungsdatei öffnen, von Ihrem Computer oder aus Google Drive |
| [New File](./commands/new-file/) | Neue leere Zeichnung beginnen |
| [File Manager](./commands/file-manager/) | Im Browser gespeicherte Zeichnungen durchsuchen, umbenennen oder löschen |
| [Print Manager](./commands/print-manager/) | Zeichnungsbereich als Bild oder PDF exportieren |
| [Share](./commands/share/) | Einen Link erstellen, der eine Kopie der Zeichnung öffnet, über Google Drive |
| [Export Manager](./commands/export-manager/) | Zeichnung als DXF oder JSON speichern, auf Ihrem Computer oder in Google Drive |
| [WipeStorage](./commands/wipestorage/) | Alle Zeichnungen aus dem Browser-Speicher löschen |

## Wiederherstellung

Wenn die App bei jedem Start abstürzt (zum Beispiel nach der Arbeit mit extrem großen Koordinaten), können Sie alle lokal gespeicherten Daten löschen, indem Sie `?resetKulmanLocalStorage` an die URL anhängen:

```
https://kulmanlab.com/?resetKulmanLocalStorage
```

Dies löscht alles aus der lokalen Browser-Datenbank und öffnet die Beispielzeichnung, mit der die App startet. Der Parameter `?resetKulmanLocalStorage` entfernt sich automatisch aus der URL. Verwenden Sie dies als letztes Mittel, wenn [WipeStorage](./commands/wipestorage/) nicht erreichbar ist, weil die App gar nicht lädt.

## So funktionieren Befehle

Jeder Befehl folgt demselben Muster:

1. **Aktivieren** — klicken Sie auf die Symbolleisten-Schaltfläche oder geben Sie den Befehlsnamen im Terminal am unteren Bildschirmrand ein.
2. **Eingabeaufforderung befolgen** — das Terminal zeigt an, welche Eingabe als nächstes erwartet wird.
3. **Abschließen oder abbrechen** — die meisten Befehle enden automatisch nach der letzten Eingabe. Drücken Sie jederzeit **Escape**, um abzubrechen.

Getippte Befehle akzeptieren auch die üblichen Kurzaliasse, etwa `L` für Line, `C` für Circle, `TR` für Trim und `X` für Explode.

## Objekte auswählen

Mehrere Bearbeitungsbefehle (Move, Copy, Rotate, Mirror, Scale, Delete) verwenden dasselbe Auswahlverhalten:

- **Klicken** Sie auf ein Element, um es auszuwählen oder die Auswahl aufzuheben.
- **Rahmen nach rechts** (auf eine leere Stelle klicken, von links nach rechts bewegen und erneut klicken) für strenge Auswahl — nur Elemente, die vollständig im Rahmen liegen, werden ausgewählt.
- **Rahmen nach links** (von rechts nach links) für Kreuzauswahl — jedes Element, das den Rahmen schneidet, wird ausgewählt.
- Drücken Sie **Enter** oder **Space**, um die Auswahl zu bestätigen und zum nächsten Schritt fortzufahren.

Wenn kein Befehl läuft, können Sie auch per **Lasso** auswählen: Drücken Sie auf eine leere Stelle und ziehen Sie um das Gewünschte herum. Im Uhrzeigersinn gezogen erfasst es nur, was ganz innen liegt; gegen den Uhrzeigersinn auch, was es berührt. Standardmäßig ist es aus: Schalten Sie es mit dem Schalter **Lasso** in der Steuerleiste ein.
