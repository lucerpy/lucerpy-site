"use client";

/* Abertura: parede de telas reais acesa por um feixe de luz (WebGL/three).
   - O 3D só carrega depois do primeiro quadro (o título é o LCP).
   - Movimento reduzido, sem WebGL ou conexão lenta: imagem parada da parede acesa.
   Sem props; preenche o pai (position:absolute, inset:0, pointer-events:none). */

import { useEffect, useState } from "react";
import dynamic from "next/dynamic";
import { isSlowConnection } from "@/lib/connection";

const WallScene = dynamic(() => import("./WallScene"), { ssr: false });

function hasWebGL() {
  try {
    const c = document.createElement("canvas");
    return !!(c.getContext("webgl2") || c.getContext("webgl"));
  } catch {
    return false;
  }
}

export default function BeamCanvas() {
  // 'wait' = SSR/antes de decidir; 'poster' = imagem parada; 'live' = 3D
  const [mode, setMode] = useState("wait");

  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches || isSlowConnection() || !hasWebGL()) {
      setMode("poster");
      return;
    }
    const run = () => setMode("live");
    // espera o título pintar; o timeout garante que não fica esperando para sempre
    const id = window.requestIdleCallback ? requestIdleCallback(run, { timeout: 800 }) : setTimeout(run, 300);
    return () => (window.cancelIdleCallback ? cancelIdleCallback(id) : clearTimeout(id));
  }, []);

  return (
    <div aria-hidden style={{ position: "absolute", inset: 0, overflow: "hidden", pointerEvents: "none", background: "#0C0D11" }}>
      {mode === "poster" && (
        <picture>
          <source media="(max-width: 700px)" srcSet="/hero/parede-m.jpg" />
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/hero/parede-d.jpg" alt="" width={1600} height={900} decoding="async" style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }} />
        </picture>
      )}
      {mode === "live" && <WallScene />}
    </div>
  );
}
