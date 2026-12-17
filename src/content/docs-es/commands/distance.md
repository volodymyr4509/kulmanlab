---
title: Distance — Medir la Distancia en Línea Recta Entre Dos Puntos
description: El comando Distance mide la distancia euclidiana entre dos puntos seleccionados y muestra el resultado con 4 decimales.
keywords: [medir distancia CAD, comando distance, medición punto a punto, distancia en línea recta, medición CAD kulmanlab]
group: measure
order: 2
---

# Distance

El comando `Distancia` mide la distancia en línea recta (euclidiana) entre dos puntos seleccionados e imprime el resultado en el terminal con 4 decimales. Además de [Measure](../measure/), que lee el dibujo sin que elijas puntos, hay otros dos: [Angle](../angle/) mide la apertura angular en un vértice, y [Area](../area/) mide el área encerrada y el perímetro de un polígono.

## Anatomía de una medición de distancia

```
  ● primer punto
   \
    \  línea de vista previa (en vivo)
     \
      ● segundo punto    →  terminal: "Distance: 12.3456"
```

- **Primer punto** — origen de la medición.
- **Segundo punto** — punto final; al colocarlo se imprime el resultado inmediatamente.
- **Resultado** — mostrado en el terminal, no colocado en el lienzo.

## Medir una distancia

1. Escribe `Distancia` en el terminal o haz clic en el botón **Distance** de la barra de herramientas.
2. **Haz clic en el primer punto**, o escribe `X,Y` y presiona **Enter** para una coordenada exacta.
3. **Haz clic en el segundo punto** — la distancia medida aparece en el terminal. La entrada de coordenadas también funciona aquí.
4. **Haz clic en cualquier lugar o presiona cualquier tecla** para descartar el resultado y finalizar el comando.

Presiona `Escape` en cualquier momento para cancelar el comando.

## Después del resultado

El resultado permanece en la solicitud hasta tu siguiente clic o pulsación de tecla, que finaliza el comando. Para volver a medir, ejecuta `Distancia` de nuevo (**Enter** o **Space** sin nada escrito repite el último comando).

## Distance vs Angle

| | Distance | Angle |
|---|---------|-------|
| Qué mide | Longitud en línea recta | Ángulo interior en un vértice |
| Número de clics | 2 | 3 |
| Formato del resultado | `12.3456` (unidades) | `45.0000°` |
| Vista previa en el lienzo | Línea desde el primer punto al cursor | Dos líneas desde el vértice al cursor |
| Mejor para | Longitud de un espacio o segmento | Ángulo de apertura entre dos elementos |

## Entrada de coordenadas

En lugar de hacer clic, escribe una posición exacta para cualquiera de los puntos:

1. Escribe el valor X.
2. Presiona `,` — el terminal muestra `[X], [Y{cursor}]`.
3. Escribe el valor Y.
4. Presiona **Enter** para confirmar.

## Referencia de teclado

| Tecla | Acción |
|-------|--------|
| `0`–`9`, `.`, `-` | Iniciar entrada de coordenada X, o escribir una longitud mientras el cursor está bloqueado en un ángulo |
| `,` | Bloquear X y pasar a la entrada Y |
| `Backspace` | Eliminar el último carácter escrito |
| `Enter` / `Space` | Confirmar la coordenada o longitud escrita |
| `Escape` | Cancelar y salir |

## Notas

- Los resultados se muestran solo en el **terminal** — no se agrega nada al dibujo.
- El resultado se expresa en las mismas unidades que las coordenadas del dibujo (sin conversión de unidades).
- La precisión es siempre de 4 decimales.
