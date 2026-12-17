---
title: Rectangle — Zana Murabbaʼi mai Kusurwa Huɗu a KulmanLab CAD
description: Umarnin Rectangle yana ƙirƙirar murabbaʼi mai daidaici da axis daga kusurwoyi biyu masu adawa. Sakamako LWPOLYLINE ne mai rufe da vertices huɗu — iri ɗaya da kowace polyline daban da zarar an sanya shi, don haka kowace umarnin gyara na polyline yana aiki a kansa.
keywords: [umarnin rectangle CAD, zana murabbaʼi CAD, murabbaʼi mai daidaici da axis, polyline rufe CAD, LWPOLYLINE DXF, gyaran grip na murabbaʼi, kulmanlab]
group: shapes
order: 3
---

# Rectangle

Umarnin `Mustatili` yana zana murabbaʼi mai daidaici da axis wanda aka bayyana da dannawa biyu na kusurwoyi masu adawa. Ana ajiye sakamako a matsayin **`LWPOLYLINE` mai rufe** tare da vertices huɗu — ɗaya a kowace kusurwa. Babu wani nauʼin abu na rectangle na musamman: bayan ƙirƙira sifar tana aiki daidai kamar kowace [Polyline](../polyline/) daban kuma kowace gyaran polyline yana aiki a kanta.

## Zana murabbaʼi

1. Rubuta `Mustatili` a tashar umarni ko danna maɓallin kayan aiki na **Rectangle**.
2. **Danna kusurwa ta farko**, ko rubuta `X,Y` ka danna **Enter** don daidaitawa madaidaiciya.
3. **Danna kusurwa mai adawa** — ana sanya murabbaʼi nan take kuma umarnin yana fita. Shigar da daidaitawa yana aiki a nan ma. Don faɗi/tsayi madaidaici, duba [Dimension entry](#dimension-entry) a ƙasa.

```
  ● (dannawa ta farko)────────────┐
  |                          |
  |   preview mai rai yana bin |
  |   mai nuni bayan mataki 2  |
  └──────────────────────────● (dannawa ta biyu)
```

Dannawa biyun na iya kasancewa kowace nauʼi na kusurwoyi masu adawa a diagonal — hagu-sama + dama-ƙasa, ko hagu-ƙasa + dama-sama, da sauransu. Tsari ba ya damuwa.

## Shigar da daidaitawa

A kowace kusurwa za ka iya rubuta matsayi madaidaici:

1. Rubuta ƙimar X.
2. Danna `,` — tashar umarni tana nuna `[X], [Y{cursor}]`.
3. Rubuta ƙimar Y.
4. Danna **Enter** don sanya kusurwar.

## Dimension entry

Bayan sanya kusurwa ta farko, danna **G** a kowane lokaci don rubuta faɗi da tsayin murabbaʼi madaidaici maimakon neman kusurwa mai adawa ta dannawa mai zaman kanta:

1. **Rubuta faɗi** ka danna **Enter**.
2. **Rubuta tsayi** ka danna **Enter**.
3. Motsa mai nuni — murabbaʼi yanzu an daure shi zuwa kusurwa ta farko a girman da aka rubuta, sai dai shugabancin da yake miƙewa zuwa ga kwatar mai nuni ne kaɗai yake canzawa.
4. **Danna** don sanya murabbaʼi a wannan shugabanci.

Danna `G` a mataki na zaɓen shugabanci don kashe shigar da girma ka koma zaɓen kusurwar kishiya; sake danna `G` don sake shigar da faɗi da tsayi, an riga an cika su da abin da ka rubuta.

Ana **tunawa da** faɗi da tsayin da aka rubuta kuma suna bayyana a matsayin ƙima da aka riga aka sanya a karo na gaba da za a yi amfani da Dimension entry.

## Marfe na maɓallan madannai

| Maɓalli | Aiki |
|-----|--------|
| `0`–`9`, `.`, `-` | Fara shigar da daidaitawar X |
| `,` | Kulle X ka koma shigar da Y |
| `G` | Bayan kusurwa ta farko, kunna shigar da girma; sake dannawa don kashewa |
| `Enter` / `Space` | Tabbatar da daidaitawa, faɗi ko tsayin da aka rubuta |
| `Escape` | Soke |

Gefunan koyaushe a kwance da a tsaye ne — babu kulle-kusurwa ga umarnin rectangle.

## Gyaran grip — sake tsara bayan ƙirƙira

Rectangle da aka zaɓa yana nuna grips a kowace vertex kuma a tsakiyar kowace gefe:

| Grip | Matsayi | Aikinsa |
|------|----------|--------------|
| **Kusurwa** | Kowace ɗaya daga cikin vertices 4 | Ja don motsa wannan vertex; gefuna biyu makwabta suna miƙewa don bi — kusurwar mai adawa yana ci gaba da tsaye |
| **Tsakiyar gefe** | Tsakiyar kowace ɗaya daga cikin gefuna 4 | Ja don motsa ƙarshe biyun na wannan gefe tare, tare da kiyaye tsawo da kusurwar gefen |

Jan grip na kusurwa yana mayar da rectangle zuwa mahauba mai kusurwa huɗu wanda ba murabbaʼi ba ne. Don canza girman murabbaʼi kuma ya ci gaba da zama murabbaʼi, ja tsakiyar gefe kai tsaye waje, ko yi amfani da [Stretch](../stretch/).

## Zaɓen murabbaʼai

Domin murabbaʼi polyline ne, zaɓi yana aiki iri ɗaya:

| Hanya | Hali |
|--------|-----------|
| **Danna** | Yana zaɓen idan dannawa ta sauka a kowace gefe hudu |
| **Ja dama** (mai tsauri) | Dukkan vertices huɗu dole ne su kasance cikin akwatin zaɓi |
| **Ja hagu** (mai haɗuwa) | Kowace gefe da ta taɓa gefen akwatin yana zaɓen dukkan murabbaʼi |

## Umarnin gyara da ake goyon baya

Dukkan umarnin gyara na polyline suna aiki. Murabbaʼi polyline ne rufe, don haka [Trim](../trim/) zai iya yanke shi amma [Extend](../extend/) ba shi da ƙarshen da zai miƙe:

| Umarni | Abin da ke faruwa da murabbaʼi |
|---------|-------------------------------|
| [Move](../move/) | Yana motsa dukkan vertices huɗu da motsi iri ɗaya |
| [Copy](../copy/) | Yana ƙirƙirar murabbaʼi iri ɗaya a sabon matsayi |
| [Rotate](../rotate/) | Yana juya dukkan vertices huɗu a kewayen tabon tushe da aka zaɓa |
| [Mirror](../mirror/) | Yana yin madubi na dukkan vertices huɗu a kan axis na madubi |
| [Scale](../scale/) | Yana canza girman dukkan vertices huɗu iri ɗaya daga tabon tushe |
| [Offset](../offset/) | Yana ƙirƙirar murabbaʼi mai daidaici (ciki ko waje) a nisa kwaɓe |
| [Trim](../trim/) | Yana cire sashe tsakanin mahaɗai biyu, ya bar polyline buɗaɗɗiya |
| [Zagaye](../fillet/) | Yana zagaye kusurwa da baka mai taɓawa |
| [Sassaƙa](../chamfer/) | Yana sassaƙa kusurwa |
| [Wargaza](../explode/) | Yana raba murabbaʼin zuwa layuka huɗu daban |
| [Delete](../delete/) | Yana cire murabbaʼi daga zanen |

## Abubuwan

Idan murabbaʼi ya zaɓa, panel na abubuwa yana nuna filayen iri ɗaya kamar kowace polyline:

**Gaba ɗaya**

| Abu | Tsoho | Ma'ana |
|----------|---------|---------|
| Launi | 256 (ByLayer) | Alamar launi ta ACI |
| Layer | `0` | Sanya layer |
| Nauʼin layi | ByLayer | Tsarin nauʼin layi mai suna |
| Girman nauʼin layi | 1 | Abin da aka canza girman tsarin nauʼin layi |
| Kaurin layi | ByLayer | Faɗin layi a allo da wajen bugawa |

**Geometry**

| Abu | Ma'ana |
|----------|---------|
| Closed | `true` ga sabon murabbaʼi da aka zana |
| Vertices | Daidaitawar dukkan kusurwoyi huɗu |

## Rectangle da Polyline da Line

| | Rectangle | Polyline | Line |
|---|-----------|---------|------|
| Yadda ake zanawa | Dannawa 2 (kusurwoyi) | Danna kowace vertex | Danna kowace ƙarshe |
| Nauʼin abu | `LWPOLYLINE` rufe | `LWPOLYLINE` buɗe ko rufe | `LINE` ga kowane sashi |
| Gefuna koyaushe orthogonal | Eh (a ƙirƙira) | Aʼa | Aʼa |
| Trim / Extend | Trim kaɗai | Trim; Extend idan buɗe | Eh |
| Mafi kyau don | Akwatuna, frames, yankunan mai kusurwa huɗu | Wajaje da hanyoyi masu sabani | Sassa daban-daban, layukan gini |

## DXF — Abin LWPOLYLINE

Ana ajiye murabbaʼai a matsayin abubuwan `LWPOLYLINE` rufe tare da vertices huɗu. Dukkan abubuwan — daidaitawar vertex, launi, layer, nauʼin layi, girman nauʼin layi, da kaurin layi —  suna juyawa ba tare da asara ba.

Babu wani nauʼin `RECTANGLE` na musamman a DXF. Idan an sake buɗe fayil, sifar tana bayyana a matsayin polyline rufe mai vertices huɗu maimakon murabbaʼi. Kowane mai kallon DXF ko editan da ke goyon bayan `LWPOLYLINE` (LibreCAD, FreeCAD, da sauransu) zai nuna shi daidai.
