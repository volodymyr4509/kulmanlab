---
title: "LeaderRemove Command — Alisin ang Arrowhead Arm mula sa Multileader"
description: "Inaalis ng LeaderRemove command ang isang arrowhead arm mula sa multileader na may dalawa o higit pa. I-hover malapit sa arm na aalisin — ma-highlight ang pinakamalapit na arm. Napapanatili ang dogleg, text, at natitirang mga arm."
keywords: [CAD leader remove arm, leaderremove command, alisin ang arrow mula sa leader, multileader arm delete, kulmanlab]
group: markup
order: 3
---

# LeaderRemove

Inaalis ng `AlisinBrasoPanuro` command ang isang arrowhead arm mula sa umiiral na multileader. Napapanatili ang text label, dogleg, at lahat ng natitirang arm — ang napiling arm lamang ang tinatanggal. Hindi puwedeng alisin ang arm ng multileader na may isang arm lamang.

## Pag-alis ng Arm

1. I-type ang `AlisinBrasoPanuro` sa terminal o i-click ang **Alisin braso panuro** toolbar button.
2. **I-click ang multileader** na may dalawa o higit pang braso (nilalaktawan kung eksaktong isang ganito na ang napili). Kung isa lang ang braso ng na-click, nagpapakita ng error ang terminal at naghihintay ng balidong pagpili.
3. **Igalaw ang cursor malapit sa arm** na gusto mong alisin — ma-highlight ang pinakamalapit na arm ng isang marker.
4. **I-click** para alisin ang arm na iyon.

Naaalis ang arm at nananatili ang command sa parehong leader, kaya maaari mo pang alisin ang iba nitong arm. Kusa itong natatapos kapag isang arm na lang ang natira; pindutin ang **Enter**, **Space** o **Escape** para tapusin nang mas maaga. Para sa ibang leader, patakbuhin muli ang command.

```
  Before:                   After:
  ◄── arm 1                 ◄── arm 1
       \                          \
        ●──── dogleg ──── text     ●──── dogleg ──── text
       /
  arm 2 ──►  ← natanggal ang arm na ito
```

## Paano Tinutukoy ang Pinakamalapit na Arm

Sinusukat ng command ang layo mula sa cursor sa bawat braso — ang tuwid na segment mula dulo nito hanggang dogleg. Ang pinakamalapit na braso ay minamarkahan sa dulo nito at aalisin sa pag-click.

## Keyboard Reference

| Key | Aksyon |
|-----|--------|
| `Enter` / `Space` | Tapusin ang pag-alis ng mga arm |
| `Escape` | Kanselahin at i-reset |

## Mga Tala

- Protektado ang leader na may **isang arm lamang** — kailangan mo munang magdagdag ng arm bago mag-alis.
- Palaging napapanatili ang posisyon ng dogleg at ang laman ng text anuman ang arm na tinanggal.

## Kaugnay na mga Command

| Command | Ano ang ginagawa nito |
|---------|-------------|
| [Leader](../leader/) | Gumawa ng bagong multileader mula sa simula |
| [LeaderAdd](../leader-add/) | Magdagdag ng arm sa umiiral na multileader |
