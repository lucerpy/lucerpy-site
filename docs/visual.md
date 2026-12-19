# Visual Lucerpy, versão 2: o estúdio claro e a bola lima

**Conceito:** um estúdio branco, cheio de luz. O ponto da logo deixa de ser luz no escuro e vira uma BOLA LIMA de verdade, com peso e sombra: ela rola, quica e empurra as coisas pelo site e guia a pessoa. A versão 1 (escura, "O Farol") continua na tag `proposta-1-luz`. Teste de toda tela: ao lado do site no ar, alguém diria que é o mesmo site com outra roupa? Se sim, refaça.

**O que fica:** a logo, as cores da marca, os textos verdadeiros, os projetos reais e os endereços das páginas. Tudo o mais pode mudar.

## Cor 60-30-10 (tema claro)
- **60% claro:** branco `#FFFFFF` e cinza neutro `#F4F4F5` / `#E9E9EC` (sem creme). Linha `#E2E2E6`.
- **30% grafite da marca `#16181F`:** letras, textos, botão escuro, rodapé em texto. Texto de apoio `#5B5F69` (6,4:1 no branco).
- **10% lima `#CCEC7B`:** a bola, o botão principal, a inundação do final, o marcador da cena atual. **Lima nunca é cor de texto sobre branco: só preenchimento, e o texto em cima é grafite.** Hover do lima `#B8DE5A`. Âmbar `#E8A659` só pontual, como preenchimento. Erro de formulário `#B23434`.
- Foco do teclado: anel grafite 3 px com respiro branco (aparece no branco e no lima).
- Tudo claro: páginas internas, formulário, rodapé, aviso de cookies e foco.

## Botões, filtros e etiquetas: PÍLULA
Um componente só (`Button`), igual no site inteiro: raio total, altura mínima 48 px, respiro lateral 28 px. Principal = lima com texto grafite; secundário = contorno grafite; link = texto grafite sublinhado. Filtros e etiquetas também em pílula. Sem seta no botão. Campos de uma linha em pílula, área de texto com raio 24. Cartão cinza arredondado em série não existe: separar com espaço, linhas e escala.

## Roteiro da Home (cenas; cada uma tem palavra enorme, apoio curto e uma ação)
1. **Abertura:** letras da logo gigantes, grafite sobre branco; a bola lima cai, quica e rola pelas letras, derrubando ou empurrando uma. H1: **"Sites rápidos que transformam visitantes em clientes."** Apoio: "UX/UI, sites, landing pages e automações construídas com estratégia." Botão **Começar projeto**, link **Ver portfólio**.
2. **Mergulho:** a bola rola para dentro da logo (câmera atrás). H2: **"Estratégia e execução no mesmo lugar."** Apoio: "Unimos design focado em conversão, desenvolvimento de alta performance e automações inteligentes para fazer seu negócio crescer de verdade." Botão **Quem somos**.
3. **Projetos:** telas reais dos clientes como objetos grandes de pé no estúdio; a bola encosta numa por vez, a câmera chega e o site rola dentro da tela. Título = nome (Conceito Metais, Loren Metais, Cavent Engenharia), tipo em texto normal, botão **Ver o case**, e **Todos os projetos**.
4. **Serviços:** uma tela real se desmonta em camadas: **Desenho** (UX/UI Design), **Código** (Desenvolvimento Web), **Automação** (Automações e CRMs). Botão **Ver serviços**.
5. **Fim:** a bola cresce e inunda a janela de lima; texto grafite **"Vamos conversar?"**, "A primeira call é por nossa conta." (já está no ar), botão grafite **Falar com a Lucerpy**; depois o rodapé claro.
Blog e Perguntas frequentes saem da Home. Perguntas ficam visíveis em `/servicos#perguntas` com o JSON-LD; Blog segue em `/blog`, com links, menu e sitemap iguais.

## Navegação e leitura
- **Cabeçalho mínimo:** logo à esquerda; **Fale conosco** (pílula lima) e **Menu** à direita. O Menu abre em tela cheia com nomes enormes: Home, Serviços, Projetos, Quem somos, Blog, Contato, Perguntas. Esc fecha.
- **Marcadores laterais** (um por cena, com nome): clique, teclas 1 a 5, `aria-current`. **Ir para o contato** e **Ver sem animação** ficam logo abaixo do cabeçalho, sempre à mão.
- Rolagem sempre a do navegador; a cena só lê a posição. Cada cena ocupa cerca de 150 vh.
- Texto é HTML real, nunca desenhado no 3D; o canvas é `aria-hidden`; h1 só na cena 1. Texto grafite sobre branco (≥ 4,5:1), grande, em zona livre da cena; sobre a bola ou telas, nunca. Alvos ≥ 44 px, foco visível.
- Contrato com a Faísca: `#viagem` expõe `--cena` (0 a 4) e `data-cena`; a cena 3D preenche o palco (`aria-hidden`, sem eventos). Título e botão em HTML em menos de 1,5 s; 60 fps no computador, 30 no celular.

## Sem 3D (mesma história)
Movimento reduzido, sem WebGL, Save-Data/conexão lenta, ou pelo botão: cada cena vira uma faixa de tela cheia com imagem parada (arte real, nunca desenhada) e o mesmo texto e links. Sem cartões, sem grade.

## Páginas internas no mesmo mundo (leitura em primeiro lugar)
Todas abrem com a mesma peça: título gigante grafite sobre branco, apoio curto e a **bola lima parada ao lado do título**, que rola um pouco com a rolagem e é o marcador de "você está aqui". Fecham com a faixa lima (inundação pequena) e o convite em grafite.
- **Serviços:** três faixas de largura total com a palavra enorme (Desenho, Código, Automação), descrição ao lado; a bola repousa na faixa à vista. Perguntas frequentes embaixo, em linhas com `details`, sem cartão.
- **Quem somos:** frase grande de abertura, texto em coluna de leitura, fotos reais da equipe grandes; cada ponto da história ganha a bola como marcador de linha.
- **Blog:** lista em linhas (miniatura real, título grande, data); a bola vai para a linha sob o cursor/foco. Artigo em coluna de leitura de 70 caracteres, título gigante, texto grafite 18 px.
- **Contato:** formulário em campos pílula, rótulos sempre visíveis, erro claro em `#B23434`; a bola fica sobre o botão de enviar e rola para a confirmação. WhatsApp e e-mail como links grandes.
- Projetos (lista e cases): telas reais grandes, uma por vez, sem moldura de cartão.

## Bola da troca de página (BolaTransicao): como usar em qualquer desenho
- Onde pôr: uma vez no `app/layout.js`, em volta do `children`: `<BolaTransicao>{children}</BolaTransicao>`. Código em `components/Bola/BolaTransicao.js`; não depende do desenho da página.
- Destino: marque com `data-bola-destino` o elemento onde a bola pousa (hoje o ponto da logo no cabeçalho). Sem marca, ela some no ponto do clique.
- Cor: variável CSS `--bola-cor` (padrão `--color-primary`).
- Desligar: `data-sem-bola` no link (ou num elemento em volta) navega normal; a prop `ignorar` (texto de expressão regular) tira caminhos inteiros, se preciso. Os cartões coloridos de cliente (`Mosaico`) têm transição própria e usam `data-sem-bola`.
- Já vem desligado: link para outro site, nova aba, Ctrl/Cmd/Shift+clique, mesma página. Voltar e avançar do navegador não passam pela bola. Movimento reduzido: sem círculo, a tela só esmaece.
- Teste: `components/Bola/teste/bola-transicao.mjs` (cabeçalho do arquivo diz como rodar).

## Botão e cursor (no espírito do Cuberto): como usar
- Botão: use sempre `<Button>`. O preenchimento pelo lado do mouse, a troca do texto (só quando o rótulo é texto puro) e a atração já vêm; `BotaoVivo` no layout cuida do mouse. Cores por variante: `--cheio` e `--sobre` em `Button.module.css`.
- Cursor: `components/Cursor/Cursor.js`, uma vez no layout. É a mesma bolinha da troca de página (`--bola-cor`): no clique, a transição nasce do tamanho dela.
- Palavra no cursor: cartão para `/projetos/<nome>` mostra "Ver"; link que abre outra aba, "Abrir". Para outro elemento, `data-cursor="Palavra"`; `data-cursor=""` só cresce.
- Em toque e com movimento reduzido não há cursor nem atração. No teclado o botão se preenche e ganha anel de foco.
- Teste: `components/Cursor/teste-cursor-botao.mjs`.

## Regras que continuam
Só Lucide, fotos e telas reais, sem arte desenhada. Margem única `--gutter` (24 a 390, 172 a 3440). Texto cresce acima de 1920 (16 a 26 px). Rótulos em texto normal, nunca em maiúsculas espaçadas. Nada de preço, número ou depoimento inventado. "Pular para o conteúdo", teclado e `prefers-reduced-motion` obrigatórios.

## Onde parou (15/12/2026)
- Cenas 1 (Lucerpy. gigante com a bola) e 2 (frase gigante, bola para no ponto final) e o rodapé "chão de estúdio" estão prontas e aprovadas pelo dono. Com as cenas 3 a 5 desligadas, o rodapé sobe 16svh sobre o vão (prop `recolher` em `Viagem`).
- As cenas 3 a 5 (Projetos, Serviços, final lima) já têm o HTML pronto em `app/page.js`, desligadas por `MOSTRAR_CENAS_3_A_5 = false`. Esperam a opinião do dono.
- Bola do ponto final aparece cortada num quadro da cena 2: está com a Faísca.
- O 404 de `/_vercel/speed-insights/script.js` no servidor local é esperado (só existe na Vercel). Manter o SpeedInsights.

## Próximo passo
1. Com o aval do dono, ligar `MOSTRAR_CENAS_3_A_5` e pedir à Faísca o 3D das cenas 3 a 5.
2. Conferir cenas 3 a 5 a 390, 1920 e 3440, o aviso de cookies aberto, o modal Preferências, a página 404 e o teclado.
3. Andaime: passar as páginas internas para os tokens claros e botões pílula, e pôr as Perguntas frequentes em `/servicos#perguntas` com `app/faq-data.js`.
4. Rodar build e lint antes de qualquer entrega.
