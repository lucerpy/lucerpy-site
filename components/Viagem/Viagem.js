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

// Cada cena: id, nome (marcador), peso (rolagem da cena até a próxima, em alturas de janela),
// inicio (a partir de qual --cena ela vale como "atual") e alvo (--cena para onde o marcador leva).
// O último peso é ignorado: a última cena é onde a viagem termina.
function posicao(cenas, c) {
  const k = Math.min(cenas.length - 1, Math.floor(c));
  let acima = 0;
  for (let j = 0; j < k; j++) acima += cenas[j].peso;
  return acima + (c - k) * (cenas[k].peso || 0);
}
function cenaDe(cenas, pos) {
  let acima = 0;
  for (let k = 0; k < cenas.length - 1; k++) {
    if (pos < acima + cenas[k].peso) return k + (pos - acima) / cenas[k].peso;
    acima += cenas[k].peso;
  }
  return cenas.length - 1;
}
const CHAVE = 'lucerpy-sem-animacao';

export default function Viagem({ children, cenas }) {
  const CENAS = cenas;
  const raiz = useRef(null);
  const [modo, setModo] = useState('faixas'); // 'faixas' = sem 3D e sem rolagem guiada (padrão do servidor)
  const [ativa, setAtiva] = useState(0);
  const [tresD, setTresD] = useState(false);

  // 3D só no modo viagem, com WebGL, depois que o título pintou
  useEffect(() => {
    if (modo !== 'viagem' || !temWebGL()) return;
    const ligar = () => setTresD(true);
    const id = window.requestIdleCallback ? requestIdleCallback(ligar, { timeout: 800 }) : setTimeout(ligar, 300);
    return () => {
      if (window.cancelIdleCallback) cancelIdleCallback(id); else clearTimeout(id);
      setTresD(false);
    };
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
    // Dentro de Projetos e Serviços, um item por vez; --t (0 a 1) é o andamento do item.
    // Nas caixas com data-auge a tela cresce até a janela: primeiro a legenda sai, depois ela cresce;
    // no recuo, o contrário. Tudo contínuo, preso à rolagem (sem salto).
    const rampa = (x, a, b) => { const v = Math.min(1, Math.max(0, (x - a) / (b - a))); return v * v * (3 - 2 * v); };
    const itens = (c) => {
      let fora = 0;
      el.querySelectorAll('[data-itens]').forEach((caixa) => {
        const n = caixa.children.length;
        const p = ((c - caixa.dataset.de) / (caixa.dataset.ate - caixa.dataset.de)) * n;
        const j = Math.min(n - 1, Math.max(0, Math.floor(p)));
        const naCena = c !== null && c >= Number(caixa.dataset.de) && c < Number(caixa.dataset.ate);
        Array.from(caixa.children).forEach((item, k) => {
          const t = c === null ? 1 : Math.min(1, Math.max(0, p - k));
          item.inert = c !== null && k !== j;
          item.style.setProperty('--t', t.toFixed(3));
          const moldura = item.querySelector('[data-moldura]');
          const tela = moldura.firstElementChild;
          if (c === null) { tela.style.transform = ''; return; }
          const zoom = 'auge' in caixa.dataset ? rampa(t, 0.5, 0.62) - rampa(t, 0.78, 0.9) : 0;
          if ('auge' in caixa.dataset && naCena && k === j) fora = rampa(t, 0.42, 0.5) - rampa(t, 0.9, 0.98);
          const base = 0.62 + 0.38 * Math.min(1, t * 3);
          const palco = el.firstElementChild.getBoundingClientRect();
          const m = moldura.getBoundingClientRect();
          const topo = 80; // o cabeçalho fica
          const cheia = Math.max(palco.width / tela.offsetWidth, (palco.height - topo) / tela.offsetHeight);
          const dy = (palco.top + (palco.height + topo) / 2 - (m.top + m.height / 2)) * zoom;
          tela.style.transform = `translateY(${dy.toFixed(1)}px) scale(${(base + (cheia - base) * zoom).toFixed(4)})`;
        });
      });
      const html = document.documentElement;
      html.style.setProperty('--auge', fora.toFixed(3));
      html.toggleAttribute('data-auge', fora > 0.9);
    };
    if (modo !== 'viagem') {
      itens(null);
      el.style.setProperty('--cena', '0');
      el.dataset.cena = '0';
      return;
    }
    let quadro = 0;
    const atualizar = () => {
      quadro = 0;
      const vh = window.innerHeight;
      const c = Math.max(0, cenaDe(CENAS, -el.getBoundingClientRect().top / vh));
      let i = 0;
      CENAS.forEach((x, k) => { if (c >= x.inicio) i = k; });
      el.style.setProperty('--cena', c.toFixed(3));
      el.dataset.cena = String(i);
      itens(c);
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
      itens(null);
    };
  }, [modo, CENAS]);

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
      ? topo + posicao(CENAS, CENAS[i].alvo) * window.innerHeight
      : el.children[0].querySelectorAll('[data-cena-bloco]')[i].getBoundingClientRect().top + window.scrollY;
    window.scrollTo({ top: alvo, behavior: suave });
  }, [modo, CENAS]);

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
      style={{ '--cena': 0, '--rolagem': CENAS.slice(0, -1).reduce((t, x) => t + x.peso, 0) }}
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
