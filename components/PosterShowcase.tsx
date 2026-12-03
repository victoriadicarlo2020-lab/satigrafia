"use client";

import { useCallback, useEffect, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion, useSpring } from "framer-motion";
import { ArrowLeft, ArrowRight, X } from "lucide-react";
import { POSTERS, type Poster } from "@/data/curatedWorks";
import { preselectService } from "@/lib/events";
import { Crosshairs, SectionLabel } from "./ui";
import { useFinePointer } from "./interactions";

const EASE = [0.22, 1, 0.36, 1] as const;

export default function PosterShowcase() {
  const [open, setOpen] = useState<number | null>(null);

  return (
    <section id="posters" className="relative mx-auto max-w-7xl px-4 py-24 md:px-8 md:py-32">
      <Crosshairs />
      <div className="mb-14 grid gap-6 md:grid-cols-12 md:items-end">
        <div className="md:col-span-7">
          <SectionLabel index="01">Design &amp; Posters</SectionLabel>
          <h2 className="font-display text-[clamp(2.4rem,7vw,5.5rem)] font-black leading-[0.9] tracking-[-0.04em]">
            Direção de arte <br />
            <span className="text-outline italic">que vira</span> <span className="text-amber">cartaz.</span>
          </h2>
        </div>
        <p className="max-w-md text-muted md:col-span-5 md:justify-self-end">
          Da colagem nas batalhas de rima à identidade de festivais e artistas. Cada peça nasce de um
          conceito e precisa funcionar sozinha, na rua ou no feed.
        </p>
      </div>

      {/* Masonry em colunas: preserva a proporção real de cada peça */}
      <ul className="columns-2 gap-3 md:columns-3 md:gap-5 lg:columns-4">
        {POSTERS.map((p, i) => (
          <li key={p.id} className="mb-3 break-inside-avoid md:mb-5">
            <PosterCard poster={p} index={i} onOpen={() => setOpen(i)} />
          </li>
        ))}
      </ul>

      <AnimatePresence>
        {open !== null && <PosterLightbox index={open} setIndex={setOpen} />}
      </AnimatePresence>
    </section>
  );
}

function PosterCard({ poster, index, onOpen }: { poster: Poster; index: number; onOpen: () => void }) {
  const fine = useFinePointer();
  const rx = useSpring(0, { stiffness: 200, damping: 18 });
  const ry = useSpring(0, { stiffness: 200, damping: 18 });

  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: 0.8, delay: (index % 4) * 0.08, ease: EASE }}
      className="[perspective:1000px]"
    >
      <motion.button
        type="button"
        onClick={onOpen}
        data-cursor="[ VER ARTE ]"
        aria-label={`Ver arte: ${poster.title}`}
        style={{ rotateX: rx, rotateY: ry }}
        whileTap={{ scale: 0.97 }}
        onPointerMove={(e) => {
          if (!fine) return;
          const r = e.currentTarget.getBoundingClientRect();
          ry.set(((e.clientX - r.left) / r.width - 0.5) * 14);
          rx.set(-((e.clientY - r.top) / r.height - 0.5) * 14);
        }}
        onPointerLeave={() => {
          rx.set(0);
          ry.set(0);
        }}
        className="group relative block w-full overflow-hidden rounded-[4px] border border-line bg-card text-left outline-none transition-[border-color,box-shadow] duration-500 [transform-style:preserve-3d] hover:border-amber/60 hover:shadow-[0_30px_60px_-30px_rgba(245,184,0,0.45)] focus-visible:border-amber"
      >
        <Image
          src={poster.image.src}
          alt={poster.image.alt}
          width={poster.image.w}
          height={poster.image.h}
          sizes="(min-width: 1024px) 22vw, (min-width: 768px) 30vw, 46vw"
          className="h-auto w-full transition-transform duration-700 ease-[var(--ease-cine)] group-hover:scale-[1.04]"
        />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink/90 via-ink/0 to-ink/0 opacity-0 transition-opacity duration-500 group-hover:opacity-100 max-md:opacity-100 max-md:from-ink/70" />
        <div className="pointer-events-none absolute inset-x-0 bottom-0 translate-y-2 p-3 opacity-0 transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100 max-md:translate-y-0 max-md:opacity-100 md:p-4">
          <p className="hidden font-mono text-[10px] uppercase tracking-[0.2em] text-amber md:block">{poster.kind}</p>
          <p className="font-display text-xs font-extrabold leading-tight md:mt-1 md:text-base">{poster.title}</p>
        </div>
        <span className="pointer-events-none absolute left-3 top-3 hidden font-mono md:block text-[10px] tracking-[0.2em] text-paper/70 mix-blend-difference">
          {String(index + 1).padStart(2, "0")}
        </span>
      </motion.button>
    </motion.div>
  );
}

function PosterLightbox({ index, setIndex }: { index: number; setIndex: (i: number | null) => void }) {
  const p = POSTERS[index];
  const total = POSTERS.length;
  const go = useCallback((d: number) => setIndex((index + d + total) % total), [index, total, setIndex]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setIndex(null);
      if (e.key === "ArrowRight") go(1);
      if (e.key === "ArrowLeft") go(-1);
    };
    window.addEventListener("keydown", onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = prev;
    };
  }, [go, setIndex]);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.3 }}
      role="dialog"
      aria-modal="true"
      aria-label={p.title}
      className="fixed inset-0 z-[60] flex flex-col bg-ink/95 backdrop-blur-md lg:flex-row"
      onClick={() => setIndex(null)}
    >
      <div className="relative flex min-h-0 flex-1 items-center justify-center p-4 pt-16 lg:p-12">
        <AnimatePresence mode="wait">
          <motion.div
            key={p.id}
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.98 }}
            transition={{ duration: 0.35, ease: EASE }}
            className="relative h-full w-full"
            onClick={(e) => e.stopPropagation()}
          >
            <Image src={p.image.src} alt={p.image.alt} fill sizes="(min-width: 1024px) 65vw, 100vw" quality={90} className="object-contain" />
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Ficha técnica */}
      <aside
        onClick={(e) => e.stopPropagation()}
        className="relative max-h-[45svh] shrink-0 overflow-y-auto border-t border-line bg-card p-6 lg:max-h-none lg:w-[380px] lg:border-l lg:border-t-0 lg:p-10"
      >
        <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-muted">
          Ficha técnica · {String(index + 1).padStart(2, "0")}/{total}
        </p>
        <h3 className="mt-3 font-display text-2xl font-black leading-tight lg:text-3xl">{p.title}</h3>
        <p className="mt-4 leading-relaxed text-paper/85">{p.concept}</p>
        <dl className="mt-6 grid grid-cols-2 gap-x-4 gap-y-4 border-t border-line pt-6 text-sm">
          <Spec label="Cliente" value={p.client} />
          <Spec label="Peça" value={p.kind} />
          <Spec label="Função" value={p.role} wide />
          {p.year && <Spec label="Ano" value={p.year} />}
        </dl>
        <motion.button
          type="button"
          whileTap={{ scale: 0.96 }}
          onClick={() => {
            setIndex(null);
            preselectService("design");
          }}
          className="mt-8 inline-flex w-full items-center justify-center gap-2 rounded-full bg-amber px-5 py-3.5 text-sm font-semibold text-ink transition hover:brightness-110"
        >
          Quero uma arte nesse nível <ArrowRight className="size-4" />
        </motion.button>
      </aside>

      {/* Controles */}
      <div className="absolute right-4 top-4 flex gap-2 lg:right-[396px]" onClick={(e) => e.stopPropagation()}>
        <CtrlButton label="Anterior" onClick={() => go(-1)}>
          <ArrowLeft className="size-4" />
        </CtrlButton>
        <CtrlButton label="Próxima" onClick={() => go(1)}>
          <ArrowRight className="size-4" />
        </CtrlButton>
        <CtrlButton label="Fechar" onClick={() => setIndex(null)}>
          <X className="size-4" />
        </CtrlButton>
      </div>
    </motion.div>
  );
}

function Spec({ label, value, wide }: { label: string; value: string; wide?: boolean }) {
  return (
    <div className={wide ? "col-span-2" : ""}>
      <dt className="font-mono text-[10px] uppercase tracking-[0.18em] text-muted">{label}</dt>
      <dd className="mt-1">{value}</dd>
    </div>
  );
}

function CtrlButton({ label, onClick, children }: { label: string; onClick: () => void; children: React.ReactNode }) {
  return (
    <motion.button
      type="button"
      aria-label={label}
      onClick={onClick}
      whileTap={{ scale: 0.9 }}
      className="grid size-11 place-items-center rounded-full border border-line bg-ink/80 transition-colors hover:border-amber hover:text-amber"
    >
      {children}
    </motion.button>
  );
}
