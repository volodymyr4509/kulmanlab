---
title: Import — Abrir archivos DXF o JSON desde tu equipo o desde Google Drive
description: "Usa el comando Import para abrir archivos DXF o JSON de KulmanLab desde tu equipo o desde Google Drive en KulmanLab CAD. Admite líneas, círculos, arcos, elipses, polilíneas, splines, puntos, texto, cotas, directrices, sombreados, sólidos y referencias a bloque."
keywords: [importar archivo DXF, importar desde Google Drive, abrir DXF en navegador, importar archivo CAD en línea, abrir archivo DXF, visor DXF en navegador, importar JSON CAD, importar KulmanLab, visor CAD DXF gratuito, cargar dibujo, DXF en navegador]
group: file
order: 1
---

# Import

El comando **Import** carga un dibujo existente en KulmanLab CAD, desde tu equipo o desde tu Google Drive. Se admiten tanto el formato estándar **DXF** como el formato **JSON** propio de KulmanLab.

## Cómo importar un archivo

1. Haz clic en el botón **Import** de la barra de herramientas (icono de carpeta) en el panel File en la parte superior de la pantalla. Se abre un menú pequeño con dos opciones: **Desde este equipo** y **Desde Google Drive**.
2. Elige **Desde este equipo**, o escribe `Importar` en el terminal. Se abre el selector de archivos del navegador. Navega hasta tu archivo de dibujo y selecciónalo.
3. El dibujo se carga en el lienzo y la vista se ajusta automáticamente a todas las entidades. Con archivos grandes, una barra recorre la parte inferior de la barra de herramientas hasta que aparece el dibujo.

Como alternativa, puedes arrastrar y soltar un archivo directamente sobre el lienzo.

## Importar desde Google Drive

Elige **Desde Google Drive** en el menú Import, o escribe `ImportarGoogleDrive` en el terminal.

1. La primera vez, Google abre una ventana de inicio de sesión que pide acceso. KulmanLab solo pide los archivos que abre o guarda él mismo, nunca el resto de tu Drive.
2. El propio selector de archivos de Google muestra los archivos DXF y JSON de **Mi unidad** y **Compartidos conmigo**. Elige uno.
3. El archivo se descarga y se importa exactamente como un archivo de tu equipo: mismos formatos, mismo nombre, misma barra de carga. El original en Drive solo se lee, nunca se cambia.

Un DXF que Drive guarda con un tipo de archivo genérico no aparece en la lista; descárgalo e impórtalo **desde este equipo**.

Si la importación falla, el terminal dice por qué: *No se pudo abrir el archivo de Google Drive: revisa tu conexión e inténtalo de nuevo*, o *Ese archivo ya no está disponible en Google Drive* cuando se movió o se borró. Donde no se puede acceder a Google, el botón Import se salta el menú y va directo al selector de archivos.

## Formatos de archivo admitidos

| Formato | Extensión | Cuándo usarlo |
|--------|-----------|-------------|
| **DXF** | `.dxf` | Dibujos de FreeCAD, LibreCAD u otras herramientas CAD |
| **JSON** *(nativo)* | `.json` | Dibujos guardados previamente desde KulmanLab CAD — fidelidad total |

## Qué se importa desde DXF

KulmanLab analiza los siguientes tipos de entidades DXF:

| Tipo de entidad | Código DXF | Notas |
|-------------|----------|-------|
| Línea | `LINE` | |
| Círculo | `CIRCLE` | |
| Arco | `ARC` | |
| Elipse | `ELLIPSE` | |
| Polilínea | `LWPOLYLINE`, `POLYLINE` | Las mallas de polígonos y policaras se omiten |
| Spline | `SPLINE` | |
| Punto | `POINT` | |
| Texto | `TEXT`, `MTEXT` | |
| Dimensión | `DIMENSION` | |
| Multireferencia | `MULTILEADER` | |
| Leader | `LEADER` | Se lee como multidirectriz sin texto propio; la anotación junto a ella se lee como texto |
| Hatch | `HATCH` | Se leen el nombre, la escala y el ángulo del patrón; un nombre que no esté en tu biblioteca de patrones recurre a ANSI31. Consulta [Hatch](../hatch/) |
| Block Reference | `INSERT` | Se dibuja como la guardó el archivo: con los valores de atributo y sin las entidades que oculta el estado de un bloque dinámico |
| Solid | `SOLID` | Relleno plano de tres o cuatro esquinas, como los tramos negros de una barra de escala |

Las definiciones de capas, las tablas de tipos de línea y los estilos de texto, de directriz y de cota también se importan del archivo DXF cuando están presentes.

También se importan las presentaciones, cada una con su tamaño de papel, sus ventanas gráficas y sus entidades, y sus pestañas se abren en el orden del propio archivo. Lo que está dibujado en una presentación —un cajetín, un marco, notas— se queda en esa presentación en lugar de acabar en el espacio modelo.

Las entidades que usan tipos DXF no admitidos se omiten — el resto del dibujo se carga igualmente, y el terminal lista cada tipo omitido con su número.

## Nombre y almacenamiento de archivos

El archivo importado conserva su nombre original. Si ese nombre ya está en uso por otro dibujo guardado, se añade automáticamente un sufijo al estilo Finder/Explorer (`myplan (2)`, `myplan (3)`, …) para que la entrada existente nunca se sobrescriba. Puedes renombrar el archivo después desde el [File Manager](../file-manager/#renombrar-un-archivo).

El dibujo se guarda automáticamente en el almacenamiento del navegador (IndexedDB) tras la importación, por lo que aparece en el panel [File Manager](../file-manager/) y sobrevive a las recargas de página. Si el navegador no puede almacenarlo (su almacenamiento está lleno o bloqueado), el terminal avisa una vez de que tus cambios se perderán al cerrar la pestaña y de que exportes el dibujo para conservar tu trabajo.

## Qué ocurre con el dibujo actual

Importar reemplaza el lienzo actual. No hay fusión ni añadido. El dibujo que tenías abierto ya está guardado en el almacenamiento del navegador y se puede reabrir desde el [File Manager](../file-manager/).

## Al iniciar

KulmanLab reabre automáticamente el archivo editado más recientemente cuando se carga la página. Si no existen archivos guardados, se carga un dibujo de muestra predeterminado.

## Solución de problemas

| Problema | Causa probable | Solución |
|---------|-------------|-----|
| El lienzo está vacío tras importar | El archivo solo contiene tipos de entidad que no se leen | Se omiten — el terminal lista cada tipo omitido con su número, por ejemplo `Could not read 3DFACE: 12`. Un archivo que no es un dibujo válido informa `Could not read <file>: not a valid drawing file` |
| El botón Import no hace nada | El navegador bloqueó el selector de archivos | Haz clic en el botón una vez más; algunos navegadores requieren un nuevo gesto del usuario |
| Las dimensiones se ven incorrectas | DXF de una herramienta que escribe geometría de dimensiones no estándar | Vuelve a exportar desde la aplicación de origen usando una versión DXF actual |

## Comandos relacionados

- [Export Manager](../export-manager/) — guardar el dibujo actual como DXF o JSON, en tu equipo o en Google Drive
- [Share](../share/) — enviar un enlace que abre una copia del dibujo
- [File Manager](../file-manager/) — explorar y restaurar dibujos guardados en el navegador
- [New File](../new-file/) — iniciar un dibujo en blanco
