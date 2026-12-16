import Image from 'next/image';
import Button from '@/components/Button/Button';
import Viagem, { Cena } from '@/components/Viagem/Viagem';
import styles from '@/components/Viagem/Viagem.module.css';

// Home v2 "O ponto guia": passeio em cenas. Aqui só as cenas 1 e 2 (as outras vêm depois).
// Perguntas frequentes e Blog saíram da Home (app/faq-data.js alimenta /servicos).
export default function Home() {
  return (
    <Viagem>
      <Cena
        indice={0}
        arte={
          <Image
            src="/logo/lucerpy-wordmark-black-lime-dot-transparent.png"
            alt=""
            width={1600}
            height={500}
            priority
            sizes="100vw"
            className={styles.logoGigante}
          />
        }
      >
        <h1 className={styles.titulo}>Sites rápidos que transformam visitantes em clientes.</h1>
        <p className={styles.apoio}>
          UX/UI, sites, landing pages e automações construídas com estratégia.
        </p>
        <div className={styles.acoes}>
          <Button href="/contato" variant="primary">Começar projeto</Button>
          <Button href="/projetos" variant="link">Ver portfólio</Button>
        </div>
      </Cena>

      <Cena
        indice={1}
        className={styles.estudio}
        arte={
          <div className={styles.objeto}>
            <Image src="/cases/cavent/tela1.jpeg" alt="" fill sizes="(max-width: 767px) 90vw, 46vw" />
          </div>
        }
      >
        <h2 className={styles.titulo}>Estratégia e execução no mesmo lugar.</h2>
        <p className={styles.apoio}>
          Unimos design focado em conversão, desenvolvimento de alta performance e automações
          inteligentes para fazer seu negócio crescer de verdade.
        </p>
        <div className={styles.acoes}>
          <Button href="/quem-somos" variant="primary">Quem somos</Button>
        </div>
      </Cena>
    </Viagem>
  );
}
