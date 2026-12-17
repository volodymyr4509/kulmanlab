---
title: "Rastreamento de distância — digite um comprimento exato a partir de um ponto fixado"
description: "Com o rastreamento de snap de objeto ligado, o último ponto fixado pode servir de âncora para o rastreamento angular, para que você digite um comprimento exato e coloque um ponto a uma distância e ângulo precisos de um ponto existente — inclusive o primeiro ponto de uma forma."
keywords: [rastreamento de distância CAD, digitar distância exata CAD, rastreamento de snap de objeto, distância a partir de pinos, rastreamento polar CAD, entrada de comprimento exato, entrada direta de distância, kulmanlab]
group: interface
order: 3
---

# Rastreamento de distância

O **rastreamento de distância** permite colocar um ponto digitando um comprimento exato em vez de clicar. Não tem botão próprio: faz parte do [rastreamento de snap de objeto](../vector-pins/), que vem **ativado por padrão**, com a configuração persistindo entre sessões.

O que ele acrescenta é restrito, mas útil: o **último ponto fixado** funciona como âncora a partir da qual o rastreamento angular mede. Sem ele, um comando só consegue medir a partir de um ponto que ele mesmo já coletou — o que significa que o *primeiro* ponto de uma forma não tem nada a partir do que medir.

## As duas chaves trabalham juntas

| Chave | Papel |
|--------|------|
| **Rastreamento de snap de objeto** (`OTRACK`) | Fornece o ponto de referência. Passe o cursor sobre um ponto de ajuste por 500 ms para fixá-lo — veja [Rastreamento de snap de objeto](../vector-pins/). |
| **ANGL** | Fornece o ângulo. Você pode digitar um comprimento quando o cursor está travado em ângulo, então ajuste ANGL para um passo (10°, 20°, 30°, 45°, 90° ou personalizado) em vez de Off. |

Com ANGL em **Off** não há passo de ângulo em que travar e, portanto, nenhuma direção travada ao longo da qual medir um comprimento a partir do pino.

## Colocar um ponto a uma distância exata

1. Ligue o **Rastreamento de snap de objeto** e ajuste **ANGL** para um passo de ângulo.
2. Inicie um comando que peça um ponto — [Line](../../commands/line/), [Circle](../../commands/circle/), [Rectangle](../../commands/rectangle/) e assim por diante.
3. **Fixe um ponto de referência**: passe o cursor sobre um ponto de ajuste existente até aparecer um sinal de mais verde nele.
4. Afaste o cursor do pino mais ou menos no ângulo desejado. Quando ele se aproxima de um dos passos de ANGL, a direção **trava** — um indicador de rastreamento surge a partir do pino.
5. **Digite o comprimento** e pressione **Enter** ou **Space**. O ponto é colocado exatamente a essa distância do pino, ao longo do ângulo travado.

O prompt do terminal informa quando você pode digitar. Enquanto travado, ele mostra:

```
Selecione o ponto inicial ou digite o comprimento:
```

e o valor digitado aparece em seguida.

## Por que o primeiro ponto importa

Este é o caso que de outro modo seria impossível. Imagine começar uma linha exatamente 250 unidades à direita de um canto existente:

1. Inicie [Line](../../commands/line/).
2. Fixe o canto existente.
3. Mova para a direita até a direção travar em 0°.
4. Digite `250` e pressione **Enter**.

A linha agora começa num ponto a 250 unidades do canto, sem geometria de construção e sem contas. Sem o pino, o comando Line ainda não coletou nenhum ponto, então não há nada *a partir do qual* medir um comprimento digitado — só seria possível clicar aproximadamente, ou desenhar uma linha de construção e apagá-la depois.

Para o **segundo ponto e os seguintes**, o comando já tem a própria âncora (o ponto anterior), e ela é usada primeiro. O pino só é consultado como alternativa quando a sua própria âncora não está travada, então fixar algo não sequestra uma trava existente.

## Digitar congela a trava

Assim que você começa a digitar dígitos, a âncora para de mudar. O ponto travado quando o primeiro dígito entrou continua sendo a âncora até você confirmar ou limpar o campo — mover o mouse no meio da digitação não troca silenciosamente a medição para outro pino ou para o ponto do próprio comando.

## Referência de teclado

| Tecla | Ação |
|-----|--------|
| `0`–`9`, `.` | Acrescenta ao comprimento |
| `-` | Comprimento negativo — inverte o sentido ao longo do ângulo travado (apenas como primeiro caractere) |
| `Backspace` | Exclui o último caractere |
| `Enter` / `Espaço` | Coloca o ponto no comprimento digitado |
| `Escape` | Cancela o comando; a trava e o valor digitado são limpos |

Digitar um comprimento é opcional. Com a direção travada você ainda pode clicar, e o ponto é projetado no ângulo travado.

## Onde funciona

O rastreamento de distância está disponível na maioria dos comandos que pedem pontos, entre eles:

[Line](../../commands/line/), [Polyline](../../commands/polyline/), [Arc](../../commands/arc/), [Circle](../../commands/circle/), [Ellipse](../../commands/ellipse/), [Rectangle](../../commands/rectangle/), [Spline Cv](../../commands/spline-cv/), [Spline Fit](../../commands/spline-fit/), [Leader](../../commands/leader/), [Area](../../commands/area/), [Move](../../commands/move/), [Copy](../../commands/copy/) e [ViewportCopy](../../commands/viewport-copy/).

## Veja também

- [Rastreamento de snap de objeto](../vector-pins/) — fixar pontos e rastrear pelas suas linhas de referência
- [Grade e Snap](../grid-snap/) — os outros auxílios de precisão da barra de controle
- [Distance](../../commands/distance/) — medir uma distância existente em vez de digitar uma nova
