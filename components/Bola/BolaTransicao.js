'use client';

import { useEffect, useRef } from 'react';
import { usePathname, useRouter } from 'next/navigation';
import styles from './BolaTransicao.module.css';

// Troca de página com a bolinha: nasce no clique, cresce até cobrir a tela, a página troca por baixo
// e a bola encolhe até o ponto de destino (qualquer elemento com data-bola-destino, ex.: o ponto da logo).
//
// Como usar: <BolaTransicao>{children}</BolaTransicao> uma vez no layout. Não depende do desenho da página.
//  - cor: variável CSS --bola-cor (padrão --color-primary)
//  - data-bola-destino: onde a bola pousa (medido na hora, a cada quadro); sem ele, some no ponto do clique
//  - data-sem-bola num link (ou dentro dele): navega normal, sem a bola
//  - prop ignorar: texto de expressão regular com os caminhos que ficam de fora (ex.: cartão que tem transição própria)
//
// Por que é leve: é só um recorte em círculo numa folha, sem capturar a página (View Transitions pesa em
// celular fraco e derrubava o Safari). A troca de rota (a parte pesada) acontece com a tela toda coberta,
// então um travão ali não se vê. Voltar/avançar do navegador não passam por aqui: nada é interceptado.
// Movimento reduzido: sem bola nem recorte; a tela só esmaece na cor e volta (150 ms cada lado).
const CRESCE_MS = 300;
const ENCOLHE_MS = 320;
const ESMAECE_MS = 150;
const ESPERA_ROTA_MS = 2500; // se a rota não chegar, a bola desce mesmo assim

const corte = (r, x, y) => `circle(${r}px at ${x}px ${y}px)`;

export default function BolaTransicao({ children, ignorar }) {
  const pathname = usePathname();
  const router = useRouter();
  const primeira = useRef(true);
  const espera = useRef(null);
  const nossa = useRef(false);

  // Rota nova montada: se foi a bola que trouxe, volta ao topo e libera a espera
  useEffect(() => {
    if (primeira.current) {
      primeira.current = false;
      return;
    }
    if (nossa.current) {
      window.scrollTo({ top: 0, behavior: 'instant' });
      nossa.current = false;
    }
    if (espera.current) {
      espera.current();
      espera.current = null;
    }
  }, [pathname]);

  useEffect(() => {
    const fora = ignorar ? new RegExp(ignorar) : null;
    const reduz = window.matchMedia('(prefers-reduced-motion: reduce)');

    const camada = document.createElement('div');
    camada.className = styles.camada;
    camada.setAttribute('aria-hidden', 'true');
    document.body.appendChild(camada);

    let ocupada = false;
    let anim = null;

    // raio da bolinha do mouse no momento do clique: a transição começa dele, é a mesma bola
    const raioDoCursor = () => {
      const bola = document.querySelector('[data-bola-cursor]')?.firstElementChild;
      if (!bola || getComputedStyle(bola).opacity === '0') return 0;
      return bola.getBoundingClientRect().width / 2;
    };

    const fim = () => {
      delete document.documentElement.dataset.bola;
      anim?.cancel();
      anim = null;
      camada.classList.remove(styles.ativa);
      camada.style.clipPath = '';
      ocupada = false;
    };
    // movimento reduzido: a folha cobre a tela toda e só muda a opacidade
    const roda = (de, para, ms, easing) => {
      const q = reduz.matches
        ? { opacity: [de === 'cheia' ? 1 : 0, para === 'cheia' ? 1 : 0] }
        : { clipPath: [de, para] };
      anim = camada.animate(q, { duration: reduz.matches ? ESMAECE_MS : ms, easing: reduz.matches ? 'linear' : easing, fill: 'forwards' });
      return anim.finished;
    };

    // Voltar/avançar no meio da animação: solta a tela na hora
    const aoVoltar = () => {
      if (ocupada) {
        espera.current?.();
        espera.current = null;
        fim();
      }
    };

    const aoClicar = async (e) => {
      if (ocupada || e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      const a = e.target instanceof Element ? e.target.closest('a[href]') : null;
      if (!a || (a.target && a.target !== '_self') || a.hasAttribute('download') || a.closest('[data-sem-bola]')) return;
      const url = new URL(a.href, window.location.href);
      if (url.origin !== window.location.origin) return;
      if (url.pathname === window.location.pathname && url.search === window.location.search) return;
      if (fora && fora.test(url.pathname)) return;

      e.preventDefault();
      ocupada = true;
      const r = a.getBoundingClientRect();
      const x = e.clientX || r.left + r.width / 2;
      const y = e.clientY || r.top + r.height / 2;
      const alcance = Math.ceil(Math.hypot(window.innerWidth, window.innerHeight)) + 2;

      const inicio = raioDoCursor();
      try {
        document.documentElement.dataset.bola = 'indo';
        camada.classList.add(styles.ativa);
        if (reduz.matches) camada.style.clipPath = 'none';
        await roda(corte(inicio, x, y), reduz.matches ? 'cheia' : corte(alcance, x, y), CRESCE_MS, 'cubic-bezier(0.55, 0, 0.9, 0.4)');
        if (!ocupada) return; // o navegador voltou/avançou no meio

        // tela toda coberta: troca a rota por baixo e espera ela montar (e pintar)
        const chegou = new Promise((ok) => {
          espera.current = ok;
          setTimeout(ok, ESPERA_ROTA_MS);
        });
        nossa.current = !url.hash; // link com âncora abre na âncora
        document.documentElement.dataset.bola = 'coberta';
        router.push(url.pathname + url.search + url.hash);
        await chegou;
        espera.current = null;
        await new Promise((ok) => requestAnimationFrame(() => requestAnimationFrame(ok)));
        if (!ocupada) return;

        // o pouso é medido com o cabeçalho parado (CSS desliga as transições dele sob a bola) e de
        // novo a cada quadro: se o pingo se mexer no caminho, a bola acompanha
        const alvo = () => [...document.querySelectorAll('[data-bola-destino]')].find((n) => n.getBoundingClientRect().width > 0);
        const mede = () => {
          const n = alvo();
          if (!n) return { x, y, r: 0 };
          const t = n.getBoundingClientRect();
          return { x: t.left + t.width / 2, y: t.top + t.height / 2, r: t.width / 2 };
        };
        const quadro = () => new Promise((ok) => requestAnimationFrame(ok));
        const igual = (p, q) => Math.abs(p.x - q.x) + Math.abs(p.y - q.y) + Math.abs(p.r - q.r) < 0.2;

        if (reduz.matches) {
          await roda('cheia', 'vazia', ENCOLHE_MS, 'linear');
          return;
        }
        // espera o pingo parar (rolagem, classe do cabeçalho, fonte): três quadros iguais, sem espera fixa
        let antes = mede();
        for (let i = 0, parado = 0; i < 60 && parado < 3 && ocupada; i++) {
          await quadro();
          const agora = mede();
          parado = igual(antes, agora) ? parado + 1 : 0;
          antes = agora;
        }
        // máquina lenta: cada quadro avança no máximo 32 ms, para a bola encolher em vez de pular
        let antesDe = performance.now();
        let t = 0;
        while (t < 1 && ocupada) {
          await quadro();
          const agora = performance.now();
          t = Math.min(1, t + Math.min(32, agora - antesDe) / ENCOLHE_MS);
          antesDe = agora;
          const k = 1 - (1 - t) ** 3;
          const p = mede();
          camada.style.clipPath = corte(alcance + (p.r - alcance) * k, p.x, p.y);
          if (!anim) continue;
          anim.cancel(); // a animação de crescer segurava o recorte
          anim = null;
        }
        await quadro(); // o último recorte, já no pingo, precisa ser pintado antes de a tela ser solta
        // vira o pingo, com um pequeno assentamento
        if (ocupada) {
          delete document.documentElement.dataset.bola;
          alvo()?.animate([{ transform: 'scale(1)' }, { transform: 'scale(1.3)' }, { transform: 'scale(0.9)' }, { transform: 'scale(1)' }], { duration: 300, easing: 'ease-out' });
        }
      } finally {
        nossa.current = false;
        fim();
      }
    };

    document.addEventListener('click', aoClicar, true);
    window.addEventListener('popstate', aoVoltar);
    return () => {
      document.removeEventListener('click', aoClicar, true);
      window.removeEventListener('popstate', aoVoltar);
      fim();
      camada.remove();
    };
  }, [router, ignorar]);

  return children;
}
