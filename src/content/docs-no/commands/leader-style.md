---
title: Kommandoen Ledelinjestil — Administrer ledelinjestiler
description: Opprett CAD-ledestiler med pilspiss, tekstfeste, avstand, rotasjon, skrifttype, høyde og tekstramme.
keywords: [ledelinjestil CAD, multileader-stil, MLEADERSTYLE, pilspiss CAD, tekstfeste, DXF-stil, kulmanlab]
group: style
order: 7
---

# LeaderStyle

Kommandoen `Ledelinjestil` åpner en dialog for å opprette, redigere og velge navngitte ledelinjestiler. Hver ny [Henvisning](../leader/) kopierer henvisnings- og tekstinnstillingene fra *gjeldende* stil når den opprettes.

## Åpne dialogen for ledelinjestil

- Skriv `Ledelinjestil` i terminalen, **eller**
- Klikk på paneletiketten **Merknader** for å åpne innstillingene, og deretter på knappen **Ledelinjestil**.

Listen til venstre inneholder alle synlige stiler. Et hakemerke viser gjeldende stil. Klikk på en stil for å redigere den; bruk blyanten ved navnet for å gi den nytt navn.

## Innstillinger for henvisningen

| Felt | Hva det styrer |
|---|---|
| Tekstfeste | Hvor anslaget møter etiketten: Topp, Midt, Bunn eller Understreking |
| Pilspiss | Symbolet ytterst på hver arm, valgt fra den visuelle velgeren |
| Pilstørrelse | Pilspissens størrelse i tegneenheter |
| Avstand til anslag | Mellomrommet mellom anslagets endepunkt og teksten |
| Tekstrotasjon | Etikettens rotasjon i grader; å tømme feltet nullstiller den til `0` |

## Tekstinnstillinger

| Felt | Hva det styrer |
|---|---|
| Tekststil | Hurtigutfyller Skrifttype, Teksthøyde, Fet og Kursiv fra en navngitt [TextStyle](../text-style/) |
| Skrifttype | Skrifttype for den nye henvisningens etikett |
| Teksthøyde | Etiketthøyde i tegneenheter |
| Fet / Kursiv | Uavhengige standardformater |
| Tekstramme | Tegner en rektangulær ramme rundt etiketten |

Tekststil er en engangs hurtigutfylling, ikke en direkte kobling. Å redigere en kopiert verdi endrer ikke kildetekststilen, og senere endringer i den tekststilen oppdaterer ikke ledelinjestilen.

Forhåndsvisningen bruker samme multileader-gjengiver som lerretet og oppdateres umiddelbart. Zoomverdien viser skalaen som brukes for å få hele pilen, anslaget og teksten inn i forhåndsvisningen.

## Opprette, gi nytt navn til og slette stiler

- **Dupliser** kopierer den valgte stilen under neste ledige navn (`Leader1`, `Leader2`, …).
- Bruk blyanten i stilraden for å gi nytt navn. `Standard` kan ikke få nytt navn.
- **Slett** fjerner den valgte stilen bare når den verken er `Standard` eller gjeldende stil.

Navn kan ikke være tomme, må være unike også blant skjulte stiler, og gyldige for DXF. Navn som inneholder `` < > / \ " : ; ? * | , = ` `` avvises, og **OK** forblir deaktivert til hver synlig stil har et gyldig navn.

Annotative stiler importert fra DXF skjules foreløpig fordi annotativ skalering ikke gjengis ennå. Postene blir værende i tegningen og bevares.

## Angi gjeldende stil

**Angi som gjeldende** gjør den valgte stilen til standard for fremtidige henvisninger. Nedtrekkslisten ved siden av **Ledelinjestil** i innstillingene for panelet Merknader gir samme valg uten å åpne dialogen.

En ledelinjestil kopieres når henvisningen opprettes. Eksisterende henvisninger er ikke direkte koblet og endres ikke når en stil redigeres, får nytt navn eller slettes.

## Lagre endringer

Det finnes ingen avbryt: endringer lagres mens du arbeider — når du bytter stil, dupliserer, sletter, angir gjeldende stil eller lukker dialogen. **OK**, **✕**-knappen, klikk på bakgrunnen og `Escape` lukker den og beholder endringene. Ingenting lagres så lenge et stilnavn er ugyldig, så rett det før du lukker.

| Tast | Handling |
|---|---|
| `↑` / `↓` | Flytt gjennom stillisten når fokus ikke er i et inndatafelt |
| `Escape` | Lukk dialogen og behold endringene |

## DXF-kompatibilitet

KulmanLab importerer og eksporterer `MLEADERSTYLE`-poster. Navn, pilspiss, pilstørrelse, avstand til anslag, teksthøyde, tekstfeste, ramme og det annotative flagget bevares som felt i den navngitte stilen. Ved eksport peker gruppe `342` til TextStyle-en der skrifttype, fet, kursiv og høyde samsvarer med LeaderStyle-en, med `Standard` når ingen stil passer. Denne DXF-referansen gjør ikke hurtigutfyllingen i appen til en direkte kobling. Tekstrotasjon lagres ikke i stilposten. Den ene innstillingen Tekstfeste skrives til både venstre og høyre festefelt, slik at den forblir riktig når en henvisning bytter side.

## Relaterte kommandoer

| Kommando | Hva den gjør |
|---|---|
| [Leader](../leader/) | Tegner en multileader med gjeldende ledelinjestil |
| [LeaderAdd](../leader-add/) | Legger til en pilarm på en eksisterende henvisning |
| [LeaderRemove](../leader-remove/) | Fjerner en arm fra en henvisning med flere armer |
| [TextStyle](../text-style/) | Leverer tekstinnstillinger gjennom hurtigutfyllingsvelgeren |
