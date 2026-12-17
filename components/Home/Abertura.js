import { ViewTransition } from 'react';
import Link from 'next/link';
import CartaoTela from '@/components/CartaoTela/CartaoTela';
import Button from '@/components/Button/Button';
import LogoBola from '@/components/Bola/LogoBola';
import { SHOWCASE } from '@/app/projetos/projects-data';
import { COR_CLIENTE } from './clientes';
import { CLIENTES } from './mosaico-data';
import styles from './Home.module.css';

// Bloco 1: o nome inteiro (a bola é o ponto), a frase e o botão junto dele, e trabalho real no resto da janela.
export default function Abertura() {
  return (
    <section className={styles.abertura}>
      <div className="container">
        <LogoBola className={styles.nome} />
        <div className={styles.venda}>
          <div>
            <h1 className={styles.titulo}>Sites rápidos que transformam visitantes em clientes.</h1>
            <p className={styles.apoio}>UX/UI, sites, landing pages e automações construídas com estratégia.</p>
          </div>
          <Button href="/contato" variant="primary">Começar projeto</Button>
        </div>
        <ul className={styles.faixa}>
          {SHOWCASE.map((p, i) => (
            <li key={p.href}>
              <ViewTransition name={`case-${p.href.split('/').pop()}`} share="case" default="none">
              <Link href={p.href} className={styles.quadro} style={{ '--cliente': COR_CLIENTE[p.href] }}>
                <span className={`${styles.quadroNome} ${CLIENTES.find((c) => c.href === p.href)?.texto === '#16181F' ? styles.nomeEscuro : ''}`}>{p.title}</span>
                <span className={styles.quadroTela}>
                  <CartaoTela href={p.href} src={p.image} alt={`${p.title}: tela do site`} sizes="(max-width: 767px) 50vw, 25vw" priority={i < 2} />
                </span>
              </Link>
              </ViewTransition>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
