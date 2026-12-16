import Link from 'next/link';
import Image from 'next/image';
import Lit from '../Lit/Lit';
import styles from './ServiceBands.module.css';

// Uma janela por serviço: a palavra gigante e, quando a janela entra na tela, a
// tela real daquele trabalho abre embaixo dela.
// items: [{ title, description, image, project?, href? }]
// project/href só quando o case comprova o serviço (mostra "Em projeto: nome").
export default function ServiceBands({ items, priorityFirst = false }) {
  return (
    <div>
      {items.map((svc, i) => (
        <Lit key={svc.title} as="article" className={`${styles.window} ${i % 2 ? styles.flip : ''}`}>
          <div className="container">
            <h2 className={styles.word}>{svc.title}</h2>
            <div className={styles.body}>
              <div className={styles.text}>
                <p className={styles.desc}>{svc.description}</p>
                {svc.project && svc.href && (
                  <p className={styles.caption}>
                    Em projeto: <Link href={svc.href} className={styles.link}>{svc.project}</Link>
                  </p>
                )}
              </div>
              <div className={styles.screen}>
                <Image
                  src={svc.image}
                  alt={svc.project ? `${svc.project}: tela do projeto` : 'Tela de um projeto da Lucerpy'}
                  width={1200}
                  height={750}
                  sizes="(max-width: 992px) 100vw, 66vw"
                  priority={priorityFirst && i === 0}
                  className={styles.img}
                />
              </div>
            </div>
          </div>
        </Lit>
      ))}
    </div>
  );
}
