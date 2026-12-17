---
title: "Comando ObjectSnapSettings — Parámetros de dibujo en una sola ventana"
description: "El comando ObjectSnapSettings abre la ventana Parámetros de dibujo —referencias a objetos, rastreo de ángulo, rastreo de referencia a objetos, rejilla, entrada escrita, lazo y visualización—, cada uno explicado junto a la lista con un pequeño dibujo."
keywords: ["ajustes de referencia a objetos CAD", "referencia tangente CAD", "referencia perpendicular CAD", "parámetros de dibujo", "object snap", "kulmanlab"]
group: interface
order: 9
---


# Object Snap Settings

El comando `AjustesDeReferencia` abre la ventana **Parámetros de dibujo**, que reúne los ajustes de dibujo de la barra de control. Cada ajuste se explica junto a la lista, con un pequeño dibujo trazado como lo traza el lienzo. Ábrela con el botón del engranaje de la barra de control o escribe `AjustesDeReferencia`. Cambiar un ajuste aquí equivale a pulsar su botón en la barra y se ve al instante; **OK** conserva los cambios, mientras que **Cancelar** o cerrar la ventana restaura lo que había.

## Los ajustes

La ventana tiene cuatro grupos. En **Referencias a objetos**, cada referencia aparece con sangría bajo el interruptor **OSNAP** y se atenúa mientras ese interruptor está desactivado; conserva su marca, así que vuelve como estaba.

### Referencias a objetos

| Ajuste | Qué hace |
|---|---|
| `OSNAP` | Activa o desactiva a la vez todas las referencias al dibujo: puntos, intersecciones, tangentes, perpendiculares, paralelas, extensiones y puntos cercanos. Cada una conserva su propio ajuste. No afecta al ajuste a la rejilla, el rastreo de referencia a objetos ni el rastreo de ángulos. También se alterna con **F3**. Activado por defecto. |
| `INT` | El cursor se ajusta donde se cruzan dos líneas, arcos, círculos u otras formas. Mientras el cursor se mantiene en un ángulo, también se ajusta donde esa dirección cruza algo dibujado. Activado por defecto. |
| `TANG` | Mientras se dibuja una línea desde un punto, acerca el cursor a donde tocaría justo un círculo, arco, elipse o spline y se ajusta ahí. Funciona en Línea, Polilínea y otros comandos, y al arrastrar el extremo de una línea o polilínea. Desactivado por defecto. |
| `PERP` | Mientras se dibuja una línea desde un punto, acerca el cursor a una línea, arco, círculo, elipse, spline o polilínea y se ajusta donde la nueva línea la corta en ángulo recto, marcado con un ángulo recto verde. Funciona en Línea, Polilínea y otros comandos, al arrastrar el extremo de una línea o polilínea y a través de las ventanas gráficas de presentación. Desactivado por defecto. |
| `PAR` | Mientras se dibuja una línea desde un punto, deja el cursor un momento sobre una línea recta para marcarla con un signo más. Después, cuando la nueva línea va paralela a ella, el cursor se mantiene sobre un rayo discontinuo rotulado con su ángulo y una longitud escrita coloca el punto a esa distancia. Las marcas duran hasta que termina el comando. Funciona con el rastreo de ángulo desactivado. Desactivado por defecto. |
| `EXT` | Una línea recta, o un segmento recto de polilínea, que termina en el punto desde el que dibuja el comando, o en un punto fijado, continúa más allá de ese extremo. Al avanzar a lo largo de ella, el cursor se mantiene sobre la prolongación punteada, rotulada con su ángulo, y se ajusta donde esta se cruza con lo dibujado, donde se cruzan dos prolongaciones y donde el rayo de un bloqueo de ángulo cruza una. Una longitud escrita mientras estás sobre ella coloca el punto a esa distancia más allá del extremo de la línea. Desactivado por defecto. |
| `NEAR` | Cuando no hay otro punto de forzado cerca, el cursor se coloca en el punto más cercano de lo que tiene debajo: una línea, arco, círculo, elipse, spline o polilínea, o las líneas de un bloque, cota o directriz. Funciona en todos los comandos y al arrastrar un pinzamiento. Desactivado por defecto. |

Una polilínea cerrada también se ajusta en el centro del área que encierra, con sus arcos tenidos en cuenta, de modo que una forma redondeada obtiene su centro real.

Estas referencias compiten por distancia: gana la más cercana al cursor. Un punto perpendicular bajo el cursor gana a un bloqueo paralelo, salvo que se esté escribiendo una longitud a lo largo del rayo.

### Rastreo

| Ajuste | Qué hace |
|---|---|
| `ANGL` | Cuando el cursor se acerca a uno de estos ángulos desde el último punto, se bloquea en esa dirección, mostrada como un rayo discontinuo. Mientras está bloqueado, escribe una longitud y pulsa Intro para colocar el punto a esa distancia. Cuando hay varios rayos al alcance —un paso de ángulo, una línea marcada, una prolongación—, gana el más cercano al cursor. |
| `OTRACK` | **Rastreo de referencia a objetos.** Deja el cursor un momento sobre un punto de referencia para fijarlo; se marca con un signo más verde. Un punto fijado lanza líneas guía horizontales y verticales, y el cursor se ajusta a ellas y a donde se cruzan. El último punto fijado también puede actuar como punto de inicio: cuando el cursor se bloquea en un ángulo desde él, escribe una longitud y pulsa Intro para colocar el punto a esa distancia. |

### Rejilla

| Ajuste | Qué hace |
|---|---|
| `GRID` | Muestra la rejilla de fondo. Su espaciado cambia al hacer zoom. Desactivarla no detiene el ajuste a la rejilla. |
| `SNAP` | El cursor salta al punto de rejilla más cercano, marcado con un signo más del color de acento, así los puntos que eliges caen en coordenadas redondas. Una referencia a un objeto cerca del cursor sigue teniendo prioridad. El paso de la rejilla sigue al zoom. |

### Entrada y visualización

| Ajuste | Qué hace |
|---|---|
| `REL` | Un punto X,Y escrito se mide desde el último punto elegido, como si empezara por @. Retroceso quita la @ para un punto en las coordenadas del dibujo. Desactivado, escribe tú la @ para un desplazamiento. |
| `LASSO` | Pulsa y arrastra en un espacio vacío para trazar un lazo libre alrededor de lo que quieras, en lugar de un rectángulo. Lo que el lazo abarca queda seleccionado. |
| `LWT` | Dibuja las líneas con su grosor, así las más pesadas se ven más gruesas. Desactivado, todas las líneas se dibujan finas, lo que puede hacer más legible un dibujo denso. |

**ANGL** tiene su propia fila para el paso: elige 10°, 20°, 30°, 45° o 90°, o elige **Personalizado** y escribe cualquier ángulo de 1° a 180°.

## En la barra de control

`LWT`, `GRID`, `SNAP`, `ANGL`, `REL`, `LASSO` y `OTRACK` son botones de la barra, dibujados como signos en lugar de palabras: grises cuando están desactivados y en el color de acento cuando están activados. Pasa el cursor sobre uno para ver su nombre y, en `ANGL`, el ángulo en uso. Las etiquetas de esta ventana nombran los mismos botones. En una presentación con una ventana seleccionada, el bloqueo y la escala de la ventana van delante en la barra. Las referencias a objetos están en una lista tras el botón con un cuadrado y un pequeño pinzamiento en su esquina, antes del botón de aislamiento de objetos y del engranaje; se ilumina mientras la referencia a objetos está activada. Cada fila de la lista muestra la marca que usa el lienzo para ella, su nombre y una casilla marcada. Una línea divisoria separa **Referencia a objetos**, y las filas de debajo se atenúan mientras está desactivada. Una fila que solo está sin marcar no se atenúa; solo lo hacen las filas cuyo interruptor superior está desactivado. Pulsa **F3** en cualquier momento, incluso a mitad de un comando o mientras escribes, para activar y desactivar la referencia a objetos.

Valores iniciales: la referencia a objetos, la intersección, la visualización de la rejilla, el rastreo de referencia a objetos y los grosores de línea están activados; el rastreo de ángulo empieza en 45°. El ajuste a la rejilla, la tangente, la perpendicular, la paralela, la extensión, el cercano, la entrada relativa y el lazo están desactivados. **Restablecer valores** devuelve todos los ajustes a su estado inicial.

---

*Relacionado: [Rastreo de referencia a objetos](../../interface/vector-pins/), [Seguimiento de distancia](../../interface/distance-tracking/), [Cuadrícula y Ajuste](../../interface/grid-snap/), [Entrada de coordenadas](../../interface/coordinate-entry/)*
