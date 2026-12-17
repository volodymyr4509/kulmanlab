---
title: "LeaderAdd — Ongeza Mkono wa Mshale kwenye Multileader Iliyopo"
description: "Amri ya LeaderAdd inaongeza mkono mpya wa mshale kwenye multileader iliyopo. Mkono mpya unashiriki dogleg, maandishi, na mtindo wote wa kiongozi kilichochaguliwa. Mibonyezo miwili — chagua kiongozi, weka ncha mpya."
keywords: [CAD leader add arm, leaderadd command, add arrow to leader, multileader arm, kulmanlab]
group: markup
order: 2
---

# LeaderAdd

Amri ya `OngezaMkonoKiashiria` inaongeza mkono mpya wa mshale kwenye multileader iliyopo. Mkono mpya unaoelekea kutoka kwenye dogleg iliyopo ya kiongozi hadi ncha mpya ya mshale unayobonyeza. Mtindo wote — nafasi ya dogleg, maandishi, aina ya mshale, na ukubwa — unaarithi kutoka kwa kiongozi kilichochaguliwa.

## Kuongeza mkono

1. Andika `OngezaMkonoKiashiria` kwenye terminal au bonyeza kitufe cha **Ongeza mkono kiashiria** kwenye upau wa zana.
2. **Bonyeza multileader iliyopo** kuichagua. Ikiwa multileader moja tu tayari imechaguliwa, hatua hii inarukwa.
3. **Bonyeza ncha mpya ya mshale**, au andika `X,Y` na bonyeza **Enter** kwa kuratibu sahihi. Mstari wa mwanga unaonyeshwa kutoka kwa mshale hadi kwenye dogleg ya kiongozi.

Mkono unawekwa na amri inabaki kwenye kiongozi kile kile, hivyo kila chaguo linalofuata huongeza mkono mwingine kwake. Bonyeza **Enter** au **Space** kumaliza baada ya mkono mmoja angalau kuongezwa, au **Escape** wakati wowote. Ili kufanya kazi kwenye kiongozi kingine, endesha amri tena.

```
  Kabla:                         Baada:
  ◄── mkono wa 1                 ◄── mkono wa 1
       \                               \
        ●──── dogleg ──── maandishi     ●──── dogleg ──── maandishi
                                       /
                              mkono wa 2 ──►  (ncha mpya uliyobonyeza)
```

## Uingizaji wa kuratibu kwa ncha

Badala ya kubonyeza, unaweza kuandika nafasi sahihi:

1. Andika thamani ya X.
2. Bonyeza `,` — terminal inathibitisha X imefungwa.
3. Andika thamani ya Y.
4. Bonyeza **Enter** kuweka.

## Marejeo ya kibodi

| Kitufe | Kitendo |
|--------|---------|
| `0`–`9`, `.`, `-` | Anza kuandika kuratibu ya X |
| `,` | Funga X na hamia uingizaji wa Y |
| `Enter` | Thibitisha kuratibu iliyoandikwa na weka mkono |
| `Enter` / `Space` | Maliza (wakati hakuna uingizaji unaoendelea) |
| `Escape` | Ghairi na anza upya |

## Maelezo

- Ni vitu vya **Multileader** tu vinavyoweza kuchaguliwa — kubonyeza kitu kingine huandika tu kwamba hakuna kiashiria kilichopatikana.
- Mkono mpya unatoka kwenye dogleg iliyopo; unachagua tu mahali ambapo ncha ya mshale inaenda.
- Hakuna kikomo cha idadi ya mikono ambayo multileader inaweza kuwa nayo.

## Amri zinazohusiana

| Amri | Inafanya nini |
|------|--------------|
| [Leader](../leader/) | Unda multileader mpya kabisa kutoka mwanzo |
| [LeaderRemove](../leader-remove/) | Ondoa mkono kutoka kwa multileader yenye mikono miwili au zaidi |
