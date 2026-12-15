import Button from '../Button/Button';
import styles from './CtaBand.module.css';

// Faixa final única, com a mesma luz da abertura (suave). Sem foto, sem véu de cor.
export default function CtaBand({ title, description, primary, secondary }) {
  return (
    <section className={styles.wrap}>
      <div className="container">
        <div className={styles.band}>
          <span className={styles.light} aria-hidden="true" />
          <div className={styles.content}>
            <h2 className={styles.title}>{title}</h2>
            {description && <p className={styles.description}>{description}</p>}
            <div className={styles.buttons}>
              <Button href={primary.href} variant="primary">{primary.label}</Button>
              {secondary && <Button href={secondary.href} variant="secondary">{secondary.label}</Button>}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
