import {
  ProjectSchema,
  type ProjectRecord,
  type PortfolioCategory,
} from '@/lib/validation/content-schema';

/**
 * 15 Verified Portfolio Projects with Authentic Cloudflare R2 Assets
 * Reconciled with the 6 New Categories (Block D1) and Guided Editorial Structure (Block E1).
 */
export const PORTFOLIO_PROJECTS: readonly ProjectRecord[] = [
  {
    id: 'proj-01-mercado-pago-ai',
    slug: 'mercado-pago-ai-video',
    title: {
      pt: 'Mercado Pago — Filmes & Campanha com IA Generativa',
      en: 'Mercado Pago — Generative AI Films & Campaign',
    },
    subtitle: {
      pt: 'Direção criativa e pipeline audiovisual com Inteligência Artificial em escala para fintech líder na América Latina.',
      en: 'Creative direction and large-scale Generative AI audiovisual pipeline for a leading Latin American fintech.',
    },
    client: 'Mercado Pago',
    year: 2025,
    category: 'inteligencia-artificial',
    categoryLabel: {
      pt: 'INTELIGÊNCIA ARTIFICIAL',
      en: 'ARTIFICIAL INTELLIGENCE',
    },
    tags: ['Inteligência Artificial', 'Direção Criativa', 'AI Video', 'Fintech'],
    featuredOnHome: true,
    featuredOnPortfolio: true,
    coverLandscapeUrl:
      'https://assets.portfoliodanilo.com/portfolio-media/mercado-livre/ai-video-mp/assets-do-projeto/cover-16x9/thumb-mercado-pago-16-9.9a0285e1eb6eb784.webp',
    coverSquareUrl:
      'https://assets.portfoliodanilo.com/portfolio-media/mercado-livre/ai-video-mp/assets-do-projeto/cover-1x1/thumb-mercado-pago-1-1.1f603aece005b0c5.webp',
    coverMediaType: 'image',
    narrative: {
      challenge: {
        pt: 'Produzir peças audiovisuais de alto impacto para o Mercado Pago combinando velocidade de experimentação, consistência de identidade de marca e linguagem cinematográfica através de fluxos generativos.',
        en: 'Produce high-impact audiovisual assets for Mercado Pago combining rapid experimentation, brand consistency, and cinematic craft through generative workflows.',
      },
      roleAndDirection: {
        pt: 'Direção Criativa, arquitetura de prompts visuais, direção de arte assistida por IA e supervisão de pós-produção e motion design.',
        en: 'Creative Direction, visual prompt architecture, AI-assisted art direction, and post-production/motion supervision.',
      },
      creationAndExecution: {
        pt: 'Construção de um pipeline híbrido unindo geração de cenas com controle de iluminação e paleta, edição rítmica e finalização publicitária alinhada aos códigos visuais do Mercado Pago.',
        en: 'Built a hybrid pipeline uniting lighting-controlled scene generation, rhythmic editing, and commercial finishing aligned with Mercado Pago visual codes.',
      },
      deliveryAndImpact: {
        pt: 'Série de filmes digitais entregues com estética proprietária, demonstrando como a IA generativa amplifica o método criativo sem abrir mão do rigor de direção.',
        en: 'Series of digital films delivered with proprietary aesthetics, proving how generative AI amplifies creative method without sacrificing directorial rigor.',
      },
    },
    gallery: [
      {
        id: 'mp-1',
        type: 'image',
        url: 'https://assets.portfoliodanilo.com/portfolio-media/mercado-livre/ai-video-mp/assets-do-projeto/cover-16x9/thumb-mercado-pago-16-9.9a0285e1eb6eb784.webp',
        aspectRatio: '16:9',
        caption: {
          pt: 'Key frame de direção visual e atmosfera luminosa do filme.',
          en: 'Visual direction keyframe and lighting atmosphere.',
        },
      },
      {
        id: 'mp-2',
        type: 'image',
        url: 'https://assets.portfoliodanilo.com/site-assets/landing-pages/ai-video/master-v3-hero-9d3a8f91-f276-4d4e-86fc-1f1829df28f5.webp',
        aspectRatio: '16:9',
        caption: {
          pt: 'Composição e síntese visual com pipeline de IA generativa.',
          en: 'Composition and visual synthesis via generative AI pipeline.',
        },
      },
    ],
  },
  {
    id: 'proj-02-swift-week',
    slug: 'swift-week',
    title: {
      pt: 'Swift — Campanha Integrada & Key Visuals Swift Week',
      en: 'Swift — Swift Week Integrated Campaign & Key Visuals',
    },
    subtitle: {
      pt: 'Sistema visual multicanal, direção de arte e motion para campanha nacional de varejo gastronômico.',
      en: 'Multichannel visual system, art direction, and motion for a nationwide culinary retail campaign.',
    },
    client: 'Swift',
    year: 2025,
    category: 'campanhas',
    categoryLabel: {
      pt: 'CAMPANHAS',
      en: 'CAMPAIGNS',
    },
    tags: ['Campanhas', 'Key Visual', 'Motion Design', 'Varejo'],
    featuredOnHome: true,
    featuredOnPortfolio: true,
    coverLandscapeUrl:
      'https://assets.portfoliodanilo.com/site-assets/landing-pages/swift/master-v3-hero-0bc56401-3b58-481b-9be5-365180d22ab4.webp',
    coverSquareUrl:
      'https://assets.portfoliodanilo.com/site-assets/landing-pages/swift-week/master-v3-hero-7ce8f090-1f1d-4d72-a1ed-b6a284109def.webp',
    coverMediaType: 'image',
    narrative: {
      challenge: {
        pt: 'Criar uma identidade de campanha vibrante e altamente reconhecível para a Swift Week, capaz de desdobrar com consistência em PDV, digital, DOOH e filmes promocionais.',
        en: 'Create a vibrant, unmistakable campaign identity for Swift Week capable of scaling across POS, digital, DOOH, and promotional films.',
      },
      roleAndDirection: {
        pt: 'Direção de Criação e Direção de Arte, definindo o key visual mestre, iluminação de appetite appeal e regras modulares de desdobramento.',
        en: 'Creative & Art Direction, defining the master key visual, appetite-appeal lighting, and modular rollout rules.',
      },
      creationAndExecution: {
        pt: 'Desenvolvimento de key visuals tridimensionais, tipografia de impacto e peças animadas com foco em conversão e memória visual imediata.',
        en: 'Developed dimensional key visuals, high-impact typography, and animated assets engineered for conversion and instant recall.',
      },
      deliveryAndImpact: {
        pt: 'Ecossistema completo de campanha implantado em canais físicos e digitais com unidade estética e alta performance comercial.',
        en: 'Complete campaign ecosystem deployed across physical and digital channels with unified aesthetics and strong commercial traction.',
      },
    },
    gallery: [
      {
        id: 'sw-1',
        type: 'image',
        url: 'https://assets.portfoliodanilo.com/site-assets/landing-pages/swift/master-v3-hero-0bc56401-3b58-481b-9be5-365180d22ab4.webp',
        aspectRatio: '16:9',
      },
      {
        id: 'sw-2',
        type: 'image',
        url: 'https://assets.portfoliodanilo.com/site-assets/landing-pages/swift-week/master-v3-hero-7ce8f090-1f1d-4d72-a1ed-b6a284109def.webp',
        aspectRatio: '16:9',
      },
    ],
  },
  {
    id: 'proj-03-zevi-branding',
    slug: 'zevi-identidade-visual-branding-cafe-premium',
    title: {
      pt: 'Zevi Café Premium — Identidade Visual & Packaging',
      en: 'Zevi Premium Coffee — Brand Identity & Packaging',
    },
    subtitle: {
      pt: 'Construção de marca, universo sensorial e sistema de embalagens para linha de cafés especiais.',
      en: 'Brand architecture, sensory universe, and packaging system for a specialty coffee line.',
    },
    client: 'Zevi',
    year: 2025,
    category: 'branding-packings',
    categoryLabel: {
      pt: 'BRANDING & PACKINGS',
      en: 'BRANDING & PACKINGS',
    },
    tags: ['Branding & Packings', 'Identidade Visual', 'Embalagem', 'Design System'],
    featuredOnHome: true,
    featuredOnPortfolio: true,
    coverLandscapeUrl:
      'https://assets.portfoliodanilo.com/portfolio-media/zevi/branding/assets-do-projeto/cover-16x9/thumb-16-9-2.8810c51054ecf8bd.webp',
    coverSquareUrl:
      'https://assets.portfoliodanilo.com/portfolio-media/zevi/branding/assets-do-projeto/cover-1x1/thumb-1-1-2.6bcd729356262bd9.webp',
    coverMediaType: 'image',
    narrative: {
      challenge: {
        pt: 'Posicionar a Zevi no segmento de cafés especiais com uma assinatura visual sofisticada que comunicasse origem, torra artesanal e presença de gôndola.',
        en: 'Position Zevi in the specialty coffee segment with a refined visual signature communicating origin, craft roasting, and shelf authority.',
      },
      roleAndDirection: {
        pt: 'Direção de Design e Branding: concepção do logotipo, paleta cromática por perfil sensorial, tipografia e arquitetura de embalagens.',
        en: 'Design & Branding Direction: logo conception, sensory color system, typography, and packaging architecture.',
      },
      creationAndExecution: {
        pt: 'Modelagem 3D de embalagens, direção de texturas táteis, selos de origem e guia completo de aplicação da identidade.',
        en: '3D packaging visualization, tactile texture direction, origin seals, and comprehensive brand guidelines.',
      },
      deliveryAndImpact: {
        pt: 'Marca lançada com linguagem proprietária, unindo minimalismo editorial e apelo sensorial no ponto de venda e canais digitais.',
        en: 'Brand launched with a proprietary visual language uniting editorial minimalism and sensory appeal across retail and digital.',
      },
    },
    gallery: [
      {
        id: 'zv-1',
        type: 'image',
        url: 'https://assets.portfoliodanilo.com/site-assets/landing-pages/zevi-identidade-visual-branding-cafe-premium/master-v3-grid-block-1785317142257-0-m1.webp',
        aspectRatio: '16:9',
      },
      {
        id: 'zv-2',
        type: 'image',
        url: 'https://assets.portfoliodanilo.com/site-assets/landing-pages/zevi-identidade-visual-branding-cafe-premium/master-v3-grid-block-1785317221173-4-m1.webp',
        aspectRatio: '16:9',
      },
    ],
  },
  {
    id: 'proj-04-bidaya-parfums-ai',
    slug: 'bidaya-parfums-scents-without-borders',
    title: {
      pt: 'Bidaya Parfums — Scents Without Borders (AI & Visual Direction)',
      en: 'Bidaya Parfums — Scents Without Borders (AI & Visual Direction)',
    },
    subtitle: {
      pt: 'Direção de arte generativa, key visuals atmosféricos e storytelling visual para alta perfumaria.',
      en: 'Generative art direction, atmospheric key visuals, and visual storytelling for fine perfumery.',
    },
    client: 'Bidaya Parfums',
    year: 2025,
    category: 'inteligencia-artificial',
    categoryLabel: {
      pt: 'INTELIGÊNCIA ARTIFICIAL',
      en: 'ARTIFICIAL INTELLIGENCE',
    },
    tags: ['Inteligência Artificial', 'Branding & Packings', 'Direção de Arte', 'Luxury'],
    featuredOnHome: true,
    featuredOnPortfolio: true,
    coverLandscapeUrl:
      'https://assets.portfoliodanilo.com/portfolio-media/bidaya/ai-case/assets-do-projeto/cover-16x9/thumb-16-9.cae9e3d095a461ad.webp',
    coverSquareUrl:
      'https://assets.portfoliodanilo.com/portfolio-media/bidaya/ai-case/assets-do-projeto/cover-1x1/thumb-1-1.f0b1ec55504e7f86.webp',
    coverMediaType: 'image',
    narrative: {
      challenge: {
        pt: 'Traduzir notas olfativas e o conceito "Scents Without Borders" em um universo visual surrealista e luxuoso utilizando síntese generativa e pós-produção de alta precisão.',
        en: 'Translate olfactory notes and the "Scents Without Borders" concept into a surreal, luxury visual universe using generative synthesis and precision finishing.',
      },
      roleAndDirection: {
        pt: 'Direção Criativa, concepção estética de produto e criação de mundos visuais com IA generativa.',
        en: 'Creative Direction, product aesthetic conception, and generative AI world-building.',
      },
      creationAndExecution: {
        pt: 'Desenvolvimento de composições multicamadas, iluminação dramática sobre frascos e cenários arquitetônicos etéreos.',
        en: 'Multi-layered compositions, dramatic bottle lighting, and ethereal architectural worlds.',
      },
      deliveryAndImpact: {
        pt: 'Coleção completa de visuais de lançamento que eleva o patamar de percepção de valor da marca no segmento de perfumaria internacional.',
        en: 'Complete launch visual collection elevating brand equity and luxury perception in international perfumery.',
      },
    },
    gallery: [
      {
        id: 'bd-1',
        type: 'image',
        url: 'https://assets.portfoliodanilo.com/portfolio-media/bidaya/ai-case/assets-do-projeto/cover-16x9/thumb-16-9.cae9e3d095a461ad.webp',
        aspectRatio: '16:9',
      },
      {
        id: 'bd-2',
        type: 'image',
        url: 'https://assets.portfoliodanilo.com/site-assets/landing-pages/bidaya-parfums-scents-without-borders/anima-4/anima-2.webp',
        aspectRatio: '16:9',
      },
    ],
  },
  {
    id: 'proj-05-animale',
    slug: 'animale',
    title: {
      pt: 'Animale — Direção Visual & Fashion Motion Films',
      en: 'Animale — Visual Direction & Fashion Motion Films',
    },
    subtitle: {
      pt: 'Narrativa audiovisual, ritmo editorial e presença digital para uma das principais marcas de moda do Brasil.',
      en: 'Audiovisual narrative, editorial pacing, and digital presence for one of Brazil’s premier fashion houses.',
    },
    client: 'Animale',
    year: 2025,
    category: 'videos-motions',
    categoryLabel: {
      pt: 'VIDEOS & MOTIONS',
      en: 'VIDEOS & MOTIONS',
    },
    tags: ['Videos & Motions', 'Fashion Film', 'Direção de Arte', 'Editorial'],
    featuredOnHome: true,
    featuredOnPortfolio: true,
    coverLandscapeUrl:
      'https://assets.portfoliodanilo.com/site-assets/landing-pages/animale/master-v3-hero-b6872364-9fbc-4834-b9f5-a4ae5efbdb71.webp',
    coverSquareUrl:
      'https://assets.portfoliodanilo.com/site-assets/landing-pages/animale/master-v3-hero-b6872364-9fbc-4834-b9f5-a4ae5efbdb71.webp',
    coverMediaType: 'image',
    narrative: {
      challenge: {
        pt: 'Criar peças em vídeo e desdobramentos visuais que preservassem a sofisticação editorial da Animale enquanto capturavam atenção imediata no ambiente digital.',
        en: 'Create video pieces and visual rollouts preserving Animale’s editorial sophistication while capturing instant attention across digital feeds.',
      },
      roleAndDirection: {
        pt: 'Direção de Arte e Motion Design, cuidando de tipografia cinética, enquadramento e ritmo de corte.',
        en: 'Art Direction and Motion Design, overseeing kinetic typography, framing, and editorial cut pacing.',
      },
      creationAndExecution: {
        pt: 'Integração entre fotografia de moda, grafismos minimalistas e transições fluidas pensadas para telas verticais e widescreen.',
        en: 'Seamless integration of fashion photography, minimalist graphics, and fluid transitions engineered for vertical and widescreen displays.',
      },
      deliveryAndImpact: {
        pt: 'Linguagem audiovisual coesa que fortaleceu a presença digital da coleção com alto engajamento e fidelidade ao DNA da marca.',
        en: 'Cohesive audiovisual language strengthening the collection’s digital presence with high engagement and brand fidelity.',
      },
    },
    gallery: [
      {
        id: 'an-1',
        type: 'image',
        url: 'https://assets.portfoliodanilo.com/site-assets/landing-pages/animale/master-v3-hero-b6872364-9fbc-4834-b9f5-a4ae5efbdb71.webp',
        aspectRatio: '16:9',
      },
    ],
  },
  {
    id: 'proj-06-dolce-gusto',
    slug: 'dolce-gusto-campaign',
    title: {
      pt: 'NESCAFÉ Dolce Gusto — Campanha & Ativação Multicanal',
      en: 'NESCAFÉ Dolce Gusto — Multichannel Campaign & Activation',
    },
    subtitle: {
      pt: 'Direção de criação e sistema visual para campanha nacional da linha NESCAFÉ Dolce Gusto (Nestlé).',
      en: 'Creative direction and visual system for a national NESCAFÉ Dolce Gusto (Nestlé) campaign.',
    },
    client: 'Nestlé • Dolce Gusto',
    year: 2024,
    category: 'campanhas',
    categoryLabel: {
      pt: 'CAMPANHAS',
      en: 'CAMPAIGNS',
    },
    tags: ['Campanhas', 'Nestlé', 'Direção de Arte', 'Key Visual'],
    featuredOnHome: false,
    featuredOnPortfolio: false,
    coverLandscapeUrl:
      'https://assets.portfoliodanilo.com/portfolio-media/dolce-gusto/campaign/assets-do-projeto/cover-16x9/thumb-dg-16-9.8ef92ed37a30b3b2.webp',
    coverSquareUrl:
      'https://assets.portfoliodanilo.com/portfolio-media/dolce-gusto/campaign/assets-do-projeto/cover-1x1/thumb-dg-1-1.1e424f3b05e8f5a8.webp',
    coverMediaType: 'image',
    narrative: {
      challenge: {
        pt: 'Traduzir a energia e variedade de sabores de NESCAFÉ Dolce Gusto em uma campanha de forte impacto cromático e apelo imediato para múltiplos pontos de contato.',
        en: 'Translate the energy and flavor variety of NESCAFÉ Dolce Gusto into a chromatically bold campaign across multiple touchpoints.',
      },
      roleAndDirection: {
        pt: 'Direção Criativa e supervisão de key visuals, garantindo consistência com o guideline global da Nestlé.',
        en: 'Creative Direction and key visual supervision, ensuring consistency with Nestlé global guidelines.',
      },
      creationAndExecution: {
        pt: 'Composição de produto, splash photography, tipografia dinâmica e enxoval completo para digital e varejo.',
        en: 'Product composition, splash imagery, dynamic typography, and full digital/retail toolkit.',
      },
      deliveryAndImpact: {
        pt: 'Campanha veiculada nacionalmente com forte presença visual e reconhecimento instantâneo da marca.',
        en: 'Nationally deployed campaign achieving strong shelf and digital presence.',
      },
    },
    gallery: [
      {
        id: 'dg-1',
        type: 'image',
        url: 'https://assets.portfoliodanilo.com/portfolio-media/dolce-gusto/campaign/assets-do-projeto/cover-16x9/thumb-dg-16-9.8ef92ed37a30b3b2.webp',
        aspectRatio: '16:9',
      },
    ],
  },
  {
    id: 'proj-07-glad-manifesto',
    slug: 'glad',
    title: {
      pt: 'Glad / Dow Química — Vídeo Manifesto & Direção Audiovisual',
      en: 'Glad / Dow Chemical — Video Manifesto & Audiovisual Direction',
    },
    subtitle: {
      pt: 'Concepção narrativa, direção visual e motion design para filme manifesto institucional e de produto.',
      en: 'Narrative conception, visual direction, and motion design for an institutional and product manifesto film.',
    },
    client: 'Glad • Dow',
    year: 2024,
    category: 'videos-motions',
    categoryLabel: {
      pt: 'VIDEOS & MOTIONS',
      en: 'VIDEOS & MOTIONS',
    },
    tags: ['Videos & Motions', 'Manifesto', 'Storytelling', 'Motion'],
    featuredOnHome: false,
    featuredOnPortfolio: false,
    coverLandscapeUrl:
      'https://assets.portfoliodanilo.com/site-assets/landing-pages/glad/master-v3-hero-3dd54487-2c07-4539-8479-369638f2f4ff.webp',
    coverSquareUrl:
      'https://assets.portfoliodanilo.com/portfolio-media/down-qu-mica/video-manifesto/assets-do-projeto/cover-1x1/thumb-glad-1-1.ebbdf481eb783c7f.webp',
    coverMediaType: 'image',
    narrative: {
      challenge: {
        pt: 'Transformar atributos técnicos de inovação e proteção em um vídeo manifesto envolvente e memorável para stakeholders e consumidores.',
        en: 'Transform technical innovation and protection attributes into an engaging, memorable manifesto film for stakeholders and consumers.',
      },
      roleAndDirection: {
        pt: 'Direção Criativa, roteiro visual, storyboard e direção de motion graphics.',
        en: 'Creative Direction, visual script, storyboarding, and motion graphics direction.',
      },
      creationAndExecution: {
        pt: 'Combinação de cenas em ritmo cinematográfico, sound design sincronizado e grafismos que destacam a tecnologia do produto.',
        en: 'Cinematic pacing, synchronized sound design, and graphic overlays highlighting product technology.',
      },
      deliveryAndImpact: {
        pt: 'Filme manifesto adotado como peça-chave de apresentação da marca em eventos e canais digitais.',
        en: 'Manifesto film adopted as the flagship brand presentation asset across events and digital channels.',
      },
    },
    gallery: [
      {
        id: 'gl-1',
        type: 'image',
        url: 'https://assets.portfoliodanilo.com/site-assets/landing-pages/glad/master-v3-hero-3dd54487-2c07-4539-8479-369638f2f4ff.webp',
        aspectRatio: '16:9',
      },
    ],
  },
  {
    id: 'proj-08-magalu-ai',
    slug: 'magalu-empresas-videos-inteligencia-artificial',
    title: {
      pt: 'Magalu Empresas — Produção Audiovisual com IA',
      en: 'Magalu Empresas — AI Audiovisual Production',
    },
    subtitle: {
      pt: 'Estratégia criativa e geração de vídeos com Inteligência Artificial para o ecossistema B2B do Magazine Luiza.',
      en: 'Creative strategy and AI video generation for Magazine Luiza’s B2B ecosystem.',
    },
    client: 'Magalu Empresas',
    year: 2025,
    category: 'inteligencia-artificial',
    categoryLabel: {
      pt: 'INTELIGÊNCIA ARTIFICIAL',
      en: 'ARTIFICIAL INTELLIGENCE',
    },
    tags: ['Inteligência Artificial', 'Videos & Motions', 'B2B', 'Varejo'],
    featuredOnHome: false,
    featuredOnPortfolio: false,
    coverLandscapeUrl:
      'https://assets.portfoliodanilo.com/portfolio-media/magalu-empresas/aivideo/assets-do-projeto/cover-16x9/magalu-16-9.ca6509a1c808c9e6.webp',
    coverSquareUrl:
      'https://assets.portfoliodanilo.com/portfolio-media/magalu-empresas/aivideo/assets-do-projeto/cover-1x1/magalu-1-1.2d033ce50980e2e9.webp',
    coverMediaType: 'image',
    narrative: {
      challenge: {
        pt: 'Escalar a produção de vídeos de comunicação B2B para o Magalu Empresas mantendo identidade visual proprietária e agilidade de campanha.',
        en: 'Scale B2B video communication for Magalu Empresas while preserving proprietary brand identity and campaign agility.',
      },
      roleAndDirection: {
        pt: 'Direção Criativa e implementação de workflow generativo para vídeo e direção de arte.',
        en: 'Creative Direction and generative video/art direction workflow implementation.',
      },
      creationAndExecution: {
        pt: 'Geração controlada de cenários e personagens, integração com identidade Magalu e pós-produção publicitária.',
        en: 'Controlled scene and character synthesis integrated with Magalu brand identity and commercial post-production.',
      },
      deliveryAndImpact: {
        pt: 'Redução drástica de tempo de produção com ganho expressivo de variedade visual para campanhas de performance B2B.',
        en: 'Substantial reduction in production turnaround with expanded visual variety for B2B performance campaigns.',
      },
    },
    gallery: [
      {
        id: 'mg-1',
        type: 'image',
        url: 'https://assets.portfoliodanilo.com/portfolio-media/magalu-empresas/aivideo/assets-do-projeto/cover-16x9/magalu-16-9.ca6509a1c808c9e6.webp',
        aspectRatio: '16:9',
      },
    ],
  },
  {
    id: 'proj-09-cartoon-network-packing',
    slug: 'cartoon-network-packing',
    title: {
      pt: 'Cartoon Network — Licenciamento & Sistema de Packaging',
      en: 'Cartoon Network — Licensing & Packaging System',
    },
    subtitle: {
      pt: 'Direção de arte, embalagens e identidade de linha licenciada com personagens icônicos da Cartoon Network.',
      en: 'Art direction, packaging design, and licensed product line identity featuring iconic Cartoon Network characters.',
    },
    client: 'Cartoon Network',
    year: 2024,
    category: 'branding-packings',
    categoryLabel: {
      pt: 'BRANDING & PACKINGS',
      en: 'BRANDING & PACKINGS',
    },
    tags: ['Branding & Packings', 'Packaging', 'Licenciamento', 'Direção de Arte'],
    featuredOnHome: false,
    featuredOnPortfolio: false,
    coverLandscapeUrl:
      'https://assets.portfoliodanilo.com/portfolio-media/cartoon-network/packing/assets-do-projeto/cover-16x9/thumb-16-9.4e7b48e091c2bfec.webp',
    coverSquareUrl:
      'https://assets.portfoliodanilo.com/portfolio-media/cartoon-network/packing/assets-do-projeto/cover-1x1/thumb-1-1.3715a95d534711b4.webp',
    coverMediaType: 'image',
    narrative: {
      challenge: {
        pt: 'Desenvolver uma linha de embalagens licenciadas que equilibrasse a personalidade vibrante dos personagens Cartoon Network com clareza comercial no ponto de venda.',
        en: 'Develop a licensed packaging line balancing the vibrant personality of Cartoon Network characters with clear retail shelf navigation.',
      },
      roleAndDirection: {
        pt: 'Direção de Arte e Design de Embalagem, respeitando styleguides internacionais de licenciamento.',
        en: 'Art Direction and Packaging Design adhering to international licensing styleguides.',
      },
      creationAndExecution: {
        pt: 'Arquitetura gráfica de facas, hierarquia de informação, seleção cromática e mockups tridimensionais de linha.',
        en: 'Dieline graphic architecture, information hierarchy, color coding, and 3D product line visualizations.',
      },
      deliveryAndImpact: {
        pt: 'Linha aprovada pelo licenciante global e lançada no varejo com forte destaque visual nas gôndolas.',
        en: 'Product line approved by the global licensor and launched in retail with standout shelf presence.',
      },
    },
    gallery: [
      {
        id: 'cn-1',
        type: 'image',
        url: 'https://assets.portfoliodanilo.com/portfolio-media/cartoon-network/packing/assets-do-projeto/cover-16x9/thumb-16-9.4e7b48e091c2bfec.webp',
        aspectRatio: '16:9',
      },
    ],
  },
  {
    id: 'proj-10-ze-delivery-branding',
    slug: 'ze-delivery-branding',
    title: {
      pt: 'Zé Delivery (Ambev) — Identidade Visual & Ativação de Marca',
      en: 'Zé Delivery (Ambev) — Visual Identity & Brand Activation',
    },
    subtitle: {
      pt: 'Expressão visual, key visuals e comunicação de marca para o maior app de entrega de bebidas do país.',
      en: 'Visual expression, key visuals, and brand communication for Brazil’s largest beverage delivery platform.',
    },
    client: 'Zé Delivery • Ambev',
    year: 2024,
    category: 'branding-packings',
    categoryLabel: {
      pt: 'BRANDING & PACKINGS',
      en: 'BRANDING & PACKINGS',
    },
    tags: ['Branding & Packings', 'Ambev', 'Identidade Visual', 'Campanhas'],
    featuredOnHome: false,
    featuredOnPortfolio: false,
    coverLandscapeUrl:
      'https://assets.portfoliodanilo.com/portfolio-media/ze/branding/assets-do-projeto/cover-16x9/logo-ze-16-9.65c4c9bb80ac7971.webp',
    coverSquareUrl:
      'https://assets.portfoliodanilo.com/portfolio-media/ze/branding/assets-do-projeto/cover-1x1/logo-ze-1-1.7c68bd0077140696.webp',
    coverMediaType: 'image',
    narrative: {
      challenge: {
        pt: 'Expandir os ativos visuais do Zé Delivery com peças que mantivessem o humor, a brasilidade e a velocidade de leitura da marca em canais digitais e ativações.',
        en: 'Expand Zé Delivery’s visual assets with pieces preserving the brand’s wit, Brazilian identity, and instant readability.',
      },
      roleAndDirection: {
        pt: 'Direção de Arte e Branding aplicado a campanhas e sistemas visuais de ativação.',
        en: 'Art Direction and Applied Branding across campaigns and activation visual systems.',
      },
      creationAndExecution: {
        pt: 'Criação de sistemas modulares de identidade, selos, ilustrações e peças de alta conversão.',
        en: 'Created modular identity systems, badges, illustrations, and high-conversion assets.',
      },
      deliveryAndImpact: {
        pt: 'Fortalecimento da consistência visual da marca em momentos de pico de demanda e cultura pop.',
        en: 'Reinforced visual consistency during peak demand and pop-culture moments.',
      },
    },
    gallery: [
      {
        id: 'ze-1',
        type: 'image',
        url: 'https://assets.portfoliodanilo.com/portfolio-media/ze/branding/assets-do-projeto/cover-16x9/logo-ze-16-9.65c4c9bb80ac7971.webp',
        aspectRatio: '16:9',
      },
    ],
  },
  {
    id: 'proj-11-conib-website',
    slug: 'conid',
    title: {
      pt: 'CONIB — Plataforma Digital, UI/UX & Arquitetura Web',
      en: 'CONIB — Digital Platform, UI/UX & Web Architecture',
    },
    subtitle: {
      pt: 'Redesign completo de experiência digital, arquitetura de informação e interface responsiva institucional.',
      en: 'Complete digital experience redesign, information architecture, and responsive institutional interface.',
    },
    client: 'CONIB',
    year: 2024,
    category: 'websites-tech',
    categoryLabel: {
      pt: 'WEBSITES & TECH',
      en: 'WEBSITES & TECH',
    },
    tags: ['Websites & Tech', 'UI/UX', 'Design System', 'Web Platform'],
    featuredOnHome: false,
    featuredOnPortfolio: false,
    coverLandscapeUrl:
      'https://assets.portfoliodanilo.com/portfolio-media/conib/website/assets-do-projeto/cover-16x9/thumb-16-9.12da695978c19ce4.webp',
    coverSquareUrl:
      'https://assets.portfoliodanilo.com/portfolio-media/conib/website/assets-do-projeto/cover-1x1/thumb-1-1.e36c592987d0fd48.webp',
    coverMediaType: 'image',
    narrative: {
      challenge: {
        pt: 'Modernizar o portal institucional da CONIB organizando um grande volume de conteúdo editorial, notícias e serviços em uma navegação clara, acessível e responsiva.',
        en: 'Modernize CONIB’s institutional portal by organizing large volumes of editorial content, news, and services into a clear, accessible responsive interface.',
      },
      roleAndDirection: {
        pt: 'Direção de UI/UX, Arquitetura de Informação e Design System de componentes web.',
        en: 'UI/UX Direction, Information Architecture, and Web Component Design System.',
      },
      creationAndExecution: {
        pt: 'Prototipagem de alta fidelidade, grid editorial responsivo, padrões de acessibilidade e handoff técnico estruturado.',
        en: 'High-fidelity prototyping, responsive editorial grid, accessibility standards, and structured engineering handoff.',
      },
      deliveryAndImpact: {
        pt: 'Plataforma digital lançada com leitura fluida, carregamento otimizado e identidade institucional fortalecida.',
        en: 'Digital platform launched with fluid readability, optimized loading, and strengthened institutional identity.',
      },
    },
    gallery: [
      {
        id: 'cb-1',
        type: 'image',
        url: 'https://assets.portfoliodanilo.com/portfolio-media/conib/website/assets-do-projeto/cover-16x9/thumb-16-9.12da695978c19ce4.webp',
        aspectRatio: '16:9',
      },
      {
        id: 'cb-2',
        type: 'image',
        url: 'https://assets.portfoliodanilo.com/site-assets/landing-pages/conid/master-v3-grid-block-1789446973293-2-m1.png',
        aspectRatio: '16:9',
      },
    ],
  },
  {
    id: 'proj-12-dntro',
    slug: 'dntro',
    title: {
      pt: 'DNTRO — Digital Experience, Motion & Brand Tech',
      en: 'DNTRO — Digital Experience, Motion & Brand Tech',
    },
    subtitle: {
      pt: 'Identidade digital, motion design e experiência interativa construída na interseção entre design e tecnologia.',
      en: 'Digital identity, motion design, and interactive experience built at the intersection of design and technology.',
    },
    client: 'DNTRO',
    year: 2025,
    category: 'websites-tech',
    categoryLabel: {
      pt: 'WEBSITES & TECH',
      en: 'WEBSITES & TECH',
    },
    tags: ['Websites & Tech', 'Creative Tech', 'Motion Design', 'Interactive'],
    featuredOnHome: false,
    featuredOnPortfolio: false,
    coverLandscapeUrl:
      'https://assets.portfoliodanilo.com/site-assets/landing-pages/dntro/master-v3-hero-61f8b19b-10df-4962-8585-be9af82da0a2.webp',
    coverSquareUrl:
      'https://assets.portfoliodanilo.com/site-assets/landing-pages/dntro/master-v3-hero-61f8b19b-10df-4962-8585-be9af82da0a2.webp',
    coverMediaType: 'image',
    narrative: {
      challenge: {
        pt: 'Criar uma presença digital e visual para a DNTRO que transmitisse inovação tecnológica, precisão estética e movimento contínuo.',
        en: 'Create a digital and visual presence for DNTRO conveying technological innovation, aesthetic precision, and continuous motion.',
      },
      roleAndDirection: {
        pt: 'Direção Criativa, UI/UX e Direção de Motion para ambiente web e peças de lançamento.',
        en: 'Creative Direction, UI/UX, and Motion Direction across web environments and launch assets.',
      },
      creationAndExecution: {
        pt: 'Desenvolvimento de interface escura imersiva, micro-interações, tipografia modular e vídeos de apresentação.',
        en: 'Immersive dark interface design, micro-interactions, modular typography, and showcase motion assets.',
      },
      deliveryAndImpact: {
        pt: 'Experiência digital lançada como vitrine de posicionamento contemporâneo e alta sofisticação técnica.',
        en: 'Digital experience launched as a benchmark of contemporary positioning and technical craft.',
      },
    },
    gallery: [
      {
        id: 'dn-1',
        type: 'image',
        url: 'https://assets.portfoliodanilo.com/site-assets/landing-pages/dntro/master-v3-hero-61f8b19b-10df-4962-8585-be9af82da0a2.webp',
        aspectRatio: '16:9',
      },
    ],
  },
  {
    id: 'proj-13-mapfre',
    slug: 'mapfre',
    title: {
      pt: 'Fundación MAPFRE — Campanha Institucional & Comunicação 360',
      en: 'Fundación MAPFRE — Institutional Campaign & 360 Communication',
    },
    subtitle: {
      pt: 'Direção criativa e design de comunicação para programas de impacto social e educação da Fundación MAPFRE.',
      en: 'Creative direction and communication design for Fundación MAPFRE’s social impact and education programs.',
    },
    client: 'Fundación MAPFRE',
    year: 2024,
    category: 'campanhas',
    categoryLabel: {
      pt: 'CAMPANHAS',
      en: 'CAMPAIGNS',
    },
    tags: ['Campanhas', 'Institucional', 'Direção de Arte', '360'],
    featuredOnHome: false,
    featuredOnPortfolio: false,
    coverLandscapeUrl:
      'https://assets.portfoliodanilo.com/portfolio-media/fundaci-n-mapfre/mapfre/assets-do-projeto/cover-16x9/thumb-mapfre-16-9.4d1b6f477776d2f6.webp',
    coverSquareUrl:
      'https://assets.portfoliodanilo.com/portfolio-media/fundaci-n-mapfre/mapfre/assets-do-projeto/cover-1x1/thumb-mapfre-1-1.f84e44febddde052.webp',
    coverMediaType: 'image',
    narrative: {
      challenge: {
        pt: 'Comunicar iniciativas institucionais e educacionais da Fundación MAPFRE com clareza humana, rigor editorial e aderência aos padrões globais da instituição.',
        en: 'Communicate Fundación MAPFRE’s institutional and educational initiatives with human warmth, editorial rigor, and global brand alignment.',
      },
      roleAndDirection: {
        pt: 'Direção de Arte e supervisão criativa de peças digitais, editoriais e audiovisuais.',
        en: 'Art Direction and creative supervision across digital, editorial, and audiovisual assets.',
      },
      creationAndExecution: {
        pt: 'Sistema visual estruturado para relatórios, campanhas de conscientização, eventos e plataformas digitais.',
        en: 'Structured visual system spanning reports, awareness campaigns, events, and digital platforms.',
      },
      deliveryAndImpact: {
        pt: 'Comunicação unificada que ampliou o alcance e o engajamento dos programas institucionais no Brasil.',
        en: 'Unified communication expanding reach and engagement for institutional programs across Brazil.',
      },
    },
    gallery: [
      {
        id: 'mf-1',
        type: 'image',
        url: 'https://assets.portfoliodanilo.com/site-assets/landing-pages/mapfre/master-v3-hero-fc82840b-5ac0-4e54-908b-97934f742f31.webp',
        aspectRatio: '16:9',
      },
    ],
  },
  {
    id: 'proj-14-hellmanns-parcerias',
    slug: 'hellmanns-parcerias',
    title: {
      pt: 'Hellmann’s (Unilever) — Campanhas & Parcerias Estratégicas',
      en: 'Hellmann’s (Unilever) — Campaigns & Strategic Partnerships',
    },
    subtitle: {
      pt: 'Key visuals, direção de arte e comunicação promocional para ativações de marca da Hellmann’s.',
      en: 'Key visuals, art direction, and promotional communication for Hellmann’s brand activations.',
    },
    client: 'Hellmann’s • Unilever',
    year: 2024,
    category: 'campanhas',
    categoryLabel: {
      pt: 'CAMPANHAS',
      en: 'CAMPAIGNS',
    },
    tags: ['Campanhas', 'Unilever', 'Key Visual', 'Ativação'],
    featuredOnHome: false,
    featuredOnPortfolio: false,
    coverLandscapeUrl:
      'https://assets.portfoliodanilo.com/portfolio-media/hellmann-s/hellmanns-parcerias/assets-do-projeto/cover-16x9/thumb-hellmanns-16-9.d08e71a295035fae.webp',
    coverSquareUrl:
      'https://assets.portfoliodanilo.com/portfolio-media/hellmann-s/hellmanns-parcerias/assets-do-projeto/cover-1x1/thumb-hellmanns-1-1.04460c10601d0801.webp',
    coverMediaType: 'image',
    narrative: {
      challenge: {
        pt: 'Criar peças de alto impacto visual para as parcerias estratégicas da Hellmann’s, destacando sabor, ocasiões de consumo e co-branding.',
        en: 'Create high-impact visuals for Hellmann’s strategic partnerships highlighting flavor, consumption occasions, and co-branding.',
      },
      roleAndDirection: {
        pt: 'Direção de Arte e desenvolvimento de key visuals promocionais.',
        en: 'Art Direction and promotional key visual development.',
      },
      creationAndExecution: {
        pt: 'Direção fotográfica de alimentos, composição tipográfica e adaptação para ecossistema digital e PDV.',
        en: 'Food photography direction, typographic composition, and digital/POS ecosystem adaptation.',
      },
      deliveryAndImpact: {
        pt: 'Peças de campanha com forte apelo visual e consistência com os ativos globais da Unilever.',
        en: 'Campaign assets delivering high visual appeal and consistency with Unilever global brand equity.',
      },
    },
    gallery: [
      {
        id: 'hm-1',
        type: 'image',
        url: 'https://assets.portfoliodanilo.com/portfolio-media/hellmann-s/hellmanns-parcerias/assets-do-projeto/cover-16x9/thumb-hellmanns-16-9.d08e71a295035fae.webp',
        aspectRatio: '16:9',
      },
    ],
  },
  {
    id: 'proj-15-tcotton',
    slug: 'tcotton',
    title: {
      pt: 'TCotton — Reposicionamento de Marca, Campanhas & Digital',
      en: 'TCotton — Brand Repositioning, Campaigns & Digital',
    },
    subtitle: {
      pt: 'Evolução de identidade visual, direção de campanhas e presença digital para indústria têxtil e moda.',
      en: 'Visual identity evolution, campaign direction, and digital presence for the textile and fashion industry.',
    },
    client: 'TCotton',
    year: 2024,
    category: 'branding-packings',
    categoryLabel: {
      pt: 'BRANDING & PACKINGS',
      en: 'BRANDING & PACKINGS',
    },
    tags: ['Branding & Packings', 'Moda', 'Identidade Visual', 'Digital'],
    featuredOnHome: false,
    featuredOnPortfolio: false,
    coverLandscapeUrl:
      'https://assets.portfoliodanilo.com/portfolio-media/tcotton/tcotton/assets-do-projeto/cover-16x9/thumb-tcotton-16-9.9f1a032aa68f32ea.webp',
    coverSquareUrl:
      'https://assets.portfoliodanilo.com/portfolio-media/tcotton/tcotton/assets-do-projeto/cover-1x1/thumb-tcotton-1-1.8e66892a4c5d6807.webp',
    coverMediaType: 'image',
    narrative: {
      challenge: {
        pt: 'Elevar a percepção de marca da TCotton através de uma direção visual contemporânea que unificasse catálogos, campanhas e presença digital.',
        en: 'Elevate TCotton’s brand perception through contemporary visual direction unifying catalogs, campaigns, and digital presence.',
      },
      roleAndDirection: {
        pt: 'Direção Criativa, evolução de identidade visual e sistema editorial de campanha.',
        en: 'Creative Direction, visual identity evolution, and campaign editorial system.',
      },
      creationAndExecution: {
        pt: 'Direção de fotografia, design de lookbooks, enxoval digital e padronização tipográfica e cromática.',
        en: 'Photography direction, lookbook design, digital toolkit, and typographic/color standardization.',
      },
      deliveryAndImpact: {
        pt: 'Reposicionamento visual completo que modernizou a comunicação comercial e institucional da marca.',
        en: 'Complete visual repositioning modernizing the brand’s commercial and institutional communication.',
      },
    },
    gallery: [
      {
        id: 'tc-1',
        type: 'image',
        url: 'https://assets.portfoliodanilo.com/site-assets/landing-pages/tcotton/master-v3-hero-ece3a00a-7f23-40ca-8233-b1666c832d47.png',
        aspectRatio: '16:9',
      },
    ],
  },
].map((item) => ProjectSchema.parse(item));

export function getAllProjects(): readonly ProjectRecord[] {
  return PORTFOLIO_PROJECTS;
}

export function getProjectBySlug(slug: string): ProjectRecord | undefined {
  return PORTFOLIO_PROJECTS.find((p) => p.slug === slug);
}

export function getProjectsByCategory(
  category: PortfolioCategory | 'all'
): readonly ProjectRecord[] {
  if (category === 'all') return PORTFOLIO_PROJECTS;
  return PORTFOLIO_PROJECTS.filter((p) => p.category === category);
}

export function getHomeFeaturedProjects(): ProjectRecord[] {
  return PORTFOLIO_PROJECTS.filter((p) => p.featuredOnHome);
}

export function getPortfolioFeaturedProjects(): ProjectRecord[] {
  return PORTFOLIO_PROJECTS.filter((p) => p.featuredOnPortfolio);
}

export function getNextAndRelatedProjects(
  currentSlug: string,
  limit = 3
): ProjectRecord[] {
  const currentIndex = PORTFOLIO_PROJECTS.findIndex(
    (p) => p.slug === currentSlug
  );
  if (currentIndex === -1) return PORTFOLIO_PROJECTS.slice(0, limit);

  const results: ProjectRecord[] = [];
  for (let i = 1; i <= limit; i++) {
    const idx = (currentIndex + i) % PORTFOLIO_PROJECTS.length;
    const candidate = PORTFOLIO_PROJECTS[idx];
    if (candidate && candidate.slug !== currentSlug) {
      results.push(candidate);
    }
  }
  return results;
}

/**
 * Deterministic Fisher-Yates shuffle given a numeric seed so client-side
 * randomization of the 3-5 featured projects never causes SSR hydration errors.
 */
export function shuffleProjectsWithSeed<T>(items: readonly T[], seed: number): T[] {
  const copy = [...items];
  let currentSeed = seed || 1;
  for (let i = copy.length - 1; i > 0; i--) {
    currentSeed = (currentSeed * 1664525 + 1013904223) % 4294967296;
    const j = Math.floor((currentSeed / 4294967296) * (i + 1));
    const temp = copy[i];
    const swap = copy[j];
    if (temp !== undefined && swap !== undefined) {
      copy[i] = swap;
      copy[j] = temp;
    }
  }
  return copy;
}
