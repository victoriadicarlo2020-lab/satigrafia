"use client";

import {
  motion,
  useAnimationFrame,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
  useVelocity,
} from "framer-motion";
import { useRef } from "react";

const ROW_1 = [
  "Desde 2021 na área criativa",
  "Atuação no setor cultural",
  "Sesc Ribeirão Preto",
  "Biblioteca Sinhá Junqueira",
  "Feira Internacional do Livro de Ribeirão Preto",
  "CUFA",
  "Agência Cato Mídias",
];

const ROW_2 = [
  "Fotografia",
  "Videomaker",
  "Direção de Arte",
  "Social Media",
  "Motion & Design",
  "Sites & Sistemas",
  "Inteligência Artificial",
];

const COPIES = 4;

/** Mantém v dentro de [min, max) — é o que deixa o loop sem emenda. */
const wrap = (min: number, max: number, v: number) => {
  const range = max - min;
  return ((((v - min) % range) + range) % range) + min;
};

/**
 * Fileira que corre sozinha e acelera conforme a velocidade da rolagem.
 * baseVelocity em % da largura de uma cópia por segundo (negativo = vai pra esquerda).
 */
function Row({
  items,
  baseVelocity,
  variant,
}: {
  items: string[];
  baseVelocity: number;
  variant: "display" | "mono";
}) {
  const reduce = useReducedMotion();
  const baseX = useMotionValue(0);
  const { scrollY } = useScroll();
  const scrollVelocity = useVelocity(scrollY);
  const smoothVelocity = useSpring(scrollVelocity, { damping: 50, stiffness: 400 });
  const boost = useTransform(smoothVelocity, [0, 1000], [0, 4], { clamp: false });
  const direction = useRef(1);

  const copyPct = 100 / COPIES;
  const x = useTransform(baseX, (v) => `${wrap(-copyPct, 0, v)}%`);

  useAnimationFrame((_, delta) => {
    if (reduce) return;
    let move = direction.current * baseVelocity * (delta / 1000);
    // rolar para cima inverte, rolar para baixo mantém — as fileiras seguem opostas entre si
    const b = boost.get();
    if (b < 0) direction.current = -1;
    else if (b > 0) direction.current = 1;
    move += direction.current * move * b;
    baseX.set(baseX.get() + move * (copyPct / 100));
  });

  return (
    <div className="mask-fade-x overflow-hidden">
      <motion.div style={{ x }} className="flex w-max">
        {Array.from({ length: COPIES }).map((_, copy) => (
          <ul key={copy} aria-hidden={copy > 0} className="flex shrink-0 items-center">
            {items.map((item) => (
              <li key={item} className="flex items-center">
                {variant === "display" ? (
                  <span className="cursor-default whitespace-nowrap px-6 font-display text-3xl font-extrabold uppercase tracking-tight text-paper/30 transition-[color,text-shadow] duration-300 hover:text-paper hover:[text-shadow:0_0_24px_rgba(245,158,11,0.55)] md:px-8 md:text-5xl">
                    {item}
                  </span>
                ) : (
                  <span className="cursor-default whitespace-nowrap rounded-full border border-transparent px-4 py-1.5 font-mono text-xs uppercase tracking-[0.2em] text-muted transition-[color,border-color,box-shadow] duration-300 hover:border-amber hover:text-amber hover:shadow-[0_0_18px_-4px_rgba(245,158,11,0.6)] md:text-sm">
                    {item}
                  </span>
                )}
                <span
                  aria-hidden
                  className={variant === "display" ? "size-2 rotate-45 bg-amber" : "size-1 rounded-full bg-amber/70"}
                />
              </li>
            ))}
          </ul>
        ))}
      </motion.div>
    </div>
  );
}

export default function Marquee() {
  return (
    <section aria-label="Atuação e especialidades" className="relative border-y border-line bg-ink py-6 md:py-8">
      {/* Texto completo para leitores de tela (as fileiras animadas são decorativas) */}
      <p className="sr-only">
        {ROW_1.join(", ")}. Especialidades: {ROW_2.join(", ")}.
      </p>
      <div aria-hidden className="space-y-3 md:space-y-4">
        <Row items={ROW_1} baseVelocity={-3} variant="display" />
        <div className="mx-auto h-px max-w-7xl bg-line" />
        <Row items={ROW_2} baseVelocity={4} variant="mono" />
      </div>
    </section>
  );
}
