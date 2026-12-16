import styles from '../case.module.css';
import Link from 'next/link';
import CaseOpening from '@/components/CaseOpening/CaseOpening';
import CtaBand from '@/components/CtaBand/CtaBand';
import BeforeAfter from '@/components/BeforeAfter/BeforeAfter';
import { OG } from '@/lib/og';

const IMG = '/cases/loren-metais/antes-depois';

const DESCRIPTION = 'Redesign completo de loja na Loja Integrada: o case da Loren Metais, fabricante de torneiras, barras de apoio e itens hospitalares, com tema novo e todas as URLs preservadas.';

export const metadata = {
  title: 'Case Loren Metais: redesign na Loja Integrada',
  description: DESCRIPTION,
  alternates: {
    canonical: 'https://lucerpy.com.br/projetos/loren-metais',
  },
  openGraph: {
    ...OG,
    title: 'Case Loren Metais | Lucerpy',
    description: DESCRIPTION,
    url: 'https://lucerpy.com.br/projetos/loren-metais',
    images: [
      {
        url: `https://lucerpy.com.br${IMG}/depois-inicio.jpg`,
        width: 1440,
        height: 900,
        alt: 'Case Loren Metais: nova loja na Loja Integrada',
      },
    ],
  },
};

const COMPARISONS = [
  {
    slug: 'inicio',
    label: 'Página inicial',
    title: 'Menos ruído no topo, mais caminho para comprar',
    text: "Uma faixa única resume a proposta e os lançamentos aparecem logo abaixo do banner.",
  },
  {
    slug: 'torneiras',
    label: 'Categoria',
    title: 'O texto de SEO continua lá, mas os produtos vêm primeiro',
    text: "O texto de SEO ficou recolhido em “Ler mais” e as subcategorias levam ao modelo certo.",
  },
  {
    slug: 'produto',
    label: 'Página de produto',
    title: 'Página de produto pensada para quem compra e para quem cota',
    text: "Preço, parcelamento, quantidade, compra em destaque e frete na própria página.",
  },
  {
    slug: 'buscar',
    label: 'Busca',
    title: 'Busca que separa o que se compra no site do que é sob cotação',
    text: "Filtro por disponibilidade e por preço, com o botão certo para cada caso.",
  },
  {
    slug: 'obras',
    label: 'Obras finalizadas',
    title: 'Obras finalizadas com números que geram confiança',
    text: "Hero com os números da empresa e cards por segmento.",
  },
  {
    slug: '404',
    label: 'Página de erro',
    title: 'Até a página de erro foi redesenhada',
    text: "A página 404 mantém busca e menu e oferece newsletter e rodapé completo.",
  },
];

const MOBILE = [
  { slug: 'inicio', label: 'Página inicial' },
  { slug: 'torneiras', label: 'Categoria' },
  { slug: 'produto', label: 'Página de produto' },
];

export default function LorenMetais() {
  return (
    <article className={styles.caseArticle}>
      <CaseOpening
        title="Loren Metais"
        desktop={{ alt: 'Loren Metais: páginas da loja nova', width: 1440, stack: ['inicio', 'torneiras', 'produto', 'buscar', 'obras'].map((s) => ({ src: `${IMG}/depois-${s}.jpg`, width: 1440, height: 900 })) }}
        mobile={{ alt: 'Loren Metais: páginas da loja nova no celular', width: 390, stack: ['inicio', 'torneiras', 'produto'].map((s) => ({ src: `${IMG}/depois-${s}-mobile.jpg`, width: 390, height: 844 })) }}
      />

      <section className={styles.intro}>
        <div className="container">
          <p className={styles.meta}>E-commerce, Loja Integrada, redesign</p>
          <p className={styles.heroDescription}>
            A Loren Metais vende direto da fábrica torneiras, barras de apoio, itens hospitalares e dispensers para todo o Brasil. A loja já rodava na Loja Integrada e funcionava, mas o visual estava datado e poluído. Refizemos o tema por completo, do cabeçalho à página de erro, sem trocar de plataforma e sem mexer em nenhuma URL, preservando catálogo, pedidos e o histórico de SEO da loja.
          </p>
          <div className={styles.metricsRow}>
            <div className={styles.metric}>
              <strong>20 páginas</strong>
              <span>Redesenhadas no desktop e no celular</span>
            </div>
            <div className={styles.metric}>
              <strong>100%</strong>
              <span>Das URLs preservadas</span>
            </div>
            <div className={styles.metric}>
              <strong>Loja Integrada</strong>
              <span>Mesma plataforma, tema novo</span>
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
                    alt={`Loren Metais, ${item.label.toLowerCase()}`}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className={styles.mobileSection}>
        <div className="container">
          <div className={styles.galleryHeader}>
            <h2>No celular também</h2>
            <p>Cada página também foi redesenhada para a tela pequena.</p>
          </div>
          <div className={styles.mobileGrid}>
            {MOBILE.map((item) => (
              <div key={item.slug} className={styles.mobileItem}>
                <BeforeAfter
                  before={`${IMG}/antes-${item.slug}-mobile.jpg`}
                  after={`${IMG}/depois-${item.slug}-mobile.jpg`}
                  alt={`Loren Metais no celular, ${item.label.toLowerCase()}`}
                  width={390}
                  height={844}
                  sizes="(max-width: 768px) 360px, 320px"
                />
                <p>{item.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CtaBand
        title="Sua loja na Loja Integrada também merece um tema à altura?"
        description="Redesenhamos lojas virtuais sem trocar de plataforma e sem tirar a operação do ar."
        primary={{ href: '/contato', label: 'Falar com a equipe' }}
      />
    </article>
  );
}
