---
title: LayerMakeCurrent — Gawing Current ang Layer ng Entity
description: Ise-set ng LayerMakeCurrent command ang current drawing layer para tumugma sa layer ng entity na kine-click mo.
keywords: [layer make current, i-set ang current layer CAD, kulmanlab layer management]
group: layer
order: 2
---

# LayerMakeCurrent

Ise-set ng `GawingKasalukuyangLayer` command ang **current drawing layer** sa kung anumang layer ang kinabibilangan ng na-click na entity. Awtomatikong maguguhit ang mga bagong entity sa layer na iyon.

## Paggamit

1. I-type ang `GawingKasalukuyangLayer` sa terminal o i-click ang button na **Gawing kasalukuyang layer** (icon ng patong ng layer na may tsek) sa Layer panel.
2. **I-click ang kahit anong entity** sa canvas.
3. Napapdate ang current layer para tumugma sa layer ng entity na iyon. Agad na natatapos ang command.

Kung may naka-select ka nang mga bagay at nasa iisang layer silang lahat, agad na ginagawang kasalukuyan ng pagpapatakbo ng command ang layer na iyon, nang walang click.

## Detalye ng Pag-uugali

- Kapag nag-click ka sa walang laman na canvas (walang na-hit na entity), ipinapakita ng terminal ang `Walang nakitang object` at nananatiling aktibo ang command para makasubok ka muli.
- Ang current layer setting lang ang nagbabago — walang na-modify na entities.
- Makikita ang na-update na layer sa layer selector sa toolbar.
