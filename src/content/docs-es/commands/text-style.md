---
title: "Comando EstiloTexto — crear y administrar estilos de texto con nombre"
description: "Crea estilos de texto CAD con fuente, altura, negrita, cursiva, interlineado, alineación y marco. El texto nuevo usa el estilo actual."
keywords: [estilo de texto CAD, fuente CAD, marco de texto, alineación de texto, estilo DXF, kulmanlab]
group: style
order: 6
---

# TextStyle

El comando `EstiloTexto` abre un diálogo con todos los estilos de texto con nombre del dibujo. Crea estilos, edita sus valores de formato y elige cuál es el *actual*. Cada [Text](../text/) nuevo copia los ajustes del estilo actual al crearse.

## Abrir el diálogo de estilo de texto

- Escribe `EstiloTexto` en el terminal, **o**
- haz clic en la etiqueta del panel **Anotación** para abrir sus ajustes y luego en el botón **Estilo de texto**.

El diálogo se abre como una ventana flotante: todos los estilos a la izquierda y las propiedades del seleccionado a la derecha.

## La lista de estilos

Cada fila muestra el nombre del estilo. Una marca de verificación señala el estilo *actual*, el que usa el texto nuevo.

| Marcador | Significado |
|--------|---------|
| ✓ | Es el estilo *actual* — el texto nuevo copia sus valores |

Haz clic en una fila para editar el estilo; un doble clic lo selecciona **y** lo hace actual. Usa el lápiz junto al nombre para renombrarlo en el sitio. `Standard` no se puede renombrar.

## Editar un estilo

Con un estilo seleccionado, sus propiedades aparecen a la derecha:

| Campo | Qué controla |
|-------|-------------------|
| Fuente | La tipografía, elegida de la misma lista que administra el [FontManager](../font-manager/) — lo que subas allí aparece aquí. |
| Altura | Altura de texto positiva y obligatoria. Los estilos con altura cero o negativa usan `1`; se aceptan valores mayores que `0`. |
| Negrita / Cursiva | Se alternan por separado; la muestra se actualiza al instante. |
| Interlineado | Multiplicador de la distancia entre líneas. `1` es el normal; valores mayores separan las líneas. |
| Alineación horizontal | Alineación de párrafo predeterminada del texto nuevo: Izquierda, Centro, Derecha o Justificado. |
| Marco | Dibuja un marco rectangular alrededor del texto nuevo con este estilo. |

La vista previa dibuja un pangrama de dos líneas con el mismo renderizador que el texto del lienzo. Fuente, altura, negrita, cursiva, marco, interlineado y alineación se actualizan al instante; el indicador de zoom muestra la escala de encaje. Los estilos nuevos usan alineación **izquierda**.

Los estilos anotativos importados de DXF se ocultan por ahora porque el escalado anotativo aún no se representa. Sus registros se conservan, pero no se pueden elegir ni editar aquí.

Un nombre vacío, ya en uso o con un carácter que un archivo DXF no admite (`` < > / \ " : ; ? * | , = ` ``) se rechaza con un mensaje en línea, y **OK** permanece desactivado hasta que todos los nombres sean válidos.

## Crear y eliminar estilos

- **Duplicar** copia el estilo seleccionado — con todos sus valores — con el siguiente nombre libre (`Style1`, `Style2`, …) y lo selecciona para editarlo.
- **Eliminar** quita el estilo seleccionado solo cuando no es `Standard` ni el actual; en otro caso el botón está desactivado.

## Establecer el estilo actual

**Establecer actual** hace que el texto nuevo se cree con el estilo seleccionado, y está desactivado cuando ese estilo ya es el actual. El mismo cambio se hace sin el diálogo: la lista desplegable junto a **Estilo de texto** en los ajustes del panel Anotación contiene todos los estilos visibles.

El estilo es una *plantilla en el momento de la creación*. Fuente, altura, negrita, cursiva, interlineado, alineación y marco se copian en la nueva entidad Text, que no queda vinculada al estilo. Editar o eliminar el estilo después no cambia el texto existente.

## Guardar los cambios

No hay cancelación: las ediciones se guardan sobre la marcha — al cambiar de estilo, duplicar, eliminar, establecer el estilo actual o cerrar el diálogo. **OK**, el botón **✕**, un clic en el fondo y `Escape` lo cierran y conservan los cambios. No se guarda nada mientras algún nombre de estilo no sea válido, así que corrígelo antes de cerrar.

## Referencia de teclado

| Tecla | Acción |
|-----|--------|
| `↑` / `↓` | Subir o bajar la selección en la lista |
| `Escape` | Cerrar el diálogo, conservando los cambios |

## Comandos relacionados

| Comando | Qué hace |
|---------|-------------|
| [Text](../text/) | Dibuja una etiqueta de texto — fuente, peso y altura del estilo actual |
| [FontManager](../font-manager/) | Explora, previsualiza y sube las fuentes del campo de fuente |
| [MatchProperties](../match-properties/) | Copia la altura de una entidad de texto a otras — no la fuente, la negrita ni la cursiva |

## Compatibilidad DXF

El nombre, los archivos de fuente, la negrita, la cursiva y el indicador anotativo pertenecen a los registros de estilo de texto DXF y se conservan al importar y exportar. KulmanLab escribe el grupo `40` de STYLE como `0` (altura variable) y guarda la última altura del estilo en el grupo `42`; así, una altura fija de STYLE no sustituye en otras aplicaciones CAD la altura de texto de un estilo de cota. El marco, el interlineado y la alineación horizontal son valores por texto de KulmanLab y no campos de la tabla STYLE, por lo que no se almacenan en el estilo en un viaje de ida y vuelta por DXF.
