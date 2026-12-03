"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowRight,
  ArrowUpRight,
  Camera,
  CheckCheck,
  Clapperboard,
  Code2,
  Mail,
  PenTool,
  Ticket,
  UtensilsCrossed,
} from "lucide-react";
import { CATO_SITE, EMAIL, INSTAGRAM, WHATSAPP_DISPLAY, whatsappLink } from "@/lib/site";
import { CAEL_SAMPLES, CATO_SAMPLES, type Asset, type ServiceId } from "@/data/curatedWorks";
import { PRESELECT_EVENT } from "@/lib/events";
import { Crosshairs, InstagramIcon, SectionLabel, WhatsAppIcon } from "./ui";

// ── Lógica do gerador de orçamento (inalterada): serviço + campos → mensagem pronta no WhatsApp ──
const OPTIONS = [
  { id: "ensaio", label: "Ensaio fotográfico", icon: Camera, ask: "um ensaio fotográfico" },
  { id: "video", label: "Videoclipe / vídeo", icon: Clapperboard, ask: "um videoclipe ou vídeo" },
  { id: "evento", label: "Cobertura de evento", icon: Ticket, ask: "a cobertura de um evento" },
  { id: "design", label: "Design / identidade visual", icon: PenTool, ask: "um projeto de design ou identidade visual" },
  { id: "web", label: "Site, sistema ou IA", icon: Code2, ask: "um site, sistema ou automação com IA" },
  { id: "cato", label: "Conteúdo mensal (bar/restaurante)", icon: UtensilsCrossed, ask: "conteúdo mensal para o meu negócio (Cato Mídias)" },
] as const satisfies readonly { id: ServiceId; label: string; icon: unknown; ask: string }[];

type OptionId = (typeof OPTIONS)[number]["id"];

const EASE = [0.22, 1, 0.36, 1] as const;

export default function Contact() {
  const [service, setService] = useState<OptionId>("ensaio");
  const [name, setName] = useState("");
  const [when, setWhen] = useState("");
  const [details, setDetails] = useState("");
  const [pulse, setPulse] = useState(0);
  const formRef = useRef<HTMLFormElement>(null);

  // Cases, pôsteres e cards de triagem pré-selecionam o serviço.
  useEffect(() => {
    const onPreselect = (e: Event) => {
      const id = (e as CustomEvent<ServiceId>).detail;
      if (OPTIONS.some((o) => o.id === id)) {
        setService(id);
        setPulse((n) => n + 1);
      }
    };
    window.addEventListener(PRESELECT_EVENT, onPreselect);
    return () => window.removeEventListener(PRESELECT_EVENT, onPreselect);
  }, []);

  // Cada linha tem uma chave fixa: quando um campo é preenchido, a linha entra animada.
  const lines = useMemo(() => {
    const opt = OPTIONS.find((o) => o.id === service)!;
    return [
      { key: "intro", text: "Olá, Cael! Vim pelo seu site." },
      name.trim() && { key: "name", text: `Meu nome é ${name.trim()}.` },
      { key: `ask-${service}`, text: `Quero orçar ${opt.ask}.` },
      when.trim() && { key: "when", text: `Data / prazo: ${when.trim()}.` },
      details.trim() && { key: "details", text: `Detalhes: ${details.trim()}` },
    ].filter(Boolean) as { key: string; text: string }[];
  }, [service, name, when, details]);

  const message = lines.map((l) => l.text).join("\n");

  const input =
    "w-full rounded-2xl border border-line bg-ink/60 px-5 py-3.5 text-paper placeholder:text-muted/70 outline-none transition-[border-color,box-shadow,background-color] duration-300 hover:border-muted/40 focus:border-amber focus:bg-ink focus:shadow-[0_0_0_4px_rgba(245,184,0,0.14)]";

  const goToForm = (id?: OptionId) => {
    if (id) {
      setService(id);
      setPulse((n) => n + 1);
    }
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    formRef.current?.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "start" });
  };

  return (
    <section id="orcamento" className="relative overflow-clip border-t border-line bg-card/30">
      <div aria-hidden className="pointer-events-none absolute -right-40 top-40 size-[34rem] rounded-full bg-amber/10 blur-[140px]" />

      <div className="relative mx-auto max-w-7xl px-4 py-24 md:px-8 md:py-32">
        <Crosshairs />
        <div className="max-w-3xl">
          <SectionLabel index="05">Iniciar projeto</SectionLabel>
          <h2 className="font-display text-[clamp(2.4rem,7vw,5.5rem)] font-black leading-[0.9] tracking-[-0.04em]">
            Vamos tirar sua <span className="text-amber">ideia</span> do papel.
          </h2>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-muted">
            Primeiro, escolha o caminho certo. Depois, a mensagem sai pronta no WhatsApp e você recebe
            valores e prazos.
          </p>
        </div>

        {/* Triagem */}
        <div className="mt-14 grid gap-4 md:grid-cols-2">
          <TriageCard
            tag="Direto com Cael · @satigrafia"
            title="Projetos autorais, direção & web"
            text="Videoclipe, ensaio, identidade visual, cobertura de evento, site, sistema ou automação com IA. Projetos com começo, meio e fim."
            cta="Montar orçamento"
            onClick={() => goToForm(service === "cato" ? "ensaio" : undefined)}
            featured
            samples={CAEL_SAMPLES}
          />
          <TriageCard
            tag="Agência · Cato Mídias"
            title="Conteúdo mensal para bares & comércio"
            text="Fotos de cardápio, Reels de promoção e gestão de redes contínua para gastronomia e negócios locais. Agência do Cael com a Tori."
            cta="Orçar conteúdo mensal"
            onClick={() => goToForm("cato")}
            samples={CATO_SAMPLES}
            extra={
              <div className="flex flex-wrap gap-2">
                <a href={CATO_SITE} target="_blank" rel="noopener noreferrer" className="relative z-10 inline-flex items-center gap-1.5 rounded-full border border-line px-3.5 py-2 text-xs transition hover:border-amber hover:text-amber">
                  Site <ArrowUpRight className="size-3.5" />
                </a>
                <a href={INSTAGRAM.cato} target="_blank" rel="noopener noreferrer" className="relative z-10 inline-flex items-center gap-1.5 rounded-full border border-line px-3.5 py-2 text-xs transition hover:border-amber hover:text-amber">
                  <InstagramIcon className="size-3.5" /> @catomidias_
                </a>
              </div>
            }
          />
        </div>

        <div className="mt-16 grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-amber">Orçamento rápido</p>
            <p className="mt-4 text-2xl font-display font-extrabold leading-tight md:text-3xl">
              Três passos. Menos de um minuto.
            </p>
            <ol className="mt-6 space-y-2 text-sm text-muted">
              <li><span className="font-mono text-amber">01</span> — Escolha o serviço</li>
              <li><span className="font-mono text-amber">02</span> — Conte o que souber</li>
              <li><span className="font-mono text-amber">03</span> — Envie pelo WhatsApp</li>
            </ol>
            <ul className="mt-10 space-y-4 border-t border-line pt-8 text-sm">
              <li>
                <a href={whatsappLink("Olá, Cael! Vim pelo seu site.")} target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 transition hover:text-amber">
                  <WhatsAppIcon className="size-5 text-amber" /> {WHATSAPP_DISPLAY}
                </a>
              </li>
              <li>
                <a href={`mailto:${EMAIL}`} className="flex items-center gap-3 transition hover:text-amber">
                  <Mail className="size-5 text-amber" /> {EMAIL}
                </a>
              </li>
              <li>
                <a href={INSTAGRAM.cael} target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 transition hover:text-amber">
                  <InstagramIcon className="size-5 text-amber" /> @satigrafia
                </a>
              </li>
            </ul>
          </div>

          <motion.form
            ref={formRef}
            id="orcamento-form"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.7, ease: EASE }}
            className="relative scroll-mt-28 overflow-clip rounded-[10px] border border-line bg-card p-5 shadow-[0_30px_80px_-40px_rgba(0,0,0,0.9)] md:p-8 lg:col-span-8"
            onSubmit={(e) => {
              e.preventDefault();
              window.open(whatsappLink(message), "_blank", "noopener,noreferrer");
            }}
          >
            <span aria-hidden className="pointer-events-none absolute inset-x-10 top-0 h-px bg-gradient-to-r from-transparent via-amber/50 to-transparent" />

            <fieldset className="relative">
              <legend className="mb-4 font-mono text-[11px] uppercase tracking-[0.2em] text-muted">
                <span className="text-amber">01</span> — O que você precisa?
              </legend>
              <div className="grid gap-2.5 sm:grid-cols-2">
                {OPTIONS.map((o) => {
                  const active = service === o.id;
                  const Icon = o.icon;
                  return (
                    <motion.label
                      key={o.id}
                      whileHover={{ y: -2 }}
                      whileTap={{ scale: 0.95 }}
                      transition={{ type: "spring", stiffness: 500, damping: 25 }}
                      className={`relative flex cursor-pointer select-none items-center gap-3 rounded-2xl border px-3 py-2.5 text-sm transition-[color,border-color] duration-300 has-[:focus-visible]:border-amber ${
                        active ? "border-amber text-paper" : "border-line text-muted hover:border-muted/50 hover:text-paper"
                      }`}
                    >
                      {active && (
                        <motion.span
                          layoutId="service-active"
                          className="absolute inset-0 rounded-2xl bg-amber/10 shadow-[0_0_0_1px_rgba(245,184,0,0.55),0_0_30px_-6px_rgba(245,184,0,0.55)]"
                          transition={{ type: "spring", stiffness: 420, damping: 34 }}
                        />
                      )}
                      {/* Flash de confirmação quando o serviço chega pré-selecionado de outra seção */}
                      {active && pulse > 0 && (
                        <motion.span
                          key={pulse}
                          aria-hidden
                          initial={{ opacity: 0.8, scale: 1 }}
                          animate={{ opacity: 0, scale: 1.08 }}
                          transition={{ duration: 0.9, ease: EASE }}
                          className="absolute inset-0 rounded-2xl border-2 border-amber"
                        />
                      )}
                      <input
                        type="radio"
                        name="service"
                        value={o.id}
                        checked={active}
                        onChange={() => setService(o.id)}
                        className="sr-only"
                      />
                      <span
                        className={`relative grid size-9 shrink-0 place-items-center rounded-full transition-colors duration-300 ${
                          active ? "bg-amber text-ink" : "bg-ink text-amber"
                        }`}
                      >
                        <Icon className="size-4" strokeWidth={1.9} />
                      </span>
                      <span className="relative font-medium">{o.label}</span>
                    </motion.label>
                  );
                })}
              </div>
            </fieldset>

            <p className="relative mb-4 mt-8 font-mono text-[11px] uppercase tracking-[0.2em] text-muted">
              <span className="text-amber">02</span> — Informações (opcional)
            </p>
            <div className="relative grid gap-3 sm:grid-cols-2">
              <input className={input} placeholder="Seu nome" value={name} onChange={(e) => setName(e.target.value)} aria-label="Seu nome" />
              <input className={input} placeholder="Data ou prazo" value={when} onChange={(e) => setWhen(e.target.value)} aria-label="Data ou prazo" />
              <textarea
                className={`${input} min-h-28 resize-y sm:col-span-2`}
                placeholder="Conte rapidamente a ideia: local, quantidade de fotos/vídeos, referências…"
                value={details}
                onChange={(e) => setDetails(e.target.value)}
                aria-label="Detalhes do projeto"
              />
            </div>

            {/* Prévia em formato de balão de chat */}
            <div className="relative mt-8 rounded-3xl border border-line bg-ink/70 p-4 md:p-5">
              <p className="mb-3 flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.18em] text-muted">
                <span className="relative flex size-2">
                  <span className="absolute inline-flex size-full animate-ping rounded-full bg-amber/60" />
                  <span className="relative inline-flex size-2 rounded-full bg-amber" />
                </span>
                <span className="text-amber">03</span> — Mensagem que vai ser enviada
              </p>
              <div className="flex justify-end">
                <motion.div
                  layout
                  transition={{ layout: { duration: 0.3, ease: EASE } }}
                  className="relative max-w-[92%] rounded-3xl rounded-br-md border border-amber/30 bg-gradient-to-br from-amber/20 to-amber/[0.06] px-4 pb-2 pt-3 text-sm text-paper shadow-[0_10px_30px_-12px_rgba(245,184,0,0.45)]"
                  aria-live="polite"
                >
                  <AnimatePresence initial={false} mode="popLayout">
                    {lines.map((l) => (
                      <motion.p
                        key={l.key}
                        layout
                        initial={{ opacity: 0, y: 6 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -4 }}
                        transition={{ duration: 0.3, ease: EASE }}
                        className="whitespace-pre-line break-words leading-relaxed"
                      >
                        {l.text}
                      </motion.p>
                    ))}
                  </AnimatePresence>
                  <motion.p layout className="mt-1 flex items-center justify-end gap-1 text-[10px] text-paper/50">
                    agora <CheckCheck className="size-3.5 text-amber" />
                  </motion.p>
                </motion.div>
              </div>
            </div>

            <motion.button
              type="submit"
              whileHover={{ y: -2 }}
              whileTap={{ scale: 0.97 }}
              className="group relative mt-6 inline-flex h-16 w-full items-center justify-center gap-3 overflow-hidden rounded-full bg-amber px-6 text-lg font-semibold text-ink shadow-[0_16px_44px_-14px_rgba(245,184,0,0.9)]"
            >
              <span aria-hidden className="absolute inset-0 translate-y-full bg-paper transition-transform duration-500 ease-[var(--ease-cine)] group-hover:translate-y-0" />
              <WhatsAppIcon className="relative size-5" />
              <span className="relative">Enviar e receber meu orçamento</span>
              <ArrowUpRight className="relative size-5 transition-transform duration-300 group-hover:rotate-45" />
            </motion.button>
            <p className="mt-3 text-center font-mono text-[10px] uppercase tracking-[0.18em] text-muted">
              Abre o WhatsApp com a mensagem pronta · sem cadastro
            </p>
          </motion.form>
        </div>
      </div>
    </section>
  );
}

function TriageCard({
  tag,
  title,
  text,
  cta,
  onClick,
  featured,
  samples,
  extra,
}: {
  tag: string;
  title: string;
  text: string;
  cta: string;
  onClick: () => void;
  featured?: boolean;
  samples?: Asset[];
  extra?: React.ReactNode;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.7, ease: EASE }}
      whileHover={{ y: -4 }}
      className={`group relative flex h-full flex-col overflow-hidden rounded-[10px] border p-6 transition-[border-color,box-shadow] duration-500 focus-within:border-amber md:p-8 ${
        featured
          ? "border-amber/40 bg-gradient-to-br from-amber/[0.09] to-transparent hover:border-amber hover:shadow-[0_30px_60px_-30px_rgba(245,184,0,0.5)]"
          : "border-line bg-ink hover:border-muted/50"
      }`}
    >
      <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-amber">{tag}</p>
      <h3 className="mt-3 font-display text-2xl font-black leading-tight md:text-3xl">{title}</h3>
      <p className="mt-3 leading-relaxed text-muted">{text}</p>

      {samples && (
        <div className="mt-6 grid grid-cols-3 gap-2">
          {samples.map((img) => (
            <div key={img.src} className="relative aspect-[4/5] overflow-hidden rounded-[4px] bg-card">
              <Image src={img.src} alt={img.alt} fill sizes="(min-width: 768px) 12vw, 30vw" className="object-cover transition-transform duration-700 group-hover:scale-105" />
            </div>
          ))}
        </div>
      )}

      <div className="mt-auto flex flex-wrap items-center gap-3 pt-8">
        <motion.button
          type="button"
          onClick={onClick}
          whileTap={{ scale: 0.95 }}
          className={`inline-flex h-12 items-center gap-2 rounded-full px-5 text-sm font-semibold transition-colors after:absolute after:inset-0 after:content-[''] ${
            featured ? "bg-amber text-ink" : "bg-paper text-ink group-hover:bg-amber"
          }`}
        >
          {cta}
          <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
        </motion.button>
        {extra}
      </div>
    </motion.div>
  );
}
