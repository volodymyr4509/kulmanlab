---
title: Polyline-komento — Piirrä Monisegmenttisiä Polkuja
description: Moniviiva-komento piirtää minkä tahansa määrän suoria tai kaarisegmenttejä tallennettuna yhtenä LWPOLYLINE-entiteettinä. Vaihda kaaritila K-näppäimellä tangentiaalisia kaaria varten. Kärki- ja keskipistekahvat muotoilevat mitä tahansa polun osaa luomisen jälkeen.
keywords: [CAD polyline-komento, piirrä murtoviiva CAD, monisegmenttinen polku CAD, murtoviivan kaarisegmentti, LWPOLYLINE bulge, LWPOLYLINE DXF, muotoile murtoviiva uudelleen, kärkikahva CAD, offset murtoviiva, kulmanlab]
group: shapes
order: 2
---

# Polyline

Komento `Moniviiva` piirtää yhdistetyn polun, jossa on mikä tahansa määrä suoria tai kaarisegmenttejä, kaikki tallennettuna yhtenä `LWPOLYLINE`-entiteettinä. Koska koko polku on yksi objekti, sen valitseminen valitsee kaikki segmentit kerralla — siirrä, kierrä tai skaalaa koko muoto yhdessä toiminnossa. Tämä on keskeinen ero ketjutettuihin [Lines](../line/), joissa jokainen segmentti on itsenäinen entiteetti.

Polylinjat voivat olla myös **suljettuja**: [Rectangle](../rectangle/)-komento käyttää samaa `LWPOLYLINE`-entiteettiä close-lipulla asetettuna.

## Polylinjan piirtäminen

1. Kirjoita `Moniviiva` terminaaliin tai napsauta **Moniviiva**-painiketta työkalurivillä.
2. **Napsauta ensimmäistä pistettä**, tai kirjoita `X,Y` ja paina **Enter** tarkkaa koordinaattia varten.
3. **Napsauta jokaista seuraavaa pistettä** — jokainen napsautus lisää segmentin. Koordinaattien syöttö toimii jokaisessa vaiheessa.
4. Paina **Enter** tai **Space** viimeistelläksesi (vaatii vähintään 2 sijoitettua pistettä).

```
  ●──────●
  1.     2.
          \
           \  segmentti 3 (käynnissä — kohdistin täällä)
            ●  ← napsauta lisätäksesi, Enter/Space viimeistelläksesi
```

**Escape**-näppäimen painaminen milloin tahansa hylkää kaikki sijoitetut pisteet ja poistuu komennosta.

## Sulje ja kumoa

- **Peruuta** (`P`), ensimmäisestä segmentistä alkaen, poistaa viimeisen segmentin ja jatkaa sitä edeltävästä kärjestä.
- **Sulje** (`S`), toisesta segmentistä alkaen, vetää vielä yhden segmentin takaisin ensimmäiseen kärkeen ja viimeistelee suljetun polylinjan. Kaaritilassa sulkeva segmentti on viimeiseen segmenttiin tangentiaalinen kaari.

Kirjaimet seuraavat käyttöliittymän kieltä.

## Kaarisegmentin piirtäminen

Paina **K** milloin tahansa ensimmäisen kärjen jälkeen vaihtaaksesi kaaritilan — sama sisäinen vaihtoehtomalli, jota [Rotate](../rotate/)-komennon kopiovaihtoehto käyttää. Kehote näyttää nykyisen tilan muodossa `[Kaari=päällä]` / `[Kaari=pois]`; **K**:n painaminen uudelleen vaihtaa sen takaisin, joten suoria ja kaarisegmenttejä voi vapaasti sekoittaa yhdessä polylinjassa.

```
  ●──────●
  1.     2.  ← paina K: [Kaari=päällä]
          ╲
           ╲   kaarisegmentti (käynnissä)
            ●  ← napsauta lisätäksesi
```

Kun kaaritila on päällä, jokainen uusi segmentti on **tangentiaalinen jatkokaari** — oletuskaari ilman keskipisteen, säteen tai suunnan alivalintoja. Kaari alkaa tangentiaalisesti siitä, mikä tuli juuri ennen sitä: edellisen suoran segmentin suunnasta tai edellisen kaaren päätangentista. Aivan ensimmäinen segmentti osoittaa oletuksena itään, koska sillä ei ole mitään, mihin olla tangentiaalinen.

Vaihtaminen takaisin tilaan `[Kaari=pois]` jatkaa suorilla segmenteillä viimeisestä kärjestä, ja tilaa voi vaihtaa uudelleen niin monta kertaa kuin haluat.

## Koordinaattien syöttö

Napsauttamisen sijaan voit kirjoittaa tarkan sijainnin mille tahansa kärjelle:

1. Kirjoita X-arvo.
2. Paina `,` — terminaali näyttää `[X], [Y{kohdistin}]`.
3. Kirjoita Y-arvo.
4. Paina **Enter** sijoittaaksesi kärjen.

## Kulmalukitus ja tarkka segmentin pituus

Sama kulmalukituslogiikka kuin [Line](../line/#kulmalukitus-ja-tarkan-pituuden-syöttö)-komennossa pätee kahden peräkkäisen pisteen välillä. Kun lukittu akseliin:

| Näppäin | Toiminto |
|-----|--------|
| `0`–`9`, `.` | Lisää numero segmentin pituuteen |
| `-` | Negatiivinen pituus — kääntää suunnan akselia pitkin (vain ensimmäinen merkki) |
| `Backspace` | Poista viimeksi kirjoitettu merkki |
| `Enter` | Sijoita seuraava piste kirjoitetulle etäisyydelle |

Nykyinen kertynyt pituus näkyy terminaalin kehotteessa reaaliajassa. Napsauta lukittuna, ja napsautus projisoidaan akselille, joten uusi kärki osuu tarkalleen sille.

## Näppäinreferenssi

| Näppäin | Toiminto |
|-----|--------|
| `0`–`9`, `.`, `-` | Aloita X-koordinaatin syöttö, tai segmentin pituus kulmalukittuna |
| `,` | Lukitse X ja siirry Y:n syöttöön |
| `K` | Vaihda kaaritila seuraavalle segmentille (ensimmäisen kärjen jälkeen, ilman meneillään olevaa syötettä) |
| `P` | Kumoa viimeinen segmentti (ensimmäisestä segmentistä alkaen, ilman meneillään olevaa syötettä) |
| `S` | Sulje polylinja ja viimeistele (toisesta segmentistä alkaen, ilman meneillään olevaa syötettä) |
| `Backspace` | Poista viimeksi kirjoitettu merkki |
| `Enter` | Vahvista kirjoitettu koordinaatti tai pituus, tai viimeistele polylinja jos mitään ei ole kirjoitettu ja ≥ 2 pistettä on olemassa |
| `Space` | Viimeistele polylinja (sama kuin Enter kun syöte ei ole käynnissä) |
| `Escape` | Hylkää kaikki pisteet ja poistu |

## Kahvamuokkaus — kärjet ja segmentin keskipisteet

Valittu polylinja näyttää kaksi kahvatyyppiä:

| Kahva | Sijainti | Mitä se tekee |
|------|----------|--------------|
| **Kärki** | Jokaisessa sijoitetussa pisteessä | Vedä sijoittaaksesi kyseisen kärjen uudelleen; kaikki yhdistetyt segmentit venyvät seuraamaan |
| **Segmentin keskipiste** | Jokaisen segmentin keskus | Vedä siirtääksesi kyseisen segmentin **molemmat** päätepisteet yhdessä, säilyttäen segmentin pituuden ja kulman |

Segmentin keskipistekahva on ainutlaatuinen polylinjoille — sen avulla voit liu'uttaa yksittäistä segmenttiä sivuttain muuttamatta sen pituutta. [Line](../line/)-entiteetillä keskipistekahva sen sijaan aktivoi Move-komennon koko entiteetille.

**Kaarisegmentin** kahvat toimivat kuten suoran segmentin — päätepisteen kärjen tai segmentin keskipistekahvan vetäminen muotoilee kaarta uudelleen pitäen sen bulge-arvon (sisäkulman) vakiona ja sovittaen sen uuden sijainnin kautta, samoin kuin [Arc](../arc/)-entiteetin omat kahvat.

Yhtä "siirrä koko polylinja" -kahvaa ei ole. Siirtääksesi koko polun, käytä [Move](../move/)-komentoa.

## Polylinjojen valitseminen

| Menetelmä | Käyttäytyminen |
|--------|-----------|
| **Napsauta** | Valitsee polylinjan, jos napsautus osuu minkä tahansa segmentin osumaetäisyyden sisään |
| **Vedä oikealle** (tiukka) | Kaikkien kärkien on oltava laatikon sisällä |
| **Vedä vasemmalle** (risteys) | Mikä tahansa segmentti, joka leikkaa laatikon rajan, valitsee koko polylinjan |

Koska polylinja on yksi entiteetti, risteysvalinta, joka koskettaa mitä tahansa segmenttiä, valitsee kaikki segmentit.

## Tuetut muokkauskomennot

Polylinjat tukevat jokaista yleistä muunnosta sekä offsetia, trimiä, extendiä, filletiä ja chamferia — kaarisegmentit tuetaan täysin kaikissa paitsi Chamferissa, joka valitsee vain **suoran** segmentin (kaarisegmenttiä ei voi viistää — käytä sen sijaan [Fillet](../fillet/)-komentoa tai leikkaa se ensin pois):

| Komento | Mitä polylinjalle tapahtuu |
|---------|------------------------------|
| [Move](../move/) | Siirtää kaikkia kärkiä samalla siirtymällä |
| [Copy](../copy/) | Luo identtisen polylinjan uuteen sijaintiin |
| [Rotate](../rotate/) | Kiertää kaikkia kärkiä valitun perustepisteen ympäri |
| [Mirror](../mirror/) | Peilaa kaikki kärjet peiliakselin yli |
| [Scale](../scale/) | Skaalaa kaikkia kärkiä yhtenäisesti perustepisteestä |
| [Offset](../offset/) | Luo rinnakkaisen polylinjan kiinteällä kohtisuoralla etäisyydellä — kaarisegmentit siirtyvät uudelle säteelle kuten itsenäinen [Arc](../arc/) |
| [Trim](../trim/) | Poistaa osan kahden leikkauspisteen välillä, sekä suorilla että kaarisegmenteillä |
| [Extend](../extend/) | Jatkaa ensimmäistä tai viimeistä segmenttiä seuraavaan rajaan — päässä oleva kaarisegmentti kasvaa omaa ympyräänsä pitkin |
| [Fillet](../fillet/) | Pyöristää kulman kahden **vierekkäisen** segmentin välillä, suoran tai kaaren, tangenttikaarella, joka lisätään polylinjaan uutena bulge-segmenttinä |
| [Chamfer](../chamfer/) | Viistää kulman vain kahden **vierekkäisen suoran** segmentin välillä; kulman kaarisegmentti ohitetaan valittaessa |
| [Explode](../explode/) | Pilkkoo polylinen itsenäisiksi viiva- ja kaarielementeiksi, yksi per segmentti |
| [Delete](../delete/) | Poistaa polylinjan piirustuksesta |

Polylinjan segmentin filletointi jotain muuta kuin sen omaa naapurisegmenttiä vastaan ei jää yksinkertaiseksi muokkaukseksi paikallaan — katso [Fillet](../fillet/) lopputuloksesta (yhdistyminen yhdeksi uudeksi polylinjaksi, jonka fillet-kaari yhdistää).

## Ominaisuudet

Kun polylinja on valittu, ominaisuuspaneeli näyttää:

**Yleiset**

| Ominaisuus | Oletus | Merkitys |
|----------|---------|---------|
| Väri | 256 (ByLayer) | ACI-väri-indeksi |
| Taso | `0` | Tason kohdistus |
| Linetype | ByLayer | Nimetty viivakuvio |
| Linetype Scale | 1 | Viivakuvion skaalauskerroin |
| Thickness | 0 | Suulakepuristuksen paksuus |

**Geometria**

| Ominaisuus | Merkitys |
|----------|---------|
| Closed | Yhdistyykö viimeinen kärki takaisin ensimmäiseen |
| Vertex Count | Kärkien kokonaismäärä |
| Vertices | Kaikkien kärkien koordinaattiluettelo |

## Polyline vs Line — kumpaa käyttää

| | Polyline | Line |
|---|---------|------|
| Entiteettien määrä | Yksi `LWPOLYLINE` koko polulle | Yksi `LINE` per segmentti |
| Suljettu muoto | Kyllä (close-lippu) | Ei |
| Kaarisegmentit | Kyllä, segmenteittäin `Arc`-kytkimellä | Ei — kaareva segmentti tarvitsee erillisen [Arc](../arc/)-entiteetin |
| Trim / Extend | Kyllä | Kyllä — segmentti kerrallaan |
| Segmentin keskipistekahva | Siirtää koko segmentin | Aktivoi Moven entiteetille |
| Paras käyttö | Ääriviivat, muodot joita pidät kokonaisina | Apuviivat, geometria jota aiot leikata |

## DXF — LWPOLYLINE-entiteetti

Polylinjat tallennetaan `LWPOLYLINE`-entiteetteinä DXF-tiedostossa. Kaikki ominaisuudet — kärkien koordinaatit, close-lippu, väri, taso, linetype, linetype-mittakaava ja paksuus — säilyvät edestakaisessa matkassa ilman häviötä. [Rectangle](../rectangle/)-komennolla piirretyt suorakulmiot tallennetaan myös `LWPOLYLINE`-muodossa (suljettu, neljä kärkeä) eivätkä ole erotettavissa DXF-tasolla.

Jokaisella kärjellä on myös **bulge**-arvo (DXF-ryhmäkoodi 42) — 0 suoralle segmentille seuraavaan kärkeen tai kaarevalle etumerkillinen neljänneskulman tangentti (positiivinen kaartaa vastapäivään, negatiivinen myötäpäivään). Bulge-arvot säilyvät häviöttä, joten toisen CAD-sovelluksen DXF:stä tuotu kaarisegmenttejä sisältävä polylinja piirtyy, valitaan, muokataan kahvoista, leikataan, jatketaan ja viivoitetaan täsmälleen kuten täällä Kaari-valinnalla piirretty.

`LWPOLYLINE`-entiteetit mistä tahansa DXF-yhteensopivasta sovelluksesta (LibreCAD, FreeCAD jne.) luetaan takaisin täysin muokattavina polylinjoina editorissa.
