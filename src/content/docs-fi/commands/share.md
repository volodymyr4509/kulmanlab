---
title: "Jaa — Lähetä linkki, joka avaa kopion piirustuksestasi Google Driven kautta"
description: "Jaa-ikkuna tallentaa piirustuksen Google Driveesi ja tekee siitä linkin. Kuka tahansa, jolla on linkki, avaa KulmanLabissa oman kopionsa ilman kirjautumista, eikä piirustuksesi muutu koskaan."
keywords: [jaa CAD-piirustus, jaa DXF-linkki, jaa piirustus verkossa, Google Drive CAD jakaminen, lähetä CAD-tiedosto linkillä, KulmanLab jako, katsele CAD-piirustusta linkillä, linkkijako]
group: file
order: 5
---

# Jaa

Komento `Jaa` tekee linkin nykyiseen piirustukseen. Ota **Linkkijako** käyttöön, niin KulmanLab tallentaa piirustuksen Google Driveesi ja antaa sinulle linkin; kuka tahansa sen avaava saa **oman kopionsa** selaimeensa ilman kirjautumista. Mikään hänen tekemänsä muutos ei päädy piirustukseesi.

## Näin jaat piirustuksen

1. Napsauta **Jaa Google Driven kautta** näytön oikeassa yläkulmassa tai kirjoita `Jaa` terminaaliin. **Jaa**-ikkuna avautuu.
2. Ota **Linkkijako** käyttöön. Ensimmäisellä kerralla Google avaa kirjautumisikkunan ja pyytää pääsyä tiedostoihin, jotka KulmanLab tallentaa Driveesi.
3. KulmanLab tallentaa piirustuksen ja näyttää linkin. Napsauta **Kopioi** ja lähetä se kenelle tahansa, jonka halutaan näkevän piirustus.

Sulje ikkuna ✕:llä, napsauttamalla sen ulkopuolelle tai `Escape`-näppäimellä. Linkki toimii edelleen ikkunan sulkemisen jälkeen.

## Mitä ikkuna näyttää

- **Piirustus.** Sen tiedostonimi sekä **Objektit**-, **Tasot**- ja **Asettelut**-määrät ja **Koko**, jotta näet, mitä jaetaan.
- **Linkkijako.** Kytkin. Pois päältä piirustusta ei jaeta. Päällä kuka tahansa, jolla on linkki, voi avata kopion.
- **Lyhyt selitys.** Piirustus tallennetaan tiedostona Google Drivesi KulmanLab-kansioon, ja KulmanLab näkee vain tiedostot, jotka se on itse tallentanut sinne. Ihmiset avaavat linkin KulmanLabissa ilman kirjautumista, jokainen saa oman kopionsa, ja kun poistat jaon käytöstä tai poistat tiedoston, linkki ei enää avaa piirustusta.
- **Synkronoinnin tila ja linkki,** kun jako on käytössä (alla).

## Linkin pitäminen ajan tasalla

Linkki avaa piirustuksen **sellaisena kuin se oli viimeisessä synkronoinnissa**, ei sellaisena kuin se on nyt. Kun jako on käytössä, ikkuna näyttää tekstin *Synkronoitu Google Driveen* kellonajan kanssa ja vertaa tiedostoa piirustukseesi sisällön perusteella:

| Viesti | Merkitys |
|---|---|
| Linkki avaa piirustuksen sellaisena kuin se on nyt. | Mikään ei ole muuttunut viimeisen synkronoinnin jälkeen. |
| Piirustus on muuttunut sen jälkeen. Synkronoi, niin muutokset jaetaan. | Olet muokannut sitä. **Synkronoi nyt** -painike muuttuu korostetuksi. |

Napsauta **Synkronoi nyt** tallentaaksesi piirustuksen uudelleen samaan Drive-tiedostoon. Itse linkki ei muutu koskaan.

Tiedosto on piirustuksen JSON, sama tiedosto, jonka [Export Manager](../export-manager/) kirjoittaa Driveen, kun viet kyseisen piirustuksen JSON-muodossa, joten siellä vieminen päivittää myös sen, mitä linkki avaa.

## Mitä toinen henkilö näkee

Linkin avaaminen lataa KulmanLabin, lukee tiedoston Drivesta ja säilyttää sen **uutena piirustuksena hänen omassa selaimessaan**. Terminaali kertoo hänelle: *Avattiin sinulle jaettu <tiedosto>: se on oma kopiosi tässä selaimessa, eikä alkuperäinen muutu.* Osoiterivi palaa sovelluksen omaan osoitteeseen, ja piirustus tallentuu hänen [File Manageriinsa](../file-manager/) kuten mikä tahansa muu.

Linkki, joka liitetään välilehteen, jossa KulmanLab on jo auki, avaa piirustuksen myös siellä. Jos linkki poistettiin käytöstä tai tiedosto poistettiin, näkyviin tulee varoitus *Jaettua piirustusta ei voi enää avata*, ja hänen viimeisin piirustuksensa avautuu tavalliseen tapaan. Jos hänen yhteytensä epäonnistuu, varoitus kehottaa tarkistamaan sen ja avaamaan linkin uudelleen.

## Jakamisen lopettaminen

Poista **Linkkijako** käytöstä tai poista tiedosto Google Drivestasi. Linkki ei enää avaa piirustusta. Jo tehdyt kopiot jäävät tekijöilleen.

## Kun jakaminen epäonnistuu

| Viesti | Mitä tehdä |
|---|---|
| Google ei sallinut julkista linkkiä tälle tiedostolle | Työ- ja koulutilit estävät usein jakamisen organisaation ulkopuolelle. Käytä henkilökohtaista tiliä tai [vie](../export-manager/) tiedosto ja lähetä se. |
| Pääsyä Google Driveen ei sallittu | Suljit Googlen ikkunan tai kieltäydyit. Ota kytkin uudelleen käyttöön ja salli pääsy. |
| Googlen kirjautumisikkuna estettiin | Salli sivustolle ponnahdusikkunat ja yritä uudelleen. |

## Hyvä tietää

- Driven tiedosto asetetaan tilaan **kuka tahansa, jolla on linkki, voi katsella**. Jaa linkki vain niille, joiden kuuluu nähdä piirustus.
- Jakaminen vaatii Googlen. Maissa, joista Googlea ei tavoita, Jaa-painiketta ja `Jaa`-komentoa ei näytetä.

## Liittyvät komennot

- [Export Manager](../export-manager/) — tallenna DXF tai JSON tietokoneellesi tai Google Driveen
- [Import](../import/) — avaa piirustus tietokoneeltasi tai Google Drivesta
- [File Manager](../file-manager/) — selaimeen tallennetut piirustukset, mukaan lukien avaamasi jaetut kopiot
