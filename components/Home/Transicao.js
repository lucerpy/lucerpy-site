import Button from '@/components/Button/Button';
import BolaCobre from '@/components/Bola/BolaCobre';
import styles from './Transicao.module.css';

// Bloco 5 (Faísca): a bola cresce com a rolagem, cobre a tela e vira este fim em lima.
export default function Transicao() {
  return (
    <BolaCobre className={styles.lima} data-transicao>
      <div className="container">
        <h2 className={styles.titulo}>Vamos conversar?</h2>
        <div className={styles.linha}>
          <p>A primeira call é por nossa conta.</p>
          <Button href="/contato" variant="dark">Falar com a Lucerpy</Button>
        </div>
      </div>
    </BolaCobre>
  );
}
