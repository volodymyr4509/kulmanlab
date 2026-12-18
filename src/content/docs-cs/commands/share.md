---
title: "Sdílet — pošlete odkaz, který otevře kopii výkresu přes Disk Google"
description: "Okno Sdílet uloží výkres na váš Disk Google a vytvoří odkaz. Kdokoli s odkazem otevře v KulmanLab vlastní kopii, bez přihlášení, a váš výkres se nikdy nezmění."
keywords: [sdílení CAD výkresu, sdílení odkazu DXF, sdílení výkresu online, sdílení CAD přes Google Drive, odkaz na CAD soubor, sdílení KulmanLab, zobrazení CAD výkresu přes odkaz, sdílení odkazem]
group: file
order: 5
---

# Sdílet

Příkaz `sdílet` vytvoří odkaz na aktuální výkres. Zapněte **Sdílení odkazem** a KulmanLab výkres uloží na váš Disk Google a dá vám odkaz; kdo jej otevře, dostane v prohlížeči **vlastní kopii**, bez přihlášení. Nic, co v ní změní, se do vašeho výkresu nedostane.

## Jak výkres sdílet

1. Klikněte vpravo nahoře na **Sdílet přes Disk Google**, nebo napište `sdílet` do terminálu. Otevře se okno **Sdílet**.
2. Zapněte **Sdílení odkazem**. Poprvé Google otevře přihlašovací okno a požádá o přístup k souborům, které KulmanLab ukládá na váš Disk.
3. KulmanLab výkres uloží a zobrazí odkaz. Klikněte na **Kopírovat** a pošlete jej tomu, kdo má výkres vidět.

Okno zavřete tlačítkem ✕, kliknutím mimo něj nebo klávesou `Escape`. Odkaz funguje i po zavření okna.

## Co okno ukazuje

- **Výkres.** Název jeho souboru s počty **Objektů**, **Hladin** a **Rozvržení** a jeho **Velikostí**, abyste viděli, co se sdílí.
- **Sdílení odkazem.** Přepínač. Vypnuto: výkres se nesdílí. Zapnuto: kdokoli s odkazem může otevřít kopii.
- **Krátké vysvětlení.** Výkres se uloží jako soubor do složky KulmanLab na vašem Disku Google a KulmanLab vidí jen soubory, které tam sám uložil. Lidé otevřou odkaz v KulmanLab bez přihlášení, každý dostane vlastní kopii a vypnutím sdílení nebo smazáním souboru přestane odkaz výkres otevírat.
- **Stav synchronizace a odkaz,** jakmile je sdílení zapnuté (viz níže).

## Udržování odkazu aktuální

Odkaz otevře výkres **tak, jak byl při poslední synchronizaci**, ne tak, jak vypadá teď. Po zapnutí sdílení okno ukazuje *Synchronizováno s Diskem Google* s časem a porovnává soubor s vaším výkresem podle obsahu:

| Zpráva | Význam |
|---|---|
| Odkaz otevře výkres tak, jak vypadá teď | Od poslední synchronizace se nic nezměnilo. |
| Výkres se mezitím změnil. Synchronizujte, abyste změny sdíleli. | Upravili jste jej. Tlačítko **Synchronizovat** se zvýrazní. |

Kliknutím na **Synchronizovat** výkres znovu uložíte do téhož souboru na Disku. Odkaz samotný se nikdy nemění.

Soubor je JSON výkresu, tentýž, který do Disku zapisuje [Export Manager](../export-manager/), když tento výkres exportujete jako JSON, takže i export tam aktualizuje, co odkaz otevře.

## Co vidí druhá osoba

Otevření odkazu načte KulmanLab, přečte soubor z Disku a uloží jej jako **nový výkres v jejím vlastním prohlížeči**. Terminál jí oznámí: *Otevřen sdílený výkres <file>: je to vaše vlastní kopie v tomto prohlížeči a originál se nemění*. Adresní řádek se vrátí na vlastní adresu aplikace a výkres se uloží do jejího [File Manageru](../file-manager/) jako kterýkoli jiný.

Odkaz vložený do karty, kde už KulmanLab běží, otevře výkres také tam. Pokud byl odkaz vypnut nebo soubor smazán, dostane varování *Sdílený výkres už nelze otevřít: odkaz byl vypnut nebo soubor smazán* a otevře se jeho nejnovější výkres jako obvykle. Když selže jeho připojení, varování ho vyzve ke kontrole připojení a k opětovnému otevření odkazu.

## Ukončení sdílení

Vypněte **Sdílení odkazem** nebo soubor smažte ze svého Disku Google. Odkaz přestane výkres otevírat. Kopie, které už lidé vytvořili, zůstávají jejich.

## Když sdílení selže

| Zpráva | Co dělat |
|---|---|
| Google pro tento soubor nepovolil veřejný odkaz | Pracovní a školní účty často blokují sdílení mimo organizaci. Použijte osobní účet, nebo soubor [exportujte](../export-manager/) a pošlete jej. |
| Přístup k Google Drive nebyl povolen | Okno Google jste zavřeli nebo odmítli. Přepínač zapněte znovu a přístup povolte. |
| Okno přihlášení Google bylo zablokováno | Povolte pro tento web vyskakovací okna a zkuste to znovu. |

## Dobré vědět

- Soubor na Disku je nastaven na **kdokoli s odkazem může zobrazit**. Odkaz sdílejte jen s lidmi, kteří mají výkres vidět.
- Sdílení vyžaduje Google. V zemích, kde se na Google nelze dostat, se tlačítko Sdílet ani příkaz `sdílet` nezobrazují.

## Související příkazy

- [Export Manager](../export-manager/) — uložení DXF nebo JSON do počítače nebo na Google Drive
- [Import](../import/) — otevření výkresu z počítače nebo z Google Drive
- [File Manager](../file-manager/) — výkresy uložené v prohlížeči, včetně sdílených kopií, které jste otevřeli
