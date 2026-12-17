---
title: Circle-komento — Keskipiste-, halkaisija-, 2P- ja 3P-ympyrät
description: Circle-komento piirtää ympyrän keskipisteestä ja säteestä tai halkaisijasta, halkaisijan kahdesta päästä tai kolmen pisteen kautta. Kahvat muuttavat kokoa vetämällä, ja se säilyy DXF:n kautta CIRCLE-entiteettinä.
keywords: [CAD circle-komento, piirrä ympyrä CAD, ympyrän säteen syöttö, muuta ympyrän kokoa kahva, CIRCLE DXF-entiteetti, dimradius ympyrä, kulmanlab]
group: shapes
order: 4
---

# Circle

Komento `Ympyrä` piirtää ympyrän yhdellä neljästä tavasta; aluksi käytössä on keskipiste ja säde. Kun keskipiste on napsautettu, voit asettaa säteen joko napsauttamalla toista pistettä piirtoalueella tai kirjoittamalla tarkan luvun — molemmat vaihtoehdot ovat käytössä samanaikaisesti.

## Ympyrän piirtäminen

1. Kirjoita `Ympyrä` terminaaliin tai napsauta **Ympyrä**-painiketta työkalurivillä.
2. **Napsauta keskipistettä**, tai kirjoita `X,Y` ja paina **Enter** tarkkaa koordinaattia varten.
3. Aseta säde — joko:
   - **Napsauta mitä tahansa pistettä** piirtoalueella — etäisyydestä keskipisteestä tulee säde, tai
   - **Kirjoita säde** ja paina **Enter** tarkkaa arvoa varten.

Ympyrä sijoitetaan välittömästi ja komento päättyy.

```
  keskipiste ●
          \  säteen viivan esikatselu
           \
            ● ← napsauta tästä, tai kirjoita numero
```

Säteen vaiheessa live-esikatselu näyttää ympyrän nykyisellä kohdistimen etäisyydellä ja piirtää myös säteen viivan keskipisteestä nykyiseen pisteeseen.

## Keskipisteen koordinaattien syöttö

Napsauttamisen sijaan voit kirjoittaa keskipisteen sijainnin:

1. Kirjoita X-arvo.
2. Paina `,` — terminaali näyttää `[X], [Y{kohdistin}]`.
3. Kirjoita Y-arvo.
4. Paina **Enter** sijoittaaksesi keskipisteen ja siirtyäksesi säteen syöttöön.

## Kirjoitettu säde

Kun keskipiste on sijoitettu, kirjoittaminen rakentaa välittömästi säteen arvoa:

| Näppäin | Toiminto |
|-----|--------|
| `0`–`9`, `.` | Lisää numero säteen arvoon |
| `Backspace` | Poista viimeksi kirjoitettu merkki |
| `Enter` | Sijoita ympyrä kirjoitetulla säteellä |

Kertynyt arvo näytetään terminaalin kehotteessa (kehotteen `Syötä säde tai [Halkaisija (D)=pois]:` jälkeen). Esikatselu päivittyy näyttämään kirjoitetun säteen, kun kohdistin ohjaa säteen viivan merkin suuntaa.

## Muita tapoja piirtää ympyrä

| Tapa | Miten | Valitse sitten |
|---|---|---|
| Keskipiste, säde | oletus | keskipiste, sitten säde |
| Keskipiste, halkaisija | paina `D` sädekehotteessa | keskipiste, sitten halkaisija |
| 2 pistettä | kirjoita `2P` ensimmäisessä kehotteessa | halkaisijan kaksi päätä |
| 3 pistettä | kirjoita `3P` ensimmäisessä kehotteessa | kolme pistettä kehältä |

Tavan voi valita myös **Ympyrä**-painikkeen nuolesta tai pitämällä painiketta pohjassa. Komento alkaa samalla tavalla, jolla viimeisin ympyrä piirrettiin, kunnes sivu ladataan uudelleen. Kolmesta samalla suoralla olevasta pisteestä ei synny ympyrää, joten voit valita kolmannen uudelleen. Valintojen kirjaimet seuraavat käyttöliittymän kieltä.

## Näppäinreferenssi

| Näppäin | Toiminto |
|-----|--------|
| `0`–`9`, `.`, `-` | Aloita X-koordinaatin syöttö (pisteiden poiminta), tai säteen numero (sädekehote; ei `-`) |
| `,` | Lukitse X ja siirry Y:n syöttöön (keskipistevaihe) |
| `2P`, `3P` | Vaihda 2 tai 3 pisteen piirtotapaan (ensimmäinen kehote) |
| `D` | Anna säteen sijaan halkaisija (sädekehote) |
| `Backspace` | Poista viimeksi kirjoitettu merkki |
| `Enter` / `Space` | Vahvista kirjoitettu koordinaatti tai säde |
| `Escape` | Peruuta ja nollaa |

## Kahvamuokkaus — säteen koon muuttaminen

Valittu ympyrä näyttää viisi kahvaa:

| Kahva | Sijainti | Mitä se tekee |
|------|----------|--------------|
| **Keskipiste** | Keskipiste | Siirtää koko ympyrää; säde pysyy muuttumattomana |
| **Vasen** | Vasemmanpuoleisin piste (keskipiste − säde) | Vedä asettaaksesi uuden säteen = etäisyys keskipisteeseen |
| **Oikea** | Oikeanpuoleisin piste (keskipiste + säde) | Vedä asettaaksesi uuden säteen = etäisyys keskipisteeseen |
| **Ylä** | Ylin piste | Vedä asettaaksesi uuden säteen = etäisyys keskipisteeseen |
| **Ala** | Alin piste | Vedä asettaaksesi uuden säteen = etäisyys keskipisteeseen |

Kaikki neljä pääsuunnan kahvaa käyttäytyvät identtisesti — uusi säde vastaa etäisyyttä keskipisteestä vetokohtaan. Keskipiste pysyy kiinteänä.

## Ympyröiden valitseminen

| Menetelmä | Käyttäytyminen |
|--------|-----------|
| **Napsauta** | Valitsee, jos napsautus osuu lähelle kehää |
| **Vedä oikealle** (tiukka) | Koko rajaavan neliön (keskipiste ± säde) on oltava laatikon sisällä |
| **Vedä vasemmalle** (risteys) | Mikä tahansa kehän osa, joka leikkaa tai koskettaa laatikon rajaa, valitsee ympyrän |

## Tuetut muokkauskomennot

| Komento | Mitä ympyrälle tapahtuu |
|---------|---------------------------|
| [Move](../move/) | Siirtää keskipisteen; säde pysyy muuttumattomana |
| [Copy](../copy/) | Luo identtisen ympyrän uudella keskipisteellä |
| [Rotate](../rotate/) | Kiertää keskipisteen perustepisteen ympäri; säde pysyy muuttumattomana |
| [Mirror](../mirror/) | Peilaa keskipisteen peiliakselin yli; säde pysyy muuttumattomana |
| [Scale](../scale/) | Skaalaa keskipisteen sijainnin ja kertoo säteen skaalauskertoimella |
| [Offset](../offset/) | Luo samankeskisen ympyrän suuremmalla tai pienemmällä säteellä |
| [Trim](../trim/) | Leikkaa osan ympyrästä leikkauspisteiden väliltä, jäljelle jää kaari |
| [Fillet](../fillet/) | Liittää ympyrän toiseen objektiin tangentiaalisella kaarella |
| [Delete](../delete/) | Poistaa ympyrän |

## Ominaisuudet

**Yleiset**

| Ominaisuus | Oletus | Merkitys |
|----------|---------|---------|
| Väri | 256 (ByLayer) | ACI-väri-indeksi |
| Taso | `0` | Tason kohdistus |
| Linetype | ByLayer | Nimetty viivakuvio |
| Linetype Scale | 1 | Viivakuvion skaalauskerroin |
| Lineweight | ByLayer | Viivan leveys näytöllä ja tulosteessa |

**Geometria**

| Ominaisuus | Merkitys |
|----------|---------|
| Center X / Center Y | Keskipisteen koordinaatit |
| Radius | Ympyrän säde piirustusyksikköinä |

## Circle vs Arc — kumpaa käyttää

| | Circle | Arc |
|---|--------|-----|
| Kaari | Täysi 360° | Osittainen — määritelty alku- ja loppukulmalla |
| Piirtotapa | Keskipiste + säde | Kolme pistettä käyrällä tai [muita tapoja](../arc/) |
| Kirjoitettu syöte | Säde tai halkaisija | Kulma, jänteen pituus, säde tai suunta tavasta riippuen |
| Koon muutoskahva | 4 pääsuunnan pistettä | Alku- ja loppupisteet (kulma + säde) |
| Mitoitus | Säde: [Dim Radius](../dim-radius/) · Halkaisija: [Dim Diameter](../dim-diameter/) | [Dim Radius](../dim-radius/) · [Dim Diameter](../dim-diameter/) |
| Paras käyttö | Täydet reiät, pulttiympyrät, pyöreät ominaisuudet | Pyöristykset, osittaiset käyrät, kaarevat polut |

## DXF — CIRCLE-entiteetti

Ympyrät tallennetaan `CIRCLE`-entiteetteinä DXF-tiedostossa. Keskipisteen koordinaatit, säde, väri, taso, linetype, linetype-mittakaava ja viivanpaksuus säilyvät kaikki edestakaisessa matkassa ilman häviötä. Mikä tahansa DXF-yhteensopiva sovellus lukee nämä standardiympyröinä.
