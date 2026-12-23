---
title: Por que criei o RAMnotes, um app de notas rápidas para Mac
headline: RAM e notas, ou por que criei um app de notas de curto prazo para Mac
description: Por que criei o RAMnotes, um app de Mac pequeno e rápido para notas de curto prazo, e como eu o uso nos meus projetos com IA.
published: 2026-11-11
updated: 2026-12-23
---

Tudo começou com algumas ideias que eu queria guardar para depois. E aí... clássico! Enquanto eu decidia em qual app anotar, esqueci quais eram. Aquelas ideias se foram, mas agora temos o RAMnotes, que para mim é uma ideia ainda melhor.

Primeiro tentei o Notas da Apple (Apple Notes). Ele é ótimo e rápido, mas voltar a uma nota demora mais do que eu gostaria. É o lugar certo para notas longas e importantes, que você quer em todos os aparelhos da Apple. Só que, para notas rápidas e descartáveis, é app demais. As notas velhas se acumulam depressa e, sem uma faxina, fica difícil achar qualquer coisa, e as notas perdem o valor.

Depois vêm as ferramentas para equipes, como o Notion e o Coda, e as bases de conhecimento, como o Obsidian. São todos bons apps, mas ficam pesados com tantos recursos. O que eu queria era simples: um app rápido, presente quando preciso dele, que abre com um clique ou um atalho.

Então pensei em como funciona a RAM do computador (a memória de acesso aleatório). É uma memória de curto prazo, rápida de ler e de gravar. Tentei transformar essa ideia em um app, e o resultado foi o RAMnotes.

|                              | RAM do seu Mac                    | RAMnotes                                                              |
| ---------------------------- | --------------------------------- | --------------------------------------------------------------------- |
| O que guarda                 | O que os programas precisam agora | O que você precisa agora                                              |
| Velocidade                   | Leitura e gravação muito rápidas  | Um atalho para mostrar ou ocultar                                     |
| Duração                      | Até você desligar o Mac           | Até você decidir que não precisa mais da nota                         |
| Armazenamento de longo prazo | O disco                           | Notas da Apple, Obsidian ou onde você guarda o que vale a pena manter |

Quanto mais eu trabalhava nele, mais truques úteis eu descobria. Estes são os meus favoritos.

## Pequeno e rápido

O RAMnotes é escrito em Swift, a linguagem nativa dos apps de Mac. A única biblioteca externa é o Sparkle, que cuida das atualizações da versão do GitHub. O app inteiro tem menos de 10 MB e quase não consome recursos do Mac, porque é tudo texto puro.

O RAMnotes pode abrir junto com o Mac[^1] e ficar oculto até você precisar dele. Pressione <kbd>⌃\\</kbd> (Control + Barra Invertida)[^2] e suas notas aparecem. Ou uma nota só, se for a única que você deixa aberta. Pressione <kbd>Esc</kbd> ou o mesmo atalho para ocultar tudo de novo. Não gosta de atalhos? Sem problema, role sobre a barra de menus.[^3] Role uma vez para mostrar as notas e outra para ocultar. Difícil imaginar algo mais simples.

O cursor fica na última nota que você usou, então você continua exatamente de onde parou.

Vale a pena lembrar algumas teclas:

| Teclas                        | Para que servem                             |
| ----------------------------- | ------------------------------------------- |
| <kbd>⌃\\</kbd>                | Mostrar ou ocultar as notas                 |
| <kbd>⌃⌘\\</kbd>               | Mostrar as notas junto com a lista de notas |
| <kbd>Esc</kbd>                | Ocultar as notas                            |
| <kbd>⇧⌘F</kbd>                | Buscar em todas as notas                    |
| <kbd>⌘+</kbd> e <kbd>⌘−</kbd> | Aumentar ou diminuir o texto da nota atual  |

Você pode passar a vida com uma nota só. É a sua memória de curto prazo: organize como quiser. Mas há bons motivos para ter algumas.

## Dividir para conquistar

Há muito tempo, inventaram as notas adesivas: quadradinhos de papel colorido para grudar no monitor ou na mesa. É um jeito natural de se lembrar das coisas, e Hollywood já construiu mais de um enredo em torno de uma senha rabiscada em um deles. Essa senha é um exemplo clássico de memória de curto prazo.[^4] Hoje nossos celulares vivem cheios de lembretes. E as notas adesivas, onde foram parar?[^5]

As notas adesivas são um jeito rápido de deixar algo bem na sua frente, e têm um ótimo design. As cores ajudam a distinguir uma da outra, e você lembra onde cada uma está porque ela fica onde você colou.

O RAMnotes funciona do mesmo jeito. Deixe o fundo padrão ou escolha uma das seis tonalidades claras, e você vai saber qual nota é qual antes de ler uma palavra. Por exemplo, o Projeto A pode ser verde, e as notas de estudo, azuis.

<ul data-stickies>
<li data-tone="green">Projeto A<br>perguntar os tamanhos do logo</li>
<li data-tone="blue">Estudos<br>capítulo 4, página 112</li>
<li data-tone="yellow">Wi-Fi da cafeteria<br>paodequeijo2026</li>
<li data-tone="red" data-size="large">LIGAR PRO DENTISTA</li>
</ul>

Cada nota também tem o próprio tamanho de fonte. Pressione <kbd>⌘+</kbd> ou <kbd>⌘−</kbd>, e a nota cochicha ou grita. Em Ajustes, você escolhe a fonte, o tamanho padrão e o espaçamento entre linhas, tanto por acessibilidade quanto para deixar as notas com a sua cara.

Não há ferramentas de formatação, e isso é de propósito. Quem começa a formatar já está processando a informação, e o RAMnotes é para o momento que vem antes. Não pretendo adicionar formatação visual. O que fiz foi tornar o `.md` o formato padrão na versão 1.2.0, para outras ferramentas poderem abrir o mesmo arquivo. Por exemplo, dá para abrir a nota de um projeto no Obsidian sem exportar nada.

Se você prefere `.txt` nas novas notas, escolha Texto em Ajustes → Geral.

## Guarde e use

O RAMnotes faz uma coisa incomum para um app de notas: deixa você guardar as notas em lugares diferentes.

Você começa com uma pasta padrão, escolhida quando abre o app pela primeira vez, e pode trocá-la depois em Ajustes. Para ter backup e sincronização, escolha uma pasta no iCloud Drive, Dropbox, Google Drive ou em outro serviço na nuvem.

Mas o meu lugar favorito para uma nota é dentro de um projeto com IA.[^6]

Tem se falado muito do método de Andrej Karpathy para conhecimento pessoal[^7] e de fluxos parecidos, em que a IA cuida das suas notas. Isso funciona bem com o Obsidian e outras ferramentas feitas para guardar 10.000 notas e desenhar um belo grafo com elas.

O que me frustra em todas essas ferramentas é a dificuldade de fazer algo pequeno, como anotar um pensamento ou salvar um link.

Com o RAMnotes, funciona assim:

<ol data-steps>
<li>Deixe a nota dentro da pasta do projeto.</li>
<li>Execute ou agende uma tarefa que leia a nota e leve o que importa para a sua base de conhecimento.</li>
<li>Deixe a IA atualizar a nota quando terminar: apagar o texto, colocar um relatório ou o que mais você tiver pedido.</li>
<li>Quando você abrir o RAMnotes de novo, as mudanças já vão estar lá.</li>
</ol>

A RAM dá aos programas do computador um armazenamento rápido e de curto prazo. O RAMnotes faz o mesmo pela sua cabeça. É um buffer para os seus pensamentos.[^8]

Para ver como o RAMnotes se compara a outros apps, leia o meu artigo [Qual app de notas para cada tarefa? 12 apps de Mac comparados](/articles/mac-note-taking-apps).

[^1]: Essa opção vem desativada. Ative Abrir ao iniciar a sessão nos ajustes. Eu recomendo, porque simplifica a vida.

[^2]: Esse é o atalho padrão, e você pode mudá-lo nos ajustes. Por que Control (⌃) e não Command (⌘)? Há muito tempo, configurei a minha tecla Caps Lock para funcionar como Control, e é útil demais! Não entendo por que isso não vem de fábrica. Sério, quem precisa de Caps Lock hoje em dia? Dá para fazer isso em Ajustes do Sistema. Depois você me agradece.

[^3]: A barra de menus é a faixa fina no alto da tela, com os menus dos apps e os controles. O gesto de rolagem vem desativado. Ative em Ajustes → Janelas.

[^4]: Não recomendo guardar senhas ou chaves no RAMnotes, embora às vezes eu faça isso por pouco tempo.

[^5]: O Mac tem o app Anotações (Stickies) desde 1994 (System 7.5), e ele ainda vem com o macOS. O design é tão esqueumórfico que as notas parecem mesmo coladas na tela. (É brincadeira.)

[^6]: Lembre que notas diferentes (com tonalidades diferentes) podem ser salvas em projetos diferentes. Percebeu aonde quero chegar?

[^7]: [gist.github.com/karpathy](https://gist.github.com/karpathy/442a6bf555914893e9891c11519de94f)

[^8]: Minha outra ideia era chamar o app de "BufferNotes". Mas a RAM anda cara e valiosa, então é bom ter mais. E tem outra: em inglês, "ram" também é carneiro, um bicho invocado. 🐏
