import Image from 'next/image';
import Button from '@/components/Button/Button';
import Viagem, { Cena } from '@/components/Viagem/Viagem';
import styles from '@/components/Viagem/Viagem.module.css';
import { SHOWCASE } from '@/app/projetos/projects-data';

// Cenas 3 a 5 (Projetos, Serviços, final lima) já têm HTML; ficam desligadas até a cena 3D delas
// existir e o dono ver as cenas 1 e 2. Trocar para true liga as cinco.
const MOSTRAR_CENAS_3_A_5 = false;

const CENAS_1_E_2 = [
  { id: 'inicio', nome: 'Início', peso: 1.5, inicio: 0, alvo: 0 },
  { id: 'mergulho', nome: 'Mergulho', peso: 1.5, inicio: 0.6, alvo: 1 },
];

// peso = rolagem (em alturas de janela) até a próxima cena; --cena vai de 0 a 4
const CENAS_1_A_5 = [
  { id: 'inicio', nome: 'Início', peso: 1.5, inicio: 0, alvo: 0 },
  { id: 'mergulho', nome: 'Mergulho', peso: 1.5, inicio: 0.6, alvo: 1 },
  { id: 'projetos', nome: 'Projetos', peso: 3, inicio: 1.6, alvo: 2.2 },
  { id: 'servicos', nome: 'Serviços', peso: 2.4, inicio: 3.1, alvo: 3.4 },
  { id: 'contato', nome: 'Contato', peso: 0, inicio: 3.9, alvo: 4 },
];

const PROJETOS = SHOWCASE.slice(0, 3);

const SERVICOS = [
  { palavra: 'Desenho.', nome: 'UX/UI Design', linha: 'Interfaces que convertem.' },
  { palavra: 'Código.', nome: 'Desenvolvimento Web', linha: 'Performance real e código limpo.' },
  { palavra: 'Automação.', nome: 'Automações & CRMs', linha: 'Para você não perder nenhum lead.' },
];

// Home v2 "O ponto guia": passeio em cenas. Aqui só as cenas 1 e 2 (as outras vêm depois).
// Perguntas frequentes e Blog saíram da Home (app/faq-data.js alimenta /servicos).
export default function Home() {
  return (
    <Viagem cenas={MOSTRAR_CENAS_3_A_5 ? CENAS_1_A_5 : CENAS_1_E_2} recolher={!MOSTRAR_CENAS_3_A_5}>
      <Cena
        indice={0}
        className={styles.abertura}
        arte={
          <div className={styles.palavra} data-area-palavra>
            {/* Real logo da marca (recortes do arquivo oficial). A cena 3D da Faísca ocupa exatamente este lugar. */}
            <Image src="/logo/palavra-palavra.webp" alt="" width={2096} height={485} priority sizes="100vw" className={styles.palavraInteira} />
            <div className={styles.palavraLinhas}>
              <Image src="/logo/palavra-lu.webp" alt="" width={560} height={381} priority sizes="100vw" />
              <Image src="/logo/palavra-cer.webp" alt="" width={791} height={311} priority sizes="100vw" />
              <Image src="/logo/palavra-py.webp" alt="" width={723} height={415} priority sizes="100vw" />
            </div>
          </div>
        }
      >
        <div className={styles.faixaTexto}>
          <h1 className={styles.tituloMedio}>Sites rápidos que transformam visitantes em clientes.</h1>
          <p className={styles.apoioMedio}>
            UX/UI, sites, landing pages e automações construídas com estratégia.
          </p>
        </div>
        <Button href="/contato" variant="primary" className={styles.botaoFaixa}>Começar projeto</Button>
      </Cena>

      <Cena indice={1} className={styles.frase} arte={null}>
        <h2 className={styles.fraseGigante}>
          Estratégia e execução no mesmo lugar<span data-ponto-final className={styles.pontoFinal}>.</span>
        </h2>
        <Button href="/quem-somos" variant="link">Quem somos</Button>
      </Cena>

      {MOSTRAR_CENAS_3_A_5 && (
        <>
          <Cena indice={2} de={1.7} ate={2.95} className={`${styles.cenaHtml} ${styles.estudio}`} arte={null}>
            <div className={styles.itens}>
              {PROJETOS.map((p, j) => (
                <div key={p.href} className={styles.item} style={{ '--j': j, '--n': PROJETOS.length }}>
                  <div className={styles.objeto}>
                    <Image src={p.image} alt="" fill sizes="(max-width: 767px) 90vw, 46vw" />
                  </div>
                  <p className={styles.itemMeta}>{p.meta}</p>
                  <h2 className={styles.itemNome}>{p.title}</h2>
                  <div className={styles.itemAcoes}>
                    <Button href={p.href} variant="primary">Ver o case</Button>
                    <Button href="/projetos" variant="link">Todos os projetos</Button>
                  </div>
                </div>
              ))}
            </div>
          </Cena>

          <Cena indice={3} de={3.2} ate={3.75} className={styles.cenaHtml} arte={null}>
            <div className={styles.itens}>
              {SERVICOS.map((sv, j) => (
                <div key={sv.palavra} className={styles.item} style={{ '--j': j, '--n': SERVICOS.length }}>
                  <p className={styles.itemMeta}>{sv.nome}</p>
                  <h2 className={styles.palavraGigante}>{sv.palavra}</h2>
                  <p className={styles.itemLinha}>{sv.linha}</p>
                  <div className={styles.itemAcoes}>
                    <Button href="/servicos" variant="primary">Ver serviços</Button>
                  </div>
                </div>
              ))}
            </div>
          </Cena>

          <Cena indice={4} className={`${styles.cenaHtml} ${styles.cenaFinal}`} arte={null}>
            <div className={styles.itens}>
              <div className={styles.item}>
                <h2 className={styles.finalTitulo}>Vamos conversar?</h2>
                <p className={styles.itemLinha}>A primeira call é por nossa conta.</p>
                <div className={styles.itemAcoes}>
                  <Button href="/contato" variant="dark">Falar com a Lucerpy</Button>
                </div>
              </div>
            </div>
          </Cena>
        </>
      )}
    </Viagem>
  );
}
