---
title: "Comando Stretch — Mover Parte de uma Forma e Manter o Resto no Lugar"
description: "O comando Stretch move os pontos dos objetos selecionados que estão dentro da janela de seleção e deixa os outros onde estão, de modo que uma linha, polilinha, retângulo, arco, spline ou hachura muda de forma."
keywords: ["CAD comando stretch", "esticar objetos CAD", "janela cruzada esticar", "esticar vértices de polilinha", "alargar retângulo CAD", "kulmanlab"]
group: edit
order: 7
---

# Stretch

O comando `Esticar` move os pontos dos objetos selecionados que estão **dentro da janela com que você os selecionou** e deixa o resto onde está. Use-o para alongar uma peça, alargar um retângulo ou deslocar uma extremidade de um desenho sem redesenhá-lo.

## Esticar objetos

1. Digite `Esticar` (ou apenas `s`) no terminal, ou escolha **Stretch** no menu suspenso do painel Edit.
2. **Selecione com uma janela arrastada para a esquerda** (seleção cruzada) em volta dos pontos que deseja mover. Você pode adicionar mais janelas; pressione **Enter** ou **Espaço** para confirmar.
3. **Clique no ponto base**, ou digite `X,Y` e pressione **Enter**.
4. **Clique no destino**. Os pontos dentro das janelas se deslocam pela distância do ponto base ao destino, e a prévia mostra o resultado antes de você clicar.

Um objeto que está inteiramente dentro de uma janela se move por inteiro, como com [Move](../move/). O mesmo acontece com um objeto que você seleciona clicando nele. Para mudar uma forma, a janela precisa pegar alguns de seus pontos e deixar outros fora.

## Selecionar primeiro

Se você selecionar objetos com uma janela ou um laço e depois executar `Esticar`, o comando usa essas áreas e vai direto ao ponto base. Se a seleção contiver algo que nenhuma janela ou clique explica — depois de Selecionar tudo, ou depois de uma edição —, a seleção é limpa e você é solicitado a escolher novamente.

## O que se move

| Objeto | O que o Stretch faz |
|--------|---------------------|
| [Line](../line/) | Move cada extremidade que está dentro |
| [Polyline](../polyline/) e [Rectangle](../rectangle/) | Move os vértices que estão dentro; os segmentos de arco mantêm sua curvatura (bulge), então um segmento entre um vértice movido e um não movido muda de forma |
| [Arc](../arc/) e arcos elípticos | Com uma extremidade dentro, move essa extremidade e mantém o ângulo que o arco percorre; com as duas dentro, move o arco inteiro. Um arco elíptico mantém também a direção e a proporção de seus eixos |
| Splines | Move os pontos de ajuste que estão dentro, ou os pontos de controle se a spline não tiver pontos de ajuste |
| Preenchimentos sólidos | Move os cantos que estão dentro |
| [Hatch](../hatch/) | Move os cantos do contorno que estão dentro, ou segue as formas esticadas com ela — veja abaixo |
| [Circle](../circle/) e [Ellipse](../ellipse/) completa | Movem-se por inteiro quando o centro está dentro |
| [Text](../text/), [Point](../point/) e referências de bloco | Movem-se por inteiro quando seu ponto de inserção está dentro |
| Cotas [lineares](../dim-linear/) e [alinhadas](../dim-aligned/) | Movem os pontos medidos que estão dentro e mostram o novo valor. A linha de cota se move quando uma de suas extremidades está dentro. O texto deixado fora da janela mantém seu lugar em relação ao meio da linha |
| Cotas de [raio](../dim-radius/), [diâmetro](../dim-diameter/) e [angulares](../dim-angular/) | Movem cada um de seus pontos de definição e o texto que estão dentro, e medem novamente |
| [Chamadas](../leader/) | Movem as pontas das setas que estão dentro. O texto e seu patamar se movem juntos quando qualquer um dos dois está dentro |

## Esticar uma hachura com suas formas

Selecione uma hachura junto com os objetos que formam seu contorno, e suas arestas os seguem:

- Uma aresta apoiada em um objeto esticado segue esse objeto. Duas arestas assim se encontram onde seus objetos agora se cruzam.
- Uma aresta cujo objeto ficou no lugar não é dobrada: o canto se move ao longo dela, de modo que um lado sobre um círculo permanece no círculo.
- Uma aresta que não está apoiada em nenhum objeto esticado se move pelos seus próprios cantos.

O padrão só se move quando todo o contorno está dentro das janelas.

Objetos em layers congeladas ou bloqueadas não podem ser selecionados, portanto não são alterados.

## Direção e distância

Na etapa do destino, a direção trava no passo de rastreamento de ângulo definido em **ANGL**, como em [Move](../move/). Enquanto estiver travada, digite uma distância e pressione **Enter** para esticar exatamente essa distância.

## Referência de teclado

| Tecla | Ação |
|-------|------|
| `Enter` / `Espaço` | Confirma a seleção |
| `0`–`9`, `.`, `-` | Digita uma coordenada X, ou uma distância quando a direção está travada |
| `,` | Bloqueia X e move para entrada Y |
| `Backspace` | Exclui o último caractere digitado |
| `Enter` | Confirma a coordenada ou distância digitada |
| `Escape` | Cancela |

Os objetos permanecem selecionados depois de esticar. [Undo](../undo/) desfaz o estiramento inteiro.

---

*Relacionado: [Move](../move/) para mover objetos inteiros, [Scale](../scale/) para redimensioná-los e [Extend](../extend/) para alongar uma linha até um limite.*
