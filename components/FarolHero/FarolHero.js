import Button from '@/components/Button/Button';
import BeamCanvas from '@/components/LightBeam/BeamCanvas';
import styles from './FarolHero.module.css';

// Abertura "O Farol acende": a cena (BeamCanvas, Faísca) ocupa a tela toda e o
// texto fica embaixo à esquerda. Título fixo (é o LCP): nada troca sozinho.
export default function FarolHero() {
  return (
    <section className={styles.hero}>
      <BeamCanvas />
      <div className={styles.scrim} aria-hidden="true" />
      <div data-hero-content className={`container container-wide ${styles.content}`}>
        <h1 className={styles.title}>Sites rápidos que transformam visitantes em clientes.</h1>
        <p className={styles.text}>
          UX/UI, sites, landing pages e automações construídas com estratégia.
        </p>
        <div className={styles.actions}>
          <Button href="/contato" variant="primary">Começar projeto</Button>
          <Button href="/projetos" variant="link">Ver portfólio</Button>
        </div>
      </div>
    </section>
  );
}
