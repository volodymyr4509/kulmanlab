---
title: Comando Text — Colocar Etiquetas MTEXT en KulmanLab CAD
description: El comando Text coloca una etiqueta MTEXT multilínea con formato enriquecido. Haz clic en una posición, escribe en el editor emergente y pulsa Escape para confirmar. Haz doble clic en cualquier etiqueta existente para reabrir el editor.
keywords: [comando text CAD, MTEXT, colocar etiqueta de texto CAD, anotación de texto CAD, negrita cursiva CAD, texto multilínea CAD, kulmanlab]
group: markup
order: 0
---

# Text

El comando `Texto` coloca una etiqueta de texto multilínea. Tras hacer clic en una posición del lienzo, se abre un editor emergente en **rich** mode — puedes escribir contenido, aplicar negrita/cursiva/subrayado/tachado por carácter, cambiar fuentes y alturas, e insertar saltos de línea. Pulsa **Escape** para confirmar y cerrar el editor.

Consulta la página del [Editor de Texto](../../interface/text-editor/) para la referencia completa del editor, incluyendo una comparación de los modos **rich** y **simple**.

## Colocar una etiqueta de texto

1. Escribe `Texto` en el terminal o haz clic en el botón de la barra de herramientas **Text**.
2. **Haz clic en la posición de anclaje** en el lienzo. O escribe `X,Y` y pulsa **Enter** para una coordenada exacta.
3. El **editor de texto emergente** se abre sobre la nueva etiqueta. Escribe tu contenido.
4. Pulsa **Escape** para confirmar la etiqueta y cerrar el editor.

El texto nuevo copia fuente, altura, negrita, cursiva, interlineado, alineación horizontal y marco del [EstiloTexto](../text-style/) actual. El estilo integrado `Standard` usa una altura de **1 unidad de dibujo** y alineación izquierda.

## Editar una etiqueta existente

**Haz doble clic** en cualquier etiqueta de texto del lienzo para reabrir el editor de esa etiqueta.

## Entrada de coordenadas para el anclaje

En lugar de hacer clic, escribe una posición exacta:

1. Escribe el valor X.
2. Pulsa `,` — el terminal muestra `[X], [Y{cursor}]`.
3. Escribe el valor Y.
4. Pulsa **Enter** para colocar el anclaje y abrir el editor.

## Referencia de teclado

**Fase de anclaje**

| Tecla | Acción |
|-------|--------|
| `0`–`9`, `.`, `-` | Comenzar entrada de coordenada X |
| `,` | Fijar X y pasar a entrada Y |
| `Backspace` | Borrar el último carácter escrito |
| `Enter` | Confirmar coordenada escrita |

**Fase del editor de texto** (consulta el [Editor de Texto](../../interface/text-editor/) para la referencia completa)

| Tecla | Acción |
|-------|--------|
| Cualquier carácter imprimible | Insertar en la posición del cursor |
| `Backspace` / `Delete` | Borrar el carácter adyacente o la selección |
| `Enter` | Insertar un salto de línea |
| `←` / `→` | Mover el cursor |
| `Home` / `End` | Saltar al inicio / fin de la línea dura |
| `Escape` | Confirmar y cerrar el editor |

## Edición de agarres — reposicionar

Una etiqueta de texto seleccionada expone un agarre en el punto de anclaje y agarres en los bordes izquierdo y derecho de su cuadro (se omite un agarre de borde que caería sobre el anclaje):

| Agarre | Posición | Qué hace |
|--------|----------|----------|
| **Anclaje** | El punto de enlace — arriba a la izquierda en un texto nuevo | Arrastrar para reposicionar la etiqueta |
| **Borde izquierdo / derecho** | Punto medio de cada lado del cuadro | Arrastrar para definir el ancho de referencia del ajuste de línea |

## Seleccionar texto

| Método | Comportamiento |
|--------|---------------|
| **Clic** | Selecciona si el clic cae dentro del cuadro delimitador rotado del texto |
| **Arrastrar a la derecha** (estricto) | Las cuatro esquinas del cuadro delimitador deben estar dentro del área de selección |
| **Arrastrar a la izquierda** (cruzado) | Cualquier solapamiento entre el cuadro delimitador del texto y el área de selección lo selecciona |

## Comandos de edición compatibles

| Comando | Qué ocurre con el texto |
|---------|------------------------|
| [Move](../move/) | Mueve el punto de anclaje |
| [Copy](../copy/) | Crea una etiqueta idéntica en una nueva posición |
| [Rotate](../rotate/) | Rota la posición del anclaje y suma el ángulo a Rotation Degree |
| [Mirror](../mirror/) | Refleja el punto de anclaje respecto al eje de simetría (la cadena de texto no se voltea) |
| [Scale](../scale/) | Escala la posición del anclaje y multiplica la altura por el factor de escala |
| [Delete](../delete/) | Elimina la etiqueta |

Text no admite **Offset**, **Trim** ni **Extend**.

## Propiedades

Cuando una etiqueta de texto está seleccionada, el panel de propiedades muestra:

**General**

| Propiedad | Valor predeterminado | Significado |
|-----------|---------------------|-------------|
| Color | 256 (ByLayer) | Índice de color ACI |
| Capa | `0` | Asignación de capa |

**Geometría**

| Propiedad | Significado |
|-----------|-------------|
| Position X / Position Y | Coordenadas del punto de anclaje |
| Altura | Altura base en unidades de dibujo, copiada del EstiloTexto actual al crear el texto |
| Rotation Degree | Rotación antihoraria en grados |

**Propiedades**

| Propiedad | Significado |
|-----------|-------------|
| Attachment Point | Qué punto del cuadro de texto está en la posición: de Arriba izquierda … a Abajo derecha |
| Horizontal Alignment | Izquierda, centro, derecha o justificado dentro del ancho de referencia |
| Reference Width | Ancho para el ajuste de línea y la alineación de párrafo; `0` significa sin ancho explícito |
| Line Spacing | Multiplicador de la distancia entre líneas de texto |
| Frame | Dibuja un marco rectangular alrededor del texto |

Text no tiene propiedades Linetype, Linetype Scale ni Thickness.


## DXF — entidad MTEXT

Las etiquetas se guardan como entidades **MTEXT** en el archivo DXF. Negrita y cursiva usan `\f`, subrayado `\L`/`\l`, tachado `\K`/`\k`, los subíndices y superíndices apilados `\S` y las alturas por carácter `\H`. También se conservan la anchura de referencia, el interlineado, la alineación de párrafo, la rotación y el punto de enlace. El marco se exporta con el indicador de marco MTEXT y una escala de borde.

## Comandos relacionados

| Comando | Qué hace |
|---|---|
| [TextStyle](../text-style/) | Define los valores de formato que copia el texto nuevo |
| [FontManager](../font-manager/) | Gestiona las fuentes disponibles para Text y TextStyle |
