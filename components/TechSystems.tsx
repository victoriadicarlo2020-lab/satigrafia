"use client";

import { motion, useSpring } from "framer-motion";
import { ArrowRight, ArrowUpRight, Lock, RotateCw } from "lucide-react";
import { TECH_SERVICES } from "@/data/curatedWorks";
import { CATO_SITE } from "@/lib/site";
import { preselectService } from "@/lib/events";
import CatoEmblem from "./CatoEmblem";
import { useFinePointer } from "./interactions";

const EASE = [0.22, 1, 0.36, 1] as const;

export default function TechSystems() {
  return (
    <section id="web" className="relative px-3 py-24 md:px-6 md:py-32">
      <div className="relative mx-auto max-w-[88rem] overflow-hidden rounded-[10px] bg-paper text-ink">
        <div aria-hidden className="pointer-events-none absolute inset-0 opacity-60 [background-image:linear-gradient(to_right,rgba(10,10,12,0.07)_1px,transparent_1px),linear-gradient(to_bottom,rgba(10,10,12,0.07)_1px,transparent_1px)] [background-size:48px_48px]" />

        <div className="relative grid gap-12 p-6 py-14 md:p-12 lg:grid-cols-12 lg:gap-10 lg:p-16">
          <div className="lg:col-span-5">
            <p className="mb-6 flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.22em] text-ink/60">
              <span className="text-ink">[03]</span>
              <span className="h-px w-8 bg-ink/20" />
              Web &amp; IA
            </p>
            <h2 className="font-display text-[clamp(2.6rem,7vw,5.8rem)] font-black leading-[0.88] tracking-[-0.045em]">
              Sites, <br />
              sistemas <br />
              <span className="relative inline-block">
                &amp; IA
                <motion.span
                  initial={{ scaleX: 0 }}
                  whileInView={{ scaleX: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 1, delay: 0.3, ease: EASE }}
                  className="absolute -bottom-1 left-0 h-[0.14em] w-full origin-left bg-amber"
                />
              </span>
            </h2>
            <p className="mt-8 max-w-md text-lg leading-relaxed text-ink/70">
              O mesmo olhar que dirige a câmera desenha a interface e escreve o código. Menos gente no
              meio, sites mais rápidos e automações que trabalham para vender.
            </p>

            <ol className="mt-10 border-t border-ink/15">
              {TECH_SERVICES.map((s, i) => (
                <motion.li
                  key={s.title}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-40px" }}
                  transition={{ duration: 0.6, delay: i * 0.08, ease: EASE }}
                  className="group grid grid-cols-[2.5rem_1fr] gap-x-2 border-b border-ink/15 py-5"
                >
                  <span className="font-mono text-xs text-ink/40 transition-colors group-hover:text-ink">0{i + 1}</span>
                  <div>
                    <h3 className="font-display text-xl font-extrabold">{s.title}</h3>
                    <p className="mt-1 text-sm leading-relaxed text-ink/65">{s.text}</p>
                  </div>
                </motion.li>
              ))}
            </ol>
          </div>

          <div className="flex flex-col gap-6 lg:col-span-7 lg:pt-16">
            <BrowserPreview />
            <div className="flex flex-col gap-3 sm:flex-row">
              <motion.button
                type="button"
                whileTap={{ scale: 0.96 }}
                onClick={() => preselectService("web")}
                className="group inline-flex h-14 items-center justify-center gap-2 rounded-full bg-ink px-7 font-semibold text-paper transition-colors hover:bg-amber hover:text-ink"
              >
                Orçar site ou sistema
                <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
              </motion.button>
              <a
                href={CATO_SITE}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-14 items-center justify-center gap-2 rounded-full border border-ink/25 px-7 font-semibold transition-colors hover:border-ink"
              >
                Ver realliving.website ao vivo <ArrowUpRight className="size-4" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/** Mockup de navegador do case realliving.website. Inclina com o mouse; clique abre o site. */
function BrowserPreview() {
  const fine = useFinePointer();
  const rx = useSpring(0, { stiffness: 140, damping: 18 });
  const ry = useSpring(0, { stiffness: 140, damping: 18 });

  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.9, ease: EASE }}
      className="[perspective:1400px]"
    >
      <motion.div
        style={{ rotateX: rx, rotateY: ry }}
        onPointerMove={(e) => {
          if (!fine) return;
          const r = e.currentTarget.getBoundingClientRect();
          ry.set(((e.clientX - r.left) / r.width - 0.5) * 8);
          rx.set(-((e.clientY - r.top) / r.height - 0.5) * 8);
        }}
        onPointerLeave={() => {
          rx.set(0);
          ry.set(0);
        }}
        className="overflow-hidden rounded-[10px] border border-ink/80 bg-ink text-paper shadow-[0_50px_100px_-40px_rgba(10,10,12,0.6)]"
      >
        {/* Barra do navegador */}
        <div className="flex items-center gap-3 border-b border-line bg-card px-4 py-3">
          <div className="flex gap-1.5">
            <span className="size-2.5 rounded-full bg-[#ff5f57]" />
            <span className="size-2.5 rounded-full bg-[#febc2e]" />
            <span className="size-2.5 rounded-full bg-[#28c840]" />
          </div>
          <div className="flex min-w-0 flex-1 items-center gap-2 rounded-full bg-ink px-3 py-1.5 font-mono text-[11px] text-muted">
            <Lock className="size-3 shrink-0 text-amber" />
            <span className="truncate">realliving.website</span>
          </div>
          <RotateCw className="size-3.5 text-muted" />
        </div>

        {/* Viewport */}
        <div className="relative grid min-h-[22rem] place-items-center overflow-clip px-6 pb-16 pt-10 md:min-h-[26rem]">
          <div aria-hidden className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_45%,rgba(245,184,0,0.16),transparent_60%)]" />
          <div aria-hidden className="pointer-events-none absolute inset-0 opacity-[0.07] [background-image:linear-gradient(to_right,#f4f2ed_1px,transparent_1px),linear-gradient(to_bottom,#f4f2ed_1px,transparent_1px)] [background-size:32px_32px] [mask-image:radial-gradient(circle_at_center,black,transparent_70%)]" />
          <CatoEmblem sizeClassName="size-52 md:size-64" />
          <div className="absolute inset-x-4 bottom-4 hidden items-center justify-between font-mono text-[10px] uppercase tracking-[0.18em] text-muted md:flex">
            <span>Case · Cato Mídias</span>
            <span className="text-amber">Design + código</span>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}
