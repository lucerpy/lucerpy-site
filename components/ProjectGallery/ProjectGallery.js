'use client';

import { useRef, useState } from 'react';
import Image from 'next/image';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import Button from '../Button/Button';
import { ProjectList } from '../ProjectShowcase/ProjectShowcase';
import styles from './ProjectGallery.module.css';

// Galeria que se percorre de lado: uma tela por vez. Arrastar (mouse), tocar e
// deslizar (celular), rolar (Shift + roda), setas do teclado e botões.
// "Ver em lista" mostra tudo em linhas. A lista continua no HTML (links e SEO).
// items: [{ href?, title, meta, description, image }]
export default function ProjectGallery({ items }) {
  const track = useRef(null);
  const drag = useRef(null);
  const [index, setIndex] = useState(0);
  const [list, setList] = useState(false);

  const slideWidth = () => track.current?.firstElementChild?.getBoundingClientRect().width ?? 0;

  const goTo = (i) => {
    const el = track.current;
    if (!el) return;
    const n = Math.max(0, Math.min(items.length - 1, i));
    const slide = el.children[n];
    el.scrollTo({ left: slide.offsetLeft - el.offsetLeft - parseFloat(getComputedStyle(el).paddingLeft), behavior: 'smooth' });
  };

  const onScroll = () => {
    const el = track.current;
    const w = slideWidth();
    if (!el || !w) return;
    setIndex(Math.max(0, Math.min(items.length - 1, Math.round(el.scrollLeft / (w + 24)))));
  };

  // arrastar com o mouse (toque e caneta já rolam sozinhos)
  const onPointerDown = (e) => {
    if (e.pointerType !== 'mouse' || e.button !== 0) return;
    drag.current = { x: e.clientX, left: track.current.scrollLeft, moved: false };
  };
  const onPointerMove = (e) => {
    const d = drag.current;
    if (!d) return;
    const dx = e.clientX - d.x;
    if (Math.abs(dx) > 4) {
      d.moved = true;
      track.current.dataset.dragging = 'true';
    }
    if (d.moved) track.current.scrollLeft = d.left - dx;
  };
  const endDrag = () => {
    if (drag.current?.moved) {
      // evita abrir o link no fim do arraste
      const stop = (ev) => ev.preventDefault();
      track.current.addEventListener('click', stop, { capture: true, once: true });
      setTimeout(() => track.current?.removeEventListener('click', stop, { capture: true }), 0);
    }
    delete track.current?.dataset.dragging;
    drag.current = null;
  };

  const onKeyDown = (e) => {
    if (e.key === 'ArrowRight') { e.preventDefault(); goTo(index + 1); }
    if (e.key === 'ArrowLeft') { e.preventDefault(); goTo(index - 1); }
    if (e.key === 'Home') { e.preventDefault(); goTo(0); }
    if (e.key === 'End') { e.preventDefault(); goTo(items.length - 1); }
  };

  return (
    <div className={styles.wrap}>
      <div hidden={list}>
        <div
          ref={track}
          className={styles.track}
          role="region"
          aria-roledescription="galeria"
          aria-label="Projetos, uma tela por vez. Use as setas para trocar."
          tabIndex={0}
          onScroll={onScroll}
          onKeyDown={onKeyDown}
          onPointerDown={onPointerDown}
          onPointerMove={onPointerMove}
          onPointerUp={endDrag}
          onPointerLeave={endDrag}
          onPointerCancel={endDrag}
        >
          {items.map((item, i) => (
            <article key={item.title} className={styles.slide} data-active={i === index} aria-label={`${i + 1} de ${items.length}: ${item.title}`}>
              <div className={styles.screen}>
                <Image
                  src={item.image}
                  alt={`${item.title}: tela do projeto`}
                  width={1200}
                  height={750}
                  sizes="(max-width: 992px) 86vw, 70vw"
                  priority={i === 0}
                  draggable={false}
                  className={styles.img}
                />
              </div>
              <div className={styles.caption}>
                <div>
                  <p className={styles.meta}>{item.meta}</p>
                  <h2 className={styles.title}>{item.title}</h2>
                </div>
                <div className={styles.captionText}>
                  <p>{item.description}</p>
                  {item.href && <Button href={item.href} variant="primary" tabIndex={i === index ? 0 : -1}>Ver o case</Button>}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>

      <div hidden={!list} className="container">
        <ProjectList items={items} />
      </div>

      <div className={`container ${styles.bar}`}>
        <p className={styles.count} aria-live="polite">{list ? `${items.length} projetos` : `${index + 1} de ${items.length}`}</p>
        <div className={styles.controls}>
          {!list && (
            <>
              <Button type="button" variant="secondary" className={styles.round} onClick={() => goTo(index - 1)} disabled={index === 0} aria-label="Projeto anterior"><ArrowLeft size={20} aria-hidden="true" /></Button>
              <Button type="button" variant="secondary" className={styles.round} onClick={() => goTo(index + 1)} disabled={index === items.length - 1} aria-label="Próximo projeto"><ArrowRight size={20} aria-hidden="true" /></Button>
            </>
          )}
          <Button type="button" variant="link" onClick={() => setList((v) => !v)} aria-pressed={list}>
            {list ? 'Ver em galeria' : 'Ver em lista'}
          </Button>
        </div>
      </div>
    </div>
  );
}
