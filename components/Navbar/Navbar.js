'use client';

import { useEffect, useRef, useState, useSyncExternalStore } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import Button from '../Button/Button';
import Logo from '../Logo/Logo';
import styles from './Navbar.module.css';

// Cabeçalho mínimo: logo + Fale conosco + Menu. O menu abre em tela cheia.
const LINKS = [
  { href: '/', label: 'Home' },
  { href: '/servicos', label: 'Serviços' },
  { href: '/projetos', label: 'Projetos' },
  { href: '/quem-somos', label: 'Quem somos' },
  { href: '/blog', label: 'Blog' },
  { href: '/contato', label: 'Contato' },
  { href: '/servicos#perguntas', label: 'Perguntas' },
];

// Escolha "Ver sem animação": guardada no navegador; o evento avisa a Navbar e a Home
function lerAnimacao() {
  try { return localStorage.getItem('lucerpy-sem-animacao') === '1'; } catch { return false; }
}
function ouvirAnimacao(cb) {
  window.addEventListener('lucerpy:animacao', cb);
  return () => window.removeEventListener('lucerpy:animacao', cb);
}

export default function Navbar() {
  const [aberto, setAberto] = useState(false);
  const [rolou, setRolou] = useState(false);
  const semAnimacao = useSyncExternalStore(ouvirAnimacao, lerAnimacao, () => false);
  const pathname = usePathname();
  const botao = useRef(null);
  const painel = useRef(null);

  // Transparente sobre a cena; ganha fundo só depois de rolar
  useEffect(() => {
    const onScroll = () => setRolou(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const alternarAnimacao = () => {
    const proximo = !semAnimacao;
    try { localStorage.setItem('lucerpy-sem-animacao', proximo ? '1' : '0'); } catch {}
    window.dispatchEvent(new Event('lucerpy:animacao'));
    setAberto(false);
  };

  // Menu aberto (sem blur no cabeçalho: ele prenderia o painel fixo):  trava a rolagem, Esc fecha, foco vai ao primeiro link e volta ao botão
  useEffect(() => {
    if (!aberto) return;
    const anterior = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    painel.current?.querySelector('a')?.focus();
    const onKey = (e) => {
      if (e.key === 'Escape') { setAberto(false); botao.current?.focus(); }
    };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = anterior;
      window.removeEventListener('keydown', onKey);
    };
  }, [aberto]);

  return (
    <header className={`${styles.header} ${rolou && !aberto ? styles.solid : ''}`} style={{ viewTransitionName: 'site-header' }}>
      <div className={`container ${styles.barra}`}>
        <div className={styles.brand}>
          <Logo />
        </div>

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

      <div id="menu-cheio" ref={painel} className={`${styles.painel} ${aberto ? styles.painelAberto : ''}`} inert={!aberto}>
        <nav className={`container ${styles.lista}`} aria-label="Principal">
          {LINKS.map((l) => (
            <Link key={l.href} href={l.href} scroll={false} className={styles.item} onClick={() => setAberto(false)}>
              {l.label}
            </Link>
          ))}
          {pathname === '/' && (
            <button type="button" className={styles.opcao} onClick={alternarAnimacao} aria-pressed={semAnimacao}>
              {semAnimacao ? 'Ver com animação' : 'Ver sem animação'}
            </button>
          )}
        </nav>
      </div>
    </header>
  );
}
