"use client";

/* Abertura: parede de telas reais acendida por um feixe de luz (WebGL/three).
   O 3D só carrega depois do primeiro quadro (o título é o LCP) e não carrega em
   conexão lenta. Sem props; preenche o pai (position:absolute, inset:0). */

import { useEffect, useState } from "react";
import dynamic from "next/dynamic";
import { isSlowConnection } from "@/lib/connection";

const WallScene = dynamic(() => import("./WallScene"), { ssr: false });

export default function BeamCanvas() {
  const [go, setGo] = useState(false);

  useEffect(() => {
    if (isSlowConnection()) return;
    const run = () => setGo(true);
    // espera o título pintar; timeout garante que não fica para sempre
    const id = window.requestIdleCallback ? requestIdleCallback(run, { timeout: 800 }) : setTimeout(run, 300);
    return () => (window.cancelIdleCallback ? cancelIdleCallback(id) : clearTimeout(id));
  }, []);

  return (
    <div aria-hidden style={{ position: "absolute", inset: 0, overflow: "hidden", pointerEvents: "none", background: "#0C0D11" }}>
      {go && <WallScene />}
    </div>
  );
}
