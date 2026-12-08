'use client';

import React, { useState, useEffect, useMemo } from 'react';
import { useSearchParams, useRouter } from 'next/navigation';
import { Sparkles, Shuffle } from 'lucide-react';
import {
  PORTFOLIO_CATEGORIES,
  type PortfolioCategoryId,
} from '@/config/i18n';
import { useLocale } from '@/providers/LocaleProvider';
import {
  getAllProjects,
  getPortfolioFeaturedProjects,
  shuffleProjectsWithSeed,
} from '@/lib/data/projects';
import { ProjectCardLink } from '@/components/portfolio/ProjectCardLink';
import { SiteClosure } from '@/components/layout/SiteClosure';
import type { ProjectRecord } from '@/lib/validation/content-schema';

/**
 * PORTFOLIO (/portfolio) Full Client Experience (Discovery Blocks D1 & D2):
 * - 6 PT-BR / EN Filter Tabs: TODOS OS CASES · CAMPANHAS · BRANDING & PACKINGS · VIDEOS & MOTIONS · INTELIGÊNCIA ARTIFICIAL · WEBSITES & TECH
 * - Visual highlight section for the 3-5 Admin-selected featured projects with randomized order
 * - All 15 projects tagged with their authentic category and rendered as semantic <a href="/projects/[slug]"> links
 * - Hover metadata on desktop + compact footer tag on mobile
 */
export function PortfolioPageClient() {
  const { locale, t } = useLocale();
  const searchParams = useSearchParams();
  const router = useRouter();

  const initialCategoryParam = searchParams?.get('category') as
    | PortfolioCategoryId
    | null;
  const isValidInitial = PORTFOLIO_CATEGORIES.some(
    (c) => c.id === initialCategoryParam
  );

  const [activeCategory, setActiveCategory] = useState<PortfolioCategoryId>(
    isValidInitial && initialCategoryParam ? initialCategoryParam : 'all'
  );
  const [prevInitialCategory, setPrevInitialCategory] =
    useState(initialCategoryParam);

  if (initialCategoryParam !== prevInitialCategory) {
    setPrevInitialCategory(initialCategoryParam);
    if (
      initialCategoryParam &&
      PORTFOLIO_CATEGORIES.some((c) => c.id === initialCategoryParam)
    ) {
      setActiveCategory(initialCategoryParam);
    }
  }

  const allProjects = getAllProjects();
  const baseFeatured = useMemo(() => getPortfolioFeaturedProjects(), []);
  const [randomizedFeatured, setRandomizedFeatured] =
    useState<ProjectRecord[]>(baseFeatured);

  useEffect(() => {
    const frameId = window.requestAnimationFrame(() => {
      const seed = Math.floor(Math.random() * 100000) + 1;
      setRandomizedFeatured(shuffleProjectsWithSeed(baseFeatured, seed));
    });
    return () => window.cancelAnimationFrame(frameId);
  }, [baseFeatured]);

  const handleSelectCategory = (catId: PortfolioCategoryId) => {
    setActiveCategory(catId);
    const url =
      catId === 'all' ? '/portfolio' : `/portfolio?category=${catId}`;
    router.replace(url, { scroll: false });
  };

  const filteredProjects =
    activeCategory === 'all'
      ? allProjects
      : allProjects.filter((p) => p.category === activeCategory);

  return (
    <div className="w-full bg-[#040013] text-[#fcffff] pt-32">
      <div className="max-w-[1680px] mx-auto px-6 md:px-12 lg:px-16 pb-24">
        {/* Portfolio Header */}
        <div className="max-w-3xl mb-12">
          <p className="text-micro-mono text-[#4fe6ff] mb-3">
            {t.portfolio.eyebrow}
          </p>
          <h1 className="text-display text-white mb-4">{t.portfolio.title}</h1>
          <p className="text-body-editorial text-[#b4b8c5]">
            {t.portfolio.subtitle}
          </p>
        </div>

        {/* 6 CANONICAL FILTER TABS (Owner Block D1) */}
        <div
          role="tablist"
          aria-label="Filtros de categoria do portfólio"
          className="flex flex-wrap items-center gap-2.5 pb-10 border-b border-white/10"
        >
          {PORTFOLIO_CATEGORIES.map((cat) => {
            const isSelected = activeCategory === cat.id;
            const count =
              cat.id === 'all'
                ? allProjects.length
                : allProjects.filter((p) => p.category === cat.id).length;

            return (
              <button
                key={cat.id}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => handleSelectCategory(cat.id)}
                className={`inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-xs font-mono uppercase tracking-wider transition-all ${
                  isSelected
                    ? 'bg-[#0048ff] text-white font-bold shadow-lg shadow-[#0048ff]/30'
                    : 'bg-white/[0.04] border border-white/10 text-[#e2e6f0] hover:border-[#4fe6ff] hover:text-[#4fe6ff]'
                }`}
              >
                <span>{cat.label[locale]}</span>
                <span
                  className={`rounded-full px-2 py-0.5 text-[10px] ${
                    isSelected
                      ? 'bg-[#040013]/40 text-[#4fe6ff]'
                      : 'bg-white/5 text-[#a1a3a3]'
                  }`}
                >
                  {count}
                </span>
              </button>
            );
          })}
        </div>

        {/* VISUAL HIGHLIGHT FOR 3-5 ADMIN-SELECTED FEATURED PROJECTS IN RANDOM ORDER (Block D2) */}
        {activeCategory === 'all' && randomizedFeatured.length > 0 && (
          <section
            aria-labelledby="portfolio-featured-highlight-heading"
            className="mt-12 mb-16"
          >
            <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
              <div className="inline-flex items-center gap-2">
                <Sparkles className="h-4 w-4 text-[#4fe6ff]" />
                <h2
                  id="portfolio-featured-highlight-heading"
                  className="text-sm font-mono uppercase tracking-wider text-[#4fe6ff]"
                >
                  {locale === 'pt'
                    ? 'Destaques Curados (Ordem Dinâmica)'
                    : 'Curated Highlights (Dynamic Order)'}
                </h2>
              </div>

              <button
                type="button"
                onClick={() => {
                  const seed = Math.floor(Math.random() * 100000) + 1;
                  setRandomizedFeatured(
                    shuffleProjectsWithSeed(baseFeatured, seed)
                  );
                }}
                className="inline-flex items-center gap-1.5 text-xs font-mono text-[#b4b8c5] hover:text-[#4fe6ff] transition-colors"
              >
                <Shuffle className="h-3.5 w-3.5" />
                {locale === 'pt' ? 'Alternar ordem' : 'Shuffle order'}
              </button>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              {randomizedFeatured.slice(0, 3).map((project) => (
                <ProjectCardLink
                  key={`featured-${project.id}`}
                  project={project}
                  isFeaturedHighlight={true}
                />
              ))}
            </div>
          </section>
        )}

        {/* COMPLETE EDITORIAL PROJECT GRID */}
        <section aria-label="Galeria de projetos" className="mt-12">
          {filteredProjects.length === 0 ? (
            <div className="rounded-3xl border border-white/10 bg-[#0b0d3a]/40 p-12 text-center">
              <p className="text-h3 text-white">{t.portfolio.emptyCategory}</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredProjects.map((project) => (
                <ProjectCardLink
                  key={project.id}
                  project={project}
                  isFeaturedHighlight={project.featuredOnPortfolio}
                />
              ))}
            </div>
          )}
        </section>
      </div>

      <SiteClosure showBrandStrip={true} showContactSection={true} />
    </div>
  );
}
