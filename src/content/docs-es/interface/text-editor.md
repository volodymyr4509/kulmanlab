---
title: Editor de Texto — Modos Rich y Simple en KulmanLab CAD
description: El editor de texto de KulmanLab CAD tiene dos modos — rich (formato por carácter, multilínea, ajuste de línea para Text y Multileader) y simple (estilo uniforme, una línea para entidades de cota). Un mode chip en el encabezado muestra qué modo está activo.
keywords: [editor de texto CAD, MTEXT, negrita cursiva CAD, formato de texto CAD, texto multilínea CAD, ajuste de línea CAD, editor de texto rich, editor de texto simple, editor texto cota, fuente personalizada CAD, subir ttf CAD, kulmanlab]
group: interface
order: 6
---

# Editor de Texto

El editor de texto se abre cuando colocas o haces doble clic en una entidad editable. Un pequeño **mode chip** en el encabezado — **rich** (color de acento) o **simple** (atenuado) — muestra qué modo está activo para la entidad actual.

## Modos del editor

### Rich mode

Usado por: **Text** (etiquetas MTEXT) y anotaciones **Multileader**.

| Feature | Comportamiento |
|---------|---------------|
| Bold / Italic / Underline / Strikethrough / Subíndice / Superíndice | Por carácter (aplica a la selección, o a toda la entidad si no hay selección) |
| Font y Height | Anulación por carácter, o valor predeterminado de toda la entidad |
| Alignment (Left / Center / Right / Justify) | **Solo texto** — no disponible para Multileader |
| `Enter` | Inserta un salto de línea duro |
| `Shift+←/→` | Extiende o reduce una selección de texto |
| `Home` / `End` | Saltar al inicio / fin de la línea dura actual |
| Ajuste de línea | Compatible mediante grips de redimensionamiento de anchura de referencia |

### Simple mode

Usado por: **Dimension Linear**, **Dimension Aligned**, **Dimension Angular**, **Dimension Radius**, **Dimension Diameter**, y los atributos de bloque. La tabla siguiente describe las cotas; un atributo de bloque solo tiene el campo de altura.

El editor se precarga con la etiqueta renderizada actual de la cota para que puedas posicionar el cursor y editar el valor directamente.

| Feature | Comportamiento |
|---------|---------------|
| Bold / Italic / Underline / Strikethrough / Font / Height | Disponible — se aplica a la **etiqueta completa** a la vez |
| Formato por carácter | No compatible |
| `Enter` | **Confirma** el valor y cierra el editor (sin salto de línea) |
| Multilínea | No compatible |
| Ajuste de línea | No compatible |

## Abrir el editor

| Acción | Resultado |
|--------|-----------|
| Comando `text` → hacer clic en la posición | Crea una nueva entidad de texto y abre el editor (**rich**) |
| Doble clic en una entidad **Text** existente | Reabre el editor en **rich** mode |
| Doble clic en un **Multileader** existente | Abre el editor en **rich** mode |
| Doble clic en una entidad de **cota** | Abre el editor en **simple** mode |
| Doble clic en una **referencia a bloque** | Edita el atributo bajo el cursor en modo **simple**, en una sola línea: Enter termina y el valor cambia solo para esa referencia. La barra de herramientas solo tiene el campo de altura |
| `Escape` dentro del editor | Cierra el editor y guarda todos los cambios |
| Botón **✕**, o clic en el lienzo fuera del texto (en una cota, cualquier clic en el lienzo) | Cierra el editor y conserva todos los cambios |

## Barra de herramientas

La barra de herramientas flota sobre el cuadro delimitador del texto y permanece anclada a la entidad al desplazarse o hacer zoom. Los atajos de teclado siguientes usan **Ctrl** en Windows/Linux y **Cmd** en Mac — el tooltip de cada botón muestra la tecla correcta para tu plataforma.

### Negrita · Cursiva · Subrayado · Tachado

| Botón | Atajo | Qué hace |
|-------|-------|----------|
| **B** | `Ctrl+B` / `Cmd+B` | Alternar negrita |
| *I* | `Ctrl+I` / `Cmd+I` | Alternar cursiva |
| <u>U</u> | `Ctrl+U` / `Cmd+U` | Alternar subrayado |
| ~~S~~ | `Ctrl+Shift+X` / `Cmd+Shift+X` | Alternar tachado |
| Subíndice | `Ctrl+,` / `Cmd+,` | Alternar subíndice (solo modo **rich**) |
| Superíndice | `Ctrl+.` / `Cmd+.` | Alternar superíndice (solo modo **rich**) |

Subíndice y superíndice se excluyen entre sí: activar uno desactiva el otro.

**Cómo se aplica la alternancia:**

- **Con una selección de texto** — el estilo se aplica exactamente a los caracteres seleccionados únicamente.
- **Sin selección, cursor en texto existente** — alterna el estilo en toda la entidad (todos los segmentos).
- **Texto vacío o nueva entidad** — el estilo se almacena en el segmento vacío y se aplica a cada carácter que escribas a partir de ese momento.

El botón aparece resaltado (activo) cuando todos los caracteres de la selección actual — o el carácter inmediatamente a la izquierda del cursor — tienen ese estilo establecido.

### Fuente

El desplegable agrupa las fuentes disponibles en **Default** (la fuente sans-serif integrada), **User** (tus propias fuentes subidas, si las tienes), **Free** (un conjunto de Google Fonts incluidas) y **System** (fuentes comunes del sistema operativo como Helvetica, Times New Roman, Georgia, Courier New, Arial, Verdana, Tahoma, Trebuchet MS, Lucida Console e Impact).

- **Con una selección** — anula la fuente solo para los caracteres seleccionados.
- **Sin selección** — aplica la fuente a toda la entidad.

El desplegable refleja la fuente del carácter a la izquierda del cursor cuando no hay selección.

No estás limitado a la lista integrada — haz clic en el botón **Font Manager** de la barra de herramientas para subir tu propio archivo `.ttf` y añadirlo al grupo **User**. Consulta [Font Manager](../../commands/font-manager/) para más detalles.

### Altura

El campo numérico establece la **altura de caja** (altura de una letra mayúscula) en unidades de dibujo.

- **Con una selección** — anula la altura para los caracteres seleccionados, independientemente de la altura base de la entidad.
- **Sin selección** — cambia la altura base de la entidad (se aplica a todos los caracteres que no tienen una anulación de altura individual).

El campo refleja la altura del carácter a la izquierda del cursor. Está en blanco cuando los caracteres seleccionados tienen alturas distintas. Los valores inferiores a `0.01` se rechazan.

### Alineación

Cuatro botones — **Align Left** (`Ctrl+Shift+L` / `Cmd+Shift+L`), **Align Center** (`Ctrl+Shift+E` / `Cmd+Shift+E`), **Align Right** (`Ctrl+Shift+R` / `Cmd+Shift+R`), **Justify** (`Ctrl+Shift+J` / `Cmd+Shift+J`) — establecen la alineación del párrafo. Disponible solo para entidades **Text**; las etiquetas de Multileader y de cota no muestran estos botones.

- Al hacer clic en un botón se vuelve a justificar cada línea dentro del cuadro delimitador existente de la entidad — no mueve el punto de inserción ni cambia el tamaño del cuadro.
- Al hacer clic en el botón ya activo se elimina la anulación, volviendo a la columna implícita en el punto de anclaje de la entidad.
- **Justify** estira el espaciado entre palabras para que cada línea llene todo el ancho de la línea.

## Cursor y navegación

| Tecla | Acción |
|-------|--------|
| `←` / `→` | Mover el cursor un carácter a la izquierda o derecha |
| `Home` | Saltar al inicio de la línea dura actual |
| `End` | Saltar al final de la línea dura actual |
| `Shift` + `←` / `→` | Extender o reducir la selección |
| Clic, `Shift`+clic o arrastre en el texto | Colocar el cursor o seleccionar (no en cotas) |
| Doble clic en una palabra | Seleccionar la palabra (no en cotas) |
| `Backspace` | Borrar el carácter a la izquierda (o la selección) |
| `Delete` | Borrar el carácter a la derecha (o la selección) |
| `Enter` | Insertar un salto de línea |
| `Escape` | Cerrar el editor |

La altura del cursor coincide automáticamente con la altura de caja del carácter adyacente, incluyendo el tamaño más pequeño usado para subíndice y superíndice.

## Copiar, cortar y pegar

| Tecla | Acción |
|-------|--------|
| `Ctrl+A` / `Cmd+A` | Seleccionar todo el texto del editor activo |
| `Ctrl+C` / `Cmd+C` | Copiar el texto seleccionado |
| `Ctrl+X` / `Cmd+X` | Cortar el texto seleccionado |
| `Ctrl+V` / `Cmd+V` | Pegar en el cursor |

Copiar y cortar requieren una selección de texto activa. El texto pegado siempre es texto plano — adopta el formato (negrita, cursiva, fuente, altura) ya presente en el cursor en lugar de conservar el formato que tenía al copiarlo.

En **Rich mode**, los saltos de línea en el texto pegado se conservan. En **Simple mode**, los saltos de línea se eliminan, ya que las etiquetas de cota son de una sola línea.

## Ajuste de línea

Cuando una entidad de texto tiene un **ancho de referencia** establecido, las líneas largas se ajustan automáticamente en los límites de las palabras para caber dentro de ese ancho.

Para establecer o cambiar el ancho de referencia mientras la entidad está seleccionada, arrastra los **agarres de redimensionamiento** — los rectángulos delgados en los bordes izquierdo y derecho del cuadro delimitador discontinuo. Una directriz solo tiene un agarre en el lado opuesto al comienzo de su texto. El contenido se redistribuye mientras arrastras.

Establecer el ancho de referencia en cero (arrastra los agarres juntos o introduce `0` en **Ancho de referencia** — **Ancho de texto** en una directriz — en el panel de propiedades) elimina el ajuste de línea y permite que las líneas crezcan libremente.

## Texto multilínea

Pulsa `Enter` para insertar un salto de línea duro. Cada línea dura es independiente — `Home` y `End` navegan dentro de la línea dura actual únicamente.

Los saltos de línea duros y el formato por carácter se almacenan usando el formato MTEXT y sobreviven a un ciclo DXF completo.

## Compatibilidad con DXF

Las etiquetas se guardan como entidades **MTEXT**. Negrita y cursiva usan `\f`, subrayado `\L`/`\l`, tachado `\K`/`\k`, los subíndices y superíndices apilados `\S` y las alturas por carácter usan `\H`. También se conservan la anchura de referencia, el interlineado, la alineación de párrafo, la rotación y el punto de enlace. El marco se exporta con el indicador de marco MTEXT y una escala de borde. Consulte [EstiloTexto](../../commands/text-style/) y [Administrador de fuentes](../../commands/font-manager/).
