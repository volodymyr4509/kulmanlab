---
title: "Comando Zoom In — Ampliar a Viewport em 1,5× por Passo"
description: "O comando Zoom In multiplica o nível de zoom atual por 1,5× e sai imediatamente, centralizado no ponto médio da viewport. Amplia até 10.000×. Use a roda do mouse para ampliar na direção do cursor."
keywords: [CAD zoom in, ampliar viewport, comando zoom CAD, passo zoom 1.5x, kulmanlab]
group: navigate
order: 2
---

# Zoom In

O comando `Ampliar` multiplica o nível de zoom atual por **1,5×** e sai imediatamente, centralizado no ponto médio da viewport. Ele amplia em direção ao centro da tela em vez do cursor, com um passo muito maior que um tick da roda do mouse.

## Ampliando

Clique no botão **Zoom In** na barra de ferramentas ou digite `Ampliar` no terminal. O zoom é aplicado instantaneamente e o comando sai — nenhum clique no canvas é necessário.

## Como o passo de 1,5× funciona

| Zoom atual | Após um Zoom In |
|------------|----------------|
| 1,00× | 1,50× |
| 1,50× | 2,25× |
| 10,00× | 15,00× |
| 6.667× | 10.000× (limite máximo) |

O nível de zoom é sempre mostrado no **canto inferior direito** do canvas ao lado do rótulo `zoom`. O limite superior é **10.000×**; mais passos não fazem nada, e o valor do zoom fica vermelho ali até o zoom se afastar do limite.

## Zoom In pela barra de ferramentas vs roda do mouse

| | Botão Zoom In | Roda do mouse |
|---|--------------|---------------|
| Centro do zoom | Ponto médio da viewport | Posição do cursor |
| Tamanho do passo | 1,5× por clique | ~1,03× por tick com um mouse típico |
| Ativação necessária | Não | Não — funciona sempre |
| Ideal para | Navegação grosseira | Zoom preciso para o cursor |

## Referência de teclado

Não há atalhos de teclado para este comando. Use a roda do mouse — ela funciona a qualquer momento sem ativar nenhum comando.

## Comandos de visualização relacionados

| Comando | O que faz |
|---------|-----------|
| [Zoom Out](../zoom-out/) | Divide o zoom por 1,5× por passo |
| [Fit](../fit/) | Redefine o zoom para mostrar todas as entidades |
| [Pan](../pan/) | Desloca a viewport sem ampliar |
