"use client";

/* Abertura "O Farol acende": canvas 2D (Faísca) + texto do hero.
   Substitui o shader LiquidMetal (WebGL pesado). Texto e botões iguais aos de antes. */

import * as React from "react";
import { motion, AnimatePresence, useReducedMotion } from "motion/react";
import { Gauge, Layers, Bot } from "lucide-react";
import Button from "@/components/Button/Button";
import Eyebrow from "@/components/Eyebrow/Eyebrow";
import BeamCanvas from "@/components/LightBeam/BeamCanvas";

const FEATURES = [
  { label: "Performance real", Icon: Gauge },
  { label: "Design sob medida", Icon: Layers },
  { label: "Automação com IA", Icon: Bot },
];

const HEADLINES = [
  { text: "Sites construídos pra carregar ", accent: "rápido." },
  { text: "Design pensado pra converter ", accent: "visitantes." },
  { text: "Automação que economiza ", accent: "seu tempo." },
];

function CyclingHeadline() {
  const reduced = useReducedMotion();
  const [index, setIndex] = React.useState(0);

  React.useEffect(() => {
    if (reduced) return;
    const id = setInterval(() => setIndex((i) => (i + 1) % HEADLINES.length), 3200);
    return () => clearInterval(id);
  }, [reduced]);

  const current = HEADLINES[reduced ? 0 : index];

  return (
    <h1 className="flex min-h-[5.6rem] w-full items-center justify-center text-balance text-center font-outfit text-[2.5rem] font-extrabold leading-[1.05] tracking-[-0.02em] text-white ipad:min-h-[8.5rem] ipad:text-[4rem] desktop-sm:min-h-[10.5rem] desktop-sm:text-[4.5rem]">
      {reduced ? (
        <span>
          {current.text}
          <span className="text-primary">{current.accent}</span>
        </span>
      ) : (
        <AnimatePresence mode="wait">
          <motion.span
            key={index}
            initial={{ opacity: 0, filter: "blur(8px)", y: 8 }}
            animate={{ opacity: 1, filter: "blur(0px)", y: 0 }}
            exit={{ opacity: 0, filter: "blur(8px)", y: -8 }}
            transition={{ duration: 0.4, ease: "easeOut" }}
          >
            {current.text}
            <span className="text-primary">{current.accent}</span>
          </motion.span>
        </AnimatePresence>
      )}
    </h1>
  );
}

export default function FarolHero() {
  const reduced = useReducedMotion();

  return (
    <section className="relative flex min-h-screen min-h-[100svh] w-full items-center justify-center overflow-hidden bg-[#0C0D11] px-6">
      <BeamCanvas />
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0"
        style={{ background: "radial-gradient(55% 50% at 50% 45%, rgba(12,13,17,0.62) 0%, rgba(12,13,17,0.35) 60%, rgba(12,13,17,0) 100%)" }}
      />

      <motion.div
        initial={reduced ? undefined : { opacity: 0, y: 16 }}
        animate={reduced ? undefined : { opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        className="relative z-10 mx-auto flex w-full max-w-4xl flex-col items-center gap-6 py-24 text-center"
      >
        <Eyebrow>Agência digital</Eyebrow>

        <CyclingHeadline />

        <p className="max-w-lg font-inter text-[16px] leading-[1.6] text-[#A1A1AA]">
          UX/UI, sites, landing pages e automações construídas com estratégia para transformar visitantes em clientes reais.
        </p>

        <div className="flex w-full max-w-[320px] flex-col gap-4 pt-2 ipad:w-auto ipad:max-w-none ipad:flex-row ipad:items-center">
          <Button href="/contato" variant="primary" className="w-full ipad:w-auto">
            Começar projeto →
          </Button>
          <Button href="/projetos" variant="secondary" className="w-full ipad:w-auto">
            Ver portfólio
          </Button>
        </div>

        <ul className="mt-6 flex flex-wrap items-center justify-center gap-x-8 gap-y-3 border-t border-[#2D3039] pt-6">
          {FEATURES.map(({ label, Icon }) => (
            <li key={label} className="flex items-center gap-2 font-outfit text-[12px] font-medium text-[#A1A1AA]">
              <Icon size={16} className="text-[#CCEC7B]" aria-hidden />
              {label}
            </li>
          ))}
        </ul>
      </motion.div>
    </section>
  );
}
