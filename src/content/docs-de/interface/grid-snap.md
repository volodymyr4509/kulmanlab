---
title: Raster & Einrasten — Zeichnungen am Raster ausrichten
description: Die Raster- und Einrast-Umschalter in KulmanLab CAD blenden ein Referenzraster auf der Zeichenfläche ein und sperren die Cursorbewegung auf Rasterpunkte. Der Rasterabstand passt sich automatisch an die aktuelle Zoomstufe an, sodass immer runde Modellwerte angezeigt werden.
keywords: [CAD Raster, Einrasten am Raster, Rasterabstand, Zeichnungshilfen, kulmanlab, Rasterpunkte, orthogonales Einrasten]
group: interface
order: 1
---

# Raster & Einrasten

Zwei Umschalter in der Steuerleiste ermöglichen das Einblenden eines Referenzrasters und das Sperren des Cursors auf dessen Schnittpunkte beim Zeichnen.

| Schaltfläche | Funktion |
|--------------|----------|
| **Raster** (*Raster anzeigen*) | Zeigt ein Linienraster auf der Zeichenfläche an |
| **Einrasten** (*Am Raster fangen*) | Sperrt den Cursor auf den nächsten Rasterpunkt, wenn kein geometrischer Fang greift, und zeigt diese Punkte als Punktraster |

Die beiden Umschalter sind unabhängig: Sie können das Raster ohne Einrasten anzeigen oder bei ausgeschaltetem Raster einrasten. Solange Einrasten an ist, werden seine Punkte in jedem Fall angezeigt.

## Raster und Einrasten aktivieren

Klicken Sie in der Steuerleiste auf die Schaltfläche **Raster anzeigen** oder **Am Raster fangen** (die Schaltflächen sind Symbole; fahren Sie darüber, um den Namen zu sehen). Der aktive Zustand wird hervorgehoben. Einstellungen werden sitzungsübergreifend gespeichert. **Raster** ist anfangs an und **Einrasten** aus. Beide stehen auch in der Gruppe **Raster** des Fensters [Zeichnungseinstellungen](../../commands/object-snap-settings/), wo auch die Objektfänge — einschließlich des Schalters **Objektfang**, **F3** — erklärt sind.

Wenn **Einrasten** aktiviert ist, wechselt das Raster automatisch seine Darstellung von Linien zu **Punkten** — die Punkte markieren die exakten Positionen, auf die der Cursor einrastet.

## Adaptiver Rasterabstand

Der Rasterabstand passt sich beim Zoomen automatisch an, sodass Rasterlinien immer einen angenehmen Abstand auf dem Bildschirm haben (~40 px). Der Schritt ist immer eine „runde" Zahl — ein Vielfaches von 1, 2 oder 5 bei beliebiger Zehnerpotenz:

| Beispiel-Zoom / Modellmaßstab | Rasterabstand |
|-------------------------------|---------------|
| Herausgezoomt (großer Bereich) | 100, 500, 1000 … |
| Mittlerer Zoom | 10, 20, 50 … |
| Herangezoomt (Feindetail) | 1, 2, 5 … |
| Sehr nah | 0,1, 0,2, 0,5 … |

Das bedeutet, dass jeder Einrastpunkt auf eine runde Koordinate im Modellraum fällt — es akkumulieren sich keine Gleitkomma-Offsets.

## Einrast-Priorität

**Fänge an der Zeichnung haben immer Vorrang vor dem Raster.** Der Cursor rastet nur dann auf einen Rasterpunkt ein, wenn er nicht in der Nähe eines geometrischen Einrastkandidaten ist (Endpunkt, Mittelpunkt, Zentrum, Schnittpunkt oder ein von Ihnen eingeschalteter Objektfang wie Tangente oder Lot). Ein Rasterfang ist mit einem Plus in Akzentfarbe markiert, Fänge an der Zeichnung sind grün.

Das bedeutet, Sie können mit aktiviertem Raster-Einrasten zeichnen und trotzdem präzise auf vorhandene Geometrie einrasten, wenn der Cursor nahe genug daran vorbeiführt. Das Raster ist ein Fallback, keine Überschreibung.

## Layout-Modus

- **Modellraum** — Punkte oder Linien füllen den gesamten sichtbaren Zeichenflächenbereich.
- **Layout-(Papier-)Raum** — bei eingeschaltetem Einrasten bedecken die Punkte das Papierrechteck, in Papiereinheiten verteilt und gefangen. Nur mit Raster hat das Papier selbst kein Raster.
- **Ansichtsfenster** — bei eingeschaltetem Raster und ausgeschaltetem Einrasten zeigt jedes Ansichtsfenster Rasterlinien in Modellkoordinaten im Maßstab des Ansichtsfensters.

## Typischer Arbeitsablauf

1. Schalten Sie **Raster** und **Einrasten** ein, bevor Sie eine Zeichnung mit regelmäßigem Abstand beginnen.
2. Zoomen Sie auf die Ebene, bei der der Rasterabstand Ihrem gewünschten Inkrement entspricht (z. B. zoomen, bis die Punkte 10 Einheiten auseinander liegen).
3. Zeichnen — der Cursor rastet automatisch auf Rasterpunkte ein. Vorhandene Geometrie rastet weiterhin normal ein, wenn Sie in ihrer Nähe sind.
4. Schalten Sie **Einrasten** aus, wenn Sie freie Cursorbewegung benötigen oder nur auf Geometrie einrasten möchten.
