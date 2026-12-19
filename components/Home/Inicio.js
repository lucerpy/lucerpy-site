import Image from 'next/image';
import Link from 'next/link';
import Button from '@/components/Button/Button';
import ListaProjetos from './ListaProjetos';
import { PROJETOS_INICIO } from './projetos-inicio';
import { SERVICOS } from './servicos-data';
import styles from './Inicio.module.css';

const CAPA = PROJETOS_INICIO.find((p) => p.href === '/projetos/nk3it');

const PESSOAS = [
  { nome: 'Eduardo Serpa', papel: 'Especialista em e-commerce e lojas virtuais', foto: '/team/eduardo-serpa-v2.png', lado: 928 },
  { nome: 'Lucas Pereira', papel: 'Especialista em automação e dados', foto: '/team/lucas-pereira.png', lado: 800, circulo: true },
];

export default function Inicio() {
  return (
    <>
      <section className={styles.abertura} aria-labelledby="inicio-titulo">
        <Link href={CAPA.href} className={styles.capa}>
          <Image src={CAPA.foto} alt={`${CAPA.nome}: tela do site`} fill sizes="100vw" priority />
          <span className={styles.legenda}>{CAPA.nome}, {CAPA.servico.toLowerCase()}</span>
        </Link>
        <div className={`container ${styles.chamada}`}>
          <h1 id="inicio-titulo" className={styles.titulo}>Sites rápidos que transformam visitantes em clientes.</h1>
          <div className={styles.lado}>
            <p>UX/UI, sites, landing pages e automações construídas com estratégia.</p>
            <Button href="/contato" variant="primary">Começar projeto</Button>
          </div>
        </div>
      </section>

      <section className={`container ${styles.quem}`} aria-labelledby="inicio-quem">
        <div className={styles.cabeca}>
          <h2 id="inicio-quem" className={styles.rotulo}>Estratégia e execução no mesmo lugar.</h2>
          <Button href="/quem-somos" variant="secondary">Quem somos</Button>
        </div>
        <p className={styles.manifesto}>Unimos design focado em conversão, desenvolvimento de alta performance e automações inteligentes para fazer seu negócio crescer de verdade.</p>
        <ul className={styles.pessoas}>
          {PESSOAS.map((p) => (
            <li key={p.nome}>
              <div className={`${styles.foto} ${p.circulo ? styles.recortada : ''}`}>
                <Image src={p.foto} alt={p.nome} width={p.lado} height={p.lado} sizes="50vw" />
              </div>
              <h3>{p.nome}</h3>
              <p>{p.papel}</p>
            </li>
          ))}
        </ul>
      </section>

      <section className={`container ${styles.bloco}`} aria-labelledby="inicio-projetos">
        <div className={styles.cabeca}>
          <h2 id="inicio-projetos" className={styles.rotulo}>Projetos</h2>
          <Button href="/projetos" variant="secondary">Todos os projetos</Button>
        </div>
        <ListaProjetos />
      </section>

      <section className={`container ${styles.bloco}`} aria-labelledby="inicio-servicos">
        <div className={styles.cabeca}>
          <h2 id="inicio-servicos" className={styles.rotulo}>Serviços</h2>
          <Button href="/servicos" variant="secondary">Ver todos os serviços</Button>
        </div>
        <ul className={styles.servicos}>
          {SERVICOS.map((s) => (
            <li key={s.nome}>
              <Link href="/servicos" className={styles.servico}>
                <h3>{s.nome}</h3>
                <p>{s.linha}</p>
                <span className={styles.amostra}>
                  <Image src={s.imagem} alt="" fill sizes="(max-width: 899px) 100vw, 30vw" />
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </section>
    </>
  );
}
