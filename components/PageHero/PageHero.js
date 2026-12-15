import Eyebrow from '../Eyebrow/Eyebrow';
import styles from './PageHero.module.css';

// Abertura única das páginas internas. Selo é opcional (padrão: sem selo).
// media: foto/tela real opcional, ao lado do texto no desktop e embaixo no celular.
export default function PageHero({ eyebrow, title, description, media, children }) {
  return (
    <section className={styles.hero}>
      <div className={`container ${media ? styles.withMedia : ''}`}>
        <div className={styles.inner}>
          {eyebrow && <Eyebrow>{eyebrow}</Eyebrow>}
          <h1 className={styles.title}>{title}</h1>
          {description && <p className={styles.description}>{description}</p>}
          {children && <div className={styles.actions}>{children}</div>}
        </div>
        {media && <div className={styles.media}>{media}</div>}
      </div>
    </section>
  );
}
