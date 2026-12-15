import Eyebrow from '../Eyebrow/Eyebrow';
import Button from '../Button/Button';
import styles from './SectionHeader.module.css';

// Cabeçalho de seção único: selo + título + texto, link opcional à direita.
export default function SectionHeader({ eyebrow, title, description, action, className = '' }) {
  return (
    <div className={`${styles.header} ${className}`}>
      <div className={styles.text}>
        <Eyebrow>{eyebrow}</Eyebrow>
        <h2 className={styles.title}>{title}</h2>
        {description && <p className={styles.description}>{description}</p>}
      </div>
      {action && (
        <Button href={action.href} variant="link" aria-label={action.ariaLabel}>
          {action.label}
        </Button>
      )}
    </div>
  );
}
