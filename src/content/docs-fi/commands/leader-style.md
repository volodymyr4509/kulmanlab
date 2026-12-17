---
title: "OsoitinTyyli-komento — nimettyjen viitenuolityylien luonti ja hallinta"
description: "Luo ja hallitse CAD-viitenuolityylejä: nuolenkärki, koko, väli, tekstin kiinnitys, kierto, fontti, korkeus ja kehys."
keywords: [CAD-viitenuolityyli, multileader-tyyli, MLEADERSTYLE, CAD-nuolenkärki, tekstin kiinnitys, DXF, kulmanlab]
group: style
order: 7
---

# LeaderStyle

Komento `OsoitinTyyli` avaa valintaikkunan, jossa nimettyjä viitenuolityylejä luodaan, muokataan ja valitaan. Jokainen uusi [Leader](../leader/) kopioi *nykyisen* tyylin viiva- ja tekstiasetukset luontihetkellä.

## Valintaikkunan avaaminen

- Kirjoita `OsoitinTyyli` terminaaliin, **tai**
- napsauta **Merkinnät**-paneelin otsikkoa avataksesi sen asetukset ja sitten **Osoitinviivan tyyli** -painiketta.

Vasemmalla olevassa luettelossa ovat kaikki näkyvät tyylit. Valintamerkki osoittaa nykyisen tyylin. Muokkaa tyyliä napsauttamalla sitä; nimeä se uudelleen nimen vieressä olevalla kynällä.

## Viitenuolen asetukset

| Kenttä | Mitä se ohjaa |
|---|---|
| Tekstin kiinnitys | Missä hylly kohtaa merkinnän: Ylä, Keski, Ala tai Alleviivaus |
| Nuolenkärki | Kunkin haaran kärjen symboli, valitaan visuaalisesta nuolivalitsimesta |
| Nuolen koko | Nuolenkärjen koko piirustusyksiköissä |
| Hyllyn väli | Hyllyn pään ja tekstin välinen etäisyys |
| Tekstin kierto | Merkinnän kierto asteina; tyhjennetty kenttä on `0` |

## Tekstiasetukset

| Kenttä | Mitä se ohjaa |
|---|---|
| Tekstityyli | Täyttää fontin, korkeuden, lihavoinnin ja kursivoinnin nimetystä [TextStyle](../text-style/)-tyylistä |
| Fontti | Uusien viitenuolten merkinnän fontti |
| Tekstin korkeus | Merkinnän korkeus piirustusyksiköissä |
| Lihavointi / Kursivointi | Toisistaan riippumattomat muotoiluoletukset |
| Tekstin kehys | Piirtää suorakulmaisen kehyksen merkinnän ympärille |

Tekstityyli on kertaluontoinen täyttö, ei elävä sidos. Kopioidun arvon muokkaaminen ei muuta lähdetekstityyliä, eivätkä sen myöhemmät muutokset päivitä viitenuolityyliä.

Esikatselu käyttää samaa piirrintä kuin piirtoalue ja päivittyy heti. Zoom-arvo näyttää mittakaavan, jolla nuolenkärki, hylly ja teksti on sovitettu näkyviin.

## Tyylien luonti, nimeäminen ja poisto

- **Monista** kopioi valitun tyylin seuraavalla vapaalla nimellä (`Leader1`, `Leader2`, …).
- Nimeä se uudelleen rivin kynällä. `Standard`-tyyliä ei voi nimetä uudelleen.
- **Poista** poistaa valitun tyylin vain, kun se ei ole `Standard` eikä nykyinen.

Nimet eivät saa olla tyhjiä, niiden on oltava yksilöllisiä myös piilotettujen tyylien kesken ja kelvollisia DXF:ssä. Merkkejä `` < > / \ " : ; ? * | , = ` `` sisältävät nimet hylätään, ja **OK** pysyy poissa käytöstä, kunnes jokaisella näkyvällä tyylillä on kelvollinen nimi.

DXF:stä tuodut annotatiiviset tyylit piilotetaan toistaiseksi, koska annotatiivista skaalausta ei vielä piirretä. Niiden tietueet jäävät piirustukseen ja säilyvät.

## Nykyisen tyylin asettaminen

**Aseta nykyiseksi** tekee valitusta tyylistä tulevien viitenuolten oletuksen. **Osoitinviivan tyyli** -painikkeen vieressä oleva pudotusvalikko Merkinnät-paneelin asetuksissa tekee saman valinnan avaamatta valintaikkunaa.

Tyyli kopioidaan luontihetkellä. Olemassa olevat viitenuolet eivät pysy sidoksissa eivätkä muutu, kun tyyliä muokataan, nimetään uudelleen tai se poistetaan.

## Muutosten tallentaminen

Peruutusta ei ole: muutokset tallennetaan työn edetessä — kun vaihdat tyyliä, monistat, poistat, asetat nykyisen tyylin tai suljet valintaikkunan. **OK**, **✕**-painike, napsautus taustaan ja `Escape` sulkevat sen ja säilyttävät muutokset. Mitään ei tallenneta, kun jonkin tyylin nimi on virheellinen, joten korjaa se ennen sulkemista.

| Näppäin | Toiminto |
|---|---|
| `↑` / `↓` | Siirry tyyliluettelossa, kun kohdistus ei ole syöttökentässä |
| `Escape` | Sulje valintaikkuna ja säilytä muutokset |

## DXF-yhteensopivuus

KulmanLab tuo ja vie `MLEADERSTYLE`-tietueita. Nimi, nuolenkärki, nuolen koko, hyllyn väli, tekstin korkeus, tekstin kiinnitys, kehys ja annotatiivinen lippu kulkevat nimetyn tyylin kenttinä. Viennissä ryhmä `342` osoittaa TextStyle-tyyliin, jonka fontti, lihavointi, kursivointi ja korkeus vastaavat tyyliä, muuten tyyliin `Standard`. Tämä DXF-viittaus ei tee sovelluksen täytöstä elävää sidosta. Tekstin kiertoa ei tallenneta tyylitietueeseen. Yksi kiinnitysasetus kirjoitetaan sekä vasempaan että oikeaan kiinnityskenttään, jotta se pysyy oikeana, kun viitenuoli vaihtaa puolta.

## Aiheeseen liittyvät komennot

| Komento | Mitä se tekee |
|---|---|
| [Leader](../leader/) | Piirtää viitenuolen nykyisellä tyylillä |
| [LeaderAdd](../leader-add/) | Lisää nuolihaaran olemassa olevaan viitenuoleen |
| [LeaderRemove](../leader-remove/) | Poistaa haaran monihaaraisesta viitenuolesta |
| [TextStyle](../text-style/) | Antaa tekstiasetukset pikatäytön kautta |
