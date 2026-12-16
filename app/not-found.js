import Button from '@/components/Button/Button';
import FallingDot from './FallingDot';
import styles from './not-found.module.css';

export const metadata = {
  title: 'Página não encontrada',
  alternates: { canonical: null }, // endereço que não existe não tem canônico
  robots: {
    index: false,
    follow: true,
  },
};

export default function NotFound() {
  return (
    <main className={`container ${styles.page}`}>
      <p className={styles.code}>Erro 404</p>
      {/* o ponto da frase é a bola lima que caiu da logo */}
      <h1 className={styles.title} aria-label="Essa página saiu do ar.">
        Essa página saiu do&nbsp;<span className={styles.last}>ar<FallingDot className={styles.dot} /></span>
      </h1>
      <p className={styles.description}>
        O link pode estar errado ou a página pode ter sido movida. Vamos te levar de volta pro caminho certo.
      </p>
      <div className={styles.actions}>
        <Button href="/" variant="primary">Voltar para a home</Button>
        <Button href="/contato" variant="secondary">Falar com a gente</Button>
      </div>
    </main>
  );
}
