---
title: Export Manager — uložení výkresů jako DXF nebo JSON do počítače nebo na Google Drive
description: "Uložte aktuální výkres jako DXF nebo JSON do počítače nebo na vlastní Google Drive a zaškrtněte, které typy objektů a styly se zahrnou. Oba obsahují geometrii, text, kóty, odkazové čáry, šrafy, výplně SOLID a reference bloků, a také hladiny a typy čar."
keywords: [export DXF, uložení DXF na Google Drive, export na Google Drive, export CAD souboru, stažení DXF v prohlížeči, uložení DXF online, export JSON CAD, export KulmanLab, stažení CAD souboru, DXF export, uložení výkresu do souboru, stažení DXF]
group: file
order: 6
---

# Export Manager

Příkaz `exportmanager` uloží aktuální výkres jako **DXF** pro kompatibilitu s jinými CAD nástroji, nebo jako **JSON** pro uložení bez ztráty informací v rámci KulmanLab CAD. Jde buď do vašeho počítače jako stažený soubor, nebo do složky KulmanLab na vašem vlastním [Google Drive](#uložení-na-google-drive). O obsahu souboru rozhoduje jeden seznam se zaškrtávacími políčky.

## Jak exportovat

1. Klikněte na tlačítko **Export** v panelu souborů (ikona stahování), nebo napište `exportmanager` do terminálu.
2. Otevře se okno **Správce exportu**. Vlevo jsou karty **Formát** a **Uložit do**; vpravo pod nadpisem **Vyberte, co zahrnout** je seznam typů objektů výkresu a seznam jeho stylů, každý řádek se zaškrtávacím políčkem a počtem. Řádek nad nimi uvádí například *12 z 12 objektů*.
3. Pod **Formát** vyberte **DXF** nebo **JSON** a zkontrolujte seznam **Jednotky** vedle něj.
4. Pod **Uložit do** vyberte **Tento počítač** nebo **Google Drive**.
5. Odškrtněte vše, co chcete vynechat. Na začátku je vše zaškrtnuto.
6. Klikněte na **Exportovat**. Okno se zavře, jakmile se soubor stáhne nebo uloží na Drive.

Stisknutím `Escape`, kliknutím na **Zrušit** nebo ✕, případně kliknutím mimo okno jej zavřete bez exportu. Okno má vždy stejnou velikost, ať vyberete jakýkoli formát nebo cíl. **Formát** a **Uložit do** se pamatují pro příště; nový návštěvník začíná na JSON a Google Drive.

## Výběr toho, co exportovat

Seznam **Objekt** má řádek pro každý typ, který výkres skutečně obsahuje, z těchto:

Lines · Circles · Arcs · Ellipses · Polylines · Splines · Points · Text · Radius Dimensions · Diameter Dimensions · Angular Dimensions · Linear Dimensions · Leaders · Hatches · Solids · Block References

Seznam **Styl** má tři řádky: styly textu, styly odkazů a kótovací styly. Odškrtnutí některého ponechá v souboru jen jeho vestavěné styly, například `Standard`.

- **Jeden výběr platí pro oba formáty.** Co odškrtnete, se vynechá, ať je formát **JSON**, nebo **DXF**.
- **Políčko v záhlaví seznamu** zaškrtne nebo odškrtne celý seznam.
- **Počty jsou momentka.** Zjišťují se při otevření okna. Zavřete a znovu otevřete pro jejich obnovení.
- **Seznam Entity se týká modelového prostoru.** Počítá a filtruje jen objekty modelového prostoru. Cokoli nakreslené na rozvržení nebo uvnitř definice bloku se do souboru dostane bez ohledu na zaškrtnutí.
- **Nic se nemaže.** Odškrtnutí formuje pouze exportovaný soubor — samotný výkres zůstává nedotčen.

**Linear Dimensions** zahrnují lineární, zarovnané a navazující kóty: jde o jeden typ objektu vytvářený třemi různými příkazy. Kóty poloměru, průměru a úhlu mají každá svůj vlastní řádek.

Díky tomu je příprava řezného souboru snadná. Odškrtněte Text, řádky kót, Leaders a Hatches a export jako **DXF** ponechá v modelovém prostoru jen řezanou geometrii — viz [příprava DXF pro laserové řezání](/cs/blog/prepare-dxf-for-laser-cutting/).

## Výběr formátu

Přepínač **Formát** nahoře v levém sloupci určuje typ souboru pro jediné tlačítko **Exportovat**.

| Formát | Přípona | Nejvhodnější pro | Omezení |
|--------|---------|------------------|---------|
| **JSON** *(nativní)* | `.json` | Uložení práce pro pozdější otevření v KulmanLab CAD | Nekompatibilní s jinými CAD nástroji |
| **DXF** | `.dxf` | Sdílení s FreeCAD, LibreCAD apod. | Kolik se zachová, závisí na přijímající aplikaci |

**Kdy použít JSON:** kdykoli chcete uložit úplnou kopii své práce. JSON je nativní formát KulmanLab a zachovává každý objekt přesně — včetně kót, odkazových čar, šraf a všech dat hladin.

**Kdy použít DXF:** když potřebujete výkres předat někomu, kdo používá jinou CAD aplikaci. Exportovaný soubor používá formát DXF AC1032 a lze jej otevřít ve většině nástrojů podporujících DXF.

## Uložení na Google Drive

Pod **Uložit do** vyberte **Google Drive** a soubor se místo stažení uloží na váš vlastní Drive. Poznámka pod volbou říká, kam půjde.

- **Složka KulmanLab.** Soubor skončí ve složce s názvem KulmanLab na vašem Drivu. KulmanLab žádá Google jen o přístup k souborům, které sám uloží (oprávnění `drive.file`), takže se nedostane k ničemu jinému na vašem Drivu.
- **Opětovné uložení soubor aktualizuje.** Když stejný výkres exportujete ve stejném formátu znovu, přepíše se jeho soubor na Drivu, místo aby vznikla kopie. DXF a JSON jednoho výkresu jsou dva samostatné soubory.
- **Přihlášení.** Poprvé Google otevře přihlašovací okno a požádá o tento přístup. Poté KulmanLab přístup znovu používá, dokud platí, takže se ptá méně často. Jeho přístup můžete kdykoli odebrat v oprávněních svého účtu Google.
- **Hotovo.** Terminál ohlásí *Uloženo na Google Drive* s názvem souboru.

Pokud uložení selže, vedle **Exportovat** se objeví zpráva a okno zůstane otevřené, abyste mohli zkusit znovu:

| Zpráva | Co dělat |
|---|---|
| Přístup k Google Drive nebyl povolen | Okno Google jste zavřeli nebo odmítli. Exportujte znovu a přístup povolte. |
| Okno přihlášení Google bylo zablokováno | Povolte pro tento web vyskakovací okna a zkuste to znovu. |
| Na Google Drive se nepodařilo uložit | Zkontrolujte připojení a zkuste to znovu. |

Vyberte místo toho **Tento počítač** a prohlížeč soubor stáhne, obvykle do složky Stažené soubory, a každý export vytvoří nový soubor.

:::note Není dostupné všude
Na Google se z některých zemí nelze dostat. Tam je karta **Uložit do** skrytá a Export Manager jen stahuje.
:::

## Co se exportuje v jednotlivých formátech

### Export JSON

Zahrnuty jsou všechny typy objektů:

- Lines, circles, arcs, ellipses, polylines, splines, points
- Text
- Kóty (lineární, zarovnané, navazující, poloměru, průměru, úhlové)
- Leaders (vícenásobné odkazové čáry)
- Hatches včetně vzoru, měřítka, úhlu a počátku
- Hladiny a typy čar
- Rozvržení s jejich výřezy a styly textu, odkazů a kót
- Výplně SOLID a reference bloků včetně bloků, které kreslí

### Export DXF

Zahrnuty jsou všechny typy objektů:

- Lines, circles, arcs, ellipses, polylines (exportované jako `LWPOLYLINE`), splines, points
- Text zapsaný jako `MTEXT` s formátováním jednotlivých úseků — písmo, výška, tučné, kurzíva, podtržení, přeškrtnutí
- Kóty (lineární, zarovnané, navazující, poloměru, průměru, úhlové) jako standardní objekty `DIMENSION`
- Leaders jako `MULTILEADER`
- Hatches s jejich vzorem, měřítkem, úhlem a počátkem
- Hladiny a typy čar
- Rozvržení s názvy, velikostí papíru a pořadím záložek, vším, co je v nich nakresleno, a jejich výřezy včetně měřítka a zámku — takže se rozvržení po opětovném otevření souboru vrátí beze změny
- Výplně jako `SOLID` a reference bloků jako `INSERT` s hodnotami atributů; jejich bloky se zapisují jako definice bloků

Soubor se zapisuje jako DXF AC1032, takže výkres exportovaný z KulmanLab se v jiných nástrojích schopných číst DXF otevře s neporušenými poznámkami, místo aby dorazil jako holá geometrie.

Co s ním pak která přijímající aplikace udělá, se stále liší — podpora DXF se mezi nástroji liší a starší nástroj může ignorovat objekty, které novější přečte. Pokud musí výkres vypadat všude stejně, [Print Manager](../print-manager/) jej zachytí jako PDF nebo obrázek.

## Jednotky

Seznam **Jednotky** pod **Formát** určuje, jakou jednotku DXF deklaruje: Milimetry (výchozí), Centimetry, Metry, Palce, Stopy nebo Bez jednotek. Čísla se zapisují přesně tak, jak jsou nakreslena; mění se jen deklarovaná jednotka, podle níž laserová řezačka nebo jiný CAD nástroj určí velikost dílu. Zobrazuje se i u JSON, ale jednotka se zapisuje jen do DXF.

Seznam začíná u řádku **Jednotky** v [Možnostech](../options/) při každém otevření Správce exportu; jednotka vybraná zde platí jen pro tento export a další začíná zase z Možností.

## Název exportovaného souboru

Soubor nese název aktuálního souboru výkresu (např. `myplan.json`) s příponou změněnou podle zvoleného formátu, ať se stáhne, nebo uloží na Drive. Výkres, který nikdy nebyl pojmenován, se exportuje jako `drawing.dxf` nebo `drawing.json`.

## Rozdíl mezi Export Manager a Print Manager

| Vlastnost | Export Manager | Print Manager |
|-----------|--------|-------|
| Výstup | Vektorový zdrojový soubor (.dxf / .json) | Rastrový obrázek (.png / .jpeg / .webp / .pdf) |
| Editovatelný v jiných nástrojích | Ano (DXF) | Ne |
| Zachovává hladiny a typy čar | Ano | Ne (vykresleno naplocho) |
| Zachycuje kóty a odkazové čáry | Ano | Ano |

**Export Manager** použijte, když potřebujete editovatelný soubor. [Print Manager](../print-manager/) použijte, když potřebujete vizuální snímek.

## Související příkazy

- [Import](../import/) — otevření souboru DXF nebo JSON z počítače nebo z Google Drive
- [Share](../share/) — vytvoření odkazu, který otevře kopii výkresu
- [Print Manager](../print-manager/) — export plátna jako PNG, JPEG, WebP nebo PDF obrázku
- [File Manager](../file-manager/) — procházení výkresů uložených v úložišti prohlížeče
