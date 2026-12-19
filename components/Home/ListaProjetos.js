'use client';

import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { PROJETOS_INICIO } from './projetos-inicio';
import styles from './Inicio.module.css';

// Duas capturas mostram um número ainda sem confirmação do dono no topo: usamos outra tela do mesmo projeto.
const OUTRA_TELA = {
  '/projetos/torqx': '/cases/torqx/torqx-mid.jpg',
  '/projetos/eduardo-serpa': '/cases/eduardo-serpa/projetos.jpeg',
};

// Lista com fios finos. Com mouse, a foto do projeto segue o ponteiro; no teclado, aparece ao lado da linha;
// no toque, cada linha já mostra a própria miniatura.
export default function ListaProjetos() {
  const [ativo, setAtivo] = useState(null);
  const foto = useRef(null);
  const poe = (x, y) => {
    foto.current.style.setProperty('--x', `${x}px`);
    foto.current.style.setProperty('--y', `${y}px`);
  };

  // teclado: a foto fica ao lado da linha em foco
  const noFoco = (linha, i) => {
    const r = linha.getBoundingClientRect();
    poe(r.left + r.width * 0.62, r.top + r.height / 2);
    setAtivo(i);
  };

  // rolou: esconde (o próximo movimento do mouse mostra de novo), menos a da linha em foco, que acompanha.
  useEffect(() => {
    const rolou = () => {
      const linha = document.activeElement;
      if (linha?.dataset.i && linha.matches(':focus-visible')) noFoco(linha, Number(linha.dataset.i));
      else setAtivo(null);
    };
    window.addEventListener('scroll', rolou, { passive: true });
    return () => window.removeEventListener('scroll', rolou);
  }, []);

  return (
    <>
      <ul
        className={styles.lista}
        onPointerMove={(e) => { if (e.pointerType === 'mouse') poe(e.clientX, e.clientY); }}
        onPointerLeave={() => setAtivo(null)}
      >
        {PROJETOS_INICIO.map((p, i) => (
          <li key={p.href}>
            <Link
              href={p.href}
              className={styles.linha}
              onPointerEnter={(e) => { if (e.pointerType === 'mouse') { poe(e.clientX, e.clientY); setAtivo(i); } }}
              onPointerMove={() => setAtivo(i)}
              data-i={i}
              onFocus={(e) => { if (e.currentTarget.matches(':focus-visible')) noFoco(e.currentTarget, i); }}
              onBlur={() => setAtivo(null)}
            >
              <span className={styles.mini}>
                <Image src={OUTRA_TELA[p.href] ?? p.lista} alt="" fill sizes="(max-width: 767px) 96px, 1px" />
              </span>
              <span className={styles.nome}>{p.nome}</span>
              <span className={styles.tipo}>{p.servico}</span>
            </Link>
          </li>
        ))}
      </ul>
      <div ref={foto} className={`${styles.previa} ${ativo === null ? '' : styles.visivel}`} aria-hidden="true">
        {PROJETOS_INICIO.map((p, i) => (
          <Image key={p.href} src={OUTRA_TELA[p.href] ?? p.lista} alt="" fill sizes="(max-width: 767px) 1px, 30vw" className={i === ativo ? styles.atual : ''} />
        ))}
      </div>
    </>
  );
}
