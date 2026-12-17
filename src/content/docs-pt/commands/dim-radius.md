---
title: Comando Dimension Radius — Anotar Raios de Arcos e Círculos
description: O comando Dimension Radius posiciona uma cota radial prefixada com R num arco ou círculo. Clique na entidade, depois mova o cursor para orientar a linha de cota do centro à circunferência. Compatibilidade DXF completa como entidades DIMENSION de raio.
keywords: [CAD cota raio, dimradius, anotar raio círculo, cota raio arco, cota com prefixo R, kulmanlab]
group: markup
order: 7
---

# Dimension Radius

O comando `DimensionRadius` (alias `dra`) posiciona uma cota de raio num arco ou círculo. A ponta da seta fica na circunferência, na direção do cursor a partir do centro, e uma linha de chamada radial a liga ao rótulo, dentro ou fora do círculo. O rótulo mostra `R<valor>`. Para dimensionar um diâmetro completo, use [Dimension Diameter](../dim-diameter/).

## Anatomia de uma cota de raio

```
  ● (centro)
   \
    \  R5.00
     \
      ●────── texto (lado do cursor)
   (ponto arco)
```

- **Linha de cota** — uma linha de chamada na direção radial, da ponta da seta no arco até o cursor, com um curto trecho horizontal que leva o rótulo.
- **Etiqueta** — `R` seguido do valor do raio.

## Posicionamento de uma cota de raio

1. Digite `DimensionRadius` (ou `dra`) no terminal ou clique no botão **Dimension Radius** na barra de ferramentas.
2. **Clique num arco ou círculo** para selecioná-lo.
3. **Mova o cursor** para orientar a linha de cota — o ponto do arco acompanha a direção do cursor a partir do centro.
4. **Clique** para posicionar a cota.

Apenas entidades **Arc** e **Circle** podem ser selecionadas. Clicar em qualquer outro tipo de entidade não faz nada.

## Referência de teclado

| Tecla | Ação |
|-------|------|
| `Escape` | Cancela |

## Dimension Radius vs Dimension Diameter

| | Dimension Radius | Dimension Diameter |
|---|-----------------|-------------------|
| Mede | Raio (centro à borda) | Diâmetro (borda a borda pelo centro) |
| Linha de cota | Linha de chamada radial do arco até o rótulo | Através do círculo pelo centro, ou uma linha de chamada a partir do arco quando o rótulo está fora |
| Prefixo da etiqueta | `R` | `⌀` |
| Pontas de seta | Uma (no ponto do arco) | Duas com o rótulo dentro, uma com ele fora |
| Ideal para | Anotar um lado de um elemento curvo | Anotar cotas circulares completas |

## Editar a etiqueta — simple mode

**Duplo clique** numa cota de raio posicionada para abrir o editor de texto em **simple** mode. O editor é pré-preenchido com o valor renderizado atual (ex. `R5.00`) para que você possa posicionar o cursor e editá-lo diretamente.

| Feature | Comportamento |
|---------|--------------|
| Bold / Italic / Font / Height | Aplica-se à **etiqueta inteira** de uma vez |
| Formatação por caractere | Não suportada |
| `Enter` | Confirma o valor e fecha o editor |
| Multi-linha | Não suportado |

Consulte [Editor de Texto — simple mode](../../interface/text-editor/#simple-mode) para a referência completa.

## DXF — entidade DIMENSION de raio

As cotas de raio são salvas como entidades `DIMENSION` com geometria do tipo raio, armazenando as coordenadas do centro, a posição do ponto do arco e o valor do raio medido. Todas as propriedades são mantidas sem perda.


## Formato de unidades e precisão

A propriedade **Unit Format** da janela de propriedades escolhe como a medida é escrita: Scientific, Decimal (padrão), Engineering, Architectural, Fractional ou System, que segue o estilo numérico do seu sistema. **Precision** lista suas opções como o formato escolhido as escreve — por exemplo, frações de polegada em Architectural e Fractional. O formato de unidades próprio de um DXF é lido, e as novas cotas tomam as duas configurações do [DimensionStyle](../dimension-style/) atual. As frações são escritas em uma linha, não empilhadas.

## Estilo de cota

Novas cotas copiam o [estilo de cota](../dimension-style/) atual, incluindo setas, linhas de extensão, texto, precisão, alinhamento, intervalo e moldura. Os valores são copiados na criação; alterações posteriores no estilo não mudam cotas existentes.
