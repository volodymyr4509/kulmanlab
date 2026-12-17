---
title: Match Properties — Copiar propiedades de entidades
description: El comando MatchProperties copia el color, la capa y otras propiedades compartidas de una entidad fuente a una o más entidades de destino. Iguala las propiedades de la misma manera que las herramientas CAD de escritorio.
keywords: [igualar propiedades CAD, copiar propiedades de entidad, MATCHPROP, igualar capa y color, transferir propiedades, igualar propiedades kulmanlab, pintar propiedades, copiar capa CAD]
group: style
order: 1
---

# Match Properties

El comando `IgualarPropiedades` copia **propiedades visuales y de capa** de una entidad fuente a una o más entidades de destino. Solo se transfieren las propiedades que son compartidas entre los tipos de entidad fuente y destino — la geometría nunca se cambia.

## Cómo activarlo

Haz clic en el botón **Match Properties** de la barra de herramientas (icono de rodillo de pintura) en el panel Trazo, o escribe `IgualarPropiedades` en el terminal.

## Flujo de trabajo

**Activar primero, luego seleccionar la fuente:**

1. Escribe `IgualarPropiedades` o haz clic en el botón de la barra de herramientas sin nada preseleccionado.
2. **Haz clic en la entidad fuente** — aquella cuyas propiedades quieres copiar.
3. **Haz clic en cada entidad de destino** para aplicar las propiedades de la fuente. Puedes hacer clic en múltiples entidades una a una.
4. Para aplicar a un grupo a la vez, **haz clic en dos esquinas de un cuadro de selección** alrededor de los destinos.
5. Presiona **Enter** o **Escape** para terminar.

**Pre-seleccionar la fuente y luego activar:**

1. Haz clic en una sola entidad para seleccionarla.
2. Activa `IgualarPropiedades`. La entidad seleccionada se usa automáticamente como fuente.
3. Haz clic en las entidades de destino o arrastra para seleccionar, luego **Enter** o **Escape** para terminar.

## Qué propiedades se copian

Lo que se copia depende de lo que tengan en común la fuente y el destino:

| Propiedad | Se copia entre |
|----------|----------------|
| **Color**, **Layer** | Dos entidades cualesquiera |
| **Lineweight**, **Linetype**, **Linetype Scale** | Dos cualesquiera de: líneas, polilíneas, círculos, arcos, elipses, splines, cotas, directrices — no tienen que ser del mismo tipo |

Cuando la fuente y el destino son de la misma clase (ambos cotas, por ejemplo), también se copian las propiedades específicas del tipo — altura del texto, tamaño de la flecha, configuración de las líneas de extensión y similares, o el patrón, la escala y el ángulo de un sombreado.

La geometría (coordenadas, radio, longitud, etc.) nunca se ve afectada.

## Referencia de teclado

| Tecla | Acción |
|-----|--------|
| `Enter` / `Space` | Terminar el comando (una vez elegido el origen) |
| `Escape` | Terminar de aplicar (si la fuente está establecida) o cancelar |

## Detalles de comportamiento

- La entidad fuente nunca se modifica.
- Cada clic o arrastre aplica las propiedades de la fuente de inmediato — no hay paso de confirmación.
- La selección por área sigue las reglas estándar: arrastra a la **derecha** para selección estricta (totalmente encerrado), arrastra a la **izquierda** para selección cruzada (cualquier intersección).
- Hacer clic en la entidad fuente como destino se ignora.
- Para entidades con texto, el texto en sí, su fuente, la negrita y la cursiva nunca se copian. **Text** y **Multireferencias** toman la altura de texto de la fuente (los tramos con altura propia se escalan en consecuencia); las **Cotas** la copian junto con sus otras propiedades, pero no un texto personalizado.

## Comandos relacionados

- [LayerMatch](../layer-match/) — mover las entidades seleccionadas a la misma capa que una fuente (solo propiedad de capa)
- [LayerMakeCurrent](../layer-make-current/) — establecer la capa de dibujo actual desde una entidad en la que se hace clic
