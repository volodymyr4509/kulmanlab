---
title: Příkaz Dimension Radius — kótování poloměrů oblouků a kružnic
description: Příkaz Dimension Radius umístí na oblouk nebo kružnici poloměrovou kótu s předponou R. Klikněte na objekt a poté pohybem kurzoru natočte kótovací čáru od středu k obvodu. Plná výměna dat s DXF jako objekty DIMENSION poloměru.
keywords: [CAD kóta poloměru, dimradius, kótování poloměru kružnice, kóta poloměru oblouku, kóta s předponou R, kulmanlab]
group: markup
order: 7
---

# Dimension Radius

Příkaz `DimensionRadius` (alias `dra`) umístí kótu poloměru na oblouk nebo kružnici. Šipka leží na obvodu ve směru kurzoru od středu a radiální odkaz ji spojuje s popisem uvnitř nebo vně kružnice. Popis zní `R<hodnota>`. Chcete-li místo toho kótovat celý průměr, použijte [Dimension Diameter](../dim-diameter/).

## Anatomie kóty poloměru

```
  ● (střed)
   \
    \  R5.00
     \
      ●────── text (strana kurzoru)
   (bod na oblouku)
```

- **Kótovací čára** — odkaz v radiálním směru od šipky na oblouku ke kurzoru, s krátkým vodorovným ramenem nesoucím popis.
- **Popisek** — `R` následované hodnotou poloměru.

## Umístění kóty poloměru

1. Napište `DimensionRadius` (nebo `dra`) do terminálu nebo klikněte na tlačítko **Dimension Radius** v panelu nástrojů.
2. **Kliknutím na oblouk nebo kružnici** ji vyberte.
3. **Přesuňte kurzor** a natočte kótovací čáru — bod na oblouku sleduje směr kurzoru od středu.
4. **Kliknutím** kótu umístěte.

Vybrat lze pouze objekty **Arc** a **Circle**. Kliknutí na jiný typ objektu nic neudělá.

## Přehled kláves

| Klávesa | Akce |
|---------|------|
| `Escape` | Zruší |

## Dimension Radius vs Dimension Diameter

| | Dimension Radius | Dimension Diameter |
|---|-----------------|-------------------|
| Měří | Poloměr (od středu k okraji) | Průměr (od okraje k okraji přes střed) |
| Kótovací čára | Radiální odkaz od oblouku k popisu | Přes kružnici středem, nebo odkaz od oblouku, je-li popis vně |
| Předpona popisku | `R` | `⌀` |
| Šipky | Jedna (v bodě na oblouku) | Dvě s popisem uvnitř, jedna s popisem vně |
| Nejvhodnější pro | Kótování jedné strany zakřiveného prvku | Kótování celých kruhových rozměrů |

## Úprava popisku — jednoduchý režim

**Dvojitým kliknutím** na umístěnou kótu poloměru otevřete textový editor v **jednoduchém** režimu. Editor je předvyplněn aktuální vykreslenou hodnotou (např. `R5.00`), takže kurzor umístíte a hodnotu upravíte přímo.

| Funkce | Chování |
|--------|---------|
| Bold / Italic / Font / Height | Použijí se na **celý** popisek najednou |
| Formátování jednotlivých znaků | Nepodporováno |
| `Enter` | Potvrdí hodnotu a zavře editor |
| Víceřádkový text | Nepodporováno |

Úplný přehled najdete v [Textový editor — jednoduchý režim](../../interface/text-editor/#jednoduchý-režim).

## DXF — objekt DIMENSION poloměru

Kóty poloměru se ukládají jako objekty `DIMENSION` s geometrií typu poloměr, přičemž se ukládají souřadnice středu, poloha bodu na oblouku a naměřená hodnota poloměru. Všechny vlastnosti se přenášejí beze ztráty.


## Formát jednotek a přesnost

Vlastnost **Unit Format** v okně vlastností určuje, jak se hodnota zapisuje: Scientific, Decimal (výchozí), Engineering, Architectural, Fractional nebo System, který se řídí číselným stylem vašeho systému. **Precision** nabízí své volby tak, jak je zvolený formát zapisuje — například zlomky palce u Architectural a Fractional. Formát jednotek ze souboru DXF se načte a nové kóty přebírají obě nastavení z aktuálního [DimensionStyle](../dimension-style/). Zlomky se zapisují na jeden řádek, ne skládané.

## Kótovací styl

Nové kóty kopírují aktuální [kótovací styl](../dimension-style/), včetně šipek, vynášecích čar, textu, přesnosti, zarovnání, mezery a rámečku. Hodnoty se kopírují při vytvoření; pozdější změny stylu nemění existující kóty.
