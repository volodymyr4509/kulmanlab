---
title: Leader — Rita Multileader-annotationer med pilspets och text
description: "Leader-kommandot ritar en multileader med pilspets, knä och text. Nya hänvisningar använder aktuell Ledarstil och sparas i DXF."
keywords: [CAD leader-kommando, multileader-annotation, leader CAD, pil-etikett-annotation, dogleg leader, textriktning CAD, kulmanlab]
group: markup
order: 1
---

# Leader

`Hänvisning`-kommandot ritar en multileader-annotation i fyra steg: en pilspets som berör en detalj, en leader-linje som böjer vid en dogleg, ett textankare och en inskriven etikett. Etiketten skrivs i textredigeraren.

## Anatomin hos en multileader

```
  ◄── pilspets  (steg 2 — berör detaljen)
      \
       \  leader-linje
        \
         ●──── dogleg (steg 3) ──── textankare (steg 4)
                                    Etikettext  (steg 5)
```

- **Pilspets** — den spetsiga änden placerad vid detaljen som annoteras.
- **Dogleg** — armbågen där leader-linjen böjer mot texten.
- **Textankare** — där etiketten placeras. Texten justeras automatiskt vänster eller höger.

## Rita en leader

1. Skriv `Hänvisning` i terminalen eller klicka på **Leader**-knappen i verktygsfältet.
2. **Klicka på pilspetsen**, eller skriv `X,Y` och tryck **Enter** för en exakt koordinat.
3. **Klicka på dogleg-punkten** — böjen i leadern. Vinkellåsning gäller (steget som ställs in med **ANGL**, 45° som standard); skriv en längd och tryck **Enter** för exakt placering. Eller skriv `X,Y` för att ange en absolut koordinat.
4. **Klicka på textpositionen** — där etiketten ankras. Samma alternativ gäller: klicka, vinkellås + längd, eller `X,Y`.
5. **Skriv etiketten** i textredigeraren, som öppnas vid textpositionen. Tryck **Escape** för att bekräfta den och stänga redigeraren.

## Koordinatinmatning (alla punktfaser)

I vilket punktvalssteg som helst (spets, dogleg, textposition) kan du skriva en exakt koordinat istället för att klicka:

1. Skriv X-värdet (siffror, `.` eller `-`).
2. Tryck `,` — terminalen visar `[X], [Y{cursor}]` som bekräftar att X är låst.
3. Skriv Y-värdet.
4. Tryck **Enter** för att placera punkten.

## Vinkellåsning (steg 3 och 4)

Efter varje placerad punkt fäster kommandot mot vinkelspårningssteget (45° som standard) när markören är tillräckligt långt bort. Medan låst:
- Förhandsvisningen fäster mot axeln.
- Skriv en längd och tryck **Enter** för att placera nästa punkt på exakt det avståndet.

Vinkellåsning och koordinatinmatning utesluter varandra — så snart du skriver en siffra utan föregående `,`, tolkar kommandot det som ett avstånd (vinkellås måste vara aktivt). För att i stället ange en absolut koordinat, börja med X-talet följt av ett kommatecken.

## Redigering av textetikett

Etiketten skrivs i samma [textredigerare](../../interface/text-editor/) som [Text](../text/) använder, i **rikt** läge: **Enter** infogar en radbrytning och **Escape** bekräftar etiketten och stänger redigeraren.

## Automatisk textriktning

Textjusteringen anpassas efter markörens position i förhållande till dogleg-punkten:

| Markörposition | Textriktning |
|-----------------|---------------|
| Till **höger** om dogleg-punkten | Vänster till höger från textankaret |
| Till **vänster** om dogleg-punkten | Höger till vänster (ankrad på höger sida) |

Ingen manuell justering behövs — flytta markören till den sida där du vill ha etiketten så justeras den korrekt.

## Tangentbordsreferens

**Punktfaser (spets, dogleg, textposition)**

| Tangent | Åtgärd |
|-----|--------|
| `0`–`9`, `.`, `-` | Börja skriva X-koordinat (sedan `,` för att låsa X och ange Y) |
| `,` | Bekräfta X och gå till Y-inmatning |
| `0`–`9`, `.`, `-` | Bygg upp avstånd vid vinkellås |
| `Backspace` | Ta bort senast skrivna tecken |
| `Enter` | Bekräfta inskriven koordinat eller avstånd |

När textredigeraren är öppen gäller dess egna tangenter — se [Textredigerare](../../interface/text-editor/).

| Tangent | Åtgärd |
|-----|--------|
| `Escape` | Avbryt kommandot (punktfaser), eller bekräfta etiketten (textredigeraren) |

## Redigera en befintlig leader

**Dubbelklicka** på en placerad multileader för att öppna textredigeraren igen i **rikt** läge. I rikt läge kan du tillämpa fet stil, kursiv och teckenspecifika typsnitts- eller höjdöverskridningar, samt infoga radbrytningar med `Enter`. Tryck **Escape** för att bekräfta och stänga.

Se [Textredigerare — rikt läge](../../interface/text-editor/#rich-mode) för fullständig referens.

## Lägga till och ta bort armar

- För att lägga till en extra pilspetsarm på en befintlig leader: [LeaderAdd](../leader-add/)
- För att ta bort en arm från en leader som har två eller fler: [LeaderRemove](../leader-remove/)
- För att välja standardvärden för pilspets, ansats, fäste och text för nya hänvisningar: [LeaderStyle](../leader-style/)

## DXF-kompatibilitet

KulmanLab läser och skriver `MULTILEADER`-entiteter och namngivna `MLEADERSTYLE`-poster. Pilspetsar, armar, ansatsgeometri, text och formatering, fäste, rotation och ram bevaras där DXF stöder det. En leader är inte länkad till en namngiven stil: exporterade leaders refererar till `Standard`.
