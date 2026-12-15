import Button from '../Button/Button';
import Lit from '../Lit/Lit';
import styles from './CtaBand.module.css';

// Faixa final única: substitui as 13 cópias de .ctaSection (cada uma com um véu de cor).
export default function CtaBand({ title, description, primary, secondary }) {
  return (
    <section className={styles.wrap}>
      <div className="container">
        <Lit className={`${styles.band} bg-mesh`}>
          <span className={styles.beam} aria-hidden="true" />
          <div className={styles.content}>
            <h2 className={styles.title}>{title}</h2>
            {description && <p className={styles.description}>{description}</p>}
            <div className={styles.buttons}>
              <Button href={primary.href} variant="primary">{primary.label}</Button>
              {secondary && <Button href={secondary.href} variant="secondary">{secondary.label}</Button>}
            </div>
          </div>
        </Lit>
      </div>
    </section>
  );
}
