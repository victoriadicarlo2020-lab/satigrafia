"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import { whatsappLink } from "@/lib/site";
import { WhatsAppIcon } from "./ui";

const SERVICES = ["Ensaios", "Videoclipes", "Eventos e cultura", "Direção de arte", "Design"];

const fade = (delay = 0) => ({
  initial: { opacity: 0, y: 24 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] as const },
});

export default function Hero() {
  return (
    <section id="topo" className="relative overflow-hidden pt-16">
      <div className="mx-auto grid max-w-7xl gap-10 px-5 pb-16 pt-10 md:px-8 lg:min-h-[calc(100svh-4rem)] lg:grid-cols-12 lg:items-center lg:gap-6 lg:pb-20">
        {/* Texto */}
        <div className="min-w-0 lg:col-span-7">
          <motion.p {...fade(0)} className="mb-6 font-mono text-xs uppercase tracking-[0.2em] text-muted">
            Cael · @satigrafia · Ribeirão Preto – SP
          </motion.p>

          <motion.h1
            {...fade(0.08)}
            className="font-display text-[clamp(2.5rem,10.5vw,4.5rem)] lg:text-[clamp(4rem,6.2vw,6rem)] font-black uppercase leading-[0.88] tracking-[-0.03em]"
          >
            Fotografia
            <br />
            <span className="text-amber">&amp;</span> Audiovisual
          </motion.h1>

          <motion.p {...fade(0.16)} className="mt-8 max-w-xl text-lg leading-relaxed text-muted">
            Faço ensaios, videoclipes, cobertura de eventos e direção criativa para artistas,
            marcas e projetos culturais. Acompanho do planejamento à entrega.
          </motion.p>

          <motion.ul {...fade(0.22)} className="mt-6 flex flex-wrap gap-2" aria-label="Serviços">
            {SERVICES.map((s) => (
              <li key={s} className="rounded-full border border-line px-3 py-1 text-xs text-muted">
                {s}
              </li>
            ))}
          </motion.ul>

          <motion.div {...fade(0.3)} className="mt-10 flex flex-col gap-3 sm:flex-row">
            <a
              href="#trabalhos"
              className="inline-flex items-center justify-center gap-2 rounded-full bg-paper px-6 py-3.5 font-semibold text-ink transition hover:bg-amber"
            >
              Ver trabalhos
              <ArrowDown className="size-4" />
            </a>
            <a
              href={whatsappLink("Olá, Cael! Vi seu portfólio e quero orçar um trabalho de foto/vídeo.")}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-full border border-line px-6 py-3.5 font-semibold transition hover:border-amber hover:text-amber"
            >
              <WhatsAppIcon className="size-4" />
              Pedir orçamento
              <ArrowUpRight className="size-4" />
            </a>
          </motion.div>
        </div>

        {/* Foto */}
        <motion.div
          initial={{ opacity: 0, scale: 0.97 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
          className="relative lg:col-span-5"
        >
          <div className="group relative aspect-[4/5] overflow-hidden rounded-sm bg-card">
            <Image
              src="/portfolio/cael-camera.jpg"
              alt="Cael segurando uma câmera Canon na frente do rosto"
              fill
              priority
              sizes="(min-width: 1024px) 40vw, 100vw"
              className="lowkey object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-ink/70 via-transparent to-transparent" />
            <p className="absolute bottom-4 left-4 right-4 font-mono text-[11px] uppercase tracking-[0.18em] text-paper/80">
              Fotógrafo · Videomaker · Diretor de arte
            </p>
          </div>
          <span className="absolute -left-3 -top-3 hidden h-16 w-16 border-l-2 border-t-2 border-amber lg:block" />
        </motion.div>
      </div>

      {/* Faixa com números/fatos */}
      <div className="border-y border-line">
        <dl className="mx-auto grid max-w-7xl grid-cols-1 divide-y divide-line px-5 sm:grid-cols-3 sm:divide-x sm:divide-y-0 md:px-8">
          {[
            ["Desde 2021", "na área criativa"],
            ["Sesc Ribeirão Preto", "oficina Canva para Curiosos (2024)"],
            ["Cato Mídias", "agência que fundei com a Tori"],
          ].map(([t, d]) => (
            <div key={t} className="py-5 sm:px-6 sm:first:pl-0">
              <dt className="font-display text-lg font-extrabold">{t}</dt>
              <dd className="text-sm text-muted">{d}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
