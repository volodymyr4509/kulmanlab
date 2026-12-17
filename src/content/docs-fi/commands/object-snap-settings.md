---
title: "ObjectSnapSettings-komento — Piirtoasetukset yhdessä ikkunassa"
description: "ObjectSnapSettings-komento avaa Piirtoasetukset-ikkunan — objektien kohdistus, kulmanseuranta, objektikohdistuksen seuranta, ruudukko, kirjoitettu syöte, lasso ja näyttö — kukin selitettynä luettelon vieressä pienellä piirroksella."
keywords: ["objektien kohdistuksen asetukset CAD", "tangenttitartunta CAD", "kohtisuoratartunta CAD", "piirtoasetukset", "object snap", "kulmanlab"]
group: interface
order: 9
---


# Object Snap Settings

`Tarttumisasetukset`-komento avaa **Piirtoasetukset**-ikkunan, johon on koottu ohjauspalkin piirtoasetukset. Jokainen asetus selitetään luettelon vieressä pienellä piirroksella, joka on piirretty samalla tavalla kuin piirtoalue sen piirtää. Avaa se ohjauspalkin hammaspyöräpainikkeella tai kirjoita `Tarttumisasetukset`. Asetuksen muuttaminen täällä on sama kuin sen painikkeen kääntäminen palkissa ja näkyy heti; **OK** säilyttää muutokset, kun taas **Peruuta** tai ikkunan sulkeminen palauttaa aiemman tilan.

## Asetukset

Ikkunassa on neljä ryhmää. **Objektien kohdistus** -ryhmässä jokainen tartunta on sisennettynä **OSNAP**-kytkimen alla ja himmenee, kun kytkin on pois päältä; se säilyttää valintamerkkinsä, joten se palaa ennalleen.

### Objektien kohdistus

| Asetus | Mitä se tekee |
|---|---|
| `OSNAP` | Kytkee kaikki piirustukseen kohdistuvat tartunnat kerralla päälle tai pois: pisteet, leikkauspisteet, tangentit, kohtisuorat, yhdensuuntaiset, jatkeet ja lähimmät pisteet. Kukin säilyttää oman asetuksensa. Ruudukkoon tarttuminen, objektikohdistuksen seuranta ja kulmanseuranta eivät muutu. Kytkentä onnistuu myös **F3**-näppäimellä. Oletuksena päällä. |
| `INT` | Kohdistin tarttuu kohtaan, jossa kaksi viivaa, kaarta, ympyrää tai muuta muotoa leikkaavat. Kun kohdistin pidetään kulmassa, se tarttuu myös kohtaan, jossa suunta leikkaa jotain piirrettyä. Oletuksena päällä. |
| `TANG` | Kun viivaa piirretään pisteestä, vie kursori kohtaan, jossa se juuri koskettaisi ympyrää, kaarta, ellipsiä tai splinikäyrää, niin se tarttuu siihen. Toimii Viivassa, Murtoviivassa ja muissa komennoissa sekä viivan tai murtoviivan päätä vedettäessä. Oletuksena pois päältä. |
| `PERP` | Kun viivaa piirretään pisteestä, vie kohdistin viivan, kaaren, ympyrän, ellipsin, splinin tai murtoviivan lähelle, niin se kohdistuu kohtaan, jossa uusi viiva kohtaa sen suorassa kulmassa, merkittynä vihreällä suoralla kulmalla. Toimii Viiva-, Murtoviiva- ja muissa komennoissa, viivan tai murtoviivan päätä vedettäessä sekä asettelun näkymäikkunoiden läpi. Oletuksena pois päältä. |
| `PAR` | Kun viivaa piirretään pisteestä, pidä kohdistinta hetki suoralla viivalla merkitäksesi sen plusmerkillä. Kun uusi viiva sitten kulkee sen suuntaisesti, kohdistin pysyy katkoviivasäteellä, johon on merkitty sen kulma, ja kirjoitettu pituus sijoittaa pisteen niin kauas. Merkinnät säilyvät komennon loppuun. Toimii myös, kun kulmanseuranta on pois päältä. Oletuksena pois päältä. |
| `EXT` | Suora viiva tai murtoviivan suora osa, joka päättyy pisteeseen, josta komento piirtää, tai kiinnitettyyn pisteeseen, jatkuu pään ohi. Kun liikut sitä pitkin ulospäin, kohdistin pysyy pisteviivajatkeella, johon on merkitty sen kulma, ja tarttuu kohtiin, joissa jatke kohtaa piirretyn, joissa kaksi jatketta kohtaa ja joissa kulmalukon säde leikkaa jatkeen. Jatkeella ollessa kirjoitettu pituus sijoittaa pisteen niin kauas viivan pään ohi. Oletuksena pois päältä. |
| `NEAR` | Kun mitään muuta tarttumapistettä ei ole lähellä, kursori osuu lähimpään kohtaan siitä, mikä on sen alla: viivaan, kaareen, ympyrään, ellipsiin, splinikäyrään tai murtoviivaan tai lohkon, mitoituksen tai osoitinviivan viivoihin. Toimii kaikissa komennoissa ja kahvaa vedettäessä. Oletuksena pois päältä. |

Suljettu murtoviiva tarttuu myös sen rajaaman alueen keskelle, kaaret mukaan laskettuina, joten pyöristetty muoto saa todellisen keskipisteensä.

Nämä tartunnat kilpailevat etäisyydellä: kohdistinta lähin voittaa. Kohdistimen alla oleva kohtisuora piste voittaa yhdensuuntaislukon, ellei pituutta kirjoiteta säteen suuntaan.

### Seuranta

| Asetus | Mitä se tekee |
|---|---|
| `ANGL` | Kun kursori tulee lähelle jotakin näistä kulmista viimeisestä pisteestä, se lukittuu siihen suuntaan, joka näkyy katkoviivasäteenä. Lukittuna kirjoita pituus ja paina Enter, niin piste asettuu sille etäisyydelle. Kun useita säteitä on ulottuvilla — kulma-askel, merkitty viiva, jatke — kohdistinta lähin voittaa. |
| `OTRACK` | **Objektikohdistuksen seuranta.** Pidä kursoria hetki tartuntapisteen päällä kiinnittääksesi sen; se merkitään vihreällä plusmerkillä. Kiinnitetty piste lähettää vaaka- ja pystysuorat apuviivat, ja kursori tarttuu niihin ja niiden leikkauskohtiin. Viimeksi kiinnitetty piste voi toimia myös aloituspisteenä: kun kursori lukittuu kulmaan siitä, kirjoita pituus ja paina Enter, niin piste asettuu sille etäisyydelle. |

### Ruudukko

| Asetus | Mitä se tekee |
|---|---|
| `GRID` | Näyttää taustaruudukon. Sen väli muuttuu zoomatessa. Sen sammuttaminen ei lopeta ruudukkoon tarttumista. |
| `SNAP` | Kursori hyppää lähimpään ruudukon pisteeseen, joka on merkitty korostusvärisellä plusmerkillä, joten valitsemasi pisteet osuvat tasakoordinaatteihin. Kohdetartunta kursorin lähellä menee yhä edelle. Ruudukon väli seuraa zoomausta. |

### Syöttö ja näyttö

| Asetus | Mitä se tekee |
|---|---|
| `REL` | Kirjoitettu X,Y-piste mitataan viimeksi valitusta pisteestä, kuin se alkaisi @-merkillä. Askelpalautin poistaa @:n piirustuksen omien koordinaattien pistettä varten. Pois päältä kirjoitat @:n itse siirtymää varten. |
| `LASSO` | Paina ja vedä tyhjässä kohdassa piirtääksesi vapaan silmukan haluamasi ympärille suorakulmion sijaan. Silmukan sisään jäävä valitaan. |
| `LWT` | Piirtää viivat niiden viivanpaksuudella, joten raskaammat viivat näyttävät paksummilta. Pois päältä jokainen viiva piirretään ohuena, mikä voi helpottaa tiheän piirustuksen lukemista. |

**ANGL**:llä on oma rivinsä askeleelle: valitse 10°, 20°, 30°, 45° tai 90° tai valitse **Mukautettu** ja kirjoita mikä tahansa kulma väliltä 1°–180°.

## Ohjauspalkissa

`LWT`, `GRID`, `SNAP`, `ANGL`, `REL`, `LASSO` ja `OTRACK` ovat palkin painikkeita, piirrettyinä merkkeinä sanojen sijaan: harmaina, kun ne ovat pois päältä, ja korostusvärillä, kun ne ovat päällä. Vie hiiri yhden päälle nähdäksesi sen nimen ja `ANGL`-painikkeen kohdalla käytössä olevan kulman. Tämän ikkunan tunnisteet nimeävät samat painikkeet. Asettelussa, jossa näkymäikkuna on valittuna, näkymäikkunan lukitus ja mittakaava tulevat palkissa ensin. Objektitartunnat ovat luettelossa sen painikkeen takana, jossa on neliö ja sen kulmassa pieni kahva, ennen objektien eristyksen painiketta ja hammaspyörää; se palaa, kun objektien kohdistus on päällä. Luettelon jokaisella rivillä näkyy merkki, jota piirtoalue käyttää sille, sen nimi ja valintamerkki. Jakoviiva erottaa **Objektien kohdistus** -kohdan, ja sen alla olevat rivit himmenevät, kun se on pois päältä. Rivi, josta on vain poistettu valinta, ei himmene; himmenevät vain rivit, joiden yläpuolella oleva kytkin on pois päältä. Paina **F3** milloin tahansa, myös kesken komennon tai kirjoittaessa, kytkeäksesi objektien kohdistuksen päälle ja pois.

Oletukset: objektien kohdistus, leikkauspiste, ruudukon näyttö, objektikohdistuksen seuranta ja viivanpaksuudet ovat päällä; kulmanseuranta alkaa 45°:sta. Ruudukkoon tarttuminen, tangentti, kohtisuora, yhdensuuntainen, jatke, lähin, suhteellinen syöte ja lasso ovat pois päältä. **Palauta oletukset** palauttaa kaikki asetukset alkutilaansa.

---

*Aiheeseen liittyvää: [Objektikohdistuksen seuranta](../../interface/vector-pins/), [Etäisyysseuranta](../../interface/distance-tracking/), [Ruudukko ja Tarttuminen](../../interface/grid-snap/), [Koordinaattien syöttö](../../interface/coordinate-entry/)*
