import BolaCobre from '@/components/Bola/BolaCobre';
import Button from '@/components/Button/Button';
import { buildWhatsAppUrl } from '@/lib/whatsapp';
import styles from './ChamadaFinal.module.css';

// Fim de todas as páginas: a bola lima cresce, cobre a tela e a frase aparece em preto.
// Com movimento reduzido (ou sem JavaScript) é um bloco lima comum (components/Bola/BolaCobre).
export default function ChamadaFinal({ frase }) {
  return (
    <BolaCobre className={styles.chamada} aria-labelledby="chamada-final">
      <div className={`container ${styles.dentro}`}>
        <h2 id="chamada-final" className={styles.frase}>{frase}</h2>
        <div className={styles.acoes}>
          <Button href="/contato" variant="dark" className={styles.botao}>Quero um orçamento</Button>
          <a href={buildWhatsAppUrl()} target="_blank" rel="noopener noreferrer" className={styles.zap}>Falar no WhatsApp</a>
        </div>
        <p>A primeira reunião é por nossa conta.</p>
      </div>
    </BolaCobre>
  );
}
