// Fonte única de conteúdo do site. Todos os arquivos ficam em /public/portfolio.
// Para trocar uma imagem por versão em alta, substitua o arquivo mantendo o mesmo nome
// (ou ajuste `w`/`h` aqui se a proporção mudar). `npm run check:images` confere se nada quebrou.

export type Asset = {
  /** Caminho público, ex.: /portfolio/afro-embaixadores.jpg */
  src: string;
  /** Dimensões reais do arquivo (usadas pelo next/image para evitar layout shift). */
  w: number;
  h: number;
  alt: string;
};

const asset = (file: string, w: number, h: number, alt: string): Asset => ({
  src: `/portfolio/${file}`,
  w,
  h,
  alt,
});

/* ───────────────────────── Serviços do formulário ───────────────────────── */

/** IDs do seletor de serviço no orçamento (a lógica do WhatsApp usa estes IDs). */
export type ServiceId = "ensaio" | "video" | "evento" | "design" | "web" | "cato";

/* ───────────────────────── Imagens-chave ───────────────────────── */

export const PORTRAITS = {
  hero: asset("cael-camera.jpg", 669, 1002, "Cael segurando uma câmera Canon na frente do rosto"),
  about: asset("cael-retrato.jpg", 729, 1071, "Retrato de Cael em frente a um grafite colorido"),
};

/* ───────────────────────── Vitrine 01 — Pôsteres & Direção de Arte ───────────────────────── */

export type Poster = {
  id: string;
  title: string;
  client: string;
  year?: string;
  /** Tipo de peça, aparece como etiqueta no card. */
  kind: string;
  role: string;
  concept: string;
  image: Asset;
};

export const POSTERS: Poster[] = [
  {
    id: "afro-embaixadores",
    title: "Festival da Cultura Afro-Brasileira",
    client: "Escola de Samba Embaixadores",
    kind: "Identidade de evento",
    role: "Conceito, identidade visual e peças de divulgação",
    concept:
      "Cores, grafismos de inspiração africana e a bandeira brasileira para falar de ancestralidade e pertencimento.",
    image: asset("afro-embaixadores.jpg", 690, 885, "Cartaz do Festival da Cultura Afro-Brasileira da Comunidade dos Embaixadores"),
  },
  {
    id: "all-white",
    title: "All White",
    client: "Coletivo ART",
    year: "2023",
    kind: "Cartaz",
    role: "Design e colagem",
    concept:
      "Cartaz da última quarta do ano: sarau, palco aberto, roda de freestyle, graffiti, break, MCs e DJs. Colagem com muita pesquisa de referência, como nasceu o trabalho no hip hop.",
    image: asset("all-white.jpg", 1134, 1140, "Cartaz All White do Coletivo ART com figuras vestidas de branco"),
  },
  {
    id: "escola-mcs",
    title: "Escola de MC's — Real Rima",
    client: "Coletivo ART",
    kind: "Cartaz",
    role: "Design e ilustração em colagem",
    concept:
      "Peça para a Escola de MC's na Praça dos Trabalhadores. O MC em primeiro plano, microfone na mão, e a cena inteira atrás em tons quentes.",
    image: asset("escola-mcs.jpg", 1074, 1074, "Cartaz Escola de MC's Real Rima com MC ilustrado segurando microfone"),
  },
  {
    id: "interbatalhas-capa",
    title: "Interbatalhas — Hip Hop 50 Anos",
    client: "Batalha da Art",
    year: "2023",
    kind: "Cartaz",
    role: "Direção de arte e design",
    concept:
      "Capa da edição que celebrou os 50 anos do hip hop. Composição densa, ilustrativa, com o circuito de batalhas de Ribeirão Preto como protagonista.",
    image: asset("interbatalhas-capa.jpg", 747, 744, "Cartaz Interbatalhas Hip Hop 50 anos"),
  },
  {
    id: "jornal-art",
    title: "Jornal da ART — Interbatalhas 016",
    client: "Batalha da Art",
    year: "2023",
    kind: "Editorial",
    role: "Idealização, texto e diagramação",
    concept:
      "A comunicação do Interbatalhas 016 em formato de jornal: circuito de rimas, ranking, regras e premiação numa única página para circular na cena.",
    image: asset("jornal-art.jpg", 756, 786, "Página do Jornal da ART com informações do circuito Interbatalhas"),
  },
  {
    id: "bate-papo-logo",
    title: "Bate-Papo com Cavaco",
    client: "Renatinho",
    kind: "Identidade visual",
    role: "Conceito, logotipo e identidade visual",
    concept:
      "Símbolo que junta uma folha de partitura com o contorno do mapa do Brasil: música como forma de guardar a história do samba e do cavaquinho.",
    image: asset("bate-papo-logo.jpg", 555, 705, "Identidade visual Bate-Papo com Cavaco com cavaquinho sobre partitura em forma de mapa do Brasil"),
  },
  {
    id: "rastro-passo",
    title: "O Rastro do Meu Passo — Metamorfose",
    client: "Projeto independente",
    year: "2024",
    kind: "Identidade visual",
    role: "Identidade visual e materiais gráficos",
    concept:
      "Projeto sobre descarte de lixo e hábitos de consumo. Sobreposição, texturas e tipografia recortada para mostrar que o lixo não some: ele se transforma.",
    image: asset("rastro-passo.jpg", 786, 690, "Identidade O Rastro do Meu Passo — Metamorfose com tipografia recortada"),
  },
  {
    id: "rafaela-vaz-agenda",
    title: "Agenda de shows — Rafaela Vaz",
    client: "Rafaela Vaz",
    kind: "Social / Artista",
    role: "Flyers e banners mensais",
    concept:
      "Peças mensais de agenda para as redes da artista. A foto conduz, a tipografia serifada dá o tom de palco.",
    image: asset("rafaela-vaz-agenda.jpg", 645, 1155, "Arte de agenda de shows da cantora Rafaela Vaz"),
  },
  {
    id: "canva-curiosos",
    title: "Oficina “Canva para Curiosos”",
    client: "Sesc Ribeirão Preto",
    year: "2024",
    kind: "Educação",
    role: "Idealização, materiais e facilitação",
    concept:
      "Quatro encontros sobre composição e criação de peças gráficas. Design ensinado como linguagem, não como ferramenta.",
    image: asset("canva-curiosos.jpg", 660, 900, "Cael na oficina de design gráfico no Sesc Ribeirão Preto"),
  },
  {
    id: "roda-samba",
    title: "Roda de Samba do Presidente",
    client: "Tardezinha com os Neguinhos da Vila",
    kind: "Fotografia de evento",
    role: "Fotografia, edição e composição",
    concept:
      "Cobertura da roda de samba montada como prancha: músicos, público e os momentos fortes da tarde lidos em sequência.",
    image: asset("roda-samba.jpg", 1600, 806, "Prancha de fotos da Roda de Samba do Presidente"),
  },
  {
    id: "direcao-arte",
    title: "Still — Futuro Melhor",
    client: "Alicerce Abstrato",
    year: "2023",
    kind: "Direção de arte",
    role: "Direção de arte e fotografia",
    concept:
      "Luz baixa, pele molhada e contraste alto. Um still do videoclipe pensado como cartaz: cada quadro precisa se sustentar sozinho.",
    image: asset("direcao-arte.jpg", 555, 990, "Still do videoclipe Futuro Melhor com rosto sob água e luz quente"),
  },
  {
    id: "creative-portfolio",
    title: "Still — Alicerce Abstrato",
    client: "Alicerce Abstrato",
    year: "2023",
    kind: "Direção de arte",
    role: "Direção de arte e fotografia",
    concept:
      "Still de bastidor do videoclipe, feito em janeiro de 2023. Foco no rosto e no reflexo, cor tratada como atmosfera.",
    image: asset("creative-portfolio.jpg", 744, 975, "Still do videoclipe do Alicerce Abstrato com rosto em luz baixa"),
  },
];

/* ───────────────────────── Vitrine 02 — Selected Works ───────────────────────── */

export type CaseLink = { label: string; url: string };

export type CaseStudy = {
  id: string;
  index: string;
  title: string;
  discipline: string;
  client: string;
  year?: string;
  summary: string;
  concept: string;
  deliverables: string[];
  /** Capa do card. Mais de uma imagem = tríptico. */
  cover: Asset[];
  /** Ponto focal da capa (object-position). Padrão: centro. */
  coverFocus?: string;
  gallery: Asset[];
  links?: CaseLink[];
  /** Serviço pré-selecionado no orçamento pelo botão "Quero esse padrão no meu projeto". */
  service: ServiceId;
};

const ALICERCE = asset("alicerce-abstrato.jpg", 1600, 434, "Frame panorâmico do videoclipe do Alicerce Abstrato");
const FUTURO = asset("futuro-melhor.jpg", 1023, 405, "Frame do videoclipe Futuro Melhor");
const BATE_PAPO = asset("bate-papo-cavaco.jpg", 714, 339, "Gravação do Bate-Papo com Cavaco: dois músicos tocando ao ar livre");
const MODA = asset("moda-nacional.jpg", 1221, 816, "Ensaio para a Agência Moda Nacional: retrato de menina com tranças");
const OLHOS = asset("olhos-mae.jpg", 624, 870, "Retrato em preto e branco da série Os olhos da minha mãe");
const EMPORIO = asset("emporio-cervejeiro.jpg", 651, 801, "Peça Chopp em Dobro para o Empório Cervejeiro");
const NOVA_BRASA = asset("nova-brasa-design.jpg", 612, 765, "Peça Hora do Almoço para a Nova Brasa");
const RODIZIO = asset("rodizio.jpg", 510, 876, "Peça Quarta-feira de Rodízio para bar");

export const CASES: CaseStudy[] = [
  {
    id: "alicerce",
    index: "01",
    title: "Videoclipe Alicerce",
    discipline: "Direção & Audiovisual",
    client: "Alicerce Abstrato",
    year: "2023",
    summary: "Direção de cena, arte, captação e montagem de um videoclipe independente.",
    concept:
      "Videoclipe do grupo Alicerce Abstrato tratado como cinema de baixo orçamento: luz baixa, contraste alto e foco nos rostos. A direção de arte define a paleta antes da câmera ligar, e cada still precisa funcionar como cartaz.",
    deliverables: [
      "Direção de cena e direção de arte",
      "Captação e fotografia de still",
      "Montagem e finalização",
    ],
    cover: [ALICERCE],
    coverFocus: "100% 50%",
    gallery: [ALICERCE, FUTURO, asset("direcao-arte.jpg", 555, 990, "Still do videoclipe Futuro Melhor"), asset("creative-portfolio.jpg", 744, 975, "Still de bastidor do Alicerce Abstrato")],
    links: [
      { label: "Série de stills no Behance", url: "https://www.behance.net/gallery/186559613/fotografia-de-videoclipe" },
    ],
    service: "video",
  },
  {
    id: "bate-papo",
    index: "02",
    title: "Bate-Papo com Cavaco",
    discipline: "Identidade, Stop Motion & Série",
    client: "Renatinho",
    summary: "Uma série de entrevistas sobre samba, da marca ao último corte.",
    concept:
      "Série em vídeo no YouTube sobre samba e cavaquinho. O símbolo junta partitura e mapa do Brasil, e a mesma linguagem segue para os episódios: planejamento, gravação e edição pensados como um único projeto.",
    deliverables: [
      "Conceito, logotipo e identidade visual",
      "Planejamento e gravação dos episódios",
      "Edição e peças para redes",
    ],
    cover: [BATE_PAPO],
    gallery: [BATE_PAPO, asset("bate-papo-logo.jpg", 555, 705, "Logotipo Bate-Papo com Cavaco")],
    links: [
      { label: "Episódio — Rafaela Vaz", url: "https://youtu.be/I9XB_LvmpVs" },
      { label: "Episódio — Rafinha", url: "https://youtu.be/zbU8pqLUqDg" },
      { label: "Episódio — Alessandro", url: "https://youtu.be/ChvNHQOYoqI" },
      { label: "Episódio — Fuminho", url: "https://youtu.be/btyANoZMvV0" },
      { label: "Episódio — Seu Luizinho", url: "https://youtu.be/5CA1rkP6gIw" },
    ],
    service: "video",
  },
  {
    id: "ensaios",
    index: "03",
    title: "Ensaios Artísticos",
    discipline: "Retratos & Direção de Arte",
    client: "Agência Moda Nacional · autoral",
    summary: "Retrato como ferramenta de autoestima, com direção do começo ao fim.",
    concept:
      "Ensaio para a Agência Moda Nacional, com a fotografia como ferramenta de autoestima e empoderamento para meninas negras, e a série autoral “Os olhos da minha mãe”, em preto e branco, testando composição, perspectiva e os detalhes do cotidiano.",
    deliverables: ["Direção de arte e de pose", "Fotografia", "Tratamento de cor e entrega"],
    cover: [MODA],
    gallery: [MODA, OLHOS],
    links: [{ label: "Ensaio no Behance", url: "https://www.behance.net/gallery/187261903/Ensaio-fotografico" }],
    service: "ensaio",
  },
  {
    id: "cato",
    index: "04",
    title: "Cato Mídias",
    discipline: "Design + Código Full-Stack",
    client: "Cato Mídias",
    summary: "A agência por inteiro: peças que vendem para o comércio e o site que fecha o contato.",
    concept:
      "A Cato Mídias é a agência que o Cael fundou com a Tori. Ele assina o design das peças para bares e comércio e o site da agência, do layout ao código: estrutura das páginas, apresentação dos serviços e o caminho até o contato.",
    deliverables: [
      "Design de peças e cardápios para gastronomia",
      "Site institucional (design e desenvolvimento)",
      "Fluxo de contato direto para o WhatsApp",
    ],
    cover: [EMPORIO, NOVA_BRASA, RODIZIO],
    gallery: [EMPORIO, NOVA_BRASA, RODIZIO],
    links: [{ label: "Abrir realliving.website", url: "https://realliving.website" }],
    service: "web",
  },
];

/** Peças usadas para ilustrar o atendimento comercial da Cato Mídias. */
export const CATO_SAMPLES: Asset[] = [EMPORIO, NOVA_BRASA, RODIZIO];

/** Amostras do trabalho autoral do Cael (card de triagem). */
export const CAEL_SAMPLES: Asset[] = [
  asset("afro-embaixadores.jpg", 690, 885, "Cartaz do Festival da Cultura Afro-Brasileira"),
  asset("direcao-arte.jpg", 555, 990, "Still do videoclipe Futuro Melhor"),
  asset("all-white.jpg", 1134, 1140, "Cartaz All White do Coletivo ART"),
];

/* ───────────────────────── Web & IA ───────────────────────── */

export const TECH_SERVICES = [
  {
    title: "Sites que vendem",
    text: "Institucional, portfólio ou página de vendas. Design e código do mesmo autor, publicado com domínio próprio.",
  },
  {
    title: "Sistemas sob medida",
    text: "Ferramentas internas para pedidos, agenda, clientes ou estoque, feitas para o jeito que o negócio já trabalha.",
  },
  {
    title: "Automações com IA",
    text: "Respostas, triagem de mensagens, geração de conteúdo e integrações entre ferramentas, sem trabalho repetitivo.",
  },
];

/* ───────────────────────── Trajetória ───────────────────────── */

export const TIMELINE = [
  {
    tag: "Começo",
    title: "Hip hop e o Coletivo ART",
    text: "Criação de cartazes e capas para batalhas de rima em Ribeirão Preto.",
  },
  {
    tag: "2021",
    title: "Atuação criativa profissional",
    text: "Identidade visual, fotografia e audiovisual para artistas, marcas e eventos.",
  },
  {
    tag: "2023",
    title: "Interbatalhas 016",
    text: "Idealização, produção, identidade visual e mestre de cerimônia na edição que uniu as batalhas da cidade.",
  },
  {
    tag: "2024",
    title: "Oficina no Sesc Ribeirão Preto",
    text: "Criação e condução da oficina “Canva para Curiosos”, com duas turmas lotadas.",
  },
  {
    tag: "Hoje",
    title: "Direção criativa, web & IA",
    text: "Formação em Publicidade e Propaganda, direção criativa e desenvolvimento de sites, sistemas e IA.",
  },
];

/** Todos os assets referenciados (usado pelo verificador de 404). */
export const ALL_ASSETS: Asset[] = [
  PORTRAITS.hero,
  PORTRAITS.about,
  ...POSTERS.map((p) => p.image),
  ...CASES.flatMap((c) => [...c.cover, ...c.gallery]),
  ...CATO_SAMPLES,
  ...CAEL_SAMPLES,
];
