---
title: Comando Hatch Manager — Explorar y subir patrones .pat
description: El comando Hatch Manager abre un diálogo para explorar patrones de hatch con vista previa en vivo, y para subir tus propios archivos de patrón .pat. Los patrones subidos se guardan en el navegador y sustituyen a los patrones incorporados con el mismo nombre.
keywords: [hatch manager, patrón de hatch personalizado CAD, subir archivo pat, acad.pat, biblioteca de patrones de hatch, ANSI31, kulmanlab]
group: style
order: 4
---

# Hatch Manager

El comando `GestorDeSombreados` abre un diálogo para explorar patrones de hatch con vista previa en vivo, y para subir tus propios archivos de patrón `.pat` para usar con [Hatch](../hatch/).

## Abrir el Hatch Manager

Escribe `GestorDeSombreados` en la terminal, o haz clic en **Gestor de sombreados** en la parte inferior del selector de patrones. Esto es independiente del selector de patrones que se abre al hacer clic en el chip **Pattern** de un hatch — el selector elige un patrón para un hatch concreto, el Hatch Manager es donde añades o quitas archivos `.pat`.

## Grupos de patrones

| Grupo | Contenido |
|-------|-----------|
| **User** | Patrones que has añadido desde archivos `.pat`, listados por nombre (solo se muestra una vez que has añadido alguno) |
| **Standard** | `SOLID` más la propia tabla de patrones de este dibujo — cada dibujo nuevo empieza con la misma biblioteca incorporada, igual que sus capas y tipos de línea |

Haz clic en cualquier patrón de la lista (o usa `↑`/`↓`) para verlo en vista previa a la derecha — una muestra dibujada con el mismo código con el que se rellena el lienzo, así que es exactamente lo que mostrará el dibujo, además del nombre, la descripción y el número de líneas del patrón.

## Subir un archivo de patrón personalizado

1. Haz clic en **Añadir archivo .pat** en el pie del diálogo.
2. Elige un archivo `.pat` — el formato estándar de patrones de hatch. Un solo archivo suele definir muchos patrones con nombre a la vez; todos aparecen como entradas separadas en el grupo **User**, listados por nombre. El archivo en sí no se conserva.
3. Los patrones se guardan permanentemente en el navegador (IndexedDB) y se recargan automáticamente la próxima vez que abras KulmanLab CAD.

Subir un archivo que define un patrón con el mismo nombre que uno incorporado **sustituye** al predeterminado — esta es la forma admitida de obtener las definiciones oficiales de patrones: sube un `acad.pat` real, y sus versiones de ANSI31 y los demás nombres estándar toman el relevo de las aproximaciones propias de KulmanLab.

Si un dibujo hace referencia a un nombre de patrón que no está en tu biblioteca — importado de un DXF que usó un patrón de un `acad.pat` que no has subido — el hatch se sigue renderizando, usando `ANSI31` como sustituto, en lugar de recurrir a un relleno plano sin patrón.

## Quitar un patrón

Haz clic en la **×** junto a un patrón en el grupo **User** para quitarlo. Cada patrón se quita por separado. Cualquier hatch que lo use recurre a `ANSI31`, salvo que el dibujo tenga un patrón incorporado con el mismo nombre. Los patrones **Standard** incorporados no se pueden quitar.

## Referencia de teclado

| Tecla | Acción |
|-------|--------|
| `↑` / `↓` | Mueve la selección arriba o abajo en la lista de patrones |
| `Escape` | Cierra el Hatch Manager |

## Comandos relacionados

- [Hatch](../hatch/) — rellena un área pulsada usando el último patrón que elegiste en el selector de patrones
- [Font Manager](../font-manager/) — el mismo patrón de subida/exploración, para fuentes personalizadas en lugar de patrones de hatch
