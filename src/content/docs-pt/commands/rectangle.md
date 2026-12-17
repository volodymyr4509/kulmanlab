---
title: Comando Rectangle — Desenhar Retângulos Alinhados aos Eixos
description: O comando Rectangle cria um retângulo alinhado aos eixos a partir de dois cantos opostos. O resultado é uma LWPOLYLINE fechada com quatro vértices — idêntica a qualquer outra polilinha uma vez posicionada, então cada comando de edição de polilinha se aplica a ela.
keywords: [CAD comando rectangle, desenhar retângulo CAD, retângulo alinhado aos eixos, polilinha fechada CAD, LWPOLYLINE DXF, edição grip retângulo, kulmanlab]
group: shapes
order: 3
---

# Rectangle

O comando `Retângulo` desenha um retângulo alinhado aos eixos definido por dois cliques em cantos opostos. O resultado é armazenado como uma **`LWPOLYLINE` fechada** com quatro vértices — um em cada canto. Não existe um tipo de entidade retângulo dedicado: após a criação a forma se comporta exatamente como qualquer outra [Polilinha](../polyline/) e cada edição de polilinha se aplica a ela.

## Desenhando um retângulo

1. Digite `Retângulo` no terminal ou clique no botão **Rectangle** na barra de ferramentas.
2. **Clique no primeiro canto**, ou digite `X,Y` e pressione **Enter** para uma coordenada exata.
3. **Clique no canto oposto** — o retângulo é posicionado instantaneamente e o comando encerra. A entrada de coordenadas também funciona aqui. Ou pressione `D` para digitar uma largura e altura exatas — veja [Entrada de dimensões](#entrada-de-dimensões) abaixo.

```
  ● (primeiro clique)──────────────────┐
  |                                    |
  |   prévia ao vivo segue             |
  |   o cursor após a etapa 2          |
  └────────────────────────────────────● (segundo clique)
```

Os dois cliques podem ser qualquer par de cantos diagonalmente opostos — superior-esquerdo + inferior-direito, ou inferior-esquerdo + superior-direito, etc. A ordem não importa.

## Entrada de coordenadas

Em qualquer etapa dos cantos você pode digitar uma posição exata:

1. Digite o valor X.
2. Pressione `,` — o terminal mostra `[X], [Y{cursor}]`.
3. Digite o valor Y.
4. Pressione **Enter** para posicionar o canto.

## Entrada de dimensões

Em vez de clicar em um segundo canto, pressione `D` logo após o primeiro canto para mudar para a entrada digitada de largura × altura:

1. **Digite a largura** e pressione **Enter**.
2. **Digite a altura** e pressione **Enter** — o prompt agora pede para escolher uma direção para o retângulo.
3. **Mova o cursor** ao redor do primeiro canto — o retângulo é pré-visualizado ao vivo no quadrante (superior-esquerdo, superior-direito, inferior-esquerdo, inferior-direito) em que o cursor está.
4. **Clique** para posicioná-lo nessa direção.

Pressione `D` na etapa de escolha de direção para desativar a Entrada de dimensões e voltar a escolher o canto oposto; pressione `D` novamente para redigitar a largura e a altura, pré-preenchidas com o que você acabou de digitar.

A largura e a altura são lembradas do último retângulo dimensionado: em qualquer um dos prompts, o valor anterior aparece pré-preenchido e pronto para ser confirmado com **Enter**, ou você pode simplesmente começar a digitar para substituí-lo por um novo número.

## Referência de teclado

| Tecla | Ação |
|-------|------|
| `0`–`9`, `.`, `-` | Começa a entrada de coordenada X, ou (no modo Entrada de dimensões) o campo largura/altura |
| `,` | Bloqueia X e move para entrada Y |
| `D` | Após o primeiro canto, ativa a Entrada de dimensões; pressione novamente para desativá-la |
| `Enter` / `Espaço` | Confirma a coordenada, largura ou altura digitada |
| `Escape` | Cancela |

Os lados são sempre horizontais e verticais — não há travamento de ângulo para o comando retângulo.

## Edição com grips — remodelando após a criação

Um retângulo selecionado mostra grips em cada vértice e no ponto médio de cada lado:

| Grip | Posição | O que faz |
|------|---------|----------|
| **Canto** | Cada um dos 4 vértices | Arraste para mover esse vértice; os dois lados adjacentes se esticam para seguir — o canto oposto permanece fixo |
| **Ponto médio do lado** | Centro de cada um dos 4 lados | Arraste para transladar ambos os endpoints desse lado juntos, mantendo comprimento e ângulo do lado |

Arrastar um grip de canto transforma o retângulo em um quadrilátero não retangular. Para redimensionar um retângulo mantendo-o retangular, arraste o ponto médio de um lado em linha reta para fora, ou use [Stretch](../stretch/).

## Selecionando retângulos

Como o retângulo é uma polilinha, a seleção funciona da mesma forma:

| Método | Comportamento |
|--------|--------------|
| **Clique** | Seleciona se o clique cair em qualquer um dos quatro lados |
| **Arrastar direita** (estrita) | Os quatro vértices devem estar dentro da caixa de seleção |
| **Arrastar esquerda** (cruzada) | Qualquer lado que cruze a borda da caixa seleciona o retângulo inteiro |

## Comandos de edição suportados

Todos os comandos de edição de polilinhas se aplicam. Um retângulo é uma polilinha fechada, então o [Trim](../trim/) pode cortá-lo, mas o [Extend](../extend/) não tem ponta para esticar:

| Comando | O que acontece com o retângulo |
|---------|-------------------------------|
| [Move](../move/) | Translada todos os quatro vértices pelo mesmo deslocamento |
| [Copy](../copy/) | Cria um retângulo idêntico em uma nova posição |
| [Rotate](../rotate/) | Rotaciona todos os quatro vértices ao redor do ponto base escolhido |
| [Mirror](../mirror/) | Reflete todos os quatro vértices em relação ao eixo espelho |
| [Scale](../scale/) | Escala todos os quatro vértices uniformemente a partir do ponto base |
| [Offset](../offset/) | Cria um retângulo paralelo (interno ou externo) a uma distância fixa |
| [Trim](../trim/) | Remove um trecho entre duas interseções, deixando uma polilinha aberta |
| [Fillet](../fillet/) | Arredonda um canto com um arco tangente |
| [Chamfer](../chamfer/) | Chanfra um canto |
| [Explode](../explode/) | Decompõe o retângulo em quatro linhas separadas |
| [Delete](../delete/) | Remove o retângulo do desenho |

## Propriedades

Quando um retângulo é selecionado, o painel de propriedades mostra os mesmos campos de qualquer polilinha:

**Gerais**

| Propriedade | Padrão | Significado |
|-------------|--------|-------------|
| Cor | 256 (ByLayer) | Índice de cor ACI |
| Camada | `0` | Atribuição de camada |
| Tipo de linha | ByLayer | Padrão de tipo de linha com nome |
| Escala do tipo de linha | 1 | Fator de escala no padrão de tipo de linha |
| Espessura de linha | ByLayer | Largura do traço na tela e na impressão |

**Geometria**

| Propriedade | Significado |
|-------------|-------------|
| Fechada | `true` para um retângulo recém-desenhado |
| Vértices | Coordenadas dos quatro cantos |

## Rectangle vs Polilinha vs Linha

| | Retângulo | Polilinha | Linha |
|---|-----------|---------|-------|
| Como desenhar | 2 cliques (cantos) | Clique em cada vértice | Clique em cada endpoint |
| Tipo de entidade | `LWPOLYLINE` fechada | `LWPOLYLINE` aberta ou fechada | `LINE` por segmento |
| Lados sempre ortogonais | Sim (na criação) | Não | Não |
| Trim / Extend | Apenas Trim | Trim; Extend quando aberta | Sim |
| Ideal para | Caixas, molduras, áreas retangulares | Contornos e caminhos arbitrários | Segmentos individuais, linhas de construção |

## DXF — entidade LWPOLYLINE

Retângulos são salvos como entidades `LWPOLYLINE` fechadas com quatro vértices. Todas as propriedades — coordenadas dos vértices, cor, camada, tipo de linha, escala do tipo de linha e espessura de linha — fazem round-trip sem perda.

Não existe um tipo `RECTANGLE` dedicado em DXF. Quando um arquivo é reaberto, a forma aparece como uma polilinha fechada de quatro vértices em vez de um retângulo. Qualquer visualizador ou editor DXF que suporte `LWPOLYLINE` o exibirá corretamente.
