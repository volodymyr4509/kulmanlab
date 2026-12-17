---
title: PageManager Command — I-edit ang Paper Size at Scale ng Layout
description: Binubuksan ng PageManager command ang page settings panel para sa isang layout, kung saan puwede mong baguhin ang paper format, orientation, at drawing units scale.
keywords: [page manager, layout settings, paper size, drawing scale, layout space, kulmanlab]
group: layouts
order: 3
---

# PageManager

Binubuksan ng `TagapamahalaNgPahina` command ang page settings dialog para sa isang layout, na nagpapahintulot sa iyong baguhin ang paper format, orientation, at ang scale sa pagitan ng drawing units at ng papel.

## Pagbukas ng Page Manager

- I-type ang `TagapamahalaNgPahina` sa terminal, **o**
- I-right-click ang layout tab sa ibaba (o ang canvas habang nasa layout na iyon) at piliin ang **Setup ng pahina**.

## Mga Setting

| Setting | Paglalarawan |
|---------|-------------|
| **Layout** | Kung sa aling layout ilalapat ang mga setting |
| **Laki ng pahina** | Karaniwang sukat ng sheet (A4, A3, A2, Letter, atbp.) |
| **Orientation** | Portrait o Landscape |
| **Scale** | Paano nagma-map ang drawing units sa papel: pumili sa listahan, o mag-type ng sarili mo bilang ganito karaming mm o pulgada = ganito karaming yunit |

I-click ang **OK** o pindutin ang `Enter` para ilapat; isinasara ito ng **Kanselahin**, `Escape` o pag-click sa labas ng window nang walang pagbabago.

Ang pagpapalit ng scale ay proporsyonal na nire-rescale ang lahat ng viewport sa layout para manatili sa parehong lugar sa sheet. Hindi ginagalaw ang mga viewport kapag laki ng pahina lang ang binago.

## Mga Tala

- Sa mga paper layout lang naaangkop ang PageManager. Kapag pinatakbo mula sa Model space, bumubukas ito sa unang layout; pumili ng iba sa hanay na **Layout**.
- Ang paglipat sa pagitan ng Model at ng isang layout ay tinatapos ang tumatakbong command, gaya ng Escape, dahil ang mga punto nito ay kabilang sa space kung saan ito nagsimula.
- Para magdagdag ng bagong layout, i-click ang **+** button sa tab bar sa ibaba.
- Para palitan ang pangalan o tanggalin ang isang layout, i-right-click ang tab nito.
- Para ayusin muli ang pagkakasunod ng mga layout, i-drag ang isang tab sa kahabaan ng tab bar at bitawan ito kung saan ito dapat pumuwesto; nananatiling una ang Model. Ang bagong pagkakasunod ay nase-save, maaaring i-undo, at isinusulat sa DXF.
