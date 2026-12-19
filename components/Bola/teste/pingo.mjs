// A bola tem de pousar em cima do pingo da logo. Uso igual aos outros testes:
//   PLAYWRIGHT_DIR=<pasta com node_modules/playwright> node components/Bola/teste/pingo.mjs http://localhost:3000
// LENTO=1: processador 6x mais lento e rede ruim a partir do clique; mostra o tempo de tela presa.
// LARGURAS=1366,1690,1920,3440 (celular e tablet ficam para depois) · MOTORES=chromium,firefox,webkit · REPETE=20 (cliques com a página rolada por largura)
import { createRequire } from 'node:module';
import path from 'node:path';

const base = (process.argv[2] || 'http://localhost:3000').replace(/\/$/, '');
if (!process.env.PLAYWRIGHT_DIR) { console.error('Defina PLAYWRIGHT_DIR.'); process.exit(2); }
const pw = createRequire(path.join(path.resolve(process.env.PLAYWRIGHT_DIR), 'x.js'))('playwright');
const LARGURAS = (process.env.LARGURAS || '1366,1690,1920,3440').split(',').map(Number);
const REPETE = Number(process.env.REPETE || 20);
let falhas = 0;

// anota o último círculo desenhado antes de a folha sumir
const espiao = () => {
  window.__pouso = () => new Promise((ok) => {
    let ultimo = null;
    const f = () => {
      const d = [...document.querySelectorAll('body > div[aria-hidden=true]')].find((e) => getComputedStyle(e).zIndex === '2147483000');
      const visivel = d && getComputedStyle(d).display !== 'none';
      const m = visivel && getComputedStyle(d).clipPath.match(/circle\(([\d.]+)px at ([\d.]+)px ([\d.]+)px/);
      if (m) ultimo = { r: +m[1], x: +m[2], y: +m[3] };
      if (!visivel && ultimo) return ok(ultimo);
      requestAnimationFrame(f);
    };
    requestAnimationFrame(f);
    setTimeout(() => ok(null), 20000);
  });
};

const novaPagina = async (ctx) => { const p = await ctx.newPage(); await p.addInitScript(espiao); return p; };

for (const nome of (process.env.MOTORES || 'chromium').split(',')) {
  const b = await pw[nome].launch(nome === 'chromium' ? { channel: 'chrome' } : {});
  for (const largura of LARGURAS) {
    const cel = largura < 768;
    const ctx = await b.newContext({ viewport: { width: largura, height: cel ? 844 : 800 }, hasTouch: cel });
    let travas = 0;
    let p = await novaPagina(ctx);
    await p.goto(base + '/', { waitUntil: 'load' });
    await p.getByRole('button', { name: /rejeitar/i }).first().click({ timeout: 2500 }).catch(() => {});
    await p.waitForTimeout(1500);
    // links do cabeçalho (inclusive os de painel e de menu) e dois do corpo
    const menu = await p.evaluate(() => [...new Set([...document.querySelectorAll('header a[href^="/"]')].map((a) => a.getAttribute('href')))].filter((h) => !/^\/projetos\/[^/]+$/.test(h)));
    const corpo = await p.evaluate((m) => [...new Set([...document.querySelectorAll('main a[href^="/"], footer a[href^="/"]')].map((a) => a.getAttribute('href')))].filter((h) => !/^\/projetos\/[^/]+$/.test(h) && !m.includes(h)).slice(0, 2), menu);
    const lento = process.env.LENTO === '1';
    let piorMs = 0;
    let cdp;
    const freio = async (liga) => {
      if (!lento) return;
      if (cdp?.pagina !== p) { cdp = await ctx.newCDPSession(p); cdp.pagina = p; await cdp.send('Network.enable'); }
      await cdp.send('Emulation.setCPUThrottlingRate', { rate: liga ? 6 : 1 });
      await cdp.send('Network.emulateNetworkConditions', { offline: false, latency: liga ? 600 : 0, downloadThroughput: liga ? 60000 : -1, uploadThroughput: liga ? 30000 : -1 });
    };
    const casos = [];
    for (const href of [...menu, ...corpo]) for (const rolado of [false, true]) casos.push({ href, rolado });
    for (let i = 0; i < REPETE; i++) casos.push({ href: i % 2 ? '/quem-somos' : '/servicos', rolado: true });

    let piorC = 0;
    let piorD = 0;
    let feitos = 0;
    const ruins = [];
    for (const { href, rolado } of casos) {
      let etapa;
      const caso = async () => {
        const alvoPath = new URL(href, base).pathname;
        // parte de outra página, para o link sempre navegar
        const partida = alvoPath === '/blog' ? '/contato' : '/blog';
        await p.goto(base + partida, { waitUntil: 'domcontentloaded', timeout: 8000 });
        await p.waitForSelector('header [data-bola-destino]', { timeout: 8000 });
        await p.waitForTimeout(600);
        if (rolado) await p.evaluate(() => scrollTo({ top: 600, behavior: 'instant' }));
        await p.waitForTimeout(rolado ? 600 : 100);
        await freio(true);
      const inicio = Date.now();
      const achou = await p.evaluate(([h]) => {
          const a = [...document.querySelectorAll(`a[href="${h}"]`)];
          const el = a.find((x) => x.getBoundingClientRect().width) || a[0];
          if (el) { window.__p = window.__pouso(); el.click(); return true; }
          // link que só existe na página de origem: cria um igual no corpo
          const novo = Object.assign(document.createElement('a'), { href: h, textContent: h });
          document.querySelector('main').append(novo); window.__p = window.__pouso(); novo.click(); return true;
        }, [href]);
        const bola = achou && (await p.evaluate(() => window.__p));
      piorMs = Math.max(piorMs, Date.now() - inicio);
      await freio(false);
        await p.waitForTimeout(700); // pingo assentado e página parada
        await p.evaluate(() => Promise.allSettled(document.querySelector('header [data-bola-destino]').getAnimations().map((x) => x.finished)));
        const pingo = await p.evaluate(() => { const t = document.querySelector('header [data-bola-destino]').getBoundingClientRect(); return { x: t.left + t.width / 2, y: t.top + t.height / 2, r: t.width / 2 }; });
        if (!bola) { ruins.push(`${href} ${rolado ? 'rolado' : 'topo'}: sem bola`); return; }
        feitos++;
        const c = Math.hypot(bola.x - pingo.x, bola.y - pingo.y);
        const d = Math.abs(bola.r - pingo.r) * 2;
        piorC = Math.max(piorC, c);
        piorD = Math.max(piorD, d);
        if (c > 1 || d > 1) ruins.push(`${href} ${rolado ? 'rolado' : 'topo'}: centro ${c.toFixed(1)} px, diâmetro ${d.toFixed(1)} px`);
      };
      try {
        await Promise.race([caso(), new Promise((_, nao) => { etapa = setTimeout(() => nao(new Error('travou')), 60000); })]);
      } catch (e) {
        travas++;
        console.log(`  trava do navegador em ${href} ${rolado ? 'rolado' : 'topo'} (${largura}): ${e.message.split('\n')[0]}`);
        await p.close().catch(() => {});
        p = await novaPagina(ctx);
        casos.push({ href, rolado }); // tenta de novo no fim
        if (travas > 12) break;
      }
      clearTimeout(etapa);
    }
    if (ruins.length) falhas++;
    console.log(`${ruins.length ? 'FALHA' : 'PASSA'}  ${nome} ${largura}: ${feitos} cliques, pior centro ${piorC.toFixed(2)} px, pior diâmetro ${piorD.toFixed(2)} px, tela presa no máximo ${(piorMs / 1000).toFixed(1)} s${ruins.length ? ' · ' + ruins.length + ' ruins: ' + ruins.slice(0, 3).join(' | ') : ''}`);
    await ctx.close();
  }
  await b.close();
}
console.log(falhas ? '\nFALHOU' : '\ntudo passa');
process.exit(falhas ? 1 : 0);
