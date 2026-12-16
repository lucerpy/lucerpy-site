import Image from 'next/image';
import Link from 'next/link';
import styles from './CaseOpening.module.css';

// Abertura de case: a tela do cliente na janela inteira, rolando sozinha;
// poucas palavras enormes entram por cima.
// src: captura da página inteira (alta); title: nome (h1); words: 1 a 2 linhas curtas.
export default function CaseOpening({ src, alt, width, height, title, words = [], backHref = '/projetos', backLabel = 'Voltar para projetos' }) {
  return (
    <section className={styles.opening}>
      <div className={styles.scroller} aria-hidden="true">
        <Image
          src={src}
          alt=""
          width={width}
          height={height}
          sizes="100vw"
          quality={70}
          priority
          className={styles.shot}
        />
      </div>
      <div className={styles.scrim} aria-hidden="true" />
      <div className={`container ${styles.content}`}>
        <Link href={backHref} className={styles.back}>{backLabel}</Link>
        <h1 className={styles.title}>
          <span className={styles.word} style={{ '--i': 0 }}>{title}</span>
        </h1>
        {words.map((w, i) => (
          <p key={w} className={`${styles.word} ${styles.sub}`} style={{ '--i': i + 1 }}>{w}</p>
        ))}
        <span className="sr-only">{alt}</span>
      </div>
    </section>
  );
}
