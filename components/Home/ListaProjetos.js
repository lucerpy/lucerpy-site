import Link from 'next/link';
import Image from 'next/image';
import { PROJETOS_INICIO } from './projetos-inicio';
import { recorte } from './recortes';
import styles from './Inicio.module.css';

// faixas 4:1 próprias (public/cases/inicio/faixa-*), enquadradas no título de cada tela
const faixa = (href) => `/cases/inicio/faixa-${href.split('/').pop()}.avif`;

// Lista com fios finos: nome, um pedaço da tela sempre à vista (cresce um pouco com o mouse) e o serviço.
export default function ListaProjetos() {
  return (
    <ul className={styles.lista}>
      {PROJETOS_INICIO.map((p) => {
        const img = recorte(p.href);
        return (
          <li key={p.href}>
            <Link href={p.href} className={styles.linha}>
              <span className={styles.nome}>{p.nome}</span>
              <span className={styles.faixa}>
                {/* só a imagem à vista é baixada (carregamento preguiçoso) */}
                <Image {...img} alt="" sizes="40vw" className={styles.estreita} />
                <Image src={faixa(p.href)} width={676} height={169} alt="" sizes="(max-width: 1920px) 40vw, 676px" className={styles.larga} />
              </span>
              <span className={styles.tipo}>{p.servico}</span>
            </Link>
          </li>
        );
      })}
    </ul>
  );
}
