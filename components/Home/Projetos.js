import { ViewTransition } from 'react';
import Link from 'next/link';
import CartaoTela from '@/components/CartaoTela/CartaoTela';
import Button from '@/components/Button/Button';
import { MOSAICO } from './mosaico-data';
import styles from './Projetos.module.css';

// Os blocos coloridos, usados na Home e em /projetos.
export function Mosaico({ itens, className = '' }) {
  return (
    <ul className={`${styles.grid} ${className}`}>
      {itens.map((c) => (
        <li key={c.href} className={styles.cell}>
          <ViewTransition name={`case-${c.href.split('/').pop()}`} share="case" default="none">
            <Link href={c.href} data-sem-bola className={styles.block} style={{ background: c.cor, color: c.texto }}>
              <span className={styles.name}>{c.nome}</span>
              <span className={styles.kind}>{c.tipo}</span>
              <span className={styles.screen}>
                <CartaoTela href={c.href} src={c.tela} alt={`${c.nome}: tela do site`} sizes="(max-width: 767px) 100vw, (max-width: 1199px) 60vw, 55vw" />
              </span>
            </Link>
          </ViewTransition>
        </li>
      ))}
    </ul>
  );
}

// Mosaico da Home: um bloco por projeto (os que não estão na abertura), na cor da marca dele, com a tela grande saindo do bloco.
export default function Projetos() {
  return (
    <section className={styles.section} aria-labelledby="home-projetos">
      <div className="container">
        <div className={styles.head}>
          <h2 id="home-projetos" className={styles.title}>Projetos</h2>
          <Button href="/projetos" variant="secondary">Todos os projetos</Button>
        </div>
        <Mosaico itens={MOSAICO} />
      </div>
    </section>
  );
}
