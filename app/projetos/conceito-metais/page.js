import styles from '../case.module.css';
import Link from 'next/link';
import CaseOpening from '@/components/CaseOpening/CaseOpening';
import CtaBand from '@/components/CtaBand/CtaBand';
import { Fragment } from 'react';
import BeforeAfter from '@/components/BeforeAfter/BeforeAfter';
import { OG } from '@/lib/og';

const IMG = '/cases/conceito-metais/antes-depois';

const quebra = (url) => url.split(/(?<=.\/)/).map((parte, i) => <Fragment key={i}>{parte}<wbr /></Fragment>);

const DESCRIPTION = 'Migração de WordPress para Shopify com nova identidade visual: o case da Conceito Metais, loja de acessibilidade, torneiras e itens hospitalares com a linha NBR 9050 em destaque.';

export const metadata = {
  title: 'Case Conceito Metais: migração para Shopify',
  description: DESCRIPTION,
  alternates: {
    canonical: 'https://lucerpy.com.br/projetos/conceito-metais',
  },
  openGraph: {
    ...OG,
    title: 'Case Conceito Metais | Lucerpy',
    description: DESCRIPTION,
    url: 'https://lucerpy.com.br/projetos/conceito-metais',
    images: [
      {
        url: `https://lucerpy.com.br${IMG}/depois-inicio.jpg`,
        width: 1440,
        height: 900,
        alt: 'Case Conceito Metais: nova loja Shopify',
      },
    ],
  },
};

const COMPARISONS = [
  {
    slug: 'inicio',
    label: 'Página inicial',
    title: 'Uma primeira dobra que diz o que a loja vende',
    text: 'O banner fala com cada segmento e os produtos já aparecem na primeira rolagem.',
  },
  {
    slug: 'categoria',
    label: 'Categoria',
    title: 'Categoria que ajuda a decidir, não só a listar',
    text: 'Filtros por tipo e faixa de preço, e o texto de SEO recolhido em “Ler mais”.',
  },
  {
    slug: 'produto',
    label: 'Página de produto',
    title: 'Produto técnico com um caminho claro até a cotação',
    text: 'Código do produto, selo NBR 9050 e “Solicitar cotação” em destaque.',
  },
  {
    slug: 'obras',
    label: 'Obras entregues',
    title: 'Obras entregues viraram prova social filtrável',
    text: 'Obras entregues com filtro por segmento, para achar uma referência parecida.',
  },
  {
    slug: 'blog-post',
    label: 'Artigo do blog',
    title: 'Conteúdo técnico com cara de editorial',
    text: 'Os mesmos artigos, agora com capa, autor, data e posts recentes ao lado.',
  },
  {
    slug: 'quem-somos',
    label: 'Quem somos',
    title: 'Página institucional que reforça a confiança',
    text: 'Objetiva: o que a empresa faz, para quem vende e dois caminhos claros.',
  },
  {
    slug: 'carrinho',
    label: 'Carrinho',
    title: 'Até o carrinho vazio ajuda a vender',
    text: 'Até o carrinho vazio sugere categorias e produtos relacionados.',
  },
];

const URL_MAP = [
  ['/produtos/', '/collections/all'],
  ['/produtos/categoria-produto/acessibilidade/', '/collections/acessibilidade'],
  ['/produtos/hospitalar/barra-de-apoio/barra-de-apoio-para-banheiro-em-inox-304-reta-60cm/', '/products/barra-apoio-inox-304-reta-60cm-1042'],
  ['/blog/barra-de-apoio-um-guia-completo/', '/blogs/novidades/barra-apoio-guia-completo'],
  ['/politicas-de-troca-devolucao-e-reembolso/', '/policies/refund-policy'],
];

export default function ConceitoMetais() {
  return (
    <article className={styles.caseArticle}>
      <CaseOpening
        title="Conceito Metais"
        desktop={{ src: '/cases/conceito-metais/home-desktop.jpeg', alt: 'Conceito Metais: página inicial da loja nova', width: 1440, height: 5300, crop: 12 }}
        mobile={{ src: '/cases/conceito-metais/home-mobile.jpeg', alt: 'Conceito Metais: página inicial da loja nova no celular', width: 780, height: 4600 }}
      />

      <section className={styles.intro}>
        <div className="container">
          <p className={styles.meta}>E-commerce, Shopify, rebranding</p>
          <p className={styles.heroDescription}>
            A Conceito Metais vende produtos de acessibilidade, torneiras, itens hospitalares e dispensers para obras, clínicas, escolas e residências. A loja antiga rodava em WordPress, com visual datado e um catálogo difícil de navegar. Migramos tudo para a Shopify com uma nova identidade visual, redesenhamos cada página e mapeamos cada URL antiga para o novo endereço, para a loja não perder o que já tinha conquistado no Google.
          </p>
          <div className={styles.metricsRow}>
            <div className={styles.metric}>
              <strong>Shopify</strong>
              <span>Nova plataforma, saindo do WordPress</span>
            </div>
            <div className={styles.metric}>
              <strong>27 páginas</strong>
              <span>Redesenhadas e migradas</span>
            </div>
            <div className={styles.metric}>
              <strong>NBR 9050</strong>
              <span>Linha de acessibilidade em destaque</span>
            </div>
          </div>
        </div>
      </section>

      <section className={styles.gallerySection}>
        <div className="container">
          <div className={styles.galleryHeader}>
            <h2>Antes e depois</h2>
            <p className={styles.dragHint}>Arraste a bola lima para comparar</p>
          </div>

          <div className={styles.presentationGallery}>
            {COMPARISONS.map((item, index) => (
              <div key={item.slug} className={styles.presentationItem}>
                <div className={styles.itemInfo}>
                  <span className={styles.itemLabel}>{item.label}</span>
                  <h3>{item.title}</h3>
                  <p>{item.text}</p>
                </div>
                <div className={styles.compareWrap}>
                  <BeforeAfter
                    before={`${IMG}/antes-${item.slug}.jpg`}
                    after={`${IMG}/depois-${item.slug}.jpg`}
                    alt={`Conceito Metais, ${item.label.toLowerCase()}`}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className={styles.migrationSection}>
        <div className="container">
          <div className={styles.galleryHeader}>
            <h2>Migração sem jogar fora o SEO</h2>
            <p>Trocar de plataforma muda o formato de todas as URLs. Cada página da loja antiga (produtos, categorias, artigos e políticas) foi mapeada para o equivalente na Shopify. Alguns exemplos:</p>
          </div>
          <ul className={styles.migrationList}>
            {URL_MAP.map(([from, to]) => (
              <li key={from} className={styles.migrationRow}>
                <span className={styles.migrationOld}>{quebra(from)}</span>
                <span className={styles.migrationArrow} aria-hidden="true">→</span>
                <span className={styles.migrationNew}>{quebra(to)}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <CtaBand
        title="Sua loja também precisa de uma nova plataforma?"
        description="Migramos e-commerces para a Shopify com design sob medida, sem perder o tráfego que você já conquistou."
        primary={{ href: '/contato', label: 'Falar com a equipe' }}
      />
    </article>
  );
}
