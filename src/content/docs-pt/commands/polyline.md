---
title: Polyline — Caminho com Múltiplos Segmentos como Entidade Única
description: O comando Polyline desenha qualquer número de segmentos conectados armazenados como uma única entidade LWPOLYLINE. Grips de vértice e ponto médio de segmento permitem remodelar qualquer parte do caminho após a criação. Suporta offset, trim e extend.
keywords: [CAD comando polyline, desenhar polilinha CAD, caminho multi-segmento CAD, LWPOLYLINE DXF, remodelar polilinha, grip vértice CAD, offset polilinha, kulmanlab]
group: shapes
order: 2
---

# Polyline

O comando `Polilinha` desenha um caminho conectado de qualquer número de segmentos retos ou de arco, todos armazenados como uma única entidade `LWPOLYLINE`. Como o caminho inteiro é um único objeto, selecioná-lo seleciona cada segmento de uma vez — mova, gire ou escale toda a forma em uma única operação. Esta é a distinção fundamental das [Linhas](../line/) encadeadas, onde cada segmento é uma entidade independente.

Polilinhas também podem ser **fechadas**: o comando [Retângulo](../rectangle/) usa a mesma entidade `LWPOLYLINE` com um flag de fechamento definido.

## Desenhando uma polilinha

1. Digite `Polilinha` no terminal ou clique no botão **Polyline** na barra de ferramentas.
2. **Clique no primeiro ponto**, ou digite `X,Y` e pressione **Enter** para uma coordenada exata.
3. **Clique em cada ponto subsequente** — cada clique adiciona um segmento. A entrada de coordenadas funciona em cada etapa.
4. Pressione **Enter** ou **Espaço** para terminar (requer pelo menos 2 pontos posicionados).

```
  ●──────●
  1°    2°
          \
           \  segmento 3 (em andamento — cursor aqui)
            ●  ← clique para adicionar, Enter/Espaço para terminar
```

Pressionar **Escape** a qualquer momento descarta todos os pontos posicionados e sai do comando.

## Fechar e Desfazer

- **Desfazer** (`D`), a partir do primeiro segmento, retira o último segmento e continua do vértice anterior.
- **Fechar** (`F`), a partir do segundo segmento, traça mais um segmento de volta ao primeiro vértice e finaliza uma polilinha fechada. No modo Arc, o segmento de fechamento é um arco tangente ao último.

As letras seguem o idioma da interface.

## Desenhando um segmento de arco

Pressione **A** a qualquer momento após o primeiro vértice para alternar o modo Arc — o mesmo padrão de opção inline que a opção Copy do Rotate usa. O prompt mostra o estado atual como `[Arco=ativado]` / `[Arco=desativado]`; pressionar **A** novamente o reverte, para que segmentos retos e de arco possam ser livremente misturados em uma polilinha.

```
  ●──────●
  1°    2°  ← pressione A: [Arco=ativado]
          ╲
           ╲   segmento de arco (em andamento)
            ●  ← clique para adicionar
```

Com o modo Arc ativado, cada novo segmento é um arco de continuação tangencial — começa tangente ao que veio logo antes (a direção do segmento de linha anterior, ou a tangente final do arco anterior); o primeiríssimo segmento aponta para leste por padrão, por não ter nada a que ser tangente.

Voltar para `[Arco=desativado]` retoma os segmentos retos a partir de onde o último vértice ficou, e você pode alternar de novo para outro arco — não há limite de trocas dentro de uma mesma polilinha.

## Entrada de coordenadas

Em vez de clicar, digite uma posição exata para qualquer vértice:

1. Digite o valor X.
2. Pressione `,` — o terminal mostra `[X], [Y{cursor}]`.
3. Digite o valor Y.
4. Pressione **Enter** para posicionar o vértice.

## Travamento de ângulo e comprimento exato do segmento

A mesma lógica de travamento de ângulo do comando [Linha](../line/) se aplica entre dois pontos consecutivos. Quando travado em um eixo:

| Tecla | Ação |
|-------|------|
| `0`–`9`, `.` | Adiciona dígito ao comprimento do segmento |
| `-` | Comprimento negativo — inverte a direção ao longo do eixo (apenas primeiro caractere) |
| `Backspace` | Exclui o último caractere digitado |
| `Enter` | Posiciona o próximo ponto na distância digitada |

O comprimento acumulado atual aparece no prompt do terminal em tempo real. Clicar enquanto travado projeta no eixo para que o novo vértice fique exatamente nele.

## Referência de teclado

| Tecla | Ação |
|-------|------|
| `0`–`9`, `.`, `-` | Começa a entrada de coordenada X, ou comprimento do segmento com ângulo travado |
| `,` | Bloqueia X e move para entrada Y |
| `A` | Alterna o modo Arc para o próximo segmento (após o primeiro vértice, sem entrada em andamento) |
| `D` | Desfaz o último segmento (a partir do primeiro segmento, sem entrada em andamento) |
| `F` | Fecha a polilinha e termina (a partir do segundo segmento, sem entrada em andamento) |
| `Backspace` | Exclui o último caractere digitado |
| `Enter` | Confirma a coordenada ou comprimento digitado, ou termina a polilinha se nada digitado e ≥ 2 pontos existem |
| `Espaço` | Termina a polilinha (igual a Enter quando nenhuma entrada está em andamento) |
| `Escape` | Descarta todos os pontos e sai |

## Edição com grips — vértices e pontos médios de segmentos

Uma polilinha selecionada mostra dois tipos de grips:

| Grip | Posição | O que faz |
|------|---------|----------|
| **Vértice** | Em cada ponto posicionado | Arraste para reposicionar esse vértice; todos os segmentos conectados se esticam para seguir |
| **Ponto médio do segmento** | Centro de cada segmento | Num segmento reto, arraste para transladar **ambos** os endpoints juntos, mantendo comprimento e ângulo intactos; num segmento de arco, arraste para curvá-lo |

O grip de ponto médio do segmento permite deslizar um segmento reto individual lateralmente sem alterar seu comprimento. Em uma [Linha](../line/), o grip de ponto médio ativa o comando Move para toda a entidade.

Num **segmento de arco**, arrastar qualquer um dos vértices das pontas remodela o arco, mantendo constante seu bulge (ângulo incluído) e reajustando-o pela nova posição. Arrastar o grip de ponto médio curva o arco: os dois vértices das pontas ficam no lugar e o arco passa pelo ponto arrastado.

Não há um grip "mover toda a polilinha". Para mover todo o caminho use o comando [Move](../move/).

## Selecionando polilinhas

| Método | Comportamento |
|--------|--------------|
| **Clique** | Seleciona a polilinha se o clique cair dentro da distância de hit-test de qualquer segmento |
| **Arrastar direita** (estrita) | O caminho inteiro, arcos incluídos, deve estar dentro da caixa |
| **Arrastar esquerda** (cruzada) | Qualquer segmento que toque a borda da caixa seleciona toda a polilinha |

Como uma polilinha é uma entidade, uma seleção cruzada que toca qualquer segmento seleciona todos os segmentos.

## Comandos de edição suportados

Polilinhas suportam toda transformação geral, além de offset, trim, extend, fillet e chamfer (no chamfer, apenas segmentos retos contam):

| Comando | O que acontece com a polilinha |
|---------|-------------------------------|
| [Move](../move/) | Translada todos os vértices pelo mesmo deslocamento |
| [Copy](../copy/) | Cria uma polilinha idêntica em uma nova posição |
| [Rotate](../rotate/) | Rotaciona todos os vértices ao redor do ponto base escolhido |
| [Mirror](../mirror/) | Reflete todos os vértices em relação ao eixo espelho |
| [Scale](../scale/) | Escala todos os vértices uniformemente a partir do ponto base |
| [Offset](../offset/) | Cria uma polilinha paralela a uma distância perpendicular fixa |
| [Trim](../trim/) | Remove a parte entre duas interseções, em segmentos retos ou de arco igualmente |
| [Extend](../extend/) | Estende o primeiro ou último segmento até o próximo limite |
| [Fillet](../fillet/) | Arredonda um canto entre dois segmentos **adjacentes**, retos ou de arco, com um arco tangente inserido na polilinha como um novo segmento de bulge |
| [Chamfer](../chamfer/) | Chanfra um canto entre dois segmentos retos adjacentes |
| [Explode](../explode/) | Decompõe a polilinha em entidades de linha e arco independentes, uma por segmento |
| [Delete](../delete/) | Remove a polilinha do desenho |

Filetar um segmento de uma polilinha contra algo diferente do seu próprio segmento vizinho não permanece uma simples edição no local — veja [Fillet](../fillet/) para o resultado (fusão em uma única nova polilinha, ligada pelo arco de filete).

## Propriedades

Quando uma polilinha é selecionada, o painel de propriedades mostra:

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
| Fechada | Se o último vértice se liga de volta ao primeiro |
| Vértices | Lista de coordenadas de todos os vértices |

## Polyline vs Linha — quando usar qual

| | Polilinha | Linha |
|---|---------|-------|
| Contagem de entidades | Uma `LWPOLYLINE` para todo o caminho | Uma `LINE` por segmento |
| Forma fechada | Sim (flag de fechamento) | Não |
| Segmentos de arco | Sim, por segmento via a opção `Arc` | Não — um segmento curvo precisa de uma entidade [Arc](../arc/) separada |
| Trim / Extend | Sim | Sim — segmento por segmento |
| Grip ponto médio do segmento | Translada o segmento inteiro | Ativa Move para a entidade |
| Ideal para | Contornos, perfis, formas a manter inteiras | Linhas de construção, geometria a recortar |

## DXF — entidade LWPOLYLINE

Polilinhas são salvas como entidades `LWPOLYLINE` no arquivo DXF. Todas as propriedades — coordenadas dos vértices, flag de fechamento, cor, camada, tipo de linha, escala do tipo de linha e espessura de linha — fazem round-trip sem perda. Retângulos desenhados com o comando [Retângulo](../rectangle/) também são salvos como `LWPOLYLINE` (fechado, quatro vértices) e são indistinguíveis no nível DXF.

Cada vértice também leva um **bulge** (código de grupo DXF 42) — 0 para um segmento reto até o próximo vértice, ou o valor com sinal da tangente de um quarto do ângulo para um curvo (bulge positivo varre no sentido anti-horário, negativo no horário). Os bulges vão e voltam sem perda, então uma polilinha com segmentos de arco importada do DXF de outra aplicação CAD é desenhada, selecionada, editada por grips, aparada, estendida e hachurada exatamente como uma desenhada aqui com a opção Arc.

Entidades `LWPOLYLINE` de qualquer aplicação compatível com DXF (LibreCAD, FreeCAD, etc.) são lidas no editor como polilinhas totalmente editáveis.
