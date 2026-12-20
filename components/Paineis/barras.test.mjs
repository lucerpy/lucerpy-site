// Mede as barras do painel no navegador: altura proporcional ao valor, a partir do zero, em todas as áreas e meses.
//   PLAYWRIGHT_DIR=<pasta com node_modules/playwright> node components/Paineis/barras.test.mjs http://localhost:3000
import { createRequire } from 'node:module';
import path from 'node:path';

const base = (process.argv[2] || 'http://localhost:3000').replace(/\/$/, '');
if (!process.env.PLAYWRIGHT_DIR) { console.error('Defina PLAYWRIGHT_DIR.'); process.exit(2); }
const { chromium } = createRequire(path.join(path.resolve(process.env.PLAYWRIGHT_DIR), 'x.js'))('playwright');
let falhas = 0;

const b = await chromium.launch({ channel: 'chrome' });
try {
  for (const largura of [360, 390, 1366, 1690, 3440]) {
    const p = await b.newPage({ viewport: { width: largura, height: 900 }, reducedMotion: 'reduce' });
    await p.goto(`${base}/servicos?painel=frota`, { waitUntil: 'networkidle' });
    await p.waitForSelector('dialog[open] table');
    const [area, mes] = [p.locator('dialog select').nth(0), p.locator('dialog select').nth(1)];
    let pior = 0, piorSituacao = 0, combinacoes = 0;
    for (const a of await area.locator('option').allTextContents()) {
      await area.selectOption({ label: a });
      for (const m of await mes.locator('option').allTextContents()) {
        await mes.selectOption({ label: m });
        const d = await p.evaluate(() => {
          const caixa = (e) => e.getBoundingClientRect();
          return {
            colunas: [...document.querySelectorAll('dialog ol button')].map((bt) => {
              const barra = caixa(bt.querySelector('[data-barra]'));
              return { valor: Number(bt.getAttribute('aria-label').split(':')[1].replace(/\D/g, '')), altura: barra.height, folgaDoZero: caixa(bt).bottom - parseFloat(getComputedStyle(bt).borderBottomWidth) - barra.bottom };
            }),
            linhas: [...document.querySelectorAll('dialog li[title]')].map((li) => {
              const [n, total] = li.title.match(/\d+/g).map(Number);
              return { n, total, largura: caixa(li.querySelector('b')).width, trilho: caixa(li.querySelector('i')).width };
            }),
          };
        });
        const maior = d.colunas.reduce((x, y) => (y.valor > x.valor ? y : x));
        for (const c of d.colunas) pior = Math.max(pior, Math.abs(c.altura - (maior.altura * c.valor) / maior.valor), Math.abs(c.folgaDoZero));
        for (const l of d.linhas) piorSituacao = Math.max(piorSituacao, Math.abs(l.largura - (l.trilho * l.n) / l.total));
        if (d.colunas.length !== 6 || d.linhas.length !== 3 || !(maior.altura > 100)) falhas++;
        combinacoes++;
      }
    }
    const passa = pior <= 1 && piorSituacao <= 1;
    if (!passa) falhas++;
    console.log(`${passa ? 'PASSA' : 'FALHA'}  ${largura}px · ${combinacoes} combinações · custo: ${pior.toFixed(2)} px · situação: ${piorSituacao.toFixed(2)} px`);
    await p.close();
  }
} finally { await b.close(); }
console.log(falhas ? `${falhas} falha(s)` : 'barras proporcionais');
process.exit(falhas ? 1 : 0);
