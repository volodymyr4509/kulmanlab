---
title: "Comando Unisolate — mostrar tudo o que Isolate e Hide esconderam"
description: "O comando Unisolate mostra novamente todos os objetos que Isolate e Hide tiraram de vista."
keywords: ["Unisolate CAD", "mostrar objetos ocultos", "encerrar isolamento", "kulmanlab"]
group: layer
order: 8
---

# Unisolate

O comando `EncerrarIsolamento` mostra novamente **todos os objetos** que [Isolate](../isolate/) e [Hide](../hide/) tiraram de vista. Ele é executado de imediato, sem seleção nem pergunta, e o terminal informa quantos objetos voltaram a ser mostrados.

## Uso

Digite `EncerrarIsolamento`, ou escolha **Encerrar isolamento de objetos** na lista abaixo do sinal de isolamento na barra. O item fica esmaecido enquanto nada está oculto.

## Observações

- Fechar o desenho tem o mesmo efeito: a ocultação dura apenas a sessão, então reabrir um arquivo mostra tudo de qualquer forma.
- Não afeta camadas congeladas. Para elas, veja [LayerUnfreezeAll](../layer-unfreeze-all/).

---

*Relacionado: [Isolate](../isolate/), [Hide](../hide/), [LayerUnfreezeAll](../layer-unfreeze-all/)*
