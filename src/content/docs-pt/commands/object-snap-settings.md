---
title: "Comando ObjectSnapSettings — Configurações de desenho em uma janela"
description: "O comando ObjectSnapSettings abre a janela Configurações de desenho — ajustes a objetos, rastreamento de ângulo, rastreamento de snap de objeto, grade, entrada digitada, laço e exibição —, cada um explicado ao lado da lista com um pequeno desenho."
keywords: ["configurações de snap a objetos CAD", "snap tangente CAD", "snap perpendicular CAD", "configurações de desenho", "object snap", "kulmanlab"]
group: interface
order: 9
---


# Object Snap Settings

O comando `ConfigAjusteObjeto` abre a janela **Configurações de desenho**, que reúne as configurações de desenho da barra de controle. Cada configuração é explicada ao lado da lista, com um pequeno desenho feito do jeito que a tela o desenha. Abra-a com o botão de engrenagem da barra de controle ou digite `ConfigAjusteObjeto`. Mudar uma configuração aqui equivale a alternar o botão dela na barra, e aparece na hora; **OK** mantém as mudanças, enquanto **Cancelar** ou fechar a janela repõe o que havia.

## As configurações

A janela tem quatro grupos. Em **Ajustes a objetos**, cada ajuste fica recuado sob a chave **OSNAP** e esmaece enquanto ela está desligada, mantendo a sua marca, para voltar como estava.

### Ajustes a objetos

| Configuração | O que faz |
|---|---|
| `OSNAP` | Liga ou desliga de uma vez todos os snaps ao desenho: pontos, interseções, tangentes, perpendiculares, paralelos, extensões e pontos mais próximos. Cada um mantém a sua configuração. Snap à grade, rastreamento de snap de objeto e rastreamento de ângulo não são afetados. Também alternado com **F3**. Ligado por padrão. |
| `INT` | O cursor se ajusta onde duas linhas, arcos, círculos ou outras formas se cruzam. Enquanto o cursor está preso a um ângulo, ele também se ajusta onde essa direção cruza algo desenhado. Ligado por padrão. |
| `TANG` | Enquanto uma linha é desenhada a partir de um ponto, leve o cursor para perto de onde ela tocaria um círculo, arco, elipse ou spline e ele se ajusta ali. Funciona em Linha, Polilinha e outros comandos, e ao arrastar a ponta de uma linha ou polilinha. Desligado por padrão. |
| `PERP` | Enquanto uma linha é desenhada a partir de um ponto, aproxime o cursor de uma linha, arco, círculo, elipse, spline ou polilinha e ele se ajusta onde a nova linha a encontra em ângulo reto, marcado com um ângulo reto verde. Funciona em Linha, Polilinha e outros comandos, ao arrastar a ponta de uma linha ou polilinha, e através de viewports do layout. Desligado por padrão. |
| `PAR` | Enquanto uma linha é desenhada a partir de um ponto, pouse o cursor por um instante numa linha reta para marcá-la com um sinal de mais. Depois, quando a nova linha corre paralela a ela, o cursor fica preso a um raio tracejado com o ângulo indicado, e um comprimento digitado coloca o ponto a essa distância. As marcas duram até o fim do comando. Funciona com o rastreamento de ângulo desligado. Desligado por padrão. |
| `EXT` | Uma linha reta, ou um segmento reto de polilinha, que termina no ponto de onde o comando desenha ou num ponto fixado continua além dessa ponta. Ao avançar ao longo dela, o cursor fica preso ao prolongamento pontilhado, com o ângulo indicado, e se ajusta onde ele encontra o que está desenhado, onde dois prolongamentos se encontram e onde o raio de uma trava de ângulo cruza um deles. Um comprimento digitado enquanto estiver nele coloca o ponto a essa distância além da ponta da linha. Desligado por padrão. |
| `NEAR` | Onde nenhum outro snap está por perto, o cursor pousa no ponto mais próximo do que estiver embaixo dele: uma linha, arco, círculo, elipse, spline ou polilinha, ou as linhas de um bloco, cota ou chamada. Funciona em todos os comandos e ao arrastar uma alça. Desligado por padrão. |

Uma polilinha fechada também se ajusta ao meio da área que envolve, com os arcos considerados, de modo que uma forma arredondada recebe o seu centro verdadeiro.

Esses snaps competem por distância: vence o mais próximo do cursor. Um ponto perpendicular sob o cursor vence uma trava paralela, a menos que um comprimento esteja sendo digitado ao longo do raio.

### Rastreamento

| Configuração | O que faz |
|---|---|
| `ANGL` | Quando o cursor se aproxima de um destes ângulos a partir do último ponto, ele trava nessa direção, mostrada como um raio tracejado. Enquanto travado, digite um comprimento e pressione Enter para colocar o ponto a essa distância. Quando vários raios estão ao alcance — um passo de ângulo, uma linha marcada, um prolongamento — vence o mais próximo do cursor. |
| `OTRACK` | **Rastreamento de snap de objeto.** Deixe o cursor um instante sobre um ponto de ajuste para fixá-lo, marcado com um sinal de mais verde. Um ponto fixado emite linhas-guia horizontais e verticais, e o cursor se ajusta a elas e aos seus cruzamentos. O último ponto fixado também pode servir como ponto de partida: quando o cursor trava em um ângulo a partir dele, digite um comprimento e pressione Enter para colocar o ponto a essa distância. |

### Grade

| Configuração | O que faz |
|---|---|
| `GRID` | Mostra a grade de fundo. Seu espaçamento muda com o zoom. Desligá-la não impede o ajuste à grade. |
| `SNAP` | O cursor salta para o ponto da grade mais próximo, marcado com um sinal de mais na cor de destaque, então os pontos escolhidos caem em coordenadas redondas. Um ajuste a um objeto perto do cursor continua tendo prioridade. O passo da grade acompanha o zoom. |

### Entrada e exibição

| Configuração | O que faz |
|---|---|
| `REL` | Um ponto X,Y digitado é medido a partir do último ponto escolhido, como se começasse com @. Backspace remove o @ para um ponto nas coordenadas do desenho. Desligado, digite você mesmo o @ para um deslocamento. |
| `LASSO` | Pressione e arraste em um espaço vazio para traçar um laço livre ao redor do que quiser, em vez de um retângulo. O que o laço abrange é selecionado. |
| `LWT` | Desenha as linhas com sua espessura, então as mais pesadas parecem mais grossas. Desligado, toda linha é desenhada fina, o que pode deixar um desenho denso mais legível. |

**ANGL** tem uma linha própria para o passo: escolha 10°, 20°, 30°, 45° ou 90°, ou escolha **Personalizado** e digite qualquer ângulo de 1° a 180°.

## Na barra de controle

`LWT`, `GRID`, `SNAP`, `ANGL`, `REL`, `LASSO` e `OTRACK` são botões da barra, desenhados como sinais em vez de palavras: cinza quando desligados, na cor de destaque quando ligados. Passe o mouse sobre um deles para ver seu nome e, no caso de `ANGL`, o ângulo em uso. As etiquetas desta janela nomeiam os mesmos botões. Num layout com uma janela selecionada, a trava e a escala da janela vêm primeiro na barra. Os ajustes a objetos ficam numa lista atrás do botão com um quadrado e uma pequena alça no canto, antes do botão de isolamento de objetos e da engrenagem; ele fica aceso enquanto o snap de objeto está ligado. Cada linha da lista mostra a marca que a tela usa para ele, seu nome e uma marca de seleção. Um divisor separa **Snap de objeto**, e as linhas abaixo dele esmaecem enquanto está desligado. Uma linha apenas desmarcada não esmaece; só esmaecem as linhas cuja chave acima delas está desligada. Pressione **F3** a qualquer momento, até no meio de um comando ou ao digitar, para ligar e desligar o snap de objeto.

Padrões: snap de objeto, interseção, exibição da grade, rastreamento de snap de objeto e espessuras de linha ligados; o rastreamento de ângulo começa em 45°. Snap à grade, tangente, perpendicular, paralelo, extensão, mais próximo, entrada relativa e laço desligados. **Restaurar padrões** devolve todas as configurações ao estado inicial.

---

*Relacionado: [Rastreamento de snap de objeto](../../interface/vector-pins/), [Rastreamento de distância](../../interface/distance-tracking/), [Grade e Snap](../../interface/grid-snap/), [Entrada de coordenadas](../../interface/coordinate-entry/)*
