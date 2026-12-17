---
title: "Comando EstiloCota — crear y administrar estilos de cota con nombre"
description: "Crea y administra estilos de cota CAD con nombre: flechas, líneas de extensión, marcas de centro, texto, precisión, alineación y compatibilidad DXF DIMSTYLE."
keywords: [DimensionStyle, DIMSTYLE, estilo de cota CAD, DXF, kulmanlab]
group: style
order: 8
---

# DimensionStyle

El comando `EstiloCota` abre un diálogo para crear, editar, previsualizar y seleccionar estilos de cota con nombre. Cada cota nueva lineal, alineada, de radio, de diámetro o angular copia el estilo *actual* al crearse. Las cotas existentes no quedan vinculadas al estilo.

## Abrir el diálogo de estilo de cota

- Escribe `EstiloCota` en el terminal, **o**
- haz clic en la etiqueta del panel **Anotación** para abrir sus ajustes y luego en el botón **Estilo de cota**.

La lista de la izquierda contiene todos los estilos de cota visibles. Una marca de verificación señala el estilo actual. Haz clic en un estilo para editarlo; usa el lápiz junto a su nombre para renombrarlo.

## Líneas y flechas

| Campo | Qué controla |
|---|---|
| Flecha 1 / Flecha 2 | Los dos símbolos de punta de flecha. Se eligen por separado. |
| Tamaño de flecha | Tamaño de las puntas en unidades de dibujo. |
| Desfase de línea de extensión | Separación entre la geometría medida y el comienzo de cada línea de extensión. |
| Prolongación de línea de extensión | Cuánto continúa cada línea de extensión más allá de la línea de cota. |
| Marca de centro / Tamaño | `Ninguna`, `Marca` central o `Líneas` de centro para cotas de radio y diámetro, y su tamaño. |

## Texto

| Campo | Qué controla |
|---|---|
| Estilo de texto | Rellena una sola vez fuente, altura, negrita, cursiva y marco desde un [TextStyle](../text-style/) con nombre. |
| Fuente / Altura de texto | Fuente y altura de la etiqueta para cotas nuevas. |
| Negrita / Cursiva / Marco del texto | Formato de la etiqueta y marco rectangular opcional. |
| Separación del texto | Distancia entre la línea de cota y la etiqueta. |
| Alineación de texto | Una de nueve posiciones alrededor de la línea de cota. |
| Texto alineado | Gira la etiqueta con la línea de cota en lugar de mantenerla horizontal. |
| Formato de unidades | Cómo se escriben las longitudes: Scientific, Decimal, Engineering, Architectural, Fractional o System. |
| Precisión | Precisión de los valores lineales, alineados, de radio y de diámetro, escrita como la escribe el formato de unidades. |
| Formato de unidades angulares | Cómo se escriben los ángulos: Decimal Degrees, Deg/Min/Sec, Gradians o Radians. |
| Precisión angular | Precisión de los valores angulares, escrita como la escribe el formato angular. |

El estilo de texto es un relleno único, no un vínculo. Cambiar un campo copiado no modifica el estilo de texto de origen, y los cambios posteriores en este no actualizan el estilo de cota.

La vista previa usa los mismos renderizadores que el lienzo. Cambia entre las muestras lineal, de radio, de diámetro y angular para comprobar flechas, marcas de centro, posición del texto, precisión y marcos antes de guardar.

## Crear, renombrar y eliminar estilos

- **Duplicar** copia el estilo seleccionado con el siguiente nombre libre (`DimStyle1`, `DimStyle2`, …).
- Renómbralo con el lápiz de su fila. `Standard` no se puede renombrar.
- **Eliminar** quita el estilo seleccionado solo cuando no es `Standard` ni el actual.

Los nombres no pueden estar vacíos, deben ser únicos incluso entre los estilos ocultos y válidos para DXF. Se rechazan los que contienen `` < > / \ " : ; ? * | , = ` ``, y **OK** permanece desactivado hasta que todos los estilos visibles tengan un nombre válido.

Los estilos anotativos importados de DXF se ocultan porque el escalado anotativo aún no se representa. Sus registros permanecen en el dibujo y se conservan al exportar.

## Establecer el estilo actual

**Establecer actual** convierte el estilo seleccionado en el predeterminado para las cotas futuras. La lista desplegable junto a **Estilo de cota** en los ajustes del panel Anotación hace la misma selección sin abrir el diálogo.

El estilo de cota se copia al crear. Las cotas existentes no cambian cuando el estilo de origen se edita, renombra o elimina. [Dimension Continue](../dim-continue/) copia, en cambio, la mayor parte de su aspecto de la cota base.

## Guardar los cambios

No hay cancelación: las ediciones se guardan sobre la marcha — al cambiar de estilo, duplicar, eliminar, establecer el estilo actual o cerrar el diálogo. **OK**, el botón **✕**, un clic en el fondo y `Escape` lo cierran y conservan los cambios. No se guarda nada mientras algún nombre de estilo no sea válido, así que corrígelo antes de cerrar.

## Compatibilidad DXF

KulmanLab importa y exporta registros con nombre de la tabla `DIMSTYLE`, incluidos las puntas por separado, el tamaño de flecha, el desfase y la prolongación de las líneas de extensión, la altura y separación del texto, el anclaje y la alineación del texto, el formato de unidades y la precisión de longitudes y ángulos, el tipo y tamaño de la marca de centro, los marcos, las referencias a estilos de texto y el indicador anotativo. Al importar un DXF, las sustituciones `DSTYLE` por entidad tienen prioridad sobre el estilo con nombre. La fuente, la negrita y la cursiva no son campos de `DIMSTYLE`: solo se recuperan mediante un estilo de texto referenciado, distinto de `Standard`, que coincida.

Al exportar, los registros `STYLE` referenciados usan altura variable (`40 = 0`) y guardan la última altura en el grupo `42`. Así, una altura fija del estilo de texto no sustituye en otras aplicaciones CAD la altura de texto del estilo de cota.

## Comandos relacionados

- [Dimension Linear](../dim-linear/)
- [Dimension Aligned](../dim-aligned/)
- [Dimension Continue](../dim-continue/)
- [Dimension Radius](../dim-radius/)
- [Dimension Diameter](../dim-diameter/)
- [Dimension Angular](../dim-angular/)
- [TextStyle](../text-style/)
