---
title: "Pagsubaybay sa pag-snap sa object — Mag-snap sa Reference Line ng Naka-pin na Punto"
description: "Hinahayaan ka ng pagsubaybay sa pag-snap sa object na mag-pin ng snap point sa pag-hover nang kalahating segundo, pagkatapos ay subaybayan ang cursor sa mga dashed na pahalang at patayong reference line na dumadaan sa naka-pin na punto — ihanay ang bagong geometry sa mga umiiral na punto nang walang construction line."
keywords: [vector pins, object snap tracking, mga reference line, pagsubaybay ng paghahanay, snap tracking CAD, mga construction line, kulmanlab]
group: interface
order: 2
---

# Pagsubaybay sa pag-snap sa object

Ang **pagsubaybay sa pag-snap sa object** ay tulong sa pagguhit para maihanay ang bagong geometry sa mga umiiral na punto nang hindi gumuguhit ng construction line. Mag-hover sa snap point nang kalahating segundo para *i-pin* ito — magpo-project ang pin ng mga di-nakikitang pahalang at patayong reference line, at sasapit dito ang cursor tuwing lalapit.

Kinokontrol ang feature ng button na **Pagsubaybay sa pag-snap sa object** (`OTRACK`) sa control bar. **Naka-on ito bilang default**, at nananatili ang setting sa mga session. Nakalista rin ito sa ilalim ng **Tracking** sa window ng [Drafting Settings](../../commands/object-snap-settings/).

## Pag-pin ng punto

1. Magsimula ng command na humihingi ng punto — [Line](../../commands/line/), [Circle](../../commands/circle/), [Move](../../commands/move/), at iba pa.
2. Ilipat ang cursor sa isang snap point ng umiiral na geometry — isang marker ng endpoint, midpoint, o center.
3. **Huwag igalaw ang cursor nang 500 ms.** May lumalabas na berdeng **plus** sa marker — naka-pin na ang punto.
4. Ulitin para mag-pin ng kasindami ng kailangan mo. Bawat pin ay patuloy na nagpo-project ng mga reference line nito.

Gumagana rin ang pag-pin sa labas ng command: ang pag-hover sa **grip** ng napiling entity ay nagpi-pin dito sa parehong paraan. Habang may command, kailangang naka-on ang **Pag-snap sa object**, dahil iyon ang naglalagay ng cursor sa mga snap point.

## Pagsubaybay sa mga reference line

Bawat naka-pin na punto ay nagpo-project ng dalawang hindi nakikitang reference line — isang **pahalang** at isang **patayo** — na dumadaan sa eksaktong mga coordinate nito. Habang ginagalaw mo ang cursor:

- Sa loob ng **12 px** mula sa patayong linya ng isang pin, ang cursor ay sasapit dito: isang dashed na accent na linya ang iginuguhit sa buong view na dumadaan sa pin, at isang **X marker** ang nagpapakita ng na-snap na posisyon. Ang iyong X coordinate ay ngayon *eksaktong* X ng pin.
- Ganoon din ang nalalapat sa pahalang na linya para sa Y coordinate ng pin.
- Malapit sa isang linya ng bawat oryentasyon — kahit mula sa **dalawang magkaibang pin** — ang cursor ay sasapit sa kanilang **intersection**, at ipapakita ang parehong dashed na linya. Nilalagay nito ang punto nang eksakto sa (X ng pin A, Y ng pin B).

```
                    ┆ (dashed, patayong linya ng pin ■)
                    ┆
   ■ pin A ┄┄┄┄┄┄┄┄ ✕ ← cursor na naka-snap sa intersection:
                    ┆    X mula sa pin B, Y mula sa pin A
                    ┆
                    ■ pin B
```

Ang mga na-snap na coordinate ay kinukuha nang direkta mula sa pin, kaya eksakto ang paghahanay — walang rounding o floating-point na paglihis.

## Priyoridad ng snap

**Nauuna** ang mga snap ng heometriya — endpoint, midpoint, center, interseksyon, tangent at perpendicular — kaysa sa mga reference line ng pin. Kung mas malapit ang cursor sa point snap kaysa sa reference line, ang point snap ang panalo. Pinupunan ng pin tracking ang mga puwang sa pagitan ng heometriya, hindi nito kailanman hinaharangan ang pag-snap sa mismong heometriya.

## Pagsasama sa angle lock

Gumagana ang pagsubaybay sa pag-snap sa object kasabay ng angle tracking (toggle na **ANGL** sa control bar). Kapag ikinandado ng command ang cursor sa isang angle-tracking ray:

- Ang cursor ay nananatiling nakatali sa naka-lock na direksyon.
- Ang pag-snap ng pin ay lumilipat sa pagtutok sa **mga intersection ng naka-lock na ray sa mga reference line ng pin** (sa unahan lamang ng pinagmulan ng ray).

Sinasagot nito ang mga tanong gaya ng *"saan tumatawid ang direksyong 45° mula sa huli kong punto sa taas ng center ng bilog na iyon?"* — ikandado ang anggulo, at sasapit ang cursor sa tagpuan. Gumagana ang pag-snap sa ray sa mga command na may angle locking, gaya ng Line, Polyline, Arc, Circle, Move, Copy, Area, Leader at ViewportCopy.

## Siklo ng buhay ng pin

Ang mga pin ay para sa kasalukuyang operasyon, hindi bilang permanenteng marker. Ang lahat ng pin ay binubura kapag:

| Kaganapan | Dahilan |
|-----------|---------|
| Isang **bagong command** ang tumakbo | Bawat operasyon ay nagsisimula sa malinis na hanay ng mga reference |
| **Natapos** ang tumatakbong command | Hindi na kailangan ang mga reference nito |
| Pinindot ang **Escape** | Karaniwang kanselahin-lahat na gawi |
| In-off ang **Pagsubaybay sa pag-snap sa object** | Inaalis ng pag-off sa feature ang state nito |
| Paglipat sa pagitan ng **model at paper space** | Ang mga coordinate ng pin ay para sa isang space lamang |

Sa loob ng iisang command maaari kang mag-pin, gumuhit, mag-pin ulit, at magpatuloy — nananatili ang mga pin sa bawat pag-click ng multi-point na command tulad ng Polyline.

## Karaniwang workflow

Pagguhit ng linyang nagsisimula nang direkta sa ilalim ng center ng isang bilog:

1. I-type ang `line` (o i-click ang Line button).
2. Mag-hover sa **center marker** ng bilog nang kalahating segundo — magiging berdeng plus ito.
3. Ilipat ang cursor pababa: malapit sa patayong linya ng bilog, ang cursor ay lalapat sa dashed na reference line.
4. Mag-click — ang linya ay magsisimula nang eksakto sa X coordinate ng bilog.
5. Ipagpatuloy ang linya gaya ng dati; ang pin ay mananatiling magagamit para sa mga susunod na punto.

## Mga Tala

- Gumagana ang 500 ms na hover sa mga snap point ng heometriya, gaya ng endpoint, midpoint at center — kasama ang iginuhit sa gitna ng command. Hindi nito pinipin ang interseksyon, tangent, perpendicular, nearest o grid snap.
- Walang nangyayari sa pag-hover sa puntong naka-pin na; walang pag-unpin sa hover. Linisin ang mga pin gamit ang **Escape** o pag-off ng **Pagsubaybay sa pag-snap sa object**.
- Ang snap distance para sa mga reference line ay parehong 12 screen pixel na ginagamit ng karaniwang point snapping, kaya pare-pareho ang pakiramdam sa anumang zoom level.
- Minamarkahan ng berdeng plus ang mga naka-pin na punto. Habang nakapatong ang cursor sa isa, lumalabas ang snap square sa paligid ng plus.
- Kapag naka-on ang **Extension** snap, ang tuwid na linyang nagtatapos sa isang naka-pin na punto ay nagpapatuloy lampas dito bilang may-tuldok na karugtong na masusundan ng cursor.
