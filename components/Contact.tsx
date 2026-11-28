"use client";

import { useMemo, useState } from "react";
import { ArrowUpRight, Mail } from "lucide-react";
import { EMAIL, INSTAGRAM, WHATSAPP_DISPLAY, whatsappLink } from "@/lib/site";
import { InstagramIcon, SectionLabel, WhatsAppIcon } from "./ui";

const OPTIONS = [
  { id: "ensaio", label: "Ensaio fotográfico", ask: "um ensaio fotográfico" },
  { id: "video", label: "Videoclipe / vídeo", ask: "um videoclipe ou vídeo" },
  { id: "evento", label: "Cobertura de evento", ask: "a cobertura de um evento" },
  { id: "design", label: "Design / identidade visual", ask: "um projeto de design ou identidade visual" },
  { id: "web", label: "Site, sistema ou IA", ask: "um site, sistema ou automação com IA" },
  { id: "cato", label: "Conteúdo mensal (bar/restaurante)", ask: "conteúdo mensal para o meu negócio (Cato Mídias)" },
] as const;

type OptionId = (typeof OPTIONS)[number]["id"];

export default function Contact() {
  const [service, setService] = useState<OptionId>("ensaio");
  const [name, setName] = useState("");
  const [when, setWhen] = useState("");
  const [details, setDetails] = useState("");

  const message = useMemo(() => {
    const opt = OPTIONS.find((o) => o.id === service)!;
    const lines = [
      `Olá, Cael! Vim pelo seu site.`,
      name.trim() ? `Meu nome é ${name.trim()}.` : "",
      `Quero orçar ${opt.ask}.`,
      when.trim() ? `Data / prazo: ${when.trim()}.` : "",
      details.trim() ? `Detalhes: ${details.trim()}` : "",
    ];
    return lines.filter(Boolean).join("\n");
  }, [service, name, when, details]);

  const input =
    "w-full rounded-sm border border-line bg-ink px-4 py-3 text-paper placeholder:text-muted/60 outline-none transition focus:border-amber";

  return (
    <section id="contato" className="border-t border-line bg-card/40">
      <div className="mx-auto grid max-w-7xl gap-12 px-5 py-24 md:px-8 md:py-32 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <SectionLabel index="04">Contato</SectionLabel>
          <h2 className="font-display text-4xl font-black uppercase leading-[0.95] tracking-tight md:text-6xl">
            Vamos fazer o próximo projeto
          </h2>
          <p className="mt-6 max-w-md text-lg leading-relaxed text-muted">
            Escolha o serviço, preencha o que souber e o WhatsApp abre com a mensagem pronta.
            Respondo com valores e prazos.
          </p>

          <ul className="mt-10 space-y-4 text-sm">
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

        <form
          className="rounded-sm border border-line bg-ink p-5 md:p-8 lg:col-span-7"
          onSubmit={(e) => {
            e.preventDefault();
            window.open(whatsappLink(message), "_blank", "noopener,noreferrer");
          }}
        >
          <fieldset>
            <legend className="mb-3 font-mono text-xs uppercase tracking-[0.16em] text-muted">
              1. O que você precisa?
            </legend>
            <div className="grid gap-2 sm:grid-cols-2">
              {OPTIONS.map((o) => {
                const active = service === o.id;
                return (
                  <label
                    key={o.id}
                    className={`cursor-pointer rounded-sm border px-4 py-3 text-sm transition ${
                      active ? "border-amber bg-amber/10 text-paper" : "border-line text-muted hover:border-paper/30"
                    }`}
                  >
                    <input
                      type="radio"
                      name="service"
                      value={o.id}
                      checked={active}
                      onChange={() => setService(o.id)}
                      className="sr-only"
                    />
                    {o.label}
                  </label>
                );
              })}
            </div>
          </fieldset>

          <p className="mb-3 mt-8 font-mono text-xs uppercase tracking-[0.16em] text-muted">
            2. Informações (opcional)
          </p>
          <div className="grid gap-3 sm:grid-cols-2">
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

          <div className="mt-8 rounded-sm border border-dashed border-line p-4">
            <p className="mb-2 font-mono text-[11px] uppercase tracking-[0.16em] text-muted">Mensagem que vai ser enviada</p>
            <p className="whitespace-pre-line text-sm text-paper/85">{message}</p>
          </div>

          <button
            type="submit"
            className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-full bg-amber px-6 py-4 font-semibold text-ink transition hover:brightness-110"
          >
            <WhatsAppIcon className="size-5" />
            Enviar pelo WhatsApp
            <ArrowUpRight className="size-4" />
          </button>
        </form>
      </div>
    </section>
  );
}
