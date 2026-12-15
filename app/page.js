import styles from './page.module.css';
import ProjectShowcase from '@/components/ProjectShowcase/ProjectShowcase';
import { SHOWCASE } from '@/app/projetos/projects-data';
import Link from 'next/link';
import Image from 'next/image';
import { Plus } from 'lucide-react';
import base from './internas.module.css';
import Button from '@/components/Button/Button';
import FarolHero from '@/components/FarolHero/FarolHero';
import SectionHeader from '@/components/SectionHeader/SectionHeader';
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


const SERVICES = [
  {
    title: 'UX/UI Design',
    description: 'Interfaces que convertem. Criamos experiências intuitivas e bonitas que guiam seus usuários até a ação desejada com elegância.',
  },
  {
    title: 'Desenvolvimento Web',
    description: 'Sites institucionais, landing pages e aplicações web construídos com performance real e código limpo.',
  },
  {
    title: 'Automações & CRMs',
    description: 'Chatbots de atendimento no WhatsApp com IA, integrações com CRM e fluxos que conectam suas ferramentas de vendas para você não perder nenhum lead.',
  },
];

export default function Home() {
  const latestPosts = getSortedPostsData().slice(0, 3);

  return (
    <>
      <FarolHero />

      <section className={styles.logos} aria-label="Tecnologias que usamos">
        <LogoMarquee />
      </section>

      <section className={base.section}>
        <div className="container">
          <SectionHeader
            title="Projetos em destaque"
            action={{ href: '/projetos', label: 'Ver todos', ariaLabel: 'Ver todos os projetos' }}
          />
          <ProjectShowcase items={SHOWCASE.slice(0, 3)} layout="split" />
        </div>
      </section>

      <section className={base.section}>
        <div className="container">
          <SectionHeader
            title="Tudo que o seu digital precisa"
            description="Da primeira linha de código à automação mais avançada, unimos tecnologia de ponta e visão de negócio para transformar complexidade em resultado simples e mensurável."
            action={{ href: '/servicos', label: 'Ver todos os serviços' }}
          />
          <ul className={styles.services}>
            {SERVICES.map((svc) => (
              <li key={svc.title}>
                <Lit as="div" className={styles.service}>
                  <Link href="/servicos" className={styles.serviceLink}>
                    <span className={styles.serviceName}>{svc.title}</span>
                    <span className={styles.serviceDesc}>{svc.description}</span>
                  </Link>
                </Lit>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className={base.section}>
        <div className="container">
          <div className={styles.about}>
            <h2>Estratégia e execução no mesmo lugar</h2>
            <div className={styles.aboutText}>
              <p>Não somos uma agência tradicional que só entrega telas bonitas. Somos parceiros de tecnologia e crescimento.</p>
              <p>Unimos design focado em conversão, desenvolvimento de alta performance e automações inteligentes para fazer seu negócio crescer de verdade.</p>
              <Button href="/quem-somos" variant="secondary">Conheça nossa história</Button>
            </div>
          </div>
        </div>
      </section>

      <section className={base.section}>
        <div className="container">
          <SectionHeader
            title="Últimos artigos"
            action={{ href: '/blog', label: 'Ver todos', ariaLabel: 'Ver todos os artigos do blog' }}
          />
          <ul className={styles.posts}>
            {latestPosts.map((post) => (
              <li key={post.slug}>
                <Link href={`/blog/${post.slug}`} className={styles.post}>
                  <span className={styles.postThumb}>
                    {post.image && (
                      <Image src={post.image} alt="" width={320} height={200} sizes="(max-width: 768px) 120px, 240px" loading="eager" className={styles.postImg} />
                    )}
                  </span>
                  <span className={styles.postText}>
                    <span className={styles.postTitle}>{post.title}</span>
                    <span className={styles.postDesc}>{post.description}</span>
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className={base.section}>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
        />
        <div className="container">
          <div className={styles.faqLayout}>
            <div className={styles.faqIntro}>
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
        primary={{ href: '/contato', label: 'Falar com a Lucerpy' }}
        secondary={{ href: '/projetos', label: 'Ver portfólio' }}
      />
    </>
  );
}
