'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import dynamic from 'next/dynamic';
import { isSlowConnection } from '@/lib/connection';
import styles from './Viagem.module.css';

// Passeio da Home. #viagem expõe o progresso para a cena 3D (Faísca):
//   --cena      decimal, 0 = cena 1, 1 = cena 2 ... (até 4 quando as 5 cenas existirem)
//   data-cena   inteiro mais próximo
// A rolagem é a do navegador; só lemos a posição. Texto é HTML real.
// Cena 3D (Faísca): só carrega depois do primeiro quadro; o HTML e o pôster aparecem antes
const LogoScene = dynamic(() => import('@/components/LightBeam/LogoScene'), { ssr: false });

function temWebGL() {
  try {
    const c = document.createElement('canvas');
    return !!(c.getContext('webgl2') || c.getContext('webgl'));
  } catch {
    return false;
  }
}

const CENAS = [
  { id: 'inicio', nome: 'Início' },
  { id: 'mergulho', nome: 'Mergulho' },
];
const PASSO = 1.5; // cada cena ocupa 150svh de rolagem
const CHAVE = 'lucerpy-sem-animacao';

export default function Viagem({ children }) {
  const raiz = useRef(null);
  const [modo, setModo] = useState('faixas'); // 'faixas' = sem 3D e sem rolagem guiada (padrão do servidor)
  const [ativa, setAtiva] = useState(0);
  const [tresD, setTresD] = useState(false);

  // 3D só no modo viagem, com WebGL, depois que o título pintou
  useEffect(() => {
    if (modo !== 'viagem' || !temWebGL()) { setTresD(false); return; }
    const ligar = () => setTresD(true);
    const id = window.requestIdleCallback ? requestIdleCallback(ligar, { timeout: 800 }) : setTimeout(ligar, 300);
    return () => (window.cancelIdleCallback ? cancelIdleCallback(id) : clearTimeout(id));
  }, [modo]);

  // Escolhe o modo: movimento reduzido, conexão lenta ou escolha da pessoa => faixas
  useEffect(() => {
    const mq = matchMedia('(prefers-reduced-motion: reduce)');
    const decidir = () => {
      let pref = false;
      try { pref = localStorage.getItem(CHAVE) === '1'; } catch {}
      setModo(mq.matches || pref || isSlowConnection() ? 'faixas' : 'viagem');
    };
    decidir();
    mq.addEventListener('change', decidir);
    return () => mq.removeEventListener('change', decidir);
  }, []);

  // Progresso da rolagem => --cena
  useEffect(() => {
    const el = raiz.current;
    if (!el) return;
    if (modo !== 'viagem') {
      el.style.setProperty('--cena', '0');
      el.dataset.cena = '0';
      return;
    }
    let quadro = 0;
    const atualizar = () => {
      quadro = 0;
      const vh = window.innerHeight;
      const c = Math.min(CENAS.length - 1, Math.max(0, -el.getBoundingClientRect().top / (PASSO * vh)));
      const i = Math.round(c);
      el.style.setProperty('--cena', c.toFixed(3));
      el.dataset.cena = String(i);
      setAtiva((anterior) => (anterior === i ? anterior : i));
    };
    const pedir = () => { if (!quadro) quadro = requestAnimationFrame(atualizar); };
    atualizar();
    window.addEventListener('scroll', pedir, { passive: true });
    window.addEventListener('resize', pedir);
    return () => {
      window.removeEventListener('scroll', pedir);
      window.removeEventListener('resize', pedir);
      if (quadro) cancelAnimationFrame(quadro);
    };
  }, [modo]);

  // Só a cena à vista recebe foco e leitor de tela (as outras ficam transparentes)
  useEffect(() => {
    raiz.current.querySelectorAll('[data-cena-bloco]').forEach((b, i) => {
      b.inert = modo === 'viagem' && i !== ativa;
    });
  }, [modo, ativa]);

  const irPara = useCallback((i) => {
    const el = raiz.current;
    if (!el) return;
    const suave = matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth';
    const topo = el.getBoundingClientRect().top + window.scrollY;
    const alvo = modo === 'viagem'
      ? topo + i * PASSO * window.innerHeight
      : el.children[0].querySelectorAll('[data-cena-bloco]')[i].getBoundingClientRect().top + window.scrollY;
    window.scrollTo({ top: alvo, behavior: suave });
  }, [modo]);

  // "Ver sem animação" mora no Menu (Navbar): ele guarda a escolha e avisa por evento
  useEffect(() => {
    const aoMudar = () => {
      let pref = false;
      try { pref = localStorage.getItem(CHAVE) === '1'; } catch {}
      setModo(pref || matchMedia('(prefers-reduced-motion: reduce)').matches || isSlowConnection() ? 'faixas' : 'viagem');
    };
    window.addEventListener('lucerpy:animacao', aoMudar);
    return () => window.removeEventListener('lucerpy:animacao', aoMudar);
  }, []);

  // Na abertura o cabeçalho não mostra a logo pequena: ela surge quando a grande sai
  useEffect(() => {
    const root = document.documentElement;
    const marcar = () => {
      if (window.scrollY < window.innerHeight * 0.35) root.dataset.abertura = 'true';
      else delete root.dataset.abertura;
    };
    marcar();
    window.addEventListener('scroll', marcar, { passive: true });
    return () => {
      window.removeEventListener('scroll', marcar);
      delete root.dataset.abertura;
    };
  }, []);

  const onTecla = (e) => {
    if (e.target.closest('input, textarea, select, [contenteditable]') || e.altKey || e.ctrlKey || e.metaKey) return;
    const n = Number(e.key);
    if (n >= 1 && n <= CENAS.length) irPara(n - 1);
  };
  useEffect(() => {
    window.addEventListener('keydown', onTecla);
    return () => window.removeEventListener('keydown', onTecla);
  });

  return (
    <section
      id="viagem"
      ref={raiz}
      className={styles.viagem}
      data-modo={modo}
      data-3d={tresD ? 'true' : undefined}
      data-cena="0"
      style={{ '--cena': 0, '--n': CENAS.length }}
      aria-label="Lucerpy"
    >
      <div className={styles.palco}>
        {tresD && <LogoScene />}
        {children}

        <Link href="/contato" className={styles.pular}>Ir para o contato</Link>

        <nav className={styles.marcadores} aria-label="Cenas da página">
          {CENAS.map((c, i) => (
            <button
              key={c.id}
              type="button"
              className={styles.marcador}
              aria-current={ativa === i ? 'true' : undefined}
              aria-label={`${i + 1}. ${c.nome}`}
              onClick={() => irPara(i)}
            >
              <span className={styles.marcadorNome}>{c.nome}</span>
              <span className={styles.marcadorPonto} aria-hidden="true" />
            </button>
          ))}
        </nav>
      </div>
    </section>
  );
}

// Uma cena = fundo (arte parada, usada sem 3D) + texto em HTML.
export function Cena({ indice, arte, children, className = '' }) {
  return (
    <article
      className={`${styles.cena} ${className}`}
      style={{ '--i': indice }}
      data-cena-bloco
    >
      <div className={styles.arte} aria-hidden="true">{arte}</div>
      <div className={styles.protecao} aria-hidden="true" />
      <div data-hero-content className={`container ${styles.texto}`}>{children}</div>
    </article>
  );
}
