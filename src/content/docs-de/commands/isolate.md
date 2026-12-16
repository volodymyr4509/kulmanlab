---
title: "Befehl Isolate — nur die gewählten Objekte anzeigen"
description: "Der Befehl Isolate blendet im aktuellen Zeichenbereich alles außer den gewählten Objekten aus, nur für die Sitzung — nichts wird gelöscht, geändert oder gespeichert."
keywords: ["Objekte isolieren CAD", "alles andere ausblenden", "auf Objekte konzentrieren", "kulmanlab"]
group: layer
order: 6
---

# Isolate

Der Befehl `ObjekteIsolieren` blendet in dem Bereich, in dem Sie zeichnen, alles **außer den gewählten Objekten** aus, sodass Sie an einem Teil einer vollen Zeichnung arbeiten können. Nichts wird gelöscht oder geändert. Mit [Unisolate](../unisolate/) holen Sie alles zurück.

## Verwendung

1. Geben Sie `ObjekteIsolieren` ein oder wählen Sie **Objekte isolieren** aus der Liste unter dem Isolierungssymbol in der Leiste (ein Quadrat, ein Kreis und ein Dreieck).
2. Klicken Sie die Objekte an, die sichtbar bleiben sollen, oder klicken Sie zwei Ecken eines Rahmens. Ein erneuter Klick auf ein gewähltes Objekt nimmt es wieder aus der Liste.
3. Drücken Sie **Enter** oder **Space**. Alles andere verschwindet.

Sind beim Start bereits Objekte ausgewählt, wird der Befehl sofort auf sie angewendet. Ist nichts gewählt, meldet Enter, dass keine Objekte ausgewählt sind.

## Was ausgeblendet bedeutet

Ausgeblendete Objekte werden weder gezeichnet noch angeklickt, ausgewählt, gefangen, gedruckt oder als Schraffurgrenze verwendet. Auch [Fit](../fit/) und der Bereich „Alles einpassen“ des Druckfensters lassen sie weg, sodass ein isolierter Teil die Ansicht und die Seite füllt.

## Nur für die Sitzung

Das Ausblenden wird nie gespeichert. Das Öffnen einer anderen Zeichnung oder das erneute Öffnen dieser zeigt alles an, und der [Export](../export-manager/) enthält jedes Objekt. Solange etwas ausgeblendet ist, leuchtet das Isolierungssymbol in der Leiste in der Akzentfarbe.

## Hinweise

- Er wirkt auf den Bereich, in dem Sie zeichnen: Modell oder das aktuelle Layout.
- Um stattdessen die gewählten Objekte auszublenden, siehe [Hide](../hide/). Um mit Layern statt Objekten zu arbeiten, siehe [LayerIsolate](../layer-isolate/).

---

*Verwandt: [Hide](../hide/), [Unisolate](../unisolate/), [LayerIsolate](../layer-isolate/)*
