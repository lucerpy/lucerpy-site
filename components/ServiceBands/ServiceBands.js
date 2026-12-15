import Link from 'next/link';
import ScreenReveal from '../ScreenReveal/ScreenReveal';
import styles from './ServiceBands.module.css';

// Faixas largas alternadas: nome grande do serviço + texto + tela real.
// items: [{ title, description, image, size: 'xl' | 'md' | 'sm', project?, href? }]
// project/href só quando o case comprova o serviço (mostra "Em projeto: nome").
export default function ServiceBands({ items, priorityFirst = false }) {
  return (
    <div>
      {items.map((svc, i) => (
        <article key={svc.title} className={`${styles.band} ${styles[svc.size || 'md']} ${i % 2 ? styles.flip : ''}`}>
          <div className={styles.bandText}>
            <h2 className={styles.bandTitle}>{svc.title}</h2>
            <p className={styles.bandDesc}>{svc.description}</p>
            {svc.project && svc.href && (
              <p className={styles.bandCaption}>
                <span className={styles.meta}>Em projeto</span>
                <Link href={svc.href} className={styles.bandLink}>{svc.project}</Link>
              </p>
            )}
          </div>
          <div className={styles.bandMedia}>
            <ScreenReveal
              src={svc.image}
              alt={svc.project ? `${svc.project}: tela do projeto` : 'Tela de um projeto da Lucerpy'}
              priority={priorityFirst && i === 0}
            />
          </div>
        </article>
      ))}
    </div>
  );
}
