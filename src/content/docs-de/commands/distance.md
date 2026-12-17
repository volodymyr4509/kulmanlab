---
title: Distance — Geradlinigen Abstand zwischen zwei Punkten messen
description: Der Distance-Befehl misst den euklidischen Abstand zwischen zwei geklickten Punkten und zeigt das Ergebnis auf 4 Dezimalstellen an.
keywords: [CAD-Abstandsmessung, distance-Befehl, Punkt-zu-Punkt-Messung, geradliniger Abstand, kulmanlab CAD-Messung]
group: measure
order: 2
---

# Distance

Der `Abstand`-Befehl misst den geradlinigen (euklidischen) Abstand zwischen zwei geklickten Punkten und gibt das Ergebnis im Terminal auf 4 Dezimalstellen aus. Neben [Measure](../measure/), das die Zeichnung ohne angeklickte Punkte abliest, gibt es zwei weitere: [Angle](../angle/) misst die Winkelöffnung an einem Scheitelpunkt, und [Area](../area/) misst die eingeschlossene Fläche und den Umfang eines Polygons.

## Aufbau einer Abstandsmessung

```
  ● erster Punkt
   \
    \  Vorschaulinie (live)
     \
      ● zweiter Punkt    →  Terminal: "Distance: 12.3456"
```

- **Erster Punkt** — Ursprung der Messung.
- **Zweiter Punkt** — Endpunkt; das Platzieren gibt das Ergebnis sofort aus.
- **Ergebnis** — wird im Terminal angezeigt, nicht auf der Zeichenfläche platziert.

## Einen Abstand messen

1. Geben Sie `Abstand` im Terminal ein oder klicken Sie auf die Schaltfläche **Distance** in der Symbolleiste.
2. **Ersten Punkt klicken**, oder geben Sie `X,Y` ein und drücken Sie **Enter** für eine genaue Koordinate.
3. **Zweiten Punkt klicken** — der gemessene Abstand erscheint im Terminal. Koordinateneingabe funktioniert hier ebenfalls.
4. **Irgendwohin klicken oder eine beliebige Taste drücken**, um das Ergebnis auszublenden und den Befehl zu beenden.

Drücken Sie jederzeit `Escape`, um den Befehl abzubrechen.

## Nach dem Ergebnis

Das Ergebnis bleibt in der Eingabeaufforderung stehen, bis Sie das nächste Mal klicken oder eine Taste drücken; damit endet der Befehl. Um erneut zu messen, rufen Sie `Abstand` noch einmal auf (**Enter** oder **Space** ohne Eingabe wiederholt den letzten Befehl).

## Distance vs Angle

| | Distance | Angle |
|---|---------|-------|
| Was gemessen wird | Geradlinige Länge | Innenwinkel an einem Scheitelpunkt |
| Anzahl der Klicks | 2 | 3 |
| Ergebnisformat | `12.3456` (Einheiten) | `45.0000°` |
| Zeichenflächenvorschau | Linie vom ersten Punkt zum Mauszeiger | Zwei Linien vom Scheitelpunkt zum Mauszeiger |
| Geeignet für | Länge einer Lücke oder eines Segments | Öffnungswinkel zwischen zwei Merkmalen |

## Koordinateneingabe

Anstatt zu klicken, eine genaue Position für jeden der Punkte eingeben:

1. X-Wert eingeben.
2. `,` drücken — das Terminal zeigt `[X], [Y{cursor}]`.
3. Y-Wert eingeben.
4. **Enter** drücken, um zu bestätigen.

## Tastaturübersicht

| Taste | Aktion |
|-------|--------|
| `0`–`9`, `.`, `-` | X-Koordinateneingabe starten oder eine Länge eingeben, während der Cursor winkelgerastet ist |
| `,` | X sperren und zu Y-Eingabe wechseln |
| `Backspace` | Zuletzt eingegebenes Zeichen löschen |
| `Enter` / `Space` | Eingegebene Koordinate oder Länge bestätigen |
| `Escape` | Abbrechen und beenden |

## Hinweise

- Ergebnisse werden **nur im Terminal** angezeigt — der Zeichnung wird nichts hinzugefügt.
- Das Ergebnis wird in denselben Einheiten wie die Zeichnungskoordinaten ausgedrückt (keine Einheitenumrechnung).
- Die Genauigkeit beträgt immer 4 Dezimalstellen.
