---
title: Offset — Ƙirƙiri Kwafi masu Daidaici a Nisa Kwaɓe
description: Umarnin Offset yana ƙirƙirar kwafi mai daidaici na Line, Circle, Arc, Ellipse, Polyline ko Spline a nisan da aka rubuta. Ana shigar da nisan sau ɗaya kuma ana sake amfani da shi ga offsets masu yawa. Dannawa a gefe yana bayyana wace shugabanci kwafin ke bayyana.
keywords: [umarnin offset CAD, kwafi mai daidaici CAD, offset layi CAD, offset da'ira CAD, offset polyline CAD, offset concentric, kulmanlab]
group: edit
order: 11
---

# Offset

Umarnin `Tazara` yana ƙirƙirar kwafi mai daidaici na abu a nisa ta hankalta kwaɓe, ko yana motsa abin zuwa can. Ka rubuta nisan sau ɗaya, sannan ka danna abubuwa ka zaɓi gefe — umarnin yana ci gaba da zama a shirye a nisan iri ɗaya don ka iya yin offset ga abubuwa masu yawa a zaman ɗaya.

Nauʼukan abu da ake goyon baya: **Line, Circle, Arc, Ellipse, Polyline** (ciki har da Rectangles) da **Spline**.

Tambayar nisa tana nuna `[Kwafi=kunne]`. Rubuta `K` don kashe shi, sai kowace offset ta ɗauki wurin abin da ka zaɓa maimakon a ƙara ta a gefensa; yana sake kasancewa a kunne lokaci na gaba da ka fara Offset. Ana cika nisan ƙarshe da ka yi amfani da shi: danna **Enter** don karɓarsa, ko kawai ka rubuta sabo.

Ana zana offset na spline a matsayin sabon spline mai santsi ta tabo da ke nisan da aka saita daga asalin. Inda curve ɗin ya lanƙwasa sosai fiye da yadda nisan zai ɗauka, ana yanke madaukai, don haka sakamakon zai iya fitowa a guntaye da yawa.

## Amfani da offset

1. Rubuta `Tazara` a tashar umarni ko danna maɓallin kayan aiki na **Offset**.
2. **Rubuta nisan offset** ka danna **Enter** ko **Space**.
3. **Danna abu** don yin offset — idan abin ba nauʼin da ake goyon baya ba ne, saƙon kuskure yana bayyana kuma za ka iya danna wani abu daban.
4. **Motsa mai nuni** zuwa gefen da kwafin ya kamata ya bayyana — preview mai rai yana bi.
5. **Danna** don sanya kwafin offset.

Bayan kowace sanyawa umarnin yana komawa mataki na 3 a **nisa iri ɗaya**, a shirye don offset na gaba. Danna **Enter** ko **Space** yayin jira don kammala umarnin, ko **Escape** don soke shi.

```
  Nisa: 10

  ─────────────────    ← layin asali
  ─────────────────    ← kwafin offset (unit 10 a ƙasa)
```

## Hali na offset ga kowace abu

| Abu | Yadda ake lissafa offset |
|--------|---------------------------|
| **Line** | Layi mai daidaici an motsa shi ta hankalta ga shugabancin asali |
| **Circle** | Da'ira concentric; danna waje → radius mafi girma, ciki → radius mafi ƙarami |
| **Arc** | Baka concentric a sabon radius; ana kiyaye zango na kusurwa iri ɗaya |
| **Ellipse** | Semi-axes biyu suna ƙaruwa ko raguwa da nisa iri ɗaya |
| **Polyline** | Kowace sashe offset daban; sassan offset makwabta suna miter a kusurwoyi. Inda polyline ya fi nisan kunkunta, sakamakon zai iya fitowa a guntaye da yawa, ko ya ƙi fitowa kwata-kwata |
| **Spline** | Curve mai gudana a daidaice da asalin a nisan offset |

Ga **Circle**, **Arc**, da **Ellipse**: idan offset ta ciki za ta rage radius ko semi-axis zuwa sifili ko ƙasa, ba a yin amfani da offset.

## Marfe na maɓallan madannai

| Maɓalli | Aiki |
|-----|--------|
| `0`–`9`, `.` | Ƙara lamba zuwa ƙimar nisan |
| `K` | Kunna ko kashe Kwafi (tambayar nisa) |
| `Backspace` | Share tsohon harafi na ƙarshe da aka rubuta |
| `Enter` / `Space` (yayin rubuta nisa) | Tabbatar da nisan da aka rubuta ka ci gaba zuwa zaɓen abu |
| `Enter` / `Space` (yayin jira, jiran abu na gaba) | Kammala umarnin Offset |
| `Escape` | Soke umarnin |

## Bayanin tsarin aiki

Nisan yana ci gaba da tsaye yayin da umarnin ke gudana, kuma ana sake ba ka shi lokaci na gaba da ka fara shi. Wannan yana sa ya zama mai inganci don yin offset ga abubuwa masu yawa a mataki iri ɗaya — rubuta nisan sau ɗaya, sannan danna ka zaɓi gefe ga kowane abu a jere.

## Offset da Copy

| | Offset | Copy |
|---|--------|------|
| Motsi | Ta hankalta ga geometry na abu | Vector mai sabani (tushe → manufa) |
| Abubuwan da ake goyon baya | Line, Circle, Arc, Ellipse, Polyline, Spline | Dukkan nauʼukan abu |
| Shigar da nisa | An rubuta kafin zaɓen abu | An rubuta ko danna bayan zaɓi |
| Mafi kyau don | Layuka masu daidaici, da'irori concentric, hanyoyi na ciki/waje | Sanya kwafi a matsayi masu sabani |
