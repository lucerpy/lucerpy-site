'use client';

import { useEffect } from 'react';

// Um único ouvinte para todos os botões ([data-botao]), presentes ou criados depois:
//  --ex/--ey: ponto por onde o mouse entrou (ou saiu), de onde o preenchimento cresce;
//  --ax/--ay: atração leve em direção ao mouse.
// Só mexe em variáveis CSS; o clique não passa por aqui. Toque e movimento reduzido: nada.
const FORCA = 0.18;
const MAXIMO = 8; // px

export default function BotaoVivo() {
  useEffect(() => {
    const fino = window.matchMedia('(hover: hover) and (pointer: fine)');
    const reduz = window.matchMedia('(prefers-reduced-motion: reduce)');
    const alvo = (e) => (fino.matches && e.pointerType !== 'touch' && e.target instanceof Element ? e.target.closest('[data-botao]') : null);
    const limite = (v) => Math.max(-MAXIMO, Math.min(MAXIMO, v));
    const px = (b, nome, v) => b.style.setProperty(nome, `${Math.round(v * 10) / 10}px`);

    const borda = (e) => {
      const b = alvo(e);
      if (!b || b.contains(e.relatedTarget)) return; // andar entre filhos não é entrar nem sair
      const r = b.getBoundingClientRect();
      px(b, '--ex', Math.max(0, Math.min(r.width, e.clientX - r.left)) - r.width / 2);
      px(b, '--ey', Math.max(0, Math.min(r.height, e.clientY - r.top)) - r.height / 2);
      if (e.type === 'pointerout') {
        b.style.removeProperty('--ax');
        b.style.removeProperty('--ay');
      }
    };
    const atrai = (e) => {
      const b = alvo(e);
      if (!b || reduz.matches || b.matches(':disabled')) return;
      const r = b.getBoundingClientRect();
      // o centro sem a atração, para o botão não "fugir" do próprio deslocamento
      const cx = r.left + r.width / 2 - (parseFloat(b.style.getPropertyValue('--ax')) || 0);
      const cy = r.top + r.height / 2 - (parseFloat(b.style.getPropertyValue('--ay')) || 0);
      px(b, '--ax', limite((e.clientX - cx) * FORCA));
      px(b, '--ay', limite((e.clientY - cy) * FORCA));
    };

    document.addEventListener('pointerover', borda, { passive: true });
    document.addEventListener('pointerout', borda, { passive: true });
    document.addEventListener('pointermove', atrai, { passive: true });
    return () => {
      document.removeEventListener('pointerover', borda);
      document.removeEventListener('pointerout', borda);
      document.removeEventListener('pointermove', atrai);
    };
  }, []);

  return null;
}
