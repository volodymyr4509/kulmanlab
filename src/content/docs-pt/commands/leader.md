---
title: Comando Leader — Desenhar Anotações Multileader com Seta e Texto
description: "O comando Leader desenha uma chamada múltipla com ponta, cotovelo e texto. Novas chamadas usam o EstiloGuia atual e são gravadas em DXF."
keywords: [CAD comando leader, anotação multileader, leader CAD, anotação com seta, dogleg leader, direção texto CAD, kulmanlab]
group: markup
order: 1
---

# Leader

O comando `Chamada` desenha uma anotação multileader em quatro etapas: uma seta que toca um elemento, uma linha guia que se dobra no dogleg, uma âncora de texto e uma etiqueta digitada. A etiqueta é digitada no editor de texto.

## Anatomia de um multileader

```
  ◄── ponta da seta  (etapa 2 — toca o elemento)
      \
       \  linha guia
        \
         ●──── dogleg (etapa 3) ──── âncora do texto (etapa 4)
                                     Texto da etiqueta  (etapa 5)
```

- **Ponta da seta** — a extremidade pontiaguda posicionada no elemento a anotar.
- **Dogleg** — o cotovelo onde a linha guia se dobra em direção ao texto.
- **Âncora do texto** — onde a etiqueta é posicionada. O texto alinha à esquerda ou direita automaticamente.

## Desenhando um leader

1. Digite `Chamada` no terminal ou clique no botão **Leader** na barra de ferramentas.
2. **Clique na ponta da seta**, ou digite `X,Y` e pressione **Enter** para uma coordenada exata.
3. **Clique no dogleg** — a dobra no leader. Vale o travamento de ângulo (o passo definido em **ANGL**, 45° por padrão); digite um comprimento e pressione **Enter** para posicionamento preciso. Ou digite `X,Y` para uma coordenada absoluta.
4. **Clique na posição do texto** — onde a etiqueta é ancorada. As mesmas opções se aplicam: clique, travamento de ângulo + comprimento, ou `X,Y`.
5. **Digite a etiqueta** no editor de texto, que abre na posição do texto. Pressione **Escape** para confirmá-la e fechar o editor.

## Entrada de coordenadas (todas as fases de posicionamento de ponto)

Em qualquer etapa de seleção de ponto (ponta, dogleg, posição do texto) você pode digitar uma coordenada exata em vez de clicar:

1. Digite o valor X (dígitos, `.` ou `-`).
2. Pressione `,` — o terminal mostra `[X], [Y{cursor}]` confirmando que X está bloqueado.
3. Digite o valor Y.
4. Pressione **Enter** para posicionar o ponto.

## Travamento de ângulo (etapas 3 e 4)

Após cada ponto posicionado, o comando encaixa no passo de rastreamento de ângulo (45° por padrão) quando o cursor está suficientemente longe. Enquanto travado:
- A prévia encaixa no eixo.
- Digite um comprimento e pressione **Enter** para posicionar o próximo ponto nessa distância exata.

O travamento de ângulo e a entrada de coordenadas são mutuamente exclusivos — uma vez que você digita um dígito sem uma `,` anterior, o comando o interpreta como distância (o travamento de ângulo deve estar ativo). Para inserir uma coordenada absoluta, comece com o número X seguido de uma vírgula.

## Edição da etiqueta de texto

A etiqueta é digitada no mesmo [editor de texto](../../interface/text-editor/) que o [Text](../text/) usa, em **rich** mode: **Enter** insere uma quebra de linha e **Escape** confirma a etiqueta e fecha o editor.

## Direção automática do texto

O alinhamento do texto ajusta com base na posição do cursor em relação ao dogleg:

| Posição do cursor | Direção do texto |
|------------------|-----------------|
| À **direita** do dogleg | Da esquerda para direita a partir da âncora do texto |
| À **esquerda** do dogleg | Da direita para esquerda (ancorado no lado direito) |

Nenhum ajuste manual necessário — mova o cursor para o lado onde deseja a etiqueta e ela alinha corretamente.

## Referência de teclado

**Fases de posicionamento de ponto (ponta, dogleg, posição do texto)**

| Tecla | Ação |
|-------|------|
| `0`–`9`, `.`, `-` | Começa a digitar a coordenada X (depois `,` para bloquear X e digitar Y) |
| `,` | Confirma X e move para entrada Y |
| `0`–`9`, `.`, `-` | Acumula distância quando travado por ângulo |
| `Backspace` | Exclui o último caractere digitado |
| `Enter` | Confirma a coordenada ou distância digitada |

Enquanto o editor de texto está aberto, valem as teclas dele — veja [Editor de Texto](../../interface/text-editor/).

| Tecla | Ação |
|-------|------|
| `Escape` | Cancela o comando (fases de ponto), ou confirma a etiqueta (editor de texto) |

## Editar um leader existente

**Duplo clique** num multileader posicionado para reabrir o editor de texto em **rich** mode. Em rich mode você pode aplicar negrito, itálico e substituições de fonte ou altura por caractere, e inserir quebras de linha com `Enter`. Pressione **Escape** para confirmar e fechar.

Consulte [Editor de Texto — rich mode](../../interface/text-editor/#rich-mode) para a referência completa.

## Adicionando e removendo braços

- Para adicionar um braço com seta extra a um leader existente: [LeaderAdd](../leader-add/)
- Para remover um braço de um leader com dois ou mais: [LeaderRemove](../leader-remove/)

## Compatibilidade com DXF

O KulmanLab lê e grava entidades `MULTILEADER` e registros `MLEADERSTYLE` nomeados. Pontas, braços, geometria do patamar, texto e formatação, fixação, rotação e moldura são preservados quando o DXF oferece suporte. Uma chamada não fica ligada a um estilo nomeado: as chamadas exportadas referenciam `Standard`.
