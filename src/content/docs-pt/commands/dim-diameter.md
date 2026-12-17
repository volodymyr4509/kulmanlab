---
title: "Comando Dimension Diameter — Anotar Diâmetros de Círculos e Arcos"
description: "O comando Dimension Diameter posiciona uma cota de diâmetro (prefixada com o símbolo de diâmetro) através do centro de um arco ou círculo. Mova o cursor para girar a linha de cota em qualquer ângulo. Compatibilidade DXF completa como entidades DIMENSION de diâmetro."
keywords: [CAD cota diâmetro, dimdiameter, anotar diâmetro círculo, cota diâmetro arco, símbolo diâmetro CAD, kulmanlab]
group: markup
order: 8
---

# Dimension Diameter

O comando `DimensionDiameter` (alias `ddi`) posiciona uma cota de diâmetro num arco ou círculo. Com o cursor dentro do círculo, a linha de cota abrange o diâmetro completo — passando pelo centro entre dois pontos diametralmente opostos do arco. Com o cursor fora, ela se torna uma linha de chamada do ponto próximo do arco até o rótulo. O rótulo mostra `⌀<valor>`. Para anotar apenas o raio do centro a uma borda, use [Dimension Radius](../dim-radius/).

## Anatomia de uma cota de diâmetro

```
  ●──────────── ⌀10.00 ─────────────●
  (ponto arco distante)         (ponto arco próximo / lado do texto)
```

- **Linha de cota** — com o rótulo dentro, abrange o diâmetro completo com pontas de seta em ambos os pontos do arco; com o rótulo fora, uma linha de chamada com uma única ponta no ponto próximo do arco.
- **Ponto arco próximo** — o ponto da circunferência no lado do cursor (onde fica a etiqueta de texto).
- **Ponto arco distante** — o ponto diametralmente oposto.
- **Etiqueta** — `⌀` seguido do valor do diâmetro.

## Posicionamento de uma cota de diâmetro

1. Digite `DimensionDiameter` (ou `ddi`) no terminal ou clique no botão **Dimension Diameter** na barra de ferramentas.
2. **Clique num arco ou círculo** para selecioná-lo.
3. **Mova o cursor** para girar a linha de cota para o ângulo desejado.
4. **Clique** para posicionar a cota.

Apenas entidades **Arc** e **Circle** podem ser selecionadas.

## Referência de teclado

| Tecla | Ação |
|-------|------|
| `Escape` | Cancela |

## Dimension Diameter vs Dimension Radius

| | Dimension Diameter | Dimension Radius |
|---|-------------------|-----------------|
| Mede | Diâmetro completo (2 × raio) | Raio (centro à borda) |
| Linha de cota | Borda → borda pelo centro, ou uma linha de chamada a partir do arco quando o rótulo está fora | Linha de chamada radial do arco até o rótulo |
| Prefixo da etiqueta | `⌀` | `R` |
| Pontas de seta | Duas com o rótulo dentro, uma com ele fora | Uma (no ponto do arco) |
| Ideal para | Cotas de furo circular ou eixo completo | Anotar um lado de um elemento curvo |

## Editar a etiqueta — simple mode

**Duplo clique** numa cota de diâmetro posicionada para abrir o editor de texto em **simple** mode. O editor é pré-preenchido com o valor renderizado atual (ex. `⌀10.00`) para que você possa posicionar o cursor e editá-lo diretamente.

| Feature | Comportamento |
|---------|--------------|
| Bold / Italic / Font / Height | Aplica-se à **etiqueta inteira** de uma vez |
| Formatação por caractere | Não suportada |
| `Enter` | Confirma o valor e fecha o editor |
| Multi-linha | Não suportado |

Consulte [Editor de Texto — simple mode](../../interface/text-editor/#simple-mode) para a referência completa.

## DXF — entidade DIMENSION de diâmetro

As cotas de diâmetro são salvas como entidades `DIMENSION` com geometria do tipo diâmetro, armazenando ambas as posições dos pontos do arco e o valor do diâmetro medido (2 × raio). Todas as propriedades são mantidas sem perda.


## Formato de unidades e precisão

A propriedade **Unit Format** da janela de propriedades escolhe como a medida é escrita: Scientific, Decimal (padrão), Engineering, Architectural, Fractional ou System, que segue o estilo numérico do seu sistema. **Precision** lista suas opções como o formato escolhido as escreve — por exemplo, frações de polegada em Architectural e Fractional. O formato de unidades próprio de um DXF é lido, e as novas cotas tomam as duas configurações do [DimensionStyle](../dimension-style/) atual. As frações são escritas em uma linha, não empilhadas.

## Estilo de cota

Novas cotas copiam o [estilo de cota](../dimension-style/) atual, incluindo setas, linhas de extensão, texto, precisão, alinhamento, intervalo e moldura. Os valores são copiados na criação; alterações posteriores no estilo não mudam cotas existentes.
