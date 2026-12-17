---
title: Dimension Radius-kommando — Merk Bue- og Sirkelradier
description: Dimension Radius-kommandoen plasserer et R-prefikset radialt mål på en bue eller sirkel. Klikk entiteten, flytt deretter markøren for å orientere mållinjen fra senter til omkrets. Full DXF-rundtur som DIMENSION radius-entiteter.
keywords: [CAD radiusmål, dimradius, merk sirkelradius, buemål radius, R-prefiks mål, kulmanlab]
group: markup
order: 7
---

# Dimension Radius

Kommandoen `DimensionRadius` (alias `dra`) plasserer et radiusmål på en bue eller sirkel. Pilspissen sitter på omkretsen i markørens retning fra senteret, og en radial henvisningslinje forbinder den med teksten, innenfor eller utenfor sirkelen. Teksten lyder `R<verdi>`. For å måle en full diameter i stedet, bruk [Dimension Diameter](../dim-diameter/).

## Anatomien til et radiusmål

```
  ● (senter)
   \
    \  R5.00
     \
      ●────── tekst (markørside)
   (buepunkt)
```

- **Mållinje** — en henvisningslinje i radial retning, fra pilspissen på buen til markøren, med en kort horisontal stubbe som bærer teksten.
- **Etikett** — `R` etterfulgt av radiusverdien.

## Plassere et radiusmål

1. Skriv `DimensionRadius` (eller `dra`) i terminalen eller klikk på **Dimension Radius**-knappen i verktøylinjen.
2. **Klikk en bue eller sirkel** for å velge den.
3. **Flytt markøren** for å orientere mållinjen — buepunktet følger markørens retning fra senteret.
4. **Klikk** for å plassere målet.

Kun **Arc**- og **Circle**-entiteter kan markeres. Å klikke enhver annen entitetstype gjør ingenting.

## Tastaturreferanse

| Tast | Handling |
|-----|--------|
| `Escape` | Avbryt |

## Dimension Radius vs Dimension Diameter

| | Dimension Radius | Dimension Diameter |
|---|-----------------|-------------------|
| Måler | Radius (senter til kant) | Diameter (kant til kant gjennom senteret) |
| Mållinje | Radial henvisningslinje fra buen til teksten | Tvers over sirkelen gjennom senteret, eller en henvisningslinje fra buen når teksten er utenfor |
| Etikettprefiks | `R` | `⌀` |
| Pilspisser | Én (ved buepunktet) | To med teksten innenfor, én med den utenfor |
| Best til | Merking av én side av et buet element | Merking av fulle sirkulære mål |

## Redigere etiketten — enkel modus

**Dobbeltklikk** på et plassert radiusmål for å åpne teksteditoren i **enkel** modus. Editoren er forhåndsutfylt med gjeldende gjengitte verdi (f.eks. `R5.00`), slik at du kan plassere markøren og redigere den direkte.

| Funksjon | Oppførsel |
|---------|-----------|
| Fet / Kursiv / Skrift / Høyde | Gjelder **hele** etiketten samtidig |
| Per-tegn formatering | Støttes ikke |
| `Enter` | Bekrefter verdien og lukker editoren |
| Flerlinje | Støttes ikke |

Se [Tekstredigering — enkel modus](../../interface/text-editor/#enkel-modus) for den fullstendige referansen.

## DXF — DIMENSION radius-entitet

Radiusmål lagres som `DIMENSION`-entiteter med radiustype-geometri, som lagrer senterkoordinatene, buepunktposisjonen og den målte radiusverdien. Alle egenskaper overlever en rundtur uten tap.


## Enhetsformat og presisjon

Egenskapen **Unit Format** i egenskapsvinduet velger hvordan målet skrives: Scientific, Decimal (standard), Engineering, Architectural, Fractional eller System, som følger systemets tallformat. **Precision** viser valgene sine slik det valgte formatet skriver dem — for eksempel brøkdeler av en tomme for Architectural og Fractional. En DXF-fils eget enhetsformat leses inn, og nye målsettinger tar begge innstillingene fra gjeldende [DimensionStyle](../dimension-style/). Brøker skrives på én linje, ikke stablet.

## Målstil

Nye mål kopierer gjeldende [målstil](../dimension-style/) med piler, hjelpelinjer, tekst, presisjon, justering, avstand og ramme. Verdiene kopieres ved opprettelse; senere stilendringer påvirker ikke eksisterende mål.
