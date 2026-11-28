"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowUpRight, Check } from "lucide-react";
import { CATO_SITE, INSTAGRAM, whatsappLink } from "@/lib/site";
import { InstagramIcon, SectionLabel } from "./ui";

const TIMELINE = [
  {
    tag: "Começo",
    title: "Hip hop e o coletivo ART",
    text: "Meu primeiro contato com design foi fazendo cartazes e capas para batalhas de rima em Ribeirão Preto. Daí vieram a fotografia, o vídeo e a direção de arte.",
  },
  {
    tag: "2021",
    title: "Trabalho criativo profissional",
    text: "Identidade visual, peças gráficas, fotos e vídeos para marcas, artistas e projetos culturais.",
  },
  {
    tag: "2023",
    title: "Interbatalhas 016",
    text: "Idealizei e produzi, com a Tori, a edição que reuniu as organizações de batalha da cidade. Fui mestre de cerimônia e designer do evento.",
  },
  {
    tag: "2024",
    title: "Oficina no Sesc Ribeirão Preto",
    text: "Criei e conduzi a oficina “Canva para Curiosos”: quatro encontros, duas turmas com mais de 15 alunos cada.",
  },
  {
    tag: "Hoje",
    title: "Publicidade e Propaganda",
    text: "Estudo Publicidade em Ribeirão Preto e sigo com trabalhos autorais, a Cato Mídias e projetos de desenvolvimento web.",
  },
];

const TOOLS = [
  "Photoshop", "Lightroom", "Premiere", "After Effects", "DaVinci Resolve",
  "CapCut", "Canva", "Engenharia de prompt",
];

const ROUTES = {
  cael: [
    "Ensaios e retratos",
    "Videoclipes e projetos autorais",
    "Cobertura de shows e eventos culturais",
    "Identidade visual e direção de arte",
    "Sites, sistemas e automações com IA",
  ],
  cato: [
    "Conteúdo mensal para bares e restaurantes",
    "Fotos de cardápio e Reels de promoção",
    "Gestão de redes sociais contínua",
    "Comércio e negócios locais",
  ],
};

export default function About() {
  return (
    <section id="sobre" className="mx-auto max-w-7xl px-5 py-24 md:px-8 md:py-32">
      <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
        {/* Retrato */}
        <div className="lg:col-span-5">
          <div className="group relative aspect-[4/5] overflow-hidden rounded-sm bg-card lg:sticky lg:top-24">
            <Image
              src="/portfolio/cael-retrato.jpg"
              alt="Retrato de Cael em frente a um grafite colorido"
              fill
              sizes="(min-width: 1024px) 40vw, 100vw"
              className="lowkey object-cover"
            />
          </div>
        </div>

        <div className="lg:col-span-7">
          <SectionLabel index="03">Sobre mim</SectionLabel>
          <h2 className="font-display text-4xl font-black uppercase leading-[0.95] tracking-tight md:text-6xl">
            Meu nome é <span className="text-amber">Cael</span>
          </h2>
          <p className="mt-6 text-lg leading-relaxed text-muted">
            Sou fotógrafo, videomaker, diretor de arte e designer. Trabalho com música, cultura
            urbana, marcas e negócios locais. Também dou aula e programo.
          </p>

          {/* Trajetória */}
          <ol className="mt-10 border-l border-line">
            {TIMELINE.map((t, i) => (
              <motion.li
                key={t.title}
                initial={{ opacity: 0, x: -10 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ duration: 0.45, delay: i * 0.05 }}
                className="relative pb-8 pl-6 last:pb-0"
              >
                <span className="absolute -left-[5px] top-1.5 size-2.5 rounded-full bg-amber" />
                <p className="font-mono text-xs uppercase tracking-[0.16em] text-amber">{t.tag}</p>
                <h3 className="mt-1 font-display text-xl font-extrabold">{t.title}</h3>
                <p className="mt-1 leading-relaxed text-muted">{t.text}</p>
              </motion.li>
            ))}
          </ol>

          <div className="mt-10">
            <p className="mb-3 font-mono text-xs uppercase tracking-[0.16em] text-muted">Ferramentas</p>
            <ul className="flex flex-wrap gap-2">
              {TOOLS.map((tool) => (
                <li key={tool} className="rounded-full border border-line px-3 py-1 text-sm">
                  {tool}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {/* Roteamento: comigo x Cato Mídias */}
      <div className="mt-20">
        <h3 className="mb-6 font-display text-2xl font-black uppercase md:text-3xl">Com quem falar</h3>
        <div className="grid gap-3 md:grid-cols-2">
          <div className="rounded-sm border border-line bg-card p-6 md:p-8">
            <p className="font-mono text-xs uppercase tracking-[0.16em] text-amber">Comigo · @satigrafia</p>
            <p className="mt-2 text-muted">Projetos com começo, meio e fim.</p>
            <RouteList items={ROUTES.cael} />
            <a
              href="#contato"
              className="mt-6 inline-flex items-center gap-2 rounded-full bg-paper px-5 py-3 text-sm font-semibold text-ink transition hover:bg-amber"
            >
              Pedir orçamento
            </a>
          </div>

          <div className="relative overflow-hidden rounded-sm border border-[#FCA001]/40 bg-card p-6 md:p-8">
            <span className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-[#FCA001] to-[#B70223]" />
            <p className="font-mono text-xs uppercase tracking-[0.16em] text-[#FCA001]">Cato Mídias · @catomidias_</p>
            <p className="mt-2 text-muted">
              Demanda contínua de bar, restaurante ou comércio local? É com a Cato Mídias, agência
              que fundei com a Tori. Clientes como Empório Cervejeiro, Cascata Quintino II, Ponto do
              Chopp e Nova Brasa.
            </p>
            <RouteList items={ROUTES.cato} />
            <div className="mt-6 flex flex-wrap gap-2">
              <a
                href={whatsappLink("Olá! Vim pelo site do Cael e quero falar com a Cato Mídias sobre conteúdo para o meu negócio.")}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-[#FCA001] px-5 py-3 text-sm font-semibold text-ink transition hover:brightness-110"
              >
                Falar com a Cato
              </a>
              <a
                href={CATO_SITE}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-full border border-line px-4 py-3 text-sm transition hover:border-paper/40"
              >
                Site <ArrowUpRight className="size-4" />
              </a>
              <a
                href={INSTAGRAM.cato}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-full border border-line px-4 py-3 text-sm transition hover:border-paper/40"
              >
                <InstagramIcon className="size-4" /> Instagram
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function RouteList({ items }: { items: string[] }) {
  return (
    <ul className="mt-5 space-y-2.5">
      {items.map((it) => (
        <li key={it} className="flex items-start gap-2.5">
          <Check className="mt-0.5 size-4 shrink-0 text-amber" />
          <span>{it}</span>
        </li>
      ))}
    </ul>
  );
}
