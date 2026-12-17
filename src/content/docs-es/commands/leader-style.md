---
title: "Comando EstiloGuía — crear y administrar estilos de directriz con nombre"
description: "Crea y administra estilos de directriz CAD: flecha, tamaño, separación, anclaje del texto, rotación, fuente, altura y marco."
keywords: [estilo de directriz CAD, estilo multidirectriz, MLEADERSTYLE, punta de flecha CAD, anclaje de texto, DXF, kulmanlab]
group: style
order: 7
---

# LeaderStyle

El comando `EstiloGuía` abre un diálogo para crear, editar y seleccionar estilos de directriz con nombre. Cada [Leader](../leader/) nuevo copia los ajustes de línea y texto del estilo *actual* al crearse.

## Abrir el diálogo

- Escribe `EstiloGuía` en el terminal, **o**
- haz clic en la etiqueta del panel **Anotación** para abrir sus ajustes y luego en el botón **Estilo de línea guía**.

La lista de la izquierda contiene todos los estilos visibles. Una marca de verificación señala el estilo actual. Haz clic en un estilo para editarlo; usa el lápiz junto a su nombre para renombrarlo.

## Ajustes de directriz

| Campo | Qué controla |
|---|---|
| Anclaje de texto | Dónde se une el rellano a la etiqueta: Arriba, Medio, Abajo o Subrayado |
| Flecha | El símbolo de la punta de cada brazo, elegido en el selector visual de flechas |
| Tamaño de flecha | El tamaño de la punta en unidades de dibujo |
| Separación del rellano | Distancia entre el extremo del rellano y el texto |
| Rotación del texto | Rotación de la etiqueta en grados; si vacías el campo queda en `0` |

## Ajustes de texto

| Campo | Qué controla |
|---|---|
| Estilo de texto | Rellena fuente, altura, negrita y cursiva desde un [TextStyle](../text-style/) con nombre |
| Fuente | Fuente de la etiqueta de las directrices nuevas |
| Altura de texto | Altura de la etiqueta en unidades de dibujo |
| Negrita / Cursiva | Formato predeterminado, independientes entre sí |
| Marco del texto | Dibuja un marco rectangular alrededor de la etiqueta |

El estilo de texto es un relleno único, no un vínculo. Editar un valor copiado no cambia el estilo de texto de origen, y los cambios posteriores en este no actualizan el estilo de directriz.

La vista previa usa el mismo renderizador que el lienzo y se actualiza al instante. El valor de zoom indica la escala usada para encajar flecha, rellano y texto.

## Crear, renombrar y eliminar estilos

- **Duplicar** copia el estilo seleccionado con el siguiente nombre libre (`Leader1`, `Leader2`, …).
- Renómbralo con el lápiz de su fila. `Standard` no se puede renombrar.
- **Eliminar** quita el estilo seleccionado solo cuando no es `Standard` ni el actual.

Los nombres no pueden estar vacíos, deben ser únicos incluso entre los estilos ocultos y válidos para DXF. Se rechazan los que contienen `` < > / \ " : ; ? * | , = ` ``, y **OK** permanece desactivado hasta que todos los estilos visibles tengan un nombre válido.

Los estilos anotativos importados de DXF se ocultan por ahora porque el escalado anotativo aún no se representa. Sus registros permanecen en el dibujo y se conservan.

## Establecer el estilo actual

**Establecer actual** convierte el estilo seleccionado en el predeterminado para las directrices futuras. La lista desplegable junto a **Estilo de línea guía** en los ajustes del panel Anotación hace la misma selección sin abrir el diálogo.

El estilo se copia al crear. Las directrices existentes no quedan vinculadas y no cambian cuando un estilo se edita, renombra o elimina.

## Guardar los cambios

No hay cancelación: las ediciones se guardan sobre la marcha — al cambiar de estilo, duplicar, eliminar, establecer el estilo actual o cerrar el diálogo. **OK**, el botón **✕**, un clic en el fondo y `Escape` lo cierran y conservan los cambios. No se guarda nada mientras algún nombre de estilo no sea válido, así que corrígelo antes de cerrar.

| Tecla | Acción |
|---|---|
| `↑` / `↓` | Moverse por la lista de estilos cuando el foco no está en un campo |
| `Escape` | Cerrar el diálogo, conservando los cambios |

## Compatibilidad DXF

KulmanLab importa y exporta registros `MLEADERSTYLE`. Nombre, punta de flecha, tamaño de flecha, separación del rellano, altura de texto, anclaje del texto, marco e indicador anotativo viajan como campos del estilo con nombre. Al exportar, el grupo `342` apunta al TextStyle cuya fuente, negrita, cursiva y altura coinciden con el estilo, o a `Standard` en caso contrario. Esta referencia DXF no convierte el relleno de la aplicación en un vínculo. La rotación del texto no se guarda en el registro del estilo. El único ajuste de anclaje se escribe en los campos izquierdo y derecho para que siga siendo correcto cuando la directriz cambie de lado.

## Comandos relacionados

| Comando | Qué hace |
|---|---|
| [Leader](../leader/) | Dibuja una directriz con el estilo actual |
| [LeaderAdd](../leader-add/) | Añade un brazo con flecha a una directriz existente |
| [LeaderRemove](../leader-remove/) | Quita un brazo de una directriz con varios brazos |
| [TextStyle](../text-style/) | Aporta ajustes de texto mediante el relleno rápido |
