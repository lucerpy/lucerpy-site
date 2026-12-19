// Teste do cursor e dos botões. Uso igual ao da bola:
//   PLAYWRIGHT_DIR=<pasta com node_modules/playwright> node components/Cursor/teste-cursor-botao.mjs http://localhost:3000
// MOTORES=chromium,firefox,webkit (padrão chromium). FOTOS=<pasta> grava fotos.
import { createRequire } from 'node:module';
import path from 'node:path';

const base = (process.argv[2] || 'http://localhost:3000').replace(/\/$/, '');
if (!process.env.PLAYWRIGHT_DIR) { console.error('Defina PLAYWRIGHT_DIR.'); process.exit(2); }
const pw = createRequire(path.join(path.resolve(process.env.PLAYWRIGHT_DIR), 'x.js'))('playwright');
const PAGINAS = ['/', '/servicos', '/quem-somos', '/contato', '/blog', '/projetos', '/nao-existe'];
let falhas = 0;
const ok = (nome, cond, info = '') => { if (!cond) falhas++; console.log(`${cond ? 'PASSA' : 'FALHA'}  ${nome}${info ? ' · ' + info : ''}`); };
const estado = (p) => p.evaluate(() => { const c = document.querySelector('[data-bola-cursor]'); return { e: c.dataset.estado, t: c.textContent }; });

for (const nome of (process.env.MOTORES || 'chromium').split(',')) {
  const b = await pw[nome].launch(nome === 'chromium' ? { channel: 'chrome' } : {});
  console.log(`\n== ${nome}`);
  const ctx = await b.newContext({ viewport: { width: 1371, height: 800 } });
  const p = await ctx.newPage();
  const erros = [];
  p.on('pageerror', (e) => erros.push(String(e).slice(0, 100)));

  // muitos botões: cada um, pela esquerda e pela direita
  let total = 0;
  const ruins = [];
  for (const rota of PAGINAS) {
    await p.goto(base + rota, { waitUntil: 'load' });
    await p.getByRole('button', { name: /rejeitar/i }).first().click({ timeout: 1500 }).catch(() => {});
    await p.waitForTimeout(700);
    const n = await p.locator('[data-botao]:visible').count();
    for (let i = 0; i < n; i++) {
      const bt = p.locator('[data-botao]:visible').nth(i);
      // o fim da Home (bola cobrindo a tela + rodapé) só aparece no fim da rolagem
      await bt.evaluate((el) => (location.pathname === '/' && el.closest('[data-transicao], footer') ? scrollTo({ top: document.documentElement.scrollHeight, behavior: 'instant' }) : el.scrollIntoView({ block: 'center', behavior: 'instant' })));
      await p.waitForTimeout(900); // o fim da Home abre por tempo
      const r = await bt.boundingBox();
      const link = await bt.evaluate((el) => getComputedStyle(el, '::before').content === 'none' || el.matches(':disabled'));
      if (!r || link) continue;
      total++;
      await p.mouse.move(2, 400);
      await p.mouse.move(r.x - 30, r.y - 30);
      await p.mouse.move(r.x + 4, r.y + r.height / 2, { steps: 3 });
      await p.waitForTimeout(650);
      const m = await bt.evaluate((el) => {
        const s = getComputedStyle(el, '::before');
        const rot = el.querySelector('[data-texto]');
        const eb = el.getBoundingClientRect();
        return {
          escala: new DOMMatrix(s.transform).a,
          ex: parseFloat(el.style.getPropertyValue('--ex')),
          troca: rot ? new DOMMatrix(getComputedStyle(rot).transform).f < -10 : true,
          atrai: parseFloat(el.style.getPropertyValue('--ax')) || 0,
          // o círculo cobre os quatro cantos do botão
          cobre: (() => { const R = (parseFloat(s.width) / 2); const cx = eb.width / 2 + (parseFloat(el.style.getPropertyValue('--ex')) || 0), cy = eb.height / 2 + (parseFloat(el.style.getPropertyValue('--ey')) || 0); return Math.hypot(Math.max(cx, eb.width - cx), Math.max(cy, eb.height - cy)) <= R + 1; })(),
          nome: el.textContent.trim().slice(0, 24),
        };
      });
      const c = await estado(p);
      if (!(m.escala > 0.99 && m.ex < 0 && m.troca && m.atrai < 0 && Math.abs(m.atrai) <= 8 && m.cobre && c.e === 'botao')) ruins.push(`${rota} "${m.nome}" ${JSON.stringify({ ...m, cursor: c.e })}`);
      if (process.env.FOTOS && i === 0) await p.screenshot({ path: `${process.env.FOTOS}/botao-${nome}-${rota.replace(/\//g, '') || 'home'}.png` });
      await p.mouse.move(r.x + r.width + 40, r.y + r.height + 40, { steps: 3 });
    }
  }
  ok(`${total} botões: enche pelo lado do mouse, cobre tudo, troca o texto e atrai pouco`, total > 5 && ruins.length === 0, ruins.slice(0, 4).join(' | '));

  // teclado
  // o Safari só leva o Tab a botões (não a links): usa o botão de enviar do contato
  await p.goto(base + (nome === 'webkit' ? '/contato' : '/servicos'), { waitUntil: 'load' }); await p.waitForTimeout(700);
  for (let i = 0; i < 30; i++) { await p.keyboard.press('Tab'); if (await p.evaluate(() => document.activeElement?.matches('main [data-botao]'))) break; }
  await p.waitForTimeout(600);
  const foco = await p.evaluate(() => { const a = document.activeElement; return a?.matches('[data-botao]') ? { anel: getComputedStyle(a).outlineStyle, escala: new DOMMatrix(getComputedStyle(a, '::before').transform).a } : null; });
  ok('teclado: foco visível (anel e preenchimento)', !!foco && foco.anel === 'solid' && foco.escala > 0.99, JSON.stringify(foco));

  // cursor: palavras e passagem para a transição
  await p.goto(base + '/', { waitUntil: 'load' }); await p.waitForTimeout(900);
  const cartao = p.locator('#inicio-projetos ~ * a, section[aria-labelledby=inicio-projetos] li a').first(); // a capa se move: usa a lista
  await cartao.hover({ position: { x: 40, y: 40 } }); await p.waitForTimeout(500);
  let c = await estado(p);
  ok('cursor sobre projeto: "Ver"', c.e === 'palavra' && c.t === 'Ver', JSON.stringify(c));
  if (process.env.FOTOS) await p.screenshot({ path: `${process.env.FOTOS}/cursor-ver-${nome}.png` });
  const menu = p.locator('header a[href="/quem-somos"]:visible').first();
  await menu.hover(); await p.waitForTimeout(500);
  c = await estado(p);
  ok('cursor sobre link comum: cresce, sem palavra', c.e === 'link', JSON.stringify(c));
  // mede o primeiro raio da transição
  await p.evaluate(() => {
    window.__r = null;
    const f = () => { const d = [...document.querySelectorAll('body > div[aria-hidden=true]')].find((e) => getComputedStyle(e).zIndex === '2147483000'); const m = d && getComputedStyle(d).display !== 'none' && getComputedStyle(d).clipPath.match(/circle\(([\d.]+)px/); if (m) window.__r = { raio: +m[1], cursor: getComputedStyle(document.querySelector('[data-bola-cursor]')).display }; else requestAnimationFrame(f); };
    requestAnimationFrame(f);
  });
  const t0 = Date.now();
  await menu.click();
  await p.waitForURL('**/quem-somos', { timeout: 5000 });
  const ms = Date.now() - t0;
  const r = await p.evaluate(() => window.__r);
  ok('a transição nasce do tamanho da bolinha do mouse e o cursor some', !!r && r.raio >= 15 && r.cursor === 'none', JSON.stringify(r));
  ok('clique não atrasa (rota em menos de 1 s)', ms < 1000, `${ms} ms`);
  await p.waitForTimeout(900);
  await p.mouse.move(600, 400, { steps: 4 });
  ok('depois da troca o cursor volta', await p.evaluate(() => getComputedStyle(document.querySelector('[data-bola-cursor]')).display !== 'none'));
  ok('sem erro no console', erros.length === 0, erros.join(' | '));
  await ctx.close();

  // toque e menos movimento: nada de cursor nem atração
  for (const [rotulo, op] of [['toque', { viewport: { width: 390, height: 844 }, hasTouch: true, ...(nome === 'firefox' ? {} : { isMobile: true }) }], ['menos movimento', { viewport: { width: 1371, height: 800 }, reducedMotion: 'reduce' }]]) {
    if (rotulo === 'toque' && nome === 'firefox') continue; // o Firefox do teste não emula ponteiro de toque
    const x = await b.newContext(op);
    const q = await x.newPage();
    await q.goto(base + '/servicos', { waitUntil: 'load' }); await q.waitForTimeout(800);
    const bt = q.locator('main [data-botao]:visible').first();
    await bt.scrollIntoViewIfNeeded();
    if (rotulo === 'toque') await bt.dispatchEvent('pointermove', { pointerType: 'touch', bubbles: true });
    else { const bb = await bt.boundingBox(); await q.mouse.move(bb.x + 5, bb.y + 5, { steps: 3 }); }
    const v = await q.evaluate(() => ({ e: document.querySelector('[data-bola-cursor]').dataset.estado, ax: document.querySelector('main [data-botao]').style.getPropertyValue('--ax') }));
    ok(`${rotulo}: sem cursor próprio e sem atração`, !v.e && !v.ax, JSON.stringify(v));
    await x.close();
  }
  await b.close();
}
console.log(falhas ? `\n${falhas} FALHA(S)` : '\ntudo passa');
process.exit(falhas ? 1 : 0);
