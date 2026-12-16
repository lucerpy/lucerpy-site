import Image from 'next/image';
import Link from 'next/link';
import { SERVICOS } from './servicos-data';
import styles from './Servicos.module.css';

// Lista larga da Home: uma linha por serviço. Ao passar ou focar, a linha enche de lima a partir da bola.
// No toque nada depende disso: nome, texto e exemplo já estão à vista.
export default function Servicos() {
  return (
    <section className={styles.section} aria-labelledby="home-servicos">
      <div className="container">
        <h2 id="home-servicos" className={styles.title}>Serviços</h2>
      </div>
      <ul className={styles.list}>
        {SERVICOS.map((s) => (
          <li key={s.nome} className={styles.item}>
            <Link href="/servicos" className={styles.row}>
              <span className={styles.ball} aria-hidden="true" />
              <h3 className={styles.name}>{s.nome}</h3>
              <span className={styles.desc}>{s.linha}</span>
              <span className={styles.shot}>
                <Image src={s.imagem} alt={`Exemplo de ${s.nome}: tela de um projeto`} fill sizes="(max-width: 991px) 100vw, 30vw" />
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
