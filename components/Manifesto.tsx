"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion, useScroll, useTransform, useReducedMotion } from "framer-motion";
import { PORTRAITS, TIMELINE } from "@/data/curatedWorks";
import { Crosshairs, SectionLabel } from "./ui";

const EASE = [0.22, 1, 0.36, 1] as const;

export default function Manifesto() {
  const [active, setActive] = useState(TIMELINE.length - 1);
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const imgY = useTransform(scrollYProgress, [0, 1], [reduce ? 0 : -40, reduce ? 0 : 40]);
  const item = TIMELINE[active];

  return (
    <section id="trajetoria" className="relative mx-auto max-w-7xl px-4 py-24 md:px-8 md:py-32">
      <Crosshairs />
      <div ref={ref} className="grid gap-12 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-4">
          <div className="relative aspect-[4/5] overflow-hidden rounded-[4px] bg-card lg:sticky lg:top-28">
            <motion.div style={{ y: imgY }} className="absolute -inset-y-12 inset-x-0">
              <Image
                src={PORTRAITS.about.src}
                alt={PORTRAITS.about.alt}
                fill
                sizes="(min-width: 1024px) 30vw, 100vw"
                className="object-cover"
              />
            </motion.div>
            <div aria-hidden className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink/80 via-transparent" />
            <p className="absolute bottom-4 left-4 right-4 font-mono text-[10px] uppercase tracking-[0.2em] text-paper/85">
              Cael · @satigrafia
              <br />
              <span className="text-amber">Ribeirão Preto — 016</span>
            </p>
          </div>
        </div>

        <div className="lg:col-span-8">
          <SectionLabel index="04">Manifesto &amp; Território</SectionLabel>
          <h2 className="font-display text-[clamp(1.75rem,3.6vw,3.25rem)] font-black leading-[1.02] tracking-[-0.025em]">
            Comecei colando cartaz de batalha de rima. <span className="text-muted">Hoje dirijo a imagem,</span>{" "}
            <span className="text-amber">o som e o código</span> <span className="text-muted">— sem perder a rua de vista.</span>
          </h2>

          {/* Linha do tempo interativa */}
          <div className="mt-14">
            <div className="relative" role="tablist" aria-label="Trajetória">
              <div aria-hidden className="absolute left-0 right-0 top-[7px] h-px bg-line" />
              <motion.div
                aria-hidden
                className="absolute left-0 top-[7px] h-px bg-amber"
                animate={{ width: `${(active / (TIMELINE.length - 1)) * 100}%` }}
                transition={{ duration: 0.6, ease: EASE }}
              />
              <ol className="relative grid grid-cols-5">
                {TIMELINE.map((t, i) => {
                  const on = i === active;
                  const passed = i <= active;
                  return (
                    <li key={t.tag} className={i === 0 ? "justify-self-start" : i === TIMELINE.length - 1 ? "justify-self-end" : "justify-self-center"}>
                      <motion.button
                        type="button"
                        role="tab"
                        aria-selected={on}
                        aria-controls="timeline-panel"
                        onClick={() => setActive(i)}
                        onPointerEnter={(e) => e.pointerType === "mouse" && setActive(i)}
                        whileTap={{ scale: 0.92 }}
                        className={`group flex flex-col gap-3 outline-none ${i === 0 ? "items-start" : i === TIMELINE.length - 1 ? "items-end" : "items-center"}`}
                      >
                        <span
                          className={`relative grid size-[15px] place-items-center rounded-full border transition-colors duration-300 ${
                            passed ? "border-amber bg-ink" : "border-line bg-ink group-hover:border-muted"
                          }`}
                        >
                          <span className={`size-[7px] rounded-full transition-all duration-300 ${on ? "scale-100 bg-amber" : passed ? "scale-75 bg-amber/60" : "scale-0 bg-muted"}`} />
                          {on && <span className="absolute inset-0 animate-ping rounded-full border border-amber/60" />}
                        </span>
                        <span className={`font-mono text-[10px] uppercase tracking-[0.16em] transition-colors sm:text-xs ${on ? "text-amber" : "text-muted group-hover:text-paper"} group-focus-visible:underline`}>
                          {t.tag}
                        </span>
                      </motion.button>
                    </li>
                  );
                })}
              </ol>
            </div>

            <div id="timeline-panel" role="tabpanel" aria-live="polite" className="relative mt-8 min-h-[11rem] overflow-hidden rounded-[6px] border border-line bg-card p-6 md:p-8">
              <AnimatePresence mode="wait" initial={false}>
                <motion.div
                  key={item.tag}
                  initial={{ opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.35, ease: EASE }}
                  className="grid gap-4 md:grid-cols-[11rem_1fr] md:gap-8"
                >
                  <p className="font-display text-4xl font-black leading-none tracking-tight text-amber md:text-5xl">{item.tag}</p>
                  <div>
                    <h3 className="font-display text-2xl font-extrabold md:text-3xl">{item.title}</h3>
                    <p className="mt-2 max-w-xl leading-relaxed text-muted">{item.text}</p>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>

            <ul className="mt-8 flex flex-wrap gap-2" aria-label="Território">
              {["Coletivo ART", "Interbatalhas 016", "Sesc Ribeirão Preto", "CUFA · Hip Hop 50 anos", "Cato Mídias"].map((t) => (
                <li key={t} className="rounded-full border border-line px-3.5 py-1.5 font-mono text-[10px] uppercase tracking-[0.16em] text-muted">
                  {t}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
