import Image from 'next/image';
import Button from '@/components/Button/Button';
import Viagem, { Cena } from '@/components/Viagem/Viagem';
import styles from '@/components/Viagem/Viagem.module.css';

// Home v2 "O ponto guia": passeio em cenas. Aqui só as cenas 1 e 2 (as outras vêm depois).
// Perguntas frequentes e Blog saíram da Home (app/faq-data.js alimenta /servicos).
export default function Home() {
  return (
    <Viagem>
      <Cena
        indice={0}
        className={styles.abertura}
        arte={
          <div className={styles.palavra}>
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
    </Viagem>
  );
}
