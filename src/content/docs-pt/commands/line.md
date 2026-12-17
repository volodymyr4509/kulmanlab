---
title: Comando Line — Desenhar, Encadear, Aparar e Estender Linhas
description: O comando Line desenha segmentos de linha reta individuais que podem ser encadeados ponta a ponta. As cadeias podem ser fechadas ou desfeitas durante o desenho. Round-trip DXF completo como entidades LINE.
keywords: [CAD comando line, desenhar linha reta CAD, encadear segmentos linha, trim linha CAD, estender linha CAD, travamento ângulo CAD, entidade DXF LINE, kulmanlab]
group: shapes
order: 1
---

# Line

O comando `Linha` desenha segmentos de linha reta individuais armazenados como entidades `LINE` separadas no modelo DXF. Após cada segmento o comando permanece ativo e reutiliza o endpoint como um novo ponto de início, então você pode construir caminhos conectados um segmento de cada vez. Diferentemente de uma [Polilinha](../polyline/), linhas encadeadas permanecem entidades independentes — cada uma pode ser aparada, estendida ou excluída sem afetar suas vizinhas.

## Desenhando linhas

1. Digite `Linha` no terminal ou clique no botão **Line** na barra de ferramentas.
2. **Clique no ponto de início**, ou digite `X,Y` e pressione **Enter** para uma coordenada exata.
3. **Clique no ponto final** — o segmento é posicionado e o endpoint vira o próximo ponto de início. A entrada de coordenadas também funciona aqui.
4. Continue clicando (ou digitando) para encadear mais segmentos.
5. Pressione **Enter**, **Espaço** ou **Escape** para parar.

```
  ●──────────●──────────●──────────●
 início   2° clique  3° clique   Enter/Espaço para terminar
            (vira automaticamente o próximo início)
```

Precisa de um único segmento? Pressione **Enter**, **Espaço** ou **Escape** logo após o passo 3.

## Fechar e Desfazer

Durante o encadeamento, o prompt oferece opções entre colchetes; digite a letra correspondente:

- **Desfazer** (`D`), a partir do primeiro segmento, remove a última linha e continua de onde ela começou. É um desfazer de verdade, então `Ctrl+Z` não traz a linha de volta.
- **Fechar** (`F`), a partir do segundo segmento, desenha uma linha de volta ao início da cadeia e encerra o comando.

As letras seguem o idioma da interface.

## Entrada de coordenadas

Em vez de clicar, digite uma posição exata para o ponto de início ou qualquer ponto subsequente:

1. Digite o valor X (dígitos, `.` ou `-`).
2. Pressione `,` — o terminal mostra `[X], [Y{cursor}]`.
3. Digite o valor Y.
4. Pressione **Enter** para posicionar o ponto.

## Travamento de ângulo e entrada de comprimento exato

Enquanto você move o cursor após posicionar um ponto, o comando observa o passo de rastreamento de ângulo definido em **ANGL** na barra de controle (45° por padrão: 0°, 45°, 90°, …; também pode ser 10°, 20°, 30°, 90°, um ângulo personalizado ou desligado). O ângulo **trava** quando:

- o cursor está pelo menos **2 × tamanho do grip** da âncora, **e**
- está dentro de **1 tamanho de grip** de distância perpendicular da direção mais próxima.

Quando travado, a prévia encaixa no eixo e você pode digitar um comprimento exato:

| Tecla | Ação |
|-------|------|
| `0`–`9`, `.` | Adiciona dígito ao valor de comprimento |
| `-` | Comprimento negativo — inverte a direção ao longo do eixo (apenas primeiro caractere) |
| `Backspace` | Exclui o último caractere digitado |
| `Enter` | Posiciona o endpoint na distância digitada |

O valor acumulado é mostrado ao vivo no terminal (ex.: `clique no ponto final ou insira o comprimento: 12.5`). Clique enquanto travado e o clique é projetado no eixo, então o endpoint sempre cai exatamente sobre ele.

Mover de volta próximo ao ponto âncora desengata o travamento.

## Referência de teclado

| Tecla | Ação |
|-------|------|
| `0`–`9`, `.`, `-` | Começa a entrada de coordenada X, ou distância com ângulo travado |
| `,` | Bloqueia X e move para entrada Y |
| `D` | Desfaz o último segmento (a partir do primeiro segmento, sem entrada em andamento) |
| `F` | Fecha a cadeia e sai (a partir do segundo segmento, sem entrada em andamento) |
| `Backspace` | Exclui o último caractere digitado |
| `Enter` | Confirma a coordenada ou comprimento digitado, ou termina a cadeia se nada foi digitado |
| `Espaço` | O mesmo que `Enter` — termina a cadeia, a menos que um comprimento esteja sendo digitado, caso em que confirma esse comprimento |
| `Escape` | Termina a cadeia e sai |

## Edição com grips — esticando endpoints

Uma linha selecionada mostra três grips:

| Grip | Onde | O que faz |
|------|------|----------|
| **Início** | Primeiro endpoint | Arraste para reposicionar — a extremidade permanece fixa |
| **Ponto médio** | Centro da linha | Ativa **Move** para a linha inteira |
| **Fim** | Segundo endpoint | Arraste para reposicionar — o início permanece fixo |

Esticar um endpoint nunca afeta o outro. Isso difere da edição de grips de [Polilinha](../polyline/), onde mover um vértice remodela o caminho inteiro.

## Selecionando linhas

| Método | Comportamento |
|--------|--------------|
| **Clique** | Seleciona a linha se o clique estiver dentro da distância de hit-test do segmento |
| **Arrastar direita** (estrita) | A linha é selecionada apenas se ambos os endpoints caírem dentro da caixa |
| **Arrastar esquerda** (cruzada) | A linha é selecionada se qualquer parte do segmento cruzar a caixa |

## Comandos de edição suportados

Linhas funcionam com [Trim](../trim/), [Extend](../extend/) e todos os comandos de transformação padrão:

| Comando | O que acontece com a linha |
|---------|--------------------------|
| [Move](../move/) | Translada ambos os endpoints pelo mesmo deslocamento |
| [Copy](../copy/) | Cria uma linha idêntica em uma nova posição |
| [Rotate](../rotate/) | Rotaciona ambos os endpoints ao redor do ponto base escolhido |
| [Mirror](../mirror/) | Reflete ambos os endpoints em relação ao eixo espelho |
| [Scale](../scale/) | Escala ambos os endpoints uniformemente a partir do ponto base |
| [Offset](../offset/) | Cria uma linha paralela a distância perpendicular fixa |
| [Trim](../trim/) | Corta a linha nas interseções |
| [Extend](../extend/) | Estica o endpoint mais próximo até atingir um limite |
| [Fillet](../fillet/) | Une a linha a outro objeto com um arco tangente ou um canto vivo |
| [Chamfer](../chamfer/) | Chanfra o canto com outra linha ou polilinha |
| [Delete](../delete/) | Remove a linha do desenho |

## Propriedades

Quando uma linha é selecionada o painel de propriedades mostra todos os campos que o registro DXF `LINE` contém:

**Geral**

| Propriedade | Padrão | Significado |
|-------------|--------|------------|
| Cor | 256 (ByLayer) | Índice de cor ACI |
| Camada | `0` | Atribuição de camada |
| Tipo de linha | ByLayer | Padrão de tipo de linha nomeado |
| Escala do tipo de linha | 1 | Fator de escala no padrão de tipo de linha |
| Espessura de linha | ByLayer | Largura do traço na tela e na impressão |

**Geometria**

| Propriedade | Significado |
|-------------|------------|
| Início X / Início Y | Coordenadas do primeiro endpoint |
| Fim X / Fim Y | Coordenadas do segundo endpoint |

Todos os campos são editáveis diretamente no painel sem executar novamente o comando.

## Linha vs Polilinha — qual usar

| | Linha | Polilinha |
|---|-------|-----------|
| Contagem de entidades | Uma `LINE` por segmento | Uma `LWPOLYLINE` para todo o caminho |
| Trim / Extend | Sim | Sim |
| Forma fechada | Não | Sim (flag de fechamento) |
| Edição com grips | Estique endpoints individuais | Mova qualquer vértice ao longo do caminho |
| Ideal para | Linhas de construção, segmentos únicos, geometria a aparar | Contornos, perfis, formas a manter inteiras |

## DXF — entidade LINE

Linhas são salvas como entidades `LINE` no arquivo DXF. Cada propriedade — coordenadas início/fim, cor, camada, tipo de linha, escala do tipo de linha e espessura de linha — faz round-trip sem perda. Quando você abre um DXF que contém entidades `LINE` elas se tornam objetos `Line` totalmente editáveis no editor.
