---
title: PageManager — Muokkaa Asettelun Paperikokoa ja Mittakaavaa
description: PageManager-komento avaa asettelun sivuasetuspaneelin, jossa voit muuttaa paperimuotoa, suuntaa ja piirustusyksiköiden mittakaavaa.
keywords: [page manager, asetteluasetukset, paperikoko, piirustuksen mittakaava, asettelutila, kulmanlab]
group: layouts
order: 3
---

# PageManager

Komento `Sivujenhallinta` avaa asettelun sivuasetusten valintaikkunan, jonka avulla voit muuttaa paperimuotoa, suuntaa sekä piirustusyksiköiden ja paperin välistä mittakaavaa.

## Page Managerin avaaminen

- Kirjoita `Sivujenhallinta` terminaaliin, **tai**
- Napsauta hiiren oikealla painikkeella asettelun välilehteä alareunassa ja valitse **Page Manager**.

## Asetukset

| Asetus | Kuvaus |
|---------|-------------|
| **Asettelu** | Mitä asettelua asetukset koskevat |
| **Sivukoko** | Standardi arkkikoko (A4, A3, A2, Letter jne.) |
| **Suunta** | Pysty- vai vaakasuunta |
| **Mittakaava** | Miten piirustusyksiköt vastaavat paperia: valitse luettelosta tai kirjoita oma muodossa näin monta mm tai tuumaa = näin monta yksikköä |

Paperikoon tai mittakaavan muuttaminen skaalaa kaikkia asettelun olemassa olevia näkymäikkunoita suhteessa niin, että niiden sijainnit pysyvät oikeina.

## Huomautuksia

- PageManager koskee vain paperiasetteluja. Sitä ei voi käyttää mallitilassa.
- Siirtyminen Modelin ja asettelun välillä päättää käynnissä olevan komennon, kuten Escape, koska sen pisteet kuuluvat tilaan, jossa se alkoi.
- Lisätäksesi uuden asettelun, napsauta **+**-painiketta välilehtipalkissa alareunassa.
- Nimetäksesi uudelleen tai poistaaksesi asettelun, napsauta hiiren oikealla painikkeella sen välilehteä.
- Järjestä layoutit vetämällä välilehteä välilehtipalkkia pitkin ja vapauttamalla se kohtaan, jossa sen pitää olla; Model pysyy ensimmäisenä. Uusi järjestys tallennetaan, sen voi kumota ja se kirjoitetaan DXF:ään.
