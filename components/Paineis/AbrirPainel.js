'use client';

import dynamic from 'next/dynamic';
import { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { Maximize2, X } from 'lucide-react';
import styles from './AbrirPainel.module.css';

// o código de cada painel só baixa quando alguém abre
const PAINEIS = {
  frota: dynamic(() => import('./PainelFrota'), { ssr: false, loading: () => <p className={styles.carregando}>Abrindo o painel…</p> }),
};

/* A casa inteira vira um botão; o painel abre num <dialog> modal (foco preso, Esc e devolução do foco são do navegador).
   O endereço (?painel=nome) é a fonte da verdade: abrir empurra uma entrada no histórico, voltar fecha. */
export default function AbrirPainel({ slug, nome }) {
  const [aberto, setAberto] = useState(false);
  const botao = useRef(null);
  const janela = useRef(null);
  const empurrou = useRef(false);
  const Painel = PAINEIS[slug];

  useEffect(() => {
    const ler = () => {
      const sim = new URLSearchParams(window.location.search).get('painel') === slug;
      if (!sim) empurrou.current = false;
      setAberto(sim);
    };
    ler();
    window.addEventListener('popstate', ler);
    return () => window.removeEventListener('popstate', ler);
  }, [slug]);

  useEffect(() => {
    const d = janela.current;
    if (!aberto) return undefined;
    // quem chegou pelo link fecha e já está na casa certa
    if (!empurrou.current) botao.current.scrollIntoView({ block: 'center', behavior: 'instant' });
    d.showModal();
    // o modal deixa o resto da página inerte: a faixa de cookies vai para dentro dele para poder responder
    const levarCookies = () => {
      const faixa = document.getElementById('stcm-wrapper');
      if (faixa && faixa.parentNode === document.body) d.appendChild(faixa);
    };
    levarCookies();
    const vigia = new MutationObserver(levarCookies); // na primeira visita a faixa chega depois do painel
    vigia.observe(document.body, { childList: true });
    const raiz = document.documentElement;
    raiz.style.overflow = 'hidden';
    if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      const de = botao.current.getBoundingClientRect();
      const ate = d.getBoundingClientRect();
      const lado = (n) => `${Math.max(0, n)}px`;
      const tempo = { duration: 520, easing: 'cubic-bezier(0.22, 1, 0.36, 1)' };
      d.animate([{ clipPath: `inset(${lado(de.top - ate.top)} ${lado(ate.right - de.right)} ${lado(ate.bottom - de.bottom)} ${lado(de.left - ate.left)} round 16px)` }, { clipPath: 'inset(0 round 16px)' }], tempo);
      d.querySelector(`.${styles.veu}`).animate([{ opacity: 1 }, { opacity: 0 }], tempo);
    }
    return () => {
      vigia.disconnect();
      const faixa = d.querySelector('#stcm-wrapper');
      if (faixa) document.body.prepend(faixa);
      raiz.style.overflow = '';
      d.close();
      botao.current?.focus({ preventScroll: true });
    };
  }, [aberto]);

  const abrir = () => {
    empurrou.current = true;
    window.history.pushState(null, '', `?painel=${slug}`);
    setAberto(true);
  };
  const fechar = () => {
    if (empurrou.current) window.history.back();
    else {
      window.history.replaceState(null, '', window.location.pathname);
      setAberto(false);
    }
  };

  return (
    <>
      <button ref={botao} type="button" className={styles.casa} onClick={abrir} aria-haspopup="dialog" aria-label={`Ver o painel: ${nome}`}>
        <span className={styles.convite}>Ver o painel <Maximize2 size={16} aria-hidden="true" /></span>
      </button>
      {/* no body: dentro da casa, os estilos da grade vazariam para o painel */}
      {aberto && createPortal(
      <dialog
        ref={janela}
        className={styles.janela}
        aria-labelledby={`painel-${slug}`}
        onCancel={(e) => { e.preventDefault(); fechar(); }}
        onClose={() => { if (!janela.current?.open) fechar(); }}
        onClick={(e) => {
          if (e.target === e.currentTarget) fechar();
          // link de dentro do painel: fecha antes, senão o modal cobre a bola. Sem mexer no histórico
          // (voltar interromperia a transição), e por isso o "voltar" do navegador reabre o painel.
          else if (e.defaultPrevented && e.target.closest('a[href]')) setAberto(false);
        }}
      >
          <div className={styles.folha}>
            <header className={styles.topo}>
              <h2 id={`painel-${slug}`}>{nome}</h2>
              <p>Demonstração com dados fictícios</p>
              <button type="button" onClick={fechar} aria-label="Fechar o painel" autoFocus><X size={22} aria-hidden="true" /></button>
            </header>
            <div className={styles.corpo}><Painel /></div>
          </div>
        <span className={styles.veu} aria-hidden="true" />
      </dialog>,
        document.body,
      )}
    </>
  );
}
