---
title: Afstandssporing — Skriv en præcis længde fra et fastgjort punkt
description: Med objektsnapsporing slået til kan det senest fastgjorte punkt fungere som det anker, vinkelsporingen måler fra, så du kan skrive en præcis længde og placere et punkt i nøjagtig afstand og vinkel fra et eksisterende punkt — også formens første punkt.
keywords: [afstandssporing CAD, skrive præcis længde CAD, objektsnapsporing, afstandssporing fra fastgjorte punkter, polær sporing CAD, præcis længdeindtastning, direkte afstandsindtastning, kulmanlab]
group: interface
order: 3
---

# Afstandssporing

**Afstandssporing** lader dig placere et punkt ved at skrive en præcis længde i stedet for at klikke. Den har ingen egen knap: den er en del af [Objektsnapsporing](../vector-pins/), som er **slået til som standard**, hvor indstillingen bevares mellem sessioner.

Det, den tilføjer, er snævert, men nyttigt: det **senest fastgjorte punkt** fungerer som et anker, vinkelsporingen måler fra. Uden det kan en kommando kun måle fra et punkt, den allerede selv har indsamlet — hvilket betyder, at formens *første* punkt slet intet har at måle fra.

## De to knapper arbejder sammen

| Knap | Rolle |
|------|-------|
| **Objektsnapsporing** (`OTRACK`) | Leverer referencepunktet. Hold markøren over et snap-punkt i 500 ms for at fastgøre det — se [Objektsnapsporing](../vector-pins/). |
| **ANGL** | Leverer vinklen. Du kan skrive en længde, når markøren er vinkellåst, så sæt ANGL til et trin (10°, 20°, 30°, 45°, 90° eller et brugerdefineret) i stedet for Off. |

Med ANGL på **Off** er der intet vinkeltrin at låse på og dermed ingen låst retning at måle en længde langs fra det fastgjorte punkt.

## Placering af et punkt i præcis afstand

1. Slå **Objektsnapsporing** til, og sæt **ANGL** til et vinkeltrin.
2. Start en kommando, der beder om et punkt — [Line](../../commands/line/), [Circle](../../commands/circle/), [Rectangle](../../commands/rectangle/) og så videre.
3. **Fastgør et referencepunkt**: hold markøren over et eksisterende snap-punkt, til der vises et grønt plus på det.
4. Før markøren væk fra det fastgjorte punkt, cirka i den ønskede vinkel. Når den nærmer sig et af ANGL-trinnene, **låses** retningen — der vises en sporingsindikator fra det fastgjorte punkt.
5. **Skriv længden**, og tryk **Enter** eller **Space**. Punktet placeres præcis så langt fra det fastgjorte punkt, langs den låste vinkel.

Prompten i terminalen fortæller, hvornår du kan skrive. I låst tilstand lyder den:

```
Vælg startpunkt eller indtast længde:
```

og den værdi, du skriver, vises efter den.

## Hvorfor det første punkt betyder noget

Det er tilfældet, som ellers ville være umuligt. Antag, at en linje skal begynde præcis 250 enheder til højre for et eksisterende hjørne:

1. Start [Line](../../commands/line/).
2. Fastgør det eksisterende hjørne.
3. Bevæg dig til højre, indtil retningen låser ved 0°.
4. Skriv `250`, og tryk **Enter**.

Linjen begynder nu 250 enheder fra hjørnet, uden hjælpegeometri og uden hovedregning. Uden det fastgjorte punkt har kommandoen Line endnu ikke indsamlet noget punkt, så der er intet at måle en skrevet længde *fra* — du kunne kun klikke omtrentligt eller trække en hjælpelinje og slette den bagefter.

For det **andet og de følgende** punkter har kommandoen allerede sit eget anker (det foregående punkt), og det bruges først. Det fastgjorte punkt tages kun i brug som alternativ, når dit eget anker ikke er låst, så det at fastgøre noget kaprer ikke en låsning, du allerede har.

## At skrive fryser låsningen

Så snart du begynder at taste cifre, holder ankeret op med at ændre sig. Uanset hvilket punkt der var låst, da det første ciffer kom, forbliver det ankeret, indtil du bekræfter eller tømmer feltet — at bevæge musen midt i indtastningen flytter ikke stille målingen til et andet fastgjort punkt eller til kommandoens eget punkt.

## Tastaturoversigt

| Tast | Handling |
|------|----------|
| `0`–`9`, `.` | Tilføj til længden |
| `-` | Negativ længde — vender retningen langs den låste vinkel (kun første tegn) |
| `Backspace` | Slet sidste tegn |
| `Enter` / `Space` | Placér punktet på den skrevne længde |
| `Escape` | Annullér kommandoen; låsning og skrevet værdi ryddes |

At skrive en længde er valgfrit. Med retningen låst kan du stadig klikke, og punktet projiceres på den låste vinkel.

## Hvor det virker

Afstandssporing er tilgængelig i de fleste kommandoer, der beder dig udpege punkter, blandt andet:

[Line](../../commands/line/), [Polyline](../../commands/polyline/), [Arc](../../commands/arc/), [Circle](../../commands/circle/), [Ellipse](../../commands/ellipse/), [Rectangle](../../commands/rectangle/), [Spline Cv](../../commands/spline-cv/), [Spline Fit](../../commands/spline-fit/), [Leader](../../commands/leader/), [Area](../../commands/area/), [Move](../../commands/move/), [Copy](../../commands/copy/) og [ViewportCopy](../../commands/viewport-copy/).

## Se også

- [Objektsnapsporing](../vector-pins/) — at fastgøre punkter og spore langs deres referencelinjer
- [Grid & Snap](../grid-snap/) — de øvrige præcisionshjælpemidler i kontrollinjen
- [Distance](../../commands/distance/) — at måle en eksisterende afstand i stedet for at skrive en ny
