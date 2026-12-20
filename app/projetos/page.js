import styles from './page.module.css';
import ChamadaFinal from '@/components/ChamadaFinal/ChamadaFinal';
import Image from 'next/image';
import Button from '@/components/Button/Button';
import { Mosaico } from '@/components/Home/Projetos';
import mosaico from '@/components/Home/Projetos.module.css';
import { CLIENTES, MOSAICO } from '@/components/Home/mosaico-data';
import { CONCEPTS } from './projects-data';
import { OG } from '@/lib/og';

export const metadata = {
  title: 'Projetos',
  description: 'Cases que mostram o que acontece quando estratégia e design se encontram de verdade.',
  alternates: {
    canonical: 'https://lucerpy.com.br/projetos',
  },
  openGraph: {
    ...OG,
    title: 'Projetos | Lucerpy',
    description: 'Cases que mostram o que acontece quando estratégia e design se encontram de verdade.',
    url: 'https://lucerpy.com.br/projetos',
  },
};

// Todos os que têm página, menos a Margifica, que abre a página sozinha. Os estudos sem página ficam no fim.
// Não há data confiável de cada projeto no repositório: a ordem é a de sempre.
const OUTROS = [...CLIENTES.slice(0, 4), ...MOSAICO].filter((c) => c.href !== '/projetos/margifica');
const ESTUDOS = CONCEPTS.filter((c) => !c.href);

export default function Projetos() {
  return (
    <>
      <section className={styles.opening}>
        <div className="container">
          <h1 className={styles.title}><span>Nossos</span> <span>projetos</span></h1>
          <p className={styles.lead}>Cases que mostram o que acontece quando estratégia e design se encontram de verdade.</p>
        </div>
      </section>

      {/* Margifica: produto próprio, nas cores dele. A tela é a do site público, com dados de exemplo e sem a barra com nome de usuário. */}
      <section className={styles.destaque} aria-labelledby="margifica">
        <div className="container">
          <p className={styles.proprio}>Produto próprio da Lucerpy</p>
          <h2 id="margifica" className={styles.nome}>Margifica</h2>
          <div className={styles.corpo}>
            <div>
              <p className={styles.frase}>Mostra quanto sobra em cada canal de venda antes de anunciar, já sem comissão, frete e imposto.</p>
              <div className={styles.acoes}>
                <Button href="/projetos/margifica" className={styles.ver}>Ver o projeto</Button>
                <Button href="https://margifica.com.br/" target="_blank" rel="noopener noreferrer" variant="secondary" className={styles.site}>Abrir o site</Button>
              </div>
            </div>
            <Image className={styles.tela} src="/cases/margifica/calculadora-112.avif" alt="Calculadora do Margifica com um produto de exemplo: preço de R$ 38,90, margem de 28,44% e a comparação de 7 canais" width={2880} height={1800} sizes="(max-width: 1099px) 100vw, 68vw" priority />
          </div>
        </div>
      </section>

      <section className={styles.gallery} aria-labelledby="outros">
        <div className="container">
          <h2 id="outros" className={styles.studiesTitle}>Outros projetos</h2>
          <Mosaico itens={OUTROS} className={mosaico.page} />
        </div>
      </section>

      <section className={styles.studies} aria-labelledby="estudos">
        <div className="container">
          <h2 id="estudos" className={styles.studiesTitle}>Estudos, sem cliente</h2>
          <ul className={styles.studyGrid}>
            {ESTUDOS.map((e) => (
              <li key={e.title}>
                <Image src={e.image} alt={`${e.title}: tela do estudo`} width={800} height={500} sizes="(max-width: 767px) 100vw, 25vw" />
                <h3>{e.title}</h3>
                <p>{e.meta.replaceAll(' · ', ', ')}. {e.description}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <ChamadaFinal frase="O próximo pode ser o seu." />
    </>
  );
}
