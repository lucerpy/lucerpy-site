import Image from 'next/image';
import Link from 'next/link';
import Button from '@/components/Button/Button';
import Fitas from './Fitas';
import ListaProjetos from './ListaProjetos';
import { SERVICOS } from './servicos-data';
import styles from './Inicio.module.css';

const PESSOAS = [
  { nome: 'Eduardo Serpa', papel: 'Especialista em e-commerce e lojas virtuais', foto: '/team/eduardo-serpa-v2.png', lado: 928 },
  { nome: 'Lucas Pereira', papel: 'Especialista em automação e dados', foto: '/team/lucas-pereira.png', lado: 800 },
];

// Pedaços legíveis de telas reais, um por serviço, no tamanho real do recorte.
const TELAS = {
  'UX/UI Design': { src: '/cases/inicio/servico-design.avif', width: 1440, height: 720 },
  'Desenvolvimento Web': { src: '/cases/inicio/servico-web.avif', width: 1200, height: 600 },
  'Automações & CRMs': { src: '/cases/inicio/servico-automacao.avif', width: 1370, height: 685 },
};

export default function Inicio() {
  return (
    <>
      <section className={styles.abertura} aria-labelledby="inicio-titulo">
        <div className={`container ${styles.chamada}`}>
          <h1 id="inicio-titulo" className={styles.titulo}>Sites rápidos que transformam visitantes em clientes.</h1>
          <div className={styles.lado}>
            <p>UX/UI, sites, landing pages e automações construídas com estratégia.</p>
            <Button href="/contato" variant="primary">Começar projeto</Button>
          </div>
        </div>
        <Fitas />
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
              <Image src={p.foto} alt={p.nome} width={p.lado} height={p.lado} sizes="(max-width: 899px) 45vw, 400px" className={styles.foto} />
              <div>
                <h3>{p.nome}</h3>
                <p>{p.papel}</p>
              </div>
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
                <span>
                  <h3>{s.nome}</h3>
                  <p>{s.linha}</p>
                </span>
                <span className={styles.amostra} style={{ maxWidth: TELAS[s.nome].width }}>
                  <Image {...TELAS[s.nome]} alt="" sizes="(max-width: 899px) 100vw, 55vw" />
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </section>
    </>
  );
}
