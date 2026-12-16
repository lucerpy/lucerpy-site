import Link from 'next/link';
import Image from 'next/image';
import NewsletterForm from '@/app/blog/NewsletterForm';
import { buildWhatsAppUrl } from '@/lib/whatsapp';
import styles from './Rodape.module.css';

// Rodapé = o chão do estúdio: uma linha só (links, contato, e-mail) e a palavra Lucerpy.
// enorme, cortada pela borda de baixo. Sem faixa cinza.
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

      <div className={`container ${styles.chao}`} aria-hidden="true">
        <Image
          src="/logo/palavra-palavra.webp"
          alt=""
          width={2096}
          height={485}
          sizes="100vw"
          className={styles.palavra}
        />
      </div>
    </footer>
  );
}
