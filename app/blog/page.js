import styles from './page.module.css';
import base from '../internas.module.css';
import Button from '@/components/Button/Button';
import ChamadaFinal from '@/components/ChamadaFinal/ChamadaFinal';
import BlogPostsSection from './BlogPostsSection';
import { getSortedPostsData } from '@/lib/blog';
import { OG } from '@/lib/og';

export const metadata = {
  title: 'Blog',
  description: 'Conteúdo que realmente agrega: design, tecnologia e estratégia digital.',
  alternates: {
    canonical: 'https://lucerpy.com.br/blog',
  },
  openGraph: {
    ...OG,
    title: 'Blog | Lucerpy',
    description: 'Conteúdo que realmente agrega: design, tecnologia e estratégia digital.',
    url: 'https://lucerpy.com.br/blog',
  },
};

export default function Blog() {
  const posts = getSortedPostsData();

  return (
    <>
      <section className={styles.opening}>
        <div className="container">
          <h1 className={styles.title}>Conteúdo que realmente agrega</h1>
          <p className={styles.lead}>Design, tecnologia e estratégia digital para quem quer crescer no ambiente online.</p>
          <div className={styles.actions}>
            <Button href="/contato" variant="primary">Falar com a equipe</Button>
            <Button href="#artigos" variant="secondary">Ver todos</Button>
          </div>
        </div>
      </section>

      <section className={`${base.section} ${styles.articles}`} id="artigos">
        <div className="container">
          {posts.length === 0 ? (
            <p className={styles.empty}>Nenhum artigo publicado ainda.</p>
          ) : (
            <BlogPostsSection posts={posts} />
          )}
        </div>
      </section>

      <ChamadaFinal frase="Chega de ler. Vamos fazer." />
    </>
  );
}
