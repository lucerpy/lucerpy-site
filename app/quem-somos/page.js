import styles from './page.module.css';
import Button from '@/components/Button/Button';
import Card from '@/components/Card/Card';
import Image from 'next/image';
import Link from 'next/link';
import PageHero from '@/components/PageHero/PageHero';
import SectionHeader from '@/components/SectionHeader/SectionHeader';
import Stat from '@/components/Stat/Stat';
import Lit from '@/components/Lit/Lit';
import CtaBand from '@/components/CtaBand/CtaBand';
import BentoGrid from '@/components/BentoGrid/BentoGrid';

// Telas reais dos projetos (as fotos de banco bento-*.jpg saíram)
const BENTO_IMAGES = [
  '/cases/cavent/tela1.jpeg',
  '/cases/nk3it/tela1.jpg',
  '/cases/torqx/torqx-top.jpg',
  '/cases/guialms/guialms-home.jpg',
  '/cases/inventario/tela1.jpg',
  '/cases/eduardo-serpa/hero.jpeg',
  '/cases/weaver/tela1.jpg',
];

export const metadata = {
  title: 'Quem Somos',
  description: 'Uma equipe movida por resultados reais. Conheça a Lucerpy, agência digital sediada em Indaiatuba que atende Campinas e região.',
  alternates: {
    canonical: 'https://lucerpy.com.br/quem-somos',
  },
  openGraph: {
    title: 'Quem Somos | Lucerpy',
    description: 'Uma equipe movida por resultados reais. Conheça a Lucerpy, agência digital sediada em Indaiatuba que atende Campinas e região.',
    url: 'https://lucerpy.com.br/quem-somos',
  },
};

export default function QuemSomos() {
  return (
    <>
      <PageHero
        eyebrow="Nossa história"
        title={<>Nascemos para <span className="text-primary">fazer diferente</span></>}
        description="Uma agência que une estratégia, design e tecnologia para transformar negócios em experiências memoráveis."
      />

      <section className="section-padding">
        <div className="container">
          <div className={styles.aboutSolo}>
            <SectionHeader eyebrow="Quem somos" title="Uma equipe movida por resultados reais" />
            <div className={styles.aboutText}>
              <p>A Lucerpy nasceu da convicção de que o digital pode ser mais humano, estratégico e eficaz. Não acreditamos em fórmulas prontas.</p>
              <p>Cada projeto começa com escuta ativa: entendemos o negócio, o público e os objetivos antes de criar qualquer pixel ou linha de código.</p>
              <p>O resultado é um produto digital que não só parece bonito — mas que converte visitantes em clientes e ideias em receita concreta.</p>
              <p>No e-commerce, somos especialistas em implementação de lojas virtuais: criamos lojas do zero, migramos de plataforma sem perder SEO e redesenhamos lojas que já vendem, em <Link href="/projetos/conceito-metais">Shopify</Link> e <Link href="/projetos/loren-metais">Loja Integrada</Link>.</p>
              <p>Somos sediados em Indaiatuba (SP) e atendemos empresas de Campinas e região — 100% remoto, o que significa reunião por chamada de vídeo e nenhum tempo perdido em deslocamento, mas com a mesma proximidade de quem entende o negócio de perto.</p>
            </div>
            <Button href="/projetos" variant="primary">Ver nosso portfólio →</Button>
          </div>
        </div>
      </section>

      <section className={`section-padding ${styles.flushTop}`}>
        <div className="container">
          <BentoGrid images={BENTO_IMAGES} />
        </div>
      </section>

      <section className={`section-padding ${styles.surface}`}>
        <div className="container">
          <SectionHeader eyebrow="Nosso time" title="Quem faz acontecer" />

          <div className={styles.teamGrid}>
            <div className={styles.teamCard}>
              <div className={styles.teamPhotoWrap}>
                <Image
                  src="/team/eduardo-serpa-v2.png"
                  alt="Eduardo Serpa"
                  width={320}
                  height={320}
                  className={styles.teamPhoto}
                />
              </div>
              <h3 className={styles.teamName}>Eduardo Serpa</h3>
              <p className={styles.teamRole}>Especialista em e-commerce e lojas virtuais</p>
              <p className={styles.teamBio}>Mais de cinco anos dedicados ao e-commerce, implantando, migrando e redesenhando lojas virtuais em Shopify e Loja Integrada. Cuida da loja de ponta a ponta: escolha da plataforma, migração sem perder SEO, tema sob medida, catálogo, página de produto, checkout, frete e meios de pagamento, sempre com foco em UX/UI e conversão. Na Shopify, já projetou painéis administrativos completos dentro do Shopify Admin; na Loja Integrada, refaz o tema inteiro sem mudar uma URL nem tirar a loja do ar.</p>
              <ul className={styles.teamStack}>
                <li>Shopify</li>
                <li>Loja Integrada</li>
                <li>E-commerce</li>
                <li>UI/UX</li>
                <li>Figma</li>
                <li>React</li>
                <li>TypeScript</li>
                <li>Node.js</li>
                <li>GraphQL</li>
                <li>SEO</li>
              </ul>
            </div>
            <div className={styles.teamCard}>
              <div className={styles.teamPhotoWrap}>
                <Image
                  src="/team/lucas-pereira.png"
                  alt="Lucas Pereira"
                  width={320}
                  height={320}
                  className={styles.teamPhoto}
                />
              </div>
              <h3 className={styles.teamName}>Lucas Pereira</h3>
              <p className={styles.teamRole}>Especialista em automação e dados</p>
              <p className={styles.teamBio}>Automação de processos com n8n e Python, aplicando IA a fluxos reais de dados. Cursando MBA em AI, Data Science e Big Data pela PUCRS.</p>
              <ul className={styles.teamStack}>
                <li>Python</li>
                <li>n8n</li>
                <li>SQL</li>
                <li>Power BI</li>
                <li>IA Generativa</li>
                <li>FastAPI</li>
                <li>PostgreSQL</li>
                <li>JavaScript</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section className="section-padding">
        <div className="container">
          <SectionHeader eyebrow="O que nos guia" title="Nossos valores" />
          <div className={styles.cardsGrid}>
            <Card
              type="service"
              title="Resultado"
              description="Não entregamos apenas design bonito. Entregamos impacto mensurável — mais leads, mais vendas, mais crescimento real para o seu negócio."
            />
            <Card
              type="service"
              title="Transparência"
              description="Sem bla-bla-bla. Comunicação direta, prazos claros e relatórios que você realmente entenda e consiga usar para tomar decisões."
            />
            <Card
              type="service"
              title="Parceria"
              description="Não somos fornecedores. Somos parceiros. O sucesso do seu projeto é tão importante para nós quanto para você — do início ao fim."
            />
          </div>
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

      <section className="section-padding">
        <div className="container">
          <SectionHeader
            eyebrow="Missão"
            title="Fazer o digital trabalhar para você"
            description="Acreditamos que toda empresa, independente do tamanho, merece um digital bem feito — estratégico, bonito e que converte. Esse é o nosso propósito."
          />
          <div className={styles.missionButtons}>
            <Button href="/contato" variant="primary">Falar com a equipe →</Button>
            <Button href="/projetos" variant="secondary">Ver projetos</Button>
          </div>
        </div>
      </section>

      <CtaBand
        title="Vamos trabalhar juntos?"
        description="Agora que você já conhece a equipe, conta pra gente o que você precisa. A primeira conversa é por nossa conta."
        primary={{ href: '/contato', label: 'Agendar conversa →' }}
      />
    </>
  );
}
