---
title: "Comando LeaderStyle — criar e gerenciar estilos de linha de chamada nomeados"
description: "Crie e gerencie estilos de linha de chamada CAD nomeados com ponta de seta, tamanho, afastamento do patamar, fixação do texto, rotação, fonte, altura, formatação e moldura."
keywords: [estilo de linha de chamada CAD, estilo multileader, MLEADERSTYLE, ponta de seta CAD, fixação do texto, afastamento do patamar, estilo de linha de chamada DXF, kulmanlab]
group: style
order: 7
---

# LeaderStyle

O comando `EstiloGuia` abre uma janela para criar, editar e selecionar estilos de linha de chamada nomeados. Cada novo [Leader](../leader/) copia as configurações de linha e de texto do estilo *atual* quando é criado.

## Abrir a janela Estilo de linha de chamada

- Digite `EstiloGuia` no terminal, **ou**
- Clique no rótulo do painel **Anotação** para abrir suas configurações e depois no botão **Estilo de linha de chamada**.

A lista à esquerda contém todos os estilos de linha de chamada visíveis. Uma marca de verificação identifica o estilo atual. Clique num estilo para editá-lo; use o lápis ao lado do nome para renomeá-lo.

## Configurações da linha de chamada

| Campo | O que controla |
|---|---|
| Fixação do texto | Onde o patamar encontra o rótulo: Topo, Meio, Base ou Sublinhado |
| Ponta da seta | O símbolo na ponta de cada braço, escolhido no seletor visual de pontas |
| Tamanho da seta | O tamanho da ponta em unidades de desenho |
| Afastamento do patamar | Espaço entre a extremidade do patamar e o texto |
| Rotação do texto | Rotação do rótulo em graus; limpar o campo volta para `0` |

## Configurações de texto

| Campo | O que controla |
|---|---|
| Estilo de texto | Preenche rapidamente Fonte, Altura do texto, Negrito e Itálico a partir de um [estilo de texto](../text-style/) nomeado |
| Fonte | Tipo de letra do rótulo da nova linha de chamada |
| Altura do texto | Altura do rótulo em unidades de desenho |
| Negrito / Itálico | Padrões de formatação independentes |
| Moldura do texto | Desenha uma moldura retangular ao redor do rótulo |

O Estilo de texto é um preenchimento rápido único, não um vínculo permanente. Editar um valor copiado não muda o estilo de texto de origem, e alterações posteriores nesse estilo não atualizam o estilo de linha de chamada.

A prévia usa o mesmo renderizador de multileader do canvas e é atualizada de imediato. O valor de zoom mostra a escala usada para encaixar a seta, o patamar e o texto completos na prévia.

## Criar, renomear e excluir estilos

- **Duplicar** copia o estilo selecionado com o próximo nome livre (`Leader1`, `Leader2`, …).
- Use o lápis na linha do estilo para renomeá-lo. `Standard` não pode ser renomeado.
- **Excluir** remove o estilo selecionado somente quando ele não é `Standard` nem o estilo atual.

Os nomes não podem ficar vazios, devem ser únicos mesmo entre os estilos ocultos e válidos para DXF. Nomes com `` < > / \ " : ; ? * | , = ` `` são rejeitados, e **OK** fica desativado até que todos os estilos visíveis tenham um nome válido.

Os estilos anotativos importados de um DXF ficam ocultos por enquanto porque a escala anotativa ainda não é renderizada. Seus registros permanecem no desenho e são preservados.

## Definir o estilo atual

**Definir atual** torna o estilo selecionado o padrão para as próximas linhas de chamada. O menu ao lado de **Estilo de linha de chamada** nas configurações do painel Anotação oferece a mesma escolha sem abrir a janela.

Um estilo de linha de chamada é copiado no momento da criação. As linhas existentes não ficam vinculadas e não mudam quando um estilo é editado, renomeado ou excluído.

## Salvar as alterações

Não há cancelamento: as edições são salvas enquanto você trabalha — ao trocar de estilo, duplicar, excluir, definir o estilo atual ou fechar a janela. **OK**, o botão **✕**, um clique no fundo e `Escape` fecham e mantêm as alterações. Nada é salvo enquanto algum nome de estilo for inválido, então corrija-o antes de fechar.

| Tecla | Ação |
|---|---|
| `↑` / `↓` | Percorre a lista de estilos quando o foco não está num campo |
| `Escape` | Fecha a janela, mantendo as alterações |

## Compatibilidade DXF

O KulmanLab importa e exporta registros `MLEADERSTYLE`. Nome, ponta da seta, tamanho da seta, afastamento do patamar, altura do texto, fixação do texto, moldura e o sinalizador anotativo fazem a ida e volta como campos do estilo nomeado. Na exportação, o grupo `342` aponta para o estilo de texto cuja fonte, negrito, itálico e altura coincidem com o estilo de linha de chamada, recorrendo a `Standard` quando nenhum coincide. Essa referência DXF não transforma o preenchimento rápido do aplicativo num vínculo permanente. A rotação do texto não é armazenada no registro de estilo. A única configuração de Fixação do texto é gravada nos campos de fixação esquerdo e direito, permanecendo correta quando a linha muda de lado.

## Comandos relacionados

| Comando | O que faz |
|---|---|
| [Leader](../leader/) | Desenha um multileader com o estilo atual |
| [LeaderAdd](../leader-add/) | Adiciona um braço com ponta de seta a uma linha existente |
| [LeaderRemove](../leader-remove/) | Remove um braço de uma linha com vários braços |
| [EstiloTexto](../text-style/) | Fornece configurações de texto pelo seletor de preenchimento rápido |
