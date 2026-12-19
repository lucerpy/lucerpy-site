import styles from './page.module.css';
import CtaBand from '@/components/CtaBand/CtaBand';
import Image from 'next/image';
import { Mosaico } from '@/components/Home/Projetos';
import mosaico from '@/components/Home/Projetos.module.css';
import { CLIENTES, MOSAICO } from '@/components/Home/mosaico-data';
import { CONCEPTS } from './projects-data';
import { OG } from '@/lib/og';

export const metadata = {
  title: 'Projetos',
  description: 'Cases que mostram o que acontece quando estratégia e design se encontram de verdade.',
  alternates: {
    canonical: 'https://lucerpy.com.br/projetos',
  },
  openGraph: {
    ...OG,
    title: 'Projetos | Lucerpy',
    description: 'Cases que mostram o que acontece quando estratégia e design se encontram de verdade.',
    url: 'https://lucerpy.com.br/projetos',
  },
};

// Todos os que têm página; os estudos sem página ficam abaixo, identificados.
const TODOS = [...CLIENTES.slice(0, 4), ...MOSAICO];
const ESTUDOS = CONCEPTS.filter((c) => !c.href);

export default function Projetos() {
  return (
    <>
      <section className={styles.opening}>
        <div className="container">
          <h1 className={styles.title}><span>Nossos</span> <span>projetos</span></h1>
          <p className={styles.lead}>Cases que mostram o que acontece quando estratégia e design se encontram de verdade.</p>
        </div>
      </section>

      <section className={styles.gallery} aria-label="Cases">
        <div className="container">
          <Mosaico itens={TODOS} className={mosaico.page} />
        </div>
      </section>

      <section className={styles.studies} aria-labelledby="estudos">
        <div className="container">
          <h2 id="estudos" className={styles.studiesTitle}>Estudos, sem cliente</h2>
          <ul className={styles.studyGrid}>
            {ESTUDOS.map((e) => (
              <li key={e.title}>
                <Image src={e.image} alt={`${e.title}: tela do estudo`} width={800} height={500} sizes="(max-width: 767px) 100vw, 25vw" />
                <h3>{e.title}</h3>
                <p>{e.meta.replaceAll(' · ', ', ')}. {e.description}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <CtaBand
        title="Quer fazer parte desse portfólio?"
        description="Vamos criar algo incrível juntos. O próximo case pode ser o seu."
        primary={{ href: '/contato', label: 'Iniciar projeto' }}
      />
    </>
  );
}
