'use client';

import { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Pause, Play } from 'lucide-react';
import { PROJETOS_INICIO } from './projetos-inicio';
import { miniatura } from './recortes';
import styles from './Inicio.module.css';

// Os projetos passando: quatro em cada fileira, nenhum repetido na mesma tela. Param com o mouse em cima,
// com o foco do teclado ou no botão, e ficam parados com "menos movimento".
const da = (...slugs) => slugs.map((s) => PROJETOS_INICIO.find((p) => p.href === `/projetos/${s}`));
const FILEIRAS = [
  da('conceito-metais', 'cavent-engenharia', 'weaver', 'guialms'),
  da('loren-metais', 'nk3it', 'torqx', 'eduardo-serpa'),
];

function Fileira({ projetos, invertida, className = '' }) {
  return (
    <div className={`${styles.fita} ${invertida ? styles.invertida : ''} ${className}`}>
      <div className={styles.trilho}>
        {/* a segunda cópia só emenda o movimento */}
        {[false, true].map((copia) => (
          <ul key={String(copia)} aria-hidden={copia || undefined} inert={copia}>
            {projetos.map((p) => (
                <li key={p.href}>
                  <Link href={p.href} className={styles.cartao}>
                    <span className={styles.tela}>
                      <Image {...miniatura(p.href)} alt="" sizes="(max-width: 866px) 260px, (max-width: 1920px) 30vw, 576px" loading="eager" />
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
          <Icone size={18} fill="currentColor" aria-hidden="true" />
        </button>
      </div>
      <Fileira projetos={FILEIRAS[0]} className={styles.dupla} />
      <Fileira projetos={FILEIRAS[1]} className={styles.dupla} invertida />
      {/* em tela muito larga, uma fileira só com os oito: preenche a largura sem repetir */}
      <Fileira projetos={FILEIRAS.flat()} className={styles.unica} />
    </div>
  );
}
