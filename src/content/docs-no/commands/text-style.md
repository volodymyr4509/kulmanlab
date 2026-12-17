---
title: Kommandoen Tekststil — Administrer tekststiler
description: Opprett CAD-tekststiler med skrifttype, høyde, fet, kursiv, linjeavstand, justering og ramme.
keywords: [tekststil CAD, skrifttype CAD, tekstramme, tekstjustering, DXF-stil, kulmanlab]
group: style
order: 6
---

# TextStyle

Kommandoen `Tekststil` åpner en dialog som viser alle navngitte tekststiler i tegningen. Opprett stiler, rediger standardformateringen deres og velg hvilken som er *gjeldende*. Ny [Tekst](../text/) kopierer innstillingene fra gjeldende stil når den opprettes.

## Åpne tekststildialogen

- Skriv `Tekststil` i terminalen, **eller**
- Klikk på paneletiketten **Merknader** for å åpne innstillingene, og deretter på knappen **Tekststil**.

Dialogen åpnes som et flytende vindu: alle stiler til venstre, egenskapene til den valgte til høyre.

## Stillisten

Hver rad viser stilens navn. Et hakemerke viser den *gjeldende* stilen — den ny Tekst bruker.

| Markør | Betydning |
|--------|---------|
| ✓ | Dette er den *gjeldende* stilen — ny Tekst kopierer standardformateringen |

Klikk på en rad for å velge den for redigering; dobbeltklikk for å velge **og** gjøre den gjeldende i ett steg. Bruk blyanten ved et stilnavn for å gi det nytt navn. `Standard` kan ikke få nytt navn.

## Redigere en stil

Med en stil valgt ligger egenskapene til høyre:

| Felt | Hva det styrer |
|-------|-------------------|
| Skrifttype | Skrifttypen, valgt fra samme liste som [FontManager](../font-manager/) håndterer — last opp en egen skrift der, og den vises her også. |
| Høyde | En påkrevd positiv teksthøyde. Nye og eldre stiler med høyde null eller negativ bruker `1`; behandleren godtar verdier større enn `0`. |
| Fet / Kursiv | Slå av og på hver for seg; eksempelboksen over oppdateres straks. |
| Linjeavstand | Multiplikator mellom tekstlinjene. `1` er normal avstand; større verdier sprer linjene mer. |
| Horisontal justering | Standard avsnittsjustering for ny Tekst: Venstre, Midtstilt, Høyre eller Blokkjustert. |
| Ramme | Tegner en rektangulær ramme rundt ny Tekst opprettet med stilen. |

Forhåndsvisningen tegner et pangram på to linjer med samme gjengiver som Tekst på lerretet. Skrifttype, høyde, fet, kursiv, ramme, linjeavstand og horisontal justering oppdateres straks; zoomavlesningen viser skalaen som får forhåndsvisningen til å passe. Nye stiler er som standard **venstrejustert**.

Annotative stiler importert fra DXF skjules foreløpig fordi annotativ skalering ikke gjengis ennå. Postene bevares, men de kan ikke velges eller redigeres i denne dialogen.

Et navn som er tomt, allerede brukes av en annen stil, eller inneholder et tegn en DXF-fil ikke kan lagre (`` < > / \ " : ; ? * | , = ` ``), avvises med en feilmelding, og **OK** forblir deaktivert til alle stilnavn er gyldige.

## Opprette og slette stiler

- **Dupliser** kopierer den valgte stilen — all standardformatering — under neste ledige navn (`Style1`, `Style2`, …), og velger den for redigering.
- **Slett** fjerner den valgte stilen, men bare når den verken er `Standard` eller gjeldende stil; ellers er knappen deaktivert.

## Angi gjeldende stil

**Angi som gjeldende** gjør den valgte stilen til den ny Tekst opprettes med, og er deaktivert når stilen allerede er gjeldende. Samme bytte finnes uten å åpne dialogen: nedtrekkslisten ved siden av **Tekststil** i innstillingene for panelet Merknader viser alle synlige stiler.

En stil er en *mal i opprettelsesøyeblikket*. Skrifttype, høyde, fet, kursiv, linjeavstand, justering og ramme kopieres til den nye Tekst-entiteten; entiteten holdes ikke koblet til stilen. Å redigere eller slette stilen senere endrer ikke eksisterende Tekst.

## Lagre endringer

Det finnes ingen avbryt: endringer lagres mens du arbeider — når du bytter stil, dupliserer, sletter, angir gjeldende stil eller lukker dialogen. **OK**, **✕**-knappen, klikk på bakgrunnen og `Escape` lukker den og beholder endringene. Ingenting lagres så lenge et stilnavn er ugyldig, så rett det før du lukker.

## Tastaturreferanse

| Tast | Handling |
|-----|--------|
| `↑` / `↓` | Flytt markeringen opp eller ned i stillisten |
| `Escape` | Lukk dialogen og behold endringene |

## Relaterte kommandoer

| Kommando | Hva den gjør |
|---------|-------------|
| [Text](../text/) | Tegner en tekstetikett — tar skrifttype, vekt og høyde fra gjeldende tekststil |
| [FontManager](../font-manager/) | Bla gjennom, forhåndsvis og last opp egne skrifter som feltet Skrifttype i en tekststil henter fra |
| [MatchProperties](../match-properties/) | Kopierer en teksts høyde til andre — ikke skrifttype, fet eller kursiv |

## DXF-kompatibilitet

Navn, skriftfiler, fet, kursiv og det annotative flagget hører til DXF-tekststilposter og bevares ved import og eksport. KulmanLab skriver STYLE-gruppe `40` som `0` (variabel høyde) og lagrer stilens sist brukte høyde i gruppe `42`; dette hindrer at en fast STYLE-høyde overstyrer en målstils egen teksthøyde i andre CAD-programmer. Ramme, linjeavstand og horisontal justering er standarder per Tekst i KulmanLab og ikke felt i DXF STYLE-tabellen, så de lagres ikke på den navngitte stilen ved en DXF-rundtur.
