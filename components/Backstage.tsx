"use client";

import { motion } from "framer-motion";
import { ArrowUpRight, Bot, Globe, Workflow } from "lucide-react";
import { CATO_SITE, whatsappLink } from "@/lib/site";
import { SectionLabel } from "./ui";

const SERVICES = [
  {
    icon: Globe,
    title: "Sites completos",
    text: "Front-end e back-end. Site institucional, portfólio ou página de vendas, publicado com domínio próprio.",
  },
  {
    icon: Workflow,
    title: "Sistemas sob medida",
    text: "Ferramentas internas para organizar pedidos, agenda, clientes ou estoque — feitas para o jeito que o seu negócio já trabalha.",
  },
  {
    icon: Bot,
    title: "Automações com IA",
    text: "Tarefas repetitivas resolvidas por inteligência artificial: respostas, triagem de mensagens, geração de conteúdo e integrações entre ferramentas.",
  },
];

export default function Backstage() {
  return (
    <section id="bastidores" className="relative border-y border-line bg-card/40">
      <div className="mx-auto max-w-7xl px-5 py-24 md:px-8 md:py-32">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <SectionLabel index="02">Nos bastidores</SectionLabel>
            <h2 className="font-display text-4xl font-black uppercase leading-[0.95] tracking-tight md:text-6xl">
              Sites, sistemas <span className="text-amber">&amp;</span> IA
            </h2>
            <p className="mt-6 max-w-md text-lg leading-relaxed text-muted">
              Além da câmera, eu programo. Sou desenvolvedor full-stack: planejo, desenho e
              codifico o projeto inteiro, do visual ao servidor.
            </p>
            <p className="mt-4 max-w-md leading-relaxed text-muted">
              A vantagem de juntar as duas coisas: o mesmo profissional cuida da imagem, do texto e
              do código. Menos gente no meio, menos retrabalho.
            </p>
          </div>

          <ul className="grid gap-3 sm:grid-cols-3 lg:col-span-7 lg:grid-cols-1">
            {SERVICES.map(({ icon: Icon, title, text }, i) => (
              <motion.li
                key={title}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.5, delay: i * 0.08 }}
                className="flex flex-col gap-4 rounded-sm border border-line bg-ink p-5 lg:flex-row lg:items-start lg:gap-6 lg:p-6"
              >
                <Icon className="size-6 shrink-0 text-amber" strokeWidth={1.5} />
                <div>
                  <h3 className="font-display text-lg font-extrabold">{title}</h3>
                  <p className="mt-1 text-sm leading-relaxed text-muted">{text}</p>
                </div>
              </motion.li>
            ))}
          </ul>
        </div>

        {/* Case: site da Cato Mídias */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6 }}
          className="mt-16 grid overflow-hidden rounded-sm border border-line bg-ink lg:grid-cols-2"
        >
          {/* Janela de navegador */}
          <a
            href={CATO_SITE}
            target="_blank"
            rel="noopener noreferrer"
            className="group block border-b border-line p-5 lg:border-b-0 lg:border-r md:p-8"
            aria-label="Abrir o site da Cato Mídias em nova aba"
          >
            <div className="overflow-hidden rounded-md border border-line bg-card">
              <div className="flex items-center gap-2 border-b border-line px-3 py-2.5">
                <span className="size-2.5 rounded-full bg-line" />
                <span className="size-2.5 rounded-full bg-line" />
                <span className="size-2.5 rounded-full bg-line" />
                <span className="ml-3 flex-1 truncate rounded bg-ink px-3 py-1 font-mono text-xs text-muted">
                  realliving.website
                </span>
              </div>
              <div className="relative grid aspect-[16/10] place-items-center bg-[#FCA001] p-6">
                {/* Cores da marca Cato Mídias */}
                <div className="absolute inset-x-0 bottom-0 h-1/3 bg-[#B70223]" />
                <div className="relative text-center text-ink">
                  <p className="font-display text-4xl font-black uppercase tracking-tight md:text-6xl">Cato</p>
                  <p className="font-mono text-xs uppercase tracking-[0.3em]">Mídias</p>
                </div>
                <span className="absolute bottom-3 right-3 inline-flex items-center gap-1 rounded-full bg-ink px-3 py-1.5 text-xs font-semibold text-paper transition group-hover:bg-paper group-hover:text-ink">
                  Abrir site <ArrowUpRight className="size-3.5" />
                </span>
              </div>
            </div>
          </a>

          <div className="flex flex-col p-6 md:p-10">
            <p className="font-mono text-xs uppercase tracking-[0.16em] text-amber">Case · Web</p>
            <h3 className="mt-3 font-display text-3xl font-black">Site da Cato Mídias</h3>
            <p className="mt-4 leading-relaxed text-muted">
              Site da agência que tenho com a Tori. Fiz o design e o código: estrutura das páginas,
              apresentação dos serviços e o caminho até o contato.
            </p>
            <dl className="mt-6 grid grid-cols-2 gap-4 border-t border-line pt-6 text-sm">
              <div>
                <dt className="font-mono text-xs uppercase tracking-wider text-muted">Função</dt>
                <dd className="mt-1">Design e desenvolvimento</dd>
              </div>
              <div>
                <dt className="font-mono text-xs uppercase tracking-wider text-muted">Este site</dt>
                <dd className="mt-1">Next.js, Tailwind CSS e Framer Motion</dd>
              </div>
            </dl>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row lg:mt-auto">
              <a
                href={CATO_SITE}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-full border border-line px-5 py-3 text-sm font-semibold transition hover:border-amber hover:text-amber"
              >
                Ver o case ao vivo <ArrowUpRight className="size-4" />
              </a>
              <a
                href={whatsappLink("Olá, Cael! Vim pelo site e quero orçar um site, sistema ou automação com IA.")}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center rounded-full bg-amber px-5 py-3 text-sm font-semibold text-ink transition hover:brightness-110"
              >
                Orçar site ou sistema
              </a>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
