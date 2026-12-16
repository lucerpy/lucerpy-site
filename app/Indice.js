'use client';

import { useEffect, useState } from 'react';
import styles from './Indice.module.css';

// Índice lido dos h2 já na página: não toca no texto (a data da política vem do histórico do arquivo dela).
export default function Indice({ alvo }) {
  const [itens, setItens] = useState([]);

  useEffect(() => {
    const titulos = [...document.querySelectorAll(`[data-indice="${alvo}"] h2`)];
    titulos.forEach((h, i) => { if (!h.id) h.id = `parte-${i + 1}`; });
    setItens(titulos.map((h) => ({ id: h.id, texto: h.textContent })));
    if (window.location.hash) document.getElementById(window.location.hash.slice(1))?.scrollIntoView();
  }, [alvo]);

  if (itens.length < 2) return null;

  return (
    <nav className={styles.indice} aria-label="Índice">
      <p className={styles.titulo}>Nesta página</p>
      <ul>
        {itens.map((i) => (
          <li key={i.id}><a href={`#${i.id}`}>{i.texto}</a></li>
        ))}
      </ul>
    </nav>
  );
}
