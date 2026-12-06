---
title: "Zoom In-Befehl — Ansicht um 1,5× pro Schritt vergrößern"
description: "Der Zoom In-Befehl multipliziert die aktuelle Zoomstufe mit 1,5× und beendet sich sofort. Zentriert auf den Viewport-Mittelpunkt. Zoomt bis auf 10.000× heran. Verwenden Sie stattdessen das Scrollrad, um zum Cursor hin zu zoomen."
keywords: [CAD Zoom In, Ansicht vergrößern, Zoom-Befehl CAD, "1,5×-Zoomschritt", kulmanlab]
group: navigate
order: 2
---

# Zoom In

Der `Vergrößern`-Befehl multipliziert die aktuelle Zoomstufe mit **1,5×** und beendet sich sofort, zentriert auf den Viewport-Mittelpunkt. Er zoomt zur Bildschirmmitte hin statt zum Cursor, in einem deutlich größeren Schritt als ein Scrollrad-Tick.

## Heranzoomen

Klicken Sie auf die **Zoom In**-Schaltfläche in der Werkzeugleiste oder geben Sie `Vergrößern` im Terminal ein. Der Zoom wird sofort angewendet und der Befehl beendet — kein Klicken auf die Zeichenfläche erforderlich.

## Wie der 1,5×-Schritt funktioniert

| Aktuelle Zoomstufe | Nach einem Zoom In |
|-------------------|--------------------|
| 1,00× | 1,50× |
| 1,50× | 2,25× |
| 10,00× | 15,00× |
| 6.667× | 10.000× (begrenzt) |

Die Zoomstufe wird immer in der **unteren rechten Ecke** der Zeichenfläche neben dem `zoom`-Label angezeigt. Die Obergrenze beträgt **10.000×**; weitere Schritte haben keine Wirkung, und der Zoomwert wird dort rot, bis sich der Zoom wieder vom Limit entfernt.

## Zoom In-Schaltfläche vs. Scrollrad

| | Zoom In-Schaltfläche | Scrollrad |
|---|---------------------|-----------|
| Zoom-Mittelpunkt | Viewport-Mittelpunkt | Cursorposition |
| Schrittgröße | 1,5× pro Klick | ~1,03× pro Tick bei einer normalen Maus |
| Aktivierung erforderlich | Nein | Nein — funktioniert immer |
| Optimal für | Grobe Navigation | Präzises, cursorgesteuertes Zoomen |

## Tastaturübersicht

Es gibt keine Tastaturkürzel für diesen Befehl. Verwenden Sie stattdessen das Scrollrad — es funktioniert jederzeit, ohne einen Befehl zu aktivieren.

## Verwandte Ansichtsbefehle

| Befehl | Funktion |
|--------|----------|
| [Zoom Out](../zoom-out/) | Teilt den Zoom durch 1,5× pro Schritt |
| [Fit](../fit/) | Setzt den Zoom zurück, um alle Entitäten anzuzeigen |
| [Pan](../pan/) | Verschiebt den Viewport ohne Zoomen |
