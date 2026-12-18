// Teste da transição da bolinha, sem dependência nova no projeto.
// Uso (site já rodando em produção local):
//   PLAYWRIGHT_DIR=<pasta com node_modules/playwright> node components/Bola/teste/bola-transicao.mjs http://localhost:5314
// Opcional: MOTORES=chromium,firefox,webkit (padrão: chromium). CPU=6 muda a lentidão simulada.
import { createRequire } from 'node:module';
import path from 'node:path';

const base = (process.argv[2] || 'http://localhost:3000').replace(/\/$/, '');
const dir = process.env.PLAYWRIGHT_DIR;
if (!dir) { console.error('Defina PLAYWRIGHT_DIR (pasta que tem node_modules/playwright).'); process.exit(2); }
const pw = createRequire(path.join(path.resolve(dir), 'x.js'))('playwright');
const MOTORES = (process.env.MOTORES || 'chromium').split(',');
const CPU = Number(process.env.CPU || 6);
const DESTINO = '/servicos';
let falhas = 0;
const ok = (nome, cond, info = '') => { if (!cond) falhas++; console.log(`${cond ? 'PASSA' : 'FALHA'}  ${nome}${info ? ' · ' + info : ''}`); };

// conta as View Transitions que a página abre (a bola não usa) e acha a folha da bola
const espiao = () => {
  window.__vt = 0;
  window.__camada = () => [...document.querySelectorAll('body > div[aria-hidden=true]')].find((d) => getComputedStyle(d).zIndex === '2147483000');
  window.__raio = () => { const c = window.__camada(); const m = c && getComputedStyle(c).display !== 'none' && getComputedStyle(c).clipPath.match(/circle\(([\d.]+)px/); return m ? +m[1] : 0; };
  const o = Document.prototype.startViewTransition;
  if (o) Document.prototype.startViewTransition = function (...a) { window.__vt++; return o.apply(this, a); };
};

async function pagina(browser, { reduzido = false, cel = true, lento = false } = {}) {
  const ctx = await browser.newContext({
    viewport: cel ? { width: 390, height: 844 } : { width: 1371, height: 800 },
    reducedMotion: reduzido ? 'reduce' : 'no-preference',
    hasTouch: cel, isMobile: cel && browser.browserType().name() === 'chromium',
  });
  const p = await ctx.newPage();
  p.erros = [];
  p.on('pageerror', (e) => p.erros.push(String(e).slice(0, 100)));
  await p.addInitScript(espiao);
  if (lento && browser.browserType().name() === 'chromium') {
    const c = await ctx.newCDPSession(p);
    await c.send('Emulation.setCPUThrottlingRate', { rate: CPU });
  }
  return p;
}
const caminho = (p) => new URL(p.url()).pathname;
const link = (p) => p.locator(`a[href="${DESTINO}"]:visible`).first();

for (const nome of MOTORES) {
  const browser = await pw[nome].launch(nome === 'chromium' ? { channel: 'chrome' } : {});
  console.log(`\n== ${nome}`);

  // 1. troca a página e a bola cobre a tela inteira (pixel dos quatro cantos no meio da animação)
  {
    const p = await pagina(browser);
    await p.goto(base + '/', { waitUntil: 'load' }); await p.waitForTimeout(1200);
    await link(p).click();
    // a bola tem de alcançar o canto mais longe da tela
    const maior = await p.evaluate(async () => { let m = 0; for (let i = 0; i < 90; i++) { m = Math.max(m, window.__raio()); await new Promise((r) => requestAnimationFrame(r)); } return { m, canto: Math.hypot(innerWidth, innerHeight) }; });
    ok('a bola cobre a tela inteira', maior.m >= maior.canto, `raio ${Math.round(maior.m)} px, canto ${Math.round(maior.canto)} px`);
    await p.waitForURL('**' + DESTINO, { timeout: 5000 }).catch(() => {});
    ok('troca a página', caminho(p) === DESTINO, caminho(p));
    ok('não usa View Transitions (leve e igual em todos os navegadores)', (await p.evaluate(() => window.__vt)) === 0);
    ok('sem erro no console', p.erros.length === 0, p.erros.join(' | '));
    await p.context().close();
  }

  // 2. botão voltar: volta à página e à posição da rolagem
  {
    const p = await pagina(browser);
    await p.goto(base + '/', { waitUntil: 'load' }); await p.waitForTimeout(1000);
    await p.evaluate(() => scrollTo(0, 1400)); await p.waitForTimeout(400);
    const antes = await p.evaluate(() => scrollY);
    await p.evaluate(() => { const a = [...document.querySelectorAll(`a[href="${'/servicos'}"]`)].find((x) => { const r = x.getBoundingClientRect(); return r.width && r.top >= 0 && r.bottom <= innerHeight; }); (a || document.querySelector('a[href="/servicos"]')).click(); });
    await p.waitForURL('**' + DESTINO, { timeout: 5000 }); await p.waitForTimeout(1200);
    await p.goBack(); await p.waitForTimeout(1500);
    const depois = await p.evaluate(() => scrollY);
    ok('voltar leva à página anterior', caminho(p) === '/', caminho(p));
    ok('voltar devolve a rolagem', Math.abs(depois - antes) < 80, `antes ${Math.round(antes)}, depois ${Math.round(depois)}`);
    await p.goForward(); await p.waitForTimeout(1200);
    ok('avançar funciona', caminho(p) === DESTINO, caminho(p));
    await p.context().close();
  }

  // 3. movimento reduzido: navega normal, sem transição
  {
    const p = await pagina(browser, { reduzido: true });
    await p.goto(base + '/', { waitUntil: 'load' }); await p.waitForTimeout(1000);
    await link(p).click();
    const esmaece = await p.evaluate(async () => { let v = false; for (let i = 0; i < 60; i++) { const c = window.__camada(); if (c && getComputedStyle(c).display !== 'none' && getComputedStyle(c).clipPath === 'none') v = true; await new Promise((r) => requestAnimationFrame(r)); } return v; });
    await p.waitForURL('**' + DESTINO, { timeout: 5000 });
    ok('movimento reduzido: só esmaece (folha inteira, sem círculo)', esmaece);
    ok('movimento reduzido: sem transição', (await p.evaluate(() => window.__vt)) === 0);
    ok('movimento reduzido: navega', caminho(p) === DESTINO);
    await p.context().close();
  }

  // 4. cliques rápidos e voltar no meio: termina certo e não trava
  {
    const p = await pagina(browser);
    await p.goto(base + '/', { waitUntil: 'load' }); await p.waitForTimeout(1000);
    await link(p).click(); await p.waitForURL('**' + DESTINO, { timeout: 5000 }); // a rota já trocou, a bola ainda está encolhendo
    await p.goBack(); await p.waitForTimeout(1800);
    ok('voltar no meio da animação termina na Home', caminho(p) === '/', caminho(p));
    ok('nada fica cobrindo a tela', await p.evaluate(() => window.__raio() === 0));
    await link(p).click(); await p.waitForURL('**' + DESTINO, { timeout: 5000 }).catch(() => {});
    ok('depois disso o link ainda funciona', caminho(p) === DESTINO, caminho(p));
    await p.context().close();
  }

  // 5. teclado e atalhos do navegador
  {
    const p = await pagina(browser, { cel: false });
    await p.goto(base + '/', { waitUntil: 'load' }); await p.waitForTimeout(1000);
    await link(p).focus(); await p.keyboard.press('Enter');
    await p.waitForURL('**' + DESTINO, { timeout: 5000 }).catch(() => {});
    ok('Enter no link navega', caminho(p) === DESTINO, caminho(p));
    const q = await pagina(browser, { cel: false });
    await q.goto(base + '/', { waitUntil: 'load' }); await q.waitForTimeout(800);
    const [nova] = await Promise.all([q.context().waitForEvent('page', { timeout: 4000 }).catch(() => null), link(q).click({ modifiers: ['Control'] })]);
    ok('Ctrl+clique abre outra aba e não prende esta', !!nova && caminho(q) === '/' && (await q.evaluate(() => window.__vt)) === 0);
    await p.context().close(); await q.context().close();
  }

  // 6. celular fraco: CPU lenta; separa o que se vê (bola andando) do que fica escondido (tela coberta)
  if (nome === 'chromium') {
    const p = await pagina(browser, { lento: true });
    await p.goto(base + '/', { waitUntil: 'load' }); await p.waitForTimeout(2500);
    await p.evaluate(() => {
      window.__q = []; let t = performance.now(); const canto = Math.hypot(innerWidth, innerHeight);
      const f = (n) => { const r = window.__raio(); window.__q.push([n - t, r, r >= canto]); t = n; window.__loop = requestAnimationFrame(f); };
      window.__loop = requestAnimationFrame(f);
    });
    const t0 = Date.now();
    await link(p).click(); await p.waitForURL('**' + DESTINO, { timeout: 8000 });
    const troca = Date.now() - t0; await p.waitForTimeout(1800);
    const q = await p.evaluate(() => { cancelAnimationFrame(window.__loop); return window.__q; });
    const vendo = q.filter(([, r, c]) => r > 0 && !c).map(([d]) => d); // bola crescendo ou encolhendo
    const pior = Math.round(Math.max(...vendo)), lentos = vendo.filter((x) => x > 50).length;
    const parado = Math.round(Math.max(...q.filter(([, r, c]) => c).map(([d]) => d)));
    console.log(`MEDIDA  CPU ${CPU}x celular: troca em ${troca} ms; bola andando: ${vendo.length} quadros, pior ${pior} ms, acima de 50 ms: ${lentos}; tela coberta: pior ${parado} ms`);
    ok('celular fraco: troca em até 2 s', troca < 2000, `${troca} ms`);
    ok('celular fraco: bola andando sem quadro parado acima de 150 ms', pior < 150, `${pior} ms`);
    await p.context().close();
  }
  await browser.close();
}
console.log(falhas ? `\n${falhas} FALHA(S)` : '\ntudo passa');
process.exit(falhas ? 1 : 0);
