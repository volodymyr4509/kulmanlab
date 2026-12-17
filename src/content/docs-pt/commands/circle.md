---
title: Comando Circle — Centro, Diâmetro, 2 e 3 Pontos
description: O comando Circle desenha um círculo pelo centro e raio ou diâmetro, pelas duas pontas de um diâmetro ou por três pontos. Os grips redimensionam arrastando, e ele vai e volta pelo DXF como entidade CIRCLE.
keywords: [comando circle CAD, desenhar círculo CAD, entrada raio círculo, redimensionar círculo grip, entidade CIRCLE DXF, kulmanlab]
group: shapes
order: 4
---

# Circle

O comando `Círculo` desenha um círculo de uma entre quatro formas; centro e raio é a inicial. Após o centro ser clicado você pode definir o raio clicando num segundo ponto no canvas ou digitando um número exato — ambas as opções estão disponíveis simultaneamente.

## Desenhar um círculo

1. Digite `Círculo` no terminal ou clique no botão **Circle** na barra de ferramentas.
2. **Clique no ponto central**, ou digite `X,Y` e pressione **Enter** para uma coordenada exata.
3. Defina o raio — escolha entre:
   - **Clique em qualquer ponto** no canvas — a distância do centro torna-se o raio, ou
   - **Digite o raio** e pressione **Enter** para um valor exato.

O círculo é posicionado imediatamente e o comando termina.

```
  centro ●
          \  pré-visualização da linha de raio
           \
            ● ← clique aqui, ou digite um número
```

Na fase do raio, a pré-visualização ao vivo mostra o círculo na distância atual do cursor e também desenha uma linha de raio do centro ao ponto atual.

## Entrada de coordenada para o centro

Em vez de clicar, você pode digitar a posição do centro:

1. Digite o valor X.
2. Pressione `,` — o terminal mostra `[X], [Y{cursor}]`.
3. Digite o valor Y.
4. Pressione **Enter** para posicionar o centro e avançar para a entrada do raio.

## Entrada de raio digitado

Após o centro ser posicionado, digitar constrói imediatamente um valor de raio:

| Tecla | Ação |
|-------|------|
| `0`–`9`, `.` | Acrescenta dígito ao valor do raio |
| `Backspace` | Apaga o último caractere digitado |
| `Enter` | Posiciona o círculo no raio digitado |

O valor acumulado é mostrado no prompt do terminal (depois de `Digite o raio ou [Diâmetro=desativado]:`). A pré-visualização atualiza para mostrar o raio digitado enquanto o cursor controla a direção do marcador da linha de raio.

## Outras formas de desenhar um círculo

| Forma | Como | Depois escolha |
|---|---|---|
| Centro, raio | o padrão | centro, depois raio |
| Centro, diâmetro | pressione `D` no prompt do raio | centro, depois diâmetro |
| 2 pontos | digite `2P` no primeiro prompt | as duas pontas de um diâmetro |
| 3 pontos | digite `3P` no primeiro prompt | três pontos no círculo |

Também é possível escolher a forma pela seta no botão **Circle**, ou mantendo o botão pressionado. O comando começa da forma como o último círculo foi desenhado, até a página ser recarregada. Três pontos em uma mesma linha não formam um círculo, então você pode escolher o terceiro de novo. As letras das opções seguem o idioma da interface.

## Referência de teclado

| Tecla | Ação |
|-------|------|
| `0`–`9`, `.`, `-` | Inicia entrada de coordenada X (escolha de pontos), ou dígito de raio (prompt de raio; sem `-`) |
| `,` | Bloqueia X e passa para entrada Y (fase centro) |
| `2P`, `3P` | Muda para a forma de 2 pontos ou de 3 pontos (primeiro prompt) |
| `D` | Informa um diâmetro em vez de um raio (prompt do raio) |
| `Backspace` | Apaga o último caractere digitado |
| `Enter` / `Espaço` | Confirma coordenada ou raio digitado |
| `Escape` | Cancela e reinicia |

## Edição com grips — redimensionamento do raio

Um círculo selecionado expõe cinco grips:

| Grip | Posição | Função |
|------|---------|--------|
| **Centro** | Ponto central | Move o círculo inteiro; raio inalterado |
| **Esquerda** | Ponto mais à esquerda (centro − raio) | Arraste para definir novo raio = distância ao centro |
| **Direita** | Ponto mais à direita (centro + raio) | Arraste para definir novo raio = distância ao centro |
| **Cima** | Ponto mais acima | Arraste para definir novo raio = distância ao centro |
| **Baixo** | Ponto mais abaixo | Arraste para definir novo raio = distância ao centro |

Todos os quatro grips cardinais se comportam de forma idêntica — o novo raio é igual à distância do centro à posição de arraste. O centro permanece fixo.

## Selecionar círculos

| Método | Comportamento |
|--------|--------------|
| **Clique** | Seleciona se o clique estiver próximo da circunferência |
| **Arrastar à direita** (estrito) | O retângulo delimitador completo (centro ± raio) deve estar dentro do retângulo |
| **Arrastar à esquerda** (cruzamento) | Qualquer parte da circunferência que cruze ou toque o limite do retângulo seleciona o círculo |

## Comandos de edição suportados

| Comando | Efeito no círculo |
|---------|-----------------|
| [Move](../move/) | Translada o centro; raio inalterado |
| [Copy](../copy/) | Cria um círculo idêntico num novo centro |
| [Rotate](../rotate/) | Roda o centro em torno do ponto base; raio inalterado |
| [Mirror](../mirror/) | Reflete o centro em relação ao eixo especular; raio inalterado |
| [Scale](../scale/) | Escala a posição do centro e multiplica o raio pelo fator de escala |
| [Offset](../offset/) | Cria um círculo concêntrico a raio maior ou menor |
| [Trim](../trim/) | Corta parte do círculo entre interseções, deixando um arco |
| [Fillet](../fillet/) | Une o círculo a outro objeto com um arco tangente |
| [Delete](../delete/) | Remove o círculo |

## Propriedades

**Gerais**

| Propriedade | Padrão | Significado |
|-------------|--------|-------------|
| Cor | 256 (ByLayer) | Índice de cor ACI |
| Camada | `0` | Atribuição de camada |
| Tipo de linha | ByLayer | Padrão de tipo de linha com nome |
| Escala do tipo de linha | 1 | Fator de escala no padrão de tipo de linha |
| Espessura de linha | ByLayer | Largura do traço na tela e na impressão |

**Geometria**

| Propriedade | Significado |
|-------------|-------------|
| Centro X / Centro Y | Coordenadas do ponto central |
| Raio | Raio do círculo em unidades de desenho |

## Circle vs Arc — quando usar cada um

| | Circle | Arc |
|---|--------|-----|
| Extensão | 360° completo | Parcial — definido por ângulo inicial e final |
| Como desenhar | Centro + raio | Três pontos na curva, ou [outras formas](../arc/) |
| Entrada digitada | Raio ou diâmetro | Ângulo, comprimento da corda, raio ou direção, conforme a forma |
| Grip de redimensionamento | 4 pontos cardinais | Pontos de início e fim (ângulo + raio) |
| Cotagem | Raio: [Dim Radius](../dim-radius/) · Diâmetro: [Dim Diameter](../dim-diameter/) | [Dim Radius](../dim-radius/) · [Dim Diameter](../dim-diameter/) |
| Ideal para | Furos completos, círculos de parafusos, elementos redondos | Chanfros, curvas parciais, percursos curvos |

## DXF — entidade CIRCLE

Os círculos são salvos como entidades `CIRCLE` no arquivo DXF. Coordenadas do centro, raio, cor, camada, tipo de linha, escala do tipo de linha e espessura de linha são todos mantidos sem perda. Qualquer aplicação compatível com DXF os lê como círculos padrão.
