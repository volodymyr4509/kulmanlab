---
title: "Příkaz ObjectSnapSettings — nastavení kreslení v jednom okně"
description: "Příkaz ObjectSnapSettings otevře okno Nastavení kreslení — uchopení objektů, sledování úhlu, sledování uchopení objektů, mřížku, psaný vstup, laso a zobrazení — každé vysvětlené vedle seznamu malým obrázkem."
keywords: ["nastavení uchopení objektů CAD", "uchopení tečny CAD", "uchopení kolmice CAD", "nastavení kreslení", "object snap", "kulmanlab"]
group: interface
order: 9
---


# Object Snap Settings

Příkaz `NastaveníPřichycení` otevře okno **Nastavení kreslení**, které shromažďuje nastavení kreslení z ovládací lišty. Každé nastavení je vysvětleno vedle seznamu malým obrázkem, nakresleným tak, jak ho kreslí plátno. Otevřete ho tlačítkem ozubeného kola v ovládací liště nebo napište `NastaveníPřichycení`. Změna nastavení zde je totéž jako přepnutí jeho tlačítka v liště a projeví se ihned; **OK** změny ponechá, kdežto **Zrušit** nebo zavření okna vrátí původní stav.

## Nastavení

Okno má čtyři skupiny. Ve skupině **Uchopení objektů** je každé uchopení odsazeno pod přepínačem **OSNAP** a když je tento přepínač vypnutý, zesvětlí; zachová si svou značku, takže se vrátí, jak bylo.

### Uchopení objektů

| Nastavení | Co dělá |
|---|---|
| `OSNAP` | Zapne nebo vypne najednou všechna uchopení výkresu: body, průsečíky, tečny, kolmice, rovnoběžky, prodloužení a nejbližší body. Každé si ponechá své nastavení. Uchopení mřížky, sledování uchopení objektů a sledování úhlu to neovlivní. Přepíná se také klávesou **F3**. Ve výchozím stavu zapnuto. |
| `INT` | Kurzor se přichytí tam, kde se kříží dvě čáry, oblouky, kružnice či jiné tvary. Když je kurzor držen na úhlu, přichytí se i tam, kde tento směr protne něco nakresleného. Ve výchozím stavu zapnuto. |
| `TANG` | Když se kreslí čára z bodu, přiveďte kurzor tam, kde by se právě dotkla kružnice, oblouku, elipsy nebo splajnu, a přichytí se tam. Funguje v Úsečce, Křivce a dalších příkazech a při tažení konce úsečky nebo křivky. Ve výchozím stavu vypnuto. |
| `PERP` | Při kreslení čáry z bodu přiblížte kurzor k čáře, oblouku, kružnici, elipse, splajnu nebo křivce a přichytí se tam, kde ji nová čára protne v pravém úhlu, označeném zeleným pravým úhlem. Funguje v příkazech Úsečka, Křivka a dalších, při tažení konce čáry nebo křivky i skrz výřezy rozvržení. Ve výchozím stavu vypnuto. |
| `PAR` | Při kreslení čáry z bodu podržte chvíli kurzor na přímé čáře, tím ji označíte křížkem. Když pak nová čára vede rovnoběžně s ní, kurzor se drží na čárkovaném paprsku s popisem jeho úhlu a zadaná délka umístí bod do této vzdálenosti. Značky trvají do konce příkazu. Funguje i při vypnutém sledování úhlu. Ve výchozím stavu vypnuto. |
| `EXT` | Přímá čára nebo přímý segment křivky, který končí v bodě, ze kterého příkaz kreslí, nebo v připnutém bodě, pokračuje za tento konec. Při pohybu podél ní se kurzor drží na tečkovaném prodloužení s popisem jeho úhlu a přichytí se tam, kde se potká s nakresleným, kde se potkají dvě prodloužení a kde ji kříží paprsek zámku úhlu. Délka zadaná na prodloužení umístí bod do této vzdálenosti za konec čáry. Ve výchozím stavu vypnuto. |
| `NEAR` | Když poblíž není jiné přichycení, kurzor dopadne na nejbližší bod toho, co je pod ním: úsečky, oblouku, kružnice, elipsy, splajnu nebo křivky, nebo čar bloku, kóty či odkazu. Funguje v každém příkazu a při tažení uzlu. Ve výchozím stavu vypnuto. |

Uzavřená křivka se přichytí také ke středu plochy, kterou ohraničuje, přičemž se počítají i její oblouky, takže zaoblený tvar dostane svůj skutečný střed.

Tato uchopení soutěží vzdáleností: vyhrává to nejblíže kurzoru. Kolmý bod pod kurzorem vyhrává nad zámkem rovnoběžky, pokud se podél paprsku nezadává délka.

### Trasování

| Nastavení | Co dělá |
|---|---|
| `ANGL` | Když se kurzor přiblíží k jednomu z těchto úhlů od posledního bodu, zamkne se v tom směru, zobrazeném jako čárkovaný paprsek. Zatímco je zamčený, zadejte délku a stiskněte Enter pro umístění bodu v té vzdálenosti. Když je v dosahu několik paprsků — krok úhlu, označená čára, prodloužení — vyhrává ten nejblíže kurzoru. |
| `OTRACK` | **Sledování uchopení objektů.** Nechte kurzor chvíli na bodu přichycení, abyste ho připíchli; označí se zeleným křížkem. Připíchnutý bod vysílá vodorovná a svislá vodítka a kurzor se přichytí k nim i k jejich průsečíkům. Poslední připíchnutý bod může sloužit i jako počáteční bod: když se kurzor zamkne na úhlu od něj, zadejte délku a stiskněte Enter pro umístění bodu v té vzdálenosti. |

### Mřížka

| Nastavení | Co dělá |
|---|---|
| `GRID` | Zobrazuje mřížku v pozadí. Její rozestup se mění se zoomem. Vypnutí nezastaví přichycení k mřížce. |
| `SNAP` | Kurzor skočí na nejbližší bod mřížky, označený zvýrazněným křížkem, takže vybrané body padnou na kulaté souřadnice. Přichycení k objektu u kurzoru má dál přednost. Krok mřížky se mění se zoomem. |

### Zadávání a zobrazení

| Nastavení | Co dělá |
|---|---|
| `REL` | Zadaný bod X,Y se měří od posledního vybraného bodu, jako by začínal @. Backspace odstraní @ pro bod v souřadnicích výkresu. Když je vypnuto, napište @ pro posun sami. |
| `LASSO` | Stiskněte a táhněte na prázdném místě a nakreslete volnou smyčku kolem toho, co chcete, místo obdélníku. Co smyčka obejme, se vybere. |
| `LWT` | Kreslí čáry v jejich tloušťce, takže těžší čáry vypadají silnější. Když je vypnuto, kreslí se každá čára tence, což může zpřehlednit hustý výkres. |

**ANGL** má vlastní řádek pro krok: vyberte 10°, 20°, 30°, 45° nebo 90°, nebo vyberte **Vlastní** a napište libovolný úhel od 1° do 180°.

## V ovládací liště

`LWT`, `GRID`, `SNAP`, `ANGL`, `REL`, `LASSO` a `OTRACK` jsou tlačítka v liště, kreslená jako značky, ne slova: šedá, když jsou vypnutá, a v barvě zvýraznění, když jsou zapnutá. Najetím myší zobrazíte název a u `ANGL` i použitý úhel. Štítky v tomto okně pojmenovávají tytéž tlačítka. V rozvržení s vybraným výřezem jsou na liště nejdřív zámek a měřítko výřezu. Uchopení objektů jsou v seznamu za tlačítkem se čtvercem a malým uzlem v rohu, před tlačítkem izolace objektů a ozubeným kolem; svítí, když je uchopení objektů zapnuté. Každý řádek seznamu ukazuje značku, kterou pro něj používá plátno, jeho název a zaškrtnutí. Dělicí čára odděluje **Uchopení objektů** a řádky pod ní zesvětlí, když je vypnuté. Řádek, který je jen nezaškrtnutý, nesvětlá; světlají jen řádky, jejichž přepínač nad nimi je vypnutý. Stiskem **F3** kdykoli, i uprostřed příkazu nebo při psaní, uchopení objektů zapnete a vypnete.

Výchozí stav: uchopení objektů, průsečík, zobrazení mřížky, sledování uchopení objektů a tloušťky čar jsou zapnuté; sledování úhlu začíná na 45°. Uchopení mřížky, tečna, kolmice, rovnoběžka, prodloužení, nejbližší, relativní vstup a laso jsou vypnuté. **Obnovit výchozí** vrátí všechna nastavení do počátečního stavu.

---

*Související: [Sledování uchopení objektů](../../interface/vector-pins/), [Distance Tracking](../../interface/distance-tracking/), [Grid & Snap](../../interface/grid-snap/), [Zadávání souřadnic](../../interface/coordinate-entry/)*
