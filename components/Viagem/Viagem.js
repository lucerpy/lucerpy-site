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
const Falhou = () => <span ref={(e) => { e?.dispatchEvent(new CustomEvent('lucerpy:3d-falhou', { bubbles: true })); }} />;
const LogoScene = dynamic(() => import('@/components/LightBeam/LogoScene').catch(() => Falhou), { ssr: false });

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
const FALHOU = 'lucerpy-3d-falhou'; // 3D quebrou ou engasgou nesta aba: fica nas faixas
const LIGADO = 'lucerpy-3d-ligado'; // marcado com o 3D no ar; se sobrar, a aba caiu com ele

const guardar = (k, v) => { try { if (v) sessionStorage.setItem(k, '1'); else sessionStorage.removeItem(k); } catch {} };
const lido = (k) => { try { return sessionStorage.getItem(k) === '1'; } catch { return false; } };

// Faixas (sem 3D): escolha da pessoa, movimento reduzido, conexão lenta, aparelho fraco, sem WebGL ou falha anterior
function escolherModo() {
  let pref = false;
  try { pref = localStorage.getItem(CHAVE) === '1'; } catch {}
  const fraco = navigator.deviceMemory < 4 || navigator.hardwareConcurrency < 4;
  return pref || matchMedia('(prefers-reduced-motion: reduce)').matches || isSlowConnection() || fraco || lido(FALHOU) || !temWebGL()
    ? 'faixas'
    : 'viagem';
}

export default function Viagem({ children, cenas }) {
  const CENAS = cenas;
  const raiz = useRef(null);
  const [modo, setModo] = useState('faixas'); // 'faixas' = sem 3D e sem rolagem guiada (padrão do servidor)
  const [ativa, setAtiva] = useState(0);
  const [tresD, setTresD] = useState(false);

  // 3D só no modo viagem, depois que o título pintou
  useEffect(() => {
    if (modo !== 'viagem') return;
    const ligar = () => setTresD(true);
    const id = window.requestIdleCallback ? requestIdleCallback(ligar, { timeout: 800 }) : setTimeout(ligar, 300);
    return () => {
      if (window.cancelIdleCallback) cancelIdleCallback(id); else clearTimeout(id);
      setTresD(false);
    };
  }, [modo]);

  // Escolhe o modo
  useEffect(() => {
    if (lido(LIGADO)) { console.warn('3D desligado: a aba caiu com ele ligado'); guardar(FALHOU, true); guardar(LIGADO, false); }
    const mq = matchMedia('(prefers-reduced-motion: reduce)');
    const decidir = () => setModo(escolherModo());
    decidir();
    mq.addEventListener('change', decidir);
    return () => mq.removeEventListener('change', decidir);
  }, []);

  // Queda para as faixas no meio do passeio: contexto WebGL perdido, erro avisado pela cena 3D
  // (evento lucerpy:3d-falhou) ou menos de 15 quadros por segundo por 6 s seguidos
  useEffect(() => {
    if (!tresD) return;
    const el = raiz.current;
    let quadro = 0, inicio = 0, antes = 0, quadros = 0, ruins = 0;
    const cair = (motivo) => {
      console.warn('3D desligado:', motivo?.type || motivo);
      guardar(FALHOU, true);
      const i = Number(el.dataset.cena);
      setModo('faixas');
      // volta para a mesma cena, já em faixas
      if (i) requestAnimationFrame(() => el.querySelectorAll('[data-cena-bloco]')[i]?.scrollIntoView({ behavior: 'instant' }));
    };
    const medir = (agora) => {
      if (!inicio || agora - antes > 1000) { inicio = agora; quadros = 0; } // aba voltou do fundo: recomeça
      antes = agora;
      quadros++;
      if (agora - inicio >= 2000) {
        const fps = (quadros * 1000) / (agora - inicio);
        ruins = fps < 15 ? ruins + 1 : 0;
        inicio = agora;
        quadros = 0;
        if (ruins >= 3) { cair(`lento (${fps.toFixed(0)} qps)`); return; }
      }
      quadro = requestAnimationFrame(medir);
    };
    const espera = setTimeout(() => { quadro = requestAnimationFrame(medir); }, 3000); // deixa carregar
    // ao sair, há navegador que ainda dispara visibilitychange "visible": depois do pagehide não marca mais
    let saiu = false;
    const marcar = () => guardar(LIGADO, !saiu && document.visibilityState === 'visible');
    const sair = () => { saiu = true; guardar(LIGADO, false); };
    marcar();
    document.addEventListener('visibilitychange', marcar);
    window.addEventListener('pagehide', sair);
    const voltar = () => { saiu = false; marcar(); }; // volta pelo botão "voltar" (bfcache)
    window.addEventListener('pageshow', voltar);
    el.addEventListener('webglcontextlost', cair, true); // não borbulha: captura
    el.addEventListener('lucerpy:3d-falhou', cair);
    return () => {
      clearTimeout(espera);
      cancelAnimationFrame(quadro);
      document.removeEventListener('visibilitychange', marcar);
      window.removeEventListener('pagehide', sair);
      window.removeEventListener('pageshow', voltar);
      el.removeEventListener('webglcontextlost', cair, true);
      el.removeEventListener('lucerpy:3d-falhou', cair);
      sair();
    };
  }, [tresD]);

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
      guardar(FALHOU, false); // a pessoa pediu: tenta de novo
      setModo(escolherModo());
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
