'use client';

import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import Button from '../Button/Button';
import Logo from '../Logo/Logo';
import { CLIENTES } from '../Home/mosaico-data';
import { SERVICOS } from '../Home/servicos-data';
import { buildWhatsAppUrl } from '@/lib/whatsapp';
import styles from './Navbar.module.css';

// Cabeçalho do site: no computador os links ficam à vista, e Serviços e Projetos abrem um painel
// largo com os itens reais e a captura do item sob o mouse ou o foco. No celular, menu de tela inteira.
const PAINEIS = [
  {
    id: 'servicos', label: 'Serviços', href: '/servicos', todos: 'Ver todos os serviços',
    itens: SERVICOS.map((s) => ({ nome: s.nome, sub: s.linha, href: '/servicos', imagem: s.imagem })),
  },
  {
    id: 'projetos', label: 'Projetos', href: '/projetos', todos: 'Ver todos os projetos',
    itens: CLIENTES.map((c) => ({ nome: c.nome, sub: c.tipo, href: c.href, imagem: c.tela })),
  },
];
const SIMPLES = [
  { href: '/quem-somos', label: 'Quem somos' },
  { href: '/blog', label: 'Blog' },
];
const CONTATOS = [
  { label: 'lucerpy@lucerpy.com.br', href: 'mailto:lucerpy@lucerpy.com.br' },
  { label: '+55 19 93629-6268', href: buildWhatsAppUrl() },
  { label: '@lucerpy.agencia', href: 'https://www.instagram.com/lucerpy.agencia/' },
];

export default function Navbar() {
  const [painel, setPainel] = useState(null); // 'servicos' | 'projetos' | null
  const [item, setItem] = useState(0);
  const [aberto, setAberto] = useState(false); // menu do celular
  const [rolou, setRolou] = useState(false);
  const pathname = usePathname();
  const [rota, setRota] = useState(pathname);
  const ponteiro = useRef('');
  const botao = useRef(null);
  const menu = useRef(null);

  // Trocou de página: fecha tudo
  if (rota !== pathname) {
    setRota(pathname);
    setPainel(null);
    setAberto(false);
  }

  useEffect(() => {
    const onScroll = () => setRolou(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Esc fecha e devolve o foco a quem abriu; o menu do celular trava a rolagem
  useEffect(() => {
    if (!aberto && !painel) return;
    const anterior = document.documentElement.style.overflow;
    if (aberto) {
      document.documentElement.style.overflow = 'hidden';
      menu.current?.querySelector('a')?.focus();
    }
    const onKey = (e) => {
      if (e.key !== 'Escape') return;
      if (aberto) botao.current?.focus();
      else document.getElementById(`abre-${painel}`)?.focus();
      setAberto(false);
      setPainel(null);
    };
    window.addEventListener('keydown', onKey);
    // toque ou clique fora do cabeçalho fecha o painel (no iPhone o botão não ganha foco, então o blur não basta)
    const fora = (e) => { if (!e.target.closest('header')) setPainel(null); };
    document.addEventListener('pointerdown', fora);
    return () => {
      document.documentElement.style.overflow = anterior;
      window.removeEventListener('keydown', onKey);
      document.removeEventListener('pointerdown', fora);
    };
  }, [aberto, painel]);

  const abrir = (id) => {
    if (id !== painel) setItem(0);
    setPainel(id);
  };
  const atual = PAINEIS.find((p) => p.id === painel);

  // O painel vem depois do menu no HTML: o Tab entra nele a partir do botão que o abriu e sai para o link seguinte
  const tabNoPainel = (e) => {
    if (e.key !== 'Tab' || !painel) return;
    const abre = document.getElementById(`abre-${painel}`);
    const links = [...e.currentTarget.querySelectorAll('#painel-cabecalho a')];
    let destino = null;
    if (!e.shiftKey && e.target === abre) destino = links[0];
    else if (e.shiftKey && e.target === links[0]) destino = abre;
    else if (!e.shiftKey && e.target === links.at(-1)) destino = abre.nextElementSibling;
    if (!destino) return;
    e.preventDefault();
    if (e.target === links.at(-1)) setPainel(null);
    destino.focus();
  };

  return (
    <header
      className={`${styles.header} ${rolou ? styles.encolhido : ''}`}
      style={{ viewTransitionName: 'site-header' }}
      // só quem abriu passando o mouse fecha ao sair: no toque, o cursor parado em outro ponto fechava o painel
      onMouseLeave={() => { if (ponteiro.current === 'mouse') setPainel(null); }}
      onKeyDown={tabNoPainel}
      onBlur={(e) => { if (!e.currentTarget.contains(e.relatedTarget)) setPainel(null); }}
    >
      <div className={`container ${styles.barra}`}>
        <div className={styles.brand}>
          <Logo />
        </div>

        <nav className={styles.links} aria-label="Principal">
          {PAINEIS.map((p) => (
            <button
              key={p.id}
              id={`abre-${p.id}`}
              type="button"
              className={styles.link}
              aria-expanded={painel === p.id}
              aria-controls="painel-cabecalho"
              onPointerEnter={(e) => { if (e.pointerType === 'mouse') { ponteiro.current = 'mouse'; abrir(p.id); } }}
              onPointerDown={(e) => { ponteiro.current = e.pointerType; }}
              onClick={(e) => {
                // mouse já abriu ao passar: o clique mantém. Toque e teclado abrem e fecham.
                if (painel === p.id && (e.detail === 0 || ponteiro.current !== 'mouse')) setPainel(null);
                else abrir(p.id);
              }}
            >
              {p.label}
              <span className={styles.seta} aria-hidden="true" />
            </button>
          ))}
          {SIMPLES.map((l) => (
            <Link key={l.href} href={l.href} className={styles.link} onPointerEnter={() => setPainel(null)} onFocus={() => setPainel(null)}>
              {l.label}
            </Link>
          ))}
        </nav>

        <div className={styles.acoes}>
          <Button href="/contato" variant="primary" className={styles.contato}>Fale conosco</Button>
          <button
            ref={botao}
            type="button"
            className={styles.menu}
            onClick={() => setAberto((v) => !v)}
            aria-expanded={aberto}
            aria-controls="menu-cheio"
          >
            <span>{aberto ? 'Fechar' : 'Menu'}</span>
            <span className={`${styles.icone} ${aberto ? styles.iconeAberto : ''}`} aria-hidden="true" />
          </button>
        </div>
      </div>

      <div id="painel-cabecalho" className={styles.largo} hidden={!atual}>
        {atual && (
          <div className={`container ${styles.largoGrade}`}>
            <div>
              <ul className={`${styles.itens} ${atual.itens.length > 4 ? styles.duas : ''}`}>
                {atual.itens.map((x, i) => (
                  <li key={x.nome}>
                    <Link
                      href={x.href}
                      className={styles.item}
                      data-ativo={i === item || undefined}
                      onMouseEnter={() => setItem(i)}
                      onFocus={() => setItem(i)}
                      onClick={() => setPainel(null)}
                    >
                      <strong>{x.nome}</strong>
                      <span>{x.sub}</span>
                    </Link>
                  </li>
                ))}
              </ul>
              <Button href={atual.href} variant="link">{atual.todos}</Button>
            </div>
            <div className={styles.captura} aria-hidden="true">
              <Image src={atual.itens[item].imagem} alt="" fill sizes="44vw" />
            </div>
          </div>
        )}
      </div>

      <div id="menu-cheio" ref={menu} className={`${styles.painel} ${aberto ? styles.painelAberto : ''}`} inert={!aberto}>
        <nav className={`container ${styles.lista}`} aria-label="Menu">
          {PAINEIS.map((p) => (
            <div key={p.id}>
              <Link href={p.href} className={styles.grande} onClick={() => setAberto(false)}>{p.label}</Link>
              <ul className={styles.sub}>
                {p.itens.slice(0, 3).map((x) => (
                  <li key={x.nome}><Link href={x.href} onClick={() => setAberto(false)}>{x.nome}</Link></li>
                ))}
              </ul>
            </div>
          ))}
          {[...SIMPLES, { href: '/contato', label: 'Contato' }, { href: '/servicos#perguntas', label: 'Perguntas' }].map((l) => (
            <Link key={l.href} href={l.href} className={styles.grande} onClick={() => setAberto(false)}>{l.label}</Link>
          ))}
          <ul className={styles.sub}>
            {CONTATOS.map((c) => (
              <li key={c.label}><a href={c.href}>{c.label}</a></li>
            ))}
          </ul>
        </nav>
      </div>
    </header>
  );
}
