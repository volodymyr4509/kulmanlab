---
title: "Seguimiento de distancia — longitud exacta desde un punto fijado"
description: Con el rastreo de referencia a objetos activado, el punto fijado más reciente puede actuar como el ancla desde la que mide el rastreo de ángulo, de modo que puedas escribir una longitud exacta y situar un punto a una distancia y un ángulo precisos de un punto existente — incluido el primer punto de una forma.
keywords: [entrada de distancia CAD, escribir distancia exacta CAD, rastreo de referencia a objetos, seguimiento de distancia desde pines, seguimiento polar CAD, entrada directa de distancia, kulmanlab]
group: interface
order: 3
---

# Seguimiento de distancia

**El seguimiento de distancia** te permite situar un punto escribiendo una longitud exacta en lugar de hacer clic. No tiene botón propio: forma parte del [Rastreo de referencia a objetos](../vector-pins/), que está **activado por defecto**, conservándose el ajuste entre sesiones.

Lo que añade es acotado pero útil: deja que el **punto fijado más reciente** actúe como el ancla desde la que mide el rastreo de ángulo. Sin él, un comando solo puede medir desde un punto que ya haya recogido él mismo — lo que significa que el *primer* punto de una forma no tiene nada desde lo que medir.

## Los dos interruptores trabajan juntos

| Interruptor | Función |
|-------------|---------|
| **Rastreo de referencia a objetos** (`OTRACK`) | Aporta el punto de referencia. Pasa el cursor sobre un punto de referencia durante 500 ms para fijarlo — véase [Rastreo de referencia a objetos](../vector-pins/). |
| **ANGL** | Aporta el ángulo. Puedes escribir una longitud cuando el cursor está bloqueado en ángulo, así que ANGL debe estar en un paso (10°, 20°, 30°, 45°, 90° o personalizado) y no en Off. |

Con ANGL en **Off** no hay paso angular en el que bloquearse, así que tampoco hay una dirección bloqueada a lo largo de la cual medir una longitud desde el punto fijado.

## Situar un punto a una distancia exacta

1. Activa **Rastreo de referencia a objetos** y pon **ANGL** en un paso angular.
2. Inicia un comando que pida un punto — [Line](../../commands/line/), [Circle](../../commands/circle/), [Rectangle](../../commands/rectangle/), etcétera.
3. **Fija un punto de referencia**: pasa el cursor sobre un punto de referencia existente hasta que aparezca sobre él un signo más verde.
4. Aleja el cursor del pin aproximadamente en el ángulo que quieras. Cuando se acerque a uno de los pasos de ANGL, la dirección se **bloquea** — aparece un indicador de seguimiento desde el pin.
5. **Escribe la longitud** y pulsa **Enter** o **Space**. El punto se sitúa exactamente a esa distancia del pin, a lo largo del ángulo bloqueado.

El indicador de la terminal te dice cuándo puedes escribir. Mientras está bloqueado se lee:

```
Indica el punto inicial o introduce la longitud:
```

y el valor que escribes aparece a continuación.

## Por qué importa el primer punto

Este es el caso que de otro modo sería imposible. Supón que quieres empezar una línea exactamente 250 unidades a la derecha de una esquina existente:

1. Inicia [Line](../../commands/line/).
2. Fija la esquina existente.
3. Muévete a la derecha hasta que la dirección se bloquee a 0°.
4. Escribe `250` y pulsa **Enter**.

La línea empieza ahora en un punto a 250 unidades de la esquina, sin geometría auxiliar y sin cálculos. Sin el punto fijado, el comando Line no ha recogido ningún punto todavía, así que no hay nada *desde lo que* medir una longitud escrita — solo podrías hacer clic aproximadamente, o trazar una línea auxiliar y borrarla después.

Para el **segundo punto y siguientes**, el comando ya tiene su propia ancla (el punto anterior) y esa es la que se usa primero. El pin se consulta como alternativa solo cuando tu propia ancla no está bloqueada, de modo que fijar algo no secuestra un bloqueo que ya tienes.

## Escribir congela el bloqueo

En cuanto empiezas a escribir dígitos, el ancla deja de cambiar. El punto que estuviera bloqueado cuando llegó el primer dígito sigue siendo el ancla hasta que confirmes o vacíes el campo — mover el ratón a media entrada no cambiará en silencio la medición a otro pin ni al propio punto del comando.

## Referencia de teclado

| Tecla | Acción |
|-------|--------|
| `0`–`9`, `.` | Añadir a la longitud |
| `-` | Longitud negativa — invierte la dirección a lo largo del ángulo bloqueado (solo como primer carácter) |
| `Backspace` | Borrar el último carácter |
| `Enter` / `Space` | Situar el punto a la longitud escrita |
| `Escape` | Cancelar el comando; se borran el bloqueo y el valor escrito |

Escribir una longitud es opcional. Con la dirección bloqueada aún puedes hacer clic, y el punto se proyecta sobre el ángulo bloqueado.

## Dónde funciona

El seguimiento de distancia está disponible en la mayoría de los comandos que te piden elegir puntos, entre ellos:

[Line](../../commands/line/), [Polyline](../../commands/polyline/), [Arc](../../commands/arc/), [Circle](../../commands/circle/), [Ellipse](../../commands/ellipse/), [Rectangle](../../commands/rectangle/), [Spline Cv](../../commands/spline-cv/), [Spline Fit](../../commands/spline-fit/), [Leader](../../commands/leader/), [Area](../../commands/area/), [Move](../../commands/move/), [Copy](../../commands/copy/) y [ViewportCopy](../../commands/viewport-copy/).

## Véase también

- [Rastreo de referencia a objetos](../vector-pins/) — fijar puntos y seguir sus líneas de referencia
- [Grid & Snap](../grid-snap/) — las demás ayudas de precisión de la barra de control
- [Distance](../../commands/distance/) — medir una distancia existente en vez de escribir una nueva
