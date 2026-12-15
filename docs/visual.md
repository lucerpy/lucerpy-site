# Visual Lucerpy: o Farol

**Conceito:** o site é um farol. Escuro e quieto; a luz lima só aparece onde o visitante aponta (ser encontrado, guiar, converter).

**Momento que deixa o cliente em choque:** "O Farol acende" (cena da Faísca, `components/LightBeam/`). A tela toda é uma parede 3D de telas reais dos projetos, no escuro. Um feixe lima varre sozinho (sem mouse, em ~2s) e revela as telas; mouse/toque apontam o feixe; ao rolar, a câmera entra na tela acesa e ela vira a primeira seção. Título fixo grande embaixo à esquerda (celular: texto embaixo, tela acesa em cima). O cabeçalho é transparente sobre a cena e ganha fundo só depois de rolar. Cabeçalho e texto acompanham a largura da cena porque a margem é a mesma do site (`--gutter`).

## Cor 60-30-10
- 60% fundo `#0C0D11`. 30% superfícies `#16181F` / `#20232D`, borda `#2D3039`.
- 10% lima `#CCEC7B`: **só** na luz (feixe, brilho), no botão principal e no foco do teclado. Nada mais é verde: sem palavra verde no título, sem selo verde, sem ícone verde, sem link verde.
- Âmbar `#E8A659` só pontual. Erro de formulário `--color-error`. Nenhuma outra cor.

## O que NÃO se faz (cara de modelo pronto)
Sem selo acima de título. Sem palavra de outra cor no título. Sem seta `→` no texto de botão. Sem malha de pontos no fundo. Sem foto de banco, arte ou ícone desenhado (só Lucide, fotos e telas reais). Sem a mesma grade de 3 cartões em toda seção: alternar composições (texto fixo + pilha, cartão grande + dois menores, painel). Título nunca troca sozinho.

## Tipos
Outfit (títulos, botões) e Inter (texto). Sem fonte mono. Rótulos em texto normal, nunca em maiúsculas espaçadas. Escala em globals.css: h1 40/64/72, h2 32/40/48, h3 24, corpo 16, rótulo 12, lead 18. Única exceção: o título da abertura (`clamp(2.5rem, 4.6vw, 4.5rem)`, no máximo 56% da largura; nunca sobre tela acesa).

## Raios e espaços
- Raios: xs 4 (chip), **sm 8 = todo botão, campo e filtro (inclusive cookies)**, md 12, lg 16 (cartão, faixa de cookies), xl 24 (faixa final, painel), full (só redondos).
- Grade de 8. Seção 80px (celular) / 120px (768+). Cartões gap 24. Container único `.container`: sem largura máxima, margem lateral `--gutter` = clamp(24px, 5vw, 200px) (24 a 390, 68 a 1371, 172 a 3440). Cabeçalho, rodapé, hero, seções e faixa final usam só ele; o logo é alinhado pela letra L (margem -16px). Borda sempre `--color-border`; sem sombra dura; hover sobe 4px e clareia a borda.
- Alvos clicáveis ≥ 24px (botões 44px). Foco visível lima. "Pular para o conteúdo" no topo. Movimento para com `prefers-reduced-motion` (logos viram lista parada completa).

## Componentes únicos
`Button` (primary lima | secondary contorno | link branco) · `Card` (service, project, post; `featured` = grande) · `SectionHeader` (título + texto + link; `stack`) · `PageHero` (título, texto, `media` opcional) · `CtaBand` (faixa final: mesma luz da abertura, suave, sem foto) · `FilterBar` · `Stat` · `Lit` (acende ao entrar) · `Eyebrow` (só uso raro, não em título) · `FarolHero` (só Home) · Navbar · Footer (sem Tetris).
