import styles from './page.module.css';
import CtaBand from '@/components/CtaBand/CtaBand';
import ProjectGallery from '@/components/ProjectGallery/ProjectGallery';
import { SHOWCASE, MORE, CONCEPTS } from './projects-data';

export const metadata = {
  title: 'Projetos',
  description: 'Cases que mostram o que acontece quando estratégia e design se encontram de verdade.',
  alternates: {
    canonical: 'https://lucerpy.com.br/projetos',
  },
  openGraph: {
    title: 'Projetos | Lucerpy',
    description: 'Cases que mostram o que acontece quando estratégia e design se encontram de verdade.',
    url: 'https://lucerpy.com.br/projetos',
  },
};

const ALL = [...SHOWCASE, ...MORE, ...CONCEPTS.map((c) => ({ ...c, meta: `${c.meta}, exercício autoral, sem cliente` }))].map((p) => ({ ...p, meta: p.meta.replaceAll(' · ', ', ') }));

export default function Projetos() {
  return (
    <>
      <section className={styles.opening}>
        <div className="container">
          <h1 className={styles.title}>Nossos projetos</h1>
          <p className={styles.lead}>Cases que mostram o que acontece quando estratégia e design se encontram de verdade. Arraste de lado, use as setas ou veja em lista.</p>
        </div>
      </section>

      <section className={styles.gallery}>
        <ProjectGallery items={ALL} />
      </section>

      <CtaBand
        title="Quer fazer parte desse portfólio?"
        description="Vamos criar algo incrível juntos. O próximo case pode ser o seu."
        primary={{ href: '/contato', label: 'Iniciar projeto' }}
      />
    </>
  );
}
