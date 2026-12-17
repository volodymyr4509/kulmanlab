---
title: Dimension Angular — Auna Kusurwoyi Tsakanin Layi, Baka, Da'ira
description: Umarnin DimensionAngular yana sanya bayanin girma-girma na angular a kan layi, baka, ko da'ira. Yana goyon bayan yanayin kusurwar layi biyu, zango na baka, da yanayin sector na da'ira.
keywords: [girma-girma angular CAD, girma-girma kusurwa, auna kusurwa tsakanin layi, DimensionAngular, girma-girma baka, bayani kusurwa, alamar kusurwa CAD, kulmanlab girma-girma angular]
group: markup
order: 9
---

# Dimension Angular

Umarnin `MaauninKusurwa` yana sanya bayanin **girma-girma na angular** a kan zanen a matsayin baka. Yana auna kuma yana tsara alama kusurwar tsakanin layi biyu, zangon baka, ko sector na da'ira.

## Yadda ake kunnawa

Danna maɓallin kayan aiki na **Dimension Angular** a panel na Bayani, ko rubuta `MaauninKusurwa` (ko `dan`) a tashar umarni.

## Yanayi uku na shigarwa

Dannawa ta farko tana bayyana wace yanayi ake amfani da shi:

### Layi biyu

1. **Danna layi na farko.** Matsayin mai nuni yana bayyana wace gefe na layin ake amfani da shi.
2. **Danna layi na biyu.** Layi biyun dole ne su haɗu (ana lissafa mahaɗa kai tsaye; ba dole ne ya kasance a bayyane a fuskar allo ba).
3. **Danna don sanyawa** bakan girma-girma. Motsa mai nuni don zaɓen radius da wace sector na kusurwa ake baiwa alama — bayani yana bin mai nuni zuwa duk gefen da kake a kai na kusurwar.

Layi masu daidaici ba za su iya samar da girma-girma na angular ba; umarnin yana yin banza da dannawa ta biyu idan layukan ba su haɗuwa ba.

### Baka

1. **Danna baka.** Ana ƙirƙirar girma-girma nan take daga kusurwar farko ta bakan zuwa kusurwar ƙarshe, ta amfani da tsakiyar bakan a matsayin kusurwa.
2. **Danna don sanyawa** bakan girma-girma a radius da ake so.

### Da'ira

1. **Danna da'ira.** Ƙarshen kusurwa na farko yana snap zuwa tabo mafi kusa a kan da'irar.
2. **Danna tabo na biyu** a kan da'irar don bayyana ƙarshen kusurwa na biyu.
3. **Danna don sanyawa** bakan girma-girma.

## Marfe na maɓallan madannai

| Maɓalli | Aiki |
|-----|--------|
| `Escape` | Soke umarnin |

## Bayanan hali

- Bakan girma-girma koyaushe ana zana shi a gefen kusurwar da ka sanya shi — motsa mai nuni ta cikin kusurwar don juyawa zuwa kusurwar mai ƙari.
- Ana rubuta kusurwar da aka auna a tsarin raka'ar kusurwa na salon yanzu (digirin goma ta asali) kuma tana sabuntawa a lokaci na rai yayin da kake motsa mai nuni a lokacin sanyawa.
- Bayanin da aka samu abin `MaauninKusurwa` ne cikakke da aka ajiye a layer na yanzu. Ana iya daidaita abubuwan bayyanarsa (girman kibiya, tsayin rubutu, tsawon layin extension) a panel na Properties.
- Ana fitar da ma'aunin kusurwa zuwa JSON da DXF duka, kuma a DXF ana rubuta su a matsayin abubuwan `DIMENSION` na yau da kullun.

## Gyara alamar — simple mode

**Danna sau biyu** girma-girma na angular da aka sanya don buɗe naʼurar gyaran rubutu a **simple** mode. An riga an cika naʼurar da ƙimar da ake nunawa yanzu don ka iya sanya mai nuni ka gyara ta kai tsaye.

| Fasali | Hali |
|---------|-----------|
| Bold / Italic / Font / Height | Yana shafar dukkan **alamar** lokaci guda |
| Tsari na kowane harafi | Ba a goyon baya |
| `Enter` | Yana tabbatar da ƙima ya rufe naʼurar |
| Layi da yawa | Ba a goyon baya |

Duba [Naʼurar Gyaran Rubutu — simple mode](../../interface/text-editor/#yanayin-simple) don cikakken bayani.

## Umarni masu alaƙa

- [Dimension Linear](../dim-linear/) — girma-girma a kwance ko a tsaye
- [Dimension Aligned](../dim-aligned/) — girma-girma mai daidaici da tabo biyu
- [Dimension Radius](../dim-radius/) — girma-girma na radius ga baka da da'ira
- [Dimension Diameter](../dim-diameter/) — girma-girma na diameter ga da'ira


## Tsarin naúra da daidaito

Kadarar **Unit Format** tana zaɓar yadda ake rubuta kusurwa: Decimal Degrees (tsoho), Deg/Min/Sec, Gradians ko Radians. **Precision** tana bin tsarin; a Deg/Min/Sec tana lissafa kawai daidaiton da ake karantawa daban. **Ext Line Offset** yana saita rata a farkon kowane layin tsawo kuma ana ɗaukarsa daga [DimensionStyle](../dimension-style/) lokacin da ake zana ma'aunin girma.

## Salon aunawa

Sabbin ma’auni suna kwafin [salon aunawa](../dimension-style/) na yanzu, ciki har da kibiyoyi, layukan taimako, rubutu, daidaito, jeri, tazara da firam. Ana kwafin ƙima lokacin ƙirƙira; gyaran salo daga baya ba ya canza ma’aunin da ke akwai.
