---
title: Comando PageManager — Editar Formato de Papel e Escala do Layout
description: O comando PageManager abre o painel de configurações de página para um layout, onde você pode alterar o formato do papel, a orientação e a escala das unidades de desenho.
keywords: [page manager, configurações de layout, formato de papel, escala de desenho, espaço de layout, kulmanlab]
group: layouts
order: 3
---

# PageManager

O comando `GerenciadorPáginas` abre a caixa de diálogo de configurações de página para um layout, permitindo que você altere o formato do papel, a orientação e a escala entre unidades de desenho e papel.

## Abrindo o Page Manager

- Digite `GerenciadorPáginas` no terminal, **ou**
- Clique com o botão direito em uma aba de layout na parte inferior (ou no canvas enquanto estiver nesse layout) e escolha **Configurar página**.

## Configurações

| Configuração | Descrição |
|-------------|-----------|
| **Layout** | A qual layout as configurações se aplicam |
| **Tamanho da página** | Tamanho de folha padrão (A4, A3, A2, Carta, etc.) |
| **Orientação** | Retrato ou Paisagem |
| **Escala** | Como as unidades de desenho são mapeadas para o papel: escolha na lista ou digite a sua como tantos mm ou polegadas = tantas unidades |

Clique em **OK** ou pressione `Enter` para aplicar; **Cancelar**, `Escape` ou um clique fora da janela fecha-a sem alterações.

Alterar a escala redimensiona proporcionalmente todas as janelas existentes no layout para que fiquem no mesmo lugar da folha. Alterar apenas o tamanho da página deixa as janelas como estão.

## Notas

- PageManager aplica-se apenas a layouts de papel. Executado a partir do espaço Modelo, abre no primeiro layout; escolha outro na linha **Layout**.
- Alternar entre Model e um layout encerra o comando em execução, como o Escape, porque seus pontos pertencem ao espaço em que ele começou.
- Para adicionar um novo layout, clique no botão **+** na barra de abas na parte inferior.
- Para renomear ou excluir um layout, clique com o botão direito em sua aba.
- Para reordenar os layouts, arraste uma aba ao longo da barra de abas e solte-a onde ela deve ficar; Model continua em primeiro. A nova ordem é salva, pode ser desfeita e é gravada no DXF.
