import Button from '@/components/Button/Button';
import styles from './Transicao.module.css';

// Bloco 5 (Faísca): fim em lima. Parado, para o dono aprovar a composição; o movimento
// (a bola cobrindo a tela) é o components/Bola/BolaCobre, que entra depois do "ok".
export default function Transicao() {
  return (
    <section className={styles.lima} data-transicao>
      <div className="container">
        <h2 className={styles.titulo}>Vamos conversar?</h2>
        <div className={styles.linha}>
          <p>A primeira call é por nossa conta.</p>
          <Button href="/contato" variant="dark">Falar com a Lucerpy</Button>
        </div>
      </div>
    </section>
  );
}
