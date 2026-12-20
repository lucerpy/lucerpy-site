'use client';

import { useEffect, useRef } from 'react';
import Link from 'next/link';
import styles from './Arremesso.module.css';

// Seção interativa: o ponto da logo, gigante, que se pega, arremessa e quica, empurrando as palavras
// dos serviços. Elas giram, se amontoam e voltam ao lugar. Física própria, sem biblioteca.
//
//   <Arremesso palavras={[{ nome, linha, href }, ...]} />   (lista estável, fora do componente)
//
//  - palavras são links de texto real (leitor de tela e Tab);
//  - toque: só em cima do ponto ele segura; o resto da seção rola a página;
//  - teclado: foco no ponto, setas e Enter arremessam;
//  - parado, o ponto volta para o canto dele: nenhuma palavra fica tapada;
//  - a seção se explica: ao entrar na tela o ponto se arremessa uma vez e o serviço batido acende;
//    o convite fica dentro do ponto até o primeiro arremesso da pessoa; clique simples mira um serviço;
//  - movimento reduzido: só o texto, sem ponto. Fora da tela ou aba escondida: nada roda.
const PARA = 0.975; // atrito do ponto por quadro de 16 ms
const QUIQUE = 0.82;
const VOLTA_MS = 1400; // sem levar empurrão por esse tempo, a palavra volta
const RECOLHE_MS = 150; // ponto parado por esse tempo volta para o canto
const EMPURRA_MS = 2000; // depois disso o ponto solto atravessa as palavras, para elas voltarem e serem lidas

export default function Arremesso({ palavras, rotulo = 'Serviços' }) {
  const secao = useRef(null);
  const bola = useRef(null);

  useEffect(() => {
    const el = secao.current;
    const b = bola.current;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;

    let w = 0;
    let h = 0;
    let raio = 0;
    let folga = 96; // do repouso à beirada direita
    let raf = 0;
    let antes = 0;
    let naTela = false;
    let convidou = false;
    let demo = 0; // demonstração marcada ou em andamento
    let acendeu = false; // cada arremesso acende só o primeiro serviço batido
    let proximo = 0; // serviço que o próximo clique mira
    let pegando = null; // { dx, dy, rastro: [[x, y, t]] }
    let arrastou = false;
    let parouEm = 0;
    let lancadoEm = 0;
    const p = { x: 0, y: 0, vx: 0, vy: 0 };
    // canto de descanso (o mesmo do CSS): embaixo à direita, onde não há palavra
    // tela estreita: acima do convite e do botão do WhatsApp; larga: 96 px livres para o botão
    const casa = () => (w < 900 ? [w - raio - 16, h - raio - 96] : [w - raio - folga, h - raio * 1.3]);
    // cada palavra: centro de casa, meia largura e altura, deslocamento, giro e velocidades
    const itens = [...el.querySelectorAll('[data-palavra]')].map((no) => ({ no, cx: 0, cy: 0, mw: 0, mh: 0, x: 0, y: 0, a: 0, vx: 0, vy: 0, va: 0, toque: -Infinity }));

    const poeBola = () => { b.style.transform = `translate(${p.x - raio}px, ${p.y - raio}px)`; };
    const poe = (i) => { i.no.style.transform = i.x || i.y || i.a ? `translate(${i.x}px, ${i.y}px) rotate(${i.a}rad)` : ''; };

    // parado no canto dele, que é a faixa sem palavras
    const guarda = () => { [p.x, p.y] = casa(); p.vx = p.vy = 0; };

    const mede = () => {
      const r = el.getBoundingClientRect();
      w = r.width;
      h = r.height;
      raio = b.offsetWidth / 2;
      // o botão do WhatsApp ocupa meia margem + 32 px; mais 32 para a bola e o pulso não encostarem
      folga = Math.max(96, parseFloat(getComputedStyle(el.querySelector('ul')).paddingRight) / 2 + 64);
      itens.forEach((i) => {
        i.no.style.transform = '';
        const q = i.no.getBoundingClientRect();
        i.cx = q.left - r.left + q.width / 2;
        i.cy = q.top - r.top + q.height / 2;
        i.mw = q.width / 2;
        i.mh = q.height * 0.4; // um pouco menos que a caixa: a altura das letras
        i.x = i.y = i.a = i.vx = i.vy = i.va = 0;
      });
      guarda();
      poeBola();
    };

    // o ponto empurra a palavra: acha o ponto mais perto do retângulo girado
    const bate = (i, agora) => {
      const cx = i.cx + i.x;
      const cy = i.cy + i.y;
      const cos = Math.cos(i.a);
      const sen = Math.sin(i.a);
      const dx = p.x - cx;
      const dy = p.y - cy;
      const lx = dx * cos + dy * sen;
      const ly = -dx * sen + dy * cos;
      const qx = Math.max(-i.mw, Math.min(i.mw, lx));
      const qy = Math.max(-i.mh, Math.min(i.mh, ly));
      let nx = lx - qx;
      let ny = ly - qy;
      let d = Math.hypot(nx, ny);
      if (d >= raio) return;
      if (!d) { nx = 0; ny = ly < 0 ? -1 : 1; d = 1; }
      const fundo = raio - Math.hypot(lx - qx, ly - qy);
      // direção do ponto para a palavra, de volta ao mundo
      const ux = -(nx * cos - ny * sen) / d;
      const uy = -(nx * sen + ny * cos) / d;
      i.x += ux * fundo;
      i.y += uy * fundo;
      const bate = Math.max(2, p.vx * ux + p.vy * uy);
      i.vx += ux * bate * 0.55;
      i.vy += uy * bate * 0.55;
      // bater longe do centro faz girar
      const mx = qx * cos - qy * sen;
      const my = qx * sen + qy * cos;
      i.va = Math.max(-0.14, Math.min(0.14, i.va + ((mx * uy - my * ux) / (i.mw * i.mw + 1)) * bate * 0.4));
      i.toque = agora;
      if (pegando || !acendeu) {
        itens.forEach((o) => delete o.no.dataset.aceso);
        i.no.dataset.aceso = '';
        acendeu = true;
      }
      if (!pegando) { p.vx *= 0.96; p.vy *= 0.96; }
    };

    const passo = (agora, k) => {
      if (!pegando) {
        p.x += p.vx * k;
        p.y += p.vy * k;
        p.vx *= PARA ** k;
        p.vy *= PARA ** k;
        if (p.x < raio) { p.x = raio; p.vx = Math.abs(p.vx) * QUIQUE; }
        if (p.x > w - raio) { p.x = w - raio; p.vx = -Math.abs(p.vx) * QUIQUE; }
        if (p.y < raio) { p.y = raio; p.vy = Math.abs(p.vy) * QUIQUE; }
        if (p.y > h - raio) { p.y = h - raio; p.vy = -Math.abs(p.vy) * QUIQUE; }
        if (Math.hypot(p.vx, p.vy) < 1.2) p.vx = p.vy = 0; // devagar já volta: não fica em cima de um nome
      }
      const movendo = pegando || p.vx || p.vy;
      // parado, desliza de volta para o canto (sem empurrar ninguém no caminho)
      let recolhendo = false;
      if (movendo) parouEm = 0;
      else {
        if (!parouEm) parouEm = agora;
        const [cx, cy] = casa();
        const falta = Math.hypot(cx - p.x, cy - p.y);
        if (falta > 0.5) {
          recolhendo = true;
          if (agora - parouEm > RECOLHE_MS) {
            const f = 1 - 0.93 ** k;
            p.x += (cx - p.x) * f;
            p.y += (cy - p.y) * f;
          }
        }
      }
      let ativas = 0;
      itens.forEach((i) => {
        if (pegando || (movendo && agora - lancadoEm < EMPURRA_MS)) bate(i, agora);
        const volta = agora - i.toque > VOLTA_MS;
        if (volta) {
          // mola macia até o lugar e o nível
          i.vx = (i.vx - i.x * 0.012 * k) * 0.86 ** k;
          i.vy = (i.vy - i.y * 0.012 * k) * 0.86 ** k;
          i.va = (i.va - i.a * 0.012 * k) * 0.86 ** k;
        } else {
          i.vx *= 0.96 ** k;
          i.vy *= 0.96 ** k;
          i.va *= 0.96 ** k;
        }
        i.x += i.vx * k;
        i.y += i.vy * k;
        i.a += i.va * k;
        // palavras não saem da seção
        const mx = Math.abs(Math.cos(i.a)) * i.mw + Math.abs(Math.sin(i.a)) * i.mh;
        const my = Math.abs(Math.sin(i.a)) * i.mw + Math.abs(Math.cos(i.a)) * i.mh;
        const cx = i.cx + i.x;
        const cy = i.cy + i.y;
        // o lugar de casa sempre vale, mesmo encostado na beirada (senão a mola briga com o limite)
        const x0 = Math.min(mx, i.cx);
        const x1 = Math.max(w - mx, i.cx);
        const y0 = Math.min(my, i.cy);
        const y1 = Math.max(h - my, i.cy);
        if (mx < w / 2 && (cx < x0 || cx > x1)) { i.x += cx < x0 ? x0 - cx : x1 - cx; i.vx *= -0.5; }
        if (my < h / 2 && (cy < y0 || cy > y1)) { i.y += cy < y0 ? y0 - cy : y1 - cy; i.vy *= -0.5; }
        if (volta && Math.abs(i.x) + Math.abs(i.y) < 0.6 && Math.abs(i.a) < 0.004 && Math.abs(i.vx) + Math.abs(i.vy) < 0.1) {
          i.x = i.y = i.a = i.vx = i.vy = i.va = 0;
        } else if (i.x || i.y || i.a) ativas++;
      });
      // amontoam: palavras deslocadas se afastam umas das outras
      for (let a = 0; a < itens.length; a++) {
        for (let c = a + 1; c < itens.length; c++) {
          const um = itens[a];
          const outro = itens[c];
          if (!(um.x || um.y || outro.x || outro.y) || agora - Math.max(um.toque, outro.toque) > VOLTA_MS) continue;
          const dx = outro.cx + outro.x - um.cx - um.x;
          const dy = outro.cy + outro.y - um.cy - um.y;
          const sx = um.mw + outro.mw - Math.abs(dx);
          const sy = um.mh + outro.mh - Math.abs(dy);
          if (sx <= 0 || sy <= 0) continue;
          const f = (sy / (um.mh + outro.mh)) * 0.6 * k * (dy < 0 ? -1 : 1);
          um.vy -= f;
          outro.vy += f;
          um.va -= f * 0.0016 * (dx < 0 ? -1 : 1);
          outro.va += f * 0.0016 * (dx < 0 ? -1 : 1);
        }
      }
      itens.forEach(poe);
      return movendo || recolhendo || ativas;
    };

    const desenha = (agora) => {
      raf = 0;
      const k = Math.min(3, antes ? (agora - antes) / 16.7 : 1);
      antes = agora;
      const segue = passo(agora, k);
      poeBola();
      if (segue) roda();
      else antes = 0;
    };
    const roda = () => { if (!raf && naTela && !document.hidden) raf = requestAnimationFrame(desenha); };
    const lanca = (vx, vy) => {
      const max = raio * 0.55;
      const n = Math.hypot(vx, vy);
      const f = n > max ? max / n : 1;
      p.vx = vx * f;
      p.vy = vy * f;
      lancadoEm = performance.now();
      acendeu = false;
      roda();
    };
    // o ponto para com atrito: 1 - PARA da distância por quadro chega lá; a sobra é a batida
    const mira = (i) => lanca((i.cx + i.x - p.x) * (1 - PARA) * 1.3, (i.cy + i.y - p.y) * (1 - PARA) * 1.3);
    const miraProximo = () => mira(itens[proximo++ % itens.length]);
    const usou = () => delete b.dataset.novo;
    // a pessoa tocou na seção: a demonstração para na hora
    const interrompe = () => {
      if (!demo) return;
      clearTimeout(demo);
      demo = 0;
      if (!pegando) p.vx = p.vy = 0;
    };

    const ponto = (e) => {
      const r = el.getBoundingClientRect();
      return [e.clientX - r.left, e.clientY - r.top, performance.now()];
    };
    const desce = (e) => {
      if (e.button !== 0) return;
      const [x, y, t] = ponto(e);
      b.setPointerCapture(e.pointerId);
      pegando = { dx: p.x - x, dy: p.y - y, rastro: [[x, y, t]] };
      arrastou = false;
      p.vx = p.vy = 0;
      roda();
    };
    const arrasta = (e) => {
      if (!pegando) return;
      const [x, y, t] = ponto(e);
      const nx = Math.max(raio, Math.min(w - raio, x + pegando.dx));
      const ny = Math.max(raio, Math.min(h - raio, y + pegando.dy));
      p.vx = nx - p.x; // é o que empurra as palavras enquanto arrasta
      p.vy = ny - p.y;
      p.x = nx;
      p.y = ny;
      pegando.rastro.push([x, y, t]);
      while (pegando.rastro.length > 2 && t - pegando.rastro[0][2] > 100) pegando.rastro.shift();
      if (Math.hypot(p.vx, p.vy) > 2) arrastou = true;
      poeBola();
      roda();
    };
    const solta = () => {
      if (!pegando) return;
      const [x0, y0, t0] = pegando.rastro[0];
      const [x1, y1] = pegando.rastro.at(-1);
      const dt = Math.max(16, performance.now() - t0);
      pegando = null;
      usou();
      if (arrastou) lanca(((x1 - x0) / dt) * 16.7, ((y1 - y0) / dt) * 16.7);
      else miraProximo();
    };
    const tecla = (e) => {
      const setas = { ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, -1], ArrowDown: [0, 1] };
      let d = setas[e.key];
      const enter = e.key === 'Enter' || e.key === ' ';
      if (!d && !enter) return;
      e.preventDefault();
      interrompe();
      usou();
      if (enter) miraProximo();
      else lanca(d[0] * raio * 0.4, d[1] * raio * 0.4);
    };
    // clique de leitor de tela (sem ponteiro nem tecla)
    const clique = (e) => { if (e.detail === 0) { usou(); miraProximo(); } };

    const observa = new IntersectionObserver(([e]) => {
      naTela = e.isIntersecting;
      // saiu da tela: já fica no canto, para não voltar parado em cima de um nome
      if (!naTela) { if (!pegando) { guarda(); poeBola(); } return; }
      antes = 0;
      // demonstração: uma vez só, quando a seção está quase toda à vista
      if (!convidou && e.intersectionRatio >= (w < 900 ? 0.75 : 0.85)) {
        convidou = true;
        demo = setTimeout(() => { if (b.dataset.novo !== undefined) mira(itens[2 % itens.length]); }, 600);
      }
      roda();
    }, { threshold: [0, 0.75, 0.85] });
    const tamanho = new ResizeObserver(() => { if (el.clientWidth !== Math.round(w) || el.clientHeight !== Math.round(h)) mede(); });
    const visivel = () => { antes = 0; roda(); };

    let vivo = true;
    document.fonts.ready.then(() => {
      if (!vivo) return;
      mede();
      observa.observe(el);
      tamanho.observe(el);
      b.addEventListener('pointerdown', desce);
      b.addEventListener('pointermove', arrasta);
      b.addEventListener('pointerup', solta);
      b.addEventListener('pointercancel', solta);
      b.addEventListener('keydown', tecla);
      b.addEventListener('click', clique);
      el.addEventListener('pointerdown', interrompe, true);
      document.addEventListener('visibilitychange', visivel);
    });

    return () => {
      vivo = false;
      cancelAnimationFrame(raf);
      clearTimeout(demo);
      b.removeEventListener('click', clique);
      el.removeEventListener('pointerdown', interrompe, true);
      observa.disconnect();
      tamanho.disconnect();
      b.removeEventListener('pointerdown', desce);
      b.removeEventListener('pointermove', arrasta);
      b.removeEventListener('pointerup', solta);
      b.removeEventListener('pointercancel', solta);
      b.removeEventListener('keydown', tecla);
      document.removeEventListener('visibilitychange', visivel);
    };
  }, [palavras]);

  return (
    <section ref={secao} className={styles.secao} aria-label={rotulo}>
      <ul
        className={styles.palavras}
        style={{ '--n': Math.max(...palavras.map((p) => p.nome.length)), '--q': palavras.length }}
      >
        {palavras.map((p) => (
          <li key={p.nome}>
            <Link href={p.href} className={styles.palavra} data-palavra="" draggable={false}>
              {p.nome}
              <span className={styles.linha}>
                {p.linha}
                <span className={styles.ver} aria-hidden="true">Ver serviço</span>
              </span>
            </Link>
          </li>
        ))}
      </ul>
      <button ref={bola} type="button" className={styles.ponto} data-sem-cursor="" data-novo="" aria-label="Arraste e solte a bola num serviço, ou use as setas e Enter">
        <span className={styles.convite}>Arraste e solte</span>
      </button>
    </section>
  );
}
