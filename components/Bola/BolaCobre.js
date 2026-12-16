'use client';

import { useEffect, useRef } from 'react';
import styles from './BolaCobre.module.css';

// Transição para o fim: este bloco e o rodapé aparecem por dentro de uma bola que cresce por cima do
// fim do bloco anterior, já nos lugares finais (nunca há lima vazio nem título chegando depois).
// O bloco anterior fica preso enquanto a bola cresce (CURSO de uma janela), e depois a rolagem é normal.
// Sem JavaScript ou com movimento reduzido: bloco lima comum, sem recorte e sem prender.
const CURSO = 0.6;

export default function BolaCobre({ children, className = '', ...resto }) {
  const secao = useRef(null);
  const palco = useRef(null);

  useEffect(() => {
    const el = secao.current, caixa = palco.current;
    const anterior = el.previousElementSibling, rodape = document.querySelector('footer[aria-label="Lucerpy"]');
    const reduzido = matchMedia('(prefers-reduced-motion: reduce)');
    let quadro = 0;

    const desenhar = () => {
      quadro = 0;
      const vh = window.innerHeight, w = window.innerWidth;
      const cabecalho = [...document.querySelectorAll('header')].reduce((m, h) => Math.max(m, h.offsetHeight), 0); // o do site
      const altRodape = rodape?.offsetHeight || 0;
      const curso = Math.round(vh * CURSO);
      // o bloco divide a janela com o rodapé; se não couber, fica com a altura do conteúdo e o rodapé segue
      el.style.setProperty('--cabecalho', `${cabecalho}px`);
      caixa.style.minHeight = `${Math.max(0, vh - altRodape)}px`;
      const altura = caixa.offsetHeight;
      el.style.height = `${vh}px`;
      el.style.marginTop = `${curso - vh}px`;
      if (rodape) rodape.style.marginTop = `${altura - vh}px`;
      if (anterior) anterior.style.top = `${Math.min(0, vh - anterior.offsetHeight)}px`;

      const falta = el.getBoundingClientRect().top; // rolagem que falta até os dois chegarem ao lugar
      const p = Math.min(1, Math.max(0, 1 - falta / curso));
      const chegou = p >= 1;
      el.dataset.chegou = chegou;
      const x = w * 0.18, y = altura * 0.7; // nasce na parte lima, acima do rodapé
      const alcance = Math.hypot(Math.max(x, w - x), Math.max(y, vh - y));
      const raio = p <= 0 ? 0 : 14 + (alcance - 14) * p * p; // começa pequena e "vem para a frente"
      const bola = (topo) => (chegou ? '' : `circle(${raio.toFixed(1)}px at ${x.toFixed(1)}px ${(y - topo).toFixed(1)}px)`);
      caixa.style.clipPath = bola(0);
      if (rodape) {
        rodape.style.transform = '';
        // até a chegada o rodapé é deslocado para o lugar final, logo abaixo do bloco
        if (!chegou) rodape.style.transform = `translateY(${(altura - rodape.getBoundingClientRect().top).toFixed(1)}px)`;
        rodape.style.clipPath = bola(altura);
      }
    };
    const pedir = () => { if (!quadro) quadro = requestAnimationFrame(desenhar); };
    // foco pelo teclado num item ainda recortado: leva a página até a chegada
    const focou = () => {
      const falta = el.getBoundingClientRect().top;
      if (falta > 1) window.scrollBy({ top: falta, behavior: 'instant' });
    };
    const olho = new ResizeObserver(pedir);

    const desligar = () => {
      cancelAnimationFrame(quadro); quadro = 0;
      olho.disconnect();
      removeEventListener('scroll', pedir); removeEventListener('resize', pedir);
      el.removeEventListener('focusin', focou); rodape?.removeEventListener('focusin', focou);
      delete el.dataset.anima; delete el.dataset.chegou;
      el.removeAttribute('style'); caixa.removeAttribute('style');
      if (anterior) { anterior.style.position = ''; anterior.style.top = ''; }
      if (rodape) { rodape.removeAttribute('style'); }
    };
    const ligar = () => {
      desligar();
      if (reduzido.matches) return;
      el.dataset.anima = 'true';
      if (anterior) anterior.style.position = 'sticky';
      if (rodape) { rodape.style.position = 'relative'; rodape.style.zIndex = '61'; }
      addEventListener('scroll', pedir, { passive: true });
      addEventListener('resize', pedir);
      el.addEventListener('focusin', focou); rodape?.addEventListener('focusin', focou);
      olho.observe(document.body);
      desenhar();
    };
    ligar();
    reduzido.addEventListener('change', ligar);
    return () => {
      reduzido.removeEventListener('change', ligar);
      desligar(); // o rodapé continua nas outras páginas: sai limpo
    };
  }, []);

  return (
    <section ref={secao} className={styles.cobre} {...resto}>
      <div ref={palco} className={`${styles.palco} ${className}`}>{children}</div>
    </section>
  );
}
