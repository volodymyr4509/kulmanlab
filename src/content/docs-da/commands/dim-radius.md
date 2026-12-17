---
title: Dimension Radius-kommando — Angiv Bue- og Cirkelradier
description: Dimension Radius-kommandoen placerer et R-præfikset radialt mål på en bue eller cirkel. Klik entiteten, flyt derefter markøren for at orientere mållinjen fra centrum til omkreds. Fuld DXF-rundtur som DIMENSION radius-entiteter.
keywords: [CAD radiusmål, dimradius, angiv cirkelradius, buemål radius, R-præfiks mål, kulmanlab]
group: markup
order: 7
---

# Dimension Radius

Kommandoen `MålRadius` (alias `dra`) placerer et radiusmål på en bue eller cirkel. Pilespidsen sidder på omkredsen i markørens retning fra centrum, og en radial henvisningslinje forbinder den med etiketten, inden for eller uden for cirklen. Etiketten lyder `R<værdi>`. For at dimensionere en fuld diameter i stedet, brug [Dimension Diameter](../dim-diameter/).

## Anatomien af et radiusmål

```
  ● (centrum)
   \
    \  R5.00
     \
      ●────── tekst (markørside)
   (buepunkt)
```

- **Mållinje** — en henvisningslinje i radial retning fra pilespidsen på buen til markøren med et kort vandret stykke, der bærer etiketten.
- **Etiket** — `R` efterfulgt af radiusværdien.

## Placere et radiusmål

1. Skriv `MålRadius` (eller `dra`) i terminalen eller klik på **Dimension Radius**-knappen i værktøjslinjen.
2. **Klik en bue eller cirkel** for at vælge den.
3. **Flyt markøren** for at orientere mållinjen — buepunktet følger markørens retning fra centrum.
4. **Klik** for at placere målet.

Kun **Arc**- og **Circle**-entiteter kan markeres. At klikke enhver anden entitetstype gør ingenting.

## Tastaturreference

| Tast | Handling |
|-----|--------|
| `Escape` | Annullér |

## Dimension Radius vs Dimension Diameter

| | Dimension Radius | Dimension Diameter |
|---|-----------------|-------------------|
| Måler | Radius (centrum til kant) | Diameter (kant til kant gennem centrum) |
| Mållinje | Radial henvisningslinje fra buen til etiketten | Tværs over cirklen gennem centrum, eller en henvisningslinje fra buen, når etiketten er udenfor |
| Etiketpræfiks | `R` | `⌀` |
| Pilespidser | Én (ved buepunktet) | To med etiketten indenfor, én med den udenfor |
| Bedst til | Angivelse af én side af et buet element | Angivelse af fulde cirkulære mål |

## Redigere etiketten — simpel tilstand

**Dobbeltklik** et placeret radiusmål for at åbne teksteditoren i **simpel** tilstand. Editoren er forudfyldt med den aktuelle gengivne værdi (f.eks. `R5.00`), så du kan placere markøren og redigere den direkte.

| Funktion | Adfærd |
|---------|-----------|
| Fed / Kursiv / Skrifttype / Højde | Gælder **hele** etiketten på én gang |
| Per-tegn formatering | Understøttes ikke |
| `Enter` | Bekræfter værdien og lukker editoren |
| Flerlinje | Understøttes ikke |

Se [Tekstredigering — simpel tilstand](../../interface/text-editor/#simpel-tilstand) for den fulde reference.

## DXF — DIMENSION radius-entitet

Radiusmål gemmes som `DIMENSION`-entiteter med radiustype-geometri, der gemmer centerkoordinaterne, buepunktpositionen og den målte radiusværdi. Alle egenskaber overlever en rundtur uden tab.


## Enhedsformat og præcision

Egenskaben **Unit Format** i egenskabsvinduet vælger, hvordan målet skrives: Scientific, Decimal (standard), Engineering, Architectural, Fractional eller System, som følger dit systems talformat. **Precision** viser sine valg, som det valgte format skriver dem — for eksempel brøkdele af en tomme for Architectural og Fractional. En DXF-fils eget enhedsformat læses ind, og nye målsætninger tager begge indstillinger fra den aktuelle [DimensionStyle](../dimension-style/). Brøker skrives på én linje, ikke stablet.

## Målstil

Nye mål kopierer den aktuelle [målstil](../dimension-style/) med pile, hjælpelinjer, tekst, præcision, justering, afstand og ramme. Værdierne kopieres ved oprettelse; senere typografiændringer påvirker ikke eksisterende mål.
