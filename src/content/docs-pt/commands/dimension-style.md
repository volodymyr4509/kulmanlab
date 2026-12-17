---
title: "Comando DimensionStyle — criar e gerenciar estilos de cota nomeados"
description: "Crie e gerencie estilos de cota CAD nomeados para setas, linhas de extensão, marcas de centro, texto, precisão, alinhamento e compatibilidade com DXF DIMSTYLE."
keywords: [estilo de cota CAD, DIMSTYLE, gerenciador de cotas CAD, setas de cota, precisão de cota, marcas de centro, estilo de cota DXF, kulmanlab]
group: style
order: 8
---

# DimensionStyle

O comando `EstiloCota` abre uma janela para criar, editar, visualizar e selecionar estilos de cota nomeados. Cada nova cota linear, alinhada, de raio, de diâmetro ou angular copia o estilo *atual* quando é criada. As cotas existentes não ficam vinculadas ao estilo.

## Abrir a janela Estilo de cota

- Digite `EstiloCota` no terminal, **ou**
- Clique no rótulo do painel **Anotação** para abrir suas configurações e depois no botão **Estilo de cota**.

A lista à esquerda contém todos os estilos de cota visíveis. Uma marca de verificação identifica o estilo atual. Clique num estilo para editá-lo; use o lápis ao lado do nome para renomeá-lo.

## Linhas e setas

| Campo | O que controla |
|---|---|
| Seta 1 / Seta 2 | Os dois símbolos de ponta de seta. Podem ser escolhidos separadamente. |
| Tamanho da seta | Tamanho da ponta em unidades de desenho. |
| Afastamento das linhas de extensão | Espaço entre a geometria medida e o início de cada linha de extensão. |
| Prolongamento das linhas de extensão | Distância que cada linha de extensão avança além da linha de cota. |
| Marca de centro / Tamanho da marca de centro | `Nenhuma`, uma `Marca` central ou `Linhas` de centro para cotas de raio e diâmetro, mais o tamanho. |

## Texto

| Campo | O que controla |
|---|---|
| Estilo de texto | Preenchimento rápido, uma única vez, de Fonte, Altura do texto, Negrito, Itálico e Moldura do texto a partir de um [estilo de texto](../text-style/) nomeado. |
| Fonte / Altura do texto | Tipo de letra e altura do rótulo das novas cotas. |
| Negrito / Itálico / Moldura do texto | Formatação do rótulo e uma moldura retangular opcional. |
| Afastamento do texto | Espaço entre a linha de cota e o rótulo. |
| Alinhamento do texto | Uma de nove posições ao redor da linha de cota. |
| Texto alinhado | Gira o rótulo junto com a linha de cota em vez de mantê-lo horizontal. |
| Formato de unidades | Como os comprimentos são escritos: Científico, Decimal, Engenharia, Arquitetônico, Fracionário ou Sistema. |
| Precisão | Precisão de valores lineares, alinhados, de raio e de diâmetro, lida como o formato de unidade de comprimento a escreve. |
| Formato de unidades angulares | Como os ângulos são escritos: Graus decimais, Graus/minutos/segundos, Grados ou Radianos. |
| Precisão angular | Precisão dos valores angulares, lida como o formato de unidade angular a escreve. |

O Estilo de texto é um preenchimento rápido, não um vínculo permanente. Alterar um campo copiado não muda o estilo de texto de origem, e edições posteriores do estilo de texto não atualizam o estilo de cota.

A prévia usa os mesmos renderizadores do canvas. Alterne entre as amostras linear, raio, diâmetro e angular para conferir setas, marcas de centro, posição do texto, precisão e molduras antes de salvar.

## Criar, renomear e excluir estilos

- **Duplicar** copia o estilo selecionado com o próximo nome livre (`DimStyle1`, `DimStyle2`, …).
- Use o lápis na linha do estilo para renomeá-lo. `Standard` não pode ser renomeado.
- **Excluir** remove o estilo selecionado somente quando ele não é `Standard` nem o estilo atual.

Os nomes não podem ficar vazios, devem ser únicos mesmo entre os estilos ocultos e válidos para DXF. Nomes com `` < > / \ " : ; ? * | , = ` `` são rejeitados, e **OK** fica desativado até que todos os estilos visíveis tenham um nome válido.

Os estilos anotativos importados de um DXF ficam ocultos porque a escala anotativa ainda não é renderizada. Seus registros permanecem no desenho e são preservados na exportação.

## Definir o estilo atual

**Definir atual** torna o estilo selecionado o padrão para as próximas cotas. O menu ao lado de **Estilo de cota** nas configurações do painel Anotação oferece a mesma escolha sem abrir a janela.

Um estilo de cota é copiado no momento da criação. As cotas existentes não mudam quando o estilo de origem é editado, renomeado ou excluído. [Dimension Continue](../dim-continue/) copia a maior parte da aparência da cota base.

## Salvar as alterações

Não há cancelamento: as edições são salvas enquanto você trabalha — ao trocar de estilo, duplicar, excluir, definir o estilo atual ou fechar a janela. **OK**, o botão **✕**, um clique no fundo e `Escape` fecham e mantêm as alterações. Nada é salvo enquanto algum nome de estilo for inválido, então corrija-o antes de fechar.

## Compatibilidade DXF

O KulmanLab importa e exporta registros nomeados da tabela `DIMSTYLE`, incluindo pontas de seta separadas, tamanho da seta, afastamento e prolongamento das linhas de extensão, altura e afastamento do texto, fixação e alinhamento do texto, formato e precisão de unidades lineares e angulares, tipo e tamanho da marca de centro, molduras, referências a estilos de texto e o sinalizador anotativo. As substituições `DSTYLE` por entidade têm prioridade sobre o estilo nomeado ao importar um DXF. Fonte, negrito e itálico não são campos `DIMSTYLE`: só voltam por meio de um estilo de texto referenciado, diferente de `Standard`, que corresponda a eles.

Na exportação, os registros `STYLE` referenciados usam altura variável (`40 = 0`) e guardam a última altura usada no grupo `42`. Isso impede que uma altura fixa de estilo de texto substitua a altura de texto do próprio estilo de cota em outras aplicações CAD.

## Comandos relacionados

- [Dimension Linear](../dim-linear/)
- [Dimension Aligned](../dim-aligned/)
- [Dimension Continue](../dim-continue/)
- [Dimension Radius](../dim-radius/)
- [Dimension Diameter](../dim-diameter/)
- [Dimension Angular](../dim-angular/)
- [EstiloTexto](../text-style/)
