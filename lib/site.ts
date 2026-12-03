// Dados de contato e helpers usados em todo o site.

/** Domínio final do site (Vercel → NEXT_PUBLIC_SITE_URL). Usado em Open Graph, robots e sitemap. */
export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000").replace(/\/$/, "");

export const WHATSAPP_NUMBER = "5516981367602";
export const WHATSAPP_DISPLAY = "(16) 98136-7602";
export const EMAIL = "caelfigueira@gmail.com";

export const INSTAGRAM = {
  cael: "https://www.instagram.com/satigrafia",
  cato: "https://www.instagram.com/catomidias_",
};

export const CATO_SITE = "https://realliving.website";

export function whatsappLink(message: string) {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

export const NAV_LINKS = [
  { href: "#posters", label: "Design & Posters" },
  { href: "#direcao", label: "Direção & Vídeo" },
  { href: "#web", label: "Web & IA" },
  { href: "#trajetoria", label: "Trajetória" },
];
