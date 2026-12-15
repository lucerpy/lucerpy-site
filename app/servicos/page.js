import styles from './page.module.css';
import Card from '@/components/Card/Card';
import Button from '@/components/Button/Button';
import PageHero from '@/components/PageHero/PageHero';
import SectionHeader from '@/components/SectionHeader/SectionHeader';
import Stat from '@/components/Stat/Stat';
import Lit from '@/components/Lit/Lit';
import CtaBand from '@/components/CtaBand/CtaBand';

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
        eyebrow="O que fazemos"
        title={<>Soluções digitais que entregam <span className="text-primary">resultado</span></>}
        description="UX/UI, sites, landing pages, integrações e automações construídos com estratégia e cuidado para o seu negócio."
      >
        <Button href="/contato" variant="primary">Fale conosco</Button>
        <Button href="/projetos" variant="secondary">Ver projetos</Button>
      </PageHero>

      <section className="section-padding">
        <div className="container">
          <SectionHeader
            eyebrow="Especialidades"
            title="O que fazemos"
            description="Seis especialidades que cobrem tudo que o seu digital precisa — do design ao lançamento."
          />
          <div className={styles.cardsGrid}>
            <Card type="service" number="01" title="UX/UI Design" description="Interfaces que convertem. Criamos experiências intuitivas e bonitas que guiam seus usuários até a ação desejada com elegância." />
            <Card type="service" number="02" title="Sites & Landing Pages" description="Do portfólio institucional à landing de alta conversão. Rápidos, responsivos e otimizados para SEO desde o primeiro deploy." />
            <Card type="service" number="03" title="Integrações" description="Conectamos seu site a qualquer plataforma: CRM, ERP, APIs de pagamento, e-mail marketing e ferramentas customizadas." />
            <Card type="service" number="04" title="Automações" description="Chatbot de atendimento no WhatsApp com IA, integrações e fluxos automatizados que economizam horas da sua equipe todo mês sem aumentar headcount." />
            <Card type="service" number="05" title="Consultoria Digital" description="Não sabe por onde começar? Mapeamos o melhor caminho para o seu digital com estratégia clara e orientada a resultado." />
            <Card type="service" number="06" title="Manutenção & Suporte" description="Planos de suporte contínuo para manter tudo sempre atualizado e funcionando com excelência e segurança." />
          </div>
        </div>
      </section>

      <section className={`section-padding ${styles.surface}`}>
        <div className="container">
          <SectionHeader
            eyebrow="Processo"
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

      <section className="section-padding">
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
        primary={{ href: '/contato', label: 'Falar com a Lucerpy →' }}
      />
    </>
  );
}
