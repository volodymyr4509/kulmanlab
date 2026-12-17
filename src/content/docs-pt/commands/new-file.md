---
title: New File — Iniciar um Desenho em Branco no KulmanLab CAD
description: O comando New File limpa o canvas e abre um desenho em branco. Um nome de arquivo simples é gerado automaticamente e salvo no armazenamento do navegador.
keywords: [novo arquivo CAD, novo desenho, canvas em branco CAD, criar novo desenho online, novo DXF, KulmanLab novo arquivo, redefinir canvas, limpar desenho]
group: file
order: 2
---

# New File

O comando **New File** limpa o canvas e inicia um desenho em branco. Um nome de arquivo único é gerado automaticamente.

## Como criar um novo arquivo

Clique no botão **New File** na barra de ferramentas (ícone de nova página) no painel Arquivo. O canvas limpa imediatamente — sem solicitações ou caixas de confirmação.

## O que o novo arquivo contém

Um arquivo recém-criado começa com:

- **Nenhuma entidade** no canvas.
- **Uma camada padrão** chamada `0` com cor branca e tipo de linha `Continuous`.
- **Uma aba de layout**, `layout1`, uma folha A4 com uma janela.
- Um **nome de arquivo gerado**, `kulman.dxf` — ou `kulman (2).dxf`, `kulman (3).dxf`, … se esse nome já estiver em uso.

A camada, a cor, o tipo de linha, a espessura de linha e os estilos atuais voltam aos padrões, independentemente do que o último desenho usava.

O arquivo é salvo automaticamente no armazenamento do navegador, aparece no [File Manager](../file-manager/), e pode ser [renomeado](../file-manager/#renomeando-um-arquivo) a qualquer momento.

## O desenho anterior é mantido

Clicar em **New File** limpa o canvas sem perguntar, mas nada se perde: o desenho que estava aberto já está salvo no armazenamento do navegador e pode ser reaberto pelo [File Manager](../file-manager/). Para guardar uma cópia fora do navegador, [exporte-o](../export-manager/).

## Quando usar New File vs Importar

| Situação | Ação recomendada |
|----------|-----------------|
| Começar um desenho do zero | **New File** |
| Abrir um arquivo DXF ou JSON existente | [Importar](../import/) |
| Copiar um desenho para trabalhar em uma variante | [Exportar](../export-manager/) o arquivo atual, depois [Importar](../import/) a cópia |

## Comandos relacionados

- [Importar](../import/) — abrir um desenho DXF ou JSON existente
- [Exportar](../export-manager/) — baixar o desenho antes de iniciar um novo
- [File Manager](../file-manager/) — restaurar um desenho anterior do armazenamento do navegador
