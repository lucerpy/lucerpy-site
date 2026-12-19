'use client';

import { useEffect, useState } from 'react';
import styles from './WhatsAppButton.module.css';
import { buildWhatsAppUrl } from '@/lib/whatsapp';

export default function WhatsAppButton() {
  // No celular o botão sai da frente enquanto a pessoa desce a página; volta ao subir ou parar
  const [descendo, setDescendo] = useState(false);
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
      data-sem-cursor
      href={buildWhatsAppUrl()}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Falar no WhatsApp"
      className={`${styles.button} ${descendo ? styles.escondido : ''}`}
    >
      <img src="/originkit/footer-02/whatsapp.svg" alt="" width={28} height={28} className={styles.icon} />
    </a>
  );
}
