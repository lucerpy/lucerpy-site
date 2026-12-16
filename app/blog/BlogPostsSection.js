'use client';

import { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import FilterBar from '@/components/FilterBar/FilterBar';
import styles from './page.module.css';

// foto em pé: o computador fica abaixo do meio
const POSICAO = { '/blog/shopify-checklist-nao-vende.jpg': 'center 70%' };

function toTitleCase(tag) {
  // siglas (SEO, IA) ficam em maiúsculas
  if (tag.length <= 3) return tag.toUpperCase();
  return tag.charAt(0).toUpperCase() + tag.slice(1).toLowerCase();
}

export default function BlogPostsSection({ posts }) {
  const tags = ['Todos', ...Array.from(new Set(posts.map((post) => post.tag?.toUpperCase()).filter(Boolean)))];
  const [activeTag, setActiveTag] = useState('Todos');

  const filteredPosts = activeTag === 'Todos'
    ? posts
    : posts.filter((post) => post.tag?.toUpperCase() === activeTag);

  return (
    <>
      <FilterBar
        label="Filtrar artigos"
        options={tags.map((tag) => ({ value: tag, label: tag === 'Todos' ? 'Todos' : toTitleCase(tag) }))}
        value={activeTag}
        onChange={setActiveTag}
      />

      {/* grade de três colunas; só o primeiro tem destaque */}
      <ul className={styles.list}>
        {filteredPosts.map((post, i) => (
          <li key={post.slug}>
            <Link href={`/blog/${post.slug}`} className={styles.post}>
              {post.image && (
                <div className={styles.cover}>
                  <Image src={post.image} alt="" fill sizes={i === 0 ? '(max-width: 991px) 100vw, 60vw' : '(max-width: 767px) 100vw, (max-width: 991px) 50vw, 33vw'} priority={i === 0} style={{ objectPosition: POSICAO[post.image] || (post.image.startsWith('/cases/') ? 'top' : 'center') }} />
                </div>
              )}
              <div>
              <p className={styles.postMeta}>
                {toTitleCase(post.tag || 'Artigo')}, {new Date(post.date).toLocaleDateString('pt-BR', { timeZone: 'UTC' })}
              </p>
              <h2 className={styles.postTitle}>{post.title}</h2>
              <p className={styles.postText}>{post.description}</p>
              </div>
            </Link>
          </li>
        ))}
      </ul>

      {filteredPosts.length === 0 && (
        <p className={styles.empty}>Nenhum artigo encontrado nessa categoria.</p>
      )}
    </>
  );
}
