---
title: Administrador de Exportación — Descargar Dibujos como DXF o JSON
description: "Descarga el dibujo actual como DXF o JSON, marcando qué tipos de entidad y estilos entran. Ambos incluyen geometría, texto, cotas, directrices, sombreados, sólidos y referencias a bloque, además de capas y tipos de línea."
keywords: [exportar DXF, exportar archivo CAD, descargar DXF navegador, guardar DXF online, exportar JSON CAD, exportar KulmanLab, descargar archivo CAD, exportar DXF, guardar dibujo en archivo, descargar DXF]
group: file
order: 6
---

# Administrador de Exportación

El comando `GestorDeExportación` descarga el dibujo actual a tu sistema de archivos, como **DXF** para compatibilidad con otras herramientas CAD o como **JSON** para guardados de fidelidad completa dentro de KulmanLab CAD. Una sola lista de casillas decide qué entra en el archivo.

## Cómo exportar

1. Haz clic en el botón **Export** de la barra de herramientas (icono de descarga) en el panel de archivos, o escribe `GestorDeExportación` en el terminal.
2. La ventana **Export Manager** se abre con una lista de los tipos de entidad del dibujo y otra de sus estilos, cada fila con una casilla y un recuento.
3. Desmarca lo que quieras dejar fuera. Todo empieza marcado.
4. Pulsa **Export JSON** o **Export DXF**. El archivo se descarga a tu carpeta de descargas y la ventana se cierra.

Presiona `Escape` para cerrar la ventana emergente sin exportar.

## Elegir qué se exporta

La lista **Objeto** tiene una fila por cada tipo que el dibujo contiene realmente, de entre:

Lines · Circles · Arcs · Ellipses · Polylines · Splines · Points · Text · Radius Dimensions · Diameter Dimensions · Angular Dimensions · Linear Dimensions · Leaders · Hatches · Solids · Block References

La lista **Estilo** tiene tres filas: estilos de texto, estilos de directriz y estilos de cota. Al desmarcar una, en el archivo solo quedan sus estilos incorporados, como `Standard`.

- **Una sola selección sirve para los dos formatos.** Lo que desmarcas queda fuera tanto si pulsas **Export JSON** como **Export DXF**.
- **La casilla en la cabecera de una lista** marca o desmarca la lista entera.
- **Los recuentos son una instantánea.** Se toman al abrir la ventana. Cierra y vuelve a abrir para refrescarlos.
- **La lista de entidades cubre el espacio modelo.** Solo cuenta y filtra entidades del espacio modelo. Lo dibujado en una presentación o dentro de una definición de bloque va al archivo sea cual sea lo marcado.
- **No se borra nada.** Desmarcar solo da forma al archivo exportado; el dibujo queda intacto.

**Linear Dimensions** abarca cotas lineales, alineadas y continuadas: un mismo tipo de entidad creado por tres comandos distintos. Radio, diámetro y ángulo tienen cada uno su fila.

Para que el espacio modelo quede solo con geometría de corte, desmarca Text, las filas de cotas, Leaders y Hatches y pulsa **Export DXF**; consulta [preparar un DXF para corte láser](/es/blog/prepare-dxf-for-laser-cutting/).

## Elegir un formato

| Formato | Extensión | Mejor para | Limitaciones |
|---------|-----------|------------|--------------|
| **JSON** *(nativo)* | `.json` | Guardar el trabajo para reabrirlo en KulmanLab CAD | No compatible con otras herramientas CAD |
| **DXF** | `.dxf` | Compartir con FreeCAD, LibreCAD, etc. | Cuánto sobrevive depende de la aplicación que lo reciba |

**Cuándo usar JSON:** siempre que quieras guardar una copia completa de tu trabajo. JSON es el formato nativo de KulmanLab y conserva cada entidad exactamente — incluyendo cotas, líderes, hatches y todos los datos de capas.

**Cuándo usar DXF:** cuando necesites entregar el dibujo a alguien que use otra aplicación CAD. El archivo exportado usa el formato DXF AC1032 y puede abrirse en la mayoría de las herramientas compatibles con DXF.

## Qué se exporta por formato

### Exportación JSON

Se incluye cada tipo de entidad:

- Lines, Circles, Arcs, Ellipses, Polylines, Splines, Points
- Text
- Cotas (lineal, alineada, continuada, radio, diámetro, ángulo)
- Leaders (multileaders)
- Hatches, incluyendo su patrón, escala, ángulo y origen
- Layers y Linetypes
- Presentaciones con sus ventanas, y los estilos de texto, de directriz y de cota
- Sólidos y referencias a bloque, con los bloques que dibujan

### Exportación DXF

Se incluye cada tipo de entidad:

- Lines, Circles, Arcs, Ellipses, Polylines (exportadas como `LWPOLYLINE`), Splines, Points
- Text, escrito como `MTEXT` con su formato por tramo: fuente, altura, negrita, cursiva, subrayado y tachado
- Cotas (lineal, alineada, continuada, radio, diámetro, ángulo), como entidades `DIMENSION` estándar
- Leaders, como `MULTILEADER`
- Hatches, incluyendo su patrón, escala, ángulo y origen
- Layers y Linetypes
- Presentaciones, con sus nombres, tamaño de papel y orden de pestañas, todo lo dibujado en cada una y sus ventanas gráficas con escala y bloqueo, de modo que una presentación vuelve intacta al abrir de nuevo el archivo
- Sólidos como `SOLID` y referencias a bloque como `INSERT` con sus valores de atributo; sus bloques se escriben como definiciones de bloque

El archivo se escribe como DXF AC1032, así que un dibujo exportado desde KulmanLab se abre con su anotación intacta en otras herramientas compatibles con DXF, en lugar de llegar como geometría desnuda.

Lo que cada aplicación receptora haga después con él sigue variando: el soporte de DXF difiere entre herramientas, y una más antigua puede ignorar entidades que otra más reciente sí lee. Si un dibujo tiene que verse idéntico en todas partes, [Administrador de Impresión](../print-manager/) lo captura como PDF o imagen.

## Unidades DXF

La lista **Unidades DXF**, bajo las listas, indica qué unidad declara el archivo: **Milímetros** (la predeterminada), **Centímetros**, **Metros**, **Pulgadas**, **Pies** o **Sin unidades**. Los números se escriben exactamente como se dibujaron; solo cambia la unidad declarada, que es lo que lee una cortadora láser u otra herramienta CAD para dimensionar la pieza. La lista parte de la fila **Unidades** de [Opciones](../options/) cada vez que se abre el Gestor de exportación; una unidad elegida aquí vale solo para esa exportación, y la siguiente vuelve a partir de Opciones.

## Nombre del archivo exportado

El archivo descargado se nombra según el archivo de dibujo actual (p. ej. `myplan.json`). La extensión cambia para coincidir con el formato elegido. Un dibujo que nunca se ha nombrado se exporta como `drawing.dxf` o `drawing.json`.

## Diferencia entre el Administrador de Exportación y el Administrador de Impresión

| Función | Administrador de Exportación | Administrador de Impresión |
|---------|-------------------------------|------------------------------|
| Salida | Archivo fuente vectorial (.dxf / .json) | Imagen ráster (.png / .jpeg / .webp / .pdf) |
| Editable en otras herramientas | Sí (DXF) | No |
| Conserva layers y linetypes | Sí | No (se renderiza plano) |
| Captura cotas y leaders | Sí | Sí |

Usa el **Administrador de Exportación** cuando necesites un archivo editable. Usa el [Administrador de Impresión](../print-manager/) cuando necesites una instantánea visual.

## Comandos relacionados

- [Import](../import/) — abrir un archivo DXF o JSON
- [Administrador de Impresión](../print-manager/) — exportar el lienzo como una imagen PNG, JPEG, WebP o PDF
- [File Manager](../file-manager/) — explorar dibujos guardados en el almacenamiento del navegador
