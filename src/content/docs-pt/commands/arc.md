---
title: Arc — Desenhar Arcos de Três Pontos pelo Método da Circunferência
description: O comando Arc desenha um arco circular por três pontos, ou de outras nove formas a partir de início, centro, fim, ângulo, comprimento, direção ou raio. Os grips de início e fim permitem arrastar os pontos finais para um novo ângulo e raio. Compatibilidade DXF completa como entidades ARC.
keywords: [comando arc CAD, arco de três pontos CAD, arco circunferência, desenhar arco CAD, entidade ARC DXF, edição grip arco, kulmanlab]
group: shapes
order: 5
---

# Arc

Por padrão, o comando `Arco` desenha um arco circular através de três pontos que você clica. Esse arco é calculado como a circunferência única que passa pelos três pontos — sem necessidade de especificar centro ou raio diretamente. O arco vai do primeiro clique ao terceiro clique, passando pelo segundo.

## Desenhar um arco

1. Digite `Arco` no terminal ou clique no botão **Arc** na barra de ferramentas.
2. **Clique no primeiro ponto** — uma extremidade do arco. Ou digite `X,Y` e pressione **Enter** para uma coordenada exata.
3. **Clique no segundo ponto** — um ponto pelo qual o arco deve passar (controla curvatura e direção). A entrada de coordenadas também funciona aqui.
4. **Clique no terceiro ponto** — a outra extremidade do arco. O arco é posicionado e o comando termina. A entrada de coordenadas também funciona aqui.

```
           ● (2º clique — ponto médio na curva)
          / \
         /   \
        ●     ●
     1º         3º
```

Uma pré-visualização em linha conecta os dois primeiros cliques enquanto você posiciona o terceiro. A partir do segundo clique uma pré-visualização ao vivo do arco acompanha o cursor.

> **Pontos colineares**: se os três pontos estiverem numa linha reta o arco não pode ser calculado, nenhuma entidade é posicionada e o comando termina. Execute `arc` de novo com o segundo ponto fora da linha.

## Outras formas de desenhar um arco

A seta no botão **Arc** (ou manter o botão pressionado) lista todas as formas, cada uma com um ícone: 3 pontos; Início, centro, fim / ângulo / comprimento; Início, fim, ângulo / direção / raio; e Centro, início, fim / ângulo / comprimento. Escolher uma inicia um arco dessa forma, e o botão passa a mostrá-la. O comando começa da forma como o último arco foi desenhado, até a página ser recarregada.

Três pontos é o padrão. Em alguns prompts o terminal mostra opções entre colchetes, como `[Centro=desativado]` — digite a letra da opção para ativá-la (`[Centro=ativado]`) e de novo para desativá-la. Combinadas, desenham o arco de mais seis formas:

| Método | Ativar | Último passo |
|---|---|---|
| Start, Center, End | `C` | ponto final |
| Start, Center, Angle | `C`, `A` | ângulo |
| Start, Center, Length | `C`, `C` | comprimento da corda |
| Start, End, Angle | `F` | ângulo |
| Start, End, Direction | `F`, `D` | direção da tangente |
| Start, End, Radius | `F`, `R` | raio |

- No último passo de cada método exceto Start, Center, End, digite um número e pressione **Enter** ou **Space**, ou mova o cursor e clique — o cursor é lido como esse número (uma direção para um ângulo ou direção da tangente, uma distância para um comprimento de corda ou raio).
- Um ângulo positivo vai no sentido anti-horário a partir do início, um negativo no sentido horário. Um ângulo de 0° ou voltas inteiras não forma arco e o terminal avisa.
- Um comprimento de corda ou raio positivo toma o caminho curto, um negativo o longo. Uma corda maior que o diâmetro ou um raio menor que metade da corda é recusado e o terminal indica o limite.
- Start, Center, End usa apenas a direção do ponto final a partir do centro: o arco vai no sentido anti-horário do início até onde essa direção encontra a circunferência. A direção da tangente é o rumo, em graus a partir do eixo X, com que o arco sai do seu início.
- Para escolher o centro antes do ponto inicial, digite `C` no primeiríssimo prompt.

## Entrada de coordenadas

Em qualquer um dos três passos você pode digitar uma posição exata em vez de clicar:

1. Digite o valor X.
2. Pressione `,` — o terminal mostra `[X], [Y{cursor}]`.
3. Digite o valor Y.
4. Pressione **Enter** para posicionar o ponto.

## Referência de teclado

| Tecla | Ação |
|-------|------|
| `0`–`9`, `.`, `-` | Inicia entrada de coordenada X, ou digita o número num último passo que o aceite |
| `,` | Bloqueia X e passa para entrada Y |
| `Backspace` | Apaga o último caractere digitado |
| `Enter` / `Espaço` | Confirma a coordenada ou o número digitado |
| `C` `F` `A` `C` `D` `R` | Ativar ou desativar uma opção: `C` Center, `F` End, `A` Angle, `C` Length, `D` Direction, `R` Radius |
| `Escape` | Descarta todos os pontos posicionados e sai |

## Edição com grips — ajuste de pontos finais e raio

Um arco selecionado expõe três grips:

| Grip | Posição | Função |
|------|---------|--------|
| **Centro** | Centro geométrico da circunferência | Move o arco inteiro; raio e ângulos inalterados |
| **Início** | Ponto final no ângulo inicial | Arraste para definir um novo ângulo inicial e raio |
| **Fim** | Ponto final no ângulo final | Arraste para definir um novo ângulo final e raio |

Arrastar um grip de início ou fim reposiciona-o no local de arraste e recalcula o ângulo e o raio a partir dessa nova posição em relação ao centro. O centro e o ângulo da extremidade oposta permanecem iguais, portanto o ponto final oposto move-se para dentro ou para fora com o novo raio.

## Selecionar arcos

| Método | Comportamento |
|--------|--------------|
| **Clique** | Seleciona se o clique estiver próximo da curva do arco (não da corda) |
| **Arrastar à direita** (estrito) | Pontos de amostra distribuídos ao longo do arco devem estar todos dentro do retângulo |
| **Arrastar à esquerda** (cruzamento) | Qualquer parte do arco que caia dentro do retângulo ou o cruze seleciona-o |

## Comandos de edição suportados

| Comando | Efeito no arco |
|---------|---------------|
| [Move](../move/) | Translada o centro; raio e ângulos inalterados |
| [Copy](../copy/) | Cria um arco idêntico numa nova posição |
| [Rotate](../rotate/) | Roda o centro e desloca os ângulos de início/fim pela quantidade de rotação |
| [Mirror](../mirror/) | Reflete o centro e inverte os ângulos de início/fim em relação ao eixo especular |
| [Scale](../scale/) | Escala a posição do centro e multiplica o raio pelo fator de escala |
| [Offset](../offset/) | Cria um arco concêntrico a raio maior ou menor, mesmo intervalo angular |
| [Trim](../trim/) | Corta parte do arco nas interseções |
| [Extend](../extend/) | Prolonga uma extremidade ao longo do seu círculo até um limite |
| [Fillet](../fillet/) | Une o arco a outro objeto com um arco tangente |
| [Delete](../delete/) | Remove o arco |

## Propriedades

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
| Centro X / Centro Y | Centro da circunferência |
| Raio | Raio da circunferência |
| Ângulo inicial | Ângulo em graus onde o arco começa (medido a partir do eixo X positivo) |
| Ângulo final | Ângulo em graus onde o arco termina |

## Arc vs Circle — quando usar cada um

| | Arc | Circle |
|---|-----|--------|
| Extensão | Parcial — do primeiro ao terceiro clique | 360° completo |
| Método de entrada | Três pontos na curva | Centro + raio (clique ou digitação) |
| Entrada digitada | X,Y para pontos; ângulo, comprimento da corda, raio ou direção em algumas formas | Raio ou diâmetro |
| Redimensionar após posicionamento | Arrastar grips de início/fim | Arrastar qualquer grip cardinal |
| Ideal para | Chanfros, cantos arredondados, percursos em curva | Furos completos, elementos redondos |

## DXF — entidade ARC

Os arcos são salvos como entidades `ARC` no arquivo DXF, armazenando coordenadas do centro, raio, ângulo inicial e ângulo final. Todas as propriedades — incluindo cor, camada, tipo de linha, escala do tipo de linha e espessura de linha — são mantidas sem perda. Qualquer aplicação compatível com DXF (LibreCAD, FreeCAD, etc.) os lê como arcos padrão.
