'use client';

import { useState } from 'react';
import Card from '@/components/Card/Card';
import FilterBar from '@/components/FilterBar/FilterBar';
import styles from './page.module.css';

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

      <div className={styles.cardsGrid}>
        {filteredPosts.map((post) => (
          <Card
            key={post.slug}
            type="post"
            tag={toTitleCase(post.tag || "Artigo")}
            title={post.title}
            description={post.description}
            href={`/blog/${post.slug}`}
            image={post.image}
            date={post.date}
          />
        ))}

        {filteredPosts.length === 0 && (
          <p className={styles.empty}>Nenhum artigo encontrado nessa categoria.</p>
        )}
      </div>
    </>
  );
}
