---
title: "Dimension Diameter — Merkitse Täydet Ympyrä- ja Kaarihalkaisijat"
description: "Dimension Diameter -komento sijoittaa halkaisijamitan (halkaisijasymbolilla varustettuna) kaaren tai ympyrän yli keskipisteen kautta. Siirrä kohdistinta kiertääksesi mittaviivaa mihin tahansa kulmaan. Täysi DXF-edestakainen matka DIMENSION-halkaisijaentiteetteinä."
keywords: [CAD halkaisijamitta, dimdiameter, merkitse ympyrän halkaisija, kaaren halkaisijamitta, halkaisijasymboli CAD, kulmanlab]
group: markup
order: 8
---

# Dimension Diameter

Komento `MittaHalkaisija` (lyhenne `ddi`) sijoittaa halkaisijamitan kaarelle tai ympyrälle. Kun kohdistin on ympyrän sisällä, mittaviiva kattaa koko halkaisijan — kulkien keskipisteen kautta kahden vastakkaisen kaaren pisteen välillä. Kun kohdistin on ulkopuolella, siitä tulee viitenuoli kaaren lähimmästä pisteestä merkintään. Merkintä on `⌀<arvo>`. Merkitäksesi vain säteen keskipisteestä yhteen reunaan, käytä [Dimension Radius](../dim-radius/)-komentoa.

## Halkaisijamitan anatomia

```
  ●──────────── ⌀10.00 ─────────────●
  (kaukainen kaaren piste)              (lähin kaaren piste / tekstin puoli)
```

- **Mittaviiva** — kun merkintä on sisällä, se kattaa koko halkaisijan nuolenkärjillä molemmissa kaaren pisteissä; kun merkintä on ulkona, se on viitenuoli, jossa on yksi nuolenkärki kaaren lähimmässä pisteessä.
- **Lähin kaaren piste** — kehän piste kohdistimen puolella (jossa tekstimerkintä sijaitsee).
- **Kaukainen kaaren piste** — diametraalisesti vastakkainen piste.
- **Merkintä** — `⌀` seurattuna halkaisija-arvolla.

## Halkaisijamitan sijoittaminen

1. Kirjoita `MittaHalkaisija` (tai `ddi`) terminaaliin tai napsauta **Dimension Diameter**-painiketta työkalurivillä.
2. **Napsauta kaarta tai ympyrää** valitaksesi sen.
3. **Siirrä kohdistinta** kiertääksesi mittaviivaa haluttuun kulmaan.
4. **Napsauta** sijoittaaksesi mitan.

Vain **Arc**- ja **Circle**-entiteetit voidaan valita.

## Näppäinreferenssi

| Näppäin | Toiminto |
|-----|--------|
| `Escape` | Peruuta |

## Dimension Diameter vs Dimension Radius

| | Dimension Diameter | Dimension Radius |
|---|-------------------|-----------------|
| Mittaa | Täysi halkaisija (2 × säde) | Säde (keskipiste reunaan) |
| Mittaviiva | Reuna → reuna keskipisteen kautta, tai viitenuoli kaaresta, kun merkintä on ulkona | Säteittäinen viitenuoli kaaresta merkintään |
| Merkinnän etuliite | `⌀` | `R` |
| Nuolenkärjet | Kaksi, kun merkintä on sisällä, yksi, kun se on ulkona | Yksi (kaaren pisteessä) |
| Paras käyttö | Täydet pyöreät reikä- tai akselimitat | Kaarevan ominaisuuden yhden puolen merkintä |

## Merkinnän muokkaaminen — yksinkertainen tila

**Kaksoisnapsauta** sijoitettua halkaisijamittaa avataksesi tekstieditorin **yksinkertaisessa** tilassa. Editori on esitäytetty nykyisellä renderöidyllä arvolla (esim. `⌀10.00`), jotta voit sijoittaa kohdistimen ja muokata sitä suoraan.

| Ominaisuus | Käyttäytyminen |
|---------|-----------|
| Lihavointi / Kursivointi / Fontti / Korkeus | Koskee **koko** merkintää kerralla |
| Merkkikohtainen muotoilu | Ei tuettu |
| `Enter` | Vahvistaa arvon ja sulkee editorin |
| Monirivinen | Ei tuettu |

Katso [Tekstieditori — yksinkertainen tila](../../interface/text-editor/#yksinkertainen-tila) täydellistä referenssiä varten.

## DXF — DIMENSION-halkaisijaentiteetti

Halkaisijamitat tallennetaan `DIMENSION`-entiteetteinä halkaisijatyypin geometrialla, tallentaen molempien kaaren pisteiden sijainnit ja mitatun halkaisija-arvon (2 × säde). Kaikki ominaisuudet säilyvät edestakaisessa matkassa ilman häviötä.


## Yksikkömuoto ja tarkkuus

Ominaisuusikkunan **Unit Format** -ominaisuus valitsee, miten mitta kirjoitetaan: Scientific, Decimal (oletus), Engineering, Architectural, Fractional tai System, joka seuraa järjestelmäsi lukutyyliä. **Precision** luettelee valintansa sillä tavalla kuin valittu muoto ne kirjoittaa — esimerkiksi tuuman murto-osat muodoissa Architectural ja Fractional. DXF:n oma yksikkömuoto luetaan, ja uudet mitoitukset ottavat molemmat asetukset nykyisestä [DimensionStyle](../dimension-style/)-tyylistä. Murtoluvut kirjoitetaan yhdelle riville, ei pinottuina.

## Mittatyyli

Uudet mitat kopioivat nykyisen [mittatyylin](../dimension-style/) nuolineen, apuviivoineen, teksteineen, tarkkuuksineen, tasauksineen, väleineen ja kehyksineen. Arvot kopioidaan luotaessa; myöhemmät tyylimuutokset eivät muuta olemassa olevia mittoja.
