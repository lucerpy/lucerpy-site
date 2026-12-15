import Image from 'next/image';
import Link from 'next/link';
import styles from './page.module.css';
import base from '../internas.module.css';
import Button from '@/components/Button/Button';
import PageHero from '@/components/PageHero/PageHero';
import SectionHeader from '@/components/SectionHeader/SectionHeader';
import CtaBand from '@/components/CtaBand/CtaBand';
import ScreenReveal from './ScreenReveal';
import { SHOWCASE, MORE, CONCEPTS } from './projects-data';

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

const LAYOUTS = ['overlay', 'split', 'stacked', 'wide'];

function Thumb({ item, href }) {
  const inner = (
    <>
      <span className={styles.thumb}>
        <Image src={item.image} alt="" width={240} height={150} sizes="240px" className={styles.thumbImg} />
      </span>
      <span className={styles.rowText}>
        <span className={base.meta}>{item.meta}</span>
        <span className={styles.rowTitle}>{item.title}</span>
        <span className={styles.rowDesc}>{item.description}</span>
      </span>
    </>
  );
  return href ? (
    <Link href={href} className={styles.row} aria-label={`${item.title}: ver o case`}>{inner}</Link>
  ) : (
    <div className={styles.row}>{inner}</div>
  );
}

export default function Projetos() {
  return (
    <>
      <PageHero
        title="Nossos projetos"
        description="Cases que mostram o que acontece quando estratégia e design se encontram de verdade."
      >
        <Button href="/contato" variant="primary">Quero um projeto assim</Button>
      </PageHero>

      <section className={base.section}>
        <div className={`container ${base.wide}`}>
          <div className={styles.showcase}>
            {SHOWCASE.map((p, i) => (
              <article key={p.slug} className={`${styles.feature} ${styles[LAYOUTS[i]]}`}>
                <div className={styles.featureMedia}>
                  <ScreenReveal src={p.image} alt={`${p.title}: página inicial`} priority={i === 0} />
                </div>
                <div className={styles.featureText}>
                  <span className={base.meta}>{p.meta}</span>
                  <h2 className={styles.featureTitle}>{p.title}</h2>
                  <p className={styles.featureDesc}>{p.description}</p>
                  <Button href={`/projetos/${p.slug}`} variant="secondary" aria-label={`Ver o case ${p.title}`}>Ver o case</Button>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className={`${base.section} ${base.surface}`}>
        <div className="container">
          <SectionHeader title="Mais projetos" description="Outros trabalhos reais, cada um com a sua página." />
          <div className={styles.list}>
            {MORE.map((p) => <Thumb key={p.slug} item={p} href={`/projetos/${p.slug}`} />)}
          </div>
        </div>
      </section>

      <section className={base.section}>
        <div className="container">
          <SectionHeader
            eyebrow="Exercícios autorais"
            title="Conceitos, sem cliente"
            description="Projetos que fizemos por conta própria para praticar o ofício. Não são trabalhos entregues para clientes."
          />
          <div className={styles.list}>
            {CONCEPTS.map((p) => <Thumb key={p.title} item={p} href={p.slug ? `/projetos/${p.slug}` : undefined} />)}
          </div>
        </div>
      </section>

      <CtaBand
        title="Quer fazer parte desse portfólio?"
        description="Vamos criar algo incrível juntos. O próximo case pode ser o seu."
        primary={{ href: '/contato', label: 'Iniciar projeto' }}
      />
    </>
  );
}
