'use client';

import { useEffect, useRef, useState } from 'react';
import { usePathname } from 'next/navigation';
import styles from './WhatsAppButton.module.css';
import { buildWhatsAppUrl } from '@/lib/whatsapp';

export default function WhatsAppButton() {
  // No celular o botão sai da frente enquanto a pessoa desce a página; volta ao subir ou parar
  const [descendo, setDescendo] = useState(false);
  const botao = useRef(null);
  // e nunca fica sobre campo de formulário nem botão de envio
  const [sobre, setSobre] = useState(false);
  const rota = usePathname();
  useEffect(() => {
    let quadro = 0;
    const mede = () => {
      quadro = 0;
      const b = botao.current;
      if (!b) return;
      // offset*: a posição sem o deslocamento de quando está escondido; 8px de folga
      const x = b.offsetLeft - 8, y = b.offsetTop - 8, x2 = x + b.offsetWidth + 16, y2 = y + b.offsetHeight + 16;
      setSobre([...document.querySelectorAll('input:not([type="hidden"]), textarea, select, button[type="submit"]')].some((e) => {
        const r = e.getBoundingClientRect();
        return r.width > 1 && !e.closest('#stcm-wrapper') && r.right > x && r.left < x2 && r.bottom > y && r.top < y2;
      }));
    };
    const pede = () => { if (!quadro) quadro = requestAnimationFrame(mede); };
    pede();
    const tarde = setTimeout(mede, 800); // a faixa de cookies e a fonte mudam as posições depois
    window.addEventListener('scroll', pede, { passive: true });
    window.addEventListener('resize', pede);
    document.addEventListener('focusin', pede);
    return () => {
      window.removeEventListener('scroll', pede);
      window.removeEventListener('resize', pede);
      document.removeEventListener('focusin', pede);
      clearTimeout(tarde);
      cancelAnimationFrame(quadro);
    };
  }, [rota]);
  useEffect(() => {
    let antes = window.scrollY;
    let parou;
    const onScroll = () => {
      setDescendo(window.scrollY > antes);
      antes = window.scrollY;
      clearTimeout(parou);
      parou = setTimeout(() => setDescendo(false), 600);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => { window.removeEventListener('scroll', onScroll); clearTimeout(parou); };
  }, []);
  return (
    <a
      ref={botao}
      data-sem-cursor
      href={buildWhatsAppUrl()}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Falar no WhatsApp"
      className={`${styles.button} ${descendo || sobre ? styles.escondido : ''}`}
    >
      <img src="/originkit/footer-02/whatsapp.svg" alt="" width={28} height={28} className={styles.icon} />
    </a>
  );
}
