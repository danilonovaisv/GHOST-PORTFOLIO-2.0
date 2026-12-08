export type Locale = 'pt' | 'en';

export type PortfolioCategoryId =
  | 'all'
  | 'campanhas'
  | 'branding-packings'
  | 'videos-motions'
  | 'inteligencia-artificial'
  | 'websites-tech';

export interface CategoryFilterDefinition {
  id: PortfolioCategoryId;
  label: {
    pt: string;
    en: string;
  };
}

/**
 * 6 Canonical Filters Confirmed by Owner in Discovery Block D1
 */
export const PORTFOLIO_CATEGORIES: readonly CategoryFilterDefinition[] = [
  {
    id: 'all',
    label: {
      pt: 'TODOS OS CASES',
      en: 'ALL CASES',
    },
  },
  {
    id: 'campanhas',
    label: {
      pt: 'CAMPANHAS',
      en: 'CAMPAIGNS',
    },
  },
  {
    id: 'branding-packings',
    label: {
      pt: 'BRANDING & PACKINGS',
      en: 'BRANDING & PACKINGS',
    },
  },
  {
    id: 'videos-motions',
    label: {
      pt: 'VIDEOS & MOTIONS',
      en: 'VIDEOS & MOTIONS',
    },
  },
  {
    id: 'inteligencia-artificial',
    label: {
      pt: 'INTELIGÊNCIA ARTIFICIAL',
      en: 'ARTIFICIAL INTELLIGENCE',
    },
  },
  {
    id: 'websites-tech',
    label: {
      pt: 'WEBSITES & TECH',
      en: 'WEBSITES & TECH',
    },
  },
] as const;

export const I18N_DICTIONARY = {
  pt: {
    nav: {
      home: 'home',
      sobre: 'sobre',
      portfolio: 'portfólio',
      contato: 'contato',
      cvDownload: 'baixar currículo',
      switchLabel: 'Alternar idioma para Inglês',
    },
    hero: {
      eyebrow: '[DIREÇÃO CRIATIVA • ESTRATÉGIA • CREATIVE TECH]',
      line1: 'Você não vê o design.',
      line2: 'Mas ele vê você.',
      narrativeLead:
        'Diretor de Criação com mais de 12 anos de estrada liderando campanhas, branding, motion, inteligência artificial e experiências digitais para grandes marcas.',
      cta: 'entrar na experiência →',
      ctaProjects: 'ver projetos em destaque',
      srGhostDescription:
        'Fantasma 3D luminoso centralizado sobre a frase Você não vê o design, que se move conforme o cursor do mouse ou toque na tela para revelar o texto.',
    },
    home: {
      manifestoTitle: 'Showreel & Manifesto Visual',
      manifestoSubtitle: 'Estratégia • Direção Criativa • Motion • IA',
      media: {
        play: 'Reproduzir vídeo',
        pause: 'Pausar vídeo',
        retry: 'Tentar reproduzir novamente',
        mute: 'Silenciar áudio',
        unmute: 'Ativar áudio',
        error: 'Não foi possível carregar o vídeo.',
      },
      showcaseEyebrow: '[o que construímos com intenção]',
      showcaseTitleWhite: 'portfólio',
      showcaseTitleBlue: 'showcase',
      showcaseCta: 'vamos trabalhar juntos →',
      featuredEyebrow: '[DESTAQUES CURADOS • ORDEM DINÂMICA]',
      featuredTitle: 'Projetos em Destaque',
      featuredCtaHeadline: 'Gostou do que viu?',
      featuredCtaButton: 'explorar todos os cases →',
      impactVideoEyebrow: '[SEGUNDA DOBRA • IMPACTO VISUAL]',
      impactVideoTitle: 'Execução em Escala & Direção Visual',
      impactVideoSubtitle:
        'Da concepção estratégica à entrega final em campanhas, filmes, sistemas visuais e experiências interativas.',
      shaderEyebrow: '[ATMOSFERA GHOST • CREATIVE TECHNOLOGY]',
      shaderTitle: 'Tecnologia que amplifica método, nunca substitui visão.',
    },
    brands: {
      title: 'marcas com as quais já trabalhei',
    },
    contact: {
      eyebrow: '[CONVERSÃO & CONTATO DIRETO]',
      title: 'contato',
      subtitle: 'Tem um desafio, projeto ou quer trabalhar junto?',
      emailLabel: 'E-mail Oficial',
      phoneLabel: 'Telefone & WhatsApp',
      whatsappCta: 'Chamar no WhatsApp →',
      cvCta: 'Baixar Currículo (PDF)',
      formName: 'Seu nome',
      formEmail: 'Seu e-mail corporativo',
      formPhone: 'Telefone / WhatsApp (opcional)',
      formMessage: 'Conte sobre o projeto, desafio ou oportunidade...',
      formSubmit: 'Enviar Mensagem →',
      formSuccess: 'Mensagem registrada com sucesso. Retornarei em breve.',
    },
    footer: {
      copyright: '© 2026 DANILO NOVAIS VILELA. Todos os direitos reservados.',
      privacy: 'Privacidade',
      cvDownload: 'Baixar Currículo',
      adminLink: 'Admin',
    },
    sobre: {
      heroEyebrow: '[PERFIL EDITORIAL & TRAJETÓRIA]',
      heroTitle: 'Sou Danilo Novais.',
      heroManifesto: 'Você não vê tudo o que eu faço. Mas sente quando funciona.',
      heroLead:
        'Hoje sou Diretor de Criação, com mais de 12 anos de estrada construindo marcas, campanhas e experiências onde estratégia, direção de arte e tecnologia caminham juntas.',
      originEyebrow: '[DE ONDE VIM • NARRATIVA PESSOAL]',
      originTitle: 'Antes do cargo, a obsessão pelo que permanece.',
      ghostBridgeLabel:
        'A linha invisível que conecta minha origem ao que construo hoje →',
      whatIDoEyebrow: '[O QUE EU FAÇO • 7 PILARES DE COMPETÊNCIA]',
      whatIDoTitle: 'Do insight ao impacto. Mesmo quando você não percebe.',
      whatIDoSubtitle:
        'Hierarquia executiva combinando liderança criativa central e especialidades complementares de execução.',
      tierPrimaryBadge: 'ESPECIALIDADE CENTRAL',
      tierComplementaryBadge: 'PILAR COMPLEMENTAR',
      cvAfterPillarsTitle: 'Quer ver a trajetória executiva completa em detalhe?',
      cvAfterPillarsCta: 'Baixar Currículo Completo (PDF) →',
      showcaseEyebrow: '[PORTFÓLIO SHOWCASE • NAVEGAÇÃO CINEMATOGRÁFICA]',
      showcaseTitle: 'Diversidade, escala e rigor em cada entrega.',
      closingTitle: 'Hoje sou Diretor de Criação, com mais de 12 anos de estrada.',
      closingBody:
        'Já liderei marcas, agências, eventos e criei experiências para todos os canais. Agora, quero criar algo que permaneça — com você.',
    },
    portfolio: {
      eyebrow: '[SHOWCASE MULTIDISCIPLINAR]',
      title: 'Portfólio & Cases',
      subtitle:
        'Diversidade, tipos e qualidade de projetos executados ao longo de mais de 12 anos de carreira.',
      featuredBadge: 'DESTAQUE',
      emptyCategory: 'Nenhum projeto encontrado neste filtro.',
      viewCase: 'Ver case completo →',
    },
    caseStudy: {
      backToPortfolio: '← voltar ao portfólio',
      stageChallenge: '01. Contexto & Desafio',
      stageRole: '02. Papel & Direção Criativa',
      stageExecution: '03. Criação & Execução',
      stageDelivery: '04. Entrega & Impacto',
      nextCasesEyebrow: '[CONTINUAR EXPLORANDO]',
      nextCasesTitle: 'Próximo Case & Projetos Relacionados',
    },
  },
  en: {
    nav: {
      home: 'home',
      sobre: 'about',
      portfolio: 'portfolio',
      contato: 'contact',
      cvDownload: 'download cv',
      switchLabel: 'Switch language to Portuguese',
    },
    hero: {
      eyebrow: '[CREATIVE DIRECTION • STRATEGY • CREATIVE TECH]',
      line1: 'Você não vê o design.',
      line2: 'Mas ele vê você.',
      narrativeLead:
        'Creative Director with over 12 years of experience leading campaigns, branding, motion, artificial intelligence, and digital experiences for major brands.',
      cta: 'step inside →',
      ctaProjects: 'view featured projects',
      srGhostDescription:
        'Luminescent 3D Ghost centered over the headline that follows your cursor or touch movement to reveal the text.',
    },
    home: {
      manifestoTitle: 'Showreel & Visual Manifesto',
      manifestoSubtitle: 'Strategy • Creative Direction • Motion • AI',
      media: {
        play: 'Play video',
        pause: 'Pause video',
        retry: 'Retry playback',
        mute: 'Mute audio',
        unmute: 'Unmute audio',
        error: 'The video could not be loaded.',
      },
      showcaseEyebrow: '[what we build with intention]',
      showcaseTitleWhite: 'portfolio',
      showcaseTitleBlue: 'showcase',
      showcaseCta: "let's work together →",
      featuredEyebrow: '[CURATED HIGHLIGHTS • DYNAMIC ORDER]',
      featuredTitle: 'Featured Projects',
      featuredCtaHeadline: 'Like what you see?',
      featuredCtaButton: 'explore all case studies →',
      impactVideoEyebrow: '[SECOND FOLD • VISUAL IMPACT]',
      impactVideoTitle: 'Execution at Scale & Visual Direction',
      impactVideoSubtitle:
        'From strategic conception to final craft across campaigns, films, visual systems, and interactive experiences.',
      shaderEyebrow: '[GHOST ATMOSPHERE • CREATIVE TECHNOLOGY]',
      shaderTitle: 'Technology amplifies method, never replaces vision.',
    },
    brands: {
      title: 'brands I have worked with',
    },
    contact: {
      eyebrow: '[CONVERSION & DIRECT CONTACT]',
      title: 'contact',
      subtitle: 'Have a challenge, project, or want to work together?',
      emailLabel: 'Official Email',
      phoneLabel: 'Phone & WhatsApp',
      whatsappCta: 'Chat on WhatsApp →',
      cvCta: 'Download Resume / CV (PDF)',
      formName: 'Your name',
      formEmail: 'Your business email',
      formPhone: 'Phone / WhatsApp (optional)',
      formMessage: 'Tell me about the project, challenge, or opportunity...',
      formSubmit: 'Send Message →',
      formSuccess: 'Message received. I will get back to you shortly.',
    },
    footer: {
      copyright: '© 2026 DANILO NOVAIS VILELA. All rights reserved.',
      privacy: 'Privacy',
      cvDownload: 'Download CV',
      adminLink: 'Admin',
    },
    sobre: {
      heroEyebrow: '[EDITORIAL PROFILE & JOURNEY]',
      heroTitle: 'I am Danilo Novais.',
      heroManifesto: 'You do not see everything I do. But you feel when it works.',
      heroLead:
        'Today I am a Creative Director with over 12 years on the road building brands, campaigns, and experiences where strategy, art direction, and technology move together.',
      originEyebrow: '[WHERE I COME FROM • PERSONAL NARRATIVE]',
      originTitle: 'Before the title, the obsession with what endures.',
      ghostBridgeLabel:
        'The invisible line connecting my origin to what I build today →',
      whatIDoEyebrow: '[WHAT I DO • 7 COMPETENCY PILLARS]',
      whatIDoTitle: 'From insight to impact. Even when you do not notice.',
      whatIDoSubtitle:
        'Executive hierarchy combining core creative leadership and complementary execution specialties.',
      tierPrimaryBadge: 'CORE SPECIALTY',
      tierComplementaryBadge: 'COMPLEMENTARY PILLAR',
      cvAfterPillarsTitle: 'Want to review the full executive trajectory in detail?',
      cvAfterPillarsCta: 'Download Full Resume / CV (PDF) →',
      showcaseEyebrow: '[PORTFOLIO SHOWCASE • CINEMATIC NAVIGATION]',
      showcaseTitle: 'Diversity, scale, and craft in every delivery.',
      closingTitle: 'Today I am a Creative Director, with over 12 years on the road.',
      closingBody:
        'I have led brands, agencies, events, and built experiences across every channel. Now I want to build something that endures — with you.',
    },
    portfolio: {
      eyebrow: '[MULTIDISCIPLINARY SHOWCASE]',
      title: 'Portfolio & Case Studies',
      subtitle:
        'Diversity, breadth, and execution quality across more than 12 years of career.',
      featuredBadge: 'FEATURED',
      emptyCategory: 'No projects found in this filter.',
      viewCase: 'View full case study →',
    },
    caseStudy: {
      backToPortfolio: '← back to portfolio',
      stageChallenge: '01. Context & Challenge',
      stageRole: '02. Role & Creative Direction',
      stageExecution: '03. Creation & Execution',
      stageDelivery: '04. Delivery & Impact',
      nextCasesEyebrow: '[KEEP EXPLORING]',
      nextCasesTitle: 'Next Case & Related Projects',
    },
  },
} as const;
