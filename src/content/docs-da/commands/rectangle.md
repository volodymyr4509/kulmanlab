---
title: Rectangle-kommando — Tegn Akse-justerede Rektangler
description: Rectangle-kommandoen opretter et akse-justeret rektangel fra to modsatte hjørner. Resultatet er en lukket LWPOLYLINE med fire hjørner — identisk med en hvilken som helst anden polylinje når den er placeret, så hver polylinje-redigeringskommando gælder for den.
keywords: [CAD rectangle-kommando, tegn rektangel CAD, akse-justeret rektangel, lukket polylinje CAD, LWPOLYLINE DXF, rektangel-grebredigering, kulmanlab]
group: shapes
order: 3
---

# Rectangle

Kommandoen `Rektangel` tegner et akse-justeret rektangel defineret af to modsatte hjørneklik. Resultatet gemmes som en **lukket `LWPOLYLINE`** med fire hjørner — ét ved hvert hjørne. Der findes ingen dedikeret rektangel-entitetstype: efter oprettelse opfører formen sig præcis som en hvilken som helst anden [Polyline](../polyline/), og hver polylinje-redigering gælder for den.

## Tegne et rektangel

1. Skriv `Rektangel` i terminalen eller klik på **Rectangle**-knappen i værktøjslinjen.
2. **Klik det første hjørne**, eller skriv `X,Y` og tryk **Enter** for en eksakt koordinat.
3. **Klik det modsatte hjørne** — rektanglet placeres øjeblikkeligt, og kommandoen afsluttes. Koordinatindtastning fungerer også her. Eller tryk `M` i stedet for at indtaste en eksakt bredde og højde — se [Målindtastning](#målindtastning) nedenfor.

```
  ● (første klik)────────────┐
  |                          |
  |   levende forhåndsvisning følger  |
  |   markøren efter trin 2  |
  └──────────────────────────● (andet klik)
```

De to klik kan være et hvilket som helst par diagonalt modsatte hjørner — øverst til venstre + nederst til højre, eller nederst til venstre + øverst til højre osv. Rækkefølgen er ligegyldig.

## Koordinatindtastning

Ved hvert hjørnetrin kan du indtaste en eksakt position:

1. Skriv X-værdien.
2. Tryk `,` — terminalen viser `[X], [Y{markør}]`.
3. Skriv Y-værdien.
4. Tryk **Enter** for at placere hjørnet.

## Målindtastning

I stedet for at klikke et andet hjørne, tryk `M` lige efter det første hjørne for at skifte til indtastet bredde-×-højde:

1. **Indtast bredden** og tryk **Enter**.
2. **Indtast højden** og tryk **Enter** — prompten beder dig nu vælge en retning for rektanglet.
3. **Flyt markøren** rundt om det første hjørne — rektanglet vises live i den kvadrant (øverst til venstre, øverst til højre, nederst til venstre, nederst til højre), som markøren aktuelt er over.
4. **Klik** for at placere det i den retning.

Tryk `M` ved retningsvalgstrinnet for at slå Målindtastning fra og gå tilbage til at vælge det modsatte hjørne; tryk `M` igen for at genindtaste bredde og højde, forudfyldt med det, du lige har skrevet.

Bredden og højden huskes fra det seneste rektangel, du målsatte: ved begge prompter vises den forrige værdi forudfyldt og klar til at bekræftes med **Enter**, eller du kan bare begynde at skrive for at erstatte den med et nyt tal.

## Tastaturreference

| Tast | Handling |
|-----|--------|
| `0`–`9`, `.`, `-` | Start X-koordinatindtastning, eller (i Målindtastning-tilstand) bredde-/højdefeltet |
| `,` | Lås X og gå til Y-indtastning |
| `M` | Efter det første hjørne: slår Målindtastning til; tryk igen for at slå det fra |
| `Enter` / `Space` | Bekræft indtastet koordinat, bredde eller højde |
| `Escape` | Annullér |

Siderne er altid horisontale og vertikale — der er ingen vinkellås for rectangle-kommandoen.

## Grebredigering — omforme efter oprettelse

Et markeret rektangel viser greb ved hvert hjørne og ved midtpunktet af hver side:

| Greb | Position | Hvad den gør |
|------|----------|--------------|
| **Hjørne** | Hvert af de 4 hjørner | Træk for at flytte det hjørne; de to tilstødende sider strækker sig for at følge — det modsatte hjørne forbliver fast |
| **Sidemidtpunkt** | Centrum af hver af de 4 sider | Træk for at forskyde begge endepunkter af den side sammen, og bevare sidens længde og vinkel |

At trække et hjørnegreb gør rektanglet til en ikke-rektangulær firkant. Vil du ændre størrelsen og beholde et rektangel, så træk et sidemidtpunkt lige udad, eller brug [Stretch](../stretch/).

## Markere rektangler

Fordi rektanglet er en polylinje, fungerer markering på samme måde:

| Metode | Adfærd |
|--------|-----------|
| **Klik** | Markerer, hvis klikket lander på en af de fire sider |
| **Træk mod højre** (streng) | Alle fire hjørner skal ligge inde i markeringsboksen |
| **Træk mod venstre** (krydsning) | Enhver side der krydser boksens kant markerer hele rektanglet |

## Understøttede redigeringskommandoer

Alle polylinje-redigeringskommandoer gælder. Et rektangel er en lukket polylinje, så [Trim](../trim/) kan klippe i det, men [Extend](../extend/) har ingen ende at forlænge:

| Kommando | Hvad der sker med rektanglet |
|---------|-------------------------------|
| [Move](../move/) | Flytter alle fire hjørner med samme forskydning |
| [Copy](../copy/) | Opretter et identisk rektangel på en ny position |
| [Rotate](../rotate/) | Roterer alle fire hjørner omkring det valgte basispunkt |
| [Mirror](../mirror/) | Spejler alle fire hjørner over spejlaksen |
| [Scale](../scale/) | Skalerer alle fire hjørner ensartet fra basispunktet |
| [Offset](../offset/) | Opretter et parallelt (indad- eller udadgående) rektangel i en fast afstand |
| [Trim](../trim/) | Fjerner et stykke mellem to skæringspunkter og efterlader en åben polylinje |
| [Fillet](../fillet/) | Afrunder et hjørne med en tangentbue |
| [Chamfer](../chamfer/) | Affaser et hjørne |
| [Explode](../explode/) | Opdeler rektanglet i fire separate linjer |
| [Delete](../delete/) | Fjerner rektanglet fra tegningen |

## Egenskaber

Når et rektangel er markeret, viser egenskabspanelet de samme felter som en hvilken som helst polylinje:

**Generelt**

| Egenskab | Standard | Betydning |
|----------|---------|---------|
| Farve | 256 (ByLayer) | ACI-farveindeks |
| Lag | `0` | Lagtilhørsforhold |
| Linetype | ByLayer | Navngivet stregmønster |
| Linetype Scale | 1 | Skaleringsfaktor for stregmønsteret |
| Lineweight | ByLayer | Stregbredde på skærm og i udskrift |

**Geometri**

| Egenskab | Betydning |
|----------|---------|
| Closed | `true` for et nytegnet rektangel |
| Vertices | Koordinater for alle fire hjørner |

## Rectangle vs Polyline vs Line

| | Rectangle | Polyline | Line |
|---|-----------|---------|------|
| Sådan tegner du | 2 klik (hjørner) | Klik hvert hjørne | Klik hvert endepunkt |
| Entitetstype | Lukket `LWPOLYLINE` | Åben eller lukket `LWPOLYLINE` | `LINE` pr. segment |
| Sider altid ortogonale | Ja (ved oprettelse) | Nej | Nej |
| Trim / Extend | Kun Trim | Trim; Extend når åben | Ja |
| Bedst til | Kasser, rammer, rektangulære områder | Vilkårlige omrids og baner | Individuelle segmenter, hjælpelinjer |

## DXF — LWPOLYLINE-entitet

Rektangler gemmes som lukkede `LWPOLYLINE`-entiteter med fire hjørner. Alle egenskaber — hjørnekoordinater, farve, lag, linetype, linetype-skala og linjetykkelse — overlever en rundtur uden tab.

Der findes ingen dedikeret `RECTANGLE`-type i DXF. Når en fil genåbnes, vises formen som en lukket firehjørne-polylinje i stedet for et rektangel. Enhver DXF-visning eller -editor der understøtter `LWPOLYLINE` (LibreCAD, FreeCAD osv.) vil vise den korrekt.
