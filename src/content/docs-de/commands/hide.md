---
title: "Befehl Hide — die gewählten Objekte ausblenden"
description: "Der Befehl Hide blendet die gewählten Objekte aus und lässt alles andere, wie es ist, nur für die Sitzung — nichts wird gelöscht, geändert oder gespeichert."
keywords: ["Objekte ausblenden CAD", "Elemente verbergen", "kulmanlab"]
group: layer
order: 7
---

# Hide

Der Befehl `ObjekteAusblenden` blendet die **gewählten Objekte** aus und lässt alles andere, wie es ist. Nichts wird gelöscht oder geändert. Mit [Unisolate](../unisolate/) zeigen Sie sie wieder an.

## Verwendung

1. Geben Sie `ObjekteAusblenden` ein oder wählen Sie **Objekte ausblenden** aus der Liste unter dem Isolierungssymbol in der Leiste.
2. Klicken Sie die auszublendenden Objekte an oder klicken Sie zwei Ecken eines Rahmens. Ein erneuter Klick auf ein gewähltes Objekt nimmt es wieder aus der Liste.
3. Drücken Sie **Enter** oder **Space**. Die gewählten Objekte verschwinden, und das Terminal meldet, wie viele ausgeblendet wurden.

Sind beim Start bereits Objekte ausgewählt, wird der Befehl sofort auf sie angewendet.

## Was ausgeblendet bedeutet

Ausgeblendete Objekte werden weder gezeichnet noch angeklickt, ausgewählt, gefangen, gedruckt oder als Schraffurgrenze verwendet. Auch [Fit](../fit/) und der Bereich „Alles einpassen“ des Druckfensters lassen sie weg.

## Nur für die Sitzung

Das Ausblenden wird nie gespeichert. Das Öffnen einer anderen Zeichnung oder das erneute Öffnen dieser zeigt alles an, und der [Export](../export-manager/) enthält jedes Objekt. Solange etwas ausgeblendet ist, leuchtet das Isolierungssymbol in der Leiste in der Akzentfarbe.

---

*Verwandt: [Isolate](../isolate/), [Unisolate](../unisolate/), [LayerIsolate](../layer-isolate/)*
