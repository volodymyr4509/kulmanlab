---
title: "Hide-komento — piilota valitsemasi objektit"
description: "Hide-komento piilottaa valitsemasi objektit ja jättää muut ennalleen, vain istunnon ajaksi — mitään ei poisteta, muuteta eikä tallenneta."
keywords: ["piilota objektit CAD", "piilota entiteetit", "kulmanlab"]
group: layer
order: 7
---

# Hide

Komento `PiilotaObjektit` piilottaa **valitsemasi objektit** ja jättää kaiken muun ennalleen. Mitään ei poisteta eikä muuteta. [Unisolate](../unisolate/) näyttää ne uudelleen.

## Käyttö

1. Kirjoita `PiilotaObjektit` tai valitse **Piilota objektit** palkin eristysmerkin alta avautuvasta luettelosta.
2. Napsauta piilotettavia objekteja tai laatikon kahta kulmaa. Toinen napsautus valittuun objektiin poistaa sen valinnasta.
3. Paina **Enter** tai **Space**. Valitut objektit katoavat, ja terminaali kertoo, montako piilotettiin.

Jos objekteja on jo valittuna, kun aloitat, komento toimii niihin heti.

## Mitä piilotettu tarkoittaa

Piilotettuja objekteja ei piirretä, valita, käytetä tartuntaan eikä tulosteta, eivätkä ne toimi viivoituksen rajoina. Myös [Fit](../fit/) ja tulostusikkunan koko alueen sovitus jättävät ne pois.

## Vain istunnon ajan

Piilotusta ei koskaan tallenneta. Toisen piirustuksen avaaminen tai tämän avaaminen uudelleen näyttää kaiken, ja [vienti](../export-manager/) sisältää jokaisen objektin. Kun jotakin on piilotettuna, palkin eristysmerkki palaa korostusvärillä.

---

*Aiheeseen liittyvää: [Isolate](../isolate/), [Unisolate](../unisolate/), [LayerIsolate](../layer-isolate/)*
