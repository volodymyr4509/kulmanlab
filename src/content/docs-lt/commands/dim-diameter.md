---
title: "Dimension Diameter — pilnų apskritimų ir lankų skersmens žymėjimas"
description: "Dimension Diameter komanda deda skersmens matmenį (su skersmens simbolio priešdėliu) per lanką ar apskritimą per centrą. Judinkite žymeklį, kad matmens liniją pasuktumėte bet kokiu kampu. Pilnas DXF keitimasis kaip skersmens DIMENSION objektai."
keywords: [CAD skersmens matmuo, dimdiameter, apskritimo skersmens žymėjimas, lanko skersmens matmuo, skersmens simbolis CAD, kulmanlab]
group: markup
order: 8
---

# Dimension Diameter

Komanda `DimensionDiameter` (trumpinys `ddi`) deda skersmens matmenį ant lanko ar apskritimo. Kai žymeklis apskritimo viduje, matmens linija apima visą skersmenį — eina per centrą tarp dviejų priešingų lanko taškų. Kai žymeklis išorėje, ji tampa išnaša nuo artimojo lanko taško iki užrašo. Užrašas yra `⌀<reikšmė>`. Jei norite pažymėti tik spindulį nuo centro iki vieno krašto, naudokite [Dimension Radius](../dim-radius/).

## Skersmens matmens anatomija

```
  ●──────────── ⌀10.00 ─────────────●
  (tolimasis lanko taškas)   (artimasis lanko taškas / teksto pusė)
```

- **Matmens linija** — kai užrašas viduje, apima visą skersmenį su rodyklėmis abiejuose lanko taškuose; kai užrašas išorėje, išnaša su viena rodykle artimajame lanko taške.
- **Artimasis lanko taškas** — taškas ant perimetro žymeklio pusėje (kur sėdi teksto užrašas).
- **Tolimasis lanko taškas** — diametraliai priešingas taškas.
- **Užrašas** — `⌀`, po kurio eina skersmens reikšmė.

## Skersmens matmens padėjimas

1. Terminale įveskite `DimensionDiameter` (arba `ddi`) arba spustelėkite įrankių juostos mygtuką **Dimension Diameter**.
2. **Spustelėkite lanką ar apskritimą**, kad jį pasirinktumėte.
3. **Perkelkite žymeklį**, kad matmens liniją pasuktumėte norimu kampu.
4. **Spustelėkite**, kad padėtumėte matmenį.

Galima pasirinkti tik **Arc** ir **Circle** objektus.

## Klavišų nuoroda

| Klavišas | Veiksmas |
|----------|----------|
| `Escape` | Atšaukia |

## Dimension Diameter ir Dimension Radius

| | Dimension Diameter | Dimension Radius |
|---|-------------------|-----------------|
| Matuoja | Visą skersmenį (2 × spindulys) | Spindulį (nuo centro iki krašto) |
| Matmens linija | Kraštas → kraštas per centrą arba išnaša nuo lanko, kai užrašas išorėje | Radialinė išnaša nuo lanko iki užrašo |
| Užrašo priešdėlis | `⌀` | `R` |
| Rodyklės | Dvi, kai užrašas viduje, viena, kai išorėje | Viena (lanko taške) |
| Geriausiai tinka | Pilnų apvalių skylių ar velenų matmenims | Vienos lenkto elemento pusės žymėjimui |

## Užrašo redagavimas — paprastasis režimas

**Dukart spustelėkite** padėtą skersmens matmenį, kad atvertumėte teksto redaktorių **paprastuoju** režimu. Redaktorius iš anksto užpildomas dabartine atvaizduota reikšme (pvz., `⌀10.00`), todėl galite padėti žymeklį ir ją tiesiogiai redaguoti.

| Funkcija | Elgsena |
|----------|---------|
| Bold / Italic / Font / Height | Taikoma **visam** užrašui iš karto |
| Formatavimas pagal simbolius | Nepalaikoma |
| `Enter` | Patvirtina reikšmę ir uždaro redaktorių |
| Daugiaeilis tekstas | Nepalaikoma |

Pilną nuorodą žr. [Teksto redaktorius — paprastasis režimas](../../interface/text-editor/#paprastasis-režimas).

## DXF — skersmens DIMENSION objektas

Skersmens matmenys saugomi kaip `DIMENSION` objektai su skersmens tipo geometrija, išsaugant abi lanko taškų padėtis ir išmatuotą skersmens reikšmę (2 × spindulys). Visos savybės keliauja be praradimų.


## Vienetų formatas ir tikslumas

Savybių lango savybė **Unit Format** parenka, kaip užrašomas matmuo: Scientific, Decimal (numatytasis), Engineering, Architectural, Fractional arba System, kuris seka jūsų sistemos skaičių stilių. **Precision** išvardija savo pasirinkimus taip, kaip juos užrašo pasirinktas formatas — pavyzdžiui, colio trupmenas formatuose Architectural ir Fractional. DXF failo vienetų formatas nuskaitomas, o nauji matmenys abu nustatymus perima iš dabartinio [DimensionStyle](../dimension-style/). Trupmenos rašomos vienoje eilutėje, ne sukrautos.

## Matmenų stilius

Nauji matmenys nukopijuoja dabartinį [matmenų stilių](../dimension-style/), įskaitant rodykles, iškeltines linijas, tekstą, tikslumą, lygiavimą, tarpą ir rėmelį. Reikšmės kopijuojamos kuriant; vėlesni stiliaus pakeitimai esamų matmenų nekeičia.
