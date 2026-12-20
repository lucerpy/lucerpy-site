'use client';

import { useEffect, useRef } from 'react';

// Passagem entre o preto do site e a cor da seção: retícula preta que se abre (ou, no fim, se fecha) com a rolagem.
// Com movimento reduzido o CSS esconde a faixa e o corte é reto.
export default function MeiosTons({ className, fim = false }) {
  const ref = useRef(null);
  useEffect(() => {
    const tela = ref.current;
    const c = tela.getContext('2d');
    if (!c) return;
    let quadro = 0;
    const desenha = () => {
      quadro = 0;
      const r = tela.getBoundingClientRect();
      if (!r.width || r.bottom < 0 || r.top > window.innerHeight) return;
      const escala = Math.min(window.devicePixelRatio || 1, 1.5);
      const w = Math.round(r.width * escala);
      const h = Math.round(r.height * escala);
      if (tela.width !== w || tela.height !== h) { tela.width = w; tela.height = h; }
      const passo = Math.max(16, Math.min(36, r.width / 80)) * escala;
      const cheio = passo * 0.75; // raio que já fecha o quadrado
      const p = Math.max(0, Math.min(1, (fim ? r.bottom : window.innerHeight - r.top) / (window.innerHeight * 0.7)));
      c.globalCompositeOperation = 'source-over';
      c.fillStyle = getComputedStyle(tela).color;
      c.fillRect(0, 0, w, h);
      c.globalCompositeOperation = 'destination-out';
      c.beginPath();
      for (let y = passo / 2; y < h + passo / 2; y += passo) {
        const v = fim ? 1 - y / h : y / h; // 0 encostado no preto, 1 encostado na cor
        const raio = cheio * Math.max(0, Math.min(1, v * 1.3 - (1 - p)));
        if (raio <= 0) continue;
        for (let x = passo / 2; x < w + passo / 2; x += passo) {
          c.moveTo(x + raio, y);
          c.arc(x, y, raio, 0, Math.PI * 2);
        }
      }
      c.fill();
    };
    const pede = () => { if (!quadro) quadro = requestAnimationFrame(desenha); };
    const tamanho = new ResizeObserver(pede);
    tamanho.observe(tela);
    window.addEventListener('scroll', pede, { passive: true });
    window.addEventListener('resize', pede);
    pede();
    return () => {
      cancelAnimationFrame(quadro);
      tamanho.disconnect();
      window.removeEventListener('scroll', pede);
      window.removeEventListener('resize', pede);
    };
  }, [fim]);
  return <canvas ref={ref} className={className} data-fim={fim || undefined} aria-hidden="true" />;
}
