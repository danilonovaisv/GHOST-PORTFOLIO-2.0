export type DesktopSafeArea =
  | 'bottom-left-5'
  | 'middle-right-6'
  | 'top-right-6'
  | 'middle-left-5'
  | 'middle-left-6'
  | 'bottom-left-6';

export type MobileSafeArea = 'bottom' | 'top';

export interface ScrollytellingMoment {
  readonly id: string;
  readonly index: string;
  readonly start: number;
  readonly end: number;
  readonly eyebrow: {
    readonly pt: string;
    readonly en: string;
  };
  readonly headlinePrefix: {
    readonly pt: string;
    readonly en: string;
  };
  readonly headlineAccent: {
    readonly pt: string;
    readonly en: string;
  };
  readonly headlineSuffix?: {
    readonly pt: string;
    readonly en: string;
  };
  readonly microcopy: {
    readonly pt: string;
    readonly en: string;
  };
  readonly ctaLabel?: {
    readonly pt: string;
    readonly en: string;
  };
  readonly desktopSafeArea: DesktopSafeArea;
  readonly mobileSafeArea: MobileSafeArea;
  readonly keyframeFallback: string;
}

export const SOBRE_SCRUB_MEDIA = {
  desktopVideo: '/sobre-images/99-archive/video-sobre-scrub-desktop.mp4',
  mobileVideo: '/sobre-images/99-archive/video-sobre-scrub-mobile.mp4',
  poster: '/sobre-images/99-archive/video-sobre-poster.jpg',
} as const;

/**
 * Six-moment single-take narrative arc (0% -> 100%)
 * calibrated to public/sobre-images/sobre_scrollytelling_blueprint.md.
 */
export const SOBRE_SCROLLYTELLING_MOMENTS: readonly ScrollytellingMoment[] = [
  {
    id: 'presenca',
    index: '01',
    start: 0,
    end: 0.16,
    eyebrow: {
      pt: '01 // DIRETOR DE CRIAÇÃO · 12+ ANOS',
      en: '01 // CREATIVE DIRECTOR · 12+ YEARS',
    },
    headlinePrefix: {
      pt: 'Sou ',
      en: 'I am ',
    },
    headlineAccent: {
      pt: 'Danilo Novais.',
      en: 'Danilo Novais.',
    },
    microcopy: {
      pt: 'Liderança criativa em branding, campanhas, motion e inteligência artificial.',
      en: 'Creative leadership across branding, campaigns, motion, and artificial intelligence.',
    },
    desktopSafeArea: 'bottom-left-5',
    mobileSafeArea: 'bottom',
    keyframeFallback: '/sobre-images/02-keyframes/KF-01.png',
  },
  {
    id: 'manifesto-ghost',
    index: '02',
    start: 0.16,
    end: 0.33,
    eyebrow: {
      pt: '02 // FILOSOFIA GHOST',
      en: '02 // GHOST PHILOSOPHY',
    },
    headlinePrefix: {
      pt: 'Você ',
      en: "You don't ",
    },
    headlineAccent: {
      pt: 'não vê tudo',
      en: 'see everything',
    },
    headlineSuffix: {
      pt: ' o que eu faço. Mas sente quando funciona.',
      en: ' I do. Yet you feel it when it works.',
    },
    microcopy: {
      pt: 'Crio sistemas e experiências que observam, entendem e guiam com intenção, na medida exata.',
      en: 'I build systems and experiences that observe, understand, and guide with intention, in exact measure.',
    },
    desktopSafeArea: 'middle-right-6',
    mobileSafeArea: 'bottom',
    keyframeFallback: '/sobre-images/02-keyframes/KF-02.png',
  },
  {
    id: 'o-olhar',
    index: '03',
    start: 0.33,
    end: 0.5,
    eyebrow: {
      pt: '03 // ORIGEM · O QUE PERMANECE',
      en: '03 // ORIGIN · WHAT REMAINS',
    },
    headlinePrefix: {
      pt: 'Antes da técnica, ',
      en: 'Before craft, ',
    },
    headlineAccent: {
      pt: 'o olhar.',
      en: 'the eye.',
    },
    microcopy: {
      pt: 'Mais de 12 anos filtrando o ruído para reconhecer o que realmente fica na memória.',
      en: 'Over 12 years filtering out noise to recognize what truly stays in memory.',
    },
    desktopSafeArea: 'top-right-6',
    mobileSafeArea: 'top',
    keyframeFallback: '/sobre-images/02-keyframes/KF-03.png',
  },
  {
    id: 'traco-direcao',
    index: '04',
    start: 0.5,
    end: 0.67,
    eyebrow: {
      pt: '04 // ORIGEM · DO INSTINTO AO MÉTODO',
      en: '04 // ORIGIN · FROM INSTINCT TO METHOD',
    },
    headlinePrefix: {
      pt: 'Do rabisco no papel à ',
      en: 'From paper sketches to ',
    },
    headlineAccent: {
      pt: 'direção de grandes marcas.',
      en: 'leading major brands.',
    },
    microcopy: {
      pt: 'Agências, varejo e +14 líderes como Nestlé, Swift, Ambev, Unilever e Mercado Pago, protegendo a intenção do rascunho à entrega.',
      en: 'Agencies, retail, and 14+ leaders including Nestlé, Swift, Ambev, Unilever, and Mercado Pago, protecting intent from sketch to delivery.',
    },
    desktopSafeArea: 'middle-left-5',
    mobileSafeArea: 'top',
    keyframeFallback: '/sobre-images/02-keyframes/KF-04.png',
  },
  {
    id: 'invisivel',
    index: '05',
    start: 0.67,
    end: 0.84,
    eyebrow: {
      pt: '05 // ORIGEM · ARQUITETURA SILENCIOSA',
      en: '05 // ORIGIN · SILENT ARCHITECTURE',
    },
    headlinePrefix: {
      pt: 'Design não enfeita. ',
      en: 'Design does not decorate. ',
    },
    headlineAccent: {
      pt: 'Conduz.',
      en: 'It guides.',
    },
    microcopy: {
      pt: 'Vive no peso de uma tipografia, no ritmo de um corte e no silêncio do espaço negativo.',
      en: 'It lives in the weight of typography, the rhythm of a cut, and the silence of negative space.',
    },
    desktopSafeArea: 'middle-left-6',
    mobileSafeArea: 'bottom',
    keyframeFallback: '/sobre-images/02-keyframes/KF-05.png',
  },
  {
    id: 'expansao',
    index: '06',
    start: 0.84,
    end: 1.0,
    eyebrow: {
      pt: '06 // PRESENTE · ESTRATÉGIA & IA',
      en: '06 // PRESENT · STRATEGY & AI',
    },
    headlinePrefix: {
      pt: 'Tecnologia amplifica método. ',
      en: 'Technology amplifies method. ',
    },
    headlineAccent: {
      pt: 'Nunca substitui visão.',
      en: 'It never replaces vision.',
    },
    microcopy: {
      pt: 'Estratégia, direção de arte e IA generativa em convergência para construir marcas e experiências que permanecem.',
      en: 'Strategy, art direction, and generative AI converging to build brands and experiences that endure.',
    },
    ctaLabel: {
      pt: 'Explorar áreas de atuação',
      en: 'Explore areas of practice',
    },
    desktopSafeArea: 'bottom-left-6',
    mobileSafeArea: 'bottom',
    keyframeFallback: '/sobre-images/02-keyframes/KF-06.png',
  },
] as const;
