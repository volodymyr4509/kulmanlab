---
title: "Administrador de Impresión — exportar a PNG, JPEG, WebP o PDF"
description: El comando PrintManager abre el Administrador de Impresión — una ventana de exportación dedicada con una vista previa en vivo que coincide exactamente con el archivo exportado, un ajuste de Calidad/DPI, selector de formato, un estilo de impresión Default/Monochrome/Blueprint y selección opcional de área. Admite PNG, JPEG, WebP y PDF.
keywords: [exportar PNG CAD, exportar PDF CAD, imprimir dibujo CAD, administrador de impresión, calidad de impresión DPI, exportar en escala de grises, estilo de impresión blueprint, exportar kulmanlab]
group: file
order: 4
---

# Administrador de Impresión

El comando `GestorDeImpresión` abre el **Administrador de Impresión** — una ventana de exportación dedicada con un lienzo de vista previa en tiempo real, selector de formato (PNG / JPEG / WebP / PDF), un selector de Estilo (Default / Monochrome / Blueprint) y recorte opcional de área. Nada se envía a una impresora física; el resultado se descarga como archivo. Los objetos ocultos con [Isolate](../isolate/) o [Hide](../hide/) no se imprimen, y el área de ajuste total de la ventana los deja fuera, de modo que una parte aislada llena la página.

## Abrir el Administrador de Impresión

Haz clic en el botón **Gestor de impresión** de la barra de herramientas, escribe `GestorDeImpresión` en el terminal o pulsa `Ctrl`+`P` (`Cmd`+`P` en macOS). El Administrador de Impresión se abre de inmediato con una vista previa del [área de exportación](#elegir-un-área-de-exportación-personalizada).

La vista previa se renderiza mediante exactamente la misma ruta de código, a exactamente la misma resolución en píxeles, que el archivo que finalmente exportarás — cambiar la Calidad, el Estilo o el área de exportación vuelve a renderizar la vista previa de inmediato, así que lo que ves es lo que se descarga, no una aproximación.

## Diseño del Administrador de Impresión

La ventana tiene dos paneles:
- **Barra lateral izquierda** — todos los controles de exportación.
- **Panel derecho** — lienzo de vista previa en tiempo real que se actualiza al cambiar la configuración. Usa la rueda para hacer zoom sobre él y arrastra para desplazar la vista; solo cambia la vista previa, no la exportación.

### Controles de la barra lateral

| Control | Descripción |
|---------|-------------|
| **Change Area** | Recortar a un rectángulo personalizado en el lienzo (ver más abajo) — recorta realmente la imagen exportada, incluso en un layout con espacio de papel, no solo la vista previa en pantalla |
| Lista desplegable **Quality** | Define la resolución de exportación (ver más abajo) |
| Lista desplegable **Style** | Default, Monochrome o Blueprint — ver *Estilos de impresión* más abajo. Monochrome por defecto para una salida de impresión limpia |
| Lista desplegable **Format** | PNG, JPEG, WebP o PDF |
| Botón **Export** | Genera y descarga el archivo |
| Botón **Cancelar** | Cierra el Print Manager |

## Estilos de impresión

La lista desplegable **Style** controla tanto el color de tinta con el que se dibujan las entidades como el fondo de la página:

| Estilo | Tinta | Fondo de página |
|--------|-------|------------------|
| **Default** | El color propio de cada entidad | Blanco |
| **Monochrome** *(por defecto)* | Negro sólido, sin importar el color de la entidad/capa | Blanco |
| **Blueprint** | Blanco sólido, sin importar el color de la entidad/capa | Azul prusia profundo, con una cuadrícula de referencia tenue |

Blueprint reproduce el aspecto de una impresión arquitectónica cianotipia tradicional — líneas blancas sobre una hoja azul oscuro. Su cuadrícula de referencia está dimensionada en relación con la página, no con el DPI, por lo que se ve con la misma densidad en cualquier ajuste de Calidad en lugar de volverse más densa al aumentar la resolución.

## Calidad y resolución

El menú desplegable **Quality** define el DPI al que se renderiza la exportación:

| Quality | DPI |
|---------|-----|
| Draft | 72 |
| Normal *(por defecto)* | 150 |
| Presentation | 300 |
| Max | 600 |

En papel grande, los DPI se reducen justo lo necesario para que la hoja quepa en un lienzo del navegador, así el trazado nunca sale en blanco: A1 en Max se traza a 568 DPI y A0 a 401. Los DPI que aparecen junto al desplegable Quality son los que se usan realmente, y a partir de ellos se calculan los grosores de línea y el tamaño de página del PDF.

Una Calidad más alta produce una imagen más grande y nítida al mismo tamaño físico — los grosores de línea escalan junto con la resolución, por lo que una línea mantiene el mismo grosor *físico* en papel en cualquier ajuste de Calidad, en lugar de verse más delgada al aumentar el DPI. Las líneas capilares (grosor `0`) y las de grosor Default escalan del mismo modo. Con **Mostrar grosores de línea** desactivado en la barra de control, las líneas se dibujan con un ancho fino fijo en píxeles que no escala con la Calidad.

Cambiar la Calidad vuelve a renderizar la vista previa de inmediato, para que veas la nitidez real (y el compromiso de tamaño de archivo) antes de exportar.

## Seleccionar un área de exportación personalizada

Por defecto la vista previa muestra el cuadro delimitador de todas las entidades del espacio Modelo — la misma extensión a la que hace zoom [Fit](../fit/) — o la hoja completa en una presentación. Para exportar una región concreta:

1. Haz clic en **Change Area** — el Administrador de Impresión se oculta y el lienzo se vuelve interactivo.
2. **Haz clic en la primera esquina** del rectángulo de exportación.
3. **Haz clic en la esquina opuesta** — el Administrador de Impresión se reabre con el área seleccionada en la vista previa.

Presiona `Escape` durante la selección de área para cancelar y restaurar el área anterior.

El lienzo de vista previa se redimensiona dinámicamente para coincidir con la **relación de aspecto exacta** del área seleccionada, por lo que la vista previa es precisa a nivel de píxel.

El área elegida se recuerda por separado para el espacio Modelo y para cada presentación hasta que abras otro dibujo o recargues la página.

## Formatos de exportación

| Formato | Mejor para | Notas |
|--------|----------|-------|
| **PNG** | Sin pérdida, líneas nítidas | Fondo de página del Estilo incrustado, sin transparencia |
| **JPEG** | Archivo más pequeño para compartir | Calidad del 95%, ligera compresión |
| **WebP** | Archivo más pequeño para la web | Misma calidad del 95%, mejor compresión que JPEG |
| **PDF** | Documentos listos para imprimir | Imagen incrustada en un contenedor PDF al DPI de la Calidad seleccionada, dimensionada para que la página se imprima a escala física real |

El archivo exportado se llama `kulman-<número>.<ext>` —el número es el momento de la exportación en milisegundos, y los archivos JPEG terminan en `.jpg`— y se descarga de inmediato.

## Resolución y fondo de exportación

- **Exportación de espacio modelo**: el lado más largo del área elegida mide 2000 píxeles con la calidad Normal predeterminada (150 DPI) y el otro sigue sus proporciones. Esto escala con la Calidad — 960 en Draft, 4000 en Presentation, 8000 en Max.
- **Exportación de layout (espacio de papel)**: dimensionada directamente a partir de las dimensiones de papel del layout al DPI seleccionado — p. ej. una hoja A4 (210 × 297 mm) a calidad Normal se exporta a aproximadamente 1240 × 1754 px — por lo que el tamaño en píxeles del espacio modelo no se aplica.
- El fondo sigue el **Style** de impresión seleccionado — blanco para Default y Monochrome, azul prusia profundo para Blueprint (ver *Estilos de impresión* arriba).
- Las capas marcadas como **no trazables** se excluyen de la exportación, salvo los objetos del modelo vistos a través de la ventana de una presentación.

## Referencia de teclado

| Tecla | Acción |
|-----|--------|
| `Escape` (durante la selección de área) | Cancelar la selección de área, restaurar el área anterior |
| `Escape` (en el Administrador de Impresión) | Cerrar el Administrador de Impresión |
