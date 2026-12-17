---
title: Selector de Tipo de Línea — Controlar Patrones de Guiones
description: El selector de tipo de línea en la barra de herramientas de KulmanLab CAD establece el patrón de guiones aplicado a todas las nuevas entidades dibujadas. Admite todos los tipos de línea cargados desde el archivo DXF actual más los tipos integrados PorCapa (ByLayer) y Continuous.
keywords: [tipo de línea CAD, patrón de guiones, línea discontinua, tipo de línea DXF, tipo de línea ByLayer, kulmanlab]
group: interface
order: 4
---

# Linetype

El chip de **linetype** en la barra de herramientas controla el patrón de guiones asignado a cada nueva entidad que dibujas. Haz clic en él para abrir el desplegable del selector.

## Opciones

| Valor | Significado |
|-------|-------------|
| **From Layer** | La entidad hereda el tipo de línea definido en su capa. Se muestra como `ByLayer` en DXF. |
| **Continuous** | Línea sólida continua — sin patrón de guiones. |
| **Tipos de línea con nombre** | Cualquier tipo de línea discontinuo del dibujo (p. ej. `DASHED`, `CENTER`, `HIDDEN`, `PHANTOM`, …). El desplegable muestra una vista previa en vivo de cada patrón y su cadena de definición. |

## Cómo se aplica

El tipo de línea seleccionado se aplica a cada entidad creada después del cambio. No afecta retroactivamente a las entidades existentes.

Para cambiar el tipo de línea de las entidades existentes, selecciónalas y edita el campo **Linetype** en el panel de propiedades, o usa [MatchProperties](../../commands/match-properties/) para copiarlo de otra entidad.

## Escala de tipo de línea

Cada entidad también tiene una propiedad **Linetype Scale** (predeterminado `1`). El patrón de guiones se multiplica por este factor. Un valor de `2` hace los guiones el doble de largos; `0.5` los hace la mitad de largos. Edítalo en el panel de propiedades después de seleccionar una entidad.

## Tipos de línea disponibles

El desplegable lista los tipos de línea del dibujo actual. Un dibujo nuevo ya tiene el conjunto estándar — de `ACAD_ISO02W100` a `ACAD_ISO15W100`, y `BORDER`, `CENTER`, `DASHDOT`, `DASHED`, `DIVIDE`, `DOT`, `HIDDEN` y `PHANTOM` con sus tamaños `2` y `X2`. Al importar un DXF, los tipos de línea de su tabla `LTYPE` van primero, seguidos de los estándar que el archivo no nombra.

Si necesitas un tipo de línea que no está en la lista, importa un archivo DXF que lo contenga — aparecerá en el selector para ese dibujo.

## Compatibilidad con DXF

Los nombres de tipos de línea se almacenan como cadenas en los registros de entidades. `ByLayer` y `ByBlock` son los valores centinela estándar de DXF. Los tipos de línea con nombre y sus patrones de guiones, huecos y puntos se conservan al exportar. Las formas o el texto incrustados en un tipo de línea complejo no.
