import Image from 'next/image';
import Button from '@/components/Button/Button';
import Viagem, { Cena } from '@/components/Viagem/Viagem';
import styles from '@/components/Viagem/Viagem.module.css';
import { SHOWCASE } from '@/app/projetos/projects-data';

// peso = rolagem (em alturas de janela) até a próxima cena; --cena vai de 0 a 4.
// inicio = onde a cena entra: a troca é seca, uma cena no ar por vez (nunca vazio, nunca texto sobre texto).
const CENAS = [
  { id: 'inicio', nome: 'Início', peso: 1.5, inicio: 0, alvo: 0 },
  { id: 'mergulho', nome: 'Mergulho', peso: 1.5, inicio: 0.6, alvo: 1 },
  { id: 'projetos', nome: 'Projetos', peso: 3, inicio: 1.45, alvo: 1.62 },
  { id: 'servicos', nome: 'Serviços', peso: 2.4, inicio: 3, alvo: 3.15 },
  { id: 'contato', nome: 'Contato', peso: 0, inicio: 3.75, alvo: 4 },
];

// Capturas reais de celular, onde existem (a Cavent não tem)
const DE_CELULAR = {
  '/projetos/conceito-metais': '/cases/conceito-metais/home-mobile.jpeg',
  '/projetos/loren-metais': '/cases/loren-metais/antes-depois/depois-inicio-mobile.jpg',
};
const PROJETOS = SHOWCASE.slice(0, 3).map((p) => ({ ...p, meta: p.meta.replace(' · ', ', '), celular: DE_CELULAR[p.href] }));

const SERVICOS = [
  { palavra: 'Desenho.', nome: 'UX/UI Design', linha: 'Interfaces que convertem.' },
  { palavra: 'Código.', nome: 'Desenvolvimento Web', linha: 'Performance real e código limpo.' },
  { palavra: 'Automação.', nome: 'Automações & CRMs', linha: 'Para você não perder nenhum lead.' },
];

// Tela real de cliente, de pé no espaço que sobra acima da legenda (a cena 3D pode medir [data-tela]).
function Tela({ src, celular, camadas = false }) {
  return (
    <div className={styles.moldura} data-moldura>
      <div className={`${styles.objeto} ${camadas ? styles.camadas : ''}`} data-tela data-celular={celular}>
        <Image className={styles.doComputador} src={src} alt="" fill sizes="(max-width: 767px) 90vw, 100vw" />
        {celular && <Image className={styles.doCelular} src={celular} alt="" fill sizes="(max-width: 767px) 90vw, 1px" />}
      </div>
    </div>
  );
}

// Home v2 "O ponto guia": passeio em cinco cenas.
// Perguntas frequentes e Blog saíram da Home (app/faq-data.js alimenta /servicos).
export default function Home() {
  return (
    <Viagem cenas={CENAS}>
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

          <Cena indice={2} className={`${styles.cenaHtml} ${styles.estudio}`} arte={null}>
            <div className={styles.itens} data-itens data-de="1.45" data-ate="3" data-auge>
              {PROJETOS.map((p) => (
                <div key={p.href} className={styles.item}>
                  <Tela src={p.image} celular={p.celular} />
                  <div className={styles.legenda}>
                    <div>
                      <p className={styles.itemMeta}>{p.meta}</p>
                      <h2 className={styles.itemNome}>{p.title}</h2>
                    </div>
                    <div className={styles.itemAcoes}>
                      <Button href={p.href} variant="primary">Ver o case</Button>
                      <Button href="/projetos" variant="link">Todos os projetos</Button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </Cena>

          <Cena indice={3} className={styles.cenaHtml} arte={null}>
            <div className={styles.itens} data-itens data-de="3" data-ate="3.75">
              {SERVICOS.map((sv, j) => (
                <div key={sv.palavra} className={styles.item}>
                  <Tela src={PROJETOS[j].image} camadas />
                  <div className={styles.legenda}>
                    <div>
                      <p className={styles.itemMeta}>{sv.nome}</p>
                      <h2 className={styles.itemNome}>{sv.palavra}</h2>
                      <p className={styles.itemLinha}>{sv.linha}</p>
                    </div>
                    <div className={styles.itemAcoes}>
                      <Button href="/servicos" variant="primary">Ver serviços</Button>
                    </div>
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
    </Viagem>
  );
}
