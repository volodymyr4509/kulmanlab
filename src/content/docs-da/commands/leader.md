---
title: Leader — Tegn Multileader-annotationer med Pilespids og Tekst
description: "Leader-kommandoen tegner en multileader med pilespids, knæk og tekst. Nye henvisninger bruger den aktuelle Ledelinjestil og gemmes i DXF."
keywords: [CAD leader-kommando, multileader-annotation, leader CAD, pil-etiket-annotation, dogleg-leder, tekstretning CAD, kulmanlab]
group: markup
order: 1
---

# Leader

Kommandoen `Henvisning` tegner en multileader-annotation i fire trin: en pilespids der rører et element, en lederlinje der bøjer ved en dogleg, et tekstanker og en indtastet etiket. Etiketten skrives i teksteditoren.

## Anatomien af en multileader

```
  ◄── pilespids  (trin 2 — rører elementet)
      \
       \  lederlinje
        \
         ●──── dogleg (trin 3) ──── tekstanker (trin 4)
                                    Etikettekst  (trin 5)
```

- **Pilespids** — den spidse ende placeret ved det element, der annoteres.
- **Dogleg** — vinklen hvor lederlinjen bøjer mod teksten.
- **Tekstanker** — hvor etiketten positioneres. Tekst justeres automatisk til venstre eller højre.

## Tegne en leder

1. Skriv `Henvisning` i terminalen eller klik på **Leader**-knappen i værktøjslinjen.
2. **Klik pilespidsen**, eller skriv `X,Y` og tryk **Enter** for en eksakt koordinat.
3. **Klik doglegen** — bøjningen i lederlinjen. Vinkellås gælder (trinnet indstillet med **ANGL**, 45° som standard); skriv en længde og tryk **Enter** for præcis placering. Eller skriv `X,Y` for at angive en absolut koordinat.
4. **Klik tekstpositionen** — hvor etiketten forankres. Samme muligheder gælder: klik, vinkellås + længde, eller `X,Y`.
5. **Skriv etiketten** i teksteditoren, som åbner ved tekstpositionen. Tryk **Escape** for at bekræfte den og lukke editoren.

## Koordinatindtastning (alle punktfaser)

Ved ethvert punktplaceringstrin (spids, dogleg, tekstposition) kan du indtaste en eksakt koordinat i stedet for at klikke:

1. Skriv X-værdien (cifre, `.` eller `-`).
2. Tryk `,` — terminalen viser `[X], [Y{markør}]` og bekræfter, at X er låst.
3. Skriv Y-værdien.
4. Tryk **Enter** for at placere punktet.

## Vinkellås (trin 3 og 4)

Efter hvert placeret punkt fæstner kommandoen sig til vinkelsporingstrinnet (45° som standard), når markøren er langt nok væk. Mens låst:
- Forhåndsvisningen fæstner sig til aksen.
- Skriv en længde og tryk **Enter** for at placere det næste punkt i nøjagtigt den afstand.

Vinkellås og koordinatindtastning udelukker hinanden — når du skriver et ciffer uden et forudgående `,`, fortolker kommandoen det som en afstand (vinkellås skal være aktiv). For at indtaste en absolut koordinat i stedet, start med X-tallet efterfulgt af et komma.

## Redigere tekstetiketten

Etiketten skrives i den samme [teksteditor](../../interface/text-editor/), som [Text](../text/) bruger, i **rig** tilstand: **Enter** indsætter et linjeskift, og **Escape** bekræfter etiketten og lukker editoren.

## Automatisk tekstretning

Tekstjusteringen tilpasser sig markørpositionen i forhold til doglegen:

| Markørposition | Tekstretning |
|-----------------|---------------|
| Til **højre** for doglegen | Venstre-til-højre fra tekstankeret |
| Til **venstre** for doglegen | Højre-til-venstre (forankret på højre side) |

Ingen manuel justering nødvendig — flyt markøren til den side, hvor du vil have etiketten, så justeres den korrekt.

## Tastaturreference

**Punktfaser (spids, dogleg, tekstposition)**

| Tast | Handling |
|-----|--------|
| `0`–`9`, `.`, `-` | Begynd at skrive X-koordinat (derefter `,` for at låse X og indtaste Y) |
| `,` | Bekræft X og gå til Y-indtastning |
| `0`–`9`, `.`, `-` | Byg afstand op mens vinkellåst |
| `Backspace` | Slet sidst skrevne tegn |
| `Enter` | Bekræft indtastet koordinat eller afstand |

Mens teksteditoren er åben, gælder dens egne taster — se [Text Editor](../../interface/text-editor/).

| Tast | Handling |
|-----|--------|
| `Escape` | Annullér kommandoen (punktfaser), eller bekræft etiketten (teksteditoren) |

## Redigere en eksisterende leder

**Dobbeltklik** en placeret multileader for at genåbne teksteditoren i **rig** tilstand. I rig tilstand kan du anvende fed, kursiv, understregning og gennemstregning samt per-tegn skrifttype- eller højdeoverstyringer, og indsætte linjeskift med `Enter`. Tryk **Escape** for at bekræfte og lukke.

Se [Tekstredigering — rig tilstand](../../interface/text-editor/#rig-tilstand) for den fulde reference.

## Tilføje og fjerne arme

- For at tilføje en ekstra pilespidsarm på en eksisterende leder: [LeaderAdd](../leader-add/)
- For at fjerne en arm fra en leder der har to eller flere: [LeaderRemove](../leader-remove/)
- For at vælge standarder for pilespids, afsats, fastgørelse og tekst til nye henvisninger: [LeaderStyle](../leader-style/)

## DXF-kompatibilitet

KulmanLab læser og skriver `MULTILEADER`-entiteter og navngivne `MLEADERSTYLE`-poster. Pilespidser, arme, afsatsgeometri, tekstindhold og -formatering, fastgørelse, rotation og ramme bevares, hvor DXF understøtter dem. En leder er ikke knyttet til en navngiven stil: eksporterede ledere henviser til `Standard`.
