---
title: Match Properties — Copiar Propriedades de Entidades
description: O comando MatchProperties copia cor, camada e outras propriedades compartilhadas de uma entidade de origem para uma ou mais entidades de destino. Corresponde às propriedades da mesma forma que as ferramentas CAD de desktop.
keywords: [match properties CAD, copiar propriedades de entidade, MATCHPROP, corresponder camada cor, transferir propriedades, kulmanlab match properties, pintar propriedades, copiar camada CAD]
group: style
order: 1
---

# Match Properties

O comando `CopiarPropriedades` copia **propriedades visuais e de camada** de uma entidade de origem para uma ou mais entidades de destino. Apenas propriedades compartilhadas entre os tipos de entidade de origem e destino são transferidas — a geometria nunca é alterada.

## Como ativar

Clique no botão **Match Properties** na barra de ferramentas (ícone de rolo de pintura) no painel Traço, ou digite `CopiarPropriedades` no terminal.

## Fluxo de trabalho

**Ative primeiro, depois selecione a origem:**

1. Digite `CopiarPropriedades` ou clique no botão da barra de ferramentas sem nada pré-selecionado.
2. **Clique na entidade de origem** — aquela cujas propriedades você deseja copiar.
3. **Clique em cada entidade de destino** para aplicar as propriedades de origem. Você pode clicar em várias entidades uma por uma.
4. Para aplicar a um grupo de uma vez, **clique em dois cantos de uma caixa de seleção** em volta dos destinos.
5. Pressione **Enter** ou **Escape** para terminar.

**Pré-selecione a origem, depois ative:**

1. Clique em uma única entidade para selecioná-la.
2. Ative `CopiarPropriedades`. A entidade selecionada é usada como origem automaticamente.
3. Clique nas entidades de destino ou arraste para selecionar, depois **Enter** ou **Escape** para terminar.

## Quais propriedades são copiadas

O que é copiado depende do que a origem e o destino têm em comum:

| Propriedade | Copiada entre |
|-------------|---------------|
| **Cor**, **Camada** | Quaisquer duas entidades |
| **Espessura de linha**, **Tipo de linha**, **Escala do tipo de linha** | Quaisquer duas entre: linhas, polilinhas, círculos, arcos, elipses, splines, cotas, chamadas — não precisam ser do mesmo tipo |

Quando origem e destino são da mesma espécie (ambos cotas, por exemplo), as propriedades específicas do tipo também são copiadas — altura do texto, tamanho da seta, configurações de linhas de extensão e semelhantes, ou o padrão, a escala e o ângulo de uma hachura.

A geometria (coordenadas, raio, comprimento, etc.) nunca é afetada.

## Referência de teclado

| Tecla | Ação |
|-------|------|
| `Enter` / `Espaço` | Termina o comando (depois de escolhida a origem) |
| `Escape` | Termina a aplicação (se a origem estiver definida) ou cancela |

## Detalhes de comportamento

- A entidade de origem nunca é modificada.
- Cada clique ou arraste de seleção aplica imediatamente as propriedades de origem — não há etapa de confirmação.
- A seleção por área segue as regras padrão: arraste para **direita** para seleção estrita (totalmente fechada), arraste para **esquerda** para seleção cruzada (qualquer interseção).
- Clicar na entidade de origem como destino é ignorado.
- Para entidades com texto, o texto em si, sua fonte, negrito e itálico nunca são copiados. **Texto** e **Multileaders** recebem a altura de texto da origem (trechos com altura própria são dimensionados de acordo); as **Cotas** a copiam junto com suas outras propriedades, mas não um texto personalizado.

## Comandos relacionados

- [LayerMatch](../layer-match/) — move as entidades selecionadas para a mesma camada de uma origem (apenas propriedade de camada)
- [LayerMakeCurrent](../layer-make-current/) — define a camada de desenho atual a partir de uma entidade clicada
