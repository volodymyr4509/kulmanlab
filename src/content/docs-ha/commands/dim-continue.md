---
title: Dimension Continue — Sarƙar Girma-girma daga Layin Tushe
description: Umarnin Dimension Continue yana tsawaita sarƙar girma-girma daga layin extension na biyu na girma-girma na ƙarshe da aka sanya. Yana gado kusurwar, motsi, girman kibiya, da tsayin rubutu na girma-girma tushe kai tsaye. Yana aiki da tushen layi da tushen daidaici duka.
keywords: [CAD dimension continue, dimcontinue, sarƙar girma-girma CAD, girma-girma tushe, ci gaba da jerin girma-girma, kulmanlab]
group: markup
order: 6
---

# Dimension Continue

Umarnin `MaauniCiGaba` (gajeren suna `dco`) yana sarƙar sabbin girma-girma daga **layin extension na biyu** na girma-girma da ke akwai. Ana sanya kowane sabon sashi a kan axis na awo iri ɗaya kuma a motsi na layin girma-girma iri ɗaya kamar tushe. Ana kwafin kan kibiya, girma, tsawon layukan extension, daidaito da tsarin raka'a daga tushe kai tsaye; font, mai kauri, mai karkata, firam da tazarar rubutu ba a kwafa su.

## Yadda girma-girma masu sarƙa suke kama

```
  |←— 3.00 —→|←— 2.50 —→|←— 4.00 —→|
  |           |           |           |
  ●           ●           ●           ●
  p1        p2 (tushe    p3           p4
           ext2 → sabon farawa)
```

Kowace murabbaʼi abin `DIMENSION` daban ne. Suna raba matsayin layin girma-girma da shugabancin awo iri ɗaya.

## Fara sarƙa

1. Rubuta `MaauniCiGaba` (ko `dco`) a tashar umarni ko danna maɓallin kayan aiki na **Dimension Continue**.
2. **Ana zaɓar maka tushen** — girma-girma na layi ko daidaitacce na ƙarshe a zanen, ba tare da bukatar dannawa ba.
3. **Sai idan zanen ba shi da ko ɗaya** ake tambayarka ka danna girma-girma tushe — da farko ka sanya ɗaya mai layi ko daidaitacce.
4. **Danna asalin layin extension na gaba** — preview yana nuna sabon girma-girma yayin da kake motsa mai nuni. Ko rubuta `X,Y` ka danna **Enter** don daidaitawa madaidaiciya.
5. Ci gaba da dannawa (ko rubutu) don tsawaita sarƙa. Kowace girma-girma da aka sanya ta zama sabon tushe kai tsaye.
6. Danna **Enter**, **Space**, ko **Escape** don kammala sarƙa.

## Abin da ake gado daga girma-girma tushe

| Abu | An gada daga tushe |
|----------|---------------------|
| Shugabanci/kusurwar awo | Eh — an kulle ga dukkan sarƙa |
| Motsi na layin girma-girma (nisa daga tabon da ake aunawa) | Eh |
| Girman kibiya | Eh |
| Tsayin rubutu | Eh — na salon tushe, ba wanda aka canja a kansa daga baya ba |
| Motsi da tsawon layin extension | Eh |
| Daidaiton rubutu | Eh |
| Kan kibiya | Eh |
| Daidaito da tsarin raka'a | Eh |
| Font, mai kauri, mai karkata | A'a — rubutu na asali kawai |
| Firam da tazarar rubutu | A'a — babu firam, tazara ta asali |
| Launi, nauʼin layi, kaurin layi | Eh |
| Layer | Aʼa — yana amfani da layer na yanzu |

## Kulle-shugabanci na awo

Shugabancin awo na sarƙar an **kwaɓe zuwa kusurwar girma-girma tushe**:

- Tushe na layi (H) → dukkan ci-gaba suna auna nisa a kwance (Δ X).
- Tushe na layi (V) → dukkan ci-gaba suna auna nisa a tsaye (Δ Y).
- Tushe mai daidaici a kowace kusurwa → dukkan ci-gaba suna auna a kan wannan kusurwar iri ɗaya.

Ba za ka iya canza shugabanci a tsakiyar sarƙa ba. Fara sabon [Dimension Linear](../dim-linear/) ko [Dimension Aligned](../dim-aligned/) don auna a wani shugabanci daban.

## Marfe na maɓallan madannai

| Maɓalli | Aiki |
|-----|--------|
| `0`–`9`, `.`, `-` | Fara shigar da daidaitawar X |
| `,` | Kulle X ka koma shigar da Y |
| `Backspace` | Share tsohon harafi na ƙarshe da aka rubuta |
| `Enter` | Tabbatar da daidaitawa da aka rubuta, ko kammala sarƙa idan babu shigarwa a tsari |
| `Space` / `Escape` | Kammala sarƙa |

## Dimension Continue da sabon farawa

| | Dimension Continue | Dimension Linear / Aligned |
|---|-------------------|--------------------------|
| Tabon farawa | An kwaɓe a ext2 na tushe na ƙarshe | Danna a ko'ina |
| Kusurwa | An kulle zuwa tushe | Kyauta |
| Motsi | An gada daga tushe | An saita ta mai nuni ko rubutu |
| Salo | Galibi an gada daga tushe | Salo na yanzu |
| Mafi kyau don | Awo masu tarawa a jere | Girma-girma na farko ko canza shugabanci |

## Gyara alamomi bayan sanyawa — simple mode

**Danna sau biyu** kowace girma-girma a sarƙa don buɗe naʼurar gyaran rubutu a **simple** mode. Kowane sashi mai zaman kansa ne kuma ana iya gyara shi daban.

| Fasali | Hali |
|---------|-----------|
| Bold / Italic / Font / Height | Yana shafar dukkan **alamar** lokaci guda |
| Tsari na kowane harafi | Ba a goyon baya |
| `Enter` | Yana tabbatar da ƙima ya rufe naʼurar |
| Layi da yawa | Ba a goyon baya |

Duba [Naʼurar Gyaran Rubutu — simple mode](../../interface/text-editor/#yanayin-simple) don cikakken bayani.

## DXF — Abubuwan DIMENSION

Kowane sashi a sarƙar ana ajiye shi a matsayin abin `DIMENSION` mai zaman kansa a fayil ɗin DXF. Ba a haɗa su a fayil ɗin ba — suna raba abubuwa domin an ƙirƙira su daga tushe iri ɗaya, amma kowane ana iya gyara shi daban bayan sanyawa.


## Salon aunawa

Ma’auni na farko a sarka yawanci yana kwafin [salon aunawa](../dimension-style/) na yanzu. Daga nan kowace ci gaba tana kwafin abubuwan da aka jera a sama daga ma'aunin tushe maimakon salon yanzu, ko da salon yanzu ya sauya yayin da kake aiki.
