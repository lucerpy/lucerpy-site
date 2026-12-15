import Image from 'next/image';
import Link from 'next/link';
import styles from './page.module.css';
import base from '../internas.module.css';
import Button from '@/components/Button/Button';
import Card from '@/components/Card/Card';
import SectionHeader from '@/components/SectionHeader/SectionHeader';
import CtaBand from '@/components/CtaBand/CtaBand';

// Telas reais dos projetos, em tamanho que não borra
const SCREENS = [
  { src: '/cases/cavent/tela1.jpeg', alt: 'Cavent Engenharia: página inicial' },
  { src: '/cases/nk3it/tela1.jpg', alt: 'NK3IT: página inicial' },
  { src: '/cases/torqx/torqx-top.jpg', alt: 'Torqx: página inicial' },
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
      <section className={styles.opening}>
        <div className={`container ${base.wide}`}>
          <h1 className={styles.title}>Nascemos para fazer diferente</h1>
          <p className={styles.lead}>Uma agência que une estratégia, design e tecnologia para transformar negócios em experiências memoráveis.</p>

          <div className={styles.team}>
            <article className={styles.member}>
              <div className={styles.photo}>
                <Image src="/team/eduardo-serpa-v2.png" alt="Eduardo Serpa" width={928} height={928} sizes="(max-width: 992px) 100vw, 50vw" priority className={styles.photoImg} />
              </div>
              <h2 className={styles.teamName}>Eduardo Serpa</h2>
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
            </article>
            <article className={styles.member}>
              <div className={styles.photo}>
                <Image src="/team/lucas-pereira.png" alt="Lucas Pereira" width={800} height={800} sizes="(max-width: 992px) 100vw, 50vw" priority className={styles.photoImg} />
              </div>
              <h2 className={styles.teamName}>Lucas Pereira</h2>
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
            </article>
          </div>
        </div>
      </section>

      <section className={`${base.section} ${base.surface}`}>
        <div className="container">
          <div className={styles.aboutSolo}>
            <SectionHeader title="Uma equipe movida por resultados reais" />
            <div className={styles.aboutText}>
              <p>A Lucerpy nasceu da convicção de que o digital pode ser mais humano, estratégico e eficaz. Não acreditamos em fórmulas prontas.</p>
              <p>Cada projeto começa com escuta ativa: entendemos o negócio, o público e os objetivos antes de criar qualquer pixel ou linha de código.</p>
              <p>O resultado é um produto digital que não só parece bonito — mas que converte visitantes em clientes e ideias em receita concreta.</p>
              <p>No e-commerce, somos especialistas em implementação de lojas virtuais: criamos lojas do zero, migramos de plataforma sem perder SEO e redesenhamos lojas que já vendem, em <Link href="/projetos/conceito-metais">Shopify</Link> e <Link href="/projetos/loren-metais">Loja Integrada</Link>.</p>
              <p>Somos sediados em Indaiatuba (SP) e atendemos empresas de Campinas e região — 100% remoto, o que significa reunião por chamada de vídeo e nenhum tempo perdido em deslocamento, mas com a mesma proximidade de quem entende o negócio de perto.</p>
            </div>
            <Button href="/projetos" variant="primary">Ver nosso portfólio</Button>
          </div>
        </div>
      </section>

      <section className={base.section}>
        <div className={`container ${base.wide}`}>
          <div className={styles.screens}>
            {SCREENS.map((s) => (
              <div key={s.src} className={styles.screen}>
                <Image src={s.src} alt={s.alt} width={1200} height={750} sizes="(max-width: 768px) 100vw, 33vw" className={styles.screenImg} />
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className={base.section}>
        <div className="container">
          <SectionHeader title="Nossos valores" />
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

      <section className={`${base.section} ${base.surface}`}>
        <div className="container">
          <SectionHeader
            title="Fazer o digital trabalhar para você"
            description="Acreditamos que toda empresa, independente do tamanho, merece um digital bem feito — estratégico, bonito e que converte. Esse é o nosso propósito."
          />
          <div className={styles.missionButtons}>
            <Button href="/contato" variant="primary">Falar com a equipe</Button>
            <Button href="/projetos" variant="secondary">Ver projetos</Button>
          </div>
        </div>
      </section>

      <CtaBand
        title="Vamos trabalhar juntos?"
        description="Agora que você já conhece a equipe, conta pra gente o que você precisa. A primeira conversa é por nossa conta."
        primary={{ href: '/contato', label: 'Agendar conversa' }}
      />
    </>
  );
}
