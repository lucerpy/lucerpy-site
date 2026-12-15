import base from '../internas.module.css';
import Button from '@/components/Button/Button';
import PageHero from '@/components/PageHero/PageHero';
import SectionHeader from '@/components/SectionHeader/SectionHeader';
import CtaBand from '@/components/CtaBand/CtaBand';
import { ProjectShowcase, ProjectList } from '@/components/ProjectShowcase/ProjectShowcase';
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

export default function Projetos() {
  return (
    <>
      <PageHero
        title="Nossos projetos"
        description="Cases que mostram o que acontece quando estratégia e design se encontram de verdade."
      >
        <Button href="/contato" variant="primary">Quero um projeto assim</Button>
      </PageHero>

      <section className={base.section}>
        <div className="container">
          <ProjectShowcase items={SHOWCASE} priorityFirst />
        </div>
      </section>

      <section className={`${base.section} ${base.surface}`}>
        <div className="container">
          <SectionHeader title="Mais projetos" description="Outros trabalhos reais, cada um com a sua página." />
          <ProjectList items={MORE} />
        </div>
      </section>

      <section className={base.section}>
        <div className="container">
          <SectionHeader
            eyebrow="Exercícios autorais"
            title="Conceitos, sem cliente"
            description="Projetos que fizemos por conta própria para praticar o ofício. Não são trabalhos entregues para clientes."
          />
          <ProjectList items={CONCEPTS} />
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
