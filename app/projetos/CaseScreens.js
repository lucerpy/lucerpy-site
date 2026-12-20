import styles from './case.module.css';
import Fatos from './Fatos';
import Shot from '@/components/CaseOpening/Shot';
import CaseOpening from '@/components/CaseOpening/CaseOpening';
import ChamadaFinal from '@/components/ChamadaFinal/ChamadaFinal';

// Molde dos cases sem "antes": as duas primeiras telas abrem o case, as outras vêm abaixo com texto curto.
export default function CaseScreens({ title, meta, description, metrics, feito, lado, dir, size: [width, height], screens, heading, lead, cta, cuts = {}, edge = 0, zoom = {}, pagina }) {
  const cut = (file) => { const [t, b] = cuts[file] || [0, 0]; return [t, edge, b]; };
  // zoom = [x, y, largura, altura] em %
  const closeUp = (file) => { const [x, y, w, h] = zoom[file] || [0, 0, 100, 100]; return [y, 100 - x - w, 100 - y - h, x]; };
  // a segunda tela só abre o case parado; com a página navegável, volta à galeria se tiver texto próprio
  const [first, second] = screens;
  const rest = screens.slice(pagina && second[2] ? 1 : 2);
  return (
    <article className={styles.caseArticle}>
      <CaseOpening
        title={title}
        pagina={pagina && { ...pagina, alt: `${title}: ${first[1]}` }}
        desktop={{ stack: [first, second].map(([file]) => ({ src: `${dir}/${file}`, width, height, cut: cut(file) })), alt: `${title}: ${first[1]}`, width }}
      />

      <section className={styles.intro}>
        <div className="container">
          <p className={styles.meta}>{meta}</p>
          <p className={styles.heroDescription}>{description}</p>
          {feito ? <Fatos feito={feito} lado={lado} /> : (
            <div className={styles.metricsRow}>
              {metrics.map(([value, label]) => (
                <div key={value} className={styles.metric}>
                  <strong>{value}</strong>
                  <span>{label}</span>
                </div>
              ))}
            </div>
          )}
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
                <div className={styles.itemInfo}>
                  <h3>{h3}</h3>
                  <p>{text}</p>
                </div>
                <Shot src={`${dir}/${file}`} alt={`${title}: ${alt}`} width={width} height={height} cut={cut(file)} sizes="100vw" className={`${styles.screen} ${styles.wideOnly}`} />
                {/* celular: só o trecho que o título comenta, ampliado */}
                <Shot src={`${dir}/${file}`} alt={`${title}: ${alt}`} width={width} height={height} cut={closeUp(file)} sizes="300vw" className={`${styles.screen} ${styles.narrowOnly}`} />
              </div>
            ))}
          </div>
        </div>
      </section>

      <ChamadaFinal frase="O próximo pode ser o seu." />
    </article>
  );
}
