'use client';

import { useEffect, useRef } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import styles from './CaseOpening.module.css';

// Abertura de case, no estúdio claro: o nome gigante, sozinho, sobre o branco.
// A tela do cliente (captura inteira, nítida, sem véu) fica de pé embaixo e cresce
// até a janela toda conforme a rolagem, quando o título já saiu.
// Nunca texto nosso sobre texto do cliente.
const START = 0.6; // escala inicial da tela

export default function CaseOpening({ src, alt, width, height, title, backHref = '/projetos', backLabel = 'Voltar para projetos' }) {
  const root = useRef(null);

  useEffect(() => {
    const el = root.current;
    if (!el || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;
    let raf = 0;
    const update = () => {
      raf = 0;
      const run = el.offsetHeight - window.innerHeight;
      const p = run > 0 ? Math.min(1, Math.max(0, -el.getBoundingClientRect().top / run)) : 0;
      // 0 a .15 parado; 0,15 a 0,85 cresce
      const g = Math.min(1, Math.max(0, (p - 0.1) / 0.75));
      const e = g * g * (3 - 2 * g);
      el.style.setProperty('--g', e.toFixed(4));
    };
    const onScroll = () => { if (!raf) raf = requestAnimationFrame(update); };
    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <section ref={root} className={styles.opening} style={{ '--start': START }}>
      <div className={styles.stage}>
        <div className={`container ${styles.head}`}>
          <Link href={backHref} className={styles.back}>{backLabel}</Link>
          <h1 className={styles.title}>{title}</h1>
        </div>
        <div className={styles.frame}>
          <div className={styles.scroller}>
            <Image src={src} alt={alt} width={width} height={height} sizes="100vw" quality={75} priority className={styles.shot} />
          </div>
        </div>
      </div>
    </section>
  );
}
