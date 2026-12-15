import Button from '@/components/Button/Button';
import PageHero from '@/components/PageHero/PageHero';
import CtaBand from '@/components/CtaBand/CtaBand';
import ProjectsSection from './ProjectsSection';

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
        eyebrow="Portfólio"
        title={<>Nossos <span className="text-primary">projetos</span></>}
        description="Cases que mostram o que acontece quando estratégia e design se encontram de verdade."
      >
        <Button href="/contato" variant="primary">Quero um projeto assim →</Button>
      </PageHero>

      <section className="section-padding">
        <div className="container">
          <ProjectsSection />
        </div>
      </section>

      <CtaBand
        title="Quer fazer parte desse portfólio?"
        description="Vamos criar algo incrível juntos — o próximo case pode ser o seu."
        primary={{ href: '/contato', label: 'Iniciar projeto →' }}
      />
    </>
  );
}
