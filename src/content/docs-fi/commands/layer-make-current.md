---
title: LayerMakeCurrent — Aseta Entiteetin Taso Nykyiseksi
description: LayerMakeCurrent-komento asettaa nykyisen piirustustason vastaamaan napsautetun entiteetin tasoa.
keywords: [taso nykyiseksi, aseta nykyinen taso CAD, kulmanlab tasojen hallinta]
group: layer
order: 2
---

# LayerMakeCurrent

Komento `AsetaTasoNykyiseksi` asettaa **nykyisen piirustustason** vastaamaan tasoa, johon napsautettu entiteetti kuuluu. Uudet entiteetit piirretään sitten automaattisesti kyseiselle tasolle.

## Käyttö

1. Kirjoita `AsetaTasoNykyiseksi` terminaaliin tai napsauta **Aseta taso nykyiseksi** -painiketta Taso-paneelissa (tasopino ja valintamerkki).
2. **Napsauta mitä tahansa entiteettiä** piirtoalueella.
3. Nykyinen taso päivittyy vastaamaan kyseisen entiteetin tasoa. Komento päättyy välittömästi.

Jos sinulla on jo valittuna objekteja ja ne ovat kaikki samalla tasolla, komennon suorittaminen asettaa kyseisen tason nykyiseksi heti ilman napsautusta.

## Käyttäytymisen yksityiskohdat

- Jos napsautat tyhjää piirtoaluetta (mitään entiteettiä ei osu), terminaali näyttää `Objektia ei löytynyt` ja komento pysyy aktiivisena, jotta voit yrittää uudelleen.
- Vain nykyisen tason asetus muuttuu — mitään entiteettejä ei muokata.
- Päivitetty taso näkyy tasovalitsimessa työkalurivillä.
