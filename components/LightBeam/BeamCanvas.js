"use client";

/* Feixe de luz: malha de pontos que um feixe lima acende. Canvas 2D, sem three.
   Toque/mouse apontam o feixe; rolagem abre o feixe e apaga a malha ao sair.
   Pausa fora da tela/aba, DPR <= 2, menos pontos no celular, parado com
   prefers-reduced-motion. */

import { useEffect, useRef } from "react";

export default function BeamCanvas() {
  const ref = useRef(null);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
    let w = 0, h = 0, dpr = 1, gap = 28;
    let angle = -Math.PI / 2; // atual
    let target = angle;
    let pointerAt = -1e9; // ms do último toque
    let open = 0.28; // meia-abertura do feixe (rad)
    let fade = 1; // 0..1 pela rolagem
    let raf = 0, visible = true, last = 0;

    const resize = () => {
      const r = canvas.getBoundingClientRect();
      w = r.width; h = r.height;
      dpr = Math.min(devicePixelRatio || 1, 2);
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      // celular: ~1k pontos no máximo
      gap = Math.max(w < 640 ? 26 : 28, Math.sqrt((w * h) / (w < 640 ? 900 : 2600)));
      draw(performance.now());
    };

    const draw = (t) => {
      const ox = w / 2, oy = h * 1.02; // lâmpada embaixo, ao centro
      const idle = t - pointerAt > 2500;
      if (still) target = -Math.PI / 2;
      else if (idle) target = -Math.PI / 2 + Math.sin(t / 2600) * 0.75;
      angle += (target - angle) * 0.08;
      const scroll = Math.min(1, Math.max(0, window.scrollY / (h * 0.9)));
      fade = 1 - scroll;
      const half = open + scroll * 0.5;
      ctx.clearRect(0, 0, w, h);
      const cols = Math.ceil(w / gap) + 1, rows = Math.ceil(h / gap) + 1;
      const maxD = Math.hypot(w, h);
      for (let j = 0; j < rows; j++) {
        for (let i = 0; i < cols; i++) {
          const x = i * gap + ((j & 1) ? gap / 2 : 0), y = j * gap;
          const dx = x - ox, dy = y - oy;
          let da = Math.atan2(dy, dx) - angle;
          da = Math.atan2(Math.sin(da), Math.cos(da));
          const d = Math.hypot(dx, dy);
          const k = Math.max(0, 1 - Math.abs(da) / half) * Math.max(0, 1 - d / (maxD * 0.95));
          const lit = k * k * fade;
          if (lit < 0.02) {
            ctx.fillStyle = "rgba(45,48,57,0.55)";
            ctx.fillRect(x - 1, y - 1, 2, 2);
          } else {
            const s = 1 + lit * 2.2;
            ctx.fillStyle = `rgba(204,236,123,${(0.25 + lit * 0.75).toFixed(2)})`;
            ctx.beginPath();
            ctx.arc(x, y, s, 0, 6.2832);
            ctx.fill();
          }
        }
      }
    };

    const loop = (t) => {
      raf = 0;
      if (!visible || document.hidden) return;
      if (t - last > (w < 640 ? 33 : 16)) { last = t; draw(t); }
      raf = requestAnimationFrame(loop);
    };
    const start = () => { if (!raf && !still) raf = requestAnimationFrame(loop); };

    const point = (e) => {
      if (still) return;
      const r = canvas.getBoundingClientRect();
      const a = Math.atan2(e.clientY - r.top - h * 1.02, e.clientX - r.left - w / 2);
      target = Math.max(-Math.PI + 0.25, Math.min(-0.25, a));
      pointerAt = performance.now();
    };
    const onScroll = () => { if (still || !raf) draw(performance.now()); };

    const io = new IntersectionObserver(([en]) => {
      visible = en.isIntersecting;
      if (visible) start();
    });
    io.observe(canvas);
    const ro = new ResizeObserver(resize);
    ro.observe(canvas);
    const onVis = () => !document.hidden && start();
    window.addEventListener("pointermove", point, { passive: true });
    window.addEventListener("pointerdown", point, { passive: true });
    window.addEventListener("scroll", onScroll, { passive: true });
    document.addEventListener("visibilitychange", onVis);
    resize();
    start();
    return () => {
      cancelAnimationFrame(raf);
      io.disconnect(); ro.disconnect();
      window.removeEventListener("pointermove", point);
      window.removeEventListener("pointerdown", point);
      window.removeEventListener("scroll", onScroll);
      document.removeEventListener("visibilitychange", onVis);
    };
  }, []);

  return <canvas ref={ref} aria-hidden style={{ position: "absolute", inset: 0, width: "100%", height: "100%", pointerEvents: "none", display: "block" }} />;
}
