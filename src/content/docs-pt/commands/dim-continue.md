---
title: Dimension Continue — Encadear Cotas a partir de Linha Base
description: O comando Dimension Continue estende uma cadeia de cotas a partir da segunda linha de extensão da última cota posicionada. Herda automaticamente o ângulo, deslocamento, tamanho de setas e altura do texto da cota base. Funciona tanto com bases lineares quanto alinhadas.
keywords: [CAD cota contínua, dimcontinue, cotas encadeadas CAD, cota de referência, série de cotas contínuas, kulmanlab]
group: markup
order: 6
---

# Dimension Continue

O comando `DimensionContinue` (alias `dco`) encadeia novas cotas a partir da **segunda linha de extensão** de uma cota existente. Cada novo segmento é posicionado ao longo do mesmo eixo de medição e no mesmo deslocamento de linha de cota que a base. Pontas de seta, tamanhos, comprimentos de linhas de extensão, precisão e formato de unidades são copiados automaticamente da base; fonte, negrito, itálico, moldura e afastamento do texto não.

## Como ficam as cotas encadeadas

```
  |←— 3.00 —→|←— 2.50 —→|←— 4.00 —→|
  |           |           |           |
  ●           ●           ●           ●
  p1        p2 (base    p3           p4
           ext2 → novo início)
```

Cada retângulo é uma entidade `DIMENSION` separada. Compartilham a mesma posição da linha de cota e direção de medição.

## Iniciar uma cadeia

1. Digite `DimensionContinue` (ou `dco`) no terminal ou clique no botão **Dimension Continue** na barra de ferramentas.
2. **A base é escolhida para você** — a última cota linear ou alinhada do desenho, sem clique.
3. **Somente se o desenho não tiver nenhuma** é pedido que você clique numa cota base — posicione primeiro uma cota linear ou alinhada.
4. **Clique no próximo ponto de extensão** — uma pré-visualização mostra a nova cota enquanto você move o cursor. Ou digite `X,Y` e pressione **Enter** para uma coordenada exata.
5. Continue clicando (ou digitando) para estender a cadeia. Cada cota posicionada torna-se automaticamente a nova base.
6. Pressione **Enter**, **Espaço**, ou **Escape** para terminar a cadeia.

## O que é herdado da cota base

| Propriedade | Herdada da base |
|-------------|----------------|
| Direção de medição / ângulo | Sim — bloqueada para toda a cadeia |
| Deslocamento da linha de cota | Sim |
| Tamanho das setas | Sim |
| Altura do texto | Sim — a altura do estilo da base, não uma alterada nela depois |
| Deslocamento e extensão das linhas de extensão | Sim |
| Alinhamento do texto | Sim |
| Pontas de seta | Sim |
| Precisão e formato de unidades | Sim |
| Fonte, negrito, itálico | Não — texto padrão simples |
| Moldura e afastamento do texto | Não — sem moldura, afastamento padrão |
| Cor, tipo de linha, espessura de linha | Sim |
| Camada | Não — usa a camada atual |

## Bloqueio da direção de medição

A direção de medição da cadeia é **fixada no ângulo da cota base**:

- Base linear (H) → todas as continuações medem distância horizontal (Δ X).
- Base linear (V) → todas as continuações medem distância vertical (Δ Y).
- Base alinhada em qualquer ângulo → todas as continuações medem ao longo desse mesmo ângulo.

Você não pode mudar a direção no meio da cadeia. Inicie uma nova [Dimension Linear](../dim-linear/) ou [Dimension Aligned](../dim-aligned/) para cotar numa direção diferente.

## Referência de teclado

| Tecla | Ação |
|-------|------|
| `0`–`9`, `.`, `-` | Inicia entrada de coordenada X |
| `,` | Bloqueia X e passa para entrada Y |
| `Backspace` | Apaga o último caractere digitado |
| `Enter` | Confirma coordenada digitada, ou termina a cadeia se não houver entrada em andamento |
| `Espaço` / `Escape` | Termina a cadeia |

## Dimension Continue vs começar do zero

| | Dimension Continue | Dimension Linear / Aligned |
|---|-------------------|--------------------------|
| Ponto de partida | Fixo no ext2 da última base | Clique em qualquer lugar |
| Ângulo | Bloqueado na base | Livre |
| Deslocamento | Herdado da base | Definido pelo cursor ou digitado |
| Estilo | Em grande parte herdado da base | Estilo atual |
| Ideal para | Medições cumulativas ao longo de uma fila | Primeira cota ou mudança de direção |

## Editar etiquetas após o posicionamento — simple mode

**Duplo clique** em qualquer cota da cadeia para abrir o editor de texto em **simple** mode. Cada segmento é independente e pode ser editado individualmente.

| Feature | Comportamento |
|---------|--------------|
| Bold / Italic / Font / Height | Aplica-se à **etiqueta inteira** de uma vez |
| Formatação por caractere | Não suportada |
| `Enter` | Confirma o valor e fecha o editor |
| Multi-linha | Não suportado |

Consulte [Editor de Texto — simple mode](../../interface/text-editor/#simple-mode) para a referência completa.

## DXF — entidades DIMENSION

Cada segmento da cadeia é armazenado como uma entidade `DIMENSION` independente no arquivo DXF. Elas não são vinculadas no arquivo — compartilham propriedades porque foram criadas a partir da mesma base, mas cada uma pode ser editada individualmente após o posicionamento.


## Estilo de cota

A primeira cota de uma cadeia normalmente copia o [estilo de cota](../dimension-style/) atual. Cada continuação copia então as propriedades listadas acima da cota base, e não do estilo atual, mesmo se o estilo atual mudar.
