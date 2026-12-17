---
title: Distance — Medir a Distância em Linha Reta entre Dois Pontos
description: O comando Distance mede a distância euclidiana (em linha reta) entre dois pontos clicados e exibe o resultado no terminal com 4 casas decimais.
keywords: [CAD medir distância, comando distance, medição ponto a ponto, distância em linha reta, kulmanlab]
group: measure
order: 2
---

# Distance

O comando `Distância` mede a distância em linha reta (euclidiana) entre dois pontos clicados e imprime o resultado no terminal com 4 casas decimais. Além de [Measure](../measure/), que lê o desenho sem pontos clicados, há mais dois: [Angle](../angle/) mede o ângulo de abertura num vértice, e [Area](../area/) mede a área delimitada e o perímetro de um polígono.

## Anatomia de uma medição de distância

```
  ● primeiro ponto
   \
    \  linha de pré-visualização (ao vivo)
     \
      ● segundo ponto    →  terminal: "Distance: 12.3456"
```

- **Primeiro ponto** — ponto de origem da medição.
- **Segundo ponto** — ponto final; ao posicioná-lo o resultado é impresso imediatamente.
- **Resultado** — exibido no terminal, não posicionado no canvas.

## Medir uma distância

1. Digite `Distância` no terminal ou clique no botão **Distance** na barra de ferramentas.
2. **Clique no primeiro ponto**, ou digite `X,Y` e pressione **Enter** para uma coordenada exata.
3. **Clique no segundo ponto** — a distância medida aparece no terminal. A entrada de coordenadas também funciona aqui.
4. **Clique em qualquer lugar ou pressione qualquer tecla** para dispensar o resultado e terminar o comando.

Pressione `Escape` a qualquer momento para cancelar o comando.

## Depois do resultado

O resultado fica no prompt até o próximo clique ou tecla, que termina o comando. Para medir de novo, execute `Distância` outra vez (**Enter** ou **Espaço** sem nada digitado repete o último comando).

## Distance vs Angle

| | Distance | Angle |
|---|---------|-------|
| O que mede | Comprimento em linha reta | Ângulo interior num vértice |
| Número de cliques | 2 | 3 |
| Formato do resultado | `12.3456` (unidades) | `45.0000°` |
| Pré-visualização no canvas | Linha do primeiro ponto ao cursor | Duas linhas do vértice ao cursor |
| Ideal para | Comprimento de um segmento ou lacuna | Ângulo de abertura entre dois elementos |

## Entrada de coordenadas

Em vez de clicar, digite uma posição exata para qualquer um dos pontos:

1. Digite o valor X.
2. Pressione `,` — o terminal mostra `[X], [Y{cursor}]`.
3. Digite o valor Y.
4. Pressione **Enter** para confirmar.

## Referência de teclado

| Tecla | Ação |
|-------|------|
| `0`–`9`, `.`, `-` | Inicia entrada de coordenada X, ou digita um comprimento enquanto o cursor está travado num ângulo |
| `,` | Bloqueia X e passa para entrada Y |
| `Backspace` | Apaga o último caractere digitado |
| `Enter` / `Espaço` | Confirma a coordenada ou o comprimento digitado |
| `Escape` | Cancela e sai |

## Notas

- Os resultados são exibidos apenas no **terminal** — nada é adicionado ao desenho.
- O resultado é expresso nas mesmas unidades das coordenadas do desenho (sem conversão de unidades).
- A precisão é sempre de 4 casas decimais.
