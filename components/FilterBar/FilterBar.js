'use client';

import styles from './FilterBar.module.css';

// Filtro único (projetos e blog): botões de verdade, com aria-pressed.
export default function FilterBar({ options, value, onChange, label = 'Filtrar' }) {
  return (
    <div className={styles.bar} role="group" aria-label={label}>
      {options.map((opt) => (
        <button
          key={opt.value}
          type="button"
          className={`${styles.btn} ${value === opt.value ? styles.active : ''}`}
          aria-pressed={value === opt.value}
          onClick={() => onChange(opt.value)}
        >
          {opt.label}
        </button>
      ))}
    </div>
  );
}
