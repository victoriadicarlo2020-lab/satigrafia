import { Code2 } from "lucide-react";

/** Capa gráfica para projetos de web (sem foto). */
export default function WebCover() {
  return (
    <div className="absolute inset-0 flex flex-col bg-card p-4 md:p-6">
      <div className="flex gap-1.5">
        <span className="size-2.5 rounded-full bg-line" />
        <span className="size-2.5 rounded-full bg-line" />
        <span className="size-2.5 rounded-full bg-amber" />
      </div>
      <div className="mt-6 space-y-2 font-mono text-[10px] leading-relaxed text-muted md:text-xs">
        <p>
          <span className="text-amber">const</span> site = <span className="text-paper">&quot;realliving.website&quot;</span>
        </p>
        <p>
          <span className="text-amber">await</span> deploy(site)
        </p>
        <p className="text-paper/50">{"// front-end + back-end"}</p>
      </div>
      <Code2 className="mt-auto size-10 text-amber/80 md:size-14" strokeWidth={1.25} />
    </div>
  );
}
