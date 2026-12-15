'use client';

import { useState } from 'react';
import styles from './Card.module.css';
import Link from 'next/link';
import Image from 'next/image';

export default function Card({
  type = 'service', // 'service' | 'project' | 'post'
  number,
  icon,
  tag,
  title,
  description,
  image,
  imagePlaceholder,
  href,
  metrics,
  date,
  featured = false
}) {
  const isService = type === 'service';
  // Cards without a real destination (service cards, concept projects with
  // no case page) render as a plain div — a card that looks clickable but
  // leads to "#" is a false affordance, not a real link.
  const Wrapper = href ? Link : 'div';
  const wrapperProps = href ? { href } : {};
  const [loaded, setLoaded] = useState(false);

  return (
    <Wrapper {...wrapperProps} className={`${styles.card} ${styles[type]} ${featured ? styles.featured : ''}`}>
      {!isService && (
        <div className={styles.imageWrapper}>
           {image ? (
             <Image
               src={image}
               alt={title}
               fill
               sizes={featured ? "(max-width: 1024px) 100vw, 60vw" : "(max-width: 768px) 100vw, 40vw"}
               // scale, not opacity: an opacity:0 start makes Chrome skip
               // the element as an LCP candidate on first paint (bit us on
               // the hero h1 already) - transform doesn't touch layout size,
               // so it's paint-safe while still giving the pop-in motion.
               className={`${styles.image} ${loaded ? styles.imagePopped : ''}`}
               onLoad={() => setLoaded(true)}
             />
           ) : (
             <div className={styles.imagePlaceholder} style={{ background: imagePlaceholder || 'linear-gradient(to bottom right, #16181F, #0C0D11)' }}></div>
           )}
        </div>
      )}
      
      <div className={styles.content}>
        {isService && (icon || number) && (
          <div className={styles.serviceHead}>
            {icon && <span className={styles.icon} aria-hidden="true">{icon}</span>}
            {number && <span className={styles.number}>{number}</span>}
          </div>
        )}
        {tag && <span className={styles.tag}>{tag}</span>}
        
        <h3 className={styles.title}>{title}</h3>
        <p className={styles.description}>{description}</p>
        {date && (
          <time dateTime={date} className={styles.date}>
            {new Date(date).toLocaleDateString('pt-BR', { timeZone: 'UTC' })}
          </time>
        )}

        {metrics && (
          <div className={styles.metrics}>
            {metrics.map((metric, i) => (
              <div key={i} className={styles.metric}>
                <span className={styles.metricValue}>{metric.value}</span>
                <span className={styles.metricLabel}>{metric.label}</span>
              </div>
            ))}
          </div>
        )}
      </div>
    </Wrapper>
  );
}
