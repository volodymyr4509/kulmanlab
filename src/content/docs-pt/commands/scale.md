---
title: Scale — Redimensionar Entidades em torno de um Ponto Base
description: O comando Scale redimensiona as entidades selecionadas uniformemente por um fator em torno de um ponto base fixo. Digite o fator ou defina-o movendo o cursor, com prévia ao vivo. Um fator maior que 1 amplia; menor que 1 reduz. Todos os tipos de entidade são suportados.
keywords: [CAD comando scale, redimensionar entidades CAD, escalar objetos CAD, escala uniforme CAD, fator escala CAD, ampliar reduzir CAD, kulmanlab]
group: edit
order: 5
---

# Scale

O comando `Escalar` redimensiona as entidades selecionadas uniformemente em torno de um ponto base. Todas as distâncias do ponto base são multiplicadas pelo fator de escala — um fator de `2` dobra todas as dimensões, `0.5` as reduz à metade. Você pode digitar o fator ou defini-lo com o cursor.

## Duas formas de iniciar

**Pré-selecionar, depois escalar** — selecione entidades primeiro, depois ative:

1. Selecione uma ou mais entidades no canvas.
2. Digite `Escalar` no terminal ou clique no botão **Scale** na barra de ferramentas.
3. **Clique no ponto base** — o ponto fixo que não se move durante o dimensionamento. Ou digite `X,Y` e pressione **Enter** para uma coordenada exata.
4. **Mova o cursor e clique** para definir o fator, ou **digite-o** e pressione **Enter**.

**Ativar, depois selecionar** — inicie o comando sem nada selecionado:

1. Digite `Escalar` ou clique no botão da barra de ferramentas.
2. **Selecione os objetos** — clique para alternar, ou arraste para selecionar por área.
3. Pressione **Enter** ou **Espaço** para confirmar a seleção.
4. **Clique no ponto base** (entrada de coordenadas disponível), depois arraste ou digite o fator.

```
  Base ●                Base ●
        [entidade]  →         [entidade maior]
  fator = 2 → as distâncias de ● são dobradas
```

## Digitando o fator de escala

Após o ponto base ser posicionado o terminal mostra `Digite o fator de escala ou [Cópia=desativado]:` e aguarda entrada do teclado:

| Tecla | Ação |
|-------|------|
| `0`–`9`, `.` | Adiciona dígito ao fator |
| `Backspace` | Exclui o último caractere digitado |
| `C` | Ativa ou desativa Cópia |
| `Enter` / `Espaço` | Aplica a escala no fator digitado |

O fator deve ser um número positivo; um sinal de menos é ignorado. Valores comuns:

| Fator | Efeito |
|-------|--------|
| `2` | Dobra todas as dimensões |
| `0.5` | Reduz todas as dimensões à metade |
| `1.5` | Aumenta em 50% |

A seleção é mostrada em prévia no novo tamanho enquanto você move o cursor ou digita. Ao arrastar, o fator é 1 quando o cursor está a uma distância do ponto base igual à metade do lado maior da seleção, e 2 ao dobro dessa distância, e o prompt o mostra.

## Opção Cópia

No prompt do fator, digite `C` para mudar `[Cópia=desativado]` para `[Cópia=ativado]`: os objetos escalados são adicionados como cópias e os originais ficam como estão. Cada Scale começa com Cópia desativada.

## Referência de teclado

| Tecla | Ação |
|-------|------|
| `Enter` / `Espaço` | Confirma a seleção |
| `0`–`9`, `.`, `-` | Começa entrada de coordenada X (fase ponto base) |
| `0`–`9`, `.` | Digita o fator de escala (fase fator) |
| `,` | Bloqueia X e move para entrada Y (fase ponto base) |
| `C` | Ativa ou desativa Cópia (fase fator) |
| `Backspace` | Exclui o último caractere digitado |
| `Enter` | Confirma coordenada ou aplica a escala |
| `Escape` | Cancela e reinicia |

## Seleção durante o comando

| Método | Comportamento |
|--------|--------------|
| **Clique** | Alterna a entidade sob o cursor |
| **Arrastar direita** (estrita) | Adiciona entidades completamente dentro da caixa |
| **Arrastar esquerda** (cruzada) | Adiciona entidades que intersectam a caixa |
| **Enter** / **Espaço** | Confirma a seleção |

## O que é escalado

Todos os tipos de entidade são suportados. Cada entidade escala sua geometria relativa ao ponto base:

| Entidade | O que muda |
|----------|-----------|
| Linha | Ambos os endpoints escalados a partir do ponto base |
| Círculo | Centro escalado a partir do ponto base; raio multiplicado pelo fator |
| Arco | Centro escalado; raio multiplicado pelo fator; ângulos inalterados |
| Elipse | Centro escalado; ambos os comprimentos dos semi-eixos multiplicados pelo fator |
| Polilinha / Retângulo | Cada vértice escalado a partir do ponto base |
| Texto | Ponto de ancoragem escalado; altura multiplicada pelo fator |
| Spline | Todos os vértices de controle / pontos de ajuste escalados |
