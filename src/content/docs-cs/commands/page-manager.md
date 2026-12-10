---
title: Příkaz PageManager — úprava velikosti papíru a měřítka rozvržení
description: Příkaz PageManager otevře panel nastavení stránky rozvržení, kde můžete změnit formát papíru, orientaci a měřítko jednotek výkresu.
keywords: [správce stránek, nastavení rozvržení, velikost papíru, měřítko výkresu, papírový prostor, kulmanlab]
group: layouts
order: 3
---

# PageManager

Příkaz `PageManager` otevře dialog nastavení stránky rozvržení, kde můžete změnit formát papíru, orientaci a měřítko mezi jednotkami výkresu a papírem.

## Otevření Page Manageru

- Napište `PageManager` do terminálu, **nebo**
- klikněte pravým tlačítkem na záložku rozvržení dole a zvolte **Nastavení stránky**.

## Nastavení

| Nastavení | Popis |
|-----------|-------|
| **Rozvržení** | Kterého rozvržení se nastavení týká |
| **Paper format** | Standardní velikost listu (A4, A3, A2, Letter apod.) |
| **Orientation** | Na výšku (Portrait) nebo na šířku (Landscape) |
| **Scale** | Jak se jednotky výkresu promítají na papír: vyberte ze seznamu, nebo zadejte vlastní jako tolik mm či palců = tolik jednotek |

Změna velikosti papíru nebo měřítka proporcionálně přeškáluje všechna existující výřezy v rozvržení, takže jejich pozice zůstanou správné.

## Poznámky

- PageManager se vztahuje pouze na papírová rozvržení. V modelovém prostoru není dostupný.
- Přepnutí mezi Model a rozvržením ukončí běžící příkaz, stejně jako Escape, protože jeho body patří prostoru, v němž začal.
- Nové rozvržení přidáte kliknutím na tlačítko **+** v liště záložek dole.
- Rozvržení přejmenujete nebo smažete pravým kliknutím na jeho záložku.
- Pořadí rozvržení změníte přetažením záložky po liště záložek a puštěním tam, kde má být; Model zůstává první. Nové pořadí se uloží, lze ho vrátit zpět a zapíše se do DXF.
