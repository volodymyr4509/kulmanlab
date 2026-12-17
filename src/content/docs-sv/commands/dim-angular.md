---
title: Dimension Angular — Mät vinklar mellan linjer, bågar och cirklar
description: DimensionAngular-kommandot placerar en vinkelmåttannotation på linjer, bågar eller cirklar. Stödjer tvålinjevinkel, bågspann och cirkelsektorlägen.
keywords: [vinkelmått CAD, vinkelmått, mät vinkel mellan linjer, DimensionAngular, bågmått, vinkelannotation, CAD vinkelmarkering, kulmanlab vinkelmått]
group: markup
order: 9
---

# Dimension Angular

`MåttVinkel`-kommandot placerar en **vinkelmått**-bågannotation på ritningen. Det mäter och märker vinkeln mellan två linjer, spannet av en båge eller en sektor av en cirkel.

## Hur man aktiverar

Klicka på **Dimension Angular**-knappen i verktygsfältet i Anteckningar-panelen, eller skriv `MåttVinkel` (eller `dan`) i terminalen.

## Tre inmatningslägen

Det första klicket avgör vilket läge som används:

### Två linjer

1. **Klicka på den första linjen.** Markörens position avgör vilken sida av linjen som används.
2. **Klicka på den andra linjen.** De två linjerna måste skära varandra (skärningen beräknas automatiskt; den behöver inte vara synlig på skärmen).
3. **Klicka för att placera** måttbågen. Flytta markören för att välja radien och vilken vinkelsektor som märks — annotationen följer markören till vilken sida av hörnpunkten du än befinner dig på.

Parallella linjer kan inte bilda ett vinkelmått; kommandot ignorerar det andra klicket om linjerna inte skär varandra.

### Båge

1. **Klicka på en båge.** Måttet skapas omedelbart från bågens startvinkel till dess slutvinkel, med bågens centrum som hörnpunkt.
2. **Klicka för att placera** måttbågen vid önskad radie.

### Cirkel

1. **Klicka på en cirkel.** Den första vinkeländpunkten fäster mot den närmaste punkten på cirkeln.
2. **Klicka på en andra punkt** på cirkeln för att definiera den andra vinkeländpunkten.
3. **Klicka för att placera** måttbågen.

## Tangentbordsreferens

| Tangent | Åtgärd |
|-----|--------|
| `Escape` | Avbryt kommandot |

## Beteendedetaljer

- Måttbågen ritas alltid på den sida av hörnpunkten där du placerar den — flytta markören över hörnpunkten för att växla till den supplementära vinkeln.
- Den uppmätta vinkeln skrivs i aktuell stils vinkelenhetsformat (decimalgrader som standard) och uppdateras live medan du flyttar markören under placeringen.
- Den resulterande annotationen är en fullständig `MåttVinkel`-entitet lagrad på det aktuella lagret. Dess utseendeegenskaper (pilstorlek, texthöjd, hjälplinjelängd) kan justeras i Properties-panelen.
- Vinkelmått exporteras till både JSON och DXF, och skrivs i DXF som vanliga `DIMENSION`-objekt.

## Redigera etiketten — enkelt läge

**Dubbelklicka** på ett placerat vinkelmått för att öppna textredigeraren i **enkelt** läge. Redigeraren är förifylld med det aktuella visade värdet så att du kan placera markören och redigera det direkt.

| Funktion | Beteende |
|---------|-----------|
| Fet / Kursiv / Typsnitt / Höjd | Tillämpas på **hela** etiketten samtidigt |
| Teckenspecifik formatering | Stöds inte |
| `Enter` | Bekräftar värdet och stänger redigeraren |
| Flera rader | Stöds inte |

Se [Textredigerare — enkelt läge](../../interface/text-editor/#simple-mode) för fullständig referens.

## Relaterade kommandon

- [Dimension Linear](../dim-linear/) — horisontellt eller vertikalt mått
- [Dimension Aligned](../dim-aligned/) — mått inriktat mot två punkter
- [Dimension Radius](../dim-radius/) — radiemått för bågar och cirklar
- [Dimension Diameter](../dim-diameter/) — diametermått för cirklar


## Enhetsformat och precision

Egenskapen **Unit Format** väljer hur vinkeln skrivs: Decimal Degrees (standard), Deg/Min/Sec, Gradians eller Radians. **Precision** följer formatet; för Deg/Min/Sec visar den bara de precisioner som läses olika. **Ext Line Offset** anger avståndet i början av varje hjälplinje och hämtas från [DimensionStyle](../dimension-style/) när måttsättningen ritas.

## Måttstil

Nya mått kopierar aktuell [måttstil](../dimension-style/) med pilar, hjälplinjer, text, precision, justering, mellanrum och ram. Värdena kopieras när måttet skapas; senare stiländringar påverkar inte befintliga mått.
