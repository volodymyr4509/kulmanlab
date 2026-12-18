---
title: Import — Abrir Arquivos DXF ou JSON do Computador ou do Google Drive
description: "Use o comando Import para abrir arquivos DXF ou JSON do KulmanLab, do seu computador ou do Google Drive, no KulmanLab CAD. Suporta linhas, círculos, arcos, elipses, polilinhas, splines, pontos, texto, cotas, chamadas, hachuras, sólidos e referências de bloco."
keywords: [importar arquivo DXF, importar do Google Drive, abrir DXF no navegador, importar arquivo CAD online, abrir arquivo DXF, visualizador DXF navegador, importar JSON CAD, KulmanLab import, carregar desenho]
group: file
order: 1
---

# Import

O comando **Import** carrega um desenho existente no KulmanLab CAD, do seu computador ou do seu Google Drive. Tanto o formato **DXF** padrão quanto o formato **JSON** nativo do KulmanLab são suportados.

## Como importar um arquivo

1. Clique no botão **Import** na barra de ferramentas (ícone de pasta) no painel Arquivo no topo da tela. Um pequeno menu se abre com dois itens: **Deste computador** e **Do Google Drive**.
2. Escolha **Deste computador**, ou digite `Importar` no terminal. O seletor de arquivos do navegador se abre. Navegue até o arquivo de desenho e selecione-o.
3. O desenho é carregado no canvas e a viewport se ajusta automaticamente a todas as entidades. Em arquivos grandes, uma barra percorre a área abaixo da barra de ferramentas até o desenho aparecer.

Alternativamente, você pode arrastar e soltar um arquivo diretamente no canvas.

## Importando do Google Drive

Escolha **Do Google Drive** no menu Import, ou digite `ImportarGoogleDrive` no terminal.

1. Na primeira vez, o Google abre uma janela de login pedindo acesso. O KulmanLab pede apenas os arquivos que ele mesmo abre ou salva, nunca o resto do seu Drive.
2. O seletor de arquivos do próprio Google mostra os arquivos DXF e JSON em **Meu Drive** e **Compartilhados comigo**. Escolha um.
3. O arquivo é baixado e importado exatamente como um arquivo do seu computador — mesmos formatos, mesma nomenclatura, mesma barra de carregamento. O original no Drive é apenas lido, nunca alterado.

Um DXF que o Drive guarda com um tipo de arquivo genérico não aparece na lista; baixe-o e importe-o **deste computador**.

Se a importação falhar, o terminal diz o motivo: *Não foi possível abrir o arquivo do Google Drive — verifique sua conexão e tente novamente*, ou *Esse arquivo não está mais disponível no Google Drive* quando ele foi movido ou excluído. Onde o Google não é acessível, o botão Import pula o menu e vai direto ao seletor de arquivos.

## Formatos de arquivo suportados

| Formato | Extensão | Quando usar |
|---------|----------|-------------|
| **DXF** | `.dxf` | Desenhos de FreeCAD, LibreCAD, ou outras ferramentas CAD |
| **JSON** *(nativo)* | `.json` | Desenhos previamente salvos do KulmanLab CAD — fidelidade completa |

## O que é importado do DXF

O KulmanLab analisa os seguintes tipos de entidade DXF:

| Tipo de entidade | Código DXF | Notas |
|-----------------|------------|-------|
| Line | `LINE` | |
| Circle | `CIRCLE` | |
| Arc | `ARC` | |
| Ellipse | `ELLIPSE` | |
| Polyline | `LWPOLYLINE`, `POLYLINE` | Malhas poligonais e polyface são ignoradas |
| Spline | `SPLINE` | |
| Ponto | `POINT` | |
| Text | `TEXT`, `MTEXT` | |
| Dimension | `DIMENSION` | |
| Multileader | `MULTILEADER` | |
| Leader | `LEADER` | Lido como multichamada sem texto próprio; a anotação ao lado é lida como texto |
| Hatch | `HATCH` | O nome, a escala e o ângulo do padrão são lidos; um nome que não está na sua biblioteca de padrões recorre a ANSI31. Veja [Hatch](../hatch/) |
| Block Reference | `INSERT` | Desenhada como o arquivo a salvou: valores de atributo exibidos, entidades ocultas pelo estado de um bloco dinâmico deixadas de fora |
| Solid | `SOLID` | Preenchimento plano de três ou quatro cantos, como os trechos pretos de uma barra de escala |

Definições de camada tabelas de tipo de linha e estilos de texto, de linha de chamada e de cota também são importadas do arquivo DXF quando presentes.

Os layouts também são importados, cada um com seu tamanho de papel, suas viewports e entidades, e suas abas abrem na ordem do próprio arquivo. O que está desenhado num layout — um carimbo, uma moldura, notas — fica nesse layout em vez de ir parar no espaço do modelo.

Entidades que usam tipos DXF não suportados são ignoradas e listadas no terminal — o restante do desenho ainda é carregado.

## Nomenclatura de arquivos e armazenamento

O arquivo importado mantém seu nome original. Se esse nome já estiver em uso por outro desenho salvo, um sufixo estilo Finder/Explorer é adicionado automaticamente (`meuplano (2)`, `meuplano (3)`, …) para que a entrada existente nunca seja sobrescrita. Você pode renomear o arquivo depois pelo [File Manager](../file-manager/#renomeando-um-arquivo).

O desenho é automaticamente salvo no armazenamento do navegador (IndexedDB) após a importação, então aparece no painel [File Manager](../file-manager/) e sobrevive a recarregamentos de página. Se o navegador não consegue guardá-lo (o armazenamento está cheio ou bloqueado), o terminal avisa uma vez que suas alterações serão perdidas quando a aba fechar, e recomenda exportar o desenho para manter seu trabalho.

## O que acontece com o desenho atual

Importar substitui o canvas atual. Não há mesclagem ou acréscimo. O desenho que estava aberto já está salvo no armazenamento do navegador e pode ser reaberto pelo [File Manager](../file-manager/).

## Na inicialização

O KulmanLab reabre automaticamente o arquivo editado mais recentemente quando a página carrega. Se não existirem arquivos salvos, um desenho de exemplo padrão é carregado.

## Solução de problemas

| Problema | Causa provável | Solução |
|----------|---------------|---------|
| Canvas vazio após importação | O arquivo contém apenas tipos de entidade que não são lidos | Eles são ignorados — o terminal lista cada tipo ignorado com uma contagem, por exemplo `Could not read 3DFACE: 12`. Um arquivo que não é um desenho válido informa `Could not read <file>: not a valid drawing file` |
| Botão Import não faz nada | Navegador bloqueou o seletor de arquivo | Clique no botão mais uma vez; alguns navegadores requerem um novo gesto do usuário |
| Cotas parecem erradas | DXF de uma ferramenta que escreve geometria de cota não padrão | Re-exporte do aplicativo fonte usando uma versão DXF atual |

## Comandos relacionados

- [Export Manager](../export-manager/) — salvar o desenho atual como DXF ou JSON, no seu computador ou no Google Drive
- [Compartilhar](../share/) — enviar um link que abre uma cópia do desenho
- [File Manager](../file-manager/) — navegar e restaurar desenhos salvos no navegador
- [New File](../new-file/) — iniciar um desenho em branco
