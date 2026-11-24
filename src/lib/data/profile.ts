import {
  ClientBrandSchema,
  CompetencyPillarSchema,
  type ClientBrand,
  type CompetencyPillar,
} from '@/lib/validation/content-schema';

/**
 * Canonical Owner Contact & Asset Constants (Verified in Discovery Blocks A-I)
 */
export const OWNER_CONTACT = {
  canonicalEmail: 'danilo@portfoliodanilo.com',
  phoneDisplay: '+55 (11) 98396-6838',
  phoneHref: 'tel:+5511983966838',
  whatsappUrl:
    'https://wa.me/5511983966838?text=Ol%C3%A1%20Danilo%2C%20vi%20seu%20portf%C3%B3lio%20e%20gostaria%20de%20conversar%20sobre%20um%20projeto.',
  cvPdfUrl:
    'https://assets.portfoliodanilo.com/site-assets/global/CV/CV%20Danilo%20Novais%20-%20Completo.pdf',
  careerTenurePt: 'mais de 12 anos de estrada',
  careerTenureEn: 'over 12 years of experience',
  socials: [
    {
      name: 'Instagram',
      url: 'https://instagram.com/danilo_novais',
    },
    {
      name: 'LinkedIn',
      url: 'https://linkedin.com/in/danilonovais',
    },
    {
      name: 'Twitter',
      url: 'https://twitter.com/danilo_novais',
    },
  ],
} as const;

export const R2_MEDIA_ASSETS = {
  homeManifestoDesktopVideo:
    'https://assets.portfoliodanilo.com/site-assets/home/video.manifesto.desk.mp4',
  homeManifestoMobileVideo:
    'https://assets.portfoliodanilo.com/site-assets/home/video.manifesto.mobile.mp4',
  /**
   * 2nd Visual Impact Video on Home (Added right after Featured Projects Bento Grid per Block F1)
   */
  homeSecondImpactVideo:
    'https://assets.portfoliodanilo.com/site-assets/images-videos/VIDEO%20HORIZONTAL%203072X1536%20PIXEL%20COM%20TELEFONE_compressed.mp4',
  aboutHeroDesktopVideo:
    'https://assets.portfoliodanilo.com/site-assets/about/hero/about.hero.desktop_video.mp4',
  aboutHeroMobileVideo:
    'https://assets.portfoliodanilo.com/site-assets/about/hero/about.hero.mobile_video.mp4',
  aboutMethodVideo:
    'https://assets.portfoliodanilo.com/site-assets/about/method/about.method.desktop_video.mp4',
  aboutClosingVideo:
    'https://assets.portfoliodanilo.com/site-assets/about/closing/video.closing.desk.mp4',
  /**
   * Atmospheric Editorial Portrait Layers on R2 (Block C2)
   */
  aboutEditorialPortrait:
    'https://assets.portfoliodanilo.com/site-assets/about/origin/ANIMA-FOTO/CAMADA-0.webp',
  aboutOriginScenes: [
    'https://assets.portfoliodanilo.com/site-assets/about/origin/origin2/cena-01.webp',
    'https://assets.portfoliodanilo.com/site-assets/about/origin/origin2/cena-02.webp',
    'https://assets.portfoliodanilo.com/site-assets/about/origin/origin2/cena-03.webp',
    'https://assets.portfoliodanilo.com/site-assets/about/origin/origin2/cena-04.webp',
  ],
  showcaseStripes: [
    {
      id: 'campanhas',
      title: { pt: 'Campanhas & Key Visuals', en: 'Campaigns & Key Visuals' },
      thumbUrl:
        'https://assets.portfoliodanilo.com/site-assets/home/showcase/Key-Visual.webp',
    },
    {
      id: 'branding-packings',
      title: { pt: 'Branding & Packings', en: 'Branding & Packings' },
      thumbUrl:
        'https://assets.portfoliodanilo.com/site-assets/home/showcase/Branding-Project.webp',
    },
    {
      id: 'inteligencia-artificial',
      title: {
        pt: 'Inteligência Artificial, Videos & Tech',
        en: 'Artificial Intelligence, Videos & Tech',
      },
      thumbUrl:
        'https://assets.portfoliodanilo.com/site-assets/home/showcase/webdesigner-2.gif',
    },
  ],
} as const;

/**
 * 12 Verified Client Brand Emblems on Cloudflare R2
 */
export const CLIENT_BRANDS: readonly ClientBrand[] = [
  {
    id: 'client-1',
    name: 'Swift',
    logoUrl:
      'https://assets.portfoliodanilo.com/site-assets/clients/clients.strip.1.svg',
  },
  {
    id: 'client-2',
    name: 'Nestlé',
    logoUrl:
      'https://assets.portfoliodanilo.com/site-assets/clients/clients.strip.2.svg',
  },
  {
    id: 'client-3',
    name: 'Nivea',
    logoUrl:
      'https://assets.portfoliodanilo.com/site-assets/clients/clients.strip.3.svg',
  },
  {
    id: 'client-4',
    name: 'Ambev',
    logoUrl:
      'https://assets.portfoliodanilo.com/site-assets/clients/clients.strip.4.svg',
  },
  {
    id: 'client-5',
    name: 'Zé Delivery',
    logoUrl:
      'https://assets.portfoliodanilo.com/site-assets/clients/clients.strip.5.svg',
  },
  {
    id: 'client-6',
    name: 'Pernod Ricard',
    logoUrl:
      'https://assets.portfoliodanilo.com/site-assets/clients/clients.strip.6.svg',
  },
  {
    id: 'client-7',
    name: 'Algar Telecom',
    logoUrl:
      'https://assets.portfoliodanilo.com/site-assets/clients/clients.strip.7.svg',
  },
  {
    id: 'client-8',
    name: 'Mapfre',
    logoUrl:
      'https://assets.portfoliodanilo.com/site-assets/clients/clients.strip.8.svg',
  },
  {
    id: 'client-9',
    name: 'AON',
    logoUrl:
      'https://assets.portfoliodanilo.com/site-assets/clients/clients.strip.9.svg',
  },
  {
    id: 'client-10',
    name: 'O Boticário',
    logoUrl:
      'https://assets.portfoliodanilo.com/site-assets/clients/clients.strip.10.svg',
  },
  {
    id: 'client-11',
    name: 'Grupo Iguatemi',
    logoUrl:
      'https://assets.portfoliodanilo.com/site-assets/clients/clients.strip.11.svg',
  },
  {
    id: 'client-12',
    name: 'Unilever',
    logoUrl:
      'https://assets.portfoliodanilo.com/site-assets/clients/clients.strip.12.svg',
  },
].map((b) => ClientBrandSchema.parse(b));

/**
 * 7 Competency Pillars with Tiered Visual Hierarchy (Block C4 — Decision A:
 * Keep all 7 pillars, redesign hierarchy between primary core strengths and complementary capabilities)
 */
export const COMPETENCY_PILLARS: readonly CompetencyPillar[] = [
  {
    id: 'pillar-01',
    number: '01',
    tier: 'primary',
    keyword: { pt: 'Direção Criativa', en: 'Creative Direction' },
    description: {
      pt: 'que organiza o caos e transforma visão em entrega.',
      en: 'that organizes chaos and turns vision into delivery.',
    },
    detail: {
      pt: 'Condução de times multidisciplinares, defesa conceitual junto a C-level e direção estética do briefing ao filme/campanha final.',
      en: 'Leading multidisciplinary teams, conceptual alignment with C-level stakeholders, and aesthetic direction from brief to final launch.',
    },
  },
  {
    id: 'pillar-02',
    number: '02',
    tier: 'primary',
    keyword: { pt: 'Branding & Identidades', en: 'Branding & Identities' },
    description: {
      pt: 'que não gritam — mas permanecem na memória.',
      en: 'that do not shout — yet stay in memory.',
    },
    detail: {
      pt: 'Arquitetura visual de marcas, sistemas de packaging, códigos proprietários e guias que sustentam consistência em qualquer ponto de contato.',
      en: 'Brand visual architecture, packaging systems, proprietary codes, and guidelines sustaining consistency across every touchpoint.',
    },
  },
  {
    id: 'pillar-03',
    number: '03',
    tier: 'primary',
    keyword: { pt: 'Inteligência Artificial', en: 'Artificial Intelligence' },
    description: {
      pt: 'aplicada à criação em escala com rigor cinematográfico.',
      en: 'applied to creation at scale with cinematic rigor.',
    },
    detail: {
      pt: 'Pipelines generativos de vídeo, imagem e direção de arte assistida por IA para marcas como Mercado Pago, Magalu e Bidaya Parfums.',
      en: 'Generative video, image, and AI-assisted art direction pipelines for brands such as Mercado Pago, Magalu, and Bidaya Parfums.',
    },
  },
  {
    id: 'pillar-04',
    number: '04',
    tier: 'complementary',
    keyword: { pt: 'Design Estratégico', en: 'Strategic Design' },
    description: {
      pt: 'que guia decisões de negócio e produto.',
      en: 'that guides business and product decisions.',
    },
    detail: {
      pt: 'Tradução de objetivos comerciais em sistemas visuais claros, reduzindo ruído e elevando percepção de valor.',
      en: 'Translating commercial objectives into clear visual systems, reducing noise and elevating perceived value.',
    },
  },
  {
    id: 'pillar-05',
    number: '05',
    tier: 'complementary',
    keyword: { pt: 'Campanhas Multicanais', en: 'Multichannel Campaigns' },
    description: {
      pt: 'com lógica comercial, ritmo e emoção.',
      en: 'built with commercial logic, rhythm, and emotion.',
    },
    detail: {
      pt: 'Key visuals mestres e desdobramentos 360° (digital, filmes, DOOH, varejo) para líderes como Nestlé, Swift, Unilever e Ambev.',
      en: 'Master key visuals and 360° rollouts (digital, films, DOOH, retail) for leaders like Nestlé, Swift, Unilever, and Ambev.',
    },
  },
  {
    id: 'pillar-06',
    number: '06',
    tier: 'complementary',
    keyword: { pt: 'Liderança Criativa', en: 'Creative Leadership' },
    description: {
      pt: 'com método, cultura de qualidade e mentoria.',
      en: 'with method, craft culture, and mentorship.',
    },
    detail: {
      pt: 'Mais de 12 anos estruturando operações criativas, elevando a barra técnica de equipes e integrando design, motion e tecnologia.',
      en: 'Over 12 years structuring creative operations, raising technical craft standards, and integrating design, motion, and technology.',
    },
  },
  {
    id: 'pillar-07',
    number: '07',
    tier: 'complementary',
    keyword: { pt: 'Websites, Motion & Tech', en: 'Websites, Motion & Tech' },
    description: {
      pt: 'experiências digitais vivas, fluidas e responsivas.',
      en: 'living, fluid, and responsive digital experiences.',
    },
    detail: {
      pt: 'Direção de UI/UX, motion design, narrativas interativas e plataformas web de alta performance.',
      en: 'UI/UX direction, motion design, interactive narratives, and high-performance web platforms.',
    },
  },
].map((p) => CompetencyPillarSchema.parse(p));

/**
 * Personal Editorial Narrative Chapters for /sobre (Block C1 — Personal & Editorial Narrative)
 */
export const EDITORIAL_ORIGIN_CHAPTERS = [
  {
    id: 'origin-01',
    index: '01',
    eyebrow: { pt: 'O OLHAR ANTES DA TÉCNICA', en: 'THE EYE BEFORE TECHNIQUE' },
    title: {
      pt: 'De onde vim: a inquietação de quem nunca viu o design apenas como superfície.',
      en: 'Where I come from: the restlessness of never seeing design merely as surface.',
    },
    body: {
      pt: 'Minha trajetória começou muito antes dos cargos de direção — nasceu da curiosidade obsessiva por entender por que certas imagens, marcas e filmes ficam na memória enquanto outros desaparecem em segundos. Ao longo de mais de 12 anos de estrada, aprendi a filtrar o ruído para encontrar a substância.',
      en: 'My journey started long before director titles — born from an obsessive curiosity to understand why certain images, brands, and films stay in memory while others vanish in seconds. Across more than 12 years on the road, I learned to filter out noise to find substance.',
    },
    imageUrl:
      'https://assets.portfoliodanilo.com/site-assets/about/origin/origin2/cena-01.webp',
  },
  {
    id: 'origin-02',
    index: '02',
    eyebrow: { pt: 'DO TRAÇO À DIREÇÃO', en: 'FROM SKETCH TO DIRECTION' },
    title: {
      pt: 'O instinto criativo lapidado pelo rigor de grandes marcas.',
      en: 'Creative instinct sharpened by the rigor of major brands.',
    },
    body: {
      pt: 'Passando por agências, operações de varejo e projetos para marcas como Mercado Pago, Nestlé, Swift, Unilever, Ambev e Animale, o traço individual evoluiu para direção coletiva. Descobri que liderar criação é dar clareza ao complexo e proteger a intenção do projeto do primeiro rascunho até a entrega final.',
      en: 'Working across agencies, retail operations, and projects for brands like Mercado Pago, Nestlé, Swift, Unilever, Ambev, and Animale, individual craft evolved into collective direction. I found that leading creation means bringing clarity to complexity and protecting intent from first sketch to final delivery.',
    },
    imageUrl:
      'https://assets.portfoliodanilo.com/site-assets/about/origin/origin2/cena-02.webp',
  },
  {
    id: 'origin-03',
    index: '03',
    eyebrow: { pt: 'A DESCOBERTA DO INVISÍVEL', en: 'DISCOVERING THE INVISIBLE' },
    title: {
      pt: 'O design que não grita — conduz.',
      en: 'Design that does not shout — it guides.',
    },
    body: {
      pt: 'É daí que nasce a filosofia Ghost: você não vê o design, mas ele vê você. Ele está no ritmo de um corte de vídeo, no peso de uma tipografia, no silêncio do espaço negativo e na tensão de uma embalagem que faz a mão alcançar a prateleira antes mesmo da razão explicar o motivo.',
      en: 'That is where the Ghost philosophy comes from: you do not see design, but it sees you. It lives in the rhythm of a video cut, the weight of typography, the silence of negative space, and the tension of packaging that draws the hand before reason explains why.',
    },
    imageUrl:
      'https://assets.portfoliodanilo.com/site-assets/about/origin/origin2/cena-03.webp',
  },
  {
    id: 'origin-04',
    index: '04',
    eyebrow: { pt: 'EXPANSÃO COM PROPÓSITO', en: 'EXPANSION WITH PURPOSE' },
    title: {
      pt: 'Comunicação, direção de arte e Inteligência Artificial em convergência.',
      en: 'Communication, art direction, and Artificial Intelligence in convergence.',
    },
    body: {
      pt: 'Hoje uno mais de uma década de bagagem em branding, campanhas e motion às fronteiras da Inteligência Artificial generativa e Creative Technology. A tecnologia entra para amplificar o método e escalar a imaginação — nunca para substituir a visão humana.',
      en: 'Today I unite over a decade of branding, campaign, and motion craft with the frontier of Generative AI and Creative Technology. Technology enters to amplify method and scale imagination — never to replace human vision.',
    },
    imageUrl:
      'https://assets.portfoliodanilo.com/site-assets/about/origin/origin2/cena-04.webp',
  },
] as const;
