---
title: leader — Dibujar anotaciones multireferencia con flecha y texto
description: "El comando Leader dibuja una multireferencia con punta, quiebre y texto. Las nuevas referencias usan el EstiloGuía actual y se guardan en DXF."
keywords: [comando leader CAD, anotación multireferencia, referencia CAD, anotación con etiqueta y flecha, referencia con quiebre, dirección de texto CAD, kulmanlab]
group: markup
order: 1
---

# Leader

El comando `Directriz` dibuja una anotación multireferencia en cuatro pasos: una punta de flecha que toca una característica, una línea de referencia que se dobla en un quiebre, un ancla de texto y una etiqueta escrita. La etiqueta se escribe en el editor de texto.

## Anatomía de una multireferencia

```
  ◄── punta de flecha  (paso 2 — toca la característica)
      \
       \  línea de referencia
        \
         ●──── quiebre (paso 3) ──── ancla de texto (paso 4)
                                    Texto de etiqueta  (paso 5)
```

- **Punta de flecha** — el extremo en punta colocado en la característica que se anota.
- **Quiebre** — el codo donde la línea de referencia se dobla hacia el texto.
- **Ancla de texto** — donde se posiciona la etiqueta. El texto se alinea a la izquierda o derecha automáticamente.

## Dibujar una referencia

1. Escribe `Directriz` en el terminal o haz clic en el botón **Leader** de la barra de herramientas.
2. **Haz clic en la punta de flecha**, o escribe `X,Y` y presiona **Enter** para una coordenada exacta.
3. **Haz clic en el quiebre** — el doblez en la referencia. Se aplica el bloqueo de ángulo (el paso configurado con **ANGL**, 45° de forma predeterminada); escribe una longitud y presiona **Enter** para una colocación precisa. O escribe `X,Y` para introducir una coordenada absoluta.
4. **Haz clic en la posición del texto** — donde se ancla la etiqueta. Se aplican las mismas opciones: clic, bloqueo de ángulo + longitud, o `X,Y`.
5. **Escribe la etiqueta** en el editor de texto, que se abre en la posición del texto. Presiona **Escape** para confirmarla y cerrar el editor.

## Entrada de coordenadas (todas las fases de puntos)

En cualquier paso de selección de punto (punta, quiebre, posición del texto) puedes escribir una coordenada exacta en lugar de hacer clic:

1. Escribe el valor X (dígitos, `.` o `-`).
2. Presiona `,` — el terminal muestra `[X], [Y{cursor}]` confirmando que X está bloqueado.
3. Escribe el valor Y.
4. Presiona **Enter** para colocar el punto.

## Bloqueo de ángulo (pasos 3 y 4)

Después de cada punto colocado, el comando se ajusta al paso de rastreo de ángulo (45° de forma predeterminada) cuando el cursor está suficientemente lejos. Mientras está bloqueado:
- La vista previa se ajusta al eje.
- Escribe una longitud y presiona **Enter** para colocar el siguiente punto a esa distancia exacta.

El bloqueo de ángulo y la entrada de coordenadas son mutuamente excluyentes — una vez que escribes un dígito sin una `,` previa, el comando lo interpreta como una distancia (el bloqueo de ángulo debe estar activo). Para introducir una coordenada absoluta en cambio, comienza con el número X seguido de una coma.

## Edición de la etiqueta de texto

La etiqueta se escribe en el mismo [editor de texto](../../interface/text-editor/) que usa [Text](../text/), en **rich** mode: **Enter** inserta un salto de línea y **Escape** confirma la etiqueta y cierra el editor.

## Dirección automática del texto

La alineación del texto se ajusta según la posición del cursor en relación con el quiebre:

| Posición del cursor | Dirección del texto |
|-----------------|---------------|
| A la **derecha** del quiebre | De izquierda a derecha desde el ancla de texto |
| A la **izquierda** del quiebre | De derecha a izquierda (anclado en el lado derecho) |

No se necesita ajuste manual — mueve el cursor al lado donde quieres la etiqueta y se alinea correctamente.

## Referencia de teclado

**Fases de puntos (punta, quiebre, posición del texto)**

| Tecla | Acción |
|-----|--------|
| `0`–`9`, `.`, `-` | Comenzar a escribir la coordenada X (luego `,` para bloquear X e introducir Y) |
| `,` | Confirmar X y pasar a la entrada de Y |
| `0`–`9`, `.`, `-` | Acumular distancia cuando el ángulo está bloqueado |
| `Backspace` | Eliminar el último carácter escrito |
| `Enter` | Confirmar la coordenada o distancia escrita |

Mientras el editor de texto está abierto, se aplican sus propias teclas — consulta [Editor de Texto](../../interface/text-editor/).

| Tecla | Acción |
|-----|--------|
| `Escape` | Cancelar el comando (fases de puntos) o confirmar la etiqueta (editor de texto) |

## Editar una referencia existente

**Haz doble clic** en una multireferencia colocada para reabrir el editor de texto en **rich** mode. En rich mode puedes aplicar negrita, cursiva, subrayado y tachado, además de anulaciones de fuente o altura por carácter, e insertar saltos de línea con `Enter`. Pulsa **Escape** para confirmar y cerrar.

Consulta [Editor de Texto — rich mode](../../interface/text-editor/#rich-mode) para la referencia completa.

## Añadir y eliminar brazos

- Para añadir un brazo de punta de flecha extra a una referencia existente: [LeaderAdd](../leader-add/)
- Para eliminar un brazo de una referencia que tiene dos o más: [LeaderRemove](../leader-remove/)
- Para elegir los valores predeterminados de punta de flecha, rellano, anclaje y texto de las nuevas referencias: [LeaderStyle](../leader-style/)

## Compatibilidad con DXF

KulmanLab lee y escribe entidades `MULTILEADER` y registros `MLEADERSTYLE` con nombre. Se conservan puntas, brazos, geometría del rellano, texto y su formato, anclaje, rotación y marco cuando DXF los admite. Una directriz no queda vinculada a un estilo con nombre: las exportadas hacen referencia a `Standard`.
