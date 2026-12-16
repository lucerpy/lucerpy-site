import { CAIXA, PONTO, LETRAS } from './letras';
import styles from './LogoBola.module.css';

// Abertura: "Lucerpy" em 2D, inteira, e a bola que entra quicando e para no lugar do ponto, uma vez.
// Só CSS (nada de JavaScript no navegador). A largura é a do lugar onde for posta; as letras usam currentColor.
export default function LogoBola({ className = '', titulo = 'Lucerpy' }) {
  const pct = (v, base) => `${((v / base) * 100).toFixed(3)}%`;
  return (
    <div className={`${styles.logo} ${className}`} style={{ aspectRatio: `${CAIXA.w} / ${CAIXA.h}` }} role="img" aria-label={titulo}>
      <svg viewBox={`${CAIXA.x} ${CAIXA.y} ${CAIXA.w} ${CAIXA.h}`} aria-hidden="true">
        <path d={LETRAS} fill="currentColor" fillRule="evenodd" />
      </svg>
      {/* a caixa da bola vai do topo até o ponto: a queda é proporcional à altura da logo em qualquer tela */}
      <span
        className={styles.queda}
        aria-hidden="true"
        style={{ left: pct(PONTO.cx - PONTO.r - CAIXA.x, CAIXA.w), width: pct(PONTO.r * 2, CAIXA.w), height: pct(PONTO.cy + PONTO.r - CAIXA.y, CAIXA.h) }}
      >
        <span className={styles.bola} />
      </span>
    </div>
  );
}
