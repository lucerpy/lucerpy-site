// Faixa de cookies por cima do painel, painel fechado antes da transição e valores das barras no celular.
//   PLAYWRIGHT_DIR=<pasta com node_modules/playwright> node components/Paineis/retoques.test.mjs http://localhost:3000
import { createRequire } from 'node:module';
import path from 'node:path';

const base = (process.argv[2] || 'http://localhost:3000').replace(/\/$/, '');
if (!process.env.PLAYWRIGHT_DIR) { console.error('Defina PLAYWRIGHT_DIR.'); process.exit(2); }
const { chromium } = createRequire(path.join(path.resolve(process.env.PLAYWRIGHT_DIR), 'x.js'))('playwright');
let falhas = 0;
const confere = (ok, texto) => { if (!ok) falhas++; console.log(`${ok ? 'PASSA' : 'FALHA'}  ${texto}`); };

const b = await chromium.launch({ channel: 'chrome' });
try {
  for (const [largura, movimento] of [[360, 'no-preference'], [390, 'reduce'], [1366, 'no-preference'], [3440, 'no-preference']]) {
    const c = await b.newContext({ viewport: { width: largura, height: 800 }, reducedMotion: movimento });
    const p = await c.newPage();
    await p.goto(`${base}/servicos?painel=frota`, { waitUntil: 'networkidle' });
    await p.waitForSelector('dialog[open] table');
    await p.waitForSelector('dialog[open] #stcm-banner', { timeout: 5000 }).catch(() => {});
    await p.waitForTimeout(700);

    if (largura < 520) {
      const botoes = p.locator('dialog ol button');
      let menor = 99, sobrepostos = 0, maisDeUm = 0;
      for (let i = 0; i < 6; i++) {
        await botoes.nth(i).evaluate((e) => e.focus());
        const v = await p.evaluate(() => [...document.querySelectorAll('dialog ol button [data-barra] > span')]
          .filter((e) => getComputedStyle(e).opacity === '1')
          .map((e) => { const r = e.getBoundingClientRect(); return { fonte: parseFloat(getComputedStyle(e).fontSize), de: r.left, ate: r.right }; }));
        menor = Math.min(menor, ...v.map((x) => x.fonte));
        if (v.length !== 1) maisDeUm++;
        for (let k = 1; k < v.length; k++) if (v[k].de < v[k - 1].ate) sobrepostos++;
      }
      confere(menor >= 12 && !sobrepostos && !maisDeUm, `${largura}px · valores: fonte ${menor}px, sobrepostos ${sobrepostos}, colunas com mais de um ${maisDeUm}`);
    }

    // o clique de verdade falha se a faixa estiver inerte ou coberta
    const clicou = await p.getByRole('button', { name: /Rejeitar todos/ }).first().click({ timeout: 4000 }).then(() => true, () => false);
    await p.waitForTimeout(600);
    const depois = await p.evaluate(() => ({
      escolheu: localStorage.getItem('stcm.hasConsented') === '1',
      aberto: !!document.querySelector('dialog[open]'),
    }));
    confere(clicou && depois.escolheu && depois.aberto, `${largura}px · cookies respondem por cima do painel`);

    await p.getByRole('link', { name: 'Quero um painel assim' }).click();
    const logo = await p.evaluate(() => ({
      dialogo: !!document.querySelector('dialog'),
      bola: document.documentElement.dataset.bola || '',
      naFrente: !document.querySelector(':modal'),
      faixa: document.getElementById('stcm-wrapper')?.parentNode === document.body,
    }));
    confere(!logo.dialogo && logo.naFrente && logo.faixa && logo.bola !== '', `${largura}px · painel sai antes da transição (bola: ${logo.bola || 'não'})`);
    await p.waitForURL('**/contato', { timeout: 6000 });
    await p.waitForTimeout(900);
    confere(await p.evaluate(() => document.documentElement.style.overflow === '' && !document.documentElement.dataset.bola), `${largura}px · contato rola e a transição termina`);
    await p.goBack();
    await p.waitForSelector('dialog[open] table', { timeout: 6000 }).then(() => confere(true, `${largura}px · voltar reabre o painel`), () => confere(false, `${largura}px · voltar reabre o painel`));
    await p.keyboard.press('Escape');
    await p.waitForTimeout(400);
    confere(await p.evaluate(() => !document.querySelector('dialog') && !location.search), `${largura}px · Esc fecha e limpa o endereço`);
    await c.close();
  }
} finally { await b.close(); }
console.log(falhas ? `${falhas} falha(s)` : 'retoques ok');
process.exit(falhas ? 1 : 0);
