import Image from 'next/image';
import styles from './CartaoTela.module.css';

// Tela dentro do cartão de cliente: parada mostra a primeira captura; com o mouse em cima ou o foco
// do teclado, sobe devagar até a captura seguinte do mesmo site. No toque nada se mexe nem é baixado.
const C = '/cases';
const MAIS = {
  '/projetos/conceito-metais': `${C}/conceito-metais/home-b2b.jpeg`,
  '/projetos/loren-metais': `${C}/loren-metais/antes-depois/depois-torneiras.jpg`,
  '/projetos/cavent-engenharia': `${C}/cavent/tela2.jpeg`,
  '/projetos/nk3it': `${C}/nk3it/tela2.jpg`,
  '/projetos/torqx': `${C}/torqx/torqx-mid.jpg`,
  '/projetos/weaver': `${C}/weaver/tela2.jpg`,
  '/projetos/guialms': `${C}/guialms/guialms-content.jpg`,
  '/projetos/eduardo-serpa': `${C}/eduardo-serpa/experiencia.jpeg`,
  '/projetos/inventario-ti': `${C}/inventario/tela2.jpg`,
};

export default function CartaoTela({ href, src, alt, sizes, priority }) {
  return (
    <span className={styles.fita}>
      <span className={styles.folha}>
        <Image src={src} alt={alt} fill sizes={sizes} priority={priority} />
      </span>
      {MAIS[href] && (
        <span className={`${styles.folha} ${styles.mais}`}>
          <Image src={MAIS[href]} alt="" fill sizes={sizes} />
        </span>
      )}
    </span>
  );
}
