---
title: "Isolate-komento — näytä vain valitsemasi objektit"
description: "Isolate-komento piilottaa nykyisessä piirtotilassa kaiken paitsi valitsemasi objektit, vain istunnon ajaksi — mitään ei poisteta, muuteta eikä tallenneta."
keywords: ["eristä objektit CAD", "piilota kaikki muu", "keskity objekteihin", "kulmanlab"]
group: layer
order: 6
---

# Isolate

Komento `EristäObjektit` piilottaa piirtämästäsi tilasta kaiken **paitsi valitsemasi objektit**, jotta voit työskennellä täyden piirustuksen yhden osan parissa. Mitään ei poisteta eikä muuteta. [Unisolate](../unisolate/) tuo kaiken takaisin.

## Käyttö

1. Kirjoita `EristäObjektit` tai valitse **Eristä objektit** palkin eristysmerkin (neliö, ympyrä ja kolmio) alta avautuvasta luettelosta.
2. Napsauta näkyviin jääviä objekteja tai laatikon kahta kulmaa. Toinen napsautus valittuun objektiin poistaa sen valinnasta.
3. Paina **Enter** tai **Space**. Kaikki muu katoaa.

Jos objekteja on jo valittuna, kun aloitat, komento toimii niihin heti. Jos mitään ei ole valittu, Enter ilmoittaa, ettei objekteja ole valittu.

## Mitä piilotettu tarkoittaa

Piilotettuja objekteja ei piirretä, valita, käytetä tartuntaan eikä tulosteta, eivätkä ne toimi viivoituksen rajoina. Myös [Fit](../fit/) ja tulostusikkunan koko alueen sovitus jättävät ne pois, joten eristetty osa täyttää näkymän ja sivun.

## Vain istunnon ajan

Piilotusta ei koskaan tallenneta. Toisen piirustuksen avaaminen tai tämän avaaminen uudelleen näyttää kaiken, ja [vienti](../export-manager/) sisältää jokaisen objektin. Kun jotakin on piilotettuna, palkin eristysmerkki palaa korostusvärillä.

## Huomioita

- Komento toimii tilassa, jossa piirrät: mallissa tai nykyisessä asettelussa.
- Jos haluat piilottaa valitsemasi objektit, katso [Hide](../hide/). Jos haluat työskennellä tasoilla objektien sijaan, katso [LayerIsolate](../layer-isolate/).

---

*Aiheeseen liittyvää: [Hide](../hide/), [Unisolate](../unisolate/), [LayerIsolate](../layer-isolate/)*
