---
title: "Pagsubaybay sa distansya — eksaktong haba mula sa naka-pin na punto"
description: Kapag naka-on ang pagsubaybay sa pag-snap sa object, ang pinakahuling naka-pin na punto ay maaaring maging anchor na pinagsusukatan ng angle tracking, kaya makakapag-type ka ng eksaktong haba at makakapaglagay ng punto sa tumpak na layo at anggulo mula sa umiiral na punto — pati ang unang punto ng hugis.
keywords: [distance tracking CAD, mag-type ng eksaktong distansya CAD, pagsubaybay sa pag-snap sa object, distance tracking mula sa pin, polar tracking CAD, eksaktong haba, direct distance entry, kulmanlab]
group: interface
order: 3
---

# Pagsubaybay sa distansya

Hinahayaan ka ng **Distance Tracking** na maglagay ng punto sa pamamagitan ng pag-type ng eksaktong haba sa halip na mag-click. Wala itong sariling button: bahagi ito ng [Pagsubaybay sa pag-snap sa object](../vector-pins/), na **naka-on bilang default** at nananatili ang setting sa mga session.

Maliit pero kapaki-pakinabang ang dagdag nito: ang **pinakahuling naka-pin na punto** ay nagsisilbing anchor na pinagsusukatan ng angle tracking. Kung wala ito, makakasukat lang ang command mula sa puntong nakolekta na nito mismo — kaya walang mapagsusukatan ang *unang* punto ng hugis.

## Magkasamang gumagana ang dalawang toggle

| Toggle | Papel |
|--------|-------|
| **Pagsubaybay sa pag-snap sa object** (`OTRACK`) | Nagbibigay ng reference point. Mag-hover sa snap point nang 500 ms para i-pin — tingnan ang [Pagsubaybay sa pag-snap sa object](../vector-pins/). |
| **ANGL** | Nagbibigay ng anggulo. Makakapag-type ka ng haba kapag naka-angle-lock na ang cursor, kaya itakda ang ANGL sa isang hakbang (10°, 20°, 30°, 45°, 90°, o custom) sa halip na Off. |

Kapag **Off** ang ANGL, walang hakbang ng anggulo na mapagkakandaduhan, kaya walang nakakandadong direksyon para sukatin ang haba mula sa pin.

## Paglalagay ng punto sa eksaktong distansya

1. I-on ang **Pagsubaybay sa pag-snap sa object** at itakda ang **ANGL** sa isang hakbang ng anggulo.
2. Magsimula ng utos na humihingi ng punto — [Line](../../commands/line/), [Circle](../../commands/circle/), [Rectangle](../../commands/rectangle/), at iba pa.
3. **Mag-pin ng reference point**: mag-hover sa umiiral na snap point hanggang may lumabas na berdeng plus.
4. Ilayo ang cursor mula sa pin, humigit-kumulang sa anggulong nais mo. Kapag lumapit ito sa isa sa mga hakbang ng ANGL, **magla-lock** ang direksyon — lilitaw ang isang tagapagpahiwatig ng pagsubaybay mula sa pin.
5. **I-type ang haba** at pindutin ang **Enter** o **Space**. Ilalagay ang punto nang eksakto sa layong iyon mula sa pin, sa gawi ng naka-lock na anggulo.

Sinasabi ng prompt sa terminal kung kailan ka makapag-type. Habang naka-lock, ganito ang mababasa:

```
Pumili ng panimulang punto o ilagay ang haba:
```

at lumalabas pagkatapos nito ang tina-type mong value.

## Bakit mahalaga ang unang punto

Ito ang kasong imposible sana kung wala ito. Sabihin nating kailangang magsimula ang isang linya nang eksaktong 250 yunit sa kanan ng isang umiiral na sulok:

1. Simulan ang [Line](../../commands/line/).
2. I-pin ang umiiral na sulok.
3. Gumalaw pakanan hanggang mag-lock ang direksyon sa 0°.
4. I-type ang `250`, pindutin ang **Enter**.

Nagsisimula na ngayon ang linya sa puntong 250 unit mula sa sulok, nang walang construction geometry at walang pagkukuwenta. Kung walang pin, wala pang nakolektang punto ang Line command, kaya walang mapagsusukatan *mula* sa na-type na haba — tantiyang click lang ang magagawa mo, o gumuhit ng construction line at burahin pagkatapos.

Para sa **ikalawa at mga sumunod** na punto, may sariling angkla na ang utos (ang naunang punto), at iyon ang unang ginagamit. Sinasangguni lamang ang pin bilang alternatibo kapag hindi naka-lock ang sarili mong angkla, kaya ang pag-pin ng isang bagay ay hindi umaagaw ng lock na mayroon ka na.

## Nagyeyelo ang lock kapag nag-type

Sa sandaling magsimula kang mag-type ng mga digit, hihinto na sa pagbabago ang angkla. Alinmang punto ang naka-lock nang dumating ang unang digit ang mananatiling angkla hanggang kumpirmahin mo o laktawan ang laman ng field — ang paggalaw ng mouse sa gitna ng pag-type ay hindi tahimik na maglilipat ng sukat sa ibang pin o sa sariling punto ng utos.

## Sanggunian sa keyboard

| Key | Aksyon |
|-----|--------|
| `0`–`9`, `.` | Idaragdag sa haba |
| `-` | Negatibong haba — binabaligtad ang direksyon sa gawi ng naka-lock na anggulo (unang karakter lamang) |
| `Backspace` | Buburahin ang huling karakter |
| `Enter` / `Space` | Ilalagay ang punto sa na-type na haba |
| `Escape` | Kanselahin ang utos; nabubura ang lock at ang na-type na halaga |

Opsyonal ang pag-type ng haba. Habang naka-lock ang direksyon ay maaari ka pa ring mag-click, at ipoproyekta ang punto sa naka-lock na anggulo.

## Saan ito gumagana

Available ang distance tracking sa karamihan ng mga command na humihiling na pumili ng punto, kabilang ang:

[Line](../../commands/line/), [Polyline](../../commands/polyline/), [Arc](../../commands/arc/), [Circle](../../commands/circle/), [Ellipse](../../commands/ellipse/), [Rectangle](../../commands/rectangle/), [Spline Cv](../../commands/spline-cv/), [Spline Fit](../../commands/spline-fit/), [Leader](../../commands/leader/), [Area](../../commands/area/), [Move](../../commands/move/), [Copy](../../commands/copy/) at [ViewportCopy](../../commands/viewport-copy/).

## Tingnan din

- [Pagsubaybay sa pag-snap sa object](../vector-pins/) — pag-pin ng mga punto at pagsubaybay sa mga reference line nito
- [Grid & Snap](../grid-snap/) — ang iba pang pantulong sa katumpakan sa control bar
- [Distance](../../commands/distance/) — pagsukat ng umiiral na distansya sa halip na mag-type ng bago
