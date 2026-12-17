---
title: "MittaTyyli-komento — nimettyjen mittatyylien luonti ja hallinta"
description: "Luo ja hallitse nimettyjä CAD-mittatyylejä: nuolenkärjet, apuviivat, keskimerkit, teksti, tarkkuus, tasaus ja DXF DIMSTYLE -yhteensopivuus."
keywords: [DimensionStyle, DIMSTYLE, CAD-mittatyyli, DXF, kulmanlab]
group: style
order: 8
---

# DimensionStyle

Komento `MittaTyyli` avaa valintaikkunan, jossa nimettyjä mittatyylejä luodaan, muokataan, esikatsellaan ja valitaan. Jokainen uusi lineaarinen, tasattu, säde-, halkaisija- tai kulmamitta kopioi *nykyisen* tyylin luontihetkellä. Olemassa olevat mitat eivät pysy sidoksissa tyyliin.

## Mittatyylin valintaikkunan avaaminen

- Kirjoita `MittaTyyli` terminaaliin, **tai**
- napsauta **Merkinnät**-paneelin otsikkoa avataksesi sen asetukset ja sitten **Mittatyyli**-painiketta.

Vasemmalla olevassa luettelossa ovat kaikki näkyvät mittatyylit. Valintamerkki osoittaa nykyisen tyylin. Muokkaa tyyliä napsauttamalla sitä; nimeä se uudelleen nimen vieressä olevalla kynällä.

## Viivat ja nuolet

| Kenttä | Mitä se ohjaa |
|---|---|
| Nuoli 1 / Nuoli 2 | Kaksi nuolenkärjen symbolia. Valitaan erikseen. |
| Nuolen koko | Nuolenkärkien koko piirustusyksiköissä. |
| Apuviivan siirtymä | Väli mitattavan geometrian ja kunkin apuviivan alun välillä. |
| Apuviivan jatke | Kuinka paljon kumpikin apuviiva jatkuu mittaviivan yli. |
| Keskimerkki / Koko | `Ei mitään`, keski-`Merkki` tai keski-`Viivat` säde- ja halkaisijamitoille sekä niiden koko. |

## Teksti

| Kenttä | Mitä se ohjaa |
|---|---|
| Tekstityyli | Täyttää kertaluontoisesti fontin, tekstin korkeuden, lihavoinnin, kursivoinnin ja kehyksen nimetystä [TextStyle](../text-style/)-tyylistä. |
| Fontti / Tekstin korkeus | Uusien mittojen merkinnän fontti ja korkeus. |
| Lihavointi / Kursivointi / Tekstin kehys | Merkinnän muotoilu ja valinnainen suorakulmainen kehys. |
| Tekstiväli | Mittaviivan ja merkinnän välinen etäisyys. |
| Tekstin tasaus | Yksi yhdeksästä sijainnista mittaviivan ympärillä. |
| Tasattu teksti | Kiertää merkintää mittaviivan mukana sen sijaan, että se pysyisi vaakasuorassa. |
| Yksikkömuoto | Miten pituudet kirjoitetaan: Scientific, Decimal, Engineering, Architectural, Fractional tai System. |
| Tarkkuus | Lineaaristen, tasattujen, säde- ja halkaisija-arvojen tarkkuus yksikkömuodon kirjoitustavalla. |
| Kulmayksikkömuoto | Miten kulmat kirjoitetaan: Decimal Degrees, Deg/Min/Sec, Gradians tai Radians. |
| Kulman tarkkuus | Kulma-arvojen tarkkuus kulmayksikkömuodon kirjoitustavalla. |

Tekstityyli on kertaluontoinen täyttö, ei elävä sidos. Kopioidun kentän muuttaminen ei muuta lähdetekstityyliä, eivätkä sen myöhemmät muutokset päivitä mittatyyliä.

Esikatselu käyttää samoja piirtimiä kuin piirtoalue. Vaihtele lineaarisen, säde-, halkaisija- ja kulmanäytteen välillä tarkistaaksesi nuolenkärjet, keskimerkit, tekstin sijainnin, tarkkuuden ja kehykset ennen tallennusta.

## Tyylien luonti, nimeäminen ja poisto

- **Monista** kopioi valitun tyylin seuraavalla vapaalla nimellä (`DimStyle1`, `DimStyle2`, …).
- Nimeä se uudelleen rivin kynällä. `Standard`-tyyliä ei voi nimetä uudelleen.
- **Poista** poistaa valitun tyylin vain, kun se ei ole `Standard` eikä nykyinen.

Nimet eivät saa olla tyhjiä, niiden on oltava yksilöllisiä myös piilotettujen tyylien kesken ja kelvollisia DXF:ssä. Merkkejä `` < > / \ " : ; ? * | , = ` `` sisältävät nimet hylätään, ja **OK** pysyy poissa käytöstä, kunnes jokaisella näkyvällä tyylillä on kelvollinen nimi.

DXF:stä tuodut annotatiiviset tyylit piilotetaan, koska annotatiivista skaalausta ei vielä piirretä. Niiden tietueet jäävät piirustukseen ja säilyvät viennissä.

## Nykyisen tyylin asettaminen

**Aseta nykyiseksi** tekee valitusta tyylistä tulevien mittojen oletuksen. **Mittatyyli**-painikkeen vieressä oleva pudotusvalikko Merkinnät-paneelin asetuksissa tekee saman valinnan avaamatta valintaikkunaa.

Mittatyyli kopioidaan luontihetkellä. Olemassa olevat mitat eivät muutu, kun lähdetyyliä muokataan, nimetään uudelleen tai se poistetaan. [Dimension Continue](../dim-continue/) kopioi sen sijaan suurimman osan ulkoasustaan perusmitasta.

## Muutosten tallentaminen

Peruutusta ei ole: muutokset tallennetaan työn edetessä — kun vaihdat tyyliä, monistat, poistat, asetat nykyisen tyylin tai suljet valintaikkunan. **OK**, **✕**-painike, napsautus taustaan ja `Escape` sulkevat sen ja säilyttävät muutokset. Mitään ei tallenneta, kun jonkin tyylin nimi on virheellinen, joten korjaa se ennen sulkemista.

## DXF-yhteensopivuus

KulmanLab tuo ja vie nimettyjä `DIMSTYLE`-taulukkotietueita, mukaan lukien erilliset nuolenkärjet, nuolen koon, apuviivan siirtymän ja jatkeen, tekstin korkeuden ja välin, tekstin kiinnityksen ja tasauksen, pituuksien ja kulmien yksikkömuodon ja tarkkuuden, keskimerkin tyypin ja koon, kehykset, tekstityyliviittaukset ja annotatiivisen lipun. DXF-tuonnissa entiteettikohtaiset `DSTYLE`-ohitukset menevät nimetyn tyylin edelle. Fontti, lihavointi ja kursivointi eivät ole `DIMSTYLE`-kenttiä: ne palautuvat vain sopivan viitatun tekstityylin kautta, joka ei ole `Standard`.

Viennissä viitatut `STYLE`-tietueet käyttävät muuttuvaa korkeutta (`40 = 0`) ja säilyttävät viimeisimmän korkeuden ryhmässä `42`. Näin kiinteä tekstityylin korkeus ei korvaa mittatyylin tekstin korkeutta muissa CAD-sovelluksissa.

## Aiheeseen liittyvät komennot

- [Dimension Linear](../dim-linear/)
- [Dimension Aligned](../dim-aligned/)
- [Dimension Continue](../dim-continue/)
- [Dimension Radius](../dim-radius/)
- [Dimension Diameter](../dim-diameter/)
- [Dimension Angular](../dim-angular/)
- [TextStyle](../text-style/)
