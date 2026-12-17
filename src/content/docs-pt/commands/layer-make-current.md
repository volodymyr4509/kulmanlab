---
title: LayerMakeCurrent — Definir a Camada de uma Entidade como Atual
description: O comando LayerMakeCurrent define a camada de desenho atual para corresponder à camada da entidade clicada.
keywords: [layer make current, definir camada atual CAD, kulmanlab gerenciamento de camadas]
group: layer
order: 2
---

# LayerMakeCurrent

O comando `TornarCamadaAtual` define a **camada de desenho atual** para a camada à qual a entidade clicada pertence. As novas entidades serão então desenhadas automaticamente nessa camada.

## Uso

1. Digite `TornarCamadaAtual` no terminal ou clique no botão **Tornar camada atual** (ícone de pilha de camadas marcada) no painel de camadas.
2. **Clique em qualquer entidade** no canvas.
3. A camada atual é atualizada para corresponder à camada dessa entidade. O comando termina imediatamente.

Se você já tiver objetos selecionados e todos estiverem em uma mesma camada, executar o comando torna essa camada atual de imediato, sem clique.

## Detalhes de comportamento

- Se você clicar no canvas vazio (nenhuma entidade encontrada), o terminal mostra `Nenhum objeto encontrado` e o comando permanece ativo para que você possa tentar novamente.
- Apenas a configuração da camada atual é alterada — nenhuma entidade é modificada.
- A camada atualizada é refletida no seletor de camadas na barra de ferramentas.
