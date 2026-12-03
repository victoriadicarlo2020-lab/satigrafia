"use client";

import { motion } from "framer-motion";

const TICKS = Array.from({ length: 25 }, (_, i) => i);

/** Régua técnica entre seções: linha, marcações de grid e coordenadas de Ribeirão Preto. */
export default function GridDivider() {
  return (
    <div aria-hidden className="relative mx-auto max-w-7xl px-4 md:px-8">
      <div className="relative flex items-center justify-between gap-4 py-6 font-mono text-[10px] uppercase tracking-[0.2em] text-muted">
        <span className="shrink-0">21°10′S · 47°48′W</span>
        <span className="hidden shrink-0 sm:inline">Grid 12 col · 1440 / 4px</span>
        <span className="shrink-0 text-amber">↓ Vitrine 01</span>
      </div>
      <div className="relative h-4">
        <motion.span
          initial={{ scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1.4, ease: [0.22, 1, 0.36, 1] }}
          className="absolute inset-x-0 top-0 h-px origin-left bg-line"
        />
        <div className="absolute inset-x-0 top-0 flex justify-between">
          {TICKS.map((i) => (
            <span key={i} className={`w-px bg-line ${i % 6 === 0 ? "h-4 bg-muted/60" : "h-2"}`} />
          ))}
        </div>
      </div>
    </div>
  );
}
