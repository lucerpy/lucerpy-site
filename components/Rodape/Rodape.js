import Link from 'next/link';
import Image from 'next/image';
import NewsletterForm from '@/app/blog/NewsletterForm';
import { buildWhatsAppUrl } from '@/lib/whatsapp';
import styles from './Rodape.module.css';

// Rodapé curto, em grafite: logo pequena, navegação, contato e novidades em colunas.
const PAGINAS = [
  { label: 'Home', href: '/' },
  { label: 'Serviços', href: '/servicos' },
  { label: 'Projetos', href: '/projetos' },
  { label: 'Quem somos', href: '/quem-somos' },
  { label: 'Blog', href: '/blog' },
];

const CONTATO = [
  { label: 'lucerpy@lucerpy.com.br', href: 'mailto:lucerpy@lucerpy.com.br' },
  { label: '+55 19 93629-6268', href: buildWhatsAppUrl(), externo: true },
  { label: '@lucerpy.agencia', href: 'https://www.instagram.com/lucerpy.agencia/', externo: true },
];

export default function Rodape() {
  return (
    <footer className={styles.rodape} aria-label="Lucerpy">
      <div className={`container ${styles.linha}`}>
        <Link href="/" scroll={false} className={styles.marca}>
          <Image src="/logo/lucerpy-wordmark-white-lime-dot-transparent.webp" alt="Lucerpy" width={179} height={52} />
        </Link>

        <nav aria-label="Rodapé" className={styles.bloco}>
          <ul className={styles.lista}>
            {PAGINAS.map((l) => (
              <li key={l.href}>
                <Link href={l.href} scroll={false} className={styles.link}>{l.label}</Link>
              </li>
            ))}
          </ul>
        </nav>

        <ul className={`${styles.lista} ${styles.contato} ${styles.bloco}`} aria-label="Contato">
          {CONTATO.map((l) => (
            <li key={l.label}>
              <a
                href={l.href}
                className={styles.link}
                {...(l.externo ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
              >
                {l.label}
              </a>
            </li>
          ))}
        </ul>

        <div className={`${styles.news} ${styles.bloco}`}>
          <p className={styles.titulo}>Receba novidades</p>
          <NewsletterForm />
        </div>
      </div>

      <p className={`container ${styles.copy}`}>
        © {new Date().getFullYear()} Lucerpy Digital. Todos os direitos reservados. Agência digital em Indaiatuba, atendendo Campinas e região.{' '}
        <Link href="/privacidade" scroll={false} className={styles.legal}>Política de Privacidade</Link>
      </p>

    </footer>
  );
}
