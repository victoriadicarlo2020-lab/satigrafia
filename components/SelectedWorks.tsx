"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, ArrowUpRight, Check, X } from "lucide-react";
import { CASES, type CaseStudy } from "@/data/curatedWorks";
import { preselectService } from "@/lib/events";
import { Crosshairs, SectionLabel } from "./ui";

const EASE = [0.22, 1, 0.36, 1] as const;

export default function SelectedWorks() {
  const [active, setActive] = useState<CaseStudy | null>(null);

  return (
    <section id="direcao" className="relative border-y border-line bg-card/30">
      <div className="relative mx-auto max-w-7xl px-4 py-24 md:px-8 md:py-32">
        <Crosshairs />
        <div className="mb-14 grid gap-6 md:grid-cols-12 md:items-end">
          <div className="md:col-span-8">
            <SectionLabel index="02">Selected Works</SectionLabel>
            <h2 className="font-display text-[clamp(2.4rem,7vw,5.5rem)] font-black leading-[0.9] tracking-[-0.04em]">
              Direção, vídeo <br />
              <span className="text-outline italic">&amp;</span> <span className="text-amber">fotografia.</span>
            </h2>
          </div>
          <p className="max-w-sm text-muted md:col-span-4 md:justify-self-end">
            Quatro projetos de ponta a ponta: conceito, captação, design e entrega.
          </p>
        </div>

        <ol className="space-y-5 md:space-y-8">
          {CASES.map((c, i) => (
            <li key={c.id}>
              <CaseCard data={c} index={i} onOpen={() => setActive(c)} />
            </li>
          ))}
        </ol>
      </div>

      <AnimatePresence>{active && <CaseDrawer data={active} onClose={() => setActive(null)} />}</AnimatePresence>
    </section>
  );
}

function CaseCard({ data, index, onOpen }: { data: CaseStudy; index: number; onOpen: () => void }) {
  const reverse = index % 2 === 1;
  return (
    <motion.article
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.9, ease: EASE }}
    >
      <button
        type="button"
        onClick={onOpen}
        data-cursor="[ VER CASE ]"
        aria-label={`Ver case: ${data.title}`}
        className="group grid w-full overflow-hidden rounded-[6px] border border-line bg-ink text-left outline-none transition-[border-color] duration-500 hover:border-amber/50 focus-visible:border-amber lg:grid-cols-12"
      >
        {/* Frame cinema 21:9 */}
        <div className={`relative aspect-[16/10] overflow-hidden bg-card sm:aspect-[21/9] lg:col-span-8 lg:aspect-auto lg:min-h-[26rem] ${reverse ? "lg:order-2" : ""}`}>
          <div className={`absolute inset-0 grid ${data.cover.length > 1 ? "grid-cols-3 gap-1" : ""}`}>
            {data.cover.map((img) => (
              <div key={img.src} className="relative overflow-hidden">
                <Image
                  src={img.src}
                  alt={img.alt}
                  fill
                  style={data.coverFocus ? { objectPosition: data.coverFocus } : undefined}
                  sizes={data.cover.length > 1 ? "(min-width: 1024px) 22vw, 33vw" : "(min-width: 1024px) 60vw, 100vw"}
                  className="object-cover transition-[transform,filter] duration-[1400ms] ease-[var(--ease-cine)] [filter:saturate(0.85)_brightness(0.85)] group-hover:scale-[1.08] group-hover:[filter:saturate(1.05)_brightness(1)]"
                />
              </div>
            ))}
          </div>
          {/* Letterbox: as barras recolhem no hover */}
          <span aria-hidden className="absolute inset-x-0 top-0 h-[9%] origin-top bg-ink transition-transform duration-700 ease-[var(--ease-cine)] group-hover:scale-y-0" />
          <span aria-hidden className="absolute inset-x-0 bottom-0 h-[9%] origin-bottom bg-ink transition-transform duration-700 ease-[var(--ease-cine)] group-hover:scale-y-0" />
          <span className="absolute left-4 top-[11%] font-mono text-[10px] uppercase tracking-[0.2em] text-paper/80 transition-all duration-700 group-hover:top-4">
            Case {data.index}
          </span>
          {/* Botão vivo */}
          <span className="absolute bottom-[11%] right-4 inline-flex items-center gap-2 rounded-full bg-amber px-4 py-2 text-sm font-semibold text-ink opacity-100 shadow-[0_10px_30px_-10px_rgba(245,184,0,0.8)] transition-all duration-500 group-hover:bottom-4 lg:translate-y-3 lg:opacity-0 lg:group-hover:translate-y-0 lg:group-hover:opacity-100">
            Ver case <ArrowUpRight className="size-4" />
          </span>
        </div>

        <div className={`flex flex-col gap-4 p-5 md:p-8 lg:col-span-4 ${reverse ? "lg:order-1 lg:border-r" : "lg:border-l"} border-line`}>
          <div className="flex items-start justify-between gap-4">
            <span className="font-display text-5xl font-black leading-none text-line transition-colors duration-500 group-hover:text-amber md:text-7xl">
              {data.index}
            </span>
            <span className="mt-1 text-right font-mono text-[10px] uppercase tracking-[0.18em] text-muted">
              {data.client}
              {data.year && <><br />{data.year}</>}
            </span>
          </div>
          <div className="lg:mt-auto">
            <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-amber">{data.discipline}</p>
            <h3 className="mt-2 font-display text-3xl font-black leading-[0.95] tracking-tight md:text-4xl">{data.title}</h3>
            <p className="mt-3 text-sm leading-relaxed text-muted">{data.summary}</p>
          </div>
        </div>
      </button>
    </motion.article>
  );
}

type Span = "full" | "half" | "center";

function galleryLayout(images: CaseStudy["gallery"]) {
  const out: { img: CaseStudy["gallery"][number]; span: Span }[] = [];
  let pending: number | null = null; // índice de um retrato esperando par
  images.forEach((img) => {
    if (img.w > img.h) {
      if (pending !== null) out[pending].span = "center";
      pending = null;
      out.push({ img, span: "full" });
    } else if (pending === null) {
      pending = out.push({ img, span: "half" }) - 1;
    } else {
      pending = null;
      out.push({ img, span: "half" });
    }
  });
  if (pending !== null) out[pending].span = "center";
  return out;
}

function CaseDrawer({ data, onClose }: { data: CaseStudy; onClose: () => void }) {
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = prev;
    };
  }, [onClose]);

  return (
    <motion.div className="fixed inset-0 z-[60]" role="dialog" aria-modal="true" aria-label={data.title}>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
        className="absolute inset-0 bg-ink/80 backdrop-blur-sm"
      />
      <motion.aside
        initial={{ x: "100%" }}
        animate={{ x: 0 }}
        exit={{ x: "100%" }}
        transition={{ duration: 0.6, ease: EASE }}
        className="absolute inset-y-0 right-0 flex w-full max-w-2xl flex-col overflow-y-auto border-l border-line bg-card"
      >
        <div className="sticky top-0 z-10 flex items-center justify-between border-b border-line bg-card/90 px-5 py-4 backdrop-blur md:px-8">
          <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-muted">
            Case {data.index} · <span className="text-amber">{data.discipline}</span>
          </p>
          <motion.button
            type="button"
            whileTap={{ scale: 0.9 }}
            onClick={onClose}
            aria-label="Fechar case"
            className="grid size-10 place-items-center rounded-full border border-line transition-colors hover:border-amber hover:text-amber"
          >
            <X className="size-4" />
          </motion.button>
        </div>

        <div className="px-5 pb-10 pt-8 md:px-8">
          <h3 className="font-display text-4xl font-black leading-[0.92] tracking-tight md:text-6xl">{data.title}</h3>
          <p className="mt-2 font-mono text-[11px] uppercase tracking-[0.18em] text-muted">
            {data.client}
            {data.year && ` · ${data.year}`}
          </p>

          {/* Galeria: paisagem ocupa a linha inteira; retratos lado a lado (um retrato sozinho fica centralizado) */}
          <div className="mt-8 grid grid-cols-2 gap-2">
            {galleryLayout(data.gallery).map(({ img, span }, i) => (
              <motion.div
                key={img.src}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.25 + i * 0.07, ease: EASE }}
                className={span === "full" ? "col-span-2" : span === "center" ? "col-span-2 mx-auto w-1/2" : ""}
              >
                <Image src={img.src} alt={img.alt} width={img.w} height={img.h} sizes="(min-width: 768px) 640px, 100vw" className="h-auto w-full rounded-[4px] bg-ink" />
              </motion.div>
            ))}
          </div>

          <div className="mt-10 grid gap-8 md:grid-cols-2">
            <div>
              <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-amber">Conceito</p>
              <p className="mt-3 leading-relaxed text-paper/85">{data.concept}</p>
            </div>
            <div>
              <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-amber">Entrega</p>
              <ul className="mt-3 space-y-2.5">
                {data.deliverables.map((d) => (
                  <li key={d} className="flex gap-2.5 text-sm leading-relaxed">
                    <Check className="mt-0.5 size-4 shrink-0 text-amber" /> {d}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {data.links && (
            <ul className="mt-8 flex flex-wrap gap-2">
              {data.links.map((l) => (
                <li key={l.url}>
                  <a
                    href={l.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-full border border-line px-3.5 py-2 text-xs transition-colors hover:border-amber hover:text-amber"
                  >
                    {l.label} <ArrowUpRight className="size-3.5" />
                  </a>
                </li>
              ))}
            </ul>
          )}
        </div>

        <div className="sticky bottom-0 mt-auto border-t border-line bg-card/95 p-4 backdrop-blur md:p-6">
          <motion.button
            type="button"
            whileTap={{ scale: 0.97 }}
            onClick={() => {
              onClose();
              preselectService(data.service);
            }}
            className="group relative inline-flex h-14 w-full items-center justify-center gap-2 overflow-hidden rounded-full bg-amber px-6 font-semibold text-ink shadow-[0_14px_40px_-14px_rgba(245,184,0,0.9)]"
          >
            <span aria-hidden className="absolute inset-0 translate-y-full bg-paper transition-transform duration-500 ease-[var(--ease-cine)] group-hover:translate-y-0" />
            <span className="relative">Quero esse padrão no meu projeto</span>
            <ArrowRight className="relative size-4 transition-transform group-hover:translate-x-1" />
          </motion.button>
        </div>
      </motion.aside>
    </motion.div>
  );
}
