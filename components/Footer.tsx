import { CATO_SITE, EMAIL, INSTAGRAM } from "@/lib/site";

export default function Footer() {
  return (
    <footer className="relative border-t border-line">
      <div className="mx-auto max-w-7xl px-4 pb-10 pt-16 md:px-8">
        <p aria-hidden className="select-none font-display text-[clamp(3.5rem,17vw,15rem)] font-black leading-[0.8] tracking-[-0.06em] text-card">
          satigrafia<span className="text-amber">.</span>
        </p>
        <div className="mt-10 flex flex-col gap-6 border-t border-line pt-8 text-sm text-muted md:flex-row md:items-center md:justify-between">
          <p className="font-mono text-[11px] uppercase tracking-[0.18em]">
            Cael · Direção de arte, audiovisual & web · Ribeirão Preto — SP
          </p>
          <ul className="flex flex-wrap gap-x-6 gap-y-2">
            <li><a className="transition-colors hover:text-amber" href={INSTAGRAM.cael} target="_blank" rel="noopener noreferrer">@satigrafia</a></li>
            <li><a className="transition-colors hover:text-amber" href={INSTAGRAM.cato} target="_blank" rel="noopener noreferrer">@catomidias_</a></li>
            <li><a className="transition-colors hover:text-amber" href={CATO_SITE} target="_blank" rel="noopener noreferrer">Cato Mídias</a></li>
            <li><a className="transition-colors hover:text-amber" href={`mailto:${EMAIL}`}>{EMAIL}</a></li>
          </ul>
        </div>
      </div>
    </footer>
  );
}
