---
title: "Grid & Snap — Align Drawings to a Regular Grid in KulmanLab CAD"
description: "Vitufe vya Grid na Snap katika KulmanLab CAD vinaweka mwongozo wa gridi kwenye kanvasi na kufunga msogeo wa kishale kwenye nukta za gridi. Nafasi ya gridi huzoea kiotomatiki kwa kiwango cha zoom wa sasa hivyo daima inaonyesha thamani za mfano za karibu."
keywords: [CAD grid, snap to grid, grid spacing, drawing aids, kulmanlab, grid dots, orthogonal snap]
group: interface
order: 1
---

# Grid & Snap

Vitufe viwili vya kubadilisha kwenye upau wa udhibiti hukuruhusu kuweka mwongozo wa gridi ya rejeleo na kufunga kishale kwenye makutano yake wakati wa kuchora.

| Kitufe | Kinachofanya |
|--------|-------------|
| **Grid** (*Onyesha gridi*) | Huonyesha gridi ya mistari kwenye kanvasi |
| **Snap** (*Nata kwenye gridi*) | Hufunga kishale kwenye nukta ya gridi iliyo karibu zaidi pale hakuna kunasa kwa jiometri kunakohusika, na huonyesha nukta hizo kama vitone |

Swichi hizo mbili zinajitegemea: unaweza kuonyesha gridi bila kunata, au kunata Grid ikiwa imezimwa. Snap ikiwa imewashwa, vitone vyake huonyeshwa kwa vyovyote.

## Kuwasha gridi na kufunga

Bonyeza kitufe cha **Onyesha gridi** au **Nata kwenye gridi** kwenye upau wa udhibiti (vitufe ni alama; elea juu ya kimoja kuona jina lake). Hali hai huangaziwa. Mipangilio hubaki kati ya vikao. **Grid** imewashwa na **Snap** imezimwa mwanzoni. Zote mbili pia ziko katika kundi la **Gridi** la dirisha la [Drafting Settings](../../commands/object-snap-settings/), na kunasa vitu — ikiwemo swichi ya **Kunasa kwa vitu**, **F3** — pia kunaelezwa huko.

**Snap** ikiwashwa, gridi hubadilisha maonyesho yake kutoka mistari hadi **nukta** — nukta zinaonyesha hasa nukta ambazo kishale kitafunga.

## Nafasi ya gridi inayozoea

Nafasi ya gridi inabadilika kiotomatiki unavyopanua ili mistari ya gridi iwe umbali wa starehe kwenye skrini (~px 40). Hatua daima ni nambari "nzuri" — nyingi ya 1, 2, au 5 katika nguvu yoyote ya kumi:

| Mfano wa kiwango cha zoom / kiwango cha mfano | Hatua ya gridi |
|-----------------------------------------------|----------------|
| Zoomout (eneo kubwa) | 100, 500, 1000 … |
| Zoom wa kati | 10, 20, 50 … |
| Zoom ndani (maelezo mazuri) | 1, 2, 5 … |
| Karibu sana | 0.1, 0.2, 0.5 … |

Hii inamaanisha kila nukta ya kufunga iko kwenye kuratibu ya karibu katika nafasi ya mfano — hakuna ucheleweshaji wa nukta ya kuwezesha huhifadhiwa.

## Kipaumbele cha kufunga

**Kufunga kwenye mchoro daima kunachukua kipaumbele juu ya gridi.** Kishale hufunga kwenye nukta ya gridi tu wakati si karibu na mgombea wowote wa kufunga jiometri (nukta ya mwisho, katikati, kitovu, makutano, au kunasa vitu ulichowasha kama tanjenti au pembe mraba). Kufunga kwenye gridi huwekewa alama ya kujumlisha ya rangi ya msisitizo, huku kufunga kwenye mchoro kukiwa kwa kijani.

Hii inamaanisha unaweza kuchora na kufunga-kwenye-gridi kuwashwa na bado kufunga kwa usahihi kwenye jiometri iliyopo wakati kishale kinapopita karibu nazo. Gridi ni msaada wa ziada, si kubatilisha.

## Hali ya mpangilio

- **Nafasi ya mfano** — nukta au mistari hujaza eneo lote la kanvasi linaloonekana.
- **Nafasi ya mpangilio (karatasi)** — Snap ikiwa imewashwa, vitone hufunika mstatili wa karatasi, vikiwa vimepangwa na kunatwa kwa vipimo vya karatasi. Grid peke yake ikiwa imewashwa, karatasi yenyewe haina gridi.
- **Madirisha** — Grid ikiwa imewashwa na Snap imezimwa, kila dirisha huonyesha mistari ya gridi katika kuratibu za model kwa kipimo cha dirisha.

## Mtiririko wa kawaida wa kazi

1. Washa **Grid** na **Snap** kabla ya kuanza mchoro unaohitaji nafasi ya kawaida.
2. Panua hadi kiwango ambapo hatua ya gridi inalingana na ongezeko unalotaka (mfano panua hadi nukta ziko umbali wa vitengo 10).
3. Chora — kishale hufunga kwenye nukta za gridi kiotomatiki. Jiometri iliyopo bado hufunga kawaida ukiwa karibu nazo.
4. Zima **Snap** unapohitaji msogeo huru wa kishale au unataka kufunga tu kwenye jiometri.
