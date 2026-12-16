import Image from 'next/image';
import Button from '@/components/Button/Button';
import styles from './Home.module.css';

const PESSOAS = [
  { nome: 'Eduardo Serpa', papel: 'Especialista em e-commerce e lojas virtuais', foto: '/team/eduardo-serpa-v2.png', lado: 928 },
  { nome: 'Lucas Pereira', papel: 'Especialista em automação e dados', foto: '/team/lucas-pereira.png', lado: 800, circulo: true },
];

// Bloco 2: a frase junto de quem faz. Textos de /quem-somos.
export default function Quem() {
  return (
    <section className={styles.quem}>
      <div className={`container ${styles.quemGrade}`}>
        <div className={styles.quemTexto}>
          <h2 className={styles.frase}>Estratégia e execução no mesmo lugar.</h2>
          <p className={styles.quemApoio}>Uma agência que une estratégia, design e tecnologia para transformar negócios em experiências memoráveis.</p>
          <Button href="/quem-somos" variant="secondary">Quem somos</Button>
        </div>
        <ul className={styles.pessoas}>
          {PESSOAS.map((p) => (
            <li key={p.nome}>
              <div className={`${styles.foto} ${p.circulo ? styles.recortada : ''}`}>
                <Image src={p.foto} alt={p.nome} width={p.lado} height={p.lado} sizes="(max-width: 899px) 50vw, 28vw" />
              </div>
              <h3>{p.nome}</h3>
              <p>{p.papel}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
