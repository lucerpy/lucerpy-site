import Link from 'next/link';
import NewsletterForm from '@/app/blog/NewsletterForm';
import { buildWhatsAppUrl } from '@/lib/whatsapp';
import styles from './Rodape.module.css';

// Um rodapé só, igual em todas as páginas: links, contato e novidades em cima; a logo gigante fecha a página.
// O aria-label="Lucerpy" é usado pela chamada final (BolaCobre): não mudar.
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
        <nav aria-label="Rodapé">
          <p className={styles.titulo}>Páginas</p>
          <ul className={styles.lista}>
            {PAGINAS.map((l) => (
              <li key={l.href}>
                <Link href={l.href} scroll={false} className={styles.link}>{l.label}</Link>
              </li>
            ))}
          </ul>
        </nav>

        <div>
          <p className={styles.titulo}>Contato</p>
          <ul className={styles.lista}>
            {CONTATO.map((l) => (
              <li key={l.label}>
                <a href={l.href} className={styles.link} {...(l.externo ? { target: '_blank', rel: 'noopener noreferrer' } : {})}>
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div className={styles.news}>
          <p className={styles.titulo}>Receba novidades</p>
          <NewsletterForm />
        </div>
      </div>

      <p className={`container ${styles.copy}`}>
        © {new Date().getFullYear()} Lucerpy Digital. Todos os direitos reservados. Agência digital em Indaiatuba, atendendo Campinas e região.{' '}
        <Link href="/privacidade" scroll={false} className={styles.legal}>Política de Privacidade</Link>
      </p>

      <div className="container">
        <Link href="/" scroll={false} className={styles.marca} aria-label="Lucerpy, voltar ao início">
          {/* a logo com as curvas da fonte Baloo 2 (OFL), conferida contra o oficial; caixa justa */}
          <img src="/logo/marca-deitada-rodape.svg" alt="" width={2091} height={484} loading="lazy" />
        </Link>
      </div>
    </footer>
  );
}
