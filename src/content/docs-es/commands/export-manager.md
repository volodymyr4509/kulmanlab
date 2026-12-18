---
title: Administrador de Exportación — Guardar Dibujos como DXF o JSON en tu Equipo o en Google Drive
description: "Guarda el dibujo actual como DXF o JSON, en tu equipo o en tu propio Google Drive, marcando qué tipos de entidad y estilos entran. Ambos incluyen geometría, texto, cotas, directrices, sombreados, sólidos y referencias a bloque, además de capas y tipos de línea."
keywords: [exportar DXF, guardar DXF en Google Drive, exportar a Google Drive, exportar archivo CAD, descargar DXF navegador, guardar DXF online, exportar JSON CAD, exportar KulmanLab, descargar archivo CAD, exportar DXF, guardar dibujo en archivo, descargar DXF]
group: file
order: 6
---

# Administrador de Exportación

El comando `GestorDeExportación` guarda el dibujo actual como **DXF** para compatibilidad con otras herramientas CAD o como **JSON** para guardados de fidelidad completa dentro de KulmanLab CAD. Va a tu equipo como descarga, o a una carpeta KulmanLab en tu propio [Google Drive](#guardar-en-google-drive). Una sola lista de casillas decide qué entra en el archivo.

## Cómo exportar

1. Haz clic en el botón **Export** de la barra de herramientas (icono de descarga) en el panel de archivos, o escribe `GestorDeExportación` en el terminal.
2. Se abre la ventana **Gestor de exportación**. A la izquierda están las tarjetas **Formato** y **Guardar en**; a la derecha, bajo **Elige qué incluir**, una lista de los tipos de entidad del dibujo y otra de sus estilos, cada fila con una casilla y un recuento. Una línea encima dice, por ejemplo, *12 de 12 objetos*.
3. Elige **DXF** o **JSON** en **Formato** y revisa la lista **Unidades** a su lado.
4. En **Guardar en**, elige **Este equipo** o **Google Drive**.
5. Desmarca lo que quieras dejar fuera. Todo empieza marcado.
6. Pulsa **Exportar**. La ventana se cierra cuando el archivo se ha descargado o guardado en Drive.

Presiona `Escape`, haz clic en **Cancelar** o en la ✕, o haz clic fuera de la ventana para cerrarla sin exportar. La ventana mantiene un solo tamaño sea cual sea el formato o el destino que elijas. **Formato** y **Guardar en** se recuerdan para la próxima vez; quien llega por primera vez empieza con JSON y Google Drive.

## Elegir qué se exporta

La lista **Objeto** tiene una fila por cada tipo que el dibujo contiene realmente, de entre:

Lines · Circles · Arcs · Ellipses · Polylines · Splines · Points · Text · Radius Dimensions · Diameter Dimensions · Angular Dimensions · Linear Dimensions · Leaders · Hatches · Solids · Block References

La lista **Estilo** tiene tres filas: estilos de texto, estilos de directriz y estilos de cota. Al desmarcar una, en el archivo solo quedan sus estilos incorporados, como `Standard`.

- **Una sola selección sirve para los dos formatos.** Lo que desmarcas queda fuera tanto si el formato es **JSON** como **DXF**.
- **La casilla en la cabecera de una lista** marca o desmarca la lista entera.
- **Los recuentos son una instantánea.** Se toman al abrir la ventana. Cierra y vuelve a abrir para refrescarlos.
- **La lista de entidades cubre el espacio modelo.** Solo cuenta y filtra entidades del espacio modelo. Lo dibujado en una presentación o dentro de una definición de bloque va al archivo sea cual sea lo marcado.
- **No se borra nada.** Desmarcar solo da forma al archivo exportado; el dibujo queda intacto.

**Linear Dimensions** abarca cotas lineales, alineadas y continuadas: un mismo tipo de entidad creado por tres comandos distintos. Radio, diámetro y ángulo tienen cada uno su fila.

Para un archivo de corte, desmarca Text, las filas de cotas, Leaders y Hatches, y al exportar como **DXF** el espacio modelo queda solo con geometría de corte; consulta [preparar un DXF para corte láser](/es/blog/prepare-dxf-for-laser-cutting/).

## Elegir un formato

El interruptor **Formato**, en la parte superior de la columna izquierda, elige el tipo de archivo para el único botón **Exportar**.

| Formato | Extensión | Mejor para | Limitaciones |
|---------|-----------|------------|--------------|
| **JSON** *(nativo)* | `.json` | Guardar el trabajo para reabrirlo en KulmanLab CAD | No compatible con otras herramientas CAD |
| **DXF** | `.dxf` | Compartir con FreeCAD, LibreCAD, etc. | Cuánto sobrevive depende de la aplicación que lo reciba |

**Cuándo usar JSON:** siempre que quieras guardar una copia completa de tu trabajo. JSON es el formato nativo de KulmanLab y conserva cada entidad exactamente — incluyendo cotas, líderes, hatches y todos los datos de capas.

**Cuándo usar DXF:** cuando necesites entregar el dibujo a alguien que use otra aplicación CAD. El archivo exportado usa el formato DXF AC1032 y puede abrirse en la mayoría de las herramientas compatibles con DXF.

## Guardar en Google Drive

En **Guardar en**, elige **Google Drive** para poner el archivo en tu propio Drive en lugar de descargarlo. Una nota bajo la opción dice adónde va.

- **Una carpeta KulmanLab.** El archivo cae en una carpeta llamada KulmanLab en tu Drive. KulmanLab solo pide a Google acceso a los archivos que guarda él mismo (el permiso `drive.file`), así que no puede llegar a nada más de tu Drive.
- **Volver a guardar actualiza el archivo.** Exportar el mismo dibujo en el mismo formato otra vez sobrescribe su archivo de Drive en lugar de añadir una copia. Un DXF y un JSON de un mismo dibujo son dos archivos distintos.
- **Iniciar sesión.** La primera vez, Google abre una ventana de inicio de sesión que pide ese acceso. Después KulmanLab reutiliza el acceso mientras dure, así que te lo pide con menos frecuencia. Puedes quitarle el acceso en cualquier momento en los permisos de tu cuenta de Google.
- **Cuando termina.** El terminal informa *Guardado en Google Drive* con el nombre del archivo.

Si falla el guardado, aparece un mensaje junto a **Exportar** y la ventana sigue abierta para que lo intentes de nuevo:

| Mensaje | Qué hacer |
|---|---|
| No se permitió el acceso a Google Drive | Cerraste o rechazaste la ventana de Google. Exporta de nuevo y permite el acceso. |
| Se bloqueó la ventana de inicio de sesión de Google | Permite las ventanas emergentes para el sitio y vuelve a intentarlo. |
| No se pudo guardar en Google Drive | Comprueba la conexión y vuelve a intentarlo. |

Elige **Este equipo** en su lugar y el navegador descarga el archivo, normalmente en la carpeta Descargas, y cada exportación crea un archivo nuevo.

:::note No disponible en todas partes
No se puede acceder a Google desde algunos países. Allí la tarjeta **Guardar en** está oculta y el Gestor de exportación solo descarga.
:::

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

## Unidades

La lista **Unidades**, bajo **Formato**, indica qué unidad declara un DXF: **Milímetros** (la predeterminada), **Centímetros**, **Metros**, **Pulgadas**, **Pies** o **Sin unidades**. Los números se escriben exactamente como se dibujaron; solo cambia la unidad declarada, que es lo que lee una cortadora láser u otra herramienta CAD para dimensionar la pieza. También se muestra para JSON, pero solo un DXF se escribe en una unidad.

La lista parte de la fila **Unidades** de [Opciones](../options/) cada vez que se abre el Gestor de exportación; una unidad elegida aquí vale solo para esa exportación, y la siguiente vuelve a partir de Opciones.

## Nombre del archivo exportado

El archivo se nombra según el archivo de dibujo actual (p. ej. `myplan.json`), tanto si se descarga como si se guarda en Drive. La extensión cambia para coincidir con el formato elegido. Un dibujo que nunca se ha nombrado se exporta como `drawing.dxf` o `drawing.json`.

## Diferencia entre el Administrador de Exportación y el Administrador de Impresión

| Función | Administrador de Exportación | Administrador de Impresión |
|---------|-------------------------------|------------------------------|
| Salida | Archivo fuente vectorial (.dxf / .json) | Imagen ráster (.png / .jpeg / .webp / .pdf) |
| Editable en otras herramientas | Sí (DXF) | No |
| Conserva layers y linetypes | Sí | No (se renderiza plano) |
| Captura cotas y leaders | Sí | Sí |

Usa el **Administrador de Exportación** cuando necesites un archivo editable. Usa el [Administrador de Impresión](../print-manager/) cuando necesites una instantánea visual.

## Comandos relacionados

- [Import](../import/) — abrir un archivo DXF o JSON, desde tu equipo o desde Google Drive
- [Share](../share/) — crear un enlace que abre una copia del dibujo
- [Administrador de Impresión](../print-manager/) — exportar el lienzo como una imagen PNG, JPEG, WebP o PDF
- [File Manager](../file-manager/) — explorar dibujos guardados en el almacenamiento del navegador
