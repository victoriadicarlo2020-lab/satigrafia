# satigrafia — site pessoal do Cael

Next.js 16 (App Router) · Tailwind CSS 4 · Framer Motion · Lucide Icons

## Rodar

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # build de produção
```

## Onde mexer

| O quê | Arquivo |
|---|---|
| Projetos do portfólio (título, texto, links, fotos, categoria) | `lib/projects.ts` |
| WhatsApp, e-mail, Instagram, site da Cato | `lib/site.ts` |
| Cores e fontes | `app/globals.css` (bloco `@theme`) e `app/layout.tsx` |
| Ordem das seções | `app/page.tsx` |

### Seções (`components/`)
1. `Hero.tsx` — Fotografia & Audiovisual + botões de ação
2. `Portfolio.tsx` + `Lightbox.tsx` — filtros por categoria e modal com ficha técnica
3. `Backstage.tsx` — Sites, sistemas & IA, com o case da Cato Mídias
4. `About.tsx` — trajetória + "Com quem falar" (Cael x Cato Mídias)
5. `Contact.tsx` — seletor de serviço que abre o WhatsApp com a mensagem pronta

## Imagens
As fotos em `public/portfolio/` foram recortadas dos PDFs de portfólio, então estão em
resolução média. Para trocar por originais em alta, salve com **o mesmo nome de arquivo**
(ex.: `moda-nacional.jpg`) — o código não muda.

Para adicionar fotos a um projeto, coloque o arquivo na pasta e inclua `img("nome")` no
array `images` dele em `lib/projects.ts`. A primeira imagem é a capa.

## Deploy (GitHub + Vercel + Hostinger)
1. Suba o repositório no GitHub e importe na Vercel (detecta Next.js sozinho).
2. Em Vercel → Settings → Environment Variables, crie `NEXT_PUBLIC_SITE_URL` com o domínio final
   (ex.: `https://satigrafia.com.br`) — usado nas prévias de link (Open Graph).
3. Em Vercel → Domains, adicione o domínio e copie os registros DNS indicados para o painel da Hostinger.
