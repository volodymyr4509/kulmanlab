---
title: Hatch Manager -komento — Selaa ja lataa .pat-kuvioita
description: Hatch Manager -komento avaa valintaikkunan hatch-kuvioiden selaamiseen suoralla näyteesikatselulla, ja omien .pat-kuviotiedostojen lataamiseen. Ladatut mallit tallennetaan selaimeen ja ne peittävät samannimiset sisäänrakennetut kuviot.
keywords: [hatch manager, mukautettu hatch-kuvio CAD, lataa pat-tiedosto, acad.pat, hatch-kuviokirjasto, ANSI31, kulmanlab]
group: style
order: 4
---

# Hatch Manager

`Viivoitustenhallinta`-komento avaa valintaikkunan hatch-kuvioiden selaamiseen suoralla näyteesikatselulla, ja omien `.pat`-kuviotiedostojen lataamiseen [Hatch](../hatch/)-komennon kanssa käytettäväksi.

## Hatch Managerin avaaminen

Kirjoita `Viivoitustenhallinta` päätteeseen tai napsauta **Viivoitustenhallinta** kuvionvalitsimen alareunassa. Tämä on eri asia kuin kuvionvalitsin, joka avautuu, kun napsautat hatchin **Pattern**-sirua — valitsin valitsee kuvion yhdelle hatchille, Hatch Manager on paikka, jossa lisäät tai poistat `.pat`-tiedostoja.

## Kuvioryhmät

| Ryhmä | Sisältö |
|-------|---------|
| **User** | `.pat`-tiedostoista lisäämäsi kuviot nimen mukaan lueteltuina (näytetään vasta kun olet lisännyt yhden) |
| **Standard** | `SOLID` sekä tämän piirustuksen oma kuviotaulukko — jokainen uusi piirustus alkaa samasta sisäänrakennetusta kirjastosta, aivan kuten sen tasot ja viivatyypit |

Napsauta mitä tahansa kuviota luettelossa (tai käytä `↑`/`↓`) esikatsellaksesi sitä oikealla — näyte, joka on piirretty samalla koodilla, jolla piirtoalue täytetään, joten se on tarkalleen se, mitä piirustus näyttää, sekä kuvion nimi, kuvaus ja viivojen määrä.

## Mukautetun kuviotiedoston lataaminen

1. Napsauta **Lisää .pat-tiedosto** valintaikkunan alatunnisteessa.
2. Valitse `.pat`-tiedosto — tavallinen hatch-kuviomuoto. Yksi tiedosto määrittää usein monta nimettyä kuviota kerralla; ne kaikki näkyvät erillisinä merkintöinä **User**-ryhmässä nimen mukaan lueteltuina. Itse tiedostoa ei säilytetä.
3. Kuviot tallennetaan pysyvästi selaimeen (IndexedDB), ja ne ladataan automaattisesti uudelleen seuraavalla kerralla, kun avaat KulmanLab CAD:n.

Tiedoston lataaminen, joka määrittää saman nimisen kuvion kuin sisäänrakennettu, **peittää** oletuksen — tämä on tuettu tapa saada viralliset kuviomääritykset: lataa oikea `acad.pat`, ja sen versiot ANSI31:stä ja muista vakionimistä ottavat paikan KulmanLabin omilta likiarvoilta.

Jos piirustus viittaa kuvion nimeen, jota ei ole kirjastossasi — tuotu DXF:stä, joka käytti kuviota `acad.pat`-tiedostosta, jota et ole ladannut — hatch renderöityy silti, käyttäen `ANSI31`-kuviota sijaisena, sen sijaan että palautuisi litteään, kuviottomaan täyttöön.

## Kuvion poistaminen

Napsauta **×**-merkkiä kuvion vieressä **User**-ryhmässä poistaaksesi sen. Jokainen kuvio poistetaan erikseen. Sitä käyttävä hatch palautuu `ANSI31`-kuvioon, ellei piirustuksessa ole samannimistä sisäänrakennettua kuviota. Sisäänrakennettuja **Standard**-kuvioita ei voi poistaa.

## Näppäinviitteet

| Näppäin | Toiminto |
|---------|----------|
| `↑` / `↓` | Siirrä valintaa ylös tai alas kuvioluettelossa |
| `Escape` | Sulje Hatch Manager |

## Liittyvät komennot

- [Hatch](../hatch/) — täyttää napsautetun alueen käyttäen kuvionvalitsimessa viimeksi valitsemaasi kuviota
- [Font Manager](../font-manager/) — sama lataus-/selauskuvio, mukautetuille fonteille hatch-kuvioiden sijaan
