---
title: Ajuda
description: Como mostrar, escrever, buscar, colorir e guardar suas notas no RAMnotes, e o que fazer quando uma nota não é salva.
updated: 2026-12-23
---

O RAMnotes guarda notas curtas como arquivos Markdown (`.md`) ou de texto (`.txt`) em uma pasta que você escolhe. Pressione um atalho para mostrar as notas. Pressione de novo para ocultá-las.

## Primeiros passos

1. Abra o RAMnotes. Na primeira vez, uma janela de boas-vindas pede que você escolha uma pasta para as notas.
2. Clique em **Escolher Pasta de Notas…** e selecione uma pasta. Para criar uma pasta, clique em **Nova Pasta**. Depois disso, a lista de notas abre.

   <picture>
     <source srcset="/images/welcome-dark.webp" media="(prefers-color-scheme: dark)">
     <img data-window src="/images/welcome-light.webp" width="480" height="350" alt="Janela Boas-vindas ao RAMnotes. Ela pede que você escolha uma pasta nova ou existente para as notas e tem dois botões: Encerrar RAMnotes e Escolher Pasta de Notas.">
   </picture>

3. Pressione <kbd>⌘N</kbd> para criar uma nota. Cada nota abre em sua própria janela.
4. Digite o texto. O RAMnotes salva automaticamente.
5. Pressione <kbd>Esc</kbd> para ocultar as notas.

Por padrão, as novas notas são arquivos Markdown (versão 1.2.0 ou posterior). Uma nota em branco continua na pasta até você apagá-la.

Para ver todos os comandos, pressione <kbd>⇧⌘?</kbd> em qualquer janela do RAMnotes.

## Mostrar e ocultar as notas

Pressione <kbd>⌃\\</kbd> (Control e Barra Invertida) em qualquer app para mostrar as notas abertas. Pressione de novo para ocultá-las. Uma nota oculta continua aberta, e o arquivo dela não muda.

Quando as notas aparecem, você já pode digitar na última nota que usou. Se nenhuma nota estiver aberta, o RAMnotes mostra a lista de notas.

Para mostrar as notas e a lista de notas ao mesmo tempo, pressione <kbd>⌃⌘\\</kbd>.

Para abrir a lista de notas, pressione <kbd>⌘L</kbd> no RAMnotes. Pressione de novo na lista de notas para ocultá-la.

Você também pode pressionar <kbd>Esc</kbd> para ocultar as notas. Se houver um menu ou uma caixa de diálogo na tela, o primeiro <kbd>Esc</kbd> fecha o menu ou a caixa de diálogo.

### Ocultar as notas automaticamente

O RAMnotes oculta as notas depois que você usa outro app por três minutos. Para mudar esse tempo, abra **Ajustes → Janelas** e use **Ocultar notas após inatividade**. Para manter as notas na tela, escolha **Nunca**.

### Ícones do Dock e da barra de menus

O RAMnotes tem um ícone no Dock e outro na barra de menus (versão 1.3.0 ou posterior).

- Clique no ícone do Dock para mostrar as notas.
- Clique no ícone da barra de menus para abrir um menu. Nele, você pode criar uma nota, mostrar as notas ou a lista de notas, abrir os Ajustes ou encerrar o RAMnotes.

Para ocultar um ícone, abra **Ajustes → Geral** e desmarque **Mostrar ícone no Dock** ou **Mostrar ícone na barra de menus**. Você pode ocultar os dois. Os atalhos continuam funcionando. Também é possível abrir o RAMnotes de novo para mostrar as notas.

### Rolar sobre a barra de menus

Você pode rolar sobre a barra de menus para mostrar as notas. A barra de menus é a faixa fina na parte superior da tela. Este gesto vem desativado por padrão.

1. Abra **Ajustes → Janelas** e localize **Gestos da Barra de Menus**.
2. Ative **A rolagem vertical na barra de menus mostra as notas**. Depois, role para cima ou para baixo sobre a barra de menus para mostrar as notas.
3. Se também quiser a lista de notas, ative **Rolagem horizontal na barra de menus mostra as notas e a lista de notas**. Depois, role para a esquerda ou para a direita.

Role de novo para ocultar as notas. O gesto funciona com um trackpad ou um mouse com rolagem precisa. Se o gesto não funcionar, leia a mensagem de status abaixo das opções.

## Escrever uma nota

O RAMnotes mostra o texto exatamente como você digita. Em uma nota Markdown, você vê o `#` antes de um título e os asteriscos em volta de `**bold**`. Para ver o texto formatado, abra o mesmo arquivo em um visualizador de Markdown.

Os comandos de ortografia, gramática e Serviços do macOS funcionam no RAMnotes.

Cada nota tem o próprio tamanho de texto. Pressione <kbd>⌘+</kbd> para aumentar o texto e <kbd>⌘−</kbd> para diminuir. Pressione <kbd>⌘0</kbd> para voltar ao tamanho padrão. O RAMnotes guarda o tamanho do texto neste Mac e não altera o arquivo.

### Links

O RAMnotes reconhece links da web e de e-mail no texto. Para abrir um link:

1. Segure <kbd>⌘</kbd> e passe o ponteiro sobre o link. O link fica sublinhado.
2. Clique no link.

Você também pode colocar o cursor em um link e pressionar <kbd>⌥⌘Return</kbd>.

Quando você cola ou solta texto formatado, o RAMnotes mantém as palavras e os links, mas não a formatação. Por exemplo, um link nas palavras "release notes" vira `[release notes](https://example.com)`. Isso funciona da mesma forma em notas Markdown e de texto.

O RAMnotes só lê a área de transferência quando você cola.

### Fechar a janela de uma nota

Pressione <kbd>⌘W</kbd> ou clique no botão de fechar. O RAMnotes salva as últimas alterações antes de fechar a janela. A nota continua na lista de notas. Para abri-la de novo, selecione a nota na lista e pressione <kbd>Return</kbd>.

## Encontrar uma nota

1. Pressione <kbd>⇧⌘F</kbd>. A lista de notas abre com o cursor no campo de busca.
2. Digite uma ou mais palavras.
3. Pressione <kbd>↑</kbd> ou <kbd>↓</kbd> para selecionar um resultado.
4. Pressione <kbd>Return</kbd> para abrir a nota.

Como a busca funciona:

- O RAMnotes busca nos nomes dos arquivos e no texto das notas.
- A busca não diferencia maiúsculas de minúsculas.
- Se você digitar duas ou mais palavras, o RAMnotes encontra apenas as notas que contêm todas elas.
- Cada resultado mostra um trecho do texto encontrado.
- As notas editadas mais recentemente aparecem primeiro. Se o campo de busca estiver vazio, a lista mostra todas as notas.

Para buscar na nota aberta, pressione <kbd>⌘F</kbd>.

## Mudar a tonalidade de uma nota

A tonalidade é uma cor clara no fundo da nota. Use tonalidades para identificar as notas rapidamente. Por exemplo, use verde em todas as notas do Projeto A e azul em todas as notas de estudo.

Para definir a tonalidade, clique no botão de paleta na janela da nota. Você também pode escolher **Visualizar → Tonalidade do Fundo**. As opções são **Sem cor**, **Cinza**, **Azul**, **Verde**, **Amarelo**, **Vermelho** e **Roxo**.

Na lista de notas, um pequeno ponto colorido mostra a tonalidade de cada nota. O RAMnotes guarda as tonalidades neste Mac. A tonalidade não altera o arquivo, e uma cópia do arquivo não inclui a tonalidade.

## Onde ficam as notas

### A pasta padrão

O RAMnotes guarda as novas notas na pasta padrão. Você escolhe essa pasta quando abre o RAMnotes pela primeira vez. Para abri-la no Finder, escolha **Arquivo → Mostrar Pasta de Notas no Finder**.

Para usar outra pasta:

1. Abra **Ajustes → Geral**.
2. Clique em **Escolher Pasta Padrão…** e selecione uma pasta.
3. Para mover as notas, deixe marcada a opção **Mover as notas existentes para o novo local**. Para deixá-las na pasta antiga, desmarque a opção.
4. Se o macOS pedir, dê ao RAMnotes acesso à pasta.

O RAMnotes não move notas adicionadas a partir de outras pastas.

O RAMnotes lê os arquivos `.md` e `.txt` que estão diretamente na pasta padrão. Ele não lê subpastas. Um arquivo de nota pode ter no máximo 20 MB.

### Escolher o formato dos arquivos

1. Abra **Ajustes → Geral**.
2. Em **Formato padrão dos novos arquivos**, escolha **Markdown** para arquivos `.md` ou **Texto** para arquivos `.txt`.

O RAMnotes usa esse formato em todas as novas notas. Você pode abrir e editar os dois formatos a qualquer momento. Ambos usam texto em UTF-8.

Se a pasta padrão tiver notas no outro formato, o RAMnotes pergunta se você quer convertê-las. Aceite para mudar a extensão de cada arquivo. Recuse para manter os arquivos como estão. O texto das notas não muda.

O RAMnotes não converte notas em subpastas nem em outras pastas. Se já existir um arquivo com o novo nome, o RAMnotes não altera nenhum dos dois.

### Sincronizar com o iCloud Drive ou outro serviço na nuvem

Para fazer backup das notas e sincronizá-las, escolha uma pasta padrão no iCloud Drive, Dropbox, Google Drive ou em um serviço parecido. É esse serviço que sincroniza os arquivos. O RAMnotes não envia as notas para nenhum servidor.

### Adicionar arquivos de outras pastas

Uma nota pode ficar em qualquer pasta. Por exemplo, você pode manter uma nota na pasta de um projeto. Para adicionar arquivos `.md` ou `.txt` que você já tem, escolha **Arquivo → Adicionar Arquivos Existentes…**. O RAMnotes mantém cada arquivo na pasta em que ele está.

### Mover uma nota

1. Na lista de notas, clique na nota com a tecla Control pressionada e escolha **Mover Para…**.
2. Escolha uma pasta. Você também pode mudar o nome do arquivo.
3. Clique em **Mover**.

Para levar uma nota de volta à pasta padrão, siga os mesmos passos e escolha a pasta padrão.

### Renomear uma nota na pasta padrão

1. Na lista de notas, clique no nome da pasta abaixo da nota. A janela **Local da nota** abre.
2. Digite um novo nome de arquivo.
3. Clique em **Salvar**.

Você também pode mover ou renomear o arquivo de uma nota no Finder. O RAMnotes atualiza a lista quando detecta a mudança.

### Localizar ou copiar o arquivo de uma nota

Para ver o arquivo de uma nota no Finder, mantenha a tecla Control pressionada, clique na nota na lista e escolha **Mostrar no Finder**.

Para salvar uma cópia de uma nota que está em outra pasta, clique no nome da pasta abaixo da nota. Depois, clique em **Salvar uma Cópia…**.

### Usar outro Mac

No novo Mac, escolha na janela de boas-vindas a pasta de notas que você já tem. A permissão de acesso a uma pasta vale só para um Mac, por isso você precisa escolher a pasta em cada um.

## Apagar uma nota

1. Clique em **Mover para o Lixo** na janela da nota ou pressione <kbd>⌘⌫</kbd>. O RAMnotes pergunta se você quer mover a nota.
2. Clique em **Mover para o Lixo**. O RAMnotes move o arquivo para o Lixo do macOS.

Para recuperar a nota, abra o Lixo no Finder. Clique no arquivo com a tecla Control pressionada e escolha **Colocar de Volta**. Se a nota não aparecer na lista de notas, escolha **Arquivo → Adicionar Arquivos Existentes…** e selecione o arquivo.

## Se uma nota não for salva

Se o RAMnotes não conseguir salvar uma nota, a janela da nota mostra um aviso. **Não feche a janela.** Tente uma destas opções:

- Clique em **Exportar** para salvar o texto em outro arquivo.
- Use um dos outros botões do aviso, por exemplo **Salvar uma Cópia…**, **Localizar Arquivo…** ou **Restaurar Acesso ao Arquivo…**. O RAMnotes mostra apenas os botões que podem ajudar com essa nota.

Quando possível, o RAMnotes também guarda uma cópia de recuperação do texto. Só feche a janela depois que o aviso desaparecer ou depois de exportar o texto.

Se algum texto não salvo deixar de pertencer a uma nota, ele aparece na parte inferior da lista de notas. Clique na linha para abrir o texto. Depois, exporte ou descarte o texto.

### Quando o arquivo muda fora do RAMnotes

Outro app pode alterar ou apagar um arquivo enquanto suas alterações ainda não foram salvas. Se isso acontecer, o RAMnotes salva o seu texto em uma nota de recuperação separada. Para abrir as duas notas, use **Abrir Original** e **Abrir Recuperação** na janela da nota. Leia as duas antes de apagar uma delas.

Se o iCloud Drive ou um disco não estiver disponível, espere até que volte a ficar disponível. Depois, abra a nota de novo.

## Ajustes

Pressione <kbd>⌘,</kbd> para abrir os Ajustes.

- **Geral.** Escolha a pasta e o formato de arquivo das novas notas. Mostre ou oculte o ícone do Dock e o da barra de menus. Ative **Abrir ao iniciar a sessão** para o RAMnotes abrir quando você iniciar a sessão.
- **Janelas.** Escolha quando o RAMnotes oculta as notas. Defina os atalhos globais e os gestos na barra de menus. Ative **Manter as janelas de notas na frente** para mostrar as notas acima das outras janelas.
- **Aparência.** Escolha a família, o peso e o tamanho da fonte e o espaçamento entre linhas. Escolha o tema de cores Sistema, Claro ou Escuro.
- **Atalhos.** Mude os atalhos de teclado dos comandos do RAMnotes.
- **Sobre.** Veja a versão. Se você instalou o RAMnotes pelo GitHub, também encontra as atualizações aqui.

Se **Abrir ao iniciar a sessão** estiver ativado, o RAMnotes abre em segundo plano, sem mostrar nenhuma janela. Use o atalho para mostrar as notas abertas.

## Atalhos de teclado

Você pode mudar os atalhos marcados com "Sim". Para os dois primeiros, abra **Ajustes → Janelas**. Para os outros, abra **Ajustes → Atalhos**.

| Ação                                           | Atalho                           | Mudar |
| ---------------------------------------------- | -------------------------------- | ----- |
| Mostrar ou ocultar as notas                    | <kbd>⌃\\</kbd>                   | Sim   |
| Mostrar ou ocultar as notas e a lista de notas | <kbd>⌃⌘\\</kbd>                  | Sim   |
| Mostrar ou ocultar a lista de notas            | <kbd>⌘L</kbd>                    | Sim   |
| Próxima nota                                   | <kbd>⌘]</kbd>                    | Sim   |
| Nota anterior                                  | <kbd>⌘[</kbd>                    | Sim   |
| Mover a nota para o Lixo                       | <kbd>⌘⌫</kbd>                    | Sim   |
| Nova nota                                      | <kbd>⌘N</kbd>                    |       |
| Buscar em todas as notas                       | <kbd>⇧⌘F</kbd>                   |       |
| Buscar na nota aberta                          | <kbd>⌘F</kbd>                    |       |
| Abrir o link em que está o cursor              | <kbd>⌥⌘Return</kbd>              |       |
| Aumentar ou diminuir o texto                   | <kbd>⌘+</kbd> / <kbd>⌘−</kbd>    | Sim   |
| Usar o tamanho de texto padrão                 | <kbd>⌘0</kbd>                    | Sim   |
| Ocultar as notas ou fechar um menu             | <kbd>Esc</kbd>                   |       |
| Fechar a janela                                | <kbd>⌘W</kbd>                    |       |
| Próxima janela ou janela anterior              | <kbd>⌘\`</kbd> / <kbd>⇧⌘\`</kbd> |       |
| Mostrar todos os comandos                      | <kbd>⇧⌘?</kbd>                   |       |
| Abrir os Ajustes                               | <kbd>⌘,</kbd>                    |       |
| Encerrar o RAMnotes                            | <kbd>⌘Q</kbd>                    |       |

No teclado alemão e em outros parecidos, o atalho padrão para a próxima nota é <kbd>⇧⌘Ü</kbd>. No teclado ABNT2, os atalhos <kbd>⌃\\</kbd> e <kbd>⌃⌘\\</kbd> usam a tecla <kbd>]</kbd>.

Desfazer, refazer, cortar, copiar, colar e selecionar tudo usam os atalhos padrão do macOS.

Se você definir <kbd>⌥⌘Return</kbd> como atalho de outro comando, ele deixa de abrir links.

## Atualizar o RAMnotes

Se você instalou o RAMnotes pelo GitHub, escolha **RAMnotes → Verificar Atualizações…**. Para ativar ou desativar a verificação automática, use **Verificar atualizações automaticamente** em **Ajustes → Sobre**.

### Atualizar da versão 1.2.0 ou anterior

Se você não escolheu uma pasta padrão em uma versão anterior, o RAMnotes pede que você escolha uma ao abrir a versão 1.3.0 pela primeira vez. Depois, o RAMnotes move as notas da pasta interna original para a nova pasta. Se você já escolheu uma pasta, nada muda.
