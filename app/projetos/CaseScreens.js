import styles from './case.module.css';
import Shot from '@/components/CaseOpening/Shot';
import CaseOpening from '@/components/CaseOpening/CaseOpening';
import CtaBand from '@/components/CtaBand/CtaBand';

// Molde dos cases sem "antes": as duas primeiras telas abrem o case, as outras vêm abaixo com texto curto.
export default function CaseScreens({ title, meta, description, metrics, dir, size: [width, height], screens, heading, lead, cta, cuts = {}, edge = 0 }) {
  const cut = (file) => { const [t, b] = cuts[file] || [0, 0]; return [t, edge, b]; };
  const [first, second, ...rest] = screens;
  return (
    <article className={styles.caseArticle}>
      <CaseOpening
        title={title}
        desktop={{ stack: [first, second].map(([file]) => ({ src: `${dir}/${file}`, width, height, cut: cut(file) })), alt: `${title}: ${first[1]}`, width }}
      />

      <section className={styles.intro}>
        <div className="container">
          <p className={styles.meta}>{meta}</p>
          <p className={styles.heroDescription}>{description}</p>
          <div className={styles.metricsRow}>
            {metrics.map(([value, label]) => (
              <div key={value} className={styles.metric}>
                <strong>{value}</strong>
                <span>{label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className={styles.gallerySection}>
        <div className="container">
          <div className={styles.galleryHeader}>
            <h2>{heading}</h2>
            <p>{lead}</p>
          </div>
          <div className={styles.presentationGallery}>
            {rest.map(([file, alt, h3, text]) => (
              <div key={file} className={styles.presentationItem}>
                <Shot src={`${dir}/${file}`} alt={`${title}: ${alt}`} width={width} height={height} cut={cut(file)} sizes="100vw" className={styles.screen} />
                <div className={styles.itemInfo}>
                  <h3>{h3}</h3>
                  <p>{text}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CtaBand title={cta[0]} description={cta[1]} primary={{ href: '/contato', label: 'Falar com a equipe' }} />
    </article>
  );
}
