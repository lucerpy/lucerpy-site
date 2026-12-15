import Image from 'next/image';
import Lit from '@/components/Lit/Lit';
import styles from './ScreenReveal.module.css';

// A luz revela a tela real do projeto: ao entrar na tela o feixe sobe e a captura
// sai do escuro. Sem JS ou com movimento reduzido a tela já aparece inteira.
export default function ScreenReveal({ src, alt, priority = false }) {
  return (
    <Lit className={styles.reveal}>
      <div className={styles.frame}>
        <Image
          src={src}
          alt={alt}
          width={1200}
          height={750}
          sizes="(max-width: 1200px) 100vw, 1200px"
          priority={priority}
          className={styles.image}
        />
        <span className={styles.beam} aria-hidden="true" />
      </div>
    </Lit>
  );
}
