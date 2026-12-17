---
title: "Dimension Diameter — Alamar Cikakken Diameter na Da'ira/Baka"
description: "Umarnin Dimension Diameter yana sanya girma-girma na diameter (mai gaba da alamar diameter) a kan baka ko da'ira ta tsakiya. Motsa mai nuni don juya layin girma-girma zuwa kowace kusurwa. Cikakken juyawa a DXF a matsayin abubuwan diameter na DIMENSION."
keywords: [girma-girma diameter CAD, dimdiameter, tsara alamar diameter na da'ira, girma-girma diameter na baka, alamar diameter CAD, kulmanlab]
group: markup
order: 8
---

# Dimension Diameter

Umarnin `MaauninDiamita` (gajeren suna `ddi`) yana sanya girma-girma na diameter a kan baka ko da'ira. Idan kibiya tana cikin da'irar, layin girma-girma yana rufe cikakken diameter — yana wucewa ta tsakiya tsakanin tabo biyu na baka masu adawa. Idan tana waje, yana zama layin nuni daga tabon baka na kusa zuwa alamar. Alamar tana karanta `⌀<ƙima>`. Don yin alamar radius kaɗai daga tsakiya zuwa gefe ɗaya, yi amfani da [Dimension Radius](../dim-radius/).

## Yanayin girma-girma na diameter

```
  ●──────────── ⌀10.00 ─────────────●
  (tabon baka na nesa)         (tabon baka na kusa / gefen rubutu)
```

- **Layin girma-girma** — idan alamar tana ciki, yana rufe cikakken diameter da kibiyoyi a tabon baka biyun; idan tana waje, layin nuni mai kibiya ɗaya a tabon baka na kusa.
- **Tabon baka na kusa** — tabon circumference a gefen mai nuni (inda alamar rubutu take zaune).
- **Tabon baka na nesa** — tabon da ke adawa a diameter.
- **Alama** — `⌀` sannan ƙimar diameter.

## Sanya girma-girma na diameter

1. Rubuta `MaauninDiamita` (ko `ddi`) a tashar umarni ko danna maɓallin kayan aiki na **Dimension Diameter**.
2. **Danna baka ko da'ira** don zaɓen ta.
3. **Motsa mai nuni** don juya layin girma-girma zuwa kusurwar da ake so.
4. **Danna** don sanya girma-girma.

Ana iya zaɓen abubuwan **Arc** da **Circle** kawai.

## Marfe na maɓallan madannai

| Maɓalli | Aiki |
|-----|--------|
| `Escape` | Soke |

## Dimension Diameter da Dimension Radius

| | Dimension Diameter | Dimension Radius |
|---|-------------------|-----------------|
| Yana aunawa | Cikakken diameter (2 × radius) | Radius (tsakiya zuwa gefe) |
| Layin girma-girma | Gefe → gefe ta tsakiya, ko layin nuni daga bakan idan alamar tana waje | Layin nuni na radius daga bakan zuwa alamar |
| Gaban alama | `⌀` | `R` |
| Kibiyoyi | Biyu idan alamar tana ciki, ɗaya idan tana waje | Ɗaya (a tabon baka) |
| Mafi kyau don | Girma-girma na cikakken ramin da'ira ko shaft | Yin alamar gefe ɗaya na fasali mai lanƙwasa |

## Gyara alamar — simple mode

**Danna sau biyu** girma-girma na diameter da aka sanya don buɗe naʼurar gyaran rubutu a **simple** mode. An riga an cika naʼurar da ƙimar da ake nunawa yanzu (misali `⌀10.00`) don ka iya sanya mai nuni ka gyara ta kai tsaye.

| Fasali | Hali |
|---------|-----------|
| Bold / Italic / Font / Height | Yana shafar dukkan **alamar** lokaci guda |
| Tsari na kowane harafi | Ba a goyon baya |
| `Enter` | Yana tabbatar da ƙima ya rufe naʼurar |
| Layi da yawa | Ba a goyon baya |

Duba [Naʼurar Gyaran Rubutu — simple mode](../../interface/text-editor/#yanayin-simple) don cikakken bayani.

## DXF — Abin diameter na DIMENSION

Girma-girma na diameter ana ajiye su a matsayin abubuwan `DIMENSION` tare da geometry na nauʼin diameter, suna ajiye matsayin tabon baka biyu da ƙimar diameter da aka auna (2 × radius). Dukkan abubuwan suna juyawa ba tare da asara ba.


## Tsarin naúra da daidaito

Kadarar **Unit Format** a taga na kaddarori tana zaɓar yadda ake rubuta ma'auni: Scientific, Decimal (tsoho), Engineering, Architectural, Fractional ko System, wanda ke bin salon lambobin tsarinka. **Precision** tana lissafa zaɓukanta kamar yadda tsarin da aka zaɓa yake rubuta su — misali, juzu'in inci a Architectural da Fractional. Ana karanta tsarin naúra na DXF kansa, kuma sababbin ma'aunin girma suna ɗaukar saituna biyu daga [DimensionStyle](../dimension-style/) na yanzu. Ana rubuta juzu'i a layi ɗaya, ba a jere ba.

## Salon aunawa

Sabbin ma’auni suna kwafin [salon aunawa](../dimension-style/) na yanzu, ciki har da kibiyoyi, layukan taimako, rubutu, daidaito, jeri, tazara da firam. Ana kwafin ƙima lokacin ƙirƙira; gyaran salo daga baya ba ya canza ma’aunin da ke akwai.
