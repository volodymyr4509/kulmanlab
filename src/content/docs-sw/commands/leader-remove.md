---
title: "Amri ya LeaderRemove — Ondoa Mkono wa Mshale kutoka kwa Multileader"
description: "Amri ya LeaderRemove inaondoa mkono mmoja wa mshale kutoka kwa multileader yenye mikono miwili au zaidi. Sogeza karibu na mkono wa kuondoa — mkono wa karibu zaidi unawakwa. Dogleg, maandishi, na mikono iliyobaki vinabakiwa."
keywords: [CAD leader remove arm, leaderremove command, remove arrow from leader, multileader arm delete, kulmanlab]
group: markup
order: 3
---

# LeaderRemove

Amri ya `OndoaMkonoKiashiria` inaondoa mkono mmoja wa mshale kutoka kwa multileader iliyopo. Lebo ya maandishi, dogleg, na mikono yote iliyobaki inalindwa — mkono uliochaguliwa tu ndio unafutwa. Multileader yenye mkono mmoja tu haiwezi kuondolewa mkono wake.

## Kuondoa mkono

1. Andika `OndoaMkonoKiashiria` kwenye terminal au bonyeza kitufe cha **Ondoa mkono kiashiria** kwenye upau wa zana.
2. **Bonyeza multileader** yenye mikono miwili au zaidi (inarukwa ikiwa moja ya namna hiyo tu tayari imechaguliwa). Ikiwa kiashiria kilichobonyezwa kina mkono mmoja tu, terminal huonyesha hitilafu na kusubiri uchaguzi halali.
3. **Sogeza mshale karibu na mkono** unaotaka kuondoa — mkono wa karibu zaidi unawakwa na alama.
4. **Bonyeza** kuondoa mkono huo.

Mkono unaondolewa na amri inabaki kwenye kiongozi kile kile, hivyo unaweza kuondoa mikono yake mingine. Humalizika yenyewe unapobaki mkono mmoja; bonyeza **Enter**, **Space** au **Escape** kumaliza mapema. Ili kufanya kazi kwenye kiongozi kingine, endesha amri tena.

```
  Kabla:                    Baada:
  ◄── mkono wa 1            ◄── mkono wa 1
       \                         \
        ●──── dogleg ──── maandishi  ●──── dogleg ──── maandishi
       /
  mkono wa 2 ──►  ← mkono huu uliondolewa
```

## Jinsi mkono wa karibu zaidi unavyoamuliwa

Amri hupima umbali kutoka kishale hadi kila mkono — sehemu nyoofu kutoka ncha yake hadi kwenye dogleg. Mkono wenye umbali mdogo zaidi huwekewa alama kwenye ncha yake na utaondolewa ukibonyeza.

## Marejeo ya kibodi

| Kitufe | Kitendo |
|--------|---------|
| `Enter` / `Space` | Maliza kuondoa mikono |
| `Escape` | Ghairi na anza upya |

## Maelezo

- Kiongozi chenye **mkono mmoja tu** kinalindwa — lazima uongeze mkono kwanza kabla ya kuondoa mmoja.
- Nafasi ya dogleg na maudhui ya maandishi yanabakiwa daima bila kujali mkono uliondolewa.

## Amri zinazohusiana

| Amri | Inafanya nini |
|------|--------------|
| [Leader](../leader/) | Unda multileader mpya kutoka mwanzo |
| [LeaderAdd](../leader-add/) | Ongeza mkono kwenye multileader iliyopo |
