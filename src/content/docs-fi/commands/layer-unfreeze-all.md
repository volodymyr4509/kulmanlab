---
title: LayerUnfreezeAll — Poista Tasojen Jäädytys KulmanLab CAD:issa
description: LayerUnfreezeAll-komento poistaa jäädytyslipun jokaiselta piirustuksen tasolta yhdessä vaiheessa.
keywords: [poista tason jäädytys, poista kaikkien tasojen jäädytys CAD, kulmanlab tasojen hallinta]
group: layer
order: 5
---

# LayerUnfreezeAll

Komento `SulataKaikkiTasot` poistaa jäädytyslipun **jokaiselta tasolta** piirustuksessa välittömästi. Valintaa tai vahvistusta ei tarvita — se ajetaan ja päättyy yhdessä vaiheessa.

## Käyttö

Kirjoita `SulataKaikkiTasot` terminaaliin tai napsauta **Sulata kaikki tasot** -painiketta työkalurivillä (aurinkokuvake). Kaikki jäädytetyt tasot muuttuvat näkyviksi välittömästi.

## Milloin käyttää

Käytetään tyypillisesti [LayerIsolate](../layer-isolate/)-komennon jälkeen palauttamaan kaikki tasot normaaliin näkyvään tilaan.

## Käyttäytymisen yksityiskohdat

- Koskee kaikkia tasoja niiden nykyisestä tilasta riippumatta.
- Ei vaikuta lukitus- tai tulostuslippuihin — vain jäädytyslippu muuttuu.
- Komento päättyy välittömästi ilman kehotteita.
