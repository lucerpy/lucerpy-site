'use client';

import { useEffect, useRef } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import styles from './CaseOpening.module.css';

// Abertura de case, no estúdio claro: o nome gigante, sozinho, de margem a margem.
// A tela do cliente (captura nítida, sem véu) fica de pé na largura das margens e
// cresce até a janela toda conforme a rolagem, quando o título já saiu.
// Celular: nome em linhas (uma palavra por linha) e a captura de celular da loja.
// Nunca texto nosso sobre texto do cliente.
export default function CaseOpening({ title, desktop, mobile, backHref = '/projetos', backLabel = 'Voltar para projetos' }) {
  const root = useRef(null);
  const titleRef = useRef(null);

  useEffect(() => {
    const el = root.current;
    const h1 = titleRef.current;
    if (!el || !h1) return undefined;
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let raf = 0;

    // o nome ocupa a largura entre as margens
    const fit = () => {
      const head = h1.parentElement;
      const cs = getComputedStyle(head);
      const avail = head.clientWidth - parseFloat(cs.paddingLeft) - parseFloat(cs.paddingRight);
      h1.style.fontSize = '100px';
      const w = h1.scrollWidth;
      if (w > 0) h1.style.fontSize = `${(100 * avail) / w}px`;
      const gutter = parseFloat(cs.paddingLeft);
      el.style.setProperty('--start', ((window.innerWidth - 2 * gutter) / window.innerWidth).toFixed(4));
    };

    const update = () => {
      raf = 0;
      if (reduce) return;
      const run = el.offsetHeight - window.innerHeight;
      const p = run > 0 ? Math.min(1, Math.max(0, -el.getBoundingClientRect().top / run)) : 0;
      const g = Math.min(1, Math.max(0, (p - 0.1) / 0.75));
      el.style.setProperty('--g', (g * g * (3 - 2 * g)).toFixed(4));
    };
    const onScroll = () => { if (!raf) raf = requestAnimationFrame(update); };
    const onResize = () => { fit(); onScroll(); };

    fit();
    update();
    document.fonts?.ready.then(fit);
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onResize);
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onResize);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <section ref={root} className={styles.opening}>
      <div className={styles.stage}>
        <div className={`container ${styles.head}`}>
          <Link href={backHref} className={styles.back}>{backLabel}</Link>
          <h1 ref={titleRef} className={styles.title}>
            {title.split(' ').map((w) => <span key={w}>{w}</span>)}
          </h1>
        </div>
        <div className={styles.frame}>
          <div className={styles.scroller}>
            <Image src={desktop.src} alt={desktop.alt} width={desktop.width} height={desktop.height} sizes="100vw" quality={75} fetchPriority="high" className={`${styles.shot} ${styles.onlyDesktop}`} />
            <Image src={mobile.src} alt={mobile.alt} width={mobile.width} height={mobile.height} sizes="100vw" quality={75} fetchPriority="high" className={`${styles.shot} ${styles.onlyMobile}`} />
          </div>
        </div>
      </div>
    </section>
  );
}
