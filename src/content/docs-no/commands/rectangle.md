---
title: Rectangle-kommando — Tegn Akse-justerte Rektangler
description: Rectangle-kommandoen oppretter et akse-justert rektangel fra to motsatte hjørner. Resultatet er en lukket LWPOLYLINE med fire hjørner — identisk med en hvilken som helst annen polylinje når den er plassert, så hver polylinje-redigeringskommando gjelder for den.
keywords: [CAD rectangle-kommando, tegn rektangel CAD, akse-justert rektangel, lukket polylinje CAD, LWPOLYLINE DXF, rektangel-grepredigering, kulmanlab]
group: shapes
order: 3
---

# Rectangle

Kommandoen `Rektangel` tegner et akse-justert rektangel definert av to motsatte hjørneklikk. Resultatet lagres som en **lukket `LWPOLYLINE`** med fire hjørner — ett ved hvert hjørne. Det finnes ingen dedikert rektangel-entitetstype: etter opprettelse oppfører formen seg akkurat som en hvilken som helst annen [Polyline](../polyline/), og hver polylinje-redigering gjelder for den.

## Tegne et rektangel

1. Skriv `Rektangel` i terminalen eller klikk på **Rectangle**-knappen i verktøylinjen.
2. **Klikk det første hjørnet**, eller skriv `X,Y` og trykk **Enter** for en eksakt koordinat.
3. **Klikk det motsatte hjørnet** — rektangelet plasseres umiddelbart og kommandoen avsluttes. Koordinatinntasting fungerer også her. Eller trykk `D` i stedet for å skrive inn en eksakt bredde og høyde — se [Målinntasting](#målinntasting) nedenfor.

```
  ● (første klikk)────────────┐
  |                          |
  |   levende forhåndsvisning følger  |
  |   markøren etter steg 2  |
  └──────────────────────────● (andre klikk)
```

De to klikkene kan være et hvilket som helst par diagonalt motsatte hjørner — øverst til venstre + nederst til høyre, eller nederst til venstre + øverst til høyre osv. Rekkefølgen spiller ingen rolle.

## Koordinatinntasting

Ved hvert hjørnesteg kan du skrive inn en eksakt posisjon:

1. Skriv X-verdien.
2. Trykk `,` — terminalen viser `[X], [Y{markør}]`.
3. Skriv Y-verdien.
4. Trykk **Enter** for å plassere hjørnet.

## Målinntasting

I stedet for å klikke et andre hjørne, trykk `D` rett etter det første hjørnet for å bytte til inntastet bredde-×-høyde:

1. **Skriv inn bredden** og trykk **Enter**.
2. **Skriv inn høyden** og trykk **Enter** — ledeteksten ber deg nå velge en retning for rektangelet.
3. **Flytt markøren** rundt det første hjørnet — rektangelet forhåndsvises live i den kvadranten (øverst til venstre, øverst til høyre, nederst til venstre, nederst til høyre) markøren for øyeblikket er over.
4. **Klikk** for å plassere det i den retningen.

Trykk `D` ved retningsvalgsteget for å slå av Målinntasting og gå tilbake til å velge motsatt hjørne; trykk `D` igjen for å skrive inn bredde og høyde på nytt, forhåndsutfylt med det du nettopp skrev.

Bredden og høyden huskes fra det siste rektangelet du målsatte: ved begge ledetekstene vises den forrige verdien forhåndsutfylt og klar til å bekreftes med **Enter**, eller du kan bare begynne å skrive for å erstatte den med et nytt tall.

## Tastaturreferanse

| Tast | Handling |
|-----|--------|
| `0`–`9`, `.`, `-` | Start X-koordinatinntasting, eller (i Målinntasting-modus) bredde-/høydefeltet |
| `,` | Lås X og gå til Y-inntasting |
| `D` | Etter det første hjørnet: slå på Målinntasting; trykk igjen for å slå den av |
| `Enter` / `Space` | Bekreft inntastet koordinat, bredde eller høyde |
| `Escape` | Avbryt |

Sidene er alltid horisontale og vertikale — det finnes ingen vinkellås for rectangle-kommandoen.

## Grep-redigering — omforme etter opprettelse

Et markert rektangel viser grep ved hvert hjørne og ved midtpunktet av hver side:

| Grep | Posisjon | Hva den gjør |
|------|----------|--------------|
| **Hjørne** | Hvert av de 4 hjørnene | Dra for å flytte det hjørnet; de to tilstøtende sidene strekker seg for å følge — det motsatte hjørnet forblir fast |
| **Sidemidtpunkt** | Senter av hver av de 4 sidene | Dra for å forskyve begge endepunktene til den siden sammen, og beholde sidens lengde og vinkel |

Å dra et hjørnegrep gjør rektangelet til en ikke-rektangulær firkant. For å endre størrelsen og beholde det rektangulært, dra et sidemidtpunkt rett ut, eller bruk [Stretch](../stretch/).

## Markere rektangler

Fordi rektangelet er en polylinje, fungerer markering på samme måte:

| Metode | Oppførsel |
|--------|-----------|
| **Klikk** | Markerer hvis klikket lander på en av de fire sidene |
| **Dra til høyre** (streng) | Alle fire hjørner må ligge inni markeringsboksen |
| **Dra til venstre** (krysning) | Enhver side som krysser boksens kant markerer hele rektangelet |

## Støttede redigeringskommandoer

Alle polylinje-redigeringskommandoer gjelder. Et rektangel er en lukket polylinje, så [Trim](../trim/) kan klippe det, men [Extend](../extend/) har ingen ende å strekke:

| Kommando | Hva som skjer med rektangelet |
|---------|-------------------------------|
| [Move](../move/) | Flytter alle fire hjørner med samme forskyvning |
| [Copy](../copy/) | Oppretter et identisk rektangel på en ny posisjon |
| [Rotate](../rotate/) | Roterer alle fire hjørner rundt det valgte basispunktet |
| [Mirror](../mirror/) | Speilvender alle fire hjørner over speilaksen |
| [Scale](../scale/) | Skalerer alle fire hjørner jevnt fra basispunktet |
| [Offset](../offset/) | Oppretter et parallelt (innoverliggende eller utoverliggende) rektangel i en fast avstand |
| [Trim](../trim/) | Fjerner et stykke mellom to skjæringspunkter og etterlater en åpen polylinje |
| [Fillet](../fillet/) | Avrunder et hjørne med en tangerende bue |
| [Chamfer](../chamfer/) | Faser et hjørne |
| [Explode](../explode/) | Deler rektangelet opp i fire separate linjer |
| [Delete](../delete/) | Fjerner rektangelet fra tegningen |

## Egenskaper

Når et rektangel er markert, viser egenskapspanelet de samme feltene som en hvilken som helst polylinje:

**Generelt**

| Egenskap | Standard | Betydning |
|----------|---------|---------|
| Farge | 256 (ByLayer) | ACI-fargeindeks |
| Lag | `0` | Lagtilhørighet |
| Linetype | ByLayer | Navngitt strekmønster |
| Linetype Scale | 1 | Skaleringsfaktor for strekmønsteret |
| Lineweight | ByLayer | Strekbredde på skjermen og i utskrift |

**Geometri**

| Egenskap | Betydning |
|----------|---------|
| Closed | `true` for et nytegnet rektangel |
| Vertices | Koordinater for alle fire hjørner |

## Rectangle vs Polyline vs Line

| | Rectangle | Polyline | Line |
|---|-----------|---------|------|
| Hvordan tegne | 2 klikk (hjørner) | Klikk hvert hjørne | Klikk hvert endepunkt |
| Entitetstype | Lukket `LWPOLYLINE` | Åpen eller lukket `LWPOLYLINE` | `LINE` per segment |
| Sider alltid ortogonale | Ja (ved opprettelse) | Nei | Nei |
| Trim / Extend | Kun Trim | Trim; Extend når åpen | Ja |
| Best til | Bokser, rammer, rektangulære områder | Vilkårlige omriss og baner | Individuelle segmenter, hjelpelinjer |

## DXF — LWPOLYLINE-entitet

Rektangler lagres som lukkede `LWPOLYLINE`-entiteter med fire hjørner. Alle egenskaper — hjørnekoordinater, farge, lag, linetype, linetype-skala og lineweight — overlever en rundtur uten tap.

Det finnes ingen dedikert `RECTANGLE`-type i DXF. Når en fil åpnes på nytt, vises formen som en lukket firehjørne-polylinje i stedet for et rektangel. Enhver DXF-visning eller -editor som støtter `LWPOLYLINE` (LibreCAD, FreeCAD osv.) vil vise den korrekt.
