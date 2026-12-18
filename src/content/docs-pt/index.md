---
title: KulmanLab CAD — Referência de comandos
description: Referência de comandos KulmanLab CAD — guia completo de todos os comandos de desenho, edição, anotação, camadas, medição e arquivo no KulmanLab CAD.
keywords: [KulmanLab, KulmanLab CAD, comandos CAD, CAD gratuito navegador, editor DXF online, comandos de desenho, kulmanlab]
group: overview
order: 1
---

# KulmanLab CAD — Referência de comandos

Bem-vindo à referência de comandos do **KulmanLab CAD**. O [KulmanLab CAD](https://kulmanlab.com) é uma ferramenta CAD gratuita baseada em navegador para desenhar, editar e exportar arquivos DXF — sem instalação necessária. Use a barra lateral para navegar por todos os comandos disponíveis agrupados por painel.

## Formas

| Comando | O que faz |
|---------|-----------|
| [Line](./commands/line/) | Desenha um segmento de linha entre dois pontos |
| [Polyline](./commands/polyline/) | Desenha um caminho aberto com múltiplos segmentos |
| [Rectangle](./commands/rectangle/) | Desenha um retângulo alinhado aos eixos |
| [Polygon](./commands/polygon/) | Desenhe um polígono regular a partir do centro ou de um lado |
| [Circle](./commands/circle/) | Desenha um círculo pelo centro e raio ou diâmetro, ou por dois ou três pontos |
| [Arc](./commands/arc/) | Desenha um arco por três pontos, ou a partir do início, centro, fim, ângulo, comprimento, direção ou raio |
| [Ellipse](./commands/ellipse/) | Desenha uma elipse pelo centro e dois eixos |
| [Hatch](./commands/hatch/) | Preenche a região que envolve um ponto clicado com um padrão |
| [Spline CV](./commands/spline-cv/) | Desenha uma spline posicionando vértices de controle |
| [Spline Fit](./commands/spline-fit/) | Desenha uma spline que passa pelos pontos clicados |
| [Point](./commands/point/) | Coloca pontos em posições clicadas ou digitadas |
| [Point Divide](./commands/point-divide/) | Coloca pontos que dividem um objeto em comprimentos iguais |
| [Point Interval](./commands/point-interval/) | Coloca pontos a uma distância fixa ao longo de um objeto |

## Editar

| Comando | O que faz |
|---------|-----------|
| [Move](./commands/move/) | Move as entidades selecionadas para uma nova posição |
| [Copy](./commands/copy/) | Copia as entidades selecionadas para uma nova posição |
| [Rotate](./commands/rotate/) | Gira as entidades selecionadas em torno de um ponto base |
| [Mirror](./commands/mirror/) | Espelha as entidades selecionadas em relação a uma linha |
| [Scale](./commands/scale/) | Escala as entidades selecionadas em torno de um ponto base |
| [Align](./commands/align/) | Translada, roda e escala opcionalmente entidades usando pares de pontos |
| [Stretch](./commands/stretch/) | Move os pontos dentro da janela de seleção e mantém o resto no lugar |
| [Delete](./commands/delete/) | Exclui as entidades selecionadas do desenho |
| [Trim](./commands/trim/) | Apara uma linha, arco, círculo, elipse, polilinha ou spline nas suas interseções |
| [Extend](./commands/extend/) | Estende uma linha, arco, elipse ou polilinha aberta até o limite mais próximo |
| [Offset](./commands/offset/) | Cria uma cópia paralela de uma entidade a uma distância definida |
| [Fillet](./commands/fillet/) | Arredonda um canto entre duas linhas, arcos, círculos ou segmentos de polilinha com um arco tangente |
| [Chamfer](./commands/chamfer/) | Cria um chanfro diagonal entre duas linhas ou polilinhas |
| [Explode](./commands/explode/) | Separar uma polilinha em linhas e arcos, ou um bloco no que ele desenha |
| [Clipboard Copy](./commands/clipboard-copy/) | Copia a seleção para a área de transferência do sistema |
| [Clipboard Paste](./commands/clipboard-paste/) | Cola entidades da área de transferência do sistema |
| [Undo](./commands/undo/) | Desfaz a última ação |
| [Redo](./commands/redo/) | Refaz a última ação desfeita |
| [Array Grid](./commands/array-grid/) | Repete entidades em uma grade retangular de linhas e colunas |
| [Array Polar](./commands/array-polar/) | Repete objetos em torno de um ponto central |

## Anotação

| Comando | O que faz |
|---------|-----------|
| [Text](./commands/text/) | Coloca uma etiqueta de texto na tela |
| [Leader](./commands/leader/) | Desenha uma anotação multileader com ponta de seta e texto |
| [LeaderAdd](./commands/leader-add/) | Adiciona um braço extra a um multileader existente |
| [LeaderRemove](./commands/leader-remove/) | Remove um braço de um multileader existente |
| [Dimension Linear](./commands/dim-linear/) | Adiciona uma cota horizontal ou vertical |
| [Dimension Aligned](./commands/dim-aligned/) | Adiciona uma cota alinhada a dois pontos |
| [Dimension Continue](./commands/dim-continue/) | Encadeia uma nova cota a partir da última |
| [Dimension Radius](./commands/dim-radius/) | Adiciona uma cota de raio a um círculo ou arco |
| [Dimension Diameter](./commands/dim-diameter/) | Adiciona uma cota de diâmetro a um círculo ou arco |
| [Dimension Angular](./commands/dim-angular/) | Adiciona uma cota angular a duas linhas, um arco ou um círculo |

## Camada

| Comando | O que faz |
|---------|-----------|
| [LayerManager](./commands/layer-manager/) | Adicione camadas e edite para cada uma o congelamento, o bloqueio, a impressão, a cor, a espessura e o tipo de linha |
| [LayerMakeCurrent](./commands/layer-make-current/) | Define a camada ativa para corresponder à camada da entidade clicada |
| [LayerMatch](./commands/layer-match/) | Reatribui as entidades selecionadas à camada de uma entidade de origem |
| [LayerIsolate](./commands/layer-isolate/) | Congela todas as camadas exceto as das entidades selecionadas |
| [LayerUnfreezeAll](./commands/layer-unfreeze-all/) | Descongela todas as camadas de uma vez |
| [Isolate](./commands/isolate/) | Oculta tudo, exceto os objetos escolhidos |
| [Hide](./commands/hide/) | Oculta os objetos escolhidos |
| [Unisolate](./commands/unisolate/) | Mostra tudo o que Isolate e Hide esconderam |

## Layouts

| Comando | O que faz |
|---------|-----------|
| [ViewportRectangle](./commands/viewport-rectangle/) | Cria uma viewport em um layout papel selecionando dois cantos |
| [ViewportCopy](./commands/viewport-copy/) | Duplica uma viewport para uma nova posição |
| [PageManager](./commands/page-manager/) | Edita o formato de papel e a escala de um layout |

## Blocos

| Comando | O que faz |
|---------|-----------|
| [Block Create](./commands/block-create/) | Criar um bloco a partir de objetos |
| [Block Insert](./commands/block-insert/) | Colocar um bloco escolhido entre pré-visualizações dos blocos do desenho |

## Navegar

| Comando | O que faz |
|---------|-----------|
| [Pan](./commands/pan/) | Clique e arraste para mover a viewport |
| [Zoom In](./commands/zoom-in/) | Amplia a viewport |
| [Zoom Out](./commands/zoom-out/) | Reduz a viewport |
| [Fit](./commands/fit/) | Ajusta todas as entidades na viewport |
| [Object Snap Settings](./commands/object-snap-settings/) | Configurações de desenho: snaps de objeto, rastreamento, grade e entrada em uma única janela |
| [Opções](./commands/options/) | Tema, cor de destaque, brilho ao passar, idioma e unidade DXF |
| [Help](./commands/help/) | Endereço de contato e os detalhes técnicos que um relato de erro precisa |

## Medir

| Comando | O que faz |
|---------|-----------|
| [Measure](./commands/measure/) | Lê distâncias, comprimentos, ângulos e áreas ao redor do cursor |
| [Distance](./commands/distance/) | Mede a distância entre dois pontos |
| [Angle](./commands/angle/) | Mede o ângulo entre três pontos |
| [Area](./commands/area/) | Mede a área e o perímetro de um polígono |

## Estilos

| Comando | O que faz |
|---------|-----------|
| [Match Properties](./commands/match-properties/) | Copia cor, camada e outras propriedades de uma entidade para outras |
| [Font Manager](./commands/font-manager/) | Navegue, selecione e envie fontes TTF personalizadas |
| [FontAdd](./commands/font-add/) | Envie uma fonte TTF personalizada diretamente pelo terminal |
| [Hatch Manager](./commands/hatch-manager/) | Navegue pela biblioteca de padrões de hatch e envie arquivos .pat |
| [HatchAdd](./commands/hatch-add/) | Envia um arquivo de padrões .pat pelo terminal |
| [EstiloTexto](./commands/text-style/) | Criar e gerenciar estilos de texto nomeados para novos textos |
| [EstiloGuia](./commands/leader-style/) | Criar e gerenciar estilos de multileader nomeados |
| [EstiloCota](./commands/dimension-style/) | Criar e gerenciar estilos nomeados para novas cotas |

## Arquivo

| Comando | O que faz |
|---------|-----------|
| [Import](./commands/import/) | Abre um arquivo de desenho DXF ou JSON, do computador ou do Google Drive |
| [New File](./commands/new-file/) | Inicia um novo desenho em branco |
| [File Manager](./commands/file-manager/) | Navegue, renomeie ou exclua desenhos salvos no navegador |
| [Print Manager](./commands/print-manager/) | Exporta uma área do desenho como imagem ou PDF |
| [Compartilhar](./commands/share/) | Cria um link que abre uma cópia do desenho, pelo Google Drive |
| [Export Manager](./commands/export-manager/) | Salva o desenho como DXF ou JSON, no computador ou no Google Drive |
| [Wipe Storage](./commands/wipestorage/) | Apaga todos os desenhos do armazenamento do navegador |

## Recuperação

Se o aplicativo travar a cada inicialização (por exemplo, após trabalhar com coordenadas extremamente grandes), você pode apagar todos os dados armazenados localmente adicionando `?resetKulmanLocalStorage` à URL:

```
https://kulmanlab.com/?resetKulmanLocalStorage
```

Isso exclui tudo do banco de dados local do navegador e abre o desenho de exemplo com que o aplicativo começa. O parâmetro `?resetKulmanLocalStorage` é removido automaticamente da URL. Use como último recurso quando [Wipe Storage](./commands/wipestorage/) não estiver acessível porque o aplicativo não carrega.

## Como os comandos funcionam

Cada comando segue o mesmo padrão:

1. **Ative** — clique no botão na barra de ferramentas ou digite o nome do comando no terminal na parte inferior da tela.
2. **Siga o prompt** — o terminal indica qual entrada é esperada a seguir.
3. **Conclua ou cancele** — a maioria dos comandos termina automaticamente após a última entrada. Pressione **Esc** a qualquer momento para cancelar.

Os comandos digitados também aceitam os aliases curtos padrão, como `L` para Line, `C` para Circle, `TR` para Trim e `X` para Explode.

## Selecionando objetos

Vários comandos de edição (Move, Copy, Rotate, Mirror, Scale, Delete) compartilham o mesmo comportamento de seleção:

- **Clique** em uma entidade para selecioná-la ou desmarcá-la.
- **Caixa para a direita** (clique num ponto vazio, mova da esquerda para a direita e clique de novo) para seleção de janela — seleciona apenas entidades completamente dentro da caixa.
- **Caixa para a esquerda** (direita para esquerda) para seleção de cruzamento — seleciona qualquer entidade que intercepte a caixa.
- Pressione **Enter** ou **Espaço** para confirmar a seleção e prosseguir para a próxima etapa.

Sem nenhum comando em execução, você também pode selecionar com **laço**: pressione num ponto vazio e arraste em volta do que quiser. Desenhado no sentido horário, pega só o que está totalmente dentro; no anti-horário, pega também o que ele toca. Ele vem desativado: ative-o com o botão **Lasso** na barra de controle.
