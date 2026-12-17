---
title: Dimension Radius -komento — Merkitse Kaarien ja Ympyröiden Säteet
description: Dimension Radius -komento sijoittaa R-etuliitteisen säteen mitan kaarelle tai ympyrälle. Napsauta entiteettiä, siirrä sitten kohdistinta suunnataksesi mittaviivan keskipisteestä kehälle. Täysi DXF-edestakainen matka DIMENSION-säde-entiteetteinä.
keywords: [CAD säteen mitta, dimradius, merkitse ympyrän säde, kaaren säteen mitta, R-etuliite mitta, kulmanlab]
group: markup
order: 7
---

# Dimension Radius

Komento `MittaSäde` (lyhenne `dra`) sijoittaa säteen mitan kaarelle tai ympyrälle. Nuolenkärki on kehällä kohdistimen suunnassa keskipisteestä katsoen, ja säteittäinen viitenuoli yhdistää sen merkintään ympyrän sisällä tai ulkopuolella. Merkintä on `R<arvo>`. Mitoittaaksesi täyden halkaisijan, käytä [Dimension Diameter](../dim-diameter/)-komentoa.

## Säteen mitan anatomia

```
  ● (keskipiste)
   \
    \  R5.00
     \
      ●────── teksti (kohdistimen puoli)
   (kaaren piste)
```

- **Mittaviiva** — säteen suuntainen viitenuoli kaaren nuolenkärjestä kohdistimeen, ja lyhyt vaakasuora hylly, jolla merkintä on.
- **Merkintä** — `R` seurattuna säteen arvolla.

## Säteen mitan sijoittaminen

1. Kirjoita `MittaSäde` (tai `dra`) terminaaliin tai napsauta **Dimension Radius**-painiketta työkalurivillä.
2. **Napsauta kaarta tai ympyrää** valitaksesi sen.
3. **Siirrä kohdistinta** suunnataksesi mittaviivan — kaaren piste seuraa kohdistimen suuntaa keskipisteestä.
4. **Napsauta** sijoittaaksesi mitan.

Vain **Arc**- ja **Circle**-entiteetit voidaan valita. Muun entiteettityypin napsauttaminen ei tee mitään.

## Näppäinreferenssi

| Näppäin | Toiminto |
|-----|--------|
| `Escape` | Peruuta |

## Dimension Radius vs Dimension Diameter

| | Dimension Radius | Dimension Diameter |
|---|-----------------|-------------------|
| Mittaa | Säde (keskipiste reunaan) | Halkaisija (reunasta reunaan keskipisteen kautta) |
| Mittaviiva | Säteittäinen viitenuoli kaaresta merkintään | Ympyrän poikki keskipisteen kautta, tai viitenuoli kaaresta, kun merkintä on ulkona |
| Merkinnän etuliite | `R` | `⌀` |
| Nuolenkärjet | Yksi (kaaren pisteessä) | Kaksi, kun merkintä on sisällä, yksi, kun se on ulkona |
| Paras käyttö | Kaarevan ominaisuuden yhden puolen merkintä | Täysien pyöreiden mittojen merkintä |

## Merkinnän muokkaaminen — yksinkertainen tila

**Kaksoisnapsauta** sijoitettua säteen mittaa avataksesi tekstieditorin **yksinkertaisessa** tilassa. Editori on esitäytetty nykyisellä renderöidyllä arvolla (esim. `R5.00`), jotta voit sijoittaa kohdistimen ja muokata sitä suoraan.

| Ominaisuus | Käyttäytyminen |
|---------|-----------|
| Lihavointi / Kursivointi / Fontti / Korkeus | Koskee **koko** merkintää kerralla |
| Merkkikohtainen muotoilu | Ei tuettu |
| `Enter` | Vahvistaa arvon ja sulkee editorin |
| Monirivinen | Ei tuettu |

Katso [Tekstieditori — yksinkertainen tila](../../interface/text-editor/#yksinkertainen-tila) täydellistä referenssiä varten.

## DXF — DIMENSION-säde-entiteetti

Säteen mitat tallennetaan `DIMENSION`-entiteetteinä säteen tyypin geometrialla, tallentaen keskipisteen koordinaatit, kaaren pisteen sijainnin ja mitatun säteen arvon. Kaikki ominaisuudet säilyvät edestakaisessa matkassa ilman häviötä.


## Yksikkömuoto ja tarkkuus

Ominaisuusikkunan **Unit Format** -ominaisuus valitsee, miten mitta kirjoitetaan: Scientific, Decimal (oletus), Engineering, Architectural, Fractional tai System, joka seuraa järjestelmäsi lukutyyliä. **Precision** luettelee valintansa sillä tavalla kuin valittu muoto ne kirjoittaa — esimerkiksi tuuman murto-osat muodoissa Architectural ja Fractional. DXF:n oma yksikkömuoto luetaan, ja uudet mitoitukset ottavat molemmat asetukset nykyisestä [DimensionStyle](../dimension-style/)-tyylistä. Murtoluvut kirjoitetaan yhdelle riville, ei pinottuina.

## Mittatyyli

Uudet mitat kopioivat nykyisen [mittatyylin](../dimension-style/) nuolineen, apuviivoineen, teksteineen, tarkkuuksineen, tasauksineen, väleineen ja kehyksineen. Arvot kopioidaan luotaessa; myöhemmät tyylimuutokset eivät muuta olemassa olevia mittoja.
