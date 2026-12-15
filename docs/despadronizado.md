# Levantamento: o que as páginas internas fazem do próprio jeito

Escopo: app/servicos, app/projetos, app/quem-somos, app/contato, app/blog, app/privacidade, app/not-found.js.
Só leitura. Nada foi alterado ainda. Linhas conferidas no ramo visual/proposta.

## 1. Selo (tag/eyebrow) — 5 jeitos, todos copiados
Mesmo visual: borda âmbar, 0.75rem, bold, letter-spacing 0.05em, raio 4px, `rgba(232,166,89,.3)` fixo.
- `.tagline` com padding 8px 12px: servicos/page.module.css:42-52, projetos/page.module.css:18-28, quem-somos/page.module.css:18-28, contato/page.module.css:12-22, blog/page.module.css:18-28, privacidade/page.module.css:13-23
- `.sectionTag` com padding 4px 8px (outro tamanho): servicos/page.module.css:79-90, quem-somos/page.module.css:166-177
- Selo do projeto em lima fora do tema (ver §6): projetos/*/page.module.css:~38-42
- Selo do post: blog/[slug]/post.module.css:31-41; selo da lateral: post.module.css:95-99 e 202-205 (0.6875rem, só ali)
- Selo da 404 é classe global `notFoundTagline` (not-found.js:14), não o mesmo selo.
Raio 4px sem token: servicos:49,86; projetos/page:25; quem-somos:25,163,173; contato:19; blog:25; privacidade:20; post:38; cada projeto ~40.

## 2. Hero — mesma coisa escrita 6 vezes
- `padding: 168px 24px 80px 24px` repetido: servicos:2, projetos/page:2, quem-somos:2, contato:2, blog:2. Privacidade e projetos/[slug] usam outro valor (nk3it:6-7 = 140px/64px). Post usa inline `paddingTop:'120px'` (blog/[slug]/page.js:59).
- Versão celular `100px 20px 40px 20px` copiada junto.
- `.heroDescription` 1.125rem muted: servicos:59-63, projetos:35, quem-somos:35, contato:29, blog:35.
- `.heroButtons` flex/gap 16: servicos:67-71 (e reusado no CTA final em quem-somos/page.js:198 com `style` inline).

## 3. Cabeçalho de seção e CTA final
- `.sectionHeader/.sectionTitle/.sectionDescription` redefinidos em servicos:73-95 e quem-somos (mesmos valores).
- CTA final com foto: `.ctaSection` copiado em servicos:211-220, projetos/page:105-114, quem-somos:240-249, blog:88-97 e em TODOS os 9 projetos/[slug] (~186-196). Todos com `border-radius:24px` (token existente maior é 16px), `color:#FFFFFF` literal, `margin:0 24px 80px`, `padding:80px 0` (nk3it usa 120px).
- `.ctaOverlay` com `rgba(30,14,8…)` marrom (fora da paleta) em servicos:226, projetos/page:120, quem-somos:255, blog:103, weaver/cavent/nk3it:~208. Roxo/azul/vinho outros em guialms:200, inventario-ti:200, torqx/loren/conceito/eduardo:~205-307. Cada projeto tem uma cor diferente de véu.
- `.ctaTitle/.ctaDescription/.ctaButtons` repetidos nas mesmas 13 páginas.

## 4. Espaço de seção
- Mistura `className="section-padding"` com padding próprio: quem-somos/page.js:73,79 (inline `paddingTop:0`, `backgroundColor` inline), servicos/page.js:68 (fundo inline).
- `padding: 80px 0` / `120px 0` / `64px` / `56px 32px` hardcoded em vez de token: servicos:216, projetos/page:110, quem-somos:97,245, blog:93, nk3it:86,91,192,200 (e cópias).
- Inline style espalhado: servicos/page.js:68,72; quem-somos/page.js:73,79,192,194,195,198; blog/[slug]/page.js:59,126,127.

## 5. Botões e controles
- `Button` compartilhado é usado em servicos, projetos, quem-somos, contato, blog, 404. OK.
- Filtro (`.filters/.filterBtn/.active`) copiado idêntico em projetos/page.module.css:47-70 e blog/page.module.css:47-70; os dois `<button>` sem `type` nem `aria-pressed`: projetos/ProjectsSection.js:197, blog/BlogPostsSection.js:23.
- Links de contato `.infoLink`: contato/page.js:49,57,65 (link próprio, não Button).
- Link do projeto externo como `<a>` solto: projetos/eduardo-serpa/page.js:37; texto link em contato/ContactForm.js:114.
- ShareButtons com estilo próprio: blog/[slug]/ShareButtons.js + post.module.css.
- Newsletter e contato: input/label duplicados entre contato/page.module.css:60-130 e blog/page.module.css:150-179 (borda `rgba(12,13,17,.2)` + fundo `rgba(255,255,255,.9)` em blog:157-158, branco claro fora do tema escuro; erro `#F87171` em contato:100 e blog:178).

## 6. Cores fora de globals.css
- Lima errada `rgba(201,255,66,…)` (#C9FF42, não é o #CCEC7B): todos projetos/[slug] ~38, 157; projetos/page:68; blog/page:68.
- Marrom/roxo/azul de véu: ver §3.
- Âmbar com alpha fixo `rgba(232,166,89,.3)`: ver §1.
- Branco com alpha como borda (`.05/.08/.1/.2`) sem token: servicos:24,121,157; quem-somos:66,83,84,162; conceito/loren:241; todos projetos:8,62,137.
- `#F87171` vermelho de erro: contato:100, blog:178. `#FFFFFF` literal: ver §3.
- Gradientes de placeholder com 13 cores soltas (azul, vinho, laranja…): projetos/ProjectsSection.js:30-182; blog/BlogPostsSection.js:43.
- Quem-somos: `linear-gradient(45deg,#16181F,#20232D)` hex copiado: quem-somos/page.module.css:64.

## 7. Raios
Token existente: 8/12/16/full. Fora dele: 4px (selos, §1), 24px (CTA, §3), 50% (avatares: quem-somos:108,123; post:76,113; trocar por `--radius-full`).

## 8. Tipografia
- Tamanhos soltos em rem: 0.6875, 0.75, 0.875, 1, 1.125, 1.25, 1.5, 1.75, 2rem. Tokens só existem para h1/h2/h3/body.
- Número de estatística `1.75rem` em servicos:201 e quem-somos:230 (cópia). Em nk3it `2rem` (nk3it:73).
- `letter-spacing` 0.03em (quem-somos:159) e 0.05em (resto).

## 9. Páginas de projeto: 9 CSS, quase iguais
- 3 arquivos byte a byte iguais (md5): cavent-engenharia = nk3it = weaver (233 linhas); conceito-metais = loren-metais (332 linhas). guialms, inventario-ti, torqx diferem só na cor do véu (1 linha).
- Cada `page.js` tem ~174 linhas quase iguais. Candidato claro a 1 template + dados.
- Sombra `0 20px 40px rgba(0,0,0,.3)` e borda tracejada `rgba(255,255,255,.2)` em todos (~137-147).

## 10. Cartões
- `Card` compartilhado usado em servicos, projetos, quem-somos, blog. OK.
- Fora do Card: `.teamCard` (quem-somos:95, padding 56px 32px), `.statItem` (servicos:193, quem-somos:222), `.sidebarItem` (post.module.css:184), caixa de imagem `.heroImageWrap` / `.miniBanner` (servicos:15-40, 111-124) com borda+raio próprios, e div inline de imagem em blog/[slug]/page.js:127 (altura 400px fixa, borda inline).

## 11. 404 e privacidade
- not-found.js usa classes globais (`notFoundContainer` etc.), não `page.module.css`: estilo vive em globals.css, longe da página.
- privacidade/page.module.css repete selo e hero (13-23, 31, 38) com valores diferentes (selo 0.875rem na linha 31).

## Ordem sugerida para aplicar (depende do Farol)
1. Componentes compartilhados que faltam: `Eyebrow` (selo), `PageHero`, `SectionHeader`, `CtaBand` (uma só cor de véu), `FilterBar`, `Stat`.
2. Tokens: raio do selo/CTA, espaço de seção, borda `--color-border`, cor de erro, lima só `--color-primary`.
3. Servicos → Projetos (lista e um template único para os 9) → Quem somos → Contato → Blog → Privacidade → 404.
