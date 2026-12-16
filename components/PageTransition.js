'use client';

import { useEffect, useRef } from 'react';
import { usePathname, useRouter } from 'next/navigation';
import './PageTransition.css';

// Troca de página: o ponto lima nasce no clique, cresce até cobrir a tela e
// encolhe até o lugar dele na logo. Usa View Transitions do navegador; sem
// suporte (ou com movimento reduzido) o link navega normal. A página nova entra
// na metade da animação (320 ms) e nunca esperamos a rota por mais de 400 ms.
const MAX_WAIT_MS = 400;
const DOT = 64;

export default function PageTransition({ children }) {
  const pathname = usePathname();
  const router = useRouter();
  const first = useRef(true);
  const waiter = useRef(null);

  // Rota nova montada: volta ao topo e libera a animação
  useEffect(() => {
    if (first.current) {
      first.current = false;
      return;
    }
    window.scrollTo({ top: 0, behavior: 'instant' });
    if (waiter.current) {
      waiter.current();
      waiter.current = null;
    }
  }, [pathname]);

  useEffect(() => {
    // WebKit (Safari e iPhone): a aba caía ao sair do fim da Home com esta animação; lá o link navega normal.
    if (typeof document.startViewTransition !== 'function' || navigator.vendor.startsWith('Apple')) return undefined;
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)');

    const dot = document.createElement('div');
    dot.className = 'dot-transition';
    dot.setAttribute('aria-hidden', 'true');
    document.body.appendChild(dot);

    const place = (cx, cy, size) => {
      dot.style.width = `${size}px`;
      dot.style.height = `${size}px`;
      dot.style.transform = `translate(${cx - size / 2}px, ${cy - size / 2}px)`;
    };

    let busy = false;
    const onClick = (e) => {
      if (busy || e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || reduce.matches) return;
      const a = e.target instanceof Element ? e.target.closest('a[href]') : null;
      if (!a || (a.target && a.target !== '_self') || a.hasAttribute('download')) return;
      const url = new URL(a.href, window.location.href);
      if (url.origin !== window.location.origin) return;
      if (url.pathname === window.location.pathname && url.search === window.location.search) return;

      e.preventDefault();
      busy = true;

      const r = a.getBoundingClientRect();
      const x = e.clientX || r.left + r.width / 2;
      const y = e.clientY || r.top + r.height / 2;
      place(x, y, DOT);
      const reach = Math.hypot(window.innerWidth, window.innerHeight);
      document.documentElement.style.setProperty('--dot-scale', String(Math.ceil((reach * 2) / DOT)));
      dot.style.display = 'block';
      dot.style.viewTransitionName = 'dot';

      const vt = document.startViewTransition(async () => {
        router.push(url.pathname + url.search + url.hash);
        await new Promise((resolve) => {
          waiter.current = resolve;
          setTimeout(resolve, MAX_WAIT_MS);
        });
        // destino do ponto: o ponto da logo (se não achar, o canto da logo)
        const target = document.querySelector('[class*="__logoDot"]');
        if (target) {
          const t = target.getBoundingClientRect();
          place(t.left + t.width / 2, t.top + t.height / 2, Math.max(t.width, 6));
        } else {
          place(48, 32, 8);
        }
      });
      // no clique num cartão de cliente, a transição do cartão (React) toma o lugar desta: não é erro
      vt.ready.catch(() => {});
      vt.finished.finally(() => {
        dot.style.display = 'none';
        dot.style.viewTransitionName = '';
        busy = false;
      });
    };

    document.addEventListener('click', onClick, true);
    return () => {
      document.removeEventListener('click', onClick, true);
      dot.remove();
    };
  }, [router]);

  return children;
}
