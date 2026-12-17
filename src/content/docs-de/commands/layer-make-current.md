---
title: LayerMakeCurrent — Layer einer Entität als aktuell festlegen
description: Der Befehl LayerMakeCurrent setzt den aktuellen Zeichnungslayer auf den Layer der angeklickten Entität.
keywords: [Layer als aktuell setzen, aktuellen Layer setzen CAD, kulmanlab Layerverwaltung]
group: layer
order: 2
---

# LayerMakeCurrent

Der Befehl `LayerAktuellSetzen` setzt den **aktuellen Zeichnungslayer** auf den Layer, zu dem die angeklickte Entität gehört. Neue Entitäten werden dann automatisch auf diesem Layer gezeichnet.

## Verwendung

1. Geben Sie `LayerAktuellSetzen` im Terminal ein oder klicken Sie im Layer-Panel auf die Schaltfläche **Layer aktuell setzen** (Symbol eines Layerstapels mit Häkchen).
2. **Klicken Sie auf eine beliebige Entität** auf der Zeichenfläche.
3. Der aktuelle Layer wird auf den Layer dieser Entität aktualisiert. Der Befehl endet sofort.

Haben Sie bereits Objekte ausgewählt, die alle auf einem Layer liegen, macht der Befehl diesen Layer sofort zum aktuellen, ohne Klick.

## Verhaltensdetails

- Wenn Sie auf die leere Zeichenfläche klicken (keine Entität getroffen), zeigt das Terminal `Kein Objekt gefunden` an und der Befehl bleibt aktiv, damit Sie es erneut versuchen können.
- Nur die Einstellung des aktuellen Layers wird geändert — es werden keine Entitäten verändert.
- Der aktualisierte Layer wird in der Layer-Auswahl in der Symbolleiste angezeigt.
