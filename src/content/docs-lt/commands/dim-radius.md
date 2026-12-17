---
title: Dimension Radius komanda — lankų ir apskritimų spindulio žymėjimas
description: Dimension Radius komanda deda spindulio matmenį su priešdėliu R ant lanko ar apskritimo. Spustelėkite objektą, tada judinkite žymeklį, kad pasuktumėte matmens liniją nuo centro iki perimetro. Pilnas DXF keitimasis kaip spindulio DIMENSION objektai.
keywords: [CAD spindulio matmuo, dimradius, apskritimo spindulio žymėjimas, lanko spindulio matmuo, matmuo su priešdėliu R, kulmanlab]
group: markup
order: 7
---

# Dimension Radius

Komanda `DimensionRadius` (trumpinys `dra`) deda spindulio matmenį ant lanko ar apskritimo. Rodyklė atsiduria ant perimetro žymeklio kryptimi nuo centro, o radialinė išnaša jungia ją su užrašu apskritimo viduje arba išorėje. Užrašas yra `R<reikšmė>`. Jei vietoj to norite pažymėti visą skersmenį, naudokite [Dimension Diameter](../dim-diameter/).

## Spindulio matmens anatomija

```
  ● (centras)
   \
    \  R5.00
     \
      ●────── tekstas (žymeklio pusė)
   (lanko taškas)
```

- **Matmens linija** — išnaša radialine kryptimi nuo rodyklės ant lanko iki žymeklio, su trumpa horizontalia atkarpa užrašui.
- **Užrašas** — `R`, po kurio eina spindulio reikšmė.

## Spindulio matmens padėjimas

1. Terminale įveskite `DimensionRadius` (arba `dra`) arba spustelėkite įrankių juostos mygtuką **Dimension Radius**.
2. **Spustelėkite lanką ar apskritimą**, kad jį pasirinktumėte.
3. **Perkelkite žymeklį**, kad pasuktumėte matmens liniją — lanko taškas seka žymeklio kryptį nuo centro.
4. **Spustelėkite**, kad padėtumėte matmenį.

Galima pasirinkti tik **Arc** ir **Circle** objektus. Spustelėjimas ant kito tipo objekto nieko nedaro.

## Klavišų nuoroda

| Klavišas | Veiksmas |
|----------|----------|
| `Escape` | Atšaukia |

## Dimension Radius ir Dimension Diameter

| | Dimension Radius | Dimension Diameter |
|---|-----------------|-------------------|
| Matuoja | Spindulį (nuo centro iki krašto) | Skersmenį (nuo krašto iki krašto per centrą) |
| Matmens linija | Radialinė išnaša nuo lanko iki užrašo | Per apskritimą per centrą arba išnaša nuo lanko, kai užrašas išorėje |
| Užrašo priešdėlis | `R` | `⌀` |
| Rodyklės | Viena (lanko taške) | Dvi, kai užrašas viduje, viena, kai išorėje |
| Geriausiai tinka | Vienos lenkto elemento pusės žymėjimui | Pilnų apvalių matmenų žymėjimui |

## Užrašo redagavimas — paprastasis režimas

**Dukart spustelėkite** padėtą spindulio matmenį, kad atvertumėte teksto redaktorių **paprastuoju** režimu. Redaktorius iš anksto užpildomas dabartine atvaizduota reikšme (pvz., `R5.00`), todėl galite padėti žymeklį ir ją tiesiogiai redaguoti.

| Funkcija | Elgsena |
|----------|---------|
| Bold / Italic / Font / Height | Taikoma **visam** užrašui iš karto |
| Formatavimas pagal simbolius | Nepalaikoma |
| `Enter` | Patvirtina reikšmę ir uždaro redaktorių |
| Daugiaeilis tekstas | Nepalaikoma |

Pilną nuorodą žr. [Teksto redaktorius — paprastasis režimas](../../interface/text-editor/#paprastasis-režimas).

## DXF — spindulio DIMENSION objektas

Spindulio matmenys saugomi kaip `DIMENSION` objektai su spindulio tipo geometrija, išsaugant centro koordinates, lanko taško padėtį ir išmatuotą spindulio reikšmę. Visos savybės keliauja be praradimų.


## Vienetų formatas ir tikslumas

Savybių lango savybė **Unit Format** parenka, kaip užrašomas matmuo: Scientific, Decimal (numatytasis), Engineering, Architectural, Fractional arba System, kuris seka jūsų sistemos skaičių stilių. **Precision** išvardija savo pasirinkimus taip, kaip juos užrašo pasirinktas formatas — pavyzdžiui, colio trupmenas formatuose Architectural ir Fractional. DXF failo vienetų formatas nuskaitomas, o nauji matmenys abu nustatymus perima iš dabartinio [DimensionStyle](../dimension-style/). Trupmenos rašomos vienoje eilutėje, ne sukrautos.

## Matmenų stilius

Nauji matmenys nukopijuoja dabartinį [matmenų stilių](../dimension-style/), įskaitant rodykles, iškeltines linijas, tekstą, tikslumą, lygiavimą, tarpą ir rėmelį. Reikšmės kopijuojamos kuriant; vėlesni stiliaus pakeitimai esamų matmenų nekeičia.
