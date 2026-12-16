'use client';

import { useEffect, useRef } from 'react';
import Image from 'next/image';
import styles from './LogoBola.module.css';

// Medidas no arquivo da marca (2096x485): letras sem o ponto e o lugar exato do ponto, redondo
const CAIXA = { x: 0, y: 0, w: 2096, h: 485 };
const PONTO = { cx: 2048.5, cy: 329.5, r: 46.5 };

// Abertura: "Lucerpy" em 2D, inteira, e a bola que entra quicando e para no lugar do ponto, uma vez.
// O movimento é só CSS; o JavaScript apenas anota que a bola já parou, para não repetir na mesma visita
// (volta para a Home ou recarga; a recarga é lida no script de app/layout.js). A largura é a do lugar onde for posta.
// As letras são o arquivo da marca (contorno liso); o vetor oficial é facetado em tamanho grande.
export default function LogoBola({ className = '', titulo = 'Lucerpy' }) {
  const pct = (v, base) => `${((v / base) * 100).toFixed(3)}%`;
  const raiz = useRef(null);
  useEffect(() => {
    // getAnimations também pega a queda que terminou antes de o React ligar
    Promise.all(raiz.current.getAnimations({ subtree: true }).map((a) => a.finished))
      .then(() => {
        document.documentElement.dataset.quicou = '1';
        try { sessionStorage.setItem('lucerpy-bola', '1'); } catch {}
      })
      .catch(() => {}); // saiu da página no meio: quica de novo na volta
  }, []);
  return (
    <div ref={raiz} className={`${styles.logo} ${className}`} style={{ aspectRatio: `${CAIXA.w} / ${CAIXA.h}` }} role="img" aria-label={titulo}>
      <Image src="/logo/palavra-letras.webp" alt="" width={2096} height={485} sizes="100vw" priority className={styles.letras} />
      {/* a caixa da bola vai do topo até o ponto: a queda é proporcional à altura da logo em qualquer tela */}
      <span
        className={styles.queda}
        aria-hidden="true"
        style={{ left: pct(PONTO.cx - PONTO.r - CAIXA.x, CAIXA.w), width: pct(PONTO.r * 2, CAIXA.w), height: pct(PONTO.cy + PONTO.r - CAIXA.y, CAIXA.h) }}
      >
        <span className={styles.bola} />
      </span>
    </div>
  );
}
