import Link from 'next/link';
import Image from 'next/image';
import { PROJETOS_INICIO } from './projetos-inicio';
import { recorte } from './recortes';
import styles from './Inicio.module.css';

// altura de cada recorte que aparece na fatia da linha (onde está o título de cada tela)
const FOCO = {
  '/projetos/conceito-metais': '12%',
  '/projetos/loren-metais': '24%',
  '/projetos/cavent-engenharia': '16%',
  '/projetos/nk3it': '30%',
  '/projetos/weaver': '26%',
  '/projetos/guialms': '0%',
  '/projetos/eduardo-serpa': '62%',
};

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
              <span className={styles.faixa} style={{ maxWidth: img.width }}>
                <Image {...img} alt="" style={{ objectPosition: `50% ${FOCO[p.href] ?? '50%'}` }} sizes="(max-width: 899px) 40vw, 36vw" />
              </span>
              <span className={styles.tipo}>{p.servico}</span>
            </Link>
          </li>
        );
      })}
    </ul>
  );
}
