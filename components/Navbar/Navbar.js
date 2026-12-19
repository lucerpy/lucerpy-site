'use client';

import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import Button from '../Button/Button';
import Logo from '../Logo/Logo';
import { SERVICOS } from '../Home/servicos-data';
import { buildWhatsAppUrl } from '@/lib/whatsapp';
import styles from './Navbar.module.css';

// Cabeçalho do site. "Serviços" é link para a página; o submenu abre com o mouse em cima ou pela
// setinha ao lado (teclado e toque). Sem print de cliente: print só na página de Projetos.
const SIMPLES = [
  { href: '/projetos', label: 'Projetos' },
  { href: '/quem-somos', label: 'Quem somos' },
  { href: '/blog', label: 'Blog' },
];
const CONTATOS = [
  { label: 'lucerpy@lucerpy.com.br', href: 'mailto:lucerpy@lucerpy.com.br' },
  { label: '+55 19 93629-6268', href: buildWhatsAppUrl() },
  { label: '@lucerpy.agencia', href: 'https://www.instagram.com/lucerpy.agencia/' },
];

export default function Navbar() {
  const [painel, setPainel] = useState(false); // submenu de Serviços (computador)
  const [sub, setSub] = useState(false); // submenu de Serviços no menu do celular
  const [aberto, setAberto] = useState(false); // menu do celular
  const [rolou, setRolou] = useState(false);
  const pathname = usePathname();
  const [rota, setRota] = useState(pathname);
  const ponteiro = useRef('');
  const botao = useRef(null);
  const seta = useRef(null);
  const fecha = useRef(0); // fechamento adiado: o caminho até o submenu passa por cima dos outros links
  const setaCelular = useRef(null);
  const menu = useRef(null);

  // Trocou de página: fecha tudo
  if (rota !== pathname) {
    setRota(pathname);
    setPainel(false);
    setAberto(false);
    setSub(false);
  }

  // Já em /servicos o Link não rola de novo para a mesma âncora: rolamos nós (suave pelo CSS; direto com movimento reduzido)
  const vaiAte = (e, slug) => {
    if (pathname !== '/servicos' || e.metaKey || e.ctrlKey || e.shiftKey || e.button !== 0) return;
    e.preventDefault();
    window.history[window.location.hash === `#${slug}` ? 'replaceState' : 'pushState'](null, '', `/servicos#${slug}`);
    // no quadro seguinte: o menu do celular ainda trava a rolagem neste
    requestAnimationFrame(() => requestAnimationFrame(() => document.getElementById(slug)?.scrollIntoView()));
  };

  useEffect(() => {
    // folga entre encolher (64px) e crescer (só no topo), para não tremer perto do limite
    const onScroll = () => setRolou((antes) => window.scrollY > (antes ? 4 : 64));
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
      if (aberto && sub) { setSub(false); setaCelular.current?.focus(); return; }
      if (aberto) botao.current?.focus();
      else seta.current?.focus();
      setAberto(false);
      setPainel(false);
    };
    window.addEventListener('keydown', onKey);
    // toque ou clique fora do cabeçalho fecha o painel (no iPhone o botão não ganha foco, então o blur não basta)
    const fora = (e) => { if (!e.target.closest('header')) setPainel(false); };
    document.addEventListener('pointerdown', fora);
    return () => {
      document.documentElement.style.overflow = anterior;
      window.removeEventListener('keydown', onKey);
      document.removeEventListener('pointerdown', fora);
    };
  }, [aberto, painel, sub]);

  // O painel vem depois do menu no HTML: o Tab entra nele a partir da setinha e sai para o link seguinte
  const tabNoPainel = (e) => {
    if (e.key !== 'Tab' || !painel) return;
    const links = [...e.currentTarget.querySelectorAll('#painel-cabecalho a')];
    let destino = null;
    if (!e.shiftKey && e.target === seta.current) destino = links[0];
    else if (e.shiftKey && e.target === links[0]) destino = seta.current;
    else if (!e.shiftKey && e.target === links.at(-1)) destino = e.currentTarget.querySelector('nav a[href="/projetos"]');
    if (!destino) return;
    e.preventDefault();
    if (e.target === links.at(-1)) setPainel(false);
    destino.focus();
  };

  return (
    <header
      className={`${styles.header} ${rolou ? styles.encolhido : ''}`}
      style={{ viewTransitionName: 'site-header' }}
      // só quem abriu passando o mouse fecha ao sair: no toque, o cursor parado em outro ponto fechava o painel
      onMouseLeave={() => { if (ponteiro.current === 'mouse') setPainel(false); }}
      onKeyDown={tabNoPainel}
      onBlur={(e) => { if (!e.currentTarget.contains(e.relatedTarget)) setPainel(false); }}
    >
      <div className={styles.barra}>
        {/* a sombra fica num invólucro só do fundo: filter em cima do texto borrava */}
        <span className={styles.sombra} aria-hidden="true"><span className={styles.fundo} /></span>
        <div className={styles.brand}>
          <Logo />
        </div>

        <nav className={styles.links} aria-label="Principal">
          <span
            className={styles.grupo}
            onPointerEnter={(e) => { if (e.pointerType === 'mouse') { clearTimeout(fecha.current); ponteiro.current = 'mouse'; setPainel(true); } }}
          >
            <Link href="/servicos" className={styles.link} onClick={() => setPainel(false)}>Serviços</Link>
            <button
              ref={seta}
              type="button"
              className={styles.abre}
              aria-label="Submenu de Serviços"
              aria-expanded={painel}
              aria-controls="painel-cabecalho"
              onPointerDown={(e) => { ponteiro.current = e.pointerType; }}
              onClick={(e) => {
                // mouse já abriu ao passar: o clique mantém. Toque e teclado abrem e fecham.
                setPainel((v) => !(v && (e.detail === 0 || ponteiro.current !== 'mouse')));
              }}
            >
              <span className={styles.seta} aria-hidden="true" />
            </button>
          </span>
          {SIMPLES.map((l) => (
            <Link key={l.href} href={l.href} className={styles.link} onPointerEnter={() => { clearTimeout(fecha.current); fecha.current = setTimeout(() => setPainel(false), 250); }} onPointerLeave={() => clearTimeout(fecha.current)} onFocus={() => setPainel(false)}>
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
            <span className={styles.menuTexto}>{aberto ? 'Fechar' : 'Menu'}</span>
            <span className={`${styles.icone} ${aberto ? styles.iconeAberto : ''}`} aria-hidden="true" />
          </button>
        </div>
      </div>

      <div id="painel-cabecalho" className={styles.largo} hidden={!painel} onPointerEnter={() => clearTimeout(fecha.current)}>
        <ul className={styles.itens}>
          {SERVICOS.map((x) => (
            <li key={x.nome}>
              <Link href={`/servicos#${x.slug}`} className={styles.item} onClick={(e) => { setPainel(false); vaiAte(e, x.slug); }}>
                <strong>{x.nome}<i aria-hidden="true">.</i></strong>
                <span>{x.linha}</span>
              </Link>
            </li>
          ))}
        </ul>
      </div>

      <div id="menu-cheio" ref={menu} className={`${styles.painel} ${aberto ? styles.painelAberto : ''}`} inert={!aberto}>
        <nav className={styles.lista} aria-label="Menu">
          <div>
            <div className={styles.linha}>
              <Link href="/servicos" className={styles.grande} onClick={() => setAberto(false)}>Serviços</Link>
              <button
                ref={setaCelular}
                type="button"
                className={styles.abre}
                aria-label="Submenu de Serviços"
                aria-expanded={sub}
                aria-controls="sub-celular"
                onClick={() => setSub((v) => !v)}
              >
                <span className={styles.seta} aria-hidden="true" />
              </button>
            </div>
            <ul id="sub-celular" className={styles.sub} hidden={!sub}>
              {SERVICOS.map((x) => (
                <li key={x.nome}><Link href={`/servicos#${x.slug}`} onClick={(e) => { setAberto(false); vaiAte(e, x.slug); }}>{x.nome}</Link></li>
              ))}
            </ul>
          </div>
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
