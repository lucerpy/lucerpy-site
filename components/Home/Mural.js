import Image from 'next/image';
import Link from 'next/link';
import styles from './Mural.module.css';

// Mural de marcas entre fios, de ponta a ponta, em uma cor só. No mouse e no foco a célula enche de lima
// e mostra nome e trabalho. A última casa não é marca: é o convite, em lima, que leva ao contato.
const c = (slug, nome, tipo, logo = `/logos/clientes/${slug}.png`, largura = 600, altura = 200) =>
  ({ href: `/projetos/${slug}`, nome, tipo, logo, largura, altura });

const MARCAS = [
  c('margifica', 'Margifica', 'Produto próprio', '/logos/margifica.svg', 597, 139),
  c('conceito-metais', 'Conceito Metais', 'E-commerce, Shopify', undefined, 403, 110),
  c('loren-metais', 'Loren Metais', 'E-commerce, Loja Integrada', '/logos/clientes/loren-metais.svg', 611, 139),
  c('cavent-engenharia', 'Cavent Engenharia', 'Site institucional', undefined, 192, 184),
  c('nk3it', 'NK3IT', 'Site institucional', '/logos/clientes/nk3it.svg', 571, 279),
  c('torqx', 'Torqx', 'E-commerce, Shopify', undefined, 405, 111),
  c('guialms', 'GuiaLMS', 'Site institucional e de conteúdo', undefined, 514, 88),
  { href: '/contato', nome: 'Seu projeto aqui', tipo: 'Fale com a gente', logo: null },
];

export default function Mural() {
  return (
    <>
      <ul className={styles.mural}>
        {MARCAS.map((m) => (
          <li key={m.href}>
            <Link href={m.href} className={styles.celula} data-fundo-lima="" aria-label={`${m.nome}: ${m.tipo}`}>
              {m.logo
                ? <Image src={m.logo} alt="" width={m.largura} height={m.altura} unoptimized={m.logo.endsWith('.svg')} sizes="(max-width: 899px) 45vw, 22vw" className={styles.logo} />
                : <span className={`${styles.texto} ${m.href === '/contato' ? styles.convite : ''}`}>{m.nome}</span>}
              <span className={styles.legenda}><strong>{m.nome}</strong> {m.tipo}</span>
            </Link>
          </li>
        ))}
      </ul>
      <Link href="/projetos" className={styles.todos}>Ver os projetos</Link>
    </>
  );
}
