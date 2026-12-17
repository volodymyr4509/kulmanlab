---
title: Mirror — Yin Madubi na Abubuwa a Kan Axis mai Tabo Biyu
description: Umarnin Mirror yana yin madubi na abubuwan da aka zaɓa a kan layin madubi wanda aka bayyana da dannawa biyu. A tsoho ana riƙe na asali kuma ana ƙara kwafi masu madubi. Axis ɗin na iya kasancewa a kowace kusurwa kuma yana kulle zuwa matakin bin kusurwa.
keywords: [umarnin mirror CAD, madubin abubuwa CAD, madubi na daidaici CAD, juyawa abubuwa CAD, axis na madubi CAD, kulmanlab]
group: edit
order: 4
---

# Mirror

Umarnin `Madubi` yana yin madubi na abubuwan da aka zaɓa a kan axis mai tabo biyu. A tsoho yana riƙe na asali kuma yana ƙara kwafi masu madubi; idan an kashe **Kwafi** yana juya abubuwan da aka zaɓa a inda suke.

## Hanyoyi biyu na farawa

**Zaɓi tukuna, sannan yi madubi** — zaɓi abubuwa tukuna, sannan kunna:

1. Zaɓi wani abu ɗaya ko fiye a kan canvas.
2. Rubuta `Madubi` a tashar umarni ko danna maɓallin kayan aiki na **Mirror**.
3. **Danna tabo na farko** na axis na madubi, ko rubuta `X,Y` ka danna **Enter** don daidaitawa madaidaiciya.
4. **Danna tabo na biyu** — ana sanya kwafi masu madubi kuma umarnin yana fita. Shigar da daidaitawa yana aiki a nan ma.

**Kunna, sannan zaɓi** — fara umarnin ba tare da zaɓi ba:

1. Rubuta `Madubi` ko danna maɓallin kayan aiki.
2. **Zaɓi abubuwa** — danna don canza zaɓi, ko ja don zaɓi ta yanki.
3. Danna **Enter** ko **Space** don tabbatar da zaɓi.
4. **Danna tabo na farko**, sannan **danna tabo na biyu** na axis na madubi (shigar da daidaitawa ana samu a matakan biyu).

```
  Asali:              Axis na madubi:      Sakamako:
                     |
  [abu A]      →    |    →    [abu A] + [A na madubi]
                     |
```

Preview mai rai na kwafin madubi yana bin mai nuni yayin da kake sanya tabon axis na biyu.

## Zaɓin Kwafi

Tambayoyin axis biyun suna nuna `[Kwafi=kunne]`. Rubuta `K` don sauya shi: idan yana `kashe`, ana maye gurbin na asali da hotunan madubinsu maimakon riƙe su. Mirror yana farawa da Kwafi a kunne a kowane lokaci. Harafin yana bin yaren mu'amala.

## Axis na madubi

Axis layi ne mara ƙarshe ta tabo biyun da aka danna. Zai iya kasancewa a kowace kusurwa:

- Motsa mai nuni kusa da **alkiblar bin kusurwa** (matakan 45° a tsoho) kuma axis yana kulle zuwa wannan kusurwar — mai amfani ga madubantar a kwance, a tsaye, ko a diagonal masu tsafta.
- Danna nesa da yankin snap ga axis mai kusurwa kyauta.

## Shigar da daidaitawa

A kowane mataki na tabon axis, rubuta madaidaicin matsayi maimakon dannawa:

1. Rubuta ƙimar X.
2. Danna `,` — tashar umarni tana nuna `[X], [Y{cursor}]`.
3. Rubuta ƙimar Y.
4. Danna **Enter** don tabbatarwa.

## Marfe na maɓallan madannai

| Maɓalli | Aiki |
|-----|--------|
| `Enter` / `Space` | Tabbatar da zaɓi |
| `0`–`9`, `.`, `-` | Fara shigar da daidaitawar X |
| `,` | Kulle X ka koma shigar da Y |
| `Backspace` | Share tsohon harafi na ƙarshe da aka rubuta |
| `Enter` | Tabbatar da daidaitawar da aka rubuta |
| `K` | Kunna ko kashe Kwafi (tambayoyin axis) |
| `Escape` | Soke ka sake saita |

## Zaɓi a lokacin umarnin

| Hanya | Hali |
|--------|-----------|
| **Danna** | Yana canza zaɓi na abin da ke ƙarƙashin mai nuni |
| **Ja dama** (mai tsauri) | Yana ƙara abubuwan da suke cikakke cikin akwatin |
| **Ja hagu** (mai haɗuwa) | Yana ƙara abubuwan da suke taɓa akwatin |
| **Enter** / **Space** | Yana tabbatar da zaɓi |

## Abin da ake madubantarwa

Ana goyon bayan kowane nauʼin abu. Ana madubantar geometry ta hanyar lissafi a kan axis:

| Abu | Abin da ke canzawa |
|--------|-------------|
| Line | Ƙarshe biyun an madubantar su |
| Circle | An madubantar tsakiya; radius ba ya canzawa |
| Arc | An madubantar tsakiya; ana sake lissafa kusurwar farko da ƙarshe a kan axis |
| Ellipse | An madubantar tsakiya; shugabancin axis babba an juya shi a kan axis |
| Polyline / Rectangle | Kowace vertex an madubantar ta |
| Text | An madubantar tabon anchor; mahrukin rubutu **ba** a juye shi ba |
| Spline | Dukkan control vertices / fit points an madubantar su |
| Block reference | Ana juya shi gaba ɗaya, don haka rubutun da block ya zana yana karantuwa a juye; rubutun attribute yana nan ana iya karanta shi |

## Mirror da Copy

| | Mirror | Copy |
|---|--------|------|
| Na asali | Ana riƙe su, sai idan an kashe Kwafi | Koyaushe riƙe |
| Matsayin sabon abu | An madubantar a kan axis | An motsa da vector na motsi |
| Mafi kyau don | Ƙira masu daidaici, fasaloli biyu-biyu | Maimaita geometry a kowace shugabanci |
