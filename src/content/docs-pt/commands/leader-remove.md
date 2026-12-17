---
title: "Comando LeaderRemove — Remover um Braço com Seta de um Multileader"
description: "O comando LeaderRemove remove um braço com seta de um multileader que tem dois ou mais. Passe o cursor próximo ao braço a remover — o braço mais próximo é destacado. O dogleg, o texto e os braços restantes são preservados."
keywords: [CAD leader remover braço, comando leaderremove, remover seta do leader, excluir braço multileader, kulmanlab]
group: markup
order: 3
---

# LeaderRemove

O comando `RemoverBraçoChamada` remove um braço com seta de um multileader existente. A etiqueta de texto, o dogleg e todos os braços restantes são preservados — apenas o braço selecionado é excluído. Um multileader com apenas um braço não pode ter seu braço removido.

## Removendo um braço

1. Digite `RemoverBraçoChamada` no terminal ou clique no botão **Remover braço chamada** na barra de ferramentas.
2. **Clique em um multileader** com dois ou mais braços (ignorado se exatamente um leader assim já estiver selecionado). Se o leader clicado tiver apenas um braço, o terminal mostra um erro e aguarda uma seleção válida.
3. **Mova o cursor próximo ao braço** que deseja remover — o braço mais próximo é destacado com um marcador.
4. **Clique** para remover esse braço.

O braço é removido e o comando permanece na mesma chamada, para que você possa remover mais braços dela. Ele termina sozinho quando resta um braço; pressione **Enter**, **Espaço** ou **Escape** para terminar antes. Para trabalhar em outra chamada, execute o comando novamente.

```
  Antes:                    Depois:
  ◄── braço 1               ◄── braço 1
       \                          \
        ●──── dogleg ──── texto    ●──── dogleg ──── texto
       /
  braço 2 ──►  ← este braço removido
```

## Como o braço mais próximo é determinado

O comando mede a distância do cursor a cada braço — o segmento reto da sua ponta até o dogleg. O braço com a menor distância é marcado na ponta e será removido ao clicar.

## Referência de teclado

| Tecla | Ação |
|-------|------|
| `Enter` / `Espaço` | Termina a remoção de braços |
| `Escape` | Termina o comando |

## Notas

- Um leader com **apenas um braço** é protegido — você deve primeiro adicionar um braço antes de poder remover um.
- A posição do dogleg e o conteúdo do texto são sempre preservados independentemente do braço removido.

## Comandos relacionados

| Comando | Função |
|---------|--------|
| [Leader](../leader/) | Cria um novo multileader do zero |
| [LeaderAdd](../leader-add/) | Adiciona um braço a um multileader existente |
