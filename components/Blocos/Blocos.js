'use client';

import { useEffect, useRef, useState } from 'react';
import styles from './Blocos.module.css';

// Abertura com letras gigantes da marca que se alternam numa grade de blocos; o mouse desarruma os
// blocos por onde passa e eles voltam macio ao lugar. Canvas 2D, sem biblioteca, sem degradê.
//
//   <Blocos indice={i} onIndice={setI} pausado={bool} redondo={bool} />
//
//  - o pai precisa de position: relative e altura; o que for por cima vai como irmão;
//  - composicoes: [[['Lucer', 'claro'], ['py', 'lima']], ...]: cada composição é uma lista de linhas
//    [texto, 'claro' | 'lima']; o ponto da logo entra sozinho no fim da última linha;
//  - uma composição também pode ser a marca: { deitada, empilhada } (caminhos de SVG; a empilhada vale no celular);
//  - a cada `intervalo` ms chama onIndice(próximo); quem guarda o índice é o pai;
//  - redondo: blocos de canto bem redondo (quase pontos);
//  - movimento reduzido: a composição parada. Toque: troca, sem arrasto.
const COMPOSICOES = [
  [['Lucer', 'claro'], ['py', 'claro']],
  [['Design', 'claro'], ['Código', 'lima']],
  [['Auto', 'lima'], ['mação', 'claro']],
];
const FUNDO = '#0c0d11';
const ONDA_MS = 500; // a troca atravessa a grade: cada bloco vira de uma vez (corte seco)
const PASSEIA_MS = 2500;
const MAX_PIXELS = 8_300_000; // até 4K: letra precisa ficar nítida

export default function Blocos({ composicoes = COMPOSICOES, indice = 0, onIndice, pausado = false, intervalo = 3000, redondo = false }) {
  const raiz = useRef(null);
  const tela = useRef(null);
  const motor = useRef(null);
  const avisa = useRef(onIndice);
  const [viva, setViva] = useState(false);
  const total = composicoes.length;
  const chave = JSON.stringify(composicoes);

  useEffect(() => { avisa.current = onIndice; }, [onIndice]);

  useEffect(() => {
    const el = raiz.current;
    const pai = el.parentElement;
    const canvas = tela.current;
    const ctx = canvas.getContext('2d', { alpha: false });
    if (!ctx || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;
    const fino = window.matchMedia('(hover: hover) and (pointer: fine)').matches;

    const cria = () => {
      const c = document.createElement('canvas');
      return [c, c.getContext('2d', { alpha: false })];
    };
    const [quadro, qx] = cria(); // o que está na tela: os blocos copiam pedaços dele
    const [novo, nx] = cria(); // a próxima composição, entrando bloco a bloco
    let vivo = true;
    let raf = 0;
    let relogio = 0;
    let naTela = true;
    let parado = false;
    let atual = 0;
    let onda = null; // { inicio, falta: células que ainda não viraram }
    let escala = 1;
    let lado = 60;
    let colunas = 0;
    let linhas = 0;
    let blocos = [];
    let antes = 0;
    const mouse = { x: 0, y: 0, px: 0, py: 0, visto: -Infinity, novo: false };

    // desenha a composição i a partir das posições do HTML, na resolução da tela
    const pinta = (c, i) => {
      const base = el.getBoundingClientRect();
      const bloco = el.querySelectorAll('[data-composicao]')[i];
      if (!bloco) return;
      c.fillStyle = FUNDO;
      c.fillRect(0, 0, canvas.width, canvas.height);
      const marca = bloco.querySelector('img');
      if (marca) {
        const r = marca.getBoundingClientRect();
        c.drawImage(marca, (r.left - base.left) * escala, (r.top - base.top) * escala, r.width * escala, r.height * escala);
        return;
      }
      const estilo = getComputedStyle(bloco);
      const corpo = parseFloat(estilo.fontSize);
      c.font = `${estilo.fontWeight} ${corpo * escala}px ${estilo.fontFamily}`;
      c.textBaseline = 'alphabetic';
      const m = c.measureText('H');
      // linha de altura 1: a sobra entre a caixa e a fonte se divide em cima e embaixo
      const base1 = (corpo * escala - (m.fontBoundingBoxAscent + m.fontBoundingBoxDescent)) / 2 + m.fontBoundingBoxAscent;
      bloco.querySelectorAll('[data-texto]').forEach((s) => {
        const r = s.getBoundingClientRect();
        c.fillStyle = getComputedStyle(s).color;
        c.fillText(s.textContent, (r.left - base.left) * escala, (r.top - base.top) * escala + base1);
      });
      const p = bloco.querySelector('[data-ponto]');
      if (p) {
        const r = p.getBoundingClientRect();
        c.fillStyle = getComputedStyle(p).backgroundColor;
        c.beginPath();
        c.arc((r.left - base.left + r.width / 2) * escala, (r.top - base.top + r.height / 2) * escala, (r.width / 2) * escala, 0, Math.PI * 2);
        c.fill();
      }
    };

    const celula = (c, l) => blocos[l * colunas + c] || (blocos[l * colunas + c] = { c, l, x: 0, y: 0, z: 0 });

    const empurra = (x, y, vx, vy) => {
      const forca = Math.min(1, Math.hypot(vx, vy) / lado);
      if (forca < 0.02) return;
      const alcance = lado * 1.8;
      for (let c = Math.max(0, Math.floor((x - alcance) / lado)); c <= Math.min(colunas - 1, Math.floor((x + alcance) / lado)); c++) {
        for (let l = Math.max(0, Math.floor((y - alcance) / lado)); l <= Math.min(linhas - 1, Math.floor((y + alcance) / lado)); l++) {
          const peso = 1 - Math.hypot((c + 0.5) * lado - x, (l + 0.5) * lado - y) / alcance;
          if (peso <= 0) continue;
          const b = celula(c, l);
          const max = lado * 0.9;
          b.x = Math.max(-max, Math.min(max, b.x + vx * peso * 0.5));
          b.y = Math.max(-max, Math.min(max, b.y + vy * peso * 0.5));
          b.z = Math.min(0.7, b.z + forca * peso * 0.35);
        }
      }
    };

    const desenhaBloco = (b) => {
      const x = b.c * lado;
      const y = b.l * lado;
      const t = lado / (1 + b.z);
      const sx = Math.max(0, Math.min(quadro.width - t, x + (lado - t) / 2 - b.x));
      const sy = Math.max(0, Math.min(quadro.height - t, y + (lado - t) / 2 - b.y));
      // quase parado vira quadrado inteiro, para não sobrar fio de grade
      if (!redondo || b.z < 0.05) {
        ctx.drawImage(quadro, sx, sy, t, t, x, y, lado, lado);
        return;
      }
      const v = Math.min(1, b.z * 4);
      ctx.fillStyle = FUNDO;
      ctx.fillRect(x, y, lado, lado);
      ctx.save();
      ctx.beginPath();
      const folga = lado * 0.04 * v;
      ctx.roundRect(x + folga, y + folga, lado - folga * 2, lado - folga * 2, lado * 0.46 * v);
      ctx.clip();
      ctx.drawImage(quadro, sx, sy, t, t, x, y, lado, lado);
      ctx.restore();
    };

    // vira os blocos cuja vez chegou: a onda sai do canto de cima (onde fica o ponto da logo)
    const avanca = (agora) => {
      if (!onda) return;
      const t = (agora - onda.inicio) / ONDA_MS;
      const maior = colunas + linhas - 2 || 1;
      onda.falta = onda.falta.filter(([c, l]) => {
        if ((c + l) / maior > t) return true;
        qx.drawImage(novo, c * lado, l * lado, lado, lado, c * lado, l * lado, lado, lado);
        const b = celula(c, l);
        b.z = Math.max(b.z, 0.25);
        return false;
      });
      if (!onda.falta.length) onda = null;
    };

    const desenha = (agora) => {
      raf = 0;
      const dt = Math.min(48, antes ? agora - antes : 16);
      antes = agora;
      const passeia = fino && agora - mouse.visto > PASSEIA_MS;
      if (passeia) {
        const t = agora / 1000;
        const x = canvas.width * (0.5 + 0.38 * Math.sin(t * 0.31));
        const y = canvas.height * (0.5 + 0.3 * Math.sin(t * 0.47 + 1.3));
        if (mouse.novo) empurra(x, y, (x - mouse.px) * 6, (y - mouse.py) * 6);
        mouse.px = x;
        mouse.py = y;
        mouse.novo = true;
      }
      avanca(agora);
      ctx.drawImage(quadro, 0, 0);
      const resta = Math.pow(0.92, dt / 16);
      let ativos = 0;
      blocos.forEach((b, i) => {
        b.x *= resta;
        b.y *= resta;
        b.z *= resta;
        if (b.z < 0.004 && Math.abs(b.x) < 0.5 && Math.abs(b.y) < 0.5) {
          delete blocos[i];
          return;
        }
        ativos++;
        desenhaBloco(b);
      });
      if (ativos || onda || passeia) roda();
      else antes = 0; // nada se mexendo: não gasta quadro
    };
    const ligado = () => vivo && naTela && !document.hidden && !parado;
    const roda = () => { if (!raf && ligado()) raf = requestAnimationFrame(desenha); };

    const agenda = () => {
      clearTimeout(relogio);
      if (!ligado() || total < 2 || !avisa.current) return;
      relogio = setTimeout(() => avisa.current?.((atual + 1) % total), intervalo);
    };

    const inteiro = () => {
      onda = null;
      pinta(qx, atual);
      ctx.drawImage(quadro, 0, 0);
    };

    const troca = (i) => {
      if (i === atual || i < 0 || i >= total) return agenda();
      atual = i;
      agenda();
      if (!ligado()) return inteiro();
      pinta(nx, i);
      const falta = [];
      for (let c = 0; c < colunas; c++) for (let l = 0; l < linhas; l++) falta.push([c, l]);
      onda = { inicio: performance.now(), falta };
      roda();
    };

    const mede = () => {
      const w = el.clientWidth;
      const h = el.clientHeight;
      if (!w || !h) return;
      escala = Math.min(window.devicePixelRatio || 1, 2, Math.sqrt(MAX_PIXELS / (w * h)));
      canvas.width = quadro.width = novo.width = Math.round(w * escala);
      canvas.height = quadro.height = novo.height = Math.round(h * escala);
      lado = Math.round(Math.max(36, Math.min(110, w / 22)) * escala);
      colunas = Math.ceil(canvas.width / lado);
      linhas = Math.ceil(canvas.height / lado);
      blocos = [];
      mouse.novo = false;
      inteiro();
      roda();
    };

    const move = (e) => {
      if (e.pointerType === 'touch' || !ligado()) return;
      const r = el.getBoundingClientRect();
      const x = (e.clientX - r.left) * escala;
      const y = (e.clientY - r.top) * escala;
      if (mouse.novo && performance.now() - mouse.visto < 200) {
        const vx = x - mouse.px;
        const vy = y - mouse.py;
        const passos = Math.min(8, Math.ceil(Math.hypot(vx, vy) / lado) || 1);
        for (let i = 1; i <= passos; i++) empurra(mouse.px + (vx * i) / passos, mouse.py + (vy * i) / passos, vx / passos, vy / passos);
      }
      mouse.px = x;
      mouse.py = y;
      mouse.novo = true;
      mouse.visto = performance.now();
      roda();
    };

    const acorda = () => {
      antes = 0;
      mouse.novo = false;
      agenda();
      roda();
    };
    const observa = new IntersectionObserver(([e]) => { naTela = e.isIntersecting; acorda(); });
    const tamanho = new ResizeObserver(mede);

    // só troca o HTML pelo canvas depois que a letra da marca carregou
    const marcas = [...el.querySelectorAll('[data-composicao] img')].map((i) => i.decode().catch(() => {}));
    Promise.all([document.fonts.ready, ...marcas]).then(() => {
      if (!vivo) return;
      mede();
      observa.observe(el);
      el.addEventListener('load', mede, true);
      tamanho.observe(el);
      pai.addEventListener('pointermove', move, { passive: true });
      document.addEventListener('visibilitychange', acorda);
      setViva(true);
      acorda();
    });

    motor.current = {
      troca,
      pausa: (v) => { parado = v; if (v) { cancelAnimationFrame(raf); raf = 0; clearTimeout(relogio); } else acorda(); },
    };

    return () => {
      vivo = false;
      motor.current = null;
      cancelAnimationFrame(raf);
      clearTimeout(relogio);
      observa.disconnect();
      el.removeEventListener('load', mede, true);
      tamanho.disconnect();
      pai.removeEventListener('pointermove', move);
      document.removeEventListener('visibilitychange', acorda);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps -- `chave` resume as composições
  }, [chave, intervalo, redondo]);

  useEffect(() => { motor.current?.pausa(pausado); }, [pausado, chave, intervalo, redondo]);
  useEffect(() => { motor.current?.troca(indice % total); }, [indice, total, chave, intervalo, redondo]);

  return (
    <div ref={raiz} className={`${styles.blocos} ${viva ? styles.viva : ''}`} aria-hidden="true">
      {composicoes.map((linhas, i) => {
        const classe = `${styles.composicao} ${i === indice % total ? styles.atual : ''}`;
        if (!Array.isArray(linhas)) {
          return (
            <picture key={i} data-composicao="" className={classe}>
              <source media="(max-width: 639px)" srcSet={linhas.empilhada} />
              {/* SVG da marca: nada para o otimizador fazer */}
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={linhas.deitada} alt="" className={styles.marca} />
            </picture>
          );
        }
        return (
          <div key={i} data-composicao="" className={classe} style={{ '--n': Math.max(...linhas.map(([t]) => t.length)) + 0.4, '--l': linhas.length }}>
            {linhas.map(([texto, cor], l) => (
              <span key={l} className={cor === 'lima' ? styles.lima : undefined}>
                <span data-texto="">{texto}</span>
                {l === linhas.length - 1 && <span className={styles.ponto} data-ponto="" />}
              </span>
            ))}
          </div>
        );
      })}
      <canvas ref={tela} className={styles.tela} />
    </div>
  );
}
