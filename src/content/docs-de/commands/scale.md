---
title: Scale — Entitäten gleichmäßig um einen Basispunkt skalieren
description: Der Scale-Befehl skaliert ausgewählte Entitäten gleichmäßig um einen festgelegten Basispunkt. Geben Sie den Faktor ein oder legen Sie ihn durch Bewegen des Mauszeigers mit Live-Vorschau fest. Ein Faktor größer als 1 vergrößert; kleiner als 1 verkleinert. Jeder Entitätstyp wird unterstützt.
keywords: [CAD Scale-Befehl, Entitäten skalieren CAD, Objekte skalieren CAD, gleichmäßige Skalierung CAD, Skalierungsfaktor CAD, vergrößern verkleinern CAD, kulmanlab]
group: edit
order: 5
---

# Scale

Der `Skalieren`-Befehl skaliert ausgewählte Entitäten gleichmäßig um einen Basispunkt. Alle Abstände vom Basispunkt werden mit dem Skalierungsfaktor multipliziert — ein Faktor von `2` verdoppelt alle Abmessungen, `0.5` halbiert sie. Sie können den Faktor eingeben oder mit dem Mauszeiger festlegen.

## Zwei Startmöglichkeiten

**Zuerst auswählen, dann skalieren** — wählen Sie zuerst Entitäten aus, dann aktivieren Sie den Befehl:

1. Wählen Sie eine oder mehrere Entitäten auf der Zeichenfläche aus.
2. Geben Sie `Skalieren` im Terminal ein oder klicken Sie auf die **Scale**-Schaltfläche in der Werkzeugleiste.
3. **Klicken Sie den Basispunkt** — den festen Punkt, der sich während der Skalierung nicht bewegt. Oder geben Sie `X,Y` ein und drücken Sie **Enter** für eine exakte Koordinate.
4. **Bewegen Sie den Mauszeiger und klicken Sie**, um den Faktor festzulegen, oder **geben Sie ihn ein** und drücken Sie **Enter**.

**Zuerst aktivieren, dann auswählen** — starten Sie den Befehl ohne Auswahl:

1. Geben Sie `Skalieren` ein oder klicken Sie auf die Werkzeugleistenschaltfläche.
2. **Objekte auswählen** — einzeln anklicken oder per Bereich ziehen.
3. Drücken Sie **Enter** oder **Space**, um die Auswahl zu bestätigen.
4. **Klicken Sie den Basispunkt** (Koordinateneingabe verfügbar), dann ziehen Sie den Faktor auf oder geben ihn ein.

```
  Basis ●                Basis ●
        [Entität]   →          [größere Entität]
  Faktor = 2 → Abstände von ● werden verdoppelt
```

## Skalierungsfaktor eingeben

Nachdem der Basispunkt gesetzt wurde, zeigt das Terminal `Skalierfaktor eingeben oder [Kopie=aus]:`:

| Taste | Aktion |
|-------|--------|
| `0`–`9`, `.` | Ziffer zum Faktor hinzufügen |
| `Backspace` | Letztes eingegebenes Zeichen löschen |
| `K` | Kopie ein- oder ausschalten |
| `Enter` / `Space` | Skalierung mit dem eingegebenen Faktor anwenden |

Der Faktor muss eine positive Zahl sein; ein Minuszeichen wird ignoriert. Häufige Werte:

| Faktor | Auswirkung |
|--------|------------|
| `2` | Verdoppelt alle Abmessungen |
| `0.5` | Halbiert alle Abmessungen |
| `1.5` | Vergrößert um 50 % |

Die Auswahl wird in ihrer neuen Größe als Vorschau angezeigt, während Sie den Mauszeiger bewegen oder tippen. Beim Aufziehen ist der Faktor 1, wenn der Mauszeiger um die halbe längere Seite der Auswahl vom Basispunkt entfernt ist, und 2 beim doppelten Abstand; die Eingabeaufforderung zeigt ihn an.

## Kopie-Option

Geben Sie bei der Faktor-Abfrage `K` ein, um `[Kopie=aus]` auf `[Kopie=ein]` umzuschalten: Die skalierten Objekte werden als Kopien hinzugefügt, und die Originale bleiben, wie sie sind. Jedes Scale startet mit ausgeschalteter Kopie.

## Tastaturübersicht

| Taste | Aktion |
|-------|--------|
| `Enter` / `Space` | Auswahl bestätigen |
| `0`–`9`, `.`, `-` | X-Koordinateneingabe starten (Basispunktphase) |
| `0`–`9`, `.` | Skalierungsfaktor eingeben (Faktorphase) |
| `,` | X sperren und zu Y-Eingabe wechseln (Basispunktphase) |
| `K` | Kopie ein- oder ausschalten (Faktorphase) |
| `Backspace` | Letztes eingegebenes Zeichen löschen |
| `Enter` | Koordinate bestätigen oder Skalierung anwenden |
| `Escape` | Abbrechen und zurücksetzen |

## Auswahl während des Befehls

| Methode | Verhalten |
|---------|-----------|
| **Klick** | Schaltet die Entität unter dem Cursor um |
| **Nach rechts ziehen** (streng) | Fügt vollständig im Rahmen liegende Entitäten hinzu |
| **Nach links ziehen** (schneidend) | Fügt den Rahmen schneidende Entitäten hinzu |
| **Enter** / **Space** | Bestätigt die Auswahl |

## Was skaliert wird

Alle Entitätstypen werden unterstützt. Jede Entität skaliert ihre Geometrie relativ zum Basispunkt:

| Entität | Was sich ändert |
|---------|----------------|
| Line | Beide Endpunkte werden vom Basispunkt weg skaliert |
| Circle | Mittelpunkt wird vom Basispunkt skaliert; Radius wird mit dem Faktor multipliziert |
| Arc | Mittelpunkt wird skaliert; Radius wird mit dem Faktor multipliziert; Winkel bleiben unverändert |
| Ellipse | Mittelpunkt wird skaliert; beide Halbachsenlängen werden mit dem Faktor multipliziert |
| Polylinie / Rectangle | Jeder Eckpunkt wird vom Basispunkt skaliert |
| Text | Ankerpunkt wird skaliert; Höhe wird mit dem Faktor multipliziert |
| Spline | Alle Kontrollpunkte / Fit-Punkte werden skaliert |
