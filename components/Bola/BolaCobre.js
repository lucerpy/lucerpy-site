'use client';

import { useEffect, useRef } from 'react';
import styles from './BolaCobre.module.css';

// Transição para o fim: a bola lima cresce com a rolagem até cobrir a janela e vira o fundo desta seção.
// A altura é a do conteúdo (sem mínimo de janela, sem rolagem presa). Sem JavaScript ou com movimento
// reduzido é uma seção lima comum. O que vier depois (rodapé) nunca é coberto.
export default function BolaCobre({ children, className = '', ...resto }) {
  const secao = useRef(null);
  const tinta = useRef(null);

  useEffect(() => {
    const el = secao.current, bola = tinta.current;
    const reduzido = matchMedia('(prefers-reduced-motion: reduce)');
    let quadro = 0;

    const desenhar = () => {
      quadro = 0;
      const r = el.getBoundingClientRect(), vh = window.innerHeight, w = window.innerWidth;
      // 0: a seção ainda não entrou; 1: o topo dela já andou 35% da janela (rápida), ou a página acabou
      const resta = document.documentElement.scrollHeight - vh - window.scrollY;
      const curso = Math.min(vh * 0.35, vh - r.top + Math.max(0, resta));
      const p = Math.min(1, Math.max(0, (vh - r.top) / Math.max(1, curso)));
      const cheia = p >= 1;
      el.style.setProperty('--p', p.toFixed(3));
      bola.style.visibility = p > 0 && r.bottom > 0 ? 'visible' : 'hidden';
      if (p <= 0 || r.bottom <= 0) return;
      const base = Math.max(0, vh - r.bottom); // não passa do fim da seção
      const x = w * 0.18, y = vh * 0.72;
      const alcance = Math.hypot(Math.max(x, w - x), Math.max(y, vh - y));
      const raio = 14 + (alcance - 14) * p * p; // começa pequena e "vem para a frente"
      bola.style.bottom = `${base}px`;
      bola.style.clipPath = cheia ? 'none' : `circle(${raio.toFixed(1)}px at ${x.toFixed(1)}px ${y.toFixed(1)}px)`;
    };
    const pedir = () => { if (!quadro) quadro = requestAnimationFrame(desenhar); };
    const ligar = () => {
      cancelAnimationFrame(quadro); quadro = 0;
      removeEventListener('scroll', pedir); removeEventListener('resize', pedir);
      if (reduzido.matches) { delete el.dataset.anima; return; }
      el.dataset.anima = 'true';
      addEventListener('scroll', pedir, { passive: true });
      addEventListener('resize', pedir);
      desenhar();
    };
    ligar();
    reduzido.addEventListener('change', ligar);
    return () => {
      cancelAnimationFrame(quadro);
      removeEventListener('scroll', pedir); removeEventListener('resize', pedir);
      reduzido.removeEventListener('change', ligar);
    };
  }, []);

  return (
    <section ref={secao} className={`${styles.cobre} ${className}`} {...resto}>
      <div ref={tinta} className={styles.tinta} aria-hidden="true" />
      <div className={styles.conteudo}>{children}</div>
    </section>
  );
}
