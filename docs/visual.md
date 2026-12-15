# Visual Lucerpy: o Farol

**Conceito:** o site é um farol. Escuro e quieto, e a luz lima só aparece onde o visitante aponta (ser encontrado, guiar, converter).

**Momento que deixa o cliente em choque:** "O Farol acende". Na abertura, uma malha escura de pontos; um feixe lima sai do rodapé do hero, varre a malha e acende os pontos. Mouse e toque apontam o feixe, a rolagem abre o feixe e apaga o hero. Canvas 2D (components/LightBeam/BeamCanvas.js, Faísca), sem WebGL. O resto do site ecoa o gesto: linhas e selos que acendem quando entram na tela (`Lit`), e o feixe na faixa final.

## Cor 60-30-10
- 60% fundo `#0C0D11` (`--color-bg`) e malha de pontos `--color-border` `#2D3039`.
- 30% superfícies `#16181F` / `#20232D`: faixas, painéis, cartões.
- 10% lima `#CCEC7B` só em luz: feixe, ponto do selo, ícones, botão principal, foco. Derivados só por `--color-primary-soft/-line`.
- Âmbar `#E8A659` só pontual (alerta, 404). Erro de formulário `--color-error`. Nunca outra cor (nada de `#C9FF42`, marrom, roxo, azul).

## Tipos
Outfit (títulos, botões), Inter (texto), JetBrains Mono 500 (selos, números de índice, 12px). Escala em globals.css: h1 40/64/72, h2 32/40/48, h3 24, corpo 16, rótulo 12. Lead 18px. Nada de tamanho solto.

## Raios e espaços
- Raios: `--radius-xs` 4 (selo), sm 8 (botão, filtro), md 12, lg 16 (cartão), xl 24 (faixa/painel), full.
- Espaço na grade de 8. Seção: 80px (celular) / 120px (768+) via `.section-padding`. Cabeçalho de seção 48/64 abaixo. Grid de cartões gap 24. Container 1200, padding 24.
- Borda sempre `--color-border`. Sem sombra dura; o hover acende (borda lima + brilho).
- Textura única: `.bg-mesh` (pontos 24px).

## Componentes únicos (não refazer à mão)
`Button` (primary, secondary, link) · `Card` (service, project, post) · `Eyebrow` (selo) · `SectionHeader` · `PageHero` · `CtaBand` (faixa final, sem foto nem véu) · `FilterBar` · `Stat` · `Lit` (acende ao entrar) · `FarolHero` + `LightBeam/BeamCanvas` (só na Home) · Navbar · Footer.

## Regras
Só ícones Lucide, fotos e telas reais. Sem arte desenhada. Movimento para com `prefers-reduced-motion`. Conteúdo nunca nasce com opacidade 0. Foco visível lima. Sem rolagem lateral de 390 a 3440.
