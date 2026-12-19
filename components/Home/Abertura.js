'use client';

import { useState } from 'react';
import { Pause, Play } from 'lucide-react';
import Blocos from '@/components/Blocos/Blocos';
import styles from './Abertura.module.css';

// palavras inteiras: o nome da marca não se parte em duas linhas
const COMPOSICOES = [
  [['Lucerpy', 'claro']],
  [['Design', 'claro'], ['Código', 'lima']],
  [['Sites', 'lima'], ['Lojas', 'claro']],
];

// Abertura em tela inteira, só com a nossa identidade: letras gigantes em blocos (components/Blocos)
// e o título em texto real, embaixo, sobre fundo liso.
export default function Abertura() {
  const [indice, setIndice] = useState(0);
  const [pausado, setPausado] = useState(false);
  const Icone = pausado ? Play : Pause;

  return (
    <section className={styles.abertura} aria-labelledby="inicio-titulo">
      <div className={styles.arte}>
        <Blocos composicoes={COMPOSICOES} indice={indice} onIndice={setIndice} pausado={pausado} />
        <button type="button" className={styles.pausa} onClick={() => setPausado((v) => !v)} aria-pressed={pausado} aria-label="Pausar a animação da abertura">
          <Icone size={16} fill="currentColor" aria-hidden="true" />
        </button>
      </div>
      <div className={`container ${styles.base}`}>
        <h1 id="inicio-titulo" className={styles.titulo}>Sites rápidos que transformam visitantes em clientes.</h1>
      </div>
    </section>
  );
}
