---
title: polyline — Dibujar trayectorias multisegmento como una entidad
description: El comando polyline dibuja cualquier número de segmentos conectados almacenados como una sola entidad LWPOLYLINE. Los agarres de vértice y de punto medio de segmento permiten reformar cualquier parte de la trayectoria después de su creación. Admite offset, trim y extend.
keywords: [comando polyline CAD, dibujar polilínea CAD, trayectoria multisegmento CAD, DXF LWPOLYLINE, reformar polilínea, agarre de vértice CAD, desplazar polilínea, kulmanlab]
group: shapes
order: 2
---

# Polyline

El comando `Polilínea` dibuja una trayectoria conectada de cualquier número de segmentos rectos o de arco, todos almacenados como una sola entidad `LWPOLYLINE`. Dado que toda la trayectoria es un objeto, seleccionarla selecciona todos los segmentos a la vez — mueve, rota o escala toda la forma en una sola operación. Esta es la distinción clave frente a las [Lines](../line/) encadenadas, donde cada segmento es una entidad independiente.

Las polilíneas también pueden ser **cerradas**: el comando [Rectangle](../rectangle/) usa la misma entidad `LWPOLYLINE` con el indicador de cierre establecido.

## Dibujar una polilínea

1. Escribe `Polilínea` en el terminal o haz clic en el botón **Polyline** de la barra de herramientas.
2. **Haz clic en el primer punto**, o escribe `X,Y` y presiona **Enter** para una coordenada exacta.
3. **Haz clic en cada punto siguiente** — cada clic añade un segmento. La entrada de coordenadas funciona en cada paso.
4. Presiona **Enter** o **Space** para terminar (requiere al menos 2 puntos colocados).

```
  ●──────●
  1.º    2.º
          \
           \  segmento 3 (en progreso — cursor aquí)
            ●  ← clic para añadir, Enter/Space para terminar
```

Presionar **Escape** en cualquier momento descarta todos los puntos colocados y sale del comando.

## Cerrar y deshacer

- **Deshacer** (`D`), a partir del primer segmento, retira el último segmento y continúa desde el vértice anterior.
- **Cerrar** (`C`), a partir del segundo segmento, traza un segmento más de vuelta al primer vértice y termina una polilínea cerrada. En modo Arc, el segmento de cierre es un arco tangente al último.

Las letras siguen el idioma de la interfaz; aquí se muestran las de la interfaz en español.

## Dibujar un segmento de arco

Presiona **A** en cualquier momento después del primer vértice para alternar el modo Arc — el mismo patrón de opción en línea que usa la opción Copy de Rotate. La solicitud muestra el estado actual como `[Arco=activado]` / `[Arco=desactivado]`; presionar **A** de nuevo lo revierte, de modo que los segmentos rectos y de arco pueden mezclarse libremente en una polilínea.

Con el modo Arc activado, cada nuevo segmento es un arco de continuación tangencial — comienza tangente a lo que vino justo antes (la dirección de la línea anterior, o la tangente final del arco anterior); el primer segmento por defecto se dirige hacia el este, al no tener nada a lo que ser tangente.

## Entrada de coordenadas

En lugar de hacer clic, escribe una posición exacta para cualquier vértice:

1. Escribe el valor X.
2. Presiona `,` — el terminal muestra `[X], [Y{cursor}]`.
3. Escribe el valor Y.
4. Presiona **Enter** para colocar el vértice.

## Bloqueo de ángulo y longitud exacta de segmento

Se aplica la misma lógica de bloqueo de ángulo que el comando [Line](../line/#bloqueo-de-ángulo-y-entrada-de-longitud-exacta) entre dos puntos consecutivos. Cuando está bloqueado en un eje:

| Tecla | Acción |
|-----|--------|
| `0`–`9`, `.` | Añadir dígito a la longitud del segmento |
| `-` | Longitud negativa — invierte la dirección a lo largo del eje (solo primer carácter) |
| `Backspace` | Eliminar el último carácter escrito |
| `Enter` | Colocar el siguiente punto a la distancia escrita |

La longitud acumulada actual aparece en el indicador del terminal en tiempo real. Hacer clic mientras está bloqueado proyecta sobre el eje para que el nuevo vértice quede exactamente sobre él.

## Referencia de teclado

| Tecla | Acción |
|-----|--------|
| `0`–`9`, `.`, `-` | Iniciar la entrada de coordenada X, o longitud de segmento cuando el ángulo está bloqueado |
| `,` | Bloquear X y pasar a la entrada de Y |
| `A` | Alternar el modo Arc para el siguiente segmento (después del primer vértice, sin entrada en curso) |
| `D` | Deshacer el último segmento (a partir del primero, sin entrada en curso) |
| `C` | Cerrar la polilínea y terminar (a partir del segundo segmento, sin entrada en curso) |
| `Backspace` | Eliminar el último carácter escrito |
| `Enter` | Confirmar la coordenada o longitud escrita, o terminar la polilínea si no hay nada escrito y existen ≥ 2 puntos |
| `Space` | Terminar la polilínea (igual que Enter cuando no hay entrada en progreso) |
| `Escape` | Descartar todos los puntos y salir |

## Edición con agarres — vértices y puntos medios de segmentos

Una polilínea seleccionada muestra dos tipos de agarres:

| Agarre | Posición | Qué hace |
|------|----------|--------------|
| **Vértice** | En cada punto colocado | Arrastra para reposicionar ese vértice; todos los segmentos conectados se estiran para seguirlo |
| **Punto medio del segmento** | Centro de cada segmento | En un segmento recto, arrastra para trasladar **ambos** puntos finales juntos, manteniendo la longitud y el ángulo; en un segmento de arco, arrastra para curvarlo |

El agarre de punto medio del segmento permite deslizar un segmento recto individual lateralmente sin cambiar su longitud. En una [Line](../line/), el agarre de punto medio activa en cambio el comando Move para toda la entidad.

En un **segmento de arco**, arrastrar uno de los vértices extremos remodela el arco, manteniendo el bulge (ángulo incluido) y ajustándolo a la nueva posición. Arrastrar el agarre de punto medio, en cambio, curva el arco: los dos vértices extremos no se mueven y el arco pasa por el punto al que arrastras.

No hay un agarre de "mover toda la polilínea". Para mover toda la trayectoria usa el comando [Move](../move/).

## Seleccionar polilíneas

| Método | Comportamiento |
|--------|-----------|
| **Clic** | Selecciona la polilínea si el clic cae dentro de la distancia de prueba de impacto de cualquier segmento |
| **Arrastrar a la derecha** (estricto) | Todo el recorrido, arcos incluidos, debe caer dentro del cuadro |
| **Arrastrar a la izquierda** (cruzado) | Cualquier segmento que cruce el límite del cuadro selecciona toda la polilínea |

Dado que una polilínea es una sola entidad, una selección cruzada que toca cualquier segmento selecciona todos los segmentos.

## Comandos de edición admitidos

Las polilíneas admiten toda transformación general, además de offset, trim, extend, fillet y chamfer (en chamfer solo cuentan los segmentos rectos):

| Comando | Qué ocurre con la polilínea |
|---------|------------------------------|
| [Move](../move/) | Traslada todos los vértices por el mismo desplazamiento |
| [Copy](../copy/) | Crea una polilínea idéntica en una nueva posición |
| [Rotate](../rotate/) | Rota todos los vértices alrededor del punto base elegido |
| [Mirror](../mirror/) | Refleja todos los vértices a través del eje de espejo |
| [Scale](../scale/) | Escala todos los vértices uniformemente desde el punto base |
| [Offset](../offset/) | Crea una polilínea paralela a una distancia perpendicular fija |
| [Trim](../trim/) | Elimina la parte entre dos intersecciones, en segmentos rectos o de arco por igual |
| [Extend](../extend/) | Extiende el primer o último segmento hasta el siguiente límite |
| [Fillet](../fillet/) | Redondea una esquina entre dos segmentos **adyacentes**, rectos o de arco, con un arco tangente integrado en la polilínea como un nuevo segmento de bulge |
| [Chamfer](../chamfer/) | Bisela una esquina entre dos segmentos rectos adyacentes |
| [Explode](../explode/) | Descompone la polilínea en entidades de línea y arco independientes, una por segmento |
| [Delete](../delete/) | Elimina la polilínea del dibujo |

Filetear uno de los segmentos de una polilínea contra algo distinto de su propio segmento vecino no se queda como una simple edición en el lugar — consulta [Fillet](../fillet/) para ver el resultado (fusión en una sola polilínea nueva, unida por el arco de filete).

## Propiedades

Cuando se selecciona una polilínea, el panel de propiedades muestra:

**General**

| Propiedad | Predeterminado | Significado |
|----------|---------|---------|
| Color | 256 (ByLayer) | Índice de color ACI |
| Layer | `0` | Asignación de capa |
| Linetype | ByLayer | Patrón de tipo de línea con nombre |
| Linetype Scale | 1 | Factor de escala en el patrón de tipo de línea |
| Lineweight | ByLayer | Grosor de línea en pantalla y al imprimir |

**Geometría**

| Propiedad | Significado |
|----------|---------|
| Closed | Si el último vértice se conecta de vuelta al primero |
| Vertices | Lista de coordenadas de todos los vértices |

## Polyline vs Line — cuándo usar cada uno

| | Polyline | Line |
|---|---------|------|
| Cantidad de entidades | Un `LWPOLYLINE` para toda la trayectoria | Un `LINE` por segmento |
| Forma cerrada | Sí (indicador de cierre) | No |
| Segmentos de arco | Sí, por segmento mediante el interruptor `Arc` | No — un segmento curvo necesita una entidad [Arc](../arc/) separada |
| Trim / Extend | Sí | Sí — segmento por segmento |
| Agarre de punto medio del segmento | Traslada el segmento completo | Activa Move para la entidad |
| Mejor para | Perfiles, contornos, formas que mantienes completas | Líneas de construcción, geometría que recortarás |

## DXF — entidad LWPOLYLINE

Las polilíneas se guardan como entidades `LWPOLYLINE` en el archivo DXF. Todas las propiedades — coordenadas de vértices, indicador de cierre, color, capa, tipo de línea, escala de tipo de línea y grosor de línea — hacen el viaje de ida y vuelta sin pérdida. Los rectángulos dibujados con el comando [Rectangle](../rectangle/) también se guardan como `LWPOLYLINE` (cerrado, cuatro vértices) y son indistinguibles a nivel DXF.

Las entidades `LWPOLYLINE` de cualquier aplicación compatible con DXF (LibreCAD, FreeCAD, etc.) se leen de vuelta como polilíneas totalmente editables en el editor.
