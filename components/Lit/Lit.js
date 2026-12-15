'use client';

import { useEffect, useRef, useState } from 'react';

// "Acende" o filho quando entra na tela: só troca data-lit. O CSS decide o que
// brilha. Sem JS ou sem IntersectionObserver o conteúdo continua visível.
export default function Lit({ as: Tag = 'div', className, children, ...rest }) {
  const ref = useRef(null);
  const [lit, setLit] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (typeof IntersectionObserver === 'undefined') {
      setLit(true);
      return;
    }
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setLit(true);
          io.disconnect();
        }
      },
      { threshold: 0.25 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <Tag ref={ref} className={className} data-lit={lit} {...rest}>
      {children}
    </Tag>
  );
}
