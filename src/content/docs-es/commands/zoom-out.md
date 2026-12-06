---
title: "Zoom Out — Reducir el Zoom de la Ventana Gráfica 1,5× por Paso"
description: "El comando Zoom Out divide el nivel de zoom actual por 1,5× y sale inmediatamente. Centrado en el punto medio de la ventana gráfica. Usa la rueda del ratón para alejar el zoom hacia el cursor para un control más preciso."
keywords: [CAD zoom out, reducir zoom ventana gráfica, comando zoom out, vista general CAD, paso de zoom 1,5x, kulmanlab]
group: navigate
order: 3
---

# Zoom Out

El comando `Alejar` divide el nivel de zoom actual por **1,5×** (equivalente a multiplicar por ~0,667) y sale inmediatamente, centrado en el punto medio de la ventana gráfica. Es el inverso de [Zoom In](../zoom-in/).

## Hacer zoom de alejamiento

Haz clic en el botón de la barra de herramientas **Zoom Out** o escribe `Alejar` en el terminal. El zoom se aplica instantáneamente y el comando sale — no se requiere clic en el lienzo.

## Cómo funciona el paso de 1,5×

| Zoom actual | Tras un Zoom Out |
|-------------|-----------------|
| 1,50× | 1,00× |
| 2,25× | 1,50× |
| 10,00× | 6,67× |
| Ya alejado al máximo | Sin cambios |

El nivel de zoom siempre se muestra en la **esquina inferior derecha** del lienzo. No hay un número mínimo fijo: el alejamiento se detiene cuando la vista llena justo el espacio de dibujo, así que depende del tamaño de la ventana. En ese límite el valor del zoom se pone en rojo hasta que el zoom se aleja de él.

## Botón Zoom Out vs rueda del ratón

| | Botón Zoom Out | Rueda del ratón |
|---|----------------|----------------|
| Centro de zoom | Punto medio de la ventana gráfica | Posición del cursor |
| Tamaño del paso | 1,5× por clic | ~1,03× por tick con un ratón típico |
| Requiere activación | No | No — funciona siempre |
| Ideal para | Retroceder para ver más contexto | Zoom de alejamiento suave anclado al cursor |

## Referencia de teclado

No hay atajos de teclado para este comando. Usa la rueda del ratón en su lugar — funciona en cualquier momento sin activar ningún comando.

## Comandos de vista relacionados

| Comando | Qué hace |
|---------|----------|
| [Zoom In](../zoom-in/) | Multiplica el zoom por 1,5× por paso |
| [Fit](../fit/) | Restablece el zoom para mostrar todas las entidades |
| [Pan](../pan/) | Desplaza la ventana gráfica sin hacer zoom |
