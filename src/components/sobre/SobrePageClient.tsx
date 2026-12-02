'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Download,
} from 'lucide-react';
import { useLocale } from '@/providers/LocaleProvider';
import {
  COMPETENCY_PILLARS,
  OWNER_CONTACT,
} from '@/lib/data/profile';
import { getAllProjects } from '@/lib/data/projects';
import { SiteClosure } from '@/components/layout/SiteClosure';
import { SobreScrollytellingStage } from './SobreScrollytellingStage';

/**
 * SOBRE (/sobre) Full Experience (Blueprint Single-Take + Discovery Blocks C4-C5):
 * - Hero + About/Origem unified into a 6-moment single-take scroll-scrubbed stage
 * - C4: All 7 competency pillars preserved with primary vs. complementary visual hierarchy
 * - C5: Curriculum (CV) download link placed at the end of the 7 competency pillars
 * - A1: Cinematographic, immersive Portfolio Showcase replacing static grid
 */
export function SobrePageClient() {
  const { locale, t } = useLocale();
  const [activeShowcaseIdx, setActiveShowcaseIdx] = useState(0);

  const projects = getAllProjects();
  const primaryPillars = COMPETENCY_PILLARS.filter((p) => p.tier === 'primary');
  const complementaryPillars = COMPETENCY_PILLARS.filter(
    (p) => p.tier === 'complementary'
  );

  const currentShowcaseProject =
    projects[activeShowcaseIdx] ?? projects[0];

  return (
    <div className="w-full bg-[#040013] text-[#fcffff]">
      {/* 1 & 2. UNIFIED SINGLE-TAKE SCROLLYTELLING HERO + ABOUT/ORIGEM (6 Moments · 0%–100%) */}
      <SobreScrollytellingStage />

      {/* 3. `o-que-eu-faco` — 7 Competency Pillars with Visual Hierarchy + CV Download at End (Block C4 & C5) */}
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
