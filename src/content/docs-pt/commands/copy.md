---
title: Comando Copy — Duplicar Entidades numa Nova Posição
description: O comando Copy cria duplicatas transladadas de entidades selecionadas deixando os originais no lugar. Suporta pré-seleção, bloqueio de ângulo e entrada de distância exata. O comando continua posicionando cópias até você encerrá-lo; os originais permanecem inalterados.
keywords: [comando copy CAD, duplicar entidades CAD, copiar objetos CAD, clonar geometria CAD, bloqueio ângulo cópia, distância exata cópia, kulmanlab]
group: edit
order: 2
---

# Copy

O comando `Copiar` cria duplicatas transladadas de entidades selecionadas e as posiciona deslocadas de um ponto base a um destino — os originais ficam exatamente onde estão. Essa é a diferença fundamental em relação ao [Move](../move/): Copy adiciona novas entidades ao desenho; Move reposiciona as existentes.

## Duas formas de começar

**Pré-selecionar, depois copiar** — selecione as entidades primeiro, depois ative:

1. Selecione uma ou mais entidades no canvas.
2. Digite `Copiar` no terminal ou clique no botão **Copy** na barra de ferramentas.
3. **Clique no ponto base**, ou digite `X,Y` e pressione **Enter** para uma coordenada exata.
4. **Clique no destino** — as duplicatas aparecem no deslocamento base→destino. A entrada de coordenadas também funciona aqui.

**Ativar, depois selecionar** — inicie o comando sem nada selecionado:

1. Digite `Copiar` ou clique no botão da barra de ferramentas.
2. **Selecione os objetos** — clique para alternar entidades individuais, ou arraste para selecionar por área.
3. Pressione **Enter** ou **Espaço** para confirmar a seleção.
4. **Clique no ponto base**, depois **clique no destino** (entrada de coordenadas disponível em ambos os passos).

```
  Antes:                Depois:
  [entidade A]          [entidade A]  ← originais intactos
  [entidade B]          [entidade B]
                        [cópia de A] ← novas entidades
                        [cópia de B]
```

Uma pré-visualização fantasma das cópias acompanha o cursor do ponto base ao destino.

## Entrada de coordenadas

No passo do ponto base ou destino, digite uma posição exata em vez de clicar:

1. Digite o valor X.
2. Pressione `,` — o terminal mostra `[X], [Y{cursor}]`.
3. Digite o valor Y.
4. Pressione **Enter** para confirmar.

## Bloqueio de ângulo e distância exata

Após o ponto base ser definido o comando encaixa no passo de rastreamento de ângulo (45° por padrão, definido em **ANGL**) quando o cursor está suficientemente longe e próximo do eixo. Enquanto bloqueado, digite uma distância e pressione **Enter** para posicionar as cópias exatamente nesse deslocamento.

| Tecla | Ação |
|-------|------|
| `0`–`9`, `.` | Acrescenta ao valor de distância |
| `-` | Distância negativa — inverte direção ao longo do eixo (apenas primeiro caractere) |
| `Backspace` | Apaga o último caractere digitado |
| `Enter` | Posiciona cópias à distância digitada |

## Referência de teclado

| Tecla | Ação |
|-------|------|
| `Enter` / `Espaço` | Confirma seleção e avança para a fase de ponto base |
| `0`–`9`, `.`, `-` | Inicia entrada de coordenada X, ou distância com bloqueio de ângulo ativo |
| `,` | Bloqueia X e passa para entrada Y |
| `Backspace` | Apaga o último caractere digitado |
| `Enter` | Confirma coordenada ou aplica cópia à distância digitada |
| `Enter` / `Espaço` (nada digitado) | Encerra depois de posicionar cópias |
| `Escape` | Cancela e reinicia |

## Seleção durante o comando

| Método | Comportamento |
|--------|--------------|
| **Clique** | Alterna a entidade sob o cursor para dentro/fora da seleção |
| **Arrastar à direita** (estrito) | Adiciona entidades completamente dentro do retângulo |
| **Arrastar à esquerda** (cruzamento) | Adiciona entidades que cruzam o limite do retângulo |
| **Enter** / **Espaço** | Confirma a seleção |

## Posicionar várias cópias

O comando permanece ativo após uma cópia: cada novo destino posiciona outro conjunto, medido a partir do mesmo ponto base. Pressione **Enter** ou **Espaço** para encerrar (quando nada está sendo digitado), o que também limpa a seleção, ou pressione **Escape**.

## Copy vs Move

| | Copy | Move |
|---|------|------|
| Originais | Permanecem no lugar | Removidos da posição original |
| Contagem resultante | Aumenta pelo número de entidades copiadas | Inalterada |
| Após a operação | O comando continua posicionando cópias até ser encerrado | O comando termina, entidades movidas selecionadas |
| Ideal para | Geometria repetida, layouts simétricos | Reposicionamento de geometria |

## Entidades suportadas

Copy funciona em todos os tipos de entidade. Todas as entidades implementam `translate(dx, dy)` internamente, portanto nenhuma é excluída.
