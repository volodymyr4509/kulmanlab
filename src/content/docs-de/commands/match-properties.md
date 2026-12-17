---
title: Eigenschaften übertragen — Entitätseigenschaften kopieren
description: Der Befehl MatchProperties kopiert Farbe, Layer und andere gemeinsame Eigenschaften von einer Quellentität auf eine oder mehrere Zielentitäten. Überträgt Eigenschaften genauso wie Desktop-CAD-Werkzeuge.
keywords: [Eigenschaften übertragen CAD, Entitätseigenschaften kopieren, MATCHPROP, Layer Farbe angleichen, Eigenschaften übertragen, kulmanlab Eigenschaften übertragen, Eigenschaften malen, Layer kopieren CAD]
group: style
order: 1
---

# Match Properties

Der Befehl `EigenschaftenÜbertragen` kopiert **visuelle Eigenschaften und Layer-Eigenschaften** von einer Quellentität auf eine oder mehrere Zielentitäten. Nur Eigenschaften, die zwischen dem Quell- und Zielentitätstyp geteilt werden, werden übertragen — die Geometrie wird nie verändert.

## So aktivieren Sie den Befehl

Klicken Sie auf die Schaltfläche **Match Properties** in der Symbolleiste (Farbrolle-Symbol) im Kontur-Panel oder geben Sie `EigenschaftenÜbertragen` im Terminal ein.

## Arbeitsablauf

**Zuerst aktivieren, dann Quelle auswählen:**

1. Geben Sie `EigenschaftenÜbertragen` ein oder klicken Sie auf die Schaltfläche in der Symbolleiste, ohne vorher etwas ausgewählt zu haben.
2. **Klicken Sie auf die Quellentität** — diejenige, deren Eigenschaften Sie kopieren möchten.
3. **Klicken Sie auf jede Zielentität**, um die Quelleigenschaften anzuwenden. Sie können mehrere Entitäten nacheinander anklicken.
4. Um die Eigenschaften auf eine Gruppe gleichzeitig anzuwenden, **klicken Sie zwei Ecken eines Auswahlrahmens** um die Ziele an.
5. Drücken Sie **Enter** oder **Escape** zum Beenden.

**Zuerst Quelle auswählen, dann aktivieren:**

1. Klicken Sie auf eine einzelne Entität, um sie auszuwählen.
2. Aktivieren Sie `EigenschaftenÜbertragen`. Die ausgewählte Entität wird automatisch als Quelle verwendet.
3. Klicken Sie auf Zielentitäten oder ziehen Sie eine Auswahl, dann **Enter** oder **Escape** zum Beenden.

## Welche Eigenschaften werden kopiert

Was kopiert wird, hängt davon ab, was Quelle und Ziel gemeinsam haben:

| Eigenschaft | Kopiert zwischen |
|-------------|------------------|
| **Farbe**, **Layer** | beliebigen zwei Entitäten |
| **Linienstärke**, **Linientyp**, **Linientypfaktor** | je zwei von: Linien, Polylinien, Kreisen, Bögen, Ellipsen, Splines, Bemaßungen, Führungslinien — sie müssen nicht vom selben Typ sein |

Sind Quelle und Ziel von derselben Art (z. B. beide Bemaßungen), werden auch ihre typspezifischen Eigenschaften kopiert — Texthöhe, Pfeilspitzengröße, Einstellungen für Hilfslinien und Ähnliches oder Muster, Maßstab und Winkel einer Schraffur.

Geometrie (Koordinaten, Radius, Länge usw.) wird nie beeinflusst.

## Tastaturkürzel

| Taste | Aktion |
|-------|--------|
| `Enter` / `Space` | Befehl beenden (sobald eine Quelle gewählt ist) |
| `Escape` | Anwenden beenden (wenn Quelle gesetzt) oder abbrechen |

## Verhaltensdetails

- Die Quellentität selbst wird nie verändert.
- Jeder Klick oder jede Flächenauswahl wendet die Quelleigenschaften sofort an — es gibt keinen Bestätigungsschritt.
- Die Flächenauswahl folgt den Standardregeln: **rechts** ziehen für strenge Auswahl (vollständig eingeschlossen), **links** ziehen für schneidende Auswahl (jede Überschneidung).
- Das Anklicken der Quellentität als Ziel wird ignoriert.
- Bei Entitäten mit Text werden der Text selbst, seine Schriftart, Fett und Kursiv nie kopiert. **Text** und **Mehrfachführungslinien** übernehmen die Texthöhe der Quelle (Abschnitte mit eigener Höhe werden entsprechend skaliert); **Bemaßungen** übernehmen sie zusammen mit ihren anderen Eigenschaften, aber keinen benutzerdefinierten Textersatz.

## Verwandte Befehle

- [LayerMatch](../layer-match/) — ausgewählte Entitäten auf denselben Layer wie eine Quelle verschieben (nur Layer-Eigenschaft)
- [LayerMakeCurrent](../layer-make-current/) — den aktuellen Zeichnungslayer von einer angeklickten Entität übernehmen
