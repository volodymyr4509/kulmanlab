---
title: "Dimension Diameter — Anotar Diámetros de Círculos y Arcos"
description: "El comando Dimension Diameter coloca una cota de diámetro (con prefijo del símbolo de diámetro) a través de un arco o círculo pasando por el centro. Mueve el cursor para rotar la línea de cota a cualquier ángulo. Exportación completa a DXF como entidades DIMENSION de tipo diámetro."
keywords: [cota de diámetro CAD, dimdiameter, anotar diámetro de círculo, cota de diámetro de arco, símbolo de diámetro CAD, kulmanlab]
group: markup
order: 8
---

# Dimension Diameter

El comando `CotaDeDiámetro` (atajo `ddi`) coloca una cota de diámetro en un arco o círculo. Con el cursor dentro del círculo, la línea de cota abarca el diámetro completo — pasando por el centro entre dos puntos diametralmente opuestos del arco. Con el cursor fuera, se convierte en una directriz desde el punto más cercano del arco hasta la etiqueta. La etiqueta es `⌀<valor>`. Para anotar solo el radio desde el centro hasta un borde, usa [Dimension Radius](../dim-radius/).

## Anatomía de una cota de diámetro

```
  ●──────────── ⌀10.00 ─────────────●
  (punto del arco lejano)              (punto del arco cercano / lado del texto)
```

- **Línea de cota** — con la etiqueta dentro, abarca el diámetro completo con puntas de flecha en ambos puntos del arco; con la etiqueta fuera, es una directriz con una sola punta de flecha en el punto más cercano del arco.
- **Punto del arco cercano** — el punto de la circunferencia en el lado del cursor (donde se coloca la etiqueta de texto).
- **Punto del arco lejano** — el punto diametralmente opuesto.
- **Etiqueta** — `⌀` seguido del valor del diámetro.

## Colocar una cota de diámetro

1. Escribe `CotaDeDiámetro` (o `ddi`) en el terminal o haz clic en el botón **Dimension Diameter** de la barra de herramientas.
2. **Haz clic en un arco o círculo** para seleccionarlo.
3. **Mueve el cursor** para rotar la línea de cota al ángulo deseado.
4. **Haz clic** para colocar la cota.

Solo se pueden seleccionar entidades **Arc** y **Circle**.

## Referencia de teclado

| Tecla | Acción |
|-------|--------|
| `Escape` | Cancelar |

## Dimension Diameter vs Dimension Radius

| | Dimension Diameter | Dimension Radius |
|---|-------------------|-----------------|
| Mide | Diámetro completo (2 × radio) | Radio (centro al borde) |
| Línea de cota | Borde → borde pasando por el centro, o una directriz desde el arco cuando la etiqueta está fuera | Directriz radial desde el arco hasta la etiqueta |
| Prefijo de etiqueta | `⌀` | `R` |
| Puntas de flecha | Dos con la etiqueta dentro, una con la etiqueta fuera | Una (en el punto del arco) |
| Mejor para | Dimensiones de agujeros o ejes circulares completos | Anotar un lado de un elemento curvo |

## Editar la etiqueta — simple mode

**Haz doble clic** en una cota de diámetro colocada para abrir el editor de texto en **simple** mode. El editor se precarga con el valor renderizado actual (p. ej. `⌀10.00`) para que puedas posicionar el cursor y editarlo directamente.

| Feature | Comportamiento |
|---------|---------------|
| Bold / Italic / Font / Height | Se aplica a la **etiqueta completa** a la vez |
| Formato por carácter | No compatible |
| `Enter` | Confirma el valor y cierra el editor |
| Multilínea | No compatible |

Consulta [Editor de Texto — simple mode](../../interface/text-editor/#simple-mode) para la referencia completa.

## DXF — entidad DIMENSION de tipo diámetro

Las cotas de diámetro se guardan como entidades `DIMENSION` con geometría de tipo diámetro, almacenando ambas posiciones de los puntos del arco y el valor del diámetro medido (2 × radio). Todas las propiedades se exportan sin pérdida.


## Formato de unidades y precisión

La propiedad **Unit Format** de la ventana de propiedades elige cómo se escribe la medida: Scientific, Decimal (predeterminado), Engineering, Architectural, Fractional o System, que sigue el estilo numérico de tu sistema. **Precision** muestra sus opciones como las escribe el formato elegido — por ejemplo, fracciones de pulgada en Architectural y Fractional. Se lee el formato de unidades propio de un DXF y las cotas nuevas toman ambos ajustes del [DimensionStyle](../dimension-style/) actual. Las fracciones se escriben en una sola línea, no apiladas.

## Estilo de cota

Las cotas nuevas copian el [estilo de cota](../dimension-style/) actual, incluidas flechas, líneas de referencia, texto, precisión, alineación, separación y marco. Los valores se copian al crear, por lo que cambios posteriores del estilo no alteran cotas existentes.
