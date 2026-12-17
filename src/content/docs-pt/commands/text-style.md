---
title: "Comando TextStyle — criar e gerenciar estilos de texto nomeados"
description: "Crie e gerencie estilos de texto CAD nomeados com fonte, altura, negrito, itálico, espaçamento entre linhas, alinhamento e moldura. O novo texto usa o estilo atual."
keywords: [estilo de texto CAD, estilo de fonte CAD, estilo de texto nomeado, gerenciador de estilos de texto, moldura de texto CAD, espaçamento entre linhas CAD, alinhamento de texto CAD, estilo de texto DXF, kulmanlab]
group: style
order: 6
---

# TextStyle

O comando `EstiloTexto` abre uma janela que lista todos os estilos de texto nomeados do desenho. Crie estilos, edite seus padrões de formatação e escolha qual é o *atual*. Um novo [Texto](../text/) copia as configurações do estilo atual quando é criado.

## Abrir a janela Estilo de texto

- Digite `EstiloTexto` no terminal, **ou**
- Clique no rótulo do painel **Anotação** para abrir suas configurações e depois no botão **Estilo de texto**.

A janela abre como flutuante: todos os estilos listados à esquerda, as propriedades do selecionado à direita.

## A lista de estilos

Cada linha mostra o nome do estilo. Uma marca de verificação identifica o estilo *atual* — o usado pelo novo texto.

| Marca | Significado |
|--------|---------|
| ✓ | Este é o estilo *atual* — o novo texto copia seus padrões de formatação |

Clique numa linha para selecioná-la para edição; clique duas vezes para selecionar **e** torná-la atual de uma vez. Use o lápis ao lado do nome para renomeá-lo no lugar. `Standard` não pode ser renomeado.

## Editar um estilo

Com um estilo selecionado, suas propriedades ficam à direita:

| Campo | O que controla |
|-------|-------------------|
| Fonte | O tipo de letra, escolhido na mesma lista que o [FontManager](../font-manager/) gerencia — envie uma fonte personalizada lá e ela aparece aqui também. |
| Altura | Altura de texto positiva obrigatória. Estilos novos ou antigos com altura zero ou negativa usam `1`; o gerenciador aceita valores maiores que `0`. |
| Negrito / Itálico | Ative cada um de forma independente; a caixa de amostra acima é atualizada de imediato. |
| Espaçamento entre linhas | Multiplicador aplicado entre as linhas de texto. `1` usa o espaçamento normal; valores maiores afastam as linhas. |
| Alinhamento horizontal | Alinhamento de parágrafo padrão do novo texto: Esquerda, Centro, Direita ou Justificado. |
| Moldura | Desenha uma moldura retangular ao redor do novo texto criado com o estilo. |

A prévia desenha uma frase de teste em duas linhas com o mesmo renderizador do texto no canvas. Fonte, altura, negrito, itálico, moldura, espaçamento entre linhas e alinhamento horizontal são atualizados de imediato; a leitura de zoom mostra a escala usada para encaixar a prévia. Novos estilos começam com alinhamento à **Esquerda**.

Os estilos anotativos importados de um DXF ficam ocultos por enquanto porque a escala anotativa ainda não é renderizada. Seus registros são preservados, mas não podem ser selecionados nem editados nesta janela.

Um nome vazio, já usado por outro estilo ou com um caractere que um arquivo DXF não comporta (`` < > / \ " : ; ? * | , = ` ``) é rejeitado com um erro no próprio campo, e **OK** fica desativado até que todos os nomes sejam válidos.

## Criar e excluir estilos

- **Duplicar** copia o estilo selecionado — todos os seus padrões de formatação — com o próximo nome livre (`Style1`, `Style2`, …) e o seleciona para edição.
- **Excluir** remove o estilo selecionado, mas somente quando ele não é `Standard` nem o atual; caso contrário o botão fica desativado.

## Definir o estilo atual

**Definir atual** faz do estilo selecionado aquele com que o novo texto é criado, e fica desativado quando ele já é o atual. A mesma troca está disponível sem abrir a janela: o menu ao lado de **Estilo de texto** nas configurações do painel Anotação lista todos os estilos visíveis.

Um estilo é um *modelo no momento da criação*. Fonte, altura, negrito, itálico, espaçamento, alinhamento e moldura são copiados para a nova entidade de texto; ela não fica vinculada ao estilo. Editar ou excluir o estilo depois não altera o texto existente.

## Salvar as alterações

Não há cancelamento: as edições são salvas enquanto você trabalha — ao trocar de estilo, duplicar, excluir, definir o estilo atual ou fechar a janela. **OK**, o botão **✕**, um clique no fundo e `Escape` fecham e mantêm as alterações. Nada é salvo enquanto algum nome de estilo for inválido, então corrija-o antes de fechar.

## Referência de teclado

| Tecla | Ação |
|-----|--------|
| `↑` / `↓` | Move a seleção para cima ou para baixo na lista de estilos |
| `Escape` | Fecha a janela, mantendo as alterações |

## Comandos relacionados

| Comando | O que faz |
|---------|-------------|
| [Text](../text/) | Desenha um rótulo de texto — pega fonte, peso e altura do estilo de texto atual |
| [FontManager](../font-manager/) | Explorar, visualizar e enviar as fontes personalizadas usadas pelo campo Fonte |
| [MatchProperties](../match-properties/) | Copia a altura de uma entidade de texto para outras — não a fonte, o negrito nem o itálico |

## Compatibilidade DXF

Nome, arquivos de fonte, negrito, itálico e o sinalizador anotativo pertencem aos registros de estilo de texto DXF e são preservados na importação e na exportação. O KulmanLab grava o grupo STYLE `40` como `0` (altura variável) e guarda a última altura usada do estilo no grupo `42`; isso impede que uma altura STYLE fixa substitua a altura de texto própria de um estilo de cota em outras aplicações CAD. Moldura, espaçamento entre linhas e alinhamento horizontal são padrões por texto no KulmanLab, e não campos da tabela STYLE do DXF, por isso não são armazenados no estilo nomeado numa ida e volta DXF.
