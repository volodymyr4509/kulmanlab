---
title: Grade e Snap — Alinhar Desenhos a uma Grade Regular
description: Os botões Grade e Snap na barra de controle do KulmanLab CAD sobrepõem uma grade de referência no canvas e travam o cursor nos pontos da grade. O espaçamento da grade se adapta automaticamente ao nível de zoom atual para sempre mostrar valores de modelo arredondados.
keywords: [CAD grade, snap à grade, espaçamento grade, auxílios de desenho, kulmanlab, pontos grade, snap ortogonal]
group: interface
order: 1
---

# Grade e Snap

Dois botões de alternância na barra de controle permitem sobrepor uma grade de referência e travar o cursor em suas interseções durante o desenho.

| Botão | O que faz |
|-------|-----------|
| **Grade** (*Mostrar grade*) | Mostra uma grade de linhas no canvas |
| **Snap** (*Ajustar à grade*) | Trava o cursor no ponto da grade mais próximo quando nenhum snap geométrico se aplica, e mostra esses pontos como bolinhas |

Os dois botões são independentes: você pode mostrar a grade sem snap, ou fazer snap com a Grade desligada. Enquanto o Snap está ligado, suas bolinhas aparecem de qualquer forma.

## Ativando grade e snap

Clique no botão **Mostrar grade** ou **Ajustar à grade** na barra de controle (os botões são símbolos; passe o cursor para ver o nome). O estado ativo fica destacado. As configurações persistem entre sessões. **Grade** começa ativada e **Snap** desativado. Ambos também estão no grupo **Grade** da janela [Configurações de desenho](../../commands/object-snap-settings/), onde também são tratados os snaps de objeto — incluindo a chave **Snap de objeto**, **F3**.

Quando o **Snap** está ativo, a grade muda automaticamente sua exibição de linhas para **pontos** — os pontos marcam os pontos exatos aos quais o cursor vai encaixar.

## Espaçamento adaptativo da grade

O espaçamento da grade se ajusta automaticamente enquanto você dá zoom para que as linhas da grade estejam sempre a uma distância confortável na tela (~40 px). O passo é sempre um número "redondo" — um múltiplo de 1, 2 ou 5 em qualquer potência de dez:

| Exemplo de zoom / escala de modelo | Passo da grade |
|------------------------------------|---------------|
| Zoom reduzido (área grande) | 100, 500, 1000 … |
| Zoom médio | 10, 20, 50 … |
| Zoom ampliado (detalhe fino) | 1, 2, 5 … |
| Muito próximo | 0,1, 0,2, 0,5 … |

Isso significa que cada ponto de snap cai em uma coordenada redonda no espaço de modelo — nenhum offset de ponto flutuante se acumula.

## Prioridade do snap

**Os snaps ao desenho sempre têm prioridade sobre a grade.** O cursor encaixa em um ponto da grade apenas quando não está próximo a nenhum candidato de snap geométrico (endpoint, ponto médio, centro, interseção ou um snap de objeto que você ligou, como tangente ou perpendicular). Um snap à grade é marcado com um sinal de mais na cor de destaque, enquanto os snaps ao desenho são verdes.

Isso significa que você pode desenhar com snap à grade ativo e ainda encaixar precisamente na geometria existente quando o cursor passa próximo o suficiente. A grade é um fallback, não um substituto.

## Modo layout

- **Espaço de modelo** — pontos ou linhas preenchem toda a área do canvas visível.
- **Espaço de layout (papel)** — com o Snap ligado, as bolinhas cobrem o retângulo de papel, espaçadas e ajustadas em unidades de papel. Com apenas a Grade ligada, o papel em si não tem grade.
- **Janelas** — com a Grade ligada e o Snap desligado, cada janela mostra linhas de grade em coordenadas do modelo na escala dela.

## Fluxo de trabalho típico

1. Ative **Grade** e **Snap** antes de iniciar um desenho que requer espaçamento regular.
2. Dê zoom ao nível onde o passo da grade corresponde ao incremento desejado (ex.: dê zoom até que os pontos estejam a 10 unidades de distância).
3. Desenhe — o cursor encaixa nos pontos da grade automaticamente. A geometria existente ainda encaixa normalmente quando você está próximo o suficiente.
4. Desligue o **Snap** quando precisar de movimento livre do cursor ou quiser encaixar apenas na geometria.
