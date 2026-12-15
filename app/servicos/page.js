import Link from 'next/link';
import styles from './page.module.css';
import base from '../internas.module.css';
import Button from '@/components/Button/Button';
import PageHero from '@/components/PageHero/PageHero';
import SectionHeader from '@/components/SectionHeader/SectionHeader';
import Stat from '@/components/Stat/Stat';
import Lit from '@/components/Lit/Lit';
import CtaBand from '@/components/CtaBand/CtaBand';
import ScreenReveal from '../projetos/ScreenReveal';

// Cada serviço mostra uma tela real de um projeto que fez aquilo.
const SERVICES = [
  {
    title: 'UX/UI Design',
    description: 'Interfaces que convertem. Criamos experiências intuitivas e bonitas que guiam seus usuários até a ação desejada com elegância.',
    image: '/cases/conceito-metais/antes-depois/depois-inicio.jpg',
    project: 'Conceito Metais',
    href: '/projetos/conceito-metais',
  },
  {
    title: 'Sites & Landing Pages',
    description: 'Do portfólio institucional à landing de alta conversão. Rápidos, responsivos e otimizados para SEO desde o primeiro deploy.',
    image: '/cases/nk3it/tela1.jpg',
    project: 'NK3IT',
    href: '/projetos/nk3it',
  },
  {
    title: 'Integrações',
    description: 'Conectamos seu site a qualquer plataforma: CRM, ERP, APIs de pagamento, e-mail marketing e ferramentas customizadas.',
    image: '/cases/torqx/torqx-check.jpg',
    project: 'Torqx',
    href: '/projetos/torqx',
  },
  {
    title: 'Automações',
    description: 'Chatbot de atendimento no WhatsApp com IA, integrações e fluxos automatizados que economizam horas da sua equipe todo mês sem aumentar headcount.',
    image: '/cases/eduardo-serpa/automacoes.jpeg',
    project: 'Eduardo Serpa',
    href: '/projetos/eduardo-serpa',
  },
  {
    title: 'Consultoria Digital',
    description: 'Não sabe por onde começar? Mapeamos o melhor caminho para o seu digital com estratégia clara e orientada a resultado.',
    image: '/cases/loren-metais/antes-depois/depois-inicio.jpg',
    project: 'Loren Metais',
    href: '/projetos/loren-metais',
  },
  {
    title: 'Manutenção & Suporte',
    description: 'Planos de suporte contínuo para manter tudo sempre atualizado e funcionando com excelência e segurança.',
    image: '/cases/guialms/guialms-home.jpg',
    project: 'GuiaLMS',
    href: '/projetos/guialms',
  },
];

export const metadata = {
  title: 'Serviços',
  description: 'Conheça nossas soluções digitais: UX/UI, sites, landing pages, integrações e automações.',
  alternates: {
    canonical: 'https://lucerpy.com.br/servicos',
  },
  openGraph: {
    title: 'Serviços | Lucerpy',
    description: 'Conheça nossas soluções digitais: UX/UI, sites, landing pages, integrações e automações.',
    url: 'https://lucerpy.com.br/servicos',
  },
};

export default function Servicos() {
  return (
    <>
      <PageHero
        title="Soluções digitais que entregam resultado"
        description="UX/UI, sites, landing pages, integrações e automações construídos com estratégia e cuidado para o seu negócio."
      >
        <Button href="/contato" variant="primary">Fale conosco</Button>
        <Button href="/projetos" variant="secondary">Ver projetos</Button>
      </PageHero>

      <section className={base.section}>
        <div className={`container ${base.wide}`}>
          {SERVICES.map((svc, i) => (
            <article key={svc.title} className={`${styles.band} ${i % 2 ? styles.flip : ''}`}>
              <div className={styles.bandText}>
                <h2 className={styles.bandTitle}>{svc.title}</h2>
                <p className={styles.bandDesc}>{svc.description}</p>
                <p className={styles.bandCaption}>
                  <span className={base.meta}>Em projeto</span>
                  <Link href={svc.href} className={styles.bandLink}>{svc.project}</Link>
                </p>
              </div>
              <div className={styles.bandMedia}>
                <ScreenReveal src={svc.image} alt={`${svc.project}: tela do projeto`} priority={i === 0} />
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className={`${base.section} ${base.surface}`}>
        <div className="container">
          <SectionHeader
            title="Como trabalhamos"
            description="Um processo claro do briefing à entrega, com você presente em cada etapa decisiva."
          />
          <Lit as="ol" className={styles.processGrid}>
            <li className={styles.processStep}>
              <span className={styles.processNumber}>01</span>
              <h3>Briefing</h3>
              <p>Entendemos seus objetivos e público antes de criar qualquer coisa.</p>
            </li>
            <li className={styles.processStep}>
              <span className={styles.processNumber}>02</span>
              <h3>Estratégia</h3>
              <p>Definimos o melhor caminho com base em dados e boas práticas.</p>
            </li>
            <li className={styles.processStep}>
              <span className={styles.processNumber}>03</span>
              <h3>Design</h3>
              <p>Protótipos validados com você antes de qualquer linha de código.</p>
            </li>
            <li className={styles.processStep}>
              <span className={styles.processNumber}>04</span>
              <h3>Desenvolvimento</h3>
              <p>Código moderno, performático e com atenção extrema aos detalhes.</p>
            </li>
            <li className={styles.processStep}>
              <span className={styles.processNumber}>05</span>
              <h3>Entrega</h3>
              <p>Lançamos juntos e continuamos disponíveis para evolução contínua.</p>
            </li>
          </Lit>
        </div>
      </section>

      <section className={base.section}>
        <div className="container">
          <Lit className={styles.statsGrid}>
            <Stat value="Rápido" label="Performance otimizada, sem código inchado" />
            <Stat value="Atual" label="Design moderno, sem templates genéricos" />
            <Stat value="Limpo" label="Código enxuto, organizado e fácil de evoluir" />
            <Stat value="SEO" label="Otimizado desde a primeira linha de código" />
          </Lit>
        </div>
      </section>

      <CtaBand
        title="Pronto para escolher o serviço certo?"
        description="Vamos conversar sobre o seu projeto e encontrar, entre as seis frentes acima, a que faz sentido agora."
        primary={{ href: '/contato', label: 'Falar com a Lucerpy' }}
      />
    </>
  );
}
