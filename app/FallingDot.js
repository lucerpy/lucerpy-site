'use client';

import { useEffect, useRef } from 'react';

// A bola sai do ponto da logo e cai até o lugar dela. Sem JS ou com movimento reduzido, já está no lugar.
export default function FallingDot({ className }) {
  const ref = useRef(null);

  useEffect(() => {
    const el = ref.current;
    const logo = document.querySelector('[class*="__logoDot"]');
    if (!el || !logo || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;
    const from = logo.getBoundingClientRect();
    const to = el.getBoundingClientRect();
    const x = from.left + from.width / 2 - (to.left + to.width / 2);
    const y = from.top + from.height / 2 - (to.top + to.height / 2);
    const s = from.width / to.width;
    const fall = el.animate(
      [
        { transform: `translate(${x}px, ${y}px) scale(${s})`, easing: 'cubic-bezier(0.55, 0, 1, 0.45)' },
        { transform: 'translate(0, 0) scale(1)', offset: 0.6, easing: 'cubic-bezier(0, 0.55, 0.45, 1)' },
        { transform: `translate(0, ${-to.height}px) scale(1)`, offset: 0.78, easing: 'cubic-bezier(0.55, 0, 1, 0.45)' },
        { transform: 'translate(0, 0) scale(1)' },
      ],
      { duration: 1100, delay: 400, fill: 'backwards' },
    );
    return () => fall.cancel();
  }, []);

  return <span ref={ref} className={className} aria-hidden="true" />;
}
