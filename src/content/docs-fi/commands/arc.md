---
title: Arc-komento — Piirrä Kolmipisteisiä Kaaria KulmanLab CAD:issa
description: Arc-komento piirtää ympyrän kaaren kolmen pisteen kautta tai yhdeksällä muulla tavalla alusta, keskipisteestä, lopusta, kulmasta, pituudesta, suunnasta tai säteestä. Alku- ja loppukahvat antavat vetää päätepisteitä uuteen kulmaan ja säteeseen. Täysi DXF-edestakainen matka ARC-entiteetteinä.
keywords: [CAD arc-komento, kolmipisteinen kaari CAD, ympäri piirtävä ympyrä kaari, piirrä kaari CAD, ARC DXF-entiteetti, kaaren kahvamuokkaus, kulmanlab]
group: shapes
order: 5
---

# Arc

Oletuksena komento `Kaari` piirtää ympyrän kaaren kolmen napsauttamasi pisteen kautta. Tämä kaari lasketaan ainutlaatuisena kaikkien kolmen pisteen kautta kulkevana ympäri piirtävänä ympyränä — keskipistettä tai sädettä ei tarvitse määrittää suoraan. Kaari kulkee ensimmäisestä napsautuksesta kolmanteen napsautukseen, toisen kautta.

## Kaaren piirtäminen

1. Kirjoita `Kaari` terminaaliin tai napsauta **Kaari**-painiketta työkalurivillä.
2. **Napsauta ensimmäistä pistettä** — kaaren toinen pää. Tai kirjoita `X,Y` ja paina **Enter** tarkkaa koordinaattia varten.
3. **Napsauta toista pistettä** — piste, jonka kautta kaaren on kuljettava (ohjaa kaarevuutta ja suuntaa). Koordinaattien syöttö toimii myös täällä.
4. **Napsauta kolmatta pistettä** — kaaren toinen pää. Kaari sijoitetaan ja komento päättyy. Koordinaattien syöttö toimii myös täällä.

```
           ● (2. napsautus — käyrän keskipiste)
          / \
         /   \
        ●     ●
      1.        3.
```

Viivan esikatselu yhdistää kaksi ensimmäistä napsautusta, kun sijoitat kolmatta. Toisesta napsautuksesta eteenpäin live-kaaren esikatselu seuraa kohdistinta.

> **Kollineaariset pisteet**: jos kaikki kolme pistettä ovat suoralla viivalla, kaarta ei voida laskea mitään entiteettiä ei sijoiteta ja komento päättyy. Suorita `Kaari` uudelleen niin, että toinen piste ei ole viivalla.

## Muita tapoja piirtää kaari

**Kaari**-painikkeen nuoli (tai painikkeen pitäminen pohjassa) näyttää kaikki tavat kuvakkeineen: 3 pistettä; Alku, keskipiste, loppu / kulma / pituus; Alku, loppu, kulma / suunta / säde; sekä Keskipiste, alku, loppu / kulma / pituus. Valinta aloittaa kaaren sillä tavalla, ja painike näyttää sen jälkeen valitun tavan. Komento alkaa samalla tavalla, jolla viimeisin kaari piirrettiin, kunnes sivu ladataan uudelleen.

Oletus on kolme pistettä. Joissakin kehotteissa terminaali näyttää valintoja hakasulkeissa, esimerkiksi `[Keskipiste=pois]` — kirjoita valinnan kirjain kytkeäksesi sen päälle (`[Keskipiste=päällä]`) ja uudelleen pois. Yhdistelemällä niitä kaaren voi piirtää kuudella muulla tavalla:

| Tapa | Kytke päälle | Viimeinen vaihe |
|---|---|---|
| Alku, keskipiste, loppu | `K` | loppupiste |
| Alku, keskipiste, kulma | `K`, `K` | kulma |
| Alku, keskipiste, pituus | `K`, `P` | jänteen pituus |
| Alku, loppu, kulma | `L` | kulma |
| Alku, loppu, suunta | `L`, `S` | tangenttisuunta |
| Alku, loppu, säde | `L`, `D` | säde |

- Jokaisen tavan viimeisessä vaiheessa paitsi Alku, keskipiste, loppu kirjoita luku ja paina **Enter** tai **Space**, tai liikuta kohdistinta ja napsauta — kohdistin luetaan kyseisenä lukuna (suunta kulmalle tai tangenttisuunnalle, etäisyys jänteen pituudelle tai säteelle).
- Positiivinen kulma kulkee alusta vastapäivään, negatiivinen myötäpäivään. Kulma 0° tai täydet kierrokset eivät tee kaarta, ja terminaali kertoo sen.
- Positiivinen jänteen pituus tai säde valitsee lyhyemmän reitin, negatiivinen pidemmän. Halkaisijaa pidempi jänne tai säde alle puolet jänteestä hylätään, ja terminaali kertoo rajan.
- Alku, keskipiste, loppu käyttää vain loppupisteen suuntaa keskipisteestä: kaari kulkee alusta vastapäivään siihen, missä tuo suunta kohtaa ympyrän. Tangenttisuunta on suunta asteina X-akselista, johon kaari lähtee alustaan.
- Valitaksesi keskipisteen ennen alkupistettä kirjoita `K` aivan ensimmäisessä kehotteessa.
- Valintojen kirjaimet seuraavat käyttöliittymän kieltä.

## Koordinaattien syöttö

Missä tahansa kolmesta vaiheesta voit kirjoittaa tarkan sijainnin napsauttamisen sijaan:

1. Kirjoita X-arvo.
2. Paina `,` — terminaali näyttää `[X], [Y{kohdistin}]`.
3. Kirjoita Y-arvo.
4. Paina **Enter** sijoittaaksesi pisteen.

## Näppäinreferenssi

| Näppäin | Toiminto |
|-----|--------|
| `0`–`9`, `.`, `-` | Aloita X-koordinaatin syöttö, tai kirjoita luku viimeisessä vaiheessa, joka hyväksyy luvun |
| `,` | Lukitse X ja siirry Y:n syöttöön |
| `Backspace` | Poista viimeksi kirjoitettu merkki |
| `Enter` / `Space` | Vahvista kirjoitettu koordinaatti tai luku |
| `K` `L` `P` `S` `D` | Valinnan kytkeminen päälle tai pois: `K` Keskipiste (ensimmäisissä kehotteissa) tai Kulma (myöhemmissä), `L` Loppu, `P` Pituus, `S` Suunta, `D` Säde |
| `Escape` | Hylkää kaikki sijoitetut pisteet ja poistu |

## Kahvamuokkaus — päätepisteiden ja säteen säätö

Valittu kaari näyttää kolme kahvaa:

| Kahva | Sijainti | Mitä se tekee |
|------|----------|--------------|
| **Keskipiste** | Ympäri piirtävän ympyrän geometrinen keskus | Siirtää koko kaarta; säde ja kulmat pysyvät muuttumattomina |
| **Alku** | Päätepiste alkukulmassa | Vedä asettaaksesi uuden alkukulman ja säteen |
| **Loppu** | Päätepiste loppukulmassa | Vedä asettaaksesi uuden loppukulman ja säteen |

Alku- tai loppukahvan vetäminen sijoittaa sen vetokohtaan ja laskee uudelleen sekä kulman että säteen tästä uudesta sijainnista suhteessa keskipisteeseen. Keskipiste ja vastakkaisen pään kulma pysyvät ennallaan, joten vastakkainen päätepiste siirtyy sisään- tai ulospäin uuden säteen mukana.

## Kaarien valitseminen

| Menetelmä | Käyttäytyminen |
|--------|-----------|
| **Napsauta** | Valitsee, jos napsautus osuu lähelle kaaren käyrää (ei jännettä) |
| **Vedä oikealle** (tiukka) | Kaaren varrelle jaettujen näytepisteiden on kaikkien oltava laatikon sisällä |
| **Vedä vasemmalle** (risteys) | Mikä tahansa kaaren osa, joka on laatikon sisällä tai leikkaa sen, valitsee kaaren |

## Tuetut muokkauskomennot

| Komento | Mitä kaarelle tapahtuu |
|---------|------------------------|
| [Move](../move/) | Siirtää keskipisteen; säde ja kulmat pysyvät muuttumattomina |
| [Copy](../copy/) | Luo identtisen kaaren uuteen sijaintiin |
| [Rotate](../rotate/) | Kiertää keskipisteen ja siirtää alku-/loppukulmia kierron määrällä |
| [Mirror](../mirror/) | Peilaa keskipisteen ja kääntää alku-/loppukulmat peiliakselin yli |
| [Scale](../scale/) | Skaalaa keskipisteen sijainnin ja kertoo säteen skaalauskertoimella |
| [Offset](../offset/) | Luo samankeskisen kaaren suuremmalla tai pienemmällä säteellä, sama kulmaväli |
| [Trim](../trim/) | Leikkaa osan kaaresta leikkauspisteiden kohdalta |
| [Extend](../extend/) | Jatkaa päätä sen ympyrää pitkin rajaan asti |
| [Fillet](../fillet/) | Liittää kaaren toiseen objektiin tangentiaalisella kaarella |
| [Delete](../delete/) | Poistaa kaaren |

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
| Center X / Center Y | Ympäri piirtävän ympyrän keskus |
| Radius | Ympäri piirtävän ympyrän säde |
| Start Angle | Kulma asteina, jossa kaari alkaa (mitattuna positiivisesta X-akselista) |
| End Angle | Kulma asteina, jossa kaari päättyy |

## Arc vs Circle — kumpaa käyttää

| | Arc | Circle |
|---|-----|--------|
| Kaari | Osittainen — ensimmäisestä kolmanteen napsautukseen | Täysi 360° |
| Syöttötapa | Kolme pistettä käyrällä | Keskipiste + säde (napsauta tai kirjoita) |
| Kirjoitettu syöte | X,Y pisteille; joissakin tavoissa kulma, jänteen pituus, säde tai suunta | Säde tai halkaisija |
| Koon muutos sijoituksen jälkeen | Vedä alku-/loppukahvoja | Vedä mitä tahansa pääsuunnan kahvaa |
| Paras käyttö | Pyöristykset, pyöristetyt kulmat, kaarevat polut | Täydet reiät, pyöreät ominaisuudet |

## DXF — ARC-entiteetti

Kaaret tallennetaan `ARC`-entiteetteinä DXF-tiedostossa, tallentaen keskipisteen koordinaatit, säteen, alkukulman ja loppukulman. Kaikki ominaisuudet — mukaan lukien väri, taso, linetype, linetype-mittakaava ja viivanpaksuus — säilyvät edestakaisessa matkassa ilman häviötä. Mikä tahansa DXF-yhteensopiva sovellus (LibreCAD, FreeCAD jne.) lukee nämä standardikaarina.
