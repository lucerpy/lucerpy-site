'use client';

import { useEffect, useRef } from 'react';
import styles from './BolaCobre.module.css';

// Fim de página: a bolinha do cursor cresce com a rolagem até virar este bloco em lima.
// O bloco fica no fluxo normal. Enquanto entra na janela, o miolo vira uma camada do tamanho da janela,
// recortada em círculo, com o conteúdo no mesmo lugar em que está na página; quando o topo do bloco chega
// ao topo da janela a camada é desfeita, e o que se vê é igual (sem salto). Subir desfaz tudo.
// Centro: o mouse (travado quando a bola já está grande). Sem mouse, pelo teclado ou com ele fora da
// janela: o centro de baixo. Movimento reduzido ou sem JavaScript: bloco lima comum.
const R0 = 6; // raio da bolinha do cursor parada
const TRAVA = 0.25; // a partir daqui o centro não segue mais o mouse

export default function BolaCobre({ children, className = '', ...resto }) {
  const secao = useRef(null);
  const palco = useRef(null);

  useEffect(() => {
    const el = secao.current, caixa = palco.current, miolo = caixa.firstElementChild;
    const raiz = document.documentElement;
    const reduzido = matchMedia('(prefers-reduced-motion: reduce)');
    let quadro = 0, mouse = null, centro = null;

    const solta = () => {
      delete caixa.dataset.cobrindo;
      delete raiz.dataset.cobrindo;
      caixa.style.clipPath = miolo.style.transform = miolo.style.height = el.style.height = '';
    };
    const desenhar = () => {
      quadro = 0;
      const w = window.innerWidth, h = window.innerHeight;
      const topo = el.getBoundingClientRect().top;
      const p = 1 - topo / h;
      if (p <= 0 || p >= 1) { centro = null; return solta(); }
      if (p < TRAVA || !centro) centro = mouse || [w / 2, h];
      const [x, y] = centro;
      const longe = Math.hypot(Math.max(x, w - x), Math.max(y, h - y));
      // a camada sai do fluxo: o bloco guarda a altura que tinha, e o miolo dela usa a mesma (sem salto no fim)
      if (!('cobrindo' in caixa.dataset)) el.style.height = miolo.style.height = `${el.offsetHeight}px`;
      caixa.dataset.cobrindo = raiz.dataset.cobrindo = '';
      miolo.style.transform = `translateY(${topo}px)`;
      caixa.style.clipPath = `circle(${(R0 + (longe - R0) * p * p * (3 - 2 * p)).toFixed(1)}px at ${x}px ${y}px)`;
    };
    const pedir = () => { if (!quadro) quadro = requestAnimationFrame(desenhar); };
    const remede = () => { solta(); pedir(); };
    const moveu = (e) => { mouse = e.pointerType === 'mouse' ? [e.clientX, e.clientY] : null; if (el.getBoundingClientRect().top > 0) pedir(); };
    const semMouse = () => { mouse = null; };
    const saiu = (e) => { if (!e.relatedTarget) mouse = null; };
    // foco pelo teclado num item do bloco: leva a página até ele ficar inteiro
    const focou = () => { const topo = el.getBoundingClientRect().top; if (topo > 1) window.scrollBy({ top: topo, behavior: 'instant' }); };

    const desligar = () => {
      cancelAnimationFrame(quadro); quadro = 0; centro = null;
      removeEventListener('scroll', pedir); removeEventListener('resize', remede);
      removeEventListener('pointermove', moveu); removeEventListener('pointerdown', moveu);
      removeEventListener('keydown', semMouse); document.removeEventListener('pointerout', saiu);
      el.removeEventListener('focusin', focou);
      solta();
    };
    const ligar = () => {
      desligar();
      if (reduzido.matches) return;
      addEventListener('scroll', pedir, { passive: true });
      addEventListener('resize', remede);
      addEventListener('pointermove', moveu, { passive: true });
      addEventListener('pointerdown', moveu, { passive: true });
      addEventListener('keydown', semMouse);
      document.addEventListener('pointerout', saiu, { passive: true });
      el.addEventListener('focusin', focou);
      pedir();
    };
    ligar();
    reduzido.addEventListener('change', ligar);
    return () => { reduzido.removeEventListener('change', ligar); desligar(); };
  }, []);

  return (
    <section ref={secao} className={styles.cobre} data-fundo-lima="" {...resto}>
      <div ref={palco} className={`${styles.palco} ${className}`}>
        <div className={styles.miolo}>{children}</div>
      </div>
    </section>
  );
}
