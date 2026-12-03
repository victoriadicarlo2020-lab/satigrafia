"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { NAV_LINKS } from "@/lib/site";
import { Magnetic } from "./interactions";

const EASE = [0.22, 1, 0.36, 1] as const;

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <motion.header
      initial={{ y: -40, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.8, delay: 0.1, ease: EASE }}
      className="fixed inset-x-0 top-3 z-50 px-3 md:top-5 md:px-6"
    >
      <div
        className={`mx-auto flex h-14 max-w-6xl items-center justify-between rounded-full border pl-5 pr-1.5 transition-[background-color,border-color,box-shadow] duration-500 ${
          scrolled || open
            ? "border-line bg-ink/75 shadow-[0_20px_50px_-25px_rgba(0,0,0,0.9)] backdrop-blur-xl"
            : "border-transparent bg-transparent"
        }`}
      >
        <a href="#topo" className="font-display text-lg font-black tracking-tight" aria-label="satigrafia — voltar ao topo">
          satigrafia<span className="text-amber">.</span>
        </a>

        <nav className="hidden items-center gap-1 lg:flex" aria-label="Seções">
          {NAV_LINKS.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="group relative rounded-full px-3.5 py-2 text-[13px] text-muted transition-colors hover:text-paper"
            >
              {l.label}
              <span className="absolute inset-x-3.5 bottom-1 h-px origin-left scale-x-0 bg-amber transition-transform duration-300 group-hover:scale-x-100" />
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-1.5">
          <Magnetic>
            <motion.a
              href="#orcamento"
              whileTap={{ scale: 0.95 }}
              className="group inline-flex h-11 items-center gap-2 rounded-full bg-amber px-5 text-sm font-semibold text-ink shadow-[0_0_0_0_rgba(245,184,0,0.5)] transition-shadow duration-300 hover:shadow-[0_0_32px_-4px_rgba(245,184,0,0.75)]"
            >
              Iniciar Projeto
              <ArrowUpRight className="size-4 transition-transform duration-300 group-hover:rotate-45" />
            </motion.a>
          </Magnetic>
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            className="grid size-11 place-items-center rounded-full border border-line bg-ink/60 lg:hidden"
            aria-label={open ? "Fechar menu" : "Abrir menu"}
            aria-expanded={open}
          >
            {open ? <X className="size-5" /> : <Menu className="size-5" />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <motion.nav
            initial={{ opacity: 0, y: -10, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -10, scale: 0.98 }}
            transition={{ duration: 0.25, ease: EASE }}
            className="mx-auto mt-2 max-w-6xl overflow-hidden rounded-3xl border border-line bg-ink/95 backdrop-blur-xl lg:hidden"
            aria-label="Seções"
          >
            <ul className="flex flex-col p-3">
              {NAV_LINKS.map((l, i) => (
                <li key={l.href}>
                  <a
                    href={l.href}
                    onClick={() => setOpen(false)}
                    className="flex items-baseline gap-3 rounded-2xl px-3 py-3 font-display text-2xl font-extrabold transition-colors hover:text-amber"
                  >
                    <span className="font-mono text-xs font-normal text-muted">0{i + 1}</span>
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </motion.nav>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
