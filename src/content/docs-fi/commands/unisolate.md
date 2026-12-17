---
title: "Unisolate-komento — näytä, minkä Isolate ja Hide piilottivat"
description: "Unisolate-komento näyttää uudelleen kaikki objektit, jotka Isolate ja Hide piilottivat."
keywords: ["lopeta eristys CAD", "näytä piilotetut objektit", "unisolate", "kulmanlab"]
group: layer
order: 8
---

# Unisolate

Komento `LopetaEristys` näyttää uudelleen **kaikki objektit**, jotka [Isolate](../isolate/) ja [Hide](../hide/) piilottivat. Se suoritetaan heti ilman valintaa tai kehotetta, ja terminaali kertoo, montako objektia tuli takaisin näkyviin.

## Käyttö

Kirjoita `LopetaEristys` tai valitse **Lopeta objektien eristys** palkin eristysmerkin alta avautuvasta luettelosta. Kohta on harmaana, kun mitään ei ole piilotettu.

## Huomioita

- Piirustuksen sulkeminen tekee saman: piilotus kestää vain istunnon, joten uudelleen avattaessa kaikki näkyy.
- Se ei koske jäädytettyihin tasoihin. Niitä varten katso [LayerUnfreezeAll](../layer-unfreeze-all/).

---

*Aiheeseen liittyvää: [Isolate](../isolate/), [Hide](../hide/), [LayerUnfreezeAll](../layer-unfreeze-all/)*
