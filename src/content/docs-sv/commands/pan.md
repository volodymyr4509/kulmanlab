---
title: "Pan-kommandot — Navigering i vyporten genom klicka-och-dra"
description: "Pan-kommandot aktiverar ett bestående dra-för-att-scrolla-läge. Klicka och dra var som helst på ritytan för att förskjuta vyn utan att ändra zoomnivån. Dra med mittenknappen fungerar när som helst utan att aktivera Pan."
keywords: [CAD panorera vyport, pan-kommando, dra för att navigera, ritytescroll CAD, vyportnavigering, kulmanlab]
group: navigate
order: 1
---

# Pan

`Panorera`-kommandot aktiverar ett bestående dra-för-att-scrolla-läge — klicka och dra var som helst på ritytan för att förskjuta vyn. Zoomnivån ändras inte. Pan-läget förblir aktivt tills du trycker **Escape**, så du kan dra flera gånger under en och samma aktivering.

## Panorera vyn

1. Skriv `Panorera` i terminalen eller klicka på **Pan**-knappen i verktygsfältet.
2. **Klicka och dra** var som helst på ritytan för att förskjuta vyn.
3. Släpp och dra igen så många gånger som behövs.
4. Tryck **Escape** för att avsluta pan-läget.

## Dra med mittenknappen — panorera utan att aktivera kommandot

Det snabbaste sättet att panorera: **håll ner mittenmusknappen och dra** när som helst, även när ett annat kommando är aktivt. Ingen kommandoaktivering krävs. Att släppa mittenknappen återgår till det tillstånd du befann dig i.

På en layout panorerar en mittendragning som börjar inuti ett markerat, olåst visningsfönster modellen i det fönstret i stället för arket.

## Ritutrymmets kant

Vyn kan inte gå längre än 10 000 000 000 (10¹⁰) ritenheter från origo i någon riktning. Att panorera eller zooma mot den kanten stoppar vyn och visar en röd linje längs den sida som trycktes, som tonar bort två sekunder efter det sista trycket.

En panorering slutar där du släpper musknappen, även över terminalen eller utanför webbläsarfönstret.

## Pan jämfört med zoomkontroller

| Åtgärd | Effekt | Kräver Pan-läge? |
|--------|--------|-------------------|
| Vänsterklick och dra (Pan-läge) | Förskjuter vyporten | Ja |
| Dra med mittenknappen | Förskjuter vyporten | Nej — fungerar alltid |
| Scrollhjul | Zoomar mot markören | Nej — fungerar alltid |
| Dubbelklick med mittenknappen | Anpassar alla entiteter | Nej — fungerar alltid |
| [Zoom In](../zoom-in/) / [Zoom Out](../zoom-out/) | Stegar zoomen 1,5× | Nej |
| [Fit](../fit/) | Anpassar alla entiteter i vyn | Nej |

## Snabbreferens tangentbord

| Tangent | Åtgärd |
|-----|--------|
| `Escape` | Avslutar pan-läget |

## Tips

- Använd scrollhjulet för att zooma mot ett målområde och panorera sedan för att finjustera positionen.
- **Dubbelklick med mittenmusknappen** utlöser [Fit](../fit/) omedelbart — det snabbaste sättet att återställa en förlorad vy.
- Om du befinner dig mitt i ett kommando (t.ex. placerar en linjeslutpunkt) kan du dra med mittenknappen för att panorera utan att avbryta kommandot.
