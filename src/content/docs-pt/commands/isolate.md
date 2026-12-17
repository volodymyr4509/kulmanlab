---
title: "Comando Isolate — mostrar apenas os objetos escolhidos"
description: "O comando Isolate oculta tudo no espaço em que você desenha, exceto os objetos escolhidos, apenas durante a sessão — nada é excluído, alterado ou salvo."
keywords: ["isolar objetos CAD", "ocultar todo o resto", "kulmanlab"]
group: layer
order: 6
---

# Isolate

O comando `IsolarObjetos` oculta tudo no espaço em que você está desenhando **exceto os objetos escolhidos**, para que você trabalhe em uma parte de um desenho carregado. Nada é excluído nem alterado. Use [Unisolate](../unisolate/) para trazer tudo de volta.

## Uso

1. Digite `IsolarObjetos`, ou escolha **Isolar objetos** na lista abaixo do sinal de isolamento na barra (um quadrado, um círculo e um triângulo).
2. Clique nos objetos a manter visíveis, ou clique em dois cantos de uma caixa. Clique de novo num objeto escolhido para retirá-lo da lista.
3. Pressione **Enter** ou **Space**. Todo o resto desaparece.

Se já houver objetos selecionados ao iniciar, o comando é executado sobre eles imediatamente. Sem nada escolhido, Enter informa que nenhum objeto está selecionado.

## O que significa oculto

Objetos ocultos não são desenhados, escolhidos, selecionados, usados para snap, impressos nem usados como limites de hachura. [Fit](../fit/) e a área de ajustar tudo da janela de impressão também os ignoram, de modo que a parte isolada preenche a vista e a página.

## Apenas na sessão

A ocultação nunca é salva. Abrir outro desenho, ou reabrir este, mostra tudo, e a [exportação](../export-manager/) inclui todos os objetos. Enquanto houver algo oculto, o sinal de isolamento na barra fica aceso na cor de destaque.

## Observações

- Funciona no espaço em que você está desenhando: Modelo ou o layout atual.
- Para ocultar os objetos escolhidos, veja [Hide](../hide/). Para trabalhar com camadas em vez de objetos, veja [LayerIsolate](../layer-isolate/).

---

*Relacionado: [Hide](../hide/), [Unisolate](../unisolate/), [LayerIsolate](../layer-isolate/)*
