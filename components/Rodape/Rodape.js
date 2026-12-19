'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import Button from '@/components/Button/Button';
import Image from 'next/image';
import NewsletterForm from '@/app/blog/NewsletterForm';
import { buildWhatsAppUrl } from '@/lib/whatsapp';
import styles from './Rodape.module.css';

// Rodapé em grafite: logo, navegação, contato e novidades em colunas.
// No Início ele abre com o convite e o e-mail em tamanho de título (direção Locomotive; internas esperam o ok).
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
  const grande = usePathname() === '/';
  return (
    <footer className={styles.rodape} aria-label="Lucerpy">
      {grande && (
        <div className={`container ${styles.convite}`}>
          <div className={styles.chamar}>
            <div>
              <h2>Vamos conversar?</h2>
              <p>A primeira reunião é por nossa conta.</p>
            </div>
            <Button href="/contato" variant="primary">Falar com a Lucerpy</Button>
          </div>
          <a href="mailto:lucerpy@lucerpy.com.br" className={styles.email}>lucerpy@lucerpy.com.br</a>
        </div>
      )}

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
          {/* no Início o e-mail já está grande em cima */}
          {CONTATO.filter((l) => !grande || !l.href.startsWith('mailto:')).map((l) => (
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
