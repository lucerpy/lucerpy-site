import Image from 'next/image';
import Link from 'next/link';
import Button from '../Button/Button';
import ScreenReveal from '../ScreenReveal/ScreenReveal';
import styles from './ProjectShowcase.module.css';

const LAYOUTS = ['overlay', 'split', 'stacked', 'wide'];

// Vitrine: projetos em tela grande, cada um com composição diferente (repete a cada 4).
// items: [{ href, title, meta, description, image }]
// layout: 'mixed' (padrão: 4 composições alternadas) ou 'split' (um jeito só: texto à esquerda, tela à direita).
// priorityFirst: carrega a primeira tela com prioridade (use só no topo da página).
function ProjectShowcase({ items, layout = 'mixed', priorityFirst = false, ctaLabel = 'Ver o case' }) {
  return (
    <div className={styles.showcase}>
      {items.map((p, i) => (
        <article key={p.href} className={`${styles.feature} ${styles[layout === 'split' ? 'split' : LAYOUTS[i % LAYOUTS.length]]}`}>
          <div className={styles.featureMedia}>
            <ScreenReveal src={p.image} alt={`${p.title}: página inicial`} priority={priorityFirst && i === 0} />
          </div>
          <div className={styles.featureText}>
            <span className={styles.meta}>{p.meta}</span>
            <h2 className={styles.featureTitle}>{p.title}</h2>
            <p className={styles.featureDesc}>{p.description}</p>
            <Button href={p.href} variant="secondary" aria-label={`${ctaLabel} ${p.title}`}>{ctaLabel}</Button>
          </div>
        </article>
      ))}
    </div>
  );
}

export { ProjectShowcase };
export default ProjectShowcase;

// Lista compacta: miniatura + título + texto. Sem href vira linha sem link (exercícios).
// items: [{ href?, title, meta, description, image }]
export function ProjectList({ items }) {
  return (
    <div className={styles.list}>
      {items.map((item) => {
        const inner = (
          <>
            <span className={styles.thumb}>
              <Image src={item.image} alt="" width={240} height={150} sizes="240px" className={styles.thumbImg} />
            </span>
            <span className={styles.rowText}>
              <span className={styles.meta}>{item.meta}</span>
              <span className={styles.rowTitle}>{item.title}</span>
              <span className={styles.rowDesc}>{item.description}</span>
            </span>
          </>
        );
        return item.href ? (
          <Link key={item.title} href={item.href} className={styles.row} aria-label={`${item.title}: ver o case`}>{inner}</Link>
        ) : (
          <div key={item.title} className={styles.row}>{inner}</div>
        );
      })}
    </div>
  );
}
