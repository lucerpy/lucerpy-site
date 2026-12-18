# Imagens do site: peso, tamanho e o que foi feito

Levantado em 18/12/2026 a partir de public/. Originais mantidos; só foram **acrescentados** arquivos .avif.

## Resumo

- 177 imagens, cerca de 29 MB em public/.
- Capas, cases, mosaico, equipe e logos passam pelo next/image (avif/webp, largura certa por tela, configurado em next.config.mjs): não precisam de arquivo novo.
- As fotos **dentro dos artigos** (markdown) saem como <img> cru, no tamanho original. Era o problema: 15 delas viraram .avif de até 1600 px (PSNR 40 a 53 dB; a de 480 px, 35 KB, qualidade 80). Os artigos agora apontam para elas.

## Maiores arquivos (KB, largura x altura)

| KB | Tamanho | Arquivo |
|---:|---|---|
| 5936 | 7952x5304 | /blog/inline-support-headset.jpg |
| 2211 | 5184x3456 | /blog/inline-google-maps-pin.jpg |
| 1426 | 928x928 | /team/eduardo-serpa-v2.png |
| 1022 | 1425x8130 | /cases/conceito-metais/home-full.jpeg |
| 613 | 1440x5300 | /cases/conceito-metais/home-desktop.jpeg |
| 479 | 1600x2400 | /blog/shopify-checklist-nao-vende.jpg |
| 331 | 1200x2133 | /projetos-hero/1.jpg |
| 322 | 1830x1144 | /cases/nk3it/tela5.jpg |
| 264 | 1830x1144 | /cases/cavent/tela3.jpeg |
| 264 | 780x4600 | /cases/conceito-metais/home-mobile.jpeg |
| 259 | 1830x1144 | /cases/cavent/tela4.jpeg |
| 256 | 1600x1067 | /blog/migrar-wordpress-para-nextjs.jpg |
| 251 | 1600x1068 | /blog/site-sem-crm-perde-lead.jpg |
| 236 | 1600x1158 | /blog/inline-wordpress-laptop.jpg |
| 227 | 1600x1067 | /blog/chatbot-whatsapp-ia-custo.jpg |
| 227 | 1600x1200 | /blog/geo-otimizacao-para-ia.jpg |
| 225 | 1830x1144 | /cases/cavent/tela5.jpeg |
| 207 | 1830x1144 | /cases/nk3it/tela1.jpg |
| 200 | 1440x900 | /cases/loren-metais/antes-depois/antes-torneiras.jpg |
| 199 | 1830x1144 | /cases/cavent/tela1.jpeg |
| 197 | 1600x1067 | /blog/inline-frustrated-laptop.jpg |
| 196 | 1600x1067 | /blog/inline-analytics-dashboard.jpg |
| 194 | 1440x900 | /cases/conceito-metais/home-hero.jpeg |
| 188 | 1440x900 | /cases/conceito-metais/sobre.jpeg |
| 188 | 1200x750 | /cases/weaver/tela3.jpg |

## Fotos dos artigos trocadas por .avif

| Antes | Depois | Arquivo |
|---|---|---|
| 5936 KB, 7952 px | 72 KB, 1600 px | blog/inline-support-headset |
| 2211 KB, 5184 px | 62 KB, 1600 px | blog/inline-google-maps-pin |
| 236 KB | 98 KB | blog/inline-wordpress-laptop |
| 197 KB | 63 KB | blog/inline-frustrated-laptop |
| 196 KB | 65 KB | blog/inline-analytics-dashboard |
| 181 KB, 480 px | 35 KB | blog/asterion-boss-mir5-wemade |
| 170 KB | 62 KB | blog/inline-padlock-security |
| 153 KB | 32 KB | blog/inline-chatgpt-phone |
| 149 KB | 48 KB | blog/inline-writing-content |
| 104 KB / 101 KB | 41 KB / 42 KB | cases/loren-metais e cases/conceito-metais, antes-depois/depois-produto |
| 97, 93, 84, 42 KB | 26, 27, 27, 7 KB | inline-star-rating, inline-whatsapp-phone, inline-speed-gauge, inline-website-mockup |

Os .jpg originais continuam em public/blog e public/cases.

## Peso da página a 390 px (celular, DPR 2, cache desligado, rolando até o fim; build de produção)

| Página | Antes (total / imagens) | Depois |
|---|---|---|
| blog/atendimento-automatizado-whatsapp-ia | 6475 KB / 6062 KB | 546 KB / 133 KB |
| blog/seo-local-para-pequenas-empresas | 2754 KB / 2344 KB | 534 KB / 124 KB |
| blog/nextjs-vs-wordpress-qual-escolher | 891 KB / 480 KB | 622 KB / 212 KB |
| blog/por-que-seu-site-afasta-clientes | 814 KB / 403 KB | 572 KB / 162 KB |
| blog/core-web-vitals-performance | 731 KB / 321 KB | 544 KB / 133 KB |
| blog/melhores-plataformas-de-ecommerce | 666 KB / 252 KB | 545 KB / 131 KB |
| blog/ia-nos-jogos-boss-mir5-e-automacao | 656 KB / 247 KB | 510 KB / 101 KB |

Cases (já otimizados pelo next/image), sem mudança: Cavent 626 KB, NK3IT 536, Torqx 497, Conceito 741, Loren 745, Weaver 545, Eduardo Serpa 527, GuiaLMS 488, Inventário 466 KB no total; JavaScript fica em cerca de 200 KB em todas.

## Textos alternativos

- Fotos dentro dos artigos: todas têm descrição do que se vê. Nada a mudar.
- Telas dos cases: "Nome do case: o que a tela mostra". Ok.
- Capa do artigo usa o título do artigo como alt (não descreve a foto). Não mudei: precisaria de uma descrição por artigo.
- As fotos dentro dos artigos não têm largura e altura (o markdown não leva): a página pode dar um pequeno salto ao carregar.
