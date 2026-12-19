'use client';

import { useEffect, useRef } from 'react';
import { usePathname } from 'next/navigation';
import styles from './Cursor.module.css';

// Bolinha que acompanha o mouse. Palavra curta por cima de:
//  - qualquer elemento com data-cursor="Palavra" (manda em tudo; data-cursor="" só cresce);
//  - cartão de cliente (link para /projetos/<nome>): "Ver";
//  - link que abre em outra aba: "Abrir".
// Só existe com mouse de verdade e sem "menos movimento". Não intercepta clique.
const SEGUE = 0.28; // quanto da distância anda por quadro

export default function Cursor() {
  const ref = useRef(null);
  const reavaliar = useRef(null);
  const pathname = usePathname();

  useEffect(() => {
    const fino = window.matchMedia('(hover: hover) and (pointer: fine)');
    const reduz = window.matchMedia('(prefers-reduced-motion: reduce)');
    const el = ref.current;
    const palavra = el.lastElementChild;
    let x = 0;
    let y = 0;
    let ax = 0;
    let ay = 0;
    let quadro = 0;
    let visto = false;

    const poe = () => { el.style.transform = `translate3d(${ax}px, ${ay}px, 0)`; };
    const anda = () => {
      ax += (x - ax) * SEGUE;
      ay += (y - ay) * SEGUE;
      if (Math.abs(x - ax) < 0.3 && Math.abs(y - ay) < 0.3) {
        ax = x;
        ay = y;
        quadro = 0; // parou: não gasta quadro
      } else {
        quadro = requestAnimationFrame(anda);
      }
      poe();
    };
    const some = () => { el.dataset.estado = ''; visto = false; };

    const olha = (alvo) => {
      if (!visto || !(alvo instanceof Element)) return;
      const marcado = alvo.closest('[data-cursor]');
      const link = alvo.closest('a[href]');
      let estado = 'solto';
      let texto = '';
      if (alvo.closest('input, textarea, select, iframe, [data-sem-cursor]')) estado = '';
      else if (marcado) {
        texto = marcado.dataset.cursor;
        estado = texto ? 'palavra' : 'link';
      } else if (alvo.closest('[data-botao], button')) estado = 'botao';
      else if (link) {
        if (/^\/projetos\/[^/]+\/?$/.test(link.getAttribute('href'))) { texto = 'Ver'; estado = 'palavra'; }
        else if (link.target === '_blank') { texto = 'Abrir'; estado = 'palavra'; }
        else estado = 'link';
      }
      if (texto) palavra.textContent = texto;
      el.dataset.estado = estado;
      el.dataset.lima = alvo.closest('[data-fundo-lima]') ? 'sim' : '';
    };

    const move = (e) => {
      if (e.pointerType === 'touch' || !fino.matches || reduz.matches) return some();
      x = e.clientX;
      y = e.clientY;
      if (!visto) {
        visto = true;
        ax = x;
        ay = y;
        poe();
        olha(e.target);
      } else if (!quadro) {
        quadro = requestAnimationFrame(anda);
      }
    };
    const entra = (e) => e.pointerType !== 'touch' && olha(e.target);
    const sai = (e) => { if (!e.relatedTarget) some(); };
    const embaixo = () => olha(document.elementFromPoint(x, y));
    reavaliar.current = embaixo;

    document.addEventListener('pointermove', move, { passive: true });
    document.addEventListener('pointerover', entra, { passive: true });
    document.addEventListener('pointerout', sai, { passive: true });
    window.addEventListener('scroll', embaixo, { passive: true });
    return () => {
      cancelAnimationFrame(quadro);
      document.removeEventListener('pointermove', move);
      document.removeEventListener('pointerover', entra);
      document.removeEventListener('pointerout', sai);
      window.removeEventListener('scroll', embaixo);
    };
  }, []);

  // página nova: o que está sob o mouse mudou
  useEffect(() => {
    const t = setTimeout(() => reavaliar.current?.(), 100);
    return () => clearTimeout(t);
  }, [pathname]);

  return (
    <div ref={ref} className={styles.cursor} data-bola-cursor="" data-estado="" aria-hidden="true">
      <span className={styles.bola} />
      <span className={styles.palavra} />
    </div>
  );
}
