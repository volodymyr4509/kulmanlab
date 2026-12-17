---
title: "Comando Isolate — mostrar solo los objetos que eliges"
description: "El comando Isolate oculta en el espacio de dibujo actual todo excepto los objetos que eliges, solo durante la sesión: no se borra, cambia ni guarda nada."
keywords: ["aislar objetos CAD", "ocultar todo lo demás", "centrarse en objetos", "kulmanlab"]
group: layer
order: 6
---

# Isolate

El comando `AislarObjetos` oculta todo lo del espacio en el que dibujas **excepto los objetos que eliges**, para trabajar en una parte de un dibujo recargado. No se borra ni se modifica nada. Con [Unisolate](../unisolate/) vuelve todo.

## Uso

1. Escribe `AislarObjetos`, o elige **Aislar objetos** en la lista del signo de aislamiento de la barra (un cuadrado, un círculo y un triángulo).
2. Haz clic en los objetos que deben quedar visibles, o en dos esquinas de un recuadro. Un segundo clic en un objeto elegido lo quita.
3. Pulsa **Enter** o **Space**. Todo lo demás desaparece.

Si ya hay objetos seleccionados al iniciarlo, el comando actúa sobre ellos de inmediato. Sin nada elegido, Enter informa de que no hay objetos seleccionados.

## Qué significa estar oculto

Los objetos ocultos no se dibujan, no se seleccionan, no atraen el cursor, no se imprimen y no sirven como contornos de sombreado. [Fit](../fit/) y el área de ajuste total de la ventana de impresión también los dejan fuera, de modo que una parte aislada llena la vista y la página.

## Solo durante la sesión

La ocultación nunca se guarda. Abrir otro dibujo, o volver a abrir este, lo muestra todo, y la [exportación](../export-manager/) incluye todos los objetos. Mientras haya algo oculto, el signo de aislamiento de la barra se ilumina en el color de acento.

## Notas

- Actúa en el espacio en el que dibujas: Modelo o la presentación actual.
- Para ocultar en cambio los objetos que eliges, consulta [Hide](../hide/). Para trabajar por capas y no por objetos, consulta [LayerIsolate](../layer-isolate/).

---

*Relacionado: [Hide](../hide/), [Unisolate](../unisolate/), [LayerIsolate](../layer-isolate/)*
