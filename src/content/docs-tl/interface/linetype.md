---
title: Linetype Toolbar Picker — Kontrolin ang Dash Pattern
description: Itinatakda ng linetype picker sa toolbar ng KulmanLab CAD ang dash pattern ng lahat ng bagong guhit na entity. Sinusuportahan ang lahat ng linetype mula sa kasalukuyang DXF file pati ang mga built-in, Mula sa layer (ByLayer) at Continuous.
keywords: [CAD linetype, dash pattern, dashed na linya, DXF linetype, ByLayer linetype, kulmanlab]
group: interface
order: 4
---

# Linetype

Kinokontrol ng **linetype** chip sa toolbar ang dash pattern na naka-assign sa bawat bagong entity na iginuguhit mo. I-click ito para buksan ang picker dropdown.

## Mga Opsyon

| Value | Kahulugan |
|-------|---------|
| **From Layer** | Namamana ng entity ang linetype na naka-define sa layer nito. Ipinapakita bilang `ByLayer` sa DXF. |
| **Continuous** | Solid at unbroken na linya — walang dash pattern. |
| **Mga pinangalanang linetype** | Anumang dashed na linetype sa drawing (hal. `DASHED`, `CENTER`, `HIDDEN`, `PHANTOM`, …). Nagpapakita ang dropdown ng live preview ng bawat pattern at ng definition string nito. |

## Paano Ito Nalalapat

Ang napiling linetype ay nalalapat sa bawat entity na ginawa pagkatapos ng pagbabago. Hindi nito retroactive na naaapektuhan ang mga umiiral nang entity.

Para baguhin ang linetype ng mga umiiral na entity, piliin ang mga ito at i-edit ang **Linetype** field sa properties panel, o gamitin ang [MatchProperties](../../commands/match-properties/) para kopyahin ito mula sa ibang entity.

## Linetype Scale

May **Linetype Scale** property din ang bawat entity (default `1`). Pinaparami ng factor na ito ang dash pattern. Ang value na `2` ay ginagawang doble ang haba ng mga dash; ang `0.5` ay ginagawang kalahati ang haba. I-edit ito sa properties panel matapos pumili ng entity.

## Mga Available na Linetype

Inililista ng dropdown ang mga linetype ng kasalukuyang drawing. May karaniwang set na agad ang bagong drawing — `ACAD_ISO02W100` hanggang `ACAD_ISO15W100`, at `BORDER`, `CENTER`, `DASHDOT`, `DASHED`, `DIVIDE`, `DOT`, `HIDDEN` at `PHANTOM` kasama ang kanilang `2` at `X2` na laki. Kapag nag-import ng DXF, nauuna ang mga linetype sa `LTYPE` table nito, kasunod ang mga karaniwang hindi pinangalanan ng file.

Kung kailangan mo ng linetype na wala sa listahan, mag-import ng DXF file na mayroon nito — lalabas ito sa picker para sa drawing na iyon.

## DXF Compatibility

Iniimbak bilang string ang mga pangalan ng linetype sa mga record ng entity. Ang `ByLayer` at `ByBlock` ay karaniwang sentinel value ng DXF. Pinananatili sa export ang mga pinangalanang linetype at ang mga pattern nila ng dash, puwang at tuldok. Hindi ang mga hugis o tekstong naka-embed sa complex na linetype.
