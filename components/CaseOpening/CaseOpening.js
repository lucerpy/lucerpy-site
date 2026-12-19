'use client';

import { useEffect, useRef, ViewTransition } from 'react';
import { usePathname } from 'next/navigation';
import { CLIENTES, MOSAICO } from '@/components/Home/mosaico-data';
import Shot from './Shot';
import Link from 'next/link';
import styles from './CaseOpening.module.css';

// Abertura de case, no estúdio claro: o nome gigante, sozinho, de margem a margem.
// A tela do cliente (captura nítida, sem véu) fica de pé na largura das margens e
// cresce até a janela toda conforme a rolagem, quando o título já saiu.
// Celular: nome em linhas (uma palavra por linha) e a captura de celular da loja.
// Nunca texto nosso sobre texto do cliente.
// uma captura {src,alt,width,height,crop?} ou várias empilhadas {stack:[{src,width,height}], alt, width}
// cada captura aceita cut (ver Shot.js)
// sem `mobile`, o celular mostra as mesmas telas paradas, empilhadas, sem rolagem presa
// crop = pixels da borda direita a cortar (tira branca da barra de rolagem)
function Shots({ shot, className }) {
  const list = shot.stack || [shot];
  return (
    <div className={className} style={shot.crop ? { width: `${(100 * shot.width) / (shot.width - shot.crop)}%` } : undefined}>
      {list.map((s, i) => (
        <Shot key={s.src} src={s.src} alt={i === 0 ? shot.alt : ''} width={s.width} height={s.height} cut={s.cut} sizes="100vw" quality={75} fetchPriority={i === 0 ? 'high' : 'auto'} />
      ))}
    </div>
  );
}

export default function CaseOpening({ title, desktop, mobile, backHref = '/projetos', backLabel = 'Voltar para projetos' }) {
  const root = useRef(null);
  const titleRef = useRef(null);
  // o topo do case tem a cor do cartão que o abriu
  const rota = usePathname();
  const cliente = [...CLIENTES, ...MOSAICO].find((c) => c.href === rota);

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
      // nome curto fica alto demais: limita a altura e a tela começa abaixo dele
      const max = (window.innerHeight * 0.66 - h1.offsetTop) / 0.92;
      if (parseFloat(h1.style.fontSize) > max) h1.style.fontSize = `${max}px`;
      const room = window.innerHeight - h1.offsetTop - h1.offsetHeight - 24;
      el.style.setProperty('--room', `${room}px`);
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
    // a fonte pode chegar depois do "ready": sem medir de novo, o nome estoura a tela
    document.fonts?.addEventListener('loadingdone', fit);
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onResize);
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onResize);
      document.fonts?.removeEventListener('loadingdone', fit);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <section ref={root} className={mobile ? styles.opening : `${styles.opening} ${styles.noMobile}`} style={{ ...(cliente && { '--topo': cliente.cor, '--topo-texto': cliente.texto }), '--nat': `${desktop.width - (desktop.crop || 0)}px` }}>
      <ViewTransition name={`case-${rota.split('/').pop()}`} share="case" default="none">
      <div className={styles.stage}>
        <div className={`container ${styles.head}`}>
          <Link href={backHref} className={styles.back}>{backLabel}</Link>
          <h1 ref={titleRef} className={styles.title}>
            {title.split(' ').map((w) => <span key={w}>{w}</span>)}
          </h1>
        </div>
        <div className={styles.frame}>
          <div className={styles.scroller}>
            <Shots shot={desktop} className={styles.onlyDesktop} />
            <Shots shot={mobile || desktop} className={styles.onlyMobile} />
          </div>
        </div>
      </div>
      </ViewTransition>
    </section>
  );
}
