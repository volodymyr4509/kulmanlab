---
title: Comando offset — Crear copias paralelas a una distancia fija
description: El comando offset crea una copia paralela de una Line, Circle, Arc, Ellipse, Polyline o Spline a una distancia escrita. La distancia se introduce una vez y se reutiliza para múltiples desplazamientos. Un clic lateral determina en qué dirección aparece la copia.
keywords: [comando offset CAD, copia paralela CAD, desplazar línea CAD, desplazar círculo CAD, desplazar polilínea CAD, desplazamiento concéntrico, kulmanlab]
group: edit
order: 11
---

# Offset

El comando `Desfase` crea una copia paralela de una entidad a una distancia perpendicular fija, o mueve la entidad hasta allí. Escribe la distancia una vez, luego haz clic en las entidades y elige un lado — el comando permanece listo a la misma distancia para que puedas desplazar múltiples objetos en una sola sesión.

Tipos de entidad admitidos: **Line, Circle, Arc, Ellipse, Polyline** (incluidos los rectángulos) y **Spline**.

La solicitud de distancia muestra `[Copia=activado]`. Escribe `C` para desactivarla, y cada desfase ocupará el lugar del objeto que indiques en vez de añadirse a su lado; vuelve a estar activada la próxima vez que inicies Desfase. La última distancia usada aparece ya rellenada: presiona **Enter** para aceptarla o simplemente escribe una nueva.

El desfase de un spline se dibuja como un nuevo spline suave que pasa por puntos situados a la distancia indicada del original. Donde la curva es demasiado cerrada para esa distancia, se eliminan los bucles, así que el resultado puede salir en varias piezas.

## Usar offset

1. Escribe `Desfase` en el terminal o haz clic en el botón **Offset** de la barra de herramientas.
2. **Escribe la distancia de desplazamiento** y presiona **Enter** o **Space**.
3. **Haz clic en una entidad** para desplazar — si la entidad no es de un tipo admitido, aparece un mensaje de error y puedes hacer clic en una entidad diferente.
4. **Mueve el cursor** al lado donde debe aparecer la copia — una vista previa en tiempo real la sigue.
5. **Haz clic** para colocar la copia desplazada.

Después de cada colocación, el comando vuelve al paso 3 con la **misma distancia**, listo para el siguiente desplazamiento. Presiona **Enter** o **Space** en reposo para finalizar el comando, o **Escape** para cancelar el comando.

```
  Distancia: 10

  ─────────────────    ← línea original
  ─────────────────    ← copia desplazada (10 unidades abajo)
```

## Comportamiento de desplazamiento por entidad

| Entidad | Cómo se calcula el desplazamiento |
|--------|---------------------------|
| **Line** | Línea paralela desplazada perpendicularmente a la dirección original |
| **Circle** | Círculo concéntrico; clic fuera → radio mayor, dentro → radio menor |
| **Arc** | Arco concéntrico a un nuevo radio; mismo arco angular conservado |
| **Ellipse** | Ambos semiejes aumentados o reducidos por la misma distancia |
| **Polyline** | Cada segmento desplazado independientemente; los segmentos desplazados adyacentes se ensamblan en las esquinas. Donde la polilínea es más estrecha que la distancia, el resultado puede salir en varias piezas o no salir |
| **Spline** | Curva paralela a la original a la distancia de desfase |

Para **Circle**, **Arc** y **Ellipse**: si el desplazamiento hacia adentro reduciría cualquier radio o semieje a cero o menos, el desplazamiento no se aplica.

## Referencia de teclado

| Tecla | Acción |
|-----|--------|
| `0`–`9`, `.` | Añadir dígito al valor de distancia |
| `C` | Activar o desactivar Copia (solicitud de distancia) |
| `Backspace` | Eliminar el último carácter escrito |
| `Enter` / `Space` (al escribir una distancia) | Confirmar la distancia escrita y avanzar a la selección de entidad |
| `Enter` / `Space` (en reposo, esperando la siguiente entidad) | Finalizar el comando Offset |
| `Escape` | Cancelar el comando |

## Nota sobre el flujo de trabajo

La distancia permanece establecida mientras el comando está activo y se vuelve a ofrecer la próxima vez que lo inicies. Esto hace que sea eficiente desplazar muchas entidades al mismo espaciado — escribe la distancia una vez, luego haz clic y elige el lado para cada entidad sucesivamente.

## Offset vs Copy

| | Offset | Copy |
|---|--------|------|
| Desplazamiento | Perpendicular a la geometría de la entidad | Vector arbitrario (base → destino) |
| Entidades admitidas | Line, Circle, Arc, Ellipse, Polyline, Spline | Todos los tipos de entidad |
| Entrada de distancia | Escrita antes de seleccionar la entidad | Escrita o haciendo clic después de seleccionar |
| Mejor para | Líneas paralelas, círculos concéntricos, trayectorias de contorno interior/exterior | Colocar duplicados en posiciones arbitrarias |
