# Visual Lucerpy, versão 2: o ponto guia

**Conceito:** o PONTO lima da logo é a luz. Ele guia a pessoa por um passeio contínuo em 3D pela Home: letras gigantes, mergulho, projetos do tamanho de prédios, uma tela que se desmonta em camadas, e um final inundado de lima. A versão 1 (cartões, vitrine, parede) ficou na tag `proposta-1-luz`.

**Cor 60-30-10, as de hoje:** 60% `#0C0D11`, 30% `#16181F`/`#20232D` e borda `#2D3039`, 10% lima `#CCEC7B`. O lima aparece só no ponto, no botão principal, no foco do teclado e na inundação final (cena 5, onde ocupa a tela toda e o texto vira preto). Âmbar só pontual. Nada de selo em título, palavra de outra cor, seta no botão, malha de pontos, cartão ou grade na Home.

## Roteiro (cada cena: palavra enorme, uma linha de apoio, uma ação)
1. **Abertura** (escuro, só as letras da logo gigantes e sólidas, o ponto quica e a luz corre nelas; mouse e dedo empurram o ponto). Título (h1): **"Seja encontrado."** Apoio: "Sites, design e automações que levam visitantes até você." Ação: botão **Começar projeto** (lima), link **Ver portfólio**.
2. **Mergulho** (rolou: o ponto rola para dentro da logo e a câmera vai atrás). Palavra: **"Entre."** Apoio: "Estratégia, design e código no mesmo lugar." Link: **Quem somos**.
3. **Projetos** (3 telas monumentais; o ponto acende uma por vez, a câmera encosta até a tela ocupar a janela e o site do cliente rola sozinho). Palavra: o nome do projeto, **Conceito Metais**, **Loren Metais**, **Cavent Engenharia**. Apoio: o tipo, "E-commerce · Shopify". Ação: **Ver o case**. Fim da cena: link **Todos os projetos**.
4. **Serviços** (uma tela real se desmonta em camadas, remonta com a rolagem). Palavras, uma por camada: **"Desenho."** (UX/UI Design, "Interfaces que guiam até a ação"), **"Código."** (Desenvolvimento Web, "Rápido e limpo"), **"Automação."** (Automações e CRMs, "WhatsApp e CRM sem perder lead"). Link: **Ver serviços**.
5. **Fim** (o ponto cresce e inunda a janela de lima). Palavra em preto: **"Vamos conversar?"** Apoio: "A primeira call é por nossa conta." Ação: botão preto **Falar com a Lucerpy**. Depois dele, o rodapé normal.

Fora da Home: Blog e Perguntas frequentes saem da Home; ficam no menu, no rodapé e nas páginas deles. As perguntas e o JSON-LD FAQPage vão para uma página onde fiquem visíveis (o Andaime escolhe), os links e o sitemap não mudam.

## Como a pessoa pula para onde quer
- **Cabeçalho mínimo**, fixo e sempre à mão: o ponto/logo à esquerda, **Menu** à direita (44 px). O Menu abre tela cheia com Home, Serviços, Projetos, Quem somos, Blog, Contato e Perguntas. Sem fundo sobre a cena, ganha fundo escuro ao sair da cena 1.
- **Marcadores das cenas** na lateral (5 pontos com nome: Início, Mergulho, Projetos, Serviços, Contato): clique ou toque rola direto; `aria-current` na cena atual; teclas 1 a 5 e setas funcionam.
- **Pular a viagem**: botão no topo, primeiro depois do "Pular para o conteúdo", leva direto à cena 5. Ao lado, **Ver sem animação** liga a versão sem 3D (lembra a escolha).
- Rolagem sempre a nativa: sem sequestrar o scroll, sem travar a página. Cada cena ocupa cerca de 150 vh.

## Texto legível e acessível sobre a cena
- Todo texto é HTML real, nunca desenhado no 3D. O canvas é `aria-hidden`. Ordem de leitura = ordem das cenas; h1 só na cena 1, h2 nas outras; projetos e links são links de verdade, focáveis, com anel lima.
- Nunca texto sobre tela acesa: cada cena reserva uma zona escura (embaixo/esquerda no computador, embaixo no celular) com degradê de proteção. Branco `#FFF` sobre `#0C0D11` (≥ 4,5:1). Na cena 5, preto `#0C0D11` sobre lima `#CCEC7B`.
- Palavras enormes mas curtas; apoio em 18 px (cresce acima de 1920); alvos ≥ 44 px; foco visível.
- Movimento reduzido: quadros parados e bonitos, sem animação, mesma ordem.

## Versão sem 3D (mesma história)
Entra sozinha com movimento reduzido, sem WebGL, Save-Data/conexão lenta, ou pelo botão. Cada cena vira uma faixa de tela cheia (100 svh) com uma foto/tela real grande (`next/image`) e o mesmo texto; a cena 5 é uma faixa lima. Sem cartões e sem grade. Mesmo HTML, mesmos links, mesmo SEO.

## Combinado com a Faísca
Ela entrega o 3D; eu entrego o HTML por cima. Contrato: o contêiner `#viagem` expõe o progresso como `--cena` (0 a 4, decimal) e `data-cena` (inteiro); minhas camadas de texto são `position: sticky` e acompanham. 3D carrega depois do primeiro quadro: título e botão em HTML em menos de 1,5 s; 60 fps no computador, 30 no celular; pausa fora da tela.

## Regras que continuam
Só Lucide, fotos e telas reais, sem arte desenhada. Margem única `--gutter` (24 a 390, 172 a 3440). Raio de botão e campo 8, cartão 16, faixa 24. Rótulos em texto normal. Nada de preço, número ou depoimento inventado. Foco, "pular para o conteúdo" e `prefers-reduced-motion` obrigatórios.
