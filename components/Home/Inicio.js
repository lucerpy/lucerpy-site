import Image from 'next/image';
import Button from '@/components/Button/Button';
import Abertura from './Abertura';
import ChamadaFinal from '@/components/ChamadaFinal/ChamadaFinal';
import Mural from './Mural';
import Lancamento from './Lancamento';
import Arremesso from '@/components/Arremesso/Arremesso';
import { SERVICOS } from './servicos-data';
import styles from './Inicio.module.css';

const PESSOAS = [
  { nome: 'Eduardo Serpa', papel: 'Especialista em e-commerce e lojas virtuais', foto: '/team/eduardo-serpa-v2.png', lado: 928 },
  { nome: 'Lucas Pereira', papel: 'Especialista em automação e dados', foto: '/team/lucas-pereira.png', lado: 800 },
];

const PALAVRAS = SERVICOS.map((s) => ({ nome: s.nome, linha: s.linha, href: `/servicos#${s.slug}` }));

export default function Inicio() {
  return (
    <>
      <Abertura />

      <Lancamento />

      <section className={styles.marcas} aria-labelledby="inicio-projetos">
        <h2 id="inicio-projetos" className={`container ${styles.rotulo}`}>Nossos trabalhos</h2>
        <Mural />
      </section>

      <div className={styles.servicos}>
        <div className="container">
          <div className={styles.cabeca}>
            <h2 id="inicio-servicos" className={styles.rotulo}>Serviços</h2>
            <Button href="/servicos" variant="secondary">Ver todos os serviços</Button>
          </div>
        </div>
        <Arremesso palavras={PALAVRAS} />
      </div>

      <section className={`container ${styles.quem}`} aria-labelledby="inicio-quem">
        <div className={styles.cabeca}>
          <h2 id="inicio-quem" className={styles.rotulo}>Estratégia e execução no mesmo lugar.</h2>
          <Button href="/quem-somos" variant="secondary">Quem somos</Button>
        </div>
        <p className={styles.manifesto}>Unimos design focado em conversão, desenvolvimento de alta performance e automações inteligentes para fazer seu negócio crescer de verdade.</p>
        <ul className={styles.pessoas}>
          {PESSOAS.map((p) => (
            <li key={p.nome}>
              <Image src={p.foto} alt={p.nome} width={p.lado} height={p.lado} sizes="(max-width: 899px) 45vw, (max-width: 2499px) 16vw, 400px" className={styles.foto} />
              <div>
                <h3>{p.nome}</h3>
                <p>{p.papel}</p>
              </div>
            </li>
          ))}
        </ul>
      </section>

      <ChamadaFinal frase="Seu site vende ou só existe?" />
    </>
  );
}
