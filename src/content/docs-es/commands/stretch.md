---
title: "Comando Stretch — Mover parte de una forma y dejar el resto en su sitio"
description: "El comando Stretch mueve los puntos de los objetos seleccionados que quedan dentro de la ventana de selección y deja los demás donde están, de modo que una línea, polilínea, rectángulo, arco, spline o sombreado cambia de forma."
keywords: ["comando stretch CAD", "estirar objetos CAD", "ventana de captura estirar", "estirar vértices de polilínea", "ensanchar rectángulo CAD", "kulmanlab"]
group: edit
order: 7
---

# Stretch

El comando `Estirar` mueve los puntos de los objetos seleccionados que están **dentro de la ventana con la que los seleccionaste** y deja el resto donde está. Úsalo para alargar una pieza, ensanchar un rectángulo o desplazar un extremo de un dibujo sin volver a dibujarlo.

## Estirar objetos

1. Escribe `Estirar` (o solo `s`) en el terminal, o elige **Stretch** en el desplegable del panel Edit.
2. **Selecciona con una ventana arrastrada hacia la izquierda** (selección cruzada) alrededor de los puntos que quieres mover. Puedes añadir más ventanas; presiona **Enter** o **Space** para confirmar.
3. **Haz clic en el punto base**, o escribe `X,Y` y presiona **Enter**.
4. **Haz clic en el destino**. Los puntos dentro de las ventanas se desplazan la distancia del punto base al destino, y la vista previa muestra el resultado antes de hacer clic.

Un objeto que queda totalmente dentro de una ventana se mueve entero, como con [Move](../move/). Lo mismo ocurre con un objeto que seleccionas haciendo clic en él. Para cambiar una forma, la ventana debe tomar algunos de sus puntos y dejar otros fuera.

## Seleccionar primero

Si seleccionas objetos con una ventana o un lazo y luego ejecutas `Estirar`, el comando usa esas áreas y va directamente al punto base. Si la selección contiene algo que ninguna ventana ni clic explica — después de Seleccionar todo, o después de una edición —, la selección se borra y se te pide que vuelvas a elegir.

## Qué se mueve

| Objeto | Qué hace Stretch |
|--------|------------------|
| [Line](../line/) | Mueve cada extremo que está dentro |
| [Polyline](../polyline/) y [Rectangle](../rectangle/) | Mueve los vértices que están dentro; los segmentos de arco conservan su curvatura (bulge), por lo que uno situado entre un vértice movido y otro sin mover cambia de forma |
| [Arc](../arc/) y arcos elípticos | Con un extremo dentro, mueve ese extremo y conserva el ángulo que recorre el arco; con los dos dentro, mueve el arco entero. Un arco elíptico conserva además la dirección y la proporción de sus ejes |
| Splines | Mueve los puntos de ajuste que están dentro, o los puntos de control si la spline no tiene puntos de ajuste |
| Rellenos sólidos | Mueve las esquinas que están dentro |
| [Hatch](../hatch/) | Mueve las esquinas del contorno que están dentro, o sigue a las formas estiradas con él — véase más abajo |
| [Circle](../circle/) y [Ellipse](../ellipse/) completa | Se mueven enteros cuando el centro está dentro |
| [Text](../text/), [Point](../point/) y referencias de bloque | Se mueven enteros cuando su punto de inserción está dentro |
| Cotas [lineales](../dim-linear/) y [alineadas](../dim-aligned/) | Mueven los puntos medidos que están dentro y muestran el nuevo valor. La línea de cota se mueve cuando uno de sus extremos está dentro. El texto que queda fuera de la ventana mantiene su lugar respecto al centro de la línea |
| Cotas de [radio](../dim-radius/), [diámetro](../dim-diameter/) y [angulares](../dim-angular/) | Mueven cada uno de sus puntos de definición y el texto que están dentro, y vuelven a medir |
| [Directrices](../leader/) | Mueven las puntas de flecha que están dentro. El texto y su rellano se mueven juntos cuando cualquiera de los dos está dentro |

## Estirar un sombreado con sus formas

Selecciona un sombreado junto con los objetos que forman su contorno, y sus bordes los siguen:

- Un borde apoyado en un objeto estirado sigue a ese objeto. Dos bordes así se encuentran donde ahora se cruzan sus objetos.
- Un borde cuyo objeto no se movió no se deforma: la esquina se desplaza a lo largo de él, de modo que un lado sobre un círculo permanece sobre el círculo.
- Un borde que no está apoyado en ningún objeto estirado se mueve según sus propias esquinas.

El patrón solo se mueve cuando todo el contorno está dentro de las ventanas.

Los objetos en capas congeladas o bloqueadas no se pueden seleccionar, por lo que no se modifican.

## Dirección y distancia

En el paso del destino, la dirección se bloquea en el paso de rastreo de ángulo configurado con **ANGL**, como en [Move](../move/). Mientras está bloqueada, escribe una distancia y presiona **Enter** para estirar exactamente esa distancia.

## Referencia de teclado

| Tecla | Acción |
|-------|--------|
| `Enter` / `Space` | Confirmar la selección |
| `0`–`9`, `.`, `-` | Escribir una coordenada X, o una distancia cuando la dirección está bloqueada |
| `,` | Bloquear X y pasar a la entrada de Y |
| `Backspace` | Eliminar el último carácter escrito |
| `Enter` | Confirmar la coordenada o distancia escrita |
| `Escape` | Cancelar |

Los objetos permanecen seleccionados después de estirar. [Undo](../undo/) deshace todo el estiramiento.

---

*Relacionado: [Move](../move/) para mover objetos enteros, [Scale](../scale/) para cambiar su tamaño y [Extend](../extend/) para alargar una línea hasta un límite.*
