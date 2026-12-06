---
title: "Comando Zoom Out — Reduzir o Zoom da Viewport em 1,5× por Passo"
description: "O comando Zoom Out divide o nível de zoom atual por 1,5× e sai imediatamente, centralizado no ponto médio da viewport. Use a roda do mouse para reduzir o zoom na direção do cursor para controle mais fino."
keywords: [CAD zoom out, reduzir zoom viewport, comando zoom out, visão geral CAD, passo zoom 1.5x, kulmanlab]
group: navigate
order: 3
---

# Zoom Out

O comando `Reduzir` divide o nível de zoom atual por **1,5×** (equivalente a multiplicar por ~0,667) e sai imediatamente, centralizado no ponto médio da viewport. É o inverso de [Zoom In](../zoom-in/).

## Reduzindo o zoom

Clique no botão **Zoom Out** na barra de ferramentas ou digite `Reduzir` no terminal. O zoom é aplicado instantaneamente e o comando sai — nenhum clique no canvas é necessário.

## Como o passo de 1,5× funciona

| Zoom atual | Após um Zoom Out |
|------------|-----------------|
| 1,50× | 1,00× |
| 2,25× | 1,50× |
| 10,00× | 6,67× |
| Já no máximo de redução | Sem mudança |

O nível de zoom é sempre mostrado no **canto inferior direito** do canvas. Não há um número mínimo fixo: a redução para quando a vista apenas preenche o espaço de desenho, por isso depende do tamanho da janela. Nesse limite, o valor do zoom fica vermelho até o zoom se afastar dele.

## Zoom Out pela barra de ferramentas vs roda do mouse

| | Botão Zoom Out | Roda do mouse |
|---|---------------|---------------|
| Centro do zoom | Ponto médio da viewport | Posição do cursor |
| Tamanho do passo | 1,5× por clique | ~1,03× por tick com um mouse típico |
| Ativação necessária | Não | Não — funciona sempre |
| Ideal para | Recuar para ver mais contexto | Zoom suave ancorado no cursor |

## Referência de teclado

Não há atalhos de teclado para este comando. Use a roda do mouse — ela funciona a qualquer momento sem ativar nenhum comando.

## Comandos de visualização relacionados

| Comando | O que faz |
|---------|-----------|
| [Zoom In](../zoom-in/) | Multiplica o zoom por 1,5× por passo |
| [Fit](../fit/) | Redefine o zoom para mostrar todas as entidades |
| [Pan](../pan/) | Desloca a viewport sem ampliar |
