---
title: "Comando Hide — ocultar os objetos escolhidos"
description: "O comando Hide oculta os objetos escolhidos e deixa todo o resto como está, apenas durante a sessão — nada é excluído, alterado ou salvo."
keywords: ["ocultar objetos CAD", "ocultar entidades", "kulmanlab"]
group: layer
order: 7
---

# Hide

O comando `OcultarObjetos` oculta os **objetos escolhidos**, deixando todo o resto como está. Nada é excluído nem alterado. Use [Unisolate](../unisolate/) para mostrá-los de novo.

## Uso

1. Digite `OcultarObjetos`, ou escolha **Ocultar objetos** na lista abaixo do sinal de isolamento na barra.
2. Clique nos objetos a ocultar, ou clique em dois cantos de uma caixa. Clique de novo num objeto escolhido para retirá-lo da lista.
3. Pressione **Enter** ou **Space**. Os objetos escolhidos desaparecem, e o terminal informa quantos foram ocultados.

Se já houver objetos selecionados ao iniciar, o comando é executado sobre eles imediatamente.

## O que significa oculto

Objetos ocultos não são desenhados, escolhidos, selecionados, usados para snap, impressos nem usados como limites de hachura. [Fit](../fit/) e a área de ajustar tudo da janela de impressão também os ignoram.

## Apenas na sessão

A ocultação nunca é salva. Abrir outro desenho, ou reabrir este, mostra tudo, e a [exportação](../export-manager/) inclui todos os objetos. Enquanto houver algo oculto, o sinal de isolamento na barra fica aceso na cor de destaque.

---

*Relacionado: [Isolate](../isolate/), [Unisolate](../unisolate/), [LayerIsolate](../layer-isolate/)*
