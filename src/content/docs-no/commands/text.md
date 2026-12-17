---
title: Text-kommando — Plasser MTEXT-etiketter i KulmanLab CAD
description: Text-kommandoen plasserer en flerlinjes, rikt formatert MTEXT-etikett. Klikk en posisjon, skriv i popup-editoren, og trykk Escape for å bekrefte. Dobbeltklikk en hvilken som helst eksisterende etikett for å åpne editoren på nytt.
keywords: [CAD text-kommando, MTEXT, plasser tekstetikett CAD, tekstannotasjon CAD, fet kursiv CAD, flerlinjetekst CAD, kulmanlab]
group: markup
order: 0
---

# Text

Kommandoen `Tekst` plasserer en tekstetikett over flere linjer. Etter at du har klikket en posisjon på lerretet, åpnes et redigeringsvindu i **rik** modus — du kan skrive innhold, bruke fet/kursiv/understreking/gjennomstreking per tegn, endre skrifttype og høyde og sette inn linjeskift. Trykk **Escape** for å bekrefte og lukke redigeringen.

Se siden [Tekstredigering](../../interface/text-editor/) for full referanse, inkludert en sammenligning av **rik** og **enkel** modus.

## Plassere en tekstetikett

1. Skriv `Tekst` i terminalen eller klikk på **Tekst**-knappen i verktøylinjen.
2. **Klikk ankerposisjonen** på lerretet. Eller skriv `X,Y` og trykk **Enter** for en nøyaktig koordinat.
3. **Tekstredigeringen** åpnes over den nye etiketten. Skriv innholdet.
4. Trykk **Escape** for å bekrefte etiketten og lukke redigeringen.

Ny Tekst kopierer skrifttype, høyde, fet, kursiv, linjeavstand, horisontal justering og ramme fra gjeldende [TextStyle](../text-style/). Den innebygde stilen `Standard` bruker en høyde på **1 tegneenhet** og venstrejustering.

## Redigere en eksisterende etikett

**Dobbeltklikk** på en tekstetikett på lerretet for å åpne redigeringen for den igjen.

## Koordinatinntasting for ankeret

I stedet for å klikke kan du skrive en nøyaktig posisjon:

1. Skriv X-verdien.
2. Trykk `,` — terminalen viser `[X], [Y{cursor}]`.
3. Skriv Y-verdien.
4. Trykk **Enter** for å plassere ankeret og åpne redigeringen.

## Tastaturreferanse

**Ankerfasen**

| Tast | Handling |
|---|---|
| `0`–`9`, `.`, `-` | Start inntasting av X-koordinaten |
| `,` | Lås X og gå til Y-inntasting |
| `Backspace` | Slett sist skrevne tegn |
| `Enter` | Bekreft inntastet koordinat |

**Redigeringsfasen** (se [Tekstredigering](../../interface/text-editor/) for full referanse)

| Tast | Handling |
|---|---|
| Et hvilket som helst skrivbart tegn | Sett inn ved markøren |
| `Backspace` / `Delete` | Slett tegnet ved siden av eller markeringen |
| `Enter` | Sett inn et linjeskift |
| `←` / `→` | Flytt markøren |
| `Home` / `End` | Hopp til starten / slutten av den harde linjen |
| `Escape` | Bekreft og lukk redigeringen |

## Grep-redigering — flytting

En markert tekstetikett viser et grep i ankerpunktet og grep på venstre og høyre kant av boksen (et kantgrep som ville falt sammen med ankeret, utelates):

| Grep | Posisjon | Hva det gjør |
|---|---|---|
| **Anchor** | Festepunktet — øverst til venstre på ny tekst | Dra for å flytte etiketten |
| **Venstre / høyre kant** | Midten av hver side av boksen | Dra for å angi referansebredden for tekstbryting |

## Markere tekst

| Metode | Oppførsel |
|---|---|
| **Klikk** | Markerer hvis klikket treffer innenfor tekstens roterte avgrensningsboks |
| **Dra til høyre** (streng) | Alle fire hjørnene i avgrensningsboksen må ligge inne i markeringsområdet |
| **Dra til venstre** (kryssende) | Enhver overlapping mellom tekstens avgrensningsboks og markeringsområdet markerer den |

## Støttede redigeringskommandoer

| Kommando | Hva som skjer med teksten |
|---|---|
| [Move](../move/) | Flytter ankerpunktet |
| [Copy](../copy/) | Lager en identisk etikett på en ny posisjon |
| [Rotate](../rotate/) | Roterer ankerposisjonen og legger vinkelen til Rotasjon (grader) |
| [Mirror](../mirror/) | Speiler ankerpunktet over speilaksen (teksten snus ikke) |
| [Scale](../scale/) | Skalerer ankerposisjonen og multipliserer høyden med skalafaktoren |
| [Delete](../delete/) | Fjerner etiketten |

Tekst støtter ikke **Offset**, **Trim** eller **Extend**.

## Egenskaper

Når en tekstetikett er markert, viser egenskapspanelet:

**Generelt**

| Egenskap | Standard | Betydning |
|---|---|---|
| Farge | 256 (ByLayer) | ACI-fargeindeks |
| Lag | `0` | Lagtilordning |

**Geometri**

| Egenskap | Betydning |
|---|---|
| Posisjon X / Posisjon Y | Koordinatene til ankerpunktet |
| Høyde | Grunnteksthøyde i tegneenheter, kopiert fra gjeldende TextStyle ved opprettelse |
| Rotasjon (grader) | Rotasjon mot klokken i grader |

**Egenskaper**

| Egenskap | Betydning |
|---|---|
| Festepunkt | Hvilket punkt i tekstboksen som ligger på posisjonen: Top Left … Bottom Right |
| Horisontal justering | Venstre, Midtstilt, Høyre eller Blokkjustert innenfor referansebredden |
| Referansebredde | Bredde for bryting og avsnittsjustering; `0` betyr ingen eksplisitt bredde |
| Linjeavstand | Multiplikator mellom tekstlinjene |
| Ramme | Tegner en rektangulær ramme rundt teksten |

Tekst har ikke egenskapene Linjetype, Linjetypeskala eller lineweight.

## DXF — MTEXT-entitet

Tekstetiketter lagres som **MTEXT**-entiteter i DXF-filen. Fet og kursiv bruker innebygde skriftbyttekoder (`\f`), understreking bruker `\L`/`\l`, gjennomstreking `\K`/`\k`, senket og hevet skrift `\S`-stabler, og høyde per tegn `\H`. Referansebredde, linjeavstand, avsnittsjustering, rotasjon og feste bevares også. En tekstramme eksporteres med MTEXT-rammeflagget og en kantskala.

## Relaterte kommandoer

| Kommando | Hva den gjør |
|---|---|
| [TextStyle](../text-style/) | Angir standardformateringen som nyopprettet Tekst kopierer |
| [FontManager](../font-manager/) | Håndterer skriftene som er tilgjengelige for Tekst og TextStyle |
