---
title: "Comando Unisolate — mostrar lo que ocultaron Isolate y Hide"
description: "El comando Unisolate vuelve a mostrar todos los objetos que ocultaron Isolate y Hide."
keywords: ["finalizar aislamiento CAD", "mostrar objetos ocultos", "unisolate", "kulmanlab"]
group: layer
order: 8
---

# Unisolate

El comando `FinalizarAislamiento` vuelve a mostrar **todos los objetos** que ocultaron [Isolate](../isolate/) y [Hide](../hide/). Se ejecuta de inmediato, sin selección ni solicitud, y el terminal indica cuántos objetos han vuelto a mostrarse.

## Uso

Escribe `FinalizarAislamiento`, o elige **Finalizar aislamiento de objetos** en la lista del signo de aislamiento de la barra. La entrada aparece atenuada mientras no hay nada oculto.

## Notas

- Cerrar el dibujo hace lo mismo: la ocultación dura solo la sesión, así que al reabrirlo se ve todo.
- No toca las capas congeladas. Para ellas, consulta [LayerUnfreezeAll](../layer-unfreeze-all/).

---

*Relacionado: [Isolate](../isolate/), [Hide](../hide/), [LayerUnfreezeAll](../layer-unfreeze-all/)*
