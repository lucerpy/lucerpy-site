import styles from './page.module.css';
import Button from '@/components/Button/Button';
import PageHero from '@/components/PageHero/PageHero';
import SectionHeader from '@/components/SectionHeader/SectionHeader';
import Lit from '@/components/Lit/Lit';
import BlogPostsSection from './BlogPostsSection';
import NewsletterForm from './NewsletterForm';
import { getSortedPostsData } from '@/lib/blog';

export const metadata = {
  title: 'Blog',
  description: 'Conteúdo que realmente agrega: design, tecnologia e estratégia digital.',
  alternates: {
    canonical: 'https://lucerpy.com.br/blog',
  },
  openGraph: {
    title: 'Blog | Lucerpy',
    description: 'Conteúdo que realmente agrega: design, tecnologia e estratégia digital.',
    url: 'https://lucerpy.com.br/blog',
  },
};

export default function Blog() {
  const posts = getSortedPostsData();

  return (
    <>
      <PageHero
        eyebrow="Blog Lucerpy"
        title={<>Conteúdo que <span className="text-primary">realmente agrega</span></>}
        description="Design, tecnologia e estratégia digital para quem quer crescer no ambiente online."
      >
        <Button href="#newsletter" variant="primary">Receber novidades</Button>
        <Button href="#artigos" variant="secondary">Ver todos</Button>
      </PageHero>

      <section className="section-padding" id="artigos">
        <div className="container">
          {posts.length === 0 ? (
            <p className={styles.empty}>Nenhum artigo publicado ainda.</p>
          ) : (
            <BlogPostsSection posts={posts} />
          )}
        </div>
      </section>

      <section className={`section-padding ${styles.surface}`} id="newsletter">
        <div className="container">
          <Lit className={styles.newsletterBand}>
            <SectionHeader
              eyebrow="Newsletter"
              title="Quer receber conteúdo toda semana?"
              description="Assine a newsletter e receba insights exclusivos sobre design e digital."
            />
            <NewsletterForm />
          </Lit>
        </div>
      </section>
    </>
  );
}
