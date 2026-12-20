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
// pagina = { pc, cel, fim }: o começo da página do cliente em fatias [src, largura, altura]; a moldura
// fica presa abaixo do menu, a rolagem da própria pessoa corre só esse trecho e solta.
// fim = onde o trecho para, em altura/largura da imagem: [centro da seção no computador, idem no celular,
// topo dela]; o topo vale em tela em pé (tablet), onde centrar quase não andaria.
// Carrega de saída o que aparece na moldura parada (lazy do navegador, vale sem JavaScript);
// o resto, quando a pessoa começa a descer.
function Pagina({ pagina: { pc, cel }, alt }) {
  const [p1, c1] = [pc[0], cel[0]];
  return (
    <div className={styles.pagina} data-pagina>
      <picture>
        <source media="(max-width: 767px)" srcSet={c1[0]} width={c1[1]} height={c1[2]} />
        <img src={p1[0]} alt={alt} width={p1[1]} height={p1[2]} fetchPriority="high" />
      </picture>
      {[[pc, styles.onlyDesktop, '(min-width: 768px)'], [cel, styles.onlyMobile, '(max-width: 767px)']].map(([fatias, so, media]) => (
        <div key={media} className={so}>
          {fatias.slice(1).map(([src, w, h]) => <img key={src} src={src} loading="lazy" data-media={media} alt="" width={w} height={h} />)}
        </div>
      ))}
    </div>
  );
}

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

export default function CaseOpening({ title, desktop, mobile, pagina, backHref = '/projetos', backLabel = 'Voltar para projetos' }) {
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

    // página navegável: quanto a rolagem presa dura e quanto a imagem anda
    const folha = el.querySelector('[data-pagina]');
    const moldura = folha?.parentElement;
    let cresce = 0, percurso = 0;
    const mede = () => {
      if (!folha || reduce) return;
      el.dataset.vivo = '';
      moldura.style.maxHeight = ''; // tela em pé: a moldura não passa do fim da imagem
      moldura.style.maxHeight = `${folha.offsetHeight}px`;
      // a moldura começa abaixo da perna das letras (g, j, p, q, y) do nome
      el.style.setProperty('--desc', /[gjpqyç]/.test(title) ? `${parseFloat(h1.style.fontSize) * 0.12}px` : '0px');
      cresce = Math.round(window.innerHeight * 0.6);
      // só uma partezinha: até a seção de chegada ficar no meio, no máximo 1,25 tela (meia no celular)
      const cel = window.innerWidth < 768;
      let alvo = folha.offsetWidth * pagina.fim[cel ? 1 : 0] - moldura.clientHeight / 2;
      if (!cel) alvo = Math.max(alvo, Math.min(folha.offsetWidth * pagina.fim[2], window.innerHeight * 0.45));
      percurso = Math.max(0, Math.min(alvo, folha.offsetHeight - moldura.clientHeight, window.innerHeight * (cel ? 0.5 : 1.25)));
      el.style.setProperty('--cresce', `${cresce}px`);
      el.style.setProperty('--percurso', `${percurso}px`);
    };
    const carrega = () => folha.querySelectorAll('img[loading="lazy"]').forEach((img) => {
      if (window.matchMedia(img.dataset.media).matches) img.loading = 'eager';
    });

    const update = () => {
      raf = 0;
      if (reduce) return;
      if (folha) {
        const y = -el.getBoundingClientRect().top;
        if (y > 0) carrega();
        const g = Math.min(1, Math.max(0, y / cresce));
        const q = percurso ? Math.min(1, Math.max(0, (y - cresce) / percurso)) : 0;
        el.style.setProperty('--g', (g * g * (3 - 2 * g)).toFixed(4));
        el.style.setProperty('--anda', `${(-q * percurso).toFixed(1)}px`);
        return;
      }
      const run = el.offsetHeight - window.innerHeight;
      const p = run > 0 ? Math.min(1, Math.max(0, -el.getBoundingClientRect().top / run)) : 0;
      const g = Math.min(1, Math.max(0, (p - 0.1) / 0.75));
      el.style.setProperty('--g', (g * g * (3 - 2 * g)).toFixed(4));
    };
    const onScroll = () => { if (!raf) raf = requestAnimationFrame(update); };
    const onResize = () => { fit(); mede(); onScroll(); };

    fit();
    mede();
    update();
    const refaz = () => { fit(); mede(); update(); };
    document.fonts?.ready.then(refaz);
    // a fonte pode chegar depois do "ready": sem medir de novo, o nome estoura a tela
    document.fonts?.addEventListener('loadingdone', refaz);
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onResize);
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onResize);
      document.fonts?.removeEventListener('loadingdone', refaz);
      if (raf) cancelAnimationFrame(raf);
    };
  }, [pagina, title]);

  return (
    <section ref={root} className={`${styles.opening} ${pagina ? styles.navega : mobile ? '' : styles.noMobile}`} style={{ ...(cliente && { '--topo': cliente.cor, '--topo-texto': cliente.texto }), ...(desktop && { '--nat': `${desktop.width - (desktop.crop || 0)}px` }) }}>
      <ViewTransition name={`case-${rota.split('/').pop()}`} share="case" default="none">
      <div className={styles.stage}>
        <div className={`container ${styles.head}`}>
          <Link href={backHref} className={styles.back}>{backLabel}</Link>
          <h1 ref={titleRef} className={styles.title}>
            {title.split(' ').map((w) => <span key={w}>{w}</span>)}
          </h1>
        </div>
        <div className={styles.frame} style={pagina && { '--pagina': pagina.cor }}>
          {pagina ? <Pagina pagina={pagina} alt={pagina.alt} /> : (
            <div className={styles.scroller}>
              <Shots shot={desktop} className={styles.onlyDesktop} />
              <Shots shot={mobile || desktop} className={styles.onlyMobile} />
            </div>
          )}
        </div>
      </div>
      </ViewTransition>
    </section>
  );
}
