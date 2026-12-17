---
title: "LeaderRemove-komento — Poista Nuolenkärkihaara Multileaderista"
description: "LeaderRemove-komento poistaa yhden nuolenkärkihaaran multileaderista, jossa on kaksi tai useampi. Pidä kohdistinta lähellä poistettavaa haaraa — lähin haara korostuu. Dogleg, teksti ja jäljellä olevat haarat säilyvät."
keywords: [CAD poista johtimen haara, leaderremove-komento, poista nuoli johtimesta, poista multileader-haara, kulmanlab]
group: markup
order: 3
---

# LeaderRemove

Komento `PoistaViitenuolenHaara` poistaa yhden nuolenkärkihaaran olemassa olevasta multileaderista. Tekstimerkintä, dogleg ja kaikki jäljellä olevat haarat säilyvät — vain valittu haara poistetaan. Multileaderista, jossa on vain yksi haara, ei voida poistaa sen haaraa.

## Haaran poistaminen

1. Kirjoita `PoistaViitenuolenHaara` terminaaliin tai napsauta **Poista viitenuolen haara** -painiketta.
2. **Napsauta multileaderia**, jossa on kaksi tai useampi haara (ohitetaan, jos täsmälleen yksi tällainen on jo valittuna). Jos napsautetulla johtimella on vain yksi haara, terminaali näyttää virheen ja odottaa kelvollista valintaa.
3. **Siirrä kohdistin lähelle haaraa**, jonka haluat poistaa — lähin haara korostuu merkillä.
4. **Napsauta** poistaaksesi kyseisen haaran.

Haara poistetaan ja komento pysyy samassa viitenuolessa, joten voit poistaa siltä lisää haaroja. Komento päättyy itsestään, kun jäljellä on yksi haara; lopeta aiemmin painamalla **Enter**, **Space** tai **Escape**. Toista viitenuolta varten suorita komento uudelleen.

```
  Ennen:                      Jälkeen:
  ◄── haara 1                 ◄── haara 1
       \                          \
        ●──── dogleg ──── teksti     ●──── dogleg ──── teksti
       /
  haara 2 ──►  ← tämä haara poistettu
```

## Miten lähin haara määritetään

Komento mittaa etäisyyden kohdistimesta kuhunkin haaraan — suoraan osuuteen sen kärjestä doglegiin. Pienimmän etäisyyden haara merkitään kärjestään ja poistetaan napsautettaessa.

## Näppäinreferenssi

| Näppäin | Toiminto |
|-----|--------|
| `Enter` / `Space` | Lopeta haarojen poistaminen |
| `Escape` | Peruuta ja nollaa |

## Huomautuksia

- Johdin, jossa on **vain yksi haara**, on suojattu — sinun täytyy lisätä haara ensin ennen kuin voit poistaa yhden.
- Doglegin sijainti ja tekstin sisältö säilyvät aina riippumatta siitä, mikä haara poistetaan.

## Liittyvät komennot

| Komento | Mitä se tekee |
|---------|-------------|
| [Leader](../leader/) | Luo uusi multileader alusta |
| [LeaderAdd](../leader-add/) | Lisää haara olemassa olevaan multileaderiin |
