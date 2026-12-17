---
title: "Kommandoen Målstil — opprett og administrer navngitte målstiler"
description: "Opprett CAD-målstiler for piler, hjelpelinjer, sentermarkeringer, tekst, presisjon, justering og DXF DIMSTYLE."
keywords: [DimensionStyle, DIMSTYLE, CAD, DXF, KulmanLab]
group: style
order: 8
---

# Målstil

Kommandoen `Målstil` åpner en dialog for å opprette, redigere, forhåndsvise og velge navngitte målstiler. Hvert nytt lineært, justert, radius-, diameter- eller vinkelmål kopierer *gjeldende* stil når det opprettes. Eksisterende mål er ikke direkte koblet til stilen.

## Åpne målstildialogen

- Skriv `Målstil` i terminalen, **eller**
- Klikk på paneletiketten **Merknader** for å åpne innstillingene, og deretter på knappen **Målstil**.

Listen til venstre inneholder alle synlige målstiler. Et hakemerke viser gjeldende stil. Klikk på en stil for å redigere den; bruk blyanten ved navnet for å gi den nytt navn.

## Linjer og piler

| Felt | Hva det styrer |
|---|---|
| Pil 1 / Pil 2 | De to pilspissymbolene. De kan velges hver for seg. |
| Pilstørrelse | Pilspissens størrelse i tegneenheter. |
| Avstand for hjelpelinjer | Gapet mellom den målte geometrien og starten på hver hjelpelinje. |
| Forlengelse av hjelpelinjer | Hvor langt hver hjelpelinje fortsetter forbi mållinjen. |
| Sentrumsmerke / Størrelse på sentrumsmerke | `Ingen`, et sentralt `Merke` eller senter`Linjer` for radius- og diametermål, pluss størrelsen. |

## Tekst

| Felt | Hva det styrer |
|---|---|
| Tekststil | Engangs hurtigutfylling av Skrifttype, Teksthøyde, Fet, Kursiv og Tekstramme fra en navngitt [TextStyle](../text-style/). |
| Skrifttype / Teksthøyde | Skrifttype og etiketthøyde for nye mål. |
| Fet / Kursiv / Tekstramme | Formatering av etiketten og en valgfri rektangulær ramme. |
| Tekstavstand | Mellomrommet mellom mållinjen og etiketten. |
| Tekstjustering | Én av ni posisjoner rundt mållinjen. |
| Tekst justert | Roterer etiketten med mållinjen i stedet for å holde den vannrett. |
| Enhetsformat | Hvordan lengder skrives: Scientific, Decimal, Engineering, Architectural, Fractional eller System. |
| Presisjon | Presisjon for lineære, justerte, radius- og diameterverdier, lest slik lengdeformatet skriver den. |
| Vinkelenhetsformat | Hvordan vinkler skrives: Decimal Degrees, Deg/Min/Sec, Gradians eller Radians. |
| Vinkelpresisjon | Presisjon for vinkelverdier, lest slik vinkelformatet skriver den. |

Tekststil er en hurtigutfylling, ikke en direkte kobling. Å endre et kopiert felt endrer ikke kildetekststilen, og senere endringer i tekststilen oppdaterer ikke målstilen.

Forhåndsvisningen bruker de samme gjengiverne som lerretet. Bytt mellom lineære, radius-, diameter- og vinkeleksempler for å kontrollere piler, sentrumsmerker, tekstplassering, presisjon og rammer før du lagrer.

## Opprette, gi nytt navn til og slette stiler

- **Dupliser** kopierer den valgte stilen under neste ledige navn (`DimStyle1`, `DimStyle2`, …).
- Bruk blyanten i stilraden for å gi nytt navn. `Standard` kan ikke få nytt navn.
- **Slett** fjerner den valgte stilen bare når den verken er `Standard` eller gjeldende stil.

Navn kan ikke være tomme, må være unike også blant skjulte stiler, og gyldige for DXF. Navn som inneholder `` < > / \ " : ; ? * | , = ` `` avvises, og **OK** forblir deaktivert til hver synlig stil har et gyldig navn.

Annotative stiler importert fra DXF skjules fordi annotativ skalering ikke gjengis ennå. Postene blir værende i tegningen og bevares ved eksport.

## Angi gjeldende stil

**Angi som gjeldende** gjør den valgte stilen til standard for fremtidige mål. Nedtrekkslisten ved siden av **Målstil** i innstillingene for panelet Merknader gir samme valg uten å åpne dialogen.

En målstil kopieres når målet opprettes. Eksisterende mål endres ikke når kildestilen redigeres, får nytt navn eller slettes. [Dimension Continue](../dim-continue/) kopierer i stedet det meste av utseendet fra basismålet.

## Lagre endringer

Det finnes ingen avbryt: endringer lagres mens du arbeider — når du bytter stil, dupliserer, sletter, angir gjeldende stil eller lukker dialogen. **OK**, **✕**-knappen, klikk på bakgrunnen og `Escape` lukker den og beholder endringene. Ingenting lagres så lenge et stilnavn er ugyldig, så rett det før du lukker.

## DXF-kompatibilitet

KulmanLab importerer og eksporterer navngitte `DIMSTYLE`-tabellposter, inkludert separate pilspisser, pilstørrelse, avstand og forlengelse for hjelpelinjer, teksthøyde og -avstand, tekstfeste og -justering, lineært og vinkelenhetsformat og presisjon, type og størrelse på sentrumsmerke, rammer, tekststilreferanser og det annotative flagget. `DSTYLE`-overstyringer per entitet går foran den navngitte stilen når en DXF importeres. Skrifttype, fet og kursiv er ikke `DIMSTYLE`-felt: de kommer tilbake bare gjennom en referert tekststil, annen enn `Standard`, som samsvarer med dem.

Ved eksport bruker refererte `STYLE`-poster variabel høyde (`40 = 0`) og beholder sist brukte høyde i gruppe `42`. Dette hindrer at en fast tekststilhøyde overstyrer målstilens egen teksthøyde i andre CAD-programmer.

## Relaterte kommandoer

- [Dimension Linear](../dim-linear/)
- [Dimension Aligned](../dim-aligned/)
- [Dimension Continue](../dim-continue/)
- [Dimension Radius](../dim-radius/)
- [Dimension Diameter](../dim-diameter/)
- [Dimension Angular](../dim-angular/)
- [TextStyle](../text-style/)
