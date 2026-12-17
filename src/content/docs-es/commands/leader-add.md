---
title: LeaderAdd — Añadir un brazo de flecha a una multireferencia
description: El comando LeaderAdd añade un nuevo brazo de punta de flecha a una multireferencia existente. El nuevo brazo comparte el quiebre, el texto y todo el estilo de la referencia seleccionada. Dos clics — selecciona la referencia, coloca la nueva punta.
keywords: [añadir brazo a referencia CAD, comando leaderadd, añadir flecha a referencia, brazo de multireferencia, kulmanlab]
group: markup
order: 2
---

# LeaderAdd

El comando `AñadirBrazoDirectriz` añade un nuevo brazo de punta de flecha a una multireferencia existente. El nuevo brazo apunta desde el quiebre existente de la referencia hacia una nueva punta de flecha que haces clic. Todo el estilo — posición del quiebre, texto, tipo de punta de flecha y tamaño — se hereda de la referencia seleccionada.

## Añadir un brazo

1. Escribe `AñadirBrazoDirectriz` en el terminal o haz clic en el botón **Añadir brazo directriz**.
2. **Haz clic en una multireferencia existente** para seleccionarla. Si ya hay exactamente una seleccionada, este paso se omite.
3. **Haz clic en la nueva punta de flecha**, o escribe `X,Y` y presiona **Enter** para una coordenada exacta. Una línea de vista previa se muestra desde el cursor hasta el quiebre de la referencia.

El brazo se coloca y el comando sigue en la misma referencia, así que cada nueva selección le añade otro brazo. Presiona **Enter** o **Space** para terminar una vez añadido al menos un brazo, o **Escape** en cualquier momento. Para trabajar con otra referencia, ejecuta el comando de nuevo.

```
  Antes:                         Después:
  ◄── brazo 1                    ◄── brazo 1
       \                               \
        ●──── quiebre ──── texto        ●──── quiebre ──── texto
                                       /
                              brazo 2 ──►  (nueva punta en la que hiciste clic)
```

## Entrada de coordenadas para la punta

En lugar de hacer clic, puedes escribir una posición exacta:

1. Escribe el valor X.
2. Presiona `,` — el terminal confirma que X está bloqueado.
3. Escribe el valor Y.
4. Presiona **Enter** para colocar.

## Referencia de teclado

| Tecla | Acción |
|-----|--------|
| `0`–`9`, `.`, `-` | Comenzar a escribir la coordenada X |
| `,` | Bloquear X y pasar a la entrada de Y |
| `Enter` | Confirmar la coordenada escrita y colocar el brazo |
| `Enter` / `Space` | Terminar (cuando no hay entrada en progreso) |
| `Escape` | Cancelar y restablecer |

## Notas

- Solo se pueden seleccionar entidades **Multireferencia** — hacer clic en cualquier otra cosa solo registra que no se encontró ninguna directriz.
- El nuevo brazo se origina en el quiebre existente; solo eliges dónde va la punta de flecha.
- No hay límite en el número de brazos que puede tener una multireferencia.

## Comandos relacionados

| Comando | Qué hace |
|---------|-------------|
| [Leader](../leader/) | Crear una nueva multireferencia desde cero |
| [LeaderRemove](../leader-remove/) | Eliminar un brazo de una multireferencia que tiene dos o más |
