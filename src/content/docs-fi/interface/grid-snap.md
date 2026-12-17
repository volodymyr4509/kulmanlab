---
title: Ruudukko ja Tarttuminen KulmanLab CAD:issa
description: KulmanLab CAD:in Ruudukko- ja Tarttuminen-kytkimet asettavat viitegridin piirtoalueelle ja lukitsevat kohdistimen liikkeen ruudukon pisteisiin. Ruudukon väli mukautuu automaattisesti nykyiseen zoomtasoon, joten se näyttää aina pyöreitä mallin arvoja.
keywords: [CAD-ruudukko, tartu ruudukkoon, ruudukon väli, piirtoapuvälineet, kulmanlab, ruudukon pisteet, ortogonaalinen tarttuminen]
group: interface
order: 1
---

# Ruudukko ja Tarttuminen

Kaksi kytkintä ohjauspalkissa antavat sinun asettaa viiteruudukon piirtoalueelle ja lukita kohdistimen sen leikkauspisteisiin piirtäessäsi.

| Painike | Mitä se tekee |
|--------|-------------|
| **Grid** (*Näytä ruudukko*) | Näyttää viivaruudukon piirtoalueella |
| **Snap** (*Tartu ruudukkoon*) | Lukitsee kohdistimen lähimpään ruudukon pisteeseen, kun mikään geometrinen tartunta ei päde, ja näyttää nuo pisteet |

Kaksi painiketta ovat riippumattomia: voit näyttää ruudukon ilman tarttumista tai tarttua Grid pois päältä. Kun Snap on päällä, sen pisteet näkyvät joka tapauksessa.

## Ruudukon ja tarttumisen ottaminen käyttöön

Napsauta ohjauspalkin **Näytä ruudukko**- tai **Tartu ruudukkoon** -painiketta (painikkeet ovat merkkejä; näet nimen viemällä osoittimen päälle). Aktiivinen tila korostetaan. Asetukset säilyvät istuntojen välillä. **Grid** on aluksi päällä ja **Snap** pois päältä. Molemmat ovat myös [Piirtoasetukset](../../commands/object-snap-settings/)-ikkunan **Ruudukko**-ryhmässä, jossa selitetään myös objektitartunnat, mukaan lukien **Objektien kohdistus** -kytkin, **F3**.

Kun **Snap** on käytössä, ruudukko vaihtaa automaattisesti näytön viivoista **pisteiksi** — pisteet merkitsevät tarkat kohdat, joihin kohdistin tarttuu.

## Mukautuva ruudukon väli

Ruudukon väli säätyy automaattisesti zoomatessasi, jotta ruudukon viivat ovat aina miellyttävällä etäisyydellä toisistaan näytöllä (~40 px). Askel on aina "siisti" luku — 1:n, 2:n tai 5:n monikerta millä tahansa kymmenen potenssilla:

| Esimerkki zoom / mallin mittakaava | Ruudukon askel |
|---------------------------|-----------|
| Loitonnettu (suuri alue) | 100, 500, 1000 … |
| Keskitason zoom | 10, 20, 50 … |
| Lähennetty (hieno yksityiskohta) | 1, 2, 5 … |
| Erittäin lähellä | 0.1, 0.2, 0.5 … |

Tämä tarkoittaa, että jokainen tarttumapiste osuu pyöreään koordinaattiin mallitilassa — liukulukujen poikkeamia ei kerry.

## Tarttumisen prioriteetti

**Piirustukseen tarttuminen on aina ruudukkoa tärkeämpää.** Kohdistin tarttuu ruudukon pisteeseen vain, kun se ei ole minkään geometrisen tarttumaehdokkaan (päätepiste, keskipiste, keskus, leikkauspiste tai päälle kytkemäsi objektitartunta, kuten tangentti tai kohtisuora) lähellä. Ruudukkoon tarttuminen merkitään korostusvärisellä plusmerkillä, piirustukseen tarttuminen vihreällä.

Tämä tarkoittaa, että voit piirtää ruudukkoon tarttuminen käytössä ja silti tarttua tarkasti olemassa olevaan geometriaan, kun kohdistin kulkee tarpeeksi lähellä sitä. Ruudukko on varajärjestely, ei ohitusta.

## Asettelutila

- **Mallitila** — pisteet tai viivat täyttävät koko näkyvän piirtoalueen.
- **Asettelu (paperi)tila** — kun Snap on päällä, pisteet peittävät paperisuorakulmion, ja niiden väli ja tarttuminen ovat paperiyksiköissä. Pelkällä Gridillä paperilla ei ole ruudukkoa.
- **Näkymäikkunat** — kun Grid on päällä ja Snap pois, jokainen näkymäikkuna näyttää ruudukkoviivat mallikoordinaateissa näkymäikkunan mittakaavassa.

## Tyypillinen työnkulku

1. Kytke **Grid** ja **Snap** päälle ennen säännöllistä väliä vaativan piirustuksen aloittamista.
2. Zoomaa tasolle, jossa ruudukon askel vastaa haluamaasi lisäystä (esim. zoomaa kunnes pisteet ovat 10 yksikön päässä toisistaan).
3. Piirrä — kohdistin tarttuu automaattisesti ruudukon pisteisiin. Olemassa oleva geometria tarttuu edelleen normaalisti, kun olet lähellä sitä.
4. Kytke **Snap** pois päältä, kun tarvitset vapaan kohdistimen liikkeen tai haluat tarttua vain geometriaan.
