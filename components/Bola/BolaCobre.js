'use client';

import { useEffect, useRef } from 'react';
import styles from './BolaCobre.module.css';

// Transição para o fim: dentro deste bloco uma bola lima cresce com a rolagem até virar o fundo dele, e
// fecha quando o topo do bloco chega ao cabeçalho (ou a página acaba). O conteúdo está sempre no lugar:
// nunca há lima vazio acima do título. Sem rolagem presa. Sem JavaScript ou com movimento reduzido é
// um bloco lima comum.
export default function BolaCobre({ children, className = '', ...resto }) {
  const secao = useRef(null);
  const tinta = useRef(null);

  useEffect(() => {
    const el = secao.current, bola = tinta.current;
    const reduzido = matchMedia('(prefers-reduced-motion: reduce)');
    let quadro = 0;

    const desenhar = () => {
      quadro = 0;
      const r = el.getBoundingClientRect(), vh = window.innerHeight;
      // p = 0 quando o bloco entra pela base da janela; p = 1 na posição de chegada
      const cabecalho = document.querySelector('header')?.getBoundingClientRect().bottom || 0;
      const resta = document.documentElement.scrollHeight - vh - window.scrollY;
      const chegada = Math.max(cabecalho, r.top - Math.max(0, resta));
      const p = Math.min(1, Math.max(0, (vh - r.top) / Math.max(1, vh - chegada)));
      const x = r.width * 0.18, y = r.height * 0.72;
      const alcance = Math.hypot(Math.max(x, r.width - x), Math.max(y, r.height - y));
      const raio = 14 + (alcance - 14) * p * p; // começa pequena e "vem para a frente"
      bola.style.clipPath = p >= 1 ? 'none' : `circle(${raio.toFixed(1)}px at ${x.toFixed(1)}px ${y.toFixed(1)}px)`;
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
