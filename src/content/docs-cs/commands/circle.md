---
title: Příkaz Circle — střed, průměr, 2 a 3 body
description: Příkaz Circle kreslí kružnici ze středu a poloměru nebo průměru, ze dvou konců průměru nebo třemi body. Úchyty mění její velikost tažením a přes DXF se přenáší jako objekt CIRCLE.
keywords: [CAD příkaz kružnice, kreslení kružnice CAD, zadání poloměru kružnice, změna velikosti kružnice úchytem, objekt CIRCLE DXF, kóta poloměru kružnice, kulmanlab]
group: shapes
order: 4
---

# Circle

Příkaz `circle` kreslí kružnici jedním ze čtyř způsobů; výchozí je střed a poloměr. Po kliknutí na střed můžete poloměr nastavit buď kliknutím na druhý bod na plátně, nebo zadáním přesného čísla — obě možnosti jsou aktivní současně.

## Kreslení kružnice

1. Napište `circle` do terminálu nebo klikněte na tlačítko **Circle** v panelu nástrojů.
2. **Klikněte na střed**, nebo napište `X,Y` a stiskněte **Enter** pro přesnou souřadnici.
3. Nastavte poloměr — buď:
   - **Klikněte na libovolný bod** na plátně — vzdálenost od středu se stane poloměrem, nebo
   - **Napište poloměr** a stiskněte **Enter** pro přesnou hodnotu.

Kružnice se umístí okamžitě a příkaz se ukončí.

```
  střed ●
         \  náhled úsečky poloměru
          \
           ● ← klikněte sem, nebo napište číslo
```

Ve fázi poloměru zobrazuje živý náhled kružnici při aktuální vzdálenosti kurzoru a kreslí také úsečku poloměru od středu k aktuálnímu bodu.

## Zadání souřadnic středu

Místo klikání můžete napsat polohu středu:

1. Napište hodnotu X.
2. Stiskněte `,` — terminál zobrazí `[X], [Y{kurzor}]`.
3. Napište hodnotu Y.
4. Stisknutím **Enter** umístíte střed a přejdete k zadání poloměru.

## Zadání poloměru z klávesnice

Po umístění středu se psaním okamžitě sestavuje hodnota poloměru:

| Klávesa | Akce |
|---------|------|
| `0`–`9`, `.` | Připojí číslici k hodnotě poloměru |
| `Backspace` | Smaže poslední zadaný znak |
| `Enter` | Umístí kružnici se zadaným poloměrem |

Nashromážděná hodnota se zobrazuje ve výzvě terminálu (za `Zadejte poloměr nebo [Průměr (D)=vypnuto]:`). Náhled se aktualizuje a ukazuje zadaný poloměr, zatímco kurzor řídí směr značky úsečky poloměru.

## Další způsoby kreslení kružnice

| Způsob | Jak | Poté určete |
|---|---|---|
| Střed, poloměr | výchozí | střed, pak poloměr |
| Střed, průměr | stiskněte `D` u výzvy k poloměru | střed, pak průměr |
| 2 body | napište `2P` u první výzvy | dva konce průměru |
| 3 body | napište `3P` u první výzvy | tři body na kružnici |

Způsob lze vybrat i šipkou u tlačítka **Kružnice** nebo podržením tlačítka. Příkaz začíná způsobem, jakým byla nakreslena poslední kružnice, dokud se stránka znovu nenačte. Tři body na jedné přímce kružnici nevytvoří, třetí bod tedy můžete vybrat znovu. Písmena voleb se řídí jazykem rozhraní.

## Přehled kláves

| Klávesa | Akce |
|---------|------|
| `0`–`9`, `.`, `-` | Zahájí zadávání souřadnice X (výběr bodů), nebo číslici poloměru (výzva k poloměru; bez `-`) |
| `,` | Zamkne X a přejde na zadávání Y (fáze středu) |
| `2P`, `3P` | Přepne na kreslení 2 body nebo 3 body (první výzva) |
| `D` | Zadání průměru místo poloměru (výzva k poloměru) |
| `Backspace` | Smaže poslední zadaný znak |
| `Enter` / `Space` | Potvrdí zadanou souřadnici nebo poloměr |
| `Escape` | Zruší a resetuje |

## Úpravy úchyty — změna poloměru

Vybraná kružnice zobrazuje pět úchytů:

| Úchyt | Poloha | Co dělá |
|-------|--------|---------|
| **Center** | Střed | Přesune celou kružnici; poloměr zůstane beze změny |
| **Left** | Nejlevější bod (střed − poloměr) | Přetažením nastavíte nový poloměr = vzdálenost ke středu |
| **Right** | Nejpravější bod (střed + poloměr) | Přetažením nastavíte nový poloměr = vzdálenost ke středu |
| **Top** | Nejhořejší bod | Přetažením nastavíte nový poloměr = vzdálenost ke středu |
| **Bottom** | Nejspodnější bod | Přetažením nastavíte nový poloměr = vzdálenost ke středu |

Všechny čtyři kvadrantové úchyty se chovají stejně — nový poloměr se rovná vzdálenosti od středu k místu tažení. Střed zůstává pevný.

## Výběr kružnic

| Metoda | Chování |
|--------|---------|
| **Klik** | Vybere, pokud klik dopadne blízko obvodu |
| **Tažení doprava** (přísný výběr) | Celý ohraničující čtverec (střed ± poloměr) musí ležet uvnitř rámečku |
| **Tažení doleva** (výběr křížením) | Kružnici vybere jakákoli část obvodu, která protíná nebo se dotýká hranice rámečku |

## Podporované editační příkazy

| Příkaz | Co se s kružnicí stane |
|--------|------------------------|
| [Move](../move/) | Posune střed; poloměr beze změny |
| [Copy](../copy/) | Vytvoří shodnou kružnici s novým středem |
| [Rotate](../rotate/) | Otočí střed kolem základního bodu; poloměr beze změny |
| [Mirror](../mirror/) | Zrcadlí střed podle osy zrcadlení; poloměr beze změny |
| [Scale](../scale/) | Změní polohu středu a vynásobí poloměr činitelem měřítka |
| [Offset](../offset/) | Vytvoří soustřednou kružnici s větším nebo menším poloměrem |
| [Trim](../trim/) | Odřízne část kružnice mezi průsečíky a zůstane oblouk |
| [Fillet](../fillet/) | Spojí kružnici s jiným objektem tečným obloukem |
| [Delete](../delete/) | Odstraní kružnici |

## Vlastnosti

**Obecné**

| Vlastnost | Výchozí | Význam |
|-----------|---------|--------|
| Color | 256 (ByLayer) | Index barvy ACI |
| Layer | `0` | Přiřazení do hladiny |
| Linetype | ByLayer | Pojmenovaný vzor typu čáry |
| Linetype Scale | 1 | Činitel měřítka vzoru typu čáry |
| Lineweight | ByLayer | Šířka čáry na obrazovce a v tisku |

**Geometrie**

| Vlastnost | Význam |
|-----------|--------|
| Center X / Center Y | Souřadnice středu |
| Radius | Poloměr kružnice v jednotkách výkresu |

## Circle vs Arc — kdy použít který

| | Circle | Arc |
|---|--------|-----|
| Rozsah | Celých 360° | Částečný — určený počátečním a koncovým úhlem |
| Jak kreslit | Střed + poloměr | Tři body na křivce nebo [jiné způsoby](../arc/) |
| Zadání z klávesnice | Poloměr nebo průměr | Úhel, délka tětivy, poloměr nebo směr, podle způsobu |
| Úchyt pro změnu velikosti | 4 kvadrantové body | Počáteční a koncový bod (úhel + poloměr) |
| Kótování | Poloměr: [Dim Radius](../dim-radius/) · Průměr: [Dim Diameter](../dim-diameter/) | [Dim Radius](../dim-radius/) · [Dim Diameter](../dim-diameter/) |
| Nejvhodnější pro | Plné otvory, roztečné kružnice šroubů, kulaté prvky | Zaoblení, částečné křivky, klenuté trasy |

## DXF — objekt CIRCLE

Kružnice se do souboru DXF ukládají jako objekty `CIRCLE`. Souřadnice středu, poloměr, barva, hladina, typ čáry, měřítko typu čáry a tloušťka čáry se přenášejí beze ztráty. Jakákoli aplikace kompatibilní s DXF je čte jako standardní kružnice.
