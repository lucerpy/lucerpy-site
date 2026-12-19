'use client';

import { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Pause, Play } from 'lucide-react';
import { PROJETOS_INICIO } from './projetos-inicio';
import { recorte } from './recortes';
import styles from './Inicio.module.css';

// Os projetos passando, em duas fileiras. Param com o mouse em cima, com o foco do teclado ou no botão,
// e ficam parados com "menos movimento". Torqx e Eduardo Serpa não têm recorte 4:3 grande: ficam na lista.
const NA_CAPA = PROJETOS_INICIO.filter((p) => !/torqx|eduardo-serpa/.test(p.href));

function Fileira({ projetos, decorativa, invertida }) {
  return (
    <div className={`${styles.fita} ${invertida ? styles.invertida : ''}`} aria-hidden={decorativa || undefined} inert={decorativa}>
      <div className={styles.trilho}>
        {[false, true].map((copia) => (
          <ul key={String(copia)} aria-hidden={copia || undefined} inert={copia}>
            {projetos.map((p) => (
              <li key={p.href}>
                <Link href={p.href} className={styles.cartao}>
                  <span className={styles.tela}>
                    <Image {...recorte(p.href)} alt="" sizes="(max-width: 1000px) 260px, 26vw" loading="eager" />
                  </span>
                  <span className={styles.legenda}><strong>{p.nome}</strong> {p.servico}</span>
                </Link>
              </li>
            ))}
          </ul>
        ))}
      </div>
    </div>
  );
}

export default function Fitas() {
  const [parado, setParado] = useState(false);
  const Icone = parado ? Play : Pause;
  return (
    <div className={`${styles.fitas} ${parado ? styles.parado : ''}`}>
      <div className={`container ${styles.fitasCabeca}`}>
        <p>Trabalhos da Lucerpy</p>
        <button type="button" className={styles.pausa} onClick={() => setParado((v) => !v)} aria-pressed={parado} aria-label="Pausar os projetos">
          <Icone size={20} aria-hidden="true" />
        </button>
      </div>
      <Fileira projetos={NA_CAPA} />
      <Fileira projetos={[...NA_CAPA.slice(3), ...NA_CAPA.slice(0, 3)]} decorativa invertida />
    </div>
  );
}
