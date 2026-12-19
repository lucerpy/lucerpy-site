# Direção Locomotive (escolha do dono, 19/12/2026)

Visto em locomotive.ca: Início, Work e Agency, a 1690x1265 e 390. Aprendemos o jeito, sem copiar arte, texto, fonte ou código.

## O que faz funcionar
- Abertura: uma imagem real toma a tela inteira; o nome, grande, fica num canto. Sem caixa, sem moldura.
- Escala: só dois tamanhos que importam, o enorme (manifesto, nomes, rodapé) e o pequeno (rótulo, apoio). O meio quase não existe.
- Projetos: no Início, nomes grandes centrados entre linhas finas, com foto aparecendo no passar do mouse. Em Work, tabela densa de linhas.
- Ritmo: imagem cheia, respiro, lista, frase enorme, detalhe. Cada seção muda de densidade; a grade e a margem não mudam.
- Listas: tudo que é coleção vira linha com fio fino. Nada de cartão.
- Rodapé: menu em colunas sob fios e, embaixo, o contato em letra de título. É a maior peça de texto da página.
- Rolagem: suave, com pouco efeito. A imagem anda um pouco mais devagar que a página.
- O que não levamos: rolagem sem fim (o rodapé precisa terminar), loja, a letra serifada deles, os símbolos desenhados.

## Na Lucerpy, seção por seção (Início)
1. Abertura: o H1 manda, no alto; o botão termina na linha da última frase. Embaixo, "Trabalhos da Lucerpy": os oito projetos passando, quatro em cada fileira, sem repetir na tela (acima de 2300 px, uma fileira só com os oito). Param com o mouse, o foco ou o botão de pausa.
2. Quem faz: a frase "Unimos design..." em tamanho de manifesto, botão Quem somos e as duas fotos da equipe, redondas e do mesmo tamanho.
3. Projetos: oito linhas com nome, uma miniatura 16:9 escolhida para cada um, todas do mesmo tamanho, e o serviço. Sem prévia flutuante: ela tapava os nomes.
4. Serviços: três linhas com nome, frase e um pedaço legível de tela, e "Ver todos os serviços".
5. Rodapé (só no Início, por enquanto): "Vamos conversar?", e-mail gigante (uma vez só), WhatsApp, Instagram, páginas, novidades, em grafite.
Imagem nunca é mostrada maior que o arquivo. Recortes em public/cases/inicio.

## Regras
- Cores: as de app/globals.css. Branco 60, grafite 30, lima só em realce (botão, fio da linha ativa).
- Letra: Outfit peso 500 nos títulos grandes. Margem única `--gutter`.
- Movimento: só CSS e o mínimo de JavaScript; com "menos movimento" tudo fica parado. Botões e cursor (Cuberto) são peça da Faísca.
- A transição da bolinha entre páginas fica. O fim antigo (bola que cobre a tela) saiu do Início: o rodapé grande faz esse papel.
- Páginas internas não mudam antes do ok do dono.
