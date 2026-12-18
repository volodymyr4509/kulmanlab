---
title: "Share — Envie um link que abre uma cópia do seu desenho pelo Google Drive"
description: "A janela Compartilhar salva o desenho no seu Google Drive e cria um link. Quem tiver o link abre uma cópia própria no KulmanLab, sem login, e o seu desenho nunca muda."
keywords: [compartilhar desenho CAD, link de DXF, compartilhar desenho online, Google Drive CAD compartilhamento, enviar link de arquivo CAD, compartilhar KulmanLab, ver desenho CAD por link, compartilhamento por link]
group: file
order: 5
---

# Compartilhar

O comando `Compartilhar` cria um link para o desenho atual. Ative o **Compartilhamento por link** e o KulmanLab salva o desenho no seu Google Drive e dá a você um link; quem o abrir recebe **uma cópia própria** no navegador, sem login. Nada do que a pessoa mudar chega ao seu desenho.

## Como compartilhar um desenho

1. Clique em **Compartilhar pelo Google Drive** no canto superior direito da tela, ou digite `Compartilhar` no terminal. A janela **Compartilhar** se abre.
2. Ative o **Compartilhamento por link**. Na primeira vez, o Google abre uma janela de login pedindo acesso aos arquivos que o KulmanLab salva no seu Drive.
3. O KulmanLab salva o desenho e mostra o link. Clique em **Copiar** e envie a quem deve ver o desenho.

Feche a janela com o ✕, clicando fora dela ou com `Escape`. O link continua funcionando depois que a janela é fechada.

## O que a janela mostra

- **O desenho.** O nome do arquivo, com as contagens de **Objetos**, **Camadas** e **Layouts** e o **Tamanho**, para você ver o que está sendo compartilhado.
- **Compartilhamento por link.** O interruptor. Desativado, o desenho não é compartilhado. Ativado, qualquer pessoa com o link pode abrir uma cópia.
- **Uma explicação curta.** O desenho é salvo como arquivo na pasta KulmanLab do seu Google Drive, e o KulmanLab só vê os arquivos que ele mesmo salvou ali. As pessoas abrem o link no KulmanLab sem login, cada uma recebe uma cópia própria, e desativar o compartilhamento ou excluir o arquivo faz o link deixar de abrir o desenho.
- **O estado da sincronização e o link**, quando o compartilhamento está ativo (abaixo).

## Mantendo o link atualizado

Um link abre o desenho **como estava na última sincronização**, não como está agora. Com o compartilhamento ativo, a janela mostra *Sincronizado com o Google Drive* com a hora, e compara o arquivo com o seu desenho pelo conteúdo:

| Mensagem | Significado |
|---|---|
| O link abre o desenho como está agora. | Nada mudou desde a última sincronização. |
| O desenho mudou desde então. Sincronize para compartilhar as alterações. | Você o editou. O botão **Sincronizar agora** fica em destaque. |

Clique em **Sincronizar agora** para salvar o desenho de novo no mesmo arquivo do Drive. O link em si nunca muda.

O arquivo é um JSON do desenho, o mesmo que o [Export Manager](../export-manager/) grava no Drive quando você exporta aquele desenho como JSON, então exportar lá também atualiza o que o link abre.

## O que a outra pessoa vê

Abrir o link carrega o KulmanLab, lê o arquivo do Drive e o guarda como um **novo desenho no navegador dela**. O terminal avisa: *<arquivo> aberto, compartilhado com você: é a sua própria cópia neste navegador, e o original não muda.* A barra de endereço volta ao endereço do próprio aplicativo, e o desenho fica no [File Manager](../file-manager/) dela como qualquer outro.

Um link colado numa aba em que o KulmanLab já está aberto também abre o desenho ali. Se o link foi desativado ou o arquivo excluído, a pessoa recebe o aviso *O desenho compartilhado não pode mais ser aberto*, e o desenho mais recente dela abre como de costume. Se a conexão falhar, o aviso pede que verifique a conexão e abra o link novamente.

## Parando o compartilhamento

Desative o **Compartilhamento por link**, ou exclua o arquivo do seu Google Drive. O link deixa de abrir o desenho. As cópias que as pessoas já fizeram continuam delas.

## Quando o compartilhamento falha

| Mensagem | O que fazer |
|---|---|
| O Google não permitiu um link público para este arquivo | Contas de trabalho e escola do Google costumam bloquear o compartilhamento fora da organização. Use uma conta pessoal, ou [exporte](../export-manager/) o arquivo e envie-o. |
| O acesso ao Google Drive não foi permitido | Você fechou ou recusou a janela do Google. Ative o interruptor de novo e permita o acesso. |
| A janela de login do Google foi bloqueada | Permita pop-ups para o site e tente novamente. |

## Bom saber

- O arquivo no Drive fica definido como **qualquer pessoa com o link pode ver**. Compartilhe o link apenas com quem deve ver o desenho.
- O compartilhamento precisa do Google. Em países onde o Google não é acessível, o botão Compartilhar e o comando `Compartilhar` não aparecem.

## Comandos relacionados

- [Export Manager](../export-manager/) — salve um DXF ou JSON no seu computador ou no Google Drive
- [Import](../import/) — abra um desenho do seu computador ou do Google Drive
- [File Manager](../file-manager/) — desenhos salvos no navegador, incluindo cópias compartilhadas que você abriu
