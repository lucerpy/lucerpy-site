import Button from '@/components/Button/Button';
import MeiosTons from './MeiosTons';
import styles from './Lancamento.module.css';

// Lançamento de produto nosso: a seção é o mundo do Margifica (cores dos tokens do app), não o da Lucerpy.
// As telas são do app, com as cores originais e dados de exemplo.
export default function Lancamento() {
  return (
    <section className={styles.margi} aria-labelledby="inicio-margifica" data-fundo-lima="">
      <MeiosTons className={styles.banda} />
      <div className={`container ${styles.grade}`}>
        <p className={styles.chamada}>Lançamento: o app de preços criado pela Lucerpy.</p>
        <h2 id="inicio-margifica" className={styles.nome}>
          <img src="/logos/margifica.svg" alt="Margifica" width={597} height={139} />
        </h2>
        <div className={styles.texto}>
          <p className={styles.linha}>Aplicativo para quem vende em marketplaces saber quanto sobra em cada canal antes de anunciar, já sem comissão, frete e imposto.</p>
          <Button href="/projetos/margifica" variant="primary" className={styles.botao}>Conhecer o Margifica</Button>
          <p className={styles.por}>Desenvolvido por <span className={styles.lucerpy} role="img" aria-label="Lucerpy" /></p>
        </div>
        <figure className={styles.tela}>
          <picture>
            {/* celular: recorte do Início no celular, com a rosca inteira */}
            <source media="(max-width: 767px)" srcSet="/cases/margifica/inicio-112-celular.avif" width={780} height={1245} />
            <img src="/cases/margifica/inicio-112.avif" alt="Início do Margifica: de cada R$ 100 vendidos, sobram R$ 29,04, com o gráfico de custo, taxas, impostos e sobra" width={2880} height={2200} loading="lazy" decoding="async" />
          </picture>
          <figcaption>Tela com dados de exemplo</figcaption>
        </figure>
      </div>
      <MeiosTons className={styles.banda} fim />
    </section>
  );
}
