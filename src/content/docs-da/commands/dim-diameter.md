---
title: "Dimension Diameter — Angiv Fulde Cirkel- og Buediametre"
description: "Dimension Diameter-kommandoen placerer et diametermål (med diametersymbolet som præfiks) over en bue eller cirkel gennem centrum. Flyt markøren for at rotere mållinjen til en hvilken som helst vinkel. Fuld DXF-rundtur som DIMENSION diameter-entiteter."
keywords: [CAD diametermål, dimdiameter, angiv cirkeldiameter, buediametermål, diametersymbol CAD, kulmanlab]
group: markup
order: 8
---

# Dimension Diameter

Kommandoen `MålDiameter` (alias `ddi`) placerer et diametermål på en bue eller cirkel. Med markøren inde i cirklen spænder mållinjen over hele diameteren — gennem centrum mellem to diametralt modsatte buepunkter. Med markøren udenfor bliver den en henvisningslinje fra det nære buepunkt til etiketten. Etiketten lyder `⌀<værdi>`. For kun at angive radius fra centrum til én kant, brug [Dimension Radius](../dim-radius/).

## Anatomien af et diametermål

```
  ●──────────── ⌀10.00 ─────────────●
  (fjernt buepunkt)              (nært buepunkt / tekstside)
```

- **Mållinje** — med etiketten indenfor spænder den over hele diameteren med pilespidser ved begge buepunkter; med etiketten udenfor er den en henvisningslinje med én pilespids ved det nære buepunkt.
- **Nært buepunkt** — omkredspunktet på markørsiden (hvor tekstetiketten sidder).
- **Fjernt buepunkt** — det diametralt modsatte punkt.
- **Etiket** — `⌀` efterfulgt af diameterværdien.

## Placere et diametermål

1. Skriv `MålDiameter` (eller `ddi`) i terminalen eller klik på **Dimension Diameter**-knappen i værktøjslinjen.
2. **Klik en bue eller cirkel** for at vælge den.
3. **Flyt markøren** for at rotere mållinjen til den ønskede vinkel.
4. **Klik** for at placere målet.

Kun **Arc**- og **Circle**-entiteter kan markeres.

## Tastaturreference

| Tast | Handling |
|-----|--------|
| `Escape` | Annullér |

## Dimension Diameter vs Dimension Radius

| | Dimension Diameter | Dimension Radius |
|---|-------------------|-----------------|
| Måler | Fuld diameter (2 × radius) | Radius (centrum til kant) |
| Mållinje | Kant → kant gennem centrum, eller en henvisningslinje fra buen, når etiketten er udenfor | Radial henvisningslinje fra buen til etiketten |
| Etiketpræfiks | `⌀` | `R` |
| Pilespidser | To med etiketten indenfor, én med den udenfor | Én (ved buepunktet) |
| Bedst til | Fulde cirkulære hul- eller akselmål | Angivelse af én side af et buet element |

## Redigere etiketten — simpel tilstand

**Dobbeltklik** et placeret diametermål for at åbne teksteditoren i **simpel** tilstand. Editoren er forudfyldt med den aktuelle gengivne værdi (f.eks. `⌀10.00`), så du kan placere markøren og redigere den direkte.

| Funktion | Adfærd |
|---------|-----------|
| Fed / Kursiv / Skrifttype / Højde | Gælder **hele** etiketten på én gang |
| Per-tegn formatering | Understøttes ikke |
| `Enter` | Bekræfter værdien og lukker editoren |
| Flerlinje | Understøttes ikke |

Se [Tekstredigering — simpel tilstand](../../interface/text-editor/#simpel-tilstand) for den fulde reference.

## DXF — DIMENSION diameter-entitet

Diametermål gemmes som `DIMENSION`-entiteter med diametertype-geometri, der gemmer begge buepunktpositioner og den målte diameterværdi (2 × radius). Alle egenskaber overlever en rundtur uden tab.


## Enhedsformat og præcision

Egenskaben **Unit Format** i egenskabsvinduet vælger, hvordan målet skrives: Scientific, Decimal (standard), Engineering, Architectural, Fractional eller System, som følger dit systems talformat. **Precision** viser sine valg, som det valgte format skriver dem — for eksempel brøkdele af en tomme for Architectural og Fractional. En DXF-fils eget enhedsformat læses ind, og nye målsætninger tager begge indstillinger fra den aktuelle [DimensionStyle](../dimension-style/). Brøker skrives på én linje, ikke stablet.

## Målstil

Nye mål kopierer den aktuelle [målstil](../dimension-style/) med pile, hjælpelinjer, tekst, præcision, justering, afstand og ramme. Værdierne kopieres ved oprettelse; senere typografiændringer påvirker ikke eksisterende mål.
