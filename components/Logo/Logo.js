'use client';

import { useRef, useState } from 'react';
import Link from 'next/link';
import styles from './Logo.module.css';
import { useLogoReveal } from './LogoRevealContext';

// Android-style "tap the version number" easter egg: 10 clicks within 2s
// triggers a smooth double flip-spin (só CSS: a biblioteca de animação não vai no pacote por isso). Tracked locally per Logo instance
// (header/footer don't need to share this one, unlike the reveal wipe).
const RAPID_CLICKS_REQUIRED = 10;
const RAPID_CLICK_WINDOW_MS = 2000;

// Desenho oficial em SVG, sem o ponto: o ponto é o [data-pingo] abaixo.
const MARCA = '/logo/marca-deitada-sem-ponto.svg';

export default function Logo({ className }) {
  const { wiped, bounced, bounceKey, replay } = useLogoReveal();
  const clickTimestamps = useRef([]);
  const [spinKey, setSpinKey] = useState(0);

  const handleClick = () => {
    replay();
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const now = Date.now();
    const recent = clickTimestamps.current.filter((t) => now - t < RAPID_CLICK_WINDOW_MS);
    recent.push(now);
    clickTimestamps.current = recent;

    if (recent.length >= RAPID_CLICKS_REQUIRED) {
      clickTimestamps.current = [];
      setSpinKey((k) => k + 1);
    }
  };

  return (
    <Link
      href="/"
      className={className ? `${styles.logo} ${className}` : styles.logo}
      onClick={handleClick}
      style={{ perspective: 800 }}
    >
      <span key={spinKey} className={spinKey ? `${styles.logoStack} ${styles.gira}` : styles.logoStack}>
        <img src={MARCA} alt="Lucerpy" width={2342} height={735} className={styles.logoImage} loading="eager" />
        {/* Dot bounce flourish, positioned over the real dot. Keyed on
            bounceKey so each replay remounts it, restarting the CSS
            animation instead of no-opping on an already-applied class. */}
        <span
          key={bounceKey}
          data-bola-destino
          data-pingo
          className={`${styles.logoDot} ${bounced ? styles.logoDotBounce : ''}`}
        />
      </span>
    </Link>
  );
}
