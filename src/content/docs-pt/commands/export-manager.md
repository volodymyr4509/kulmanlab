---
title: Export Manager — Baixar Desenhos como DXF ou JSON
description: "Baixe o desenho atual como DXF ou JSON, marcando quais tipos de entidade e estilos entram. Ambos levam geometria, texto, cotas, chamadas, hachuras, sólidos e referências de bloco, além de layers e tipos de linha."
keywords: [exportar DXF, exportar arquivo CAD, baixar DXF navegador, salvar DXF online, exportar JSON CAD, exportação KulmanLab, baixar arquivo CAD, exportação DXF, salvar desenho em arquivo, download DXF]
group: file
order: 6
---

# Export Manager

O comando `GerenciadorExportação` baixa o desenho atual para o seu sistema de arquivos, como **DXF** para compatibilidade com outras ferramentas CAD ou como **JSON** para salvamentos de fidelidade total dentro do KulmanLab CAD. Uma única lista de marcação decide o que entra no arquivo.

## Como exportar

1. Clique no botão **Export** da barra de ferramentas (ícone de download) no painel de arquivos, ou digite `GerenciadorExportação` no terminal.
2. A janela **Export Manager** abre com uma lista dos tipos de entidade do desenho e uma lista dos seus estilos, cada linha com uma caixa de seleção e uma contagem.
3. Desmarque o que quiser deixar de fora. Tudo começa marcado.
4. Clique em **Exportar JSON** ou **Exportar DXF**. O arquivo baixa para sua pasta padrão e a janela fecha.

Pressione `Escape` para fechar o popup sem exportar.

## Escolher o que exportar

A lista **Objeto** tem uma linha para cada tipo que o desenho realmente contém, entre:

Lines · Circles · Arcs · Ellipses · Polylines · Splines · Points · Text · Radius Dimensions · Diameter Dimensions · Angular Dimensions · Linear Dimensions · Leaders · Hatches · Solids · Block References

A lista **Estilo** tem três linhas: estilos de texto, estilos de chamada e estilos de cota. Desmarcar um deles deixa no arquivo apenas seus estilos integrados, como `Standard`.

- **Uma seleção vale para os dois formatos.** O que você desmarca fica de fora quer você clique em **Exportar JSON** ou em **Exportar DXF**.
- **A caixa no cabeçalho de uma lista** marca ou desmarca a lista inteira.
- **As contagens são um instantâneo.** São tiradas quando a janela abre. Feche e reabra para renová-las.
- **A lista Entity abrange o espaço do modelo.** Ela conta e filtra apenas as entidades do espaço do modelo. Tudo o que estiver desenhado num layout, ou dentro de uma definição de bloco, vai para o arquivo independentemente do que estiver marcado.
- **Nada é apagado.** Desmarcar molda apenas o arquivo exportado; o desenho em si fica intacto.

**Linear Dimensions** cobre cotas lineares, alinhadas e contínuas: um mesmo tipo de entidade criado por três comandos diferentes. Raio, diâmetro e ângulo têm cada um sua linha.

Para um arquivo de corte, desmarque Text, as linhas de cotas, Leaders e Hatches e clique em **Exportar DXF**, que deixa no espaço do modelo apenas a geometria de corte — veja [preparar um DXF para corte a laser](/pt/blog/prepare-dxf-for-laser-cutting/).

## Escolhendo um formato

| Formato | Extensão | Melhor para | Limitações |
|---------|----------|-------------|------------|
| **JSON** *(nativo)* | `.json` | Salvar o trabalho para reabrir no KulmanLab CAD | Não compatível com outras ferramentas CAD |
| **DXF** | `.dxf` | Compartilhar com FreeCAD, LibreCAD, etc. | Quanto sobrevive depende da aplicação que recebe |

**Quando usar JSON:** sempre que quiser salvar uma cópia completa do seu trabalho. JSON é o formato nativo do KulmanLab e preserva cada entidade exatamente — incluindo cotas, líderes, hachuras e todos os dados de camada.

**Quando usar DXF:** quando você precisar entregar o desenho para alguém que usa outro aplicativo CAD. O arquivo exportado usa o formato DXF AC1032 e pode ser aberto na maioria das ferramentas compatíveis com DXF.

## O que é exportado por formato

### Exportação JSON

Cada tipo de entidade está incluído:

- Lines, Circles, Arcs, Ellipses, Polylines, Splines, Points
- Text
- Cotas (linear, alinhada, contínua, raio, diâmetro, ângulo)
- Leaders (multileaders)
- Hatches, incluindo seu padrão, escala, ângulo e origem
- Layers e Linetypes
- Layouts com as suas janelas, e estilos de texto, de linha de chamada e de cota
- Sólidos e referências de bloco, com os blocos que elas desenham

### Exportação DXF

Cada tipo de entidade está incluído:

- Lines, Circles, Arcs, Ellipses, Polylines (exportadas como `LWPOLYLINE`), Splines, Points
- Text
- Cotas (linear, alinhada, contínua, raio, diâmetro, ângulo)
- Leaders (multileaders)
- Hatches, incluindo seu padrão, escala, ângulo e origem
- Layers e Linetypes
- Layouts, com seus nomes, tamanho de papel e ordem das abas, tudo o que está desenhado em cada um e suas viewports com escala e bloqueio — assim um layout volta intacto quando o arquivo é aberto de novo
- Sólidos como `SOLID` e referências de bloco como `INSERT` com seus valores de atributo; seus blocos são gravados como definições de bloco

O arquivo é escrito como DXF AC1032, então um desenho exportado do KulmanLab abre com sua anotação intacta em outras ferramentas compatíveis com DXF, em vez de chegar como geometria nua.

O que cada aplicação receptora faz com ele depois ainda varia — o suporte a DXF difere entre ferramentas, e uma mais antiga pode ignorar entidades que uma mais nova lê. Se um desenho precisa parecer idêntico em todo lugar, o [Print Manager](../print-manager/) o captura como PDF ou imagem.

## Unidades DXF

A lista **Unidades DXF**, abaixo das listas, define qual unidade o arquivo declara: Milímetros (o padrão), Centímetros, Metros, Polegadas, Pés ou Sem unidade. Os números são gravados exatamente como desenhados; só muda a unidade declarada, que é o que uma cortadora a laser ou outra ferramenta CAD lê para dimensionar a peça. A lista parte da linha **Unidades** em [Opções](../options/) toda vez que o Export Manager abre; uma unidade escolhida aqui vale só para aquela exportação, e a próxima parte de Opções de novo.

## Nome do arquivo exportado

O arquivo baixado recebe o nome do arquivo de desenho atual (ex. `myplan.json`). A extensão muda para corresponder ao formato escolhido. Um desenho que nunca recebeu nome é exportado como `drawing.dxf` ou `drawing.json`.

## Diferença entre Export Manager e Print Manager

| Recurso | Export Manager | Print Manager |
|---------|-----------------|-----------------|
| Saída | Arquivo fonte vetorial (.dxf / .json) | Imagem raster (.png / .jpeg / .webp / .pdf) |
| Editável em outras ferramentas | Sim (DXF) | Não |
| Preserva layers e linetypes | Sim | Não (renderizado plano) |
| Captura cotas e leaders | Sim | Sim |

Use o **Export Manager** quando precisar de um arquivo editável. Use o [Print Manager](../print-manager/) quando precisar de um instantâneo visual.

## Comandos relacionados

- [Import](../import/) — abrir um arquivo DXF ou JSON
- [Print Manager](../print-manager/) — exportar a tela como uma imagem PNG, JPEG, WebP ou PDF
- [File Manager](../file-manager/) — navegar por desenhos salvos no armazenamento do navegador
