import Image from 'next/image';
import Button from '@/components/Button/Button';
import styles from './Lancamento.module.css';

// Faixa do lançamento mais recente, produto nosso: a única tela de sistema no Início.
// A imagem é a calculadora do app com dados de exemplo, convertida para preto e lima.
export default function Lancamento() {
  return (
    <section className={`container ${styles.faixa}`} aria-labelledby="inicio-margifica">
      <p className={styles.rotulo}>Lançamento da Lucerpy</p>
      <h2 id="inicio-margifica" className={styles.nome}>Margifica</h2>
      <div className={styles.texto}>
        <p className={styles.linha}>Quanto sobra em cada canal antes de anunciar, já sem comissão, frete e imposto.</p>
        <Button href="/projetos/margifica" variant="primary">Conhecer o Margifica</Button>
      </div>
      <figure className={styles.tela}>
        <Image src="/cases/margifica/calculadora-lima.avif" alt="Calculadora do Margifica: preço, custo e quanto sobra em cada canal de venda" width={1440} height={692} sizes="(max-width: 999px) 100vw, 65vw" className={styles.larga} />
        {/* celular: a tela de celular do próprio app (margifica.com.br), com letra legível */}
        <Image src="/cases/margifica/calculadora-celular.avif" alt="Calculadora do Margifica: preço salvo, margem e lucro por unidade" width={716} height={696} sizes="100vw" className={styles.estreita} />
        <figcaption>Tela com dados de exemplo</figcaption>
      </figure>
    </section>
  );
}
