---
title: "Comando Hide — ocultar los objetos que eliges"
description: "El comando Hide oculta los objetos que eliges y deja el resto como está, solo durante la sesión: no se borra, cambia ni guarda nada."
keywords: ["ocultar objetos CAD", "ocultar entidades", "kulmanlab"]
group: layer
order: 7
---

# Hide

El comando `OcultarObjetos` oculta los **objetos que eliges** y deja todo lo demás como está. No se borra ni se modifica nada. Con [Unisolate](../unisolate/) vuelven a mostrarse.

## Uso

1. Escribe `OcultarObjetos`, o elige **Ocultar objetos** en la lista del signo de aislamiento de la barra.
2. Haz clic en los objetos que quieras ocultar, o en dos esquinas de un recuadro. Un segundo clic en un objeto elegido lo quita.
3. Pulsa **Enter** o **Space**. Los objetos elegidos desaparecen y el terminal indica cuántos se ocultaron.

Si ya hay objetos seleccionados al iniciarlo, el comando actúa sobre ellos de inmediato.

## Qué significa estar oculto

Los objetos ocultos no se dibujan, no se seleccionan, no atraen el cursor, no se imprimen y no sirven como contornos de sombreado. [Fit](../fit/) y el área de ajuste total de la ventana de impresión también los dejan fuera.

## Solo durante la sesión

La ocultación nunca se guarda. Abrir otro dibujo, o volver a abrir este, lo muestra todo, y la [exportación](../export-manager/) incluye todos los objetos. Mientras haya algo oculto, el signo de aislamiento de la barra se ilumina en el color de acento.

---

*Relacionado: [Isolate](../isolate/), [Unisolate](../unisolate/), [LayerIsolate](../layer-isolate/)*
