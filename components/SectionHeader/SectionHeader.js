import Eyebrow from '../Eyebrow/Eyebrow';
import Button from '../Button/Button';
import styles from './SectionHeader.module.css';

// Cabeçalho de seção único: título + texto, link opcional. Sem selo acima do título.
export default function SectionHeader({ eyebrow, title, description, action, stack = false, className = '' }) {
  return (
    <div className={`${styles.header} ${stack ? styles.stack : ''} ${className}`}>
      <div className={styles.text}>
        {eyebrow && <Eyebrow>{eyebrow}</Eyebrow>}
        <h2 className={styles.title}>{title}</h2>
        {description && <p className={styles.description}>{description}</p>}
      </div>
      {action && (
        <Button href={action.href} variant="link" className={styles.action} aria-label={action.ariaLabel}>
          {action.label}
        </Button>
      )}
    </div>
  );
}
