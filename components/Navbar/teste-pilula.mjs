// Cabeçalho em pílula: tudo que se clica tem de ser o elemento de cima, no topo, encolhida e no meio da animação.
// Uso: npx next start -p 5312  e depois  node components/Navbar/teste-pilula.mjs http://localhost:5312
import { spawn, spawnSync } from 'node:child_process';
import os from 'node:os';
import path from 'node:path';
import fs from 'node:fs';

const BASE = process.argv[2] || 'http://localhost:5312';
const CHROME = process.env.CHROME || 'C:/Program Files/Google/Chrome/Application/chrome.exe';
const chrome = spawn(CHROME, ['--headless=new', '--remote-debugging-port=9481', `--user-data-dir=${path.join(os.tmpdir(), 'teste-pilula')}`, 'about:blank']);
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
let alvo;
for (let i = 0; i < 50 && !alvo; i++) {
  await sleep(200);
  alvo = await fetch('http://127.0.0.1:9481/json').then((r) => r.json()).then((l) => l.find((x) => x.type === 'page')).catch(() => null);
}
const ws = new WebSocket(alvo.webSocketDebuggerUrl);
await new Promise((r) => { ws.onopen = r; });
let n = 0;
const espera = {};
ws.onmessage = (e) => { const m = JSON.parse(e.data); espera[m.id]?.(m.result); };
// com prazo: uma resposta que não vem (página trocando) não pode pendurar o teste
const send = (method, params = {}) => new Promise((r) => { const id = ++n; const prazo = setTimeout(() => r({ result: {} }), 10000); espera[id] = (v) => { clearTimeout(prazo); r(v); }; ws.send(JSON.stringify({ id, method, params })); });
const ev = (expression) => send('Runtime.evaluate', { expression, returnByValue: true, awaitPromise: true }).then((r) => r?.result?.value);
const mouse = (type, x, y, extra = {}) => send('Input.dispatchMouseEvent', { type, x, y, ...extra });

const falhas = [];
const ALVOS = 'header nav[aria-label="Principal"] a, header nav[aria-label="Principal"] button, header [class*="brand"] a, header [class*="acoes"] a, header [class*="acoes"] button';
// devolve os alvos visíveis cujo centro está coberto por outra coisa
const COBERTOS = `[...document.querySelectorAll('${ALVOS}')].filter((e) => e.getClientRects().length && getComputedStyle(e).display !== 'none').map((e) => {
  const r = e.getBoundingClientRect(), t = document.elementFromPoint(r.x + r.width / 2, r.y + r.height / 2);
  return e.contains(t) ? null : (e.textContent.trim() || 'logo') + ' coberto por ' + (t && String(t.className).slice(0, 30));
}).filter(Boolean)`;
const confere = async (onde) => { for (const f of await ev(COBERTOS)) falhas.push(`${onde}: ${f}`); };
// respiro do Fale conosco até a borda visível da pílula: em cima, embaixo e à direita
const RESPIRO = `(() => {
  const barra = document.querySelector('header [class*="barra"]').getBoundingClientRect();
  const corte = getComputedStyle(document.querySelector('header [class*="fundo"]')).clipPath.match(/inset\\(([^r]*)/);
  const v = corte ? corte[1].trim().split(/\\s+/).map(parseFloat) : [0];
  const dy = v[0] || 0, dx = v.length > 1 ? v[1] : dy;
  const b = document.querySelector('header [class*="acoes"] a').getBoundingClientRect();
  // à direita vale o último visível: o Fale conosco no computador, o botão do menu no celular
  const u = [...document.querySelector('header [class*="acoes"]').children].filter((e) => e.getClientRects().length).at(-1).getBoundingClientRect();
  return [b.top - barra.top - dy, barra.bottom - dy - b.bottom, barra.right - dx - u.right].map(Math.round);
})()`;
const centro = (sel) => ev(`(() => { const r = document.querySelector('${sel}').getBoundingClientRect(); return [r.x + r.width / 2, r.y + r.height / 2]; })()`);
const rola = (y) => ev(`scrollTo({ top: ${y}, behavior: 'instant' })`);

await send('Page.enable');
for (const largura of [1366, 1690, 1920, 3440]) {
  await send('Emulation.setDeviceMetricsOverride', { width: largura, height: 900, deviceScaleFactor: 1, mobile: false });
  await send('Page.navigate', { url: `${BASE}/quem-somos` });
  await sleep(2500);
  await confere(`${largura} topo`);
  for (const [y, nome] of [[600, 'encolhendo'], [0, 'crescendo']]) {
    await rola(y);
    for (const ms of [40, 80, 150, 250]) { await sleep(ms); await confere(`${largura} ${nome} +${ms}`); }
    await sleep(700);
  }
  for (const [y, estado] of [[0, 'topo'], [600, 'encolhida']]) {
    await rola(y);
    await sleep(900);
    await confere(`${largura} ${estado}`);
    const g = await ev(RESPIRO);
    // logo: 160 no topo e 132 encolhida; à esquerda, 6 a mais que o botão à direita; sem encostar no menu
    const m = await ev(`(() => {
      const l = document.querySelector('header [data-pingo]').parentElement.getBoundingClientRect(), barra = document.querySelector('header [class*="barra"]').getBoundingClientRect();
      const corte = getComputedStyle(document.querySelector('header [class*="fundo"]')).clipPath.match(/inset\\(([^r]*)/);
      const v = corte ? corte[1].trim().split(/\\s+/).map(parseFloat) : [0];
      const nav = document.querySelector('header nav[aria-label="Principal"]').getBoundingClientRect(), acoes = document.querySelector('header [class*="acoes"]').getBoundingClientRect();
      return { largura: Math.round(l.width), esquerda: Math.round(l.left - barra.left - (v.length > 1 ? v[1] : v[0] || 0)), vaoMenu: Math.round(Math.min(nav.left - l.right, acoes.left - nav.right)) };
    })()`);
    const alvo = estado === 'topo' ? { largura: 160, esquerda: 22 } : { largura: 132, esquerda: 16 };
    if (Math.abs(m.largura - alvo.largura) > 1 || Math.abs(m.esquerda - alvo.esquerda) > 1 || m.vaoMenu < 8) falhas.push(`${largura} ${estado}: logo ${JSON.stringify(m)}`);
    if (!g || Math.max(...g) - Math.min(...g) > 1) falhas.push(`${largura} ${estado}: respiro desigual [cima, baixo, direita] = ${g}`);
    const computador = await ev(`!!document.querySelector('header nav[aria-label="Principal"]').getClientRects().length`);
    if (!computador) continue; // 1024: menu do celular
    // o mouse anda do botão Serviços até o último item do submenu
    await mouse('mouseMoved', 5, 500);
    const [x0, y0] = await centro('header nav a[href="/servicos"]');
    await mouse('mouseMoved', x0, y0, { pointerType: 'mouse' });
    await sleep(300);
    if (await ev(`document.getElementById('painel-cabecalho').hidden`)) { falhas.push(`${largura} ${estado}: submenu não abriu`); continue; }
    const [x1, y1] = await centro('#painel-cabecalho li:last-child a');
    for (let i = 1; i <= 30; i++) { await mouse('mouseMoved', x0 + ((x1 - x0) * i) / 30, y0 + ((y1 - y0) * i) / 30); await sleep(15); }
    const ok = await ev(`(() => { const p = document.getElementById('painel-cabecalho'); return !p.hidden && !!document.elementFromPoint(${x1}, ${y1})?.closest('#painel-cabecalho li a'); })()`);
    if (!ok) falhas.push(`${largura} ${estado}: não dá para chegar no submenu com o mouse`);
    await mouse('mouseMoved', 5, 500);
    await sleep(200);
    // clique de verdade em dois links
    for (const destino of ['/servicos', '/blog']) {
    const [cx, cy] = await centro(`header nav a[href="${destino}"]`);
    await mouse('mousePressed', cx, cy, { button: 'left', clickCount: 1 });
    await mouse('mouseReleased', cx, cy, { button: 'left', clickCount: 1 });
    await sleep(2000);
    if (await ev('location.pathname') !== destino) falhas.push(`${largura} ${estado}: clique em ${destino} se perdeu`);
    await send('Page.navigate', { url: `${BASE}/quem-somos` });
    await sleep(2000);
    await rola(y);
    await sleep(900);
    await mouse('mouseMoved', 5, 500);
    }
  }
  if (!await ev(`!!document.querySelector('header [data-pingo]')?.getBoundingClientRect().width`)) falhas.push(`${largura}: pingo sumiu`);
}
// abertura: o título fica no pé, fora do botão de pausar; logo do rodapé encosta nas duas margens
for (const [largura, altura] of [[1366, 768], [1690, 950], [1920, 1080], [3440, 1440]]) {
  await send('Emulation.setDeviceMetricsOverride', { width: largura, height: altura, deviceScaleFactor: 1, mobile: false });
  await send('Page.navigate', { url: `${BASE}/` });
  await sleep(3000);
  const h = await ev(`(() => {
    const s = document.querySelector('#inicio-titulo').closest('section').getBoundingClientRect(), t = document.querySelector('#inicio-titulo').getBoundingClientRect();
    const b = document.querySelector('#inicio-titulo').parentElement.getBoundingClientRect(), p = document.querySelector('button[aria-label^="Pausar"]').getBoundingClientRect();
    const logo = document.querySelector('footer img').getBoundingClientRect(), col = document.querySelector('footer nav').getBoundingClientRect(), news = document.querySelector('footer form').getBoundingClientRect();
    return { solto: Math.round(s.bottom - b.bottom), titulo: (t.top - s.top) / s.height, cruza: t.top < p.bottom && t.right > p.left, esq: Math.round(logo.left - col.left), dir: Math.round(logo.right - news.right) };
  })()`);
  if (h.solto > 2 || h.titulo < 0.35) falhas.push(`${largura}: título não está no pé da abertura ${JSON.stringify(h)}`);
  if (h.cruza) falhas.push(`${largura}: botão de pausar na área do título`);
  if (Math.abs(h.esq) > 1 || Math.abs(h.dir) > 1) falhas.push(`${largura}: logo do rodapé fora das margens (esquerda ${h.esq}, direita ${h.dir})`);
}
ws.close();
// no Windows o chrome.kill() deixa os filhos segurando o perfil: derruba a árvore antes de apagar
if (process.platform === 'win32') spawnSync('taskkill', ['/F', '/T', '/PID', String(chrome.pid)]); else chrome.kill();
try { fs.rmSync(path.join(os.tmpdir(), 'teste-pilula'), { recursive: true, force: true, maxRetries: 20, retryDelay: 250 }); } catch { console.warn('perfil de teste não apagado'); }
console.log(falhas.length ? falhas.join('\n') : 'ok: pílula clicável em 1366, 1690, 1920 e 3440');
process.exit(falhas.length ? 1 : 0);
