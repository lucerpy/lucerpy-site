import styles from './Eyebrow.module.css';

// Selo único do site: substitui as 6 cópias de .tagline/.sectionTag.
export default function Eyebrow({ children, className = '' }) {
  if (!children) return null;
  return <span className={`${styles.eyebrow} ${className}`}>{children}</span>;
}
