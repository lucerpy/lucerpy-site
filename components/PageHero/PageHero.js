import Eyebrow from '../Eyebrow/Eyebrow';
import styles from './PageHero.module.css';

// Abertura única das páginas internas: troca os 5 .hero de 168px/80px copiados.
export default function PageHero({ eyebrow, title, description, children }) {
  return (
    <section className={`${styles.hero} bg-mesh`}>
      <div className="container">
        <div className={styles.inner}>
          <Eyebrow>{eyebrow}</Eyebrow>
          <h1 className={styles.title}>{title}</h1>
          {description && <p className={styles.description}>{description}</p>}
          {children && <div className={styles.actions}>{children}</div>}
        </div>
      </div>
    </section>
  );
}
