---
title: Comando Dimension Radius — Anotar Radios de Arcos y Círculos
description: El comando Dimension Radius coloca una cota radial con prefijo R en un arco o círculo. Haz clic en la entidad, luego mueve el cursor para orientar la línea de cota desde el centro hasta la circunferencia. Exportación completa a DXF como entidades DIMENSION de tipo radio.
keywords: [cota de radio CAD, dimradius, anotar radio de círculo, cota de radio de arco, cota con prefijo R, kulmanlab]
group: markup
order: 7
---

# Dimension Radius

El comando `CotaDeRadio` (atajo `dra`) coloca una cota de radio en un arco o círculo. La punta de flecha se sitúa en la circunferencia, en la dirección del cursor desde el centro, y una directriz radial la une con la etiqueta, dentro o fuera del círculo. La etiqueta es `R<valor>`. Para acotar un diámetro completo, usa [Dimension Diameter](../dim-diameter/).

## Anatomía de una cota de radio

```
  ● (centro)
   \
    \  R5.00
     \
      ●────── texto (lado del cursor)
   (punto del arco)
```

- **Línea de cota** — una directriz en dirección radial, desde la punta de flecha en el arco hasta el cursor, con un pequeño tramo horizontal que lleva la etiqueta.
- **Etiqueta** — `R` seguido del valor del radio.

## Colocar una cota de radio

1. Escribe `CotaDeRadio` (o `dra`) en el terminal o haz clic en el botón **Dimension Radius** de la barra de herramientas.
2. **Haz clic en un arco o círculo** para seleccionarlo.
3. **Mueve el cursor** para orientar la línea de cota — el punto del arco sigue la dirección del cursor desde el centro.
4. **Haz clic** para colocar la cota.

Solo se pueden seleccionar entidades **Arc** y **Circle**. Hacer clic en cualquier otro tipo de entidad no hace nada.

## Referencia de teclado

| Tecla | Acción |
|-------|--------|
| `Escape` | Cancelar |

## Dimension Radius vs Dimension Diameter

| | Dimension Radius | Dimension Diameter |
|---|-----------------|-------------------|
| Mide | Radio (centro al borde) | Diámetro (borde a borde pasando por el centro) |
| Línea de cota | Directriz radial desde el arco hasta la etiqueta | A través del círculo pasando por el centro, o una directriz desde el arco cuando la etiqueta está fuera |
| Prefijo de etiqueta | `R` | `⌀` |
| Puntas de flecha | Una (en el punto del arco) | Dos con la etiqueta dentro, una con la etiqueta fuera |
| Mejor para | Anotar un lado de un elemento curvo | Anotar dimensiones circulares completas |

## Editar la etiqueta — simple mode

**Haz doble clic** en una cota de radio colocada para abrir el editor de texto en **simple** mode. El editor se precarga con el valor renderizado actual (p. ej. `R5.00`) para que puedas posicionar el cursor y editarlo directamente.

| Feature | Comportamiento |
|---------|---------------|
| Bold / Italic / Font / Height | Se aplica a la **etiqueta completa** a la vez |
| Formato por carácter | No compatible |
| `Enter` | Confirma el valor y cierra el editor |
| Multilínea | No compatible |

Consulta [Editor de Texto — simple mode](../../interface/text-editor/#simple-mode) para la referencia completa.

## DXF — entidad DIMENSION de tipo radio

Las cotas de radio se guardan como entidades `DIMENSION` con geometría de tipo radio, almacenando las coordenadas del centro, la posición del punto del arco y el valor del radio medido. Todas las propiedades se exportan sin pérdida.


## Formato de unidades y precisión

La propiedad **Unit Format** de la ventana de propiedades elige cómo se escribe la medida: Scientific, Decimal (predeterminado), Engineering, Architectural, Fractional o System, que sigue el estilo numérico de tu sistema. **Precision** muestra sus opciones como las escribe el formato elegido — por ejemplo, fracciones de pulgada en Architectural y Fractional. Se lee el formato de unidades propio de un DXF y las cotas nuevas toman ambos ajustes del [DimensionStyle](../dimension-style/) actual. Las fracciones se escriben en una sola línea, no apiladas.

## Estilo de cota

Las cotas nuevas copian el [estilo de cota](../dimension-style/) actual, incluidas flechas, líneas de referencia, texto, precisión, alineación, separación y marco. Los valores se copian al crear, por lo que cambios posteriores del estilo no alteran cotas existentes.
