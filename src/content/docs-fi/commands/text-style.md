---
title: "Tekstityyli-komento — nimettyjen tekstityylien luonti ja hallinta"
description: "Luo CAD-tekstityylejä: fontti, korkeus, lihavointi, kursivointi, riviväli, tasaus ja kehys. Uusi teksti käyttää nykyistä tyyliä."
keywords: [CAD-tekstityyli, CAD-fontti, tekstikehys, tekstin tasaus, DXF-tyyli, kulmanlab]
group: style
order: 6
---

# TextStyle

Komento `Tekstityyli` avaa valintaikkunan, jossa ovat piirustuksen kaikki nimetyt tekstityylit. Luo tyylejä, muokkaa niiden muotoiluoletuksia ja valitse, mikä on *nykyinen*. Jokainen uusi [Text](../text/) kopioi nykyisen tyylin asetukset luontihetkellä.

## Tekstityylin valintaikkunan avaaminen

- Kirjoita `Tekstityyli` terminaaliin, **tai**
- napsauta **Merkinnät**-paneelin otsikkoa avataksesi sen asetukset ja sitten **Tekstityyli**-painiketta.

Valintaikkuna avautuu kelluvana: kaikki tyylit vasemmalla ja valitun tyylin ominaisuudet oikealla.

## Tyyliluettelo

Jokaisella rivillä näkyy tyylin nimi. Valintamerkki osoittaa *nykyisen* tyylin, jota uusi teksti käyttää.

| Merkki | Merkitys |
|--------|---------|
| ✓ | Tämä on *nykyinen* tyyli — uusi teksti kopioi sen oletukset |

Muokkaa tyyliä napsauttamalla riviä; kaksoisnapsautus valitsee sen **ja** tekee siitä nykyisen. Nimeä se uudelleen paikallaan nimen vieressä olevalla kynällä. `Standard`-tyyliä ei voi nimetä uudelleen.

## Tyylin muokkaaminen

Kun tyyli on valittuna, sen ominaisuudet näkyvät oikealla:

| Kenttä | Mitä se ohjaa |
|-------|-------------------|
| Fontti | Kirjasin, valitaan samasta luettelosta, jota [FontManager](../font-manager/) hallitsee — sinne lataamasi näkyy myös täällä. |
| Korkeus | Pakollinen positiivinen tekstin korkeus. Nolla- tai negatiivikorkuiset tyylit käyttävät arvoa `1`; arvot yli `0` hyväksytään. |
| Lihavointi / Kursivointi | Kytketään toisistaan riippumatta; näyte päivittyy heti. |
| Riviväli | Rivien välisen etäisyyden kerroin. `1` on normaali; suuremmat arvot levittävät rivejä. |
| Vaakatasaus | Uuden tekstin oletuskappaletasaus: Vasen, Keskitetty, Oikea tai Tasattu. |
| Kehys | Piirtää suorakulmaisen kehyksen tällä tyylillä tehdyn uuden tekstin ympärille. |

Esikatselu piirtää kaksirivisen pangrammin samalla piirtimellä kuin piirtoalueen teksti. Fontti, korkeus, lihavointi, kursivointi, kehys, riviväli ja tasaus päivittyvät heti; zoom-lukema näyttää sovitusmittakaavan. Uusien tyylien oletustasaus on **vasen**.

DXF:stä tuodut annotatiiviset tyylit piilotetaan toistaiseksi, koska annotatiivista skaalausta ei vielä piirretä. Niiden tietueet säilyvät, mutta niitä ei voi valita eikä muokata täällä.

Tyhjä, jo käytössä oleva tai DXF-tiedostoon kelpaamattoman merkin (`` < > / \ " : ; ? * | , = ` ``) sisältävä nimi hylätään rivin sisäisellä ilmoituksella, ja **OK** pysyy poissa käytöstä, kunnes kaikki nimet ovat kelvollisia.

## Tyylien luonti ja poisto

- **Monista** kopioi valitun tyylin — kaikkine oletuksineen — seuraavalla vapaalla nimellä (`Style1`, `Style2`, …) ja valitsee sen muokattavaksi.
- **Poista** poistaa valitun tyylin vain, kun se ei ole `Standard` eikä nykyinen; muuten painike on poissa käytöstä.

## Nykyisen tyylin asettaminen

**Aseta nykyiseksi** tekee valitusta tyylistä sen, jolla uusi teksti luodaan, ja on poissa käytöstä, kun tyyli on jo nykyinen. Saman vaihdon voi tehdä ilman valintaikkunaa: **Tekstityyli**-painikkeen vieressä oleva pudotusvalikko Merkinnät-paneelin asetuksissa sisältää kaikki näkyvät tyylit.

Tyyli on *luontihetken malli*. Fontti, korkeus, lihavointi, kursivointi, riviväli, tasaus ja kehys kopioidaan uuteen Text-entiteettiin, joka ei pysy sidoksissa tyyliin. Tyylin myöhempi muokkaaminen tai poistaminen ei muuta olemassa olevaa tekstiä.

## Muutosten tallentaminen

Peruutusta ei ole: muutokset tallennetaan työn edetessä — kun vaihdat tyyliä, monistat, poistat, asetat nykyisen tyylin tai suljet valintaikkunan. **OK**, **✕**-painike, napsautus taustaan ja `Escape` sulkevat sen ja säilyttävät muutokset. Mitään ei tallenneta, kun jonkin tyylin nimi on virheellinen, joten korjaa se ennen sulkemista.

## Näppäimistöviite

| Näppäin | Toiminto |
|-----|--------|
| `↑` / `↓` | Siirrä valintaa luettelossa ylös tai alas |
| `Escape` | Sulje valintaikkuna ja säilytä muutokset |

## Aiheeseen liittyvät komennot

| Komento | Mitä se tekee |
|---------|-------------|
| [Text](../text/) | Piirtää tekstimerkinnän — fontti, paksuus ja korkeus nykyisestä tyylistä |
| [FontManager](../font-manager/) | Selaa, esikatsele ja lataa fonttikentän fontteja |
| [MatchProperties](../match-properties/) | Kopioi tekstientiteetin korkeuden muihin — ei fonttia, lihavointia eikä kursivointia |

## DXF-yhteensopivuus

Nimi, fonttitiedostot, lihavointi, kursivointi ja annotatiivinen lippu kuuluvat DXF:n tekstityylitietueisiin ja säilyvät tuonnissa ja viennissä. KulmanLab kirjoittaa STYLE-tietueen ryhmän `40` arvona `0` (muuttuva korkeus) ja tallentaa tyylin viimeisimmän korkeuden ryhmään `42`; näin kiinteä STYLE-korkeus ei korvaa mittatyylin tekstin korkeutta muissa CAD-sovelluksissa. Kehys, riviväli ja vaakatasaus ovat KulmanLabin tekstikohtaisia oletuksia eivätkä STYLE-taulukon kenttiä, joten niitä ei tallenneta tyyliin DXF-kierroksella.
