# Diário da Faísca (movimento, 3D e interação)

Atualizado em 2026-12-19. Nada foi publicado; só commits locais.

## Feito
- 3D, originkit e as bibliotecas three, ogl, motion, framer-motion e shaders-react saíram; o 3D está na tag `proposta-2-3d`.
- Bola da abertura (`components/Bola/LogoBola.js`), bola cobrindo a tela no fim da Home (`BolaCobre.js`), cartões que sobem a captura no hover e cor do cartão virando o topo do case.
- Desempenho da Home em celular lento: o primeiro desenho e o maior elemento já estão na meta; resta o bloqueio da hidratação (cerca de 470 ms, meta 300 ms).
- Componentes sem uso apagados (`271d695`).
- `components/Bola/BolaTransicao.js` (`9d71a71`): troca de página com a bolinha, sem View Transitions, roda também no Safari, movimento reduzido só esmaece. Uso em `docs/visual.md` (`82e1bf0`).
- Teste da bola: `components/Bola/teste/bola-transicao.mjs`, passa em Chrome, Firefox e WebKit. Celular lento (CPU 6x): pior quadro com a bola andando 25 ms.
- Vídeos para o dono, fora do repositório: `C:\Users\eduar\Videos\Lucerpy-bola\` (computador e celular, formato `.webm`).

## Pendente
- O dono não gostou da v3 e vai trazer referências; nenhum desenho novo foi feito.
- Bloqueio da hidratação acima da meta (473 ms contra 300 ms).
- Vídeo em `.mp4` para abrir no iPhone/WhatsApp (sem ferramenta de conversão aqui).
- Medida de celular fraco só foi feita no Chrome.

## Próximo passo exato
Esperar as referências do dono. Com o visual escolhido: marcar o destino da bola (`data-bola-destino`) e a cor (`--bola-cor`) no desenho novo, rodar `components/Bola/teste/bola-transicao.mjs` na produção local e só depois religar o fim da Home (`BolaCobre`) ao desenho novo.
