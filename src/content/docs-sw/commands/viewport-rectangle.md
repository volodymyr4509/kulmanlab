---
title: "ViewportRectangle Command — Create a Viewport in a Layout"
description: "Amri ya ViewportRectangle huunda mwonekano katika mpangilio wa karatasi kwa kuchagua kona mbili zilizo kinyume. Mwonekano unaonyesha vipande vya nafasi ya mfano kwa kiwango cha chaguo-msingi cha mpangilio."
keywords: [viewport rectangle, create viewport, layout viewport, paper space viewport, kulmanlab]
group: layouts
order: 1
---

# ViewportRectangle

Amri ya `DirishaMstatili` huunda mwonekano mpya katika mpangilio wa karatasi unaofaa kwa kuchagua kona mbili zilizo kinyume. Inapatikana tu katika nafasi ya mpangilio (layout space).

## Kuunda mwonekano

1. Badilisha kwenye mpangilio wa karatasi ukitumia kichupo chini ya skrini.
2. Andika `DirishaMstatili` kwenye terminal au bonyeza kitufe cha **Dirisha jipya** katika paneli ya Viewport upande wa kushoto.
3. **Bonyeza kona ya kwanza**, au andika `X,Y` na ubonyeze **Enter** kwa kuratibu sahihi.
4. **Bonyeza kona iliyo kinyume** — mwonekano huwekwa mara moja. Uingizaji wa kuratibu unafanya kazi hapa pia.

Dirisha jipya huonyesha nafasi ya Model ikiwa katikati ya asili yake (0,0) kwa kipimo cha chaguo-msingi cha mpangilio. Dirisha likiwa limechaguliwa, tumia gurudumu ndani yake kukuza, buruta kwa kitufe cha kati kusogeza mwonekano wa model, au endesha [Fit](../fit/) kutosheleza model nzima ndani yake.

## Uingizaji wa kuratibu

Katika hatua yoyote ya kona unaweza kuandika kuratibu sahihi:

1. Andika thamani ya X.
2. Bonyeza `,` — terminal inaonyesha `[X], [Y{cursor}]`.
3. Andika thamani ya Y.
4. Bonyeza **Enter** kuweka nukta.

## Marejeo ya kibodi

| Kitufe | Kitendo |
|--------|---------|
| `0`–`9`, `.`, `-` | Anza uingizaji wa kuratibu ya X |
| `,` | Funga X na nenda kwa uingizaji wa Y |
| `Enter` | Thibitisha kuratibu iliyoandikwa |
| `Escape` | Futa |

## Kuhariri mwonekano

Baada ya kuweka dirisha, bonyeza mpaka wake kulichagua:

- **Bonyeza kishiko cha ukingo au kona**, sogeza, na ubonyeze tena kubadilisha ukubwa.
- **Bonyeza kishiko cha katikati**, sogeza, na ubonyeze tena kulihamisha.
- Bonyeza **Delete** au **Backspace** kulifuta.
- Tumia **kichaguo cha kiwango** kwenye upau wa udhibiti kuweka kiwango sahihi (mfano 1:50). Kuingiza kiwango ambacho hakiko kwenye orodha, kiandike moja kwa moja kwenye uga wa uingizaji chini ya menyu — inakubali muundo wa uwiano (`1:200`, `5:1`) au desimali ya kawaida (`0.005`), kisha ubonyeze **Enter**.
- Tumia kitufe cha **Funga kipimo cha dirisha** kwenye upau wa udhibiti kuzuia mabadiliko yasiyokusudiwa: dirisha lililofungwa haliwezi kubadilishwa ukubwa, kuhamishwa, kukuzwa, kusogezwa wala kufutwa.

## Maelezo

- ViewportRectangle inapatikana tu wakati kichupo cha mpangilio wa karatasi kiko hai. Kuiendeshea katika nafasi ya mfano inaonyesha ujumbe wa hitilafu na kutoka.
- Kuiga mwonekano uliopo, tumia [ViewportCopy](../viewport-copy/).
