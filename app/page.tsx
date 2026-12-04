import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Marquee from "@/components/Marquee";
import PosterShowcase from "@/components/PosterShowcase";
import SelectedWorks from "@/components/SelectedWorks";
import TechSystems from "@/components/TechSystems";
import Manifesto from "@/components/Manifesto";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import { CustomCursor } from "@/components/interactions";

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        {/* 1. Posicionamento + CTA */}
        <Hero />
        {/* Faixa dupla: linha de cima para a esquerda, de baixo para a direita */}
        <Marquee />
        {/* 2. Vitrine 01 — peças individuais com lightbox e ficha técnica */}
        <PosterShowcase />
        {/* 3. Vitrine 02 — 4 cases com drawer e pré-seleção do orçamento */}
        <SelectedWorks />
        {/* 4. Sites, sistemas & IA */}
        <TechSystems />
        {/* 5. Manifesto + linha do tempo */}
        <Manifesto />
        {/* 6. Triagem Cael × Cato + gerador de orçamento no WhatsApp */}
        <Contact />
      </main>
      <Footer />
      <CustomCursor />
    </>
  );
}
