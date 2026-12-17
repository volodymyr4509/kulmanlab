---
title: LayerMakeCurrent — Establecer la capa de una entidad como actual
description: El comando LayerMakeCurrent establece la capa de dibujo actual para que coincida con la capa de la entidad en la que se hace clic.
keywords: [establecer capa actual, capa actual CAD, gestión de capas kulmanlab]
group: layer
order: 2
---

# LayerMakeCurrent

El comando `HacerCapaActual` establece la **capa de dibujo actual** a la capa a la que pertenece la entidad en la que se hace clic. Las nuevas entidades se dibujarán automáticamente en esa capa.

## Uso

1. Escribe `HacerCapaActual` en el terminal o haz clic en el botón **Hacer capa actual** del panel Capa (icono de pila de capas con una marca de verificación).
2. **Haz clic en cualquier entidad** del lienzo.
3. La capa actual se actualiza para coincidir con la capa de esa entidad. El comando finaliza de inmediato.

Si ya tienes objetos seleccionados y todos están en una misma capa, al ejecutar el comando esa capa pasa a ser la actual al instante, sin hacer clic.

## Detalles de comportamiento

- Si haces clic en el lienzo vacío (sin entidad), el terminal muestra `No hay objeto` y el comando permanece activo para que puedas intentarlo de nuevo.
- Solo se cambia la configuración de la capa actual — no se modifican entidades.
- La capa actualizada se refleja en el selector de capas de la barra de herramientas.
