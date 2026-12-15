import styles from './page.module.css';
import { Search, Compass, MessageCircle, Plus } from 'lucide-react';
import Button from '@/components/Button/Button';
import Card from '@/components/Card/Card';
import FarolHero from '@/components/FarolHero/FarolHero';
import SectionHeader from '@/components/SectionHeader/SectionHeader';
import Eyebrow from '@/components/Eyebrow/Eyebrow';
import Stat from '@/components/Stat/Stat';
import Lit from '@/components/Lit/Lit';
import CtaBand from '@/components/CtaBand/CtaBand';
import { LogoMarquee } from '@/components/originkit/ui/hero-22/logo-marquee';
import '@/components/originkit/hero-22.css';
import { getSortedPostsData } from '@/lib/blog';

const faqs = [
  {
    question: "Quanto tempo leva para desenvolver um site ou landing page?",
    answer: "O prazo médio varia de 2 a 4 semanas para landing pages de alta conversão e de 4 a 8 semanas para sites institucionais completos, dependendo do escopo e das integrações necessárias."
  },
  {
    question: "Por que escolher a Lucerpy em vez de plataformas como Wix ou WordPress?",
    answer: "Desenvolvemos aplicações com tecnologia moderna e código limpo. Isso garante carregamento instantâneo, segurança nativa, otimização SEO avançada e controle total sobre o design sem dependência de plugins pesados."
  },
  {
    question: "Vocês realizam integrações com CRMs e sistemas de vendas?",
    answer: "Sim! Conectamos seu site a qualquer plataforma: RD Station, HubSpot, Pipedrive, WhatsApp Webhooks, gateways de pagamento e sistemas internos customizados."
  },
  {
    question: "Vocês fazem chatbot de atendimento no WhatsApp com IA?",
    answer: "Sim! Implementamos automação de atendimento no WhatsApp — do menu de triagem simples ao chatbot com IA integrado ao seu CRM — para responder o cliente na hora sem perder o toque humano nos casos que precisam de atenção real."
  },
  {
    question: "Como funciona a primeira conversa de diagnóstico?",
    answer: "A primeira reunião é 100% gratuita. Analisamos os objetivos do seu negócio, identificamos gargalos de conversão no seu digital e apresentamos um plano de ação claro com prazos e investimento transparente."
  }
];

const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  "mainEntity": faqs.map(faq => ({
    "@type": "Question",
    "name": faq.question,
    "acceptedAnswer": {
      "@type": "Answer",
      "text": faq.answer
    }
  }))
};


export default function Home() {
  const latestPosts = getSortedPostsData().slice(0, 3);

  return (
    <>
      <FarolHero />

      <section className={styles.logos} aria-label="Tecnologias que usamos">
        <LogoMarquee />
      </section>

      <section className={`section-padding bg-mesh ${styles.fadeBottom}`}>
        <div className="container">
          <SectionHeader
            eyebrow="O que fazemos"
            title="Tudo que o seu digital precisa"
            description="Da primeira linha de código à automação mais avançada, unimos tecnologia de ponta e visão de negócio para transformar complexidade em resultado simples e mensurável."
            action={{ href: '/servicos', label: 'Ver todos os serviços →' }}
          />
          <Lit className={styles.beamRow}>
            <div className={styles.cardsGrid}>
              <Card
                type="service"
                number="01"
                icon={<Compass size={24} />}
                tag="Guiar"
                title="UX/UI Design"
                description="Interfaces que convertem. Criamos experiências intuitivas e bonitas que guiam seus usuários até a ação desejada com elegância."
              />
              <Card
                type="service"
                number="02"
                icon={<Search size={24} />}
                tag="Ser encontrado"
                title="Desenvolvimento Web"
                description="Sites institucionais, landing pages e aplicações web construídos com performance real e código limpo."
              />
              <Card
                type="service"
                number="03"
                icon={<MessageCircle size={24} />}
                tag="Converter"
                title="Automações & CRMs"
                description="Chatbots de atendimento no WhatsApp com IA, integrações com CRM e fluxos que conectam suas ferramentas de vendas para você não perder nenhum lead."
              />
            </div>
          </Lit>
        </div>
      </section>

      <section className={`section-padding ${styles.surface}`}>
        <div className="container">
          <SectionHeader
            eyebrow="Portfólio"
            title="Projetos em destaque"
            action={{ href: '/projetos', label: 'Ver todos →', ariaLabel: 'Ver todos os projetos' }}
          />
          <div className={styles.cardsGrid}>
            <Card
              type="project"
              tag="DESTAQUE"
              title="Cavent Engenharia"
              description="Redesign completo do site institucional focado em conversão de leads B2B. Resultado: +180% em contatos qualificados."
              image="/cases/cavent/tela1.jpeg"
              imagePlaceholder="linear-gradient(45deg, #0f172a, #1e293b)"
              href="/projetos/cavent-engenharia"
              metrics={[
                { value: '+180%', label: 'leads qualificados' },
                { value: '3x', label: 'mais rápido' }
              ]}
            />
            <Card
              type="project"
              tag="DESTAQUE"
              title="Inventário de TI"
              description="Exercício autoral: dashboard para controle de ativos de TI em tempo real, com gestão de colaboradores, kits de boas-vindas e devoluções."
              image="/cases/inventario-ti.jpg"
              imagePlaceholder="linear-gradient(45deg, #1e3a8a, #0f172a)"
              href="/projetos/inventario-ti"
              metrics={[
                { value: '6', label: 'módulos integrados' },
                { value: '100%', label: 'responsivo' }
              ]}
            />
            <Card
              type="project"
              tag="DESTAQUE"
              title="Conceito Metais"
              description="Migração de WordPress para Shopify com nova identidade visual, para loja de acessibilidade, torneiras e itens hospitalares com a linha NBR 9050 em destaque."
              image="/cases/conceito-metais/antes-depois/depois-inicio.jpg"
              imagePlaceholder="linear-gradient(45deg, #3A2A0A, #0C0D11)"
              href="/projetos/conceito-metais"
              metrics={[
                { value: 'Shopify', label: 'migração completa' },
                { value: '27', label: 'páginas redesenhadas' }
              ]}
            />
          </div>
        </div>
      </section>

      <section className="section-padding">
        <div className="container">
          <Lit className={styles.aboutPanel}>
            <div className={styles.aboutContent}>
              <Eyebrow>Sobre a Lucerpy</Eyebrow>
              <h2>Estratégia e execução no mesmo lugar</h2>
              <div className={styles.aboutText}>
                <p>Não somos uma agência tradicional que só entrega telas bonitas. Somos parceiros de tecnologia e crescimento.</p>
                <p>Unimos design focado em conversão, desenvolvimento de alta performance e automações inteligentes para fazer seu negócio crescer de verdade.</p>
              </div>
              <Button href="/quem-somos" variant="primary">Conheça nossa história →</Button>
            </div>
            <div className={styles.statsGrid}>
              <Stat value="Rápido" label="Performance otimizada, sem código inchado" />
              <Stat value="Atual" label="Design moderno, sem templates genéricos" />
              <Stat value="Limpo" label="Código enxuto, organizado e fácil de evoluir" />
              <Stat value="SEO" label="Otimizado desde a primeira linha de código" />
            </div>
          </Lit>
        </div>
      </section>

      <section className={`section-padding ${styles.surface}`}>
        <div className="container">
          <SectionHeader
            eyebrow="Blog"
            title="Últimos artigos"
            action={{ href: '/blog', label: 'Ver todos →', ariaLabel: 'Ver todos os artigos do blog' }}
          />
          <div className={styles.cardsGrid}>
            {latestPosts.map((post) => (
              <Card
                key={post.slug}
                type="post"
                tag={post.tag || "ARTIGO"}
                title={post.title}
                description={post.description}
                href={`/blog/${post.slug}`}
                image={post.image}
                imagePlaceholder={post.gradient || "linear-gradient(45deg, #16181F, #0C0D11)"}
              />
            ))}
          </div>
        </div>
      </section>

      <section className="section-padding">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
        />
        <div className="container">
          <div className={styles.faqLayout}>
            <div className={styles.faqIntro}>
              <Eyebrow>Dúvidas frequentes</Eyebrow>
              <h2>Perguntas Frequentes</h2>
              <p>Tudo o que você precisa saber antes de iniciar seu projeto com a gente.</p>
            </div>
            <div className={styles.faqList}>
              {faqs.map((faq, index) => (
                <details key={index} className={styles.faqItem}>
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

      <CtaBand
        title="Pronto para o próximo nível?"
        description="Vamos conversar sobre o seu projeto. A primeira call é por nossa conta."
        primary={{ href: '/contato', label: 'Falar com a Lucerpy →' }}
        secondary={{ href: '/projetos', label: 'Ver portfólio' }}
      />
    </>
  );
}
