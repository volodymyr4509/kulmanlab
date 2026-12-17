---
title: Scale — Redimensionar Entidades Alrededor de un Punto Base
description: El comando Scale redimensiona las entidades seleccionadas uniformemente mediante un factor escrito alrededor de un punto base fijo. Escribe el factor o fíjalo moviendo el cursor, con vista previa en vivo. Un factor mayor que 1 agranda; menor que 1 reduce. Se admiten todos los tipos de entidades.
keywords: [comando scale CAD, redimensionar entidades CAD, escalar objetos CAD, escala uniforme CAD, factor de escala CAD, agrandar reducir CAD, kulmanlab]
group: edit
order: 5
---

# Scale

El comando `Escalar` redimensiona las entidades seleccionadas uniformemente alrededor de un punto base. Todas las distancias desde el punto base se multiplican por el factor de escala — un factor de `2` duplica todas las dimensiones, `0.5` las reduce a la mitad. Puedes escribir el factor o fijarlo con el cursor.

## Dos formas de empezar

**Preseleccionar y luego escalar** — selecciona las entidades primero y luego activa:

1. Selecciona una o más entidades en el lienzo.
2. Escribe `Escalar` en el terminal o haz clic en el botón de la barra de herramientas **Scale**.
3. **Haz clic en el punto base** — el punto fijo que no se mueve durante el escalado. O escribe `X,Y` y pulsa **Enter** para una coordenada exacta.
4. **Mueve el cursor y haz clic** para fijar el factor, o **escríbelo** y pulsa **Enter**.

**Activar y luego seleccionar** — inicia el comando sin nada seleccionado:

1. Escribe `Escalar` o haz clic en el botón de la barra de herramientas.
2. **Selecciona objetos** — haz clic para alternar, o arrastra para seleccionar por área.
3. Pulsa **Enter** o **Space** para confirmar la selección.
4. **Haz clic en el punto base** (entrada de coordenadas disponible) y luego arrastra o escribe el factor.

```
  Base ●                Base ●
        [entidad]  →          [entidad mayor]
  factor = 2 → las distancias desde ● se duplican
```

## Escribir el factor de escala

Después de colocar el punto base, el terminal muestra `Introduce el factor de escala o [Copia=desactivado]:` y espera la entrada del teclado:

| Tecla | Acción |
|-------|--------|
| `0`–`9`, `.` | Añadir dígito al factor |
| `Backspace` | Borrar el último carácter escrito |
| `C` | Activar o desactivar Copia |
| `Enter` / `Space` | Aplicar la escala al factor escrito |

El factor debe ser un número positivo; el signo menos se ignora. Valores habituales:

| Factor | Efecto |
|--------|--------|
| `2` | Duplica todas las dimensiones |
| `0.5` | Reduce todas las dimensiones a la mitad |
| `1.5` | Aumenta un 50% |

La selección se previsualiza con su nuevo tamaño mientras mueves el cursor o escribes. Al arrastrar, el factor es 1 cuando el cursor está a una distancia del punto base igual a la mitad del lado más largo de la selección y 2 al doble de esa distancia, y la solicitud lo muestra.

## Opción Copia

En la solicitud del factor, escribe `C` para pasar de `[Copia=desactivado]` a `[Copia=activado]`: los objetos escalados se añaden como copias y los originales quedan como están. Cada Escalar empieza con Copia desactivada.

## Referencia de teclado

| Tecla | Acción |
|-------|--------|
| `Enter` / `Space` | Confirmar selección |
| `0`–`9`, `.`, `-` | Comenzar entrada de coordenada X (fase de punto base) |
| `0`–`9`, `.` | Escribir el factor de escala (fase de factor) |
| `,` | Fijar X y pasar a entrada Y (fase de punto base) |
| `C` | Activar o desactivar Copia (fase de factor) |
| `Backspace` | Borrar el último carácter escrito |
| `Enter` | Confirmar coordenada o aplicar escala |
| `Escape` | Cancelar y reiniciar |

## Selección durante el comando

| Método | Comportamiento |
|--------|---------------|
| **Clic** | Alterna la entidad bajo el cursor |
| **Arrastrar a la derecha** (estricto) | Añade entidades completamente dentro del cuadro |
| **Arrastrar a la izquierda** (cruzado) | Añade entidades que se intersectan con el cuadro |
| **Enter** / **Space** | Confirma la selección |

## Qué se escala

Se admiten todos los tipos de entidades. Cada entidad escala su geometría relativa al punto base:

| Entidad | Qué cambia |
|---------|-----------|
| Line | Ambos extremos escalados desde el punto base |
| Circle | Centro escalado desde el punto base; radio multiplicado por el factor |
| Arc | Centro escalado; radio multiplicado por el factor; ángulos sin cambio |
| Ellipse | Centro escalado; ambas longitudes de semiejes multiplicadas por el factor |
| Polyline / Rectangle | Cada vértice escalado desde el punto base |
| Text | Punto de anclaje escalado; altura multiplicada por el factor |
| Spline | Todos los vértices de control / puntos de ajuste escalados |
