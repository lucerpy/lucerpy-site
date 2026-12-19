'use client';

import { useState } from 'react';
import { Pause, Play } from 'lucide-react';
import Fundo from '@/components/Fundo/Fundo';
import Button from '@/components/Button/Button';
import styles from './Abertura.module.css';

// Abertura em tela inteira: foto real em retícula (components/Fundo) e o título em texto real por cima.
export default function Abertura() {
  const [indice, setIndice] = useState(0);
  const [pausado, setPausado] = useState(false);
  const Icone = pausado ? Play : Pause;

  return (
    <section className={styles.abertura} aria-labelledby="inicio-titulo">
      <div className={styles.arte}>
        <Fundo indice={indice} onIndice={setIndice} pausado={pausado} />
        <button type="button" className={styles.pausa} onClick={() => setPausado((v) => !v)} aria-pressed={pausado} aria-label="Pausar a animação da abertura">
          <Icone size={16} fill="currentColor" aria-hidden="true" />
        </button>
      </div>
      <div className={`container ${styles.base}`} data-hero-content="">
        <h1 id="inicio-titulo" className={styles.titulo}>
          <span>Sites rápidos que&nbsp;transformam </span>
          <span>visitantes em clientes.</span>
        </h1>
        <Button href="/contato" variant="primary" className={styles.botao}>Quero um orçamento</Button>
      </div>
    </section>
  );
}
