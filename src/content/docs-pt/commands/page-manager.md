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
- Clique com o botão direito em uma aba de layout na parte inferior e escolha **Page Manager**.

## Configurações

| Configuração | Descrição |
|-------------|-----------|
| **Layout** | A qual layout as configurações se aplicam |
| **Formato do papel** | Tamanho de folha padrão (A4, A3, A2, Carta, etc.) |
| **Orientação** | Retrato ou Paisagem |
| **Escala** | Como as unidades de desenho são mapeadas para o papel: escolha na lista ou digite a sua como tantos mm ou polegadas = tantas unidades |

Alterar o tamanho do papel ou a escala redimensiona proporcionalmente todos os viewports existentes no layout para que suas posições permaneçam corretas.

## Notas

- PageManager aplica-se apenas a layouts de papel. Não está disponível no espaço modelo.
- Alternar entre Model e um layout encerra o comando em execução, como o Escape, porque seus pontos pertencem ao espaço em que ele começou.
- Para adicionar um novo layout, clique no botão **+** na barra de abas na parte inferior.
- Para renomear ou excluir um layout, clique com o botão direito em sua aba.
- Para reordenar os layouts, arraste uma aba ao longo da barra de abas e solte-a onde ela deve ficar; Model continua em primeiro. A nova ordem é salva, pode ser desfeita e é gravada no DXF.
