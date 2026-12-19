import styles from './page.module.css';
import base from '../internas.module.css';
import Button from '@/components/Button/Button';
import SectionHeader from '@/components/SectionHeader/SectionHeader';
import Stat from '@/components/Stat/Stat';
import Lit from '@/components/Lit/Lit';
import ChamadaFinal from '@/components/ChamadaFinal/ChamadaFinal';
import { Plus } from 'lucide-react';
import { faqs, faqJsonLd } from '../faq-data';
import Image from 'next/image';
import Servicos3 from '@/components/Home/Servicos';
import Construidos from '@/components/Home/Construidos';
import { OG } from '@/lib/og';

// Os textos, agrupados nos quatro blocos. Nome do projeto só onde o case comprova o serviço.
const SERVICES = [
  {
    bloco: 'UX/UI Design',
    title: 'UX/UI Design',
    description: 'Interfaces que convertem. Criamos experiências intuitivas e bonitas que guiam seus usuários até a ação desejada com elegância.',
    project: 'Conceito Metais',
    href: '/projetos/conceito-metais',
  },
  {
    bloco: 'Desenvolvimento Web',
    title: 'Sites & Landing Pages',
    description: 'Do portfólio institucional à landing de alta conversão. Rápidos, responsivos e otimizados para SEO desde o primeiro deploy.',
    project: 'NK3IT',
    href: '/projetos/nk3it',
  },
  {
    bloco: 'Desenvolvimento Web',
    title: 'Integrações',
    description: 'Conectamos seu site a qualquer plataforma: CRM, ERP, APIs de pagamento, e-mail marketing e ferramentas customizadas.',
  },
  {
    bloco: 'Automações & CRMs',
    title: 'Automações',
    description: 'Chatbot de atendimento no WhatsApp com IA, integrações e fluxos automatizados que reduzem o trabalho repetitivo da sua equipe.',
    project: 'Eduardo Serpa',
    href: '/projetos/eduardo-serpa',
  },
  {
    bloco: 'UX/UI Design',
    title: 'Consultoria Digital',
    description: 'Não sabe por onde começar? Mapeamos o melhor caminho para o seu digital com estratégia clara e orientada a resultado.',
  },
  {
    bloco: 'Desenvolvimento Web',
    title: 'Manutenção & Suporte',
    description: 'Planos de suporte contínuo para manter tudo sempre atualizado e funcionando com excelência e segurança.',
  },
  {
    bloco: 'Análise de Dados',
    title: 'Isso acontece aí?',
    description: 'Planilha em que ninguém confia, relatório montado à mão toda segunda, prazo que vence sem ninguém ver.',
  },
  {
    bloco: 'Análise de Dados',
    title: 'O que você passa a ter',
    description: 'Tudo num painel só, aviso antes do prazo e o relatório certo chegando pronto para cada gestor. Se falta dado, o envio espera.',
  },
  {
    bloco: 'Análise de Dados',
    title: 'O que a gente faz',
    description: 'Juntamos sistemas, planilhas e bancos de dados, conferimos a qualidade e montamos o painel, com dados pessoais mascarados. Por trás, Power BI, Python e Power Automate.',
  },
  {
    bloco: 'Análise de Dados',
    title: 'Perguntas que o painel responde',
    perguntas: ['Quais documentos vencem este mês?', 'Quem faltou hoje?', 'Que fornecedor mais atrasa?'],
  },
  {
    bloco: 'Análise de Dados',
    title: 'E as automações?',
    description: 'Automações & CRMs cuida da conversa com o cliente. Aqui o assunto é a informação de dentro da empresa.',
  },
];

export const metadata = {
  title: 'Serviços',
  description: 'Conheça nossas soluções digitais: UX/UI, sites, landing pages, integrações, automações e análise de dados.',
  alternates: {
    canonical: 'https://lucerpy.com.br/servicos',
  },
  openGraph: {
    ...OG,
    title: 'Serviços | Lucerpy',
    description: 'Conheça nossas soluções digitais: UX/UI, sites, landing pages, integrações, automações e análise de dados.',
    url: 'https://lucerpy.com.br/servicos',
  },
};

export default function Servicos() {
  return (
    <>
      <section className={styles.opening}>
        <div className={`container ${styles.openingGrid}`}>
          <div>
            <h1 className={styles.heroTitle}>Soluções digitais que entregam resultado</h1>
            <p className={styles.heroLead}>UX/UI, sites, landing pages, integrações, automações e análise de dados construídos com estratégia e cuidado para o seu negócio.</p>
            <div className={styles.heroActions}>
              <Button href="/contato" variant="primary">Fale conosco</Button>
              <Button href="/projetos" variant="secondary">Ver projetos</Button>
            </div>
          </div>
          <div className={styles.heroShots}>
            <Image src="/cases/nk3it/tela1.jpg" alt="Site da NK3IT" width={800} height={500} sizes="(max-width: 991px) 90vw, 40vw" priority />
            <Image src="/cases/guialms/guialms-home.jpg" alt="Portal GuiaLMS" width={800} height={500} sizes="(max-width: 991px) 90vw, 40vw" priority />
          </div>
        </div>
      </section>

      <Servicos3 completo={SERVICES} />

      <Construidos />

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

      <section id="perguntas" className={base.section}>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
        />
        <div className="container">
          <div className={styles.faqLayout}>
            <div className={styles.faqIntro}>
              <h2>Perguntas frequentes</h2>
              <p>Tudo o que você precisa saber antes de iniciar seu projeto com a gente.</p>
            </div>
            <div className={styles.faqList}>
              {faqs.map((faq) => (
                <details key={faq.question} className={styles.faqItem}>
                  <summary className={styles.faqQuestion}>
                    <h3>{faq.question}</h3>
                    <Plus size={20} className={styles.faqIcon} aria-hidden="true" />
                  </summary>
                  <p className={styles.faqAnswer}>{faq.answer}</p>
                </details>
              ))}
            </div>
          </div>
        </div>
      </section>

      <ChamadaFinal frase="Seu site vende ou só existe?" />
    </>
  );
}
