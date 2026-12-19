import { getPostData, getSortedPostsData } from '@/lib/blog';
import styles from './post.module.css';
import Link from 'next/link';
import Image from 'next/image';
import ShareButtons from './ShareButtons';
import Indice from '@/app/Indice';
import { OG } from '@/lib/og';
import ChamadaFinal from '@/components/ChamadaFinal/ChamadaFinal';

const AUTHOR = {
  name: 'Eduardo Serpa',
  photo: '/team/eduardo-serpa-v2.png',
};

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const postData = await getPostData(slug);
  
  if (!postData) {
    return { title: 'Post não encontrado' };
  }

  const postUrl = `https://lucerpy.com.br/blog/${slug}`;

  // título curto só para a aba e o Google; a marca entra quando cabe em 60
  const curto = postData.seoTitle || postData.title;

  return {
    title: curto.length + ' | Lucerpy'.length > 60 ? { absolute: curto } : curto,
    description: postData.description,
    alternates: {
      canonical: postUrl,
    },
    openGraph: {
      ...OG,
      title: postData.title,
      description: postData.description,
      url: postUrl,
      type: 'article',
      publishedTime: postData.date,
      authors: ['Lucerpy Digital'],
      images: postData.image ? [{ url: postData.image, alt: postData.title }] : [],
    },
    twitter: {
      card: 'summary_large_image',
      title: postData.title,
      description: postData.description,
      images: postData.image ? [postData.image] : [],
    },
  };
}

export async function generateStaticParams() {
  const posts = getSortedPostsData();
  return posts.map((post) => ({
    slug: post.slug,
  }));
}

// SEO e IA ficam em maiúsculas; o resto em texto normal
function formatTag(tag) {
  if (tag.length <= 3) return tag.toUpperCase();
  return tag.charAt(0).toUpperCase() + tag.slice(1).toLowerCase();
}

export default async function Post({ params }) {
  const { slug } = await params;
  const postData = await getPostData(slug);

  if (!postData) {
    return (
      <div className={`container ${styles.notFound}`}>
        <h1>Post não encontrado</h1>
        <Link href="/blog" className={styles.backLink}>← Voltar para o blog</Link>
      </div>
    );
  }

  const recentPosts = getSortedPostsData()
    .filter((post) => post.slug !== slug)
    .slice(0, 4);

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    "headline": postData.title,
    "description": postData.description,
    "datePublished": postData.date,
    "image": postData.image ? [`https://lucerpy.com.br${postData.image}`] : undefined,
    "dateModified": postData.updated || postData.date,
    "author": {
      "@type": "Person",
      "name": AUTHOR.name,
      "url": "https://lucerpy.com.br/quem-somos"
    },
    "publisher": {
      "@type": "Organization",
      "name": "Lucerpy Digital",
      "logo": {
        "@type": "ImageObject",
        "url": "https://lucerpy.com.br/favicon.ico"
      }
    },
    "mainEntityOfPage": {
      "@type": "WebPage",
      "@id": `https://lucerpy.com.br/blog/${slug}`
    }
  };

  return (
    <>
    <article className={styles.article}>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <div className={`container ${styles.layout}`}>
        <div className={styles.main}>
      <header className={styles.header}>
          <h1 className={styles.title}>{postData.title}</h1>
          <div className={styles.crumbs}>
            <Link href="/blog" className={styles.backLink}>Voltar para o blog</Link>
            <p className={styles.meta}>{formatTag(postData.tag || 'Artigo')}</p>
          </div>
          <p className={styles.description}>{postData.description}</p>
          <div className={styles.authorRow}>
            <Image src={AUTHOR.photo} alt={AUTHOR.name} width={40} height={40} className={styles.authorAvatar} />
            <div>
              <div className={styles.authorName}>{AUTHOR.name}</div>
              <div className={styles.meta}>
                Publicado em {new Date(postData.date).toLocaleDateString('pt-BR', { timeZone: 'UTC' })}
                {postData.updated && (
                  <> · Atualizado em {postData.updated.slice(0, 10).split('-').reverse().join('/')}</>
                )}
              </div>
            </div>
          </div>
          <ShareButtons title={postData.title} url={`https://lucerpy.com.br/blog/${slug}`} />
      </header>

      {postData.image && (
        <div className={`${styles.cover} ${styles.coverWrap}`}>
          <Image
            src={postData.image}
            alt={postData.title}
            width={1200}
            height={800}
            priority
            sizes="(max-width: 1199px) 100vw, 1200px"
            className={styles.coverImg}
          />
        </div>
      )}

          <div className={styles.content} data-indice="artigo" dangerouslySetInnerHTML={{ __html: postData.contentHtml }} />
        </div>

        <aside className={styles.side}>
          <Indice key={slug} alvo="artigo" />
          {recentPosts.length > 0 && (
            <nav className={styles.more} aria-label="Outros artigos">
              <h2 className={styles.moreTitle}>Leia também</h2>
              <ul className={styles.moreList}>
                {recentPosts.map((post) => (
                  <li key={post.slug}>
                    <Link href={`/blog/${post.slug}`} className={styles.moreItem}>
                      {post.image && <Image src={post.image} alt="" width={96} height={64} sizes="96px" />}
                      <span>{post.title}</span>
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          )}
        </aside>
      </div>
    </article>
    <ChamadaFinal frase="Chega de ler. Vamos fazer." />
    </>
  );
}
