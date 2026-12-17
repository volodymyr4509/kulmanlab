---
title: "Utos na IhiwalayObject — Ipakita Lang ang mga Object na Pinili Mo"
description: "Itinatago ng IhiwalayObject command ang lahat sa space na ginuguhitan mo maliban sa mga object na pinili mo, para sa session lang — walang binubura, binabago o sine-save."
keywords: ["ihiwalay ang mga object CAD", "itago ang lahat ng iba", "tumuon sa mga object", "kulmanlab"]
group: layer
order: 6
---

# IhiwalayObject

Itinatago ng `IhiwalayObject` command ang lahat sa space na ginuguhitan mo **maliban sa mga object na pinili mo**, para makapagtrabaho sa isang bahagi ng masikip na drawing. Walang binubura o binabago. Gamitin ang [TapusinPaghihiwalay](../unisolate/) para ibalik ang lahat.

## Paggamit

1. I-type ang `IhiwalayObject`, o piliin ang **Ihiwalay ang mga object** sa listahan sa ilalim ng sign ng paghihiwalay sa bar (isang parisukat, bilog at tatsulok).
2. I-click ang mga object na mananatiling nakikita, o i-click ang dalawang sulok ng kahon. I-click muli ang napiling object para alisin sa listahan.
3. Pindutin ang **Enter** o **Space**. Nawawala ang lahat ng iba pa.

Kung may napili nang object pagsisimula mo, agad na tumatakbo ang command sa mga ito. Kung walang napili, iniuulat ng Enter na walang napiling object.

## Ano ang ibig sabihin ng nakatago

Ang mga nakatagong object ay hindi iginuguhit, pinipili, sina-snap, ini-print o ginagamit na hangganan ng hatch. Hindi rin sila isinasama ng [Ibagay](../fit/) at ng fit-all area ng print window, kaya pinupuno ng nakahiwalay na bahagi ang view at pahina.

## Para sa session lang

Hindi kailanman sine-save ang pagtatago. Ang pagbubukas ng ibang drawing, o muling pagbubukas nito, ay nagpapakita ng lahat, at kasama sa [export](../export-manager/) ang bawat object. Habang may nakatago, umiilaw sa kulay ng accent ang sign ng paghihiwalay sa bar.

## Mga tala

- Gumagana sa space na ginuguhitan mo: Model, o ang kasalukuyang layout.
- Para itago naman ang mga object na pinili mo, tingnan ang [ItagoObject](../hide/). Para sa mga layer sa halip na object, tingnan ang [IhiwalayLayer](../layer-isolate/).

---

*Kaugnay: [ItagoObject](../hide/), [TapusinPaghihiwalay](../unisolate/), [IhiwalayLayer](../layer-isolate/)*
