---
title: "ObjectSnapSettings-Befehl — Zeichnungseinstellungen in einem Fenster"
description: "Der Befehl ObjectSnapSettings öffnet das Fenster Zeichnungseinstellungen — Objektfang, Winkelverfolgung, Objektfangspuren, Raster, getippte Eingabe, Lasso und Anzeige — jede neben der Liste mit einer kleinen Zeichnung erklärt."
keywords: ["Objektfang-Einstellungen CAD", "Tangentenfang CAD", "Lotfang CAD", "Zeichnungseinstellungen", "object snap", "kulmanlab"]
group: interface
order: 9
---


# Object Snap Settings

Der Befehl `Objektfangeinstellungen` öffnet das Fenster **Zeichnungseinstellungen**, das die Zeichnungseinstellungen der Steuerleiste enthält. Jede Einstellung wird neben der Liste mit einer kleinen Zeichnung erklärt, die so gezeichnet ist, wie die Zeichenfläche sie zeichnet. Öffnen Sie es mit der Zahnrad-Schaltfläche in der Steuerleiste oder tippen Sie `Objektfangeinstellungen`. Eine hier geänderte Einstellung entspricht dem Umschalten ihrer Schaltfläche in der Leiste und wirkt sofort; **OK** behält die Änderungen, **Abbrechen** oder Schließen des Fensters stellt den vorherigen Stand wieder her.

## Die Einstellungen

Das Fenster hat vier Gruppen. Unter **Objektfang** steht jeder Fang eingerückt unter dem Schalter **OSNAP** und blasst aus, solange dieser Schalter aus ist; sein Häkchen bleibt erhalten, sodass er so zurückkommt, wie er war.

### Objektfang

| Einstellung | Was sie bewirkt |
|---|---|
| `OSNAP` | Schaltet alle Fänge an der Zeichnung auf einmal ein oder aus: Punkte, Schnittpunkte, Tangenten, Lote, Parallelen, Verlängerungen und nächste Punkte. Jeder behält seine eigene Einstellung. Rasterfang, Objektfangspuren und Winkelverfolgung bleiben unberührt. Wird auch mit **F3** umgeschaltet. Standardmäßig an. |
| `INT` | Der Cursor rastet dort ein, wo sich zwei Linien, Bögen, Kreise oder andere Formen kreuzen. Wird er auf einem Winkel gehalten, rastet er auch dort ein, wo diese Richtung etwas Gezeichnetes kreuzt. Standardmäßig an. |
| `TANG` | Während eine Linie von einem Punkt aus gezeichnet wird, rastet der Cursor dort ein, wo sie einen Kreis, Bogen, eine Ellipse oder einen Spline gerade berührt. Funktioniert in Linie, Polylinie und anderen Befehlen sowie beim Ziehen eines Linien- oder Polylinienendes. Standardmäßig aus. |
| `PERP` | Während eine Linie von einem Punkt aus gezeichnet wird, den Cursor in die Nähe einer Linie, eines Bogens, Kreises, einer Ellipse, eines Splines oder einer Polylinie führen: Er rastet dort ein, wo die neue Linie sie im rechten Winkel trifft, gekennzeichnet durch einen grünen rechten Winkel. Funktioniert in Linie, Polylinie und anderen Befehlen, beim Ziehen des Endes einer Linie oder Polylinie und durch Layout-Ansichtsfenster hindurch. Standardmäßig aus. |
| `PAR` | Während eine Linie von einem Punkt aus gezeichnet wird, den Cursor kurz auf einer geraden Linie ruhen lassen, um sie mit einem Plus zu markieren. Verläuft die neue Linie dann parallel dazu, wird der Cursor auf einem gestrichelten Strahl gehalten, der mit seinem Winkel beschriftet ist, und eine eingegebene Länge setzt den Punkt so weit entfernt. Markierungen bleiben bis zum Ende des Befehls. Funktioniert auch bei ausgeschalteter Winkelverfolgung. Standardmäßig aus. |
| `EXT` | Eine gerade Linie oder ein gerades Polylinien-Segment, das im Punkt endet, von dem der Befehl zeichnet, oder in einem angehefteten Punkt, setzt sich über dieses Ende hinaus fort. Bewegt man sich an ihr entlang hinaus, wird der Cursor auf der gepunkteten Verlängerung gehalten, die mit ihrem Winkel beschriftet ist, und rastet dort ein, wo sie auf Gezeichnetes trifft, wo sich zwei Verlängerungen treffen und wo der Strahl einer Winkelsperre eine kreuzt. Eine dabei eingegebene Länge setzt den Punkt so weit hinter dem Ende der Linie. Standardmäßig aus. |
| `NEAR` | Wo kein anderer Fangpunkt in der Nähe ist, rastet der Cursor auf dem nächstgelegenen Punkt dessen ein, was unter ihm liegt: einer Linie, einem Bogen, Kreis, einer Ellipse, einem Spline oder einer Polylinie oder den Linien eines Blocks, einer Bemaßung oder eines Führers. Funktioniert in jedem Befehl und beim Ziehen eines Griffs. Standardmäßig aus. |

Eine geschlossene Polylinie rastet auch in der Mitte der Fläche ein, die sie umschließt, wobei ihre Bögen mitgerechnet werden, sodass eine abgerundete Form ihren wahren Mittelpunkt bekommt.

Diese Fänge konkurrieren nach Abstand: Der dem Cursor nächste gewinnt. Ein Lotpunkt unter dem Cursor gewinnt gegen eine Parallelsperre, außer wenn eine Länge entlang des Strahls getippt wird.

### Spurverfolgung

| Einstellung | Was sie bewirkt |
|---|---|
| `ANGL` | Kommt der Cursor einem dieser Winkel vom letzten Punkt nahe, rastet er in diese Richtung ein, gezeigt als gestrichelter Strahl. Solange er eingerastet ist, eine Länge eingeben und Enter drücken, um den Punkt in diesem Abstand zu setzen. Sind mehrere Strahlen in Reichweite — eine Winkelstufe, eine markierte Linie, eine Verlängerung —, gewinnt der dem Cursor nächste. |
| `OTRACK` | **Objektfangspuren.** Den Cursor kurz auf einem Fangpunkt ruhen lassen, um ihn anzuheften; er wird mit einem grünen Plus markiert. Ein angehefteter Punkt sendet waagerechte und senkrechte Hilfslinien aus; der Cursor rastet auf ihnen und an ihren Schnittpunkten ein. Der zuletzt angeheftete Punkt kann außerdem als Startpunkt dienen: Rastet der Cursor in einem Winkel von ihm ein, eine Länge eingeben und Enter drücken, um den Punkt in diesem Abstand zu setzen. |

### Raster

| Einstellung | Was sie bewirkt |
|---|---|
| `GRID` | Zeigt das Hintergrundraster. Sein Abstand ändert sich beim Zoomen. Ausschalten beendet das Fangen am Raster nicht. |
| `SNAP` | Der Cursor springt zum nächsten Rasterpunkt, der mit einem Plus in Akzentfarbe markiert ist, sodass gewählte Punkte auf runden Koordinaten liegen. Ein Objektfang in Cursornähe hat weiterhin Vorrang. Der Rasterabstand folgt dem Zoom. |

### Eingabe und Anzeige

| Einstellung | Was sie bewirkt |
|---|---|
| `REL` | Ein eingegebener X,Y-Punkt wird vom zuletzt gewählten Punkt aus gemessen, als begänne er mit @. Rücktaste entfernt das @ für einen Punkt in den Koordinaten der Zeichnung. Ausgeschaltet tippt man das @ für einen Versatz selbst. |
| `LASSO` | Auf leerer Fläche drücken und ziehen, um statt eines Rechtecks eine freie Schleife um das Gewünschte zu zeichnen. Was die Schleife einschließt, wird ausgewählt. |
| `LWT` | Zeichnet Linien in ihrer Linienstärke, sodass schwerere Linien dicker aussehen. Ausgeschaltet wird jede Linie dünn gezeichnet, was dichte Zeichnungen leichter lesbar machen kann. |

**ANGL** hat eine eigene Zeile für die Schrittweite: Wählen Sie 10°, 20°, 30°, 45° oder 90° oder wählen Sie **Eigener** und tippen Sie einen beliebigen Winkel von 1° bis 180°.

## In der Steuerleiste

`LWT`, `GRID`, `SNAP`, `ANGL`, `REL`, `LASSO` und `OTRACK` sind Schaltflächen in der Leiste, als Zeichen statt als Wörter gezeichnet: grau, wenn aus, in der Akzentfarbe, wenn an. Fahren Sie mit der Maus darüber, um den Namen zu sehen, bei `ANGL` auch den verwendeten Winkel. Die Kürzel in diesem Fenster benennen dieselben Schaltflächen. In einem Layout mit ausgewähltem Ansichtsfenster stehen dessen Sperre und Maßstab zuerst in der Leiste. Die Objektfänge liegen in einer Liste hinter der Schaltfläche mit einem Quadrat und einem kleinen Griff an der Ecke, vor der Schaltfläche zur Objektisolierung und dem Zahnrad; sie leuchtet, solange der Objektfang an ist. Jede Zeile der Liste zeigt die Markierung, die die Zeichenfläche dafür verwendet, ihren Namen und ein Häkchen. Eine Trennlinie setzt **Objektfang** ab, und die Zeilen darunter blassen aus, solange er aus ist. Eine Zeile, bei der nur das Häkchen entfernt ist, blasst nicht aus; das tun nur Zeilen, deren übergeordneter Schalter aus ist. Drücken Sie jederzeit **F3**, auch mitten in einem Befehl oder beim Tippen, um den Objektfang ein- und auszuschalten.

Standardwerte: Objektfang, Schnittpunkt, Rasteranzeige, Objektfangspuren und Linienstärken sind an; die Winkelverfolgung startet bei 45°. Rasterfang, Tangente, Lot, Parallele, Verlängerung, Nächster, relative Eingabe und Lasso sind aus. **Auf Standard zurücksetzen** setzt alle Einstellungen auf ihren Anfangszustand zurück.

---

*Verwandt: [Objektfangspuren](../../interface/vector-pins/), [Abstandsverfolgung](../../interface/distance-tracking/), [Raster & Einrasten](../../interface/grid-snap/), [Koordinateneingabe](../../interface/coordinate-entry/)*
