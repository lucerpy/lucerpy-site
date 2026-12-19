import styles from './Button.module.css';
import Link from 'next/link';

// O efeito de mouse (preenchimento pelo lado de entrada e atração) vem de BotaoVivo, montado no layout,
// que acha os botões por data-botao. Sem JavaScript o botão é um botão normal.
export default function Button({
  children,
  variant = 'primary',
  href,
  className = '',
  icon,
  ...props
}) {
  const variantClass = styles[variant] || styles.primary;
  const classe = `${styles.btn} ${variantClass} ${className}`;

  // a troca de texto só existe quando o rótulo é texto puro: a cópia vem do CSS, sem duplicar no HTML
  const texto = variant !== 'link' && typeof children === 'string' ? children : undefined;
  const content = (
    <>
      <span className={variant === 'link' ? undefined : styles.rotulo}><span data-texto={texto}>{children}</span></span>
      {icon && <span className={styles.icon}>{icon}</span>}
    </>
  );

  if (href) {
    return (
      <Link href={href} className={classe} data-botao="" {...props}>
        {content}
      </Link>
    );
  }

  return (
    <button className={classe} data-botao="" {...props}>
      {content}
    </button>
  );
}
