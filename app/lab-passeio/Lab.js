"use client";
import { useEffect, useRef } from "react";
import LogoScene from "@/components/LightBeam/LogoScene";
// simula o #viagem do Farol: palco sticky + --cena pela rolagem
export default function Lab() {
  const ref = useRef(null);
  useEffect(() => {
    const el = ref.current;
    const f = () => { const p = Math.min(1, Math.max(0, -el.getBoundingClientRect().top / (el.offsetHeight - innerHeight))); el.style.setProperty("--cena", String(p)); };
    f(); addEventListener("scroll", f, { passive: true }); return () => removeEventListener("scroll", f);
  }, []);
  return (
    <div id="viagem" ref={ref} style={{ position: "relative", height: "300svh", background: "#ffffff" }}>
      <div style={{ position: "sticky", top: 0, height: "100svh", overflow: "hidden" }}>
        <style>{`.areaLab{position:absolute;left:24px;right:24px;top:80px;height:calc(100svh - 296px)}@media(min-width:800px){.areaLab{left:69px;right:69px;top:auto;bottom:0;height:46%}}`}</style>
        <div data-area-palavra className="areaLab" />
        <LogoScene />
      </div>
    </div>
  );
}
