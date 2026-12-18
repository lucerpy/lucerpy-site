import styles from './case.module.css';

// No lugar dos números sem prova: o que foi feito e, ao lado, as tecnologias ou o que as telas mostram.
export default function Fatos({ feito, lado }) {
  return (
    <div className={lado ? styles.facts : `${styles.facts} ${styles.factsSolo}`}>
      <div>
        <h2>O que foi feito</h2>
        <ul className={styles.factsMain}>
          {feito.map((item) => <li key={item}>{item}</li>)}
        </ul>
      </div>
      {lado && (
        <div>
          <h2>{lado[0]}</h2>
          <ul>
            {lado[1].map((item) => <li key={item}>{item}</li>)}
          </ul>
        </div>
      )}
    </div>
  );
}
