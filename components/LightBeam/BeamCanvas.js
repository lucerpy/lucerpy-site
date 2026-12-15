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
    let angle = -Math.PI + 0.3; // começa apontando pra esquerda e varre até o centro
    const born = performance.now();
    let target = angle;
    let pointerAt = -1e9; // ms do último toque
    let open = 0.34; // meia-abertura do feixe (rad)
    let fade = 1; // 0..1 pela rolagem
    const pings = [];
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
      const L = Math.hypot(w, h);
      const sweep = still ? -1 : (t * 0.45) % (L * 1.15); // pulso que corre pelo feixe
      // pings de toque/clique: anéis que acendem a malha
      for (let n = pings.length - 1; n >= 0; n--) if (t - pings[n].t > 1500) pings.splice(n, 1);
      const cols = Math.ceil(w / gap) + 1, rows = Math.ceil(h / gap) + 1;
      for (let j = 0; j < rows; j++) {
        for (let i = 0; i < cols; i++) {
          const x = i * gap + ((j & 1) ? gap / 2 : 0), y = j * gap;
          const dx = x - ox, dy = y - oy;
          let da = Math.atan2(dy, dx) - angle;
          da = Math.atan2(Math.sin(da), Math.cos(da));
          const d = Math.hypot(dx, dy);
          const cone = Math.max(0, 1 - Math.abs(da) / half) * Math.max(0, 1 - d / (L * 0.95));
          let lit = cone * cone;
          if (cone > 0) lit += Math.max(0, 1 - Math.abs(d - sweep) / 70) * cone * 0.9;
          for (const p of pings) {
            const age = (t - p.t) / 1500;
            lit += Math.max(0, 1 - Math.abs(Math.hypot(x - p.x, y - p.y) - age * 520) / 38) * (1 - age);
          }
          lit = Math.min(1, lit) * fade;
          if (lit < 0.02) {
            ctx.fillStyle = "rgba(45,48,57,0.6)";
            ctx.fillRect(x - 1, y - 1, 2, 2);
          } else {
            ctx.fillStyle = `rgba(204,236,123,${(0.3 + lit * 0.7).toFixed(2)})`;
            ctx.beginPath();
            ctx.arc(x, y, 1 + lit * 2.8, 0, 6.2832);
            ctx.fill();
          }
        }
      }
      // luz de verdade: cone volumétrico + brilho da lâmpada
      ctx.globalCompositeOperation = "lighter";
      const g = ctx.createRadialGradient(ox, oy, 0, ox, oy, L * 0.9);
      g.addColorStop(0, `rgba(204,236,123,${(0.12 * fade).toFixed(3)})`);
      g.addColorStop(1, "rgba(204,236,123,0)");
      ctx.fillStyle = g;
      for (const k of [1, 0.8, 0.6, 0.4, 0.2]) {
        ctx.beginPath();
        ctx.moveTo(ox, oy);
        ctx.arc(ox, oy, L * 0.9, angle - half * k, angle + half * k);
        ctx.closePath();
        ctx.fill();
      }
      const lg = ctx.createRadialGradient(ox, oy, 0, ox, oy, 150);
      lg.addColorStop(0, `rgba(204,236,123,${(0.7 * fade).toFixed(3)})`);
      lg.addColorStop(1, "rgba(204,236,123,0)");
      ctx.fillStyle = lg;
      ctx.fillRect(ox - 150, oy - 150, 300, 300);
      ctx.globalCompositeOperation = "source-over";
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
      if (e.type === "pointerdown") { pings.push({ x: e.clientX - r.left, y: e.clientY - r.top, t: pointerAt }); if (pings.length > 3) pings.shift(); }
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
