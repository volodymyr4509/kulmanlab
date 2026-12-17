---
title: Fit — Enquadrar Todas as Entidades na Viewport com Um Clique
description: O comando Fit calcula o retângulo delimitador de todas as entidades e ajusta zoom e pan para que cada entidade seja visível com uma pequena margem. Clique duplo no botão central do mouse aciona Fit sem ativar o comando.
keywords: [CAD ajustar vista, zoom estender, enquadrar todas as entidades, comando fit CAD, zoom retângulo delimitador, kulmanlab]
group: navigate
order: 4
---

# Fit

O comando `Ajustar` calcula o retângulo delimitador de todas as entidades no desenho e ajusta tanto o nível de zoom quanto a posição de pan para que cada entidade seja visível com uma pequena margem. É a maneira mais rápida de recuperar uma vista perdida ou se orientar após importar um arquivo DXF. Objetos ocultos com [Isolate](../isolate/) ou [Hide](../hide/) ficam de fora, portanto uma parte isolada preenche a vista.

## Ajustar a vista

Clique no botão **Fit** na barra de ferramentas ou digite `Ajustar` no terminal. A vista se ajusta imediatamente e o comando termina — nenhuma interação é necessária.

**Clique duplo no botão central do mouse** aciona a mesma operação Fit a qualquer momento sem ativar nenhum comando — o atalho mais rápido para redefinir uma vista perdida no meio do desenho.

## O que o Fit enquadra

- **Espaço do modelo:** todas as entidades — ou, se houver objetos selecionados, apenas a seleção.
- **Um layout:** a folha inteira.
- **Um layout com uma janela selecionada:** o modelo inteiro, dentro dessa janela.

## Como funciona o ajuste ao retângulo delimitador

1. No espaço do modelo, o Fit encontra o retângulo delimitador alinhado ao eixo que envolve as entidades (min X, max X, min Y, max Y).
2. O nível de zoom é definido para que a dimensão mais alta ou mais larga preencha o canvas com uma margem.
3. A vista é centralizada no ponto médio do retângulo delimitador.

| Estado do desenho | Resultado |
|------------------|-----------|
| Mais largo que alto | Zoom limitado pela largura |
| Mais alto que largo | Zoom limitado pela altura |
| Entidade única | Ajusta ao redor dessa entidade apenas |
| Desenho vazio | Vista não muda |

## Fit vs controles de zoom manuais

| | Fit | Zoom In / Zoom Out | Roda de scroll |
|---|-----|--------------------|----------------|
| Centraliza em | Todas as entidades | Ponto central da viewport | Cursor |
| Tamanho do passo | Automático (único) | 1.5× por passo | ~1.03× por tick com um mouse típico |
| Ideal para | Recuperar vista perdida, orientação pós-importação | Aumentar/diminuir a partir do centro | Zoom preciso direcionado ao cursor |

## Referência de teclado

Não há atalho de teclado para este comando. Use o atalho de **clique duplo com o botão central do mouse**.

## Comandos de visualização relacionados

| Comando | Função |
|---------|--------|
| [Pan](../pan/) | Desloca a viewport sem fazer zoom |
| [Zoom In](../zoom-in/) | Multiplica o zoom por 1.5× por passo |
| [Zoom Out](../zoom-out/) | Divide o zoom por 1.5× por passo |
