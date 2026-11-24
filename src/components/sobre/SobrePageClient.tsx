'use client';

import React, { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Download,
  Sparkles,
} from 'lucide-react';
import { useLocale } from '@/providers/LocaleProvider';
import {
  COMPETENCY_PILLARS,
  EDITORIAL_ORIGIN_CHAPTERS,
  OWNER_CONTACT,
  R2_MEDIA_ASSETS,
} from '@/lib/data/profile';
import { getAllProjects } from '@/lib/data/projects';
import { SiteClosure } from '@/components/layout/SiteClosure';

/**
 * SOBRE (/sobre) Full Experience (Discovery Blocks A1 & C1-C5):
 * - C1: Personal, authorial editorial narrative
 * - C2: Atmospheric Ghost-lit editorial portrait
 * - C3: Canonical tenure "mais de 12 anos de estrada"
 * - A1: Scroll-reactive 3D Ghost/glow bridging `about-origin` and `o-que-eu-faco`
 * - C4: All 7 competency pillars preserved with redesigned primary vs. complementary visual hierarchy
 * - C5: Curriculum (CV) download link placed at the end of the 7 competency pillars
 * - A1: Cinematographic, immersive Portfolio Showcase replacing static grid
 */
export function SobrePageClient() {
  const { locale, t } = useLocale();
  const bridgeZoneRef = useRef<HTMLDivElement | null>(null);
  const [scrollBridgeProgress, setScrollBridgeProgress] = useState(0.25);
  const [activeShowcaseIdx, setActiveShowcaseIdx] = useState(0);

  const projects = getAllProjects();
  const primaryPillars = COMPETENCY_PILLARS.filter((p) => p.tier === 'primary');
  const complementaryPillars = COMPETENCY_PILLARS.filter(
    (p) => p.tier === 'complementary'
  );

  // Track user scroll across `about-origin` -> `o-que-eu-faco` so the 3D Ghost/glow follows the narrative transition
  useEffect(() => {
    const handleScroll = () => {
      const el = bridgeZoneRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const viewportHeight = window.innerHeight || 900;
      const totalTravel = rect.height + viewportHeight;
      const traveled = viewportHeight - rect.top;
      const progress = Math.max(0, Math.min(1, traveled / totalTravel));
      setScrollBridgeProgress(Math.round(progress * 1000) / 1000);
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const currentShowcaseProject =
    projects[activeShowcaseIdx] ?? projects[0];

  return (
    <div className="w-full bg-[#040013] text-[#fcffff]">
      {/* 1. EDITORIAL HERO & ATMOSPHERIC GHOST PORTRAIT (Block C1, C2, C3) */}
      <section
        aria-labelledby="sobre-hero-heading"
        className="relative min-h-[90vh] w-full overflow-hidden pt-32 pb-20 border-b border-white/10"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_72%_35%,rgba(0,72,255,0.28)_0%,rgba(8,3,31,0.8)_52%,rgba(4,0,19,1)_90%)]"
        />

        <div className="std-grid relative items-center">
          {/* Left: Personal Editorial Manifesto */}
          <div className="col-span-4 md:col-span-8 lg:col-span-7 space-y-6">
            <p className="text-micro-mono text-[#4fe6ff]">
              {t.sobre.heroEyebrow}
            </p>
            <h1 id="sobre-hero-heading" className="text-display text-white">
              {t.sobre.heroTitle}{' '}
              <span className="text-[#0048ff] block mt-2">
                {t.sobre.heroManifesto}
              </span>
            </h1>
            <p className="text-body-editorial text-[#e2e6f0] max-w-2xl">
              {t.sobre.heroLead}
            </p>

            {/* Key Authority Proof Badges (12+ Anos Canonical) */}
            <div className="grid grid-cols-3 gap-4 pt-6 max-w-xl">
              <div className="rounded-2xl bg-white/[0.04] border border-white/10 p-4">
                <span className="block text-2xl md:text-3xl font-extrabold text-white">
                  12+ anos
                </span>
                <span className="text-xs font-mono uppercase tracking-wider text-[#b4b8c5]">
                  {locale === 'pt'
                    ? 'de estrada & liderança'
                    : 'of creative leadership'}
                </span>
              </div>
              <div className="rounded-2xl bg-white/[0.04] border border-white/10 p-4">
                <span className="block text-2xl md:text-3xl font-extrabold text-[#4fe6ff]">
                  +14 marcas
                </span>
                <span className="text-xs font-mono uppercase tracking-wider text-[#b4b8c5]">
                  {locale === 'pt' ? 'líderes atendidas' : 'leading brands'}
                </span>
              </div>
              <div className="rounded-2xl bg-white/[0.04] border border-white/10 p-4">
                <span className="block text-2xl md:text-3xl font-extrabold text-white">
                  360° & IA
                </span>
                <span className="text-xs font-mono uppercase tracking-wider text-[#b4b8c5]">
                  {locale === 'pt'
                    ? 'estratégia à execução'
                    : 'strategy to craft'}
                </span>
              </div>
            </div>
          </div>

          {/* Right: Atmospheric Editorial Portrait (Block C2 — Ghost-lit aesthetic) */}
          <div className="col-span-4 md:col-span-8 lg:col-span-5">
            <div className="relative mx-auto max-w-md overflow-hidden rounded-3xl border border-[#0048ff]/50 bg-[#08031f] shadow-2xl shadow-[#0048ff]/25">
              <div className="aspect-[4/5] w-full relative overflow-hidden">
                <img
                  src={R2_MEDIA_ASSETS.aboutEditorialPortrait}
                  alt="Danilo Novais — Diretor de Criação"
                  className="h-full w-full object-cover contrast-125 brightness-95"
                />
                {/* Dramatic Ghost Lighting Grading */}
                <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_30%_25%,rgba(79,230,255,0.22)_0%,rgba(0,72,255,0.32)_48%,rgba(4,0,19,0.92)_100%)] mix-blend-screen" />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#040013] via-transparent to-[#040013]/30" />
              </div>
              <div className="p-5 bg-[#040013]/95 border-t border-white/10 flex items-center justify-between">
                <div>
                  <p className="text-xs font-mono uppercase tracking-wider text-[#4fe6ff]">
                    DANILO NOVAIS VILELA
                  </p>
                  <p className="text-sm text-[#e2e6f0] font-medium">
                    Creative Director • Brand, Motion & AI
                  </p>
                </div>
                <span className="h-2.5 w-2.5 rounded-full bg-[#4fe6ff] shadow-[0_0_12px_#4fe6ff]" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2 & 3. SCROLL-REACTIVE 3D GHOST BRIDGE ZONE: `about-origin` <-> `o-que-eu-faco` (Block A1) */}
      <div ref={bridgeZoneRef} className="relative overflow-hidden">
        {/* Scroll-Reactive 3D Ghost & Spectral Glow Spine Following User Scroll */}
        <div
          aria-hidden="true"
          style={{
            transform: `translate3d(${Math.sin(scrollBridgeProgress * Math.PI * 2) * 140}px, ${scrollBridgeProgress * 100}%, 0)`,
          }}
          className="pointer-events-none fixed top-24 right-8 md:right-16 z-20 transition-transform duration-150 ease-out"
        >
          <div className="relative h-32 w-32 md:h-44 md:w-44 flex items-center justify-center">
            <div className="absolute inset-0 rounded-full bg-[radial-gradient(circle,rgba(79,230,255,0.45)_0%,rgba(0,72,255,0.35)_52%,transparent_75%)] blur-xl" />
            <svg
              viewBox="0 0 120 140"
              className="relative h-20 w-20 md:h-28 md:w-28 drop-shadow-[0_0_24px_rgba(79,230,255,0.9)] opacity-85"
            >
              <path
                d="M60 12 C34 12 20 34 20 64 L20 118 C20 124 27 125 32 119 C37 113 43 113 48 120 C52 126 57 126 60 120 C63 114 68 114 72 120 C77 126 83 126 88 119 C93 113 100 124 100 118 L100 64 C100 34 86 12 60 12 Z"
                fill="#0048ff"
                fillOpacity="0.82"
                stroke="#4fe6ff"
                strokeWidth="1.5"
              />
              <circle cx="48" cy="58" r="4" fill="#040013" stroke="#4fe6ff" strokeWidth="1.5" />
              <circle cx="72" cy="58" r="4" fill="#040013" stroke="#4fe6ff" strokeWidth="1.5" />
            </svg>
          </div>
        </div>

        {/* SECTION 2A: `about-origin` — Personal Editorial Reading Experience (Block C1) */}
        <section
          id="about-origin"
          aria-labelledby="about-origin-heading"
          className="relative py-20 md:py-28 border-b border-white/10"
        >
          <div className="max-w-[1680px] mx-auto px-6 md:px-12 lg:px-16">
            <div className="max-w-3xl mb-16">
              <p className="text-micro-mono text-[#4fe6ff] mb-3">
                {t.sobre.originEyebrow}
              </p>
              <h2 id="about-origin-heading" className="text-h1 text-white">
                {t.sobre.originTitle}
              </h2>
            </div>

            <div className="space-y-16">
              {EDITORIAL_ORIGIN_CHAPTERS.map((chapter, idx) => (
                <article
                  key={chapter.id}
                  className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center"
                >
                  <div
                    className={`lg:col-span-6 space-y-4 ${
                      idx % 2 === 1 ? 'lg:order-2' : ''
                    }`}
                  >
                    <div className="inline-flex items-center gap-3">
                      <span className="text-xs font-mono px-3 py-1 rounded-full bg-[#0048ff] text-white">
                        {chapter.index}
                      </span>
                      <span className="text-micro-mono text-[#4fe6ff]">
                        {chapter.eyebrow[locale]}
                      </span>
                    </div>
                    <h3 className="text-h2 text-white font-bold">
                      {chapter.title[locale]}
                    </h3>
                    <p className="text-body-editorial text-[#e2e6f0]">
                      {chapter.body[locale]}
                    </p>
                  </div>

                  <div
                    className={`lg:col-span-6 ${
                      idx % 2 === 1 ? 'lg:order-1' : ''
                    }`}
                  >
                    <div className="overflow-hidden rounded-3xl border border-white/10 bg-[#0b0d3a] aspect-video">
                      <img
                        src={chapter.imageUrl}
                        alt={chapter.title[locale]}
                        loading="lazy"
                        className="h-full w-full object-cover"
                      />
                    </div>
                  </div>
                </article>
              ))}
            </div>

            {/* Interactive Narrative Connector Indicator */}
            <div className="mt-16 rounded-2xl border border-[#4fe6ff]/30 bg-gradient-to-r from-[#0048ff]/20 via-[#4fe6ff]/10 to-transparent p-6 flex items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                <Sparkles className="h-5 w-5 text-[#4fe6ff] shrink-0" />
                <span className="text-sm font-mono text-[#e2e6f0]">
                  {t.sobre.ghostBridgeLabel}
                </span>
              </div>
              <span className="text-xs font-mono text-[#4fe6ff]">
                {Math.round(scrollBridgeProgress * 100)}%
              </span>
            </div>
          </div>
        </section>

        {/* SECTION 2B: `o-que-eu-faco` — 7 Competency Pillars with Visual Hierarchy + CV Download at End (Block C4 & C5) */}
        <section
          id="o-que-eu-faco"
          aria-labelledby="what-i-do-heading"
          className="relative py-20 md:py-28 border-b border-white/10"
        >
          <div className="max-w-[1680px] mx-auto px-6 md:px-12 lg:px-16">
            <div className="max-w-3xl mb-14">
              <p className="text-micro-mono text-[#4fe6ff] mb-3">
                {t.sobre.whatIDoEyebrow}
              </p>
              <h2 id="what-i-do-heading" className="text-h1 text-white">
                {t.sobre.whatIDoTitle}
              </h2>
              <p className="text-body-editorial text-[#b4b8c5] mt-3">
                {t.sobre.whatIDoSubtitle}
              </p>
            </div>

            {/* TIER 1: 3 Core Executive Specialties (High Visual Weight) */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
              {primaryPillars.map((pillar) => (
                <article
                  key={pillar.id}
                  className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-[#0048ff] to-[#0b0d3a] border border-[#4fe6ff]/50 p-8 shadow-xl shadow-[#0048ff]/20 flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-6">
                      <span className="text-3xl font-black font-mono text-[#4fe6ff]">
                        {pillar.number}
                      </span>
                      <span className="rounded-full bg-[#040013]/70 border border-[#4fe6ff]/40 px-3 py-1 text-[11px] font-mono uppercase tracking-wider text-[#4fe6ff]">
                        {t.sobre.tierPrimaryBadge}
                      </span>
                    </div>
                    <h3 className="text-h2 font-extrabold text-white mb-2">
                      {pillar.keyword[locale]}
                    </h3>
                    <p className="text-base font-medium text-[#e2e6f0]">
                      {pillar.description[locale]}
                    </p>
                  </div>
                  <p className="mt-6 pt-4 border-t border-white/15 text-sm text-[#e2e6f0]/90">
                    {pillar.detail[locale]}
                  </p>
                </article>
              ))}
            </div>

            {/* TIER 2: 4 Complementary Execution & Strategy Pillars (Balanced Visual Weight) */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
              {complementaryPillars.map((pillar) => (
                <article
                  key={pillar.id}
                  className="rounded-2xl bg-[#0b0d3a]/80 border border-white/10 hover:border-[#0048ff] p-6 transition-colors flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-4">
                      <span className="text-xl font-bold font-mono text-[#8705f2]">
                        {pillar.number}
                      </span>
                      <span className="text-[10px] font-mono uppercase tracking-wider text-[#b4b8c5]">
                        {t.sobre.tierComplementaryBadge}
                      </span>
                    </div>
                    <h3 className="text-lg font-bold text-[#4fe6ff] mb-1">
                      {pillar.keyword[locale]}
                    </h3>
                    <p className="text-sm text-white font-medium">
                      {pillar.description[locale]}
                    </p>
                  </div>
                  <p className="mt-4 pt-3 border-t border-white/10 text-xs text-[#b4b8c5]">
                    {pillar.detail[locale]}
                  </p>
                </article>
              ))}
            </div>

            {/* CURRICULUM DOWNLOAD AT THE END OF THE 7 PILLARS (Owner Block C5) */}
            <div className="mt-12 rounded-3xl bg-[#0b0d3a]/60 border border-[#4fe6ff]/30 p-8 flex flex-col md:flex-row items-center justify-between gap-6">
              <div>
                <p className="text-micro-mono text-[#4fe6ff] mb-1">
                  [CURRÍCULO EXECUTIVO • PDF]
                </p>
                <h3 className="text-h3 text-white font-bold">
                  {t.sobre.cvAfterPillarsTitle}
                </h3>
              </div>
              <a
                href={OWNER_CONTACT.cvPdfUrl}
                target="_blank"
                rel="noopener noreferrer"
                download
                className="inline-flex items-center gap-2.5 rounded-full bg-[#0048ff] hover:bg-[#2e85f2] text-white font-semibold px-8 py-4 text-sm transition-all shrink-0 shadow-lg shadow-[#0048ff]/25"
              >
                <Download className="h-4 w-4" />
                {t.sobre.cvAfterPillarsCta}
              </a>
            </div>
          </div>
        </section>
      </div>

      {/* 4. CINEMATOGRAPHIC PORTFOLIO SHOWCASE ON /SOBRE (Owner Block A1:
          "recriar a seção com uma animação mais imersiva e cinematográfica,
          menos grid estático, mais experiência de navegação visual") */}
      <section
        id="sobre-portfolio-showcase"
        aria-labelledby="sobre-showcase-heading"
        className="relative py-20 md:py-28 border-b border-white/10 overflow-hidden"
      >
        <div className="max-w-[1680px] mx-auto px-6 md:px-12 lg:px-16">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div>
              <p className="text-micro-mono text-[#4fe6ff] mb-2">
                {t.sobre.showcaseEyebrow}
              </p>
              <h2 id="sobre-showcase-heading" className="text-h1 text-white">
                {t.sobre.showcaseTitle}
              </h2>
            </div>

            {/* Cinematic Reel Controls */}
            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={() =>
                  setActiveShowcaseIdx((prev) =>
                    prev === 0 ? projects.length - 1 : prev - 1
                  )
                }
                aria-label="Projeto anterior"
                className="inline-flex items-center justify-center h-12 w-12 rounded-full border border-white/15 bg-white/[0.04] hover:border-[#4fe6ff] text-white transition-colors"
              >
                <ArrowLeft className="h-5 w-5" />
              </button>
              <span className="font-mono text-sm text-[#4fe6ff] px-2">
                {String(activeShowcaseIdx + 1).padStart(2, '0')} /{' '}
                {String(projects.length).padStart(2, '0')}
              </span>
              <button
                type="button"
                onClick={() =>
                  setActiveShowcaseIdx((prev) => (prev + 1) % projects.length)
                }
                aria-label="Próximo projeto"
                className="inline-flex items-center justify-center h-12 w-12 rounded-full border border-white/15 bg-white/[0.04] hover:border-[#4fe6ff] text-white transition-colors"
              >
                <ArrowRight className="h-5 w-5" />
              </button>
            </div>
          </div>

          {/* Widescreen Immersive Cinema Stage */}
          {currentShowcaseProject && (
            <div className="relative overflow-hidden rounded-3xl border border-[#0048ff]/50 bg-[#08031f] shadow-2xl">
              <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch">
                <div className="lg:col-span-8 relative aspect-video lg:aspect-auto min-h-[360px] md:min-h-[480px] overflow-hidden">
                  <img
                    key={currentShowcaseProject.id}
                    src={currentShowcaseProject.coverLandscapeUrl}
                    alt={currentShowcaseProject.title[locale]}
                    className="h-full w-full object-cover transition-all duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-r from-transparent via-transparent to-[#08031f] hidden lg:block" />
                </div>

                <div className="lg:col-span-4 p-8 md:p-10 flex flex-col justify-between bg-[#08031f]">
                  <div className="space-y-4">
                    <span className="inline-block rounded-full bg-[#0048ff] px-3.5 py-1 text-xs font-mono uppercase tracking-wider text-white">
                      {currentShowcaseProject.categoryLabel[locale]}
                    </span>
                    <p className="text-xs font-mono uppercase tracking-wider text-[#4fe6ff]">
                      {currentShowcaseProject.client} •{' '}
                      {currentShowcaseProject.year}
                    </p>
                    <h3 className="text-h2 font-bold text-white">
                      {currentShowcaseProject.title[locale]}
                    </h3>
                    <p className="text-body text-[#b4b8c5]">
                      {currentShowcaseProject.subtitle[locale]}
                    </p>
                  </div>

                  <div className="pt-8 mt-8 border-t border-white/10 flex flex-col gap-3">
                    <Link
                      href={`/projects/${currentShowcaseProject.slug}`}
                      className="inline-flex items-center justify-between rounded-full bg-[#0048ff] hover:bg-[#8705f2] text-white font-semibold px-6 py-3.5 text-sm transition-colors"
                    >
                      <span>{t.portfolio.viewCase}</span>
                      <ArrowUpRight className="h-4 w-4" />
                    </Link>
                    <Link
                      href="/portfolio"
                      className="text-center text-xs font-mono uppercase tracking-wider text-[#b4b8c5] hover:text-[#4fe6ff] py-2"
                    >
                      Ver todos os 15 cases no Portfólio →
                    </Link>
                  </div>
                </div>
              </div>

              {/* Interactive Filmstrip Navigation Ribbon */}
              <div className="flex items-center gap-3 overflow-x-auto p-4 bg-[#040013]/90 border-t border-white/10">
                {projects.map((item, idx) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setActiveShowcaseIdx(idx)}
                    className={`group relative h-16 w-28 rounded-xl overflow-hidden shrink-0 border transition-all ${
                      idx === activeShowcaseIdx
                        ? 'border-[#4fe6ff] scale-105 ring-2 ring-[#4fe6ff]/40'
                        : 'border-white/15 opacity-55 hover:opacity-90'
                    }`}
                  >
                    <img
                      src={item.coverLandscapeUrl}
                      alt={item.title[locale]}
                      loading="lazy"
                      className="h-full w-full object-cover"
                    />
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>
      </section>

      {/* 5. CLOSING STATEMENT ("Hoje sou Diretor de Criação, com mais de 12 anos de estrada.") */}
      <section
        id="o-que-me-move"
        className="py-20 md:py-28 text-center max-w-4xl mx-auto px-6"
      >
        <p className="text-micro-mono text-[#4fe6ff] mb-3">
          ISSO É GHOST DESIGN
        </p>
        <h2 className="text-h1 text-white font-extrabold mb-6">
          {t.sobre.closingTitle}
        </h2>
        <p className="text-body-editorial text-[#e2e6f0] max-w-2xl mx-auto">
          {t.sobre.closingBody}
        </p>
      </section>

      {/* 6. UNIFIED SITE CLOSURE (Blue Brand Strip + Dark Contact + Dark Footer) */}
      <SiteClosure showBrandStrip={true} showContactSection={true} />
    </div>
  );
}
