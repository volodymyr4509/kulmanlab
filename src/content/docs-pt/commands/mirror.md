---
title: Comando Mirror — Espelhar Entidades em relação a um Eixo
description: O comando Mirror espelha as entidades selecionadas em relação a um eixo definido por dois cliques. Por padrão, os originais são mantidos e cópias espelhadas são adicionadas. O eixo pode ter qualquer ângulo e trava no passo de rastreamento de ângulo.
keywords: [CAD comando mirror, espelhar entidades CAD, simetria mirror CAD, inverter objetos CAD, eixo espelho CAD, kulmanlab]
group: edit
order: 4
---

# Mirror

O comando `Espelhar` reflete as entidades selecionadas em relação a um eixo de dois pontos. Por padrão, mantém os originais e adiciona cópias espelhadas; com **Cópia** desativada, inverte os objetos selecionados no próprio lugar.

## Duas formas de iniciar

**Pré-selecionar, depois espelhar** — selecione entidades primeiro, depois ative:

1. Selecione uma ou mais entidades no canvas.
2. Digite `Espelhar` no terminal ou clique no botão **Mirror** na barra de ferramentas.
3. **Clique no primeiro ponto** do eixo de espelhamento, ou digite `X,Y` e pressione **Enter** para uma coordenada exata.
4. **Clique no segundo ponto** — as cópias espelhadas são posicionadas e o comando encerra. A entrada de coordenadas também funciona aqui.

**Ativar, depois selecionar** — inicie o comando sem nada selecionado:

1. Digite `Espelhar` ou clique no botão da barra de ferramentas.
2. **Selecione os objetos** — clique para alternar, ou arraste para selecionar por área.
3. Pressione **Enter** ou **Espaço** para confirmar a seleção.
4. **Clique no primeiro ponto**, depois **clique no segundo ponto** do eixo de espelhamento (entrada de coordenadas disponível em ambas as etapas).

```
  Original:         Eixo de espelhamento:    Resultado:
                    |
  [entidade A]  →  |    →    [entidade A] + [A espelhada]
                    |
```

Uma prévia ao vivo das cópias espelhadas segue o cursor enquanto você posiciona o segundo ponto do eixo.

## Opção Cópia

Os dois prompts do eixo mostram `[Cópia=ativado]`. Digite `C` para alternar: com `false`, os originais são substituídos por suas imagens espelhadas em vez de mantidos. O Mirror começa sempre com Cópia ativada. A letra segue o idioma da interface.

## Eixo de espelhamento

O eixo é uma linha infinita através dos dois pontos clicados. Pode ter qualquer ângulo:

- Mova o cursor próximo a uma **direção de rastreamento de ângulo** (passos de 45° por padrão) e o eixo trava nesse ângulo — útil para reflexões horizontais, verticais ou diagonais limpas.
- Clique longe da zona de encaixe para um eixo de ângulo livre.

## Entrada de coordenadas

Em qualquer etapa de ponto do eixo, digite uma posição exata em vez de clicar:

1. Digite o valor X.
2. Pressione `,` — o terminal mostra `[X], [Y{cursor}]`.
3. Digite o valor Y.
4. Pressione **Enter** para confirmar.

## Referência de teclado

| Tecla | Ação |
|-------|------|
| `Enter` / `Espaço` | Confirma a seleção |
| `0`–`9`, `.`, `-` | Começa a entrada de coordenada X |
| `,` | Bloqueia X e move para entrada Y |
| `Backspace` | Exclui o último caractere digitado |
| `Enter` | Confirma a coordenada digitada |
| `C` | Ativa ou desativa Cópia (prompts do eixo) |
| `Escape` | Cancela e reinicia |

## Seleção durante o comando

| Método | Comportamento |
|--------|--------------|
| **Clique** | Alterna a entidade sob o cursor |
| **Arrastar direita** (estrita) | Adiciona entidades completamente dentro da caixa |
| **Arrastar esquerda** (cruzada) | Adiciona entidades que intersectam a caixa |
| **Enter** / **Espaço** | Confirma a seleção |

## O que é espelhado

Todos os tipos de entidade são suportados. A geometria é refletida em relação ao eixo matematicamente:

| Entidade | O que muda |
|----------|-----------|
| Linha | Ambos os endpoints refletidos |
| Círculo | Centro refletido; raio inalterado |
| Arco | Centro refletido; ângulos de início e fim recalculados em relação ao eixo |
| Elipse | Centro refletido; direção do eixo maior invertida em relação ao eixo |
| Polilinha / Retângulo | Cada vértice refletido |
| Texto | Ponto de ancoragem refletido; a string de texto **não** é invertida |
| Spline | Todos os vértices de controle / pontos de ajuste refletidos |
| Referência de bloco | Refletida como um todo, portanto o texto desenhado pelo bloco lê-se invertido; o texto dos atributos continua legível |

## Mirror vs Copiar

| | Mirror | Copiar |
|---|--------|--------|
| Originais | Mantidos, a menos que Cópia esteja desativada | Sempre mantidos |
| Posição da nova entidade | Refletida em relação a um eixo | Deslocada por um vetor de deslocamento |
| Ideal para | Designs simétricos, elementos bilaterais | Geometria repetida em qualquer direção |
