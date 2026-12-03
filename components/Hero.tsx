"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import { motion, type MotionValue, useMotionValue, useReducedMotion, useScroll, useSpring, useTransform, type Variants } from "framer-motion";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import { PORTRAITS } from "@/data/curatedWorks";
import { scrollToId } from "@/lib/events";
import { Magnetic } from "./interactions";

const EASE = [0.22, 1, 0.36, 1] as const;

/** Headline quebrada em linhas; cada palavra sobe por trás de uma máscara. */
const HEADLINE: { w: string; style?: "amber" | "outline" }[][] = [
  [{ w: "Design" }, { w: "que" }, { w: "dirige" }],
  [{ w: "a" }, { w: "lente,", style: "outline" }, { w: "o" }, { w: "som", style: "outline" }],
  [{ w: "e" }, { w: "o" }, { w: "código.", style: "amber" }],
];

const wordV: Variants = {
  hidden: { y: "105%" },
  show: (i: number) => ({ y: "0%", transition: { duration: 1, delay: 0.25 + i * 0.07, ease: EASE } }),
};

const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.9, delay, ease: EASE },
});

export default function Hero() {
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const photoY = useTransform(scrollYProgress, [0, 1], [0, reduce ? 0 : 120]);
  const imgScale = useTransform(scrollYProgress, [0, 1], [1.08, reduce ? 1.08 : 1.22]);
  const textY = useTransform(scrollYProgress, [0, 1], [0, reduce ? 0 : -60]);

  let wordIndex = 0;

  return (
    <section ref={ref} id="topo" className="relative overflow-clip pt-28 md:pt-32">
      <div aria-hidden className="guide-cols pointer-events-none absolute inset-0 opacity-40 [mask-image:linear-gradient(to_bottom,black,transparent_85%)]" />

      <div className="relative mx-auto grid max-w-7xl gap-12 px-4 pb-16 md:px-8 lg:min-h-[calc(100svh-8rem)] lg:grid-cols-12 lg:items-center lg:gap-8">
        <motion.div style={{ y: textY }} className="relative min-w-0 lg:col-span-7">
          <motion.p {...fadeUp(0)} className="mb-8 flex flex-wrap items-center gap-x-3 gap-y-1 font-mono text-[11px] uppercase tracking-[0.22em] text-muted">
            <span className="flex items-center gap-2 text-amber">
              <span className="size-1.5 animate-pulse rounded-full bg-amber" /> Disponível para projetos
            </span>
            <span className="h-px w-6 bg-line" />
            Ribeirão Preto — SP
          </motion.p>

          <h1
            aria-label="Design que dirige a lente, o som e o código."
            className="font-display text-[clamp(2.6rem,10.5vw,4.6rem)] font-black leading-[0.9] tracking-[-0.045em] lg:text-[clamp(4rem,6.2vw,6.4rem)]"
          >
            {HEADLINE.map((line, li) => (
              <span key={li} aria-hidden className="block">
                {line.map((word) => {
                  const i = wordIndex++;
                  return (
                    <span key={i} className="mr-[0.22em] inline-block overflow-hidden pb-[0.08em] align-bottom last:mr-0">
                      <motion.span
                        custom={i}
                        variants={wordV}
                        initial="hidden"
                        animate="show"
                        className={`inline-block will-change-transform ${
                          word.style === "amber" ? "text-amber" : word.style === "outline" ? "text-outline italic" : ""
                        }`}
                      >
                        {word.w}
                      </motion.span>
                    </span>
                  );
                })}
              </span>
            ))}
          </h1>

          <motion.p {...fadeUp(1)} className="mt-8 max-w-xl text-base leading-relaxed text-muted md:text-lg">
            Sou <span className="text-paper">Cael</span> (
            <a href="https://www.instagram.com/satigrafia" target="_blank" rel="noopener noreferrer" className="text-paper underline decoration-line underline-offset-4 transition-colors hover:decoration-amber">
              @satigrafia
            </a>
            ). Uno direção de arte, audiovisual de cinema e engenharia web para transformar marcas, artistas e
            eventos em referências.
          </motion.p>

          <motion.div {...fadeUp(1.15)} className="mt-10 flex flex-col gap-3 sm:flex-row sm:items-center">
            <Magnetic>
              <motion.button
                type="button"
                onClick={() => scrollToId("orcamento")}
                whileTap={{ scale: 0.96 }}
                className="group relative inline-flex h-14 w-full items-center justify-center gap-3 overflow-hidden rounded-full bg-amber px-7 font-semibold text-ink shadow-[0_14px_40px_-14px_rgba(245,184,0,0.9)] sm:w-auto"
              >
                <span aria-hidden className="absolute inset-0 translate-y-full bg-paper transition-transform duration-500 ease-[var(--ease-cine)] group-hover:translate-y-0" />
                <span className="relative">Orçar meu projeto</span>
                <span className="relative grid size-7 place-items-center rounded-full bg-ink text-amber transition-transform duration-500 group-hover:rotate-45">
                  <ArrowUpRight className="size-4" />
                </span>
              </motion.button>
            </Magnetic>
            <motion.button
              type="button"
              onClick={() => scrollToId("posters")}
              whileTap={{ scale: 0.96 }}
              className="group inline-flex h-14 items-center justify-center gap-2 rounded-full border border-line px-7 font-semibold transition-colors duration-300 hover:border-paper"
            >
              Explorar vitrine
              <ArrowDown className="size-4 transition-transform duration-300 group-hover:translate-y-0.5" />
            </motion.button>
          </motion.div>
        </motion.div>

        <motion.div style={{ y: photoY }} className="relative mx-auto w-full max-w-md lg:col-span-5 lg:max-w-none">
          <ViewFinder scale={imgScale} />
        </motion.div>
      </div>
    </section>
  );
}

/** Foto com marcas de enquadramento de câmera: o quadro de foco e as guias seguem o mouse. */
function ViewFinder({ scale }: { scale: MotionValue<number> }) {
  const mx = useMotionValue(0.5);
  const my = useMotionValue(0.32);
  const fx = useSpring(mx, { stiffness: 180, damping: 22 });
  const fy = useSpring(my, { stiffness: 180, damping: 22 });
  const left = useTransform(fx, (v) => `${v * 100}%`);
  const top = useTransform(fy, (v) => `${v * 100}%`);
  const [readout, setReadout] = useState({ x: "0.50", y: "0.32" });
  const [active, setActive] = useState(false);

  return (
    <motion.div
      initial={{ clipPath: "inset(100% 0% 0% 0%)" }}
      animate={{ clipPath: "inset(0% 0% 0% 0%)" }}
      transition={{ duration: 1.4, delay: 0.3, ease: EASE }}
      onPointerMove={(e) => {
        if (e.pointerType !== "mouse") return;
        const r = e.currentTarget.getBoundingClientRect();
        const x = Math.min(1, Math.max(0, (e.clientX - r.left) / r.width));
        const y = Math.min(1, Math.max(0, (e.clientY - r.top) / r.height));
        mx.set(x);
        my.set(y);
        setReadout({ x: x.toFixed(2), y: y.toFixed(2) });
      }}
      onPointerEnter={() => setActive(true)}
      onPointerLeave={() => {
        setActive(false);
        mx.set(0.5);
        my.set(0.32);
        setReadout({ x: "0.50", y: "0.32" });
      }}
      className="relative aspect-[4/5] overflow-hidden rounded-[4px] bg-card"
    >
      <motion.div style={{ scale }} className="absolute inset-0">
        <Image
          src={PORTRAITS.hero.src}
          alt={PORTRAITS.hero.alt}
          fill
          preload
          sizes="(min-width: 1024px) 40vw, (min-width: 640px) 28rem, 100vw"
          className="object-cover"
        />
      </motion.div>
      <div aria-hidden className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink/80 via-ink/5 to-ink/30" />

      {/* Terços */}
      <div aria-hidden className={`pointer-events-none absolute inset-0 transition-opacity duration-500 ${active ? "opacity-100" : "opacity-40"}`}>
        <span className="absolute inset-y-0 left-1/3 w-px bg-paper/15" />
        <span className="absolute inset-y-0 left-2/3 w-px bg-paper/15" />
        <span className="absolute inset-x-0 top-1/3 h-px bg-paper/15" />
        <span className="absolute inset-x-0 top-2/3 h-px bg-paper/15" />
      </div>

      {/* Guias que seguem o mouse */}
      <motion.span aria-hidden style={{ left }} className={`pointer-events-none absolute inset-y-0 w-px bg-amber/40 transition-opacity duration-300 ${active ? "opacity-100" : "opacity-0"}`} />
      <motion.span aria-hidden style={{ top }} className={`pointer-events-none absolute inset-x-0 h-px bg-amber/40 transition-opacity duration-300 ${active ? "opacity-100" : "opacity-0"}`} />

      {/* Quadro de foco */}
      <motion.div aria-hidden style={{ left, top }} className="pointer-events-none absolute size-20 -translate-x-1/2 -translate-y-1/2">
        {["left-0 top-0 border-l border-t", "right-0 top-0 border-r border-t", "left-0 bottom-0 border-l border-b", "right-0 bottom-0 border-r border-b"].map((c) => (
          <span key={c} className={`absolute size-3 border-amber ${c}`} />
        ))}
        <span className="absolute left-1/2 top-1/2 size-1 -translate-x-1/2 -translate-y-1/2 rounded-full bg-amber" />
      </motion.div>

      {/* Cantos do enquadramento */}
      {["left-3 top-3 border-l-2 border-t-2", "right-3 top-3 border-r-2 border-t-2", "left-3 bottom-3 border-l-2 border-b-2", "right-3 bottom-3 border-r-2 border-b-2"].map((c) => (
        <span key={c} aria-hidden className={`pointer-events-none absolute size-6 border-paper/80 ${c}`} />
      ))}

      {/* HUD */}
      <div aria-hidden className="pointer-events-none absolute inset-x-6 top-6 flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.18em] text-paper/85">
        <span className="flex items-center gap-1.5">
          <span className="size-1.5 animate-pulse rounded-full bg-[#ff3b30]" /> Rec
        </span>
        <span>4:5 · Frame 001</span>
      </div>
      <div aria-hidden className="pointer-events-none absolute inset-x-6 bottom-6 flex items-end justify-between font-mono text-[10px] uppercase tracking-[0.18em] text-paper/85">
        <span>
          Cael · Direção
          <br />
          <span className="text-muted">Foto · Vídeo · Web</span>
        </span>
        <span className="tabular-nums text-amber">
          X {readout.x} / Y {readout.y}
        </span>
      </div>
    </motion.div>
  );
}
