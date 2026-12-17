---
title: Match Properties — Kopioi Ominaisuuksia KulmanLab CAD:issa
description: MatchProperties-komento kopioi värin, tason ja muut jaetut ominaisuudet lähde-entiteetistä yhteen tai useampaan kohde-entiteettiin. Sovittaa ominaisuudet samalla tavalla kuin työpöytä-CAD-työkalut.
keywords: [match properties CAD, kopioi entiteetin ominaisuudet, MATCHPROP, sovita tason väri, siirrä ominaisuudet, kulmanlab match properties, maalaa ominaisuudet, kopioi taso CAD]
group: style
order: 1
---

# Match Properties

Komento `KopioiOminaisuudet` kopioi **visuaaliset ja tasoon liittyvät ominaisuudet** lähde-entiteetistä yhteen tai useampaan kohde-entiteettiin. Vain ominaisuudet, jotka jaetaan lähde- ja kohde-entiteettityyppien välillä, siirretään — geometriaa ei koskaan muuteta.

## Aktivointi

Napsauta **Match Properties**-painiketta (maalitelakuvake) Viiva-paneelissa, tai kirjoita `KopioiOminaisuudet` terminaaliin.

## Työnkulku

**Aktivoi ensin, valitse sitten lähde:**

1. Kirjoita `KopioiOminaisuudet` tai napsauta työkalurivin painiketta ilman mitään esivalittuna.
2. **Napsauta lähde-entiteettiä** — sitä, jonka ominaisuudet haluat kopioida.
3. **Napsauta jokaista kohde-entiteettiä** soveltaaksesi lähteen ominaisuudet. Voit napsauttaa useita entiteettejä yksi kerrallaan.
4. Soveltaaksesi ryhmään kerralla, **napsauta valintalaatikon kahta kulmaa** kohteiden ympärille.
5. Paina **Enter** tai **Escape** viimeistelläksesi.

**Valitse lähde ensin, aktivoi sitten:**

1. Napsauta yhtä entiteettiä valitaksesi sen.
2. Aktivoi `KopioiOminaisuudet`. Valittua entiteettiä käytetään automaattisesti lähteenä.
3. Napsauta kohde-entiteettejä tai vedä valitaksesi, sitten **Enter** tai **Escape** viimeistelläksesi.

## Mitkä ominaisuudet kopioidaan

Se, mitä kopioidaan, riippuu siitä, mitä yhteistä lähteellä ja kohteella on:

| Ominaisuus | Kopioidaan näiden välillä |
|----------|----------------|
| **Väri**, **Taso** | Mitkä tahansa kaksi entiteettiä |
| **Viivapaksuus**, **Viivatyyppi**, **Viivatyypin mittakaava** | Mitkä tahansa kaksi näistä: viivat, moniviivat, ympyrät, kaaret, ellipsit, splinit, mitat, viitenuolet — niiden ei tarvitse olla samaa tyyppiä |

Kun lähde ja kohde ovat samaa lajia (esimerkiksi molemmat mittoja), myös niiden tyyppikohtaiset ominaisuudet kopioidaan — tekstin korkeus, nuolen koko, apuviiva-asetukset ja vastaavat, tai viivoituksen kuvio, mittakaava ja kulma.

Geometriaan (koordinaatit, säde, pituus jne.) ei koskaan vaikuteta.

## Näppäinreferenssi

| Näppäin | Toiminto |
|-----|--------|
| `Enter` / `Space` | Viimeistele komento (kun lähde on valittu) |
| `Escape` | Viimeistele soveltaminen (jos lähde on asetettu) tai peruuta |

## Käyttäytymisen yksityiskohdat

- Lähde-entiteettiä itseään ei koskaan muokata.
- Jokainen napsautus tai vetovalinta soveltaa lähteen ominaisuudet välittömästi — vahvistusvaihetta ei ole.
- Aluevalinta noudattaa standardisääntöjä: vedä **oikealle** tiukkaa valintaa varten (täysin sisällytetty), vedä **vasemmalle** risteysvalintaa varten (mikä tahansa leikkaus).
- Lähde-entiteetin napsauttaminen kohteena ohitetaan.
- Tekstiä sisältävillä entiteeteillä itse tekstiä, fonttia, lihavointia ja kursivointia ei koskaan kopioida. **Text** ja **Multileaders** saavat lähteen tekstin korkeuden (omalla korkeudellaan olevat jaksot skaalataan vastaavasti); **Dimensions** kopioi sen muiden ominaisuuksien mukana, mutta ei mukautettua tekstikorvausta.

## Liittyvät komennot

- [LayerMatch](../layer-match/) — siirrä valitut entiteetit samalle tasolle kuin lähde (vain tasoinominaisuus)
- [LayerMakeCurrent](../layer-make-current/) — aseta nykyinen piirustustaso napsautetusta entiteetistä
