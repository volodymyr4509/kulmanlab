---
title: Export Manager — Salvar Desenhos como DXF ou JSON no Computador ou no Google Drive
description: "Salve o desenho atual como DXF ou JSON, no seu computador ou no seu próprio Google Drive, marcando quais tipos de entidade e estilos entram. Ambos levam geometria, texto, cotas, chamadas, hachuras, sólidos e referências de bloco, além de layers e tipos de linha."
keywords: [exportar DXF, salvar DXF no Google Drive, exportar para o Google Drive, exportar arquivo CAD, baixar DXF navegador, salvar DXF online, exportar JSON CAD, exportação KulmanLab, baixar arquivo CAD, exportação DXF, salvar desenho em arquivo, download DXF]
group: file
order: 6
---

# Export Manager

O comando `GerenciadorExportação` salva o desenho atual como **DXF** para compatibilidade com outras ferramentas CAD ou como **JSON** para salvamentos de fidelidade total dentro do KulmanLab CAD. Ele vai para o seu computador como download, ou para uma pasta KulmanLab no seu próprio [Google Drive](#salvando-no-google-drive). Uma única lista de marcação decide o que entra no arquivo.

## Como exportar

1. Clique no botão **Export** da barra de ferramentas (ícone de download) no painel de arquivos, ou digite `GerenciadorExportação` no terminal.
2. A janela **Export Manager** se abre. À esquerda ficam os cartões **Formato** e **Salvar em**; à direita, em **Escolha o que incluir**, uma lista dos tipos de entidade do desenho e uma lista dos seus estilos, cada linha com uma caixa de seleção e uma contagem. Uma linha acima delas mostra, por exemplo, *12 de 12 objetos*.
3. Escolha **DXF** ou **JSON** em **Formato** e confira a lista **Unidades** ao lado.
4. Em **Salvar em**, escolha **Este computador** ou **Google Drive**.
5. Desmarque o que quiser deixar de fora. Tudo começa marcado.
6. Clique em **Exportar**. A janela fecha quando o arquivo foi baixado ou salvo no Drive.

Pressione `Escape`, clique em **Cancelar** ou no ✕, ou clique fora da janela para fechá-la sem exportar. A janela mantém um único tamanho, seja qual for o formato ou o destino. **Formato** e **Salvar em** são lembrados para a próxima vez; quem chega pela primeira vez começa em JSON e Google Drive.

## Escolher o que exportar

A lista **Objeto** tem uma linha para cada tipo que o desenho realmente contém, entre:

Lines · Circles · Arcs · Ellipses · Polylines · Splines · Points · Text · Radius Dimensions · Diameter Dimensions · Angular Dimensions · Linear Dimensions · Leaders · Hatches · Solids · Block References

A lista **Estilo** tem três linhas: estilos de texto, estilos de chamada e estilos de cota. Desmarcar um deles deixa no arquivo apenas seus estilos integrados, como `Standard`.

- **Uma seleção vale para os dois formatos.** O que você desmarca fica de fora seja o formato **JSON** ou **DXF**.
- **A caixa no cabeçalho de uma lista** marca ou desmarca a lista inteira.
- **As contagens são um instantâneo.** São tiradas quando a janela abre. Feche e reabra para renová-las.
- **A lista Entity abrange o espaço do modelo.** Ela conta e filtra apenas as entidades do espaço do modelo. Tudo o que estiver desenhado num layout, ou dentro de uma definição de bloco, vai para o arquivo independentemente do que estiver marcado.
- **Nada é apagado.** Desmarcar molda apenas o arquivo exportado; o desenho em si fica intacto.

**Linear Dimensions** cobre cotas lineares, alinhadas e contínuas: um mesmo tipo de entidade criado por três comandos diferentes. Raio, diâmetro e ângulo têm cada um sua linha.

Para um arquivo de corte, desmarque Text, as linhas de cotas, Leaders e Hatches e exporte como **DXF**, que deixa no espaço do modelo apenas a geometria de corte — veja [preparar um DXF para corte a laser](/pt/blog/prepare-dxf-for-laser-cutting/).

## Escolhendo um formato

O seletor **Formato** no alto da coluna da esquerda define o tipo de arquivo para o único botão **Exportar**.

| Formato | Extensão | Melhor para | Limitações |
|---------|----------|-------------|------------|
| **JSON** *(nativo)* | `.json` | Salvar o trabalho para reabrir no KulmanLab CAD | Não compatível com outras ferramentas CAD |
| **DXF** | `.dxf` | Compartilhar com FreeCAD, LibreCAD, etc. | Quanto sobrevive depende da aplicação que recebe |

**Quando usar JSON:** sempre que quiser salvar uma cópia completa do seu trabalho. JSON é o formato nativo do KulmanLab e preserva cada entidade exatamente — incluindo cotas, líderes, hachuras e todos os dados de camada.

**Quando usar DXF:** quando você precisar entregar o desenho para alguém que usa outro aplicativo CAD. O arquivo exportado usa o formato DXF AC1032 e pode ser aberto na maioria das ferramentas compatíveis com DXF.

## Salvando no Google Drive

Em **Salvar em**, escolha **Google Drive** para colocar o arquivo no seu próprio Drive em vez de baixá-lo. Uma nota sob a escolha diz para onde ele vai.

- **Uma pasta KulmanLab.** O arquivo vai para uma pasta chamada KulmanLab no seu Drive. O KulmanLab pede ao Google apenas acesso aos arquivos que ele mesmo salva (a permissão `drive.file`), então não alcança mais nada no seu Drive.
- **Salvar de novo atualiza o arquivo.** Exportar o mesmo desenho no mesmo formato outra vez sobrescreve o arquivo dele no Drive em vez de criar uma cópia. Um DXF e um JSON do mesmo desenho são dois arquivos separados.
- **Login.** Na primeira vez, o Google abre uma janela de login pedindo esse acesso. Depois disso o KulmanLab reaproveita o acesso enquanto ele durar, então você é perguntado com menos frequência. Você pode remover o acesso a qualquer momento nas permissões da sua conta Google.
- **Quando termina.** O terminal informa *Salvo no Google Drive* com o nome do arquivo.

Se o salvamento falhar, uma mensagem aparece ao lado de **Exportar** e a janela continua aberta para você tentar de novo:

| Mensagem | O que fazer |
|---|---|
| O acesso ao Google Drive não foi permitido | Você fechou ou recusou a janela do Google. Exporte de novo e permita o acesso. |
| A janela de login do Google foi bloqueada | Permita pop-ups para o site e tente novamente. |
| Não foi possível salvar no Google Drive | Verifique a conexão e tente novamente. |

Escolha **Este computador** e o navegador baixa o arquivo, geralmente para a pasta Downloads, e cada exportação cria um novo arquivo.

:::note Nem sempre disponível
O Google não é acessível em alguns países. Nesses lugares o cartão **Salvar em** fica oculto e o Export Manager apenas baixa.
:::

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

## Unidades

A lista **Unidades** sob **Formato** define qual unidade um DXF declara: milímetros (o padrão), centímetros, metros, polegadas, pés ou sem unidade. Os números são gravados exatamente como desenhados; só muda a unidade declarada, que é o que uma cortadora a laser ou outra ferramenta CAD lê para dimensionar a peça. Ela também aparece para JSON, mas só um DXF é gravado com unidade.

A lista parte da linha **Unidades** em [Opções](../options/) toda vez que o Export Manager abre; uma unidade escolhida aqui vale só para aquela exportação, e a próxima parte de Opções de novo.

## Nome do arquivo exportado

O arquivo recebe o nome do arquivo de desenho atual (ex. `myplan.json`), com a extensão trocada para corresponder ao formato escolhido, seja baixado ou salvo no Drive. Um desenho que nunca recebeu nome é exportado como `drawing.dxf` ou `drawing.json`.

## Diferença entre Export Manager e Print Manager

| Recurso | Export Manager | Print Manager |
|---------|-----------------|-----------------|
| Saída | Arquivo fonte vetorial (.dxf / .json) | Imagem raster (.png / .jpeg / .webp / .pdf) |
| Editável em outras ferramentas | Sim (DXF) | Não |
| Preserva layers e linetypes | Sim | Não (renderizado plano) |
| Captura cotas e leaders | Sim | Sim |

Use o **Export Manager** quando precisar de um arquivo editável. Use o [Print Manager](../print-manager/) quando precisar de um instantâneo visual.

## Comandos relacionados

- [Import](../import/) — abrir um arquivo DXF ou JSON, do seu computador ou do Google Drive
- [Compartilhar](../share/) — criar um link que abre uma cópia do desenho
- [Print Manager](../print-manager/) — exportar a tela como uma imagem PNG, JPEG, WebP ou PDF
- [File Manager](../file-manager/) — navegar por desenhos salvos no armazenamento do navegador
