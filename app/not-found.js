import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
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

const ATALHOS = [
  ['/servicos', 'Serviços', 'UX/UI, sites, landing pages, integrações e automações'],
  ['/projetos', 'Projetos', 'Cases que mostram o que acontece quando estratégia e design se encontram de verdade'],
  ['/blog', 'Blog', 'Design, tecnologia e estratégia digital'],
];

export default function NotFound() {
  return (
    <main className={`container ${styles.page}`}>
      <div className={styles.message}>
      {/* o ponto da frase é a bola lima que caiu da logo */}
      <h1 className={styles.title} aria-label="Essa página saiu do ar.">
        Essa página saiu do&nbsp;<span className={styles.last}>ar<FallingDot className={styles.dot} /></span>
      </h1>
      <p className={styles.code}>Erro 404</p>
      <p className={styles.description}>
        O link pode estar errado ou a página pode ter sido movida. Vamos te levar de volta pro caminho certo.
      </p>
      <div className={styles.actions}>
        <Button href="/" variant="primary">Voltar para a home</Button>
        <Button href="/contato" variant="secondary">Falar com a gente</Button>
      </div>
      </div>

      <nav aria-label="Atalhos">
        <ul className={styles.shortcuts}>
          {ATALHOS.map(([href, nome, texto]) => (
            <li key={href}>
              <Link href={href}>
                <span><strong>{nome}</strong>{texto}</span>
                <ArrowRight aria-hidden="true" />
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </main>
  );
}
