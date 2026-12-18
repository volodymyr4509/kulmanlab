---
title: Export Manager — Tallenna piirustuksia DXF- tai JSON-muodossa tietokoneellesi tai Google Driveen
description: "Tallenna nykyinen piirustus DXF- tai JSON-muodossa tietokoneellesi tai omaan Google Driveesi ja valitse, mitkä entiteettityypit ja tyylit tulevat mukaan. Molemmissa on geometria, teksti, mitat, johtoviivat, viivoitukset, solidit ja lohkoviittaukset sekä tasot ja viivatyypit."
keywords: [vie DXF, tallenna DXF Google Driveen, vie Google Driveen, vie CAD-tiedosto, lataa DXF selaimessa, tallenna DXF verkossa, vie JSON CAD, KulmanLab vienti, lataa CAD-tiedosto, DXF-vienti, tallenna piirustus tiedostoon, DXF-lataus]
group: file
order: 6
---

# Export Manager

Komento `Vienninhallinta` tallentaa nykyisen piirustuksen joko **DXF**-muodossa yhteensopivuuteen muiden CAD-työkalujen kanssa tai **JSON**-muodossa täysin tarkkoihin tallennuksiin KulmanLab CAD:n sisällä. Se menee tietokoneellesi latauksena tai KulmanLab-kansioon omassa [Google Drivessasi](#tallennus-google-driveen). Yksi tarkistuslista päättää, mitä tiedostoon tulee.

## Näin viet

1. Napsauta työkalurivin **Export**-painiketta (latauskuvake) tiedostopaneelissa, tai kirjoita `Vienninhallinta` terminaaliin.
2. **Vienninhallinta**-ikkuna avautuu. Vasemmalla ovat **Muoto**- ja **Tallennuspaikka**-kortit; oikealla otsikon **Valitse sisältö** alla on luettelo piirustuksen entiteettityypeistä ja luettelo sen tyyleistä; jokaisella rivillä on valintaruutu ja lukumäärä. Niiden yläpuolella oleva rivi kertoo esimerkiksi *12 / 12 objektia*.
3. Valitse **Muoto**-kohdassa **DXF** tai **JSON** ja tarkista sen vieressä oleva **Yksiköt**-luettelo.
4. Valitse **Tallennuspaikka**-kohdassa **Tämä tietokone** tai **Google Drive**.
5. Poista rasti siltä, minkä haluat jättää pois. Aluksi kaikki on rastitettu.
6. Napsauta **Vie**. Ikkuna sulkeutuu, kun tiedosto on ladattu tai tallennettu Driveen.

Paina `Escape`, napsauta **Peruuta**-painiketta tai ✕:ää tai napsauta ikkunan ulkopuolelle sulkeaksesi sen viemättä mitään. Ikkunan koko pysyy samana, kumman muodon tai tallennuspaikan tahansa valitset. **Muoto** ja **Tallennuspaikka** muistetaan seuraavaa kertaa varten; ensikertalainen aloittaa JSON-muodosta ja Google Drivesta.

## Vietävän sisällön valinta

**Objekti**-luettelossa on rivi jokaiselle tyypille, jota piirustuksessa todella on, näistä:

Lines · Circles · Arcs · Ellipses · Polylines · Splines · Points · Text · Radius Dimensions · Diameter Dimensions · Angular Dimensions · Linear Dimensions · Leaders · Hatches · Solids · Block References

**Tyyli**-luettelossa on kolme riviä: tekstityylit, viitenuolityylit ja mittatyylit. Rastin poistaminen jättää tiedostoon vain kyseisen lajin sisäänrakennetut tyylit, kuten `Standard`.

- **Yksi valinta koskee molempia muotoja.** Se, minkä rastin poistat, jää pois, olipa muoto **JSON** tai **DXF**.
- **Luettelon otsikon valintaruutu** rastittaa koko luettelon tai poistaa kaikki sen rastit.
- **Lukumäärät ovat tilannekuva.** Ne otetaan ikkunan avautuessa. Päivitä sulkemalla ja avaamalla uudelleen.
- **Entiteettiluettelo koskee mallitilaa.** Se laskee ja suodattaa vain mallitilan entiteettejä. Asettelussa tai lohkomääritelmän sisällä piirretty menee tiedostoon rasteista riippumatta.
- **Mitään ei poisteta.** Rastin poisto muovaa vain vietyä tiedostoa; itse piirustukseen ei kosketa.

**Linear Dimensions** kattaa lineaariset, kohdistetut ja jatketut mitat: yksi objektityyppi, jonka kolme eri komentoa luo. Säteellä, halkaisijalla ja kulmalla on kullakin oma rivinsä.

Leikkaustiedostoa varten poista rastit kohdista Text, mittarivit, Leaders ja Hatches ja vienti **DXF**-muodossa jättää mallitilaan vain leikkausgeometrian; katso [DXF:n valmistelu laserleikkaukseen](/fi/blog/prepare-dxf-for-laser-cutting/).

## Muodon valitseminen

Vasemman sarakkeen yläreunan **Muoto**-valitsin päättää tiedostotyypin yhdelle **Vie**-painikkeelle.

| Muoto | Tiedostopääte | Paras käyttö | Rajoitukset |
|-------|----------------|--------------|-------------|
| **JSON** *(natiivi)* | `.json` | Työn tallentaminen uudelleen avattavaksi KulmanLab CAD:ssa | Ei yhteensopiva muiden CAD-työkalujen kanssa |
| **DXF** | `.dxf` | Jakaminen FreeCAD:n, LibreCAD:n jne. kanssa | Kuinka paljon säilyy, riippuu vastaanottavasta ohjelmasta |

**Milloin käyttää JSON:ia:** aina kun haluat tallentaa täydellisen kopion työstäsi. JSON on KulmanLabin natiivi muoto ja säilyttää jokaisen entiteetin tarkasti — mukaan lukien mitat, viitejohtimet, hatchit ja kaikki tasotiedot.

**Milloin käyttää DXF:ää:** kun sinun täytyy luovuttaa piirustus jollekulle, joka käyttää toista CAD-sovellusta. Viety tiedosto käyttää AC1032 DXF-muotoa ja voidaan avata useimmissa DXF-yhteensopivissa työkaluissa.

## Tallennus Google Driveen

Valitse **Tallennuspaikka**-kohdassa **Google Drive**, jos haluat tiedoston omaan Driveesi lataamisen sijaan. Valinnan alla oleva huomautus kertoo, minne se menee.

- **KulmanLab-kansio.** Tiedosto päätyy Driveesi kansioon nimeltä KulmanLab. KulmanLab pyytää Googlelta vain pääsyä tiedostoihin, jotka se itse tallentaa (`drive.file`-lupa), joten se ei tavoita mitään muuta Drivestasi.
- **Uudelleen tallentaminen päivittää tiedoston.** Saman piirustuksen vieminen uudelleen samassa muodossa korvaa sen Drive-tiedoston eikä lisää kopiota. Saman piirustuksen DXF ja JSON ovat kaksi erillistä tiedostoa.
- **Kirjautuminen.** Ensimmäisellä kerralla Google avaa kirjautumisikkunan ja pyytää tätä pääsyä. Sen jälkeen KulmanLab käyttää pääsyä uudelleen niin kauan kuin se on voimassa, joten sinulta kysytään harvemmin. Voit poistaa sen pääsyn milloin tahansa Google-tilisi käyttöoikeuksista.
- **Kun se on valmis.** Terminaali ilmoittaa *Tallennettu Google Driveen* ja tiedoston nimen.

Jos tallennus epäonnistuu, **Vie**-painikkeen viereen ilmestyy viesti ja ikkuna pysyy auki, jotta voit yrittää uudelleen:

| Viesti | Mitä tehdä |
|---|---|
| Pääsyä Google Driveen ei sallittu | Suljit Googlen ikkunan tai kieltäydyit. Vie uudelleen ja salli pääsy. |
| Googlen kirjautumisikkuna estettiin | Salli sivustolle ponnahdusikkunat ja yritä uudelleen. |
| Google Driveen tallentaminen epäonnistui | Tarkista yhteytesi ja yritä uudelleen. |

Valitse sen sijaan **Tämä tietokone**, niin selain lataa tiedoston, yleensä Ladatut tiedostot -kansioon, ja jokainen vienti tekee uuden tiedoston.

:::note Ei saatavilla kaikkialla
Googlea ei tavoita joistakin maista. Siellä **Tallennuspaikka**-kortti on piilotettu ja Vienninhallinta vain lataa.
:::

## Mitä kukin muoto vie

### JSON-vienti

Jokainen entiteettityyppi sisältyy:

- Lines, Circles, Arcs, Ellipses, Polylines, Splines, Points
- Text
- Mitat (lineaarinen, kohdistettu, jatkettu, säde, halkaisija, kulma)
- Leaders (multileaderit)
- Hatchit, mukaan lukien niiden kuvio, mittakaava, kulma ja origo
- Layers ja Linetypes
- Asettelut näkymäikkunoineen sekä teksti-, viitenuoli- ja mittatyylit
- Solidit ja lohkoviittaukset sekä lohkot, joita ne piirtävät

### DXF-vienti

Jokainen entiteettityyppi sisältyy:

- Lines, Circles, Arcs, Ellipses, Polylines (viety muodossa `LWPOLYLINE`), Splines, Points
- Text
- Mitat (lineaarinen, kohdistettu, jatkettu, säde, halkaisija, kulma)
- Leaders (multileaderit)
- Hatchit, mukaan lukien niiden kuvio, mittakaava, kulma ja origo
- Layers ja Linetypes
- Layoutit nimineen, paperikokoineen ja välilehtijärjestyksineen, kaikki niihin piirretty sekä niiden näkymäikkunat mittakaavoineen ja lukituksineen — joten layout palaa ennallaan, kun tiedosto avataan uudelleen
- Solidit `SOLID`-muodossa ja lohkoviittaukset `INSERT`-muodossa attribuuttien arvoineen; niiden lohkot kirjoitetaan lohkomäärittelyinä

Tiedosto kirjoitetaan AC1032-DXF-muodossa, joten KulmanLabista viety piirustus avautuu muissa DXF:ää tukevissa työkaluissa merkintöineen eikä saavu paljaana geometriana.

Se, mitä kukin vastaanottava sovellus sillä sitten tekee, vaihtelee yhä — DXF-tuki on erilainen eri työkaluissa, ja vanhempi voi ohittaa objekteja, jotka uudempi lukee. Jos piirustuksen on näytettävä kaikkialla samalta, [Print Manageria](../print-manager/) tallentaa sen sen sijaan PDF:nä tai kuvana.

## Yksiköt

**Muoto**-kohdan alla oleva **Yksiköt**-luettelo kertoo, minkä yksikön DXF ilmoittaa: Millimetrit (oletus), Senttimetrit, Metrit, Tuumat, Jalat tai Ei yksikköä. Luvut kirjoitetaan täsmälleen piirretyssä muodossa; vain ilmoitettu yksikkö muuttuu, ja juuri sen perusteella laserleikkuri tai muu CAD-työkalu määrittää kappaleen koon. Se näytetään myös JSONille, mutta vain DXF kirjoitetaan yksikössä.

Luettelo alkaa [Asetusten](../options/) **Yksiköt**-rivin arvosta aina, kun Vienninhallinta avataan; tässä valittu yksikkö koskee vain sitä vientiä, ja seuraava alkaa taas Asetuksista.

## Viedyn tiedoston nimi

Tiedosto nimetään nykyisen piirustustiedoston mukaan (esim. `myplan.json`), ladattiinpa se tai tallennettiinpa se Driveen. Tiedostopääte muuttuu valitun muodon mukaan. Piirustus jota ei ole koskaan nimetty viedään nimellä `drawing.dxf` tai `drawing.json`.

## Ero Export Managerin ja Print Managerin välillä

| Ominaisuus | Export Manager | Print Manager |
|------------|-----------------|-----------------|
| Tuloste | Vektorilähdetiedosto (.dxf / .json) | Rasterikuva (.png / .jpeg / .webp / .pdf) |
| Muokattavissa muissa työkaluissa | Kyllä (DXF) | Ei |
| Säilyttää layerit & linetypet | Kyllä | Ei (renderöity litteäksi) |
| Tallentaa mitat & leaderit | Kyllä | Kyllä |

Käytä **Export Manageria**, kun tarvitset muokattavan tiedoston. Käytä [Print Manageria](../print-manager/), kun tarvitset visuaalisen tilannekuvan.

## Liittyvät komennot

- [Import](../import/) — avaa DXF- tai JSON-tiedosto tietokoneeltasi tai Google Drivesta
- [Share](../share/) — tee linkki, joka avaa kopion piirustuksesta
- [Print Manager](../print-manager/) — vie kangas PNG-, JPEG-, WebP- tai PDF-kuvana
- [File Manager](../file-manager/) — selaa selaimen tallennustilaan tallennettuja piirustuksia
