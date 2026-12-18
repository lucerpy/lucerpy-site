# Troca do site antigo pelo novo

Conferido em 18/12/2026, comparando o site no ar (lucerpy.com.br) com o build do ramo `visual/proposta` rodando em 127.0.0.1. Nada foi publicado.

## Resumo

O conjunto de endereços é o mesmo: 35 páginas no sitemap de hoje e 35 no novo, com as mesmas URLs. Nenhum endereço some, nenhum muda de lugar. Por isso a troca não pede redirecionamento novo. O que muda é título dos artigos, imagem de compartilhamento e a aparência.

## Páginas de hoje e a página nova

Cada endereço de hoje continua existindo com o mesmo caminho. Todas respondem 200 nos dois lados, têm um só h1, canônico para si mesmas, robots "index, follow" e cartão de Twitter "summary_large_image".

| Grupo | Endereços (mesmo caminho no site novo) |
|---|---|
| Principais (7) | `/`, `/servicos`, `/projetos`, `/quem-somos`, `/blog`, `/contato`, `/privacidade` |
| Cases (9) | `/projetos/` + cavent-engenharia, guialms, inventario-ti, torqx, nk3it, weaver, conceito-metais, loren-metais, eduardo-serpa |
| Atendimento (3) | `/atendimento/privacidade`, `/atendimento/termos`, `/atendimento/exclusao-de-dados` |
| Artigos (16) | `/blog/` + os 16 endereços do sitemap, todos mantidos |
| Outros | `/feed.xml` (200 nos dois), `/llms.txt` (200 nos dois), `/sitemap.xml`, `/robots.txt` |

Já funciona igual nos dois sites: barra final (`/blog/` vai para `/blog` com 308), http para https, `www` para o domínio sem www, e 404 de verdade para endereço que não existe.

Páginas de teste `/lab-parede` e `/lab-passeio` não existiam no site de hoje e não existem no novo.

## O que muda de verdade

- **Títulos dos 16 artigos**: ficaram curtos (até 60 caracteres, campo `seoTitle` de cada artigo) em vez de 63 a 91 caracteres que o Google cortava. O título da página continua inteiro dentro do artigo.
- **Imagem de compartilhamento**: serviços, projetos, quem somos, blog, contato, privacidade, home e Atendimento usam `/og-image.jpg` em 1200x630 com a marca nova. Antes essas páginas não tinham imagem própria. Cases e artigos mantêm a própria imagem (decidido pelo dono).
- **Artigo "Melhores plataformas de e-commerce"**: a imagem de capa e de compartilhamento passou de `/blog/melhores-plataformas-de-ecommerce.jpg` para `/cases/conceito-metais/antes-depois/depois-inicio.jpg` (mudança do Andaime, commit 74af917). Confirmar que é isso mesmo que o dono quer.
- Home, cases e demais títulos e descrições: iguais ao site de hoje.

## Redirecionamentos que faltam

Nenhum, pelo que se pode provar daqui. Não inventei redirecionamento para endereços que não sei se já existiram (`/sobre`, `/portfolio`, `/termos` e parecidos dão 404 hoje e darão 404 no novo).
Para ter certeza falta uma coisa que só o dono tem: a lista de páginas que o Google já indexou, no Search Console (Páginas, Indexadas). Se aparecer endereço que não está na tabela acima, ele precisa de um redirecionamento 301 em `next.config.mjs` antes da troca.

## Sitemap e robots

- `sitemap.xml` novo tem as mesmas 35 URLs do de hoje. `lastModified` das páginas fixas usa a data do build, então muda a cada publicação; os artigos usam a data do artigo.
- `robots.txt`: libera tudo e aponta o sitemap. Igual ao de hoje.

## Avisos para depois da troca

1. Rodar de novo a comparação (títulos, descrições, canônico, imagem, status das 35 URLs) contra o site já publicado.
2. Pedir ao Facebook/LinkedIn para reler a imagem de compartilhamento (o cache deles guarda a antiga).
3. Descrições com mais de 160 caracteres, que o Google corta: `engenharia-de-prompt-para-negocios` (166), `ia-nos-jogos-boss-mir5-e-automacao` (166), `melhores-plataformas-de-ecommerce` (177), `quanto-custa-um-site-profissional` (176), cases `conceito-metais` (178) e `loren-metais` (174). Texto não é meu; fica para quem escreve.
4. Enviar o sitemap de novo no Search Console depois da troca.
