// Ponte entre componentes: cases e cards de triagem pré-selecionam o serviço do orçamento.
import type { ServiceId } from "@/data/curatedWorks";

export const PRESELECT_EVENT = "satigrafia:preselect";

export function preselectService(id: ServiceId) {
  window.dispatchEvent(new CustomEvent<ServiceId>(PRESELECT_EVENT, { detail: id }));
  scrollToId("orcamento");
}

export function scrollToId(id: string) {
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  document.getElementById(id)?.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "start" });
}
