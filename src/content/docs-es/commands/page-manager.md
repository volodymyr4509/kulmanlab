---
title: PageManager — Editar el tamaño del papel y la escala del diseño
description: El comando PageManager abre el panel de configuración de página para un diseño, donde puedes cambiar el formato del papel, la orientación y la escala de unidades de dibujo.
keywords: [administrador de páginas, configuración de diseño, tamaño de papel, escala del dibujo, espacio de diseño, kulmanlab]
group: layouts
order: 3
---

# PageManager

El comando `GestorDePáginas` abre el diálogo de configuración de página para un diseño, permitiéndote cambiar el formato del papel, la orientación y la escala entre las unidades de dibujo y el papel.

## Abrir el Administrador de Páginas

- Escribe `GestorDePáginas` en el terminal, **o**
- Haz clic derecho en una pestaña de diseño en la parte inferior (o en el lienzo mientras estás en esa presentación) y elige **Configurar página**.

## Configuración

| Ajuste | Descripción |
|---------|-------------|
| **Presentación** | A qué diseño se aplican los ajustes |
| **Tamaño de página** | Tamaño de hoja estándar (A4, A3, A2, Letter, etc.) |
| **Orientación** | Vertical u horizontal |
| **Escala** | Cómo se corresponden las unidades de dibujo con el papel: elige de la lista o escribe la tuya como tantos mm o pulgadas = tantas unidades |

Haz clic en **OK** o pulsa `Enter` para aplicar; **Cancelar**, `Escape` o un clic fuera de la ventana la cierran sin cambios.

Cambiar la escala redimensiona proporcionalmente todas las ventanas de la presentación para que sigan en el mismo sitio de la hoja. Cambiar solo el tamaño del papel deja las ventanas como están.

## Notas

- PageManager solo se aplica a las presentaciones de papel. Si se ejecuta desde el espacio modelo, se abre en la primera presentación; elige otra en la fila **Layout**.
- Cambiar entre Model y un diseño termina el comando en curso, igual que Escape, porque sus puntos pertenecen al espacio en el que empezó.
- Para añadir un nuevo diseño, haz clic en el botón **+** en la barra de pestañas en la parte inferior.
- Para renombrar o eliminar un diseño, haz clic derecho en su pestaña.
- Para reordenar las presentaciones, arrastra una pestaña a lo largo de la barra de pestañas y suéltala donde deba quedar; Model sigue primero. El nuevo orden se guarda, se puede deshacer y se escribe en el DXF.
