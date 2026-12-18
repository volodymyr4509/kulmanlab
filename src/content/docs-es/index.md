---
title: KulmanLab CAD — Referencia de Comandos
description: Referencia de comandos de KulmanLab CAD — guía completa de todos los comandos de dibujo, edición, anotación, capas, medición y archivos en KulmanLab CAD.
keywords: [KulmanLab, KulmanLab CAD, comandos CAD, CAD gratuito en el navegador, editor DXF en línea, comandos de dibujo, kulmanlab]
group: overview
order: 1
---

# KulmanLab CAD — Referencia de Comandos

Bienvenido a la referencia de comandos de **KulmanLab CAD**. [KulmanLab CAD](https://kulmanlab.com) es una herramienta CAD gratuita basada en el navegador para dibujar, editar y exportar archivos DXF — sin instalación requerida. Usa la barra lateral para explorar todos los comandos disponibles agrupados por panel.

## Formas

| Comando | Qué hace |
|---------|----------|
| [Line](./commands/line/) | Dibuja una línea recta entre dos puntos |
| [Polyline](./commands/polyline/) | Dibuja un camino abierto de múltiples segmentos |
| [Rectangle](./commands/rectangle/) | Dibuja un rectángulo alineado con los ejes |
| [Polygon](./commands/polygon/) | Dibuja un polígono regular desde su centro o un lado |
| [Circle](./commands/circle/) | Dibuja un círculo por su centro y radio o diámetro, o por dos o tres puntos |
| [Arc](./commands/arc/) | Dibuja un arco por tres puntos, o a partir de su inicio, centro, final, ángulo, longitud, dirección o radio |
| [Ellipse](./commands/ellipse/) | Dibuja una elipse por centro y dos ejes |
| [Hatch](./commands/hatch/) | Rellena la región que rodea a un punto pulsado con un patrón |
| [Spline CV](./commands/spline-cv/) | Dibuja una spline colocando vértices de control |
| [Spline Fit](./commands/spline-fit/) | Dibuja una spline que pasa por los puntos donde se hace clic |
| [Point](./commands/point/) | Coloca puntos en posiciones clicadas o escritas |
| [Point Divide](./commands/point-divide/) | Coloca puntos que dividen un objeto en longitudes iguales |
| [Point Interval](./commands/point-interval/) | Coloca puntos a una distancia fija a lo largo de un objeto |

## Editar

| Comando | Qué hace |
|---------|----------|
| [Move](./commands/move/) | Mueve las entidades seleccionadas a una nueva posición |
| [Copy](./commands/copy/) | Copia las entidades seleccionadas a una nueva posición |
| [Rotate](./commands/rotate/) | Rota las entidades seleccionadas alrededor de un punto base |
| [Mirror](./commands/mirror/) | Refleja las entidades seleccionadas respecto a una línea |
| [Scale](./commands/scale/) | Escala las entidades seleccionadas alrededor de un punto base |
| [Align](./commands/align/) | Traslada, rota y escala opcionalmente entidades usando pares de puntos |
| [Stretch](./commands/stretch/) | Mueve los puntos dentro de la ventana de selección y deja el resto en su sitio |
| [Delete](./commands/delete/) | Elimina las entidades seleccionadas del dibujo |
| [Trim](./commands/trim/) | Recorta una línea, arco, círculo, elipse, polilínea o spline en sus intersecciones |
| [Extend](./commands/extend/) | Extiende una línea, arco, elipse o polilínea abierta hasta el límite más cercano |
| [Offset](./commands/offset/) | Crea una copia paralela de una entidad a una distancia determinada |
| [Fillet](./commands/fillet/) | Redondea una esquina entre dos líneas, arcos, círculos o segmentos de polilínea con un arco tangente |
| [Chamfer](./commands/chamfer/) | Corta una esquina diagonal recta entre dos líneas o polilíneas |
| [Explode](./commands/explode/) | Descomponer una polilínea en líneas y arcos, o un bloque en lo que dibuja |
| [Clipboard Copy](./commands/clipboard-copy/) | Copia la selección al portapapeles del sistema |
| [Clipboard Paste](./commands/clipboard-paste/) | Pega entidades desde el portapapeles del sistema |
| [Undo](./commands/undo/) | Deshace la última acción |
| [Redo](./commands/redo/) | Rehace la última acción deshecha |
| [Array Grid](./commands/array-grid/) | Repite entidades en una cuadrícula rectangular de filas y columnas |
| [Array Polar](./commands/array-polar/) | Repite objetos alrededor de un centro |

## Anotación

| Comando | Qué hace |
|---------|----------|
| [Text](./commands/text/) | Coloca una etiqueta de texto en el lienzo |
| [Leader](./commands/leader/) | Dibuja una anotación de multidirector con punta de flecha y texto |
| [LeaderAdd](./commands/leader-add/) | Agrega un brazo adicional a un multidirector existente |
| [LeaderRemove](./commands/leader-remove/) | Elimina un brazo de un multidirector existente |
| [Dimension Linear](./commands/dim-linear/) | Agrega una cota horizontal o vertical |
| [Dimension Aligned](./commands/dim-aligned/) | Agrega una cota alineada a dos puntos |
| [Dimension Continue](./commands/dim-continue/) | Encadena una nueva cota a partir de la última |
| [Dimension Radius](./commands/dim-radius/) | Agrega una cota de radio a un círculo o arco |
| [Dimension Diameter](./commands/dim-diameter/) | Agrega una cota de diámetro a un círculo o arco |
| [Dimension Angular](./commands/dim-angular/) | Agrega una cota angular a dos líneas, un arco o un círculo |

## Capas

| Comando | Qué hace |
|---------|----------|
| [LayerManager](./commands/layer-manager/) | Añade capas y edita para cada una la congelación, el bloqueo, el trazado, el color, el grosor y el tipo de línea |
| [LayerMakeCurrent](./commands/layer-make-current/) | Establece la capa actual para que coincida con la capa de una entidad seleccionada |
| [LayerMatch](./commands/layer-match/) | Reasigna las entidades seleccionadas para que coincidan con la capa de una entidad origen |
| [LayerIsolate](./commands/layer-isolate/) | Congela todas las capas excepto las de las entidades seleccionadas |
| [LayerUnfreezeAll](./commands/layer-unfreeze-all/) | Descongela todas las capas en un solo paso |
| [Isolate](./commands/isolate/) | Oculta todo excepto los objetos que eliges |
| [Hide](./commands/hide/) | Oculta los objetos que eliges |
| [Unisolate](./commands/unisolate/) | Muestra todo lo que ocultaron Isolate y Hide |

## Composiciones

| Comando | Qué hace |
|---------|----------|
| [ViewportRectangle](./commands/viewport-rectangle/) | Crea una ventana gráfica en una composición de papel seleccionando dos esquinas |
| [ViewportCopy](./commands/viewport-copy/) | Duplica una ventana gráfica a una nueva posición |
| [PageManager](./commands/page-manager/) | Edita el tamaño de papel y la escala de una composición |

## Bloques

| Comando | Qué hace |
|---------|----------|
| [Block Create](./commands/block-create/) | Crear un bloque a partir de objetos |
| [Block Insert](./commands/block-insert/) | Colocar un bloque elegido entre vistas previas de los bloques del dibujo |

## Navegar

| Comando | Qué hace |
|---------|----------|
| [Pan](./commands/pan/) | Haz clic y arrastra para mover la ventana gráfica |
| [Zoom In](./commands/zoom-in/) | Acerca la ventana gráfica |
| [Zoom Out](./commands/zoom-out/) | Aleja la ventana gráfica |
| [Fit](./commands/fit/) | Ajusta todas las entidades a la ventana gráfica |
| [Object Snap Settings](./commands/object-snap-settings/) | Parámetros de dibujo: referencias a objetos, rastreo, rejilla y entrada en una sola ventana |
| [Options](./commands/options/) | Tema, color de acento, resplandor al pasar, idioma y unidad DXF |
| [Help](./commands/help/) | Dirección de contacto y los datos técnicos que necesita un informe de errores |

## Medir

| Comando | Qué hace |
|---------|----------|
| [Measure](./commands/measure/) | Lee distancias, longitudes, ángulos y áreas alrededor del cursor |
| [Distance](./commands/distance/) | Mide la distancia entre dos puntos |
| [Angle](./commands/angle/) | Mide el ángulo entre tres puntos |
| [Area](./commands/area/) | Mide el área y el perímetro de un polígono |

## Estilos

| Comando | Qué hace |
|---------|----------|
| [Match Properties](./commands/match-properties/) | Copia el color, la capa y otras propiedades de una entidad a otras |
| [Font Manager](./commands/font-manager/) | Explora, selecciona y sube fuentes TTF personalizadas |
| [FontAdd](./commands/font-add/) | Sube una fuente TTF personalizada directamente desde el terminal |
| [Hatch Manager](./commands/hatch-manager/) | Explora la biblioteca de patrones de hatch y sube archivos .pat |
| [HatchAdd](./commands/hatch-add/) | Sube un archivo de patrones .pat desde el terminal |
| [EstiloTexto](./commands/text-style/) | Crear y administrar estilos de texto con nombre para texto nuevo |
| [EstiloGuía](./commands/leader-style/) | Crear y administrar estilos de directriz múltiple con nombre |
| [EstiloCota](./commands/dimension-style/) | Crear y administrar estilos con nombre para cotas nuevas |

## Archivo

| Comando | Qué hace |
|---------|----------|
| [Import](./commands/import/) | Abre un archivo de dibujo DXF o JSON, desde tu equipo o desde Google Drive |
| [New File](./commands/new-file/) | Inicia un dibujo en blanco nuevo |
| [File Manager](./commands/file-manager/) | Navega, renombra o elimina dibujos guardados en tu navegador |
| [Print Manager](./commands/print-manager/) | Exporta un área de dibujo como imagen o PDF |
| [Share](./commands/share/) | Crea un enlace que abre una copia del dibujo, mediante Google Drive |
| [Export Manager](./commands/export-manager/) | Guarda el dibujo como DXF o JSON, en tu equipo o en Google Drive |
| [WipeStorage](./commands/wipestorage/) | Borra todos los dibujos del almacenamiento del navegador |

## Recuperación

Si la aplicación falla en cada inicio (por ejemplo, después de trabajar con coordenadas extremadamente grandes), puedes borrar todos los datos almacenados localmente añadiendo `?resetKulmanLocalStorage` a la URL:

```
https://kulmanlab.com/?resetKulmanLocalStorage
```

Esto elimina todo de la base de datos local del navegador e abre el dibujo de ejemplo con el que arranca la aplicación. El parámetro `?resetKulmanLocalStorage` se elimina automáticamente de la URL. Usa esto como último recurso cuando [WipeStorage](./commands/wipestorage/) no sea accesible porque la aplicación no carga.

## Cómo funcionan los comandos

Cada comando sigue el mismo patrón:

1. **Activar** — haz clic en el botón de la barra de herramientas o escribe el nombre del comando en el terminal en la parte inferior de la pantalla.
2. **Seguir el indicador** — el terminal muestra qué entrada se espera a continuación.
3. **Finalizar o cancelar** — la mayoría de los comandos terminan automáticamente después de la última entrada. Presiona **Escape** en cualquier momento para cancelar.

Los comandos escritos también aceptan los alias cortos habituales, como `L` para Line, `C` para Circle, `TR` para Trim y `X` para Explode.

## Seleccionar objetos

Varios comandos de edición (Move, Copy, Rotate, Mirror, Scale, Delete) comparten el mismo comportamiento de selección:

- **Clic** en una entidad para seleccionarla o deseleccionarla.
- **Recuadro hacia la derecha** (clic en un punto vacío, mover de izquierda a derecha y volver a hacer clic) para selección estricta — solo se seleccionan las entidades completamente dentro del recuadro.
- **Recuadro hacia la izquierda** (de derecha a izquierda) para selección cruzada — se selecciona cualquier entidad que cruce el recuadro.
- Presiona **Enter** o **Space** para confirmar la selección y pasar al siguiente paso.

Sin ningún comando en marcha, también puedes seleccionar con **lazo**: pulsa en un punto vacío y arrastra alrededor de lo que quieras. Trazado en sentido horario toma solo lo que queda totalmente dentro; en sentido antihorario, también lo que toca. Está desactivado por defecto: actívalo con el interruptor **Lasso** de la barra de control.
