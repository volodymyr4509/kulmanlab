---
title: Export Manager — stažení výkresů jako DXF nebo JSON v KulmanLab CAD
description: "Stáhněte aktuální výkres jako DXF nebo JSON a zaškrtněte, které typy objektů a styly se zahrnou. Oba obsahují geometrii, text, kóty, odkazové čáry, šrafy, výplně SOLID a reference bloků, a také hladiny a typy čar."
keywords: [export DXF, export CAD souboru, stažení DXF v prohlížeči, uložení DXF online, export JSON CAD, export KulmanLab, stažení CAD souboru, DXF export, uložení výkresu do souboru, stažení DXF]
group: file
order: 6
---

# Export Manager

Příkaz `exportmanager` stáhne aktuální výkres do vašeho souborového systému, jako **DXF** pro kompatibilitu s jinými CAD nástroji, nebo jako **JSON** pro uložení bez ztráty informací v rámci KulmanLab CAD. O obsahu souboru rozhoduje jeden seznam se zaškrtávacími políčky.

## Jak exportovat

1. Klikněte na tlačítko **Export** v panelu souborů (ikona stahování), nebo napište `exportmanager` do terminálu.
2. Otevře se vyskakovací okno **Správce exportu** se seznamem typů objektů výkresu a seznamem jeho stylů, každý řádek se zaškrtávacím políčkem a počtem.
3. Odškrtněte vše, co chcete vynechat. Na začátku je vše zaškrtnuto.
4. Klikněte na **Exportovat JSON** nebo **Exportovat DXF**. Soubor se stáhne do výchozí složky stahování a okno se zavře.

Stisknutím `Escape` okno zavřete bez exportu.

## Výběr toho, co exportovat

Seznam **Objekt** má řádek pro každý typ, který výkres skutečně obsahuje, z těchto:

Lines · Circles · Arcs · Ellipses · Polylines · Splines · Points · Text · Radius Dimensions · Diameter Dimensions · Angular Dimensions · Linear Dimensions · Leaders · Hatches · Solids · Block References

Seznam **Styl** má tři řádky: styly textu, styly odkazů a kótovací styly. Odškrtnutí některého ponechá v souboru jen jeho vestavěné styly, například `Standard`.

- **Jeden výběr platí pro oba formáty.** Co odškrtnete, se vynechá, ať kliknete na **Exportovat JSON** nebo **Exportovat DXF**.
- **Políčko v záhlaví seznamu** zaškrtne nebo odškrtne celý seznam.
- **Počty jsou momentka.** Zjišťují se při otevření okna. Zavřete a znovu otevřete pro jejich obnovení.
- **Seznam Entity se týká modelového prostoru.** Počítá a filtruje jen objekty modelového prostoru. Cokoli nakreslené na rozvržení nebo uvnitř definice bloku se do souboru dostane bez ohledu na zaškrtnutí.
- **Nic se nemaže.** Odškrtnutí formuje pouze exportovaný soubor — samotný výkres zůstává nedotčen.

**Linear Dimensions** zahrnují lineární, zarovnané a navazující kóty: jde o jeden typ objektu vytvářený třemi různými příkazy. Kóty poloměru, průměru a úhlu mají každá svůj vlastní řádek.

Díky tomu je příprava řezného souboru snadná. Odškrtněte Text, řádky kót, Leaders a Hatches a **Exportovat DXF** ponechá v modelovém prostoru jen řezanou geometrii — viz [příprava DXF pro laserové řezání](/cs/blog/prepare-dxf-for-laser-cutting/).

## Výběr formátu

| Formát | Přípona | Nejvhodnější pro | Omezení |
|--------|---------|------------------|---------|
| **JSON** *(nativní)* | `.json` | Uložení práce pro pozdější otevření v KulmanLab CAD | Nekompatibilní s jinými CAD nástroji |
| **DXF** | `.dxf` | Sdílení s FreeCAD, LibreCAD apod. | Kolik se zachová, závisí na přijímající aplikaci |

**Kdy použít JSON:** kdykoli chcete uložit úplnou kopii své práce. JSON je nativní formát KulmanLab a zachovává každý objekt přesně — včetně kót, odkazových čar, šraf a všech dat hladin.

**Kdy použít DXF:** když potřebujete výkres předat někomu, kdo používá jinou CAD aplikaci. Exportovaný soubor používá formát DXF AC1032 a lze jej otevřít ve většině nástrojů podporujících DXF.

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

## Jednotky DXF

Seznam **Jednotky DXF** pod seznamy určuje, jakou jednotku soubor deklaruje: Milimetry (výchozí), Centimetry, Metry, Palce, Stopy nebo Bez jednotek. Čísla se zapisují přesně tak, jak jsou nakreslena; mění se jen deklarovaná jednotka, podle níž laserová řezačka nebo jiný CAD nástroj určí velikost dílu. Seznam začíná u řádku **Jednotky** v [Možnostech](../options/) při každém otevření Správce exportu; jednotka vybraná zde platí jen pro tento export a další začíná zase z Možností.

## Název exportovaného souboru

Stažený soubor nese název aktuálního souboru výkresu (např. `myplan.json`) s příponou změněnou podle zvoleného formátu. Výkres, který nikdy nebyl pojmenován, se exportuje jako `drawing.dxf` nebo `drawing.json`.

## Rozdíl mezi Export Manager a Print Manager

| Vlastnost | Export Manager | Print Manager |
|-----------|--------|-------|
| Výstup | Vektorový zdrojový soubor (.dxf / .json) | Rastrový obrázek (.png / .jpeg / .webp / .pdf) |
| Editovatelný v jiných nástrojích | Ano (DXF) | Ne |
| Zachovává hladiny a typy čar | Ano | Ne (vykresleno naplocho) |
| Zachycuje kóty a odkazové čáry | Ano | Ano |

**Export Manager** použijte, když potřebujete editovatelný soubor. [Print Manager](../print-manager/) použijte, když potřebujete vizuální snímek.

## Související příkazy

- [Import](../import/) — otevření souboru DXF nebo JSON
- [Print Manager](../print-manager/) — export plátna jako PNG, JPEG, WebP nebo PDF obrázku
- [File Manager](../file-manager/) — procházení výkresů uložených v úložišti prohlížeče
